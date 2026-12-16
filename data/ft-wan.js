// FortiGate WAN incidents. Simulated evidence, for isolated study only.
window.addCases('fortinet', 'IPsec and remote access', [
  {
    "id": "ftw-ike",
    "title": "Negotiate IKEv2 across provider NAT",
    "platform": "FortiOS 7.4.8 • isolated licensed lab or tabletop",
    "source": "https://docs.fortinet.com/document/fortigate/7.4.8/administration-guide/790613/phase-1-configuration",
    "why": "The IKE SA authenticates peers and protects control exchanges. IKEv2 uses IKE_SA_INIT and IKE_AUTH, normally establishing the first Child SA during authentication. Legacy IKEv1 uses separate Phase 1 and Quick Mode exchanges. Do not copy proposal names blindly.",
    "flow": "FortiGate A 192.0.2.2 → translator 198.51.100.10 → FortiGate B 203.0.113.2",
    "config": "Existing lab phase1-interface HQ, approved authentication already provisioned. Review both peers before applying this fragment.\nconfig vpn ipsec phase1-interface\n edit \"HQ\"\n  set ike-version 2\n  set proposal aes256-sha256\n  set dhgrp 19\n  set nattraversal enable\n  set dpd on-idle\n next\nend",
    "verify": "get vpn ipsec tunnel summary\ndiagnose vpn ike gateway list name HQ",
    "expected": "Synthetic event sequence: initial exchange on UDP/500, NAT detected, subsequent IKE and encapsulated ESP over UDP/4500. Redact diagnostic output locally.",
    "fault": "Initial request receives a response but retransmissions begin after switching to port 4500.",
    "diagnose": "Compare translator state and both peer event timestamps. Distinguish missing transport from proposal rejection and identity validation. Check the return path for translated source ports.",
    "lab": "Draw the two outer tuples. Using sanitized event records, classify silence, no common proposal and rejected identity. Compare certificate renewal with coordinating two unique lab PSKs.",
    "rollback": "Restore the prior proposal and DPD settings on both lab endpoints. Confirm a fresh exchange and one protected application request.",
    "qa": [
      [
        "Why use DH when a PSK already exists?",
        "DH establishes shared keying material. The PSK authenticates the exchange. A shared secret alone cannot establish that the chosen DH group is compatible."
      ],
      [
        "What changes with AES-GCM?",
        "It provides authenticated encryption. Map integrity and PRF requirements per IKE or ESP transform instead of appending a separate ESP authentication algorithm."
      ],
      [
        "Why can the peer address differ from its identity?",
        "NAT changes the outer address. The configured identity and certificate names must still match the approved peer identity."
      ],
      [
        "What does DPD prove?",
        "It tests peer responsiveness. A responsive IKE daemon can coexist with a broken remote LAN or missing protected route."
      ]
    ],
    "second": [
      "IKE_AUTH arrives but the certificate is reported outside its validity interval.",
      "Compare both clocks, chain and expected identity.",
      "Correct approved time synchronization or renew the affected credential. Keep validation enabled."
    ]
  },
  {
    "id": "ftw-selectors",
    "title": "Translate Cisco crypto ACLs into interoperable Child SAs",
    "platform": "FortiOS 7.4.0 • isolated licensed lab or tabletop",
    "source": "https://docs.fortinet.com/document/fortigate/7.4.0/administration-guide/604285/phase-2-configuration",
    "why": "Route-based FortiGate uses a tunnel interface, routing and separate policies. A legacy Cisco crypto map uses its crypto ACL to describe protected traffic. PAN-OS proxy IDs and Juniper SRX traffic selectors must express compatible local and remote sets.",
    "flow": "192.0.2.0/24 → FortiGate HQ tunnel → partner → 198.51.100.0/24",
    "config": "Existing HQ Phase 1. Confirm matching partner transforms and approved selectors.\nconfig vpn ipsec phase2-interface\n edit \"HQ-app\"\n  set phase1name \"HQ\"\n  set src-subnet 192.0.2.0 255.255.255.0\n  set dst-subnet 198.51.100.0 255.255.255.0\n  set proposal aes256-sha256\n  set pfs enable\n  set dhgrp 19\n next\nend",
    "verify": "get vpn ipsec tunnel summary\nget router info routing-table details 198.51.100.20",
    "expected": "After legitimate traffic the expected selector is up and both counters advance. The partner calls 198.51.100.0/24 local.",
    "fault": "IKE is established. The partner reports TS_UNACCEPTABLE for a newly added application network.",
    "diagnose": "Compare proposed ranges and configured policy in reverse perspective. Confirm transport protocol restrictions, PFS and Phase 2 transforms. Check whether a broad default selector is acceptable to that peer.",
    "lab": "Build three partner worksheets for ASA crypto ACL, Palo Alto proxy IDs and SRX traffic selectors. Add a second local /24 and enumerate the required accepted pairs. Test each pair separately with an approved echo.",
    "rollback": "Restore the previously approved selector set and validate both directions across a renewal.",
    "qa": [
      [
        "Why can an established IKE SA carry no data?",
        "The Child SA negotiation can fail independently. Inspect negotiated selectors and ESP transforms before inspecting server behavior."
      ],
      [
        "What does PFS change during renewal?",
        "An additional DH exchange can provide fresh secret material for a new Child SA. Both peers must agree on the group."
      ],
      [
        "Should a route-based peer always use universal selectors?",
        "Only with compatible peer policy. A policy-based partner may require exact subnet pairs even when FortiGate routes through an interface."
      ],
      [
        "Does a selector permit access?",
        "It defines eligible protected traffic. Firewall policy, routing and the return path still control delivery."
      ]
    ]
  },
  {
    "id": "ftw-cloud",
    "title": "Build redundant cloud VPN paths without losing return routes",
    "platform": "FortiOS 7.4.0 • isolated licensed lab or tabletop",
    "source": "https://docs.fortinet.com/document/fortigate/7.4.0/administration-guide/11062/amazon-web-services",
    "why": "Treat each cloud tunnel as a separate failure domain with its own outside address, inside adjacency and route state. A BGP session proves neighbor connectivity, while cloud workload routing determines whether the reply ever reaches the gateway.",
    "flow": "192.0.2.0/24 → FortiGate → cloud-a or cloud-b → cloud gateway → 198.51.100.0/24",
    "config": "On paper map the two AWS Site-to-Site VPN tunnels to separate route-based interfaces. Record provider-issued inside addresses and ASNs. For Azure use the actual gateway instance and local network gateway design. Allow only approved prefixes both ways and disable unintended source translation on the lab VPN policy.",
    "verify": "get vpn ipsec tunnel summary\nget router info bgp summary\nget router info routing-table details 198.51.100.20",
    "expected": "Synthetic baseline: two peers Established and one selected next hop. The remote workload route to 192.0.2.0/24 targets the intended gateway.",
    "fault": "Both tunnels are green. Workload requests arrive but no return bytes appear after a custom cloud route-table change.",
    "diagnose": "Check effective workload routes and propagation, then security controls and return advertisement. Compare each tunnel’s directional counters and stateful path. Do not infer cloud route installation from BGP state alone.",
    "lab": "Simulate withdrawal of A on paper. Trace branch and workload next hops before and after. Compare a static AWS configuration with dynamic BGP and an Azure active-active gateway deployment.",
    "rollback": "Revert the synthetic route change, restore approved filters and verify both paths independently.",
    "qa": [
      [
        "Why maintain both AWS tunnels?",
        "Provider maintenance can interrupt one endpoint. Prove the alternate tunnel and return route before declaring redundancy."
      ],
      [
        "Can Azure use the same endpoint diagram unchanged?",
        "No. Inventory gateway mode and instances, public IPs, connections and BGP addresses from the actual deployment."
      ],
      [
        "Why check source NAT?",
        "An unexpected translated source can fall outside the approved return advertisements or workload access controls."
      ],
      [
        "When is asymmetric routing harmful?",
        "A return path through a different stateful enforcement point can lack session state. Trace both directions and align path selection."
      ]
    ],
    "design": "Design dual-provider connectivity for separate AWS and Azure workloads. Show which single failures still isolate a workload and how route filters prevent unintended transit."
  },
  {
    "id": "ftw-advpn",
    "title": "Compare hub transit with ADVPN 2.0 shortcuts",
    "platform": "FortiOS 7.4.10 • isolated licensed lab or tabletop",
    "source": "https://docs.fortinet.com/document/fortigate/7.4.10/administration-guide/637049/advpn-2-0-edge-discovery-and-path-management",
    "why": "Hub transit simplifies policy ownership but adds latency for intersite collaboration. ADVPN 2.0 introduces edge discovery and path management at spokes. The cited 7.4.10 design documents IPv4 support. Confirm the build before planning additional families.",
    "flow": "spoke A → hub → spoke B, then eligible A ↔ B shortcut",
    "config": "Prepare three licensed FortiGate lab nodes or use a worksheet. Assign A 192.0.2.0/24 and B 198.51.100.0/24. Record each underlay, overlay zone, BGP advertisement and permitted spoke application. Compare hub-only intent with eligible shortcut intent.",
    "verify": "get vpn ipsec tunnel summary\nget router info bgp summary\ndiagnose sys sdwan health-check",
    "expected": "Simulated: initial hub flow 68 ms. Later direct flow 24 ms with a distinct shortcut SA and growing spoke counters. Latency alone cannot prove shortcut formation.",
    "fault": "Both spokes reach the hub but the direct path never appears. Hub counters grow throughout the test.",
    "diagnose": "Inspect route to the other spoke, discovery configuration, transport reachability between public endpoints, member health and allowed shortcut policy. Verify that direct communication is actually intended.",
    "lab": "For ten sites calculate full mesh pairs and compare with nine hub links. Add a second ISP per spoke. Model shortcut loss and verify that the hub has capacity and policy for fallback.",
    "rollback": "Restore hub-only lab forwarding and confirm remote routes and application access before retiring test overlays.",
    "qa": [
      [
        "How many pairs in a full mesh of ten sites?",
        "Ten times nine divided by two gives 45 pairs before redundant transports. Dynamic shortcuts reduce permanently provisioned pairings."
      ],
      [
        "What can a shortcut bypass architecturally?",
        "A hub-only inspection point may no longer see that traffic. Enforce equivalent controls at spokes or keep sensitive flows on the hub."
      ],
      [
        "What does overlay health hide?",
        "Two overlays can share a physical access circuit. Map carrier and last-mile dependencies before claiming diversity."
      ],
      [
        "How do you prove fallback?",
        "Observe the new path, hub byte counters and successful fresh and established application flows independently."
      ]
    ],
    "design": "Choose hub transit, permanent mesh or ADVPN for ten factories with central OT inspection and high-volume collaboration. Defend your segmentation boundary."
  },
  {
    "id": "ftw-mtu",
    "title": "Recover large transfers over an encrypted path",
    "platform": "FortiOS 7.4.0 • isolated licensed lab or tabletop",
    "source": "https://community.fortinet.com/fortigate-3/ip-packet-fragmentation-over-ipsec-tunnel-interface-explained-140303",
    "why": "ESP, optional NAT traversal and additional encapsulation consume underlay space. TCP MSS describes payload in each direction while the IP MTU limits the packet. Successful small messages do not prove a large packet can cross.",
    "flow": "Linux 192.0.2.10 → tunnel with measured inner IPv4 MTU 1400 → Linux 198.51.100.20",
    "config": "Closed Linux bench. Use a prebuilt FortiGate tunnel and two permitted endpoints. Record the observed path MTU before modeling TCP MSS adjustment. Keep ICMP feedback available and use interface and policy settings appropriate to the exact release.",
    "verify": "ping -4 -M do -s 1372 -c 3 198.51.100.20\nping -4 -M do -s 1373 -c 3 198.51.100.20\nip route get 198.51.100.20",
    "expected": "For plain IPv4 plus ICMP headers the two packets are 1400 and 1401 bytes. Only the smaller fits the modeled inner MTU.",
    "fault": "TCP handshake completes but a larger TLS response stalls. A second tunnel with fewer encapsulations works.",
    "diagnose": "Compare DF probes in both directions. Correlate retransmissions with ICMP fragmentation-needed delivery, effective MTU and negotiated MSS. Consider loss and server delay if there is no size boundary.",
    "lab": "Compute an initial IPv4 TCP MSS ceiling with 20-byte IP and TCP headers. Compare UDP behavior. Change only the modeled encapsulation budget and recompute.",
    "rollback": "Remove temporary probe settings. Restore recorded test MTUs and verify a sustained transfer both ways.",
    "qa": [
      [
        "What MSS follows from 1400 here?",
        "1360 bytes before accounting for other headers. Derive the value from the actual path rather than applying a fleet constant."
      ],
      [
        "Why can UDP still fail?",
        "A TCP SYN advertises MSS for TCP only. UDP applications need a suitable datagram size and working path feedback."
      ],
      [
        "Would IKE fragmentation repair this transfer?",
        "IKE fragmentation handles negotiation messages. A user-data MTU issue requires analysis of the ESP data path."
      ],
      [
        "Why test both directions?",
        "Reverse traffic may take another provider or tunnel with different overhead. One successful probe direction cannot characterize the other."
      ]
    ]
  },
  {
    "id": "ftw-remote",
    "title": "Migrate FortiClient access before the 7.6.3 boundary",
    "platform": "FortiOS 7.6.3 • isolated licensed lab or tabletop",
    "source": "https://docs.fortinet.com/document/fortigate/7.6.3/fortios-release-notes/173430/ssl-vpn-tunnel-mode-no-longer-supported",
    "why": "FortiOS 7.6.3 removes SSL VPN tunnel mode across models and does not migrate those settings. Treat browser-based functionality separately. Stage dial-up IPsec while the prior supported platform still serves approved users.",
    "flow": "FortiClient and EMS profile → dial-up IKEv2 gateway → SAML identity provider and MFA → assigned pool → permitted services",
    "config": "Tabletop only. Inventory prior tunnel groups, DNS suffixes, split routes, identity provider and client builds. Model a distinct 192.0.2.0/24 VPN pool and ERP 198.51.100.20. Prepare an EMS pilot profile and test SAML group mapping, MFA and approved transport support before the firmware gate.",
    "verify": "get system status\nget vpn ipsec tunnel summary\n# Windows pilot endpoint\nGet-NetRoute -AddressFamily IPv4",
    "expected": "Synthetic: pilot receives 192.0.2.10, resolves ERP and reaches it after MFA. An unassigned group receives no ERP access. A full-tunnel pilot also uses approved internet egress.",
    "fault": "Web authentication succeeds but ERP traffic follows the home gateway. The intended split prefix is absent.",
    "diagnose": "Verify the selected EMS profile, issued routes, endpoint overlaps and group policy. Compare the client route with FortiGate tunnel counters, DNS answers and server return route.",
    "lab": "Model split and full tunnel, a restricted hotel network and a denied identity. Review IPsec over TCP/443 support on both ends. Block the upgrade if any critical group lacks validated remote access.",
    "rollback": "Return the pilot to its previously approved profile before upgrading. Once on 7.6.3 do not depend on re-enabling SSL tunnel mode.",
    "qa": [
      [
        "What does EMS contribute?",
        "It distributes managed endpoint configuration and helps track rollout cohorts. Gateway authorization and actual client routing still require separate verification."
      ],
      [
        "Is TCP/443 IPsec the same as the former SSL tunnel?",
        "No. Transport port reuse does not make the protocol or client settings interchangeable. Confirm version compatibility and listener conflicts."
      ],
      [
        "What does full tunneling add to capacity planning?",
        "Internet traffic consumes gateway inspection, translation and WAN resources. Measure peak usage and verify IPv6 and DNS behavior separately."
      ],
      [
        "How does a dial-up peer differ from a static branch?",
        "Its outside address may change. Authenticate the endpoint and user and verify pool and group assignments rather than relying solely on source address."
      ]
    ],
    "design": "Propose a staged remote-access migration for travelers and plant support staff. Include a denied identity, restricted network and an independent recovery channel."
  }
]);
window.addCases('fortinet', 'Secure SD-WAN engineering', [
  {
    "id": "ftw-zones",
    "title": "Separate internet underlays from private overlay policy",
    "platform": "FortiOS 7.4.4 • isolated licensed lab or tabletop",
    "source": "https://docs.fortinet.com/document/fortigate/7.4.4/administration-guide/942095/sd-wan-members-and-zones",
    "why": "Member selection and firewall authorization are separate decisions. Putting internet circuits and private tunnels into distinct zones makes the intended destination boundary explicit. Routes must still resolve on suitable members.",
    "flow": "LAN → INTERNET [wan1, wan2] → outer tunnel endpoints | LAN → PRIVATE [ipsec-a, ipsec-b] → ERP",
    "config": "Fresh isolated configuration fragment. Check existing interface references first.\nconfig system sdwan\n set status enable\n config zone\n  edit \"INTERNET\"\n  next\n  edit \"PRIVATE\"\n  next\n end\nend\n# Map uplinks and tunnel interfaces in Network > SD-WAN. Add zone policies and separate remote routes.",
    "verify": "diagnose sys sdwan member\nget router info routing-table details 198.51.100.20\nget router info routing-table details 203.0.113.2",
    "expected": "ERP 198.51.100.20 resolves over a private overlay. Public tunnel endpoint 203.0.113.2 resolves through an independent underlay.",
    "fault": "After importing a branch default route the tunnel tries to reach its own endpoint through the overlay.",
    "diagnose": "Trace recursive resolution of the public peer first. Then inspect member state, service rules, destination zone, NAT and policy.",
    "lab": "Use two virtual ISP routers and one hub. Draw the inner and outer flow tuples. Model loss of both tunnels and prove that private addresses cannot escape through a general internet allow.",
    "rollback": "Restore the prior endpoint routes and scoped policies. Remove unused zones only after all dependencies have been reviewed.",
    "qa": [
      [
        "Why separate zones?",
        "They express different policy and translation requirements while allowing equivalent members to share controls."
      ],
      [
        "Does adding a member create application reachability?",
        "No. Verify routing, a selected eligible path and the matching firewall rule."
      ],
      [
        "What prevents private traffic falling through a default?",
        "Model an explicit protective discard route or deny boundary and test complete overlay loss."
      ],
      [
        "Why might a converted interface be unavailable?",
        "Existing policy and routing references can conflict with new membership. Inventory them before staging conversion."
      ]
    ]
  },
  {
    "id": "ftw-brownout",
    "title": "Detect application brownouts without chasing a dead probe",
    "platform": "FortiOS 7.4.0 • isolated licensed lab or tabletop",
    "source": "https://docs.fortinet.com/document/fortigate/7.4.0/administration-guide/584396/performance-sla",
    "why": "A blackout removes reachability. A brownout leaves packets flowing at unacceptable quality. Latency, delay variation and loss represent different failure modes. A probe to a nearby gateway can miss a congested international segment.",
    "flow": "branch → WAN A or B → provider → remote application network → synthetic responder",
    "config": "On isolated wan1 and wan2 prepare an approved responder 198.51.100.20. In Network > SD-WAN > Performance SLAs select both members. Model thresholds of 100 ms latency, 20 ms jitter and 2% loss. Set observation and recovery windows from business tolerance.",
    "verify": "diagnose sys sdwan health-check\ndiagnose sys sdwan member",
    "expected": "Simulated: A alive 35 ms latency, 28 ms jitter, 0% loss. B alive 70 ms, 5 ms, 0%. A fails the modeled jitter requirement even though ICMP responds.",
    "fault": "Both paths fail simultaneously when the remote probe service is restarted. Users can still reach ERP through either circuit.",
    "diagnose": "Compare another controlled destination and application transaction. Inspect probe protocol, source, return route, sampling interval and responder load before declaring carrier failure.",
    "lab": "Build a time series for healthy, jitter spike, total loss and recovery. At one probe per second model five consecutive misses and three successes. Separate detection time from session recovery.",
    "rollback": "Restore measured thresholds and approved probe targets. Confirm stable state through multiple windows.",
    "qa": [
      [
        "Can an alive member miss its SLA?",
        "Yes. Reachability and quality eligibility are separate. Check the service target as well as member state."
      ],
      [
        "Why might passive measurement be sparse?",
        "Idle sites have too few matching sessions. Active probes can supply a controlled baseline."
      ],
      [
        "What makes jitter operationally important?",
        "Variable arrival times consume playout buffers. Low mean latency can coexist with poor voice quality."
      ],
      [
        "Why use recovery thresholds?",
        "A transient success should not immediately move traffic back onto an unstable link. Compare restoration delay with repeated path changes."
      ]
    ],
    "second": [
      "Only the remote responder misses probes while the local gateway answers.",
      "Check the complete transit segment and responder health.",
      "Add an independent application-aligned measurement before revising thresholds."
    ]
  },
  {
    "id": "ftw-quality",
    "title": "Choose the correct metric for collaboration traffic",
    "platform": "FortiOS 7.4.0 • isolated licensed lab or tabletop",
    "source": "https://docs.fortinet.com/document/fortigate/7.4.0/administration-guide/22371",
    "why": "Best Quality compares a chosen metric across eligible members. It cannot infer the business cost of impairment. Application-aware steering also depends on classification evidence that may not be available on a new session.",
    "flow": "pilot phones → voice rule → quality comparison → ISP → 198.51.100.30",
    "config": "On a lab SD-WAN pair add a specific rule above generic web traffic. Match approved voice endpoints, select Best Quality, reference an existing remote health check and compare jitter. Record tie and tolerance settings. Preserve independent firewall access controls.",
    "verify": "diagnose sys sdwan service\ndiagnose sys sdwan health-check",
    "expected": "A latency 18 ms, jitter 14 ms. B latency 36 ms, jitter 2 ms. With both eligible and outside tolerance, jitter favors B while latency favors A.",
    "fault": "The voice flow follows A despite B having lower jitter. The generic rule counters advance first.",
    "diagnose": "Check rule order and original tuple. Confirm classification, referenced probe, selected cost factor and route eligibility. Compare a new call with an already established session.",
    "lab": "Use two endpoint groups sharing TCP/443. Predict which flows a port-only rule misclassifies. Compare host-based and application-aware matching using approved application logs.",
    "rollback": "Restore the previous rule order and verify voice and generic traffic from fresh sessions.",
    "qa": [
      [
        "Why can Best Quality choose an unacceptable link?",
        "The best relative metric can still be poor in absolute terms. Add monitoring against business requirements."
      ],
      [
        "Why avoid assuming a port uniquely identifies an application?",
        "Shared services reuse common transports. Validate classification against known client and destination behavior."
      ],
      [
        "How can tolerance improve stability?",
        "A small measured advantage may reflect noise. A tolerance can reduce unnecessary path changes."
      ],
      [
        "What distinguishes a classification fault from congestion?",
        "Verify the matching service and actual egress before evaluating delay and loss on that chosen path."
      ]
    ]
  },
  {
    "id": "ftw-cost",
    "title": "Keep a metered backup available without paying for normal traffic",
    "platform": "FortiOS 7.4.2 • isolated licensed lab or tabletop",
    "source": "https://docs.fortinet.com/document/fortigate/7.4.2/administration-guide/342836",
    "why": "Lowest Cost evaluates the costs of members satisfying the referenced SLA. Equal costs use interface preference. Cost is an administrative value, so the operator must translate commercial intent into explicit preferences.",
    "flow": "factory → business service → fixed broadband cost 5 or LTE cost 50 → application",
    "config": "In a branch worksheet define member costs 5 and 50. Add a Lowest Cost (SLA) service referencing a 2% loss target for ERP. Record member preference and an independent rule for bulk backups. Confirm available routes for both.",
    "verify": "diagnose sys sdwan health-check\ndiagnose sys sdwan service",
    "expected": "With both passing, cost 5 wins. At 6% loss on broadband and 0% on LTE the eligible backup wins. Record actual behavior when neither qualifies on the installed build.",
    "fault": "LTE remains selected after recovery. Broadband reports alive but its SLA still exceeds the configured loss target.",
    "diagnose": "Check the exact SLA identifier, target values, recovery samples and existing session age. Confirm the application rule has not inherited equal-cost preferences.",
    "lab": "Model normal, degraded, disconnected and restored states. Assume 8 Mbit/s sustained for 30 minutes. Calculate 1.8 decimal GB before overhead and propose a usage alarm.",
    "rollback": "Restore the prior policy and inspect fresh sessions and usage counters before releasing the lab.",
    "qa": [
      [
        "Does a higher member cost prevent all LTE traffic?",
        "No. Other rules or failure conditions may use it. Explicitly protect the metered path from unwanted workloads."
      ],
      [
        "When does order matter?",
        "For members meeting the target with equal cost, preference order breaks the tie."
      ],
      [
        "Would a static route metric replace this rule?",
        "Route preference alone does not capture an application-specific quality threshold and commercial policy."
      ],
      [
        "How do you detect unexpected charges?",
        "Track actual bytes per member and traffic class, correlate with outage windows and alert before quota exhaustion."
      ]
    ]
  },
  {
    "id": "ftw-distribution",
    "title": "Explain uneven session distribution on equal links",
    "platform": "FortiOS 7.4.7 • isolated licensed lab or tabletop",
    "source": "https://docs.fortinet.com/document/fortigate/7.4.7/administration-guide/216765/implicit-rule",
    "why": "The implicit SD-WAN rule handles traffic that misses explicit rules. Session distribution and byte distribution are distinct. A few large transfers can dominate bandwidth even when session counts look balanced.",
    "flow": "clients → explicit rules miss → implicit strategy → eligible WAN members → per-session NAT",
    "config": "Use two eligible WAN members and a lab internet policy. Review the implicit rule load-balancing algorithm. Model source-address affinity with 20 endpoints, then place the same endpoints behind a single upstream translator. Do not modify live session state.",
    "verify": "diagnose sys sdwan service4\ndiagnose sys sdwan member\nget system interface physical",
    "expected": "Synthetic before NAT: 11 hosts on A and 9 on B. After upstream NAT the firewall sees one source. With source-only affinity those sessions can concentrate on one link.",
    "fault": "The dashboard shows equal session counts but WAN A carries 90% of all bytes.",
    "diagnose": "Compare flow sizes, source diversity, actual rule hits and application affinity. Inspect member errors and capacity before changing the algorithm.",
    "lab": "Assign nine 1 MB transfers and one 900 MB transfer across two links. Compare bytes and sessions. Repeat with a source-destination strategy and one destination. Explain why a single TCP stream may still use one link.",
    "rollback": "Restore the original algorithm in the model and verify stable source addresses for affinity-sensitive services.",
    "qa": [
      [
        "Does equal session count guarantee equal throughput?",
        "No. Measure volume, duration and peak utilization. A single large transfer can dominate."
      ],
      [
        "How does upstream translation affect hashing?",
        "Many clients collapse into one visible source. Source-based selection loses input diversity."
      ],
      [
        "Why preserve affinity for some sites?",
        "A service can associate a login with its observed source address. Changing outbound addresses can force reauthentication."
      ],
      [
        "When does the implicit rule matter?",
        "It handles unmatched traffic. Review it whenever new applications appear without corresponding explicit rules."
      ]
    ]
  },
  {
    "id": "ftw-wan-wave",
    "title": "Migrate Cisco WAN branches using FortiManager deployment waves",
    "platform": "FortiManager 7.4.6 • isolated licensed lab or tabletop",
    "source": "https://docs.fortinet.com/document/fortimanager/7.4.6/administration-guide/419942/sd-wan-templates",
    "why": "A Cisco WAN may combine tracked static routes, policy routing, routing protocols and NAT. Preserve the behavior of each application before consolidating configuration. A template deployment scales errors as effectively as correct settings.",
    "flow": "50 sites → two transport mappings each → regional IPsec hubs → BGP return advertisements → central services",
    "config": "Inventory a reference branch LAN 192.0.2.0/24 and ERP 198.51.100.20. Map Cisco IP SLA and tracking to FortiGate health checks, route maps to explicit routing policy and PBR intent to SD-WAN rules. In Device Manager > Provisioning Templates > SD-WAN Templates stage a branch template. Map each device port, next hop and zone. Preview the device and policy install independently.",
    "verify": "show ip route 198.51.100.20\nshow track\n# FortiGate pilot\nget router info routing-table details 198.51.100.20\ndiagnose sys sdwan health-check\nget router info bgp summary",
    "expected": "Pilot gate: expected enterprise routes only, both ISPs tested, return traffic symmetric, DNS and ERP succeed, unauthorized OT traffic denied. Actual recovery time is recorded against the approved site objective.",
    "fault": "The second pilot has reversed circuit labels. Backup usage rises and the normal service rule selects the cellular modem.",
    "diagnose": "Check physical inventory against serial-specific mappings. Trace probe identity, member cost, NAT and remote BGP preference before editing the shared template.",
    "lab": "Plan 2 pilot sites, then 8, 15 and 25. Preserve a console path and the original Cisco configuration. Stage isolated overlay addresses, switch route ownership in one controlled window and test brownout, blackout and restoration. Stop the wave on any unexpected prefix or failed critical transaction.",
    "rollback": "Withdraw new advertisements before restoring Cisco route ownership. Restore original handoff and NAT, verify inbound and outbound traffic and pause further template installs.",
    "qa": [
      [
        "Why avoid duplicate LAN advertisements during cutover?",
        "Competing paths can steer outbound and return traffic through different stateful devices. Define exactly when each router owns the prefix."
      ],
      [
        "How do you scale to 200 sites?",
        "Maintain regional templates, hardware-specific mappings and per-site validation. Use independent canaries per carrier and failure domain."
      ],
      [
        "What evidence retires the Cisco router?",
        "Validated normal and degraded applications, route-policy parity, stable monitoring, accepted recovery tests and expired rollback window."
      ],
      [
        "Where should template exceptions live?",
        "Keep common intent centralized and record justified site-specific values in controlled mappings. Preview every consuming device before release."
      ]
    ],
    "design": "Extend the 50-site rollout to 200 branches across ten countries. Draw regional hub capacity after losing one region, management reachability and a wave stop criterion."
  }
]);
window.addCases('fortinet', 'HA and resilience', [
  {
    "id": "ftw-election",
    "title": "Predict the FGCP primary after maintenance",
    "platform": "FortiOS 7.6.4 • isolated licensed lab or tabletop",
    "source": "https://docs.fortinet.com/document/fortigate/7.6.4/administration-guide/996846/ha-primary-unit-selection-criteria",
    "why": "Monitored link health can outweigh configured priority. With override disabled a significant HA uptime difference can favor the longer-running device. Enabling override changes the relative order of priority and uptime. Device priority is a local setting.",
    "flow": "A priority 200 returns → B priority 100 already forwarding → monitored links → election → role stability",
    "config": "Tabletop only. Model two matching active-passive units with the same monitored interfaces and override disabled on both. A has HA uptime 60 seconds and B 900 seconds. Use the documented default 300-second margin. Repeat with override enabled consistently.",
    "verify": "get system ha status\nget system status",
    "expected": "Equal healthy links and override disabled: B keeps the role because the HA age difference exceeds the margin. With override enabled A can reclaim it by priority.",
    "fault": "After an upgrade a lower-priority member remains primary. Operations suspects a failed synchronization.",
    "diagnose": "Read the recorded election reason and compare monitored link counts, HA age, override and local priority on both members. Avoid forcing an election to prove a theory.",
    "lab": "Calculate results with both links healthy, then with one monitored link failed on A. Repeat with only 30 seconds HA age difference. Explain which decision point becomes relevant.",
    "rollback": "Do not change the live election policy. Restore the original values in the worksheet and record expected role after maintenance.",
    "qa": [
      [
        "Why does uptime matter?",
        "It reduces avoidable failback to a recently returned peer. HA age and operating-system uptime can differ."
      ],
      [
        "What if the age difference is below the margin?",
        "With otherwise equal health and override disabled, compare priority rather than assuming any older member wins."
      ],
      [
        "Why standardize override?",
        "Mixed election behavior makes role changes hard to reason about. Verify each member independently."
      ],
      [
        "What can break a remaining tie?",
        "The serial-number comparison provides a deterministic final tie breaker. Confirm the recorded selection reason."
      ]
    ]
  },
  {
    "id": "ftw-heartbeat",
    "title": "Contain a suspected split brain without creating another outage",
    "platform": "FortiOS 7.4 lab baseline • rolling best-practice reference, verify target release",
    "source": "https://docs.fortinet.com/document/fortigate/latest/administration-guide/593267/best-practices",
    "why": "FGCP heartbeat connectivity coordinates membership. If peers lose mutual visibility while both can reach production segments, independent forwarding ownership can cause MAC movement and inconsistent sessions. A failed management poll is insufficient evidence.",
    "flow": "A ↔ dedicated heartbeat 1 and independent heartbeat 2 ↔ B | each peer → separate management access",
    "config": "Paper exercise only. Map two heartbeat paths, their physical dependencies and two independent management addresses. Document reserved HA management interfaces and management gateways. Record which console remains available if a switch fails. Never disconnect live heartbeat links for testing.",
    "verify": "get system ha status\nget system interface physical",
    "expected": "Synthetic timeline: both consoles report primary at 09:14 and adjacent switch logs show repeated MAC moves. A single unreachable management address alone would not meet this evidence threshold.",
    "fault": "A maintenance team restarts one shared access switch. Both supposedly redundant heartbeat connections traverse it.",
    "diagnose": "Use independent consoles to correlate peer membership and interface state. Check adjacent forwarding evidence, VLAN continuity and management reachability. Escalate confirmed duplicate ownership under the approved incident plan before reconnecting paths.",
    "lab": "Draw the dependency graph for two direct links versus two ports on one switch. Model management-only loss, one heartbeat loss and loss of all heartbeat paths. Assign an authorized coordinator and capture the decision evidence.",
    "rollback": "On paper follow the approved cluster recovery plan. Confirm one authoritative primary, coherent peer membership, configuration synchronization and stable forwarding before normal service.",
    "qa": [
      [
        "Why are two cables insufficient proof of redundancy?",
        "Shared switch power, a common virtual switch or a shared transport can remove both paths simultaneously."
      ],
      [
        "What does reserved management add?",
        "It allows independent per-member observation when the shared address is ambiguous. Verify separate routing and access controls."
      ],
      [
        "How does this compare with PAN-OS?",
        "PAN-OS distinguishes HA1 control from HA2 state synchronization. Compare actual transport functions instead of matching cable numbers."
      ],
      [
        "How does Cisco firewall failover differ?",
        "A Cisco ASA design distinguishes failover communication from stateful replication. Check which link failed before assuming both membership and sessions are lost."
      ]
    ],
    "design": "Design heartbeat and management connectivity across two equipment rooms. Mark all shared power, switch and virtualization dependencies."
  },
  {
    "id": "ftw-cluster-mode",
    "title": "Choose active-passive, active-active or virtual clustering",
    "platform": "FortiOS 7.4.0 • isolated licensed lab or tabletop",
    "source": "https://docs.fortinet.com/document/fortigate/7.4.0/administration-guide/062403/fgcp",
    "why": "FGCP active-active can distribute eligible inspection processing while the primary remains central to traffic distribution. Virtual clustering instead distributes ownership of groups of VDOMs on supported systems. Neither model removes the need to size for one surviving unit.",
    "flow": "upstream → cluster → eligible inspection distribution | alternate design: enterprise VDOM group on A, plant group on B",
    "config": "Use a sizing worksheet. Model two identical appliances, each tested at 800 Mbit/s with the required inspection mix. Enterprise peak is 450 Mbit/s and manufacturing peak 420 Mbit/s. Record supported platform, VDOM licensing, monitored interfaces and required headroom.",
    "verify": "get system ha status\nget system performance status",
    "expected": "Simulated concurrent demand 870 Mbit/s exceeds single-node measured capacity by 70 Mbit/s before any reserve. Normal utilization may look acceptable across both members.",
    "fault": "During a planned member outage latency rises sharply although every remaining link is up and routing is unchanged.",
    "diagnose": "Compare surviving CPU, session creation, inspection mix, queue drops and throughput with the tested single-node envelope. Identify traffic that could never be distributed.",
    "lab": "Compare centralized active-passive with processing distribution and supported VDOM partitioning. Model one failed monitored LAN interface, whole-unit loss and upstream outage with carrier up. Determine which mechanism should act.",
    "rollback": "Retain the original cluster mode. Revise sizing or approved service priorities before scheduling a live failover exercise.",
    "qa": [
      [
        "Is active-active equivalent to two independent ECMP routers?",
        "No. FGCP still coordinates a cluster. Eligible processing distribution depends on the platform and workload."
      ],
      [
        "What does virtual clustering distribute?",
        "Primary responsibility for groups of virtual domains can reside on different members. Verify support for the exact platform."
      ],
      [
        "When is active-passive attractive?",
        "It simplifies packet-path reasoning when one appliance handles the peak workload and the standby is independently tested."
      ],
      [
        "Why can a monitored interface miss a provider outage?",
        "Ethernet may remain up while remote forwarding fails. Use separate path or application measurements."
      ]
    ]
  },
  {
    "id": "ftw-sync",
    "title": "Localize configuration drift without forcing synchronization",
    "platform": "FortiOS 7.4.0 • isolated licensed lab or tabletop",
    "source": "https://docs.fortinet.com/document/fortigate/7.4.0/administration-guide/63913/check-ha-sync-status",
    "why": "A healthy peer relationship does not guarantee matching configuration. Cluster checksums identify differing synchronized scopes. Some management and election values are deliberately local. Forcing convergence before identifying authoritative intent can propagate a mistake.",
    "flow": "change record → intended primary configuration → HA replication → global and VDOM checksums → service test",
    "config": "Create a paper baseline for global, root and plant scopes. Use matching builds and a stable cluster. Record a recent address-object revision in plant and a separate per-member management address difference. Do not copy secrets into the worksheet.",
    "verify": "get system ha status\ndiagnose sys ha checksum cluster",
    "expected": "Synthetic: global and root checksums match. Only plant differs after the approved change window. Priority differences are documented separately.",
    "fault": "Both members are visible but the dashboard repeatedly reports out-of-sync after an interrupted FortiManager installation.",
    "diagnose": "Check versions, job completion, cluster transport and whether a transient synchronization has settled. Narrow the mismatch to its VDOM and configuration table. Compare authorized revisions before deciding which value to retain.",
    "lab": "Compare sanitized objects ERP=.20 on A and ERP=.21 on B against the ticket. Document the intended owner and propose a scoped correction. Repeat checksums after stabilization and independently validate the expected policy match.",
    "rollback": "Preserve both configuration backups. Apply only the reviewed correction through the established owner in a licensed lab. Confirm matching synchronized scopes before another failover.",
    "qa": [
      [
        "Why not force a full resync first?",
        "It can overwrite the correct copy and remove useful evidence. Identify authoritative state and scope first."
      ],
      [
        "Do equal checksums prove session continuity?",
        "No. Configuration consistency, runtime state transfer and network convergence need independent tests."
      ],
      [
        "Should management IPs be identical?",
        "Reserved per-member addresses deliberately differ. Compare only values expected to synchronize."
      ],
      [
        "What blocks a maintenance handover?",
        "An unresolved persistent difference in a critical policy scope makes behavior unpredictable after role transfer."
      ]
    ]
  },
  {
    "id": "ftw-fgsp",
    "title": "Separate session sharing from cloud traffic steering",
    "platform": "FortiOS 7.4.2 • isolated licensed lab or tabletop",
    "source": "https://docs.fortinet.com/document/fortigate/7.4.2/administration-guide/668583/fgsp",
    "why": "FGSP allows standalone FortiGates or FGCP clusters to exchange eligible session state behind external traffic distribution. The external routing or load-balancing layer must still deliver packets to healthy enforcement points. Cloud networking may not support physical appliance MAC movement assumptions.",
    "flow": "cloud load balancer → firewall A or B ↔ session synchronization → workload 198.51.100.20",
    "config": "Model two approved virtual appliances in different failure domains. Record load balancer health probes, reverse routes, policy consistency, supported session types, NAT ownership and synchronization transport. Compare with a routed active-passive cloud design using the provider-supported integration.",
    "verify": "get system status\nget system performance status\nget router info routing-table details 198.51.100.20",
    "expected": "Synthetic incident: B has the expected route and recent session evidence, yet the load balancer still sends new flows to unavailable A. Service recovers only after steering changes.",
    "fault": "The team assumes FGSP alone will transfer a failed appliance’s cloud next hop. The provider route remains unchanged.",
    "diagnose": "Inspect backend health and actual target selection, return route and session eligibility. Distinguish stale load balancer state from missing synchronized state. Check virtual NIC and cloud routing requirements for the platform.",
    "lab": "Draw forward through A and return through B. Compare a new connection, established TCP transfer and translated flow after losing A. Identify which guarantees require provider-specific validation and which require explicit session synchronization support.",
    "rollback": "Restore the baseline load-balancer pool and route model. Require stable target health and application probes before retiring the alternate path.",
    "qa": [
      [
        "Does FGSP elect a forwarding primary?",
        "It supplies session synchronization for independently steered peers. An external mechanism owns distribution and reachability."
      ],
      [
        "Can FGSP coexist with FGCP?",
        "Yes. Separate FGCP clusters can participate in a wider session-sharing design where supported. Document ownership at each layer."
      ],
      [
        "Why test translated flows separately?",
        "A usable return path needs consistent translated state and addressing. Basic TCP replication alone cannot demonstrate that."
      ],
      [
        "What changes on a hypervisor?",
        "Virtual switch forwarding, shared host placement and NIC policies introduce new dependencies. Prove failover across hosts rather than only between guests."
      ]
    ]
  },
  {
    "id": "ftw-ha-release",
    "title": "Prove service continuity through an FGCP firmware upgrade",
    "platform": "FortiOS 7.4.0 • isolated licensed lab or tabletop",
    "source": "https://docs.fortinet.com/document/fortigate/7.4.0/administration-guide/247944/upgrading-fortigates-in-an-ha-cluster",
    "why": "An uninterrupted cluster upgrade coordinates members in sequence. It reduces exposure but cannot promise zero application disruption. Session pickup, inspection behavior and upstream convergence all affect the result. The supported upgrade path and recovery budget determine whether work may continue.",
    "flow": "healthy pair → subordinate upgrade and return → controlled role transition → former primary upgrade → synchronized final state",
    "config": "Disruptive procedure modeled only. Verify release notes, supported hops, management compatibility and tested recovery backups. Review the selected cluster upgrade mode for the exact build. Establish independent console access and single-member capacity. Do not install an image during this worksheet.",
    "verify": "get system status\nget system ha status\ndiagnose sys ha checksum cluster\nget system performance status",
    "expected": "Illustrative: short HTTPS probes miss two intervals while an established transfer resumes without a new handshake. At completion firmware matches and synchronized configuration scopes agree.",
    "fault": "The first returning member is visible but its monitored uplink is down. The next controlled transition would strand internet traffic.",
    "diagnose": "Correlate per-member link state, aggregate status, management reachability and job logs. Escalate according to the supported upgrade procedure. Do not manually initiate another transition or power cycle during an active coordinated upgrade.",
    "lab": "Use a 120-minute window with a 40-minute recovery reserve. Budget 35 minutes per supported hop and 15 for acceptance. Calculate whether two hops fit. Score new HTTP probes, established transfer integrity, UDP sequence gaps and VPN re-establishment separately.",
    "rollback": "Stop before launching a further hop if the reserve is threatened. Use the build-specific recovery plan with matching configuration backups. Verify version, single primary, checksums and traffic before closing.",
    "qa": [
      [
        "Do two modeled hops fit?",
        "No. Seventy minutes plus fifteen for acceptance and forty for recovery totals 125. Extend or split the window before starting."
      ],
      [
        "Why can session pickup still leave an application gap?",
        "Packets in flight, unsupported inspection state and routing convergence can interrupt service despite replicated session entries."
      ],
      [
        "What evidence distinguishes link loss from appliance loss?",
        "Independent console availability and peer membership can remain healthy during a monitored link failure. Compare physical link evidence with heartbeat status."
      ],
      [
        "How do you report downtime accurately?",
        "Separate last success, first recovery, probe interval and transaction impact. A sampling gap bounds the observation rather than measuring exact device downtime."
      ]
    ]
  }
]);
