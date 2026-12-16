window.addCases("fortinet", "Translation and tenant boundaries", [
  {
    "id": "forti-central-snat",
    "title": "Central SNAT and source identity",
    "platform": "FortiOS 7.6.1 • Central NAT enabled",
    "source": "https://docs.fortinet.com/document/fortigate/7.6.1/administration-guide/421028/central-snat",
    "why": "A partner may allowlist one IP. An accepted connection can still arrive under the wrong identity. Central SNAT evaluates maps in order independently of firewall permission.",
    "flow": "10.1.0.10 → port2 → accept policy → first matching central map → port1 → 192.0.2.20",
    "config": "In a lab already using central NAT, define host objects for client and partner. Reserve an unused on-link pool address 192.0.2.50 and configure an overload pool. Permit HTTP between the hosts. Place a port2 to port1 central SNAT entry matching both objects and using this pool above general interface translation.",
    "verify": "show firewall central-snat-map\nshow firewall ippool\nshow firewall policy",
    "expected": "Partner HTTP log records 192.0.2.50 for a fresh request. The policy hit alone cannot establish that.",
    "fault": "Moving general translation first changes the logged client to the outbound interface IP.",
    "diagnose": "Confirm correct egress, walk maps in order and compare the server log for a new TCP connection. If SYN arrives but replies fail, inspect ARP resolution for the pool.",
    "lab": "FortiGate VM between two Linux /24 LANs with local .1 gateways. Bind a lab web listener on partner TCP/80. Compare curl http://192.0.2.20/ before and after the reorder.",
    "rollback": "Restore map order and verify a fresh session. Restore VM snapshot without changing NAT mode.",
    "qa": [
      [
        "Why avoid switching NAT mode during triage?",
        "That changes how unrelated policies obtain translation. Isolate the tuple and correct the matching entry within the existing mode."
      ]
    ]
  },
  {
    "id": "forti-vip-publish",
    "title": "VIP port forwarding and server return paths",
    "platform": "FortiOS 7.6.6 • policy NAT mode",
    "source": "https://docs.fortinet.com/document/fortigate/7.6.6/administration-guide/443514/configuring-vips",
    "why": "Port forwarding lets a shared outside address represent a specific internal service. Preserving the client address requires the server reply to traverse the same translator.",
    "flow": "192.0.2.8 → 192.0.2.50:8443 → VIP → 10.1.0.20:443",
    "config": "Create a static VIP on port1 with external IP 192.0.2.50, mapped IP 10.1.0.20 and TCP forwarding 8443 to 443. Reference the VIP as destination of a port1 to port2 allow rule for the test client and HTTPS. Leave source NAT off. Enable logging.",
    "verify": "show firewall vip\nshow firewall policy\nget router info routing-table details 10.1.0.20",
    "expected": "VIP fields show extport 8443, mappedport 443. Server sees client 192.0.2.8 on TCP/443.",
    "fault": "A second server gateway receives replies. Inbound policy counts rise while the client times out.",
    "diagnose": "Confirm VIP address resolution, compare both SYN destination ports and run ip route get 192.0.2.8 on Linux. Check the responding gateway MAC.",
    "lab": "Two /24 networks via local .1 on FortiGate VM. Serve test TLS with a lab CA and VIP IP SAN. Run curl --cacert ca.pem https://192.0.2.50:8443/ then misdirect the server host route through an isolated second gateway.",
    "rollback": "Restore the host route and retest. Remove the lab policy before removing its referenced VIP.",
    "qa": [
      [
        "Would source translation fix the design?",
        "It can steer replies to the firewall but conceals client identity at the server. Prefer correct return routing when attribution matters."
      ]
    ]
  },
  {
    "id": "forti-vdom-path",
    "title": "Inter-VDOM service handoff",
    "platform": "FortiOS 7.6.2 • multi-VDOM entitlement",
    "source": "https://docs.fortinet.com/document/fortigate/7.6.2/administration-guide/597696/vdom-overview",
    "why": "Shared hardware can host separate forwarding tables and policy decisions. A tenant operator may see only the successful first leg.",
    "flow": "10.2.0.5 → tenant → 192.0.2.1/30 ↔ 192.0.2.2/30 → services → 10.3.0.5",
    "config": "On an existing two-VDOM lab create a numbered inter-VDOM link from global scope. Assign .1 to tenant and .2 to services. Add routes for each remote /24 via the opposite link IP. Permit client to server ICMP in both traversed VDOMs with logging and no NAT.",
    "verify": "get router info routing-table all\nshow firewall policy",
    "expected": "In each VDOM the opposite LAN resolves over the link. Both policies record the same client IP.",
    "fault": "Services has no return route. Source validation can discard the initial request before a policy hit.",
    "diagnose": "Inspect routing in each context and verify reachability back to the original source on ingress. Compare both sets of logs with a shared timestamp.",
    "lab": "Use Linux endpoints with local .1 LAN gateways and no default route on either firewall context. Run ping -c 3 10.3.0.5 before and after withdrawing only the services route to tenant.",
    "rollback": "Reinstall the reverse route, verify replies and restore both contexts together from the lab snapshot.",
    "qa": [
      [
        "Why coordinate evidence across teams?",
        "The tenant sees its own policy decision. Only the services operator can verify the next ingress and reverse lookup in that context."
      ]
    ]
  }
]);

