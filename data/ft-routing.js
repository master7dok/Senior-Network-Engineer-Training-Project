window.addCases("fortinet", "Policy evaluation and service identity", [
  {
    "id": "ft-r-order",
    "title": "First-match segmentation • Find a shadowed exception",
    "platform": "FortiOS 7.6.0 · FortiGate lab",
    "source": "https://docs.fortinet.com/document/fortigate/7.6.0/administration-guide/656084/firewall-policy",
    "why": "In profile-based mode, compare ingress, routed egress, addresses, identity, schedule and service in sequence. Policy IDs remain stable when reordered. The first matching action determines treatment. Unmatched transit falls to implicit deny.",
    "flow": "Office VLAN10 10.1.0.5 → FortiGate → Apps VLAN20 10.2.0.8:443",
    "config": "Create host objects Tester and ERP. Define service group WebTLS containing HTTPS. Prepare this ordered policy fixture with logging enabled:\n41 OfficeGroup → AppsGroup ALL accept\n12 Tester → ERP WebTLS deny\nAssume both groups contain the corresponding hosts.",
    "verify": "show firewall policy\nshow firewall addrgrp\nshow firewall service group",
    "expected": "Before correction policyid=41 action=accept. Moving 12 before 41 denies a fresh TLS connection from Tester. Other approved clients still connect.",
    "fault": "Simulated • The security exception has zero hits although Tester can reach ERP. Logs show policyid=41.",
    "diagnose": "Expand nested group membership and compare actual order, not numeric IDs. Determine whether the later rule is fully shadowed or only overlaps some services.",
    "lab": "Use isolated Linux clients .5 and .6 with a test TLS service. Predict both outcomes. Reorder the exception, then replace the broad allow in the model with approved clients and ports. Test a denied port and a permitted client. Document owners and review dates.",
    "rollback": "Restore the lab snapshot. Check fresh sessions against the original matrix before repeating.",
    "qa": [
      [
        "When is a rule redundant?",
        "Removing it must preserve required behavior, including logging, inspection and NAT. Identical destinations alone prove little."
      ],
      [
        "Why keep an explicit deny?",
        "It can document a boundary and provide targeted logs. Implicit deny remains the fallback for unmatched traffic."
      ],
      [
        "Can zero hits justify deletion?",
        "Review counter resets, periodic jobs, failover paths and owner sign-off before proposing retirement."
      ],
      [
        "Would this inspect hosts on one switched VLAN?",
        "Ordinary same-subnet forwarding stays at Layer 2. Route between segments or enforce closer to the endpoints."
      ]
    ],
    "second": [
      "New client also blocked. Log policyid=0.",
      "The replacement client group omitted .6. Check actual resolved members and policy interfaces.",
      "Add only the approved host and repeat both positive and negative tests."
    ],
    "design": "Design an inter-VLAN allow matrix for ERP, printers and administration. Show how an emergency exception expires and how to prove production line isolation."
  },
  {
    "id": "ft-r-ipv6",
    "title": "Dual-stack parity • IPv6 follows a different authorization path",
    "platform": "FortiOS 7.6.6 · FortiGate lab",
    "source": "https://docs.fortinet.com/document/fortigate/7.6.6/administration-guide/240691/ipv6-mac-addresses-and-usage-in-firewall-policies",
    "why": "IPv4 and IPv6 can share policy management while using separate addresses, routes and neighbor discovery. An application may conceal a broken family by falling back to the other.",
    "flow": "Client 2001:db8:10::5 → LAN6 → FortiGate → DMZ6 → 2001:db8:20::8",
    "config": "Use /64s with gateway ::1 on each link. Create IPv6 /128 address objects. Add a scoped IPv6 HTTPS permit for these endpoints with logging. Preserve necessary ICMPv6 including neighbor discovery and Packet Too Big. Keep an equivalent IPv4 baseline at 10.10.0.5 and 10.20.0.8.",
    "verify": "show firewall address6\nshow firewall policy\nget router info6 routing-table all\ndiagnose ipv6 neighbor-cache list",
    "expected": "Both connected /64s resolve. The IPv6 request hits its permit and a second IPv6 client remains denied.",
    "fault": "Simulated • curl -4 succeeds while curl -6 fails. The simulated log shows IPv6 policyid=0 and the remote /64 is connected.",
    "diagnose": "A route is available. Verify the destination AAAA record, address family of the policy objects and the actual temporary client address before changing routing.",
    "lab": "Use a dual-stack test server with matching lab DNS. Compare curl -4 and curl -6 against the same URL. Remove the IPv6 object from the approved group in a copy, then restore and validate both families separately.",
    "rollback": "Restore test objects and DNS records. Keep per-family synthetic checks to detect hidden fallback.",
    "qa": [
      [
        "Why can an IPv6 /128 be brittle?",
        "Privacy addresses may rotate. Use stable managed identities or appropriately scoped prefixes where possible."
      ],
      [
        "Does NAT44 protect IPv6?",
        "IPv6 has independent reachability. Apply explicit filtering for inbound and outbound traffic regardless of translation."
      ],
      [
        "What if only large transfers stall?",
        "Check Packet Too Big delivery and path MTU. Successful small responses do not prove large packets can traverse."
      ],
      [
        "Why inspect neighbor state?",
        "A connected prefix can remain installed with an unresolved final neighbor. Compare solicitations and advertisements on that link."
      ]
    ]
  },
  {
    "id": "ft-r-identity",
    "title": "FSSO • Reconcile identity, LDAP group and source mapping",
    "platform": "FortiOS 7.6.6 · FortiGate lab",
    "source": "https://docs.fortinet.com/document/fortigate/7.6.6/administration-guide/576158/configuring-fsso-firewall-authentication",
    "why": "FSSO lets an existing login map to source identity. LDAP directory membership, collector filtering and FortiGate authorization are separate gates. A RADIUS Access-Accept at the access switch does not automatically populate the firewall mapping.",
    "flow": "Test directory → collector → FortiGate | 10.3.0.9 → group Engineers → 10.4.0.8:443",
    "config": "In a sandbox directory create users lab-a and lab-b. Add only lab-a to Engineers. Configure a test collector connection with trusted transport and synchronize the scoped group. Bind it to a logged application policy with an explicit logged deny below. Use distinct client addresses.",
    "verify": "show user group\ndiagnose debug authd fsso list\ndiagnose firewall auth list",
    "expected": "Client .9 maps to lab-a and an authorized group. A separate .10 session for lab-b is denied. Treat identity output as confidential.",
    "fault": "Simulated • Directory shows lab-a in Engineers. The simulated firewall mapping for .9 still names lab-b after DHCP reuse.",
    "diagnose": "Align lease times, login observations and firewall mapping age. Distinguish stale mapping from missing group enumeration. A policy edit cannot repair a wrong principal.",
    "lab": "Model a lease handoff. Compare collector records and device state before initiating new HTTPS sessions. Refresh the test identity through a supported login and verify the denied control remains denied.",
    "rollback": "Remove test accounts and scoped mappings. Restore collector filters and record only anonymized timestamps.",
    "qa": [
      [
        "Why avoid IP-only mapping on shared desktops?",
        "Multiple users can share one source simultaneously. Use a supported terminal-server identity mechanism or explicit authentication."
      ],
      [
        "Where does LDAP fit?",
        "Directory queries supply user and group information. They do not independently establish who owns a packet's source address."
      ],
      [
        "What does RADIUS success prove?",
        "It records an authentication or authorization decision for the requesting NAS. Verify how identity reaches the firewall separately."
      ],
      [
        "What is a safe collector failure test?",
        "Use a disposable mapping fixture and a new connection. Check whether unmatched clients fall into an overly broad fallback rule."
      ]
    ]
  },
  {
    "id": "ft-r-local",
    "title": "Local-in policy • Separate device services from forwarding",
    "platform": "FortiOS 7.6.0 · FortiGate lab",
    "source": "https://docs.fortinet.com/document/fortigate/7.6.0/administration-guide/363127/local-in-policy",
    "why": "Packets addressed to a firewall service use local processing. A transit rule permitting HTTPS to a server does not itself authorize management. Interface access settings, local-in policy and administrator restrictions each matter.",
    "flow": "Admin 10.5.0.7 → port3 10.5.0.1:443 → local management | same client → port4 → 10.6.0.8:443 transit",
    "config": "Use a disposable VM with an independent console and existing management HTTPS on port3. Define AdminHost /32. In local-in policy permit only this source for HTTPS on port3, followed by a scoped HTTPS deny for other sources on that interface. Preserve other required local services. Do not rely on transit implicit deny semantics.",
    "verify": "show firewall local-in-policy\nshow system interface port3\nshow firewall policy",
    "expected": "Approved source reaches the lab login page. An unapproved source cannot. Both retain their original access to the routed server.",
    "fault": "Simulated • Transit policy counts rise for server requests only. A second client still reaches the login page when the local-in deny is absent.",
    "diagnose": "Classify the destination as interface IP, VIP or routed host first. Inspect local-in order and interface service enablement from console. Verify actual administrator restrictions separately.",
    "lab": "Use .7 and .8 on the lab LAN. Compare both targets before and after the restrictive rule. Review a synthetic DoS anomaly log independently of management authorization. Do not generate excess traffic.",
    "rollback": "Restore local policy via console, validate administrative access and remove temporary lab restrictions only within the sandbox.",
    "qa": [
      [
        "Can local-in enable a disabled interface listener?",
        "No. A matching permit cannot create a management service that is not enabled."
      ],
      [
        "Why avoid a blanket local deny?",
        "It can interrupt VPN negotiation, routing peers or monitoring. Inventory every local dependency first."
      ],
      [
        "How does a DoS policy differ?",
        "It evaluates incoming anomalies against thresholds. It does not replace source-based management authorization."
      ],
      [
        "Why test the routed server too?",
        "It provides a separate control for general network health and detects accidental transit changes."
      ]
    ],
    "second": [
      "Approved source also fails. Interface allowaccess lacks HTTPS.",
      "The listener is unavailable even though policy permits it.",
      "Use console to restore the prior approved lab service list and retest both clients."
    ],
    "design": "Design a management boundary with independent console access, polling, BGP and VPN dependencies. Define a lockout recovery test."
  }
]);

