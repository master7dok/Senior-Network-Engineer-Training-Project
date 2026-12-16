// Predicted interview exercises. First-person answers describe proposed actions only.
window.ENGINEERING_ROLES = [
  {
    name: "Senior Network Engineer",
    groups: ["OSPF", "BGP and WAN", "Incident response", "Campus resilience"],
    question: "After a carrier migration, a branch reaches headquarters over both WAN paths. Only large HTTPS uploads stall on the new circuit. BGP remains established. Walk the panel through the first ten minutes.",
    short: "I would move affected uploads to the known good path if its capacity allows, then compare the same transaction across both circuits. A size-dependent failure suggests a path MTU issue, but I would verify where packets disappear before changing the network.",
    expanded: "I would identify one affected source, destination and transaction time, then verify both forwarding directions and any encapsulation added by the migration. On a controlled test flow I would compare TCP negotiation, repeated sequence numbers and any fragmentation-needed feedback at the tunnel boundaries. Small routing messages can survive a smaller path MTU. I would also inspect provider loss and queue counters because congestion can resemble a transport fault. Once the limiting segment is confirmed, I would correct the transport budget or feedback path with its owner and verify both TCP and non-TCP traffic.",
    example: "In a hypothetical IPv4 lab, a 1372-byte ICMP payload passes with fragmentation prohibited while 1373 fails. With ordinary 20-byte IPv4 and 8-byte ICMP headers the observed ceiling is 1400 bytes. I would reproduce that result on the actual application path before generalizing it.",
    followup: "What changes if the probes use another ECMP path? Which traffic would a TCP MSS adjustment leave unresolved?",
    criteria: ["Checks business impact and backup capacity before rerouting.", "Distinguishes packet size from congestion using bidirectional evidence.", "Computes the packet budget and states scope, validation and rollback."]
  },
  {
    name: "Senior Network Infrastructure Engineer",
    groups: ["Campus resilience", "Dark fiber", "Aruba access", "Wireless migration"],
    question: "Two industrial distribution switches are due for replacement during a 70-minute window. The diagrams show diverse fiber routes, but both uplinks terminate in one cabinet. How do you decide whether to proceed?",
    short: "I would verify the physical paths and the services that depend on each switch, rehearse restoration and agree a rollback deadline with operations. Until we prove independence, I would treat that cabinet as a shared failure point.",
    expanded: "I would trace patch panels, power feeds, optics and upstream terminations. Then I would compare the old and new designs for spanning-tree roots, aggregated links, native VLANs, multicast membership, time distribution and controller dependencies. A safe pilot requires independent console access, a labeled return path and test transactions agreed with the controls team. I would migrate one path, inspect the surviving topology under expected load and verify an application cycle before considering the second. If both paths must be disturbed together, the plan needs an explicitly approved outage.",
    example: "For a 22:00–23:10 window, a rehearsed 18-minute restoration, 12-minute process check and 5-minute contingency put the latest rollback start at 22:35. At 22:31 a six-minute experiment exceeds the remaining budget.",
    followup: "What if the fiber paths are diverse but both optics share a line card? Who can authorize the production restart?",
    criteria: ["Traces physical and logical common dependencies.", "Includes a process-level acceptance test with a named owner.", "Calculates a defensible decision deadline and protects recovery access."]
  },
  {
    name: "Senior Network Security Engineer",
    groups: ["Aruba access", "PAN-OS policy", "Architecture board", "Incident response"],
    question: "A certificate-authenticated contractor device retains internal access after its assignment ends. ClearPass records a role change, yet a firewall session continues. Explain how you would investigate and contain it.",
    short: "I would establish the device’s current identity, network attachment and active permissions. I would coordinate targeted containment, then verify both existing sessions and fresh connections because a new policy decision may not affect established state.",
    expanded: "I would align timestamps across the identity source, ClearPass request, enforcement response, access-device session and firewall logs. A certificate can still authenticate after the business entitlement expires. I would compare the actual applied role with the returned attributes and check whether reauthorization reached the correct authenticator after any roam. At the firewall I would correlate source mappings and session creation times, accounting for shared addresses. Any targeted session termination would follow the incident process, with evidence preserved and unrelated users protected.",
    example: "Suppose the contractor roamed at 13:55 and the revocation action at 14:00 targeted the prior controller. I would validate the current session on the new controller, apply the approved restriction there and retest a previously open connection alongside a new one.",
    followup: "How would you avoid disrupting another user behind shared NAT? How would you measure time from revocation to effective enforcement?",
    criteria: ["Separates authentication, business authorization and applied enforcement.", "Correlates the correct current session across systems.", "Checks revocation on old and new connections while limiting collateral impact."]
  },
  {
    name: "Firewall Engineer",
    groups: ["PAN-OS policy", "Firewall operations", "BGP and WAN", "Incident response"],
    question: "A FortiGate VIP has been migrated to PAN-OS. External users reach the published service, but internal users reaching the same public name time out. Explain the policy and packet evidence you need.",
    short: "I would resolve the name from both clients, then trace one internal connection before and after translation. I would check the internal NAT match, the security decision and whether the server’s reply returns through the firewall.",
    expanded: "For the internal request I would identify the ingress zone and original destination route used for NAT matching. I would verify the route to the translated destination, then check security policy against original addresses and the resulting destination zone. A client and server sharing a subnet can produce a direct reply that misses the translating firewall. I would prove that with simultaneous session and server evidence. Split DNS may preserve client identity if direct access is permitted. Otherwise a narrowly scoped hairpin translation may be appropriate, with explicit logging and return-path validation.",
    example: "A test client at 192.0.2.20 connects to 203.0.113.10:443, translated to 192.0.2.60:443 on the same /24. If the server replies directly from .60, the client does not receive a reply from the public tuple it contacted. Confirm that observation before adding source translation.",
    followup: "Where would you recover original client attribution after SNAT? What if the server is in a separate routed DMZ?",
    criteria: ["Correctly separates NAT lookup from the security policy match.", "Explains both tuples and verifies the actual reply path.", "Compares split DNS and hairpin translation against policy and attribution requirements."]
  },
  {
    name: "Network Automation Engineer",
    groups: ["Automation", "Incident response", "Campus resilience", "Leadership and English"],
    question: "A controller API times out during an approved 48-site deployment. Some devices report success and inventory contains duplicate serials. What should the deployment system do before retrying?",
    short: "I would pause new batches and reconcile the requested change with task history and actual device state. Ambiguous identities and unknown outcomes need separate handling. Only a verified pending operation is eligible for retry.",
    expanded: "I would preserve the intent version, site identifier, device role, pre-change revision and request correlation ID. I would distinguish legitimate stack members from conflicting inventory records, then query controller jobs and read back effective configuration. I would classify targets as converged, pending, diverged or unknown. A converged device still needs service validation. Divergence requires a reviewed diff against current state, especially if a local engineer changed the device during the timeout. I would use bounded concurrency per failure domain and reject a stale rollback if its preconditions no longer hold.",
    example: "If 30 sites are confirmed, 12 have no changes and six have unknown results, I would validate services at the 30, hold the six and review the 12 against the batch stop criteria. I would test the retry logic offline with a mock API that commits a change before returning a timeout.",
    followup: "What if the API lacks idempotency keys? Which data should be redacted before retaining a diagnostic artifact?",
    criteria: ["Distinguishes transport failure from remote execution outcome.", "Resolves device identity and reconciles observed state before retry.", "Defines bounded rollout, evidence retention and safe recovery under concurrent edits."]
  },
  {
    name: "Network Architect",
    groups: ["Architecture board", "AWS transit", "Azure hybrid", "Dark fiber", "BGP and WAN"],
    question: "A European manufacturer needs two regional cloud hubs, central inspection and continued plant operation during regional loss. Whiteboard the design and walk through loss of one private circuit.",
    short: "I would classify services by the outage each can tolerate, preserve plant-critical dependencies locally and build redundant regional paths. I would draw the return path through inspection and size the survivor before selecting routing preferences.",
    expanded: "I would separate plant control, business services and management domains. Each region needs explicit route ownership, disjoint connectivity and a supported inspection path with defined session behavior. I would trace an on-premises client through the relevant AWS transit or Azure hub routing domains and back. I would identify the device that withdraws a failed path, how the alternate route is selected and what happens to established flows. Local name resolution, addressing and required time services need a tested isolation plan. I would record which cross-region dependencies remain and what restoration requires.",
    example: "If normal traffic is 1.4 Gb/s per region and the surviving inspection path supports 2 Gb/s at the chosen security profile, simultaneous demand is 2.8 Gb/s. I would close the 0.8 Gb/s gap or agree explicit service degradation before calling the design resilient.",
    followup: "What if both providers use the same building entrance? How would overlapping acquired networks affect route ownership?",
    criteria: ["Identifies local dependencies and regional failure domains.", "Traces routing and stateful inspection in both directions.", "Quantifies surviving capacity and identifies trade-offs requiring business approval."]
  },
  {
    name: "Principal Network Engineer",
    groups: ["Architecture board", "Leadership and English", "Automation", "Incident response"],
    question: "After three outages, leadership requests one mandatory network configuration for every site. How would you reduce repeat failures while accommodating factories and acquisitions?",
    short: "I would turn the common failure mechanisms into measurable engineering requirements, then provide tested implementations for each site class. Exceptions should have an owner, evidence and a review date.",
    expanded: "First I would reconstruct each incident and separate common causes from local symptoms. I would standardize outcomes such as independent recovery access, tested route withdrawal, protected management reachability and verified service restoration. Reference implementations can differ across campus, plant and acquired estates. I would pair senior reviewers with site engineers to build representative fixtures, add automated pre-change checks and pilot the standard in both a typical and an unusual site. I would report change failure rate, recovery time and recurring exceptions against a baseline and revise the control if it blocks valid designs.",
    example: "If two incidents came from shared power and one from a missing return route, a single configuration template would address only part of the problem. I would add a physical dependency review and a bidirectional reachability test, each with a separate accountable owner.",
    followup: "How would you challenge an exception that keeps getting renewed? What evidence would convince you to retire a standard?",
    criteria: ["Derives controls from demonstrated failure mechanisms.", "Defines ownership, review and a practical exception process.", "Uses outcome measures and representative pilots to judge effectiveness."]
  },
  {
    name: "Global Infrastructure Engineer",
    groups: ["Leadership and English", "Wireless migration", "BGP and WAN", "Incident response", "Automation"],
    question: "A migration spans ten countries with local support teams, overlapping maintenance windows and a common identity service. The first region reports intermittent login failures. Give your decision and your English handover.",
    short: "I would pause regions sharing the suspected dependency, preserve their rollback windows and compare one affected site with an unchanged control. My handover would name the next decision, its deadline and the person responsible.",
    expanded: "I would distinguish existing sessions from fresh logins, group failures by identity node and compare latency, certificate handling and authorization outcomes. I would normalize timestamps to UTC while confirming local shift restrictions and holidays. Each regional lead needs the deployment version, validated services, open hypotheses, remaining recovery time and authority to stop. If unaffected regions use a truly separate dependency, I would consider continuing only after their local control tests pass and incident coverage remains adequate. The incoming lead should read back the decision and own the next update.",
    example: "‘We paused wave two at 19:10 UTC. Existing sessions are stable. New staff logins failed at two pilot sites using subscriber B. The unchanged site using A passed. The identity lead is checking B’s status path. The regional change lead owns the 19:25 UTC rollback decision. Next update at 19:20 UTC.’",
    followup: "What would justify resuming another country? How do you separate an unchanged control site from a site that merely has old sessions?",
    criteria: ["Scopes a shared dependency using fresh tests and a valid control.", "Coordinates deadlines and recovery authority across regions.", "Communicates observed impact, uncertainty, ownership and next update clearly in English."]
  }
]
