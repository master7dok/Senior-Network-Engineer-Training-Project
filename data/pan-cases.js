// Companion exercises keyed to the original PAN-OS lessons by topic ID.
{
 const topics=window.LEARNING_HUB.vendors.find(v=>v.id==='palo-alto').categories.flatMap(c=>c.subcategories.flatMap(s=>s.topics))
 const cases=[
 [0,'Protect management access','Draw management, trust and DMZ interfaces. Stage an interface comment and compare running and candidate views before committing.','Only the candidate changes. Revert your own edit and verify an empty diff before leaving.'],
 [1,'First matching rule','Place a host exception below a broader deny. Predict both log entries for the host and a neighbor. Move the exception up.','Only the named host should succeed on a fresh allowed connection. Record rule names and bytes returned.'],
 [2,'Publish a DMZ site','Map 192.0.2.20 to 10.1.2.10. Label the addresses and zones in both policy lookups.','Security matches the original public destination and resulting DMZ zone. Check the return gateway on the server.'],
 [3,'Separate IKE from data','Build a table of peer reachability, IKE SA, child SA, route and allowed flow. Remove the remote LAN route in a lab copy.','An established SA alone cannot establish delivery. Check the selected egress and counters in each direction.'],
 [4,'Test state continuity','Run one persistent connection and repeated short requests across a planned lab switchover.','Measure the longest gap separately from resets. Verify peer state and session synchronization before restoring roles.'],
 [5,'Separate central ownership','Design a common deny rule and a site-specific interface assignment for two firewalls.','Map policy to a device group and network settings to templates. Review push scope for only the pilot.'],
 [6,'Incident briefing','Explain a failed web request in 90 seconds using a timeline and a single falsifiable hypothesis.','Name the five-tuple, observed rule and next discriminating test. Distinguish evidence from assumptions.'],
 [7,'Session reuse','Compare traffic logs for a persistent socket and a new connection after a policy change.','Record rematch settings before interpreting differences. Match by session ID and start time.'],
 [8,'Identity drift','Model two users receiving the same DHCP address in sequence. Align lease and identity timestamps.','Show how stale mappings could apply the wrong rule. Require a verified current mapping before widening access.'],
 [9,'Forward trust','Compare two test clients with and without the isolated inspection CA in their trust stores.','Inspect the presented chain and issuer. Restore trust settings after the experiment.'],
 [10,'A missing return','Draw two default gateways on separate firewalls. Trace SYN and SYN-ACK independently.','Identify the state owner. Correct the reverse route and verify bidirectional counters.'],
 [11,'Hairpin translation','Place client and server on one subnet. Compare source preservation with firewall SNAT for a public alias.','Direct return bypasses reverse translation. Explain the loss of original source visibility with SNAT.'],
 [12,'HA channel failure','Tabletop loss of HA2 while HA1 remains available. Contrast with a forwarding link outage.','Separate state replication risk from election signals. Record backup channel status before scheduling failover.'],
 [13,'Trace a single flow','Use show session all filter source 10.1.1.10 on a test device. Select a session and inspect it with show session id followed by its numeric ID.','Compare client and server directions, application and bytes. A missing session can also mean it expired.'],
 [14,'Migration review','Convert one sanitized FortiGate VIP and policy into a PAN-OS mapping worksheet.','Include interface zones, original and translated objects, services, deny test and a return-path rollback gate.'],
 [0,'Restore drill','Save a named lab snapshot, modify a description, commit and reload the snapshot.','Loading changes the candidate. Verify the diff, commit and compare running state with baseline.'],
 [1,'App-ID transition','Compare initial port assumptions with application at session end for a controlled HTTPS request.','Explain how identification can evolve. Check dependencies and service constraints before adding applications.'],
 [2,'Shared egress capacity','Model a burst of short connections behind one translated address. Chart active sessions and allocation failures.','Distinguish pool pressure from policy denies using allocation evidence. Avoid inferring capacity solely from port count.'],
 [3,'GlobalProtect split DNS','Compare internal FQDN resolution and route selection before and after a lab connection.','Separate portal configuration delivery, gateway tunnel state, resolver selection and destination policy.'],
 [4,'Path monitoring','Design a failure test where Ethernet stays up but the upstream path fails.','Select a stable target beyond the first hop. Explain common target failure and both peers losing reachability.'],
 [5,'Policy inheritance','Sketch parent pre-rules, local exceptions and post-rules for two sites.','A matching parent pre-rule can shadow local exceptions. Review effective policy on each target.'],
 [6,'Upgrade rehearsal','Write a maintenance timeline for a licensed lab pair with configuration backup, compatibility review and stop criteria.','Use release-specific upgrade guidance. Halt on unhealthy peers, lost management or failed critical probes.'],
 [7,'Packet evidence','Diagram receive, firewall, transmit and drop capture stages for an allowed test connection.','Predict address translation across stages. Consider offload and filters before concluding that missing packets were lost.'],
 [8,'Profile attachment','Audit an allowed web rule against a required security profile group in a lab export.','Document attachment, subscription status and update freshness independently of rule action.'],
 [9,'Inbound inspection','Compare an inbound service certificate renewal with forward-proxy CA rotation.','Identify server key ownership and supported negotiation modes. Verify chain and application health after renewal.'],
 [10,'BGP withdrawal','Draw primary and backup neighbors advertising a lab prefix. Withdraw the preferred path in simulation.','Prove alternate route installation and next-hop reachability. Recheck egress zone and NAT after convergence.'],
 [11,'Dual-provider failover','Map each provider interface to its own translated source. Predict behavior when routing switches.','New sessions must use a returnable source. Existing sessions may reset when the public address changes.'],
 [12,'Active-active decision','Compare an asymmetric dual-edge requirement with a simpler active-passive design.','Justify session ownership, peer forwarding capacity and failure complexity before choosing active-active.'],
 [13,'Automation guardrails','Design an offline diff of candidate policy XML against an approved rule list. Include an unexpected any-source change.','Reject expanded scope, report object and rule order changes and keep commit approval separate.'],
 [14,'Architecture defense','Present a two-site firewall migration to a mock review board. Include an OT exception, ownership and a rollback window.','Pass only with measurable service tests, an explicit abort threshold, named decision role and a verified reverse path.']
 ]
 window.PAN_PATH=cases.map(([i,title,task,check])=>({
   title,task,check,lesson:topics[i].overview,source:topics[i].references[0].url
 }))
}
