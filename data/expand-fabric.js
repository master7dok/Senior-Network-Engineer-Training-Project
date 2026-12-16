window.addCases("arista", "Fabric observability and fault containment", [
  {
    "id": "eos-mirror-direction",
    "title": "Port mirroring and the missing reply",
    "platform": "EOS 4.37.0F • check mirror resources on target ASIC",
    "source": "https://www.arista.com/en/um-eos/eos-data-transfer",
    "why": "A packet trace represents a point and direction in a forwarding pipeline. A receive-only mirror on the client port naturally excludes replies. Treat capture coverage as part of the hypothesis before escalating asymmetric routing.",
    "flow": "A → Ethernet1 RX → forwarding → Ethernet2 TX → B | Ethernet3 → analyzer",
    "config": "On an isolated switch with a dedicated spare analyzer port:\nmonitor session client source Ethernet1 rx\nmonitor session client destination Ethernet3",
    "verify": "show monitor session\nshow interfaces Ethernet1 counters\n# Analyzer on dedicated NIC, no IP required\ntcpdump -ni eth1 icmp",
    "expected": "A receives all echo replies. The receive-only mirror records requests. Rebuilding the source without rx on supported hardware should reveal replies too.",
    "fault": "The incident report claims one-way loss because no replies appear on the analyzer.",
    "diagnose": "Compare endpoint success with mirror direction. Confirm session state, destination capacity, analyzer drops and whether another port carries the return. A congested mirror can lose copies independently of production delivery.",
    "lab": "Place A 10.51.0.1/24 and B .2 on access VLAN 51. Run ping -c 10 10.51.0.2. Save counts at A and the analyzer. Remove the test session and recreate with source Ethernet1 in both directions. Repeat with identical load.",
    "rollback": "Remove the isolated session with no monitor session client. Restore port configuration and discard synthetic captures.",
    "qa": [
      [
        "Would you mirror both ends of a busy trunk?",
        "Only after sizing the destination and considering duplicates. Ingress plus egress can exceed the monitor link, so narrow direction and duration first."
      ],
      [
        "How do you prove a reply actually arrived?",
        "Correlate the echo identifier and sequence at A with B's transmitted packet. A switch copy cannot establish endpoint reception."
      ]
    ]
  },
  {
    "id": "eos-sflow-bias",
    "title": "sFlow evidence for bursty applications",
    "platform": "EOS 4.37.0F • hardware sampling granularity varies",
    "source": "https://www.arista.com/en/um-eos/eos-sflow",
    "why": "Samples answer which traffic contributed to load. Interface counter polling measures volume at a separate interval. Small flows are easy to miss even when the exporter is healthy.",
    "flow": "Ethernet1 sampled headers + periodic counters → agent Loopback0 → collector UDP/6343",
    "config": "With reachable Loopback0 10.52.0.1/32 and a local test collector:\nsflow destination 10.52.1.10\nsflow source-interface Loopback0\nsflow sample 1024\nsflow polling-interval 20\nsflow run",
    "verify": "show sflow\nshow interfaces Ethernet1 counters\n# Collector\ntcpdump -ni eth0 udp port 6343",
    "expected": "Collector sees datagrams. Counter records may arrive even without a sample of the test flow. Under independent 1/1024 trials, missing all 100 packets has probability approximately 91%.",
    "fault": "The dashboard shows interface utilization but no record of a short control exchange.",
    "diagnose": "Decode sample types, check actual programmed rate and input interface, then compare endpoint packet counts. Estimate miss probability as (1 − 1/N)^k for k packets and ideal random sampling. Hardware selection can differ.",
    "lab": "Use supported EOS hardware with Linux clients on VLAN 52 at 10.52.2.1/24 and .2. Compare 100 small test packets with 10,000 packets at a bounded rate. Count matching flow samples over equal observation windows after traffic stops. Compare raw counters for both trials.",
    "rollback": "Restore original exporter settings and stop collection. Limit retained sampled headers to the synthetic lab.",
    "qa": [
      [
        "Would lowering polling to five seconds reveal every transaction?",
        "It improves counter time resolution. Packet selection is separate. Use an endpoint trace for a specific exchange."
      ]
    ]
  },
  {
    "id": "eos-root-boundary",
    "title": "Root guard at a downstream ownership boundary",
    "platform": "EOS 4.37.0F • controlled RSTP lab",
    "source": "https://www.arista.com/en/um-eos/eos-spanning-tree-protocol",
    "why": "A plant contractor switch can advertise a superior bridge ID and redirect tree paths through an undersized cabinet. Root guard enforces which side may supply the root without banning all downstream BPDUs.",
    "flow": "Core root → distribution → Ethernet5 guarded → contractor switch",
    "config": "Preconfigure a single RSTP tree with core priority 8192, distribution 16384 and contractor 32768. On the distribution switch:\ninterface Ethernet5\n   spanning-tree guard root",
    "verify": "show spanning-tree root\nshow spanning-tree interface Ethernet5 detail\nshow spanning-tree",
    "expected": "Root ID remains the core. Superior information on the guarded link causes a root-inconsistent blocking condition. Service on that branch is intentionally sacrificed.",
    "fault": "The contractor lowers its priority to 4096. Its hosts lose access even though carrier stays up.",
    "diagnose": "Compare bridge IDs and advertised roots. Identify the guarded designated port, verify intended ownership and check whether any legitimate alternate root path crosses it. Do not remove protection to suppress the symptom.",
    "lab": "Use three isolated switches in a chain with one host at each end on VLAN 53, 10.53.0.1/24 and .2. Record working ping. Lower contractor priority in the lab. Capture BPDU changes and time isolation. Restore 32768 and measure recovery.",
    "rollback": "Wait for superior information to expire, confirm core root ID and bidirectional reachability. Restore snapshots.",
    "qa": [
      [
        "Why avoid BPDU guard here?",
        "This link connects bridges and should exchange legitimate BPDUs. BPDU guard would treat ordinary bridge traffic as an edge violation."
      ]
    ]
  },
  {
    "id": "eos-bgp-route-budget",
    "title": "BGP route budgets and peer isolation",
    "platform": "EOS 4.37.0F • IPv4 unicast eBGP",
    "source": "https://www.arista.com/en/um-eos/eos-border-gateway-protocol-bgp",
    "why": "An explicit prefix policy defines allowed destinations. A route ceiling limits the scale of unexpected advertisements. Crossing a hard limit can withdraw legitimate paths from the same neighbor, so headroom and recovery matter.",
    "flow": "FRR AS65102 → 192.0.2.2 → EOS 192.0.2.1 AS65101 → downstream RIB",
    "config": "On a working disposable IPv4 peer permitting only the three lab /32s:\nrouter bgp 65101\n   neighbor 192.0.2.2 maximum-routes 2",
    "verify": "show ip bgp summary\nshow ip bgp neighbors 192.0.2.2\nshow ip route bgp",
    "expected": "Two eligible prefixes fit. The third exceeds the configured hard limit and peering is disabled. Expect loss of the first two paths absent alternatives.",
    "fault": "All three destinations disappear together after a single new service advertisement.",
    "diagnose": "Correlate session transition with route count and limit messages. Review received versus accepted accounting on the actual release and family. Rule out transport loss before changing the limit.",
    "lab": "On a /30 lab link originate 10.54.0.1/32 and .2/32 from FRR loopbacks, then .3/32. Record state before and after. Withdraw .3 on FRR before following the release-specific peer recovery procedure. Never clear unrelated peers.",
    "rollback": "Recover only this test adjacency or restore both VM snapshots. Verify the original two routes and no extras.",
    "qa": [
      [
        "Why avoid automatic retries without investigation?",
        "An unchanged sender can repeatedly trip the threshold, causing withdrawal churn. Correct the advertisement or approve a revised capacity budget before retrying."
      ]
    ]
  }
]);

