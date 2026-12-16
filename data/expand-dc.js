window.addCases("arista", "AI fabric congestion and transport engineering", [
  {
    "id": "eos-ecn-feedback",
    "title": "RoCEv2 • Follow congestion feedback to the sending NIC",
    "platform": "EOS 4.37.0F QoS • ASIC-specific ECN support, compatible RDMA endpoints",
    "source": "https://www.arista.com/en/um-eos/eos-quality-of-service",
    "why": "An ECN-capable packet can carry a congestion experienced mark before the switch runs out of buffer. In a RoCEv2 deployment the receiver can send a congestion notification packet (CNP) back to the sender, whose rate controller must react. Seeing a switch mark proves only one stage of this feedback loop.",
    "flow": "NIC A → congested egress queue → CE-marked packet → NIC B → CNP → rate response at A",
    "config": "Offline interval fixture, traffic class 3, 100 Gbit/s output:\nT0 offered 75 Gbit/s, CE delta 0, CNP Rx at senders 0\nT1 offered 125 Gbit/s, CE delta 1800, CNP Rx 0\nT2 offered 125 Gbit/s, CE delta 2400, CNP Rx 0\nAssume the switch maps the intended DSCP to an ECN-enabled queue. Verify the mapping against the specific ASIC guide before using hardware.",
    "verify": "show qos interfaces Ethernet1\nshow interfaces Ethernet1 counters errors\n# Compare with receiver CE/CNP Tx and sender CNP Rx deltas from NIC telemetry.",
    "expected": "Overload coincides with marking while sender feedback stays absent. A receiver observing CE but sending no CNP points toward receiver behavior. Rising CNP Tx without Rx shifts the investigation to the reverse path.",
    "fault": "Training step time rises despite active queue marking. An engineer proposes lowering thresholds immediately.",
    "diagnose": "Check ECN capability bits and classification at ingress, then validate CE at receiver, CNP generation, reverse delivery and rate adaptation. Align clocks and compare deltas. Notification suppression can make mark and notification counts unequal.",
    "lab": "For two senders 10.80.0.1 and .2 targeting .10 on an isolated /24, draw a timing diagram. Replay receiver CNP Tx values 0 and 80 against the same sender evidence. Add a third trial where CNP arrives but offered load stays high. Specify the next observation in each case.",
    "rollback": "Restore original worksheet. Avoid copying buffer thresholds between switch families. For a hardware trial preserve queue and NIC profiles and reverse any change on both ends.",
    "qa": [
      [
        "How is this different from PFC?",
        "PFC asks an adjacent transmitter to pause a priority. ECN supplies congestion information to an endpoint feedback loop. Persistent pause can spread congestion beyond the bottleneck."
      ],
      [
        "Does zero packet loss prove success?",
        "No. Measure job completion, tail latency, queue dwell and fairness. Deep buffering or sustained pauses can preserve packets while delaying the slowest worker."
      ]
    ]
  },
  {
    "id": "eos-lanz-incast",
    "title": "LANZ • Quantify a synchronized incast burst",
    "platform": "EOS 4.37.0F • LANZ-capable physical platform, event units vary",
    "source": "https://www.arista.com/en/um-eos/eos-latency-analyzer-lanz",
    "why": "Four workers can overflow a receiver-facing queue for microseconds while a minute-average graph stays almost flat. Latency Analyzer records queue threshold events, giving evidence that coarse utilization counters smooth away.",
    "flow": "Four 100G workers → leaf shared buffer → one 100G receiver | synchronized 40 µs burst",
    "config": "Model four inputs at 100 Gbit/s for 40 microseconds with an empty output queue and no early feedback. Use a hypothetical 1 MB reporting threshold. On a suitable test ASIC, review existing LANZ thresholds and units before interpreting a trace. No hardware traffic generation required.",
    "verify": "show queue-monitor length status\nshow queue-monitor length ethernet 6 limit 100\nshow interfaces Ethernet6 counters",
    "expected": "Net buildup is (400−100) × 10^9 × 40 × 10^-6 / 8 = 1,500,000 bytes ignoring overhead. With no further arrivals that backlog needs 120 µs to drain. Actual buffering limits may cause earlier drops.",
    "fault": "The collector reports normal utilization while each barrier synchronization stalls. LANZ events recur on the same egress around each barrier.",
    "diagnose": "Match event timestamps to job stages, convert cells or segments using the platform definition and inspect both per-queue and shared-buffer pressure. Compare event duration with packet loss and endpoint retransmission deltas.",
    "lab": "Repeat the calculation for two senders and then four workers with non-overlapping 40 µs transmissions. Predict which case crosses 1 MB. Estimate the first threshold crossing time for the original fixture and distinguish peak backlog from total transmitted bytes.",
    "rollback": "No switch changes required. Retain the workload timing assumptions and restore baseline reporting thresholds after any separate approved trial.",
    "qa": [
      [
        "Why might an expected event be absent?",
        "Monitoring may be disabled, the threshold may be expressed in different units, or backpressure may reduce arrivals. Verify the reporting path before ruling out queueing."
      ],
      [
        "Would more buffer always improve the job?",
        "Extra buffer can prevent drops in short bursts but increases possible waiting time. Compare paced fan-in, extra capacity and buffering against application tail latency."
      ]
    ]
  },
  {
    "id": "eos-ecmp-entropy",
    "title": "Leaf-spine • Diagnose elephant-flow collisions",
    "platform": "EOS 4.37.0F IPv4 • dynamic load balancing support depends on forwarding silicon",
    "source": "https://www.arista.com/en/um-eos/eos-ipv4",
    "why": "Equal-cost paths give forwarding choices. A traditional flow hash can pin multiple long transfers to one uplink even with spare aggregate capacity. The slowest collective participant can set the duration of a training step.",
    "flow": "Leaf A → spine 1/2/3/4 → leaf B → distributed storage",
    "config": "Worksheet for a nonblocking leaf pair with four 100G routed uplinks and eight distinct 40G flows. Model static hash choices:\nSpine 1: A B C D\nSpine 2: E F\nSpine 3: G\nSpine 4: H\nUse destination 10.83.0.0/24 and distinct source/destination port tuples.",
    "verify": "show ip route 10.83.0.0/24\nshow interfaces counters rates\nshow interfaces counters errors",
    "expected": "Offered demand is 160, 80, 40 and 40 Gbit/s. The first egress cannot transmit its full demand. At most 260 Gbit/s leaves in this fixed assignment absent redistribution, even though nominal capacity is 400G.",
    "fault": "The route has four next hops but one output queues continuously. Adding a parallel application stream unpredictably changes completion time.",
    "diagnose": "Separate equal-cost route installation from traffic distribution. Compare ingress demand with egress throughput and queue pressure. Inspect actual hash inputs, including tunnel entropy, before evaluating platform-supported dynamic balancing.",
    "lab": "Move C to spine 3 and D to spine 4 on paper. Compare the balanced 80G per link to the original. Remove one spine and calculate the unavoidable deficit at full offered load. Decide whether adaptive steering alone can meet N−1 requirements.",
    "rollback": "Return to the original mapping. Treat hardware hashing changes as broad-impact changes that can remap active flows. Require ordering and convergence tests before a rollout.",
    "qa": [
      [
        "Why not spray all packets independently?",
        "Different delays can reorder packets and harm transports sensitive to ordering. Evaluate endpoint support and fabric behavior before selecting a finer balancing unit."
      ],
      [
        "How would you size for one failed uplink?",
        "Three surviving 100G links offer 300G against 320G demand even with perfect balance. Add capacity or reduce demand, then reserve headroom for skew and overhead."
      ]
    ]
  }
]);