window.addCases("fortinet", "Traffic classification and session lifecycle", [
  {
    "id": "ft-r-isdb",
    "title": "Internet Service Database • Prove classification before shaping",
    "platform": "FortiOS 7.6.6 · FortiGate lab",
    "source": "https://docs.fortinet.com/document/fortigate/7.6.6/administration-guide/849970/internet-services",
    "why": "An ISDB destination uses maintained endpoint and protocol information. Application inspection may recognize a service later in a session. An egress shaping decision also depends on traffic direction and the matching shaping policy.",
    "flow": "10.7.0.10 → LAN → ISDB destination → forward policy → outbound shaper → WAN",
    "config": "Offline fixture only. Use synthetic CDN 192.0.2.18. Service set Conference includes UDP/443 on this address. TLS over TCP/443 matches a separate policy. Model a shared 20 Mbit/s outbound test shaper for Conference and no reverse shaper. Do not query public endpoints.",
    "verify": "show firewall policy\nshow firewall shaping-policy\nshow firewall shaper traffic-shaper",
    "expected": "Two simultaneous eligible UDP senders share the modeled outbound ceiling. Inbound downloads and TCP fallback require separate decisions.",
    "fault": "Simulated • Calls switch to TCP/443. Simulated log records policyid=52 rather than Conference policy 51. Shaper counters stay flat.",
    "diagnose": "Check actual transport and destination against current service membership. Inspect policy order and direction before interpreting a later application label. Compare negotiated codec behavior and fallback logs.",
    "lab": "Model two 15 Mbit/s uploads, a TCP fallback and an inbound download. Record eligible bytes and explain why an application report alone cannot establish shaper use. Add an explicitly approved fallback classifier in the worksheet.",
    "rollback": "Restore the classification matrix and original bandwidth assumptions. Preserve service database version in incident records.",
    "qa": [
      [
        "Is a shared shaper a per-user guarantee?",
        "It limits a shared traffic class. Per-IP controls and scheduling require separate design."
      ],
      [
        "Why might yesterday's test differ?",
        "Service database updates and CDN endpoint changes alter classification even when local configuration is unchanged."
      ],
      [
        "Can a flow's application name establish first-packet identity?",
        "Recognition can require payload or handshake data. Compare the original network tuple and actual matched rule."
      ],
      [
        "Why consider reverse shaping?",
        "Server responses traverse the opposite direction. An upload limit alone does not establish a download limit."
      ]
    ]
  },
  {
    "id": "ft-r-session",
    "title": "Session helpers • Reconstruct DNS and negotiated service state",
    "platform": "FortiOS 7.6.6 · FortiGate lab",
    "source": "https://docs.fortinet.com/document/fortigate/7.6.6/administration-guide/143041/dns-session-helpers",
    "why": "FortiGate records original and reply directions, policy reference and timers. A session helper or application gateway can interpret protocol state beyond the port number. A configured helper entry alone does not prove a specific flow uses it.",
    "flow": "10.8.0.10:52000 → firewall → resolver 10.9.0.53:53 → reply matched to session",
    "config": "Disposable VM between Linux client and test resolver. Permit UDP and TCP DNS through a logged policy. Keep default helper settings. Use a short-lived synthetic DNS zone. Record one query, its reply and an idle interval.",
    "verify": "show system session-helper\ndiagnose sys session filter clear\ndiagnose sys session filter src 10.8.0.10\ndiagnose sys session list\ndiagnose sys session filter clear",
    "expected": "A recent UDP entry shows proto=17, policy_id and an expiry countdown. TCP retry creates separate proto=6 state. Filter clear resets the display selection only.",
    "fault": "Simulated • Small responses succeed. A simulated capture shows a truncated UDP reply followed by unanswered TCP SYN packets and a denied TCP policy log.",
    "diagnose": "A DNS application failure can arise from missing TCP permission. Check transport transition and policy separately from helper attachment. Do not disable helpers globally to correct a service definition.",
    "lab": "Compare a small query with dig +tcp @10.9.0.53 lab.example. In a policy copy omit TCP and reproduce the distinct denial. Restore both transports. Record when idle state disappears and compare a new query with the original tuple.",
    "rollback": "Reset diagnostic filters and restore the prior scoped policy. Leave unrelated sessions intact.",
    "qa": [
      [
        "How does an ALG affect negotiated protocols?",
        "It can interpret embedded addresses or create expectations for related traffic. Validate protocol support and whether encryption hides negotiation."
      ],
      [
        "Why might a policy edit appear ineffective?",
        "Existing state may be retained or reevaluated depending on settings. Use a fresh tuple and inspect its actual policy reference."
      ],
      [
        "Does an empty session table prove no packet arrived?",
        "A short-lived session may have aged out or traffic may have been denied before state creation. Correlate timestamps and logs."
      ],
      [
        "Why avoid clearing all sessions?",
        "It disrupts unrelated users and erases evidence. A new controlled connection usually tests the intended policy safely."
      ]
    ]
  }
]);