window.addCases("juniper", "Routing policy and service assurance", [
  {
    "id": "jn-filter-range",
    "title": "Customer aggregates and authorized specifics",
    "platform": "Junos OS • MX IPv4 routing policy, confirm release",
    "source": "https://www.juniper.net/documentation/us/en/software/junos/routing-policy/topics/concept/routing-policy-security-route-based-match-condition-understanding.html",
    "why": "A customer owns 10.61.0.0/16 but the service contract permits only /20 through /24 routes inside that block. A covering match with orlonger would also admit the aggregate and host routes. Encode both containment and length.",
    "flow": "Peer → BGP import → prefix containment → length test → accepted candidate → best path",
    "config": "Create a dedicated policy on a lab router with a single peer group TEST:\nset policy-options policy-statement CUSTOMER term permitted from route-filter 10.61.0.0/16 prefix-length-range /20-/24\nset policy-options policy-statement CUSTOMER term permitted then accept\nset policy-options policy-statement CUSTOMER term deny then reject\nset protocols bgp group TEST import CUSTOMER\ncommit confirmed 5",
    "verify": "show route receive-protocol bgp 192.0.2.2\nshow route protocol bgp\nshow route hidden",
    "expected": "10.61.0.0/20 and 10.61.1.0/24 pass. 10.61.1.0/25 and 10.62.1.0/24 fail for different reasons. Retention of rejected paths depends on configuration.",
    "fault": "An engineer accepts every more-specific prefix to restore one missing /25. An unauthorized host route subsequently wins longest-prefix forwarding.",
    "diagnose": "List the permitted lengths and test boundaries before changing terms. Separate receipt, import acceptance, active route selection and actual lookup. Check policy order and covering route-filter entries.",
    "lab": "Connect vMX 192.0.2.1/30 to FRR .2 in a private test AS pair. Originate the four example routes with backing routes in FRR. Compare against an orlonger variant, recording which decision changes. Retain the same AS path and next hop.",
    "rollback": "Use timed rollback and verify previous import policy and route counts. Do not let a temporary broad permit become the saved baseline.",
    "qa": [
      [
        "What if a single /25 is contractually valid?",
        "Add a separately reviewed exact exception before the rejection, test its sibling /25 stays rejected and record the exception owner and expiry."
      ]
    ]
  },
  {
    "id": "jn-passive-edge",
    "title": "Passive OSPF on service interfaces",
    "platform": "Junos OS • OSPFv2 on MX/vMX",
    "source": "https://www.juniper.net/documentation/us/en/software/junos/ospf/topics/topic-map/configuring-ospf-interfaces.html",
    "why": "A service LAN may need reachability from the routed core without participating in neighbor discovery. Passive operation includes the prefix while avoiding adjacency formation and hello traffic on that interface.",
    "flow": "Client 10.62.0.20 → R1 LAN ge-0/0/1.0 → active transit → R2",
    "config": "R1 with transit ge-0/0/0.0 and connected service LAN:\nset protocols ospf area 0.0.0.0 interface ge-0/0/0.0\nset protocols ospf area 0.0.0.0 interface ge-0/0/1.0 passive\ncommit confirmed 5",
    "verify": "show ospf interface detail\nshow ospf neighbor\nshow ospf database router detail\n# On R2\nshow route 10.62.0.0/24 exact",
    "expected": "Only the transit link forms a neighbor. R2 learns the LAN prefix. Client capture shows no locally originated OSPF hellos.",
    "fault": "The operator removes the LAN interface from OSPF entirely to silence hellos. Core access disappears despite a healthy transit adjacency.",
    "diagnose": "Compare the connected route on R1 with its router LSA and the route on R2. If no export policy redistributes connected routes, removing interface participation can remove the announcement.",
    "lab": "R1 192.0.2.1/30 and R2 .2 share area 0. Client uses gateway 10.62.0.1/24. Capture ip.proto == 89 in Wireshark on the LAN. Compare active, omitted and passive LAN cases under timed commits. Ping the client from R2 after each convergence.",
    "rollback": "Restore passive on the LAN and verify both absence of hellos over two intervals and reachability before confirming.",
    "qa": [
      [
        "Does passive operation isolate clients from router management?",
        "It controls OSPF participation only. Restrict management reachability using separate control-plane and access policy."
      ]
    ]
  },
  {
    "id": "jn-rpm-source",
    "title": "RPM source selection and false outage alarms",
    "platform": "Junos OS • classic services rpm capable platforms, verify image support",
    "source": "https://www.juniper.net/documentation/us/en/software/junos/cli-reference/topics/ref/command/show-services-rpm-probe-results.html",
    "why": "A router-generated probe can follow an entirely different return path from an application. A reachable interface address and an unreachable loopback can coexist during a partial routing failure.",
    "flow": "R1 loopback 10.63.0.1 → transit 192.0.2.0/30 → R2 loopback 10.63.0.2 → reverse route",
    "config": "With both loopbacks routed, configure on R1:\nset services rpm probe LAB test REMOTE probe-type icmp-ping\nset services rpm probe LAB test REMOTE target address 10.63.0.2\nset services rpm probe LAB test REMOTE source-address 10.63.0.1\nset services rpm probe LAB test REMOTE probe-count 5\nset services rpm probe LAB test REMOTE probe-interval 1\nset services rpm probe LAB test REMOTE test-interval 15\ncommit confirmed 5",
    "verify": "show services rpm probe-results\nping 10.63.0.2 source 10.63.0.1 count 5\nping 10.63.0.2 source 192.0.2.1 count 5",
    "expected": "Completed tests initially receive five replies. After losing the return /32 only the loopback-sourced probes fail. Transit source succeeds.",
    "fault": "Monitoring reports complete loss while the on-call engineer reproduces success using default source selection.",
    "diagnose": "Inspect the last complete test separately from current counters. Reproduce the exact source, target and routing instance. Confirm return lookup and rule out ICMP treatment before declaring service loss.",
    "lab": "Two routers .1 and .2 on transit with static routes to opposite loopbacks and no default. Withdraw only R2's static route to 10.63.0.1/32 under confirmed commit. Observe two completed tests. Compare source-specific probes.",
    "rollback": "Let the withdrawal expire, verify two successful full cycles and restore probe configuration.",
    "qa": [
      [
        "Should a single failed test trigger WAN failover?",
        "Consider consecutive failures, independent targets and application probes. An isolated return-route issue or ICMP rate limit can make a healthy circuit look unavailable."
      ]
    ]
  },
  {
    "id": "jn-count-terms",
    "title": "Stateless filter counters without accidental isolation",
    "platform": "Junos OS • family inet on a dedicated test interface",
    "source": "https://www.juniper.net/documentation/us/en/software/junos/routing-policy/topics/concept/firewall-filter-stateless-guidelines-for-configuring.html",
    "why": "An input filter processes packets in order. A match with a terminating action ends evaluation. An unmatched packet reaches implicit discard. A measurement change can therefore alter forwarding even when the intent is only visibility.",
    "flow": "A → ge-0/0/0.0 input → ICMP count and accept | remaining traffic → explicit accept → B",
    "config": "On an isolated data interface with no existing filters and out-of-band control:\nset firewall family inet filter OBS term ping from protocol icmp\nset firewall family inet filter OBS term ping then count ECHO_CLASS\nset firewall family inet filter OBS term ping then accept\nset firewall family inet filter OBS term remainder then accept\nset interfaces ge-0/0/0 unit 0 family inet filter input OBS\ncommit confirmed 5",
    "verify": "show firewall filter OBS\nshow configuration interfaces ge-0/0/0 unit 0 family inet\nshow configuration firewall family inet filter OBS",
    "expected": "Five echo requests with no other inbound ICMP increase the packet counter by five. HTTP continues via remainder. The match counts all ICMP types.",
    "fault": "Removing the final term leaves ping successful while new HTTP sessions fail.",
    "diagnose": "Inspect the applied direction and ordered terms. Use a second protocol as negative control. A matching counter for ICMP says nothing about what happens to TCP.",
    "lab": "Route Linux A 10.64.1.10/24 to B 10.64.2.10/24 via local .1 gateways. Bind HTTP on B TCP/8000. Compare ping -c 5 and curl --max-time 3 http://10.64.2.10:8000/ with and without remainder in the disposable lab.",
    "rollback": "Let confirmed rollback restore the prior filter. Verify both probes. Never replace an existing security filter with this permissive measurement example.",
    "qa": [
      [
        "Why can an early catch-all break an audit?",
        "Its accept action terminates evaluation before later counters or restrictions. Check term order and test both allowed and denied classes."
      ]
    ]
  }
]);

