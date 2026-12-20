/**
 * Cisco Catalyst SD-WAN Expert Engineering Workbench (#/academy/sdwan) — Batch 5D.1-QA1.
 * 100% offline UMD module (zero fetch calls, browser + Node testable).
 *
 * Implements 10 genuinely interactive SD-WAN engineering tools with strict validation,
 * fail-closed readiness gates, context-aware OMP route selection, real IPv4 CIDR
 * policy containment matching, evidence-based 4-mode / 7-category incident scoring,
 * dynamic End-to-End packet evaluation, and EN/UK/PL UI.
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

  // Strict IPv4 / CIDR parsing (unsigned 32-bit arithmetic)
  function isValidIpv4Strict(ip) {
    if (typeof ip !== 'string') return false;
    const s = ip.trim();
    const parts = s.split('.');
    if (parts.length !== 4) return false;
    return parts.every((p) => /^\d{1,3}$/.test(p) && !(p.length > 1 && p.startsWith('0')) && Number(p) >= 0 && Number(p) <= 255);
  }

  function ipv4ToUint32(ip) {
    const parts = ip.trim().split('.').map(Number);
    return (((parts[0] << 24) >>> 0) + (parts[1] << 16) + (parts[2] << 8) + parts[3]) >>> 0;
  }

  function parseIpv4CidrStrict(input) {
    if (typeof input !== 'string') return { valid: false, error: 'INVALID_PREFIX_TYPE' };
    const s = input.trim();
    if (!s) return { valid: false, error: 'EMPTY_PREFIX' };
    if (s.includes(':')) return { valid: false, error: 'UNSUPPORTED_IPV6' };
    const hasSlash = s.includes('/');
    const parts = s.split('/');
    if (parts.length > 2) return { valid: false, error: 'MALFORMED_CIDR' };
    const ipPart = parts[0];
    if (!isValidIpv4Strict(ipPart)) return { valid: false, error: 'INVALID_IPV4_ADDRESS' };
    let prefixLen = 32;
    if (hasSlash) {
      if (!/^\d{1,2}$/.test(parts[1]) || (parts[1].length > 1 && parts[1].startsWith('0'))) {
        return { valid: false, error: 'INVALID_PREFIX_LENGTH' };
      }
      prefixLen = Number(parts[1]);
      if (prefixLen < 0 || prefixLen > 32) return { valid: false, error: 'INVALID_PREFIX_LENGTH' };
    }
    const mask = prefixLen === 0 ? 0 : ((0xffffffff << (32 - prefixLen)) >>> 0);
    const ipInt = ipv4ToUint32(ipPart);
    const network = (ipInt & mask) >>> 0;
    const broadcast = (network | (~mask >>> 0)) >>> 0;
    return { valid: true, raw: s, ip: ipPart, prefixLen, ipInt, mask, network, broadcast };
  }

  // Does supernet `a` contain subnet/host `b`? (a.network <= b.network && b.broadcast <= a.broadcast)
  function cidrContains(a, b) {
    return a.prefixLen <= b.prefixLen && (b.network >>> 0) >= (a.network >>> 0) && (b.broadcast >>> 0) <= (a.broadcast >>> 0);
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
      valid: true, sites, regions, topology, branchPlatform, hubPlatform,
      transports, dualRouter, estimatedTunnelsPerBranch, controllerSizing,
      serviceVpns, warnings, simulated: true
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
    return { valid: true, connected: true, protocol, port, natType, finalState: 'UP', warning: natType === 'SYMMETRIC' ? natNote : null, steps };
  }

  // =========================================================================
  // 3. OMP ROUTE SELECTION ENGINE (CONTEXT-AWARE — QA1 FIX)
  // =========================================================================
  const OMP_CONTEXTS = [
    'OMP_CONTROLLER',
    'OMP_WAN_EDGE',
    'LOCAL_SERVICE_RIB',
    'RIB_INSTALLATION',
    'FORWARDING_ELIGIBILITY'
  ];

  // Simplified educational origin ranking per Cisco Catalyst SD-WAN routing docs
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
    const context = String(opts.context || 'OMP_CONTROLLER').toUpperCase();
    if (!OMP_CONTEXTS.includes(context)) {
      return { valid: false, error: `Invalid context "${context}". Allowed: ${OMP_CONTEXTS.join(', ')}` };
    }
    const ecmpLimit = parseStrictInt(opts.ecmpLimit, 'ecmpLimit', { min: 1, max: 16, defaultVal: 4 });
    const sendPathLimit = parseStrictInt(opts.sendPathLimit, 'sendPathLimit', { min: 1, max: 16, defaultVal: 4 });

    const evaluated = candidates.map((c, idx) => ({
      id: c.id || `path-${idx + 1}`,
      siteId: parseStrictInt(c.siteId, `siteId[${idx}]`, { min: 1, max: 4294967295, defaultVal: 100 }),
      tloc: String(c.tloc || `192.0.2.${idx + 1}/biz-internet/ipsec`),
      tlocResolved: c.tlocResolved !== false,
      activeStatus: c.activeStatus !== false,
      policyRejected: Boolean(c.policyRejected),
      bfdUp: c.bfdUp !== false,
      forwardingPathAvailable: c.forwardingPathAvailable !== false,
      adminDistance: parseStrictInt(c.adminDistance, `adminDistance[${idx}]`, { min: 1, max: 255, defaultVal: 251 }),
      preference: parseStrictInt(c.preference, `preference[${idx}]`, { min: 0, max: 4294967295, defaultVal: 0 }),
      originType: String(c.originType || 'connected').toLowerCase(),
      originRank: OMP_ORIGIN_RANK[String(c.originType || 'connected').toLowerCase()] ?? 99,
      originMetric: parseStrictInt(c.originMetric, `originMetric[${idx}]`, { min: 0, max: 4294967295, defaultVal: 0 }),
      tlocPreference: parseStrictInt(c.tlocPreference, `tlocPreference[${idx}]`, { min: 0, max: 4294967295, defaultVal: 0 }),
      sourceType: String(c.sourceType || 'edge').toLowerCase(),
      systemIp: String(c.systemIp || '10.0.0.1'),
      color: String(c.color || 'biz-internet'),
      encap: String(c.encap || 'ipsec')
    }));

    const rejected = [];
    const eligible = [];
    for (const r of evaluated) {
      if (r.policyRejected) {
        rejected.push({ id: r.id, reason: 'POLICY_REJECTED' });
      } else if (!r.activeStatus) {
        rejected.push({ id: r.id, reason: 'INACTIVE_OR_INVALID_ROUTE' });
      } else if (!r.tlocResolved) {
        rejected.push({ id: r.id, reason: 'UNRESOLVED_TLOC_DOWN' });
      } else if (context === 'FORWARDING_ELIGIBILITY' && (!r.bfdUp || !r.forwardingPathAvailable)) {
        rejected.push({ id: r.id, reason: !r.bfdUp ? 'BFD_DOWN_NOT_FORWARDABLE' : 'UNAVAILABLE_FORWARDING_PATH' });
      } else {
        eligible.push(r);
      }
    }

    if (!eligible.length) {
      return {
        valid: true, context, bestPaths: [], selected: [], installedInRib: false,
        backupPaths: [], rejected, winningRule: 'NO_VALID_PATH',
        adUsed: context !== 'OMP_CONTROLLER',
        trace: [`Context=${context}: All ${evaluated.length} candidate(s) failed eligibility checks.`]
      };
    }

    // Critical QA1 Fix:
    // OMP_CONTROLLER NEVER compares locally significant adminDistance across remote WAN Edges!
    const useLocalAd = context === 'LOCAL_SERVICE_RIB' || context === 'RIB_INSTALLATION' || context === 'OMP_WAN_EDGE';

    const compare = (a, b) => {
      if (useLocalAd && a.adminDistance !== b.adminDistance) return a.adminDistance - b.adminDistance;
      if (a.preference !== b.preference) return b.preference - a.preference;
      if (a.tlocPreference !== b.tlocPreference) return b.tlocPreference - a.tlocPreference;
      if (a.originRank !== b.originRank) return a.originRank - b.originRank;
      if (a.originMetric !== b.originMetric) return a.originMetric - b.originMetric;
      if (a.sourceType !== b.sourceType) return a.sourceType === 'edge' ? -1 : 1;
      return a.systemIp.localeCompare(b.systemIp);
    };

    const sorted = [...eligible].sort(compare);
    const top = sorted[0];

    const isEcmpTie = (r) =>
      (!useLocalAd || r.adminDistance === top.adminDistance) &&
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
      if (useLocalAd && top.adminDistance !== runner.adminDistance) winningRule = 'LOCAL_ADMIN_DISTANCE';
      else if (top.preference !== runner.preference) winningRule = 'OMP_PREFERENCE';
      else if (top.tlocPreference !== runner.tlocPreference) winningRule = 'TLOC_PREFERENCE';
      else if (top.originRank !== runner.originRank) winningRule = 'ORIGIN_TYPE';
      else if (top.originMetric !== runner.originMetric) winningRule = 'ORIGIN_METRIC';
      else if (top.sourceType !== runner.sourceType) winningRule = 'SOURCE_TYPE';
      else winningRule = 'SYSTEM_IP_TIEBREAKER';
    }

    const installedInRib = context === 'OMP_CONTROLLER' ? null : (selected.some((r) => r.tlocResolved && r.bfdUp && r.forwardingPathAvailable));
    const installNote = context === 'OMP_CONTROLLER'
      ? 'Controller (vSmart) selects & advertises best/backup OMP paths; it does NOT install routes into a local data-plane RIB and ignores remote Edge local AD.'
      : (installedInRib ? 'Selected path eligible for local RIB/FIB installation.' : 'SELECTED_NOT_INSTALLED: BFD or forwarding path unavailable.');

    return {
      valid: true, context, adUsed: useLocalAd, winningRule, ecmpLimit, sendPathLimit,
      bestPaths: selected.map((r) => r.id), selected, backupPaths, rejected, installedInRib,
      note: installNote,
      trace: [
        `Context: ${context} (local AD comparison: ${useLocalAd ? 'ENABLED' : 'DISABLED — Controller scope'}).`,
        `Evaluated ${evaluated.length} candidate(s): ${eligible.length} eligible, ${rejected.length} rejected.`,
        `Winning tie-breaker: ${winningRule}. Selected ${selected.length} active path(s) (ECMP limit ${ecmpLimit}).`,
        installNote
      ]
    };
  }

  // =========================================================================
  // 4. TLOC & BFD MATRIX SIMULATOR
  // =========================================================================
  const PRIVATE_COLORS = new Set(['mpls', 'metro-ethernet', 'private1', 'private2', 'private3', 'private4', 'private5', 'private6']);
  function isPrivateColor(color) { return PRIVATE_COLORS.has(String(color || '').toLowerCase()); }

  function simulateTlocBfd(opts = {}) {
    const localColor = String(opts.localColor || 'mpls').toLowerCase();
    const remoteColor = String(opts.remoteColor || 'mpls').toLowerCase();
    const localRestrict = Boolean(opts.localRestrict);
    const remoteRestrict = Boolean(opts.remoteRestrict);
    const carrierNatOnPrivate = Boolean(opts.carrierNatOnPrivate);
    const routerDown = Boolean(opts.routerDown);
    const tlocExtLinkDown = Boolean(opts.tlocExtLinkDown);
    const helloIntervalMs = parseStrictInt(opts.helloIntervalMs, 'helloIntervalMs', { min: 100, max: 60000, defaultVal: 1000 });
    const multiplier = parseStrictInt(opts.multiplier, 'multiplier', { min: 1, max: 60, defaultVal: 7 });
    const appRouteMultiplier = parseStrictInt(opts.appRouteMultiplier, 'appRouteMultiplier', { min: 1, max: 60, defaultVal: 6 });
    const pollIntervalMs = parseStrictInt(opts.pollIntervalMs, 'pollIntervalMs', { min: 10000, max: 3600000, defaultVal: 600000 });

    const localPriv = isPrivateColor(localColor);
    const remotePriv = isPrivateColor(remoteColor);
    const sameColor = localColor === remoteColor;

    let tunnelAllowed = true;
    let reason = 'Tunnels permitted across compatible TLOC colors.';
    if (routerDown) {
      tunnelAllowed = false;
      reason = 'ROUTER_DOWN: Local WAN Edge unavailable; remote peer drops BFD after detection timer.';
    } else if (tlocExtLinkDown) {
      tunnelAllowed = false;
      reason = 'TLOC_EXTENSION_LINK_DOWN: Cross-router transport extension link failed.';
    } else if ((localRestrict || remoteRestrict) && !sameColor) {
      tunnelAllowed = false;
      reason = 'BLOCKED_BY_RESTRICT: At least one side has `restrict` set and TLOC colors differ.';
    } else if (localPriv && remotePriv && carrierNatOnPrivate && !opts.privateColorPublicIp) {
      tunnelAllowed = false;
      reason = 'WARNING_PRIVATE_CARRIER_NAT: Private colors assume direct RFC 1918 reachability without NAT unless configured with carrier-nat/public mapping.';
    }

    const bfdDetectionMs = helloIntervalMs * multiplier;
    const aarWindowMin = Number(((pollIntervalMs * appRouteMultiplier) / 60000).toFixed(2));
    return {
      valid: true, localColor, remoteColor,
      localType: localPriv ? 'PRIVATE' : 'PUBLIC',
      remoteType: remotePriv ? 'PRIVATE' : 'PUBLIC',
      sameColor, tunnelAllowed, reason, bfdDetectionMs, aarWindowMin,
      state: tunnelAllowed ? 'UP' : 'DOWN_OR_UNFORMED'
    };
  }

  // =========================================================================
  // 5. AAR TIME-SERIES & STRICT TELEMETRY VALIDATION (QA1 FIX)
  // =========================================================================
  function validateMetricStrict(val, name, { min, max }) {
    if (val === null || val === undefined || val === '') return { missing: true };
    if (typeof val === 'boolean' || typeof val === 'object') return { invalid: `${name} must be numeric` };
    const n = Number(val);
    if (!Number.isFinite(n)) return { invalid: `${name} must be a finite number` };
    if (n < min || n > max) return { invalid: `${name} (${n}) out of physical bounds [${min}, ${max}]` };
    return { value: n };
  }

  function evaluateAarTimeSeries(opts = {}) {
    const sla = {
      latencyMs: parseStrictNum(opts.sla?.latencyMs, 'sla.latencyMs', { min: 0.1, max: 2000, defaultVal: 100 }),
      lossPct: parseStrictNum(opts.sla?.lossPct, 'sla.lossPct', { min: 0, max: 100, defaultVal: 1 }),
      jitterMs: parseStrictNum(opts.sla?.jitterMs, 'sla.jitterMs', { min: 0, max: 1000, defaultVal: 30 })
    };
    const preferred = String(opts.preferredColor || 'mpls').toLowerCase();
    const backup = opts.backupPreferredColor ? String(opts.backupPreferredColor).toLowerCase() : null;
    const strict = Boolean(opts.strict);
    const series = Array.isArray(opts.samples) ? opts.samples : [];
    if (!series.length) return { valid: false, error: 'At least one time-series sample is required.' };

    const seenIntervals = new Set();
    let lastIntervalNum = -Infinity;
    const warnings = [];
    let switches = 0;
    let prevPath = null;
    const timeline = [];

    for (let idx = 0; idx < series.length; idx++) {
      const s = series[idx] || {};
      const iv = s.interval ?? (idx + 1);
      if (seenIntervals.has(iv)) return { valid: false, error: `DUPLICATE_INTERVAL: interval ${iv} appears more than once.` };
      seenIntervals.add(iv);
      if (typeof iv === 'number' && Number.isFinite(iv)) {
        if (iv < lastIntervalNum) warnings.push(`OUT_OF_ORDER_INTERVAL: ${iv} follows ${lastIntervalNum}`);
        lastIntervalNum = iv;
      }

      const tunnels = s.tunnels && typeof s.tunnels === 'object' ? s.tunnels : null;
      if (!tunnels || !Object.keys(tunnels).length) {
        timeline.push({ interval: iv, chosen: 'INSUFFICIENT_EVIDENCE', reason: 'MISSING_TELEMETRY', healthState: 'INSUFFICIENT_EVIDENCE', evaluated: [] });
        continue;
      }

      const entries = [];
      for (const [colorRaw, m] of Object.entries(tunnels)) {
        const color = colorRaw.toLowerCase();
        if (!m || typeof m !== 'object') {
          entries.push({ color, healthState: 'UNKNOWN', inSla: false, reason: 'MISSING_METRICS' });
          continue;
        }
        if (m.available === false || String(m.state || '').toUpperCase() === 'DOWN') {
          entries.push({ color, healthState: 'DOWN', inSla: false, reason: 'TRANSPORT_DOWN' });
          continue;
        }
        if (m.stale === true || String(m.state || '').toUpperCase() === 'STALE') {
          entries.push({ color, healthState: 'STALE', inSla: false, reason: 'STALE_TELEMETRY' });
          continue;
        }
        const latCheck = validateMetricStrict(m.latencyMs, `${color}.latencyMs`, { min: 0, max: 10000 });
        const lossCheck = validateMetricStrict(m.lossPct, `${color}.lossPct`, { min: 0, max: 100 });
        const jitCheck = validateMetricStrict(m.jitterMs, `${color}.jitterMs`, { min: 0, max: 5000 });
        const err = latCheck.invalid || lossCheck.invalid || jitCheck.invalid;
        if (err) return { valid: false, error: `INVALID_TELEMETRY: interval ${iv} ${err}` };
        if (latCheck.missing || lossCheck.missing || jitCheck.missing) {
          entries.push({ color, healthState: 'UNKNOWN', inSla: false, reason: 'INCOMPLETE_METRICS' });
          continue;
        }
        const lat = latCheck.value, loss = lossCheck.value, jit = jitCheck.value;
        const inSla = lat <= sla.latencyMs && loss <= sla.lossPct && jit <= sla.jitterMs;
        const score = lat + (loss * 100) + (jit * 2);
        entries.push({ color, lat, loss, jit, healthState: inSla ? 'HEALTHY' : 'DEGRADED', inSla, score });
      }

      const measurable = entries.filter((e) => e.healthState === 'HEALTHY' || e.healthState === 'DEGRADED');
      const prefEntry = entries.find((e) => e.color === preferred);
      const backEntry = backup ? entries.find((e) => e.color === backup) : null;
      const inSlaAny = entries.filter((e) => e.inSla).sort((a, b) => a.score - b.score);

      let chosen = 'DROP';
      let reason = 'STRICT_NO_SLA_MATCH';
      let healthState = 'DEGRADED';

      if (!measurable.length) {
        chosen = 'HOLD_UNKNOWN';
        const hasStale = entries.some((e) => e.healthState === 'STALE');
        const allDown = entries.every((e) => e.healthState === 'DOWN');
        healthState = allDown ? 'DOWN' : (hasStale ? 'STALE' : 'INSUFFICIENT_EVIDENCE');
        reason = allDown ? 'ALL_TRANSPORTS_DOWN' : (hasStale ? 'STALE_TELEMETRY_ONLY' : 'NO_VALID_TELEMETRY');
      } else if (prefEntry?.inSla) {
        chosen = prefEntry.color; reason = 'PREFERRED_IN_SLA'; healthState = 'HEALTHY';
      } else if (backEntry?.inSla) {
        chosen = backEntry.color; reason = 'BACKUP_PREFERRED_IN_SLA'; healthState = 'HEALTHY';
      } else if (inSlaAny.length) {
        chosen = inSlaAny[0].color; reason = 'OTHER_COLOR_IN_SLA'; healthState = 'HEALTHY';
      } else if (!strict) {
        chosen = [...measurable].sort((a, b) => a.score - b.score)[0].color;
        reason = 'FALLBACK_BEST_AVAILABLE';
        healthState = 'DEGRADED';
      }

      if (prevPath !== null && prevPath !== chosen) switches++;
      prevPath = chosen;
      timeline.push({ interval: iv, chosen, reason, healthState, evaluated: entries });
    }

    const oscillationDetected = switches >= Math.max(2, Math.floor(series.length / 2));
    if (oscillationDetected) warnings.push('OSCILLATION_DETECTED: High switch rate; increase app-route-multiplier or poll-interval.');

    return {
      valid: true, sla, preferred, backup, strict, switches, oscillationDetected,
      warnings,
      recommendation: oscillationDetected
        ? 'Path oscillation detected! Increase `app-route-multiplier` or `poll-interval` and verify carrier brownout dampening.'
        : 'Path stability within normal bounds (educational approximation).',
      timeline
    };
  }

  // =========================================================================
  // 6. CENTRALIZED POLICY SIMULATOR — REAL IPv4 CIDR CONTAINMENT (QA1 FIX)
  // =========================================================================
  function simulateCentralPolicy(rules = [], packet = {}) {
    if (!Array.isArray(rules) || !rules.length) {
      return { valid: false, error: 'Provide at least one policy sequence rule.' };
    }
    const pktSrc = parseIpv4CidrStrict(String(packet.srcPrefix || '10.10.1.1/32'));
    if (!pktSrc.valid) return { valid: false, error: `packet.srcPrefix: ${pktSrc.error}` };
    const pktDst = parseIpv4CidrStrict(String(packet.dstPrefix || '10.20.1.1/32'));
    if (!pktDst.valid) return { valid: false, error: `packet.dstPrefix: ${pktDst.error}` };

    const pkt = {
      direction: String(packet.direction || 'from-service').toLowerCase(),
      vpn: parseStrictInt(packet.vpn, 'vpn', { min: 0, max: 65535, defaultVal: 10 }),
      app: String(packet.app || 'erp').toLowerCase(),
      srcPrefix: pktSrc.raw,
      dstPrefix: pktDst.raw,
      dscp: parseStrictInt(packet.dscp, 'dscp', { min: 0, max: 63, defaultVal: 0 })
    };

    const parsedRules = [];
    for (let i = 0; i < rules.length; i++) {
      const r = rules[i] || {};
      const srcParsed = (!r.srcPrefix || r.srcPrefix === 'any') ? null : parseIpv4CidrStrict(String(r.srcPrefix));
      if (srcParsed && !srcParsed.valid) return { valid: false, error: `rule[${i}].srcPrefix: ${srcParsed.error}` };
      const dstParsed = (!r.dstPrefix || r.dstPrefix === 'any') ? null : parseIpv4CidrStrict(String(r.dstPrefix));
      if (dstParsed && !dstParsed.valid) return { valid: false, error: `rule[${i}].dstPrefix: ${dstParsed.error}` };
      parsedRules.push({ ...r, _seq: r.seq ?? ((i + 1) * 10), _enabled: r.enabled !== false, _src: srcParsed, _dst: dstParsed });
    }

    const prefixMatches = (ruleCidr, pktCidr) => (!ruleCidr) || cidrContains(ruleCidr, pktCidr);

    const matchDetails = [];
    let matchedRule = null;
    for (const r of parsedRules) {
      if (!r._enabled) {
        matchDetails.push({ seq: r._seq, name: r.name || `seq-${r._seq}`, status: 'DISABLED' });
        continue;
      }
      const mismatches = [];
      if (r.vpn !== undefined && r.vpn !== 'any' && Number(r.vpn) !== pkt.vpn) mismatches.push('vpn');
      if (r.app && r.app !== 'any' && String(r.app).toLowerCase() !== pkt.app) mismatches.push('app');
      if (r.direction && r.direction !== 'any' && String(r.direction).toLowerCase() !== pkt.direction) mismatches.push('direction');
      if (r.dscp !== undefined && r.dscp !== 'any' && Number(r.dscp) !== pkt.dscp) mismatches.push('dscp');
      if (!prefixMatches(r._src, pktSrc)) mismatches.push('srcPrefix');
      if (!prefixMatches(r._dst, pktDst)) mismatches.push('dstPrefix');

      if (!mismatches.length && !matchedRule) {
        matchedRule = r;
        matchDetails.push({ seq: r._seq, name: r.name || `seq-${r._seq}`, status: 'MATCHED', action: String(r.action || 'accept').toLowerCase() });
      } else {
        matchDetails.push({ seq: r._seq, name: r.name || `seq-${r._seq}`, status: mismatches.length ? 'NO_MATCH' : 'NOT_REACHED', mismatches });
      }
    }

    const shadows = [];
    for (let i = 0; i < parsedRules.length; i++) {
      const a = parsedRules[i];
      if (!a._enabled) continue;
      for (let j = i + 1; j < parsedRules.length; j++) {
        const b = parsedRules[j];
        if (!b._enabled) continue;
        const coversVpn = a.vpn === undefined || a.vpn === 'any' || Number(a.vpn) === Number(b.vpn);
        const coversApp = !a.app || a.app === 'any' || String(a.app).toLowerCase() === String(b.app || '').toLowerCase();
        const coversDir = !a.direction || a.direction === 'any' || String(a.direction).toLowerCase() === String(b.direction || '').toLowerCase();
        const coversDscp = a.dscp === undefined || a.dscp === 'any' || Number(a.dscp) === Number(b.dscp);
        const coversSrc = !a._src || (b._src && cidrContains(a._src, b._src));
        const coversDst = !a._dst || (b._dst && cidrContains(a._dst, b._dst));
        if (coversVpn && coversApp && coversDir && coversDscp && coversSrc && coversDst) {
          shadows.push({ shadowingSeq: a._seq, shadowedSeq: b._seq });
        }
      }
    }

    const action = matchedRule ? String(matchedRule.action || 'accept').toLowerCase() : 'default-drop';
    return {
      valid: true,
      evaluationMode: 'ORDERED_SEQUENCE_ACL',
      packet: pkt,
      matchedSeq: matchedRule ? matchedRule._seq : null,
      matchedName: matchedRule ? (matchedRule.name || `seq-${matchedRule._seq}`) : 'default-action',
      action,
      setActions: matchedRule ? (matchedRule.set || {}) : {},
      matchDetails,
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
    const encapOverhead = opts.encap === 'GRE' ? 24 : (natTraversal ? 73 : 65);
    const effectiveTunnelMtu = Math.max(576, outerMtu - encapOverhead);
    const recommendedTcpMss = Math.max(536, effectiveTunnelMtu - 40);

    const qVoice = parseStrictNum(opts.voicePct, 'voicePct', { min: 0, max: 100, defaultVal: 20 });
    const qCritical = parseStrictNum(opts.criticalPct, 'criticalPct', { min: 0, max: 100, defaultVal: 40 });
    const qBusiness = parseStrictNum(opts.businessPct, 'businessPct', { min: 0, max: 100, defaultVal: 25 });
    const qDefault = parseStrictNum(opts.defaultPct, 'defaultPct', { min: 0, max: 100, defaultVal: 15 });
    const totalPct = Number((qVoice + qCritical + qBusiness + qDefault).toFixed(2));
    const overAllocated = totalPct > 100;
    const warnings = [];
    if (overAllocated) warnings.push(`OVER_ALLOCATED: Queue percentages sum to ${totalPct}% (>100%). Reduce CBWFQ allocations.`);
    if (qVoice > 33) warnings.push('VOICE_LLQ_HIGH: Priority queue (LLQ) exceeds typical 33% guideline.');
    if (effectiveTunnelMtu < 1400) warnings.push(`LOW_TUNNEL_MTU: Effective tunnel MTU ${effectiveTunnelMtu} B increases fragmentation risk; clamp TCP MSS to ${recommendedTcpMss}.`);

    return {
      valid: true, linkBandwidthMbps, outerMtu,
      encapOverheadBytes: encapOverhead,
      overheadAssumption: opts.encap === 'GRE' ? 'IPv4 + GRE (24B illustrative)' : `IPv4 + ESP AES-GCM-256${natTraversal ? ' + UDP 4500 NAT-T' : ''} (${encapOverhead}B illustrative)`,
      effectiveTunnelMtu, recommendedTcpMss, totalAllocatedPct: totalPct, overAllocated,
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
  // 8. DYNAMIC END-TO-END PACKET WALK ENGINE (QA1 FIX)
  // =========================================================================
  const PACKET_FLOW_PRESETS = {
    'branch-to-branch': { label: 'Branch → Branch (IPsec Overlay)', natRequired: false, securityInspection: 'PASS' },
    'branch-to-dc': { label: 'Branch → Data Center (Hub & Spoke)', natRequired: false, securityInspection: 'PASS' },
    'branch-to-cloud': { label: 'Branch → AWS/Azure Cloud OnRamp', natRequired: false, securityInspection: 'PASS' },
    'local-dia': { label: 'Branch Local Internet Breakout (DIA)', natRequired: true, securityInspection: 'PASS' },
    'central-dia': { label: 'Branch Central Internet Breakout (via DC)', natRequired: true, securityInspection: 'PASS' },
    'branch-to-dia': { label: 'Branch Local Internet Breakout (DIA)', natRequired: true, securityInspection: 'PASS' },
    'branch-to-sig': { label: 'Branch → Cloud SIG/SSE Tunnel', natRequired: false, securityInspection: 'PASS' }
  };

  function walkSdwanPacket(flowKeyOrOpts = 'branch-to-branch', extraConditions) {
    const isObj = flowKeyOrOpts && typeof flowKeyOrOpts === 'object';
    const flowKey = String(isObj ? (flowKeyOrOpts.flowKey || 'branch-to-branch') : flowKeyOrOpts).toLowerCase();
    const preset = PACKET_FLOW_PRESETS[flowKey];
    if (!preset) return { valid: false, error: `Unknown flow "${flowKey}".` };

    const c = isObj ? flowKeyOrOpts : (extraConditions || {});
    const norm = (v, def = 'PASS') => {
      if (v === true) return 'PASS';
      if (v === false) return 'FAIL';
      const s = String(v ?? def).toUpperCase();
      return ['PASS', 'FAIL', 'UNKNOWN'].includes(s) ? s : 'UNKNOWN';
    };

    const natRequired = Boolean(c.natRequired ?? preset.natRequired);
    const checks = [
      { stage: '1. Local Service VPN Route', key: 'localRoute', state: norm(c.localRoute, 'PASS'), failMsg: 'Missing local ingress route or wrong Service VPN VRF.' },
      { stage: '2. OMP Control Route Lookup', key: 'ompRoute', state: norm(c.ompRoute, 'PASS'), failMsg: 'No valid OMP vRoute advertised for destination prefix.' },
      { stage: '3. TLOC Resolution', key: 'tlocResolved', state: norm(c.tlocResolved, 'PASS'), failMsg: 'Next-hop TLOC unresolved or unreachable.' },
      { stage: '4. BFD Tunnel Liveness', key: 'bfdUp', state: norm(c.bfdUp, 'PASS'), failMsg: 'BFD session DOWN on selected tunnel color.' },
      { stage: '5. Centralized/Localized Policy', key: 'policyDecision', state: norm(c.policyDecision, 'PASS'), failMsg: 'Traffic dropped by Data/Control Policy.' },
      { stage: '6. Forward Path & MTU Check', key: 'mtuOk', state: norm(c.mtuOk, 'PASS'), failMsg: 'DF-bit blackhole / IPsec MTU exceeded without MSS clamping.' },
      { stage: '7. NAT Translation (if required)', key: 'natState', state: natRequired ? norm(c.natState, 'PASS') : 'NOT_REQUIRED', failMsg: 'DIA NAT overload missing or port-exhausted.' },
      { stage: '8. Security / ZBFW / FW Inspection', key: 'securityInspection', state: norm(c.securityInspection, preset.securityInspection), failMsg: 'Stateful firewall / ZBFW denied flow.' },
      { stage: '9. Return Route Symmetry', key: 'returnRoute', state: norm(c.returnRoute, 'PASS'), failMsg: 'Missing or asymmetric return route breaks stateful session.' },
      { stage: '10. Application Endpoint Health', key: 'appAvailable', state: norm(c.appAvailable, 'PASS'), failMsg: 'Destination server/DNS unavailable (non-SD-WAN fault).' }
    ];

    const firstFailure = checks.find((x) => x.state === 'FAIL') || null;
    const unknownDeps = checks.filter((x) => x.state === 'UNKNOWN');

    let outcome = 'DELIVERY_EXPECTED_SIMULATED';
    if (firstFailure) outcome = 'FAILED';
    else if (unknownDeps.length) outcome = 'INCOMPLETE_EVIDENCE';

    return {
      valid: true, flowKey, label: preset.label,
      availableFlows: ['branch-to-branch', 'branch-to-dc', 'branch-to-cloud', 'local-dia', 'central-dia'],
      outcome,
      firstFailure: firstFailure ? { stage: firstFailure.stage, key: firstFailure.key, reason: firstFailure.failMsg } : null,
      missingEvidence: unknownDeps.map((u) => u.key),
      hops: checks.map((x) => `${x.stage}: [${x.state}]${x.state === 'FAIL' ? ' — ' + x.failMsg : ''}`),
      checks, simulated: true
    };
  }

  // =========================================================================
  // 9. FAIL-SAFE MULTI-SITE MIGRATION & CHANGE PLANNER (QA1 FIX)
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

  function scheduleNonPreemptiveSites(tasks, technicians) {
    const techEnd = Array.from({ length: technicians }, () => 0);
    const ordered = [...tasks].sort((a, b) => (b.totalMin - a.totalMin) || a.name.localeCompare(b.name));
    const assignments = [];
    for (const task of ordered) {
      let bestTech = 0;
      for (let t = 1; t < technicians; t++) {
        if (techEnd[t] < techEnd[bestTech]) bestTech = t;
      }
      const startMin = techEnd[bestTech];
      const endMin = startMin + task.totalMin;
      techEnd[bestTech] = endMin;
      assignments.push({
        name: task.name,
        technician: `TECH-${bestTech + 1}`,
        startMin,
        endMin,
        totalMin: task.totalMin,
        windowMin: task.windowMin,
        mandatory: task.mandatory,
        fitsSiteWindow: endMin <= task.windowMin && task.totalMin <= task.windowMin
      });
    }
    const makespanMin = techEnd.reduce((m, v) => Math.max(m, v), 0);
    const uniqueDurs = new Set(tasks.map((t) => t.totalMin)).size;
    const optimalityNote = uniqueDurs <= 1
      ? 'EXACT_OPTIMAL_IDENTICAL_TASKS'
      : 'HEURISTIC_LPT_FEASIBLE_CHECK';
    return { assignments, makespanMin, optimalityNote, techUtilizationMin: techEnd };
  }

  function planSdwanMigration(opts = {}) {
    const windowMinutes = parseStrictInt(opts.windowMinutes, 'windowMinutes', { min: 30, max: 1440, defaultVal: 240 });
    const technicians = parseStrictInt(opts.technicians, 'technicians', { min: 1, max: 50, defaultVal: 2 });
    const sitesCount = parseStrictInt(opts.sitesCount, 'sitesCount', { min: 1, max: 500, defaultVal: 1 });
    const minutesPerSite = parseStrictInt(opts.minutesPerSite, 'minutesPerSite', { min: 15, max: 480, defaultVal: 60 });
    const prepMinutes = parseStrictInt(opts.prepMinutes, 'prepMinutes', { min: 0, max: 240, defaultVal: 15 });
    const validationMinutes = parseStrictInt(opts.validationMinutes, 'validationMinutes', { min: 0, max: 240, defaultVal: 20 });
    const rollbackReserveMinutes = parseStrictInt(opts.rollbackReserveMinutes, 'rollbackReserveMinutes', { min: 0, max: 240, defaultVal: 30 });
    const activeFailureRollback = Boolean(opts.activeFailureRollback);
    const pilotStatus = String(opts.pilotStatus ?? (opts.pilotPassed === true ? 'PASS' : 'NOT_RUN')).toUpperCase();
    const inputGates = opts.gates && typeof opts.gates === 'object' ? opts.gates : {};

    const siteList = Array.isArray(opts.sites) && opts.sites.length ? opts.sites : null;
    if (siteList && opts.sitesCount !== undefined && Number(opts.sitesCount) !== siteList.length) {
      return { valid: false, error: `INCONSISTENT_SITE_COUNT: sitesCount=${opts.sitesCount} does not match sites.length=${siteList.length}` };
    }

    const evaluated = SDWAN_GATES.map((g) => {
      const raw = inputGates[g.id];
      const stateRaw = typeof raw === 'string' ? raw.toUpperCase() : String(raw?.state || 'NOT_CHECKED').toUpperCase();
      const applicability = typeof raw === 'object' && raw?.applicability ? String(raw.applicability).toUpperCase() : 'APPLICABLE';
      const justification = typeof raw === 'object' ? String(raw?.justification || '').trim() : '';
      const normalized = VALID_GATE_STATES.has(stateRaw) ? stateRaw : 'UNKNOWN';
      const validApplicability = ['APPLICABLE', 'NOT_APPLICABLE'].includes(applicability) ? applicability : 'UNKNOWN';
      return { ...g, state: normalized, applicability: validApplicability, justification };
    });

    const mandatory = evaluated.filter((g) => g.kind === 'MANDATORY');
    const mandatoryPassed = mandatory.filter((g) => g.state === 'PASS').length;
    const mandatoryFailed = mandatory.filter((g) => g.state === 'FAIL');
    const mandatoryInvalidExempt = mandatory.filter((g) => g.state === 'NOT_APPLICABLE' || g.applicability === 'NOT_APPLICABLE');
    const mandatoryMissing = mandatory.filter((g) => ['NOT_CHECKED', 'UNKNOWN'].includes(g.state));
    const mandatoryReview = mandatory.filter((g) => ['STALE', 'REQUIRES_REVIEW'].includes(g.state));

    // Critical QA1.1 Fix: applicable CONDITIONAL gates require valid PASS evidence (never silently skip NOT_CHECKED/UNKNOWN/STALE/REQUIRES_REVIEW!)
    const conditionalApplicable = evaluated.filter((g) => g.kind === 'CONDITIONAL' && g.applicability === 'APPLICABLE');
    const conditionalUnknownApp = evaluated.filter((g) => g.kind === 'CONDITIONAL' && g.applicability === 'UNKNOWN');
    const conditionalContradictory = evaluated.filter((g) => g.kind === 'CONDITIONAL' && (
      (g.applicability === 'APPLICABLE' && g.state === 'NOT_APPLICABLE') ||
      (g.applicability === 'NOT_APPLICABLE' && g.state === 'FAIL')
    ));
    const conditionalFailed = conditionalApplicable.filter((g) => g.state === 'FAIL');
    const conditionalMissing = conditionalApplicable.filter((g) => ['NOT_CHECKED', 'UNKNOWN'].includes(g.state));
    const conditionalReview = conditionalApplicable.filter((g) => ['STALE', 'REQUIRES_REVIEW'].includes(g.state));
    const conditionalInvalidExempt = evaluated.filter((g) => g.kind === 'CONDITIONAL' && (g.state === 'NOT_APPLICABLE' || g.applicability === 'NOT_APPLICABLE') && g.justification.length < 10);

    // Deterministic non-preemptive per-technician scheduling
    const tasks = siteList
      ? siteList.map((s, idx) => {
          const p = parseStrictInt(s.prepMinutes ?? prepMinutes, 'site.prepMinutes', { min: 0, max: 240 });
          const w = parseStrictInt(s.workMinutes ?? minutesPerSite, 'site.workMinutes', { min: 15, max: 480 });
          const v = parseStrictInt(s.validationMinutes ?? validationMinutes, 'site.validationMinutes', { min: 0, max: 240 });
          const rb = parseStrictInt(s.rollbackReserveMinutes ?? rollbackReserveMinutes, 'site.rollbackReserveMinutes', { min: 0, max: 240 });
          const sw = parseStrictInt(s.windowMinutes ?? windowMinutes, 'site.windowMinutes', { min: 30, max: 1440 });
          return { name: s.name || `SITE-${idx + 1}`, totalMin: p + w + v + rb, windowMin: sw, mandatory: s.mandatory !== false };
        })
      : Array.from({ length: sitesCount }, (_, idx) => ({
          name: `SITE-${idx + 1}`,
          totalMin: prepMinutes + minutesPerSite + validationMinutes + rollbackReserveMinutes,
          windowMin: windowMinutes,
          mandatory: true
        }));

    const schedule = scheduleNonPreemptiveSites(tasks, technicians);
    const blockingSites = schedule.assignments.filter((a) => a.mandatory && !a.fitsSiteWindow).map((a) => ({
      name: a.name, requiredMin: a.endMin, taskMin: a.totalMin, windowMin: a.windowMin, technician: a.technician
    }));
    const requiredWorkMin = tasks.reduce((sum, t) => sum + t.totalMin, 0);
    const parallelCapacityMin = windowMinutes * technicians;
    const windowExceeded = blockingSites.length > 0 || schedule.makespanMin > windowMinutes;

    let decision = 'GO_FOR_WAVE';
    const reasons = [];

    if (activeFailureRollback) {
      decision = 'ROLLBACK_REQUIRED';
      reasons.push('Active migration failure flagged — execute deterministic rollback immediately.');
    } else if (pilotStatus === 'FAIL') {
      decision = 'HOLD_PILOT_FAILURE';
      reasons.push('Pilot wave failed — remediate root cause and re-run pilot before scaling.');
    } else if (mandatoryFailed.length || conditionalFailed.length) {
      decision = 'HOLD_FAILED_GATE';
      if (mandatoryFailed.length) reasons.push(`Failed mandatory gate(s): ${mandatoryFailed.map((g) => g.id).join(', ')}.`);
      if (conditionalFailed.length) reasons.push(`Failed applicable conditional gate(s): ${conditionalFailed.map((g) => g.id).join(', ')}.`);
    } else if (mandatoryInvalidExempt.length || conditionalInvalidExempt.length || conditionalContradictory.length) {
      decision = 'HOLD_INVALID_EXEMPTION';
      if (mandatoryInvalidExempt.length) reasons.push(`Mandatory gate(s) cannot be NOT_APPLICABLE: ${mandatoryInvalidExempt.map((g) => g.id).join(', ')}.`);
      if (conditionalContradictory.length) reasons.push(`Contradictory state/applicability: ${conditionalContradictory.map((g) => g.id).join(', ')}.`);
      if (conditionalInvalidExempt.length) reasons.push(`Conditional exemption requires >=10-char justification: ${conditionalInvalidExempt.map((g) => g.id).join(', ')}.`);
    } else if (mandatoryPassed === 0 || mandatoryMissing.length || conditionalMissing.length || conditionalUnknownApp.length) {
      decision = 'HOLD_MISSING_EVIDENCE';
      if (mandatoryMissing.length || mandatoryPassed === 0) reasons.push(`Missing mandatory evidence (${mandatoryPassed}/${mandatory.length} passed): ${mandatoryMissing.map((g) => g.id).join(', ')}.`);
      if (conditionalMissing.length) reasons.push(`Missing applicable conditional evidence: ${conditionalMissing.map((g) => g.id).join(', ')}.`);
      if (conditionalUnknownApp.length) reasons.push(`Unknown conditional applicability: ${conditionalUnknownApp.map((g) => g.id).join(', ')}.`);
    } else if (mandatoryReview.length || conditionalReview.length) {
      decision = 'MANUAL_REVIEW_REQUIRED';
      if (mandatoryReview.length) reasons.push(`Stale or review-pending mandatory gate(s): ${mandatoryReview.map((g) => g.id).join(', ')}.`);
      if (conditionalReview.length) reasons.push(`Stale or review-pending conditional gate(s): ${conditionalReview.map((g) => g.id).join(', ')}.`);
    } else if (windowExceeded) {
      decision = 'SPLIT_WAVE_WINDOW';
      if (blockingSites.length) reasons.push(`Non-preemptive schedule exceeds site window: ${blockingSites.map((b) => `${b.name} (ends ${b.requiredMin}m > ${b.windowMin}m)`).join(', ')}.`);
      else reasons.push(`Non-preemptive makespan ${schedule.makespanMin}m exceeds window ${windowMinutes}m (${technicians} tech(s), ${tasks.length} site(s)).`);
    } else if (pilotStatus !== 'PASS') {
      decision = 'GO_FOR_PILOT';
      reasons.push('All applicable gates passed; run single-site pilot wave before broad rollout.');
    } else {
      reasons.push(`All mandatory & applicable conditional gates passed, pilot succeeded, and non-preemptive schedule (${schedule.makespanMin}m <= ${windowMinutes}m) fits.`);
    }

    return {
      valid: true, decision, pilotStatus, mandatoryPassed, mandatoryTotal: mandatory.length,
      requiredWorkMin, parallelCapacityMin, makespanMin: schedule.makespanMin,
      scheduleOptimality: schedule.optimalityNote, assignments: schedule.assignments,
      windowExceeded, blockingSites, reasons, gates: evaluated
    };
  }

  // =========================================================================
  // 10. 4-MODE / 7-CATEGORY INCIDENT CHALLENGE ENGINE (NO HARDCODED ANSWERS!)
  // =========================================================================
  const SDWAN_CHALLENGES = [
    {
      id: 'ctrl-dtls-blocked',
      title: 'Branch DTLS Control Stuck in Connect',
      businessImpact: 'New manufacturing branch EU-PLANT-12 cannot register with SD-WAN Controllers.',
      symptom: 'C8300 shows control connections stuck in `connect` over public ISP.',
      scopes: [
        { id: 'underlay-wan', label: 'WAN / Control Plane onboarding on EU-PLANT-12', correct: true },
        { id: 'lan-stp', label: 'Campus STP root bridge on access switches', correct: false }
      ],
      hypotheses: [
        { id: 'fw-dtls', label: 'ISP/firewall drops outbound UDP 12346–12426 DTLS', correct: true },
        { id: 'bgp-med', label: 'Wrong BGP MED on service VPN 10', correct: false }
      ],
      probes: [
        { id: 'show sdwan control connections', label: 'show sdwan control connections', valid: true, evidence: 'Simulated: All peers stuck in state `connect` / `DTLS_TIMEOUT`.' },
        { id: 'show sdwan control local-properties', label: 'show sdwan control local-properties', valid: true, evidence: 'Simulated: Cert valid, org matches, wan-interface up.' },
        { id: 'show ip route vrf global', label: 'show ip route vrf global', valid: true, evidence: 'Simulated: Default route exists via ISP gateway 192.0.2.1.' },
        { id: 'show sdwan certificate installed', label: 'show sdwan certificate installed', alt: true, evidence: 'Simulated: Root CA and chassis cert valid until 2028.' },
        { id: 'request platform software sdwan control-reset', label: 'request platform software sdwan control-reset (disruptive!)', invalid: true, evidence: 'Simulated: Resets control sessions without root cause.' }
      ],
      rootCauses: [
        { id: 'udp-12346-blocked', label: 'Outbound UDP 12346–12426 DTLS blocked by firewall/ISP', correct: true },
        { id: 'bad-vrrp', label: 'VRRP priority mismatch on LAN', correct: false }
      ],
      fixes: [
        { id: 'permit-dtls', label: 'Open UDP 12346–12426 (or configure approved TLS TCP 23456)', correct: true },
        { id: 'disable-fw', label: 'Disable firewall completely on WAN interface', correct: false, disruptive: true }
      ],
      verifications: [
        { id: 'verify-ctrl-up', label: 'Confirm `show sdwan control connections` shows `up` + rollback ACL saved', correct: true },
        { id: 'skip-verify', label: 'Assume fixed without checking control state', correct: false }
      ]
    },
    {
      id: 'omp-bgp-loop',
      title: 'Dual-Edge DC Mutual Redistribution Loop',
      businessImpact: 'ERP routes flap rapidly across DC core and branch offices.',
      symptom: 'After enabling DC-EDGE-02 mutual BGP↔OMP redistribution, ERP subnet alternates next-hops.',
      scopes: [
        { id: 'dc-routing', label: 'DC dual-edge BGP↔OMP redistribution boundary', correct: true },
        { id: 'wifi-rf', label: 'Branch Wi-Fi 6 GHz channel width', correct: false }
      ],
      hypotheses: [
        { id: 'missing-tag', label: 'Missing omp-tag / SOO loop guard across dual DC edges', correct: true },
        { id: 'cert-expired', label: 'Expired SUDI certificate on branch', correct: false }
      ],
      probes: [
        { id: 'show sdwan omp routes', label: 'show sdwan omp routes', valid: true, evidence: 'Simulated: Route bounces between DC-EDGE-01 and DC-EDGE-02.' },
        { id: 'show bgp vpnv4 unicast all', label: 'show bgp vpnv4 unicast all', valid: true, evidence: 'Simulated: Missing SOO / omp-tag filter on advertised prefix.' },
        { id: 'show sdwan policy from-vsmart', label: 'show sdwan policy from-vsmart', valid: true, evidence: 'Simulated: No tag-based loop prevention route-map applied.' },
        { id: 'clear ip bgp *', label: 'clear ip bgp * (disruptive!)', invalid: true, evidence: 'Simulated: Hard-resets all BGP peers!' }
      ],
      rootCauses: [
        { id: 'no-soo-tag', label: 'Missing omp-tag / site-of-origin guard on dual DC edges', correct: true },
        { id: 'mtu-9000', label: 'LAN switch jumbo MTU enabled', correct: false }
      ],
      fixes: [
        { id: 'apply-soo', label: 'Apply deterministic omp-tag / SOO filtering on both DC edges', correct: true },
        { id: 'shut-wan', label: 'Shutdown all WAN interfaces on DC-EDGE-01', correct: false, disruptive: true }
      ],
      verifications: [
        { id: 'verify-omp-stable', label: 'Verify stable OMP/BGP next-hops & keep pre-change route-map rollback', correct: true },
        { id: 'no-rollback', label: 'Skip rollback plan and close ticket', correct: false }
      ]
    },
    {
      id: 'aar-brownout-flap',
      title: 'Voice Calls Dropping During ISP Brownout',
      businessImpact: 'VoIP/Teams calls stutter across European plant offices while links stay UP.',
      symptom: 'MPLS BFD remains UP yet jitter spikes to 80 ms and voice packets drop.',
      scopes: [
        { id: 'aar-policy', label: 'AAR SLA class & transport brownout steering', correct: true },
        { id: 'dns-ttl', label: 'Internal DNS cache TTL', correct: false }
      ],
      hypotheses: [
        { id: 'sla-timer', label: 'AAR poll-interval/multiplier too slow or no backup preferred color', correct: true },
        { id: 'vlan-trunk', label: 'Native VLAN mismatch on access port', correct: false }
      ],
      probes: [
        { id: 'show sdwan app-route stats', label: 'show sdwan app-route stats', valid: true, evidence: 'Simulated: MPLS jitter 82 ms, loss 3.1% exceeding voice SLA.' },
        { id: 'show sdwan bfd sessions', label: 'show sdwan bfd sessions', valid: true, evidence: 'Simulated: MPLS UP, biz-internet UP (18 ms, 0.1% loss).' },
        { id: 'show sdwan policy from-vsmart', label: 'show sdwan policy from-vsmart', valid: true, evidence: 'Simulated: Voice SLA lacks backup preferred color.' },
        { id: 'clear sdwan bfd sessions', label: 'clear sdwan bfd sessions (disruptive!)', invalid: true, evidence: 'Simulated: Drops healthy tunnels unnecessarily.' }
      ],
      rootCauses: [
        { id: 'aar-tuning', label: 'AAR rolling window & missing backup color keep voice on degraded MPLS', correct: true },
        { id: 'poe-budget', label: 'Switch PoE budget exceeded', correct: false }
      ],
      fixes: [
        { id: 'tune-aar', label: 'Tune SLA class, multiplier & backup preferred color safely', correct: true },
        { id: 'disable-bfd', label: 'Disable BFD monitoring globally', correct: false, disruptive: true }
      ],
      verifications: [
        { id: 'verify-aar', label: 'Confirm voice shifts to biz-internet in app-route stats with rollback ready', correct: true },
        { id: 'guess-ok', label: 'Close ticket without telemetry check', correct: false }
      ]
    }
  ];

  // Critical QA1.1 Fix: reject unknown challengeId, ignore unknown probes, NO trusted boolean bypass,
  // and distinct mode semantics (LEARN / GUIDED / CHALLENGE / TIMED_INTERVIEW)!
  function interviewClock(limitSec, now = Date.now) {
    const start = now();
    const deadline = start + limitSec * 1000;
    return () => {
      const current = now();
      return {
        elapsed: Math.max(0, Math.floor((current - start) / 1000)),
        remaining: Math.max(0, Math.ceil((deadline - current) / 1000)),
        expired: current >= deadline
      };
    };
  }

  function scoreSdwanChallenge(opts = {}) {
    const ch = SDWAN_CHALLENGES.find((c) => c.id === opts.challengeId);
    if (!ch) return { valid: false, error: 'UNKNOWN_CHALLENGE' };
    const mode = ['LEARN', 'GUIDED', 'CHALLENGE', 'TIMED_INTERVIEW'].includes(String(opts.mode || '').toUpperCase())
      ? String(opts.mode).toUpperCase()
      : 'CHALLENGE';
    const hintsUsed = Math.max(0, Number.isFinite(Number(opts.hintsUsed)) ? Math.floor(Number(opts.hintsUsed)) : 0);
    const timeLimitSec = Number.isFinite(Number(opts.timeLimitSec)) && Number(opts.timeLimitSec) > 0 ? Math.floor(Number(opts.timeLimitSec)) : 180;
    const elapsedSec = Math.max(0, Number.isFinite(Number(opts.elapsedSec)) ? Math.floor(Number(opts.elapsedSec)) : 0);
    const timedOut = mode === 'TIMED_INTERVIEW' && elapsedSec >= timeLimitSec;

    const rawProbes = Array.isArray(opts.selectedProbes) ? opts.selectedProbes : [];
    const uniqueProbes = [...new Set(rawProbes.map((p) => String(p).trim().toLowerCase()).filter(Boolean))];
    const probeMap = new Map(ch.probes.map((p) => [p.id.toLowerCase(), p]));

    let hitValid = 0, hitAlt = 0, hitInvalid = 0;
    const ignoredUnknownProbes = [];
    for (const pid of uniqueProbes) {
      const def = probeMap.get(pid);
      if (!def) { ignoredUnknownProbes.push(pid); continue; }
      if (def.valid) hitValid++;
      else if (def.alt) hitAlt++;
      else if (def.invalid) hitInvalid++;
    }

    const scopeOk = ch.scopes.some((s) => s.id === opts.selectedScope && s.correct);
    const hypOk = ch.hypotheses.some((h) => h.id === opts.selectedHypothesis && h.correct);
    const rcOk = ch.rootCauses.some((r) => r.id === opts.selectedRootCause && r.correct);
    const fixObj = ch.fixes.find((f) => f.id === opts.selectedFix);
    const fixOk = Boolean(fixObj?.correct);
    const disruptiveSelected = Boolean(fixObj?.disruptive);
    const verifyOk = ch.verifications.some((v) => v.id === opts.selectedVerification && v.correct);

    const evidenceCount = hitValid + hitAlt;
    const zeroEvidence = evidenceCount === 0;

    // 7-category rubric (total = 100)
    const scopeScore = scopeOk ? 10 : 0;
    const hypScore = hypOk ? 15 : 0;
    let evidenceScore = Math.min(20, (hitValid * 8) + (hitAlt * 5));
    if (hitInvalid > 0) evidenceScore = Math.max(0, evidenceScore - (hitInvalid * 8));
    const reasoningScore = (evidenceCount >= 2 && rcOk) ? 20 : ((evidenceCount >= 1 && rcOk) ? 10 : 0);
    const rootScore = rcOk ? 15 : 0;
    const fixScore = fixOk ? 10 : 0;
    const verifyRollbackScore = verifyOk ? 10 : 0;

    const hintPenalty = mode === 'GUIDED' ? Math.min(15, hintsUsed * 5) : 0;
    const timeoutPenalty = timedOut ? 15 : 0;
    let total = scopeScore + hypScore + evidenceScore + reasoningScore + rootScore + fixScore + verifyRollbackScore;
    if (disruptiveSelected) total = Math.max(0, total - 30);
    total = Math.max(0, total - hintPenalty - timeoutPenalty);
    if (zeroEvidence) total = Math.min(total, 35);
    total = Math.max(0, Math.min(100, total));

    const grade = mode === 'LEARN'
      ? 'PRACTICE_ONLY'
      : (total >= 85 ? 'PRINCIPAL_READY' : total >= 65 ? 'SENIOR_SOLID' : 'NEEDS_EVIDENCE');

    return {
      valid: true,
      challengeId: ch.id,
      mode,
      competitiveGrade: mode !== 'LEARN',
      hintsUsed,
      elapsedSec,
      timeLimitSec: mode === 'TIMED_INTERVIEW' ? timeLimitSec : null,
      timedOut,
      totalScore: total,
      grade,
      zeroEvidence,
      deduplicatedProbeCount: uniqueProbes.length,
      ignoredUnknownProbes,
      answerKey: mode === 'LEARN' ? {
        scope: ch.scopes.find((s) => s.correct)?.id,
        hypothesis: ch.hypotheses.find((h) => h.correct)?.id,
        rootCause: ch.rootCauses.find((r) => r.correct)?.id,
        fix: ch.fixes.find((f) => f.correct)?.id,
        verification: ch.verifications.find((v) => v.correct)?.id
      } : null,
      breakdown: {
        scope: scopeScore,
        hypothesis: hypScore,
        evidence: evidenceScore,
        reasoning: reasoningScore,
        rootCause: rootScore,
        remediation: fixScore,
        verifyAndRollback: verifyRollbackScore,
        hintPenalty: -hintPenalty,
        timeoutPenalty: -timeoutPenalty,
        disruptivePenalty: disruptiveSelected ? -30 : 0,
        invalidProbePenalty: hitInvalid * -8
      }
    };
  }

  // =========================================================================
  // INTERACTIVE BROWSER UI RENDERER (#/academy/sdwan)
  // =========================================================================
  function renderSdwanTools(work, state, esc) {
    const safeEsc = typeof esc === 'function' ? esc : DEFAULT_ESC;
    const lang = ['en', 'uk', 'pl'].includes(state?.lang) ? state.lang : 'en';
    const note = EDUCATIONAL_NOTE[lang] || EDUCATIONAL_NOTE.en;

    const L = {
      en: {
        h: 'Cisco Catalyst SD-WAN Engineering Workbench (10 Interactive Tools)', run: 'Evaluate', reset: 'Reset', raw: 'Advanced: Raw JSON Evidence',
        tab1: '1. WAN Designer', tab2: '2. Control Plane', tab3: '3. OMP Best-Path', tab4: '4. TLOC & BFD', tab5: '5. AAR Time-Series', tab6: '6. Policy Editor', tab7: '7. QoS & MTU', tab8: '8. Packet Walk', tab9: '9. Migration Planner', tab10: '10. Incident Challenge',
        modeChallenge: 'Challenge Mode', modeGuided: 'Guided Mode (Hints)', modeLearn: 'Learn Mode (Explained)', modeTimed: 'Timed Interview',
        hintBtn: 'Show Hint (-5 pts)', hintText: 'Focus on transport/control evidence before changing configuration.',
        submitBtn: 'Submit Engineering Assessment', remaining: 'Remaining', timedOut: 'TIMED OUT',
        scoreLbl: 'Score', gradeLbl: 'Grade', modeLbl: 'Mode', cappedLbl: 'Capped: zero evidence collected',
        decisionLbl: 'Decision', makespanLbl: 'Makespan', mandatoryLbl: 'Mandatory',
        incidentLbl: 'Incident', scopeLbl: '1. Scope', hypLbl: '2. Hypothesis', probesLbl: '3. Diagnostic Probes',
        rcLbl: '4. Root Cause', fixLbl: '5. Corrective Action', verLbl: '6. Verification & Rollback',
        minLbl: 'min', siteCol: 'Site', techCol: 'Tech', windowCol: 'Start–End (m)', fitsCol: 'Fits?', yes: 'YES', no: 'NO',
        retryBtn: 'Retry / New Attempt', lockedNote: 'Attempt locked after submission/expiration.'
      },
      uk: {
        h: 'Інженерний стенд Cisco Catalyst SD-WAN (10 інтерактивних інструментів)', run: 'Розрахувати', reset: 'Скинути', raw: 'Додатково: JSON-докази',
        tab1: '1. Дизайн WAN', tab2: '2. Control Plane', tab3: '3. OMP Best-Path', tab4: '4. TLOC та BFD', tab5: '5. AAR Time-Series', tab6: '6. Політики', tab7: '7. QoS і MTU', tab8: '8. Шлях пакета', tab9: '9. План міграції', tab10: '10. Інцидент-челендж',
        modeChallenge: 'Режим Challenge', modeGuided: 'Режим Guided (підказки)', modeLearn: 'Режим Learn (пояснення)', modeTimed: 'Інтервʼю на час',
        hintBtn: 'Показати підказку (-5 балів)', hintText: 'Спершу перевірте докази транспорту та control plane перед змінами конфігурації.',
        submitBtn: 'Надіслати інженерне рішення', remaining: 'Залишилось', timedOut: 'ЧАС ВИЧЕРПАНО',
        scoreLbl: 'Бал', gradeLbl: 'Оцінка', modeLbl: 'Режим', cappedLbl: 'Обмежено: нуль зібраних доказів',
        decisionLbl: 'Рішення', makespanLbl: 'Тривалість', mandatoryLbl: 'Обовʼязкові',
        incidentLbl: 'Інцидент', scopeLbl: '1. Межі (Scope)', hypLbl: '2. Гіпотеза', probesLbl: '3. Діагностичні проби',
        rcLbl: '4. Першопричина', fixLbl: '5. Виправлення', verLbl: '6. Верифікація та відкат',
        minLbl: 'хв', siteCol: 'Сайт', techCol: 'Інженер', windowCol: 'Початок–Кінець (хв)', fitsCol: 'Вміщується?', yes: 'ТАК', no: 'НІ',
        retryBtn: 'Повторити / Нова спроба', lockedNote: 'Спробу заблоковано після надсилання або закінчення часу.'
      },
      pl: {
        h: 'Stanowisko inżynierskie Cisco Catalyst SD-WAN (10 interaktywnych narzędzi)', run: 'Oblicz', reset: 'Resetuj', raw: 'Zaawansowane: dowody JSON',
        tab1: '1. Projekt WAN', tab2: '2. Control Plane', tab3: '3. OMP Best-Path', tab4: '4. TLOC i BFD', tab5: '5. AAR Time-Series', tab6: '6. Polityki', tab7: '7. QoS i MTU', tab8: '8. Ścieżka pakietu', tab9: '9. Plan migracji', tab10: '10. Incydent',
        modeChallenge: 'Tryb Challenge', modeGuided: 'Tryb Guided (podpowiedzi)', modeLearn: 'Tryb Learn (wyjaśnienia)', modeTimed: 'Rozmowa na czas',
        hintBtn: 'Pokaż podpowiedź (-5 pkt)', hintText: 'Najpierw sprawdź dowody transportu i control plane przed zmianą konfiguracji.',
        submitBtn: 'Zatwierdź ocenę inżynierską', remaining: 'Pozostało', timedOut: 'CZAS MINĄŁ',
        scoreLbl: 'Wynik', gradeLbl: 'Ocena', modeLbl: 'Tryb', cappedLbl: 'Limit: brak zebranych dowodów',
        decisionLbl: 'Decyzja', makespanLbl: 'Czas całkowity', mandatoryLbl: 'Obowiązkowe',
        incidentLbl: 'Incydent', scopeLbl: '1. Zakres (Scope)', hypLbl: '2. Hipoteza', probesLbl: '3. Próby diagnostyczne',
        rcLbl: '4. Przyczyna źródłowa', fixLbl: '5. Działanie naprawcze', verLbl: '6. Weryfikacja i rollback',
        minLbl: 'min', siteCol: 'Lokalizacja', techCol: 'Inżynier', windowCol: 'Start–Koniec (m)', fitsCol: 'Mieści się?', yes: 'TAK', no: 'NIE',
        retryBtn: 'Ponów / Nowa próba', lockedNote: 'Próba zablokowana po wysłaniu lub upływie czasu.'
      }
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
    const jsonDetails = (obj) => `<details style="margin-top:8px"><summary>${safeEsc(L.raw)}</summary><pre style="white-space:pre-wrap;overflow:auto;max-height:260px;padding:8px;border-radius:6px;background:rgba(0,0,0,.22)">${safeEsc(JSON.stringify(obj, null, 2))}</pre></details>`;
    let activeTimer = null;
    let removeWakeListener = () => {};
    const stopTimer = () => { removeWakeListener(); removeWakeListener = () => {}; if (activeTimer !== null) { clearInterval(activeTimer); activeTimer = null; } };
    if (typeof window !== 'undefined' && window.addEventListener) {
      window.addEventListener('hashchange', stopTimer, { once: true });
    }

    const drawTab = (tab) => {
      stopTimer();
      work.querySelectorAll('.sdwan-tab').forEach((b) => b.classList.toggle('active', Number(b.dataset.tab) === tab));
      if (tab === 1) {
        panel.innerHTML = `<h3>${safeEsc(L.tab1)}</h3>
          <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:8px">
            <label>Sites <input id="sdw-sites" type="number" value="50" min="1" max="10000" style="width:80px"></label>
            <label>Regions <input id="sdw-reg" type="number" value="3" min="1" max="20" style="width:65px"></label>
            <label>Branch Mbps <input id="sdw-bw" type="number" value="200" min="5" max="40000" style="width:85px"></label>
            <label><input id="sdw-ot" type="checkbox" checked> Manufacturing OT</label>
            <label><input id="sdw-dual" type="checkbox" checked> Dual Router</label>
            <button type="button" id="sdw-go">${safeEsc(L.run)}</button>
          </div><div id="sdw-out"></div>`;
        const run = () => {
          const r = designWanArchitecture({
            sites: Number(panel.querySelector('#sdw-sites').value),
            regions: Number(panel.querySelector('#sdw-reg').value),
            branchBandwidthMbps: Number(panel.querySelector('#sdw-bw').value),
            hasManufacturingOt: panel.querySelector('#sdw-ot').checked,
            otVrfIsolation: panel.querySelector('#sdw-ot').checked,
            dualRouterSites: panel.querySelector('#sdw-dual').checked
          });
          panel.querySelector('#sdw-out').innerHTML = `<p><strong>Topology:</strong> ${safeEsc(r.topology)} · <strong>Branch:</strong> ${safeEsc(r.branchPlatform)} · <strong>Hub:</strong> ${safeEsc(r.hubPlatform)}</p>${r.warnings.length ? `<ul>${r.warnings.map((w) => `<li>${safeEsc(w)}</li>`).join('')}</ul>` : '<p>No critical SPOF warnings.</p>'}${jsonDetails(r)}`;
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
          const r = simulateControlConnections({
            protocol: panel.querySelector('#sdw-proto').value,
            natType: panel.querySelector('#sdw-nat').value,
            firewallPermitsControl: panel.querySelector('#sdw-fw').checked,
            orgMatch: panel.querySelector('#sdw-org').checked,
            certValid: panel.querySelector('#sdw-cert').checked,
            serialAuthorized: panel.querySelector('#sdw-ser').checked
          });
          panel.querySelector('#sdw-out').innerHTML = `<p><strong>Final State:</strong> ${safeEsc(r.finalState)} (${safeEsc(r.protocol)}/${r.port})</p><ul>${r.steps.map((s) => `<li><b>[${s.status}]</b> ${safeEsc(s.step)}: ${safeEsc(s.detail)}</li>`).join('')}</ul>${jsonDetails(r)}`;
        };
        panel.querySelector('#sdw-go').onclick = run; run();
      } else if (tab === 3) {
        let cands = [
          { id: 'hub1-mpls', adminDistance: 251, preference: 100, tlocPreference: 200, originType: 'ospf_intra', originMetric: 20, tlocResolved: true, policyRejected: false, systemIp: '10.10.0.1' },
          { id: 'hub2-inet', adminDistance: 20, preference: 100, tlocPreference: 100, originType: 'bgp_external', originMetric: 10, tlocResolved: true, policyRejected: false, systemIp: '10.10.0.2' }
        ];
        const drawOmp = () => {
          panel.innerHTML = `<h3>${safeEsc(L.tab3)}</h3>
            <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:8px">
              <label>Context <select id="sdw-omp-ctx">${OMP_CONTEXTS.map((c) => `<option value="${c}">${c}</option>`).join('')}</select></label>
              <label>ECMP <input id="sdw-omp-ecmp" type="number" value="4" min="1" max="16" style="width:60px"></label>
              <button type="button" id="sdw-omp-add">+ Add Route</button>
              <button type="button" id="sdw-omp-run">${safeEsc(L.run)}</button>
            </div>
            <div style="overflow:auto"><table style="width:100%;border-collapse:collapse;font-size:0.85em">
              <thead><tr><th>ID</th><th>Local AD</th><th>OMP Pref</th><th>TLOC Pref</th><th>Origin</th><th>TLOC OK</th><th>Pol Rej</th><th></th></tr></thead>
              <tbody>${cands.map((c, i) => `<tr>
                <td><input data-i="${i}" data-k="id" value="${safeEsc(c.id)}" style="width:90px"></td>
                <td><input data-i="${i}" data-k="adminDistance" type="number" value="${c.adminDistance}" style="width:60px"></td>
                <td><input data-i="${i}" data-k="preference" type="number" value="${c.preference}" style="width:65px"></td>
                <td><input data-i="${i}" data-k="tlocPreference" type="number" value="${c.tlocPreference}" style="width:65px"></td>
                <td><select data-i="${i}" data-k="originType">${Object.keys(OMP_ORIGIN_RANK).filter((o) => o !== 'unknown').map((o) => `<option value="${o}" ${c.originType === o ? 'selected' : ''}>${o}</option>`).join('')}</select></td>
                <td><input data-i="${i}" data-k="tlocResolved" type="checkbox" ${c.tlocResolved ? 'checked' : ''}></td>
                <td><input data-i="${i}" data-k="policyRejected" type="checkbox" ${c.policyRejected ? 'checked' : ''}></td>
                <td><button type="button" class="sdw-omp-del" data-i="${i}">✕</button></td>
              </tr>`).join('')}</tbody>
            </table></div><div id="sdw-out" style="margin-top:8px"></div>`;
          const run = () => {
            const ctx = panel.querySelector('#sdw-omp-ctx').value;
            const ecmp = Number(panel.querySelector('#sdw-omp-ecmp').value);
            const r = selectOmpBestPath(cands, { context: ctx, ecmpLimit: ecmp });
            panel.querySelector('#sdw-out').innerHTML = `<p><strong>Winner:</strong> ${safeEsc(r.bestPaths.join(', ') || 'NONE')} · <strong>Rule:</strong> ${safeEsc(r.winningRule)} · <strong>AD used:</strong> ${r.adUsed ? 'YES (local)' : 'NO (Controller ignores local AD)'}</p><p><small>${safeEsc(r.note || '')}</small></p>${jsonDetails(r)}`;
          };
          panel.querySelectorAll('input[data-k],select[data-k]').forEach((el) => {
            el.onchange = () => {
              const i = Number(el.dataset.i), k = el.dataset.k;
              cands[i][k] = el.type === 'checkbox' ? el.checked : (el.type === 'number' ? Number(el.value) : el.value);
              run();
            };
          });
          panel.querySelectorAll('.sdw-omp-del').forEach((b) => { b.onclick = () => { if (cands.length > 1) { cands.splice(Number(b.dataset.i), 1); drawOmp(); } }; });
          panel.querySelector('#sdw-omp-add').onclick = () => { cands.push({ id: `path-${cands.length + 1}`, adminDistance: 251, preference: 100, tlocPreference: 100, originType: 'bgp_internal', originMetric: 0, tlocResolved: true, policyRejected: false, systemIp: `10.10.0.${cands.length + 1}` }); drawOmp(); };
          panel.querySelector('#sdw-omp-ctx').onchange = run;
          panel.querySelector('#sdw-omp-run').onclick = run;
          run();
        };
        drawOmp();
      } else if (tab === 4) {
        panel.innerHTML = `<h3>${safeEsc(L.tab4)}</h3>
          <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:8px">
            <label>Local <select id="sdw-lc"><option>mpls</option><option>biz-internet</option><option>public-internet</option><option>lte</option></select></label>
            <label>Remote <select id="sdw-rc"><option>mpls</option><option>biz-internet</option><option>public-internet</option><option>lte</option></select></label>
            <label><input id="sdw-res" type="checkbox"> Restrict</label>
            <label>Hello ms <input id="sdw-h" type="number" value="1000" style="width:75px"></label>
            <label>Mult <input id="sdw-m" type="number" value="7" style="width:55px"></label>
            <button type="button" id="sdw-go">${safeEsc(L.run)}</button>
          </div><div id="sdw-out"></div>`;
        const run = () => {
          const r = simulateTlocBfd({
            localColor: panel.querySelector('#sdw-lc').value,
            remoteColor: panel.querySelector('#sdw-rc').value,
            localRestrict: panel.querySelector('#sdw-res').checked,
            helloIntervalMs: Number(panel.querySelector('#sdw-h').value),
            multiplier: Number(panel.querySelector('#sdw-m').value)
          });
          panel.querySelector('#sdw-out').innerHTML = `<p><strong>State:</strong> ${safeEsc(r.state)} · <strong>BFD Detect:</strong> ${r.bfdDetectionMs} ms · <strong>AAR Window:</strong> ${r.aarWindowMin} min</p><p>${safeEsc(r.reason)}</p>${jsonDetails(r)}`;
        };
        panel.querySelector('#sdw-go').onclick = run; run();
      } else if (tab === 5) {
        panel.innerHTML = `<h3>${safeEsc(L.tab5)}</h3>
          <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:8px">
            <label>Max Latency ms <input id="sdw-aar-lat" type="number" value="80" style="width:70px"></label>
            <label>Max Loss % <input id="sdw-aar-loss" type="number" value="1" step="0.5" style="width:65px"></label>
            <label>MPLS t2 Latency <input id="sdw-aar-m2" type="number" value="140" style="width:70px"></label>
            <label><input id="sdw-aar-strict" type="checkbox"> Strict Drop</label>
            <button type="button" id="sdw-go">${safeEsc(L.run)}</button>
          </div><div id="sdw-out"></div>`;
        const run = () => {
          const r = evaluateAarTimeSeries({
            preferredColor: 'mpls', backupPreferredColor: 'biz-internet',
            strict: panel.querySelector('#sdw-aar-strict').checked,
            sla: { latencyMs: Number(panel.querySelector('#sdw-aar-lat').value), lossPct: Number(panel.querySelector('#sdw-aar-loss').value), jitterMs: 25 },
            samples: [
              { interval: 1, tunnels: { mpls: { latencyMs: 30, lossPct: 0, jitterMs: 5 }, 'biz-internet': { latencyMs: 45, lossPct: 0, jitterMs: 10 } } },
              { interval: 2, tunnels: { mpls: { latencyMs: Number(panel.querySelector('#sdw-aar-m2').value), lossPct: 2.5, jitterMs: 40 }, 'biz-internet': { latencyMs: 48, lossPct: 0.2, jitterMs: 12 } } },
              { interval: 3, tunnels: { mpls: { latencyMs: 35, lossPct: 0, jitterMs: 6 }, 'biz-internet': { latencyMs: 50, lossPct: 0.1, jitterMs: 11 } } }
            ]
          });
          if (!r.valid) { panel.querySelector('#sdw-out').innerHTML = `<p style="color:#f87171"><b>ERROR:</b> ${safeEsc(r.error)}</p>`; return; }
          panel.querySelector('#sdw-out').innerHTML = `<ul>${r.timeline.map((t) => `<li><b>t${t.interval}:</b> ${safeEsc(t.chosen)} (${safeEsc(t.reason)}, ${safeEsc(t.healthState)})</li>`).join('')}</ul>${jsonDetails(r)}`;
        };
        panel.querySelector('#sdw-go').onclick = run; run();
      } else if (tab === 6) {
        let rules = [
          { seq: 10, name: 'Drop-Legacy-Subnet', vpn: 10, app: 'any', dstPrefix: '10.0.0.0/8', action: 'drop', enabled: true },
          { seq: 20, name: 'Allow-ERP', vpn: 10, app: 'erp', dstPrefix: '10.1.1.1/32', action: 'accept', enabled: true }
        ];
        const drawPol = () => {
          panel.innerHTML = `<h3>${safeEsc(L.tab6)}</h3>
            <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:8px">
              <label>Packet Dst CIDR <input id="sdw-pol-dst" value="10.1.1.1/32" style="width:130px"></label>
              <label>VPN <input id="sdw-pol-vpn" type="number" value="10" style="width:65px"></label>
              <label>App <input id="sdw-pol-app" value="erp" style="width:80px"></label>
              <button type="button" id="sdw-pol-add">+ Rule</button>
              <button type="button" id="sdw-pol-run">${safeEsc(L.run)}</button>
            </div>
            <div style="overflow:auto"><table style="width:100%;border-collapse:collapse;font-size:0.85em">
              <thead><tr><th>On</th><th>Seq</th><th>Name</th><th>Dst CIDR</th><th>Action</th><th></th></tr></thead>
              <tbody>${rules.map((r, i) => `<tr>
                <td><input type="checkbox" data-i="${i}" data-k="enabled" ${r.enabled ? 'checked' : ''}></td>
                <td><input type="number" data-i="${i}" data-k="seq" value="${r.seq}" style="width:55px"></td>
                <td><input data-i="${i}" data-k="name" value="${safeEsc(r.name)}" style="width:130px"></td>
                <td><input data-i="${i}" data-k="dstPrefix" value="${safeEsc(r.dstPrefix)}" style="width:120px"></td>
                <td><select data-i="${i}" data-k="action"><option ${r.action === 'accept' ? 'selected' : ''}>accept</option><option ${r.action === 'drop' ? 'selected' : ''}>drop</option></select></td>
                <td><button type="button" class="sdw-pol-del" data-i="${i}">✕</button></td>
              </tr>`).join('')}</tbody>
            </table></div><div id="sdw-out" style="margin-top:8px"></div>`;
          const run = () => {
            const r = simulateCentralPolicy(rules, {
              dstPrefix: panel.querySelector('#sdw-pol-dst').value,
              vpn: Number(panel.querySelector('#sdw-pol-vpn').value),
              app: panel.querySelector('#sdw-pol-app').value
            });
            if (!r.valid) { panel.querySelector('#sdw-out').innerHTML = `<p style="color:#f87171"><b>ERROR:</b> ${safeEsc(r.error)}</p>`; return; }
            panel.querySelector('#sdw-out').innerHTML = `<p><strong>Matched:</strong> seq ${r.matchedSeq ?? 'default'} (${safeEsc(r.matchedName)}) → <strong>${safeEsc(r.action.toUpperCase())}</strong> · <strong>Shadowed:</strong> ${r.shadowedRules.length}</p>${jsonDetails(r)}`;
          };
          panel.querySelectorAll('input[data-k],select[data-k]').forEach((el) => {
            el.onchange = () => {
              const i = Number(el.dataset.i), k = el.dataset.k;
              rules[i][k] = el.type === 'checkbox' ? el.checked : (el.type === 'number' ? Number(el.value) : el.value);
              run();
            };
          });
          panel.querySelectorAll('.sdw-pol-del').forEach((b) => { b.onclick = () => { if (rules.length > 1) { rules.splice(Number(b.dataset.i), 1); drawPol(); } }; });
          panel.querySelector('#sdw-pol-add').onclick = () => { rules.push({ seq: (rules.length + 1) * 10, name: `Rule-${rules.length + 1}`, vpn: 10, app: 'any', dstPrefix: '10.2.0.0/16', action: 'accept', enabled: true }); drawPol(); };
          panel.querySelector('#sdw-pol-run').onclick = run;
          run();
        };
        drawPol();
      } else if (tab === 7) {
        panel.innerHTML = `<h3>${safeEsc(L.tab7)}</h3>
          <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:8px">
            <label>BW Mbps <input id="sdw-qbw" type="number" value="100" style="width:80px"></label>
            <label>Outer MTU <input id="sdw-qmtu" type="number" value="1500" style="width:80px"></label>
            <label>Voice % <input id="sdw-qv" type="number" value="20" style="width:60px"></label>
            <button type="button" id="sdw-go">${safeEsc(L.run)}</button>
          </div><div id="sdw-out"></div>`;
        const run = () => {
          const r = calculateWanQos({
            linkBandwidthMbps: Number(panel.querySelector('#sdw-qbw').value),
            outerMtu: Number(panel.querySelector('#sdw-qmtu').value),
            voicePct: Number(panel.querySelector('#sdw-qv').value)
          });
          panel.querySelector('#sdw-out').innerHTML = `<p><strong>Effective MTU:</strong> ${r.effectiveTunnelMtu} B · <strong>TCP MSS:</strong> ${r.recommendedTcpMss} B (${safeEsc(r.overheadAssumption)})</p>${r.warnings.length ? `<ul>${r.warnings.map((w) => `<li>${safeEsc(w)}</li>`).join('')}</ul>` : ''}${jsonDetails(r)}`;
        };
        panel.querySelector('#sdw-go').onclick = run; run();
      } else if (tab === 8) {
        panel.innerHTML = `<h3>${safeEsc(L.tab8)}</h3>
          <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:8px">
            <select id="sdw-flow">
              <option value="branch-to-branch">branch-to-branch</option>
              <option value="branch-to-dc">branch-to-dc</option>
              <option value="branch-to-cloud">branch-to-cloud</option>
              <option value="local-dia">local-dia</option>
              <option value="central-dia">central-dia</option>
            </select>
            <label>BFD <select id="sdw-pw-bfd"><option>PASS</option><option>FAIL</option><option>UNKNOWN</option></select></label>
            <label>Return Route <select id="sdw-pw-ret"><option>PASS</option><option>FAIL</option><option>UNKNOWN</option></select></label>
            <label>MTU <select id="sdw-pw-mtu"><option>PASS</option><option>FAIL</option><option>UNKNOWN</option></select></label>
            <button type="button" id="sdw-go">${safeEsc(L.run)}</button>
          </div><div id="sdw-out"></div>`;
        const run = () => {
          const r = walkSdwanPacket({
            flowKey: panel.querySelector('#sdw-flow').value,
            bfdUp: panel.querySelector('#sdw-pw-bfd').value,
            returnRoute: panel.querySelector('#sdw-pw-ret').value,
            mtuOk: panel.querySelector('#sdw-pw-mtu').value
          });
          panel.querySelector('#sdw-out').innerHTML = `<p><strong>Outcome:</strong> ${safeEsc(r.outcome)}${r.firstFailure ? ` · <strong>First Failure:</strong> ${safeEsc(r.firstFailure.stage)}` : ''}</p><ul>${r.hops.map((h) => `<li>${safeEsc(h)}</li>`).join('')}</ul>${jsonDetails(r)}`;
        };
        panel.querySelector('#sdw-go').onclick = run; run();
      } else if (tab === 9) {
        panel.innerHTML = `<h3>${safeEsc(L.tab9)}</h3>
          <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:8px">
            <label>Pilot <select id="sdw-mig-pilot"><option value="NOT_RUN">NOT_RUN</option><option value="PASS">PASS</option><option value="FAIL">FAIL</option></select></label>
            <label>Sites <input id="sdw-ms" type="number" value="3" min="1" max="500" style="width:65px"></label>
            <label>Techs <input id="sdw-mt" type="number" value="2" min="1" max="50" style="width:60px"></label>
            <label>Work (m) <input id="sdw-mwork" type="number" value="60" min="15" max="480" style="width:65px"></label>
            <label>Window (m) <input id="sdw-mw" type="number" value="120" min="30" max="1440" style="width:75px"></label>
            <button type="button" id="sdw-go">${safeEsc(L.run)}</button>
          </div>
          <div style="display:grid;gap:4px;margin-bottom:8px">${SDWAN_GATES.map((g) => `<label style="display:flex;justify-content:space-between;gap:8px;font-size:0.85em"><span>[${g.kind}] ${safeEsc(g.label)}</span><select class="sdw-gate-sel" data-gid="${g.id}"><option value="NOT_CHECKED">NOT_CHECKED</option><option value="PASS">PASS</option><option value="FAIL">FAIL</option><option value="UNKNOWN">UNKNOWN</option><option value="STALE">STALE</option><option value="NOT_APPLICABLE">NOT_APPLICABLE</option></select></label>`).join('')}</div>
          <div id="sdw-out"></div>`;
        const run = () => {
          const gates = {};
          panel.querySelectorAll('.sdw-gate-sel').forEach((s) => { gates[s.dataset.gid] = s.value; });
          const r = planSdwanMigration({
            pilotStatus: panel.querySelector('#sdw-mig-pilot').value,
            sitesCount: Number(panel.querySelector('#sdw-ms').value),
            technicians: Number(panel.querySelector('#sdw-mt').value),
            minutesPerSite: Number(panel.querySelector('#sdw-mwork').value),
            prepMinutes: 0, validationMinutes: 0, rollbackReserveMinutes: 0,
            windowMinutes: Number(panel.querySelector('#sdw-mw').value),
            gates
          });
          const schedHtml = `<table style="width:100%;font-size:0.82em;border-collapse:collapse;margin-top:6px"><thead><tr><th>${safeEsc(L.siteCol)}</th><th>${safeEsc(L.techCol)}</th><th>${safeEsc(L.windowCol)}</th><th>${safeEsc(L.fitsCol)}</th></tr></thead><tbody>${r.assignments.slice(0, 12).map((a) => `<tr><td>${safeEsc(a.name)}</td><td>${safeEsc(a.technician)}</td><td>${a.startMin}–${a.endMin}</td><td>${a.fitsSiteWindow ? safeEsc(L.yes) : safeEsc(L.no)}</td></tr>`).join('')}</tbody></table>`;
          panel.querySelector('#sdw-out').innerHTML = `<p><strong>${safeEsc(L.decisionLbl)}:</strong> ${safeEsc(r.decision)} · <strong>${safeEsc(L.makespanLbl)}:</strong> ${r.makespanMin}${safeEsc(L.minLbl)} (${safeEsc(r.scheduleOptimality)}) · <strong>${safeEsc(L.mandatoryLbl)}:</strong> ${r.mandatoryPassed}/${r.mandatoryTotal}</p><ul>${r.reasons.map((x) => `<li>${safeEsc(x)}</li>`).join('')}</ul>${schedHtml}${jsonDetails(r)}`;
        };
        panel.querySelector('#sdw-go').onclick = run;
        panel.querySelectorAll('.sdw-gate-sel').forEach((s) => { s.onchange = run; });
        panel.querySelector('#sdw-mig-pilot').onchange = run;
        run();
      } else {
        let activeCh = SDWAN_CHALLENGES[0];
        let activeMode = 'CHALLENGE';
        let selectedLimitSec = 180;
        let hintsUsed = 0;

        let submitted = false;
        let attemptSeq = 0;
        const drawCh = () => {
          stopTimer();
          hintsUsed = 0; submitted = false;
          const attemptId = `${activeCh.id}-${activeMode}-${++attemptSeq}-${Date.now()}`;
          panel.innerHTML = `<h3>${safeEsc(L.tab10)}</h3>
            <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:8px">
              <select id="sdw-ch-sel">${SDWAN_CHALLENGES.map((c) => `<option value="${c.id}" ${c.id === activeCh.id ? 'selected' : ''}>${safeEsc(c.title)}</option>`).join('')}</select>
              <select id="sdw-ch-mode">
                <option value="CHALLENGE" ${activeMode === 'CHALLENGE' ? 'selected' : ''}>${safeEsc(L.modeChallenge)}</option>
                <option value="GUIDED" ${activeMode === 'GUIDED' ? 'selected' : ''}>${safeEsc(L.modeGuided)}</option>
                <option value="LEARN" ${activeMode === 'LEARN' ? 'selected' : ''}>${safeEsc(L.modeLearn)}</option>
                <option value="TIMED_INTERVIEW" ${activeMode === 'TIMED_INTERVIEW' ? 'selected' : ''}>${safeEsc(L.modeTimed)}</option>
              </select>
              ${activeMode === 'TIMED_INTERVIEW' ? `<select id="sdw-ch-limit"><option value="180" ${selectedLimitSec === 180 ? 'selected' : ''}>3 ${safeEsc(L.minLbl)}</option><option value="300" ${selectedLimitSec === 300 ? 'selected' : ''}>5 ${safeEsc(L.minLbl)}</option><option value="600" ${selectedLimitSec === 600 ? 'selected' : ''}>10 ${safeEsc(L.minLbl)}</option><option value="900" ${selectedLimitSec === 900 ? 'selected' : ''}>15 ${safeEsc(L.minLbl)}</option></select>` : ''}
              ${activeMode === 'GUIDED' ? `<button type="button" id="sdw-ch-hint">${safeEsc(L.hintBtn)}</button>` : ''}
              <button type="button" id="sdw-ch-reset">${safeEsc(L.retryBtn)}</button>
              <span id="sdw-ch-timer" style="align-self:center;font-weight:700"></span>
            </div>
            <p><strong>${safeEsc(L.incidentLbl)}:</strong> ${safeEsc(activeCh.businessImpact)} <em>${safeEsc(activeCh.symptom)}</em></p>
            <div id="sdw-ch-hint-box" style="margin-bottom:6px;font-size:0.88em"></div>
            <div id="sdw-ch-form" style="display:grid;gap:8px;font-size:0.9em">
              <div><b>${safeEsc(L.scopeLbl)}:</b><br>${activeCh.scopes.map((s) => `<label><input type="radio" name="sdw-scope" value="${s.id}"> ${safeEsc(s.label)}</label><br>`).join('')}</div>
              <div><b>${safeEsc(L.hypLbl)}:</b><br>${activeCh.hypotheses.map((h) => `<label><input type="radio" name="sdw-hyp" value="${h.id}"> ${safeEsc(h.label)}</label><br>`).join('')}</div>
              <div><b>${safeEsc(L.probesLbl)}:</b><br>${activeCh.probes.map((p) => `<label><input type="checkbox" class="sdw-ch-probe" value="${safeEsc(p.id)}"> ${safeEsc(p.label)}${activeMode === 'LEARN' ? ` <small>— ${safeEsc(p.evidence)}</small>` : ''}</label><br>`).join('')}</div>
              <div><b>${safeEsc(L.rcLbl)}:</b><br>${activeCh.rootCauses.map((r) => `<label><input type="radio" name="sdw-rc" value="${r.id}"> ${safeEsc(r.label)}</label><br>`).join('')}</div>
              <div><b>${safeEsc(L.fixLbl)}:</b><br>${activeCh.fixes.map((f) => `<label><input type="radio" name="sdw-fix" value="${f.id}"> ${safeEsc(f.label)}</label><br>`).join('')}</div>
              <div><b>${safeEsc(L.verLbl)}:</b><br>${activeCh.verifications.map((v) => `<label><input type="radio" name="sdw-ver" value="${v.id}"> ${safeEsc(v.label)}</label><br>`).join('')}</div>
            </div>
            <button type="button" id="sdw-ch-submit" style="margin-top:8px">${safeEsc(L.submitBtn)}</button>
            <div id="sdw-out" style="margin-top:8px"></div>`;
          const lockForm = () => {
            panel.querySelectorAll('#sdw-ch-form input, #sdw-ch-submit, #sdw-ch-hint').forEach((el) => { el.disabled = true; });
          };
          const clock = interviewClock(selectedLimitSec);
          const submit = () => {
            if (submitted) return; // exactly one score per attempt
            submitted = true;
            stopTimer();
            lockForm();
            const selectedProbes = [...panel.querySelectorAll('.sdw-ch-probe:checked')].map((el) => el.value);
            const finalElapsed = activeMode === 'TIMED_INTERVIEW' ? clock().elapsed : 0;
            const r = scoreSdwanChallenge({
              challengeId: activeCh.id,
              mode: activeMode,
              hintsUsed,
              elapsedSec: finalElapsed,
              timeLimitSec: selectedLimitSec,
              selectedScope: panel.querySelector('input[name="sdw-scope"]:checked')?.value,
              selectedHypothesis: panel.querySelector('input[name="sdw-hyp"]:checked')?.value,
              selectedProbes,
              selectedRootCause: panel.querySelector('input[name="sdw-rc"]:checked')?.value,
              selectedFix: panel.querySelector('input[name="sdw-fix"]:checked')?.value,
              selectedVerification: panel.querySelector('input[name="sdw-ver"]:checked')?.value
            });
            try {
              const rec = JSON.parse(localStorage.getItem('sne_academy_v1') || '{}');
              const hist = Array.isArray(rec.sdwanHistory) ? rec.sdwanHistory : [];
              if (!hist.some((h) => h.attemptId === attemptId)) {
                rec.sdwanHistory = [{ attemptId, id: activeCh.id, mode: activeMode, score: r.totalScore, grade: r.grade, elapsedSec: finalElapsed, timeLimitSec: activeMode === 'TIMED_INTERVIEW' ? selectedLimitSec : null, timedOut: r.timedOut, ts: new Date().toISOString() }, ...hist].slice(0, 20);
                localStorage.setItem('sne_academy_v1', JSON.stringify(rec));
              }
            } catch { /* ignore storage errors */ }
            panel.querySelector('#sdw-out').innerHTML = `<p><strong>${safeEsc(L.modeLbl)}:</strong> ${safeEsc(r.mode)} · <strong>${safeEsc(L.scoreLbl)}:</strong> ${r.totalScore}/100 · <strong>${safeEsc(L.gradeLbl)}:</strong> ${safeEsc(r.grade)}${r.timedOut ? ` · <b>${safeEsc(L.timedOut)}</b>` : ''}${r.zeroEvidence ? ` (${safeEsc(L.cappedLbl)})` : ''}</p><p><small>${safeEsc(L.lockedNote)}</small></p>${jsonDetails(r)}`;
          };
          if (activeMode === 'TIMED_INTERVIEW') {
            const tEl = panel.querySelector('#sdw-ch-timer');
            const tick = () => {
              if (panel.isConnected === false) { stopTimer(); return; }
              const { remaining: rem, expired } = clock();
              if (tEl) tEl.textContent = `${L.remaining}: ${rem}s`;
              if (expired) submit();
            };
            activeTimer = setInterval(tick, 1000);
            document.addEventListener?.('visibilitychange', tick);
            removeWakeListener = () => document.removeEventListener?.('visibilitychange', tick);
            tick();
          }
          if (panel.querySelector('#sdw-ch-limit')) {
            panel.querySelector('#sdw-ch-limit').onchange = () => {
              selectedLimitSec = Number(panel.querySelector('#sdw-ch-limit').value) || 180;
              drawCh();
            };
          }
          if (panel.querySelector('#sdw-ch-hint')) {
            panel.querySelector('#sdw-ch-hint').onclick = () => {
              if (submitted) return;
              hintsUsed++;
              panel.querySelector('#sdw-ch-hint-box').innerHTML = `<em>#${hintsUsed}: ${safeEsc(L.hintText)}</em>`;
            };
          }
          panel.querySelector('#sdw-ch-reset').onclick = drawCh;
          panel.querySelector('#sdw-ch-sel').onchange = () => {
            activeCh = SDWAN_CHALLENGES.find((c) => c.id === panel.querySelector('#sdw-ch-sel').value) || SDWAN_CHALLENGES[0];
            drawCh();
          };
          panel.querySelector('#sdw-ch-mode').onchange = () => {
            activeMode = panel.querySelector('#sdw-ch-mode').value;
            drawCh();
          };
          panel.querySelector('#sdw-ch-submit').onclick = () => submit();
        };
        drawCh();
      }
    };

    work.querySelectorAll('.sdwan-tab').forEach((b) => { b.onclick = () => drawTab(Number(b.dataset.tab)); });
    drawTab(1);
  }

  const api = {
    OMP_CONTEXTS,
    OMP_ORIGIN_RANK,
    SDWAN_GATES,
    SDWAN_CHALLENGES,
    PACKET_FLOW_PRESETS,
    parseIpv4CidrStrict,
    designWanArchitecture,
    simulateControlConnections,
    selectOmpBestPath,
    simulateTlocBfd,
    evaluateAarTimeSeries,
    simulateCentralPolicy,
    calculateWanQos,
    walkSdwanPacket,
    planSdwanMigration,
    scheduleNonPreemptiveSites,
    interviewClock, scoreSdwanChallenge,
    renderSdwanTools
  };

  if (typeof module === 'object' && module.exports) module.exports = api;
  if (root && typeof root === 'object') {
    root.SDWAN_TOOLS = api;
    root.renderSdwanTools = renderSdwanTools;
  }
})(typeof window !== 'undefined' ? window : globalThis);