window.addCases("arista", "DC interconnect and overlay scope", [
  {
    "id": "eos-coherent-mode",
    "title": "400G coherent DCI • Align line mode and error correction",
    "platform": "EOS 4.37.0F Ethernet Ports • compatible coherent ZR/ZR+ optics only",
    "source": "https://www.arista.com/en/um-eos/eos-ethernet-ports",
    "why": "A module can expose a healthy host electrical interface while its coherent optical line fails to decode. Two ends matching channel frequency and nominal speed can still disagree on line coding or forward error correction. Host-side FEC and coherent line FEC are separate domains.",
    "flow": "Leaf ASIC → module A host interface → coherent DSP → optical path → module B DSP → remote ASIC",
    "config": "Offline commissioning worksheet for qualified tunable modules:\nA: 193.1 THz, 400G, line profile X with C-FEC\nB: 193.1 THz, 400G, line profile Y with O-FEC\nAssume both modules support a common qualified profile. Record application code, modulation, baud rate and line FEC separately from host settings.",
    "verify": "show interfaces Ethernet1 status\nshow interfaces Ethernet1 transceiver\nshow interfaces Ethernet1 counters errors\n# Obtain actual coherent DSP lock and pre/post-FEC measurements from supported module telemetry.",
    "expected": "The mismatched line profiles fail the compatibility review even with nominal receive power. After alignment, require DSP lock and stable error measurements over the acceptance interval. Generic interface counters may not expose line-side detail.",
    "fault": "A new module lights the remote receiver but the service never stabilizes. A technician assumes that any 400G optic can interoperate at the same frequency.",
    "diagnose": "Verify module support on the switch, common line application, grid and FEC. Then compare optical signal quality, pre-FEC errors, corrected errors and post-FEC defects against the specific mode's documented limits.",
    "lab": "Build an acceptance sheet for this pair and a second case with matched profiles but deteriorating signal quality. Specify when to involve the optical carrier and why a short Ethernet ping cannot qualify margin. Keep the exercise offline.",
    "rollback": "Retain original approved profiles and module inventory. Any live mode change interrupts the optical service. Restore both endpoint profiles together under an approved plan.",
    "qa": [
      [
        "Why can corrected error counts rise without Ethernet CRC errors?",
        "The optical decoder may still recover payloads within its correction capability. Trend normalized rates and remaining margin before uncorrectable errors appear."
      ],
      [
        "Can a better coding gain be assumed to increase usable reach?",
        "It can improve tolerance under specific conditions. Validate spectrum, link engineering, module compatibility and optical path quality before promising reach."
      ]
    ]
  },
  {
    "id": "eos-vxlan-replication",
    "title": "VXLAN • Budget head-end replication per VNI",
    "platform": "EOS 4.37.0F VXLAN • ingress replication model, IPv4 underlay",
    "source": "https://www.arista.com/en/um-eos/eos-vxlan-commands",
    "why": "In head-end replication an ingress VTEP creates separate outer packets for eligible remote tunnel endpoints. Scaling a broadcast domain can multiply uplink demand while local source traffic stays constant. Count remote destinations in this VNI rather than total fabric nodes.",
    "flow": "VLAN 84 → VNI 10084 → local VTEP → one encapsulated copy per remote flood destination",
    "config": "Model VTEP 10.84.0.1 with remote destinations .2 through .9. Assume 25,000 broadcast frames/s of 600 bytes each excluding FCS and tags. Budget 50 additional bytes for Ethernet, IPv4, UDP and VXLAN in this simplified model. Exclude preamble and interframe gap.",
    "verify": "show vxlan flood vtep\nshow vxlan vni\nshow interfaces counters rates",
    "expected": "Eight destinations require 200,000 copies/s and about 1.04 Gbit/s of modeled egress bandwidth. Four destinations halve that estimate. Actual line occupancy includes further overhead.",
    "fault": "A previously quiet tenant stretches to a second site. Broadcast bursts now congest an uplink despite little change in application throughput.",
    "diagnose": "Compare tenant membership and flood lists before and after extension. Identify which VNI and source produce traffic and distinguish replicated broadcast from known unicast. For EVPN-derived lists check inclusive multicast membership and import policy.",
    "lab": "Calculate the same budget with 16 destinations. Remove one intended remote from the model and trace an unanswered ARP request when no proxy entry exists. Explain why already learned unicast might still succeed.",
    "rollback": "Restore the intended membership list. Correct the authoritative membership source rather than mixing static and control-plane lists without a design review.",
    "qa": [
      [
        "When would you consider underlay multicast?",
        "When replication cost dominates and operations can support multicast state and troubleshooting, compare tree-based replication with ingress fan-out using measured traffic."
      ],
      [
        "Why avoid stretching the VLAN in the first place?",
        "A routed boundary limits broadcast scope and reduces shared failure exposure. Confirm whether the workload really requires adjacency before carrying the segment across sites."
      ]
    ]
  },
  {
    "id": "eos-rt-hub-spoke",
    "title": "EVPN • Shared services without spoke-to-spoke route leakage",
    "platform": "EOS 4.37.0F EVPN • route-target policy model for IPv4 VRFs",
    "source": "https://www.arista.com/en/um-eos/eos-evpn-and-vcs-commands",
    "why": "A shared services VRF needs return reachability to consumers. Giving every tenant one common import and export target can also create unintended lateral reachability. Directional targets encode who should learn which routes. Filters still govern actual service access.",
    "flow": "Red 10.85.1.0/24 → DNS 10.85.9.53/32 ← Blue 10.85.2.0/24",
    "config": "Build an offline EVPN import matrix with unique RDs and non-overlapping prefixes:\nRed exports 65000:101, imports 65000:900\nBlue exports 65000:102, imports 65000:900\nServices imports 65000:101 and 65000:102, exports 65000:900 only for locally originated DNS /32. No defaults, summaries or transit re-export.",
    "verify": "show bgp evpn\nshow ip route vrf Red\nshow ip route vrf Blue\nshow ip route vrf Services",
    "expected": "Each consumer learns the DNS /32 but no other consumer prefix. Services learns both return subnets. Confirm the absence of alternate routes before concluding that lateral forwarding is unavailable.",
    "fault": "A shared export policy tags an imported Blue route with the service target. Red now learns Blue through the service distribution policy.",
    "diagnose": "Trace the offending prefix's origin, extended communities, export filter and receiving VRF. Compare the global EVPN table to actual VRF installation. Test separately for a default route or a service appliance that can relay packets.",
    "lab": "Create a three-by-three reachability matrix. Add 65000:900 to the Blue export in the model and identify every changed import. Remove it and test both DNS return paths plus a negative control between spokes.",
    "rollback": "Restore the approved target sets and origin restrictions. Verify withdrawals on all subscribers before declaring isolation restored.",
    "qa": [
      [
        "Why does changing a route distinguisher not repair this leak?",
        "An RD distinguishes otherwise overlapping VPN routes. Import decisions depend on policy and route targets. Correct the community and export conditions that distributed the prefix."
      ],
      [
        "Would this work unchanged with overlapping consumers?",
        "The shared service table could select the wrong return path for identical destinations. Preserve separate contexts or introduce deliberate address translation at the boundary."
      ]
    ]
  }
]);

