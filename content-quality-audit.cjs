#!/usr/bin/env node
'use strict';

const fs = require('node:fs');
const path = require('node:path');

const ROOT = __dirname;

const GENERIC_REF_DOMAINS = new Set([
  'https://docs.paloaltonetworks.com/',
  'https://docs.fortinet.com/',
  'https://www.cisco.com/',
  'https://www.arubanetworks.com/',
  'https://www.juniper.net/',
  'https://www.arista.com/',
  'https://docs.cilium.io/',
  'https://cabforum.org/',
  'https://docs.netskope.com/',
  'https://docs.infoblox.com/',
  'https://docs.infoblox.com/space/nios90',
  'https://docs.bluecatnetworks.com/',
  'https://docs.bluecatnetworks.com/r/en-US/Address-Manager-Administration-Guide/',
  'https://help.zscaler.com/',
  'https://techdocs.f5.com/',
  'https://learn.microsoft.com/',
]);

const OVERCLAIM_RULES = [
  { id: 'ZERO_PACKET_LOSS', re: /\bzero\s+packet\s+loss\b/i, severity: 'potentialInconsistencies', exemptRe: /\bnot\b.*\bzero\s+packet\s+loss\b|\bno\s+guarantee.*\bzero\s+packet\s+loss\b|\bnever\b.*\bzero\s+packet\s+loss\b|\b(does|doesn['’]t)\b.*\bzero\s+packet\s+loss\b/i },
  { id: 'ZERO_DOWNTIME', re: /\bzero\s+downtime\b|\bzero\s+traffic\s+drop\b/i, severity: 'manualReviewRequired', exemptRe: /\bnot\b.*\bzero\b|\bno\b.*\bzero\s+downtime\b|\bwithout\s+zero\s+downtime\b/i },
  { id: 'GUARANTEED_CLAIM', re: /\bguaranteed\s+(to|zero|uptime|delivery|failover|hitless)\b|\bguarantees\s+(zero|instant|100%)\b/i, severity: 'potentialInconsistencies', exemptRe: /\bnot\b|\bnever\b|\bno\s+guarante/i },
  { id: 'ALL_PLATFORMS', re: /\b(all\s+platforms|every\s+platform|all\s+models)\s+(support|behave|work|use)\b/i, severity: 'manualReviewRequired', exemptRe: /\bnot\s+all\b/i },
  { id: 'PROVES_HEALTHY', re: /\bproves\s+(the\s+)?network\s+is\s+healthy\b/i, severity: 'potentialInconsistencies' },
  { id: 'AUTO_RESOLVES', re: /\bautomatically\s+resolves\s+(all|any|the\s+outage)\b/i, severity: 'manualReviewRequired' },
  { id: 'IMPOSSIBLE_CLAIM', re: /\b(impossible\s+to\s+(fail|loop|drop|break))\b/i, severity: 'potentialInconsistencies', exemptRe: /\bvirtually\s+impossible\b/i },
  { id: 'ALWAYS_NEVER_ABS', re: /\b(always\s+guarantees|never\s+drops\s+a\s+packet|never\s+fails)\b/i, severity: 'potentialInconsistencies' },
  { id: 'TACACS_FULL_ENCRYPTION_MYTH', re: /\btacacs\+?\b[^.?!]{0,80}\b(?:encrypts|ciphers)\s+(?:the\s+)?entire\s+(?:packet|payload|body)\b/i, severity: 'potentialInconsistencies', exemptRe: /\bobfuscation\b|\bnot\s+(?:true\s+)?(?:encryption|cryptographic)\b|\b12-byte\b|\bheader\b/i },
  { id: 'TACACS_KEYSTROKE_MYTH', re: /\b(?:tcp|tacacs\+?)\b[^.?!]{0,80}\bper\s+(?:single\s+)?(?:cli\s+)?keystroke\b/i, severity: 'potentialInconsistencies', exemptRe: /\bnot\b.*\bkeystroke\b|\bsubmitted\b/i },
  { id: 'RADIUS_PASSWORD_ONLY_MYTH', re: /\bradius\s+(?:only\s+encrypts|encrypts\s+only)\s+(?:the\s+)?password\b/i, severity: 'potentialInconsistencies', exemptRe: /\btunnel-password\b|\battr(?:ibute)?\s*69\b|\bmd5\b/i },
  { id: 'CREDENTIAL_GUARD_BLANKET_BREAK', re: /\bcredential\s+guard\b[^.?!]{0,90}\b(?:breaks\s+completely|completely\s+(?:stops|breaks)\s+(?:working|all))\b/i, severity: 'potentialInconsistencies', exemptRe: /\bsso\b|\bcached\b|\bsaved\b/i },
];

const RFC_LIFECYCLE_RULES = [
  {
    code: 'RFC_LIFECYCLE_OBSOLETED',
    re: /\bRFC\s*7170\b/i,
    contextOkRe: /\bRFC\s*9930\b|\bhistorical\b|\blegacy\b|\bobsolete[sd]?\b|\bsuperseded\b/i,
    detail: 'Cites RFC 7170 without noting it was obsoleted in Feb 2026 by RFC 9930 (or marking it historical/vendor baseline).',
  },
  {
    code: 'RFC_LIFECYCLE_SUPERSEDED',
    re: /\bRFC\s*4851\b/i,
    contextOkRe: /\bdeprecated\b|\blegacy\b|\bhistorical\b|\bsuperseded\b|\breplaced\b|\bTEAP\b|\bRFC\s*9930\b|\bRFC\s*7170\b/i,
    detail: 'Cites EAP-FAST (RFC 4851) without noting legacy/superseded context relative to TEAP.',
  },
  {
    code: 'RFC_LIFECYCLE_SECURITY_CAVEAT',
    re: /\bRFC\s*8907\b/i,
    contextOkRe: /\bobfuscat\w*\b|\bcleartext\b|\bunencrypted\b|\bmd5\b|\bRFC\s*9887\b|\btls\s*1\.3\b/i,
    detail: 'Cites TACACS+ RFC 8907 without security caveats (12-byte cleartext header, MD5 XOR obfuscation, or RFC 9887 TLS 1.3).',
  },
];

const CYRILLIC_RE = /[\u0400-\u04FF]/;

const STATIC_LIMITATIONS = [
  'Live vendor CLI semantic compilation and hardware ASIC/version-specific command availability (must be verified on target OS/lab or official docs).',
  'Authentic prose accuracy when statements are technically flawed without trigger phrases (addressed by manual sampling & independent review).',
  'Semantic cross-device routing/ACL/NAT reachability, return-path symmetry, and subtle logic flaws that parse syntactically clean without failing static rules.',
  'Interactive web-portal UI/JS-SPA documentation accuracy where automated HTTP checks only verify 200 shell or login redirects.',
  'Runtime Linux kernel namespace, Containerlab FRR/cEOS, eBPF dataplane, and physical transceiver/PoE behavior (requires Linux/hardware labs).',
];

function ipToInt(ip) {
  const parts = ip.split('.').map(Number);
  if (parts.length !== 4 || parts.some(n => !Number.isInteger(n) || n < 0 || n > 255)) return null;
  return (((parts[0] << 24) >>> 0) + (parts[1] << 16) + (parts[2] << 8) + parts[3]) >>> 0;
}

function maskFromPrefix(p) {
  return p === 0 ? 0 : (0xffffffff << (32 - p)) >>> 0;
}

function auditCurriculum(input = {}) {
  const vendors = input.vendors || [];
  const roadmap = input.roadmap || { phases: [] };
  const i18n = input.i18n || { uk: { vendors: {} }, pl: { vendors: {} } };
  const tshootSims = input.tshootSims !== undefined ? input.tshootSims : [];
  const desktopMdPath = input.desktopMdPath !== undefined ? input.desktopMdPath : null;
  const writeReports = Boolean(input.writeReports);

  const findings = {
    confirmedErrors: [],
    potentialInconsistencies: [],
    manualReviewRequired: [],
    missingInformation: [],
    informationalWarnings: [],
  };

  function addFinding(bucket, code, location, detail, snippet = '') {
    findings[bucket].push({
      code,
      location,
      detail,
      ...(snippet ? { snippet: String(snippet).slice(0, 180) } : {}),
    });
  }

  const allTopics = [];
  const topicMap = new Map();
  const routeSet = new Set();
  const seenPrompts = new Map();
  const seenAnswers = new Map();
  const seenSymptoms = new Map();
  const seenOverviews = new Map();
  const seenTopicIds = new Map();

  for (const v of vendors) {
    for (const c of v.categories || []) {
      if (!String(c.name || '').trim()) {
        addFinding('confirmedErrors', 'MISSING_CATEGORY_NAME', `${v.id}/${c.id}`, 'Category object is missing a non-empty .name property.');
      }
      for (const s of c.subcategories || []) {
        if (!String(s.name || '').trim()) {
          addFinding('confirmedErrors', 'MISSING_SUBCATEGORY_NAME', `${v.id}/${c.id}/${s.id}`, 'Subcategory object is missing a non-empty .name property.');
        }
        for (const t of s.topics || []) {
          const key = `${v.id}/${t.id}`;
          const loc = `${v.id}/${c.id}/${s.id}/${t.id}`;
          if (seenTopicIds.has(key)) {
            addFinding('confirmedErrors', 'DUPLICATE_TOPIC_ID', loc, `Duplicate topic ID "${key}" also defined at ${seenTopicIds.get(key)}.`);
          } else {
            seenTopicIds.set(key, loc);
          }
          allTopics.push({ v, c, s, t, key, loc });
          topicMap.set(key, { v, c, s, t });
          routeSet.add(loc);
        }
      }
    }
  }

  for (const { v, s, t, key, loc } of allTopics) {
    // 1. Overview completeness & uniqueness
    if (!t.overview || t.overview.trim().length < 60) {
      addFinding('confirmedErrors', 'EMPTY_OR_THIN_OVERVIEW', loc, 'Topic overview is missing or under 60 chars.');
    } else {
      const ovNorm = t.overview.trim().toLowerCase().slice(0, 160);
      if (seenOverviews.has(ovNorm)) {
        addFinding('potentialInconsistencies', 'NEAR_DUPLICATE_OVERVIEW', loc, `Overview prefix duplicates ${seenOverviews.get(ovNorm)}`);
      } else {
        seenOverviews.set(ovNorm, key);
      }
    }

    // 2. Design brief & keyConcepts
    if (!t.designBrief || t.designBrief.trim().length < 20) {
      addFinding('missingInformation', 'MISSING_DESIGN_BRIEF', loc, 'Topic has no structured designBrief.');
    }
    if (!Array.isArray(t.keyConcepts) || t.keyConcepts.length < 2) {
      addFinding('missingInformation', 'THIN_KEY_CONCEPTS', loc, `Only ${(t.keyConcepts || []).length} keyConcepts entries.`);
    }

    // 3. Architecture details, preconditions/risks, rollback
    const archTexts = (t.architectureDetails || []).map((x) => (typeof x === 'string' ? x : x?.detail || ''));
    const combinedArch = archTexts.join(' ').toLowerCase();
    if (archTexts.length === 0) {
      addFinding('missingInformation', 'MISSING_ARCH_DETAILS', loc, 'Topic lacks architectureDetails.');
    } else {
      const hasRiskOrPrereq = /(precondition|prerequisite|risk|warning|caveat|limitation|avoid|never\s|caution|impact)/.test(combinedArch);
      const hasRollback = /(rollback|revert|backout|restore|undo|commit confirmed|rollback\s+0|no\s+)/.test(combinedArch + ' ' + JSON.stringify(t.cliConfigs || []).toLowerCase() + ' ' + JSON.stringify(t.labExercise || {}).toLowerCase());
      if (!hasRiskOrPrereq) {
        addFinding('informationalWarnings', 'MISSING_RISK_OR_PREREQ', loc, 'No explicit preconditions or operational risk warning detected in architectureDetails.');
      }
      if ((t.cliConfigs || []).length > 0 && !hasRollback) {
        addFinding('informationalWarnings', 'MISSING_ROLLBACK_NOTE', loc, 'Configuration examples lack explicit rollback guidance.');
      }
    }

    // 4. Lab prerequisites / structure check
    if (!t.labExercise || !t.labExercise.title || !Array.isArray(t.labExercise.objectives) || !t.labExercise.objectives.length || !Array.isArray(t.labExercise.steps) || !t.labExercise.steps.length) {
      addFinding('missingInformation', 'MISSING_LAB_PREREQUISITES', loc, 'Topic lacks structured labExercise title, objectives, or execution steps.');
    } else {
      const labBlob = JSON.stringify(t.labExercise).toLowerCase() + ' ' + JSON.stringify(t.cliConfigs || []).toLowerCase();
      const needsLinuxOrClab = /(\.clab\.yml|containerlab|ip netns add|tc qdisc|link\.sh)/.test(labBlob);
      const mentionsPrereq = /(prerequisite|prereq|precondition|requires\s+(?:linux|docker|root|sudo|kernel|vm)|sudo\b|root\s+privileg|docker\b|ubuntu|debian|virtual\s+machine|isolated\s+vm|sandbox)/.test(labBlob + ' ' + combinedArch);
      if (needsLinuxOrClab && !mentionsPrereq) {
        addFinding('informationalWarnings', 'MISSING_LAB_PREREQUISITES', loc, 'Lab references Containerlab/Linux namespace runtime without stating environment prerequisites.');
      }
    }

    // 5. CLI blocks: platform/version, NAT/Port/VLAN/IP/CIDR/ASN sanity
    for (let idx = 0; idx < (t.cliConfigs || []).length; idx++) {
      const b = t.cliConfigs[idx];
      const plat = b.platform || '';
      const code = b.code || '';
      const bTitle = (b.title || '').toLowerCase();
      const bCode = code.toLowerCase();

      if (!plat || plat.trim().length < 3) {
        addFinding('missingInformation', 'MISSING_CLI_PLATFORM', `${loc}#cli[${idx}]`, `CLI block "${b.title}" lacks platform/version context.`);
      } else {
        if (!/\d|ios|junos|pan-os|fortios|eos|aruba|linux|k8s|cilium|aws|azure|f5|tmsh|gaia|zscaler|infoblox|cloudflare|openssl|python|ansible|terraform|voss|exos/i.test(plat)) {
          addFinding('informationalWarnings', 'VAGUE_CLI_PLATFORM', `${loc}#cli[${idx}]`, `Platform "${plat}" lacks clear OS/tool identifier.`);
        }
        if (!/\d|v\d|r8|tm|multi-vendor|cross-vendor|rfc|linux|python|containerlab/i.test(plat)) {
          addFinding('informationalWarnings', 'MISSING_PLATFORM_VERSION', `${loc}#cli[${idx}]`, `Platform "${plat}" omits explicit OS/software version.`);
        }
      }

      // DNAT & Static NAT config completeness
      if ((bTitle.includes('dest nat') || bTitle.includes('destination nat') || bTitle.includes('dnat')) && /srx|junos/i.test(plat)) {
        if (!bCode.includes('nat destination')) {
          addFinding('confirmedErrors', 'TITLE_CODE_MISMATCH_DNAT', `${loc}#cli[${idx}]`, `Title "${b.title}" mentions Destination NAT but Junos snippet lacks "nat destination".`);
        }
      }
      if (bTitle.includes('static 1:1') && /srx|junos/i.test(plat) && !bCode.includes('nat static')) {
        addFinding('confirmedErrors', 'TITLE_CODE_MISMATCH_STATIC_NAT', `${loc}#cli[${idx}]`, `Title "${b.title}" mentions Static NAT but Junos snippet lacks "nat static".`);
      }
      if ((bTitle.includes('destination nat') || bTitle.includes('dnat')) && /pan-os|palo alto/i.test(plat) && !/destination-translation|nat.*rules/i.test(bCode)) {
        addFinding('potentialInconsistencies', 'INCOMPLETE_NAT_CONFIG', `${loc}#cli[${idx}]`, `PAN-OS DNAT block "${b.title}" lacks destination-translation/NAT rule statement.`);
      }
      if (/\bcilium\.io\/v2alpha1\b/.test(bCode) && /CiliumBGP(ClusterConfig|PeerConfig|Advertisement)/.test(code) && !/v2alpha1.*1\.16|Cilium 1\.16/i.test(plat + ' ' + code)) {
        addFinding('manualReviewRequired', 'CILIUM_V2ALPHA1_CHECK', `${loc}#cli[${idx}]`, 'Cilium BGP CRD uses v2alpha1 without clarifying 1.16 vs 1.17+ cilium.io/v2 GA compatibility.');
      }

      // Mismatched destination port in arrow notation (e.g. :443 -> 172.16.50.10:8443 vs code using another port without 8443)
      const portMapMatch = `${b.title || ''} ${t.overview || ''}`.match(/(?:\d{1,3}\.){3}\d{1,3}:(\d{2,5})\s*[-=]+>\s*(?:\d{1,3}\.){3}\d{1,3}:(\d{2,5})/);
      if (portMapMatch && /(nat|forward|vip|virtual)/i.test(bTitle + ' ' + bCode)) {
        const [, extPort, intPort] = portMapMatch;
        if (extPort !== intPort && !new RegExp(`\\b${intPort}\\b`).test(bCode)) {
          addFinding('confirmedErrors', 'PORT_TRANSLATION_MISMATCH', `${loc}#cli[${idx}]`, `Expected translated port ${intPort} from "${portMapMatch[0]}" is absent in CLI block "${b.title}".`);
        }
      }

      // Invalid CIDR detection (IPv4 octets > 255 or prefix > 32), while correctly recognizing dotted masks (/255.255.255.x) and Junos flowd IP/port;proto session lines
      for (const m of code.matchAll(/\b(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})\/(\d{1,5})(\.\d{1,3}\.\d{1,3}\.\d{1,3})?(?=[^\d.]|$)/g)) {
        const octs = [Number(m[1]), Number(m[2]), Number(m[3]), Number(m[4])];
        if (octs.some(o => o > 255)) {
          addFinding('confirmedErrors', 'INVALID_CIDR', `${loc}#cli[${idx}]`, `Invalid IPv4 address octets in "${m[0]}".`, m[0]);
          continue;
        }
        if (m[6]) {
          // Dotted mask syntax e.g. FortiOS 10.31.0.8/255.255.255.255
          const maskStr = `${m[5]}${m[6]}`;
          const mInt = ipToInt(maskStr);
          const validContig = mInt !== null && (mInt === 0 || (((~mInt + 1) >>> 0) & (~mInt >>> 0)) === 0);
          if (!validContig) {
            addFinding('confirmedErrors', 'INVALID_CIDR', `${loc}#cli[${idx}]`, `Invalid IPv4 dotted netmask "${m[0]}".`, m[0]);
          }
          continue;
        }
        const lineStart = code.lastIndexOf('\n', m.index) + 1;
        const lineEnd = code.indexOf('\n', m.index);
        const line = code.slice(lineStart, lineEnd === -1 ? code.length : lineEnd);
        if (/\b(?:In|Out):.*-->|;\s*(?:tcp|udp|icmp)\b/i.test(line)) {
          continue;
        }
        const pfx = Number(m[5]);
        if (pfx < 0 || pfx > 32) {
          addFinding('confirmedErrors', 'INVALID_CIDR', `${loc}#cli[${idx}]`, `Invalid IPv4 CIDR "${m[0]}" detected.`, m[0]);
        }
      }

      // Invalid VLAN ID detection (1..4094 only; ignore ranges/regexes like 1-4094 or placeholders)
      for (const m of code.matchAll(/(?:switchport\s+(?:access|trunk\s+native)\s+vlan|encapsulation\s+dot1[qQ])\s+(\d+)\b/g)) {
        const vid = Number(m[1]);
        if (vid < 1 || vid > 4094) {
          addFinding('confirmedErrors', 'INVALID_VLAN_ID', `${loc}#cli[${idx}]`, `Invalid IEEE 802.1Q VLAN ID "${vid}" (valid 1–4094).`, m[0]);
        }
      }

      // Inconsistent single-device access/SVI vs trunk allowed VLAN list when access vlan explicitly outside trunk allowed list
      const accVlan = code.match(/switchport access vlan (\d+)/);
      const allowedVlans = code.match(/switchport trunk allowed vlan (\d+(?:[-,]\d+)*)/);
      if (accVlan && allowedVlans && !/switchport trunk allowed vlan add/.test(code)) {
        const av = Number(accVlan[1]);
        const list = allowedVlans[1].split(',').flatMap(part => {
          if (part.includes('-')) {
            const [a, bEnd] = part.split('-').map(Number);
            return a <= bEnd && (bEnd - a) < 5000 ? [[a, bEnd]] : [];
          }
          const n = Number(part);
          return [[n, n]];
        });
        if (list.length > 0 && !list.some(([lo, hi]) => av >= lo && av <= hi)) {
          addFinding('potentialInconsistencies', 'INCONSISTENT_VLAN_ID', `${loc}#cli[${idx}]`, `Access VLAN ${av} is excluded from "switchport trunk allowed vlan ${allowedVlans[1]}" in the same config block.`);
        }
      }

      // Incorrect ASN format (`router bgp N`, `remote-as N`, `localASN: N` > 4294967295 or 0)
      for (const m of code.matchAll(/(?:router\s+bgp|neighbor\s+\S+\s+remote-as|localASN\s*:|peerASN\s*:|local-as|peer-as)\s+(\d+)\b/g)) {
        const asn = Number(m[1]);
        if (asn === 0 || asn > 4294967295) {
          addFinding('confirmedErrors', 'INVALID_ASN_FORMAT', `${loc}#cli[${idx}]`, `Invalid BGP ASN "${m[1]}" (valid 1–4294967295).`, m[0]);
        }
      }

      // Self-contradicting IP/Gateway on /24–/30 single interface stanza (interface ip + static default gateway via outside subnet when using same interface)
      const intfMatch = code.match(/interface\s+(\S+)[\s\S]{0,180}?ip\s+address\s+(\d+\.\d+\.\d+\.\d+)\s+255\.255\.255\.(\d+)/);
      if (intfMatch) {
        const ifaceEsc = intfMatch[1].replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        const defGwMatch = code.match(new RegExp(`ip\\s+route\\s+0\\.0\\.0\\.0\\s+0\\.0\\.0\\.0\\s+${ifaceEsc}\\s+(\\d+\\.\\d+\\.\\d+\\.\\d+)`));
        if (defGwMatch) {
          const ipInt = ipToInt(intfMatch[2]);
          const gwInt = ipToInt(defGwMatch[1]);
          const lastMask = Number(intfMatch[3]);
          const pfx = { 0: 24, 128: 25, 192: 26, 224: 27, 240: 28, 248: 29, 252: 30 }[lastMask];
          if (ipInt !== null && gwInt !== null && pfx) {
            const msk = maskFromPrefix(pfx);
            if ((ipInt & msk) !== (gwInt & msk)) {
              addFinding('potentialInconsistencies', 'INCONSISTENT_IP_ADDRESSING', `${loc}#cli[${idx}]`, `Static route next-hop ${defGwMatch[1]} is outside interface ${intfMatch[1]} subnet ${intfMatch[2]}/${pfx}.`);
            }
          }
        }
      }
    }

    // 6. Expected output & references
    if ((t.cliConfigs || []).length > 0 && (!t.expected || t.expected.trim().length < 20)) {
      addFinding('missingInformation', 'MISSING_EXPECTED_OUTPUT', loc, 'Topic has CLI configurations but lacks expected verification summary.');
    }
    if (!Array.isArray(t.references) || t.references.length === 0) {
      addFinding('missingInformation', 'MISSING_REFERENCES', loc, 'Topic has no external documentation references.');
    } else {
      for (const r of t.references) {
        if (GENERIC_REF_DOMAINS.has((r.url || '').trim())) {
          addFinding('informationalWarnings', 'GENERIC_REFERENCE_URL', loc, `Reference "${r.label}" points to generic root/index URL: ${r.url}`);
        }
      }
    }

    // 7. Troubleshooting entries
    for (let i = 0; i < (t.troubleshooting || []).length; i++) {
      const ts = t.troubleshooting[i];
      const symNorm = (ts.symptom || '').trim().toLowerCase();
      const validCauses = Array.isArray(ts.causes) && ts.causes.some(x => String(x || '').trim().length > 0);
      const validRes = Array.isArray(ts.resolution) && ts.resolution.some(x => String(x || '').trim().length > 0);
      if (!symNorm || !validCauses || !validRes) {
        addFinding('confirmedErrors', 'INCOMPLETE_TROUBLESHOOTING', `${loc}#ts[${i}]`, 'Troubleshooting entry missing non-empty symptom, causes, or resolution.');
      } else if (seenSymptoms.has(symNorm)) {
        addFinding('potentialInconsistencies', 'DUPLICATE_TS_SYMPTOM', `${loc}#ts[${i}]`, `Troubleshooting symptom duplicates ${seenSymptoms.get(symNorm)}`, ts.symptom);
      } else {
        seenSymptoms.set(symNorm, key);
      }
    }

    // 8. Interview Q&A
    for (let i = 0; i < (t.interviewQA || []).length; i++) {
      const qa = t.interviewQA[i];
      const qNorm = (qa.q || '').trim().toLowerCase();
      const aNorm = (qa.a || '').trim().toLowerCase();
      if (seenPrompts.has(qNorm)) {
        addFinding('confirmedErrors', 'DUPLICATE_QA_PROMPT', `${loc}#qa[${i}]`, `Duplicate prompt already seen in ${seenPrompts.get(qNorm)}`, qa.q);
      } else {
        seenPrompts.set(qNorm, key);
      }
      if (aNorm.length < 35) {
        addFinding('missingInformation', 'THIN_QA_ANSWER', `${loc}#qa[${i}]`, 'Interview answer is shorter than 35 chars.', qa.a);
      }
      if (seenAnswers.has(aNorm)) {
        addFinding('potentialInconsistencies', 'DUPLICATE_QA_ANSWER', `${loc}#qa[${i}]`, `Repeated identical answer text across topics (${seenAnswers.get(aNorm)}).`, qa.a);
      } else {
        seenAnswers.set(aNorm, key);
      }
    }

    // 9. Overclaim prose heuristics
    const proseFields = [
      ['overview', t.overview],
      ['expected', t.expected],
      ...(t.keyConcepts || []).map((k, idx) => [`keyConcepts[${idx}]`, k.detail]),
      ...archTexts.map((d, idx) => [`architectureDetails[${idx}]`, d]),
      ...(t.interviewQA || []).map((q, idx) => [`interviewQA[${idx}]`, `${q.q} ${q.a}`]),
    ];
    for (const [field, txt] of proseFields) {
      if (!txt) continue;
      for (const rule of OVERCLAIM_RULES) {
        if (rule.re.test(txt) && !(rule.exemptRe && rule.exemptRe.test(txt))) {
          addFinding(rule.severity, `OVERCLAIM_${rule.id}`, `${loc}.${field}`, 'Absolute or overly broad engineering claim requires nuance/boundary conditions.', txt);
        }
      }
    }

    // 9b. RFC lifecycle & security-caveat review queue (historically valid mentions with context are exempted)
    const topicCombinedText = [
      t.title,
      t.designBrief,
      t.overview,
      ...(t.keyConcepts || []).map((k) => `${k.term} ${k.detail}`),
      ...archTexts,
      ...(t.interviewQA || []).map((q) => `${q.q} ${q.a}`),
      ...(t.references || []).map((r) => `${r.label} ${r.url}`),
    ].filter(Boolean).join('\n');
    for (const rfcRule of RFC_LIFECYCLE_RULES) {
      if (rfcRule.re.test(topicCombinedText) && !rfcRule.contextOkRe.test(topicCombinedText)) {
        addFinding('manualReviewRequired', rfcRule.code, loc, rfcRule.detail);
      }
    }

    // 10. Localization parity, empty translation, improper fallback & Cyrillic leak
    for (const lang of ['uk', 'pl']) {
      const tr = i18n[lang]?.vendors?.[v.id]?.topics?.[t.id];
      if (!tr) {
        addFinding('confirmedErrors', `MISSING_I18N_${lang.toUpperCase()}`, loc, `Missing ${lang} translation entry.`);
        continue;
      }
      if (tr.cliConfigs) {
        addFinding('confirmedErrors', `I18N_HAS_CLICONFIGS_${lang.toUpperCase()}`, loc, `${lang} translation must use cliTitles instead of cliConfigs.`);
      }
      if (!String(tr.title || '').trim() || !String(tr.overview || '').trim()) {
        addFinding('confirmedErrors', `EMPTY_I18N_FIELD_${lang.toUpperCase()}`, loc, `${lang} translation has empty title or overview.`);
      }
      if (tr.title && tr.title.trim() === t.title.trim() && t.title.trim().split(/\s+/).length > 4) {
        addFinding('manualReviewRequired', `UNTRANSLATED_TITLE_${lang.toUpperCase()}`, loc, `${lang} title matches English title verbatim.`, tr.title);
      }
      if (tr.overview && tr.overview.trim() === t.overview.trim()) {
        addFinding('confirmedErrors', `UNTRANSLATED_OVERVIEW_${lang.toUpperCase()}`, loc, `${lang} overview falls back to English verbatim.`);
      }
      if (lang === 'uk' && tr.overview && tr.overview.trim().length > 20 && !CYRILLIC_RE.test(tr.overview)) {
        addFinding('confirmedErrors', 'UK_NON_CYRILLIC_OVERVIEW', loc, 'Ukrainian overview contains no Cyrillic characters (likely improper English fallback).');
      }
      if (lang === 'pl' && CYRILLIC_RE.test(JSON.stringify(tr))) {
        addFinding('confirmedErrors', 'PL_CYRILLIC_LEAK', loc, 'Polish translation object contains Cyrillic characters.');
      }
    }
  }

  // Simulator scenario checks
  if (Array.isArray(tshootSims)) {
    const simIds = new Set();
    for (const sc of tshootSims) {
      if (simIds.has(sc.id)) {
        addFinding('confirmedErrors', 'DUPLICATE_SIM_ID', sc.id, 'Duplicate troubleshooting simulator scenario ID.');
      }
      simIds.add(sc.id);
      if (sc.topicRef && !topicMap.has(sc.topicRef)) {
        addFinding('confirmedErrors', 'BROKEN_SIM_TOPIC_REF', sc.id, `Simulator references unknown topic "${sc.topicRef}".`);
      }
      if (!String(sc.stage4Remediation?.preventionSummary || '').trim()) {
        addFinding('confirmedErrors', 'MISSING_SIM_PREVENTION_SUMMARY', sc.id, 'Simulator stage4Remediation lacks preventionSummary.');
      }
    }
  }

  // Roadmap link checks
  for (const w of (roadmap.phases || []).flatMap((p) => p.weeks || [])) {
    for (const item of w.items || []) {
      const r = [item.vendorId, item.categoryId, item.subcategoryId, item.topicId].join('/');
      if (!routeSet.has(r)) {
        addFinding('confirmedErrors', 'BROKEN_ROADMAP_ROUTE', `week-${w.week}`, `Roadmap item references missing route: ${r}`);
      }
    }
  }

  // Desktop Knowledge Base check
  let desktopStats = null;
  if (desktopMdPath && fs.existsSync(desktopMdPath)) {
    const md = fs.readFileSync(desktopMdPath, 'utf8');
    const missingIds = allTopics.filter(({ t }) => !md.includes(`\`${t.id}\``) && !md.includes(t.title)).map(({ key }) => key);
    const hasUndefined = /\bundefined\b/.test(md.replace(/undefined\s+behavior|undefined\s+variable|if\s+undefined/gi, ''));
    desktopStats = {
      exists: true,
      bytes: fs.statSync(desktopMdPath).size,
      missingTopicsCount: missingIds.length,
      missingSample: missingIds.slice(0, 10),
      suspiciousUndefined: hasUndefined,
    };
    if (missingIds.length > 0) {
      addFinding('potentialInconsistencies', 'DESKTOP_MD_STALE_TOPICS', 'Desktop/Senior_Network_Engineer_Knowledge_Base_EN.md', `${missingIds.length} topics missing from Desktop export (run node export-md.cjs --desktop after updates).`);
    }
  }

  // Build categorized breakdown across all buckets
  const categoryBreakdown = {};
  for (const [bucket, list] of Object.entries(findings)) {
    const byCode = {};
    for (const f of list) byCode[f.code] = (byCode[f.code] || 0) + 1;
    categoryBreakdown[bucket] = byCode;
  }

  const summary = {
    generatedAt: new Date().toISOString(),
    topicsAudited: allTopics.length,
    vendorsAudited: vendors.length,
    counts: {
      confirmedErrors: findings.confirmedErrors.length,
      potentialInconsistencies: findings.potentialInconsistencies.length,
      manualReviewRequired: findings.manualReviewRequired.length,
      missingInformation: findings.missingInformation.length,
      informationalWarnings: findings.informationalWarnings.length,
    },
    categoryBreakdown,
    staticAnalysisLimitations: STATIC_LIMITATIONS,
    desktopExportCheck: desktopStats,
    findings,
  };

  if (writeReports) {
    fs.writeFileSync(path.join(ROOT, 'CONTENT_QUALITY_REPORT.json'), JSON.stringify(summary, null, 2), 'utf8');

    const mdLines = [
      '# Content Quality Audit Report (`CONTENT_QUALITY_REPORT.md`)',
      '',
      `- Generated: ${summary.generatedAt}`,
      `- Topics Audited: **${summary.topicsAudited}** across **${summary.vendorsAudited}** domains`,
      `- **Confirmed Errors:** ${summary.counts.confirmedErrors}`,
      `- **Potential Inconsistencies:** ${summary.counts.potentialInconsistencies}`,
      `- **Manual Review Required:** ${summary.counts.manualReviewRequired}`,
      `- **Missing Information:** ${summary.counts.missingInformation}`,
      `- **Informational Warnings:** ${summary.counts.informationalWarnings}`,
      '',
    ];

    if (desktopStats) {
      mdLines.push(`- Desktop EN Knowledge Base Export: \`${desktopStats.bytes.toLocaleString()} bytes\`, Missing topics: **${desktopStats.missingTopicsCount}**`, '');
    }

    mdLines.push('## Categorized Finding Counts', '', '| Bucket | Code | Count | Meaning |', '|---|---|---:|---|');
    const codeDesc = {
      MISSING_DESIGN_BRIEF: 'Baseline/early topics without explicit `designBrief` (mainly legacy domains; prioritized alongside depth expansions)',
      MISSING_EXPECTED_OUTPUT: 'Legacy/non-Batch topics omitting explicit `expected` verification block',
      MISSING_RISK_OR_PREREQ: 'Baseline topics missing explicit precondition/risk note in `architectureDetails`',
      MISSING_ROLLBACK_NOTE: 'Configuration/verification blocks lacking explicit rollback/backout guidance',
      VAGUE_CLI_PLATFORM: 'CLI platform label missing clear OS/tool token',
      MISSING_PLATFORM_VERSION: 'CLI platform label lacks explicit OS release number',
      GENERIC_REFERENCE_URL: 'Reference link points to a root/portal page rather than a direct article',
      RFC_LIFECYCLE_OBSOLETED: 'Obsoleted RFC cited without replacement RFC or historical/release caveat',
      RFC_LIFECYCLE_SUPERSEDED: 'Superseded RFC cited without legacy/replacement context',
      RFC_LIFECYCLE_SECURITY_CAVEAT: 'Protocol RFC cited without required wire security caveat',
    };
    for (const [bucket, codes] of Object.entries(categoryBreakdown)) {
      for (const [code, cnt] of Object.entries(codes)) {
        mdLines.push(`| \`${bucket}\` | \`${code}\` | ${cnt} | ${codeDesc[code] || code} |`);
      }
    }
    mdLines.push('', '## What Static Analysis Cannot Detect (Requires Human/Lab Review)', '');
    for (const lim of STATIC_LIMITATIONS) mdLines.push(`- ${lim}`);
    mdLines.push('');

    const sections = [
      ['confirmedErrors', '1. Confirmed Errors (Must Fix Before Release)'],
      ['potentialInconsistencies', '2. Potential Inconsistencies'],
      ['manualReviewRequired', '3. Manual Review Required'],
      ['missingInformation', '4. Missing Information'],
      ['informationalWarnings', '5. Informational Warnings (Summary Sample)'],
    ];

    for (const [key, title] of sections) {
      const list = findings[key];
      mdLines.push(`## ${title} (${list.length})`, '');
      if (!list.length) {
        mdLines.push('_None detected._', '');
        continue;
      }
      const maxShow = key === 'informationalWarnings' || key === 'missingInformation' ? 35 : 80;
      for (const item of list.slice(0, maxShow)) {
        mdLines.push(`- **[${item.code}]** \`${item.location}\`: ${item.detail}${item.snippet ? ` — _"${item.snippet.replace(/\r?\n/g, ' ')}"_` : ''}`);
      }
      if (list.length > maxShow) {
        mdLines.push(`- ... plus ${list.length - maxShow} more in \`CONTENT_QUALITY_REPORT.json\`.`);
      }
      mdLines.push('');
    }

    fs.writeFileSync(path.join(ROOT, 'CONTENT_QUALITY_REPORT.md'), mdLines.join('\n'), 'utf8');
  }

  return summary;
}

if (require.main === module) {
  global.window = global;
  for (const [, file] of fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8').matchAll(/script defer src="([^"]+)"/g)) {
    if (file.startsWith('data/')) {
      require(path.join(ROOT, file));
    }
  }
  const { vendors = [], roadmap = { phases: [] } } = global.LEARNING_HUB || {};
  const i18n = global.LEARNING_I18N || { uk: { vendors: {} }, pl: { vendors: {} } };
  const desktopMdPath = path.join(process.env.USERPROFILE || require('node:os').homedir(), 'Desktop', 'Senior_Network_Engineer_Knowledge_Base_EN.md');

  const summary = auditCurriculum({
    vendors,
    roadmap,
    i18n,
    tshootSims: global.TSHOOT_SIM_SCENARIOS || [],
    desktopMdPath,
    writeReports: true,
  });

  console.log(JSON.stringify({ counts: summary.counts, categoryBreakdown: summary.categoryBreakdown }, null, 2));
  if (summary.findings.confirmedErrors.length > 0) {
    console.error('Confirmed errors found:', summary.findings.confirmedErrors.slice(0, 15));
    process.exit(1);
  }
}

module.exports = { auditCurriculum, GENERIC_REF_DOMAINS, STATIC_LIMITATIONS, OVERCLAIM_RULES, RFC_LIFECYCLE_RULES };
