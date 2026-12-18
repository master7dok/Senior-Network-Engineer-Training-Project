/**
 * Offline Enterprise Routing Engineering Calculators, Graph Solvers & Interactive Drills.
 * Dual-mode module: runs under Node CommonJS for unit tests and in offline file:// browsers via <script defer>.
 * Not a live router — simulated calculation, deterministic state modeling, and graph solver.
 */
((root) => {
  'use strict';

  const DEFAULT_ESC = (s) => String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

  const reqNum = (val, name, { min = -Infinity, max = Infinity, integer = false } = {}) => {
    if (
      val === '' ||
      val === null ||
      val === undefined ||
      typeof val === 'boolean' ||
      typeof val === 'object' ||
      (typeof val === 'string' && val.trim() === '')
    ) {
      throw new Error(`${name} must be a finite number`);
    }
    const n = Number(val);
    if (!Number.isFinite(n)) throw new Error(`${name} must be a finite number`);
    if (integer && !Number.isInteger(n)) throw new Error(`${name} must be an integer`);
    if (n < min || n > max) throw new Error(`${name} (${n}) must be between ${min} and ${max}`);
    return n;
  };

  function parseIPv4(ip) {
    if (typeof ip !== 'string') throw new Error(`Invalid IPv4 address: ${String(ip)}`);
    const trimmed = ip.trim();
    const parts = trimmed.split('.');
    if (parts.length !== 4) throw new Error(`Invalid IPv4 address: ${trimmed}`);
    let val = 0;
    for (const p of parts) {
      if (!/^(0|[1-9]\d{0,2})$/.test(p)) throw new Error(`Invalid IPv4 octet: ${p}`);
      const n = Number(p);
      if (n < 0 || n > 255) throw new Error(`IPv4 octet out of range: ${n}`);
      val = (val * 256) + n;
    }
    return val >>> 0;
  }

  function intToIPv4(num) {
    const n = num >>> 0;
    return [(n >>> 24) & 255, (n >>> 16) & 255, (n >>> 8) & 255, n & 255].join('.');
  }

  function parseIPv4Cidr(cidr) {
    if (typeof cidr !== 'string') throw new Error(`Invalid IPv4 CIDR: ${String(cidr)}`);
    const trimmed = cidr.trim();
    const m = /^(\d+\.\d+\.\d+\.\d+)\/(\d+)$/.exec(trimmed);
    if (!m) throw new Error(`Invalid IPv4 CIDR notation: ${trimmed}`);
    const prefix = reqNum(m[2], 'prefix', { min: 0, max: 32, integer: true });
    const ipInt = parseIPv4(m[1]);
    const maskInt = prefix === 0 ? 0 : (0xffffffff << (32 - prefix)) >>> 0;
    const networkInt = (ipInt & maskInt) >>> 0;
    const totalAddresses = Math.pow(2, 32 - prefix);
    const broadcastInt = (networkInt + totalAddresses - 1) >>> 0;
    const wildcardInt = (~maskInt) >>> 0;
    return {
      input: trimmed,
      ipStr: m[1],
      ipInt,
      prefix,
      maskInt,
      networkInt,
      broadcastInt,
      wildcardInt,
      totalAddresses,
      networkCidr: `${intToIPv4(networkInt)}/${prefix}`
    };
  }

  function parseIPv6(addr) {
    if (typeof addr !== 'string') throw new Error(`Invalid IPv6 address: ${String(addr)}`);
    const s = addr.trim().toLowerCase();
    if (!s || s.includes('%')) throw new Error(`Invalid IPv6 address: ${addr}`);
    const dbl = s.split('::');
    if (dbl.length > 2) throw new Error(`Invalid IPv6 double-colon compression: ${addr}`);
    let groups = [];
    if (dbl.length === 2) {
      const left = dbl[0] ? dbl[0].split(':') : [];
      const right = dbl[1] ? dbl[1].split(':') : [];
      const missing = 8 - (left.length + right.length);
      if (missing < 1) throw new Error(`Invalid IPv6 group count: ${addr}`);
      groups = [...left, ...Array(missing).fill('0'), ...right];
    } else {
      groups = s.split(':');
      if (groups.length !== 8) throw new Error(`Invalid IPv6 group count: ${addr}`);
    }
    let big = 0n;
    const normalizedGroups = [];
    for (const g of groups) {
      if (!/^[0-9a-f]{1,4}$/.test(g)) throw new Error(`Invalid IPv6 hextet: ${g}`);
      const v = BigInt(parseInt(g, 16));
      big = (big << 16n) | v;
      normalizedGroups.push(g.padStart(4, '0'));
    }
    return { big, expanded: normalizedGroups.join(':') };
  }

  function bigIntToIPv6(val) {
    const groups = [];
    for (let i = 7; i >= 0; i--) {
      const hextet = Number((val >> BigInt(i * 16)) & 0xffffn);
      groups.push(hextet);
    }
    const expanded = groups.map((g) => g.toString(16).padStart(4, '0')).join(':');
    // RFC 5952 longest run of >= 2 zero hextets (leftmost tie-break)
    let bestStart = -1;
    let bestLen = 0;
    let curStart = -1;
    let curLen = 0;
    for (let i = 0; i < 8; i++) {
      if (groups[i] === 0) {
        if (curStart === -1) {
          curStart = i;
          curLen = 1;
        } else {
          curLen += 1;
        }
        if (curLen > bestLen) {
          bestLen = curLen;
          bestStart = curStart;
        }
      } else {
        curStart = -1;
        curLen = 0;
      }
    }
    const hexStrings = groups.map((g) => g.toString(16));
    let compressed;
    if (bestLen >= 2) {
      const left = hexStrings.slice(0, bestStart).join(':');
      const right = hexStrings.slice(bestStart + bestLen).join(':');
      compressed = `${left}::${right}`;
    } else {
      compressed = hexStrings.join(':');
    }
    return { expanded, compressed };
  }

  // =========================================================================
  // 1. BGP BEST PATH SIMULATOR (Steps 0-13 + 5 Challenges)
  // =========================================================================

  function parseAsPathStats(p) {
    if (typeof p.asPathLength === 'number') {
      const len = reqNum(p.asPathLength, 'asPathLength', { min: 0, max: 255, integer: true });
      const confedLen = p.confedLength !== undefined ? reqNum(p.confedLength, 'confedLength', { min: 0, max: len, integer: true }) : 0;
      const firstAs = p.neighborAs !== undefined && p.neighborAs !== null ? String(p.neighborAs) : 'LOCAL';
      return { effectiveLength: len - confedLen, neighborAs: firstAs };
    }
    if (Array.isArray(p.asPath)) {
      let effectiveLength = 0;
      let firstAs = p.neighborAs !== undefined && p.neighborAs !== null ? String(p.neighborAs) : null;
      for (const seg of p.asPath) {
        if (seg && typeof seg === 'object') {
          if (Array.isArray(seg.confed)) continue;
          if (Array.isArray(seg.set)) {
            effectiveLength += 1;
            if (!firstAs && seg.set.length) firstAs = String(seg.set[0]);
            continue;
          }
        }
        effectiveLength += 1;
        if (!firstAs) firstAs = String(seg);
      }
      return { effectiveLength, neighborAs: firstAs || 'LOCAL' };
    }
    const raw = String(p.asPath ?? '').trim();
    if (!raw) {
      return {
        effectiveLength: 0,
        neighborAs: p.neighborAs !== undefined && p.neighborAs !== null ? String(p.neighborAs) : 'LOCAL'
      };
    }
    // Strip confederation segments (...) and collapse AS_SET {...} to 1 hop
    const withoutConfed = raw.replace(/\([^)]*\)/g, ' ');
    const collapsedSets = withoutConfed.replace(/\{[^}]*\}/g, ' AS_SET ');
    const tokens = collapsedSets.trim().split(/\s+/).filter(Boolean);
    const firstNonSet = tokens.find((t) => t !== 'AS_SET');
    const neighborAs = p.neighborAs !== undefined && p.neighborAs !== null
      ? String(p.neighborAs)
      : (firstNonSet || (tokens.length ? 'AS_SET' : 'LOCAL'));
    return { effectiveLength: tokens.length, neighborAs };
  }

  function parseClusterListLen(p) {
    if (typeof p.clusterListLength === 'number') {
      return reqNum(p.clusterListLength, 'clusterListLength', { min: 0, max: 255, integer: true });
    }
    if (Array.isArray(p.clusterList)) return p.clusterList.length;
    if (typeof p.clusterList === 'string' && p.clusterList.trim()) {
      return p.clusterList.trim().split(/[\s,]+/).filter(Boolean).length;
    }
    return 0;
  }

  function parseOriginCode(origin) {
    if (origin === undefined || origin === null || origin === '') return { label: 'i', rank: 0 };
    const s = String(origin).trim().toLowerCase();
    if (s === 'i' || s === 'igp' || s === '0') return { label: 'i', rank: 0 };
    if (s === 'e' || s === 'egp' || s === '1') return { label: 'e', rank: 1 };
    if (s === '?' || s === 'incomplete' || s === '2') return { label: '?', rank: 2 };
    throw new Error(`Invalid BGP origin code: ${origin}`);
  }

  function parsePathType(p) {
    if (p.pathType !== undefined && p.pathType !== null && p.pathType !== '') {
      const s = String(p.pathType).trim().toLowerCase();
      if (s === 'ebgp' || s === 'external') return { label: 'eBGP', rank: 0 };
      if (s === 'confed-ebgp' || s === 'confed_ebgp' || s === 'confed') return { label: 'confed-eBGP', rank: 1 };
      if (s === 'ibgp' || s === 'internal') return { label: 'iBGP', rank: 2 };
      throw new Error(`Invalid BGP pathType: ${p.pathType}`);
    }
    if (p.isEbgp === true) return { label: 'eBGP', rank: 0 };
    return { label: 'iBGP', rank: 2 };
  }

  function compareBgpPaths(paths, options = {}) {
    if (!Array.isArray(paths) || paths.length === 0) {
      throw new Error('paths must be a non-empty array');
    }
    const rovEnforced = options.rovEnforced !== false;
    const asPathIgnore = Boolean(options.asPathIgnore);
    const alwaysCompareMed = Boolean(options.alwaysCompareMed);
    const deterministicMed = Boolean(options.deterministicMed);
    const missingMedAsMax = Boolean(options.missingMedAsMax);
    const aigpEnabled = options.aigpEnabled === true ||
      (options.aigpEnabled !== false && paths.some((p) => p && p.aigp !== undefined && p.aigp !== null && p.aigp !== ''));

    const excludedPaths = [];
    const validPaths = [];
    const traceSteps = [];

    // Step 0: Pre-condition gates
    paths.forEach((raw, idx) => {
      if (!raw || typeof raw !== 'object') {
        throw new Error(`paths[${idx}] must be an object`);
      }
      const id = String(raw.id || `path-${idx + 1}`);
      const reasons = [];
      if (raw.nextHopReachable === false) reasons.push('next-hop-unreachable');
      if (raw.asLoop === true) reasons.push('as-path-loop');
      if (rovEnforced && String(raw.rpkiState || '').trim().toLowerCase() === 'invalid') reasons.push('rpki-invalid');
      const ebgpAd = options.ebgpAd !== undefined ? reqNum(options.ebgpAd, 'options.ebgpAd', { min: 1, max: 255, integer: true }) : 20;
      const ibgpAd = options.ibgpAd !== undefined ? reqNum(options.ibgpAd, 'options.ibgpAd', { min: 1, max: 255, integer: true }) : 200;
      const prefix = raw.prefix ? String(raw.prefix).trim() : null;

      const weight = raw.weight !== undefined && raw.weight !== '' ? reqNum(raw.weight, `${id}.weight`, { min: 0, max: 65535, integer: true }) : 0;
      const localPref = raw.localPref !== undefined && raw.localPref !== '' ? reqNum(raw.localPref, `${id}.localPref`, { min: 0, max: 4294967295, integer: true }) : 100;
      const locallyOriginated = Boolean(
        raw.locallyOriginated === true ||
        raw.locallyOriginated === 'network' ||
        raw.locallyOriginated === 'aggregate' ||
        raw.locallyOriginated === 'redistribute' ||
        raw.originMethod === 'network' ||
        raw.originMethod === 'aggregate' ||
        raw.originMethod === 'redistribute'
      );
      const hasAigp = raw.aigp !== undefined && raw.aigp !== null && raw.aigp !== '';
      const igpMetric = raw.igpMetric !== undefined && raw.igpMetric !== '' ? reqNum(raw.igpMetric, `${id}.igpMetric`, { min: 0, max: 4294967295 }) : 0;
      const aigpVal = hasAigp ? reqNum(raw.aigp, `${id}.aigp`, { min: 0, max: 4294967295 }) + (options.aigpAddIgp ? igpMetric : 0) : Infinity;
      const asStats = parseAsPathStats(raw);
      const originInfo = parseOriginCode(raw.origin);
      const medVal = (raw.med === undefined || raw.med === null || raw.med === '')
        ? (missingMedAsMax ? 4294967295 : 0)
        : reqNum(raw.med, `${id}.med`, { min: 0, max: 4294967295 });
      const pathTypeInfo = parsePathType(raw);
      const bgpAd = raw.bgpAd !== undefined && raw.bgpAd !== null && raw.bgpAd !== ''
        ? reqNum(raw.bgpAd, `${id}.bgpAd`, { min: 1, max: 255, integer: true })
        : (pathTypeInfo.label === 'eBGP' ? ebgpAd : ibgpAd);
      const hasAge = raw.ageSec !== undefined && raw.ageSec !== null && raw.ageSec !== '';
      const ageSec = hasAge ? reqNum(raw.ageSec, `${id}.ageSec`, { min: 0, max: 1e9 }) : null;
      const ridStr = String(raw.originatorId || raw.routerId || `10.0.0.${idx + 1}`);
      const ridInt = parseIPv4(ridStr);
      const clusterLen = parseClusterListLen(raw);
      const nhIpStr = String(raw.neighborIp || raw.nextHopIp || `192.0.2.${idx + 1}`);
      const nhIpInt = parseIPv4(nhIpStr);

      const norm = {
        ...raw,
        id,
        weight,
        localPref,
        locallyOriginated,
        aigpVal,
        hasAigp,
        asPathLength: asStats.effectiveLength,
        neighborAs: asStats.neighborAs,
        origin: originInfo.label,
        originRank: originInfo.rank,
        med: medVal,
        pathType: pathTypeInfo.label,
        pathTypeRank: pathTypeInfo.rank,
        bgpAd,
        prefix,
        ribFailureInput: Boolean(raw.ribFailure),
        igpMetric,
        ageSec,
        effectiveRouterId: ridStr,
        routerIdInt: ridInt,
        clusterListLength: clusterLen,
        neighborIp: nhIpStr,
        neighborIpInt: nhIpInt
      };

      if (reasons.length > 0) {
        excludedPaths.push({ ...norm, excludedReason: reasons[0], excludedReasons: reasons });
      } else {
        validPaths.push(norm);
      }
    });

    traceSteps.push({
      step: 0,
      name: 'Pre-Condition Gate (NH / AS-Loop / RPKI ROV)',
      remainingIds: validPaths.map((p) => p.id),
      eliminatedIds: excludedPaths.map((p) => `${p.id}(${p.excludedReasons.join(',')})`),
      note: excludedPaths.length
        ? `Excluded ${excludedPaths.length} invalid/ineligible path(s) before Step 1 (RIB-Failure paths remain eligible for BGP best-path & peer advertisement).`
        : 'All candidate paths passed NH, AS-loop, and RPKI ROV gates.'
    });

    const suppressInactive = Boolean(options.suppressInactive);
    const ribCompetitors = Array.isArray(options.ribCompetitors) ? options.ribCompetitors : [];
    const resolveRibAndAdv = (bestPath) => {
      if (!bestPath) {
        return {
          bgpBestPath: null,
          ribFailure: false,
          ribStatus: 'NONE',
          installedRibRoute: null,
          fibForwardingRoute: null,
          advertisedToPeers: false,
          suppressInactive,
          advertisementBehavior: 'No eligible BGP best path to install in RIB or advertise to peers.'
        };
      }
      const applicableCompetitors = ribCompetitors
        .filter((c) => c && typeof c === 'object' && (!c.prefix || !bestPath.prefix || String(c.prefix).trim() === bestPath.prefix))
        .map((c, idx) => ({
          id: String(c.id || `RIB-Route-${idx + 1}`),
          protocol: String(c.protocol || 'Static/IGP'),
          ad: reqNum(c.ad, `ribCompetitors[${idx}].ad`, { min: 0, max: 255, integer: true }),
          nextHop: String(c.nextHop || 'local'),
          prefix: c.prefix ? String(c.prefix).trim() : (bestPath.prefix || null)
        }))
        .filter((c) => c.ad < bestPath.bgpAd)
        .sort((a, b) => a.ad - b.ad);

      let ribFailure = false;
      let installedRibRoute;
      if (applicableCompetitors.length > 0) {
        ribFailure = true;
        installedRibRoute = applicableCompetitors[0];
      } else if (bestPath.ribFailureInput || bestPath.competingRibRoute) {
        ribFailure = true;
        installedRibRoute = bestPath.competingRibRoute
          ? { ...bestPath.competingRibRoute }
          : {
              id: String(bestPath.competingId || 'Static/IGP-Competitor'),
              protocol: String(bestPath.competingProtocol || 'Static/IGP'),
              ad: bestPath.competingAd !== undefined ? Number(bestPath.competingAd) : 1,
              nextHop: String(bestPath.competingNextHop || 'local'),
              prefix: bestPath.prefix || null
            };
      } else {
        installedRibRoute = {
          id: bestPath.id,
          protocol: `BGP (${bestPath.pathType})`,
          ad: bestPath.bgpAd,
          nextHop: bestPath.neighborIp,
          prefix: bestPath.prefix || null
        };
      }

      const advertisedToPeers = ribFailure ? !suppressInactive : true;
      const ribStatus = ribFailure ? 'RIB_FAILURE' : 'INSTALLED';
      const advertisementBehavior = !ribFailure
        ? `Best path (*>) installed in RIB/CEF (AD ${bestPath.bgpAd}) and advertised to eligible BGP peers.`
        : (suppressInactive
            ? `RIB-Failure (lower-AD ${installedRibRoute.protocol} AD ${installedRibRoute.ad} < BGP AD ${bestPath.bgpAd}): NOT installed in RIB/FIB AND suppressed from peer advertisement (suppressInactive=true).`
            : `RIB-Failure (r> — lower-AD ${installedRibRoute.protocol} AD ${installedRibRoute.ad} < BGP AD ${bestPath.bgpAd}): NOT installed in RIB/FIB, but STILL advertised to BGP peers (IOS-XE default no bgp suppress-inactive).`);

      return {
        bgpBestPath: bestPath,
        ribFailure,
        ribStatus,
        installedRibRoute,
        fibForwardingRoute: installedRibRoute,
        advertisedToPeers,
        suppressInactive,
        advertisementBehavior
      };
    };

    if (validPaths.length === 0) {
      return {
        winner: null,
        validPaths: [],
        excludedPaths,
        tieBreakStep: 'Step 0 (All Paths Excluded)',
        tieBreakStepNumber: 0,
        traceSteps,
        ...resolveRibAndAdv(null),
        summary: 'No eligible BGP best path: all candidate paths failed pre-condition validation.'
      };
    }

    if (validPaths.length === 1) {
      const outcome = resolveRibAndAdv(validPaths[0]);
      return {
        winner: validPaths[0],
        validPaths,
        excludedPaths,
        tieBreakStep: 'Step 0 (Sole Eligible Path)',
        tieBreakStepNumber: 0,
        traceSteps,
        ...outcome,
        summary: `${validPaths[0].id} selected as sole eligible BGP path after pre-condition gates${outcome.ribFailure ? ' [r> RIB-Failure]' : ''}.`
      };
    }

    let pool = validPaths.slice();
    let tieBreakStep = null;
    let tieBreakStepNumber = null;

    const filterStep = (stepNum, name, scorer, preferHighest, customNote) => {
      if (pool.length <= 1) return;
      const scores = pool.map(scorer);
      const best = preferHighest ? Math.max(...scores) : Math.min(...scores);
      const nextPool = pool.filter((_, idx) => scores[idx] === best);
      const eliminated = pool.filter((_, idx) => scores[idx] !== best).map((p) => p.id);
      traceSteps.push({
        step: stepNum,
        name,
        remainingIds: nextPool.map((p) => p.id),
        eliminatedIds: eliminated,
        note: customNote || (eliminated.length ? `Selected best value (${best}); eliminated ${eliminated.join(', ')}.` : `All tied at ${best}.`)
      });
      pool = nextPool;
      if (pool.length === 1 && !tieBreakStep) {
        tieBreakStep = `Step ${stepNum}: ${name}`;
        tieBreakStepNumber = stepNum;
      }
    };

    // Step 1: Highest Weight
    filterStep(1, 'Highest Weight', (p) => p.weight, true);
    // Step 2: Highest Local Preference
    filterStep(2, 'Highest Local Preference', (p) => p.localPref, true);
    // Step 3: Locally Originated (network / aggregate / redistribute)
    filterStep(3, 'Locally Originated', (p) => (p.locallyOriginated ? 1 : 0), true);

    // Step 4: Lowest AIGP (when enabled and at least one candidate carries AIGP)
    if (pool.length > 1 && aigpEnabled && pool.some((p) => p.hasAigp)) {
      filterStep(4, 'Lowest AIGP', (p) => p.aigpVal, false);
    } else if (pool.length > 1) {
      traceSteps.push({
        step: 4,
        name: 'Lowest AIGP',
        remainingIds: pool.map((p) => p.id),
        eliminatedIds: [],
        note: aigpEnabled ? 'Skipped (no surviving paths carry AIGP).' : 'Skipped (AIGP disabled).'
      });
    }

    // Step 5: Shortest AS-Path
    if (pool.length > 1 && !asPathIgnore) {
      filterStep(5, 'Shortest AS_PATH', (p) => p.asPathLength, false);
    } else if (pool.length > 1) {
      traceSteps.push({
        step: 5,
        name: 'Shortest AS_PATH',
        remainingIds: pool.map((p) => p.id),
        eliminatedIds: [],
        note: 'Skipped (`bgp bestpath as-path ignore` enabled).'
      });
    }

    // Step 6: Lowest Origin (i < e < ?)
    filterStep(6, 'Lowest Origin (i < e < ?)', (p) => p.originRank, false);

    // Step 7: Lowest MED
    if (pool.length > 1) {
      const distinctAs = new Set(pool.map((p) => p.neighborAs));
      if (alwaysCompareMed) {
        filterStep(7, 'Lowest MED (always-compare-med)', (p) => p.med, false);
      } else if (distinctAs.size === 1) {
        filterStep(7, `Lowest MED (same neighbor AS ${pool[0].neighborAs})`, (p) => p.med, false);
      } else if (deterministicMed) {
        const minByAs = new Map();
        for (const p of pool) {
          const cur = minByAs.get(p.neighborAs);
          if (cur === undefined || p.med < cur) minByAs.set(p.neighborAs, p.med);
        }
        const nextPool = pool.filter((p) => p.med === minByAs.get(p.neighborAs));
        const eliminated = pool.filter((p) => p.med !== minByAs.get(p.neighborAs)).map((p) => p.id);
        traceSteps.push({
          step: 7,
          name: 'Lowest MED (deterministic-med per AS group)',
          remainingIds: nextPool.map((p) => p.id),
          eliminatedIds: eliminated,
          note: eliminated.length
            ? `Grouped by neighbor AS (${Array.from(distinctAs).join(', ')}); pruned higher-MED paths within same AS.`
            : `Grouped by neighbor AS (${Array.from(distinctAs).join(', ')}); no intra-AS MED elimination needed; cross-AS MED skipped.`
        });
        pool = nextPool;
        if (pool.length === 1 && !tieBreakStep) {
          tieBreakStep = 'Step 7: Lowest MED (deterministic-med)';
          tieBreakStepNumber = 7;
        }
      } else {
        // Non-deterministic Cisco default pairwise comparison in input order when multiple neighbor ASes exist
        let curBest = pool[0];
        let brokenAt = null;
        for (let i = 1; i < pool.length; i++) {
          const cand = pool[i];
          const winnerAndStep = comparePairSteps7to13(curBest, cand);
          curBest = winnerAndStep.winner;
          brokenAt = winnerAndStep;
        }
        traceSteps.push({
          step: 7,
          name: 'MED (non-deterministic pairwise across mixed ASes)',
          remainingIds: [curBest.id],
          eliminatedIds: pool.filter((p) => p.id !== curBest.id).map((p) => p.id),
          note: 'Mixed neighbor ASes with alwaysCompareMed=false and deterministicMed=false: Cisco IOS evaluates Steps 7-13 pairwise in table order (order-dependent!).'
        });
        pool = [curBest];
        tieBreakStep = brokenAt.stepName;
        tieBreakStepNumber = brokenAt.stepNum;
      }
    }

    // Step 8: eBGP > confed-eBGP > iBGP
    filterStep(8, 'eBGP > confed-eBGP > iBGP', (p) => p.pathTypeRank, false);
    // Step 9: Lowest IGP metric to BGP next-hop
    filterStep(9, 'Lowest IGP Metric to Next-Hop', (p) => p.igpMetric, false);

    // Step 10: Oldest eBGP path (ONLY if all surviving paths are external eBGP and age differs)
    if (pool.length > 1) {
      const allExternal = pool.every((p) => p.pathType === 'eBGP');
      const anyAge = pool.some((p) => p.ageSec !== null);
      if (allExternal && anyAge) {
        filterStep(10, 'Oldest eBGP Path', (p) => p.ageSec ?? 0, true);
      } else {
        traceSteps.push({
          step: 10,
          name: 'Oldest eBGP Path',
          remainingIds: pool.map((p) => p.id),
          eliminatedIds: [],
          note: allExternal ? 'Tied/unspecified eBGP path age; proceeding to Router-ID.' : 'Skipped (applies only when remaining paths are all eBGP).'
        });
      }
    }

    // Step 11: Lowest BGP Router-ID (or Originator-ID if RR)
    filterStep(11, 'Lowest Router-ID / Originator-ID', (p) => p.routerIdInt, false);
    // Step 12: Shortest CLUSTER_LIST
    filterStep(12, 'Shortest CLUSTER_LIST', (p) => p.clusterListLength, false);
    // Step 13: Lowest Neighbor IP
    filterStep(13, 'Lowest Neighbor IP', (p) => p.neighborIpInt, false);

    const winner = pool[0];
    if (!tieBreakStep) {
      tieBreakStep = 'Step 13: Identical Attributes (First Candidate Retained)';
      tieBreakStepNumber = 13;
    }

    const outcome = resolveRibAndAdv(winner);
    return {
      winner,
      validPaths,
      excludedPaths,
      tieBreakStep,
      tieBreakStepNumber,
      traceSteps,
      ...outcome,
      summary: `${winner.id} wins BGP best-path selection at ${tieBreakStep}${outcome.ribFailure ? ' [r> RIB-Failure]' : ''}.`
    };
  }

  function comparePairSteps7to13(a, b) {
    if (a.neighborAs === b.neighborAs && a.med !== b.med) {
      return { winner: a.med < b.med ? a : b, stepNum: 7, stepName: 'Step 7: Lowest MED (pairwise same AS)' };
    }
    if (a.pathTypeRank !== b.pathTypeRank) {
      return { winner: a.pathTypeRank < b.pathTypeRank ? a : b, stepNum: 8, stepName: 'Step 8: eBGP > confed-eBGP > iBGP' };
    }
    if (a.igpMetric !== b.igpMetric) {
      return { winner: a.igpMetric < b.igpMetric ? a : b, stepNum: 9, stepName: 'Step 9: Lowest IGP Metric to Next-Hop' };
    }
    if (a.pathType === 'eBGP' && b.pathType === 'eBGP' && (a.ageSec !== null || b.ageSec !== null)) {
      const ageA = a.ageSec ?? 0;
      const ageB = b.ageSec ?? 0;
      if (ageA !== ageB) {
        return { winner: ageA > ageB ? a : b, stepNum: 10, stepName: 'Step 10: Oldest eBGP Path' };
      }
    }
    if (a.routerIdInt !== b.routerIdInt) {
      return { winner: a.routerIdInt < b.routerIdInt ? a : b, stepNum: 11, stepName: 'Step 11: Lowest Router-ID / Originator-ID' };
    }
    if (a.clusterListLength !== b.clusterListLength) {
      return { winner: a.clusterListLength < b.clusterListLength ? a : b, stepNum: 12, stepName: 'Step 12: Shortest CLUSTER_LIST' };
    }
    if (a.neighborIpInt !== b.neighborIpInt) {
      return { winner: a.neighborIpInt < b.neighborIpInt ? a : b, stepNum: 13, stepName: 'Step 13: Lowest Neighbor IP' };
    }
    return { winner: a, stepNum: 13, stepName: 'Step 13: Identical Attributes' };
  }

  const BGP_CHALLENGES = [
    {
      id: 'bgp-med-diff-as',
      title: {
        en: 'Challenge 1 · Cross-AS MED Trap (always-compare-med OFF)',
        uk: 'Завдання 1 · Пастка MED між різними AS (always-compare-med OFF)',
        pl: 'Wyzwanie 1 · Pułapka MED między różnymi AS (always-compare-med OFF)'
      },
      prompt: {
        en: 'Path-A (iBGP from AS 65100) has LP=100, AS_PATH="65100 65900", Origin=i, MED=10, IGP=5. Path-B (eBGP from AS 65200) has LP=100, AS_PATH="65200 65900", Origin=i, MED=200, IGP=10. Default Cisco `bgp always-compare-med` is OFF. Which path wins?',
        uk: 'Path-A (iBGP від AS 65100): LP=100, AS_PATH="65100 65900", Origin=i, MED=10, IGP=5. Path-B (eBGP від AS 65200): LP=100, AS_PATH="65200 65900", Origin=i, MED=200, IGP=10. Опція `bgp always-compare-med` ВИМКНЕНА. Який шлях переможе?',
        pl: 'Path-A (iBGP z AS 65100): LP=100, AS_PATH="65100 65900", Origin=i, MED=10, IGP=5. Path-B (eBGP z AS 65200): LP=100, AS_PATH="65200 65900", Origin=i, MED=200, IGP=10. Opcja `bgp always-compare-med` jest WYŁĄCZONA. Która ścieżka wygra?'
      },
      paths: [
        { id: 'Path-A', localPref: 100, asPath: '65100 65900', origin: 'i', med: 10, pathType: 'ibgp', igpMetric: 5, routerId: '10.0.0.1', neighborIp: '10.0.0.1' },
        { id: 'Path-B', localPref: 100, asPath: '65200 65900', origin: 'i', med: 200, pathType: 'ebgp', igpMetric: 10, routerId: '10.0.0.2', neighborIp: '192.0.2.2' }
      ],
      options: { alwaysCompareMed: false, deterministicMed: true },
      answerId: 'Path-B',
      explanation: {
        en: 'Cisco IOS does NOT compare MED across different neighbor ASes (65100 vs 65200) unless `bgp always-compare-med` is enabled. Selection proceeds to Step 8 where eBGP (Path-B) beats iBGP (Path-A).',
        uk: 'Cisco IOS НЕ порівнює MED між різними сусідніми AS (65100 проти 65200) без `bgp always-compare-med`. Вибір доходить до Кроку 8, де eBGP (Path-B) перемагає iBGP (Path-A).',
        pl: 'Cisco IOS NIE porównuje MED między różnymi sąsiednimi AS (65100 vs 65200) bez `bgp always-compare-med`. Wybór przechodzi do Kroku 8, gdzie eBGP (Path-B) wygrywa z iBGP (Path-A).'
      }
    },
    {
      id: 'bgp-med-always-compare',
      title: {
        en: 'Challenge 2 · `bgp always-compare-med` Enabled',
        uk: 'Завдання 2 · Увімкнений `bgp always-compare-med`',
        pl: 'Wyzwanie 2 · Włączone `bgp always-compare-med`'
      },
      prompt: {
        en: 'Same two paths (Path-A: AS 65100, MED=10, iBGP; Path-B: AS 65200, MED=200, eBGP), EXCEPT `bgp always-compare-med` is ENABLED on all routers in the AS. Which path wins?',
        uk: 'Ті самі шляхи (Path-A: AS 65100, MED=10, iBGP; Path-B: AS 65200, MED=200, eBGP), але тепер УВІМКНЕНО `bgp always-compare-med`. Який шлях переможе?',
        pl: 'Te same ścieżki (Path-A: AS 65100, MED=10, iBGP; Path-B: AS 65200, MED=200, eBGP), ale teraz `bgp always-compare-med` jest WŁĄCZONE. Która ścieżka wygra?'
      },
      paths: [
        { id: 'Path-A', localPref: 100, asPath: '65100 65900', origin: 'i', med: 10, pathType: 'ibgp', igpMetric: 5, routerId: '10.0.0.1', neighborIp: '10.0.0.1' },
        { id: 'Path-B', localPref: 100, asPath: '65200 65900', origin: 'i', med: 200, pathType: 'ebgp', igpMetric: 10, routerId: '10.0.0.2', neighborIp: '192.0.2.2' }
      ],
      options: { alwaysCompareMed: true },
      answerId: 'Path-A',
      explanation: {
        en: 'With `bgp always-compare-med` enabled, Step 7 compares MED across AS 65100 and AS 65200 BEFORE Step 8 (eBGP > iBGP). Path-A (MED 10) beats Path-B (MED 200).',
        uk: 'Коли `bgp always-compare-med` увімкнено, Крок 7 порівнює MED між AS 65100 і AS 65200 РАНІШЕ за Крок 8 (eBGP > iBGP). Path-A (MED 10) перемагає Path-B (MED 200).',
        pl: 'Gdy `bgp always-compare-med` jest włączone, Krok 7 porównuje MED między AS 65100 i AS 65200 PRZED Krokiem 8 (eBGP > iBGP). Path-A (MED 10) wygrywa z Path-B (MED 200).'
      }
    },
    {
      id: 'bgp-nh-unreach-rpki',
      title: {
        en: 'Challenge 3 · Pre-Condition Gate Trap (RPKI Invalid & Unreachable NH)',
        uk: 'Завдання 3 · Пастка передумов (RPKI Invalid та недосяжний NH)',
        pl: 'Wyzwanie 3 · Pułapka warunków wstępnych (RPKI Invalid i nieosiągalny NH)'
      },
      prompt: {
        en: 'Path-A has LP=300 but `rpkiState="invalid"` (ROV enforced). Path-B has LP=250 but `nextHopReachable=false`. Path-C has LP=100, valid RPKI, reachable NH, long AS_PATH (4 hops). Which path is installed?',
        uk: 'Path-A має LP=300, але `rpkiState="invalid"` (ROV увімкнено). Path-B має LP=250, але `nextHopReachable=false`. Path-C має LP=100, валідний RPKI, досяжний NH і довгий AS_PATH (4 кроки). Який шлях буде обрано?',
        pl: 'Path-A ma LP=300, ale `rpkiState="invalid"` (ROV aktywne). Path-B ma LP=250, ale `nextHopReachable=false`. Path-C ma LP=100, poprawny RPKI, osiągalny NH i długi AS_PATH (4 skoki). Która ścieżka zostanie wybrana?'
      },
      paths: [
        { id: 'Path-A', localPref: 300, asPath: '65100', rpkiState: 'invalid', nextHopReachable: true },
        { id: 'Path-B', localPref: 250, asPath: '65200', rpkiState: 'valid', nextHopReachable: false },
        { id: 'Path-C', localPref: 100, asPath: '65300 65400 65500 65900', rpkiState: 'valid', nextHopReachable: true }
      ],
      options: { rovEnforced: true },
      answerId: 'Path-C',
      explanation: {
        en: 'Step 0 pre-condition validation rejects Path-A (RPKI ROV invalid) and Path-B (next-hop inaccessible in RIB/CEF) BEFORE Local Preference is ever evaluated. Path-C wins as the sole eligible path.',
        uk: 'На Кроці 0 (передумови) Path-A (RPKI invalid) та Path-B (недосяжний Next-Hop) відхиляються ЩЕ ДО перевірки Local Preference. Перемагає єдиний валідний шлях Path-C.',
        pl: 'W Kroku 0 (bramka wstępna) Path-A (RPKI invalid) oraz Path-B (nieosiągalny Next-Hop) odpadają ZANIM ocenione zostanie Local Preference. Wygrywa jedyna dopuszczalna ścieżka Path-C.'
      }
    },
    {
      id: 'bgp-rr-originator-cluster',
      title: {
        en: 'Challenge 4 · Route Reflector Originator-ID vs CLUSTER_LIST',
        uk: 'Завдання 4 · Route Reflector: Originator-ID проти CLUSTER_LIST',
        pl: 'Wyzwanie 4 · Route Reflector: Originator-ID vs CLUSTER_LIST'
      },
      prompt: {
        en: 'Two iBGP paths arrive from two RRs with equal Weight, LP, AS_PATH, Origin, MED, and IGP metric=20: Path-A has `originatorId=10.0.0.20` and `clusterList` length 1; Path-B has `originatorId=10.0.0.10` and `clusterList` length 3. Which wins?',
        uk: 'Два iBGP-шляхи від двох RR мають рівні Weight, LP, AS_PATH, Origin, MED та IGP=20: Path-A має `originatorId=10.0.0.20` і `clusterList` довжини 1; Path-B має `originatorId=10.0.0.10` і `clusterList` довжини 3. Хто переможе?',
        pl: 'Dwie ścieżki iBGP z dwóch RR mają równe Weight, LP, AS_PATH, Origin, MED oraz IGP=20: Path-A ma `originatorId=10.0.0.20` i `clusterList` o długości 1; Path-B ma `originatorId=10.0.0.10` i `clusterList` o długości 3. Kto wygrywa?'
      },
      paths: [
        { id: 'Path-A', localPref: 100, asPath: '65100', pathType: 'ibgp', igpMetric: 20, originatorId: '10.0.0.20', clusterList: ['10.1.1.1'], neighborIp: '10.1.1.1' },
        { id: 'Path-B', localPref: 100, asPath: '65100', pathType: 'ibgp', igpMetric: 20, originatorId: '10.0.0.10', clusterList: ['10.2.2.1', '10.2.2.2', '10.2.2.3'], neighborIp: '10.2.2.1' }
      ],
      options: {},
      answerId: 'Path-B',
      explanation: {
        en: 'Step 11 checks lowest Router-ID (substituted with RR `ORIGINATOR_ID`) BEFORE Step 12 (`CLUSTER_LIST` length). `10.0.0.10` beats `10.0.0.20` at Step 11 even though Path-B traversed 3 RRs.',
        uk: 'Крок 11 перевіряє найменший Router-ID (підставляється RR `ORIGINATOR_ID`) РАНІШЕ за Крок 12 (довжина `CLUSTER_LIST`). `10.0.0.10` перемагає `10.0.0.20` на Кроці 11 попри 3 RR.',
        pl: 'Krok 11 sprawdza najniższy Router-ID (zastąpiony przez RR `ORIGINATOR_ID`) PRZED Krokiem 12 (długość `CLUSTER_LIST`). `10.0.0.10` wygrywa z `10.0.0.20` w Kroku 11 mimo 3 RR.'
      }
    },
    {
      id: 'bgp-confed-aspath',
      title: {
        en: 'Challenge 5 · Confederation AS_PATH Length Exclusion',
        uk: 'Завдання 5 · Виключення довжини конфедерації в AS_PATH',
        pl: 'Wyzwanie 5 · Wykluczenie segmentu konfederacji w długości AS_PATH'
      },
      prompt: {
        en: 'Path-A (confed-eBGP) carries `asPath="(65010 65020 65030) 65900"` and Origin=`?`. Path-B (iBGP) carries `asPath="65800 65900"` and Origin=`i`. All higher attributes (Weight, LP=100) tie. Which path wins?',
        uk: 'Path-A (confed-eBGP) має `asPath="(65010 65020 65030) 65900"` та Origin=`?`. Path-B (iBGP) має `asPath="65800 65900"` та Origin=`i`. Weight і LP=100 рівні. Який шлях переможе?',
        pl: 'Path-A (confed-eBGP) ma `asPath="(65010 65020 65030) 65900"` oraz Origin=`?`. Path-B (iBGP) ma `asPath="65800 65900"` oraz Origin=`i`. Weight i LP=100 są równe. Która ścieżka wygrywa?'
      },
      paths: [
        { id: 'Path-A', localPref: 100, asPath: '(65010 65020 65030) 65900', origin: '?', pathType: 'confed-ebgp', igpMetric: 30 },
        { id: 'Path-B', localPref: 100, asPath: '65800 65900', origin: 'i', pathType: 'ibgp', igpMetric: 5 }
      ],
      options: {},
      answerId: 'Path-A',
      explanation: {
        en: 'RFC 5065 / Cisco IOS excludes confederation AS_CONFED_SEQUENCE `(65010 65020 65030)` from Step 5 AS_PATH length calculation! Path-A has effective length 1 vs Path-B length 2, winning BEFORE Origin (Step 6).',
        uk: 'Згідно з RFC 5065 / Cisco IOS сегменти конфедерації `(65010 65020 65030)` не враховуються у Кроці 5! Path-A має ефективну довжину 1 проти 2 у Path-B і перемагає ДО перевірки Origin.',
        pl: 'Zgodnie z RFC 5065 / Cisco IOS segmenty konfederacji `(65010 65020 65030)` nie liczą się w Kroku 5! Path-A ma efektywną długość 1 wobec 2 dla Path-B i wygrywa PRZED oceną Origin.'
      }
    }
  ];

  function gradeBgpChallenge(id, chosenId) {
    const ch = BGP_CHALLENGES.find((c) => c.id === id);
    if (!ch) throw new Error(`Unknown BGP challenge: ${id}`);
    const solved = compareBgpPaths(ch.paths, ch.options);
    const expectedId = solved.winner ? solved.winner.id : null;
    const passed = String(chosenId || '') === expectedId;
    return {
      passed,
      expectedId,
      chosenId: String(chosenId || ''),
      tieBreakStep: solved.tieBreakStep,
      explanation: ch.explanation
    };
  }

  // =========================================================================
  // 2. OSPF SPF & PATH-PREFERENCE SIMULATOR
  // =========================================================================

  function normArea(area) {
    if (area === undefined || area === null || area === '') return null;
    const s = String(area).trim();
    if (s === '0' || s === '0.0.0.0') return '0';
    return s;
  }

  function solveOspfTopology(nodes, links, srcId, options = {}) {
    if (!Array.isArray(nodes) || nodes.length === 0) {
      throw new Error('nodes must be a non-empty array');
    }
    if (!Array.isArray(links)) {
      throw new Error('links must be an array');
    }
    const refBwMbps = reqNum(options.refBwMbps ?? 100, 'refBwMbps', { min: 1, max: 100000000 });
    const disabledSet = new Set(Array.isArray(options.disabledLinks) ? options.disabledLinks : []);

    const nodeMap = new Map();
    nodes.forEach((n, idx) => {
      const id = typeof n === 'string' ? n : String(n?.id || '');
      if (!id) throw new Error(`nodes[${idx}] must have an id`);
      if (nodeMap.has(id)) throw new Error(`Duplicate node id: ${id}`);
      nodeMap.set(id, {
        id,
        area: normArea(typeof n === 'object' ? n.area : null),
        areas: Array.isArray(n?.areas) ? n.areas.map(normArea) : null
      });
    });

    const source = String(srcId || '');
    if (!nodeMap.has(source)) throw new Error(`Unknown source node srcId: ${source}`);

    const adj = new Map();
    const area0Adj = new Map();
    for (const id of nodeMap.keys()) {
      adj.set(id, []);
      area0Adj.set(id, []);
    }

    const warnings = [];
    const bwSetForOne = new Set();
    let metricSaturated = false;

    const addDirected = (from, to, cost, linkId, area, bwMbps) => {
      adj.get(from).push({ to, cost, linkId, area, bwMbps });
      if (area === '0') {
        area0Adj.get(from).push(to);
      }
    };

    links.forEach((l, idx) => {
      if (!l || typeof l !== 'object') throw new Error(`links[${idx}] must be an object`);
      const from = String(l.from || '');
      const to = String(l.to || '');
      if (!nodeMap.has(from) || !nodeMap.has(to)) {
        throw new Error(`Link ${from}->${to} references unknown node`);
      }
      const linkId = String(l.id || `${from}-${to}`);
      const revId = `${to}-${from}`;
      if (l.up === false || l.status === 'down' || disabledSet.has(linkId) || disabledSet.has(revId)) {
        return;
      }

      const calcCost = (explicitCost, bwVal) => {
        if (explicitCost !== undefined && explicitCost !== null && explicitCost !== '') {
          return reqNum(explicitCost, `${linkId}.cost`, { min: 1, max: 65535 });
        }
        const bw = reqNum(bwVal, `${linkId}.bwMbps`, { min: 0.001, max: 10000000 });
        const raw = Math.max(1, Math.floor(refBwMbps / bw));
        if (raw > 65535) metricSaturated = true;
        if (raw === 1 && bw > refBwMbps) bwSetForOne.add(bw);
        return Math.min(65535, raw);
      };

      const fwdBw = l.bwMbps ?? l.bandwidthMbps;
      const fwdCost = calcCost(l.cost, fwdBw);
      const area = normArea(l.area);
      addDirected(from, to, fwdCost, linkId, area, fwdBw ?? null);

      if (l.bidirectional !== false) {
        const revBw = l.reverseBwMbps ?? fwdBw;
        const revCost = l.reverseCost !== undefined && l.reverseCost !== null
          ? calcCost(l.reverseCost, revBw)
          : (l.reverseBwMbps !== undefined ? calcCost(undefined, revBw) : fwdCost);
        addDirected(to, from, revCost, linkId, area, revBw ?? null);
      }
    });

    if (refBwMbps === 100 && bwSetForOne.size > 0) {
      warnings.push(
        `Reference bandwidth 100 Mbps compresses >=1G speeds (${Array.from(bwSetForOne).join('/')} Mbps) all to OSPF cost 1 — raise auto-cost reference-bandwidth (e.g., 100000 or 400000).`
      );
    } else if (bwSetForOne.size > 1) {
      warnings.push(
        `Reference bandwidth ${refBwMbps} Mbps compresses multiple speeds (${Array.from(bwSetForOne).join('/')} Mbps) to cost 1.`
      );
    }
    if (metricSaturated) {
      warnings.push('One or more OSPF interface metrics exceeded 16-bit max (65535) and saturated at 65535.');
    }

    // Check Area 0 connectivity if Area 0 links/nodes exist
    let area0Disconnected = Boolean(options.area0Disconnected);
    const area0Nodes = new Set();
    for (const [id, info] of nodeMap.entries()) {
      if (info.area === '0' || (info.areas && info.areas.includes('0'))) area0Nodes.add(id);
    }
    for (const [u, edges] of adj.entries()) {
      for (const e of edges) {
        if (e.area === '0') {
          area0Nodes.add(u);
          area0Nodes.add(e.to);
        }
      }
    }
    if (area0Nodes.size > 1 && !options.virtualLinkActive) {
      // Undirected reachability over Area 0 edges
      const a0Undir = new Map();
      for (const n of area0Nodes) a0Undir.set(n, new Set());
      for (const [u, edges] of adj.entries()) {
        for (const e of edges) {
          if (e.area === '0') {
            a0Undir.get(u)?.add(e.to);
            a0Undir.get(e.to)?.add(u);
          }
        }
      }
      const firstA0 = Array.from(area0Nodes)[0];
      const seenA0 = new Set([firstA0]);
      const q = [firstA0];
      while (q.length) {
        const cur = q.shift();
        for (const nxt of a0Undir.get(cur) || []) {
          if (!seenA0.has(nxt)) {
            seenA0.add(nxt);
            q.push(nxt);
          }
        }
      }
      if (seenA0.size < area0Nodes.size) {
        area0Disconnected = true;
      }
    }
    if (area0Disconnected) {
      warnings.push('CRITICAL: Disconnected/partitioned OSPF Area 0 detected! Inter-area O IA traffic cannot transit non-backbone areas without Virtual Link / GRE tunnel.');
    }

    // Standard Dijkstra with ECMP parent tracking
    const dist = {};
    const parents = {};
    const visited = new Set();
    for (const id of nodeMap.keys()) {
      dist[id] = Infinity;
      parents[id] = [];
    }
    dist[source] = 0;

    while (visited.size < nodeMap.size) {
      let u = null;
      let best = Infinity;
      for (const id of nodeMap.keys()) {
        if (!visited.has(id) && dist[id] < best) {
          best = dist[id];
          u = id;
        }
      }
      if (u === null || best === Infinity) break;
      visited.add(u);

      for (const edge of adj.get(u)) {
        const alt = dist[u] + edge.cost;
        if (alt < dist[edge.to]) {
          dist[edge.to] = alt;
          parents[edge.to] = [u];
        } else if (alt === dist[edge.to] && !parents[edge.to].includes(u)) {
          parents[edge.to].push(u);
        }
      }
    }

    const unreachableNodes = Object.keys(dist).filter((k) => dist[k] === Infinity);
    if (unreachableNodes.length > 0) {
      warnings.push(`Unreachable OSPF node(s) from ${source}: ${unreachableNodes.join(', ')}`);
    }

    const nextHops = {};
    const ecmpPaths = {};
    const buildPaths = (target) => {
      if (target === source) return [[source]];
      if (dist[target] === Infinity) return [];
      const res = [];
      for (const p of parents[target]) {
        for (const prefix of buildPaths(p)) {
          res.push([...prefix, target]);
        }
      }
      return res;
    };

    for (const id of nodeMap.keys()) {
      if (id === source || dist[id] === Infinity) {
        nextHops[id] = [];
        ecmpPaths[id] = id === source ? [[source]] : [];
      } else {
        const paths = buildPaths(id);
        ecmpPaths[id] = paths;
        nextHops[id] = Array.from(new Set(paths.map((p) => p[1])));
      }
    }

    return {
      srcId: source,
      refBwMbps,
      distances: dist,
      nextHops,
      ecmpPaths,
      unreachableNodes,
      area0Disconnected,
      hasRefBwCompression: (refBwMbps === 100 && bwSetForOne.size > 0) || bwSetForOne.size > 1,
      warnings
    };
  }

  // RFC 2328 Sec 16.4 + RFC 3101 Sec 2.5 route-preference tiers (same prefix):
  // Intra-Area (O) > Inter-Area (O IA) > Type-1 External (E1, N1) > Type-2 External (E2, N2)
  const OSPF_TYPE_RANK = {
    O: 1,
    'O IA': 2,
    IA: 2,
    E1: 3,
    'O E1': 3,
    N1: 3,
    'O N1': 3,
    E2: 4,
    'O E2': 4,
    N2: 4,
    'O N2': 4
  };

  function normOspfType(t) {
    const key = String(t || '').trim().toUpperCase();
    if (!Object.hasOwn(OSPF_TYPE_RANK, key)) {
      throw new Error(`Invalid OSPF route type: ${t}`);
    }
    if (key === 'IA') return 'O IA';
    return key.replace(/^O /, '');
  }

  function evaluateOspfRoutes(candidates, options = {}) {
    if (!Array.isArray(candidates) || candidates.length === 0) {
      throw new Error('candidates must be a non-empty array');
    }
    let area0Disconnected = Boolean(options.area0Disconnected);
    const compatMode = String(options.compatMode || 'rfc3101').trim().toLowerCase();
    if (compatMode !== 'rfc3101' && compatMode !== 'rfc1587') {
      throw new Error(`Unsupported OSPF NSSA compatMode: ${options.compatMode} (expected rfc3101 or rfc1587)`);
    }
    const rfc1583Compatible = Boolean(options.rfc1583Compatible);
    const warnings = [];
    const excludedRoutes = [];
    const validRoutes = [];

    candidates.forEach((c, idx) => {
      if (!c || typeof c !== 'object') throw new Error(`candidates[${idx}] must be an object`);
      const id = String(c.id || `ospf-route-${idx + 1}`);
      const rawType = String(c.type || c.routeType || 'O').trim().toUpperCase();
      if (!Object.hasOwn(OSPF_TYPE_RANK, rawType)) {
        throw new Error(`Invalid OSPF route type on ${id}: ${c.type}`);
      }
      const canonicalType = rawType === 'IA' ? 'O IA' : rawType.startsWith('O ') && rawType !== 'O IA' ? rawType.slice(2) : rawType;
      const typeRank = OSPF_TYPE_RANK[rawType];
      const lsaType = canonicalType.startsWith('N') ? 'type7' : (canonicalType.startsWith('E') ? 'type5' : 'internal');
      const pBit = lsaType === 'type7' ? c.pBit !== false : null;
      if (c.area0Disconnected === true) area0Disconnected = true;

      let prefix = null;
      let prefixLength = null;
      if (c.prefix !== undefined && c.prefix !== null && String(c.prefix).trim() !== '') {
        const parsedCidr = parseIPv4Cidr(c.prefix);
        prefix = parsedCidr.networkCidr;
        prefixLength = parsedCidr.prefix;
      } else if (c.prefixLength !== undefined && c.prefixLength !== null) {
        prefixLength = reqNum(c.prefixLength, `${id}.prefixLength`, { min: 0, max: 32, integer: true });
      }

      const externalMetric = c.externalMetric !== undefined && c.externalMetric !== null
        ? reqNum(c.externalMetric, `${id}.externalMetric`, { min: 0, max: 16777215 })
        : (c.metric !== undefined ? reqNum(c.metric, `${id}.metric`, { min: 0, max: 16777215 }) : 20);
      const intraCostToAsbr = c.intraCostToAsbr !== undefined && c.intraCostToAsbr !== null
        ? reqNum(c.intraCostToAsbr, `${id}.intraCostToAsbr`, { min: 0, max: 16777215 })
        : 0;
      const metric = (typeRank === 1 || typeRank === 2)
        ? reqNum(c.metric ?? c.cost ?? 10, `${id}.metric`, { min: 1, max: 16777215 })
        : (typeRank === 3 ? externalMetric + intraCostToAsbr : externalMetric);

      const advRid = c.advertisingRouter !== undefined && c.advertisingRouter !== null && String(c.advertisingRouter).trim() !== ''
        ? String(c.advertisingRouter).trim()
        : null;
      const advertisingRouterInt = advRid ? parseIPv4(advRid) : null;

      let asbrPathRank = null;
      const rawAsbrCat = String(c.asbrPathCategory || '').trim().toLowerCase();
      if (c.asbrViaNonBackboneIntra === true || rawAsbrCat === 'non-backbone-intra') {
        asbrPathRank = 1;
      } else if (c.asbrViaNonBackboneIntra === false || rawAsbrCat === 'backbone-or-inter' || rawAsbrCat === 'area0') {
        asbrPathRank = 2;
      }

      const norm = {
        ...c,
        id,
        type: canonicalType,
        typeRank,
        lsaType,
        pBit,
        prefix,
        prefixLength,
        metric,
        externalMetric,
        intraCostToAsbr,
        advertisingRouter: advRid,
        advertisingRouterInt,
        asbrPathRank
      };

      if (c.forwardingAddressReachable === false) {
        excludedRoutes.push({ ...norm, excludedReason: 'forwarding-address-unreachable' });
      } else if (c.asbrReachable === false) {
        excludedRoutes.push({ ...norm, excludedReason: 'asbr-unreachable' });
      } else {
        validRoutes.push(norm);
      }
    });

    if (area0Disconnected) {
      warnings.push('area0Disconnected: Partitioned Area 0 backbone causes ABR loop-prevention drops on non-backbone O IA/external transit paths.');
    }
    if (excludedRoutes.length > 0) {
      const hasAsbrFail = excludedRoutes.some((r) => r.excludedReason === 'asbr-unreachable');
      const hasFaFail = excludedRoutes.some((r) => r.excludedReason === 'forwarding-address-unreachable');
      if (hasFaFail) warnings.push('Excluded route(s) due to unreachable OSPF Forwarding Address (RFC 2328 Sec 16.4).');
      if (hasAsbrFail) warnings.push('Excluded route(s) due to unreachable ASBR advertising router.');
    }

    if (validRoutes.length === 0) {
      return {
        winner: null,
        winners: [],
        validRoutes: [],
        excludedRoutes,
        installedPrefixes: [],
        nonCompetingPrefixes: false,
        compatMode,
        rfc1583Compatible,
        tieBreakReason: 'All OSPF routes excluded (Forwarding Address or ASBR unreachable)',
        area0Disconnected,
        warnings
      };
    }

    const solveBucket = (bucketRoutes) => {
      const bestTypeRank = Math.min(...bucketRoutes.map((r) => r.typeRank));
      let pool = bucketRoutes.filter((r) => r.typeRank === bestTypeRank);
      const tierNames = { 1: 'Intra-Area (O)', 2: 'Inter-Area (O IA)', 3: 'Type-1 External (E1/N1)', 4: 'Type-2 External (E2/N2)' };
      let reason = `Path-type tier preference (${tierNames[bestTypeRank]} beats lower tiers regardless of metric)`;

      if (pool.length > 1) {
        if (bestTypeRank === 1 || bestTypeRank === 2) {
          const minMetric = Math.min(...pool.map((r) => r.metric));
          const mPool = pool.filter((r) => r.metric === minMetric);
          reason = mPool.length > 1
            ? `${pool[0].type} equal-cost ECMP (metric=${minMetric})`
            : `${pool[0].type} lowest OSPF cost (${minMetric})`;
          pool = mPool;
        } else {
          const applyRfc1583PathPref = () => {
            if (rfc1583Compatible || pool.length <= 1) return false;
            const ranks = pool.map((r) => r.asbrPathRank).filter((x) => x !== null);
            if (ranks.length === pool.length && new Set(ranks).size > 1) {
              const bestRank = Math.min(...ranks);
              pool = pool.filter((r) => r.asbrPathRank === bestRank);
              reason = `${pool[0].type} RFC 2328 Sec 16.4.1 (no compatible rfc1583): non-backbone intra-area ASBR/FA path preferred over Area 0/inter-area path`;
              return true;
            }
            return false;
          };

          if (bestTypeRank === 3) {
            // Type-1 External (E1 / N1): optional RFC 2328 16.4.1 path-pref, then lowest total cost (external + internal)
            const filteredByAreaPref = applyRfc1583PathPref();
            if (pool.length > 1) {
              const minMetric = Math.min(...pool.map((r) => r.metric));
              const mPool = pool.filter((r) => r.metric === minMetric);
              if (mPool.length < pool.length) {
                reason = `Type-1 External lowest total metric (internal + external = ${minMetric})${rfc1583Compatible ? ' [RFC 1583 cost-only mode]' : ''}`;
              } else if (!filteredByAreaPref) {
                reason = `Type-1 External equal total metric (${minMetric})`;
              }
              pool = mPool;
            }
          } else {
            // Type-2 External (E2 / N2): compare externalMetric first, then RFC 2328 16.4.1 / intraCostToAsbr
            const minExt = Math.min(...pool.map((r) => r.externalMetric));
            const extPool = pool.filter((r) => r.externalMetric === minExt);
            if (extPool.length < pool.length) {
              reason = `Type-2 External lowest external seed metric (${minExt})`;
            }
            pool = extPool;

            if (pool.length > 1) {
              const filteredByAreaPref = applyRfc1583PathPref();
              if (pool.length > 1) {
                const minAsbr = Math.min(...pool.map((r) => r.intraCostToAsbr));
                const asbrPool = pool.filter((r) => r.intraCostToAsbr === minAsbr);
                if (asbrPool.length < pool.length) {
                  reason = `Type-2 External tied external (${minExt}) -> lowest forward cost to ASBR/FA (${minAsbr})`;
                } else if (!filteredByAreaPref) {
                  reason = `Type-2 External tied external (${minExt}) and ASBR cost (${minAsbr})`;
                }
                pool = asbrPool;
              }
            }
          }

          // Equal-cost Type-5 vs Type-7 tie-breaker (RFC 3101 Sec 2.5(6)(e) vs legacy RFC 1587)
          if (pool.length > 1) {
            const rankLsa = (r) => {
              if (compatMode === 'rfc1587') {
                return r.lsaType === 'type5' ? 1 : 2;
              }
              // RFC 3101 Sec 2.5(6)(e): Type-7 P-bit=1 > Type-5 > Type-7 P-bit=0
              if (r.lsaType === 'type7') return r.pBit ? 1 : 3;
              return 2;
            };
            const lsaRanks = pool.map(rankLsa);
            if (new Set(lsaRanks).size > 1) {
              const bestLsaRank = Math.min(...lsaRanks);
              pool = pool.filter((r) => rankLsa(r) === bestLsaRank);
              reason = compatMode === 'rfc1587'
                ? 'Legacy RFC 1587 tie-breaker: Type-5 LSA preferred over Type-7 LSA on equal cost'
                : `RFC 3101 Sec 2.5(6)(e) tie-breaker: Type-7 (P-bit=${pool[0].pBit ? '1' : '0'}) vs Type-5 -> selected ${pool[0].id} (${pool[0].type})`;
            }
          }

          // Final RFC 3101 Sec 2.5(6)(e)(3) tie-breaker: highest Advertising Router ID (when explicitly supplied & distinct)
          if (pool.length > 1 && pool.every((r) => r.advertisingRouterInt !== null)) {
            const maxRid = Math.max(...pool.map((r) => r.advertisingRouterInt));
            const ridPool = pool.filter((r) => r.advertisingRouterInt === maxRid);
            if (ridPool.length < pool.length) {
              pool = ridPool;
              reason = `RFC 3101 equal Type-5/Type-7 tie-breaker -> highest Advertising Router ID (${pool[0].advertisingRouter})`;
            }
          }

          if (pool.length > 1) {
            reason = `${tierNames[bestTypeRank]} equal-cost ECMP (${pool.map((r) => r.id).join(', ')})`;
          }
        }
      }

      return { winner: pool[0], winners: pool, tieBreakReason: reason };
    };

    // Group by canonical prefix (routes without prefix form a shared default comparison set)
    const buckets = new Map();
    for (const r of validRoutes) {
      const key = r.prefix || '__default__';
      if (!buckets.has(key)) buckets.set(key, []);
      buckets.get(key).push(r);
    }

    const installedPrefixes = [];
    for (const [key, routes] of buckets.entries()) {
      const solved = solveBucket(routes);
      installedPrefixes.push({
        prefix: key === '__default__' ? null : key,
        prefixLength: solved.winner.prefixLength,
        winner: solved.winner,
        winners: solved.winners,
        tieBreakReason: solved.tieBreakReason
      });
    }

    const nonCompetingPrefixes = installedPrefixes.length > 1;
    let selectedBucket = installedPrefixes[0];
    let tieBreakReason = selectedBucket.tieBreakReason;

    if (nonCompetingPrefixes) {
      let candidatesForLpm = installedPrefixes;
      if (options.destIp) {
        const destInt = parseIPv4(options.destIp);
        const matching = installedPrefixes.filter((b) => {
          if (!b.prefix) return true;
          const p = parseIPv4Cidr(b.prefix);
          return ((destInt & p.maskInt) >>> 0) === p.networkInt;
        });
        if (matching.length > 0) candidatesForLpm = matching;
      }
      candidatesForLpm.sort((a, b) => (b.prefixLength ?? -1) - (a.prefixLength ?? -1));
      selectedBucket = candidatesForLpm[0];
      tieBreakReason = `Different prefix lengths do NOT compete in OSPF path preference (${installedPrefixes.map((b) => b.prefix).join(' & ')} both install in RIB); Longest Prefix Match selects ${selectedBucket.prefix || selectedBucket.winner.id} (/${selectedBucket.prefixLength}).`;
      warnings.push(tieBreakReason);
    }

    return {
      winner: selectedBucket.winner,
      winners: selectedBucket.winners,
      validRoutes,
      excludedRoutes,
      installedPrefixes,
      nonCompetingPrefixes,
      compatMode,
      rfc1583Compatible,
      tieBreakReason,
      area0Disconnected,
      warnings
    };
  }

  const OSPF_CHALLENGES = [
    {
      id: 'ospf-intra-vs-inter',
      title: {
        en: 'Challenge 1 · Intra-Area (O) vs Inter-Area (O IA) Metric Trap',
        uk: 'Завдання 1 · Intra-Area (O) проти Inter-Area (O IA) попри меншу метрику',
        pl: 'Wyzwanie 1 · Intra-Area (O) vs Inter-Area (O IA) mimo niższej metryki'
      },
      prompt: {
        en: 'Route-A is Intra-Area `O` with total cost `500`. Route-B is Inter-Area `O IA` with total cost `10`. Which route does OSPF install?',
        uk: 'Route-A є Intra-Area `O` із вартістю `500`. Route-B є Inter-Area `O IA` із вартістю `10`. Який маршрут інсталює OSPF?',
        pl: 'Route-A to Intra-Area `O` o koszcie `500`. Route-B to Inter-Area `O IA` o koszcie `10`. Którą trasę zainstaluje OSPF?'
      },
      candidates: [
        { id: 'Route-A', type: 'O', metric: 500 },
        { id: 'Route-B', type: 'O IA', metric: 10 }
      ],
      answerId: 'Route-A',
      explanation: {
        en: 'RFC 2328 mandates Intra-Area (`O`) ALWAYS beats Inter-Area (`O IA`) BEFORE comparing numeric metrics (`500` vs `10`).',
        uk: 'RFC 2328 вимагає, щоб Intra-Area (`O`) ЗАВЖДИ перемагав Inter-Area (`O IA`) ДО порівняння числових метрик (`500` проти `10`).',
        pl: 'RFC 2328 wymusza, aby Intra-Area (`O`) ZAWSZE wygrywało z Inter-Area (`O IA`) PRZED porównaniem metryk liczbowych (`500` vs `10`).'
      }
    },
    {
      id: 'ospf-e1-vs-e2',
      title: {
        en: 'Challenge 2 · External Type-1 (E1) vs External Type-2 (E2)',
        uk: 'Завдання 2 · Зовнішній маршрут E1 проти E2',
        pl: 'Wyzwanie 2 · Trasa zewnętrzna E1 vs E2'
      },
      prompt: {
        en: 'Route-A is `E1` (seed 20 + ASBR cost 200 = 220). Route-B is `E2` (seed 5, ASBR cost 1). Which route wins?',
        uk: 'Route-A є `E1` (зовнішня 20 + до ASBR 200 = 220). Route-B є `E2` (зовнішня 5, до ASBR 1). Хто переможе?',
        pl: 'Route-A to `E1` (seed 20 + koszt do ASBR 200 = 220). Route-B to `E2` (seed 5, koszt do ASBR 1). Kto wygrywa?'
      },
      candidates: [
        { id: 'Route-A', type: 'E1', externalMetric: 20, intraCostToAsbr: 200 },
        { id: 'Route-B', type: 'E2', externalMetric: 5, intraCostToAsbr: 1 }
      ],
      answerId: 'Route-A',
      explanation: {
        en: 'Any `E1` route ALWAYS beats any `E2` route regardless of numeric metric (`220` vs `5`).',
        uk: 'Будь-який маршрут `E1` ЗАВЖДИ перемагає будь-який `E2` незалежно від числової метрики (`220` проти `5`).',
        pl: 'Każda trasa `E1` ZAWSZE wygrywa z każdą trasą `E2` niezależnie od metryki liczbowej (`220` vs `5`).'
      }
    },
    {
      id: 'ospf-e2-asbr-tie',
      title: {
        en: 'Challenge 3 · E2 Equal External Metric Tiebreaker (Forward Cost to ASBR)',
        uk: 'Завдання 3 · Рівні метрики E2: вирішальна вартість до ASBR',
        pl: 'Wyzwanie 3 · Równe metryki E2: decyduje koszt do ASBR'
      },
      prompt: {
        en: 'Route-A is `E2` with `externalMetric=20` via ASBR-1 (`intraCostToAsbr=15`). Route-B is `E2` with `externalMetric=20` via ASBR-2 (`intraCostToAsbr=5`). Which wins?',
        uk: 'Route-A (`E2`): `externalMetric=20` через ASBR-1 (`intraCostToAsbr=15`). Route-B (`E2`): `externalMetric=20` через ASBR-2 (`intraCostToAsbr=5`). Хто переможе?',
        pl: 'Route-A (`E2`): `externalMetric=20` przez ASBR-1 (`intraCostToAsbr=15`). Route-B (`E2`): `externalMetric=20` przez ASBR-2 (`intraCostToAsbr=5`). Która trasa wygra?'
      },
      candidates: [
        { id: 'Route-A', type: 'E2', externalMetric: 20, intraCostToAsbr: 15 },
        { id: 'Route-B', type: 'E2', externalMetric: 20, intraCostToAsbr: 5 }
      ],
      answerId: 'Route-B',
      explanation: {
        en: 'When `E2` routes tie on external seed metric (`20 == 20`), OSPF breaks the tie using lowest internal forward cost to the ASBR (`5` < `15`).',
        uk: 'Коли маршрути `E2` мають однакову зовнішню метрику (`20 == 20`), OSPF обирає найменшу внутрішню вартість шляху до ASBR (`5` < `15`).',
        pl: 'Gdy trasy `E2` mają równą metrykę zewnętrzną (`20 == 20`), OSPF wybiera najniższy koszt wewnętrzny do ASBR (`5` < `15`).'
      }
    },
    {
      id: 'ospf-fa-unreachable',
      title: {
        en: 'Challenge 4 · Unreachable Type-5 Forwarding Address (FA) Trap',
        uk: 'Завдання 4 · Пастка недосяжної Forwarding Address (FA) у Type-5 LSA',
        pl: 'Wyzwanie 4 · Pułapka nieosiągalnego Forwarding Address (FA) w Type-5 LSA'
      },
      prompt: {
        en: 'Route-A (`E2`, metric=10) carries a non-zero `forwardingAddress` whose subnet is filtered from OSPF (`forwardingAddressReachable=false`). Route-B (`E2`, metric=50) has `forwardingAddressReachable=true`. Which installs in RIB?',
        uk: 'Route-A (`E2`, metric=10) має ненульову `forwardingAddress`, яка відфільтрована з OSPF (`forwardingAddressReachable=false`). Route-B (`E2`, metric=50) має досяжну FA. Що потрапить до RIB?',
        pl: 'Route-A (`E2`, metric=10) ma niezerowy `forwardingAddress` odfiltrowany z OSPF (`forwardingAddressReachable=false`). Route-B (`E2`, metric=50) ma osiągalny FA. Co trafi do RIB?'
      },
      candidates: [
        { id: 'Route-A', type: 'E2', externalMetric: 10, intraCostToAsbr: 1, forwardingAddressReachable: false },
        { id: 'Route-B', type: 'E2', externalMetric: 50, intraCostToAsbr: 5, forwardingAddressReachable: true }
      ],
      answerId: 'Route-B',
      explanation: {
        en: 'Per RFC 2328 Section 16.4, if an external LSA specifies a non-zero Forwarding Address that is NOT reachable via an OSPF intra-area or inter-area path, the LSA is ignored. Route-B wins.',
        uk: 'За RFC 2328 Sec 16.4, якщо зовнішня LSA має ненульовий Forwarding Address, недосяжний через OSPF O/O IA, така LSA ігнорується. Перемагає Route-B.',
        pl: 'Wg RFC 2328 Sec 16.4, gdy zewnętrzne LSA ma niezerowy Forwarding Address nieosiągalny przez OSPF O/O IA, jest ono ignorowane. Wygrywa Route-B.'
      }
    },
    {
      id: 'ospf-refbw-100-trap',
      title: {
        en: 'Challenge 5 · Default `reference-bandwidth 100` Sub-Optimal Path Trap',
        uk: 'Завдання 5 · Типовий `reference-bandwidth 100`: пастка 1G проти 100G',
        pl: 'Wyzwanie 5 · Domyślne `reference-bandwidth 100`: pułapka 1G vs 100G'
      },
      prompt: {
        en: 'From R1 to R3: Path-A is a direct 1-hop `1G` link (1000 Mbps); Path-B traverses R2 over two `100G` links (100000 Mbps each). With default `auto-cost reference-bandwidth 100`, which path does SPF choose?',
        uk: 'Від R1 до R3: Path-A — прямий 1-hop лінк `1G` (1000 Мбіт/с); Path-B іде через R2 двома лінками `100G`. За типового `auto-cost reference-bandwidth 100` який шлях обере SPF?',
        pl: 'Z R1 do R3: Path-A to bezpośrednie łącze `1G` (1000 Mb/s); Path-B prowadzi przez R2 dwoma łączami `100G`. Przy domyślnym `auto-cost reference-bandwidth 100` którą ścieżkę wybierze SPF?'
      },
      candidates: [
        { id: 'Path-A (Direct 1G, 1 hop)', type: 'O', metric: 1 },
        { id: 'Path-B (2x 100G via R2)', type: 'O', metric: 2 }
      ],
      answerId: 'Path-A (Direct 1G, 1 hop)',
      explanation: {
        en: 'With `reference-bandwidth 100`, BOTH 1G and 100G clamp to cost `1`. Direct 1G (`cost=1`) beats 2x 100G (`cost=1+1=2`), choking traffic onto the slow 1G link! Raising `reference-bandwidth` to `400000` makes 1G=400 vs 100G+100G=8.',
        uk: 'При `reference-bandwidth 100` і 1G, і 100G отримують вартість `1`. Прямий 1G (`cost=1`) перемагає два кроки по 100G (`cost=2`)! Підвищення до `400000` виправляє це (1G=400 проти 100G+100G=8).',
        pl: 'Przy `reference-bandwidth 100` zarówno 1G jak i 100G dostają koszt `1`. Bezpośrednie 1G (`cost=1`) pokonuje 2x 100G (`cost=2`)! Podniesienie do `400000` naprawia wybór (1G=400 vs 100G+100G=8).'
      }
    }
  ];

  function gradeOspfChallenge(id, chosenId) {
    const ch = OSPF_CHALLENGES.find((c) => c.id === id);
    if (!ch) throw new Error(`Unknown OSPF challenge: ${id}`);
    const solved = evaluateOspfRoutes(ch.candidates);
    const expectedId = solved.winner ? solved.winner.id : null;
    const passed = String(chosenId || '') === expectedId;
    return {
      passed,
      expectedId,
      chosenId: String(chosenId || ''),
      tieBreakReason: solved.tieBreakReason,
      explanation: ch.explanation
    };
  }

  // =========================================================================
  // 3. LPM / AD / RECURSIVE FORWARDING TRAINER
  // =========================================================================

  function resolvePacketLookup(ribEntries, nextHopReachability, destIp) {
    if (!Array.isArray(ribEntries)) throw new Error('ribEntries must be an array');
    const destInt = parseIPv4(destIp);
    const nhMap = (nextHopReachability && typeof nextHopReachability === 'object') ? nextHopReachability : {};
    const parsedRib = ribEntries.map((entry, idx) => {
      if (!entry || typeof entry !== 'object') throw new Error(`ribEntries[${idx}] must be an object`);
      const parsed = parseIPv4Cidr(entry.prefix);
      const ad = entry.ad !== undefined && entry.ad !== null ? reqNum(entry.ad, `ribEntries[${idx}].ad`, { min: 0, max: 255, integer: true }) : 1;
      const metric = entry.metric !== undefined && entry.metric !== null ? reqNum(entry.metric, `ribEntries[${idx}].metric`, { min: 0, max: 4294967295 }) : 0;
      const nextHop = entry.nextHop !== undefined && entry.nextHop !== null ? String(entry.nextHop).trim() : '';
      const iface = entry.interface !== undefined && entry.interface !== null ? String(entry.interface).trim() : '';
      return {
        ...entry,
        id: String(entry.id || `rib-${idx + 1}`),
        parsed,
        prefix: parsed.networkCidr,
        prefixLength: parsed.prefix,
        ad,
        metric,
        nextHop,
        interface: iface
      };
    });

    const matches = parsedRib.filter((r) => ((destInt & r.parsed.maskInt) >>> 0) === r.parsed.networkInt);
    if (matches.length === 0) {
      return {
        destIp: intToIPv4(destInt),
        matchedPrefix: null,
        prefixLength: null,
        bestAd: null,
        bestMetric: null,
        ecmpPaths: [],
        forwardingAction: 'NO_ROUTE',
        blackhole: false,
        unresolved: true,
        recursiveChain: [],
        traceSteps: ['No matching prefix found in RIB (including 0.0.0.0/0); packet dropped with ICMP Net Unreachable.']
      };
    }

    // 1. Longest Prefix Length FIRST
    const maxLen = Math.max(...matches.map((m) => m.prefixLength));
    const lpmMatches = matches.filter((m) => m.prefixLength === maxLen);

    // 2. Lowest AD SECOND
    const minAd = Math.min(...lpmMatches.map((m) => m.ad));
    const adMatches = lpmMatches.filter((m) => m.ad === minAd);

    // 3. Lowest Metric THIRD -> ECMP array if tied
    const minMetric = Math.min(...adMatches.map((m) => m.metric));
    const ecmpPaths = adMatches.filter((m) => m.metric === minMetric);

    const traceSteps = [
      `Matched ${matches.length} prefix(es) for ${intToIPv4(destInt)}: ${matches.map((m) => m.prefix).join(', ')}.`,
      `Step 1 (LPM): Longest prefix length = /${maxLen} (${lpmMatches.map((m) => `${m.id}[AD=${m.ad}]`).join(', ')}).`,
      `Step 2 (AD): Lowest Administrative Distance = ${minAd} (${adMatches.map((m) => `${m.id}[metric=${m.metric}]`).join(', ')}).`,
      `Step 3 (Metric): Lowest metric = ${minMetric} -> ${ecmpPaths.length} winning path(s).`
    ];

    const resolveSingleNextHop = (entry) => {
      const isNull = /^null0$/i.test(entry.nextHop) || /^null0$/i.test(entry.interface) || entry.blackhole === true;
      if (isNull) {
        return { state: 'DROP_NULL0', chain: [`${entry.prefix} -> Null0 (blackhole)`] };
      }
      const nh = entry.nextHop;
      if (!nh) {
        return { state: 'FORWARD', chain: [`${entry.prefix} -> connected ${entry.interface || 'local'}`] };
      }
      if (Object.hasOwn(nhMap, nh)) {
        const val = nhMap[nh];
        const ok = typeof val === 'object' ? val.reachable !== false : val !== false;
        return {
          state: ok ? 'FORWARD' : 'UNRESOLVED',
          chain: [`${entry.prefix} -> ${nh} (${ok ? 'reachable' : 'unreachable'})`]
        };
      }
      // Try recursive resolution in RIB (cycle protected)
      let curNh = nh;
      const chain = [`${entry.prefix} -> ${nh}`];
      const visited = new Set([entry.prefix]);
      for (let depth = 0; depth < 8; depth++) {
        let nhInt;
        try {
          nhInt = parseIPv4(curNh);
        } catch {
          return { state: 'FORWARD', chain };
        }
        const cand = parsedRib.filter((r) => ((nhInt & r.parsed.maskInt) >>> 0) === r.parsed.networkInt);
        if (cand.length === 0) {
          return { state: 'UNRESOLVED', chain: [...chain, `${curNh} (no RIB match)`] };
        }
        const bestLen = Math.max(...cand.map((r) => r.prefixLength));
        const lpm = cand.filter((r) => r.prefixLength === bestLen);
        const bestAd = Math.min(...lpm.map((r) => r.ad));
        const nextEntry = lpm.filter((r) => r.ad === bestAd).sort((a, b) => a.metric - b.metric)[0];
        if (/^null0$/i.test(nextEntry.nextHop) || /^null0$/i.test(nextEntry.interface) || nextEntry.blackhole === true) {
          return { state: 'DROP_NULL0', chain: [...chain, `${nextEntry.prefix} -> Null0`] };
        }
        if (nextEntry.nextHop && Object.hasOwn(nhMap, nextEntry.nextHop)) {
          const v = nhMap[nextEntry.nextHop];
          const ok = typeof v === 'object' ? v.reachable !== false : v !== false;
          return {
            state: ok ? 'FORWARD' : 'UNRESOLVED',
            chain: [...chain, `${nextEntry.prefix} -> ${nextEntry.nextHop} (${ok ? 'reachable' : 'unreachable'})`]
          };
        }
        if (!nextEntry.nextHop || nextEntry.ad === 0) {
          return { state: 'FORWARD', chain: [...chain, `${nextEntry.prefix} -> connected ${nextEntry.interface || 'exit'}`] };
        }
        if (visited.has(nextEntry.prefix)) {
          return { state: 'UNRESOLVED', chain: [...chain, `recursive loop on ${nextEntry.prefix}`] };
        }
        visited.add(nextEntry.prefix);
        chain.push(`${nextEntry.prefix} -> ${nextEntry.nextHop}`);
        curNh = nextEntry.nextHop;
      }
      return { state: 'UNRESOLVED', chain: [...chain, 'recursion depth exceeded'] };
    };

    const resolutions = ecmpPaths.map(resolveSingleNextHop);
    const hasForward = resolutions.some((r) => r.state === 'FORWARD');
    const allNull = resolutions.every((r) => r.state === 'DROP_NULL0');
    const allUnresolved = resolutions.every((r) => r.state === 'UNRESOLVED');

    let forwardingAction = 'FORWARD';
    if (allNull) forwardingAction = 'DROP_NULL0';
    else if (allUnresolved) forwardingAction = 'UNRESOLVED';
    else if (hasForward && resolutions.filter((r) => r.state === 'FORWARD').length > 1) forwardingAction = 'ECMP_FORWARD';

    return {
      destIp: intToIPv4(destInt),
      matchedPrefix: ecmpPaths[0].prefix,
      prefixLength: maxLen,
      bestAd: minAd,
      bestMetric: minMetric,
      ecmpPaths: ecmpPaths.map(({ parsed, ...rest }) => rest),
      forwardingAction,
      blackhole: allNull,
      unresolved: allUnresolved,
      recursiveChain: resolutions[0].chain,
      traceSteps
    };
  }

  const LPM_CHALLENGES = [
    {
      id: 'lpm-ad-trap',
      title: {
        en: 'Challenge 1 · LPM (/24 OSPF) vs Static (/16 AD 1)',
        uk: 'Завдання 1 · LPM (/24 OSPF) проти Static (/16 AD 1)',
        pl: 'Wyzwanie 1 · LPM (/24 OSPF) vs Static (/16 AD 1)'
      },
      prompt: {
        en: 'Destination `10.50.10.42`: RIB holds `10.50.0.0/16` (Static AD=1 via 192.0.2.1) and `10.50.10.0/24` (OSPF AD=110 via 192.0.2.2). Which route forwards the packet?',
        uk: 'Адреса `10.50.10.42`: у RIB є `10.50.0.0/16` (Static AD=1 через 192.0.2.1) і `10.50.10.0/24` (OSPF AD=110 через 192.0.2.2). Який маршрут спрацює?',
        pl: 'Cel `10.50.10.42`: w RIB są `10.50.0.0/16` (Static AD=1 przez 192.0.2.1) i `10.50.10.0/24` (OSPF AD=110 przez 192.0.2.2). Która trasa przekaże pakiet?'
      },
      rib: [
        { id: 'Static-/16', prefix: '10.50.0.0/16', ad: 1, metric: 0, nextHop: '192.0.2.1' },
        { id: 'OSPF-/24', prefix: '10.50.10.0/24', ad: 110, metric: 20, nextHop: '192.0.2.2' }
      ],
      nh: { '192.0.2.1': true, '192.0.2.2': true },
      destIp: '10.50.10.42',
      answer: 'OSPF-/24',
      options: ['OSPF-/24', 'Static-/16', 'DROP_NULL0'],
      explanation: {
        en: 'Longest Prefix Match (`/24` > `/16`) ALWAYS wins BEFORE Administrative Distance (`110` vs `1`). AD only breaks ties for the EXACT same prefix/mask.',
        uk: 'Longest Prefix Match (`/24` > `/16`) ЗАВЖДИ перемагає ДО порівняння Administrative Distance (`110` проти `1`). AD застосовується лише для ОДНАКОВОГО префікса.',
        pl: 'Longest Prefix Match (`/24` > `/16`) ZAWSZE wygrywa PRZED Administrative Distance (`110` vs `1`). AD rozstrzyga wyłącznie dla IDENTYCZNEGO prefiksu.'
      }
    },
    {
      id: 'lpm-floating-static',
      title: {
        en: 'Challenge 2 · Floating Static AD vs EIGRP External (AD 170)',
        uk: 'Завдання 2 · Floating Static AD проти EIGRP External (AD 170)',
        pl: 'Wyzwanie 2 · Floating Static AD vs EIGRP External (AD 170)'
      },
      prompt: {
        en: 'Destination `10.80.5.10`: RIB has `10.80.0.0/16` via EIGRP External (AD=170) and `10.80.0.0/16` via Floating Static (AD=175). Which wins?',
        uk: 'Адреса `10.80.5.10`: у RIB є `10.80.0.0/16` через EIGRP External (AD=170) та `10.80.0.0/16` через Floating Static (AD=175). Який шлях переможе?',
        pl: 'Cel `10.80.5.10`: w RIB są `10.80.0.0/16` przez EIGRP External (AD=170) oraz `10.80.0.0/16` przez Floating Static (AD=175). Który wygra?'
      },
      rib: [
        { id: 'EIGRP-Ext-170', prefix: '10.80.0.0/16', ad: 170, metric: 25600, nextHop: '192.0.2.10' },
        { id: 'Float-Static-175', prefix: '10.80.0.0/16', ad: 175, metric: 0, nextHop: '192.0.2.11' }
      ],
      nh: { '192.0.2.10': true, '192.0.2.11': true },
      destIp: '10.80.5.10',
      answer: 'EIGRP-Ext-170',
      options: ['EIGRP-Ext-170', 'Float-Static-175', 'ECMP'],
      explanation: {
        en: 'Both entries match `/16`, so AD decides: `170 < 175` -> EIGRP External wins. A floating static backing up EIGRP external MUST use AD > 170 (e.g., 175 or 210), never 100!',
        uk: 'Обидва маршрути мають маску `/16`, тому вирішує AD: `170 < 175` -> перемагає EIGRP External. Резервний floating static для EIGRP Ext має мати AD > 170.',
        pl: 'Oba wpisy mają maskę `/16`, więc decyduje AD: `170 < 175` -> wygrywa EIGRP External. Floating static dla EIGRP Ext musi mieć AD > 170.'
      }
    },
    {
      id: 'lpm-null0-summary',
      title: {
        en: 'Challenge 3 · Null0 Summary Blackhole vs Default Route',
        uk: 'Завдання 3 · Null0 Summary Blackhole проти Default Route',
        pl: 'Wyzwanie 3 · Null0 Summary Blackhole vs trasa domyślna'
      },
      prompt: {
        en: 'Destination `172.16.250.5` (unallocated inside corporate summary): RIB contains `0.0.0.0/0` (Static AD=1 via WAN) and `172.16.0.0/16` (EIGRP Summary AD=5 via `Null0`). What happens?',
        uk: 'Адреса `172.16.250.5` (невикористана всередині корпоративного сумару): у RIB є `0.0.0.0/0` (Static AD=1) і `172.16.0.0/16` (EIGRP Summary AD=5 -> `Null0`). Що станеться?',
        pl: 'Cel `172.16.250.5` (nieprzydzielony wewnątrz sumaryzacji): w RIB jest `0.0.0.0/0` (Static AD=1) i `172.16.0.0/16` (EIGRP Summary AD=5 -> `Null0`). Co się stanie?'
      },
      rib: [
        { id: 'Default-WAN', prefix: '0.0.0.0/0', ad: 1, metric: 0, nextHop: '192.0.2.1' },
        { id: 'Summary-Null0', prefix: '172.16.0.0/16', ad: 5, metric: 10, nextHop: 'Null0', interface: 'Null0' }
      ],
      nh: { '192.0.2.1': true },
      destIp: '172.16.250.5',
      answer: 'DROP_NULL0',
      options: ['DROP_NULL0', 'Default-WAN', 'UNRESOLVED'],
      explanation: {
        en: '`/16` is longer than `/0`, so `172.16.0.0/16 -> Null0` matches and intentionally drops unallocated traffic instead of looping out the WAN default route.',
        uk: '`/16` довше за `/0`, тому спрацьовує `172.16.0.0/16 -> Null0`, навмисно відкидаючи трафік до неіснуючої підмережі замість петлі в WAN.',
        pl: '`/16` jest dłuższe niż `/0`, więc wygrywa `172.16.0.0/16 -> Null0`, celowo porzucając ruch zamiast zapętlić go przez trasę domyślną WAN.'
      }
    },
    {
      id: 'lpm-ecmp-tie',
      title: {
        en: 'Challenge 4 · Equal-Prefix / Equal-AD / Equal-Metric ECMP',
        uk: 'Завдання 4 · Рівні префікс, AD і метрика -> ECMP',
        pl: 'Wyzwanie 4 · Równy prefiks, AD i metryka -> ECMP'
      },
      prompt: {
        en: 'Destination `10.10.20.99`: RIB has two `10.10.20.0/24` OSPF routes (both AD=110, metric=20) via `10.0.0.1` and `10.0.0.2`, plus `10.10.20.0/24` RIP (AD=120, metric=1). Forwarding behavior?',
        uk: 'Адреса `10.10.20.99`: у RIB є два маршрути OSPF `10.10.20.0/24` (AD=110, metric=20) через `10.0.0.1` і `10.0.0.2`, а також RIP (AD=120, metric=1). Поведінка?',
        pl: 'Cel `10.10.20.99`: w RIB są dwie trasy OSPF `10.10.20.0/24` (AD=110, metric=20) przez `10.0.0.1` i `10.0.0.2` oraz RIP (AD=120, metric=1). Zachowanie?'
      },
      rib: [
        { id: 'OSPF-1', prefix: '10.10.20.0/24', ad: 110, metric: 20, nextHop: '10.0.0.1' },
        { id: 'OSPF-2', prefix: '10.10.20.0/24', ad: 110, metric: 20, nextHop: '10.0.0.2' },
        { id: 'RIP-1', prefix: '10.10.20.0/24', ad: 120, metric: 1, nextHop: '10.0.0.3' }
      ],
      nh: { '10.0.0.1': true, '10.0.0.2': true, '10.0.0.3': true },
      destIp: '10.10.20.99',
      answer: 'ECMP_FORWARD',
      options: ['ECMP_FORWARD', 'RIP-1', 'OSPF-1'],
      explanation: {
        en: 'AD 110 beats RIP AD 120 (RIP metric 1 is irrelevant across protocols). Both OSPF paths tie on `/24`, AD 110, and metric 20, producing 2-way ECMP (`ECMP_FORWARD`).',
        uk: 'AD 110 перемагає RIP AD 120 (метрика RIP 1 не порівнюється між протоколами). Обидва OSPF-шляхи рівні за `/24`, AD 110 та метрикою 20 -> балансування ECMP.',
        pl: 'AD 110 wygrywa z RIP AD 120 (metryka RIP 1 nie jest porównywana między protokołami). Obie trasy OSPF mają równy `/24`, AD 110 i metrykę 20 -> ECMP.'
      }
    },
    {
      id: 'lpm-recursive-unresolved',
      title: {
        en: 'Challenge 5 · Unresolved Recursive Next-Hop Drop',
        uk: 'Завдання 5 · Відмова рекурсивного Next-Hop (UNRESOLVED)',
        pl: 'Wyzwanie 5 · Nierozwiązany rekursywny Next-Hop (UNRESOLVED)'
      },
      prompt: {
        en: 'Destination `198.51.100.12`: RIB has `198.51.100.0/24` (BGP AD=200) pointing to `203.0.113.99`, whose reachability is `false`, plus `0.0.0.0/0` via `192.0.2.1`. What does FIB resolution return for this route?',
        uk: 'Адреса `198.51.100.12`: у RIB є `198.51.100.0/24` (BGP AD=200) з Next-Hop `203.0.113.99` (недосяжний) і `0.0.0.0/0` через `192.0.2.1`. Результат FIB-перевірки?',
        pl: 'Cel `198.51.100.12`: w RIB jest `198.51.100.0/24` (BGP AD=200) na `203.0.113.99` (nieosiągalny) oraz `0.0.0.0/0` przez `192.0.2.1`. Wynik rozwiązywania FIB?'
      },
      rib: [
        { id: 'Default-WAN', prefix: '0.0.0.0/0', ad: 1, metric: 0, nextHop: '192.0.2.1' },
        { id: 'BGP-NH-Dead', prefix: '198.51.100.0/24', ad: 200, metric: 0, nextHop: '203.0.113.99' }
      ],
      nh: { '192.0.2.1': true, '203.0.113.99': false },
      destIp: '198.51.100.12',
      answer: 'UNRESOLVED',
      options: ['UNRESOLVED', 'Default-WAN', 'DROP_NULL0'],
      explanation: {
        en: 'LPM selects `198.51.100.0/24` first, then recursive CEF/FIB next-hop resolution detects `203.0.113.99` is unreachable -> `UNRESOLVED` (must be withdrawn from RIB before default fallback occurs).',
        uk: 'LPM спочатку обирає `198.51.100.0/24`, а рекурсивна перевірка CEF/FIB виявляє недосяжність `203.0.113.99` -> `UNRESOLVED`.',
        pl: 'LPM najpierw wybiera `198.51.100.0/24`, a rekursywne sprawdzanie CEF/FIB wykrywa nieosiągalność `203.0.113.99` -> `UNRESOLVED`.'
      }
    }
  ];

  function gradeLpmChallenge(id, chosen) {
    const ch = LPM_CHALLENGES.find((c) => c.id === id);
    if (!ch) throw new Error(`Unknown LPM challenge: ${id}`);
    const res = resolvePacketLookup(ch.rib, ch.nh, ch.destIp);
    let expected = res.ecmpPaths[0]?.id || res.forwardingAction;
    if (res.forwardingAction === 'DROP_NULL0') expected = 'DROP_NULL0';
    else if (res.forwardingAction === 'UNRESOLVED') expected = 'UNRESOLVED';
    else if (res.forwardingAction === 'ECMP_FORWARD') expected = 'ECMP_FORWARD';
    const passed = String(chosen || '') === expected;
    return {
      passed,
      expected,
      chosen: String(chosen || ''),
      forwardingAction: res.forwardingAction,
      explanation: ch.explanation
    };
  }

  // =========================================================================
  // 4. IPv4 / IPv6 SUBNETTING, WILDCARD & ROUTE SUMMARIZATION
  // =========================================================================

  function classifyIPv4(ipInt, prefix) {
    if (prefix === 0 && ipInt === 0) return 'Default Route (0.0.0.0/0)';
    const first = (ipInt >>> 24) & 255;
    const second = (ipInt >>> 16) & 255;
    const third = (ipInt >>> 8) & 255;
    if (first === 10) return 'RFC 1918 Private (Class A)';
    if (first === 172 && second >= 16 && second <= 31) return 'RFC 1918 Private (Class B range)';
    if (first === 192 && second === 168) return 'RFC 1918 Private (Class C range)';
    if (first === 100 && second >= 64 && second <= 127) return 'RFC 6598 CGNAT / Shared Address Space';
    if (first === 127) return 'RFC 1122 Loopback';
    if (first === 169 && second === 254) return 'RFC 3927 Link-Local';
    if ((first === 192 && second === 0 && third === 2) ||
        (first === 198 && second === 51 && third === 100) ||
        (first === 203 && second === 0 && third === 113)) {
      return 'RFC 5737 Documentation (TEST-NET)';
    }
    if (first >= 224 && first <= 239) return 'RFC 5771 Multicast (Class D)';
    if (first >= 240) return 'RFC 1112 Reserved / Experimental (Class E)';
    const cls = first < 128 ? 'Class A' : first < 192 ? 'Class B' : 'Class C';
    return `Public / Global Unicast (${cls})`;
  }

  function calcIpv4Single(cidrStr) {
    const c = parseIPv4Cidr(cidrStr);
    let usableHosts;
    let firstUsable;
    let lastUsable;
    let broadcast;
    if (c.prefix === 32) {
      usableHosts = 1;
      firstUsable = intToIPv4(c.networkInt);
      lastUsable = intToIPv4(c.networkInt);
      broadcast = 'N/A (/32 Host Route)';
    } else if (c.prefix === 31) {
      usableHosts = 2; // RFC 3021 Point-to-Point
      firstUsable = intToIPv4(c.networkInt);
      lastUsable = intToIPv4(c.broadcastInt);
      broadcast = 'N/A (RFC 3021 P2P)';
    } else {
      usableHosts = Math.max(0, c.totalAddresses - 2);
      firstUsable = intToIPv4((c.networkInt + 1) >>> 0);
      lastUsable = intToIPv4((c.broadcastInt - 1) >>> 0);
      broadcast = intToIPv4(c.broadcastInt);
    }
    return {
      inputIp: c.ipStr,
      prefix: c.prefix,
      network: c.networkCidr,
      networkAddress: intToIPv4(c.networkInt),
      broadcast,
      firstUsable,
      lastUsable,
      totalAddresses: c.totalAddresses,
      usableHosts,
      netmask: intToIPv4(c.maskInt),
      wildcard: intToIPv4(c.wildcardInt),
      classification: classifyIPv4(c.networkInt, c.prefix)
    };
  }

  function calcIpv4Summary(prefixesInput, options = {}) {
    let list;
    if (Array.isArray(prefixesInput)) {
      list = prefixesInput.map((x) => String(x || '').trim()).filter(Boolean);
    } else if (typeof prefixesInput === 'string') {
      list = prefixesInput.split(/[\s,;]+/).map((x) => x.trim()).filter(Boolean);
    } else {
      throw new Error('prefixes must be an array or delimited string');
    }
    if (list.length === 0) {
      throw new Error('At least one IPv4 CIDR is required for route summarization');
    }

    const ranges = list.map((cidr) => {
      const p = parseIPv4Cidr(cidr);
      const start = BigInt(p.networkInt);
      const size = 1n << BigInt(32 - p.prefix);
      const end = start + size - 1n;
      return { cidr: p.networkCidr, start, end };
    });

    let minStart = ranges[0].start;
    let maxEnd = ranges[0].end;
    for (const r of ranges) {
      if (r.start < minStart) minStart = r.start;
      if (r.end > maxEnd) maxEnd = r.end;
    }

    const diff = minStart ^ maxEnd;
    let diffBits = 0;
    let tmp = diff;
    while (tmp > 0n) {
      diffBits += 1;
      tmp >>= 1n;
    }
    const commonPrefix = 32 - diffBits;
    const summaryMask = commonPrefix === 0 ? 0n : (((1n << BigInt(commonPrefix)) - 1n) << BigInt(32 - commonPrefix));
    const summaryNet = minStart & summaryMask;
    const summaryCidr = `${intToIPv4(Number(summaryNet))}/${commonPrefix}`;

    if (options.rejectDefaultSummary && commonPrefix === 0) {
      throw new Error('Summary collapses to 0.0.0.0/0 default route');
    }

    // Merge overlapping/adjacent ranges to count exact advertised space
    const sorted = ranges.slice().sort((a, b) => (a.start < b.start ? -1 : a.start > b.start ? 1 : 0));
    const merged = [];
    for (const r of sorted) {
      if (merged.length === 0 || r.start > merged[merged.length - 1].end + 1n) {
        merged.push({ start: r.start, end: r.end });
      } else if (r.end > merged[merged.length - 1].end) {
        merged[merged.length - 1].end = r.end;
      }
    }
    const coveredCount = merged.reduce((acc, r) => acc + (r.end - r.start + 1n), 0n);
    const summaryCount = 1n << BigInt(32 - commonPrefix);
    const unadvertisedCount = summaryCount - coveredCount;
    const coversUnadvertisedSpace = unadvertisedCount > 0n;

    const warnings = [];
    if (commonPrefix === 0) {
      warnings.push('CRITICAL: Disjoint prefixes collapsed to 0.0.0.0/0 default summary!');
    }
    if (coversUnadvertisedSpace) {
      warnings.push(`Summary ${summaryCidr} over-advertises ${unadvertisedCount.toString()} unallocated/missing IP(s); configure Null0 discard route or split summaries.`);
    }

    return {
      inputPrefixes: ranges.map((r) => r.cidr),
      summaryCidr,
      summaryPrefix: commonPrefix,
      netmask: intToIPv4(Number(summaryMask)),
      wildcard: intToIPv4(Number((~summaryMask) & 0xffffffffn)),
      coversUnadvertisedSpace,
      coveredAddresses: Number(coveredCount),
      summaryAddresses: Number(summaryCount),
      unadvertisedAddresses: Number(unadvertisedCount),
      isDefaultSummary: commonPrefix === 0,
      warnings
    };
  }

  function calcIpv6Single(cidrStr) {
    const trimmed = String(cidrStr || '').trim();
    const parts = trimmed.split('/');
    if (parts.length !== 2) throw new Error(`Invalid IPv6 CIDR notation: ${trimmed}`);
    const prefix = reqNum(parts[1], 'ipv6Prefix', { min: 0, max: 128, integer: true });
    const parsed = parseIPv6(parts[0]);
    const fullMask = (1n << 128n) - 1n;
    const hostBits = BigInt(128 - prefix);
    const maskBig = prefix === 0 ? 0n : ((fullMask << hostBits) & fullMask);
    const netBig = parsed.big & maskBig;
    const lastBig = netBig | (hostBits === 128n ? fullMask : ((1n << hostBits) - 1n));

    const inputFmt = bigIntToIPv6(parsed.big);
    const netFmt = bigIntToIPv6(netBig);
    const lastFmt = bigIntToIPv6(lastBig);

    let roleGuidance = 'Standard IPv6 prefix';
    let rfcReference = 'RFC 4291 / RFC 5375';
    const slaacCompatible = prefix === 64;
    const isHostRoute = prefix === 128;
    const pointToPointSafe = prefix === 127 || prefix === 64;
    if (prefix === 128) {
      roleGuidance = '/128 Host / Loopback route (RFC 4291 Sec 2.5.3; no subnet broadcast, host-specific ND)';
      rfcReference = 'RFC 4291 Sec 2.5.3';
    } else if (prefix === 127) {
      roleGuidance = '/127 Point-to-Point transit (RFC 6164 — mitigates Neighbor Discovery cache exhaustion & ping-pong loops)';
      rfcReference = 'RFC 6164';
    } else if (prefix === 64) {
      roleGuidance = '/64 Standard LAN segment (required for SLAAC & EUI-64)';
    } else if (prefix === 56) {
      roleGuidance = '/56 Branch / small-site allocation (256 x /64 LANs)';
    } else if (prefix === 48) {
      roleGuidance = '/48 Enterprise site allocation (65,536 x /64 LANs)';
    } else if (prefix > 64) {
      roleGuidance = `/${prefix} Long prefix (breaks SLAAC; restrict to P2P / static / DHCPv6-only; verify ND exhaustion risk if < /127)`;
    }

    return {
      inputExpanded: inputFmt.expanded,
      inputCompressed: inputFmt.compressed,
      prefix,
      networkCidr: `${netFmt.compressed}/${prefix}`,
      networkExpanded: `${netFmt.expanded}/${prefix}`,
      firstAddress: netFmt.compressed,
      lastAddress: lastFmt.compressed,
      slaacCompatible,
      isHostRoute,
      pointToPointSafe,
      rfcReference,
      roleGuidance
    };
  }

  function calcSubnetAndSummary(input = {}) {
    if (!input || typeof input !== 'object') throw new Error('input must be an object');
    const hasCidr = input.cidr !== undefined && input.cidr !== null && String(input.cidr).trim() !== '';
    const hasPrefixes = input.prefixes !== undefined && input.prefixes !== null &&
      (Array.isArray(input.prefixes) ? input.prefixes.length > 0 : String(input.prefixes).trim() !== '');
    const explicitEmptyPrefixes = Array.isArray(input.prefixes) && input.prefixes.length === 0 && !hasCidr;

    if (explicitEmptyPrefixes) {
      throw new Error('At least one IPv4 CIDR is required for summarization');
    }
    if (!hasCidr && !hasPrefixes) {
      throw new Error('Provide cidr (IPv4/IPv6) and/or prefixes (IPv4 summarization list)');
    }

    const result = {};
    if (hasCidr) {
      const cidrStr = String(input.cidr).trim();
      if (cidrStr.includes(':')) {
        result.version = 6;
        result.ipv6 = calcIpv6Single(cidrStr);
      } else {
        result.version = 4;
        result.ipv4 = calcIpv4Single(cidrStr);
      }
    }
    if (hasPrefixes) {
      result.summary = calcIpv4Summary(input.prefixes, input.options || {});
    }
    return result;
  }

  // =========================================================================
  // 5. OSPF REFERENCE-BW & COST CALCULATOR
  // =========================================================================

  function calcOspfCost(input = {}) {
    if (!input || typeof input !== 'object') throw new Error('input must be an object');
    const bandwidthMbps = reqNum(input.bandwidthMbps, 'bandwidthMbps', { min: 0.001, max: 10000000 });
    const refBwMbps = reqNum(input.refBwMbps ?? 100, 'refBwMbps', { min: 1, max: 100000000 });
    const hasNeighbor = input.neighborRefBwMbps !== undefined && input.neighborRefBwMbps !== null && String(input.neighborRefBwMbps).trim() !== '';
    const neighborRefBwMbps = hasNeighbor ? reqNum(input.neighborRefBwMbps, 'neighborRefBwMbps', { min: 1, max: 100000000 }) : null;

    const rawCost = Math.floor(refBwMbps / bandwidthMbps);
    const cost = Math.max(1, rawCost);
    const metricSaturated = cost > 65535;
    const effectiveIosCost = Math.min(65535, cost);
    const neighborCost = neighborRefBwMbps !== null ? Math.max(1, Math.floor(neighborRefBwMbps / bandwidthMbps)) : null;
    const asymmetricRefBw = neighborRefBwMbps !== null && neighborRefBwMbps !== refBwMbps;

    const standardTiersMbps = [100, 1000, 10000, 25000, 40000, 100000, 400000];
    const tierComparison = standardTiersMbps.map((bw) => {
      const c = Math.max(1, Math.floor(refBwMbps / bw));
      return { bandwidthMbps: bw, cost: c, effectiveIosCost: Math.min(65535, c), saturated: c > 65535 };
    });

    const compressedHighSpeed = tierComparison.filter((t) => t.bandwidthMbps >= 1000 && t.cost === 1).map((t) => t.bandwidthMbps);
    const costEqualCompressionWarning = refBwMbps < bandwidthMbps || compressedHighSpeed.length > 1;

    const warnings = [];
    if (metricSaturated) {
      warnings.push(`16-bit OSPF interface cost saturation: computed cost ${cost} exceeds 65535 and clamps to 65535 on IOS-XE.`);
    }
    if (refBwMbps < bandwidthMbps) {
      warnings.push(`Reference bandwidth (${refBwMbps} Mbps) < link speed (${bandwidthMbps} Mbps) -> cost clamps to 1.`);
    }
    if (compressedHighSpeed.length > 1) {
      warnings.push(`Speeds ${compressedHighSpeed.join('/')} Mbps all tie at cost=1 under refBw=${refBwMbps} Mbps; raise reference-bandwidth to >= 100000 (100G) or 400000 (400G).`);
    }
    if (asymmetricRefBw) {
      warnings.push(`Reference-BW mismatch! Local refBw=${refBwMbps} Mbps (cost ${cost}) vs neighbor refBw=${neighborRefBwMbps} Mbps (cost ${neighborCost}) causes asymmetric routing.`);
    }

    return {
      bandwidthMbps,
      refBwMbps,
      neighborRefBwMbps,
      cost,
      effectiveIosCost,
      metricSaturated,
      neighborCost,
      asymmetricRefBw,
      costEqualCompressionWarning,
      compressedHighSpeedMbps: compressedHighSpeed,
      tierComparison,
      warnings
    };
  }

  // =========================================================================
  // 6. ASYMMETRIC BFD CONVERGENCE & FHRP CALCULATOR
  // =========================================================================

  function calcBfdConvergence(input = {}) {
    if (!input || typeof input !== 'object') throw new Error('input must be an object');
    const aTxMs = reqNum(input.aTxMs, 'aTxMs', { min: 1, max: 60000 });
    const aRxMs = reqNum(input.aRxMs, 'aRxMs', { min: 1, max: 60000 });
    const aMult = reqNum(input.aMult, 'aMult', { min: 1, max: 255, integer: true });
    const bTxMs = reqNum(input.bTxMs, 'bTxMs', { min: 1, max: 60000 });
    const bRxMs = reqNum(input.bRxMs, 'bRxMs', { min: 1, max: 60000 });
    const bMult = reqNum(input.bMult, 'bMult', { min: 1, max: 255, integer: true });

    const hasDamp = input.dampThresholdMs !== undefined && input.dampThresholdMs !== null && String(input.dampThresholdMs).trim() !== '';
    const dampThresholdMs = hasDamp ? reqNum(input.dampThresholdMs, 'dampThresholdMs', { min: 0, max: 3600000 }) : null;

    const hasFhrp = input.fhrpHoldMs !== undefined && input.fhrpHoldMs !== null && String(input.fhrpHoldMs).trim() !== '';
    const fhrpHoldMs = hasFhrp ? reqNum(input.fhrpHoldMs, 'fhrpHoldMs', { min: 1, max: 3600000 }) : null;

    // Independent RFC 5880 Section 6.8.4 directional negotiation:
    // Endpoint X detects failure using peer Y's Detect Mult * max(X.requiredMinRx, Y.desiredMinTx)
    const aIntervalMs = Math.max(aTxMs, bRxMs); // Negotiated A -> B transmit interval
    const bDetectTimeMs = aMult * aIntervalMs;   // B detects A failure using A's Detect Mult
    const bIntervalMs = Math.max(bTxMs, aRxMs); // Negotiated B -> A transmit interval
    const aDetectTimeMs = bMult * bIntervalMs;   // A detects B failure using B's Detect Mult

    const bestCaseDetectMs = Math.min(aDetectTimeMs, bDetectTimeMs);
    const worstCaseDetectMs = Math.max(aDetectTimeMs, bDetectTimeMs);
    const isAsymmetric = aIntervalMs !== bIntervalMs || aDetectTimeMs !== bDetectTimeMs;
    const aggressiveTimerRisk = aIntervalMs < 50 || bIntervalMs < 50 || aDetectTimeMs < 50 || bDetectTimeMs < 50;

    const warnings = [];
    if (isAsymmetric) {
      warnings.push(`Asymmetric BFD negotiation (RFC 5880 Sec 6.8.4): A->B TX=${aIntervalMs}ms * A.Mult(${aMult}) => B detects in ${bDetectTimeMs}ms; B->A TX=${bIntervalMs}ms * B.Mult(${bMult}) => A detects in ${aDetectTimeMs}ms.`);
    }
    if (aggressiveTimerRisk) {
      warnings.push('Aggressive <50ms BFD timer detected: software-switched BFD risks false flaps under CoPP rate-limiting, ARP bursts, or control-plane CPU spikes (verify hardware BFD offload).');
    }

    let timerLayerStatus = 'ALIGNED';
    if (fhrpHoldMs !== null) {
      if (fhrpHoldMs < worstCaseDetectMs) {
        timerLayerStatus = 'TIMER_INVERSION_RISK';
        warnings.push(`FHRP hold (${fhrpHoldMs}ms) is shorter than worst-case BFD detection (${worstCaseDetectMs}ms) — premature HSRP/VRRP split or blackhole!`);
      } else if (fhrpHoldMs > worstCaseDetectMs * 10) {
        timerLayerStatus = 'FHRP_LAGS_BFD';
        warnings.push(`FHRP hold (${fhrpHoldMs}ms) lags far behind BFD (${worstCaseDetectMs}ms); register HSRP/VRRP as a BFD client or tune FHRP timers.`);
      }
    }

    if (dampThresholdMs !== null && dampThresholdMs > 0) {
      if (worstCaseDetectMs * 2 > dampThresholdMs) {
        warnings.push(`Dampening window (${dampThresholdMs}ms) is tight relative to 2x BFD detection (${worstCaseDetectMs * 2}ms); single carrier bounce may trigger penalty.`);
      }
    }

    return {
      aIntervalMs,
      bIntervalMs,
      bDetectTimeMs,
      aDetectTimeMs,
      aDetectsBFailureMs: aDetectTimeMs,
      bDetectsAFailureMs: bDetectTimeMs,
      bestCaseDetectMs,
      worstCaseDetectMs,
      isAsymmetric,
      aggressiveTimerRisk,
      dampThresholdMs,
      fhrpHoldMs,
      timerLayerStatus,
      modelBoundaryNote: 'RFC 5880 session detection time ONLY (not total convergence or zero packet loss): end-to-end recovery also depends on IGP/BGP/FHRP signaling, RIB SPF/best-path recomputation, FIB/CEF adjacency reprogramming, and application retries.',
      warnings
    };
  }

  // =========================================================================
  // 7. QoS SERIALIZATION / LLQ & TUNNEL MTU / MSS CALCULATOR
  // =========================================================================

  const CODEC_PROFILES = {
    'G.711': { name: 'G.711 (64k payload, 50pps)', payloadBytes: 160, l3Kbps: 80.0, ethernetKbps: 87.2 },
    'G.729': { name: 'G.729 (8k payload, 50pps)', payloadBytes: 20, l3Kbps: 24.0, ethernetKbps: 31.2 }
  };

  const TUNNEL_OVERHEADS_V4 = {
    None: 0,
    GRE: 24,
    VXLAN: 50,
    'IPsec-AES-GCM': 56,
    'GRE-over-IPsec': 76
  };

  function normCodec(c) {
    const k = String(c ?? 'G.711').trim().toUpperCase();
    if (k === 'G.711' || k === 'G711') return 'G.711';
    if (k === 'G.729' || k === 'G729') return 'G.729';
    throw new Error(`Unsupported VoIP codec: ${c}`);
  }

  function normTunnelMode(m) {
    const raw = String(m ?? 'None').trim();
    const low = raw.toLowerCase();
    if (low === 'none') return 'None';
    if (low === 'gre') return 'GRE';
    if (low === 'vxlan') return 'VXLAN';
    if (low === 'ipsec-aes-gcm' || low === 'ipsec') return 'IPsec-AES-GCM';
    if (low === 'gre-over-ipsec' || low === 'gre/ipsec') return 'GRE-over-IPsec';
    throw new Error(`Unsupported tunnelMode: ${m}`);
  }

  function calcQoSAndMtu(input = {}) {
    if (!input || typeof input !== 'object') throw new Error('input must be an object');
    const linkKbps = reqNum(input.linkKbps, 'linkKbps', { min: 1, max: 400000000 });
    const frameBytes = reqNum(input.frameBytes ?? 1500, 'frameBytes', { min: 46, max: 9216, integer: true });
    const codecKey = normCodec(input.codec);
    const calls = reqNum(input.calls ?? 0, 'calls', { min: 0, max: 100000, integer: true });
    const tunnelMode = normTunnelMode(input.tunnelMode);
    const outerIpVersion = reqNum(input.outerIpVersion ?? 4, 'outerIpVersion', { min: 4, max: 6, integer: true });
    if (outerIpVersion !== 4 && outerIpVersion !== 6) throw new Error('outerIpVersion must be 4 or 6');
    const physicalMtu = reqNum(input.physicalMtu ?? 1500, 'physicalMtu', { min: 576, max: 9216, integer: true });
    const natT = Boolean(input.natT);
    const greKey = Boolean(input.greKey);
    const ipsecMode = String(input.ipsecMode ?? 'tunnel').trim().toLowerCase();
    const cryptoSuite = String(input.cryptoSuite ?? 'aes-gcm').trim().toLowerCase();

    const usesIpsec = tunnelMode === 'IPsec-AES-GCM' || tunnelMode === 'GRE-over-IPsec';
    const usesGre = tunnelMode === 'GRE' || tunnelMode === 'GRE-over-IPsec';
    if (ipsecMode !== 'tunnel' && ipsecMode !== 'transport') {
      throw new Error(`Unsupported ipsecMode: ${input.ipsecMode} (expected tunnel or transport)`);
    }
    if (ipsecMode === 'transport' && !usesIpsec) {
      throw new Error(`ipsecMode=transport is unsupported when tunnelMode=${tunnelMode}`);
    }
    if (natT && !usesIpsec) {
      throw new Error(`natT=true is unsupported when tunnelMode=${tunnelMode}`);
    }
    if (greKey && !usesGre) {
      throw new Error(`greKey=true is unsupported when tunnelMode=${tunnelMode}`);
    }
    if (cryptoSuite !== 'aes-gcm' && cryptoSuite !== 'aes-cbc-sha256') {
      throw new Error(`Unsupported cryptoSuite: ${input.cryptoSuite} (expected aes-gcm or aes-cbc-sha256)`);
    }

    const serializationDelayMs = +((frameBytes * 8) / linkKbps).toFixed(4);
    const codecProfile = CODEC_PROFILES[codecKey];
    const perCallKbps = codecProfile.ethernetKbps;
    const perCallL3Kbps = codecProfile.l3Kbps;
    const llqTotalKbps = +(calls * perCallKbps).toFixed(2);
    const llqPctOfLink = +((llqTotalKbps / linkKbps) * 100).toFixed(2);
    const llqOversubscribed = llqPctOfLink > 33;

    const baseOverhead = TUNNEL_OVERHEADS_V4[tunnelMode];
    let tunnelOverheadBytes = tunnelMode === 'None' ? 0 : baseOverhead + (outerIpVersion === 6 ? 20 : 0);
    if (ipsecMode === 'transport') {
      tunnelOverheadBytes -= outerIpVersion === 6 ? 40 : 20;
    }
    if (greKey) tunnelOverheadBytes += 4;
    if (natT) tunnelOverheadBytes += 8;
    if (usesIpsec && cryptoSuite === 'aes-cbc-sha256') {
      tunnelOverheadBytes += 12; // 16B CBC IV + up to 15B block pad vs 8B GCM IV
    }
    const overheadRangeBytes = !usesIpsec
      ? { min: tunnelOverheadBytes, max: tunnelOverheadBytes }
      : (cryptoSuite === 'aes-cbc-sha256'
          ? { min: Math.max(20, tunnelOverheadBytes - 6), max: tunnelOverheadBytes + 9 }
          : { min: Math.max(20, tunnelOverheadBytes - 2), max: tunnelOverheadBytes + 2 });

    const maxInnerIpMtu = physicalMtu - tunnelOverheadBytes;
    if (maxInnerIpMtu < 128) throw new Error(`Inner MTU (${maxInnerIpMtu}) too small for physicalMtu=${physicalMtu}`);
    const tcpMss = maxInnerIpMtu - 40;
    const tcpMssInnerIpv6 = maxInnerIpMtu - 60;

    const warnings = [];
    if (serializationDelayMs > 10) {
      warnings.push(`Serialization delay ${serializationDelayMs}ms exceeds 10ms VoIP jitter budget for ${frameBytes}B frames on ${linkKbps} kbps link; consider LFI/MLPPP or smaller MTU.`);
    }
    if (llqTotalKbps > linkKbps) {
      warnings.push(`CRITICAL: LLQ VoIP demand (${llqTotalKbps} kbps) exceeds 100% of link (${linkKbps} kbps)!`);
    } else if (llqOversubscribed) {
      warnings.push(`Strict-priority LLQ oversubscription (${llqPctOfLink}% > 33% Cisco SRND ceiling): control-plane protocols and TCP ACKs risk starvation.`);
    }
    if (tunnelOverheadBytes > 0) {
      warnings.push(`Configure \`ip mtu ${maxInnerIpMtu}\` and \`ip tcp adjust-mss ${tcpMss}\` on tunnel interface (for inner IPv4; ${tcpMssInnerIpv6} for inner IPv6) to avoid silent DF=1 blackholing.`);
    }
    if (usesIpsec) {
      warnings.push(`Encapsulation overhead range [${overheadRangeBytes.min}..${overheadRangeBytes.max}B]: ESP AES-GCM varies 0-3B alignment pad (AES-CBC 0-15B block pad); NAT-T adds +8B, GRE key/seq adds +4B/+4B.`);
    }

    return {
      linkKbps,
      frameBytes,
      serializationDelayMs,
      codec: codecKey,
      calls,
      perCallKbps,
      perCallL3Kbps,
      llqTotalKbps,
      llqPctOfLink,
      llqOversubscribed,
      tunnelMode,
      outerIpVersion,
      ipsecMode,
      cryptoSuite,
      natT,
      greKey,
      physicalMtu,
      tunnelOverheadBytes,
      overheadRangeBytes,
      maxInnerIpMtu,
      tcpMss,
      tcpMssInnerIpv6,
      modelBoundaryNote: 'Simplified IOS-XE serialization, SRND 33% LLQ, and baseline encapsulation budget; real hardware queue depth, burst shaping (Bc/Be), WRED, and variable IPsec cipher padding require platform verification.',
      warnings
    };
  }

  // =========================================================================
  // 8. BIDIRECTIONAL REDISTRIBUTION LOOP SIMULATOR
  // =========================================================================

  const REDIST_SCENARIOS = ['eigrp-ext-to-ospf', 'eigrp-int-to-ospf', 'ospf-to-eigrp'];

  function simulateRedistribution(input = {}) {
    if (!input || typeof input !== 'object') throw new Error('input must be an object');
    const scenario = String(input.scenario || 'eigrp-ext-to-ospf').trim().toLowerCase();
    if (!REDIST_SCENARIOS.includes(scenario)) {
      throw new Error(`Unknown redistribution scenario: ${scenario}`);
    }
    const useTags = Boolean(input.useTags);
    const useAdFilter = Boolean(input.useAdFilter);
    const primaryAsbrFailed = Boolean(input.primaryAsbrFailed);

    const ospfExtAd = useAdFilter ? 175 : 110;
    const prefix = '10.99.0.0/24';
    const events = [];
    let verdict = 'LOOP PREVENTED';
    let suboptimalRoutingRisk = false;
    let tableStates;

    if (scenario === 'eigrp-ext-to-ospf') {
      events.push(`1. ${prefix} originates into EIGRP AS 100 as External (D EX, AD 170).`);
      if (!primaryAsbrFailed) {
        events.push(`2. ASBR-1 redistributes D EX -> OSPF Core (O E2, AD ${ospfExtAd}).`);
        if (!useAdFilter) {
          suboptimalRoutingRisk = true;
          events.push(`3. ASBR-2 compares OSPF O E2 (AD 110) vs native EIGRP D EX (AD 170): installs OSPF (110 < 170) pointing via Core -> ASBR-1!`);
          if (!useTags) {
            verdict = 'LOOP DETECTED';
            events.push('4. CRITICAL: Without route-map tag denial, ASBR-2 feeds OSPF (110) back into EIGRP -> dual-ASBR mutual feedback loop!');
          } else {
            verdict = 'LOOP PREVENTED';
            events.push('4. Route-map tag 110 blocks OSPF->EIGRP re-injection, preventing feedback loop, though ASBR-2 still suffers suboptimal pathing until `distance ospf external 175` is configured.');
          }
        } else if (!useTags) {
          verdict = 'LOOP PREVENTED';
          events.push('3. ASBR-2 prefers EIGRP D EX (170 < OSPF Ext 175), preventing loop while Primary ASBR link is healthy (still fragile on failover without tags!).');
        } else {
          verdict = 'LOOP PREVENTED';
          events.push('3. Defense-in-depth active: ASBR-2 prefers native EIGRP (170 < 175) AND route-map tags block re-injection across protocols.');
        }
      } else {
        events.push('2. FAILOVER EVENT: ASBR-1 direct EIGRP link to 10.99.0.0/24 drops; ASBR-2 still holds EIGRP D EX (AD 170) and advertises O E2 into OSPF Core.');
        if (!useTags && !useAdFilter) {
          verdict = 'LOOP DETECTED';
          events.push('3. ASBR-1 learns OSPF O E2 (AD 110) from Core/ASBR-2 and feeds it back into EIGRP! When Primary recovers, ASBR-1/ASBR-2 oscillate between AD 110 and AD 170.');
        } else if (!useTags && useAdFilter) {
          verdict = 'LOOP DETECTED';
          events.push('3. ASBR-1 loses EIGRP (170), installs OSPF O E2 (AD 175) via Core, and WITHOUT route-map tag filtering re-injects it back into EIGRP (D EX 170)!');
        } else if (useTags && !useAdFilter) {
          verdict = 'LOOP PREVENTED';
          suboptimalRoutingRisk = true;
          events.push('3. ASBR-1 learns OSPF O E2 (AD 110) from ASBR-2; route-map tag blocks re-injection back into EIGRP! Warning: on recovery ASBR-1 still prefers OSPF (110 < 170) without `distance ospf external 175`.');
        } else {
          verdict = 'LOOP PREVENTED';
          events.push('3. ASBR-1 temporarily reaches prefix via OSPF (AD 175) with tag-denial preventing EIGRP re-injection; on recovery, EIGRP (170) cleanly preempts OSPF (175).');
        }
      }

      tableStates = {
        'ASBR-1': primaryAsbrFailed
          ? { protocol: 'OSPF O E2', ad: ospfExtAd, nextHop: 'Core -> ASBR-2', reInjectedToEigrp: !useTags }
          : { protocol: 'EIGRP D EX', ad: 170, nextHop: 'Branch-WAN', reInjectedToOspf: true },
        'ASBR-2': (!primaryAsbrFailed && !useAdFilter)
          ? { protocol: 'OSPF O E2', ad: 110, nextHop: 'Core -> ASBR-1 (Suboptimal)', reInjectedToEigrp: !useTags }
          : { protocol: 'EIGRP D EX', ad: 170, nextHop: 'Branch-WAN', reInjectedToOspf: true },
        Core: {
          protocol: 'OSPF O E2',
          ad: 110,
          nextHop: verdict === 'LOOP DETECTED' ? 'OSCILLATING ASBR-1 <-> ASBR-2' : (primaryAsbrFailed ? 'ASBR-2' : 'ASBR-1 / ASBR-2')
        }
      };
    } else if (scenario === 'eigrp-int-to-ospf') {
      events.push(`1. ${prefix} originates as EIGRP Internal (D, AD 90) inside campus.`);
      if (!primaryAsbrFailed) {
        events.push(`2. Both ASBRs prefer EIGRP Internal (AD 90) < OSPF O E2 (AD ${ospfExtAd}).`);
        verdict = 'LOOP PREVENTED';
        if (!useTags) events.push('3. Latent risk: healthy today only because 90 < 110; if an ASBR loses its EIGRP path, missing tags will allow feedback.');
      } else {
        events.push('2. FAILOVER EVENT: ASBR-1 loses EIGRP internal path (AD 90) and learns OSPF O E2 from ASBR-2.');
        if (!useTags) {
          verdict = 'LOOP DETECTED';
          events.push(`3. ASBR-1 installs OSPF (AD ${ospfExtAd}) and without route-map tag denial re-injects it into EIGRP as D EX (170), poisoning backup tables.`);
        } else {
          verdict = 'LOOP PREVENTED';
          events.push('3. Route-map tag 110 denies re-injection from OSPF back into EIGRP on ASBR-1.');
        }
      }
      tableStates = {
        'ASBR-1': primaryAsbrFailed
          ? { protocol: 'OSPF O E2', ad: ospfExtAd, nextHop: 'Core -> ASBR-2', reInjectedToEigrp: !useTags }
          : { protocol: 'EIGRP D', ad: 90, nextHop: 'Campus-Core', reInjectedToOspf: true },
        'ASBR-2': { protocol: 'EIGRP D', ad: 90, nextHop: 'Campus-Core', reInjectedToOspf: true },
        Core: { protocol: 'OSPF O E2', ad: 110, nextHop: primaryAsbrFailed ? 'ASBR-2' : 'ASBR-1 / ASBR-2' }
      };
    } else {
      // ospf-to-eigrp
      events.push(`1. ${prefix} originates inside OSPF (O / O IA, AD 110) and is redistributed into EIGRP (D EX, AD 170).`);
      if (primaryAsbrFailed && !useTags) {
        verdict = 'LOOP DETECTED';
        events.push('2. ASBR-1 loses OSPF adjacency and learns EIGRP D EX (170) from ASBR-2, redistributing it back into OSPF without tag denial!');
      } else {
        verdict = 'LOOP PREVENTED';
        events.push(useTags
          ? '2. Route-map tag 90 prevents EIGRP->OSPF re-injection.'
          : '2. OSPF internal/inter-area AD 110 < EIGRP external AD 170 while OSPF links stay healthy (add tags for failover safety).');
      }
      tableStates = {
        'ASBR-1': primaryAsbrFailed
          ? { protocol: 'EIGRP D EX', ad: 170, nextHop: 'ASBR-2', reInjectedToOspf: !useTags }
          : { protocol: 'OSPF O IA', ad: 110, nextHop: 'Core', reInjectedToEigrp: true },
        'ASBR-2': { protocol: 'OSPF O IA', ad: 110, nextHop: 'Core', reInjectedToEigrp: true },
        Core: { protocol: 'OSPF O', ad: 110, nextHop: 'Origin' }
      };
    }

    const remediationCli = [
      '! Tag-based mutual redistribution loop prevention + AD safeguard (IOS-XE)',
      'route-map EIGRP-TO-OSPF deny 10',
      ' match tag 110',
      'route-map EIGRP-TO-OSPF permit 20',
      ' set tag 90',
      'route-map OSPF-TO-EIGRP deny 10',
      ' match tag 90',
      'route-map OSPF-TO-EIGRP permit 20',
      ' set tag 110',
      'router ospf 1',
      ' distance ospf external 175'
    ].join('\n');

    return {
      scenario,
      useTags,
      useAdFilter,
      primaryAsbrFailed,
      verdict,
      suboptimalRoutingRisk,
      tableStates,
      events,
      remediationCli,
      modelBoundaryNote: 'Simplified 3-node conceptual loop simulator (ASBR-1, ASBR-2, Core) demonstrating AD vs tag interactions; verify exact multi-area/VRF redistribution, summarization, and route-map sequence behavior in an isolated lab.',
      summary: `${verdict} (${scenario}, tags=${useTags}, ad175=${useAdFilter}, primaryFailed=${primaryAsbrFailed})`
    };
  }

  // =========================================================================
  // INTERACTIVE UI & EN / UK / PL LOCALIZATION
  // =========================================================================

  const I18N = {
    en: {
      title: 'Enterprise Routing Engineering Workbench (8 Offline Solvers)',
      desc: 'Deterministic Cisco IOS-XE / RFC-compliant calculators and interactive interview simulators for BGP, OSPF, LPM/FIB, IPv4/IPv6 Subnetting, BFD/FHRP, QoS/MTU, and Mutual Redistribution.',
      disclaimer: 'Not a live router / Simulated calculation & graph solver — verify hardware ASIC limits, NSF/GR behavior, and change windows before production rollout.',
      expandAll: 'Expand All',
      collapseAll: 'Collapse All',
      runBtn: 'Run Solver',
      gradeBtn: 'Grade Challenge',
      correctBadge: 'PASS — Exact Protocol Tiebreaker & Decision Match',
      wrongBadge: 'REVIEW — Re-check Pre-Conditions & Tiebreaker Order',
      notesLabel: 'Personal Routing Design & Cutover Scratchpad (stored locally in browser):',
      jumpNavLabel: 'Routing workbench modules',
      navNames: ['1. BGP Best Path', '2. OSPF SPF & Types', '3. LPM / AD / FIB', '4. Subnet & Summary', '5. OSPF Cost', '6. BFD & FHRP', '7. QoS & Tunnel MTU', '8. Redistribution Loop'],
      panels: [
        '1. BGP Best Path Simulator (Steps 0–13 + 5 Challenges)',
        '2. OSPF SPF Solver & Path-Preference Simulator (5 Challenges)',
        '3. LPM / AD / ECMP / Recursive Forwarding Trainer (5 Challenges)',
        '4. IPv4 / IPv6 Subnetting, Wildcard & Summarization Calculator',
        '5. OSPF Reference-BW & 16-bit Cost Calculator',
        '6. Asymmetric BFD Convergence & FHRP Timer Layering Calculator',
        '7. QoS Serialization / LLQ & Tunnel MTU / MSS Calculator',
        '8. Bidirectional EIGRP <-> OSPF Redistribution Loop Simulator'
      ],
      labels: {
        preset: 'Scenario Preset',
        challenge: 'Interview Challenge',
        chooseAnswer: 'Your Answer',
        path1Lp: 'Path-1 Local Preference',
        path1W: 'Path-1 Weight',
        path1Med: 'Path-1 MED',
        rov: 'Enforce RPKI ROV',
        alwaysMed: 'always-compare-med',
        detMed: 'deterministic-med',
        asIgnore: 'as-path ignore',
        aigp: 'AIGP enabled',
        refBw: 'Ref BW (Mbps)',
        neighborRefBw: 'Neighbor Ref BW (Mbps)',
        linkDown: 'Simulated Link Failure',
        destIp: 'Destination IPv4',
        cidr: 'Single CIDR (IPv4 or IPv6)',
        summaryList: 'IPv4 Summary List (comma/newline)',
        linkBw: 'Link Speed (Mbps)',
        aTx: 'A TX (ms)',
        aRx: 'A RX (ms)',
        aMult: 'A Mult',
        bTx: 'B TX (ms)',
        bRx: 'B RX (ms)',
        bMult: 'B Mult',
        damp: 'Dampening (ms)',
        fhrp: 'FHRP Hold (ms)',
        linkKbps: 'Link Speed (kbps)',
        frameBytes: 'Frame Bytes',
        codec: 'VoIP Codec',
        calls: 'Active Calls',
        tunnelMode: 'Tunnel Mode',
        outerIp: 'Outer IP',
        physMtu: 'Physical MTU',
        redistScenario: 'Redistribution Direction',
        useTags: 'Route-Map Tagging (deny loop)',
        useAd175: 'distance ospf external 175',
        primaryFail: 'Primary ASBR Link Failed',
        valErr: 'Validation error:',
        noneUp: 'None (All Links UP)',
        stepCol: 'Step',
        attrCol: 'Attribute',
        survCol: 'Surviving',
        elimCol: 'Eliminated',
        reasonCol: 'Reason',
        targetCol: 'Target',
        costCol: 'Cost',
        nhCol: 'Next-Hop(s)',
        ecmpCol: 'ECMP Path(s)',
        speedCol: 'Speed',
        rawCostCol: 'Raw Cost',
        iosCostCol: 'IOS 16-bit Cost',
        statusCol: 'Status',
        routerCol: 'Router',
        protoCol: 'Installed Protocol',
        adCol: 'AD',
        bgpPresets: ['Cross-AS MED vs RPKI Invalid', 'RR Originator-ID vs CLUSTER_LIST', 'AIGP Metric vs AS_PATH'],
        ospfPresets: ['1G vs 100G Core Triangle (Area 0)', 'Partitioned Area 0 ABR Topology'],
        ospfDowns: ['None (All Links UP)', 'R1-R3 Direct 1G Down', 'R2-R3 100G Core Down'],
        lpmPresets: ['LPM /24 OSPF vs /16 Static', 'Null0 Summary Blackhole', 'Equal-Metric ECMP Tie', 'Unresolved Recursive BGP NH']
      }
    },
    uk: {
      title: 'Інженерна панель маршрутизації (8 офлайн-симуляторів)',
      desc: 'Детерміновані калькулятори та інтерактивні тренажери за стандартами Cisco IOS-XE і RFC для BGP, OSPF, LPM/FIB, IPv4/IPv6-підмереж, BFD/FHRP, QoS/MTU та редистрибуції.',
      disclaimer: 'Не живий маршрутизатор / Симульований розрахунок і граф-солвер — перед впровадженням у продакшен перевіряйте обмеження ASIC, NSF/GR та вікно змін.',
      expandAll: 'Розгорнути всі',
      collapseAll: 'Згорнути всі',
      runBtn: 'Запустити розрахунок',
      gradeBtn: 'Перевірити відповідь',
      correctBadge: 'ВІРНО — Точний збіг правил вибору маршруту',
      wrongBadge: 'ПЕРЕВІРТЕ — Звірте передумови та порядок вибору',
      notesLabel: 'Особисті нотатки з архітектури маршрутизації (зберігаються локально у браузері):',
      jumpNavLabel: 'Модулі інженерної панелі маршрутизації',
      navNames: ['1. BGP Best Path', '2. OSPF SPF і типи', '3. LPM / AD / FIB', '4. Підмережі та сумаризація', '5. OSPF Cost', '6. BFD і FHRP', '7. QoS і Tunnel MTU', '8. Петля редистрибуції'],
      panels: [
        '1. Симулятор BGP Best Path (Кроки 0–13 + 5 завдань)',
        '2. OSPF SPF-солвер та ієрархія маршрутів (5 завдань)',
        '3. Тренажер LPM / AD / ECMP та рекурсивного просування (5 завдань)',
        '4. Калькулятор IPv4 / IPv6 підмереж, Wildcard і сумаризації',
        '5. Калькулятор OSPF Reference-BW та 16-бітної вартості',
        '6. Калькулятор асиметричного BFD і таймерів FHRP',
        '7. Калькулятор QoS серіалізації / LLQ та Tunnel MTU / MSS',
        '8. Симулятор двосторонньої петлі редистрибуції EIGRP <-> OSPF'
      ],
      labels: {
        preset: 'Сценарій',
        challenge: 'Завдання співбесіди',
        chooseAnswer: 'Ваша відповідь',
        path1Lp: 'Path-1 Local Preference',
        path1W: 'Path-1 Weight',
        path1Med: 'Path-1 MED',
        rov: 'Увімкнути RPKI ROV',
        alwaysMed: 'always-compare-med',
        detMed: 'deterministic-med',
        asIgnore: 'as-path ignore',
        aigp: 'AIGP увімкнено',
        refBw: 'Ref BW (Мбіт/с)',
        neighborRefBw: 'Ref BW сусіда (Мбіт/с)',
        linkDown: 'Імітація падіння лінку',
        destIp: 'IPv4 призначення',
        cidr: 'Окремий CIDR (IPv4 або IPv6)',
        summaryList: 'Список IPv4 для сумаризації',
        linkBw: 'Швидкість лінку (Мбіт/с)',
        aTx: 'A TX (мс)',
        aRx: 'A RX (мс)',
        aMult: 'A Mult',
        bTx: 'B TX (мс)',
        bRx: 'B RX (мс)',
        bMult: 'B Mult',
        damp: 'Dampening (мс)',
        fhrp: 'FHRP Hold (мс)',
        linkKbps: 'Канал (кбіт/с)',
        frameBytes: 'Розмір кадру (B)',
        codec: 'Кодек VoIP',
        calls: 'Активні дзвінки',
        tunnelMode: 'Режим тунелю',
        outerIp: 'Зовнішній IP',
        physMtu: 'Фізичний MTU',
        redistScenario: 'Напрямок редистрибуції',
        useTags: 'Фільтрація за тегами route-map',
        useAd175: 'distance ospf external 175',
        primaryFail: 'Збій основного лінку ASBR',
        valErr: 'Помилка валідації:',
        noneUp: 'Немає (усі лінки UP)',
        stepCol: 'Крок',
        attrCol: 'Атрибут',
        survCol: 'Залишились',
        elimCol: 'Відхилено',
        reasonCol: 'Причина',
        targetCol: 'Вузол',
        costCol: 'Вартість',
        nhCol: 'Next-Hop',
        ecmpCol: 'Шляхи ECMP',
        speedCol: 'Швидкість',
        rawCostCol: 'Точна вартість',
        iosCostCol: '16-біт IOS Cost',
        statusCol: 'Статус',
        routerCol: 'Маршрутизатор',
        protoCol: 'Протокол у RIB',
        adCol: 'AD',
        bgpPresets: ['MED між AS проти RPKI Invalid', 'RR Originator-ID проти CLUSTER_LIST', 'AIGP Metric проти AS_PATH'],
        ospfPresets: ['Трикутник ядра 1G проти 100G (Area 0)', 'Розділена топологія Area 0 ABR'],
        ospfDowns: ['Немає (усі лінки UP)', 'Відмова прямого R1-R3 1G', 'Відмова магістралі R2-R3 100G'],
        lpmPresets: ['LPM /24 OSPF проти /16 Static', 'Чорна діра Null0 Summary', 'Рівний баланс ECMP', 'Недосяжний рекурсивний BGP NH']
      }
    },
    pl: {
      title: 'Inżynierski Warsztat Routingu (8 narzędzi offline)',
      desc: 'Deterministyczne kalkulatory oraz interaktywne symulatory rozmów technicznych zgodne z Cisco IOS-XE i RFC dla BGP, OSPF, LPM/FIB, podsieci IPv4/IPv6, BFD/FHRP, QoS/MTU oraz redystrybucji.',
      disclaimer: 'Nie jest to żywy router / Symulowane obliczenia i solver grafowy — przed wdrożeniem produkcyjnym zweryfikuj limity ASIC, NSF/GR oraz okno zmian.',
      expandAll: 'Rozwiń wszystkie',
      collapseAll: 'Zwiń wszystkie',
      runBtn: 'Uruchom solver',
      gradeBtn: 'Sprawdź odpowiedź',
      correctBadge: 'POPRAWNIE — Dokładne dopasowanie reguły wyboru trasy',
      wrongBadge: 'DO POPRAWY — Sprawdź warunki wstępne i kolejność reguł',
      notesLabel: 'Osobiste notatki architektoniczne (zapisywane lokalnie w przeglądarce):',
      jumpNavLabel: 'Moduły warsztatu routingu',
      navNames: ['1. BGP Best Path', '2. OSPF SPF i typy', '3. LPM / AD / FIB', '4. Podsieci i sumaryzacja', '5. Koszt OSPF', '6. BFD i FHRP', '7. QoS i Tunnel MTU', '8. Pętla redystrybucji'],
      panels: [
        '1. Symulator BGP Best Path (Kroki 0–13 + 5 wyzwań)',
        '2. Solver OSPF SPF i hierarchia tras (5 wyzwań)',
        '3. Trener LPM / AD / ECMP i przekazywania rekursywnego (5 wyzwań)',
        '4. Kalkulator podsieci IPv4 / IPv6, Wildcard i sumaryzacji',
        '5. Kalkulator OSPF Reference-BW i 16-bitowego kosztu',
        '6. Kalkulator asymetrycznego BFD i warstw timerów FHRP',
        '7. Kalkulator serializacji QoS / LLQ oraz Tunnel MTU / MSS',
        '8. Symulator dwustronnej pętli redystrybucji EIGRP <-> OSPF'
      ],
      labels: {
        preset: 'Wariant scenariusza',
        challenge: 'Wyzwanie rekrutacyjne',
        chooseAnswer: 'Twoja odpowiedź',
        path1Lp: 'Path-1 Local Preference',
        path1W: 'Path-1 Weight',
        path1Med: 'Path-1 MED',
        rov: 'Wymuś RPKI ROV',
        alwaysMed: 'always-compare-med',
        detMed: 'deterministic-med',
        asIgnore: 'as-path ignore',
        aigp: 'AIGP włączone',
        refBw: 'Ref BW (Mb/s)',
        neighborRefBw: 'Ref BW sąsiada (Mb/s)',
        linkDown: 'Symulacja awarii łącza',
        destIp: 'Docelowy IPv4',
        cidr: 'Pojedynczy CIDR (IPv4 lub IPv6)',
        summaryList: 'Lista IPv4 do sumaryzacji',
        linkBw: 'Przepustowość łącza (Mb/s)',
        aTx: 'A TX (ms)',
        aRx: 'A RX (ms)',
        aMult: 'A Mult',
        bTx: 'B TX (ms)',
        bRx: 'B RX (ms)',
        bMult: 'B Mult',
        damp: 'Dampening (ms)',
        fhrp: 'FHRP Hold (ms)',
        linkKbps: 'Łącze (kb/s)',
        frameBytes: 'Rozmiar ramki (B)',
        codec: 'Kodek VoIP',
        calls: 'Aktywne połączenia',
        tunnelMode: 'Tryb tunelu',
        outerIp: 'Zewnętrzny IP',
        physMtu: 'Fizyczne MTU',
        redistScenario: 'Kierunek redystrybucji',
        useTags: 'Filtrowanie tagami route-map',
        useAd175: 'distance ospf external 175',
        primaryFail: 'Awaria łącza głównego ASBR',
        valErr: 'Błąd walidacji:',
        noneUp: 'Brak (wszystkie łącza UP)',
        stepCol: 'Krok',
        attrCol: 'Atrybut',
        survCol: 'Pozostałe',
        elimCol: 'Odrzucone',
        reasonCol: 'Powód',
        targetCol: 'Węzeł',
        costCol: 'Koszt',
        nhCol: 'Next-Hop',
        ecmpCol: 'Ścieżki ECMP',
        speedCol: 'Prędkość',
        rawCostCol: 'Koszt wyliczony',
        iosCostCol: 'Koszt 16-bit IOS',
        statusCol: 'Status',
        routerCol: 'Router',
        protoCol: 'Protokół w RIB',
        adCol: 'AD',
        bgpPresets: ['MED między AS vs RPKI Invalid', 'RR Originator-ID vs CLUSTER_LIST', 'Metryka AIGP vs AS_PATH'],
        ospfPresets: ['Trójkąt rdzenia 1G vs 100G (Area 0)', 'Podzielona topologia Area 0 ABR'],
        ospfDowns: ['Brak (wszystkie łącza UP)', 'Awaria bezpośredniego R1-R3 1G', 'Awaria szkieletu R2-R3 100G'],
        lpmPresets: ['LPM /24 OSPF vs /16 Static', 'Czarna dziura Null0 Summary', 'Równokosztowy ECMP', 'Nierozwiązany rekursywny BGP NH']
      }
    }
  };

  function resolveLang(state) {
    const pick = (v) => (v === 'uk' || v === 'pl' || v === 'en' ? v : null);
    if (state && pick(state.lang)) return pick(state.lang);
    if (typeof document !== 'undefined' && document.documentElement && pick(document.documentElement.lang)) {
      return pick(document.documentElement.lang);
    }
    try {
      if (typeof localStorage !== 'undefined' && pick(localStorage.getItem('sne_hub_lang'))) {
        return pick(localStorage.getItem('sne_hub_lang'));
      }
    } catch {
      // Ignore storage access errors in restricted environments
    }
    return 'en';
  }

  function injectScopedStyles() {
    if (typeof document === 'undefined' || document.getElementById('rt-scoped-styles')) return;
    const style = document.createElement('style');
    style.id = 'rt-scoped-styles';
    style.textContent = `
      .rt-root {
        width: 100%;
        max-width: 100%;
        min-width: 0;
        box-sizing: border-box;
      }
      .rt-root :is(article, details) {
        max-width: 100%;
        min-width: 0;
        box-sizing: border-box;
      }
      .academy .rt-nav-strip,
      .rt-nav-strip {
        display: flex;
        flex-wrap: nowrap;
        overflow-x: auto;
        max-width: 100%;
        gap: 0.45rem;
        padding-bottom: 0.4rem;
        margin-top: 0.6rem;
        scrollbar-width: thin;
      }
      .rt-nav-strip button {
        flex: 0 0 auto;
        white-space: nowrap;
        min-block-size: 44px;
      }
      .rt-actions-row {
        display: flex;
        flex-wrap: wrap;
        gap: 0.5rem;
        align-items: center;
        margin: 0.5rem 0;
      }
      .rt-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(min(100%, 165px), 1fr));
        gap: 0.65rem;
        margin: 0.6rem 0;
      }
      .rt-field {
        display: flex;
        flex-direction: column;
        gap: 0.25rem;
        min-width: 0;
      }
      .rt-field label {
        font-size: 0.85rem;
        color: var(--text-secondary, #9bb3c9);
        font-weight: 600;
      }
      .rt-field :is(input, select, textarea) {
        width: 100%;
        min-block-size: 42px;
        box-sizing: border-box;
        margin: 0;
      }
      .rt-checks {
        display: flex;
        flex-wrap: wrap;
        gap: 0.75rem;
        margin: 0.5rem 0;
      }
      .rt-checks label {
        display: inline-flex;
        align-items: center;
        gap: 0.4rem;
        min-block-size: 38px;
        cursor: pointer;
      }
      .rt-table-wrap {
        display: block;
        width: 100%;
        overflow-x: auto;
        max-inline-size: 100%;
        min-width: 0;
        margin: 0.65rem 0;
        border: 1px solid var(--accent-dim, #1a3a5a);
        border-radius: 8px;
        box-sizing: border-box;
      }
      .academy #work .rt-table-wrap table {
        width: 100%;
        border-collapse: collapse;
      }
      .academy #work .rt-table-wrap th,
      .academy #work .rt-table-wrap td {
        min-width: 5.5rem;
        padding: 0.5rem 0.65rem;
        font-size: 0.85rem;
        overflow-wrap: anywhere;
      }
      .rt-verdict-pass {
        display: inline-block;
        padding: 0.25rem 0.65rem;
        border-radius: 6px;
        font-weight: 700;
        color: var(--success, #00cc66);
        border: 1px solid var(--success, #00cc66);
      }
      .rt-verdict-fail {
        display: inline-block;
        padding: 0.25rem 0.65rem;
        border-radius: 6px;
        font-weight: 700;
        color: var(--danger, #ff5566);
        border: 1px solid var(--danger, #ff5566);
      }
      .rt-verdict-warn {
        display: inline-block;
        padding: 0.25rem 0.65rem;
        border-radius: 6px;
        font-weight: 700;
        color: var(--warning, #ffaa00);
        border: 1px solid var(--warning, #ffaa00);
      }
      @media (max-width: 640px) {
        .rt-field :is(input, select, textarea) {
          font-size: max(1rem, 1em);
        }
      }
    `;
    document.head.appendChild(style);
  }

  function renderRoutingTools(work, state, esc = DEFAULT_ESC, note = () => '') {
    if (!work) throw new Error('Target container work is required');
    const safeEsc = typeof esc === 'function' ? esc : DEFAULT_ESC;
    const safeNote = typeof note === 'function' ? note : () => '';
    const lang = resolveLang(state);
    const t = I18N[lang];
    const lb = t.labels;

    injectScopedStyles();

    const panelIds = [
      'rt-bgp-sim',
      'rt-ospf-sim',
      'rt-lpm-trainer',
      'rt-subnet-calc',
      'rt-ospf-cost-calc',
      'rt-bfd-calc',
      'rt-qos-mtu-calc',
      'rt-redist-sim'
    ];

    const bgpPresets = {
      'med-tie': [
        { id: 'ISP-A (iBGP)', weight: 0, localPref: 100, locallyOriginated: false, asPath: '65100 65900', origin: 'i', med: 10, pathType: 'ibgp', igpMetric: 5, routerId: '10.0.0.1', clusterList: [], neighborIp: '10.0.0.1', nextHopReachable: true, rpkiState: 'valid' },
        { id: 'ISP-B (eBGP)', weight: 0, localPref: 100, locallyOriginated: false, asPath: '65200 65900', origin: 'i', med: 200, pathType: 'ebgp', igpMetric: 10, routerId: '10.0.0.2', clusterList: [], neighborIp: '192.0.2.2', nextHopReachable: true, rpkiState: 'valid' },
        { id: 'ISP-C (Invalid RPKI)', weight: 500, localPref: 300, locallyOriginated: false, asPath: '65300', origin: 'i', med: 0, pathType: 'ebgp', igpMetric: 1, routerId: '10.0.0.3', clusterList: [], neighborIp: '192.0.2.3', nextHopReachable: true, rpkiState: 'invalid' }
      ],
      'rr-tie': [
        { id: 'RR-1', weight: 0, localPref: 100, locallyOriginated: false, asPath: '65100', origin: 'i', med: 0, pathType: 'ibgp', igpMetric: 20, originatorId: '10.0.0.20', clusterList: ['10.1.1.1'], neighborIp: '10.1.1.1', nextHopReachable: true, rpkiState: 'valid' },
        { id: 'RR-2', weight: 0, localPref: 100, locallyOriginated: false, asPath: '65100', origin: 'i', med: 0, pathType: 'ibgp', igpMetric: 20, originatorId: '10.0.0.10', clusterList: ['10.2.2.1', '10.2.2.2'], neighborIp: '10.2.2.1', nextHopReachable: true, rpkiState: 'valid' }
      ],
      'aigp-e2e': [
        { id: 'DC-East', weight: 0, localPref: 100, aigp: 40, asPath: '65100 65900', origin: 'i', med: 50, pathType: 'ibgp', igpMetric: 10, routerId: '10.0.0.5', neighborIp: '10.0.0.5', nextHopReachable: true, rpkiState: 'valid' },
        { id: 'DC-West', weight: 0, localPref: 100, aigp: 15, asPath: '65200 65900 65901', origin: 'i', med: 10, pathType: 'ibgp', igpMetric: 25, routerId: '10.0.0.6', neighborIp: '10.0.0.6', nextHopReachable: true, rpkiState: 'valid' }
      ]
    };

    const ospfPresets = {
      'core-triangle': {
        nodes: [{ id: 'R1', area: '0' }, { id: 'R2', area: '0' }, { id: 'R3', area: '0' }, { id: 'R4', area: '0' }],
        links: [
          { id: 'R1-R3', from: 'R1', to: 'R3', bwMbps: 1000, area: '0' },
          { id: 'R1-R2', from: 'R1', to: 'R2', bwMbps: 100000, area: '0' },
          { id: 'R2-R3', from: 'R2', to: 'R3', bwMbps: 100000, area: '0' },
          { id: 'R2-R4', from: 'R2', to: 'R4', bwMbps: 10000, area: '0' },
          { id: 'R3-R4', from: 'R3', to: 'R4', bwMbps: 25000, area: '0' }
        ]
      },
      'area0-split': {
        nodes: [{ id: 'R1', area: '0' }, { id: 'R2', area: '0' }, { id: 'R3', area: '1' }, { id: 'R4', area: '0' }],
        links: [
          { id: 'R1-R2', from: 'R1', to: 'R2', bwMbps: 10000, area: '0' },
          { id: 'R2-R3', from: 'R2', to: 'R3', bwMbps: 10000, area: '1' },
          { id: 'R3-R4', from: 'R3', to: 'R4', bwMbps: 10000, area: '1' }
        ]
      }
    };

    const lpmPresets = {
      'lpm-vs-ad': {
        destIp: '10.50.10.42',
        rib: [
          { id: 'Static-/16', prefix: '10.50.0.0/16', ad: 1, metric: 0, nextHop: '192.0.2.1' },
          { id: 'OSPF-/24', prefix: '10.50.10.0/24', ad: 110, metric: 20, nextHop: '192.0.2.2' },
          { id: 'Default-/0', prefix: '0.0.0.0/0', ad: 1, metric: 0, nextHop: '192.0.2.254' }
        ],
        nh: { '192.0.2.1': true, '192.0.2.2': true, '192.0.2.254': true }
      },
      'null0-trap': {
        destIp: '172.16.250.5',
        rib: [
          { id: 'Default-WAN', prefix: '0.0.0.0/0', ad: 1, metric: 0, nextHop: '192.0.2.1' },
          { id: 'Summary-Null0', prefix: '172.16.0.0/16', ad: 5, metric: 10, nextHop: 'Null0', interface: 'Null0' }
        ],
        nh: { '192.0.2.1': true }
      },
      'ecmp': {
        destIp: '10.10.20.99',
        rib: [
          { id: 'OSPF-A', prefix: '10.10.20.0/24', ad: 110, metric: 20, nextHop: '10.0.0.1' },
          { id: 'OSPF-B', prefix: '10.10.20.0/24', ad: 110, metric: 20, nextHop: '10.0.0.2' },
          { id: 'RIP-1', prefix: '10.10.20.0/24', ad: 120, metric: 1, nextHop: '10.0.0.3' }
        ],
        nh: { '10.0.0.1': true, '10.0.0.2': true, '10.0.0.3': true }
      },
      'unresolved': {
        destIp: '198.51.100.12',
        rib: [
          { id: 'Default-WAN', prefix: '0.0.0.0/0', ad: 1, metric: 0, nextHop: '192.0.2.1' },
          { id: 'BGP-NH-Dead', prefix: '198.51.100.0/24', ad: 200, metric: 0, nextHop: '203.0.113.99' }
        ],
        nh: { '192.0.2.1': true, '203.0.113.99': false }
      }
    };

    work.innerHTML = `<div class="rt-root">
      <article>
        <h2>${safeEsc(t.title)}</h2>
        <p>${safeEsc(t.desc)}</p>
        <p class="callout">${safeEsc(t.disclaimer)}</p>
        <div role="navigation" class="rt-nav-strip" aria-label="${safeEsc(t.jumpNavLabel)}">
          ${panelIds.map((pid, idx) => `<button type="button" class="btn rt-jump-btn" data-rt-target="${pid}">${safeEsc(t.navNames[idx])}</button>`).join('')}
        </div>
        <div class="rt-actions-row">
          <button type="button" class="btn" id="rt-expand-all">${safeEsc(t.expandAll)}</button>
          <button type="button" class="btn" id="rt-collapse-all">${safeEsc(t.collapseAll)}</button>
        </div>
      </article>

      <details open id="rt-bgp-sim">
        <summary><b>${safeEsc(t.panels[0])}</b></summary>
        <div class="rt-grid">
          <div class="rt-field">
            <label for="rt-bgp-preset">${safeEsc(lb.preset)}</label>
            <select id="rt-bgp-preset" name="rt-bgp-preset">
              <option value="med-tie">${safeEsc(lb.bgpPresets[0])}</option>
              <option value="rr-tie">${safeEsc(lb.bgpPresets[1])}</option>
              <option value="aigp-e2e">${safeEsc(lb.bgpPresets[2])}</option>
            </select>
          </div>
          <div class="rt-field">
            <label for="rt-bgp-lp">${safeEsc(lb.path1Lp)}</label>
            <input id="rt-bgp-lp" name="rt-bgp-lp" type="number" min="0" value="100">
          </div>
          <div class="rt-field">
            <label for="rt-bgp-w">${safeEsc(lb.path1W)}</label>
            <input id="rt-bgp-w" name="rt-bgp-w" type="number" min="0" max="65535" value="0">
          </div>
          <div class="rt-field">
            <label for="rt-bgp-med">${safeEsc(lb.path1Med)}</label>
            <input id="rt-bgp-med" name="rt-bgp-med" type="number" min="0" value="10">
          </div>
        </div>
        <div class="rt-checks">
          <label><input type="checkbox" id="rt-bgp-rov" checked> ${safeEsc(lb.rov)}</label>
          <label><input type="checkbox" id="rt-bgp-always-med"> ${safeEsc(lb.alwaysMed)}</label>
          <label><input type="checkbox" id="rt-bgp-det-med" checked> ${safeEsc(lb.detMed)}</label>
          <label><input type="checkbox" id="rt-bgp-as-ignore"> ${safeEsc(lb.asIgnore)}</label>
          <label><input type="checkbox" id="rt-bgp-aigp"> ${safeEsc(lb.aigp)}</label>
        </div>
        <p><button type="button" class="btn" id="rt-bgp-run">${safeEsc(t.runBtn)}</button></p>
        <div id="rt-bgp-out" aria-live="polite"></div>
        <hr>
        <div class="rt-grid">
          <div class="rt-field">
            <label for="rt-bgp-ch-sel">${safeEsc(lb.challenge)}</label>
            <select id="rt-bgp-ch-sel">${BGP_CHALLENGES.map((c) => `<option value="${safeEsc(c.id)}">${safeEsc(c.title[lang] || c.title.en)}</option>`).join('')}</select>
          </div>
          <div class="rt-field">
            <label for="rt-bgp-ch-choice">${safeEsc(lb.chooseAnswer)}</label>
            <select id="rt-bgp-ch-choice"></select>
          </div>
        </div>
        <p id="rt-bgp-ch-prompt"></p>
        <p><button type="button" class="btn" id="rt-bgp-ch-grade">${safeEsc(t.gradeBtn)}</button></p>
        <div id="rt-bgp-ch-res" role="status"></div>
      </details>

      <details open id="rt-ospf-sim">
        <summary><b>${safeEsc(t.panels[1])}</b></summary>
        <div class="rt-grid">
          <div class="rt-field">
            <label for="rt-ospf-preset">${safeEsc(lb.preset)}</label>
            <select id="rt-ospf-preset">
              <option value="core-triangle">${safeEsc(lb.ospfPresets[0])}</option>
              <option value="area0-split">${safeEsc(lb.ospfPresets[1])}</option>
            </select>
          </div>
          <div class="rt-field">
            <label for="rt-ospf-refbw">${safeEsc(lb.refBw)}</label>
            <input id="rt-ospf-refbw" type="number" min="1" value="100">
          </div>
          <div class="rt-field">
            <label for="rt-ospf-down">${safeEsc(lb.linkDown)}</label>
            <select id="rt-ospf-down">
              <option value="none">${safeEsc(lb.ospfDowns[0])}</option>
              <option value="R1-R3">${safeEsc(lb.ospfDowns[1])}</option>
              <option value="R2-R3">${safeEsc(lb.ospfDowns[2])}</option>
            </select>
          </div>
        </div>
        <p><button type="button" class="btn" id="rt-ospf-run">${safeEsc(t.runBtn)}</button></p>
        <div id="rt-ospf-out" aria-live="polite"></div>
        <hr>
        <div class="rt-grid">
          <div class="rt-field">
            <label for="rt-ospf-ch-sel">${safeEsc(lb.challenge)}</label>
            <select id="rt-ospf-ch-sel">${OSPF_CHALLENGES.map((c) => `<option value="${safeEsc(c.id)}">${safeEsc(c.title[lang] || c.title.en)}</option>`).join('')}</select>
          </div>
          <div class="rt-field">
            <label for="rt-ospf-ch-choice">${safeEsc(lb.chooseAnswer)}</label>
            <select id="rt-ospf-ch-choice"></select>
          </div>
        </div>
        <p id="rt-ospf-ch-prompt"></p>
        <p><button type="button" class="btn" id="rt-ospf-ch-grade">${safeEsc(t.gradeBtn)}</button></p>
        <div id="rt-ospf-ch-res" role="status"></div>
      </details>

      <details open id="rt-lpm-trainer">
        <summary><b>${safeEsc(t.panels[2])}</b></summary>
        <div class="rt-grid">
          <div class="rt-field">
            <label for="rt-lpm-preset">${safeEsc(lb.preset)}</label>
            <select id="rt-lpm-preset">
              <option value="lpm-vs-ad">${safeEsc(lb.lpmPresets[0])}</option>
              <option value="null0-trap">${safeEsc(lb.lpmPresets[1])}</option>
              <option value="ecmp">${safeEsc(lb.lpmPresets[2])}</option>
              <option value="unresolved">${safeEsc(lb.lpmPresets[3])}</option>
            </select>
          </div>
          <div class="rt-field">
            <label for="rt-lpm-ip">${safeEsc(lb.destIp)}</label>
            <input id="rt-lpm-ip" type="text" value="10.50.10.42" autocapitalize="none" spellcheck="false">
          </div>
        </div>
        <p><button type="button" class="btn" id="rt-lpm-run">${safeEsc(t.runBtn)}</button></p>
        <div id="rt-lpm-out" aria-live="polite"></div>
        <hr>
        <div class="rt-grid">
          <div class="rt-field">
            <label for="rt-lpm-ch-sel">${safeEsc(lb.challenge)}</label>
            <select id="rt-lpm-ch-sel">${LPM_CHALLENGES.map((c) => `<option value="${safeEsc(c.id)}">${safeEsc(c.title[lang] || c.title.en)}</option>`).join('')}</select>
          </div>
          <div class="rt-field">
            <label for="rt-lpm-ch-choice">${safeEsc(lb.chooseAnswer)}</label>
            <select id="rt-lpm-ch-choice"></select>
          </div>
        </div>
        <p id="rt-lpm-ch-prompt"></p>
        <p><button type="button" class="btn" id="rt-lpm-ch-grade">${safeEsc(t.gradeBtn)}</button></p>
        <div id="rt-lpm-ch-res" role="status"></div>
      </details>

      <details open id="rt-subnet-calc">
        <summary><b>${safeEsc(t.panels[3])}</b></summary>
        <div class="rt-grid">
          <div class="rt-field">
            <label for="rt-sub-cidr">${safeEsc(lb.cidr)}</label>
            <input id="rt-sub-cidr" type="text" value="10.48.20.75/23" autocapitalize="none" spellcheck="false">
          </div>
          <div class="rt-field">
            <label for="rt-sub-sum">${safeEsc(lb.summaryList)}</label>
            <textarea id="rt-sub-sum" rows="2" spellcheck="false">10.10.0.0/24, 10.10.2.0/24</textarea>
          </div>
        </div>
        <p><button type="button" class="btn" id="rt-sub-run">${safeEsc(t.runBtn)}</button></p>
        <pre class="cli-pre" id="rt-sub-out" style="white-space:pre-wrap;overflow-wrap:anywhere"></pre>
      </details>

      <details open id="rt-ospf-cost-calc">
        <summary><b>${safeEsc(t.panels[4])}</b></summary>
        <div class="rt-grid">
          <div class="rt-field">
            <label for="rt-ocost-bw">${safeEsc(lb.linkBw)}</label>
            <input id="rt-ocost-bw" type="number" min="0.001" step="any" value="10000">
          </div>
          <div class="rt-field">
            <label for="rt-ocost-ref">${safeEsc(lb.refBw)}</label>
            <input id="rt-ocost-ref" type="number" min="1" value="100">
          </div>
          <div class="rt-field">
            <label for="rt-ocost-nref">${safeEsc(lb.neighborRefBw)}</label>
            <input id="rt-ocost-nref" type="number" min="1" value="100000">
          </div>
        </div>
        <p><button type="button" class="btn" id="rt-ocost-run">${safeEsc(t.runBtn)}</button></p>
        <div id="rt-ocost-out" aria-live="polite"></div>
      </details>

      <details open id="rt-bfd-calc">
        <summary><b>${safeEsc(t.panels[5])}</b></summary>
        <div class="rt-grid">
          <div class="rt-field"><label for="rt-bfd-atx">${safeEsc(lb.aTx)}</label><input id="rt-bfd-atx" type="number" min="1" value="50"></div>
          <div class="rt-field"><label for="rt-bfd-arx">${safeEsc(lb.aRx)}</label><input id="rt-bfd-arx" type="number" min="1" value="100"></div>
          <div class="rt-field"><label for="rt-bfd-am">${safeEsc(lb.aMult)}</label><input id="rt-bfd-am" type="number" min="1" value="3"></div>
          <div class="rt-field"><label for="rt-bfd-btx">${safeEsc(lb.bTx)}</label><input id="rt-bfd-btx" type="number" min="1" value="30"></div>
          <div class="rt-field"><label for="rt-bfd-brx">${safeEsc(lb.bRx)}</label><input id="rt-bfd-brx" type="number" min="1" value="150"></div>
          <div class="rt-field"><label for="rt-bfd-bm">${safeEsc(lb.bMult)}</label><input id="rt-bfd-bm" type="number" min="1" value="4"></div>
          <div class="rt-field"><label for="rt-bfd-damp">${safeEsc(lb.damp)}</label><input id="rt-bfd-damp" type="number" min="0" value="2000"></div>
          <div class="rt-field"><label for="rt-bfd-fhrp">${safeEsc(lb.fhrp)}</label><input id="rt-bfd-fhrp" type="number" min="1" value="10000"></div>
        </div>
        <p><button type="button" class="btn" id="rt-bfd-run">${safeEsc(t.runBtn)}</button></p>
        <pre class="cli-pre" id="rt-bfd-out" style="white-space:pre-wrap;overflow-wrap:anywhere"></pre>
      </details>

      <details open id="rt-qos-mtu-calc">
        <summary><b>${safeEsc(t.panels[6])}</b></summary>
        <div class="rt-grid">
          <div class="rt-field"><label for="rt-qos-kbps">${safeEsc(lb.linkKbps)}</label><input id="rt-qos-kbps" type="number" min="1" value="1536"></div>
          <div class="rt-field"><label for="rt-qos-bytes">${safeEsc(lb.frameBytes)}</label><input id="rt-qos-bytes" type="number" min="46" value="1500"></div>
          <div class="rt-field">
            <label for="rt-qos-codec">${safeEsc(lb.codec)}</label>
            <select id="rt-qos-codec"><option value="G.711">G.711 (87.2 kbps L2)</option><option value="G.729">G.729 (31.2 kbps L2)</option></select>
          </div>
          <div class="rt-field"><label for="rt-qos-calls">${safeEsc(lb.calls)}</label><input id="rt-qos-calls" type="number" min="0" value="8"></div>
          <div class="rt-field">
            <label for="rt-qos-tun">${safeEsc(lb.tunnelMode)}</label>
            <select id="rt-qos-tun">
              <option value="None">None (0B)</option>
              <option value="GRE">GRE (24B)</option>
              <option value="VXLAN">VXLAN (50B)</option>
              <option value="IPsec-AES-GCM" selected>IPsec-AES-GCM (56B)</option>
              <option value="GRE-over-IPsec">GRE-over-IPsec (76B)</option>
            </select>
          </div>
          <div class="rt-field">
            <label for="rt-qos-ip">${safeEsc(lb.outerIp)}</label>
            <select id="rt-qos-ip"><option value="4" selected>IPv4</option><option value="6">IPv6 (+20B)</option></select>
          </div>
          <div class="rt-field"><label for="rt-qos-mtu">${safeEsc(lb.physMtu)}</label><input id="rt-qos-mtu" type="number" min="576" value="1500"></div>
        </div>
        <p><button type="button" class="btn" id="rt-qos-run">${safeEsc(t.runBtn)}</button></p>
        <pre class="cli-pre" id="rt-qos-out" style="white-space:pre-wrap;overflow-wrap:anywhere"></pre>
      </details>

      <details open id="rt-redist-sim">
        <summary><b>${safeEsc(t.panels[7])}</b></summary>
        <div class="rt-grid">
          <div class="rt-field">
            <label for="rt-red-scen">${safeEsc(lb.redistScenario)}</label>
            <select id="rt-red-scen">
              <option value="eigrp-ext-to-ospf">EIGRP Ext (170) &lt;-&gt; OSPF (110)</option>
              <option value="eigrp-int-to-ospf">EIGRP Int (90) &lt;-&gt; OSPF (110)</option>
              <option value="ospf-to-eigrp">OSPF (110) &lt;-&gt; EIGRP (170)</option>
            </select>
          </div>
        </div>
        <div class="rt-checks">
          <label><input type="checkbox" id="rt-red-tags"> ${safeEsc(lb.useTags)}</label>
          <label><input type="checkbox" id="rt-red-ad"> ${safeEsc(lb.useAd175)}</label>
          <label><input type="checkbox" id="rt-red-fail" checked> ${safeEsc(lb.primaryFail)}</label>
        </div>
        <p><button type="button" class="btn" id="rt-red-run">${safeEsc(t.runBtn)}</button></p>
        <div id="rt-red-out" aria-live="polite"></div>
      </details>

      <article>
        <p><b>${safeEsc(t.notesLabel)}</b></p>
        ${safeNote('routing:lab-notes')}
      </article>
    </div>`;

    const $ = (s) => work.querySelector(s);
    const val = (id) => $('#' + id).value;

    // Navigation & Expand/Collapse controls
    work.querySelectorAll('.rt-jump-btn').forEach((btn) => {
      btn.onclick = () => {
        const panel = $('#' + btn.dataset.rtTarget);
        if (panel) {
          panel.open = true;
          panel.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      };
    });
    $('#rt-expand-all').onclick = () => panelIds.forEach((id) => { const el = $('#' + id); if (el) el.open = true; });
    $('#rt-collapse-all').onclick = () => panelIds.forEach((id) => { const el = $('#' + id); if (el) el.open = false; });

    // 1. BGP Solver + Challenges
    const runBgp = () => {
      try {
        const base = bgpPresets[val('rt-bgp-preset')].map((p, idx) => idx === 0
          ? { ...p, localPref: val('rt-bgp-lp'), weight: val('rt-bgp-w'), med: val('rt-bgp-med') }
          : { ...p });
        const res = compareBgpPaths(base, {
          rovEnforced: $('#rt-bgp-rov').checked,
          alwaysCompareMed: $('#rt-bgp-always-med').checked,
          deterministicMed: $('#rt-bgp-det-med').checked,
          asPathIgnore: $('#rt-bgp-as-ignore').checked,
          aigpEnabled: $('#rt-bgp-aigp').checked
        });
        const badgeCls = res.winner ? 'rt-verdict-pass' : 'rt-verdict-fail';
        const rows = res.traceSteps.map((s) =>
          `<tr><td>${safeEsc(s.step)}</td><td>${safeEsc(s.name)}</td><td>${safeEsc(s.remainingIds.join(', ') || 'None')}</td><td>${safeEsc(s.eliminatedIds.join(', ') || '-')}</td><td>${safeEsc(s.note)}</td></tr>`
        ).join('');
        const ribNote = res.winner
          ? `<p class="${res.ribFailure ? 'rt-verdict-warn' : ''}">${safeEsc(res.advertisementBehavior)}</p>`
          : '';
        $('#rt-bgp-out').innerHTML = `
          <p><span class="${badgeCls}">${safeEsc(res.summary)}</span></p>
          ${ribNote}
          <div class="rt-table-wrap" tabindex="0" role="region" aria-label="BGP decision trace">
            <table><caption>BGP Step 0-13 Decision Trace</caption>
              <thead><tr><th scope="col">${safeEsc(lb.stepCol)}</th><th scope="col">${safeEsc(lb.attrCol)}</th><th scope="col">${safeEsc(lb.survCol)}</th><th scope="col">${safeEsc(lb.elimCol)}</th><th scope="col">${safeEsc(lb.reasonCol)}</th></tr></thead>
              <tbody>${rows}</tbody>
            </table>
          </div>`;
      } catch (err) {
        $('#rt-bgp-out').innerHTML = `<p class="rt-verdict-fail">${safeEsc(lb.valErr)} ${safeEsc(err.message)}</p>`;
      }
    };

    const syncBgpChallenge = () => {
      const ch = BGP_CHALLENGES.find((c) => c.id === val('rt-bgp-ch-sel')) || BGP_CHALLENGES[0];
      $('#rt-bgp-ch-prompt').textContent = ch.prompt[lang] || ch.prompt.en;
      $('#rt-bgp-ch-choice').innerHTML = ch.paths.map((p) => `<option value="${safeEsc(p.id)}">${safeEsc(p.id)}</option>`).join('');
      $('#rt-bgp-ch-res').innerHTML = '';
    };
    $('#rt-bgp-run').onclick = runBgp;
    $('#rt-bgp-ch-sel').onchange = syncBgpChallenge;
    $('#rt-bgp-ch-grade').onclick = () => {
      const g = gradeBgpChallenge(val('rt-bgp-ch-sel'), val('rt-bgp-ch-choice'));
      $('#rt-bgp-ch-res').innerHTML = `<p><span class="${g.passed ? 'rt-verdict-pass' : 'rt-verdict-fail'}">${safeEsc(g.passed ? t.correctBadge : t.wrongBadge)}</span></p><p>${safeEsc(g.explanation[lang] || g.explanation.en)}</p>`;
    };

    // 2. OSPF Solver + Challenges
    const runOspf = () => {
      try {
        const topo = ospfPresets[val('rt-ospf-preset')];
        const down = val('rt-ospf-down');
        const res = solveOspfTopology(topo.nodes, topo.links, 'R1', {
          refBwMbps: val('rt-ospf-refbw'),
          disabledLinks: down === 'none' ? [] : [down]
        });
        const rows = Object.keys(res.distances).map((k) =>
          `<tr><th scope="row">${safeEsc(k)}</th><td>${Number.isFinite(res.distances[k]) ? safeEsc(res.distances[k]) : 'UNREACHABLE'}</td><td>${safeEsc(res.nextHops[k].join(', ') || '-')}</td><td>${safeEsc(res.ecmpPaths[k].map((p) => p.join(' -> ')).join(' | ') || '-')}</td></tr>`
        ).join('');
        const warnHtml = res.warnings.length
          ? `<ul>${res.warnings.map((w) => `<li><span class="rt-verdict-warn">${safeEsc(w)}</span></li>`).join('')}</ul>`
          : '';
        $('#rt-ospf-out').innerHTML = `
          ${warnHtml}
          <div class="rt-table-wrap" tabindex="0" role="region" aria-label="OSPF SPF results">
            <table><caption>OSPF Dijkstra SPF (R1, refBw=${safeEsc(res.refBwMbps)} Mbps)</caption>
              <thead><tr><th scope="col">${safeEsc(lb.targetCol)}</th><th scope="col">${safeEsc(lb.costCol)}</th><th scope="col">${safeEsc(lb.nhCol)}</th><th scope="col">${safeEsc(lb.ecmpCol)}</th></tr></thead>
              <tbody>${rows}</tbody>
            </table>
          </div>`;
      } catch (err) {
        $('#rt-ospf-out').innerHTML = `<p class="rt-verdict-fail">${safeEsc(lb.valErr)} ${safeEsc(err.message)}</p>`;
      }
    };

    const syncOspfChallenge = () => {
      const ch = OSPF_CHALLENGES.find((c) => c.id === val('rt-ospf-ch-sel')) || OSPF_CHALLENGES[0];
      $('#rt-ospf-ch-prompt').textContent = ch.prompt[lang] || ch.prompt.en;
      $('#rt-ospf-ch-choice').innerHTML = ch.candidates.map((c) => `<option value="${safeEsc(c.id)}">${safeEsc(c.id)}</option>`).join('');
      $('#rt-ospf-ch-res').innerHTML = '';
    };
    $('#rt-ospf-run').onclick = runOspf;
    $('#rt-ospf-ch-sel').onchange = syncOspfChallenge;
    $('#rt-ospf-ch-grade').onclick = () => {
      const g = gradeOspfChallenge(val('rt-ospf-ch-sel'), val('rt-ospf-ch-choice'));
      $('#rt-ospf-ch-res').innerHTML = `<p><span class="${g.passed ? 'rt-verdict-pass' : 'rt-verdict-fail'}">${safeEsc(g.passed ? t.correctBadge : t.wrongBadge)}</span></p><p>${safeEsc(g.explanation[lang] || g.explanation.en)}</p>`;
    };

    // 3. LPM Solver + Challenges
    const syncLpmPreset = () => {
      const p = lpmPresets[val('rt-lpm-preset')];
      if (p) $('#rt-lpm-ip').value = p.destIp;
    };
    const runLpm = () => {
      try {
        const p = lpmPresets[val('rt-lpm-preset')];
        const res = resolvePacketLookup(p.rib, p.nh, val('rt-lpm-ip'));
        const badgeCls = (res.forwardingAction === 'FORWARD' || res.forwardingAction === 'ECMP_FORWARD')
          ? 'rt-verdict-pass'
          : (res.forwardingAction === 'DROP_NULL0' ? 'rt-verdict-warn' : 'rt-verdict-fail');
        $('#rt-lpm-out').innerHTML = `
          <p><span class="${badgeCls}">${safeEsc(res.forwardingAction)} | Matched: ${safeEsc(res.matchedPrefix || 'NONE')} (AD=${safeEsc(res.bestAd ?? '-')}, Metric=${safeEsc(res.bestMetric ?? '-')})</span></p>
          <pre class="cli-pre" style="white-space:pre-wrap;overflow-wrap:anywhere">${safeEsc(JSON.stringify({ ecmpPaths: res.ecmpPaths, recursiveChain: res.recursiveChain, traceSteps: res.traceSteps }, null, 2))}</pre>`;
      } catch (err) {
        $('#rt-lpm-out').innerHTML = `<p class="rt-verdict-fail">${safeEsc(lb.valErr)} ${safeEsc(err.message)}</p>`;
      }
    };
    const syncLpmChallenge = () => {
      const ch = LPM_CHALLENGES.find((c) => c.id === val('rt-lpm-ch-sel')) || LPM_CHALLENGES[0];
      $('#rt-lpm-ch-prompt').textContent = ch.prompt[lang] || ch.prompt.en;
      $('#rt-lpm-ch-choice').innerHTML = ch.options.map((o) => `<option value="${safeEsc(o)}">${safeEsc(o)}</option>`).join('');
      $('#rt-lpm-ch-res').innerHTML = '';
    };
    $('#rt-lpm-preset').onchange = () => { syncLpmPreset(); runLpm(); };
    $('#rt-lpm-run').onclick = runLpm;
    $('#rt-lpm-ch-sel').onchange = syncLpmChallenge;
    $('#rt-lpm-ch-grade').onclick = () => {
      const g = gradeLpmChallenge(val('rt-lpm-ch-sel'), val('rt-lpm-ch-choice'));
      $('#rt-lpm-ch-res').innerHTML = `<p><span class="${g.passed ? 'rt-verdict-pass' : 'rt-verdict-fail'}">${safeEsc(g.passed ? t.correctBadge : t.wrongBadge)}</span></p><p>${safeEsc(g.explanation[lang] || g.explanation.en)}</p>`;
    };

    // 4. Subnet & Summary
    const runSub = () => {
      try {
        const res = calcSubnetAndSummary({ cidr: val('rt-sub-cidr'), prefixes: val('rt-sub-sum') });
        $('#rt-sub-out').textContent = JSON.stringify(res, null, 2);
      } catch (err) {
        $('#rt-sub-out').textContent = `${lb.valErr} ${err.message}`;
      }
    };
    $('#rt-sub-run').onclick = runSub;

    // 5. OSPF Cost
    const runOspfCost = () => {
      try {
        const res = calcOspfCost({
          bandwidthMbps: val('rt-ocost-bw'),
          refBwMbps: val('rt-ocost-ref'),
          neighborRefBwMbps: val('rt-ocost-nref')
        });
        const warnHtml = res.warnings.map((w) => `<li><span class="rt-verdict-warn">${safeEsc(w)}</span></li>`).join('');
        const rows = res.tierComparison.map((r) =>
          `<tr><td>${safeEsc(r.bandwidthMbps)} Mbps</td><td>${safeEsc(r.cost)}</td><td>${safeEsc(r.effectiveIosCost)}</td><td>${r.saturated ? 'SATURATED' : 'OK'}</td></tr>`
        ).join('');
        $('#rt-ocost-out').innerHTML = `
          <p><b>Cost: ${safeEsc(res.cost)}</b> (IOS Effective: ${safeEsc(res.effectiveIosCost)}${res.neighborCost !== null ? `, Neighbor Cost: ${safeEsc(res.neighborCost)}` : ''})</p>
          ${warnHtml ? `<ul>${warnHtml}</ul>` : ''}
          <div class="rt-table-wrap" tabindex="0" role="region" aria-label="OSPF reference bandwidth comparison">
            <table><caption>OSPF Speed Tier Costs (refBw=${safeEsc(res.refBwMbps)} Mbps)</caption>
              <thead><tr><th scope="col">${safeEsc(lb.speedCol)}</th><th scope="col">${safeEsc(lb.rawCostCol)}</th><th scope="col">${safeEsc(lb.iosCostCol)}</th><th scope="col">${safeEsc(lb.statusCol)}</th></tr></thead>
              <tbody>${rows}</tbody>
            </table>
          </div>`;
      } catch (err) {
        $('#rt-ocost-out').innerHTML = `<p class="rt-verdict-fail">${safeEsc(lb.valErr)} ${safeEsc(err.message)}</p>`;
      }
    };
    $('#rt-ocost-run').onclick = runOspfCost;

    // 6. BFD & FHRP
    const runBfd = () => {
      try {
        const res = calcBfdConvergence({
          aTxMs: val('rt-bfd-atx'), aRxMs: val('rt-bfd-arx'), aMult: val('rt-bfd-am'),
          bTxMs: val('rt-bfd-btx'), bRxMs: val('rt-bfd-brx'), bMult: val('rt-bfd-bm'),
          dampThresholdMs: val('rt-bfd-damp'), fhrpHoldMs: val('rt-bfd-fhrp')
        });
        $('#rt-bfd-out').textContent = JSON.stringify(res, null, 2);
      } catch (err) {
        $('#rt-bfd-out').textContent = `${lb.valErr} ${err.message}`;
      }
    };
    $('#rt-bfd-run').onclick = runBfd;

    // 7. QoS & Tunnel MTU
    const runQos = () => {
      try {
        const res = calcQoSAndMtu({
          linkKbps: val('rt-qos-kbps'), frameBytes: val('rt-qos-bytes'),
          codec: val('rt-qos-codec'), calls: val('rt-qos-calls'),
          tunnelMode: val('rt-qos-tun'), outerIpVersion: val('rt-qos-ip'),
          physicalMtu: val('rt-qos-mtu')
        });
        $('#rt-qos-out').textContent = JSON.stringify(res, null, 2);
      } catch (err) {
        $('#rt-qos-out').textContent = `${lb.valErr} ${err.message}`;
      }
    };
    $('#rt-qos-run').onclick = runQos;

    // 8. Redistribution Loop Simulator
    const runRedist = () => {
      try {
        const res = simulateRedistribution({
          scenario: val('rt-red-scen'),
          useTags: $('#rt-red-tags').checked,
          useAdFilter: $('#rt-red-ad').checked,
          primaryAsbrFailed: $('#rt-red-fail').checked
        });
        const badgeCls = res.verdict === 'LOOP DETECTED' ? 'rt-verdict-fail' : 'rt-verdict-pass';
        const rows = Object.entries(res.tableStates).map(([node, st]) =>
          `<tr><th scope="row">${safeEsc(node)}</th><td>${safeEsc(st.protocol)}</td><td>${safeEsc(st.ad)}</td><td>${safeEsc(st.nextHop)}</td></tr>`
        ).join('');
        $('#rt-red-out').innerHTML = `
          <p><span class="${badgeCls}">${safeEsc(res.verdict)}</span>${res.suboptimalRoutingRisk ? ' <span class="rt-verdict-warn">SUBOPTIMAL PATH (AD 110 &lt; 170)</span>' : ''}</p>
          <ul>${res.events.map((ev) => `<li>${safeEsc(ev)}</li>`).join('')}</ul>
          <div class="rt-table-wrap" tabindex="0" role="region" aria-label="Redistribution RIB states">
            <table><caption>ASBR &amp; Core RIB State (10.99.0.0/24)</caption>
              <thead><tr><th scope="col">${safeEsc(lb.routerCol)}</th><th scope="col">${safeEsc(lb.protoCol)}</th><th scope="col">${safeEsc(lb.adCol)}</th><th scope="col">${safeEsc(lb.nhCol)}</th></tr></thead>
              <tbody>${rows}</tbody>
            </table>
          </div>
          <pre class="cli-pre" style="white-space:pre-wrap;overflow-wrap:anywhere">${safeEsc(res.remediationCli)}</pre>`;
      } catch (err) {
        $('#rt-red-out').innerHTML = `<p class="rt-verdict-fail">${safeEsc(lb.valErr)} ${safeEsc(err.message)}</p>`;
      }
    };
    $('#rt-red-run').onclick = runRedist;

    // Initial deterministic runs
    runBgp(); syncBgpChallenge();
    runOspf(); syncOspfChallenge();
    syncLpmPreset(); runLpm(); syncLpmChallenge();
    runSub(); runOspfCost(); runBfd(); runQos(); runRedist();
  }

  const exported = {
    BGP_CHALLENGES,
    OSPF_CHALLENGES,
    LPM_CHALLENGES,
    CODEC_PROFILES,
    TUNNEL_OVERHEADS_V4,
    compareBgpPaths,
    gradeBgpChallenge,
    solveOspfTopology,
    evaluateOspfRoutes,
    gradeOspfChallenge,
    resolvePacketLookup,
    gradeLpmChallenge,
    calcSubnetAndSummary,
    calcOspfCost,
    calcBfdConvergence,
    calcQoSAndMtu,
    simulateRedistribution,
    renderRoutingTools
  };

  if (typeof module === 'object' && module.exports) {
    module.exports = exported;
  }
  if (root && typeof root === 'object') {
    root.ROUTING_TOOLS = exported;
    root.renderRoutingTools = renderRoutingTools;
  }
})(typeof window !== 'undefined' ? window : globalThis);