window.addCases("juniper", "EVPN control-plane incident analysis", [
  {
    "id": "jn-evpn-move-loop",
    "title": "EVPN • Distinguish VM mobility from duplicate identities",
    "platform": "Junos OS • EVPN MAC mobility, confirm detection settings on target release",
    "source": "https://www.juniper.net/documentation/us/en/software/junos/evpn/topics/task/configuring-mac-mobility-settings.html",
    "why": "A legitimate VM migration moves a MAC once and then settles. A clone or a loop can alternate advertisements rapidly. Suppression protects the control plane from churn, but an endpoint may remain unreachable after the underlying duplicate is removed.",
    "flow": "Host 02:00:00:00:86:10 → PE1 or PE2 → MAC advertisement updates → observing PE3",
    "config": "Model two independent segments in one VNI. Set the worksheet threshold to five moves within 60 seconds. Initial location PE1 at t=0. Observe the same MAC at PE2, PE1, PE2, PE1 and PE2 at seconds 4, 8, 12, 16 and 20. Both hypervisor inventories claim the VM is powered on.",
    "verify": "show evpn database extensive\nshow route table bgp.evpn.0 extensive\nshow configuration protocols evpn | display set\nshow log messages | match EVPN",
    "expected": "The fifth modeled move reaches the threshold at t=20. Look for duplicate detection logs and suppressed updates. Initial learning is not counted as a move in this worksheet.",
    "fault": "A cloned workload retains the source MAC. Correcting ARP on a downstream client does not stabilize forwarding.",
    "diagnose": "Correlate mobility sequence and origin VTEP changes with hypervisor events. Check for the same ESI on legitimate multihoming paths, loops and duplicate interface templates. Confirm the configured recovery interval and release-specific behavior.",
    "lab": "Replay a clean migration with only the first move. Compare it to the oscillating fixture and write a timeline that identifies when the network responded to churn. Simulate isolating the clone and verify one sustained owner after recovery.",
    "rollback": "Retire only the duplicate fixture and verify stable remote learning. Do not disable sequence numbers or raise thresholds to mask an unresolved cause.",
    "qa": [
      [
        "Why can two advertisements be legitimate?",
        "All-active multihoming can present reachability through multiple PEs for the same Ethernet segment. Compare ESI and sequence behavior before declaring duplicate hosts."
      ],
      [
        "How do you prove recovery beyond a quiet log?",
        "Verify one intended owner, stable advertisements, correct remote forwarding and fresh application traffic over longer than the configured observation window."
      ]
    ]
  },
  {
    "id": "jn-pure-prefix",
    "title": "EVPN pure Type 5 • Route between sites without extending host VLANs",
    "platform": "Junos OS • pure Type 5 over VXLAN on supported QFX or MX hardware",
    "source": "https://www.juniper.net/documentation/us/en/software/junos/evpn/topics/concept/evpn-route-type5-understanding.html",
    "why": "A remote site may need IP reachability to a server subnet without learning every server MAC. Pure Type 5 routes carry prefix forwarding information including a router MAC extended community. This design avoids recursive resolution through an overlay Type 2 route while still requiring underlay VTEP reachability.",
    "flow": "Site A VRF Apps → L3 VNI 50870 → site B VTEP → local subnet 10.87.20.0/24",
    "config": "Model distinct site subnets A 10.87.10.0/24 and B 10.87.20.0/24. Allocate VTEPs 10.255.87.1/32 and .2, unique RDs and one scoped IP-VRF target. Use the same intended L3 VNI and export only local approved prefixes. Do not create a shared host VLAN.",
    "verify": "show route table bgp.evpn.0 extensive\nshow route table Apps.inet.0 10.87.20.0/24 exact\nshow route 10.255.87.2/32 exact",
    "expected": "A receives a prefix advertisement containing the remote forwarding information. Apps installs the /24 when import and resolution succeed. The remote individual server MAC need not appear at A.",
    "fault": "A remote prefix appears in the EVPN control table but the tenant has no usable path. The investigation stalls while searching for an unnecessary host advertisement.",
    "diagnose": "Verify both systems support the same Type 5 model, encapsulation, router MAC signaling and target import. Check underlay recursion and local forwarding installation separately. Confirm B can resolve its local server.",
    "lab": "Draw the inner routed packet and outer tunnel destination for 10.87.10.5 to 10.87.20.8. Remove B's VTEP route in the worksheet while retaining the advertised prefix. Contrast this with a wrong import target and identify which lookup differs.",
    "rollback": "Restore both VTEP routes and the original scoped imports. Verify the return /24 and a negative test for an unrelated tenant.",
    "qa": [
      [
        "When is a routed DCI insufficient?",
        "An application that genuinely requires a common broadcast domain or same-subnet mobility may need additional L2 service. Validate that requirement before extending failure scope."
      ],
      [
        "Why inspect the router MAC if the destination host is remote?",
        "The receiving VTEP needs the appropriate inner routed destination MAC for this forwarding model. The remote edge then resolves the final local adjacency."
      ]
    ]
  },
  {
    "id": "jn-df-carving",
    "title": "EVPN all-active • Explain duplicate broadcasts on one service",
    "platform": "Junos OS • all-active EVPN multihoming, default service carving model",
    "source": "https://www.juniper.net/documentation/us/en/software/junos/evpn/topics/topic-map/evpn-mh-df-election.html",
    "why": "A dual-attached CE can send and receive known unicast through multiple PEs. For a given service on that Ethernet segment, the designated forwarder controls delivery of flooded traffic from the fabric. A disagreement can duplicate frames even when the LAG looks healthy.",
    "flow": "Remote PE3 → replicated broadcast → PE1 and PE2 → shared ESI → one CE delivery",
    "config": "Worksheet with one CE LAG, common ESI and two services. Expected DF for VLAN 88 is PE1, for VLAN 89 PE2. Baseline both PEs agree. Fault fixture: PE2 loses visibility of the other candidate for VLAN 88 and also considers itself DF. Treat these states as supplied observations.",
    "verify": "show evpn instance extensive\nshow route table bgp.evpn.0 extensive\nshow lacp interfaces",
    "expected": "One remote ARP request on VLAN 88 reaches the CE once in the baseline. In the inconsistent fixture both local PEs can forward the same flooded frame. VLAN 89 remains an unaffected control.",
    "fault": "The server reports duplicate ARP requests only on one VLAN. Both physical LAG members are synchronized.",
    "diagnose": "Compare ESI, service membership, Ethernet Segment routes, candidate lists, election algorithm and hold timers on both PEs. Confirm the same original frame reached both before blaming a local loop or repeated source requests.",
    "lab": "Record expected ingress and CE copy counts for baseline, both-DF and neither-DF states. Replay a PE outage and return. Distinguish temporary election convergence from a persistent split after the hold interval.",
    "rollback": "Restore consistent service mapping and candidate visibility. Verify one delivery per service after convergence, including the transition back to the preferred forwarder.",
    "qa": [
      [
        "Why can known unicast still succeed during this fault?",
        "In an all-active design, known unicast can use multiple eligible paths. Its success does not validate the per-service flooded traffic election."
      ],
      [
        "Would forcing the same DF for every VLAN solve it?",
        "Preference can steer a consistent candidate set. It cannot reliably fix inconsistent membership or missing signaling. Repair the underlying discrepancy first."
      ]
    ]
  }
]);