window.addCases("extreme", "Physical infrastructure assurance", [
  {
    "id": "exos-optical-delta",
    "title": "Directional optical loss and DOM uncertainty",
    "platform": "ExtremeXOS 32.5 • supported diagnostic transceivers",
    "source": "https://documentation.extremenetworks.com/exos_commands_32.5/GUID-92BE3B9F-B4CF-4E87-91BC-DEDA67897D3C.shtml",
    "why": "A working link can have little remaining margin. Compare each receiver to its own model limits and peer transmit level. Subtracting local receive from local transmit mixes different strands and can misdirect field work.",
    "flow": "A Tx −2 dBm → fiber 1 → B Rx −9 dBm | B Tx −3 dBm → fiber 2 → A Rx −6 dBm",
    "config": "Use two matching supported optics on isolated port 1 at each end. Record part numbers, lane, wavelength, timestamp, transceiver limits and baseline counters. For an offline exercise use the fixture in the path diagram and a hypothetical B receiver sensitivity of −12 dBm.",
    "verify": "show ports 1 transceiver information detail\nshow ports 1 statistics",
    "expected": "Estimated forward loss 7 dB, reverse 3 dB. B has 3 dB above the hypothetical sensitivity before engineering reserve and measurement uncertainty. Verify against actual specifications for hardware.",
    "fault": "Forward receive falls by 2 dB with stable peer transmit. Reverse remains stable. Link stays up but errors rise.",
    "diagnose": "Recalculate direction-specific loss and remaining margin. Compare error deltas under similar load and check temperature, lane mapping and alarm thresholds. DOM estimates are insufficient for formal fiber acceptance.",
    "lab": "Compare the baseline with synthetic B Rx −11 dBm. Identify the affected direction, remaining 1 dB raw margin and whether a 2 dB design reserve holds. Write a field ticket requesting calibrated loss testing on the affected strand.",
    "rollback": "No physical disturbance required. Restore the baseline worksheet and confirm both directions against recorded readings.",
    "qa": [
      [
        "Can you locate the fault from DOM?",
        "Only the direction and approximate loss change. Connector, splice, bend and receiver variation require independent physical measurements to distinguish."
      ]
    ]
  },
  {
    "id": "exos-poe-allocation",
    "title": "PoE headroom during AP refresh",
    "platform": "ExtremeXOS 31.2 • PoE-capable hardware required",
    "source": "https://documentation.extremenetworks.com/exos_commands_31.2/GUID-94CC1765-B44C-4CD8-A694-0EC23F563F28.shtml",
    "why": "New radios may increase negotiated power. Per-port capability and total available power are independent constraints. Instantaneous low consumption does not guarantee simultaneous startup capacity.",
    "flow": "Power supplies → available PoE budget → port allocation → AP startup → radio readiness",
    "config": "Use a test switch with documented 120 W usable PoE budget in normal mode and a hypothetical 75 W degraded budget. Model four APs each requiring 24 W at the switch. Label ports 1–4 with expected AP model, priority and required power mode.",
    "verify": "show inline-power info ports 1-4\nshow inline-power",
    "expected": "Four reservations require 96 W. Normal spare capacity is 24 W. Degraded operation is short by 21 W even if measured idle load is only 48 W.",
    "fault": "One AP loses a radio or fails to start after a supply event. The switch itself remains reachable.",
    "diagnose": "Check per-port power support and status, negotiated class, switch allocation mode, available budget and AP event log. Correlate timestamps before investigating DHCP or RF. Do not equate reported consumption with reserved capacity.",
    "lab": "On a spare PoE switch connect one authorized lab AP at a time and record changes. Use the worksheet instead of forcing supply failure. Calculate the maximum complete 24 W allocations under each budget and propose a priority plan preserving three critical APs.",
    "rollback": "Disconnect only test APs and confirm original budget. Preserve any existing port priorities.",
    "qa": [
      [
        "Would adding a higher-rated injector solve fleet resilience?",
        "It might serve a single AP within its supported power standard. It also introduces another supply and failure domain. Validate UPS coverage and fleet-wide allocation first."
      ]
    ]
  },
  {
    "id": "exos-lldp-reconcile",
    "title": "LLDP inventory reconciliation before migration",
    "platform": "ExtremeXOS 31.5 • LLDP-capable peers",
    "source": "https://documentation.extremenetworks.com/exos_31.5/GUID-15FD4E87-34A3-46B1-B146-2B327BD5514C.shtml",
    "why": "Neighbor system names may repeat or change during replacement. A migration map should retain chassis and port ID subtypes, local port, time and remote evidence. A blank neighbor table is weak evidence of a disconnected cable.",
    "flow": "Inventory A:1 ↔ B:2 | observed A:1 ↔ B:3 | reverse observation B:3 ↔ A:1",
    "config": "On isolated switches A and B enable LLDP transmit and receive on test ports. Use one physical test link. Record the intended local and remote pairs in a CSV with chassis IDs and port ID subtypes. Avoid relying on management addresses alone.",
    "verify": "show lldp port 1 neighbors detailed\n# On B\nshow lldp neighbors detailed",
    "expected": "After moving the cable from B:2 to B:3, fresh records at both ends converge on the new pair. Old advertisements may persist until expiry.",
    "fault": "An automated topology report creates two links during a repatch or silently collapses two devices with the same system name.",
    "diagnose": "Compare age and hold time across snapshots. Normalize identifiers only within their advertised subtype. Require reciprocal fresh evidence for a high-confidence physical edge. Preserve unresolved entries for manual review.",
    "lab": "Use out-of-band access and one spare cable. Save a snapshot, move only the B end, then repeat immediately and after the advertised TTL. Classify each row as confirmed, stale or one-sided. Explain how a phone between a switch and PC changes visibility.",
    "rollback": "Restore the intended pair and wait for fresh advertisements. Reconcile against the original CSV before closing the change.",
    "qa": [
      [
        "Should automation push configuration to the advertised management address?",
        "Treat LLDP as discovery input. Resolve against approved inventory and verify device identity independently before any configuration action."
      ]
    ]
  }
]);