window.addCases("juniper", "Core transport and label distribution", [
  {
    "id": "jn-isis-net",
    "title": "IS-IS identity and adjacency scope",
    "platform": "Junos OS • MX/vMX with IS-IS support, confirm target release",
    "source": "https://www.juniper.net/documentation/us/en/software/junos/is-is/topics/concept/isis-configuring-understanding.html",
    "why": "IS-IS forms adjacencies directly over the link layer. Working IPv4 addresses do not demonstrate ISO protocol readiness. A NET encodes area, system ID and selector.",
    "flow": "R1 49.0001.0000.0000.0001.00 ↔ Level 1 ↔ R2 49.0001.0000.0000.0002.00",
    "config": "In private configuration mode on R1, assuming IPv4 already configured:\nset interfaces lo0 unit 0 family iso address 49.0001.0000.0000.0001.00\nset interfaces ge-0/0/0 unit 0 family iso\nset protocols isis level 2 disable\nset protocols isis interface ge-0/0/0.0\nset protocols isis interface lo0.0 passive\ncommit confirmed 5",
    "verify": "show isis adjacency\nshow isis database\nshow route protocol isis",
    "expected": "One Up L1 adjacency and a remote loopback learned via IS-IS after both peers commit.",
    "fault": "Changing only the second peer's area breaks this single-level design even while directly connected pings work.",
    "diagnose": "Compare areas, system ID uniqueness, enabled levels and family iso. Check whether a Level 2 adjacency could mask the mismatch on a dual-level network.",
    "lab": "Two vMX instances on 192.0.2.1/30 and .2 with loopbacks 10.1.1.1/32 and .2. Mirror the snippet with R2 NET. Confirm working commits on both. Replace R2 NET with area 49.0002 under another timed commit.",
    "rollback": "Let the faulty change expire. Check adjacency and both loopbacks before restoring VM snapshots.",
    "qa": [
      [
        "Why mark loopback passive?",
        "It contributes reachability without requiring an adjacency on a logical endpoint. The transport link must still exchange hellos."
      ]
    ]
  },
  {
    "id": "jn-ldp-path",
    "title": "LDP transport reachability versus discovery",
    "platform": "Junos OS • MPLS-capable MX/vMX, release-specific support required",
    "source": "https://www.juniper.net/documentation/en_US/day-one-books/MPLS_UR.pdf#page=17",
    "why": "Link discovery can succeed while the TCP session between transport addresses fails. Distinguish an IGP route from a usable label path before troubleshooting VPN policy.",
    "flow": "PE1 → P → PE2 loopback 10.2.0.3/32",
    "config": "On each core-facing interface with working IPv4 IGP, adapt the port name:\nset interfaces ge-0/0/0 unit 0 family mpls\nset protocols mpls interface ge-0/0/0.0\nset protocols ldp interface ge-0/0/0.0\nset protocols ldp interface lo0.0\ncommit confirmed 5",
    "verify": "show ldp neighbor\nshow ldp session\nshow route table inet.3\nshow route table mpls.0",
    "expected": "PE1 sees the adjacent P session Operational and a labeled route to PE2 in inet.3. The penultimate hop may pop the label.",
    "fault": "Withdraw PE2 loopback from IGP while retaining its connected core link. Discovery may persist after transport reachability disappears.",
    "diagnose": "Check the transport addresses actually selected and source a ping between them. Compare session state with label bindings and remote FEC installation.",
    "lab": "Three vMX nodes with 10.2.0.1–3 /32 router IDs advertised in OSPF area 0. Use 192.0.2.0/30 and .4/30 links. Enable both P interfaces. Confirm baseline and time the loopback fault using a second confirmed commit.",
    "rollback": "Allow rollback and verify label restoration independently of IP convergence. Restore snapshots.",
    "qa": [
      [
        "Does a working IP ping prove labeled forwarding?",
        "An ordinary probe can follow inet.0. Inspect the specific FEC and outgoing operation, then test the service using the transport."
      ]
    ]
  }
]);