window.addCases("juniper", "Routed fabric scale and addressing", [
  {
    "id": "jn-rr-path-visibility",
    "title": "iBGP reflection • Explain a distant exit despite a nearby border",
    "platform": "Junos OS • classic IPv4 iBGP reflection model, RFC 4456, no Add-Path",
    "source": "https://www.rfc-editor.org/rfc/rfc4456.html",
    "why": "A conventional reflector makes its own best-path choice before reflection. When two otherwise equal paths differ only in IGP cost to next hop, the reflector's preferred exit can be expensive for a client. Adding a second reflector with the same perspective may protect sessions without improving path diversity.",
    "flow": "Border A and B → RR → leaf client C → selected border → 10.89.0.0/16",
    "config": "Model all routers in AS 65189. Borders originate equivalent paths with reachable next hops 10.255.89.1 and .2 using next-hop self at each border. RR has IGP costs A=5 B=40. C has costs A=60 B=3. Assume no policy differences, one reflected best path and no direct border peering at C.",
    "verify": "show route 10.89.0.0/16 extensive\nshow route advertising-protocol bgp 10.255.89.3\n# On C\nshow route 10.255.89.1/32 exact\nshow route 10.255.89.2/32 exact",
    "expected": "RR selects A and advertises A to C. C cannot select B despite its shorter IGP path because C never received B's competing destination advertisement.",
    "fault": "A remote application takes an expensive inter-site transit path. The local border loopback is reachable and the client has a healthy BGP session.",
    "diagnose": "Compare both received paths at RR, its active route, actual advertisement to C and C's received routes. Check next-hop resolution and policy before designing alternate reflection or additional path distribution.",
    "lab": "Draw a four-router cost matrix using C loopback 10.255.89.3/32. Remove A and predict the reflected replacement. Restore A and add another RR with identical costs, then reverse its preferences. Compare visibility and control-plane load.",
    "rollback": "Restore initial topology in the worksheet. Any reflector redesign needs staged client migration, loop-prevention review and independent forwarding checks.",
    "qa": [
      [
        "Why should the reflector preserve next hop here?",
        "The client should forward toward the border selected by routing policy. Rewriting to an out-of-path RR can attract user traffic to a control-plane device."
      ],
      [
        "Which fields help prevent reflection loops?",
        "ORIGINATOR_ID identifies the original speaker and CLUSTER_LIST records traversed clusters. Check duplicate cluster identifiers and reflected attributes when an expected update disappears."
      ]
    ]
  },
  {
    "id": "jn-31-underlay",
    "title": "IPv4 underlay • Allocate point-to-point pairs without losing endpoints",
    "platform": "Junos OS • RFC 3021 on compatible routed point-to-point ports, confirm both peers",
    "source": "https://www.rfc-editor.org/rfc/rfc3021.html",
    "why": "A /31 assigns both addresses to endpoints on a true two-node link. Legacy allocation checks that always reserve a network and broadcast address can reject every pair. A consistent addressing convention also makes BGP neighbor generation deterministic.",
    "flow": "Leaf L1 → spine S1 or S2 | leaf L2 → spine S1 or S2 | four independent routed links",
    "config": "Reserve 192.0.2.0/29 for an isolated four-link fabric. Assign lower address to leaf, upper to spine. For L1–S1 on dedicated ge-0/0/0.0:\nset interfaces ge-0/0/0 unit 0 family inet address 192.0.2.0/31\nset protocols bgp group UNDERLAY type external\nset protocols bgp group UNDERLAY neighbor 192.0.2.1 peer-as 65200\n# Assume leaf AS 65101 and explicit import/export policies already exist.\ncommit confirmed 5",
    "verify": "show interfaces terse ge-0/0/0\nshow route 192.0.2.0/31 exact\nping 192.0.2.1 source 192.0.2.0 count 3\nshow bgp summary",
    "expected": "Pairs are .0/.1, .2/.3, .4/.5 and .6/.7, all /31. Four comparable /30 links would consume 16 addresses instead of eight. Success requires reciprocal addressing, AS configuration and link support.",
    "fault": "The generator increments by one rather than two for each new subnet. It assigns .1/31 and .2/31 as a pair on a second physical link.",
    "diagnose": "Calculate the network boundary at each end. Integer division of the address by two must match for both endpoints. Check duplicate assignments and physical adjacency before troubleshooting TCP or BGP policy.",
    "lab": "Build a four-row table for L1 AS65101, L2 AS65102 and two spines AS65200. Mirror the first pair on S1 with .1/31 and peer AS65101. In the worksheet inject the off-by-one error and identify both the overlapping and disconnected allocations. Use only dedicated licensed lab images for optional CLI testing.",
    "rollback": "Let timed changes expire on both ends unless adjacency and authorized routes are correct. Restore address inventory along with device state.",
    "qa": [
      [
        "Can you use this rule on a shared server VLAN?",
        "No. The two-address interpretation assumes a point-to-point link. Shared segments need addressing and discovery semantics suitable for multiple endpoints."
      ],
      [
        "Why retain loopbacks with numbered peer links?",
        "Loopbacks provide stable identities for router IDs and overlay endpoints across individual link failures. The /31s identify physical adjacencies for troubleshooting."
      ]
    ]
  }
]);

