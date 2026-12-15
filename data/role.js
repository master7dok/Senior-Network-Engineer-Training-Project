// Predicted practice from the supplied role description. No employer interview material.
// NAT semantics https://docs.paloaltonetworks.com/ngfw/networking/nat/nat-policy-rules
// Transit https://docs.aws.amazon.com/prescriptive-guidance/latest/robust-network-design-control-tower/transit-gateway.html
// Peering https://learn.microsoft.com/en-us/azure/architecture/networking/spoke-to-spoke-networking
window.ROLE_DECK = [
["PAN-OS policy",[
["A published HTTPS server hits interzone-default after DNAT. Which destination belongs in security policy?", "Match the original public address and the zone reached after translation, typically DMZ. Confirm the translated route and correlate the new session with the rule name."],
["Why does the DMZ zone fail to match the inbound NAT rule?", "The NAT lookup uses the original destination route. If that points outside, match outside as the original destination zone and translate to the DMZ host."],
["Internal clients using the public name fail while external users succeed. Why?", "Compare DNS answers. A hairpin may need its own NAT and security rules. If the server can reply directly, use appropriate source translation or split DNS to restore symmetry."],
["An application works until it is identified. What changes?", "App-ID can refine classification during the session. Compare final application, dependencies, service restrictions and matched rule before approving a narrow exception."],
["HTTPS on 8443 fails under application-default. What would you check?", "Verify the identified application’s documented ports and actual listener. If the port is intentionally nonstandard, scope a separate service exception to approved endpoints and application."],
["A user-based rule misses shared workstations. How do you isolate it?", "Compare timestamped source IP mappings with logon and DHCP records. Shared addresses can conceal multiple identities. Validate identity collection and expiry before changing policy."],
["Why can an allowed download still be blocked?", "The allow rule may apply inspection profiles. Correlate traffic and threat or URL events by session and time, then identify the specific action and content involved."],
["How would you translate a FortiGate VIP into PAN-OS?", "Inventory external and mapped tuples, interface scope, source restrictions and hairpin use. Build separate translation and permission rules. Test permitted clients and a denied control."]
]],
["Firewall operations",[
["An edited rule never receives hits. Where do you start?", "Compare candidate with running configuration, commit status and target device. Then check earlier matching rules and use a fresh connection to avoid stale session state."],
["Panorama commit succeeds but one branch stays unchanged. Why?", "Check the push job, selected targets and device connectivity. Inspect effective policy on that firewall because a management commit alone does not deploy changes."],
["A site needs different DNS servers but shared policy. How would you model it?", "Separate device settings in templates or template stacks from policy in device groups. Preview inherited values and local overrides on representative sites."],
["HA peers are healthy but connections reset on failover. What evidence matters?", "Check session synchronization over HA2, session eligibility, peer state and upstream neighbor convergence. Compare an established flow against a fresh connection during controlled testing."],
["How would you detect failure beyond a still-up WAN port?", "Use path monitoring toward meaningful downstream targets. Design failure conditions so one unavailable probe host cannot trigger repeated failovers across both peers."],
["IKE is established but a new subnet cannot cross the tunnel. Why?", "Inspect child SAs and negotiated traffic selectors. Verify both routes, tunnel zone policy and unintended source NAT. Compare encryption and decryption counters during one test."],
["GlobalProtect connects but private names fail. What separates DNS from routing?", "Test a known private IP and query the assigned resolver explicitly. Check split DNS suffixes, resolver reachability and tunnel routes, then compare the resolved address with intended scope."],
["How do you explain limited PAN-OS experience honestly?", "I have FortiGate experience and production change responsibilities. I would map the packet path and validate PAN-OS policy semantics in a lab. I distinguish lab results from production ownership."]
]],
["Aruba access",[
["A corporate client authenticates but receives guest access. Where do you look?", "Trace the ClearPass Access Tracker record through service selection, role mapping and enforcement. Compare returned attributes with the role actually installed on the access device."],
["Authentication fails before any ClearPass record appears. What next?", "Verify the client starts EAP, then check the authenticator’s selected RADIUS server, source interface and route. Search the correct cluster node using aligned timestamps."],
["Only newly imaged laptops fail EAP-TLS. What distinguishes them?", "Compare machine certificate chain, validity, client authentication usage and private key availability. Verify the supplicant trusts the intended server identity without disabling validation."],
["A device passes onboarding but retains quarantine. Why?", "Check whether authorization was reevaluated, whether CoA reached the active authenticator and whether session identifiers matched. Renew addressing if the assigned VLAN changed."],
["How would you admit printers without supplicants?", "Use an approved inventory and narrowly scoped MAB fallback with printer-only access. MAC identity is weak, so monitor changes and restrict lateral communication."],
["How would you migrate AirWave monitoring to Central?", "Inventory supported models, software, licenses and monitoring dependencies. Pilot one site, compare alert coverage and history retention, and document management ownership before cutover."],
["A role works at headquarters but fails at one branch. What is site-specific?", "Compare VLAN presence, uplink tagging, local versus tunneled forwarding and DHCP relay. Identical authorization can lead to different forwarding paths."]
]],
["Wireless migration",[
["How would you pilot Cisco to Aruba across factories?", "Select representative handhelds, voice clients and production shifts. Baseline transaction success and roaming gaps. Migrate one bounded area with a tested return to prior coverage."],
["RSSI looks excellent but calls break up. What else matters?", "Measure noise, retries, airtime utilization and uplink quality during calls. A strong downlink cannot compensate for contention or a weak client transmitter."],
["How do you distinguish a slow roam from a DHCP delay?", "Timestamp reassociation, authentication completion, first data and address exchange. A subnet change may introduce address acquisition even when radio transition is fast."],
["Would you enable fast transition everywhere?", "Test 802.11r with actual supplicants and security modes. Measure interruption against application tolerance and stage rollout because legacy device compatibility varies."],
["Why can adding APs reduce throughput?", "Overlapping co-channel cells share airtime. Review channel reuse, power and width before densifying, then compare busy-hour throughput per client."],
["APs change channels at the same time near an airport. What evidence matters?", "Correlate DFS events with radio logs and regulatory domain. Model remaining channel capacity before narrowing the permitted channel set."],
["How would you validate a warehouse survey?", "Repeat active transactions at device height with racks stocked and machinery operating. Include aisle transitions and validate both directions against application loss and delay limits."]
]],
["OSPF",[
["Two routers stop at EXSTART after circuit migration. First hypothesis?", "Compare interface MTUs and database description exchanges. Verify actual provider payload capacity before aligning MTUs, since suppressing negotiation checks can conceal forwarding loss."],
["Two neighbors stay 2-Way on Ethernet. Is this a fault?", "Check DR and BDR roles. Two DROTHER routers normally remain 2-Way with each other while forming full adjacencies to the elected routers."],
["A neighbor is stuck in Init. Which direction is suspect?", "I receive its Hellos but my router ID is absent from its neighbor list. Trace my outgoing Hellos to its receiver and inspect one-way filtering."],
["An LSA exists but no route is installed. Why?", "Identify the LSA type and scope, verify reachability to the advertising router or forwarding address, then compare SPF results with competing routes in the routing table."],
["A faster uplink carries no traffic. Could cost explain it?", "Compare cumulative path costs and reference bandwidth on each router. Explicit costs or equal rounded metrics can defeat a bandwidth-based expectation."],
["How would you prevent redistribution feedback at two borders?", "Define ownership by prefix, tag redistributed routes and reject returning tags where preserved. Test withdrawal of each original route to expose persistent feedback."],
["A summary blackholes one branch after a failure. Explain.", "Other components keep the aggregate advertised. Check whether the summarizer retains a valid specific path to the failed branch and whether an alternate specific route can be advertised."]
]],
["BGP and WAN",[
["How do you prefer one carrier for outbound traffic?", "Apply higher local preference to selected accepted prefixes within the AS. Verify propagation to internal peers and test withdrawal before relying on backup selection."],
["Why did AS prepending fail to shift inbound traffic?", "A remote network may prioritize local preference before AS path length. Check external observations and provider communities, then measure results from multiple origins."],
["BGP is established with zero accepted routes. What do you compare?", "Check negotiated address family, peer advertisements, received counts and import filters. Separate absent announcements from rejected prefixes without broadly relaxing policy."],
["A received route has an unreachable next hop. What could be missing?", "Check recursive reachability in the correct routing instance. An iBGP peer may preserve an external next hop that the interior does not know. Review next-hop-self design."],
["How do you prevent a dual-homed office becoming transit?", "Export only approved site prefixes to each provider. Inspect actual advertisements during normal and failed states, including redistributed and default routes."],
["A link stays up during provider packet loss. What would you automate?", "Measure service-relevant probes over each path. Use sustained thresholds, recovery hysteresis and a manual override. Verify that backup capacity can carry critical classes."],
["Why does a backup route not win after a metric change?", "Compare prefix lengths first. For identical prefixes inspect protocol preference and route eligibility before comparing protocol-specific metrics. Confirm the forwarding table."]
]],
["Dark fiber",[
["What must a dark fiber handover include?", "Obtain route records, endpoints, connector types, strand mapping, measured loss and repair responsibilities. Clarify who supplies optics and who can access each demarcation."],
["Minimum transmit power is −3 dBm and sensitivity is −15 dBm. Is 10 dB loss acceptable?", "The budget is 12 dB, leaving 2 dB. A required 3 dB reserve fails by 1 dB. Also verify overload at maximum launch and minimum attenuation."],
["Can two diverse carrier contracts share one failure?", "Yes. Compare duct routes, building entrances, splice enclosures, power and termination equipment under appropriate confidentiality terms. Record unresolved shared risks explicitly."],
["One receiver reports low power. Which path do you inspect?", "Trace from the far transmitter through that strand to the local receiver. Compare both ends’ diagnostics with baseline and confirm loss using calibrated measurement."],
["Why can a short link fail with long-reach optics?", "Received power may exceed the overload limit. Compare worst-case launch and minimum loss with receiver specifications before selecting compatible optics or approved attenuation."],
["When would you request an OTDR trace?", "Use it to locate a suspected loss or reflection event along the span. Compare with commissioning traces and use end-to-end insertion loss testing for acceptance."],
["A long span has good optical power but rising errors. What else matters?", "Review FEC settings and corrected versus uncorrectable counters, optic compatibility and dispersion limits. Correlate temperature and errors before planning an isolated substitution."]
]],
["Campus resilience",[
["A trunk forwards only some VLANs. Which evidence narrows it?", "Compare allowed and active VLANs, per-instance spanning-tree state and peer tagging. Follow one failing MAC across each hop."],
["Why does one transfer saturate a member of a four-link LAG?", "Hashing commonly pins a flow to one member to preserve ordering. Inspect distribution with diverse flows before changing hash inputs."],
["An aggregation member is suspended. What would you compare?", "Check actor and partner IDs, keys and synchronization state. Confirm consistent port settings and cabling to the intended logical peer."],
["What is the risk of mismatched MST regions?", "Different names, revisions or mappings create a boundary. Verify digests and external root placement because intended internal load sharing may disappear."],
["How would you locate a broadcast storm safely?", "Correlate rate deltas, topology changes and MAC moves across switches. Isolate the smallest confirmed fault domain under incident authority and verify recovery."],
["Why pair gateway placement with spanning-tree design?", "A distant active gateway can force traffic across the interconnect. Trace normal and failed paths per VLAN and size the interconnect for both."],
["Would you choose a single logical stack or independent distribution peers?", "Compare operational simplicity with shared software and maintenance risks. Require documented behavior during peer loss, split connectivity and upgrades before selecting."]
]],
["AWS transit",[
["A spoke reaches the transit gateway but misses production. Which tables matter?", "Trace subnet route, ingress attachment’s associated transit table and destination attachment. Repeat in reverse because return lookup starts from a different attachment."],
["What is the difference between association and propagation?", "Association selects the lookup table for traffic entering through an attachment. Propagation contributes routes to selected tables. Inspect both to explain unexpected connectivity."],
["Two acquired VPCs overlap. Can transit routing alone resolve it?", "Identical destinations lack a unique next hop in one routing context. Compare renumbering with mediated service access or scoped translation, including DNS implications."],
["One availability zone loses hybrid access. Where do you compare?", "Check attachment subnet coverage and workload route tables by zone. Compare the failing zone’s path to inspection and return routing with a healthy peer."],
["An AWS security group allows HTTPS but replies fail. What else filters?", "Inspect stateless subnet ACLs in both directions, including client ephemeral return ports. Correlate flow records with host listener and routing evidence."],
["How do you validate Direct Connect backup over VPN?", "Check advertised prefixes and path preferences both ways. During an approved drill measure convergence, usable MTU and throughput on the smaller backup."],
["Public DNS works but a private AWS name fails on premises. What next?", "Compare answers inside the VPC and at the corporate resolver. Check conditional forwarding, inbound Resolver endpoint reachability and private zone associations."]
]],
["Azure hybrid",[
["Two spokes peer with a hub. Why can’t they talk?", "Peering is nontransitive. Choose direct peering or explicit transit through a supported hub service. Validate both effective routes and forwarding permissions."],
["A default route to inspection misses one workload. Why?", "Inspect the NIC’s effective routes for more-specific prefixes. A default alone does not override a narrower path. Check return symmetry before adjusting routes."],
["A private endpoint resolves publicly on campus. How would you investigate?", "Trace the CNAME chain from both networks. Verify private zone records, VNet links and conditional forwarding to a resolver with the required zone visibility."],
["A VM subnet allows traffic but the VM is unreachable. What is missing?", "Inspect effective NSG rules at subnet and NIC, then host firewall and listener. A permit at one scope cannot override denial at another."],
["An appliance receives packets but forwards none. What would you verify?", "Check IP forwarding on Azure NICs and within the guest, appliance policy and next-hop reachability. Compare ingress and egress counters during one controlled test."],
["Does ExpressRoute alone guarantee resilience?", "Map redundant connections through customer routers, provider infrastructure and peering locations. Test loss of a whole location against application recovery requirements."],
["When is managed Virtual WAN worth evaluating?", "Compare branch scale, transit policies and operational ownership against custom hubs. Prototype required segmentation and inspect total connection and traffic costs."]
]],
["Automation",[
["How would you prevent inventory duplicates after renumbering?", "Treat addresses as mutable attributes. Reconcile serials and stable asset identifiers, model stack members separately and quarantine conflicting identities for review."],
["A parser silently drops switch models. How do you detect it?", "Track attempted, parsed and rejected records by platform. Test sanitized fixtures from each release and fail publication when required fields disappear."],
["An API times out during a change. Is retry safe?", "Read back current state and inspect job status first. Retry only when operation semantics or an idempotency key prevent duplicate effects."],
["How do you limit impact across dozens of sites?", "Generate a reviewed diff, pilot a representative device, then use bounded site batches. Stop on failed service checks and preserve independent recovery access."],
["How would you detect topology discovery errors?", "Reconcile reciprocal LLDP observations by chassis and port with inventory. Flag stale or one-sided edges rather than treating missing data as a confirmed disconnection."],
["Why can a successful config backup be unusable?", "It may contain truncated output or omit dependent certificates. Validate completeness, protect sensitive artifacts and rehearse restoration in an isolated compatible environment."],
["What belongs in a pre-change pipeline?", "Validate schema, render deterministic diffs and test reachability invariants against the proposed state. Record approvals and repeat service checks after deployment."]
]],
["Incident response",[
["Users report slowness across Europe. What is your first update?", "State affected services, known scope, start time and next update time. Compare affected and healthy regions before attributing blame to a shared carrier."],
["Ping succeeds but large transfers stall. What hypothesis fits?", "Suspect path MTU discovery failure. Compare small and large probes, inspect retransmissions and look for missing packet-too-big feedback along the tunnel path."],
["An intermediate hop shows high loss but the destination does not. Why?", "Router-generated replies may be rate limited while transit forwarding is healthy. Validate end-to-end application loss before escalating that hop."],
["Five-minute utilization is low but voice drops. Why?", "Short bursts can overflow queues between samples. Examine queue-drop deltas and finer telemetry alongside call timestamps and classification markings."],
["How do you prove a DNS delay?", "Separate resolution, connection, TLS and application timings. Compare warm and cold queries through each resolver and trace retries to the responsible dependency."],
["What if monitoring goes silent during a WAN incident?", "Check the collection path from an independent vantage point. Use local buffered logs and distinguish missing telemetry from confirmed service downtime."],
["A rollback restores service. Is root cause established?", "Recovery strengthens correlation but several variables may have changed. Preserve the diff and timeline, then reproduce individual factors safely before assigning cause."]
]],
["Architecture board",[
["Whiteboard a resilient Kraków office.", "Draw clients, redundant access paths, routed distribution, firewall pair and diverse carriers. Mark shared power and management dependencies. Walk a call through each single failure."],
["When should you avoid stretching a VLAN between sites?", "If applications tolerate routing, local subnets contain broadcasts and failures. Require a demonstrated adjacency dependency and explicit loop and partition handling before extending Layer 2."],
["How would you separate guests, employees and industrial devices?", "Map required flows to distinct access roles and routing domains. Enforce crossings at controlled points and test both business transactions and prohibited paths."],
["How would you design centrally managed branches for controller loss?", "Separate management dependencies from local forwarding, authentication and DHCP. Document existing versus new client behavior and test isolation with site staff."],
["Which capacity metric matters for a redundant WAN?", "Model busy-hour demand after losing the largest path. Include encrypted throughput, critical traffic classes and growth. Prove the surviving circuit meets service objectives."],
["What belongs in HLD versus LLD?", "The HLD records requirements, alternatives, failure domains and decisions. The LLD maps them to interfaces, addressing, policies, dependencies and measurable acceptance tests."],
["How would you compare local internet breakout with backhaul?", "Measure SaaS latency and circuit load against inspection coverage, regional constraints and operational overhead. Pilot one application and verify visibility during failover."]
]],
["Leadership and English",[
["Tell us about a difficult migration.", "Use a real Cisco-to-Aruba phase. Describe the constraint, your responsibility, one decision you made and the measured result. Separate your contribution from the team’s."],
["How do you explain a production risk to a plant manager?", "I would describe which process could stop, for how long and what triggers recovery. I would agree a decision time with operations before starting."],
["A senior peer disputes your design. How do you respond?", "Agree on failure and cost criteria, draw both paths and run the disputed failure case. Record the decision owner, evidence and remaining uncertainty."],
["How would you mentor a junior during an outage?", "Assign a bounded evidence-gathering task with a deadline and explicit escalation conditions. Keep change authority clear and review the reasoning together afterward."],
["What evidence would you bring for automation impact?", "Use a sanitized inventory example. Compare manual effort, coverage and error handling before and after. Quote only measurements you can substantiate."],
["What would you ask the hiring manager?", "Which incidents consume the most engineering time, who owns firewall policy and what would successful independent delivery look like after ninety days? Use the answers to clarify scope."],
["How would you discuss compensation in English?", "Could we confirm the gross base, contract type, on-call compensation, bonus and review cycle? I would like to assess the full package against the global responsibilities."]
]]
].flatMap(([category, cards]) => cards.map(([question, answer]) => [category, question, answer]));