window.addCases("arista", "Capacity and congestion boundaries", [
  {
    "id": "eos-minlinks",
    "title": "LACP minimum capacity contracts",
    "platform": "Arista EOS • min-links capable release, check hardware constraints",
    "source": "https://www.arista.com/assets/data/pdf/user-manual/EOS-User-Manual.pdf#page=1533",
    "why": "A port channel can remain usable after losing most of its bandwidth. Enforce an explicit member threshold when the backup path has more headroom than a degraded bundle.",
    "flow": "Leaf A ⇄ 2 × Ethernet ⇄ Leaf B",
    "config": "On both isolated peers with matching member speeds and VLANs:\ninterface Ethernet1-2\n   channel-group 10 mode active\ninterface Port-Channel10\n   port-channel min-links 2",
    "verify": "show port-channel summary\nshow lacp neighbor\nshow interfaces Port-Channel10",
    "expected": "Both members bundle initially. One surviving member falls below threshold and logical service goes down.",
    "fault": "A standby link that is physically up but not selected cannot supply the expected forwarding capacity.",
    "diagnose": "Compare partner IDs, selected members, configured threshold and alternative route. Do not equate aggregate capacity with single-flow throughput.",
    "lab": "Use two vEOS nodes with VLAN 30 access hosts 10.30.0.1/24 and .2. Verify continuous ping through the bundle. Disconnect one virtual member. Compare service to a trial with threshold one on each end.",
    "rollback": "Reconnect both members before restoring threshold and baseline. Verify MAC learning and host reachability.",
    "qa": [
      [
        "When is a lower threshold better?",
        "Without an alternate path, degraded capacity may be preferable to isolation. Estimate peak demand and agree which traffic may degrade."
      ]
    ]
  },
  {
    "id": "eos-pfc-observe",
    "title": "RoCEv2 pause direction and congestion evidence",
    "platform": "EOS 4.17.2F command reference • historical syntax, verify current ASIC and EOS",
    "source": "https://www.arista.com/assets/data/docs/Manuals/EOS-4.17.2F-Manual.pdf#page=644",
    "why": "PFC pauses a traffic priority on one hop. A congested downstream receiver can propagate backpressure upstream. ECN marks give capable endpoints a separate signal to reduce sending.",
    "flow": "NIC A → leaf → NIC B • pause travels toward A",
    "config": "Use only a physically isolated PFC-capable bench with a validated hardware QoS profile. Map the storage class to priority 3 consistently on both NICs and switch, leave best effort outside that lossless class and confirm headroom with platform guidance. Start with low-rate traffic.",
    "verify": "show priority-flow-control\nshow interfaces counters errors",
    "expected": "Record operational priorities and changes in transmitted and received pause counts per interval. A zero delta at idle is normal.",
    "fault": "A pause sent by the leaf toward A is mistaken for congestion inside A. Unrelated traffic sharing priority 3 also stalls.",
    "diagnose": "Correlate direction on both ends, map priority to queue, then compare egress utilization, ECN marks and NIC retries. Pause counts alone cannot locate the original bottleneck.",
    "lab": "Two authorized RDMA hosts 10.31.0.1/24 and .2. Compare equal-duration idle and bounded application transfers. Record latency for separate best effort traffic. Use sample counters if hardware is unavailable, e.g. leaf Tx +20 and NIC Rx +20 indicate matching direction.",
    "rollback": "Stop transfers and restore saved NIC and switch profiles together. Verify pause counters stabilize.",
    "qa": [
      [
        "Can a virtual switch validate buffer headroom?",
        "A virtual lab can test classification intent. Headroom depends on real buffers, line rates, distance and reaction time, requiring hardware validation."
      ]
    ]
  }
]);