window.addCases("fortinet", "Translation design and migration", [
  {
    "id": "ft-r-pool",
    "title": "SNAT pools • Size translated ports for concurrent clients",
    "platform": "FortiOS 7.6.0 · FortiGate lab",
    "source": "https://docs.fortinet.com/document/fortigate/7.6.0/new-features/769882/custom-port-ranges-for-pba-and-fpr-ip-pools",
    "why": "Overload multiplexes clients using translated tuples. One-to-one mapping reserves address identity rather than concentrating many hosts onto one address. Fixed port range pools partition port space according to configured source and translated ranges. Capacity depends on traffic distribution.",
    "flow": "10.11.0.10–.13 → port2 → policy SNAT → 192.0.2.50 → 192.0.2.80:443",
    "config": "In a policy NAT lab reserve an unused on-link pool address. Create the pool below. Select it on the existing client-to-test-server HTTPS permit with NAT and dynamic IP pool enabled.\nconfig firewall ippool\n edit \"lab-overload\"\n  set type overload\n  set startip 192.0.2.50\n  set endip 192.0.2.50\n next\nend",
    "verify": "show firewall ippool\nshow firewall policy\ndiagnose sys session filter src 10.11.0.10\ndiagnose sys session list\ndiagnose sys session filter clear",
    "expected": "Server logs show .50 for both .10 and .11. Distinguish their connections by translated source port and timestamp.",
    "fault": "Simulated • Synthetic fixed-range allocation provides 64 ports per host to the same remote tuple. One client needs 80 concurrent connections while other partitions remain idle.",
    "diagnose": "Separate per-client partition pressure from global exhaustion. Inspect translated tuples and new session failure timing. Confirm return delivery to the pool before attributing failures to allocation.",
    "lab": "Test two HTTPS clients on isolated /24 LANs via local .1. Then model 256 usable ports partitioned across four hosts. Compare 80/20/20/20 demand to shared overload and dedicated address mapping. Use arithmetic only for saturation.",
    "rollback": "Restore interface NAT before removing the unused pool. Verify the server observes the original address.",
    "qa": [
      [
        "Why avoid assuming 65,535 usable ports?",
        "Allocation rules, reserved ports, transport, destination reuse and platform behavior affect usable capacity."
      ],
      [
        "When choose one-to-one?",
        "A partner may require a stable translated address per host. Budget enough addresses and define inbound authorization independently."
      ],
      [
        "How would you attribute a shared translation?",
        "Correlate time, protocol, destination and translated address plus port with original session logs. IP alone is ambiguous."
      ],
      [
        "Why does an on-link pool need upstream validation?",
        "The neighbor must deliver replies to the translating firewall. Inspect ARP ownership or upstream routing before troubleshooting applications."
      ]
    ]
  },
  {
    "id": "ft-r-reflect",
    "title": "Hairpin VIP • Preserve symmetric return for an internal publisher",
    "platform": "FortiOS 7.6.6 · FortiGate lab",
    "source": "https://docs.fortinet.com/document/fortigate/7.6.6/administration-guide/736522/hairpin-nat",
    "why": "When an internal client uses a published address pointing to a server on the same subnet, the server can reply directly. The firewall then cannot reverse the destination translation. Reflection with source translation forces the response back through session state.",
    "flow": "10.12.0.11 → 198.51.100.40:8443 → DNAT 10.12.0.20:443 + SNAT 10.12.0.1 → server",
    "config": "On an isolated single-LAN lab in policy NAT mode, create an ingress-compatible TCP VIP mapping .40:8443 to .20:443. Place it in a test VIP group scoped to compatible interfaces. Permit only the lab client to the mapped HTTPS service on LAN→LAN. Enable source NAT to the outgoing interface for this test.",
    "verify": "show firewall vip\nshow firewall vipgrp\nshow firewall policy\ndiagnose sys session filter src 10.12.0.11\ndiagnose sys session list\ndiagnose sys session filter clear",
    "expected": "The server sees 10.12.0.1. The client sees replies from the published address and port. The session contains both original and translated endpoints.",
    "fault": "Simulated • With source NAT omitted, the client's trace receives an unexpected direct reply from .20:443 instead of .40:8443.",
    "diagnose": "Check whether the VIP is eligible on LAN ingress, inspect post-translation route and compare server route to client. A connected return subnet explains why the gateway misses the reply.",
    "lab": "Use a lab TLS listener on .20 with the published DNS name. Compare direct access, a reflected connection and split DNS. Record client attribution and required certificate names. Check that a second client remains blocked by the firewall on the reflected path.",
    "rollback": "Restore DNS and remove temporary policy references before deleting the test VIP group and VIP.",
    "qa": [
      [
        "Why can external publishing work while internal access fails?",
        "External replies normally require the gateway. Same-subnet clients can receive a direct response that bypasses reverse translation."
      ],
      [
        "Does split DNS always replace reflection?",
        "It can eliminate translation, but callers using a fixed external port may still need port mapping. Direct paths also change enforcement."
      ],
      [
        "How does PAN-OS compare?",
        "The security rule typically uses original addresses and post-NAT zones. Recalculate both zones before translating a FortiGate VIP rule."
      ],
      [
        "How does Cisco Secure Firewall compare?",
        "For inbound static translation, review access control against the real server address and translated service context. Verify with a release-specific packet trace rather than copying the VIP object."
      ]
    ],
    "second": [
      "No translation occurs. The VIP is bound only to WAN.",
      "The internal packet cannot match the configured external interface.",
      "Create a narrowly scoped internal mapping in the lab and repeat the negative control."
    ],
    "design": "Compare split DNS and reflection for an application with immutable external ports. Include client attribution, certificate trust and same-subnet access controls."
  },
  {
    "id": "ft-r-overlap",
    "title": "Overlapping IPsec sites • Model double translation",
    "platform": "FortiOS 7.6.5 · FortiGate lab",
    "source": "https://docs.fortinet.com/document/fortigate/7.6.5/administration-guide/426761",
    "why": "Both branches use 10.20.0.0/24. Traffic addressed directly to the other site's real subnet would be treated as local. Distinct alias ranges create unambiguous routing and session identities across the encrypted path.",
    "flow": "A .10 → B alias 172.22.0.20 | tunnel 172.21.0.10 → 172.22.0.20 | B .20",
    "config": "Use a worksheet with route-based IPsec. Represent A as 172.21.0.0/24 and B as 172.22.0.0/24. Route only the remote alias via each tunnel. Model deterministic one-to-one source mappings on outbound paths and matching destination VIP ranges on inbound paths. Match translated tunnel traffic in selectors. Limit test permits to HTTPS.",
    "verify": "show firewall ippool\nshow firewall vip\nshow vpn ipsec phase2-interface\nget router info routing-table details 172.22.0.20\ndiagnose vpn tunnel list",
    "expected": "B sees 172.21.0.10 connecting to 10.20.0.20. The reply returns to A's alias and existing session state reconstructs the original client view.",
    "fault": "Simulated • A DNS record returns 10.20.0.20. Client ARP repeats locally while IPsec byte counters remain unchanged.",
    "diagnose": "The client never sends the connection to its gateway. Validate split DNS, host routing, remote alias route, translation and selectors in that order. Compare reply tuples on both sides.",
    "lab": "Trace A-initiated HTTPS and then a separately authorized B-initiated connection. Draw source and destination at each LAN and the tunnel. Replace a selector with the real overlapping subnet and predict where forwarding breaks.",
    "rollback": "Restore alias DNS, selectors and route mappings as a coordinated set. Keep aliases reserved until caches and sessions expire.",
    "qa": [
      [
        "Why reserve equal-sized alias blocks?",
        "Preserving host offsets simplifies deterministic translation and operator tracing. Validate range boundaries and unused addresses explicitly."
      ],
      [
        "Is reverse initiation automatic?",
        "Replies to an existing session use state. A new connection in the opposite direction needs its own mapping and permission."
      ],
      [
        "Why avoid ordinary Internet overload here?",
        "It hides per-host identity and may select an address outside the peer selectors. Use the agreed translation contract."
      ],
      [
        "When would you renumber?",
        "Persistent overlap complicates monitoring, DNS and incident correlation. Compare a staged renumber with the long-term cost of maintaining aliases."
      ]
    ],
    "second": [
      "Tunnel counters increase but B cannot reply. Route to 172.21.0.0/24 uses WAN.",
      "B lacks a specific route to A's alias.",
      "Restore the tunnel route and verify return translation with a fresh connection."
    ],
    "design": "Develop a merger design for three sites using the same real /24. Allocate aliases, define name resolution and outline a staged retirement plan."
  },
  {
    "id": "ft-r-exempt",
    "title": "Central NAT • Preserve VPN identity across dual Internet exits",
    "platform": "FortiOS 7.6.1 · FortiGate lab",
    "source": "https://docs.fortinet.com/document/fortigate/7.6.1/administration-guide/421028/central-snat",
    "why": "In central NAT mode policy permission and source translation are separate. A broad source map can translate private destinations when the forwarded interface and address conditions match. SD-WAN path changes can also alter the source address seen upstream.",
    "flow": "10.21.0.8 → route selection → VPN unchanged | WAN-A .10 or WAN-B .20 translated",
    "config": "Worksheet for a central NAT VDOM. Model a specific no-SNAT decision for 10.21.0.0/24 to 10.22.0.0/24 via VPN above Internet mappings. Scope Internet maps to eligible egress paths. Use distinct provider-routed pools 192.0.2.10 and 198.51.100.20 where supported. Verify actual zone/member matching on the target build.",
    "verify": "show firewall central-snat-map\nshow firewall ippool\nget router info routing-table details 10.22.0.8\ndiagnose sys session filter src 10.21.0.8\ndiagnose sys session list\ndiagnose sys session filter clear",
    "expected": "Remote VPN service sees the real client. Fresh Internet connections use an address valid on the selected provider. Existing TCP sessions may need replacement after address changes.",
    "fault": "Simulated • Remote application logs 192.0.2.10 for a private client after migration. A broad earlier map includes the tunnel egress.",
    "diagnose": "Identify selected path first, then evaluate maps top-down against the actual tuple. Check that ordinary policy NAT settings are not being mistaken for central controls.",
    "lab": "Model private traffic, Internet on A and Internet on B. Add an overly broad first match, record both wrong and correct identities and check return routing. Require both external addresses in the partner acceptance plan.",
    "rollback": "Restore original ordered maps and confirm all three fresh flows. Never toggle VDOM NAT mode merely to repair one match.",
    "qa": [
      [
        "Does no-SNAT permit traffic?",
        "No. A forward policy still has to authorize the session and both sides need routes."
      ],
      [
        "Why avoid using A's pool through B?",
        "The alternate provider may reject the source or return traffic may arrive at A. Validate address ownership and routing."
      ],
      [
        "Can a session survive a new public address?",
        "Ordinary TCP peers identify the existing connection by tuple. Changing that identity usually requires a new connection."
      ],
      [
        "How would you investigate an apparent exemption failure?",
        "Check whether the packet used the intended tunnel at all. A missing route can send it into a valid Internet translation rule."
      ]
    ]
  }
]);

