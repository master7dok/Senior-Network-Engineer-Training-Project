// Supplemental vendor workshops. All addresses and observations are synthetic.
window.addCases('services', 'Check Point • routed gateways and VPN assurance', [
  {
    "id": "cp-gaia-route",
    "title": "A more-specific route diverts a new plant subnet",
    "platform": "Check Point R82 • licensed isolated Gaia and SmartConsole",
    "source": "https://sc1.checkpoint.com/documents/R82/WebAdminGuides/EN/CP_R82_Gaia_AdminGuide/CP_R82_Gaia_AdminGuide.pdf",
    "why": "Gaia selects a forwarding next hop independently of the SmartConsole access rule. A stale host route can affect one controller while other systems in the same advertised prefix keep working.",
    "flow": "192.0.2.10 → Gaia .1 → transit 203.0.113.1/24 → routers .2 and .3 → 198.51.100.0/24",
    "config": "In Gaia Portal > Network Management > IPv4 Static Routes add 198.51.100.0/24 via 203.0.113.2. Provide the reverse route to the client. Allow only the lab ICMP pair. On a disconnected clone add 198.51.100.20/32 via .3, a transit router without the remote subnet.",
    "verify": "show route\nshow interfaces all\n# Linux guest\nip route get 198.51.100.20",
    "expected": "The /24 uses .2 while the /32 uses .3. Guest routes to both hosts still use Gaia.",
    "fault": "Only .20 fails while .21 replies. Both IPs match the same approved rule.",
    "diagnose": "Compare both destinations in Gaia, resolve the selected next hop and verify reverse routes. A client route check alone cannot reveal an intermediate forwarding decision.",
    "lab": [
      "Ping .20 and .21 before and after the host route.",
      "Record the selected gateway and access log for both. Remove the lab /32 and confirm recovery without a policy install."
    ],
    "rollback": "Remove the temporary /24 and test permission, then verify the saved route baseline.",
    "qa": [
      [
        "Could a lower metric on the /24 win here?",
        "A usable /32 wins on prefix length. Compare route preference among candidates of equal specificity."
      ],
      [
        "How do you isolate a return-path defect?",
        "Check arrival at the server and its route to the originating network. Compare the next hop with the firewall that created the session."
      ]
    ]
  },
  {
    "id": "cp-inline-layer",
    "title": "An inline layer changes where evaluation ends",
    "platform": "Check Point R82 • licensed isolated Gaia and SmartConsole",
    "source": "https://sc1.checkpoint.com/documents/R82/WebAdminGuides/EN/CP_R82_SecurityManagement_AdminGuide/CP_R82_SecurityManagement_AdminGuide.pdf",
    "why": "A parent rule can delegate a matched flow to an inline layer. A decision there can prevent evaluation of a sibling rule below the parent. Additional ordered layers still need independent review.",
    "flow": "trust → parent destination group → inline service decision → remaining ordered layers → origin",
    "config": "Create a lab access layer with a parent matching client 192.0.2.10 and service host 198.51.100.20. Apply an inline layer allowing HTTPS and ending in a logged drop. Put an HTTP allow below the parent in the outer layer. Publish and install only on the test gateway.",
    "verify": "curl -I --max-time 4 http://198.51.100.20/\ncurl -I --max-time 4 --resolve app.test:443:198.51.100.20 https://app.test/",
    "expected": "With both listeners up and trusted TLS, HTTPS returns 200. HTTP hits the inline drop and the lower outer allow remains unused.",
    "fault": "The HTTP exception was added below the parent but its hit count stays zero.",
    "diagnose": "Trace parent match and child action in Logs & Monitor. Check whether a later ordered layer also decides the flow. Verify the effective target and installed revision.",
    "lab": [
      "Draw the parent and child branches.",
      "Use the two requests from the authorized guest. On the clone narrow the parent to HTTPS and retest HTTP against the outer rule."
    ],
    "rollback": "Remove the test layer references and temporary rules in the lab package, publish and reinstall the saved policy.",
    "qa": [
      [
        "Why keep a logged cleanup in a child layer?",
        "It makes unmatched business cases observable at the point that owns them. A silent implicit decision complicates investigation."
      ],
      [
        "How do you migrate this structure?",
        "Enumerate decisions for each parent condition and preserve the child fallback. Moving all accepts above all drops can widen access."
      ]
    ]
  },
  {
    "id": "cp-vpn-domain",
    "title": "A satellite can reach one HQ subnet but not the next",
    "platform": "Check Point R82 • licensed isolated Gaia and SmartConsole",
    "source": "https://sc1.checkpoint.com/documents/R82/WebAdminGuides/EN/CP_R82_SitetoSiteVPN_AdminGuide/CP_R82_SitetoSiteVPN_AdminGuide.pdf",
    "why": "In a domain-based VPN, the encryption domain identifies protected networks behind each gateway. Network reachability, VPN membership and access authorization can disagree after a LAN extension.",
    "flow": "branch 192.0.2.0/24 → satellite → encrypted transit → center → HQ .0/25 and .128/25",
    "config": "On a working two-gateway lab community create two HQ network objects for 198.51.100.0/25 and 198.51.100.128/25. Under the HQ gateway Network Management > VPN Domain use an explicit group. Start with the lower prefix only. Keep both test hosts routable and use logged scoped access.",
    "verify": "fw stat\n# Branch Linux guest\nping -c 3 198.51.100.20\nping -c 3 198.51.100.200",
    "expected": "Only the lower destination should initially show protected traffic. Require equivalent encrypted records for both after correcting membership.",
    "fault": "The tunnel indicator is healthy but only .20 shows an encryption record.",
    "diagnose": "Compare each address with the actual domain, peer agreement and applicable VPN column. Verify post-change log actions on both ends. Block any unintended cleartext fallback in the bench.",
    "lab": [
      "Use dedicated test networks and allow ICMP only within the community.",
      "Add the second subnet to the lab group, publish and install on both peers. Compare .20 and .200 with new probes."
    ],
    "rollback": "Restore the prior domain group and remove test permissions. Verify other community members retain their original scope.",
    "qa": [
      [
        "Why can a working peer hide this fault?",
        "The existing negotiation can serve earlier subnets. It does not demonstrate protection of the new destination."
      ],
      [
        "When prefer explicit domains?",
        "When topology contains transit or management networks that must stay outside the VPN. Maintain ownership and review changes whenever addressing expands."
      ]
    ]
  },
  {
    "id": "cp-star-transit",
    "title": "Make satellite-to-satellite forwarding intentional",
    "platform": "Check Point R82 • licensed isolated Gaia and SmartConsole",
    "source": "https://sc1.checkpoint.com/documents/R82/WebAdminGuides/EN/CP_R82_SitetoSiteVPN_AdminGuide/CP_R82_SitetoSiteVPN_AdminGuide.pdf",
    "why": "A star community can route communication between satellites through its center. The center must receive, authorize and forward the traffic into a second protected leg. The application sees both legs as one transaction.",
    "flow": "A 192.0.2.10 → center → B 198.51.100.20",
    "config": "In a three-node test community assign disjoint domains, select the center and two satellites and configure VPN Routing for satellite networks through the center. Install only a logged approved A-to-B service. Exclude default internet transit from this design.",
    "verify": "fw stat\n# Guest A\ncurl -I --max-time 5 http://198.51.100.20/",
    "expected": "A permitted request returns 200 with evidence of ingress and outbound encryption at the center. A new B-to-A connection remains outside the grant.",
    "fault": "A and B can each reach an HQ service but A cannot reach B.",
    "diagnose": "Verify the community routing option, both domain definitions and center rule. Compare ingress decrypt evidence with outgoing encrypt evidence. Check B returns through the intended center.",
    "lab": [
      "Provide a disposable listener on B and one at HQ.",
      "Compare HQ and intersite requests. Record the center decision and the unauthorized reverse initiation using a separate test listener."
    ],
    "rollback": "Revert the community routing option and the scoped service permission, install on the isolated nodes and stop both servers.",
    "qa": [
      [
        "Why avoid enabling all traffic through the center by default?",
        "Internet transit changes capacity, egress NAT and inspection responsibilities. Confirm those requirements before adding a default path."
      ],
      [
        "How would you size the center?",
        "Count both protected legs, bidirectional application peaks and surviving capacity after one gateway failure. Measure rather than relying on nominal interface speed."
      ]
    ],
    "design": "Compare central inspection with direct site paths for ten factories. Identify policies and capacity needed during a center failure."
  },
  {
    "id": "cp-vti",
    "title": "Separate a numbered VPN tunnel from its route",
    "platform": "Check Point R82 • licensed isolated Gaia and SmartConsole",
    "source": "https://sc1.checkpoint.com/documents/R82/WebAdminGuides/EN/CP_R82_SitetoSiteVPN_AdminGuide/CP_R82_SitetoSiteVPN_AdminGuide.pdf",
    "why": "A VPN tunnel interface provides a routed next hop. The existence of the interface is distinct from installation of an application prefix. Longest match and the remote reply route still determine the data path.",
    "flow": "branch LAN → VTI 10.77.0.1/30 ↔ 10.77.0.2/30 → 198.51.100.0/24",
    "config": "Use a separate route-based VPN bench with established peer trust. In Gaia configure reciprocal numbered VPN tunnel interfaces bound to the peer gateway objects. Route the remote /24 via the peer tunnel address on each side. Review interface topology and scoped community permissions in SmartConsole.",
    "verify": "show interfaces all\nshow route\n# Linux test guest\nping -c 4 198.51.100.20",
    "expected": "Expected route 198.51.100.0/24 resolves through the VTI. Both sites observe protected packets and replies.",
    "fault": "After changing the routing protocol, a remote /25 wins via a different transit despite the tunnel remaining available.",
    "diagnose": "Compare the installed prefix to the configured static aggregate. Check remote routes and anti-spoofing topology. Verify the outer peer address still uses the underlay.",
    "lab": [
      "Record both peer and workload routes.",
      "Introduce a conflicting more-specific route on a paper copy of the table. Calculate affected hosts and compare with two probes on the working baseline."
    ],
    "rollback": "Remove test routes before removing the VTI on a disposable clone. Restore the original peer topology and policy.",
    "qa": [
      [
        "Why isolate outer peer routes?",
        "If a peer endpoint resolves recursively through its own protected path, the underlay cannot independently establish the tunnel."
      ],
      [
        "Does an established routing adjacency prove workload access?",
        "It proves control traffic between neighbors. Confirm exported prefixes, installed routes and applicable access policy separately."
      ]
    ]
  },
  {
    "id": "cp-sync-window",
    "title": "Differentiate state replication loss from a failed application retry",
    "platform": "Check Point R82 • licensed isolated Gaia and SmartConsole",
    "source": "https://sc1.checkpoint.com/documents/R82/WebAdminGuides/EN/CP_R82_ClusterXL_AdminGuide/CP_R82_ClusterXL_AdminGuide.pdf",
    "why": "ClusterXL synchronization helps a replacement member continue eligible connections. A short HTTP request retried automatically by an application can hide loss of the original transport session.",
    "flow": "guest → cluster VIP → primary → origin, with state sent across Sync to standby",
    "config": "Use an existing isolated HA pair with independent management and dedicated Sync. Serve a 10 MB benign file at 198.51.100.20 behind the VIP route. Enable the lab service and record its synchronization settings. Keep the two data paths equivalent.",
    "verify": "cphaprob state\ncphaprob -a if\n# Linux guest\ncurl --limit-rate 250k -o /dev/null http://198.51.100.20/file.bin",
    "expected": "A successful rehearsal records one complete transfer, its original TCP connection and the separately measured gap in short probes.",
    "fault": "New requests resume in two seconds but the original transfer exits with a partial-file error.",
    "diagnose": "Compare synchronization interface health and service-specific delayed synchronization with the connection age. Distinguish an original connection reset from an HTTP client retry using the endpoint logs.",
    "lab": [
      "Start the long download and periodic fresh requests.",
      "During an approved isolated role-change rehearsal record interruption and server connection counts. Compare immediate versus long-established sessions. Do not disconnect Sync."
    ],
    "rollback": "End probes and confirm healthy membership, sync path and original roles. Restore the lab service object and remove the test file.",
    "qa": [
      [
        "What makes a retry misleading?",
        "An application can open a fresh connection and transfer the same data. The user sees success despite loss of the original session."
      ],
      [
        "How would you define acceptance for a transaction service?",
        "Measure response gaps, completion and duplicate transaction IDs. A replay can be more damaging than a visible failure."
      ]
    ]
  },
  {
    "id": "cp-gaia-vlan",
    "title": "Move a routed handoff from an access port to tagged VLANs",
    "platform": "Check Point R82 • licensed isolated Gaia and SmartConsole",
    "source": "https://sc1.checkpoint.com/documents/R82/WebAdminGuides/EN/CP_R82_Gaia_AdminGuide/CP_R82_Gaia_AdminGuide.pdf",
    "why": "Gaia VLAN subinterfaces terminate tagged frames. The switch native VLAN choice determines which packets arrive untagged. A working parent link or appliance management IP cannot prove that the correct logical interface received the frame.",
    "flow": "Linux .10 → access VLAN 110 → 802.1Q uplink → Gaia VLAN 110 gateway 192.0.2.1",
    "config": "On an unused Gaia data port create VLAN 110 in Network Management > Network Interfaces. Assign 192.0.2.1/24 to the VLAN interface. Configure the isolated switch uplink to carry 110 tagged and the test host untagged in 110. Review the lab gateway topology and permit a single service to 198.51.100.20.",
    "verify": "show interfaces all\n# Linux guest\nip neigh show 192.0.2.1\ncurl -I --max-time 4 http://198.51.100.20/",
    "expected": "The host resolves its gateway and the test request reaches the assigned rule. The parent port need not own a duplicate address.",
    "fault": "After the handoff the gateway neighbor stays incomplete while link status is up.",
    "diagnose": "Compare native VLAN and allowed tags at each end. Check MAC learning in VLAN 110 before investigating IP access policy. If ARP succeeds inspect the topology and routed return path.",
    "lab": [
      "Record neighbor state on the working bench.",
      "Remove VLAN 110 from the isolated uplink only, allow the guest neighbor to age and confirm loss. Restore membership and repeat the service test."
    ],
    "rollback": "Restore switch and Gaia test-port configuration through independent management. Verify no duplicate gateway address remains.",
    "qa": [
      [
        "Why not change the firewall rule first?",
        "An unresolved local gateway indicates a link or neighbor issue before normal routed processing. Establish Layer 2 delivery first."
      ],
      [
        "What is the handover stop condition?",
        "Failure to resolve the expected gateway or a wrong VLAN MAC entry blocks routing migration until both sides agree."
      ]
    ]
  }
]);
window.addCases('services', 'F5 • global delivery and application controls', [
  {
    "id": "f5-wideip",
    "title": "Distinguish Wide IP selection from local pool balancing",
    "platform": "BIG-IP DNS 15.0 reference • licensed DNS module",
    "source": "https://techdocs.f5.com/en-us/bigip-15-0-0/big-ip-dns-load-balancing/global-server-load-balancing.html",
    "why": "BIG-IP DNS, formerly GTM, returns an address for a Wide IP. The regional BIG-IP LTM virtual server then selects an application member. A successful DNS answer alone cannot establish that the selected site serves the request.",
    "flow": "resolver → BIG-IP DNS 192.0.2.53 → shop.example.test → site VIP 198.51.100.10 or 203.0.113.10 → local pool",
    "config": "On an isolated DNS deployment register two test data centers with virtual servers serving distinct region labels. Create an A pool with the two VIPs, Round Robin as preferred method and explicit health monitoring. Bind it to the Wide IP shop.example.test. Define expected behavior when no site is available.",
    "verify": "dig @192.0.2.53 shop.example.test A +noall +answer\ncurl --resolve shop.example.test:80:198.51.100.10 http://shop.example.test/",
    "expected": "Repeated uncached queries can return different eligible VIPs. A request to each address with the intended Host header returns its own site label.",
    "fault": "The resolver returns the secondary site even though its backend pool cannot serve the checkout page.",
    "diagnose": "Check Wide IP, selected pool and virtual server availability. Determine whether the global health check represents an actual local service transaction. Compare authoritative replies with the recursive cache.",
    "lab": [
      "Compare direct authoritative answers with one cached client answer.",
      "On the disposable site mark a member unavailable and observe which layer detects the change. Verify the surviving region has capacity before a full site trial."
    ],
    "rollback": "Restore the member and monitor, verify both site labels and retire the test Wide IP before its referenced objects.",
    "qa": [
      [
        "Does a 30-second TTL guarantee recovery in 30 seconds?",
        "Health detection, recursive behavior and persistent connections add independent delays. Measure a new resolution and a complete transaction."
      ],
      [
        "Why can geographic steering surprise a remote user?",
        "The resolver visible to DNS can be in a different region from the endpoint. Compare resolver and application paths before tuning placement."
      ]
    ],
    "design": "Design two-region DNS service for one write-primary application. Define readiness, failback and a guard against sending writes to a stale replica."
  },
  {
    "id": "f5-sync-owner",
    "title": "Avoid overwriting a valid peer during ConfigSync",
    "platform": "F5 BIG-IP DSC • 13.1 reference, licensed isolated pair",
    "source": "https://techdocs.f5.com/content/kb/en-us/products/big-ip_ltm/manuals/product/bigip-system-device-service-clustering-administration-13-1-0/_jcr_content/pdfAttach/download/file.res/BIG-IP_Device_Service_Clustering__Administration.pdf",
    "why": "A Sync-Failover device group can synchronize configuration while traffic groups determine runtime ownership. An active device may have an older intended configuration than its peer. Direction matters when reconciling changes.",
    "flow": "reviewed device revision → ConfigSync transport → peer configuration | traffic group → live VIP",
    "config": "On a prebuilt manual-sync lab pair record the device group and the approved source. Create an unused pool audit_pool on that source without changing any virtual server. Review Device Management > Overview and compare pending changes before syncing the reviewed group.",
    "verify": "tmsh show cm sync-status\ntmsh list ltm pool /Common/audit_pool",
    "expected": "Before sync the new object exists on one peer. After a successful directional sync it exists on both and VIP ownership is unchanged.",
    "fault": "The secondary contains a valid pending object while the active device lacks it. Someone proposes pushing from active out of habit.",
    "diagnose": "Check revision authors, group membership and ConfigSync connectivity. Compare object inventories locally. Resolve conflicting changes in the candidate source before any operation that could replace peer state.",
    "lab": [
      "Save both device backups.",
      "Record the object on the intended source, synchronize only that lab group and verify the pool on both devices. Compare application reachability before and after the sync."
    ],
    "rollback": "Remove the unused lab pool on the reviewed source and synchronize that deletion to the lab peer. Verify no unrelated changes were pending.",
    "qa": [
      [
        "Does In Sync prove readiness to fail over?",
        "It confirms the synchronization state for the group. Check traffic ownership, local networking and application probes separately."
      ],
      [
        "Why preserve two backups?",
        "A synchronization mistake can copy the same error to both appliances. The peer may contain an independent valid revision."
      ]
    ]
  },
  {
    "id": "f5-float-group",
    "title": "A service VIP moves but the server gateway stays behind",
    "platform": "F5 BIG-IP DSC • 13.1 reference, licensed isolated pair",
    "source": "https://techdocs.f5.com/content/kb/en-us/products/big-ip_ltm/manuals/product/bigip-system-device-service-clustering-administration-13-1-0/_jcr_content/pdfAttach/download/file.res/BIG-IP_Device_Service_Clustering__Administration.pdf",
    "why": "A floating self IP and virtual address can belong to distinct traffic groups. In a routed design the original client address may be retained, so the server returns via its gateway. Moving only the virtual address can redirect the two legs to different owners.",
    "flow": "client 192.0.2.10 → VIP .80 on B → member 198.51.100.20 → gateway .1 on A",
    "config": "Use a Sync-Failover pair with a lab routed service, no SNAT and server default route via floating 198.51.100.1. In Device Management record the owner of the virtual address and floating self IP. Place the two dependent floating addresses in the same disposable traffic group. Retain separate nonfloating self IPs.",
    "verify": "tmsh show cm traffic-group\n# Server Linux guest\nip route get 192.0.2.10\nip neigh show 198.51.100.1",
    "expected": "Both floating objects follow the same active owner. A fresh HTTP transfer completes before and after the authorized transition.",
    "fault": "After failover, the client connection reaches B but the backend reply is forwarded toward A.",
    "diagnose": "Compare ownership of both floating objects, adjacent MAC location and server gateway. Distinguish return-path failure from delayed neighbor convergence and missing connection mirroring.",
    "lab": [
      "Draw the two paths before moving anything.",
      "In a licensed lab perform one approved traffic-group transition. Check new requests and a long transfer independently. Record interruption and new ownership."
    ],
    "rollback": "Return the disposable group to the original owner after both devices are healthy. Restore initial memberships and confirm the gateway and VIP work together.",
    "qa": [
      [
        "Why might a new connection survive while a download dies?",
        "Floating address ownership can recover without the prior connection state. Confirm mirroring support and actual transfer behavior."
      ],
      [
        "When would you separate groups?",
        "Separate independent services to distribute ownership. Model every shared floating dependency and full load after a device failure."
      ]
    ]
  },
  {
    "id": "f5-path-rule",
    "title": "Route maintenance and API requests without a catch-all mistake",
    "platform": "BIG-IP iRules 11.6 reference • HTTP profile required",
    "source": "https://techdocs.f5.com/kb/en-us/products/big-ip_ltm/manuals/product/bigip-system-irules-concepts-11-6-0/2.html",
    "why": "HTTP_REQUEST runs after HTTP headers are available. An iRule can choose a pool using the parsed path. A text prefix without a boundary can send a similarly named application to the wrong service.",
    "flow": "HTTP VIP 192.0.2.80 → HTTP_REQUEST → /api or /api/* to api_pool, other paths to web_pool",
    "config": "when HTTP_REQUEST {\n    if { [HTTP::path] eq \"/api\" || [HTTP::path] starts_with \"/api/\" } {\n        pool /Common/api_pool\n    } else {\n        pool /Common/web_pool\n    }\n}",
    "verify": "curl -i http://192.0.2.80/api\ncurl -i http://192.0.2.80/api/status\ncurl -i http://192.0.2.80/apiculture",
    "expected": "Fresh connections for the first two paths return the API marker. The third returns the web marker. Both pools have healthy isolated test origins.",
    "fault": "A previous starts_with \"/api\" condition captured /apiculture. The generic site unexpectedly showed an API response.",
    "diagnose": "Check the virtual server HTTP profile and rule attachment, inspect the received path and compare pool request counters. Test new connections first, then verify behavior with the deployed connection reuse and persistence profiles.",
    "lab": [
      "Create two marker origins at 198.51.100.11 and .12. Attach the rule to a disposable Standard HTTP virtual server.",
      "Test the listed paths and /api?mode=demo. Document case sensitivity and verify that authorization remains enforced by each origin."
    ],
    "rollback": "Detach only the test iRule and restore the original default pool before removing the marker origins.",
    "qa": [
      [
        "Why use path rather than full URI for an exact match?",
        "A query string changes the URI while the path remains /api. Keep routing independent from irrelevant query parameters."
      ],
      [
        "Why test multiple requests over one connection?",
        "The server-side connection may already be bound to a member. Confirm request-level selection under the actual reuse profile before rollout."
      ]
    ]
  },
  {
    "id": "f5-waf-stage",
    "title": "Evaluate WAF policy learning during an application release",
    "platform": "BIG-IP ASM 14.1 reference • licensed application security module",
    "source": "https://techdocs.f5.com/kb/en-us/products/big-ip_asm/manuals/product/big-ip-asm-attack-and-bot-signatures-14-1-0/01.html",
    "why": "Learning suggestions, visible alarms and enforcement are distinct. A signature in staging can accumulate evidence before enforcement. A page returning success says little about what the WAF inspected or whether a policy was ready.",
    "flow": "test client → HTTP virtual server → assigned ASM policy → benign form handler → application event correlation",
    "config": "On a disposable virtual server attach a clone of the lab application policy. Record policy mode, current learning settings and signature staging status. Prepare a test form accepting a synthetic order reference. Define a documented size expectation for that parameter. Apply only the isolated policy.",
    "verify": "curl -i --data \"order=DEMO01\" http://192.0.2.80/order\ncurl -i --data \"order=DEMO20261216\" http://192.0.2.80/order",
    "expected": "With a lab length limit of eight and applicable alarm settings, the longer benign value can produce a parameter-length event while the request is still served in transparent mode.",
    "fault": "A reviewer wants to approve every learning suggestion based solely on a successful release test.",
    "diagnose": "Correlate the specific policy, request, parameter and response. Parameter-length violations and staged signatures are different controls. Verify the application contract with its owner before changing either.",
    "lab": [
      "Use a dummy HTTP handler that accepts both strings.",
      "Compare events with origin records and inspect the signature staging list separately. Document whether the approved order format changed and which controls require further evidence."
    ],
    "rollback": "Restore the original policy assignment, remove the disposable policy and delete the dummy order records.",
    "qa": [
      [
        "Can an alarm prove a request was blocked?",
        "No. Check actual action, enforcement mode and application receipt. Learning and alarm flags do not guarantee prevention."
      ],
      [
        "What justifies a new parameter limit?",
        "A documented field contract and representative valid samples. Test the narrowest accepted change against known workflows before releasing it."
      ]
    ]
  },
  {
    "id": "f5-drain",
    "title": "Drain members for maintenance without losing a checkout",
    "platform": "F5 BIG-IP LTM • licensed VE, 11.5.1 legacy concepts, verify current profile support",
    "source": "https://techdocs.f5.com/kb/en-us/products/big-ip_ltm/manuals/product/ltm-concepts-11-5-1/6.html",
    "why": "Pool member administrative state affects eligibility for new connections. Disabled can still serve existing persistence associations. Forced Offline is a stronger drain option, while existing connections can continue. A node-wide action can affect unrelated pools.",
    "flow": "client → persistent shop VIP → cart_pool → .11 draining or .12 serving",
    "config": "Use two members 198.51.100.11:8080 and .12:8080 in cart_pool behind 192.0.2.80. Prepare an HTTP persistence profile and two clean test clients. In Local Traffic > Pools select the individual member serving the first client and change only that member to Disabled.",
    "verify": "tmsh show ltm pool /Common/cart_pool members\ncurl -c cart.jar http://192.0.2.80/\ncurl -b cart.jar http://192.0.2.80/",
    "expected": "A client with a valid persistence mapping may still reach the disabled member. A clean client without that mapping should use the remaining available member.",
    "fault": "The maintenance team sees requests on a disabled member and assumes the administrative update failed.",
    "diagnose": "Separate existing connections, fresh connections with persistence and unrelated sessions. Check the exact member state and pool. Verify the backend has capacity to receive all new traffic.",
    "lab": [
      "Begin a long synthetic transfer and create a cookie before draining.",
      "Compare a clean client with the saved cookie. On the isolated member compare Forced Offline and wait for active connections to finish before simulating maintenance."
    ],
    "rollback": "Restore the member to Enabled and confirm the health monitor is green before directing traffic back. Discard the lab cookie jar.",
    "qa": [
      [
        "Why avoid disabling the node instead?",
        "Other services at different ports may share the same node. Scope the action to the intended service."
      ],
      [
        "Is zero new traffic enough to stop a backend?",
        "No. Check existing connections and application transactions. Define a drain deadline and escalation path for long-lived sessions."
      ]
    ]
  },
  {
    "id": "f5-client-attribution",
    "title": "Preserve client attribution across a shared reverse proxy",
    "platform": "F5 BIG-IP LTM • licensed VE, 11.5.1 legacy concepts, verify current profile support",
    "source": "https://techdocs.f5.com/kb/en-us/products/big-ip_ltm/manuals/product/ltm-concepts-11-5-1/8.html",
    "why": "When source translation is used the application sees a proxy peer. An HTTP profile can convey client attribution in a forwarded header. Only an explicitly trusted proxy chain should be allowed to assert client identity.",
    "flow": "client 192.0.2.10 or .11 → BIG-IP HTTP profile and SNAT → isolated origin 198.51.100.20",
    "config": "In Local Traffic > Profiles > Services > HTTP clone the lab profile. Enable insertion of X-Forwarded-For for a disposable HTTP VIP. Restrict backend access to the lab BIG-IP network and configure the application to trust only that proxy. Record how existing header values are handled.",
    "verify": "curl -I http://192.0.2.80/status\ntmsh list ltm profile http /Common/lab_attribution",
    "expected": "Two guests share the same translated transport source at the origin. With the profile active the application can distinguish their observed client addresses in trusted request metadata.",
    "fault": "The access report assigns all requests to the BIG-IP self address despite the profile change.",
    "diagnose": "Check HTTP parsing, profile association, TLS termination when relevant and the exact application log format. Inspect whether logs use the peer address or the trusted header value.",
    "lab": [
      "Enable separate transport-source and forwarded-client columns in the synthetic server log.",
      "Send a request from each test guest before and after profile attachment. Verify the original server is reachable only over the approved proxy path."
    ],
    "rollback": "Restore the original profile and logging settings. Retire the temporary profile and synthetic request log.",
    "qa": [
      [
        "Why avoid trusting every supplied forwarding header?",
        "Client-supplied values are not authenticated identity. Define which proxies are trusted and how they construct authoritative metadata."
      ],
      [
        "Can the same method work with TLS pass-through?",
        "The proxy cannot edit encrypted HTTP headers without termination. Evaluate a different supported transport or application attribution design."
      ]
    ]
  }
]);
window.addCases('services', 'Infoblox • DNS lifecycle and IP address operations', [
  {
    "id": "ddi-expiry",
    "title": "A newly created DNS record still returns NXDOMAIN",
    "platform": "Infoblox NIOS 9.x • licensed disposable Grid and Linux DNS clients",
    "source": "https://www.rfc-editor.org/rfc/rfc2308.html",
    "why": "A recursive resolver can cache a previous negative answer using authority SOA information. Adding a record at the authoritative server does not invalidate every cached denial. An NXDOMAIN and a missing record type also have different scopes.",
    "flow": "Linux client → recursive .53 → authoritative .54 → example.test SOA",
    "config": "On 192.0.2.54 create a disposable authoritative example.test zone with SOA TTL 300 and minimum 60 seconds. Configure a separate isolated resolver 192.0.2.53 to forward the zone. Ensure the test name new.example.test is absent.",
    "verify": "dig @192.0.2.53 new.example.test A +noall +comments +authority +answer\ndig @192.0.2.54 new.example.test A +norecurse +noall +comments +answer",
    "expected": "A first miss returns NXDOMAIN with an authority SOA. After creating the A record, the authority returns 198.51.100.20 while the cache can retain the miss for the remaining negative TTL.",
    "fault": "The deployment team keeps editing the new A record because office clients still receive the old error.",
    "diagnose": "Compare authority and recursive replies, AA flag and decreasing SOA TTL. Check local stub caching and resolver limits if the observed interval differs.",
    "lab": [
      "Query the missing name via the resolver.",
      "Add the A record and repeat both commands immediately and after expiry. Query AAAA at the now-existing name and distinguish NOERROR with no data from NXDOMAIN."
    ],
    "rollback": "Remove the test name and conditional forwarding entry. Wait for the test TTL before retiring the isolated zone.",
    "qa": [
      [
        "What sets the nominal negative TTL?",
        "RFC 2308 uses the smaller of the SOA TTL and SOA minimum in the negative response. Resolver policy can cap it further."
      ],
      [
        "Why not flush the entire resolver?",
        "It affects unrelated clients and destroys diagnostic evidence. Confirm scope and use a targeted procedure only if business impact requires it."
      ]
    ]
  },
  {
    "id": "ddi-classless",
    "title": "Delegate reverse DNS for a non-octet subnet",
    "platform": "Infoblox NIOS 9.x • licensed disposable Grid and Linux DNS clients",
    "source": "https://www.rfc-editor.org/rfc/rfc2317.html",
    "why": "An IPv4 PTR query follows reversed octets. A /26 has no natural delegation label. RFC 2317 lets the parent redirect selected names with CNAMEs into a separately delegated child zone.",
    "flow": "198.51.100.65 → 65.100.51.198.in-addr.arpa → 65.64-127.100.51.198.in-addr.arpa → printer.example.test",
    "config": "On the lab parent 100.51.198.in-addr.arpa delegate 64-127 to ns2.example.test with reachable A record 192.0.2.54. At owner 65 create a CNAME to 65.64-127.100.51.198.in-addr.arpa. In the child zone create owner 65 PTR printer.example.test. Use fully qualified target names.",
    "verify": "dig @192.0.2.53 -x 198.51.100.65 +noall +answer\ndig @192.0.2.54 65.64-127.100.51.198.in-addr.arpa PTR +norecurse",
    "expected": "The recursive answer contains the parent alias and the child PTR. The direct child query is authoritative.",
    "fault": "The child returns the correct PTR directly, but ordinary reverse lookup returns NXDOMAIN.",
    "diagnose": "Check the parent alias first, then delegation NS reachability, child serial and negative caches. Delegating the child label alone does not move the original owner names.",
    "lab": [
      "Use an isolated resolver .53 with the lab parent configured.",
      "Compare .65 and .66 with only .65 mapped, then add a second matching pair. Verify .63 remains under parent control."
    ],
    "rollback": "Remove test aliases and child records before withdrawing the disposable delegation. Verify adjacent parent names still resolve.",
    "qa": [
      [
        "Does the label have to be 64-127?",
        "It is a convention. Both sides must agree on the child name and exact alias targets."
      ],
      [
        "How would you secure ownership boundaries?",
        "Give the subnet team rights only in the delegated child. Keep alias generation and address-range checks with the parent owner."
      ]
    ]
  },
  {
    "id": "ddi-zone-serial",
    "title": "A secondary rejects a restored zone revision",
    "platform": "Infoblox NIOS 9.x • licensed disposable Grid and Linux DNS clients",
    "source": "https://www.rfc-editor.org/rfc/rfc1982.html",
    "why": "DNS SOA serials use modular arithmetic. A restored zone containing the right records but an older serial may not replace a more recent secondary copy. Editing an individual secondary obscures the source of truth.",
    "flow": "primary 192.0.2.54 → NOTIFY and SOA comparison → secondary .55 → client",
    "config": "Use a dedicated primary and secondary for version.example.test with approved transfer permissions. Create marker A 198.51.100.20 and capture both serials. Update the primary marker to .21 using Grid Manager and observe normal serial advancement. Never manipulate production serials for this exercise.",
    "verify": "dig @192.0.2.54 version.example.test SOA +short\ndig @192.0.2.55 version.example.test SOA +short\ndig @192.0.2.55 marker.version.example.test A +norecurse",
    "expected": "After normal propagation both servers report the same serial and .21. Synthetic recovery sample: restored primary 410, secondary 413. The secondary regards 410 as older.",
    "fault": "A rollback restores old data and old serial, leaving different authoritative answers by site.",
    "diagnose": "Query both servers directly. Check transfer permissions, notifications and reachability. If the restored serial is behind, use the product-supported revision procedure to publish the intended content as a newer version.",
    "lab": [
      "Time the approved marker change.",
      "Compare 410 versus 413, then 4294967294 versus 1 on paper. Use modulo 2^32 and identify the undefined half-range case."
    ],
    "rollback": "Restore the original marker through a new managed revision and confirm secondary convergence. Remove the disposable zone pair.",
    "qa": [
      [
        "Does identical SOA prove identical content?",
        "It is a useful version signal. Verify representative records independently, especially after restoring from backups."
      ],
      [
        "Why can serial 1 be newer than 4294967294?",
        "The forward modular distance is three, less than half the 32-bit sequence space. Plain integer comparison gives the wrong conclusion."
      ]
    ]
  },
  {
    "id": "ddi-lease-cycle",
    "title": "Diagnose an outage visible only during renewal",
    "platform": "Infoblox NIOS 9.x • licensed disposable Grid and Linux DNS clients",
    "source": "https://www.rfc-editor.org/rfc/rfc2131.html",
    "why": "An existing DHCPv4 client normally renews by unicast at T1, then rebinding uses broadcast at T2. A routed unicast defect can therefore be masked by a successful rebinding exchange through the relay.",
    "flow": "client VLAN 192.0.2.0/24 → unicast to 198.51.100.11 or broadcast via relay .1 → lease update",
    "config": "On a detached VLAN create a lab range 192.0.2.100–110 with a 600-second lease where supported. Use one relay and one Linux guest with console access. Read the actual server identifier, T1 and T2 from the ACK. Do not change timers on a live range.",
    "verify": "ip -4 address show\nsudo tcpdump -ni eth0 -vv -c 10 \"udp port 67 or udp port 68\"",
    "expected": "With default timer fractions, T1 is around 300 seconds and T2 around 525 seconds. A successful renewal restarts the lease timeline. Explicit supplied timer values take precedence.",
    "fault": "Fresh clients work. Existing clients repeatedly fail unicast renewal but recover late in the lease.",
    "diagnose": "Correlate the client destination address with the DHCP server identifier. Check routed ACLs from the actual client subnet, separate from relay source permissions. Confirm ACK return delivery.",
    "lab": [
      "Acquire a new test lease and record its expiry.",
      "Observe a normal T1 renewal. Compare with a synthetic trace containing unanswered unicast requests and a later broadcast ACK. Identify the latest safe intervention time."
    ],
    "rollback": "Stop the bounded observer and return the test range to its former duration. Retire the guest lease and isolated relay after the experiment.",
    "qa": [
      [
        "Why can DORA succeed during this fault?",
        "The relay and renewing client use different source addresses and delivery paths. A rule permitting the relay alone can miss direct renewals."
      ],
      [
        "Does losing a T1 request immediately remove the address?",
        "No. A client with a valid lease can retry and eventually rebind. It must stop using the address if the lease expires without renewal."
      ]
    ]
  },
  {
    "id": "ddi-range-headroom",
    "title": "Forecast DHCP exhaustion during a wireless migration",
    "platform": "Infoblox NIOS 9.x • licensed disposable Grid and Linux DNS clients",
    "source": "https://docs.infoblox.com/download/attachments/15433773/Infoblox_NIOS_9.0.x_Documentation.pdf",
    "why": "A migration can temporarily create multiple client identities per physical device. Historical occupied leases alone do not describe usable capacity. Separate dynamic ranges, fixed allocations, exclusions and hold periods before estimating headroom.",
    "flow": "old SSID identities + new client IDs → DHCP range → IPAM utilization → capacity decision",
    "config": "On a disconnected /24 create a range 192.0.2.100–199. Exclude .100–109 for the exercise. Keep statically addressed infrastructure outside this range. In Grid Manager compare dynamic range size, exclusions and active leases for this network view.",
    "verify": "python -c \"print(len(set(range(100,200))-set(range(100,110))-set(range(110,174))))\"",
    "expected": "100 range addresses minus 10 exclusions and 64 active unique leases leaves 26 in the simplified model. Thirty extra identities produce a four-address shortfall before reserve.",
    "fault": "The dashboard reports free addresses in the /24 while the dynamic pool has no suitable leases.",
    "diagnose": "Check range boundaries, client classes, eligibility, exclusions, held addresses and concurrent old/new identities. Match a test discovery with the server allocation event before expanding a range.",
    "lab": [
      "Run the fixture and reconcile each count with a small lab range export.",
      "Model a 20-address safety reserve. Calculate required additional space and check a proposed extension against existing static addresses and neighboring scopes."
    ],
    "rollback": "Do not clear legitimate leases. Remove only the synthetic range and exclusions after test guests leave the isolated segment.",
    "qa": [
      [
        "Why avoid simply shortening leases at cutover?",
        "Current clients retain existing timers and additional renewal load may be significant. Plan any timer change ahead of the event."
      ],
      [
        "How much extra capacity meets the reserve in this example?",
        "Thirty arrivals plus twenty spare addresses require fifty available. With twenty-six free, the plan needs twenty-four additional usable addresses."
      ]
    ],
    "design": "Develop a staged migration for three plants with overlapping maintenance windows. Define per-site lease headroom and an admission stop threshold."
  },
  {
    "id": "ddi-view-contract",
    "title": "Prevent overlapping IPAM views from collapsing into one network",
    "platform": "Infoblox NIOS 9.x WAPI • network object mapping, offline Python 3",
    "source": "https://docs.infoblox.com/download/attachments/15433773/Infoblox%20NIOS%20WAPI%209.x%20Reference%20Guide.pdf",
    "why": "Two acquired plants can legitimately use the same subnet in separate routing contexts. Keying an inventory by CIDR alone silently drops one object. Preserve both the source network view and the mapping to the target VRF.",
    "flow": "WAPI network objects → validated view and prefix → VRF crosswalk → proposed inventory",
    "config": "from ipaddress import ip_network\nrows = [(\"plant-a\", \"192.0.2.0/24\"), (\"plant-b\", \"192.0.2.0/24\")]\nvrf = {\"plant-a\":\"A\", \"plant-b\":\"B\"}\nkeys = [(vrf[view], str(ip_network(net))) for view, net in rows]\nif len(keys) != len(set(keys)):\n    raise ValueError(\"ambiguous target\")\nprint(sorted(keys))",
    "verify": "python views.py",
    "expected": "Two tuples survive with distinct VRFs A and B. Mapping both views to A raises ambiguous target before any write.",
    "fault": "A synchronization preview marks one of two plant prefixes as redundant after an acquisition.",
    "diagnose": "Inspect network_view, network and source object references. Confirm whether the destination permits overlap under separate contexts. Check explicit crosswalk changes before treating records as duplicates.",
    "lab": [
      "Save the fixture as views.py and run offline.",
      "Change the second mapping to A and rerun. Remove its mapping entirely and verify lookup fails. Extend validation to report unknown views without publishing a partial inventory."
    ],
    "rollback": "Restore the original fixture, retain the last complete inventory and discard candidate changes. Never send requests to the documentation mirror.",
    "qa": [
      [
        "Why not store only the WAPI reference?",
        "A source-specific identifier is valuable for reconciliation, but downstream routing intent also requires the destination context and canonical prefix."
      ],
      [
        "What remains unchecked by this fixture?",
        "Nested overlapping prefixes with different lengths do not collide as exact keys. Evaluate containment against the approved VRF allocation policy."
      ]
    ]
  },
  {
    "id": "ddi-update-guard",
    "title": "Use a DNS prerequisite to prevent stale automation writes",
    "platform": "Infoblox NIOS 9.x • licensed disposable Grid and Linux DNS clients",
    "source": "https://www.rfc-editor.org/rfc/rfc2136.html",
    "why": "A read followed by a blind update can overwrite a concurrent change. RFC 2136 allows the DNS authority to test a prerequisite and apply changes in the same request. The technique depends on an authorized dynamic zone and its update policy.",
    "flow": "automation reads .20 → owner changes to .21 → conditional update expects .20 → authority rejects stale write",
    "config": "server 192.0.2.54\nzone lab.example.test.\nprereq yxrrset app.lab.example.test. A 198.51.100.20\nupdate delete app.lab.example.test. A\nupdate add app.lab.example.test. 60 A 198.51.100.22\nsend",
    "verify": "nsupdate -k lab-only.key conditional.txt\ndig @192.0.2.54 app.lab.example.test A +norecurse +short",
    "expected": "When the sole current value is .21, the prerequisite fails and .21 remains. With a matching sole .20 record and authorized update, the result becomes .22.",
    "fault": "Two approved jobs read .20. A later blind write would lose an intervening emergency change to .21.",
    "diagnose": "Separate prerequisite failure from refused authorization and wrong authoritative server. Re-read the complete current RRset and resolve ownership rather than automatically retrying with the latest value.",
    "lab": [
      "Use a disposable dynamic lab zone with preprovisioned test-only update authorization limited to this owner. Save the fixture as conditional.txt.",
      "Set the record to .21 through the authorized lab owner and confirm rejection. Reset the sole value to .20 and test the positive path. Do not use any enterprise key."
    ],
    "rollback": "Use the approved lab owner to restore the baseline record. Remove the temporary update grant and retire the test credential through its owner.",
    "qa": [
      [
        "Why must the lab use a single-value RRset?",
        "A value-dependent prerequisite compares the set. Additional addresses can prevent a match, and deleting the whole A set would affect them."
      ],
      [
        "Does this protect the corresponding PTR update?",
        "No. Forward and reverse records often live in different zones. Track both operations and reconcile partial success explicitly."
      ]
    ]
  }
]);
window.addCases('services', 'Zscaler • service edge and private access migrations', [
  {
    "id": "zia-gre",
    "title": "Distinguish a live GRE underlay from working web forwarding",
    "platform": "Zscaler Internet Access • authorized tenant or closed simulation, historical design guide",
    "source": "https://help.zscaler.com/downloads/zia/reference-architecture/traffic-forwarding-zscaler-internet-access/Traffic-Fowarding-in-ZIA-Reference-Architecture.pdf",
    "why": "A branch forwarding design can steer internet traffic into GRE tunnels to service edges. A reachable public endpoint confirms underlay connectivity only. Steering decisions, tunnel forwarding and the registered location determine whether the intended policy actually processes a session.",
    "flow": "test VLAN 192.0.2.0/24 → branch router → primary or secondary GRE → ZIA → approved HTTPS origin",
    "config": "Use an approved tenant sandbox with two separately provisioned GRE endpoints and a Cisco lab router. Keep endpoint routes on the physical WAN. Match only a pilot VLAN in the forwarding policy. Preserve management traffic outside the experiment. Record registered source address and chosen service edge for both paths.",
    "verify": "show interfaces Tunnel10\nshow interfaces Tunnel20\nshow ip policy\nshow route-map",
    "expected": "New requests increment the selected tunnel counters and the tenant log shows the pilot location and approved action. An up/up tunnel alone is insufficient.",
    "fault": "After an ISP change the router continues transmitting into GRE but the expected location receives no events.",
    "diagnose": "Compare the public source registered with the service to the actual WAN identity. Check tunnel endpoint reachability, forwarding rule counters and the exact service log window. Confirm that the underlay route does not depend on the tunnel.",
    "lab": [
      "Use a controlled business test page and record a successful request.",
      "In the approved isolated pilot withdraw only the primary pilot steering entry in favor of its secondary. Correlate new requests with backup counters and expected service policy."
    ],
    "rollback": "Restore primary steering, verify logging and remove the pilot assignment. Keep the independent management path until test traffic is fully restored.",
    "qa": [
      [
        "Why can a GRE interface remain up during an outage?",
        "Its local state can reflect source and route availability without a verified end-to-end web transaction. Include a service-level check."
      ],
      [
        "How would you select a backup location?",
        "Choose an approved independent service edge and underlay where possible. Measure user latency, policy continuity and spare capacity during the pilot."
      ]
    ],
    "design": "Draw a 50-branch service-edge migration. Include endpoint-route protection, approved outage behavior and independent policy validation for each wave."
  },
  {
    "id": "zia-egress-mtu",
    "title": "Detect a tunnel size ceiling during branch SSE adoption",
    "platform": "Zscaler Internet Access • authorized tenant or closed simulation, historical design guide",
    "source": "https://help.zscaler.com/downloads/zia/reference-architecture/traffic-forwarding-zscaler-internet-access/Traffic-Fowarding-in-ZIA-Reference-Architecture.pdf",
    "why": "Encapsulation consumes underlay space. Small DNS and HTTP checks can succeed while a larger transaction stalls. A direct MTU measurement to the tunnel peer and an inner path test answer different questions.",
    "flow": "client 192.0.2.10 → isolated GRE router pair → lab service 198.51.100.20",
    "config": "Use an isolated Linux GRE bench with two prebuilt IPv4 tunnel endpoints over a 1500-byte virtual link. Record interface MTU and confirm a simple four-byte GRE header without options. Set the disposable client route ceiling to mirror a 1476-byte inner path only if that measurement matches the fixture. No tenant traffic is required.",
    "verify": "ip -d link show gre1\n# Linux guest\nping -4 -M do -s 1448 -c 3 198.51.100.20\nping -4 -M do -s 1449 -c 3 198.51.100.20",
    "expected": "For a 1476-byte inner IPv4 ceiling, the probes total 1476 and 1477 bytes. The first fits and the second should report a limit if fragmentation is prohibited and feedback works.",
    "fault": "The new branch tunnel passes small health checks but file downloads repeatedly stall.",
    "diagnose": "Inspect actual GRE header options, outer path MTU, inner ICMP response and TCP retransmission timing. Separate a local MTU refusal from an underlay drop. A cloud service may not answer arbitrary probes, so use approved evidence on the real deployment.",
    "lab": [
      "Verify the packet-size boundary on the closed emulator.",
      "Repeat a benign HTTP transfer and compare packet captures from synthetic endpoints. Calculate the new ceiling if a four-byte GRE key is added. Explain why the observed tenant path must be measured independently."
    ],
    "rollback": "Restore any original test MTU or route, stop the lab transfer and discard test captures. No cloud configuration changes are required.",
    "qa": [
      [
        "What changes with an extra four-byte key?",
        "On the same simple 1500-byte underlay the inner budget falls to 1472. Additional encapsulation can reduce it further."
      ],
      [
        "Why avoid declaring every stalled download an MTU fault?",
        "Service congestion and application delays can look similar. Require a reproducible size threshold and independent packet evidence."
      ]
    ]
  },
  {
    "id": "zia-location",
    "title": "Recover the correct policy after branch internet renumbering",
    "platform": "Zscaler Internet Access • authorized tenant or closed simulation, historical design guide",
    "source": "https://help.zscaler.com/downloads/zia/reference-architecture/user-provisioning-and-authentication-zscaler-services/User-Provisioning-and-Authentication-to-Zscaler-Services-Reference-Architecture.pdf",
    "why": "A known ZIA location and an authenticated user provide different policy context. An egress address change can affect how a branch is identified even when users still reach the internet. Remote users may authenticate differently from fixed-location traffic.",
    "flow": "guest 192.0.2.10 → branch translation → registered location → identity context → web policy",
    "config": "Use the approved pilot location with a documented egress identity and a test user. Build a comparison of the current identity and a preapproved alternate uplink. Confirm forwarding and location authentication settings for each. Configure a benign policy marker for the test group only, using the existing approved policy workflow.",
    "verify": "ip route get 198.51.100.20\n# Windows endpoint alternative\nGet-NetIPConfiguration",
    "expected": "The local route identifies only the first-hop decision. Correlate the tenant event with the actual egress identity, location, user and rule to establish which context applied.",
    "fault": "A previously recognized office starts prompting every pilot user after a carrier cutover.",
    "diagnose": "Compare old and new forwarding paths and registered location data. Check user authentication records and identity provider status separately. Confirm whether the issue affects all users at that office or one identity across locations.",
    "lab": [
      "From the pilot client request an approved harmless test page through both preapproved paths.",
      "Record event times and compare location and user columns. On paper classify missing location, missing user and correct identity with wrong rule as distinct outcomes."
    ],
    "rollback": "Return to the original pilot uplink, remove temporary policy markers and verify the standard authentication flow. Do not retain identifiable browsing history.",
    "qa": [
      [
        "Can a location identify a specific employee?",
        "A shared egress can represent many users. Per-user decisions require an appropriate identity signal and correlation."
      ],
      [
        "Why test a remote user during the change?",
        "It provides a separate identity-provider control. If remote and office users fail together, investigate shared authentication dependencies."
      ]
    ]
  },
  {
    "id": "zia-group-drift",
    "title": "Distinguish SAML login from provisioning convergence",
    "platform": "Zscaler Internet Access • authorized tenant or closed simulation, historical design guide",
    "source": "https://help.zscaler.com/downloads/zia/reference-architecture/user-provisioning-and-authentication-zscaler-services/User-Provisioning-and-Authentication-to-Zscaler-Services-Reference-Architecture.pdf",
    "why": "Authentication establishes a signed-in identity. Directory provisioning maintains account and group state. A successful sign-in can coexist with stale entitlements when an identity attribute or group assignment changes.",
    "flow": "synthetic directory → provisioning connector → service group state | user → SAML login → access rule",
    "config": "Use two synthetic users in an authorized pilot. Assign demo-a to the approved application group and demo-b to a control group. Map the stable identity attribute consistently between directory, provisioning and SAML. Use an existing harmless destination that displays distinct approved and denied outcomes.",
    "verify": "python -c \"directory={'demo-a'}; service={'demo-b'}; print(sorted(directory-service), sorted(service-directory))\"",
    "expected": "Offline comparison yields missing demo-a and unexpected demo-b. A correct pilot has both difference sets empty and distinct access decisions.",
    "fault": "Both users can sign in. The newly assigned user remains denied while a previously assigned user still has access.",
    "diagnose": "Compare directory group membership, provisioning result, last synchronization timestamp, login identifier and effective group in the policy event. Do not assume refreshing the browser forces a provisioning cycle.",
    "lab": [
      "Run the offline comparison.",
      "In the authorized tenant use an ordinary scheduled test sync and fresh pilot sessions. Measure convergence from membership change to effective policy. Record any residual old session separately."
    ],
    "rollback": "Restore original synthetic memberships, verify revocation for the temporary group and remove the test assignments. Escalate delayed removal according to the agreed access-control process.",
    "qa": [
      [
        "What is the highest-priority discrepancy?",
        "Unexpected retained access exposes a resource after intended revocation. Establish the affected scope and approved containment while diagnosing synchronization."
      ],
      [
        "How do you prevent a display-name change from breaking mapping?",
        "Use a stable agreed identifier and test rename scenarios against both provisioning and sign-in records."
      ]
    ]
  },
  {
    "id": "zpa-segment-scope",
    "title": "Replace a broad VPN route with an application segment",
    "platform": "Zscaler Private Access • tenant pilot, confirm current entitlements and endpoint versions",
    "source": "https://help.zscaler.com/downloads/zpa/reference-architecture/zero-trust-user-to-app-segmentation-zpa/zero-trust-user-to-app-segmentation-with-zpa.pdf",
    "why": "A ZPA application segment describes private application names or addresses and ports. Segment groups organize access decisions. A successful connection to one named application should not imply reachability to other services on its subnet.",
    "flow": "authorized pilot → identity and access policy → ERP segment TCP/443 → server group → App Connector → 198.51.100.20",
    "config": "In a test tenant define erp.example.test on TCP/443 only and assign it to a pilot segment group. Associate a verified server group with the required connector reachability. Authorize the synthetic ERP role only. Inventory overlapping wildcard definitions and any parallel VPN path before testing.",
    "verify": "Resolve-DnsName erp.example.test\nTest-NetConnection erp.example.test -Port 443\nTest-NetConnection reports.example.test -Port 443",
    "expected": "The entitled endpoint completes the ERP application request. The unrelated synthetic reports service is outside scope. Validate access records rather than assuming a DNS response proves authorization.",
    "fault": "A pilot reaches the sibling site through a legacy network tunnel even though no matching ZPA access record exists.",
    "diagnose": "Check client steering, effective routes, active legacy VPN and overlapping segment definitions. Correlate positive and negative requests with tenant access events and origin evidence. Identify which path actually carried the successful transaction.",
    "lab": [
      "Use a managed Windows pilot and a second denied identity.",
      "Test both named lab services with the approved pilot steering profile. Record user, destination, result and observed path. Confirm the application owner can complete the business operation before retiring old access."
    ],
    "rollback": "Restore the pilot access profile, remove only temporary role assignments and retire the test segment after dependent controls are removed.",
    "qa": [
      [
        "Why is a connectivity check insufficient for migration acceptance?",
        "TCP success cannot establish which access system authorized the request or whether the application’s dependent services work."
      ],
      [
        "How should a shared subnet be decomposed?",
        "Start with owned service names and ports, then map dependencies and authorized groups. Keep distinct trust boundaries even when applications share an address."
      ]
    ],
    "design": "Design an ERP migration with three user roles, two connector sites and a separate reporting service. Define retained emergency access and its retirement criteria."
  },
  {
    "id": "zpa-dependencies",
    "title": "Discover the hidden services behind a successful ERP login",
    "platform": "Zscaler Private Access • tenant pilot, confirm current entitlements and endpoint versions",
    "source": "https://help.zscaler.com/downloads/zpa/reference-architecture/zero-trust-user-to-app-segmentation-zpa/zero-trust-user-to-app-segmentation-with-zpa.pdf",
    "why": "A client can load a landing page while a separate reporting API, authentication callback or file service remains unavailable. Private access design needs the client-initiated dependencies as well as the application tier’s internal dependencies.",
    "flow": "client → ERP web and reports API | web tier → database over private server network",
    "config": "Create two approved synthetic names web.example.test and api.example.test on distinct test origins. Serve a static landing page that references the API. In a scoped tenant pilot assign only the web segment initially. Keep the database reachable only from the server tier. Use a disposable user and an isolated client.",
    "verify": "curl -I --max-time 5 https://web.example.test/\ncurl -I --max-time 5 https://api.example.test/status",
    "expected": "Initial web request succeeds while the unassigned API fails. After authorizing the narrowly scoped API dependency, both intended requests succeed and the database remains outside client scope.",
    "fault": "Users report a blank dashboard after login. The initial web service and connector group appear healthy.",
    "diagnose": "Review browser request timing using synthetic data, identify the failing hostname and distinguish network failure from HTTP authorization or cross-origin policy. Check the client access decision and the API application log. A direct curl success alone cannot establish browser compatibility.",
    "lab": [
      "Trace one complete dashboard transaction and classify which tier initiates every connection.",
      "Add only the approved client-to-API dependency in the pilot. Repeat the browser transaction with the permitted and denied control identities. Record whether the expected API response appears."
    ],
    "rollback": "Restore the original pilot assignment and remove both synthetic origins after collecting anonymized timing evidence. Do not grant direct database access to repair an application dependency.",
    "qa": [
      [
        "Why might a server-side database remain outside ZPA segments?",
        "The browser does not initiate that connection. Server-side routing and authorization should remain separate from endpoint access."
      ],
      [
        "How do you distinguish a web application error from private access denial?",
        "A matching request at the API with an HTTP error places the investigation at or beyond the application. Missing origin evidence requires checking client decision, DNS and connector delivery."
      ]
    ]
  }
]);