window.addCases("extreme", "Plant access forwarding", [
  {
    "id": "exos-igmp-age",
    "title": "Multicast membership expiry",
    "platform": "ExtremeXOS 32.7.1 • Switch Engine",
    "source": "https://documentation.extremenetworks.com/exos_commands_32.7.1/GUID-AC34764D-8E5F-4D8F-BC11-D851017C01EC.shtml",
    "why": "A video stream can be present at ingress while receivers lose delivery after membership state changes. A sender record is insufficient evidence of an active subscription.",
    "flow": "Sender port 1 → Video VLAN → receiver port 2 • querier port 3",
    "config": "Use a test Video VLAN with snooping enabled. Place three untagged lab ports in that VLAN. Configure an external IGMP querier on port 3 and join 239.10.10.10 UDP/5000 on port 2 using a multicast player.",
    "verify": "show igmp snooping vlan Video\nshow igmp snooping vlan Video port 2",
    "expected": "Look for the group, subscribed port and expiry timer. Distinguish sender information from listener membership.",
    "fault": "Without periodic queries the subscription may expire. Subsequent flooding or loss depends on unknown multicast behavior.",
    "diagnose": "Capture igmp on the receiving host. Compare query intervals, reports and switch timeout. Check VLAN placement before altering snooping.",
    "lab": "Use 10.40.0.1–3 /24 matching port numbers. Send low-rate lab video. Record two query cycles then stop only the lab querier and observe past expiry. Document whether traffic floods, stops or persists.",
    "rollback": "Restart the querier, rejoin and verify timer refresh. Stop the test stream.",
    "qa": [
      [
        "Why avoid disabling snooping as a permanent fix?",
        "Flooding may hide lost membership while multiplying traffic across constrained industrial ports. Restore query and report exchange first."
      ]
    ]
  },
  {
    "id": "exos-jumbo-path",
    "title": "Jumbo frame acceptance across a trunk",
    "platform": "ExtremeXOS 31.2 • legacy command reference",
    "source": "https://documentation.extremenetworks.com/exos_commands_31.2/GUID-24F46AC6-481D-4551-BC95-76417D556A68.shtml",
    "why": "A storage migration can pass small probes while full-size writes stall. The Ethernet frame includes overhead beyond the IP MTU, including tags on trunks.",
    "flow": "Host A → port 1 → switch → tagged port 2 ↔ port 2 → switch → port 1 → B",
    "config": "On both isolated standalone switches carrying only the test VLAN, check the configured maximum frame size accommodates a tagged 9000-byte IP packet. Enable jumbo support on both relevant physical ports:\nenable jumbo-frame ports 1,2",
    "verify": "show ports 1,2 information detail\nLinux A:\nip link show eth0\nping -4 -M do -s 8972 -c 3 10.41.0.2",
    "expected": "8972 bytes of data plus 8 ICMP and 20 IPv4 bytes form a 9000-byte packet with no options. Expect replies on a consistent path.",
    "fault": "A single ingress port left at standard size discards larger frames. Local MTU errors can look similar.",
    "diagnose": "Check host MTU first, compare 1472 and 8972 byte payloads, then inspect ingress errors hop by hop. Test both directions.",
    "lab": "Two Linux hosts 10.41.0.1/24 and .2 with MTU 9000. Start with jumbo support omitted on the second switch trunk, record both probe sizes, then enable and repeat.",
    "rollback": "Restore host MTUs before reverting switch snapshots. Verify ordinary traffic.",
    "qa": [
      [
        "Will TCP MSS adjustment fix the underlying fault?",
        "It can reduce TCP segment size but leaves UDP and other large frames exposed. Align the entire path or use a supported endpoint MTU."
      ]
    ]
  }
]);