window.addCases("fortinet", "Route selection and dynamic adjacencies", [
  {
    "id": "ft-r-ecmp",
    "title": "Dual ISP • Resolve distance, priority and ECMP",
    "platform": "FortiOS 7.6.0 · FortiGate lab",
    "source": "https://docs.fortinet.com/document/fortigate/7.6.0/administration-guide/25967/equal-cost-multi-path",
    "why": "Longest matching prefix governs forwarding. Among equivalent static prefixes, lower administrative distance wins and lower numeric priority is preferred at equal distance. Eligible equal paths can share sessions according to the configured algorithm. Carrier state alone cannot establish Internet health.",
    "flow": "10.30.0.10 → FortiGate → port1 192.0.2.1 or port2 198.51.100.1 → test service",
    "config": "Two isolated upstream routers, FortiGate .2 on each /30, independent test management. No learned defaults or SD-WAN.\nconfig router static\n edit 101\n  set gateway 192.0.2.1\n  set device port1\n  set distance 10\n  set priority 5\n next\n edit 102\n  set gateway 198.51.100.1\n  set device port2\n  set distance 10\n  set priority 10\n next\nend",
    "verify": "show router static\nget router info routing-table all\nget router info routing-table details 203.0.113.8",
    "expected": "A is preferred with 5 versus 10. Equalizing priority permits ECMP when both next hops qualify. A more-specific /32 via B overrides either default for that host.",
    "fault": "Simulated • A's downstream path fails but port1 remains up. The routing lookup still selects A and the test request times out.",
    "diagnose": "Separate local link, next-hop reachability and end-to-end availability. Compare both downstream routers and choose a monitored destination representative of the service.",
    "lab": "Configure both sandbox routers to reach the same test loopback. Compare baseline, equal priority and loss beyond A. Test several independent sources to expose hashing. Design health withdrawal and recovery hold timers.",
    "rollback": "Restore the isolated routing snapshot via management console. Validate both original defaults and remove test loopbacks.",
    "qa": [
      [
        "Why is one speed test insufficient?",
        "A single session may remain pinned to one path. Sample varied sources and compare session assignment with actual link throughput."
      ],
      [
        "Can high distance make a /32 lose to a default?",
        "If installed, the more specific route wins that lookup. Distance arbitrates alternative routes for the same prefix."
      ],
      [
        "When is active/standby preferable?",
        "Predictable egress identity or asymmetric provider constraints may outweigh combined bandwidth. Measure whether one circuit covers peak load."
      ],
      [
        "Why probe more than one target?",
        "One target can fail independently of the path. Define a quorum and recovery threshold to avoid unnecessary switching."
      ]
    ],
    "second": [
      "Both paths installed but all flows leave A. Only one source was tested.",
      "Source-based distribution may select one path for all that client's traffic.",
      "Check the configured ECMP algorithm and vary the relevant keys in the lab."
    ],
    "design": "Size two ISP links for 600 Mbit/s peak, where one circuit carries only 400 Mbit/s. Define degraded service priorities, NAT identities and failback criteria."
  },
  {
    "id": "ft-r-pbr",
    "title": "Policy routing • Restore return-path validity",
    "platform": "FortiOS 7.6.1 · FortiGate lab",
    "source": "https://docs.fortinet.com/document/fortigate/7.6.1/administration-guide/144044/policy-routes",
    "why": "A matching policy route can steer new transit sessions independently of the normal best destination route. Egress and gateway still need valid reachability. Reverse path checks evaluate the received source. Sending return traffic through another firewall can break session state even with complete reachability.",
    "flow": "10.31.0.8 → port3 → policy TCP/443 → port2 198.51.100.1 | normal default port1",
    "config": "Assume reachable test gateway on port2 and policies permitting the test tuple. Use only a dedicated isolated interface.\nconfig router policy\n edit 31\n  set input-device port3\n  set src 10.31.0.8/255.255.255.255\n  set dst 203.0.113.8/255.255.255.255\n  set protocol 6\n  set start-port 443\n  set end-port 443\n  set output-device port2\n  set gateway 198.51.100.1\n next\nend",
    "verify": "show router policy\ndiagnose firewall proute list\nget router info routing-table details 198.51.100.1\nget router info routing-table details 10.31.0.8",
    "expected": "HTTPS from .8 matches the steering policy. HTTP and another source follow normal lookup. All require matching forward policies for the selected egress.",
    "fault": "Simulated • Routing table shows port1 but a new HTTPS session leaves port2. A separate response arrives on port1 with no valid source route there.",
    "diagnose": "Inspect policy-route order and actual session egress. For returning packets verify source reachability on ingress and whether the same stateful node sees the reply. Strict RPF and feasible-path checks can differ.",
    "lab": "Compare three test tuples. Remove the test gateway's reachable path in a worksheet and assess fallback. Model strict checking where the best source route uses another port. Correct advertisement or steering instead of relaxing source validation.",
    "rollback": "Remove only the dedicated test policy route and confirm normal forwarding using fresh sessions. Restore saved routing state.",
    "qa": [
      [
        "Can a policy route authorize a denied service?",
        "It selects a forwarding path. The resulting interface pair must still match an allow policy."
      ],
      [
        "Why might ICMP contradict the application path?",
        "This rule selects TCP and a destination port. ICMP cannot reproduce that classification."
      ],
      [
        "What does feasible-path checking require?",
        "An eligible source route through ingress may suffice even when another route is preferred. Verify installed alternatives and actual strictness settings."
      ],
      [
        "How would you avoid steering private traffic?",
        "Scope destinations and establish explicit exceptions before general Internet steering. Test protected prefixes independently."
      ]
    ]
  },
  {
    "id": "ft-r-ospf",
    "title": "OSPF over IPsec • Separate neighbor formation from failure detection",
    "platform": "FortiOS 7.6.6 · FortiGate lab",
    "source": "https://docs.fortinet.com/document/fortigate/7.6.6/administration-guide/771813/bfd",
    "why": "An established VPN is transport for OSPF. Area, network type, authentication and hello parameters still determine adjacency. BFD can accelerate detection of a broken forwarding path if supported and correctly associated, but cannot repair an authentication mismatch.",
    "flow": "Branch 10.32.0.0/24 → numbered tunnel 172.31.32.1/30 ↔ .2 → hub 10.33.0.0/24",
    "config": "On two isolated FortiGate VMs use an existing numbered route-based tunnel with selectors carrying routing traffic. Configure point-to-point OSPF on both tunnel interfaces, area 0, distinct router IDs, matching supported authentication mode and key ID. Advertise LANs passively. Add BFD only after confirming platform and tunnel support.",
    "verify": "show router ospf\nget router info ospf neighbor\nget router info ospf interface\nget router info routing-table ospf",
    "expected": "Both peers report Full and the remote LAN appears as an OSPF route. Healthy BFD is separate evidence when enabled.",
    "fault": "Simulated • Tunnel bytes increase. OSPF neighbor list stays empty after a key rotation. Synthetic configuration shows key ID 7 at branch and 8 at hub with no common active key.",
    "diagnose": "Check tunnel reachability and OSPF packet delivery, compare areas and authentication metadata without printing secrets. If database exchange starts, examine MTU and interface type instead.",
    "lab": "Use an offline timeline for the key mismatch. Restore a common authorized lab key. Compare detection using a 40-second dead interval versus a modeled negotiated BFD interval of 300 ms with multiplier 3. Measure route replacement separately.",
    "rollback": "Restore known-good peer settings on both ends. Confirm stable Full state and both LANs before retaining any timer change.",
    "qa": [
      [
        "Is 900 ms the whole outage?",
        "It is a simplified detection estimate under symmetric negotiated timers. Protocol notification, SPF, forwarding updates and application recovery add delay."
      ],
      [
        "Why use passive LANs?",
        "They advertise connected reachability without forming unnecessary adjacencies toward endpoints."
      ],
      [
        "What if tunnel pings work but hellos never arrive?",
        "Inspect protocol 89 delivery, multicast handling, local controls and selectors. Unicast ICMP success alone proves none of those."
      ],
      [
        "Why avoid aggressive timers on Internet VPNs?",
        "Jitter or CPU contention can trigger false failure declarations. Use observed loss distributions and test recovery hysteresis."
      ]
    ],
    "second": [
      "Peer reaches ExStart repeatedly. Tunnel MTUs show 1400 and 1500.",
      "Database descriptions can expose incompatible advertised interface MTUs.",
      "Align effective tunnel MTU and verify database exchange and large payloads independently."
    ]
  }
]);

