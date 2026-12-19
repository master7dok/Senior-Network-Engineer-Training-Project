/**
 * Cisco SD-Access Enterprise Fabric Engineering Workbench (#/academy/sda).
 * 100% offline UMD module (zero fetch calls, browser + Node testable).
 * Implements 8 interactive SD-Access tools including the dedicated Border & Fusion
 * Route Analyzer, evidence-based Shared Services policy evaluation (no hardcoded
 * SHARED_SERVICES bypass), 4-mode / 7-category reasoning scorer, and fail-safe
 * 15-gate multi-site migration readiness engine.
 *
 * Disclaimer: Simplified educational models — NOT a replacement for live Cisco
 * Catalyst Center, Catalyst 9000 hardware, ISE, or official CVD sizing validation.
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
    en: 'Simplified educational model — does NOT replace live Catalyst Center, Catalyst 9000 ASIC, ISE, or Cisco Validated Design verification.',
    uk: 'Спрощена навчальна модель — НЕ замінює перевірку на живому Catalyst Center, Catalyst 9000, ISE або офіційний Cisco Validated Design.',
    pl: 'Uproszczony model edukacyjny — NIE zastępuje walidacji na żywym Catalyst Center, Catalyst 9000, ISE ani oficjalnych wytycznych Cisco Validated Design.'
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

  function isValidIpv4(ip) {
    const parts = String(ip || '').trim().split('.');
    if (parts.length !== 4) return false;
    return parts.every((p) => /^\d{1,3}$/.test(p) && !(p.length > 1 && p.startsWith('0')) && Number(p) >= 0 && Number(p) <= 255);
  }

  function ipToInt(ip) {
    return String(ip).split('.').reduce((acc, o) => ((acc << 8) | Number(o)) >>> 0, 0);
  }

  function parseCidr(cidr) {
    const m = String(cidr || '').trim().match(/^(\d+\.\d+\.\d+\.\d+)\/(\d{1,2})$/);
    if (!m || !isValidIpv4(m[1])) return null;
    const prefixLen = Number(m[2]);
    if (prefixLen < 0 || prefixLen > 32) return null;
    const mask = prefixLen === 0 ? 0 : ((0xffffffff << (32 - prefixLen)) >>> 0);
    return { ip: m[1], prefixLen, network: (ipToInt(m[1]) & mask) >>> 0, mask, cidr: `${m[1]}/${prefixLen}` };
  }

  function ipMatchesCidr(ip, cidr) {
    if (!isValidIpv4(ip)) return null;
    const parsed = parseCidr(cidr);
    if (!parsed) return null;
    const matches = ((ipToInt(ip) & parsed.mask) >>> 0) === parsed.network;
    return matches ? parsed : null;
  }

  // =========================================================================
  // 1. LISP MAP-SERVER / MAP-RESOLVER LOOKUP SIMULATOR
  // =========================================================================
  const LISP_DB = [
    { eid: '10.200.10.21', vn: 'CORP_VN', iid: 4099, rloc: '192.0.2.11', role: 'EDGE-01', sgt: 4, state: 'REGISTERED_LOCAL', mode: 'PUB_SUB', mac: '0050.5600.1021' },
    { eid: '10.200.10.22', vn: 'CORP_VN', iid: 4099, rloc: '192.0.2.12', role: 'EDGE-02', sgt: 4, state: 'REGISTERED_ROAMED', mode: 'PUB_SUB', mac: '0050.5600.1022' },
    { eid: '10.200.20.50', vn: 'OT_VN', iid: 4100, rloc: '192.0.2.14', role: 'EDGE-04-PLANT', sgt: 12, state: 'REGISTERED_LOCAL', mode: 'PUB_SUB', mac: '0050.5600.2050' },
    { eid: '10.200.30.10', vn: 'GUEST_VN', iid: 4101, rloc: '192.0.2.21', role: 'EDGE-03', sgt: 10, state: 'REGISTERED_LOCAL', mode: 'MAP_REQUEST_REPLY', mac: '0050.5600.3010' },
    { eid: '10.200.10.99', vn: 'CORP_VN', iid: 4099, rloc: null, role: 'UNKNOWN', sgt: null, state: 'SILENT_HOST_NO_MAP', mode: 'PUB_SUB', mac: null }
  ];

  function simulateLispLookup(opts = {}) {
    const eid = String(opts.eid ?? '10.200.10.21').trim();
    const vn = String(opts.vn ?? 'CORP_VN').trim();
    const sourceRole = String(opts.sourceRole ?? 'EDGE-01').trim();
    const controlMode = opts.controlMode === 'MAP_REQUEST_REPLY' ? 'MAP_REQUEST_REPLY' : (opts.controlMode === 'PUB_SUB' ? 'PUB_SUB' : null);

    if (!isValidIpv4(eid)) return { valid: false, error: `Invalid IPv4 EID "${eid}".` };
    if (!controlMode) return { valid: false, error: 'controlMode must be PUB_SUB or MAP_REQUEST_REPLY.' };

    const entry = LISP_DB.find((e) => e.eid === eid && e.vn === vn);
    const sameVnDefault = '0.0.0.0/0 -> Border RLOC 192.0.2.101 (Internal/External Border)';
    if (!entry) {
      return {
        valid: true, hit: false, eid, vn, controlMode,
        action: 'NEGATIVE_MAP_REPLY_FORWARD_NATIVE', rloc: null,
        steps: [
          `1. ${sourceRole} checks local LISP map-cache in VN=${vn} for ${eid}/32 -> MISS.`,
          `2. ${controlMode === 'PUB_SUB' ? 'Pub/Sub subscription lookup at Control Plane Node' : 'Map-Request sent to Map-Resolver (UDP 4342)'} -> EID not registered in ${vn}.`,
          '3. Negative Map-Reply (Action: Natively-Forward / Drop depending on external prefix) installed in map-cache.',
          `4. Traffic matching default route uses: ${sameVnDefault}.`
        ]
      };
    }
    if (!entry.rloc) {
      return {
        valid: true, hit: false, eid, vn, iid: entry.iid, state: entry.state, controlMode,
        action: 'DROP_OR_ARP_PROBE', rloc: null,
        steps: [
          `1. ${sourceRole} has no /32 map-cache entry for ${eid} (IID ${entry.iid}).`,
          `2. Control Plane reports ${entry.state} (silent host / DHCP not renewed / expired lease).`,
          '3. Border triggers ARP/GLEAN probe on Edge nodes if configured; otherwise packets are dropped until host registers via SISF/ARP/DHCP.'
        ]
      };
    }
    const localHost = entry.role === sourceRole;
    return {
      valid: true, hit: true, eid: entry.eid, vn: entry.vn, iid: entry.iid,
      rloc: entry.rloc, destinationNode: entry.role, sgt: entry.sgt, state: entry.state, controlMode,
      action: localHost ? 'LOCAL_SW_L3_SWITCHING' : 'VXLAN_GPO_ENCAP_TO_RLOC',
      steps: [
        `1. Ingress ${sourceRole} receives packet destined to ${eid} inside VN=${vn} (LISP IID / VXLAN VNI ${entry.iid}).`,
        controlMode === 'PUB_SUB'
          ? `2. Pub/Sub: Control Plane proactively pushed ${eid}/32 -> RLOC ${entry.rloc} (SGT ${entry.sgt}) over TCP/session.`
          : `2. Map-Request/Reply: ${sourceRole} sends Map-Request (UDP 4342) to Map-Resolver; receives Map-Reply -> RLOC ${entry.rloc}.`,
        entry.state === 'REGISTERED_ROAMED'
          ? `3. Host Mobility Note: ${eid} recently roamed; old RLOC received deregister/notify, cache updated to ${entry.rloc}.`
          : `3. Registration state: ${entry.state} (MAC ${entry.mac}).`,
        localHost
          ? `4. Destination resides on local ${sourceRole} Anycast GW — forwarded natively without VXLAN encapsulation.`
          : `4. Encapsulate inner frame with VXLAN-GPO (UDP 4789, VNI ${entry.iid}, SGT ${entry.sgt}) toward underlay RLOC ${entry.rloc}.`
      ]
    };
  }

  // =========================================================================
  // 2. VXLAN-GPO / SD-ACCESS MTU OVERHEAD CALCULATOR
  // =========================================================================
  function calcVxlanMtu(opts = {}) {
    const innerMtu = parseStrictInt(opts.innerMtu, 'innerMtu', { min: 576, max: 9216, defaultVal: 1500 });
    const outerIpVersion = String(opts.outerIpVersion ?? 'ipv4');
    if (outerIpVersion !== 'ipv4' && outerIpVersion !== 'ipv6') {
      throw new Error('outerIpVersion must be "ipv4" or "ipv6"');
    }
    const underlayMtu = parseStrictInt(opts.underlayMtu, 'underlayMtu', { min: 1280, max: 9216, defaultVal: 9100 });
    const innerDot1q = opts.innerDot1q !== false;
    const outerDot1q = Boolean(opts.outerDot1q);
    const trustsecCmd = Boolean(opts.trustsecCmd);
    const macsec = Boolean(opts.macsec);
    const ipsecWan = Boolean(opts.ipsecWan);

    const innerEthHdr = 14 + (innerDot1q ? 4 : 0);
    const vxlanGpoHdr = 8;
    const outerUdpHdr = 8;
    const outerIpHdr = outerIpVersion === 'ipv6' ? 40 : 20;
    const outerEthHdr = 14 + (outerDot1q ? 4 : 0);
    const cmdBytes = trustsecCmd ? 8 : 0;
    const macsecBytes = macsec ? 32 : 0;
    const ipsecBytes = ipsecWan ? 74 : 0;

    const fabricOverheadBytes = outerIpHdr + outerUdpHdr + vxlanGpoHdr + innerEthHdr + cmdBytes + macsecBytes;
    const totalWireBytes = fabricOverheadBytes + outerEthHdr + innerMtu + ipsecBytes;
    const requiredL3UnderlayMtu = innerMtu + innerEthHdr + vxlanGpoHdr + outerUdpHdr + outerIpHdr + cmdBytes + macsecBytes + ipsecBytes;
    const fits = requiredL3UnderlayMtu <= underlayMtu;
    const maxSafeInnerMtu = underlayMtu - (innerEthHdr + vxlanGpoHdr + outerUdpHdr + outerIpHdr + cmdBytes + macsecBytes + ipsecBytes);

    const breakdown = [
      { layer: 'Inner L2 Ethernet + 802.1Q', bytes: innerEthHdr },
      { layer: 'VXLAN-GPO Header (Group Policy / SGT)', bytes: vxlanGpoHdr },
      { layer: 'Outer UDP (dport 4789)', bytes: outerUdpHdr },
      { layer: `Outer ${outerIpVersion.toUpperCase()} Header`, bytes: outerIpHdr }
    ];
    if (cmdBytes) breakdown.push({ layer: 'Cisco TrustSec CMD Header', bytes: cmdBytes });
    if (macsecBytes) breakdown.push({ layer: 'MACsec SecTAG + ICV (conservative)', bytes: macsecBytes });
    if (ipsecBytes) breakdown.push({ layer: 'IPsec WAN Tunnel (conservative)', bytes: ipsecBytes });

    return {
      formula: 'RequiredL3MTU = InnerMTU + InnerL2 + VXLAN-GPO(8) + OuterUDP(8) + OuterIP(20|40) + optional(CMD|MACsec|IPsec)',
      innerMtu, outerIpVersion, underlayMtu, requiredL3UnderlayMtu, fabricOverheadBytes, totalWireBytes,
      maxSafeInnerMtu, fits, ciscoRecommendedUnderlay: 9100, breakdown,
      status: fits ? 'PASS' : 'MTU_BLACKHOLE_RISK',
      limitations: EDUCATIONAL_NOTE.en
    };
  }

  // =========================================================================
  // 3. FABRIC ROLE & PLATFORM ELIGIBILITY CHECKER
  // =========================================================================
  const FABRIC_PLATFORMS = {
    'C9200-48P': { edge: true, cp: false, border: false, fiab: false, ewlc: false, extended: false, note: 'Access Edge (limited VN/scale vs C9300; verify IOS XE release & Network Advantage license).' },
    'C9300-48UXM': { edge: true, cp: false, border: false, fiab: true, ewlc: true, extended: false, note: 'Primary Campus Edge, Fabric-in-a-Box (up to scale limits), Embedded WLC.' },
    'C9400-Sup-2': { edge: true, cp: true, border: true, fiab: true, ewlc: true, extended: false, note: 'Modular Chassis Edge / CP / Border (verify supervisor & scale guidelines).' },
    'C9500-48Y4C': { edge: true, cp: true, border: true, fiab: false, ewlc: false, extended: false, note: 'Core Control Plane & Border Node (SVL capable; verify LISP scale).' },
    'C9600-Sup-2': { edge: true, cp: true, border: true, fiab: false, ewlc: false, extended: false, note: 'High-scale Campus Core CP / Border Node.' },
    'IE-3400-8T2S': { edge: false, cp: false, border: false, fiab: false, ewlc: false, extended: true, note: 'Industrial Extended Node (Layer 2 onboarding via REP/Trunk into Fabric Edge; no native LISP/VXLAN).' }
  };

  function checkFabricRole(opts = {}) {
    const platform = String(opts.platform ?? 'C9300-48UXM');
    const role = String(opts.role ?? 'edge');
    const spec = FABRIC_PLATFORMS[platform];
    if (!spec) return { valid: false, error: `Unknown platform "${platform}". Supported: ${Object.keys(FABRIC_PLATFORMS).join(', ')}.` };
    const validRoles = ['edge', 'cp', 'border', 'fiab', 'ewlc', 'extended'];
    if (!validRoles.includes(role)) return { valid: false, error: `Unknown role "${role}". Supported: ${validRoles.join(', ')}.` };
    const eligible = Boolean(spec[role]);
    const warnings = [];
    if (role === 'fiab' && platform === 'C9300-48UXM') warnings.push('Fabric-in-a-Box is intended for small/branch sites — verify AP, client, and VN limits in current Cisco SD-Access compatibility matrix.');
    if (role === 'extended') warnings.push('Extended Nodes extend Layer 2 segmentation from a parent Fabric Edge; multicast/SGT behavior depends on parent Edge policy.');
    if (role === 'cp' && opts.redundantPair === false) warnings.push('Single Control Plane node creates a site-wide SPOF for new EID registrations & lookups; deploy >=2 CP nodes in production.');
    return {
      valid: true, platform, role, eligible,
      licenseRequired: role === 'extended' ? 'Network Essentials / Advantage (verify matrix)' : 'DNA Advantage / Network Advantage (verify current Cisco licensing)',
      note: spec.note, warnings,
      limitations: 'Educational matrix — always validate exact PID, Supervisor, and IOS XE release against Cisco SD-Access Hardware & Software Compatibility Matrix.'
    };
  }

  // =========================================================================
  // 4. VN / SGT POLICY MATRIX — EVIDENCE-BASED (NO SHARED_SERVICES BYPASS!) §4
  // =========================================================================
  const VALID_INTER_VN_MECHANISMS = ['NONE', 'FUSION_ROUTER', 'FUSION_FIREWALL', 'LISP_EXTRANET', 'BORDER_HANDOFF', 'INTERNAL_VRF_LEAK'];
  const DEFAULT_SGT_RULES = [
    { srcVn: 'CORP_VN', srcSgt: 4, dstVn: 'CORP_VN', dstSgt: 4, action: 'PERMIT', sgacl: 'SGACL_CORP_DEFAULT' },
    { srcVn: 'CORP_VN', srcSgt: 4, dstVn: 'CORP_VN', dstSgt: 12, action: 'DENY', sgacl: 'SGACL_DENY_CORP_TO_OT' },
    { srcVn: 'OT_VN', srcSgt: 12, dstVn: 'OT_VN', dstSgt: 12, action: 'PERMIT', sgacl: 'SGACL_OT_CONTROL_ONLY' },
    { srcVn: 'GUEST_VN', srcSgt: 10, dstVn: 'CORP_VN', dstSgt: 4, action: 'DENY', sgacl: 'VN_ISOLATION_NO_FUSION_LEAK' },
    { srcVn: 'CORP_VN', srcSgt: 4, dstVn: 'SHARED_SERVICES', dstSgt: 2, action: 'PERMIT', sgacl: 'SGACL_CORP_TO_DNS_AD_ISE' }
  ];

  function evaluateSgtPolicy(opts = {}) {
    const srcVn = String(opts.srcVn ?? 'CORP_VN').trim();
    const dstVn = String(opts.dstVn ?? 'CORP_VN').trim();
    const srcSgt = parseStrictInt(opts.srcSgt, 'srcSgt', { min: 0, max: 65519, defaultVal: 4 });
    const dstSgt = parseStrictInt(opts.dstSgt, 'dstSgt', { min: 0, max: 65519, defaultVal: 12 });
    const rules = Array.isArray(opts.rules) ? opts.rules : DEFAULT_SGT_RULES;

    const sameVn = srcVn === dstVn;
    const interVnMechanism = opts.interVnMechanism
      ? String(opts.interVnMechanism).trim().toUpperCase()
      : (opts.fusionLeakConfigured === true ? 'FUSION_ROUTER' : 'NONE');
    if (!VALID_INTER_VN_MECHANISMS.includes(interVnMechanism)) {
      throw new Error(`Invalid interVnMechanism "${interVnMechanism}". Valid: ${VALID_INTER_VN_MECHANISMS.join(', ')}`);
    }

    const forwardRoutePresent = opts.forwardRoutePresent === undefined ? (sameVn ? true : 'UNKNOWN') : opts.forwardRoutePresent;
    const returnRoutePresent = opts.returnRoutePresent === undefined ? (sameVn ? true : 'UNKNOWN') : opts.returnRoutePresent;
    const sgtPropagation = String(opts.sgtPropagation ?? (sameVn ? 'INLINE_VXLAN_GPO' : 'UNKNOWN')).toUpperCase();
    const firewallAction = String(opts.firewallAction ?? 'NOT_IN_PATH').toUpperCase();
    const asymmetricPath = Boolean(opts.asymmetricPath);
    const serviceAvailable = opts.serviceAvailable === undefined ? 'UNKNOWN' : opts.serviceAvailable;

    const match = rules.find((r) => r.srcVn === srcVn && r.dstVn === dstVn && r.srcSgt === srcSgt && r.dstSgt === dstSgt);

    // 1. Inter-VN connectivity (NO special-casing SHARED_SERVICES!)
    if (!sameVn && interVnMechanism === 'NONE') {
      return {
        outcome: 'NO_INTER_VN_CONNECTIVITY',
        action: 'DENY_VN_BOUNDARY',
        routingStatus: 'NO_INTER_VN_MECHANISM',
        policyStatus: 'NOT_EVALUATED',
        forwardingStatus: 'BLOCKED_AT_VRF',
        applicationStatus: 'UNREACHABLE',
        enforcementPoint: 'VRF/VN Isolation (Border/Fusion)',
        sgacl: 'N/A (No explicit inter-VN mechanism configured)',
        explanation: `No inter-VN connectivity mechanism is configured between ${srcVn} and ${dstVn} (naming a VN "SHARED_SERVICES" does NOT create routing or route leaking automatically).`
      };
    }

    // 2. Forward & Return Route Checks
    if (forwardRoutePresent === false) {
      return {
        outcome: 'NO_FORWARD_ROUTE', action: 'DROP_NO_ROUTE',
        routingStatus: 'MISSING_FORWARD_ROUTE', policyStatus: 'NOT_EVALUATED', forwardingStatus: 'DROP', applicationStatus: 'UNREACHABLE',
        enforcementPoint: `Source VRF (${srcVn})`, sgacl: match?.sgacl || 'N/A',
        explanation: `Missing forward route from ${srcVn} to ${dstVn}; SGACL cannot make traffic reachable without routing.`
      };
    }
    if (returnRoutePresent === false) {
      return {
        outcome: 'NO_RETURN_ROUTE', action: 'DROP_NO_RETURN_ROUTE',
        routingStatus: 'MISSING_RETURN_ROUTE', policyStatus: 'NOT_EVALUATED', forwardingStatus: 'ONE_WAY_BLACKHOLE', applicationStatus: 'UNREACHABLE',
        enforcementPoint: `Destination VRF (${dstVn}) / Border`, sgacl: match?.sgacl || 'N/A',
        explanation: `Forward path may exist, yet return route from ${dstVn} back to ${srcVn} is absent — asymmetric blackhole.`
      };
    }

    // 3. Asymmetric path check
    if (asymmetricPath) {
      return {
        outcome: 'ASYMMETRIC_PATH', action: 'DROP_ASYMMETRIC_STATE',
        routingStatus: 'ASYMMETRIC', policyStatus: 'UNKNOWN', forwardingStatus: 'STATEFUL_DROP_RISK', applicationStatus: 'DEGRADED_OR_FAILED',
        enforcementPoint: 'Dual-Border / Fusion Stateful Firewall', sgacl: match?.sgacl || 'N/A',
        explanation: 'Forward and return paths traverse different stateful nodes/borders; verify symmetric route preference or state sync.'
      };
    }

    // 4. Firewall policy check (when in path)
    if (firewallAction === 'DENY') {
      return {
        outcome: 'FIREWALL_DENIED', action: 'DENY_FIREWALL',
        routingStatus: 'OK', policyStatus: 'DENIED_BY_FIREWALL', forwardingStatus: 'DROP', applicationStatus: 'BLOCKED',
        enforcementPoint: 'Fusion Firewall / Transit NGFW', sgacl: match?.sgacl || 'N/A',
        explanation: 'Routing is reachable, yet L4/L7 firewall policy explicitly denies this flow.'
      };
    }

    // 5. SGT propagation check
    if (sgtPropagation === 'MISSING') {
      return {
        outcome: 'SGT_INFORMATION_MISSING', action: 'POLICY_UNKNOWN_SGT',
        routingStatus: (forwardRoutePresent === true && returnRoutePresent === true) ? 'OK' : 'UNKNOWN',
        policyStatus: 'MISSING_SGT_PROPAGATION', forwardingStatus: 'FALLBACK_SGT_0_RISK', applicationStatus: 'UNKNOWN',
        enforcementPoint: `${interVnMechanism !== 'NONE' ? interVnMechanism : 'Egress Edge'} (Inline CMD / VXLAN-GPO / SXP)`,
        sgacl: match?.sgacl || 'Unknown SGT (0)',
        explanation: 'SGT tag was stripped or SXP binding is missing between source and enforcement point — policy cannot evaluate intended SGT reliably.'
      };
    }

    // 6. SGACL Policy Evaluation
    if (match && match.action === 'DENY') {
      return {
        outcome: 'POLICY_DENIED', action: 'DENY',
        routingStatus: (forwardRoutePresent === true && returnRoutePresent === true) ? 'OK' : 'UNKNOWN',
        policyStatus: 'DENIED_BY_SGACL', forwardingStatus: 'DROP', applicationStatus: 'BLOCKED',
        enforcementPoint: sameVn ? 'Egress Fabric Edge Switch (TCAM SGACL)' : `${interVnMechanism} + Egress Edge`,
        sgacl: match.sgacl,
        explanation: `Explicit SGACL ${match.sgacl} denies SGT ${srcSgt} (${srcVn}) -> SGT ${dstSgt} (${dstVn}).`
      };
    }

    // 7. Evidence completeness check (SGACL permit != proven end-to-end app reachability!)
    if (!sameVn && (forwardRoutePresent !== true || returnRoutePresent !== true || sgtPropagation === 'UNKNOWN' || firewallAction === 'UNKNOWN')) {
      return {
        outcome: 'INSUFFICIENT_EVIDENCE',
        action: 'INSUFFICIENT_EVIDENCE',
        routingStatus: (forwardRoutePresent === true && returnRoutePresent === true) ? 'OK' : 'UNKNOWN',
        policyStatus: match ? 'SGACL_PERMIT_MATCHED' : 'DEFAULT_CELL_UNVERIFIED',
        forwardingStatus: 'UNVERIFIED',
        applicationStatus: serviceAvailable === true ? 'UP_UNVERIFIED_PATH' : 'UNKNOWN',
        enforcementPoint: interVnMechanism,
        sgacl: match?.sgacl || 'Default / Unverified',
        explanation: `Inter-VN mechanism ${interVnMechanism} is selected, yet forward/return route, SGT propagation, or firewall state is UNKNOWN — SGACL permit alone does NOT prove end-to-end reachability.`
      };
    }

    return {
      outcome: 'REACHABLE_AND_AUTHORIZED',
      action: match ? 'PERMIT' : 'PERMIT_DEFAULT_UNMATCHED',
      routingStatus: 'OK',
      policyStatus: match ? 'AUTHORIZED_BY_SGACL' : 'DEFAULT_PERMIT_UNVERIFIED',
      forwardingStatus: 'FORWARDING_OK',
      applicationStatus: serviceAvailable === true ? 'AVAILABLE' : (serviceAvailable === false ? 'SERVICE_DOWN' : 'NOT_PROVEN_APP_LAYER'),
      enforcementPoint: sameVn ? 'Egress Fabric Edge Switch (TCAM SGACL)' : `${interVnMechanism} + Border/Egress`,
      sgacl: match?.sgacl || 'SGACL_DEFAULT_PERMIT (verify ISE TrustSec default policy)',
      explanation: serviceAvailable === false
        ? 'Network path and SGACL permit are valid, yet target application/service reports DOWN.'
        : 'Forward/return routes, SGT propagation, firewall, and SGACL all permit traffic. Verify application-layer health separately if serviceAvailable is NOT_PROVEN_APP_LAYER.'
    };
  }

  // =========================================================================
  // 5. BORDER & FUSION ROUTE ANALYZER (§5 — 10 PRACTICAL SCENARIOS)
  // =========================================================================
  const BORDER_FUSION_SCENARIOS = [
    {
      id: 'bf-corp-to-dns',
      title: '1. Corporate Client to Shared DNS (Healthy)',
      srcVrf: 'CORP_VN', dstVrf: 'SHARED_SERVICES', srcIp: '10.200.10.21', dstIp: '10.250.1.10',
      firewallInPath: true, firewallPermits: true,
      forwardRoutes: [
        { vrf: 'CORP_VN', prefix: '10.250.1.0/24', proto: 'BGP (Leaked)', nextHop: '192.0.2.100', nextHopReachable: true, via: 'FUSION-FW-01' },
        { vrf: 'CORP_VN', prefix: '0.0.0.0/0', proto: 'BGP', nextHop: '192.0.2.101', nextHopReachable: true, via: 'BORDER-01' }
      ],
      returnRoutes: [
        { vrf: 'SHARED_SERVICES', prefix: '10.200.10.0/24', proto: 'BGP (Leaked)', nextHop: '192.0.2.100', nextHopReachable: true, via: 'FUSION-FW-01' }
      ],
      policy: 'PERMIT (SGT 4 -> SGT 2, UDP/TCP 53)',
      expectedOutcome: 'REACHABLE_SYMMETRIC',
      correctiveAction: 'None required — maintain symmetric Fusion FW route preference.',
      verificationCmd: 'show ip route vrf CORP_VN 10.250.1.10 ; show ip route vrf SHARED_SERVICES 10.200.10.21 ; show ip bgp vpnv4 all summary'
    },
    {
      id: 'bf-ot-to-app',
      title: '2. Industrial OT Endpoint to MES App Server',
      srcVrf: 'OT_VN', dstVrf: 'APP_DC_VN', srcIp: '10.200.20.50', dstIp: '10.240.50.25',
      firewallInPath: true, firewallPermits: true,
      forwardRoutes: [
        { vrf: 'OT_VN', prefix: '10.240.50.0/24', proto: 'OSPF', nextHop: '192.0.2.102', nextHopReachable: true, via: 'BORDER-01 -> OT-FW' }
      ],
      returnRoutes: [
        { vrf: 'APP_DC_VN', prefix: '10.200.20.0/24', proto: 'BGP', nextHop: '192.0.2.102', nextHopReachable: true, via: 'OT-FW -> BORDER-01' }
      ],
      policy: 'PERMIT (Purdue L2->L3 Conduit TCP/8443)',
      expectedOutcome: 'REACHABLE_SYMMETRIC',
      correctiveAction: 'Verify MES conduit remains least-privilege TCP/8443 only.',
      verificationCmd: 'show ip route vrf OT_VN 10.240.50.25 ; show ip cef vrf OT_VN 10.240.50.25'
    },
    {
      id: 'bf-guest-internet',
      title: '3. Guest Internet Access via External Border',
      srcVrf: 'GUEST_VN', dstVrf: 'INET_OUTSIDE', srcIp: '10.200.30.15', dstIp: '203.0.113.8',
      firewallInPath: true, firewallPermits: true,
      forwardRoutes: [
        { vrf: 'GUEST_VN', prefix: '0.0.0.0/0', proto: 'BGP', nextHop: '192.0.2.110', nextHopReachable: true, via: 'EXT-BORDER -> EDGE-FW-NAT' }
      ],
      returnRoutes: [
        { vrf: 'INET_OUTSIDE', prefix: '10.200.30.0/24', proto: 'Static (NAT Return)', nextHop: '192.0.2.110', nextHopReachable: true, via: 'EDGE-FW-NAT -> EXT-BORDER' }
      ],
      policy: 'PERMIT HTTP/HTTPS (RFC1918 blocked)',
      expectedOutcome: 'REACHABLE_SYMMETRIC',
      correctiveAction: 'Ensure guest-to-RFC1918 deny remains active on EDGE-FW.',
      verificationCmd: 'show ip route vrf GUEST_VN 0.0.0.0 ; show lisp instance-id 4101 ipv4 map-cache'
    },
    {
      id: 'bf-missing-return',
      title: '4. Missing Return Route from Shared Services',
      srcVrf: 'CORP_VN', dstVrf: 'SHARED_SERVICES', srcIp: '10.200.10.21', dstIp: '10.250.1.20',
      firewallInPath: true, firewallPermits: true,
      forwardRoutes: [
        { vrf: 'CORP_VN', prefix: '10.250.1.0/24', proto: 'BGP (Leaked)', nextHop: '192.0.2.100', nextHopReachable: true, via: 'FUSION-FW-01' }
      ],
      returnRoutes: [
        { vrf: 'SHARED_SERVICES', prefix: '10.200.99.0/24', proto: 'Connected', nextHop: '0.0.0.0', nextHopReachable: true, via: 'LOCAL' }
      ],
      policy: 'PERMIT',
      expectedOutcome: 'NO_RETURN_ROUTE',
      correctiveAction: 'Add symmetric VRF-Lite/BGP export of 10.200.10.0/24 into SHARED_SERVICES (check route-target / prefix-list).',
      verificationCmd: 'show ip route vrf SHARED_SERVICES 10.200.10.21 ; show bgp ipv4 unicast vrf SHARED_SERVICES'
    },
    {
      id: 'bf-wrong-default',
      title: '5. Incorrect Default Route Pointing to Non-Transit Node',
      srcVrf: 'CORP_VN', dstVrf: 'INET_OUTSIDE', srcIp: '10.200.10.21', dstIp: '198.51.100.44',
      firewallInPath: false, firewallPermits: true,
      forwardRoutes: [
        { vrf: 'CORP_VN', prefix: '0.0.0.0/0', proto: 'Static', nextHop: '192.0.2.250', nextHopReachable: true, via: 'BLACKHOLE-OLD-CORE', wrongDefault: true }
      ],
      returnRoutes: [
        { vrf: 'INET_OUTSIDE', prefix: '10.200.10.0/24', proto: 'BGP', nextHop: '192.0.2.101', nextHopReachable: true, via: 'BORDER-01' }
      ],
      policy: 'PERMIT',
      expectedOutcome: 'INCORRECT_DEFAULT_ROUTE',
      correctiveAction: 'Remove stale static 0.0.0.0/0 pointing to legacy core; point CORP_VN default route to verified Border/Fusion FW.',
      verificationCmd: 'show ip route vrf CORP_VN 0.0.0.0 ; traceroute vrf CORP_VN 198.51.100.44'
    },
    {
      id: 'bf-missing-leak',
      title: '6. Missing Route Leak Between CORP_VN and SHARED_SERVICES',
      srcVrf: 'CORP_VN', dstVrf: 'SHARED_SERVICES', srcIp: '10.200.10.21', dstIp: '10.250.2.5',
      firewallInPath: true, firewallPermits: true,
      forwardRoutes: [],
      returnRoutes: [],
      policy: 'PERMIT',
      expectedOutcome: 'NO_FORWARD_ROUTE',
      correctiveAction: 'Configure VRF-Lite/eBGP peering or import/export route-targets between CORP_VN and SHARED_SERVICES.',
      verificationCmd: 'show ip route vrf CORP_VN 10.250.2.5 ; show ip bgp vrf CORP_VN summary'
    },
    {
      id: 'bf-fw-deny',
      title: '7. Stateful Fusion Firewall Denies Permitted SGACL Flow',
      srcVrf: 'CORP_VN', dstVrf: 'OT_VN', srcIp: '10.200.10.21', dstIp: '10.200.20.50',
      firewallInPath: true, firewallPermits: false,
      forwardRoutes: [
        { vrf: 'CORP_VN', prefix: '10.200.20.0/24', proto: 'BGP', nextHop: '192.0.2.100', nextHopReachable: true, via: 'FUSION-FW-01' }
      ],
      returnRoutes: [
        { vrf: 'OT_VN', prefix: '10.200.10.0/24', proto: 'BGP', nextHop: '192.0.2.100', nextHopReachable: true, via: 'FUSION-FW-01' }
      ],
      policy: 'DENY at Fusion Firewall (TCP/445 blocked)',
      expectedOutcome: 'FIREWALL_DENIED',
      correctiveAction: 'Confirm business justification; update Firewall policy rule or keep blocked if violating OT segmentation.',
      verificationCmd: 'show firewall drop logs (source 10.200.10.21 dest 10.200.20.50)'
    },
    {
      id: 'bf-asymmetric',
      title: '8. Dual-Border Asymmetric Path Dropped by Stateful Firewall',
      srcVrf: 'CORP_VN', dstVrf: 'APP_DC_VN', srcIp: '10.200.10.21', dstIp: '10.240.60.10',
      firewallInPath: true, firewallPermits: true,
      forwardRoutes: [
        { vrf: 'CORP_VN', prefix: '10.240.60.0/24', proto: 'BGP', nextHop: '192.0.2.101', nextHopReachable: true, via: 'BORDER-01 -> FW-A' }
      ],
      returnRoutes: [
        { vrf: 'APP_DC_VN', prefix: '10.200.10.0/24', proto: 'BGP', nextHop: '192.0.2.102', nextHopReachable: true, via: 'BORDER-02 -> FW-B' }
      ],
      policy: 'PERMIT (fails TCP SYN-ACK state check)',
      expectedOutcome: 'ASYMMETRIC_PATH',
      correctiveAction: 'Align BGP Local-Pref / MED / AS-Path prepending or enable HA session sync so forward and return traverse the same FW.',
      verificationCmd: 'show ip bgp vrf CORP_VN 10.240.60.0/24 ; show ip bgp vrf APP_DC_VN 10.200.10.0/24'
    },
    {
      id: 'bf-overlapping',
      title: '9. Overlapping Address Spaces Across Migrating Site',
      srcVrf: 'CORP_VN', dstVrf: 'LEGACY_VN', srcIp: '10.200.10.21', dstIp: '10.200.10.50',
      firewallInPath: true, firewallPermits: true, overlappingPrefixes: true,
      forwardRoutes: [
        { vrf: 'CORP_VN', prefix: '10.200.10.0/24', proto: 'Connected', nextHop: '0.0.0.0', nextHopReachable: true, via: 'LOCAL_SVI' }
      ],
      returnRoutes: [
        { vrf: 'LEGACY_VN', prefix: '10.200.10.0/24', proto: 'Connected', nextHop: '0.0.0.0', nextHopReachable: true, via: 'LEGACY_SVI' }
      ],
      policy: 'NAT required between overlapping VRFs',
      expectedOutcome: 'OVERLAPPING_PREFIX_CONFLICT',
      correctiveAction: 'Do NOT leak overlapping prefixes; deploy bi-directional NAT on Fusion FW or re-IP migrating subnet before cutover.',
      verificationCmd: 'show ip route vrf CORP_VN 10.200.10.0 ; show ip route vrf LEGACY_VN 10.200.10.0'
    },
    {
      id: 'bf-unreachable-nh',
      title: '10. Unreachable Recursive Next Hop on Border Node',
      srcVrf: 'CORP_VN', dstVrf: 'APP_DC_VN', srcIp: '10.200.10.21', dstIp: '10.240.70.12',
      firewallInPath: true, firewallPermits: true,
      forwardRoutes: [
        { vrf: 'CORP_VN', prefix: '10.240.70.0/24', proto: 'BGP', nextHop: '192.0.2.200', nextHopReachable: false, via: 'DOWN-PEER-FW' }
      ],
      returnRoutes: [
        { vrf: 'APP_DC_VN', prefix: '10.200.10.0/24', proto: 'BGP', nextHop: '192.0.2.101', nextHopReachable: true, via: 'BORDER-01' }
      ],
      policy: 'PERMIT',
      expectedOutcome: 'UNREACHABLE_NEXT_HOP',
      correctiveAction: 'Restore underlay/VRF-Lite peering reachability to 192.0.2.200 or fix next-hop-self on Border BGP peer.',
      verificationCmd: 'show ip cef vrf CORP_VN 10.240.70.12 ; show ip route vrf CORP_VN 192.0.2.200'
    }
  ];

  function longestPrefixMatch(ip, routes) {
    let best = null;
    let bestLen = -1;
    for (const r of routes || []) {
      const m = ipMatchesCidr(ip, r.prefix);
      if (m && m.prefixLen > bestLen) {
        best = r;
        bestLen = m.prefixLen;
      }
    }
    return best;
  }

  function analyzeBorderFusionRoutes(scenarioOrOpts) {
    const sc = typeof scenarioOrOpts === 'string'
      ? BORDER_FUSION_SCENARIOS.find((x) => x.id === scenarioOrOpts)
      : scenarioOrOpts;
    if (!sc) return { valid: false, error: 'Unknown Border/Fusion scenario.' };
    if (!isValidIpv4(sc.srcIp) || !isValidIpv4(sc.dstIp)) {
      return { valid: false, error: 'Invalid source or destination IPv4 address.' };
    }

    const fwd = longestPrefixMatch(sc.dstIp, sc.forwardRoutes);
    const rev = longestPrefixMatch(sc.srcIp, sc.returnRoutes);

    let outcome;
    let failurePoint = 'None';
    if (sc.overlappingPrefixes) {
      outcome = 'OVERLAPPING_PREFIX_CONFLICT';
      failurePoint = `Overlapping prefix between ${sc.srcVrf} and ${sc.dstVrf}`;
    } else if (!fwd) {
      outcome = 'NO_FORWARD_ROUTE';
      failurePoint = `VRF ${sc.srcVrf} RIB (no match for ${sc.dstIp})`;
    } else if (fwd.nextHopReachable === false) {
      outcome = 'UNREACHABLE_NEXT_HOP';
      failurePoint = `Next-hop ${fwd.nextHop} unreachable in ${sc.srcVrf}`;
    } else if (fwd.wrongDefault) {
      outcome = 'INCORRECT_DEFAULT_ROUTE';
      failurePoint = `Stale 0.0.0.0/0 -> ${fwd.nextHop} (${fwd.via})`;
    } else if (!rev) {
      outcome = 'NO_RETURN_ROUTE';
      failurePoint = `VRF ${sc.dstVrf} RIB (no match for ${sc.srcIp})`;
    } else if (rev.nextHopReachable === false) {
      outcome = 'UNREACHABLE_NEXT_HOP';
      failurePoint = `Return next-hop ${rev.nextHop} unreachable in ${sc.dstVrf}`;
    } else if (sc.firewallInPath && sc.firewallPermits === false) {
      outcome = 'FIREWALL_DENIED';
      failurePoint = `Fusion Firewall (${fwd.via})`;
    } else if (sc.firewallInPath && fwd.via && rev.via && fwd.via.includes('FW-A') && rev.via.includes('FW-B')) {
      outcome = 'ASYMMETRIC_PATH';
      failurePoint = `Forward (${fwd.via}) vs Return (${rev.via})`;
    } else if (fwd.nextHop !== rev.nextHop && sc.firewallInPath && fwd.via !== rev.via && !(fwd.via.includes('->') && rev.via.includes('->') && fwd.via.split('->')[0].trim() === rev.via.split('->')[1].trim())) {
      outcome = 'ASYMMETRIC_PATH';
      failurePoint = `Forward via ${fwd.via} vs Return via ${rev.via}`;
    } else {
      outcome = 'REACHABLE_SYMMETRIC';
    }

    const journey = [
      `1. Ingress Edge (${sc.srcVrf}): ${sc.srcIp} -> ${sc.dstIp} LPM match: ${fwd ? `${fwd.prefix} [${fwd.proto}] via ${fwd.nextHop} (${fwd.via})` : 'MISS'}.`,
      `2. Transit / Firewall: ${sc.firewallInPath ? (sc.firewallPermits === false ? 'DENIED by Fusion Firewall' : 'Evaluated by Fusion Firewall') : 'Direct router transit (no stateful FW in path)'}.`,
      `3. Return Edge/Border (${sc.dstVrf}): ${sc.dstIp} -> ${sc.srcIp} LPM match: ${rev ? `${rev.prefix} [${rev.proto}] via ${rev.nextHop} (${rev.via})` : 'MISS'}.`,
      `4. Verdict: ${outcome} (Failure point: ${failurePoint}).`
    ];

    return {
      valid: true,
      id: sc.id || 'custom',
      title: sc.title || 'Custom Border/Fusion Trace',
      srcVrf: sc.srcVrf, dstVrf: sc.dstVrf, srcIp: sc.srcIp, dstIp: sc.dstIp,
      forwardMatch: fwd,
      returnMatch: rev,
      policy: sc.policy || 'Not specified',
      outcome,
      failurePoint,
      journey,
      correctiveAction: sc.correctiveAction || 'Review VRF-Lite/BGP routing & Fusion Firewall policy.',
      verificationCmd: sc.verificationCmd || 'show ip route vrf <VRF> <PREFIX> ; show ip cef vrf <VRF> <PREFIX>',
      simplificationNote: 'Simplified synthetic LPM & symmetry model — omits ECMP hash polarization, PBR, LISP map-cache TTLs, and ASIC hardware drops.'
    };
  }

  // =========================================================================
  // 6. SD-ACCESS TROUBLESHOOTING CHALLENGE MODE — 4 MODES / 7-CAT RUBRIC (§6)
  // =========================================================================
  const SDA_TSHOOT_SCENARIOS = [
    {
      id: 'sda-mtu-drop',
      label: 'Large HTTPS Transfers Stall Between Edge-01 and Edge-02',
      rootLayer: 'UNDERLAY_MTU',
      relevantProbes: ['mtu', 'border', 'isis'],
      probes: {
        isis: 'IS-IS adjacencies FULL on all links (ECMP 2-way).',
        lisp: 'Map-cache populated: 10.200.10.22/32 -> RLOC 192.0.2.12.',
        mtu: 'Core transit interface configured MTU 1500 (missing system mtu 9100!).',
        sgt: 'SGACL counters: 0 drops.',
        border: 'Ping 64B succeeds; ping 1472 DF=1 fails.'
      }
    },
    {
      id: 'sda-lisp-missing-eid',
      label: 'Silent OT PLC Unreachable After Edge Switch Replacement',
      rootLayer: 'CONTROL_PLANE_LISP',
      relevantProbes: ['lisp', 'isis'],
      probes: {
        isis: 'Underlay loopback reachability 0% loss.',
        lisp: 'show lisp instance-id 4100 ipv4 server: PLC 10.200.20.50 NOT registered.',
        mtu: 'MTU 9100 verified end-to-end.',
        sgt: 'Permit rule present.',
        border: 'Border receives default-route loop for missing host.'
      }
    },
    {
      id: 'sda-fusion-missing-leak',
      label: 'Corp Clients Cannot Reach Shared DNS Server in SHARED_SERVICES',
      rootLayer: 'BORDER_FUSION',
      relevantProbes: ['border', 'lisp'],
      probes: {
        isis: 'IS-IS healthy.',
        lisp: 'CORP_VN endpoints registered normally.',
        mtu: 'MTU 9100 OK.',
        sgt: 'No SGACL deny hits.',
        border: 'Fusion router missing CORP_VN <-> SHARED_SERVICES VRF-Lite leak / BGP neighbor Idle.'
      }
    },
    {
      id: 'sda-sgacl-deny',
      label: 'Ping & TCP Work Intra-VN Until New TrustSec Policy Push',
      rootLayer: 'POLICY_SGACL',
      relevantProbes: ['sgt', 'lisp'],
      probes: {
        isis: 'IS-IS healthy.',
        lisp: 'EID-to-RLOC valid.',
        mtu: 'MTU 9100 OK.',
        sgt: 'show cts role-based counters: 4,218 DENY hits on SGT 4 -> SGT 12.',
        border: 'Traffic never leaves VN (intra-VN).'
      }
    }
  ];
  const SDA_LAYERS = ['UNDERLAY_MTU', 'CONTROL_PLANE_LISP', 'BORDER_FUSION', 'POLICY_SGACL'];
  const VALID_SDA_PROBES = ['isis', 'lisp', 'mtu', 'sgt', 'border'];

  function gradeSdaChallenge(scenarioId, guessedLayer, probesUsed = [], opts = {}) {
    const s = SDA_TSHOOT_SCENARIOS.find((x) => x.id === scenarioId);
    if (!s) return { ok: false, error: 'Unknown scenario' };
    const mode = ['knowledge_check', 'guided_practice', 'senior_interview', 'timed_incident'].includes(opts.mode)
      ? opts.mode
      : 'senior_interview';

    const correct = String(guessedLayer || '') === s.rootLayer;
    const rawProbes = Array.isArray(probesUsed) ? probesUsed : [];
    const seen = new Set();
    const uniqueProbes = [];
    const duplicateProbes = [];
    const invalidProbes = [];
    for (const p of rawProbes) {
      const k = String(p || '').trim().toLowerCase();
      if (!VALID_SDA_PROBES.includes(k)) invalidProbes.push(k);
      else if (seen.has(k)) duplicateProbes.push(k);
      else { seen.add(k); uniqueProbes.push(k); }
    }

    const relSet = new Set(s.relevantProbes || []);
    const relevantProbes = uniqueProbes.filter((p) => relSet.has(p));
    const irrelevantProbes = uniqueProbes.filter((p) => !relSet.has(p));
    const disruptiveActions = Array.isArray(opts.disruptiveActions) ? opts.disruptiveActions.filter(Boolean) : [];

    if (mode === 'knowledge_check') {
      const score = correct ? 100 : 0;
      return {
        ok: true, mode, correct, expectedLayer: s.rootLayer, score,
        breakdown: { scope: score ? 10 : 0, hypothesis: score ? 15 : 0, evidence: score ? 20 : 0, reasoning: score ? 20 : 0, rootCause: score ? 15 : 0, correctiveAction: score ? 10 : 0, verificationRollback: score ? 10 : 0 },
        probesUsed: uniqueProbes.length, relevantProbes, irrelevantProbes, duplicateProbes, invalidProbes, disruptiveActions,
        feedback: correct ? 'Knowledge check passed.' : `Expected root layer ${s.rootLayer}.`
      };
    }

    const hasEvidence = relevantProbes.length > 0;
    const scope = (opts.scopeIdentified === false) ? 0 : (hasEvidence || mode === 'guided_practice' ? 10 : 5);
    const hypothesis = (opts.hypothesisSelected === false) ? 0 : (correct ? 15 : (hasEvidence ? 8 : 0));
    const evidence = Math.round(20 * Math.min(1, relevantProbes.length / 1));
    const reasoning = hasEvidence ? (correct ? 20 : 8) : 0;
    const rootCause = correct ? 15 : 0;
    const correctiveAction = hasEvidence ? (opts.correctiveActionOk === false ? 0 : (correct ? 10 : 4)) : (opts.correctiveActionOk === true ? 5 : 0);
    const verificationRollback = hasEvidence ? (opts.verificationRollbackOk === false ? 0 : (correct ? 10 : 5)) : (opts.verificationRollbackOk === true ? 5 : 0);

    const penalty = disruptiveActions.length * 10;
    const cap = (!hasEvidence && (mode === 'senior_interview' || mode === 'timed_incident')) ? 35 : 100;
    const score = Math.max(0, Math.min(cap, scope + hypothesis + evidence + reasoning + rootCause + correctiveAction + verificationRollback - penalty));

    const notes = [];
    if (!hasEvidence) notes.push('No relevant diagnostic evidence collected — lucky guess capped below passing engineering reasoning score.');
    if (duplicateProbes.length) notes.push(`Duplicate probes ignored (0 bonus): ${duplicateProbes.join(', ')}.`);
    if (invalidProbes.length) notes.push(`Invalid probe IDs ignored: ${invalidProbes.join(', ')}.`);
    if (disruptiveActions.length) notes.push(`Disruptive action penalty (-${penalty}): ${disruptiveActions.join(', ')}.`);
    if (correct && hasEvidence) notes.push(`Evidence-backed diagnosis verified (${s.rootLayer}).`);
    else if (!correct) notes.push(`Expected root layer: ${s.rootLayer}.`);

    return {
      ok: true, mode, correct, expectedLayer: s.rootLayer, score,
      breakdown: { scope, hypothesis, evidence, reasoning, rootCause, correctiveAction, verificationRollback },
      probesUsed: uniqueProbes.length, relevantProbes, irrelevantProbes, duplicateProbes, invalidProbes, disruptiveActions,
      feedback: notes.join(' ')
    };
  }

  // =========================================================================
  // 7. FAIL-SAFE 15-GATE MIGRATION PLANNER (§2 & §3)
  // =========================================================================
  const SDA_GATE_STATUSES = ['NOT_CHECKED', 'PASS', 'FAIL', 'NOT_APPLICABLE', 'STALE', 'REQUIRES_REVIEW', 'UNKNOWN'];
  const SDA_MIGRATION_GATES = [
    { id: 'underlayMtu', tier: 'MANDATORY', label: { en: 'Underlay MTU >= 9100 verified end-to-end', uk: 'Underlay MTU >= 9100 перевірено наскрізно', pl: 'Underlay MTU >= 9100 zweryfikowane end-to-end' } },
    { id: 'isisLoopbacks', tier: 'MANDATORY', label: { en: 'Loopback /32 plan & IS-IS adjacency stable', uk: 'План loopback /32 та стабільні IS-IS сусіди', pl: 'Plan loopback /32 i stabilne sąsiedztwo IS-IS' } },
    { id: 'hwCompatibility', tier: 'MANDATORY', label: { en: 'All switch PIDs/IOS XE match SDA matrix', uk: 'Усі моделі/IOS XE відповідають матриці SDA', pl: 'Wszystkie modele/IOS XE zgodne z macierzą SDA' } },
    { id: 'dualCpNodes', tier: 'MANDATORY', label: { en: 'Redundant Control Plane nodes (>=2) planned', uk: 'Заплановано >=2 вузли Control Plane', pl: 'Zaplanowano >=2 węzły Control Plane' } },
    { id: 'borderFusionHandoff', tier: 'MANDATORY', label: { en: 'Border & Fusion VRF-Lite/BGP handoff tested', uk: 'Тест Border і Fusion VRF-Lite/BGP пройдено', pl: 'Test handoff Border i Fusion VRF-Lite/BGP zaliczony' } },
    { id: 'iseIntegration', tier: 'MANDATORY', label: { en: 'Cisco ISE pxGrid / TrustSec sync healthy', uk: 'Синхронізація Cisco ISE pxGrid / TrustSec OK', pl: 'Synchronizacja Cisco ISE pxGrid / TrustSec OK' } },
    { id: 'ipPoolOverlap', tier: 'MANDATORY', label: { en: 'IP pools & Anycast GW checked (no overlap)', uk: 'Пули IP та Anycast GW без перетину', pl: 'Pule IP i Anycast GW bez kolizji' } },
    { id: 'dhcpOption', tier: 'MANDATORY', label: { en: 'DHCP relays & shared services verified', uk: 'DHCP relay та спільні сервіси перевірено', pl: 'DHCP relay i usługi współdzielone sprawdzone' } },
    { id: 'multicastDesign', tier: 'CONDITIONAL', conditionFlag: 'hasMulticast', label: { en: 'Multicast / silent host handling validated', uk: 'Multicast і silent host поведінка перевірена', pl: 'Multicast i obsługa silent host zweryfikowane' } },
    { id: 'wirelessFabricCheck', tier: 'CONDITIONAL', conditionFlag: 'hasFabricWireless', label: { en: 'AP / WLC fabric-mode firmware compatibility', uk: 'Сумісність AP/WLC у режимі Fabric', pl: 'Zgodność AP/WLC w trybie Fabric' } },
    { id: 'extendedNodeAudit', tier: 'CONDITIONAL', conditionFlag: 'hasExtendedNodes', label: { en: 'Industrial / Extended Node exceptions mapped', uk: 'Винятки для промислових/Extended вузлів описано', pl: 'Wyjątki przemysłowe/Extended Node opisane' } },
    { id: 'sgtMatrixAudit', tier: 'MANDATORY', label: { en: 'SGACL matrix tested in Monitor Mode first', uk: 'Матрицю SGACL спершу перевірено в Monitor Mode', pl: 'Macierz SGACL sprawdzona wpierw w Monitor Mode' } },
    { id: 'layer2LispCoexist', tier: 'MANDATORY', label: { en: 'Legacy L2-to-Fabric coexistence path ready', uk: 'Співіснування legacy L2 і Fabric готове', pl: 'Współistnienie legacy L2 i Fabric gotowe' } },
    { id: 'rollbackRunbook', tier: 'MANDATORY', label: { en: 'Config snapshots & deterministic rollback tested', uk: 'Знімки конфігурації та rollback перевірено', pl: 'Migawki konfiguracji i rollback przetestowane' } },
    { id: 'cabApproval', tier: 'MANDATORY', label: { en: 'Maintenance window / CAB sign-off recorded', uk: 'Затвердження вікна змін / CAB зафіксовано', pl: 'Zatwierdzenie okna zmian / CAB zapisane' } }
  ];

  function planSdaMigration(opts = {}) {
    const totalSwitches = parseStrictInt(opts.totalSwitches, 'totalSwitches', { min: 1, max: 5000, defaultVal: 20 });
    const windowMinutes = parseStrictInt(opts.windowMinutes, 'windowMinutes', { min: 30, max: 1440, defaultVal: 240 });
    const minutesPerSwitch = parseStrictInt(opts.minutesPerSwitch, 'minutesPerSwitch', { min: 5, max: 240, defaultVal: 30 });
    const concurrency = parseStrictInt(opts.concurrency, 'concurrency', { min: 1, max: 20, defaultVal: 2 });
    const rollbackReserve = parseStrictInt(opts.rollbackReserve, 'rollbackReserve', { min: 15, max: 300, defaultVal: 60 });
    const prepMinutes = parseStrictInt(opts.prepMinutes, 'prepMinutes', { min: 0, max: 240, defaultVal: 0 });
    const validationMinutes = parseStrictInt(opts.validationMinutes, 'validationMinutes', { min: 0, max: 240, defaultVal: 0 });
    const maxEvidenceAgeDays = parseStrictInt(opts.maxEvidenceAgeDays, 'maxEvidenceAgeDays', { min: 1, max: 365, defaultVal: 30 });
    const nowMs = opts.now ? Date.parse(opts.now) : Date.now();
    const rawGates = opts.gates || {};
    const conditions = opts.conditions || {};
    const postCutoverIssue = Boolean(opts.postCutoverIssue);

    const invalidExemptions = [];
    const expiredGates = [];
    const gateResults = SDA_MIGRATION_GATES.map((g) => {
      const r = rawGates[g.id];
      let st = 'NOT_CHECKED';
      let comment = '';
      let verifiedAt = '';
      let contradictory = false;
      if (r && typeof r === 'object') {
        st = SDA_GATE_STATUSES.includes(r.status) ? r.status : (r.status ? 'UNKNOWN' : 'NOT_CHECKED');
        comment = String(r.comment || '').trim();
        verifiedAt = String(r.verifiedAt || '').trim();
        contradictory = Boolean(r.contradictory);
      } else if (typeof r === 'string' && SDA_GATE_STATUSES.includes(r)) {
        st = r;
      }
      if (st === 'PASS' && verifiedAt) {
        const ts = Date.parse(verifiedAt);
        if (Number.isFinite(ts) && ((nowMs - ts) / 86400000) > maxEvidenceAgeDays) {
          st = 'STALE';
          expiredGates.push(g.id);
        }
      }
      if (st === 'NOT_APPLICABLE') {
        if (g.tier === 'MANDATORY') {
          invalidExemptions.push(`${g.id} (mandatory gate cannot be NOT_APPLICABLE)`);
        } else if (g.tier === 'CONDITIONAL') {
          const disabled = g.conditionFlag && conditions[g.conditionFlag] === false;
          if (!disabled || comment.length < 8) {
            invalidExemptions.push(`${g.id} (requires ${g.conditionFlag}=false and justification >=8 chars)`);
          }
        }
      }
      return { id: g.id, tier: g.tier, status: st, comment, verifiedAt, contradictory };
    });

    const failedGates = gateResults.filter((g) => g.status === 'FAIL').map((g) => g.id);
    const reviewGates = gateResults.filter((g) => g.status === 'STALE' || g.status === 'REQUIRES_REVIEW' || g.contradictory).map((g) => g.id);
    const missingGates = gateResults.filter((g) => g.status === 'NOT_CHECKED' || g.status === 'UNKNOWN').map((g) => g.id);
    const passCount = gateResults.filter((g) => g.status === 'PASS').length;
    const mandatoryPassCount = gateResults.filter((g) => g.tier === 'MANDATORY' && g.status === 'PASS').length;
    const mandatoryTotal = gateResults.filter((g) => g.tier === 'MANDATORY').length;

    const workMinutes = Math.ceil(totalSwitches / concurrency) * minutesPerSwitch;
    const totalRequiredMinutes = prepMinutes + workMinutes + validationMinutes + rollbackReserve;
    const windowFits = totalRequiredMinutes <= windowMinutes;
    const maxSwitchesPerWave = Math.floor(Math.max(0, windowMinutes - prepMinutes - validationMinutes - rollbackReserve) / minutesPerSwitch) * concurrency;

    // Optional multi-site feasibility check
    let sitePlans = null;
    const blockingSites = [];
    const constraintFailures = [];
    if (Array.isArray(opts.sites) && opts.sites.length > 0) {
      let swSum = 0;
      sitePlans = opts.sites.map((s) => {
        const sName = String(s.name || 'Site').trim();
        const sSw = parseStrictInt(s.switches, `${sName}.switches`, { min: 1, max: 5000 });
        const sWin = parseStrictInt(s.windowMinutes ?? windowMinutes, `${sName}.windowMinutes`, { min: 15, max: 1440 });
        const sConc = parseStrictInt(s.concurrency ?? concurrency, `${sName}.concurrency`, { min: 1, max: 20 });
        swSum += sSw;
        const sWork = Math.ceil(sSw / sConc) * minutesPerSwitch;
        const sReq = prepMinutes + sWork + validationMinutes + rollbackReserve;
        const sFits = sReq <= sWin;
        if (!sFits) {
          blockingSites.push(sName);
          constraintFailures.push(`${sName}: requires ${sReq}m > ${sWin}m`);
        }
        return { name: sName, switches: sSw, windowMinutes: sWin, concurrency: sConc, totalRequiredMinutes: sReq, fits: sFits };
      });
      if (swSum !== totalSwitches && !opts.allowAggregateMismatch) {
        constraintFailures.push(`SWITCH_TOTAL_MISMATCH: totalSwitches=${totalSwitches} vs sum(sites)=${swSum}`);
      }
    }

    const allSitesOk = !sitePlans || (blockingSites.length === 0 && constraintFailures.length === 0);

    let decision;
    const reasons = [];
    if (postCutoverIssue) { decision = 'ROLLBACK_REQUIRED'; reasons.push('Post-cutover issue requires rollback.'); }
    else if (failedGates.length) { decision = 'HOLD_FAILED_GATE'; reasons.push(`Failed gate(s): ${failedGates.join(', ')}.`); }
    else if (invalidExemptions.length) { decision = 'HOLD_INVALID_EXEMPTION'; reasons.push(`Invalid NOT_APPLICABLE exemption(s): ${invalidExemptions.join('; ')}.`); }
    else if (reviewGates.length) { decision = 'MANUAL_REVIEW_REQUIRED'; reasons.push(`Stale/contradictory/review gate(s): ${reviewGates.join(', ')}.`); }
    else if (missingGates.length || mandatoryPassCount === 0) {
      decision = 'HOLD_MISSING_EVIDENCE';
      reasons.push(mandatoryPassCount === 0 ? 'Zero mandatory gates passed — GO forbidden.' : `Missing gate(s): ${missingGates.join(', ')}.`);
    } else if (!windowFits || !allSitesOk) {
      decision = 'SPLIT_WAVE_WINDOW';
      if (!windowFits) reasons.push(`Global window shortfall: ${totalRequiredMinutes}m > ${windowMinutes}m.`);
      reasons.push(...constraintFailures);
    } else {
      decision = opts.pilotWave ? 'GO_FOR_PILOT' : 'GO_FOR_WAVE';
      reasons.push(`All ${mandatoryPassCount}/${mandatoryTotal} mandatory gates passed and constraints satisfied.`);
    }

    return {
      totalSwitches, windowMinutes, prepMinutes, validationMinutes, workMinutes, rollbackReserve, totalRequiredMinutes, maxSwitchesPerWave,
      windowFits, totalGates: SDA_MIGRATION_GATES.length, mandatoryTotal, mandatoryPassCount, passCount,
      failedGates, invalidExemptions, expiredGates, reviewGates, missingGates, blockingSites, constraintFailures, reasons,
      ready: decision === 'GO_FOR_WAVE' || decision === 'GO_FOR_PILOT',
      decision, gateResults, sitePlans,
      limitations: 'Fail-safe SD-Access planner: zero passed mandatory gates, invalid exemptions, stale evidence, or infeasible sites NEVER pass.'
    };
  }

  // =========================================================================
  // UI STRINGS — FULL EN / UK / PL LOCALIZATION
  // =========================================================================
  const UI_STRINGS = {
    en: {
      heading: 'Cisco SD-Access Enterprise Fabric Workbench',
      disclaimer: EDUCATIONAL_NOTE.en,
      tabs: [
        ['lisp', '1. LISP Lookup'],
        ['mtu', '2. VXLAN-GPO MTU'],
        ['roles', '3. Role Matrix'],
        ['sgt', '4. VN/SGT Policy'],
        ['flow', '5. Packet Flows'],
        ['tshoot', '6. Tshoot Challenge'],
        ['mig', '7. Migration Gates'],
        ['bf', '8. Border/Fusion Analyzer']
      ],
      runBtn: 'Evaluate',
      setAllPass: 'Mark All PASS (Lab Demo Only)',
      resetBtn: 'Reset All NOT_CHECKED'
    },
    uk: {
      heading: 'Інженерний стенд Cisco SD-Access Fabric',
      disclaimer: EDUCATIONAL_NOTE.uk,
      tabs: [
        ['lisp', '1. LISP Lookup'],
        ['mtu', '2. VXLAN-GPO MTU'],
        ['roles', '3. Матриця ролей'],
        ['sgt', '4. Політики VN/SGT'],
        ['flow', '5. Шлях пакета'],
        ['tshoot', '6. Тріаж-виклик'],
        ['mig', '7. Готовність міграції'],
        ['bf', '8. Border/Fusion аналізатор']
      ],
      runBtn: 'Оцінити',
      setAllPass: 'Позначити всі PASS (демо)',
      resetBtn: 'Скинути всі NOT_CHECKED'
    },
    pl: {
      heading: 'Warsztat inżynieryjny Cisco SD-Access Fabric',
      disclaimer: EDUCATIONAL_NOTE.pl,
      tabs: [
        ['lisp', '1. LISP Lookup'],
        ['mtu', '2. VXLAN-GPO MTU'],
        ['roles', '3. Macierz ról'],
        ['sgt', '4. Polityki VN/SGT'],
        ['flow', '5. Przepływ pakietów'],
        ['tshoot', '6. Wyzwanie Tshoot'],
        ['mig', '7. Bramki migracji'],
        ['bf', '8. Analizator Border/Fusion']
      ],
      runBtn: 'Oceń',
      setAllPass: 'Ustaw wszystkie PASS (demo)',
      resetBtn: 'Resetuj wszystkie NOT_CHECKED'
    }
  };

  const PACKET_FLOWS = {
    'l2-intra-subnet': {
      title: 'L2 Intra-Subnet (Different Edge Switches)',
      hops: [
        '1. Host A (10.200.10.21, SGT 4) ARPs for Host B (10.200.10.22) in CORP_VN.',
        '2. Edge-01 checks local L2 LISP table -> Proxy-ARPs or forwards ARP via Control Plane lookup.',
        '3. Edge-01 encapsulates frame in VXLAN-GPO (UDP 4789, VNI 4099, SGT 4) to Edge-02 RLOC.',
        '4. Underlay (IS-IS routed IP fabric, MTU 9100) forwards UDP 4789 without learning host MACs.',
        '5. Edge-02 decapsulates, enforces SGACL (SGT 4 -> SGT 4) in TCAM, delivers frame to Host B.'
      ]
    },
    'l3-inter-subnet': {
      title: 'L3 Inter-Subnet (Same VN, Anycast Gateway)',
      hops: [
        '1. Host A sends packet to Anycast GW (identical IP/MAC on all Edge nodes) for VLAN 20 subnet.',
        '2. Edge-01 decrements TTL, looks up destination /32 EID in CORP_VN LISP map-cache.',
        '3. Edge-01 encapsulates inner L2 frame in VXLAN-GPO (VNI 4099, SGT 4) to destination Edge RLOC.',
        '4. Destination Edge decapsulates, evaluates SGACL for SGT 4 -> dst SGT, sends out access port.'
      ]
    },
    'inter-vn-fusion': {
      title: 'Inter-VN via Fusion Firewall / Router',
      hops: [
        '1. Host A (CORP_VN, SGT 4) sends packet toward OT_VN server (10.200.20.50).',
        '2. Edge-01 has no /32 match in CORP_VN -> follows 0.0.0.0/0 to Internal/External Border RLOC.',
        '3. Border decapsulates VXLAN-GPO, hands off packet via VRF-Lite VLAN trunk to Fusion Firewall.',
        '4. Fusion FW inspects L4/L7 conduit policy, permits flow, sends back into Border OT_VN VRF.',
        '5. Border queries Control Plane for 10.200.20.50 in OT_VN -> VXLAN-GPO encapsulates to Edge-04-PLANT.'
      ]
    },
    'fabric-wireless': {
      title: 'Fabric-Enabled Wireless Client Onboarding',
      hops: [
        '1. Fabric AP builds CAPWAP Control tunnel (UDP 5246) to Embedded/Central WLC (registration & RRM only).',
        '2. Client associates & passes 802.1X via WLC -> ISE returns VLAN/VN + SGT.',
        '3. WLC registers client MAC/IP + AP RLOC with Control Plane Node.',
        '4. Client data traffic travels directly from AP over VXLAN into the parent Fabric Edge switch.'
      ]
    }
  };

  function injectSdaStyles() {
    if (typeof document === 'undefined' || document.getElementById('sda-workbench-css')) return;
    const s = document.createElement('style');
    s.id = 'sda-workbench-css';
    s.textContent = `
      .sda-root { display: grid; gap: 14px; }
      .sda-tabs { display: flex; flex-wrap: wrap; gap: 6px; }
      .sda-tabs button.active { background: #38bdf8; color: #082f49; font-weight: 700; }
      .sda-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(175px, 1fr)); gap: 10px; margin: 10px 0; }
      .sda-field { display: grid; gap: 4px; font-size: 0.9rem; }
      .sda-field input, .sda-field select { width: 100%; box-sizing: border-box; padding: 6px 8px; }
      .sda-check { display: flex; align-items: center; gap: 6px; font-size: 0.9rem; }
      .sda-ok { display: inline-block; padding: 2px 8px; border-radius: 4px; background: #14532d; color: #f0fdf4; font-weight: 700; }
      .sda-warn { display: inline-block; padding: 2px 8px; border-radius: 4px; background: #78350f; color: #fef3c7; font-weight: 700; }
      .sda-err { display: inline-block; padding: 2px 8px; border-radius: 4px; background: #7f1d1d; color: #fef2f2; font-weight: 700; }
      .sda-gates { display: grid; gap: 6px; max-height: 340px; overflow-y: auto; margin: 10px 0; }
      .sda-gate-row { display: grid; grid-template-columns: minmax(190px, 1.6fr) 160px; gap: 8px; align-items: center; font-size: 0.85rem; }
      @media (max-width: 600px) { .sda-gate-row { grid-template-columns: 1fr; } }
    `;
    document.head.appendChild(s);
  }

  function renderSdaTools(work, state, esc, noteFn) {
    injectSdaStyles();
    const safeEsc = typeof esc === 'function' ? esc : DEFAULT_ESC;
    const lang = ['en', 'uk', 'pl'].includes(state?.lang) ? state.lang : 'en';
    const t = UI_STRINGS[lang];
    const $ = (sel) => work.querySelector(sel);
    let activeTab = 'lisp';

    work.innerHTML = `<div class="sda-root" id="sda-workbench">
      <article>
        <h2>${safeEsc(t.heading)}</h2>
        <p><small>${safeEsc(t.disclaimer)}</small></p>
        <div class="sda-tabs" role="tablist">
          ${t.tabs.map(([id, lbl]) => `<button type="button" class="btn sda-tab-btn${id === activeTab ? ' active' : ''}" data-tab="${id}">${safeEsc(lbl)}</button>`).join('')}
        </div>
      </article>
      <section id="sda-panel-lisp"></section>
      <section id="sda-panel-mtu" hidden></section>
      <section id="sda-panel-roles" hidden></section>
      <section id="sda-panel-sgt" hidden></section>
      <section id="sda-panel-flow" hidden></section>
      <section id="sda-panel-tshoot" hidden></section>
      <section id="sda-panel-mig" hidden></section>
      <section id="sda-panel-bf" hidden></section>
      ${typeof noteFn === 'function' ? noteFn('sda-workbench-notes') : ''}
    </div>`;

    const switchTab = (id) => {
      activeTab = id;
      work.querySelectorAll('.sda-tab-btn').forEach((b) => b.classList.toggle('active', b.dataset.tab === id));
      ['lisp', 'mtu', 'roles', 'sgt', 'flow', 'tshoot', 'mig', 'bf'].forEach((k) => {
        const el = $(`#sda-panel-${k}`);
        if (el) el.hidden = (k !== id);
      });
    };
    work.querySelectorAll('.sda-tab-btn').forEach((b) => { b.onclick = () => switchTab(b.dataset.tab); });

    // Panel 1: LISP
    $('#sda-panel-lisp').innerHTML = `<article><h3>${safeEsc(t.tabs[0][1])}</h3>
      <div class="sda-grid">
        <label class="sda-field">EID IPv4<input id="sda-lisp-eid" value="10.200.10.22" /></label>
        <label class="sda-field">VN<select id="sda-lisp-vn"><option>CORP_VN</option><option>OT_VN</option><option>GUEST_VN</option></select></label>
        <label class="sda-field">Control Plane Mode<select id="sda-lisp-mode"><option value="PUB_SUB">PUB_SUB</option><option value="MAP_REQUEST_REPLY">MAP_REQUEST_REPLY</option></select></label>
      </div><button type="button" class="btn" id="sda-lisp-run">${safeEsc(t.runBtn)}</button><div id="sda-lisp-out"></div></article>`;
    const runLisp = () => {
      const r = simulateLispLookup({ eid: $('#sda-lisp-eid').value, vn: $('#sda-lisp-vn').value, controlMode: $('#sda-lisp-mode').value });
      $('#sda-lisp-out').innerHTML = r.valid
        ? `<p><span class="${r.hit ? 'sda-ok' : 'sda-warn'}">${safeEsc(r.action)}</span> · RLOC: <code>${safeEsc(r.rloc || 'NONE')}</code></p><ol>${r.steps.map((x) => `<li>${safeEsc(x)}</li>`).join('')}</ol>`
        : `<p><span class="sda-err">${safeEsc(r.error)}</span></p>`;
    };
    $('#sda-lisp-run').onclick = runLisp; runLisp();

    // Panel 2: VXLAN-GPO MTU
    $('#sda-panel-mtu').innerHTML = `<article><h3>${safeEsc(t.tabs[1][1])}</h3>
      <div class="sda-grid">
        <label class="sda-field">Inner MTU<input id="sda-mtu-in" type="number" step="1" value="1500" /></label>
        <label class="sda-field">Underlay MTU<input id="sda-mtu-un" type="number" step="1" value="9100" /></label>
        <label class="sda-field">Outer IP<select id="sda-mtu-ip"><option value="ipv4">IPv4 (20B)</option><option value="ipv6">IPv6 (40B)</option></select></label>
      </div>
      <div class="sda-grid">
        <label class="sda-check"><input id="sda-mtu-cmd" type="checkbox" />TrustSec CMD (+8B)</label>
        <label class="sda-check"><input id="sda-mtu-macsec" type="checkbox" />MACsec (+32B)</label>
        <label class="sda-check"><input id="sda-mtu-ipsec" type="checkbox" />IPsec WAN (+74B)</label>
      </div>
      <button type="button" class="btn" id="sda-mtu-run">${safeEsc(t.runBtn)}</button><div id="sda-mtu-out"></div></article>`;
    const runMtu = () => {
      try {
        const r = calcVxlanMtu({
          innerMtu: $('#sda-mtu-in').value, underlayMtu: $('#sda-mtu-un').value,
          outerIpVersion: $('#sda-mtu-ip').value, trustsecCmd: $('#sda-mtu-cmd').checked,
          macsec: $('#sda-mtu-macsec').checked, ipsecWan: $('#sda-mtu-ipsec').checked
        });
        $('#sda-mtu-out').innerHTML = `<p><span class="${r.fits ? 'sda-ok' : 'sda-err'}">${r.status}</span> · Required L3 MTU: <b>${r.requiredL3UnderlayMtu} B</b> · Max Safe Inner: <b>${r.maxSafeInnerMtu} B</b></p><ul>${r.breakdown.map((b) => `<li>${safeEsc(b.layer)}: <b>${b.bytes} B</b></li>`).join('')}</ul>`;
      } catch (e) { $('#sda-mtu-out').innerHTML = `<p><span class="sda-err">${safeEsc(e.message)}</span></p>`; }
    };
    $('#sda-mtu-run').onclick = runMtu; runMtu();

    // Panel 3: Roles
    $('#sda-panel-roles').innerHTML = `<article><h3>${safeEsc(t.tabs[2][1])}</h3>
      <div class="sda-grid">
        <label class="sda-field">Platform<select id="sda-role-plat">${Object.keys(FABRIC_PLATFORMS).map((p) => `<option>${p}</option>`).join('')}</select></label>
        <label class="sda-field">Role<select id="sda-role-val"><option value="edge">edge</option><option value="cp">cp</option><option value="border">border</option><option value="fiab">fiab</option><option value="ewlc">ewlc</option><option value="extended">extended</option></select></label>
      </div><button type="button" class="btn" id="sda-role-run">${safeEsc(t.runBtn)}</button><div id="sda-role-out"></div></article>`;
    const runRole = () => {
      const r = checkFabricRole({ platform: $('#sda-role-plat').value, role: $('#sda-role-val').value });
      $('#sda-role-out').innerHTML = r.valid
        ? `<p><span class="${r.eligible ? 'sda-ok' : 'sda-err'}">${r.eligible ? 'ELIGIBLE' : 'NOT_ELIGIBLE'}</span> · ${safeEsc(r.note)}</p><ul>${r.warnings.map((w) => `<li>${safeEsc(w)}</li>`).join('')}</ul>`
        : `<p><span class="sda-err">${safeEsc(r.error)}</span></p>`;
    };
    $('#sda-role-run').onclick = runRole; runRole();

    // Panel 4: VN/SGT (Evidence-based!)
    $('#sda-panel-sgt').innerHTML = `<article><h3>${safeEsc(t.tabs[3][1])}</h3>
      <div class="sda-grid">
        <label class="sda-field">Src VN<select id="sda-sgt-svn"><option>CORP_VN</option><option>OT_VN</option><option>GUEST_VN</option></select></label>
        <label class="sda-field">Src SGT<input id="sda-sgt-s" type="number" step="1" value="4" /></label>
        <label class="sda-field">Dst VN<select id="sda-sgt-dvn"><option>CORP_VN</option><option>OT_VN</option><option>SHARED_SERVICES</option></select></label>
        <label class="sda-field">Dst SGT<input id="sda-sgt-d" type="number" step="1" value="12" /></label>
        <label class="sda-field">Inter-VN Mechanism<select id="sda-sgt-mech">${VALID_INTER_VN_MECHANISMS.map((m) => `<option value="${m}">${m}</option>`).join('')}</select></label>
        <label class="sda-field">Forward Route<select id="sda-sgt-fwd"><option value="UNKNOWN">UNKNOWN</option><option value="true">PRESENT</option><option value="false">MISSING</option></select></label>
        <label class="sda-field">Return Route<select id="sda-sgt-rev"><option value="UNKNOWN">UNKNOWN</option><option value="true">PRESENT</option><option value="false">MISSING</option></select></label>
        <label class="sda-field">SGT Propagation<select id="sda-sgt-prop"><option value="INLINE_VXLAN_GPO">INLINE_VXLAN_GPO</option><option value="SXP">SXP</option><option value="MISSING">MISSING</option><option value="UNKNOWN">UNKNOWN</option></select></label>
      </div>
      <button type="button" class="btn" id="sda-sgt-run">${safeEsc(t.runBtn)}</button><div id="sda-sgt-out"></div></article>`;
    const triBool = (v) => (v === 'true' ? true : (v === 'false' ? false : 'UNKNOWN'));
    const runSgt = () => {
      try {
        const r = evaluateSgtPolicy({
          srcVn: $('#sda-sgt-svn').value, srcSgt: $('#sda-sgt-s').value,
          dstVn: $('#sda-sgt-dvn').value, dstSgt: $('#sda-sgt-d').value,
          interVnMechanism: $('#sda-sgt-mech').value,
          forwardRoutePresent: triBool($('#sda-sgt-fwd').value),
          returnRoutePresent: triBool($('#sda-sgt-rev').value),
          sgtPropagation: $('#sda-sgt-prop').value
        });
        const bad = r.outcome !== 'REACHABLE_AND_AUTHORIZED';
        $('#sda-sgt-out').innerHTML = `<p><span class="${bad ? 'sda-err' : 'sda-ok'}">${safeEsc(r.outcome)}</span> · Routing: <code>${r.routingStatus}</code> · Policy: <code>${r.policyStatus}</code> · App: <code>${r.applicationStatus}</code></p><p>${safeEsc(r.explanation)}</p>`;
      } catch (e) { $('#sda-sgt-out').innerHTML = `<p><span class="sda-err">${safeEsc(e.message)}</span></p>`; }
    };
    $('#sda-sgt-run').onclick = runSgt; runSgt();

    // Panel 5: Packet Flows
    $('#sda-panel-flow').innerHTML = `<article><h3>${safeEsc(t.tabs[4][1])}</h3>
      <select id="sda-flow-sel">${Object.entries(PACKET_FLOWS).map(([k, v]) => `<option value="${k}">${safeEsc(v.title)}</option>`).join('')}</select>
      <div id="sda-flow-out"></div></article>`;
    const runFlow = () => {
      const f = PACKET_FLOWS[$('#sda-flow-sel').value];
      $('#sda-flow-out').innerHTML = `<ol>${f.hops.map((h) => `<li>${safeEsc(h)}</li>`).join('')}</ol>`;
    };
    $('#sda-flow-sel').onchange = runFlow; runFlow();

    // Panel 6: Tshoot Challenge
    let sdaIdx = 0;
    let sdaProbes = [];
    $('#sda-panel-tshoot').innerHTML = `<article><h3>${safeEsc(t.tabs[5][1])}</h3>
      <div id="sda-ts-body"></div><div id="sda-ts-out"></div></article>`;
    const renderSdaTs = () => {
      sdaProbes = [];
      const sc = SDA_TSHOOT_SCENARIOS[sdaIdx % SDA_TSHOOT_SCENARIOS.length];
      $('#sda-ts-body').innerHTML = `<p><b>Ticket #${sdaIdx + 1}:</b> ${safeEsc(sc.label)}</p>
        <div style="display:flex;flex-wrap:wrap;gap:6px;margin:8px 0">${Object.keys(sc.probes).map((k) => `<button type="button" class="btn sda-probe-btn" data-p="${k}">${k.toUpperCase()}</button>`).join('')}</div>
        <div id="sda-ts-log"></div>
        <select id="sda-ts-mode"><option value="senior_interview">Senior Interview</option><option value="guided_practice">Guided Practice</option><option value="knowledge_check">Knowledge Check</option><option value="timed_incident">Timed Incident</option></select>
        <select id="sda-ts-guess">${SDA_LAYERS.map((l) => `<option value="${l}">${l}</option>`).join('')}</select>
        <button type="button" class="btn" id="sda-ts-submit">${safeEsc(t.runBtn)}</button>
        <button type="button" class="btn" id="sda-ts-next">Next</button>`;
      $('#sda-ts-out').innerHTML = '';
      work.querySelectorAll('.sda-probe-btn').forEach((b) => {
        b.onclick = () => {
          if (!sdaProbes.includes(b.dataset.p)) sdaProbes.push(b.dataset.p);
          $('#sda-ts-log').innerHTML = `<ul>${sdaProbes.map((k) => `<li><b>${k.toUpperCase()}</b>: <code>${safeEsc(sc.probes[k])}</code></li>`).join('')}</ul>`;
        };
      });
      $('#sda-ts-submit').onclick = () => {
        const g = gradeSdaChallenge(sc.id, $('#sda-ts-guess').value, sdaProbes, { mode: $('#sda-ts-mode').value });
        $('#sda-ts-out').innerHTML = `<p><span class="${g.correct && g.score >= 70 ? 'sda-ok' : 'sda-err'}">${g.correct ? 'CORRECT' : 'RE-CHECK'} (${g.score}/100)</span> · Expected: <b>${safeEsc(g.expectedLayer)}</b></p><p><small>${safeEsc(g.feedback)}</small></p>`;
      };
      $('#sda-ts-next').onclick = () => { sdaIdx += 1; renderSdaTs(); };
    };
    renderSdaTs();

    // Panel 7: 15-Gate Migration Readiness
    $('#sda-panel-mig').innerHTML = `<article><h3>${safeEsc(t.tabs[6][1])}</h3>
      <div class="sda-grid">
        <label class="sda-field">Switches<input id="sda-m-sw" type="number" step="1" value="4" /></label>
        <label class="sda-field">Window (min)<input id="sda-m-win" type="number" step="1" value="240" /></label>
        <label class="sda-field">Concurrency<input id="sda-m-conc" type="number" step="1" value="2" /></label>
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;margin:6px 0">
        <button type="button" class="btn" id="sda-m-pass">${safeEsc(t.setAllPass)}</button>
        <button type="button" class="btn" id="sda-m-reset">${safeEsc(t.resetBtn)}</button>
      </div>
      <div class="sda-gates">${SDA_MIGRATION_GATES.map((g) => `<div class="sda-gate-row"><span>${safeEsc(g.label[lang] || g.label.en)} <small>[${g.tier}]</small></span><select class="sda-gate-sel" data-g="${g.id}">${SDA_GATE_STATUSES.map((st) => `<option value="${st}">${st}</option>`).join('')}</select></div>`).join('')}</div>
      <button type="button" class="btn" id="sda-m-run">${safeEsc(t.runBtn)}</button><div id="sda-m-out"></div></article>`;
    const runMig = () => {
      try {
        const gates = {};
        work.querySelectorAll('.sda-gate-sel').forEach((s) => { gates[s.dataset.g] = { status: s.value }; });
        const r = planSdaMigration({ totalSwitches: $('#sda-m-sw').value, windowMinutes: $('#sda-m-win').value, concurrency: $('#sda-m-conc').value, gates });
        $('#sda-m-out').innerHTML = `<p><span class="${r.ready ? 'sda-ok' : (r.decision === 'HOLD_FAILED_GATE' || r.decision === 'HOLD_INVALID_EXEMPTION' ? 'sda-err' : 'sda-warn')}">${r.decision}</span> · PASS: ${r.passCount}/${r.totalGates} (Mandatory: ${r.mandatoryPassCount}/${r.mandatoryTotal}) · Required: <b>${r.totalRequiredMinutes}m</b> / ${r.windowMinutes}m</p><ul>${r.reasons.map((x) => `<li>${safeEsc(x)}</li>`).join('')}</ul>`;
      } catch (e) { $('#sda-m-out').innerHTML = `<p><span class="sda-err">${safeEsc(e.message)}</span></p>`; }
    };
    $('#sda-m-pass').onclick = () => { work.querySelectorAll('.sda-gate-sel').forEach((s) => { s.value = 'PASS'; }); runMig(); };
    $('#sda-m-reset').onclick = () => { work.querySelectorAll('.sda-gate-sel').forEach((s) => { s.value = 'NOT_CHECKED'; }); runMig(); };
    $('#sda-m-run').onclick = runMig; runMig();

    // Panel 8: Border & Fusion Route Analyzer (§5)
    $('#sda-panel-bf').innerHTML = `<article><h3>${safeEsc(t.tabs[7][1])}</h3>
      <select id="sda-bf-sel">${BORDER_FUSION_SCENARIOS.map((sc) => `<option value="${sc.id}">${safeEsc(sc.title)}</option>`).join('')}</select>
      <button type="button" class="btn" id="sda-bf-run">${safeEsc(t.runBtn)}</button>
      <div id="sda-bf-out"></div></article>`;
    const runBf = () => {
      const r = analyzeBorderFusionRoutes($('#sda-bf-sel').value);
      const ok = r.outcome === 'REACHABLE_SYMMETRIC';
      $('#sda-bf-out').innerHTML = `<p><span class="${ok ? 'sda-ok' : 'sda-err'}">${safeEsc(r.outcome)}</span> · Failure point: <b>${safeEsc(r.failurePoint)}</b> · Policy: <code>${safeEsc(r.policy)}</code></p>
        <ol>${r.journey.map((h) => `<li>${safeEsc(h)}</li>`).join('')}</ol>
        <p><b>Corrective Action:</b> ${safeEsc(r.correctiveAction)}</p>
        <p><b>Verify:</b> <code>${safeEsc(r.verificationCmd)}</code></p>
        <p><small>${safeEsc(r.simplificationNote)}</small></p>`;
    };
    $('#sda-bf-sel').onchange = runBf;
    $('#sda-bf-run').onclick = runBf;
    runBf();
  }

  const exported = {
    LISP_DB,
    FABRIC_PLATFORMS,
    DEFAULT_SGT_RULES,
    VALID_INTER_VN_MECHANISMS,
    BORDER_FUSION_SCENARIOS,
    PACKET_FLOWS,
    SDA_TSHOOT_SCENARIOS,
    SDA_LAYERS,
    VALID_SDA_PROBES,
    SDA_GATE_STATUSES,
    SDA_MIGRATION_GATES,
    UI_STRINGS,
    parseStrictInt,
    isValidIpv4,
    parseCidr,
    ipMatchesCidr,
    longestPrefixMatch,
    simulateLispLookup,
    calcVxlanMtu,
    checkFabricRole,
    evaluateSgtPolicy,
    analyzeBorderFusionRoutes,
    gradeSdaChallenge,
    planSdaMigration,
    renderSdaTools
  };

  if (typeof module === 'object' && module.exports) module.exports = exported;
  if (root && typeof root === 'object') {
    root.SDA_TOOLS = exported;
    root.renderSdaTools = renderSdaTools;
  }
})(typeof window !== 'undefined' ? window : globalThis);
