/**
 * Cisco ISE & Enterprise NAC Interactive Decision Simulator + 802.1X Packet Flow Trainer (#/academy/nac).
 * Pure-JS 100% offline UMD module (zero fetch calls, browser + Node testable).
 * Disclaimer: Original educational simulator — does not represent live Cisco ISE / Catalyst software or proprietary UI.
 */
(function (root) {
  'use strict';

  const DEFAULT_ESC = (s) =>
    String(s ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');

  const VALID_HOST_MODES = ['single-host', 'multi-domain', 'multi-auth', 'multi-host'];
  const VALID_ENF_MODES = ['monitor', 'low-impact', 'closed'];
  const VALID_AUTH_METHODS = ['EAP-TLS', 'TEAP', 'PEAP', 'MAB', 'WebAuth'];
  const VALID_CRL_STATES = ['good', 'revoked', 'unreachable-soft', 'unreachable-strict'];
  const VALID_POSTURE_STATES = ['compliant', 'non-compliant', 'unknown'];

  const DEFAULT_POLICY_RULES = [
    {
      id: 'rule-ot-plc',
      name: 'OT PLC Industrial Conduit (MAB + Profile >=40)',
      enabled: true,
      authMethod: 'MAB',
      endpointProfile: 'OT-PLC',
      minCertainty: 40,
      adGroup: null,
      postureRequired: null,
      mdmRequired: false,
      decision: 'Access-Accept',
      vlan: 140,
      dacl: 'DACL_OT_PLC_CONDUIT',
      sgt: 40,
      redirectUrl: null,
      note: 'Permits verified industrial PLC/HMI strictly to SCADA/historian conduit'
    },
    {
      id: 'rule-corp-teap-chain',
      name: 'Corp TEAP Chaining (Machine+User + Compliant)',
      enabled: true,
      authMethod: 'TEAP',
      endpointProfile: null,
      minCertainty: 0,
      adGroup: 'Corp-Endpoints',
      postureRequired: 'compliant',
      mdmRequired: true,
      decision: 'Access-Accept',
      vlan: 110,
      dacl: 'DACL_CORP_FULL',
      sgt: 10,
      redirectUrl: null,
      note: 'Full corporate access when TEAP chains machine + user certs & posture passes'
    },
    {
      id: 'rule-corp-eaptls',
      name: 'Corp EAP-TLS Compliant Endpoint',
      enabled: true,
      authMethod: 'EAP-TLS',
      endpointProfile: null,
      minCertainty: 0,
      adGroup: 'Domain Computers',
      postureRequired: 'compliant',
      mdmRequired: false,
      decision: 'Access-Accept',
      vlan: 110,
      dacl: 'DACL_CORP_STANDARD',
      sgt: 12,
      redirectUrl: null,
      note: 'Standard corporate EAP-TLS certificate authorization with SGT 12'
    },
    {
      id: 'rule-posture-quarantine',
      name: 'Non-Compliant Posture Remediation + CoA Pending',
      enabled: true,
      authMethodAnyOf: ['EAP-TLS', 'TEAP', 'PEAP'],
      endpointProfile: null,
      minCertainty: 0,
      adGroup: null,
      postureRequired: 'non-compliant',
      mdmRequired: false,
      decision: 'Access-Accept',
      vlan: 99,
      dacl: 'DACL_POSTURE_REMEDIATE',
      sgt: 99,
      redirectUrl: 'https://ise-psn.corp.example:8443/portal/remediate',
      note: 'Restricts unpatched host to remediation tools until CoA promotes back'
    },
    {
      id: 'rule-printer-mab',
      name: 'Enterprise Print Fleet (MAB + Profile >=30)',
      enabled: true,
      authMethod: 'MAB',
      endpointProfile: 'Enterprise-Printer',
      minCertainty: 30,
      adGroup: null,
      postureRequired: null,
      mdmRequired: false,
      decision: 'Access-Accept',
      vlan: 130,
      dacl: 'DACL_PRINTER_SPOOL_ONLY',
      sgt: 30,
      redirectUrl: null,
      note: 'Allows LPD/IPP/9100 to print servers only'
    },
    {
      id: 'rule-broad-mab-catchall',
      name: 'Broad MAB Catch-All (Shadowing Trap if placed above OT/Printer!)',
      enabled: false,
      authMethod: 'MAB',
      endpointProfile: null,
      minCertainty: 0,
      adGroup: null,
      postureRequired: null,
      mdmRequired: false,
      decision: 'Access-Accept',
      vlan: 95,
      dacl: 'DACL_GUEST_RESTRICTED',
      sgt: 50,
      redirectUrl: null,
      note: 'When enabled and moved above OT/Printer rules, absorbs all MAB traffic prematurely'
    },
    {
      id: 'rule-cwa-guest',
      name: 'Guest Central WebAuth Redirect',
      enabled: true,
      authMethod: 'WebAuth',
      endpointProfile: null,
      minCertainty: 0,
      adGroup: null,
      postureRequired: null,
      mdmRequired: false,
      decision: 'Access-Accept',
      vlan: 250,
      dacl: 'DACL_CWA_REDIRECT',
      sgt: 80,
      redirectUrl: 'https://guest.corp.example:8443/portal/SponsorPortal',
      note: 'Allows DHCP/DNS/PSN 8443 and redirects HTTP to Captive Portal prior to CoA'
    },
    {
      id: 'rule-default-deny',
      name: 'Default Implicit Deny / Drop',
      enabled: true,
      wildcard: true,
      authMethod: null,
      endpointProfile: null,
      minCertainty: 0,
      adGroup: null,
      postureRequired: null,
      mdmRequired: false,
      decision: 'Access-Reject',
      vlan: null,
      dacl: 'BLOCK_ALL',
      sgt: null,
      redirectUrl: null,
      note: 'Final catch-all denial if no policy rule matched'
    }
  ];

  function cloneRules(rules) {
    return (Array.isArray(rules) ? rules : DEFAULT_POLICY_RULES).map((r) => ({
      ...r,
      authMethodAnyOf: Array.isArray(r.authMethodAnyOf) ? r.authMethodAnyOf.slice() : undefined
    }));
  }

  function movePolicyRule(rules, index, delta) {
    const list = cloneRules(rules);
    if (!Number.isInteger(index) || index < 0 || index >= list.length) {
      throw new Error(`Rule index out of bounds: ${index}`);
    }
    const target = index + Number(delta);
    if (target < 0 || target >= list.length) {
      return list;
    }
    const [item] = list.splice(index, 1);
    list.splice(target, 0, item);
    return list;
  }

  function ruleCoversTarget(earlier, later) {
    if (earlier.enabled === false || later.enabled === false) return false;
    if (earlier.wildcard) return true;

    // Method coverage check
    const earlierMethods = earlier.authMethodAnyOf
      ? new Set(earlier.authMethodAnyOf)
      : (earlier.authMethod ? new Set([earlier.authMethod]) : null);
    const laterMethods = later.authMethodAnyOf
      ? new Set(later.authMethodAnyOf)
      : (later.authMethod ? new Set([later.authMethod]) : null);

    if (earlierMethods) {
      if (!laterMethods) return false;
      for (const m of laterMethods) {
        if (!earlierMethods.has(m)) return false;
      }
    }

    // Endpoint profile specificity
    if (earlier.endpointProfile && earlier.endpointProfile !== later.endpointProfile) return false;
    if ((earlier.minCertainty || 0) > (later.minCertainty || 0)) return false;
    // AD group specificity
    if (earlier.adGroup && earlier.adGroup !== later.adGroup) return false;
    // Posture specificity
    if (earlier.postureRequired && earlier.postureRequired !== later.postureRequired) return false;
    // MDM requirement
    if (earlier.mdmRequired && !later.mdmRequired) return false;

    return true;
  }

  function detectShadowedRules(rules) {
    const list = Array.isArray(rules) ? rules : DEFAULT_POLICY_RULES;
    const shadowed = [];
    for (let j = 0; j < list.length; j++) {
      const later = list[j];
      if (!later || later.enabled === false) continue;
      for (let i = 0; i < j; i++) {
        const earlier = list[i];
        if (!earlier || earlier.enabled === false) continue;
        if (ruleCoversTarget(earlier, later)) {
          shadowed.push({
            ruleId: later.id,
            ruleIndex: j,
            shadowedByRuleId: earlier.id,
            shadowedByIndex: i,
            reason: `Rule #${j + 1} (${later.id}) can NEVER match because higher-priority Rule #${i + 1} (${earlier.id}) matches every qualifying predicate first.`
          });
          break;
        }
      }
    }
    return shadowed;
  }

  function ruleMatchesContext(rule, ctx) {
    if (!rule || rule.enabled === false) return false;
    if (rule.wildcard) return true;
    if (rule.authMethod && rule.authMethod !== ctx.authMethod) return false;
    if (Array.isArray(rule.authMethodAnyOf) && !rule.authMethodAnyOf.includes(ctx.authMethod)) return false;
    if (rule.endpointProfile && rule.endpointProfile !== ctx.endpointProfile) return false;
    if (rule.minCertainty && ctx.profilingCertainty < rule.minCertainty) return false;
    if (rule.adGroup && rule.adGroup !== ctx.adGroup) return false;
    if (rule.postureRequired && rule.postureRequired !== ctx.postureStatus) return false;
    if (rule.mdmRequired && !ctx.mdmCompliant) return false;
    return true;
  }

  function evaluateNacDecision(rawCtx = {}, rulesInput = DEFAULT_POLICY_RULES) {
    if (!rawCtx || typeof rawCtx !== 'object') {
      throw new Error('Evaluation context must be an object');
    }
    const rules = cloneRules(rulesInput);
    const hostMode = String(rawCtx.hostMode || 'multi-domain').trim().toLowerCase();
    if (!VALID_HOST_MODES.includes(hostMode)) throw new Error(`Unsupported hostMode: ${rawCtx.hostMode}`);
    const enforcementMode = String(rawCtx.enforcementMode || 'closed').trim().toLowerCase();
    if (!VALID_ENF_MODES.includes(enforcementMode)) throw new Error(`Unsupported enforcementMode: ${rawCtx.enforcementMode}`);
    const authMethod = String(rawCtx.authMethod || 'EAP-TLS').trim();
    if (!VALID_AUTH_METHODS.includes(authMethod)) throw new Error(`Unsupported authMethod: ${rawCtx.authMethod}`);
    const crlStatus = String(rawCtx.crlStatus || 'good').trim().toLowerCase();
    if (!VALID_CRL_STATES.includes(crlStatus)) throw new Error(`Unsupported crlStatus: ${rawCtx.crlStatus}`);
    const postureStatus = String(rawCtx.postureStatus || 'compliant').trim().toLowerCase();
    if (!VALID_POSTURE_STATES.includes(postureStatus)) throw new Error(`Unsupported postureStatus: ${rawCtx.postureStatus}`);

    const certRaw = rawCtx.profilingCertainty !== undefined && rawCtx.profilingCertainty !== '' ? Number(rawCtx.profilingCertainty) : 50;
    if (!Number.isFinite(certRaw) || certRaw < 0 || certRaw > 100) {
      throw new Error(`Invalid profilingCertainty (0..100 required): ${rawCtx.profilingCertainty}`);
    }

    const ctx = {
      authMethod,
      hostMode,
      enforcementMode,
      tlsCertValid: rawCtx.tlsCertValid !== false,
      ekuValid: rawCtx.ekuValid !== false,
      crlStatus,
      credentialGuardActive: Boolean(rawCtx.credentialGuardActive),
      adGroup: String(rawCtx.adGroup || 'Domain Computers').trim(),
      endpointProfile: String(rawCtx.endpointProfile || 'Workstation-Windows11').trim(),
      profilingCertainty: certRaw,
      postureStatus,
      mdmCompliant: rawCtx.mdmCompliant !== false,
      psnReachable: rawCtx.psnReachable !== false,
      criticalAuthConfigured: rawCtx.criticalAuthConfigured !== false,
      phonePlusPcAttached: Boolean(rawCtx.phonePlusPcAttached),
      voiceVlan: rawCtx.voiceVlan !== undefined ? Number(rawCtx.voiceVlan) : 120,
      criticalVlan: rawCtx.criticalVlan !== undefined ? Number(rawCtx.criticalVlan) : 900,
      randomizedMacLaa: Boolean(rawCtx.randomizedMacLaa),
      switchVlanPresent: rawCtx.switchVlanPresent !== false,
      dhcpAvailable: rawCtx.dhcpAvailable !== false,
      coaChannelReachable: rawCtx.coaChannelReachable !== false,
      identityAttributesComplete: rawCtx.identityAttributesComplete !== false
    };

    const shadowedRules = detectShadowedRules(rules);
    const trace = [];
    let authFailureReason = null;

    // Step 1: PAE Init
    trace.push({
      step: 1,
      stage: 'Switch Port Link-Up & PAE Trigger',
      outcome: 'PASS',
      detail: `Port initializes IBNS 2.0 session-started trigger for method ${ctx.authMethod} (MAC randomization LAA=${ctx.randomizedMacLaa}).`
    });

    // Step 2: Host-Mode Session Slot Verification
    const phoneConflict = ctx.phonePlusPcAttached && ctx.hostMode === 'single-host';
    trace.push({
      step: 2,
      stage: 'IBNS 2.0 Host-Mode Admission',
      outcome: phoneConflict ? 'FAIL' : 'PASS',
      detail: phoneConflict
        ? 'single-host allows ONLY 1 MAC total: attaching PC behind IP Phone triggers security violation / drop! Switch must use multi-domain (1 Voice MAC + 1 Data MAC).'
        : `Host mode '${ctx.hostMode}' admits endpoint slot cleanly${ctx.phonePlusPcAttached ? ` (Voice domain VLAN ${ctx.voiceVlan} + Data domain)` : ''}.`
    });
    if (phoneConflict) authFailureReason = 'SINGLE_HOST_PHONE_PC_VIOLATION';

    // Step 3: IBNS 2.0 Pre-Auth Enforcement Mode
    const preAuthNote = ctx.enforcementMode === 'monitor'
      ? 'Monitor Mode (`access-session open` equivalent): traffic permitted continuously while telemetry logs run.'
      : ctx.enforcementMode === 'low-impact'
        ? 'Low-Impact Mode: Pre-Auth ACL permits DHCP/DNS/AD/ISE while awaiting RADIUS policy replacement.'
        : 'Closed Mode (`access-session closed`): ALL non-EAPoL traffic dropped until authorization succeeds or Critical-Auth triggers.';
    trace.push({
      step: 3,
      stage: 'IBNS 2.0 Pre-Auth Enforcement Gate',
      outcome: 'INFO',
      detail: preAuthNote
    });

    // Step 4: PSN Reachability & Critical-Auth
    if (!authFailureReason && !ctx.psnReachable) {
      authFailureReason = ctx.criticalAuthConfigured ? 'PSN_UNREACHABLE_CRITICAL_AUTH' : 'PSN_UNREACHABLE_PORT_DROP';
    }
    trace.push({
      step: 4,
      stage: 'RADIUS PSN Reachability & Dead-Criteria Check',
      outcome: ctx.psnReachable ? 'PASS' : 'FAIL',
      detail: ctx.psnReachable
        ? 'Primary/Secondary PSN reachable over RADIUS UDP 1812/1813 or RadSec TCP 2083.'
        : (ctx.criticalAuthConfigured
            ? `All ISE PSNs marked DEAD -> IBNS 2.0 AAA_DOWN triggers Critical-Auth VLAN ${ctx.criticalVlan} (and Voice preserved if multi-domain).`
            : 'All ISE PSNs marked DEAD and NO AAA_DOWN Critical-Auth configured -> port stays Unauthorized/Blocked!')
    });

    // Step 5: Policy Set Selection
    const policySet = ctx.authMethod === 'WebAuth' ? 'Guest-CWA-Wired' : 'Campus-Wired-802.1X-MAB';
    trace.push({
      step: 5,
      stage: 'ISE Policy Set Evaluation',
      outcome: !ctx.psnReachable || phoneConflict ? 'SKIP' : 'PASS',
      detail: `Matched Policy Set '${policySet}' via NAS-Port-Type=Ethernet & Service-Type condition.`
    });

    // Step 6: Authentication / PKI / EKU / CRL / Credential Guard
    const isCertEap = ctx.authMethod === 'EAP-TLS' || ctx.authMethod === 'TEAP';
    if (!authFailureReason) {
      if (ctx.authMethod === 'PEAP' && ctx.credentialGuardActive) {
        authFailureReason = 'PEAP_BLOCKED_BY_CREDENTIAL_GUARD';
      } else if (isCertEap && !ctx.tlsCertValid) {
        authFailureReason = 'TLS_CERTIFICATE_INVALID_OR_UNTRUSTED';
      } else if (isCertEap && !ctx.ekuValid) {
        authFailureReason = 'MISSING_CLIENT_AUTH_EKU_1_3_6_1_5_5_7_3_2';
      } else if (isCertEap && ctx.crlStatus === 'revoked') {
        authFailureReason = 'CERTIFICATE_REVOKED_CRL_OCSP';
      } else if (isCertEap && ctx.crlStatus === 'unreachable-strict') {
        authFailureReason = 'CRL_OCSP_UNREACHABLE_STRICT_FAIL';
      } else if (ctx.authMethod === 'MAB' && ctx.randomizedMacLaa) {
        // Randomized MAC still reaches MAB/Profiling or fallback, log warning!
      }
    }
    trace.push({
      step: 6,
      stage: 'Authentication, PKI Chain, EKU & CRL/OCSP Check',
      outcome: authFailureReason && !authFailureReason.startsWith('PSN_') ? 'FAIL' : (!ctx.psnReachable || phoneConflict ? 'SKIP' : 'PASS'),
      detail: authFailureReason === 'PEAP_BLOCKED_BY_CREDENTIAL_GUARD'
        ? 'FAILED SSO: Windows Credential Guard blocks cached/SSO NTLMv1 and MSCHAPv2 credentials in PEAP-MSCHAPv2! Migrate to TEAP (RFC 9930 / RFC 7170) or EAP-TLS (never disable Credential Guard).'
        : authFailureReason === 'TLS_CERTIFICATE_INVALID_OR_UNTRUSTED'
          ? 'FAILED: Certificate expired, wrong Root/Issuing CA in ISE Trusted Store, or missing SAN identity.'
          : authFailureReason === 'MISSING_CLIENT_AUTH_EKU_1_3_6_1_5_5_7_3_2'
            ? 'FAILED: Endpoint certificate lacks Extended Key Usage Client Authentication (OID 1.3.6.1.5.5.7.3.2).'
            : authFailureReason === 'CERTIFICATE_REVOKED_CRL_OCSP'
              ? 'FAILED: Certificate status returned Revoked during CRL/OCSP verification.'
              : authFailureReason === 'CRL_OCSP_UNREACHABLE_STRICT_FAIL'
                ? 'FAILED: Strict revocation enabled and CRL/OCSP responder unreachable/timed out.'
                : authFailureReason
                  ? `Blocked prior to AuthC (${authFailureReason}).`
                  : isCertEap && ctx.crlStatus === 'unreachable-soft'
                    ? 'Certificate Auth passed via soft-fail CRL/OCSP grace window (verify CDP reachability!).'
                    : `Authentication succeeded for ${ctx.authMethod} (CRL=${ctx.crlStatus}, Cert=${ctx.tlsCertValid}).`
    });

    // Step 7: Identity, Profiling & Posture Context
    const effectiveCertainty = !ctx.identityAttributesComplete && ctx.authMethod === 'MAB'
      ? Math.min(ctx.profilingCertainty, 10)
      : ctx.profilingCertainty;
    trace.push({
      step: 7,
      stage: 'Identity Group, Profiling Certainty & Posture Collection',
      outcome: !ctx.psnReachable || authFailureReason ? 'SKIP' : (!ctx.identityAttributesComplete ? 'WARN' : 'INFO'),
      detail: `AD/Group='${ctx.adGroup}', Profile='${ctx.endpointProfile}' (Certainty=${effectiveCertainty}%${!ctx.identityAttributesComplete ? ' [Missing Device-Sensor/DHCP attrs!]' : ''}), Posture='${ctx.postureStatus}', MDM=${ctx.mdmCompliant}${ctx.randomizedMacLaa ? ' [WARN: Randomized LAA MAC breaks static MAB!]' : ''}${!ctx.coaChannelReachable ? ' [WARN: CoA path/UDP blocked!]' : ''}.`
    });

    // Step 8: Ordered Authorization Rule Matching & Shadow Audit
    let matchedRule = null;
    if (!authFailureReason && ctx.psnReachable) {
      const ruleEvalCtx = { ...ctx, profilingCertainty: effectiveCertainty };
      matchedRule = rules.find((r) => ruleMatchesContext(r, ruleEvalCtx)) || rules[rules.length - 1];
    }
    trace.push({
      step: 8,
      stage: 'First-Match Authorization Policy & Shadow Scan',
      outcome: matchedRule ? (matchedRule.decision === 'Access-Accept' ? 'PASS' : 'REJECT') : 'SKIP',
      detail: matchedRule
        ? `Matched Rule '${matchedRule.id}' (${matchedRule.name}) -> ${matchedRule.decision}.${shadowedRules.length ? ` ALERT: ${shadowedRules.length} rule(s) shadowed!` : ''}`
        : `Skipped AuthZ policy (${authFailureReason}).`
    });

    // Final Decision Assembly (Separating RADIUS response, Switch fallback, Port enforcement & App/DHCP path)
    const authcPassed = !authFailureReason && ctx.psnReachable;
    let radiusResponse = 'Access-Reject';
    let decision = 'Access-Reject';
    let vlan = null;
    let dacl = 'BLOCK_ALL';
    let sgt = null;
    let redirectUrl = null;
    let matchedRuleId = matchedRule ? matchedRule.id : null;

    if (authFailureReason === 'PSN_UNREACHABLE_CRITICAL_AUTH') {
      radiusResponse = 'NO_RESPONSE_TIMEOUT';
      decision = 'Critical-Auth-Fallback';
      vlan = ctx.criticalVlan;
      dacl = 'PERMIT_CRITICAL_INFRA_ACL';
      sgt = null;
    } else if (!ctx.psnReachable) {
      radiusResponse = 'NO_RESPONSE_TIMEOUT';
      decision = 'Access-Reject';
    } else if (authFailureReason) {
      radiusResponse = 'Access-Reject';
      decision = 'Access-Reject';
    } else if (matchedRule) {
      radiusResponse = matchedRule.decision;
      decision = matchedRule.decision;
      vlan = matchedRule.vlan ?? null;
      dacl = matchedRule.dacl ?? null;
      sgt = matchedRule.sgt ?? null;
      redirectUrl = matchedRule.redirectUrl ?? null;
    }
    const authzMatched = Boolean(authcPassed && matchedRule && matchedRule.decision === 'Access-Accept');

    // Step 9: RADIUS Payload Return
    trace.push({
      step: 9,
      stage: 'RADIUS Response vs Fallback Decision',
      outcome: decision === 'Access-Accept' ? 'PASS' : (decision === 'Critical-Auth-Fallback' ? 'WARN' : 'FAIL'),
      detail: `Wire=${radiusResponse}, Outcome=${decision}, VLAN=${vlan ?? 'None'}, dACL=${dacl ?? 'None'}, SGT=${sgt ?? 'None'}${redirectUrl ? `, URL=${redirectUrl}` : ''}.`
    });

    // Step 10: Switch Port Effective Enforcement & Downstream Connectivity Boundary
    let effectivePortAction = 'TRAFFIC_BLOCKED';
    if (decision === 'Access-Accept') {
      if (!ctx.switchVlanPresent && vlan !== null) {
        effectivePortAction = 'AUTH_OK_VLAN_MISSING_DROP';
      } else {
        effectivePortAction = redirectUrl ? 'REDIRECT_PORTAL_LIMITED' : 'PERMIT_AUTHORIZED_ACCESS';
      }
    } else if (decision === 'Critical-Auth-Fallback') {
      effectivePortAction = !ctx.switchVlanPresent ? 'AUTH_OK_VLAN_MISSING_DROP' : 'PERMIT_CRITICAL_AUTH_VLAN';
    } else if (ctx.enforcementMode === 'monitor') {
      effectivePortAction = 'MONITOR_MODE_PERMIT_WITH_ALERT';
    } else if (ctx.enforcementMode === 'low-impact') {
      effectivePortAction = 'LOW_IMPACT_PREAUTH_ACL_ONLY';
    }

    let connectivityStatus = 'BLOCKED_AT_PORT';
    if (effectivePortAction === 'AUTH_OK_VLAN_MISSING_DROP') {
      connectivityStatus = 'NO_L2_VLAN_CONFIGURED';
    } else if (effectivePortAction === 'REDIRECT_PORTAL_LIMITED') {
      connectivityStatus = ctx.dhcpAvailable ? 'PORTAL_WALLED_GARDEN' : 'L2_PORT_UP_NO_DHCP_IP';
    } else if (effectivePortAction === 'LOW_IMPACT_PREAUTH_ACL_ONLY') {
      connectivityStatus = ctx.dhcpAvailable ? 'PREAUTH_INFRA_ONLY' : 'L2_PORT_UP_NO_DHCP_IP';
    } else if (effectivePortAction.startsWith('PERMIT') || effectivePortAction.startsWith('MONITOR')) {
      connectivityStatus = ctx.dhcpAvailable ? 'APP_PATH_ELIGIBLE' : 'L2_PORT_UP_NO_DHCP_IP';
    }

    const coaStatus = !ctx.coaChannelReachable
      ? 'COA_UNREACHABLE_BLOCKED'
      : (redirectUrl || postureStatus === 'non-compliant' ? 'COA_REQUIRED_POST_AUTH' : 'COA_READY');

    trace.push({
      step: 10,
      stage: 'Catalyst IBNS 2.0 Enforcement & DHCP/Connectivity Boundary',
      outcome: (effectivePortAction.startsWith('PERMIT') || effectivePortAction.startsWith('MONITOR')) && ctx.dhcpAvailable ? 'PASS' : (effectivePortAction === 'AUTH_OK_VLAN_MISSING_DROP' || !ctx.dhcpAvailable ? 'WARN' : 'FAIL'),
      detail: `Port=${effectivePortAction} (${ctx.enforcementMode}), L3/DHCP=${connectivityStatus}, CoA=${coaStatus}. (Auth != VLAN != DHCP != App reachability.)`
    });

    let hint = '';
    if (!ctx.switchVlanPresent && (decision === 'Access-Accept' || decision === 'Critical-Auth-Fallback')) {
      hint = `Auth succeeded (${decision}) assigning VLAN ${vlan}, yet VLAN ${vlan} is missing on the Catalyst switch — traffic drops until switch VLAN/trunk database is synced!`;
    } else if (!ctx.dhcpAvailable && (effectivePortAction.startsWith('PERMIT') || effectivePortAction.startsWith('MONITOR'))) {
      hint = '802.1X/NAC authorized the port cleanly, yet DHCP/relay is unreachable so the endpoint lacks an IPv4 lease and application connectivity.';
    } else if (!ctx.coaChannelReachable) {
      hint = 'CoA channel (UDP 1700/3799 or non-SNAT path) is blocked — dynamic quarantine or posture transitions will stall despite valid authentication.';
    } else if (ctx.randomizedMacLaa && ctx.authMethod === 'MAB') {
      hint = 'Randomized LAA MAC address detected under MAB: disable private Wi-Fi/wired MAC randomization on managed SSID/devices and enforce EAP-TLS/TEAP.';
    } else if (authFailureReason === 'PEAP_BLOCKED_BY_CREDENTIAL_GUARD') {
      hint = 'Windows Credential Guard blocks cached/SSO NTLMv1 and MSCHAPv2 hashes in PEAP; migrate SSO profiles to EAP-TLS or TEAP chaining (do not weaken LsaCfgFlags).';
    } else if (shadowedRules.length > 0 && matchedRuleId === 'rule-broad-mab-catchall') {
      hint = `Policy shadowing hit! Move '${matchedRuleId}' BELOW specific OT/Printer profiling rules or narrow its conditions.`;
    } else if (authFailureReason === 'MISSING_CLIENT_AUTH_EKU_1_3_6_1_5_5_7_3_2') {
      hint = 'Regenerate certificate template with Enhanced Key Usage Client Authentication (1.3.6.1.5.5.7.3.2).';
    } else if (authFailureReason === 'PSN_UNREACHABLE_PORT_DROP') {
      hint = 'No RADIUS response from ISE PSNs and no AAA_DOWN handler: add CRITICAL_DATA_VLAN service-template in IBNS 2.0.';
    } else if (!ctx.identityAttributesComplete && ctx.authMethod === 'MAB') {
      hint = 'Incomplete Device-Sensor / DHCP profiling attributes lowered certainty below rule threshold; verify ip helper-address & accounting.';
    }

    return {
      decision,
      radiusResponse,
      authcPassed,
      authzMatched,
      effectivePortAction,
      connectivityStatus,
      coaStatus,
      vlan,
      dacl,
      sgt,
      redirectUrl,
      matchedRuleId,
      authFailureReason,
      shadowedRules,
      traceSteps: trace,
      troubleshootingHint: hint,
      modelBoundaries: {
        isEducationalModel: true,
        separatesRadiusResponseFromFallback: true,
        separatesAuthFromVlanAndDhcp: true
      },
      summary: `${decision} [${radiusResponse}] -> Port: ${effectivePortAction} | Net: ${connectivityStatus}${vlan ? ` (VLAN ${vlan})` : ''}${matchedRuleId ? ` via ${matchedRuleId}` : ''}`
    };
  }

  const NAC_POLICY_DRILLS = [
    {
      id: 'nac-drill-shadow-mab',
      title: {
        en: 'Drill 1 · MAB Policy Shadowing Trap',
        uk: 'Завдання 1 · Пастка перекриття правил (Policy Shadowing) у MAB',
        pl: 'Ćwiczenie 1 · Pułapka przesłaniania reguł (Policy Shadowing) w MAB'
      },
      prompt: {
        en: 'An admin enables `rule-broad-mab-catchall` (VLAN 95 Guest Restricted) and moves it to Rank #1 ABOVE `rule-ot-plc` (VLAN 140). When an OT PLC (`Certainty=60%`) authenticates via MAB, which rule wins?',
        uk: 'Адміністратор увімкнув `rule-broad-mab-catchall` (VLAN 95) і перемістив його на позицію №1 НАД `rule-ot-plc` (VLAN 140). Яке правило спрацює для OT PLC (`Certainty=60%`) по MAB?',
        pl: 'Administrator włączył `rule-broad-mab-catchall` (VLAN 95) i przeniósł je na pozycję nr 1 NAD `rule-ot-plc` (VLAN 140). Która reguła wygra dla OT PLC (`Certainty=60%`) w MAB?'
      },
      context: { authMethod: 'MAB', endpointProfile: 'OT-PLC', profilingCertainty: 60 },
      makeRules: () => movePolicyRule(DEFAULT_POLICY_RULES.map((r) => (r.id === 'rule-broad-mab-catchall' ? { ...r, enabled: true } : r)), 5, -5),
      options: ['rule-broad-mab-catchall', 'rule-ot-plc', 'rule-default-deny'],
      answerId: 'rule-broad-mab-catchall',
      explanation: {
        en: 'ISE evaluates Authorization rules strictly top-down (first match wins). Placing a wildcard MAB rule above a profiled OT PLC rule shadows `rule-ot-plc`, dumping industrial PLCs into VLAN 95!',
        uk: 'ISE оцінює правила авторизації зверху вниз до першого збігу. Широке правило MAB вище за профіль OT PLC повністю перекриває `rule-ot-plc`, відправляючи ПЛК у VLAN 95!',
        pl: 'ISE ocenia reguły autoryzacji od góry do pierwszego dopasowania. Ogólna reguła MAB nad regułą profilu OT PLC zasłania `rule-ot-plc` i zrzuca sterowniki PLC do VLAN 95!'
      }
    },
    {
      id: 'nac-drill-peap-credguard',
      title: {
        en: 'Drill 2 · Windows 11 Credential Guard + PEAP Breakdown',
        uk: 'Завдання 2 · Відмова PEAP через Windows 11 Credential Guard',
        pl: 'Ćwiczenie 2 · Awaria PEAP przez Windows 11 Credential Guard'
      },
      prompt: {
        en: 'A managed Windows 11 laptop attempts `PEAP` (`MSCHAPv2`) with `credentialGuardActive=true` on a `closed` port. What is the effective port outcome?',
        uk: 'Корпоративний ноутбук Windows 11 запускає `PEAP` (`MSCHAPv2`) з `credentialGuardActive=true` на порту в режимі `closed`. Яким буде рішення на порту?',
        pl: 'Służbowy laptop Windows 11 próbuje `PEAP` (`MSCHAPv2`) przy `credentialGuardActive=true` na porcie `closed`. Jaki będzie wynik na porcie?'
      },
      context: { authMethod: 'PEAP', credentialGuardActive: true, enforcementMode: 'closed' },
      makeRules: () => DEFAULT_POLICY_RULES,
      options: ['Access-Reject / TRAFFIC_BLOCKED', 'Access-Accept / PERMIT_AUTHORIZED_ACCESS', 'Critical-Auth-Fallback'],
      answerId: 'Access-Reject / TRAFFIC_BLOCKED',
      explanation: {
        en: 'Credential Guard blocks cached/SSO NTLMv1 and MSCHAPv2 hashes in VBS, so unattended/SSO PEAP fails with `Access-Reject` and blocks the `closed` port. Fix: migrate to TEAP (`RFC 9930` / `RFC 7170`) or EAP-TLS rather than disabling Credential Guard.',
        uk: 'Credential Guard блокує кешовані/SSO NTLMv1 та MSCHAPv2 хеші у VBS, тому безшовний SSO PEAP зривається з `Access-Reject` і порт `closed` блокується. Рішення: міграція на TEAP (`RFC 9930` / `RFC 7170`) або EAP-TLS замість вимкнення Credential Guard.',
        pl: 'Credential Guard blokuje buforowane/SSO skróty NTLMv1 i MSCHAPv2 w VBS, więc bezobsługowe SSO PEAP zwraca `Access-Reject` i port `closed` zostaje zablokowany. Naprawa: migracja do TEAP (`RFC 9930` / `RFC 7170`) lub EAP-TLS bez wyłączania Credential Guard.'
      }
    },
    {
      id: 'nac-drill-monitor-override',
      title: {
        en: 'Drill 3 · Rejected Auth on Monitor Mode Switchport',
        uk: 'Завдання 3 · Відмова автентифікації на порту в Monitor Mode',
        pl: 'Ćwiczenie 3 · Odrzucenie autoryzacji na porcie w Monitor Mode'
      },
      prompt: {
        en: 'An EAP-TLS client presents a certificate WITHOUT Client Auth EKU (`ekuValid=false`) on a switchport in `monitor` mode (`no access-session closed`). What happens to live user traffic?',
        uk: 'Клієнт EAP-TLS подає сертифікат БЕЗ Client Auth EKU (`ekuValid=false`) на порт у `monitor` mode. Що відбувається з трафіком користувача?',
        pl: 'Klient EAP-TLS przedstawia certyfikat BEZ Client Auth EKU (`ekuValid=false`) na porcie w trybie `monitor`. Co dzieje się z ruchem użytkownika?'
      },
      context: { authMethod: 'EAP-TLS', ekuValid: false, enforcementMode: 'monitor' },
      makeRules: () => DEFAULT_POLICY_RULES,
      options: ['MONITOR_MODE_PERMIT_WITH_ALERT', 'TRAFFIC_BLOCKED', 'PERMIT_AUTHORIZED_ACCESS'],
      answerId: 'MONITOR_MODE_PERMIT_WITH_ALERT',
      explanation: {
        en: 'ISE logs `Access-Reject` (alerting admins to the missing `1.3.6.1.5.5.7.3.2` EKU!), yet the Catalyst switch in Monitor Mode preserves production connectivity (`MONITOR_MODE_PERMIT_WITH_ALERT`) so outages are prevented before Closed cutover.',
        uk: 'ISE фіксує `Access-Reject` у логах (сигналізуючи про відсутній EKU `1.3.6.1.5.5.7.3.2`), але комутатор у Monitor Mode пропускає трафік (`MONITOR_MODE_PERMIT_WITH_ALERT`), не допускаючи простоїв до закриття портів.',
        pl: 'ISE rejestruje `Access-Reject` (ujawniając brak EKU `1.3.6.1.5.5.7.3.2`), lecz przełącznik w trybie Monitor przepuszcza ruch (`MONITOR_MODE_PERMIT_WITH_ALERT`), zapobiegając awariom przed trybem Closed.'
      }
    },
    {
      id: 'nac-drill-psn-blackout',
      title: {
        en: 'Drill 4 · WAN Cut Unreachable PSN With Critical-Auth',
        uk: 'Завдання 4 · Обрив WAN до PSN за наявності Critical-Auth',
        pl: 'Ćwiczenie 4 · Przerwanie WAN do PSN z włączonym Critical-Auth'
      },
      prompt: {
        en: 'All ISE PSNs become unreachable (`psnReachable=false`) on a `closed` switchport that DOES have `criticalAuthConfigured=true` (`VLAN 900`). Which state applies?',
        uk: 'Усі вузли ISE PSN недоступні (`psnReachable=false`) на порту `closed`, де налаштовано `criticalAuthConfigured=true` (`VLAN 900`). Який стан застосується?',
        pl: 'Wszystkie węzły ISE PSN są nieosiągalne (`psnReachable=false`) na porcie `closed`, który ma `criticalAuthConfigured=true` (`VLAN 900`). Co się stanie?'
      },
      context: { psnReachable: false, criticalAuthConfigured: true, enforcementMode: 'closed' },
      makeRules: () => DEFAULT_POLICY_RULES,
      options: ['Critical-Auth-Fallback (VLAN 900)', 'Access-Reject / TRAFFIC_BLOCKED', 'rule-corp-eaptls'],
      answerId: 'Critical-Auth-Fallback (VLAN 900)',
      explanation: {
        en: 'Once RADIUS dead-criteria triggers `AAA_DOWN` in IBNS 2.0, the Catalyst switch activates `CRITICAL_DATA_VLAN` (`VLAN 900`) locally so branch users stay operational despite WAN loss.',
        uk: 'Щойно таймери RADIUS переведуть сервери у стан DEAD і спрацює `AAA_DOWN` в IBNS 2.0, комутатор локально активує `CRITICAL_DATA_VLAN` (`VLAN 900`), зберігаючи роботу філії під час обриву WAN.',
        pl: 'Gdy kryteria dead RADIUS oznaczą PSN jako nieosiągalne i zadziała zdarzenie `AAA_DOWN` w IBNS 2.0, przełącznik lokalnie aktywuje `CRITICAL_DATA_VLAN` (`VLAN 900`), chroniąc oddział przed paraliżem.'
      }
    },
    {
      id: 'nac-drill-single-host-phone',
      title: {
        en: 'Drill 5 · IP Phone + PC Behind `single-host` Port',
        uk: 'Завдання 5 · IP-телефон + ПК на порту в режимі `single-host`',
        pl: 'Ćwiczenie 5 · Telefon IP + PC na porcie `single-host`'
      },
      prompt: {
        en: 'An IP Phone connects first, followed by a daisy-chained laptop (`phonePlusPcAttached=true`), while the port runs `hostMode="single-host"` in `closed` mode. What happens?',
        uk: 'IP-телефон і підключений за ним ноутбук (`phonePlusPcAttached=true`) опиняються на порту `single-host` у режимі `closed`. Що трапиться?',
        pl: 'Telefon IP i podpięty za nim laptop (`phonePlusPcAttached=true`) pracują na porcie `single-host` w trybie `closed`. Co się wydarzy?'
      },
      context: { hostMode: 'single-host', phonePlusPcAttached: true, enforcementMode: 'closed' },
      makeRules: () => DEFAULT_POLICY_RULES,
      options: ['Access-Reject / SINGLE_HOST_PHONE_PC_VIOLATION', 'PERMIT_AUTHORIZED_ACCESS', 'Critical-Auth-Fallback'],
      answerId: 'Access-Reject / SINGLE_HOST_PHONE_PC_VIOLATION',
      explanation: {
        en: '`single-host` permits strictly 1 MAC total on the switchport; daisy-chained Phone + PC ports MUST use `multi-domain` (1 Voice MAC + 1 Data MAC) or `multi-auth`.',
        uk: '`single-host` дозволяє суворо 1 MAC на порт; послідовно зʼєднані телефон і ПК ОБОВʼЯЗКОВО потребують режиму `multi-domain` (1 Voice MAC + 1 Data MAC) або `multi-auth`.',
        pl: '`single-host` dopuszcza ściśle 1 adres MAC na porcie; łańcuch Telefon + PC WYMAGA trybu `multi-domain` (1 MAC głosowy + 1 MAC danych) lub `multi-auth`.'
      }
    }
  ];

  function gradePolicyDrill(drillId, chosenOption) {
    const drill = NAC_POLICY_DRILLS.find((d) => d.id === drillId);
    if (!drill) throw new Error(`Unknown NAC policy drill: ${drillId}`);
    const rules = drill.makeRules();
    const evaluated = evaluateNacDecision(drill.context, rules);
    const derived = drill.id === 'nac-drill-shadow-mab'
      ? evaluated.matchedRuleId
      : drill.id === 'nac-drill-peap-credguard'
        ? `${evaluated.decision} / ${evaluated.effectivePortAction}`
        : drill.id === 'nac-drill-monitor-override'
          ? evaluated.effectivePortAction
          : drill.id === 'nac-drill-psn-blackout'
            ? `${evaluated.decision} (VLAN ${evaluated.vlan})`
            : `${evaluated.decision} / ${evaluated.authFailureReason}`;
    const passed = String(chosenOption || '') === derived && derived === drill.answerId;
    return {
      passed,
      expectedAnswer: drill.answerId,
      derivedOutcome: derived,
      evaluated,
      explanation: drill.explanation
    };
  }

  // =========================================================================
  // INTERACTIVE 802.1X / NAC PACKET FLOW SEQUENCE TRAINER (12 SCENARIOS)
  // =========================================================================
  const PACKET_FLOW_SCENARIOS = [
    {
      id: 'flow-eaptls-dacl-sgt',
      title: {
        en: '01. Healthy EAP-TLS + Downloadable ACL (dACL) & SGT Assignment',
        uk: '01. Успішний EAP-TLS + завантаження dACL і призначення SGT',
        pl: '01. Poprawny EAP-TLS + pobranie dACL i przydział SGT'
      },
      steps: [
        { from: 'Switch', to: 'Supplicant', proto: 'EAPoL-Request-Identity', port: 'L2 0x888E', summary: 'Port links up; Catalyst C3PL sends EAP-Request/Identity to endpoint PAE.' },
        { from: 'Supplicant', to: 'Switch', proto: 'EAPoL-Response-Identity', port: 'L2 0x888E', summary: 'Endpoint replies with machine/user identity (e.g., host/laptop-01.corp.example).' },
        { from: 'Switch', to: 'ISE PSN', proto: 'RADIUS Access-Request', port: 'UDP 1812', summary: 'Switch wraps EAP payload inside RADIUS AVPs (NAS-IP, Calling-Station-Id, EAP-Message).' },
        { from: 'ISE PSN', to: 'Supplicant', proto: 'RADIUS Access-Challenge / TLS 1.3 Mutual Handshake', port: 'UDP 1812 / EAP', summary: 'ISE presents EAP server cert; endpoint verifies Issuing CA and sends X.509 client cert + CertificateVerify.' },
        { from: 'ISE PSN', to: 'Switch', proto: 'RADIUS Access-Accept (VLAN + SGT + dACL name)', port: 'UDP 1812', summary: 'ISE returns AuthZ profile with Cisco-AVPair `ACS:CiscoSecure-Defined-ACL`, VLAN 110, `cts:security-group-tag=000c`.' },
        { from: 'Switch', to: 'ISE PSN', proto: 'RADIUS Access-Request (dACL Download)', port: 'UDP 1812', summary: 'Switch sends dedicated Access-Request to fetch concrete `xACSACLx-IP-DACL_CORP` ACE lines for hardware TCAM.' },
        { from: 'Switch', to: 'Port HW', proto: 'IBNS 2.0 Port Authorized + RADIUS Acct-Start', port: 'UDP 1813', summary: 'TCAM installs dACL + SGT, VLAN opens, and switch emits Accounting-Start with endpoint IP via SISF.' }
      ]
    },
    {
      id: 'flow-teap-chaining',
      title: {
        en: '02. TEAP (RFC 9930 / hist. RFC 7170) Machine + User EAP Chaining Under Credential Guard',
        uk: '02. TEAP (RFC 9930 / іст. RFC 7170): ланцюгова автентифікація машини й користувача під Credential Guard',
        pl: '02. TEAP (RFC 9930 / hist. RFC 7170): łańcuchowe uwierzytelnianie maszyny i użytkownika pod Credential Guard'
      },
      steps: [
        { from: 'Supplicant', to: 'ISE PSN', proto: 'EAPoL-Start -> TEAP Outer TLS Tunnel', port: 'UDP 1812', summary: 'Windows 11 supplicant negotiates TEAP (Method Type 55) TLS 1.2/1.3 outer encrypted tunnel.' },
        { from: 'Supplicant', to: 'ISE PSN', proto: 'TEAP Inner EAP #1: Machine EAP-TLS', port: 'TLS Tunnel', summary: 'Inside tunnel, Windows presents computer certificate (`Domain Computers`); ISE records Machine=Passed.' },
        { from: 'ISE PSN', to: 'Supplicant', proto: 'TEAP Request Inner EAP #2 (Intermediate-Result TLV)', port: 'TLS Tunnel', summary: 'ISE acknowledges machine auth and requests user authentication inside the same TEAP session.' },
        { from: 'Supplicant', to: 'ISE PSN', proto: 'TEAP Inner EAP #2: User EAP-TLS (No SSO NTLM)', port: 'TLS Tunnel', summary: 'Windows presents user certificate (avoiding MSCHAPv2 SSO credentials blocked by Credential Guard) + Crypto-Binding TLV.' },
        { from: 'ISE PSN', to: 'Switch', proto: 'RADIUS Access-Accept (`EapChainingResult = User and Machine both succeeded`)', port: 'UDP 1812', summary: 'AuthZ rule matches compound identity (`Corp-Machine + Corp-User`) and assigns privileged SGT + VLAN 110.' }
      ]
    },
    {
      id: 'flow-eaptls-expired-ca',
      title: {
        en: '03. Expired / Untrusted Issuing Sub-CA Certificate TLS Failure',
        uk: '03. Збій TLS через прострочений або недовірений Issuing Sub-CA сертифікат',
        pl: '03. Błąd TLS z powodu wygasłego lub niezaufanego certyfikatu Issuing Sub-CA'
      },
      steps: [
        { from: 'Switch', to: 'ISE PSN', proto: 'RADIUS Access-Request (EAP-TLS Start)', port: 'UDP 1812', summary: 'Switch relays client EAP identity toward ISE PSN.' },
        { from: 'ISE PSN', to: 'Supplicant', proto: 'TLS ServerHello + ISE EAP Certificate', port: 'UDP 1812', summary: 'ISE sends its EAP Authentication certificate and CertificateRequest.' },
        { from: 'Supplicant', to: 'ISE PSN', proto: 'TLS Alert (bad_certificate / unknown_ca)', port: 'UDP 1812', summary: 'Client checks ISE EAP server cert against local Root Store OR sends client cert signed by missing/expired Sub-CA.' },
        { from: 'ISE PSN', to: 'Switch', proto: 'EAP-Failure + RADIUS Access-Reject (12514 / Unknown CA)', port: 'UDP 1812', summary: 'ISE fails TLS handshake before AuthZ ever evaluates and records exact PKI failure reason in MnT Live Logs.' },
        { from: 'Switch', to: 'Port HW', proto: 'IBNS 2.0 Authentication-Failure Handler', port: 'L2 Control', summary: 'Closed port remains blocked; Monitor port logs alert while allowing fallback connectivity.' }
      ]
    },
    {
      id: 'flow-eaptls-wrong-eku',
      title: {
        en: '04. EAP-TLS Rejected: Missing Client Auth EKU (`1.3.6.1.5.5.7.3.2`)',
        uk: '04. Відхилення EAP-TLS: сертифікат без Client Auth EKU (`1.3.6.1.5.5.7.3.2`)',
        pl: '04. Odrzucenie EAP-TLS: certyfikat bez Client Auth EKU (`1.3.6.1.5.5.7.3.2`)'
      },
      steps: [
        { from: 'Supplicant', to: 'ISE PSN', proto: 'TLS Client Certificate Chain', port: 'UDP 1812', summary: 'Endpoint transmits valid CA-chained certificate containing only Server Auth EKU (`3.1`) or empty EKU.' },
        { from: 'ISE PSN', to: 'Local Cert Profile', proto: 'X.509 EKU Validation Gate', port: 'ISE Internal', summary: 'ISE inspects Certificate EKU field: Client Authentication OID `1.3.6.1.5.5.7.3.2` is missing!' },
        { from: 'ISE PSN', to: 'Switch', proto: 'EAP-Failure + RADIUS Access-Reject (12517 Wrong EKU)', port: 'UDP 1812', summary: 'ISE immediately rejects handshake; AuthZ rules are never reached.' },
        { from: 'Switch', to: 'Supplicant', proto: 'EAPoL-Failure', port: 'L2 0x888E', summary: 'Port holds unauthenticated state until AD CS / Intune SCEP issues proper Client Authentication certificate.' }
      ]
    },
    {
      id: 'flow-mab-profiling-coa',
      title: {
        en: '05. MAB Initial Quarantine -> DHCP Profiling -> UDP CoA Port-Bounce',
        uk: '05. Первинний карантин MAB -> DHCP-профілювання -> UDP CoA Port-Bounce',
        pl: '05. Początkowa kwarantanna MAB -> Profilowanie DHCP -> UDP CoA Port-Bounce'
      },
      steps: [
        { from: 'Printer/Camera', to: 'Switch', proto: 'Link-Up (No EAPoL Response)', port: 'L1/L2', summary: 'Headless IoT device ignores EAPoL-Request; concurrent `mab priority 20` sends MAC address as username/password.' },
        { from: 'Switch', to: 'ISE PSN', proto: 'RADIUS Access-Request (MAB Unknown)', port: 'UDP 1812', summary: 'Endpoint has never been profiled yet; ISE puts port into provisional VLAN 99 (`Profiled-Pending` dACL permitting DHCP).' },
        { from: 'Printer/Camera', to: 'Switch -> ISE PSN', proto: 'DHCP Discover (`ip helper-address` Option 55/60)', port: 'UDP 67', summary: 'Switch relays DHCP request BOTH to DHCP server AND via `ip helper-address` to ISE PSN DHCP probe + SISF/device-sensor Accounting.' },
        { from: 'ISE PSN', to: 'Profiling Engine', proto: 'Certainty Factor Exceeds Threshold (`>=30`)', port: 'ISE Internal', summary: 'DHCP Option 55 + MAC OUI elevate endpoint profile from `Unknown` -> `Axis-Camera` or `Enterprise-Printer`!' },
        { from: 'ISE PSN', to: 'Switch', proto: 'RADIUS CoA-Request (`Port-Bounce` / Reauth)', port: 'UDP 1700 / 3799', summary: 'ISE sends CoA over `dynamic-author` port! `Port-Bounce` drops link ~1s forcing fresh DHCP Discover in VLAN 130/200.' },
        { from: 'Printer/Camera', to: 'Switch', proto: 'MAB Re-Auth -> VLAN 130 + Print dACL', port: 'UDP 1812', summary: 'Endpoint re-authenticates now matching specific `rule-printer-mab`, pulls new IP in VLAN 130 cleanly.' }
      ]
    },
    {
      id: 'flow-cwa-redirect-coa',
      title: {
        en: '06. Guest Central WebAuth (CWA): Pre-Auth Redirect ACL -> Portal -> CoA Reauth',
        uk: '06. Guest CWA WebAuth: Redirect ACL -> Портал автентифікації -> CoA Reauth',
        pl: '06. Guest CWA WebAuth: Redirect ACL -> Portal uwierzytelniania -> CoA Reauth'
      },
      steps: [
        { from: 'Guest Device', to: 'Switch', proto: 'Link-Up -> MAB Fallback', port: 'L2', summary: 'Unmanaged guest laptop has no 802.1X profile; concurrent MAB hits ISE Guest-CWA rule.' },
        { from: 'ISE PSN', to: 'Switch', proto: 'RADIUS Access-Accept (`url-redirect-acl=DACL_CWA_REDIRECT` + `url-redirect=...`)', port: 'UDP 1812', summary: 'ISE assigns guest VLAN 250 plus Redirect URL containing unique `sessionId` audit token.' },
        { from: 'Guest Browser', to: 'Switch HTTP Intercept', proto: 'TCP/80/443 HTTP Request -> HTTP 302 Redirect', port: 'TCP 80/8443', summary: 'Switch HTTP interception catches traffic matching `DACL_CWA_REDIRECT` and redirects browser to ISE Sponsor/Hotspot portal (`8443`).' },
        { from: 'Guest Browser', to: 'ISE Portal VIP/PSN', proto: 'HTTPS Portal Registration / Sponsor Approval', port: 'TCP 8443', summary: 'Guest enters credentials or clicks AUP; browser MUST resolve ISE FQDN via permitted DNS & reach PSN port 8443 directly.' },
        { from: 'ISE PSN', to: 'Switch', proto: 'RADIUS CoA-Reauthenticate (`session-id`)', port: 'UDP 1700 / 3799', summary: 'ISE triggers CoA without bouncing link; switch re-queries ISE and promotes port to `DACL_GUEST_INTERNET_ONLY`!' }
      ]
    },
    {
      id: 'flow-psn-down-critical-auth',
      title: {
        en: '07. PSN Unreachable Over WAN -> Dead-Time Trigger -> Critical-Auth VLAN',
        uk: '07. Недоступність PSN через WAN -> Dead-Time -> Critical-Auth VLAN',
        pl: '07. Nieosiągalność PSN po WAN -> Dead-Time -> Critical-Auth VLAN'
      },
      steps: [
        { from: 'Branch Switch', to: 'ISE PSN 1 & 2', proto: 'RADIUS Access-Request (Timeouts x Retries)', port: 'UDP 1812', summary: 'WAN fiber cut isolates branch site from central/regional PSNs.' },
        { from: 'Branch Switch', to: 'AAA Group Timer', proto: 'dead-criteria time 5 tries 3 + automate-tester', port: 'Switch Local', summary: 'Switch detects consecutive unacknowledged probes/requests and marks all RADIUS PSNs `DEAD` for `deadtime 15` min.' },
        { from: 'Switch C3PL', to: 'Port HW', proto: 'event authentication-failure -> class AAA_DOWN', port: 'IOS-XE IBNS 2.0', summary: 'Instead of dropping port in `closed` mode, C3PL triggers `activate service-template CRITICAL_DATA_VLAN` (`VLAN 900`) + `CRITICAL_VOICE`.' },
        { from: 'ISE PSN', to: 'Branch Switch', proto: 'automate-tester Probe Succeeds (WAN Restored)', port: 'UDP 1812', summary: 'Switch detects PSN `ALIVE` again (`show aaa servers`), runs `event aaa-available`, and re-authenticates critical sessions back to normal AuthZ!' }
      ]
    },
    {
      id: 'flow-monitor-vs-closed',
      title: {
        en: '08. IBNS 2.0 Monitor Mode (`open`) vs Closed Mode Enforcement Difference',
        uk: '08. Порівняння потоків Monitor Mode (`open`) проти Closed Mode в IBNS 2.0',
        pl: '08. Różnica przepływu Monitor Mode (`open`) vs Closed Mode w IBNS 2.0'
      },
      steps: [
        { from: 'Endpoint', to: 'Switch Port', proto: 'Pre-Auth DHCP / ARP / Application Traffic', port: 'Data Plane', summary: 'Traffic arrives immediately upon link-up before 802.1X handshake completes.' },
        { from: 'Switch (`Monitor`)', to: 'Port HW', proto: '`access-session open` Default Permit', port: 'Control Plane', summary: 'In Monitor Mode, Catalyst forwards all traffic unimpeded while running concurrent `dot1x`/`mab` telemetry silently to ISE MnT.' },
        { from: 'Switch (`Closed`)', to: 'Port HW', proto: '`access-session closed` Pre-Auth Drop', port: 'Control Plane', summary: 'In Closed Mode, Catalyst drops EVERY non-EAPoL frame (including DHCP/ARP) until ISE returns explicit Access-Accept!' },
        { from: 'Switch (`Low-Impact`)', to: 'Port HW', proto: 'Pre-Auth ACL + Post-Auth dACL Merge', port: 'Control Plane', summary: 'Low-Impact keeps `open` flag with an interface ACL (`DHCP/DNS/AD/ISE` only pre-auth) until ISE swaps it for user `dACL`.' }
      ]
    },
    {
      id: 'flow-phone-pc-multi-domain',
      title: {
        en: '09. IP Phone + PC Daisy-Chain Under IBNS 2.0 `multi-domain` Host Mode',
        uk: '09. Ланцюг IP-телефон + ПК у режимі `multi-domain` в IBNS 2.0',
        pl: '09. Łańcuch Telefon IP + PC w trybie `multi-domain` IBNS 2.0'
      },
      steps: [
        { from: 'Switch', to: 'IP Phone', proto: 'CDP / LLDP-MED Voice VLAN Advertisement', port: 'L2 TLV', summary: 'Catalyst negotiates PoE budget and advertises Voice VLAN ID `120` over CDP/LLDP-MED.' },
        { from: 'IP Phone', to: 'Switch', proto: 'EAP-TLS / MAB in Voice Domain (`tagged 802.1Q VLAN 120`)', port: 'UDP 1812', summary: 'ISE returns `Cisco-AVPair = device-traffic-class=voice` + `DACL_VOICE_SIGNAL` for the Voice session slot.' },
        { from: 'Laptop Behind Phone', to: 'Switch', proto: 'Untagged EAP-TLS in Data Domain (`access VLAN 110`)', port: 'L2 0x888E', summary: 'Because port runs `access-session host-mode multi-domain`, switch admits a SEPARATE Data MAC independently from Voice!' },
        { from: 'Switch HW', to: 'ISE PSN', proto: 'Two Parallel `Access-Session` Records on Same Physical Port', port: 'UDP 1813', summary: 'Both `Voice` (`VLAN 120, SGT 20`) and `Data` (`VLAN 110, SGT 10`) operate simultaneously without interfering.' }
      ]
    },
    {
      id: 'flow-macsec-eap-mka',
      title: {
        en: '10. Host-Facing 802.1AE MACsec Key Derivation via EAP-TLS + ISE MKA',
        uk: '10. Клієнтський 802.1AE MACsec: генерація ключів через EAP-TLS та ISE MKA',
        pl: '10. Kliencki 802.1AE MACsec: wyprowadzanie kluczy przez EAP-TLS i ISE MKA'
      },
      steps: [
        { from: 'Supplicant', to: 'ISE PSN', proto: 'EAP-TLS Handshake Generates 64B MSK', port: 'UDP 1812', summary: 'AnyConnect NAM / Windows native 802.1X completes EAP-TLS against ISE, both deriving shared Master Session Key (MSK).' },
        { from: 'ISE PSN', to: 'Switch', proto: 'RADIUS Access-Accept (MS-MPPE-Send/Recv-Key + `linksec-policy=must-secure`)', port: 'UDP 1812', summary: 'ISE delivers derived MKA master key attributes inside encrypted RADIUS Access-Accept to Catalyst 9300 UADP.' },
        { from: 'Switch <-> Endpoint', to: 'MKA Key Server Election', proto: 'EAPoL-MKA (`Ethertype 0x888E`, Key Server Election)', port: 'L2 MKA', summary: 'Switch acts as MKA Key Server, verifies CAK/CKN derived from MSK, and distributes rotated AES-GCM-128/256 SAK.' },
        { from: 'Switch <-> Endpoint', to: '802.1AE Wire Encryption', proto: 'SecTAG (`0x88E5`) + ICV Integrity Check', port: 'Hardware PHY', summary: 'All Ethernet frames on the wire between PC and switch port are encrypted in UADP hardware (`24–32B` overhead).' }
      ]
    },
    {
      id: 'flow-peap-credguard-fail',
      title: {
        en: '11. Windows Credential Guard NTLM Block Breaking Legacy PEAP-MSCHAPv2',
        uk: '11. Блокування NTLM через Windows Credential Guard у застарілому PEAP-MSCHAPv2',
        pl: '11. Blokada NTLM przez Windows Credential Guard w starszym PEAP-MSCHAPv2'
      },
      steps: [
        { from: 'Switch', to: 'ISE PSN', proto: 'RADIUS Access-Request -> PEAP Outer TLS Setup', port: 'UDP 1812', summary: 'Windows laptop negotiates outer TLS tunnel to ISE PSN successfully.' },
        { from: 'ISE PSN', to: 'Supplicant', proto: 'PEAP Inner Phase-2: EAP-MSCHAPv2 Challenge', port: 'TLS Tunnel', summary: 'ISE requests NT-Response password hash proof via legacy MSCHAPv2 challenge.' },
        { from: 'Windows OS Kernel', to: 'Supplicant', proto: 'LSA Credential Guard Denies Cached Hash', port: 'Local OS', summary: 'VBS Credential Guard blocks transmitting SSO NT hashes; supplicant fails Phase-2 or pops repeated credential prompts.' },
        { from: 'ISE PSN', to: 'Switch', proto: 'RADIUS Access-Reject (22056 / MSCHAPv2 Aborted)', port: 'UDP 1812', summary: 'Migration to certificate-based EAP-TLS or TEAP removes NTLM dependency permanently.' }
      ]
    },
    {
      id: 'flow-radsec-tcp2083',
      title: {
        en: '12. RadSec (RFC 6614) Encrypted RADIUS & CoA Over Mutual TLS (`TCP/2083`)',
        uk: '12. Шифрований RadSec (RFC 6614) і CoA поверх взаємного TLS (`TCP/2083`)',
        pl: '12. Szyfrowany RadSec (RFC 6614) i CoA przez wzajemny TLS (`TCP/2083`)'
      },
      steps: [
        { from: 'Catalyst Switch', to: 'ISE PSN', proto: 'TCP 2083 SYN/ACK + Mutual TLS Handshake', port: 'TCP 2083', summary: 'Switch connects using `radius-server` RadSec client certificate/trustpoint; verifies ISE PSN SAN certificate.' },
        { from: 'Catalyst Switch', to: 'ISE PSN', proto: 'TLS-Protected RADIUS Access-Request (Standard Secret `radsec`)', port: 'TCP 2083', summary: 'All RADIUS attributes (including usernames, EAP payloads, MPPE keys) travel encrypted end-to-end inside persistent TLS.' },
        { from: 'ISE PSN', to: 'Catalyst Switch', proto: 'In-Tunnel RADIUS Access-Accept & Bidirectional CoA', port: 'TCP 2083', summary: 'CoA packets travel reliably inside TLS over TCP/2083 without requiring separate UDP 1700/3799 NAT firewall openings!' },
        { from: 'Switch TCP Monitor', to: 'Ops Alert', proto: 'Caveat: Head-of-Line Loss & Shared TCP Socket Timeout', port: 'Control Plane', summary: 'Packet loss on congested WAN stalls entire TCP 2083 pipe until TCP retransmit or RadSec reconnects—size `keepalive`/WAN QoS carefully.' }
      ]
    }
  ];

  function getFlowStepChallengeOptions(scenarioId, stepIndex) {
    const scen = PACKET_FLOW_SCENARIOS.find((s) => s.id === scenarioId);
    if (!scen) throw new Error(`Unknown packet flow scenario: ${scenarioId}`);
    if (!Number.isInteger(stepIndex) || stepIndex < 0 || stepIndex >= scen.steps.length) {
      throw new Error(`Invalid stepIndex ${stepIndex} for ${scenarioId}`);
    }
    const targetStep = scen.steps[stepIndex];
    const distractors = [];
    const seen = new Set([targetStep.proto]);
    for (const s of PACKET_FLOW_SCENARIOS) {
      for (const st of s.steps) {
        if (!seen.has(st.proto)) {
          seen.add(st.proto);
          distractors.push(st);
          if (distractors.length === 2) break;
        }
      }
      if (distractors.length === 2) break;
    }
    const raw = [targetStep, ...distractors];
    const shift = (stepIndex + scenarioId.length) % raw.length;
    return raw.map((_, i) => raw[(i + shift) % raw.length]);
  }

  function gradeFlowStepChallenge(scenarioId, stepIndex, chosenSummary) {
    const scen = PACKET_FLOW_SCENARIOS.find((s) => s.id === scenarioId);
    if (!scen) throw new Error(`Unknown packet flow scenario: ${scenarioId}`);
    if (!Number.isInteger(stepIndex) || stepIndex < 0 || stepIndex >= scen.steps.length) {
      throw new Error(`Invalid stepIndex ${stepIndex} for ${scenarioId}`);
    }
    const targetStep = scen.steps[stepIndex];
    const expectedKey = `${targetStep.proto} — ${targetStep.summary}`;
    const passed = String(chosenSummary || '') === expectedKey || String(chosenSummary || '') === targetStep.proto;
    return {
      passed,
      expectedProto: targetStep.proto,
      expectedKey,
      step: targetStep
    };
  }

  // =========================================================================
  // EN / UK / PL LOCALIZATION & INTERACTIVE WORKBENCH UI (#/academy/nac)
  // =========================================================================
  const I18N = {
    en: {
      title: 'Enterprise NAC Policy & 802.1X Sequence Simulator (Offline Workbench)',
      desc: 'Deterministic educational simulator for Cisco ISE / IBNS 2.0 policy evaluation, rule reordering, policy shadowing detection, PKI/EKU/CRL failures, Critical-Auth survivability, and 802.1X packet flows.',
      disclaimer: 'Not Cisco ISE or live Catalyst hardware — Original Educational Simulator. Separates ISE RADIUS AuthZ (Accept/Reject) vs no-response fallback, port enforcement, and VLAN/DHCP/app reachability; verify Catalyst 9000 C3PL, TCAM & ISE limits in a lab.',
      jumpNav: 'NAC workbench sections',
      navNames: ['1. Policy Decision Simulator', '2. Shadowing & Rule Drills (5)', '3. 802.1X Packet Flow Trainer (12)'],
      panels: [
        '1. NAC Policy Decision Simulator (10-Step Trace + Interactive Rule Reordering)',
        '2. NAC Policy Shadowing, PKI & IBNS 2.0 Drills (5 Scenarios)',
        '3. Interactive 802.1X / TEAP / CoA / MACsec Packet Flow Trainer (12 Flows)'
      ],
      runBtn: 'Evaluate Session',
      resetRulesBtn: 'Reset Default Rules',
      gradeBtn: 'Grade Answer',
      prevBtn: 'Prev Step',
      nextBtn: 'Next Step',
      toggleChallengeBtn: 'Toggle Challenge Mode',
      checkStepBtn: 'Check Next Frame',
      correctBadge: 'PASS — Exact Protocol & Policy Behavior Match',
      wrongBadge: 'REVIEW — Re-check Order, Host Mode or PKI Gate',
      notesLabel: 'Personal NAC Rollout & Policy Audit Scratchpad (stored locally in browser):',
      labels: {
        preset: 'Scenario Preset',
        authMethod: 'Auth Method',
        hostMode: 'Host Mode',
        enfMode: 'Switch Enforcement',
        adGroup: 'AD Group',
        profile: 'Endpoint Profile',
        certainty: 'Profiling Certainty (%)',
        posture: 'Posture Status',
        crl: 'CRL / OCSP Check',
        tlsValid: 'TLS Chain/SAN Valid',
        ekuValid: 'Client Auth EKU (3.2) Valid',
        credGuard: 'Windows Credential Guard Active',
        mdmOk: 'MDM Compliant',
        psnUp: 'PSN Reachable',
        critAuth: 'Critical-Auth Configured',
        phonePc: 'Phone + PC Daisy-Chain',
        randMac: 'Randomized LAA MAC',
        rulesHeader: 'Ordered Authorization Policy Rules (First-Match Evaluation — Use Up/Down to Test Shadowing)',
        moveUp: 'Up',
        moveDown: 'Down',
        toggleEn: 'Enable/Disable',
        shadowBanner: 'POLICY SHADOWING DETECTED:',
        stepCol: 'Step',
        stageCol: 'Pipeline Stage',
        outcomeCol: 'Status',
        detailCol: 'Evaluation Detail',
        drillLabel: 'Select Drill',
        yourAnswer: 'Your Prediction',
        flowLabel: 'Select Packet Flow',
        flowStepStatus: 'Step',
        predictPrompt: 'Predict the next frame / action at current step:',
        valErr: 'Input validation error:'
      }
    },
    uk: {
      title: 'Симулятор політик NAC та послідовностей 802.1X (Офлайн-тренажер)',
      desc: 'Детермінований навчальний симулятор для перевірки логіки Cisco ISE / IBNS 2.0, перевпорядкування правил, виявлення перекриття (Policy Shadowing), збоїв PKI/EKU/CRL, Critical-Auth і трас кадрів 802.1X.',
      disclaimer: 'Це НЕ реальний Cisco ISE чи комутатор Catalyst — авторський навчальний симулятор. Розділяє RADIUS AuthZ (Accept/Reject) від таймауту без відповіді, реакції порту та VLAN/DHCP-доступності; перевіряйте ліміти C3PL, TCAM і ISE в лабораторії.',
      jumpNav: 'Розділи тренажера NAC',
      navNames: ['1. Симулятор політик NAC', '2. Тренажер Shadowing та IBNS 2.0 (5)', '3. Послідовності пакетів 802.1X (12)'],
      panels: [
        '1. Симулятор рішень політик NAC (10 кроків + перестановка правил)',
        '2. Завдання на Policy Shadowing, PKI та IBNS 2.0 (5 сценаріїв)',
        '3. Інтерактивний тренажер потоків пакетів 802.1X / TEAP / CoA / MACsec (12 сценаріїв)'
      ],
      runBtn: 'Оцінити сесію',
      resetRulesBtn: 'Скинути правила',
      gradeBtn: 'Перевірити відповідь',
      prevBtn: 'Назад',
      nextBtn: 'Далі',
      toggleChallengeBtn: 'Режим перевірки кроків',
      checkStepBtn: 'Перевірити наступний кадр',
      correctBadge: 'ВІРНО — Точний збіг із логікою політик і протоколу',
      wrongBadge: 'ПЕРЕВІРТЕ — Звірте порядок правил, Host Mode або PKI',
      notesLabel: 'Нотатки аудиту політик NAC і хвиль міграції (локально у браузері):',
      labels: {
        preset: 'Шаблон сценарію',
        authMethod: 'Метод автентифікації',
        hostMode: 'Режим хостів (Host Mode)',
        enfMode: 'Режим порту (Enforcement)',
        adGroup: 'Група AD',
        profile: 'Профіль пристрою',
        certainty: 'Упевненість профілю (%)',
        posture: 'Стан Posture',
        crl: 'Перевірка CRL / OCSP',
        tlsValid: 'Ланцюг TLS / SAN валідні',
        ekuValid: 'EKU Client Auth (3.2) присутній',
        credGuard: 'Увімкнено Credential Guard',
        mdmOk: 'MDM Compliant',
        psnUp: 'PSN доступний (Reachable)',
        critAuth: 'Налаштований Critical-Auth',
        phonePc: 'Ланцюг IP-телефон + ПК',
        randMac: 'Випадковий MAC (LAA біт)',
        rulesHeader: 'Упорядковані правила авторизації (перший збіг перемагає — рухайте Вгору/Вниз)',
        moveUp: 'Вгору',
        moveDown: 'Вниз',
        toggleEn: 'Увімк./Вимк.',
        shadowBanner: 'ВИЯВЛЕНО ПЕРЕКРИТТЯ ПРАВИЛ (POLICY SHADOWING):',
        stepCol: 'Крок',
        stageCol: 'Етап конвеєра',
        outcomeCol: 'Статус',
        detailCol: 'Деталі оцінки',
        drillLabel: 'Оберіть завдання',
        yourAnswer: 'Ваш прогноз',
        flowLabel: 'Оберіть потік пакетів',
        flowStepStatus: 'Крок',
        predictPrompt: 'Спрогнозуйте наступний кадр або дію:',
        valErr: 'Помилка параметрів:'
      }
    },
    pl: {
      title: 'Symulator Polityk NAC i Sekwencji 802.1X (Warsztat Offline)',
      desc: 'Deterministyczny symulator edukacyjny oceny polityk Cisco ISE / IBNS 2.0, zmiany kolejności reguł, wykrywania przesłaniania reguł (Policy Shadowing), awarii PKI/EKU/CRL, przetrwania Critical-Auth i przepływów 802.1X.',
      disclaimer: 'To NIE jest żywy Cisco ISE ani przełącznik Catalyst — autorski symulator edukacyjny. Rozróżnia RADIUS AuthZ (Accept/Reject) od braku odpowiedzi, akcji portu oraz dostępności VLAN/DHCP; zweryfikuj limity C3PL, TCAM i ISE w laboratorium.',
      jumpNav: 'Sekcje warsztatu NAC',
      navNames: ['1. Symulator Polityk NAC', '2. Wyzwania Shadowing i IBNS 2.0 (5)', '3. Trener Pakietów 802.1X (12)'],
      panels: [
        '1. Symulator Decyzji Polityk NAC (Ślad 10-etapowy + Zmiana Kolejności Reguł)',
        '2. Ćwiczenia z Policy Shadowing, PKI i IBNS 2.0 (5 Scenariuszy)',
        '3. Interaktywny Trener Przepływów 802.1X / TEAP / CoA / MACsec (12 Przepływów)'
      ],
      runBtn: 'Oceń sesję',
      resetRulesBtn: 'Resetuj reguły',
      gradeBtn: 'Sprawdź odpowiedź',
      prevBtn: 'Poprzedni krok',
      nextBtn: 'Następny krok',
      toggleChallengeBtn: 'Tryb testu kroków',
      checkStepBtn: 'Sprawdź następną ramkę',
      correctBadge: 'POPRAWNIE — Zgodność z regułami polityki i protokołu',
      wrongBadge: 'DO POPRAWY — Sprawdź kolejność reguł, Host Mode lub PKI',
      notesLabel: 'Osobiste notatki audytu polityk NAC i migracji (zapisywane lokalnie):',
      labels: {
        preset: 'Predefiniowany scenariusz',
        authMethod: 'Metoda uwierzytelniania',
        hostMode: 'Tryb hostów (Host Mode)',
        enfMode: 'Tryb portu (Enforcement)',
        adGroup: 'Grupa AD',
        profile: 'Profil urządzenia',
        certainty: 'Pewność profilowania (%)',
        posture: 'Status Posture',
        crl: 'Weryfikacja CRL / OCSP',
        tlsValid: 'Łańcuch TLS / SAN poprawny',
        ekuValid: 'EKU Client Auth (3.2) obecny',
        credGuard: 'Aktywny Windows Credential Guard',
        mdmOk: 'Zgodność MDM',
        psnUp: 'PSN osiągalny (Reachable)',
        critAuth: 'Skonfigurowany Critical-Auth',
        phonePc: 'Łańcuch Telefon IP + PC',
        randMac: 'Losowy adres MAC (bit LAA)',
        rulesHeader: 'Uporządkowane reguły autoryzacji (pierwsze dopasowanie wygrywa — przesuwaj Góra/Dół)',
        moveUp: 'Góra',
        moveDown: 'Dół',
        toggleEn: 'Włącz/Wyłącz',
        shadowBanner: 'WYKRYTO PRZESŁANIANIE REGUŁ (POLICY SHADOWING):',
        stepCol: 'Krok',
        stageCol: 'Etap potoku',
        outcomeCol: 'Status',
        detailCol: 'Szczegóły oceny',
        drillLabel: 'Wybierz ćwiczenie',
        yourAnswer: 'Twoja prognoza',
        flowLabel: 'Wybierz przepływ pakietów',
        flowStepStatus: 'Krok',
        predictPrompt: 'Przewiduj następną ramkę lub akcję:',
        valErr: 'Błąd walidacji:'
      }
    }
  };

  function resolveLang(state) {
    const raw = String(
      (state && state.lang) ||
      (typeof document !== 'undefined' && document.documentElement && document.documentElement.lang) ||
      (typeof localStorage !== 'undefined' && localStorage.getItem('sne_hub_lang')) ||
      'en'
    ).toLowerCase();
    return Object.hasOwn(I18N, raw) ? raw : 'en';
  }

  function injectScopedStyles() {
    if (typeof document === 'undefined' || !document.getElementById || document.getElementById('nac-scoped-styles')) return;
    if (typeof document.createElement !== 'function' || !document.head) return;
    const style = document.createElement('style');
    style.id = 'nac-scoped-styles';
    style.textContent = `
      .nac-root { display: grid; gap: 14px; }
      .nac-nav-strip { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 10px; }
      .nac-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(195px, 1fr)); gap: 10px; margin-top: 10px; }
      .nac-field { display: grid; gap: 4px; font-size: 0.92rem; }
      .nac-field input, .nac-field select { width: 100%; max-width: 100%; box-sizing: border-box; padding: 6px 8px; }
      .nac-checks { display: flex; flex-wrap: wrap; gap: 10px 16px; margin: 10px 0; font-size: 0.9rem; }
      .nac-table-wrap { overflow-x: auto; max-width: 100%; margin: 10px 0; }
      .nac-table-wrap table { width: 100%; border-collapse: collapse; min-width: 480px; }
      .nac-table-wrap th, .nac-table-wrap td { border: 1px solid #334155; padding: 6px 8px; text-align: left; vertical-align: top; font-size: 0.88rem; }
      .nac-badge-pass { display: inline-block; padding: 4px 10px; border-radius: 4px; background: #14532d; color: #f0fdf4; font-weight: 700; }
      .nac-badge-warn { display: inline-block; padding: 4px 10px; border-radius: 4px; background: #78350f; color: #fef3c7; font-weight: 700; }
      .nac-badge-fail { display: inline-block; padding: 4px 10px; border-radius: 4px; background: #7f1d1d; color: #fef2f2; font-weight: 700; }
      .nac-shadow-alert { border-left: 4px solid #f59e0b; padding: 8px 12px; margin: 8px 0; background: rgba(245, 158, 11, 0.12); }
      .nac-rule-row-shadowed { background: rgba(239, 68, 68, 0.14); }
      .nac-rule-row-matched { background: rgba(34, 197, 94, 0.14); }
      .nac-flow-card { border: 1px solid #334155; border-radius: 6px; padding: 10px 12px; margin: 8px 0; }
      .nac-actions-row { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; margin: 8px 0; }
    `;
    document.head.appendChild(style);
  }

  function renderNacTools(work, state, esc = DEFAULT_ESC, note = () => '') {
    if (!work) throw new Error('Target container work is required');
    const safeEsc = typeof esc === 'function' ? esc : DEFAULT_ESC;
    const safeNote = typeof note === 'function' ? note : () => '';
    const lang = resolveLang(state);
    const t = I18N[lang];
    const lb = t.labels;
    injectScopedStyles();

    let currentRules = cloneRules(DEFAULT_POLICY_RULES);
    let currentFlowStep = 0;
    let challengeMode = false;

    const presets = {
      'healthy-eaptls': {
        authMethod: 'EAP-TLS', hostMode: 'multi-domain', enfMode: 'closed',
        adGroup: 'Domain Computers', profile: 'Workstation-Windows11', certainty: 90,
        posture: 'compliant', crl: 'good', tlsValid: true, ekuValid: true, credGuard: false,
        mdmOk: true, psnUp: true, critAuth: true, phonePc: false, randMac: false, enableBroadMab: false
      },
      'credguard-peap': {
        authMethod: 'PEAP', hostMode: 'multi-domain', enfMode: 'closed',
        adGroup: 'Domain Computers', profile: 'Workstation-Windows11', certainty: 90,
        posture: 'compliant', crl: 'good', tlsValid: true, ekuValid: true, credGuard: true,
        mdmOk: true, psnUp: true, critAuth: true, phonePc: false, randMac: false, enableBroadMab: false
      },
      'ot-shadow-trap': {
        authMethod: 'MAB', hostMode: 'multi-domain', enfMode: 'low-impact',
        adGroup: 'None', profile: 'OT-PLC', certainty: 65,
        posture: 'unknown', crl: 'good', tlsValid: true, ekuValid: true, credGuard: false,
        mdmOk: false, psnUp: true, critAuth: true, phonePc: false, randMac: false, enableBroadMab: true
      },
      'psn-wan-outage': {
        authMethod: 'EAP-TLS', hostMode: 'multi-domain', enfMode: 'closed',
        adGroup: 'Domain Computers', profile: 'Workstation-Windows11', certainty: 80,
        posture: 'compliant', crl: 'good', tlsValid: true, ekuValid: true, credGuard: false,
        mdmOk: true, psnUp: false, critAuth: true, phonePc: true, randMac: false, enableBroadMab: false
      },
      'random-mac-mab': {
        authMethod: 'MAB', hostMode: 'multi-auth', enfMode: 'closed',
        adGroup: 'None', profile: 'Unknown', certainty: 10,
        posture: 'unknown', crl: 'good', tlsValid: true, ekuValid: true, credGuard: false,
        mdmOk: false, psnUp: true, critAuth: true, phonePc: false, randMac: true, enableBroadMab: false
      }
    };

    const panelIds = ['nac-policy-sim', 'nac-drill-panel', 'nac-flow-trainer'];

    work.innerHTML = `<div class="nac-root">
      <article>
        <h2>${safeEsc(t.title)}</h2>
        <p>${safeEsc(t.desc)}</p>
        <p class="callout">${safeEsc(t.disclaimer)}</p>
        <div role="navigation" class="nac-nav-strip" aria-label="${safeEsc(t.jumpNav)}">
          ${panelIds.map((pid, i) => `<button type="button" class="btn nac-jump-btn" data-nac-target="${pid}">${safeEsc(t.navNames[i])}</button>`).join('')}
        </div>
      </article>

      <details open id="nac-policy-sim">
        <summary><b>${safeEsc(t.panels[0])}</b></summary>
        <div class="nac-grid">
          <div class="nac-field">
            <label for="nac-preset">${safeEsc(lb.preset)}</label>
            <select id="nac-preset">
              <option value="healthy-eaptls">Healthy Corp EAP-TLS + SGT</option>
              <option value="credguard-peap">Windows Credential Guard PEAP Failure</option>
              <option value="ot-shadow-trap">OT PLC MAB Rule Shadowing Trap</option>
              <option value="psn-wan-outage">PSN WAN Outage + Critical-Auth</option>
              <option value="random-mac-mab">Randomized LAA MAC Under MAB</option>
            </select>
          </div>
          <div class="nac-field">
            <label for="nac-auth-method">${safeEsc(lb.authMethod)}</label>
            <select id="nac-auth-method">
              <option value="EAP-TLS">EAP-TLS</option>
              <option value="TEAP">TEAP (RFC 9930 / 7170)</option>
              <option value="PEAP">PEAP-MSCHAPv2</option>
              <option value="MAB">MAB</option>
              <option value="WebAuth">WebAuth (CWA)</option>
            </select>
          </div>
          <div class="nac-field">
            <label for="nac-host-mode">${safeEsc(lb.hostMode)}</label>
            <select id="nac-host-mode">
              <option value="multi-domain">multi-domain (Voice+Data)</option>
              <option value="single-host">single-host</option>
              <option value="multi-auth">multi-auth</option>
              <option value="multi-host">multi-host</option>
            </select>
          </div>
          <div class="nac-field">
            <label for="nac-enf-mode">${safeEsc(lb.enfMode)}</label>
            <select id="nac-enf-mode">
              <option value="closed">Closed Mode</option>
              <option value="low-impact">Low-Impact Mode</option>
              <option value="monitor">Monitor Mode</option>
            </select>
          </div>
          <div class="nac-field">
            <label for="nac-ad-group">${safeEsc(lb.adGroup)}</label>
            <select id="nac-ad-group">
              <option value="Domain Computers">Domain Computers</option>
              <option value="Corp-Endpoints">Corp-Endpoints</option>
              <option value="None">None (Non-AD / Headless)</option>
            </select>
          </div>
          <div class="nac-field">
            <label for="nac-profile">${safeEsc(lb.profile)}</label>
            <select id="nac-profile">
              <option value="Workstation-Windows11">Workstation-Windows11</option>
              <option value="OT-PLC">OT-PLC</option>
              <option value="Enterprise-Printer">Enterprise-Printer</option>
              <option value="Unknown">Unknown</option>
            </select>
          </div>
          <div class="nac-field">
            <label for="nac-certainty">${safeEsc(lb.certainty)}</label>
            <input id="nac-certainty" type="number" min="0" max="100" value="90">
          </div>
          <div class="nac-field">
            <label for="nac-posture">${safeEsc(lb.posture)}</label>
            <select id="nac-posture">
              <option value="compliant">compliant</option>
              <option value="non-compliant">non-compliant</option>
              <option value="unknown">unknown</option>
            </select>
          </div>
          <div class="nac-field">
            <label for="nac-crl">${safeEsc(lb.crl)}</label>
            <select id="nac-crl">
              <option value="good">good</option>
              <option value="revoked">revoked</option>
              <option value="unreachable-soft">unreachable (soft-fail)</option>
              <option value="unreachable-strict">unreachable (strict-fail)</option>
            </select>
          </div>
        </div>
        <div class="nac-checks">
          <label><input type="checkbox" id="nac-tls-ok" checked> ${safeEsc(lb.tlsValid)}</label>
          <label><input type="checkbox" id="nac-eku-ok" checked> ${safeEsc(lb.ekuValid)}</label>
          <label><input type="checkbox" id="nac-cred-guard"> ${safeEsc(lb.credGuard)}</label>
          <label><input type="checkbox" id="nac-mdm-ok" checked> ${safeEsc(lb.mdmOk)}</label>
          <label><input type="checkbox" id="nac-psn-up" checked> ${safeEsc(lb.psnUp)}</label>
          <label><input type="checkbox" id="nac-crit-auth" checked> ${safeEsc(lb.critAuth)}</label>
          <label><input type="checkbox" id="nac-phone-pc"> ${safeEsc(lb.phonePc)}</label>
          <label><input type="checkbox" id="nac-rand-mac"> ${safeEsc(lb.randMac)}</label>
        </div>
        <div class="nac-actions-row">
          <button type="button" class="btn btn-primary" id="nac-eval-run">${safeEsc(t.runBtn)}</button>
          <button type="button" class="btn" id="nac-rules-reset">${safeEsc(t.resetRulesBtn)}</button>
        </div>
        <div id="nac-policy-out" aria-live="polite"></div>
        <p><b>${safeEsc(lb.rulesHeader)}</b></p>
        <div class="nac-table-wrap" id="nac-rules-table" tabindex="0" role="region" aria-label="Ordered NAC rules"></div>
      </details>

      <details open id="nac-drill-panel">
        <summary><b>${safeEsc(t.panels[1])}</b></summary>
        <div class="nac-grid">
          <div class="nac-field">
            <label for="nac-drill-sel">${safeEsc(lb.drillLabel)}</label>
            <select id="nac-drill-sel">
              ${NAC_POLICY_DRILLS.map((d) => `<option value="${safeEsc(d.id)}">${safeEsc(d.title[lang] || d.title.en)}</option>`).join('')}
            </select>
          </div>
          <div class="nac-field">
            <label for="nac-drill-choice">${safeEsc(lb.yourAnswer)}</label>
            <select id="nac-drill-choice"></select>
          </div>
        </div>
        <p id="nac-drill-prompt"></p>
        <p><button type="button" class="btn" id="nac-drill-grade">${safeEsc(t.gradeBtn)}</button></p>
        <div id="nac-drill-res" role="status"></div>
      </details>

      <details open id="nac-flow-trainer">
        <summary><b>${safeEsc(t.panels[2])}</b></summary>
        <div class="nac-grid">
          <div class="nac-field">
            <label for="nac-flow-sel">${safeEsc(lb.flowLabel)}</label>
            <select id="nac-flow-sel">
              ${PACKET_FLOW_SCENARIOS.map((f) => `<option value="${safeEsc(f.id)}">${safeEsc(f.title[lang] || f.title.en)}</option>`).join('')}
            </select>
          </div>
        </div>
        <div class="nac-actions-row">
          <button type="button" class="btn" id="nac-flow-prev">${safeEsc(t.prevBtn)}</button>
          <button type="button" class="btn" id="nac-flow-next">${safeEsc(t.nextBtn)}</button>
          <button type="button" class="btn" id="nac-flow-mode">${safeEsc(t.toggleChallengeBtn)}</button>
        </div>
        <div id="nac-flow-out" aria-live="polite"></div>
      </details>

      <article>
        <p><b>${safeEsc(t.notesLabel)}</b></p>
        ${safeNote('nac:workbench-notes')}
      </article>
    </div>`;

    const $ = (s) => work.querySelector(s);
    const val = (id) => $('#' + id).value;

    work.querySelectorAll('.nac-jump-btn').forEach((b) => {
      b.onclick = () => {
        const panel = $('#' + b.dataset.nacTarget);
        if (panel) {
          panel.open = true;
          panel.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      };
    });

    const renderPolicyOutput = () => {
      try {
        const res = evaluateNacDecision({
          authMethod: val('nac-auth-method'),
          hostMode: val('nac-host-mode'),
          enforcementMode: val('nac-enf-mode'),
          adGroup: val('nac-ad-group'),
          endpointProfile: val('nac-profile'),
          profilingCertainty: val('nac-certainty'),
          postureStatus: val('nac-posture'),
          crlStatus: val('nac-crl'),
          tlsCertValid: $('#nac-tls-ok').checked,
          ekuValid: $('#nac-eku-ok').checked,
          credentialGuardActive: $('#nac-cred-guard').checked,
          mdmCompliant: $('#nac-mdm-ok').checked,
          psnReachable: $('#nac-psn-up').checked,
          criticalAuthConfigured: $('#nac-crit-auth').checked,
          phonePlusPcAttached: $('#nac-phone-pc').checked,
          randomizedMacLaa: $('#nac-rand-mac').checked
        }, currentRules);

        const badgeCls = res.decision === 'Access-Accept' ? 'nac-badge-pass'
          : (res.decision === 'Critical-Auth-Fallback' || res.effectivePortAction.startsWith('MONITOR') ? 'nac-badge-warn' : 'nac-badge-fail');
        const shadowHtml = res.shadowedRules.length
          ? `<div class="nac-shadow-alert"><strong>${safeEsc(lb.shadowBanner)}</strong><ul>${res.shadowedRules.map((s) => `<li>${safeEsc(s.reason)}</li>`).join('')}</ul></div>`
          : '';
        const hintHtml = res.troubleshootingHint ? `<p class="callout">${safeEsc(res.troubleshootingHint)}</p>` : '';
        const rows = res.traceSteps.map((s) =>
          `<tr><td>${safeEsc(s.step)}</td><td>${safeEsc(s.stage)}</td><td>${safeEsc(s.outcome)}</td><td>${safeEsc(s.detail)}</td></tr>`
        ).join('');

        $('#nac-policy-out').innerHTML = `
          <p><span class="${badgeCls}">${safeEsc(res.summary)}</span></p>
          ${hintHtml}
          ${shadowHtml}
          <div class="nac-table-wrap" tabindex="0" role="region" aria-label="10-step NAC evaluation trace">
            <table>
              <thead><tr><th scope="col">${safeEsc(lb.stepCol)}</th><th scope="col">${safeEsc(lb.stageCol)}</th><th scope="col">${safeEsc(lb.outcomeCol)}</th><th scope="col">${safeEsc(lb.detailCol)}</th></tr></thead>
              <tbody>${rows}</tbody>
            </table>
          </div>`;

        const shadowIds = new Set(res.shadowedRules.map((s) => s.ruleId));
        $('#nac-rules-table').innerHTML = `<table>
          <thead><tr><th>#</th><th>Rule</th><th>Condition</th><th>Result</th><th>Controls</th></tr></thead>
          <tbody>${currentRules.map((r, idx) => {
            const cls = r.id === res.matchedRuleId ? 'nac-rule-row-matched' : (shadowIds.has(r.id) ? 'nac-rule-row-shadowed' : '');
            const cond = r.wildcard ? '*' : `${r.authMethod || (r.authMethodAnyOf || []).join('/') || 'Any'} ${r.endpointProfile || r.adGroup || ''} ${r.postureRequired || ''}`.trim();
            return `<tr class="${cls}">
              <td>${idx + 1}</td>
              <td><b>${safeEsc(r.id)}</b><br><small>${safeEsc(r.name)}</small></td>
              <td><code>${safeEsc(cond)}</code></td>
              <td>${safeEsc(r.decision)} (VLAN ${safeEsc(r.vlan ?? '-')}, SGT ${safeEsc(r.sgt ?? '-')})</td>
              <td>
                <button type="button" class="btn nac-rule-up" data-idx="${idx}" ${idx === 0 ? 'disabled' : ''}>${safeEsc(lb.moveUp)}</button>
                <button type="button" class="btn nac-rule-down" data-idx="${idx}" ${idx === currentRules.length - 1 ? 'disabled' : ''}>${safeEsc(lb.moveDown)}</button>
                <button type="button" class="btn nac-rule-toggle" data-idx="${idx}">${r.enabled !== false ? 'ON' : 'OFF'}</button>
              </td>
            </tr>`;
          }).join('')}</tbody>
        </table>`;

        work.querySelectorAll('.nac-rule-up').forEach((b) => {
          b.onclick = () => {
            currentRules = movePolicyRule(currentRules, Number(b.dataset.idx), -1);
            renderPolicyOutput();
          };
        });
        work.querySelectorAll('.nac-rule-down').forEach((b) => {
          b.onclick = () => {
            currentRules = movePolicyRule(currentRules, Number(b.dataset.idx), 1);
            renderPolicyOutput();
          };
        });
        work.querySelectorAll('.nac-rule-toggle').forEach((b) => {
          b.onclick = () => {
            const idx = Number(b.dataset.idx);
            currentRules[idx].enabled = currentRules[idx].enabled === false;
            renderPolicyOutput();
          };
        });
      } catch (err) {
        $('#nac-policy-out').innerHTML = `<p class="nac-badge-fail">${safeEsc(lb.valErr)} ${safeEsc(err.message)}</p>`;
      }
    };

    const applyPreset = () => {
      const p = presets[val('nac-preset')];
      if (!p) return;
      $('#nac-auth-method').value = p.authMethod;
      $('#nac-host-mode').value = p.hostMode;
      $('#nac-enf-mode').value = p.enfMode;
      $('#nac-ad-group').value = p.adGroup;
      $('#nac-profile').value = p.profile;
      $('#nac-certainty').value = String(p.certainty);
      $('#nac-posture').value = p.posture;
      $('#nac-crl').value = p.crl;
      $('#nac-tls-ok').checked = p.tlsValid;
      $('#nac-eku-ok').checked = p.ekuValid;
      $('#nac-cred-guard').checked = p.credGuard;
      $('#nac-mdm-ok').checked = p.mdmOk;
      $('#nac-psn-up').checked = p.psnUp;
      $('#nac-crit-auth').checked = p.critAuth;
      $('#nac-phone-pc').checked = p.phonePc;
      $('#nac-rand-mac').checked = p.randMac;
      currentRules = cloneRules(DEFAULT_POLICY_RULES);
      if (p.enableBroadMab) {
        currentRules = currentRules.map((r) => (r.id === 'rule-broad-mab-catchall' ? { ...r, enabled: true } : r));
        const mabIdx = currentRules.findIndex((r) => r.id === 'rule-broad-mab-catchall');
        if (mabIdx > 0) currentRules = movePolicyRule(currentRules, mabIdx, -mabIdx);
      }
      renderPolicyOutput();
    };

    $('#nac-preset').onchange = applyPreset;
    $('#nac-eval-run').onclick = renderPolicyOutput;
    $('#nac-rules-reset').onclick = () => {
      currentRules = cloneRules(DEFAULT_POLICY_RULES);
      renderPolicyOutput();
    };

    const syncDrill = () => {
      const d = NAC_POLICY_DRILLS.find((x) => x.id === val('nac-drill-sel')) || NAC_POLICY_DRILLS[0];
      $('#nac-drill-prompt').textContent = d.prompt[lang] || d.prompt.en;
      $('#nac-drill-choice').innerHTML = d.options.map((o) => `<option value="${safeEsc(o)}">${safeEsc(o)}</option>`).join('');
      $('#nac-drill-res').innerHTML = '';
    };
    $('#nac-drill-sel').onchange = syncDrill;
    $('#nac-drill-grade').onclick = () => {
      const g = gradePolicyDrill(val('nac-drill-sel'), val('nac-drill-choice'));
      $('#nac-drill-res').innerHTML = `<p><span class="${g.passed ? 'nac-badge-pass' : 'nac-badge-fail'}">${safeEsc(g.passed ? t.correctBadge : t.wrongBadge)}</span></p><p>${safeEsc(g.explanation[lang] || g.explanation.en)}</p>`;
    };

    const renderFlow = () => {
      const scen = PACKET_FLOW_SCENARIOS.find((f) => f.id === val('nac-flow-sel')) || PACKET_FLOW_SCENARIOS[0];
      if (currentFlowStep >= scen.steps.length) currentFlowStep = scen.steps.length - 1;
      if (currentFlowStep < 0) currentFlowStep = 0;
      const cur = scen.steps[currentFlowStep];
      const hasNext = currentFlowStep + 1 < scen.steps.length;
      const challengeOptions = challengeMode && hasNext ? getFlowStepChallengeOptions(scen.id, currentFlowStep + 1) : [];

      const challengeHtml = challengeMode && hasNext
        ? `<div class="nac-flow-card">
            <p><b>${safeEsc(lb.predictPrompt)}</b></p>
            <select id="nac-flow-guess">${challengeOptions.map((o) => `<option value="${safeEsc(o.proto)}">${safeEsc(o.proto)} (${safeEsc(o.from)} -> ${safeEsc(o.to)})</option>`).join('')}</select>
            <button type="button" class="btn" id="nac-flow-check">${safeEsc(t.checkStepBtn)}</button>
            <p id="nac-flow-guess-res" role="status"></p>
          </div>`
        : '';

      $('#nac-flow-out').innerHTML = `
        <p><strong>${safeEsc(lb.flowStepStatus)} ${currentFlowStep + 1} / ${scen.steps.length}:</strong> <code>${safeEsc(cur.from)} → ${safeEsc(cur.to)}</code> · <b>${safeEsc(cur.proto)}</b> (${safeEsc(cur.port)})</p>
        <div class="nac-flow-card">${safeEsc(cur.summary)}</div>
        ${challengeHtml}
        <ol>${scen.steps.map((st, idx) => `<li style="opacity:${idx <= currentFlowStep ? '1' : '0.45'}"><code>${safeEsc(st.from)} → ${safeEsc(st.to)}</code> [<b>${safeEsc(st.proto)}</b>]: ${idx <= currentFlowStep ? safeEsc(st.summary) : '(pending)'}</li>`).join('')}</ol>`;

      const chk = $('#nac-flow-check');
      if (chk) {
        chk.onclick = () => {
          const g = gradeFlowStepChallenge(scen.id, currentFlowStep + 1, val('nac-flow-guess'));
          $('#nac-flow-guess-res').innerHTML = `<span class="${g.passed ? 'nac-badge-pass' : 'nac-badge-fail'}">${safeEsc(g.passed ? t.correctBadge : t.wrongBadge)}</span>`;
        };
      }
    };

    $('#nac-flow-sel').onchange = () => { currentFlowStep = 0; renderFlow(); };
    $('#nac-flow-prev').onclick = () => { currentFlowStep = Math.max(0, currentFlowStep - 1); renderFlow(); };
    $('#nac-flow-next').onclick = () => {
      const scen = PACKET_FLOW_SCENARIOS.find((f) => f.id === val('nac-flow-sel')) || PACKET_FLOW_SCENARIOS[0];
      currentFlowStep = Math.min(scen.steps.length - 1, currentFlowStep + 1);
      renderFlow();
    };
    $('#nac-flow-mode').onclick = () => { challengeMode = !challengeMode; renderFlow(); };

    renderPolicyOutput();
    syncDrill();
    renderFlow();
  }

  const exported = {
    DEFAULT_POLICY_RULES,
    NAC_POLICY_DRILLS,
    PACKET_FLOW_SCENARIOS,
    cloneRules,
    movePolicyRule,
    detectShadowedRules,
    evaluateNacDecision,
    gradePolicyDrill,
    getFlowStepChallengeOptions,
    gradeFlowStepChallenge,
    renderNacTools
  };

  if (typeof module === 'object' && module.exports) {
    module.exports = exported;
  }
  if (root && typeof root === 'object') {
    root.NAC_TOOLS = exported;
    root.renderNacTools = renderNacTools;
  }
})(typeof window !== 'undefined' ? window : globalThis);