window.addCases("fortinet", "Route propagation and isolation", [
  {
    "id": "ft-r-bgp",
    "title": "BGP • Bound redistribution and resolve next hops",
    "platform": "FortiOS 7.6.2 · FortiGate lab",
    "source": "https://docs.fortinet.com/document/fortigate/7.6.2/administration-guide/3583/prefix-lists",
    "why": "An eBGP border can advertise a route internally with an external next hop that internal routers cannot resolve. Route acceptance, BGP best-path selection, installation and redistribution are separate decisions. Explicit prefix ownership limits accidental transit.",
    "flow": "Provider AS65201 → FortiGate AS65200 → iBGP branch → OSPF edge",
    "config": "Model provider 192.0.2.1/30 and border .2. Use iBGP loopbacks 10.34.0.1 and .2 reachable through OSPF. Permit only 203.0.113.0/24 inbound with expected AS path. Tag accepted routes 65200:34 in a route map. Export only a locally owned 10.34.8.0/22 lab summary. Exclude imported routes from re-export.",
    "verify": "show router prefix-list\nshow router route-map\nget router info bgp summary\nget router info bgp network\nget router info routing-table details 192.0.2.1",
    "expected": "The border installs the accepted /24. Internal installation requires a reachable BGP next hop. The provider should receive only the approved aggregate.",
    "fault": "Simulated • iBGP is Established and the branch sees the /24 with next hop 192.0.2.1. No branch IGP route covers that next hop.",
    "diagnose": "Check next-hop recursion before changing preferences. Model next-hop-self on the border or deliberate IGP transport reachability. Verify that every recursive lookup terminates at a usable adjacency.",
    "lab": "Compare candidates with equal weight but local preference 150 and 100. Remove the preferred path's resolution and identify eligible paths. Test accidental /25s and a locally redistributed prefix against the export allowlist. Add a high-distance blackhole for unused addresses inside the lab aggregate and check valid component routes still win.",
    "rollback": "Restore prior advertisements, remove the test aggregate and verify no orphan discard route remains. Keep explicit export tests in change review.",
    "qa": [
      [
        "Why combine prefix and AS-path filtering?",
        "The prefix constrains destinations and the AS path constrains provenance. Neither alone establishes the full contract."
      ],
      [
        "Does a community stop redistribution?",
        "Only policy interpreting the tag changes behavior. Preserve a matching external route tag when crossing into OSPF if needed."
      ],
      [
        "Can an aggregate blackhole hide an outage?",
        "Yes. Continued summary advertisement may attract traffic after components disappear. Define withdrawal criteria and monitor each component."
      ],
      [
        "Will iBGP relay every learned route to another iBGP peer?",
        "Ordinary iBGP split horizon prevents that. Use a full mesh or a deliberate reflection design and verify next-hop visibility."
      ]
    ],
    "second": [
      "Provider reports an unexpected branch /24. Export policy accepts all redistributed routes.",
      "An overly broad redistribution rule bypassed the intended ownership boundary.",
      "Constrain origination and outbound policy separately. Confirm withdrawal and compare advertised prefixes against the signed inventory."
    ],
    "design": "Design two BGP exits with deterministic egress, scoped inbound influence, next-hop reachability and a test proving no learned provider route is exported to its competitor."
  },
  {
    "id": "ft-r-vrf",
    "title": "VRF boundaries • Audit a shared-service route leak",
    "platform": "FortiOS 7.6.6 · FortiGate lab",
    "source": "https://docs.fortinet.com/document/fortigate/7.6.6/administration-guide/752950/implementing-vrf",
    "why": "A VRF isolates routing lookups within a VDOM. A VDOM also separates policy and administration. Route leaking must provide an explicit return path while avoiding unintended transit between customers. Overlapping prefixes can make a single shared return table ambiguous.",
    "flow": "Tenant VRF 10 → approved handoff → Services VRF 20 | guest VRF 30 isolated",
    "config": "Worksheet: assign port2 to VRF 10 with 10.35.1.1/24, port3 to VRF 20 with 10.35.2.1/24 and port4 to VRF 30 with 10.35.3.1/24. Use a supported inter-VRF mechanism to expose only DNS 10.35.2.53/32 to VRF 10. Provide return reachability for the authorized tenant and permit DNS only.",
    "verify": "show system interface\nget router info routing-table all\nshow firewall policy\nshow router bgp",
    "expected": "VRF 10 resolves only the approved service outside its local network in this model. VRF 20 has return reachability. VRF 30 receives no shared route.",
    "fault": "Simulated • Guest lookup unexpectedly includes 10.35.2.0/24. The export map used a broad prefix match and guest subscribed to the same import policy.",
    "diagnose": "Compare VRF IDs, imported prefixes, less-specific defaults and shared policy references. A denied firewall log can conceal a routing isolation defect. Validate both controls independently.",
    "lab": "Build a nine-cell source/destination matrix. Model the unwanted import and then remove it. Compare allowed DNS, denied HTTPS and unreachable guest service. Redraw as separate VDOMs with a numbered inter-VDOM link and independent policy checks on each side.",
    "rollback": "Restore approved selectors and verify route withdrawal in every affected table. Recheck DNS return lookup and denied guest access.",
    "qa": [
      [
        "When choose a separate VDOM?",
        "When operators require distinct administrative or policy contexts. Separate routing tables alone do not provide equivalent delegation."
      ],
      [
        "Why avoid leaking a whole service subnet?",
        "It grants reachability to present and future addresses. Use the smallest stable set and explicit service policies."
      ],
      [
        "How do overlapping clients affect shared DNS?",
        "Identical client addresses can collide in a shared return table. Preserve separate contexts or apply deliberate source translation."
      ],
      [
        "Why inspect defaults during negative tests?",
        "An absent specific route may still resolve through a default. Check actual forwarding and enforcement instead of counting imported routes."
      ]
    ]
  },
  {
    "id": "ft-r-pim",
    "title": "Multicast • Trace receiver joins and source RPF",
    "platform": "FortiOS 7.6.6 · FortiGate lab",
    "source": "https://docs.fortinet.com/document/fortigate/7.6.6/administration-guide/896987/multicast-routing-and-pim-support",
    "why": "An IGMP membership report signals interest on a receiver LAN. PIM builds routed distribution state. The router checks the expected upstream interface toward the source for source-specific state, or toward the RP on the shared tree. A unicast path change can invalidate this expectation.",
    "flow": "Source 10.36.1.10 → upstream A/B → FortiGate → receiver 10.36.2.20 joins 239.36.0.1",
    "config": "Use an isolated PIM sparse-mode worksheet with RP 10.36.0.1 and one receiver LAN. Enable supported multicast routing, PIM on participating routed links and IGMP toward receivers. Scope multicast policy to source, group and UDP/5000. Assume the tree has switched to source-specific forwarding state.",
    "verify": "show router multicast\nshow firewall multicast-policy\nget router info routing-table details 10.36.1.10",
    "expected": "Receiver membership should create downstream interest. The modeled (10.36.1.10,239.36.0.1) state expects upstream A and a receiver-facing outgoing interface.",
    "fault": "Simulated • Receiver reports remain present. After unicast failover the source route points to B, but multicast data still arrives on A.",
    "diagnose": "Distinguish source-tree from shared-tree state, inspect the actual multicast RPF choice and compare data ingress. Check RP reachability, neighbors, forwarding policy and downstream membership separately. A configured multicast route may override ordinary unicast expectations.",
    "lab": "Draw the join path and opposing data direction. Replay the upstream mismatch, then align source routing and tree selection. Compare this with a missing IGMP report where downstream interest expires. Validate delivery once per intended receiver and no delivery to an unrelated VLAN.",
    "rollback": "Restore initial routing preferences and memberships. Remove test joins and check that stale state ages out without changing unrelated multicast groups.",
    "qa": [
      [
        "Why does ordinary ping fail to validate multicast?",
        "It tests unicast reachability, not joins, replication, multicast policy or the expected incoming interface."
      ],
      [
        "Does IGMP snooping replace PIM?",
        "Snooping constrains Layer 2 replication. PIM signals multicast distribution across routed boundaries."
      ],
      [
        "Why can failover break only one group?",
        "Groups may use different RPs or sources. Compare actual tree state and the affected source's route rather than the receiver VLAN alone."
      ],
      [
        "What evidence suggests a sender-side issue?",
        "If the source segment has no group traffic despite healthy downstream state, inspect source binding, destination group and packet TTL before changing routing."
      ]
    ]
  }
]);

