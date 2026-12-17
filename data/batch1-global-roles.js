// Track #9 role assessment (Enterprise Global Infrastructure Engineer) + Senior English Leadership Phrasebook.
// Designed for 100% offline file:// usage. First-person answers frame honest lab-vs-production boundaries explicitly.
(function (root) {
  root.ENGINEERING_ROLES = root.ENGINEERING_ROLES || [];

  const track9 = {
    name: "Enterprise Global Infrastructure Engineer",
    groups: [
      "Campus resilience",
      "Aruba access",
      "Wireless migration",
      "PAN-OS policy",
      "Firewall operations",
      "BGP and WAN",
      "OSPF",
      "Dark fiber",
      "AWS transit",
      "Automation",
      "Incident response",
      "Leadership and English"
    ],
    question:
      "You are interviewing for an Enterprise Global Infrastructure Engineer role spanning multi-site Cisco/Aruba LAN/WAN/Wireless/ClearPass/AirWave, Palo Alto/FortiGate NGFWs, BGP/OSPF/dark fiber, Wireshark/PRTG/SolarWinds, Python automation, cloud transit, Tier-3 on-call, and mentoring regional engineers. During a global migration wave, a regional dark-fiber BGP failover triggers packet loss, ClearPass CoA delays, and a firewall session asymmetry question across Palo Alto and AWS Transit Gateway. Walk the panel through how you triage, mentor on-call engineers, automate pre-checks, and state your lab-versus-production boundaries honestly.",
    short:
      "I separate immediate service containment from root-cause proof using bidirectional packet and control-plane evidence across LAN, WAN, ClearPass, and NGFWs. I own production Cisco/Aruba campus, wireless, AirWave/ClearPass, FortiGate, BGP/OSPF, PRTG/SolarWinds, Wireshark, and Python compliance tooling directly, while stating honestly that my Palo Alto PAN-OS and AWS Transit Gateway depth comes from structured offline packet and topology labs rather than multi-year production firewall ownership.",
    expanded:
      "First, I establish blast radius and protect production continuity: I compare PRTG and SolarWinds interface/optical deltas with AirWave wireless health and ClearPass Access Tracker timestamps to isolate whether users are dropping at Layer 1/2 dark fiber, 802.1X CoA, BGP/OSPF convergence, or stateful firewall inspection. On the on-call bridge, I assign bounded, read-only evidence tasks to regional or junior engineers—for example, capturing targeted Wireshark traces, checking SFP DOM optical power, or verifying BGP received-routes—while holding change authority and UTC rollback deadlines clearly. Before executing remediation, I run Python pre-change compliance checks (trunk native-VLAN alignment, allowed VLANs, certificate expiry, and neighbor symmetry) and require deterministic rollback checkpoints. Where the architecture crosses into Palo Alto PAN-OS NAT/zone evaluation or AWS Transit Gateway Appliance Mode cross-AZ inspection, I explicitly separate my production FortiGate/campus track record from my lab-validated PAN-OS and AWS transit work, proving transferability by walking the exact pre-NAT IP/post-NAT zone lookup, asymmetric return check, and staged dry-run validation plan before touching live traffic.",
    example:
      "In a multi-country campus cutover (48 sites across EMEA), dark-fiber failover shifted regional traffic to a secondary carrier while ClearPass CoA timeouts left re-imaged laptops in quarantine and a firewall VIP hairpin timed out. In production ownership, I correlated SolarWinds optic alerts with Wireshark TCP SYN-only traces, guided a junior engineer through checking AOS-CX `radius-dyn-authorization` and BGP AS-path preferences, and scripted a Python inventory/certificate audit that blocked drifted switches before wave two. For the PAN-OS and AWS TGW inspection segments, I framed my evidence transparently: I reproduced pre-NAT vs post-NAT Security Policy matching and TGW cross-AZ `ApplianceModeSupport` drops in offline troubleshooting labs, documented exact verification commands (`test security-policy-match`, VPC Flow Logs), and paired with the regional security lead for peer review before production cutover.",
    followup:
      "How do you structure a 15-minute on-call handover when handing an active P1 to an incoming region? Which guardrails prevent your Python audit scripts from masking live operational state? Where specifically do you draw the line between production FortiGate ownership and lab-validated PAN-OS/AWS TGW experience?",
    criteria: [
      "Explicitly separates production-owned platforms (Cisco/Aruba LAN/Wireless/ClearPass/AirWave, FortiGate, BGP/OSPF, dark fiber, Wireshark/PRTG/SolarWinds, Python) from lab-validated PAN-OS and AWS Transit Gateway knowledge without overclaiming.",
      "Demonstrates systematic cross-layer fault isolation correlating packet captures, control-plane state, NAC CoA, optical DOM, and stateful firewall symmetry.",
      "Integrates Python automation pre-checks, strict change preconditions, operational risk awareness, and deterministic rollback deadlines.",
      "Models calm English incident leadership, bounded delegation/mentoring for junior engineers, and clear UTC escalation ownership."
    ]
  };

  if (!root.ENGINEERING_ROLES.some(r => r && r.name === track9.name)) {
    root.ENGINEERING_ROLES.push(track9);
  }

  root.ENGLISH_LEADERSHIP_PHRASEBOOK = [
    {
      id: "p1-outage-briefing",
      title: "1. P1 Outage Briefing",
      context:
        "Delivering a calm, structured status update on a live Severity-1 multi-site incident bridge with global stakeholders and management.",
      keyTerms: [
        "blast radius",
        "mitigation vs. root cause",
        "UTC timestamp",
        "named owner",
        "next update cadence"
      ],
      avoidPhrases: [
        "Everything is broken and we don't know why.",
        "I think maybe the carrier or firewall is doing something weird."
      ],
      simpleB1B2:
        "Hello everyone. Starting at 14:10 UTC, two offices in Poland lost access to the main ERP service. Existing VPN connections still work, but new user logins fail. Right now, our team is checking the ClearPass RADIUS logs and the backup WAN link. Anna is checking the access switches, and I own the core firewall checks. Our goal is to restore service by 14:40 UTC. The next update will be at 14:25 UTC.",
      seniorEngineering:
        "T+15 P1 bridge summary as of 14:15 UTC: Impact is isolated to new 802.1X sessions and ERP flows across KRK-01 and WRO-02; legacy sessions and US/DE hubs are unaffected. Telemetry confirms BGP peers remain Established on both carriers, while Wireshark captures show TCP SYN retransmissions toward the inspection VIP and ClearPass Access Tracker logs CoA timeouts on UDP/3799. Current hypothesis is post-maintenance asymmetric return on the firewall path plus missing CoA state. We are running `show session` and CoA packet checks now; rollback gate to the pre-change path is set for 14:35 UTC. Next engineering readout at 14:25 UTC.",
      managementFacing:
        "Executive summary at 14:15 UTC: Two Polish sites are experiencing degraded ERP access and stalled new logins since 14:10 UTC; manufacturing plants in Germany and the US remain fully operational. Engineering has ruled out a global WAN outage and isolated two likely triggers from this morning's maintenance window. We have an active restoration path and a hard rollback decision deadline at 14:35 UTC to cap business downtime under 30 minutes. I am the incident commander for technical recovery, and the next stakeholder update is at 14:25 UTC."
    },
    {
      id: "challenging-unsafe-cab",
      title: "2. Challenging an Unsafe Change in CAB",
      context:
        "Respectfully blocking or deferring a high-risk Change Advisory Board request lacking preconditions, blast-radius bounds, or a tested rollback.",
      keyTerms: [
        "single point of failure",
        "rollback deadline",
        "validation gate",
        "maintenance budget",
        "conditional hold"
      ],
      avoidPhrases: [
        "This change is stupid and will crash the network.",
        "It probably works, let's just hope nothing breaks."
      ],
      simpleB1B2:
        "I recommend we pause this change until we add two safety steps. Right now, the plan updates both core switches at the same time and does not include a tested rollback step. If the firmware upgrade fails, the site will lose all connectivity. If the owner tests one switch first, confirms console access, and writes a clear rollback plan, I support approving it for the next window.",
      seniorEngineering:
        "I'm placing a technical hold on CHG-4819 as written due to three concrete gaps: first, upgrading both StackWise Virtual distribution peers in a single batch removes redundant forwarding and violates our failure-domain policy; second, there is no pre-change Python inventory/VLAN drift check or out-of-band console verification; third, the 60-minute window leaves zero buffer for an 18-minute image rollback plus STP/OSPF convergence checks. Once we split this into a single-site canary, document `configure replace` rollback triggers at T+30, and attach post-change ClearPass/PRTG acceptance criteria, we can approve safely.",
      managementFacing:
        "From an operational risk standpoint, I cannot sign off on this change for tonight's window. Deploying simultaneously across both redundant paths without a rehearsed rollback exposes the site to an unscheduled multi-hour outage if a software defect triggers. Deferring by 48 hours to split the rollout into a staged canary with a hard rollback cutoff protects SLA availability while keeping the project on schedule for this week."
    },
    {
      id: "opening-vendor-tac",
      title: "3. Opening a Vendor TAC Case",
      context:
        "Escalating a confirmed software defect or hardware/control-plane anomaly to Cisco, Aruba, Palo Alto, or Fortinet TAC with reproducible evidence.",
      keyTerms: [
        "hardware serial & software build",
        "minimal reproduction",
        "timestamped packet capture",
        "business impact",
        "troubleshooting steps already ruled out"
      ],
      avoidPhrases: [
        "Your switch has a bug, please fix it ASAP.",
        "Please find attached 500MB of random logs."
      ],
      simpleB1B2:
        "Hello TAC team. We have a P2 issue on Aruba CX 6300M running AOS-CX 10.13.1040 (Serial: SYN-CX63-0005). Since 09:00 UTC, RADIUS CoA packets from ClearPass fail to update user roles on interface 1/1/12. We already checked UDP port 3799 reachability, shared secrets, and Wireshark traces. Attached are the switch show-tech bundle, ClearPass Access Tracker export, and filtered pcap. Please confirm next diagnostic steps or escalate to engineering.",
      seniorEngineering:
        "Escalating P2 ticket for Catalyst 9500 StackWise Virtual (`C9500-48Y4C`, IOS-XE `17.12.4`, Serials `SYN-C95-0001/0002`). Following optical maintenance at 02:14 UTC, `show stackwise-virtual dual-active-detection` remains Down despite verified Rx optical power (-2.4 dBm) and zero CRC errors, triggering split LACP Partner System-ID suspension on downstream `Po1`. We have already ruled out SFP hardware (swapped known-good transceivers), confirmed DAD fast-hello L1/L2 continuity, and isolated SW2 access ports to prevent production MAC flaps. Attached: synchronized `show tech-support` from both chassis, syslog buffer in UTC, and `lacp_mismatch.pcap`. Requesting L2 control-plane engineering review and confirmation of known CSC defect parity before our 22:00 UTC rejoin window.",
      managementFacing:
        "We have opened a Priority-1/2 vendor escalation with full technical diagnostics attached so TAC can bypass Tier-1 triage. Business impact is currently contained via traffic isolation on the backup path, and our vendor Technical Account Manager is notified to align specialist engineering before our scheduled 22:00 UTC recovery window."
    },
    {
      id: "explaining-deterministic-rollback",
      title: "4. Explaining Deterministic Rollback",
      context:
        "Presenting the go/no-go decision boundary and mechanical rollback path to operations, plant managers, or security stakeholders prior to a cutover.",
      keyTerms: [
        "point of no return",
        "stop criteria",
        "revert timer / checkpoint",
        "canary validation",
        "pre-authorized trigger"
      ],
      avoidPhrases: [
        "If it breaks, we will figure out how to fix it manually.",
        "We will just reboot everything if users complain."
      ],
      simpleB1B2:
        "Our maintenance window is from 22:00 to 23:00 UTC. Before we start, we save a full backup configuration checkpoint. If our voice and ERP test checks do not pass by 22:35 UTC, we stop immediately and restore the backup checkpoint. That rollback takes 10 minutes and returns the site to the exact original state before 22:50 UTC.",
      seniorEngineering:
        "Our cutover uses a mechanical, time-boxed rollback gate rather than ad-hoc troubleshooting under pressure. At T-0 (22:00 UTC), we archive running state via AOS-CX `checkpoint pre-cutover` and IOS-XE `configure terminal revert timer 15`, plus named PAN-OS config snapshots. Stop criteria are objective: any failed BGP prefix convergence, >0.5% probe loss in PRTG, or failed ClearPass EAP-TLS + CoA synthetic logon by 22:35 UTC automatically triggers rollback—no debate required. Because rollback execution and post-revert verification take 15 minutes total, the 22:35 UTC hard cutoff guarantees full restoration inside the 23:00 UTC window.",
      managementFacing:
        "To eliminate open-ended downtime risk, tonight's migration operates on a pre-agreed decision clock. We have a 35-minute execution window followed by a reserved 25-minute rollback buffer. If any single business acceptance test fails at 22:35 UTC, engineering automatically reverts to the verified baseline so production operations start cleanly on schedule without requiring executive escalation at midnight."
    },
    {
      id: "star-cutover-summary",
      title: "5. STAR Cutover Summary",
      context:
        "Answering behavioral/leadership interview questions about a complex multi-site migration (Cisco-to-Aruba wireless/access or firewall consolidation) with verifiable impact.",
      keyTerms: [
        "Situation & constraint",
        "personal ownership vs. team scope",
        "validation telemetry",
        "measured outcome",
        "honest scope boundaries"
      ],
      avoidPhrases: [
        "We migrated everything and it was super successful with 100% perfection.",
        "I personally did all global architecture for every vendor."
      ],
      simpleB1B2:
        "Situation: We needed to migrate 12 warehouse floors from legacy Cisco access switches and wireless controllers to Aruba AOS-CX and ClearPass with minimal downtime. Task: I owned the campus switch templates, ClearPass role mapping, and cutover acceptance testing for my region. Action: I built a Python script to audit VLAN and native-VLAN parity before the window, piloted one warehouse zone first, and fixed a RADIUS CoA timeout caught during testing. Result: All 12 floors cut over within their scheduled 60-minute windows without unplanned production stops.",
      seniorEngineering:
        "Situation: During a regional Cisco-to-Aruba campus and wireless migration across active warehouse shifts, handheld barcode scanners could not tolerate roaming drops or DHCP delays. Task: As lead regional infrastructure engineer, I owned the L2/L3 switch migration templates, ClearPass 802.1X/MAB enforcement policies, AirWave telemetry baselines, and final production sign-off (while partnering with central security on firewall rules). Action: I scripted a Python compliance pre-check eliminating trunk native-VLAN drift and EOS firmware gaps across target closets, ran active-device roaming and Wireshark latency tests in one pilot aisle, and uncovered missing `aaa accounting port-access` blocking ClearPass CoA transitions before mass rollout. Result: We completed the staged migration across all target closets inside maintenance budgets with zero shift-stopping incidents and documented the CoA/compliance checks into our standard global runbook.",
      managementFacing:
        "When modernizing legacy warehouse switching and Wi-Fi onto Aruba infrastructure, my priority was protecting live warehouse fulfillment metrics rather than rushing cutover speed. By automating pre-change configuration audits in Python and gating the rollout behind a live operational pilot with warehouse teams, we eliminated the primary failure causes—VLAN drift and NAC re-authentication stalls—before touching production shifts, delivering predictable zero-incident cutovers and a reusable global deployment standard."
    },
    {
      id: "salary-oncall-discussion",
      title: "6. Salary & On-Call Offer Discussion",
      context:
        "Clarifying total compensation structure, Tier-3 on-call allowance, overtime/TOIL rules, B2B vs employment contract terms, and global scope expectations professionally in English.",
      keyTerms: [
        "gross base compensation",
        "on-call standby & callout rate",
        "rotation cadence & SLA",
        "total package benchmark",
        "scope alignment"
      ],
      avoidPhrases: [
        "Pay me more or I won't take on-call.",
        "Whatever you offer is fine, I don't care about contract details."
      ],
      simpleB1B2:
        "Thank you for sharing the offer details. Before we finalize, could we confirm whether the indicated monthly amount is gross base salary only, and how Tier-3 on-call standby and active incident hours are compensated? I would also like to clarify the rotation frequency and expected response SLA so I can evaluate the complete package fairly.",
      seniorEngineering:
        "I appreciate the transparent scope for this Global Infrastructure role. Given the Tier-3 ownership across multi-country campus, WAN, security, and automation—plus scheduled after-hours cutovers—could we clarify the exact structure of the compensation package? Specifically: is the base figure strictly fixed gross monthly pay, how are standby retainers and active P1 callout hours compensated (or converted to rest periods under local labor rules), and what is the expected on-call rotation cadence across the global team? Aligning these mechanics upfront ensures sustainable coverage for both the team and me.",
      managementFacing:
        "I'm genuinely excited about the global scope and the opportunity to drive infrastructure reliability and automation across your regions. To evaluate the overall offer accurately against full global and on-call accountability, could HR and the hiring manager confirm the total compensation breakdown—specifically base pay versus on-call standby allowance, bonus eligibility, contract model, and the typical 90-day review milestones?"
    }
  ];
})(typeof window !== 'undefined' ? window : globalThis);
