window.addCases("cisco", "Identity services and guest access", [
  {
    "id": "ise-psn-timeline",
    "title": "EAP-TLS reauthentication • Recover across policy nodes",
    "platform": "ISE 3.2 and Catalyst IOS XE 17.x • distributed PSNs",
    "source": "https://www.cisco.com/c/en/us/td/docs/security/ise/3-2/admin_guide/b_ise_admin_3_2/b_ISE_admin_32_integration.html",
    "why": "A failed Policy Service Node can interrupt a multi-round EAP conversation. The network access device (NAD) decides when to retry or choose another server. A new node may require a fresh EAP exchange. Endpoint link state, active authorization and accounting records can diverge.",
    "flow": "Supplicant → EAPOL → NAD 10.1.0.2 → RADIUS PSN-A .11 or PSN-B .12 → policy decision | accounting → monitoring",
    "config": "On two licensed test PSNs synchronize policies, CA trust and time. Register the NAD with its actual source IP. Bind both PSNs to a dedicated test AAA group for authentication and network accounting. Enable start/stop and a supported interim update interval. Configure a test port for certificate authentication and record its reauthentication and critical access behavior before testing.",
    "verify": "show aaa servers\nshow access-session interface GigabitEthernet1/0/8 details\nshow radius statistics\nISE: Operations → RADIUS → Live Logs",
    "expected": "Illustrative timeline: t0 client begins reauth. t2 NAD retransmits to A. t6 fresh exchange at B. t9 approved access. Reconcile accounting by NAS, endpoint, session ID and timestamp. Record any new ID after a restart.",
    "fault": "Endpoint reports timeout. NAD shows rising requests without replies to A. B has no new authentication record, yet the previous session still shows Authorized.",
    "diagnose": "Align three clocks. At the endpoint capture EAP restart and certificate trust. At the NAD compare server group, retry/dead criteria and port state. On each PSN verify request arrival and response. An explicit Access-Reject is a policy outcome, not evidence that the server is dead.",
    "lab": "Authenticate a disposable client. Isolate only A's lab data path and trigger reauthentication from the supplicant. Record last successful probe and recovery. Confirm a subsequent interim or new Start at B and final Stop on disconnect. Restore A and repeat with a deliberately unauthorized test identity. Record the rejection separately from failover.",
    "rollback": "Restore A connectivity and services, confirm replication, test one new authorized session and verify its accounting before reinstating normal preferences. Restore the test port template.",
    "qa": [
      [
        "Would you reduce all timeouts to one second?",
        "Measure EAP round trips, PKI latency and retransmissions first. Aggressive failover can interrupt valid TLS exchanges and amplify load on B."
      ],
      [
        "Does an authorized port prove accounting continuity?",
        "No. A cached authorization can outlive a PSN outage. Trace interim updates and Stop records, identify gaps and reconcile duplicate starts."
      ],
      [
        "Why not try another PSN after a reject?",
        "The server answered with a decision. Treat rejection as an identity or authorization investigation. A reachable redundant node should enforce equivalent policy."
      ]
    ],
    "design": "Set an outage budget for 200 concurrent reauthentications. Distinguish the old session grace period, time to reestablish service and maximum accounting gap."
  },
  {
    "id": "ise-cert-identity",
    "title": "Certificate identity • Separate TLS trust from directory mapping",
    "platform": "Cisco ISE 3.x • EAP-TLS and test directory",
    "source": "https://www.cisco.com/c/en/us/support/docs/security/identity-services-engine/214975-configure-eap-tls-authentication-with-is.html",
    "why": "A valid certificate proves possession of a trusted private key when TLS succeeds. The selected certificate attribute must still resolve to the intended principal. Mapping a machine certificate into a user-only search scope can deny every workstation after a template change.",
    "flow": "Managed endpoint → certificate chain → ISE certificate authentication profile → directory identity → authorized role",
    "config": "Issue two disposable client certificates from one lab CA. Use the same synthetic CN on both but distinct SAN UPNs, test01@lab.example and test02@lab.example. Create only test01 in the lab directory. Trust the issuing CA for client authentication. Under Identity Management configure a certificate authentication profile using SAN UPN and select it for an isolated EAP-TLS policy requiring directory lookup.",
    "verify": "openssl x509 -in client.pem -noout -subject -issuer -dates -ext subjectAltName\nISE Live Logs → Details → selected identity store and resolved identity",
    "expected": "Both certificates contain recognized issuer and validity fields. Only test01 resolves under the scoped directory policy. Missing principal and invalid chain represent different failure stages.",
    "fault": "After renewal authentication fails despite identical issuer and subject. New certificate has DNS SAN only, while profile expects UPN.",
    "diagnose": "Compare old and new certificate extensions, client authentication usage and revocation results. Confirm the selected identity profile and directory search key. Do not weaken trust checking to address a missing mapped field.",
    "lab": "Use a lab switch and supplicant. Record test01 success and test02 directory failure. Reissue test01 without UPN, repeat and identify the first failed step. Reissue with correct SAN and verify intended group access plus a restricted destination denial.",
    "rollback": "Remove lab identities, revoke test certificates and restore the previous policy selection. Preserve only redacted metadata.",
    "qa": [
      [
        "Why avoid relying on the CN alone?",
        "A template may reuse a display name across different principals. Choose an attribute governed by issuance policy and verify uniqueness in the directory."
      ],
      [
        "What if server validation fails before client lookup?",
        "Confirm the supplicant trusts the PSN chain and permitted server names. The client can terminate TLS before the directory is queried."
      ]
    ]
  },
  {
    "id": "ise-cwa-path",
    "title": "Guest onboarding • Repair a captive portal redirect loop",
    "platform": "ISE 3.3 and Catalyst wired central web authentication",
    "source": "https://www.cisco.com/c/en/us/td/docs/security/ise/3-3/admin_guide/b_ise_admin_3_3/b_ISE_admin_33_guest.html",
    "why": "Initial MAB can authorize only a bootstrap role. The switch redirects selected browsing traffic while portal and DNS traffic must reach their destinations. Portal completion and replacement of the network authorization are separate milestones.",
    "flow": "Guest 10.2.0.10 → access port → DNS .53 → PSN .11 portal → CoA → guest role",
    "config": "On an isolated guest VLAN provide DHCP, DNS and a trusted portal name. In ISE create a guest portal and CWA authorization profile referencing a locally defined switch redirect ACL. On wired IOS XE exclude DNS and PSN portal traffic from redirection before selecting ordinary HTTP. Enforce permitted reachability separately. Place the completed-guest rule above initial redirect authorization.",
    "verify": "show access-session interface GigabitEthernet1/0/9 details\nshow access-lists\nISE Live Logs → initial MAB and post-portal authorization",
    "expected": "Initial session shows a redirect URL and ACL. After guest acceptance a new authorization decision returns the guest profile without a redirect. Corporate test resources remain denied.",
    "fault": "Portal reports success, but the next HTTP request opens the portal again. Only the original MAB appears in Live Logs.",
    "diagnose": "If no reauthorization arrives, investigate CoA delivery, NAD identity and dynamic authorization trust. If another MAB appears, compare rule order and completed-guest state. Check DNS and certificate trust earlier if the portal never loads.",
    "lab": "Use a fresh lab endpoint and a plain HTTP test page. Capture initial ACL name and returned portal host. Complete onboarding and compare session details. Reorder the two lab rules to reproduce repeated redirection, restore precedence and retest with a new guest.",
    "rollback": "Expire the test account and guest session. Restore the guest-only template, remove temporary ACL references and verify an unauthenticated device still lacks corporate reachability.",
    "qa": [
      [
        "Does deny in a wired redirect ACL mean drop?",
        "In this redirect context it excludes the matched traffic from redirection. A separate access policy must enforce what can actually pass."
      ],
      [
        "Why avoid using a random HTTPS site as the first test?",
        "TLS hostname checks and browser security policies can obscure interception behavior. A controlled HTTP URL isolates initial redirection from portal TLS validation."
      ]
    ]
  }
]);
window.addCases("cisco", "Campus link and endpoint resilience", [
  {
    "id": "cat-udld",
    "title": "UDLD • Investigate a one-way fiber alert",
    "platform": "Catalyst 9000 IOS XE 17.x • supported Ethernet ports",
    "source": "https://www.cisco.com/c/en/us/td/docs/switches/lan/c9000/lyr2-fwd/cdp-lldp-mac-udld/cdp-lldp-mac-udld-configuration-guide/c-configure-udld.html",
    "why": "Optical carrier can remain present while one direction stops carrying valid frames. UDLD peers exchange identity and echo information. Aggressive behavior can disable a previously bidirectional link when neighbor verification fails, even before a conventional availability probe identifies the risk.",
    "flow": "Distribution Te1/1/1 ⇄ two optical strands ⇄ access Te1/1/1",
    "config": "On both isolated devices with console access and compatible optics:\ninterface TenGigabitEthernet1/1/1\n udld port aggressive",
    "verify": "show udld neighbors\nshow udld interface TenGigabitEthernet1/1/1\nshow interfaces status err-disabled\nshow interfaces transceiver detail",
    "expected": "A working pair reports bidirectional neighbor state with the intended remote device and port. Compare both receive levels to the opposite transmitter.",
    "fault": "Following patching one side reports UDLD-related disablement. The opposite switch still shows local optical signal.",
    "diagnose": "Match cable labels against reported neighbor IDs, check recent module events and compare per-direction optical readings. Distinguish broken fiber from a remote processor outage or mismatched patch panel. Carrier alone cannot verify remote echo.",
    "lab": "Use a spare isolated switch pair. Confirm stable bilateral discovery. Replay supplied evidence A receives −4 dBm and B receives below sensitivity. Trace which strand carries the impaired direction. Replace the simulated fault with a known-good lab jumper and verify identity on both ends. Never inspect a live connector directly.",
    "rollback": "After correcting the fault, recover only the affected isolated interface using the platform procedure. Restore original UDLD settings, then verify adjacency and error deltas.",
    "qa": [
      [
        "Why is loop guard still useful?",
        "It reacts to missing expected spanning-tree information on eligible ports. UDLD verifies link-neighbor behavior. Their scopes overlap only partially."
      ],
      [
        "Would automatic recovery solve an intermittent fault?",
        "It can repeatedly reintroduce a defective path. Establish directional health and a recurrence alert before enabling unattended recovery."
      ]
    ]
  },
  {
    "id": "cat-ipsg",
    "title": "IP Source Guard • Admit a static endpoint after replacement",
    "platform": "Catalyst 9000 IOS XE 17.x • IPv4 DHCP snooping binding mode",
    "source": "https://www.cisco.com/c/en/us/td/docs/switches/lan/c9000/sec-crypto/fhs-sisf/fhs-and-sisf-configuration-guide/ip-source-guard.html",
    "why": "Source validation on an untrusted port can drop IP traffic even when the VLAN and MAC table look correct. A static device never completes DHCP, so a binding-based design needs explicit ownership of address, VLAN and port.",
    "flow": "Static test terminal 10.4.0.50 → Gi1/0/10 VLAN 104 → 10.4.0.1",
    "config": "On a spare switch with DHCP snooping already healthy for VLAN 104, substitute the actual endpoint MAC:\nip source binding 0011.2233.4455 vlan 104 10.4.0.50 interface GigabitEthernet1/0/10\ninterface GigabitEthernet1/0/10\n ip verify source",
    "verify": "show ip source binding\nshow ip verify source\nshow mac address-table interface GigabitEthernet1/0/10",
    "expected": "Static binding maps the exact VLAN, IP and interface. The approved host reaches its gateway. A different unbound source IP on that port fails.",
    "fault": "Maintenance moved the host to Gi1/0/11. Link and MAC learning look correct, but the binding still points at Gi1/0/10.",
    "diagnose": "Compare physical port and assigned VLAN with the installed source filter and snooping database. Check ARP inspection separately. A learned MAC is not proof of permitted IPv4 source traffic.",
    "lab": "Use one isolated Linux endpoint. Confirm operation on port 10. Apply the same source guard on unused port 11 and move the host. Record failed gateway tests. Update the binding under console access and verify normal connectivity using the approved IP. Test a spare unauthorized address without touching any other host.",
    "rollback": "Return the terminal and binding to the original port. Remove residual test bindings and confirm snooping state on the original VLAN.",
    "qa": [
      [
        "Does IP-only filtering prove MAC identity?",
        "No. Verify which hardware filter mode is applied. IP-plus-MAC checking has additional requirements and does not replace authenticated access."
      ],
      [
        "How would you prevent a replacement outage?",
        "Make the port and address binding part of the asset record. Include before-and-after source-filter verification in the field change ticket."
      ]
    ]
  },
  {
    "id": "cat-poe",
    "title": "PoE • Resolve access-point power admission after a PSU loss",
    "platform": "Catalyst 9300 IOS XE 17.17.x • PoE-capable hardware",
    "source": "https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-17/configuration_guide/int_hw/b_1717_int_and_hw_9300_cg/configuring_poe.html",
    "why": "A new AP may boot with reduced functionality while requesting more power through discovery protocols. Budget the switch's allocated draw and each port's supported class under a failed supply. Healthy data forwarding does not guarantee sufficient power.",
    "flow": "Switch supply budget → port controller → powered AP → negotiated radio profile",
    "config": "On one spare PoE port with a supported test AP:\ninterface GigabitEthernet1/0/18\n power inline auto\n! Worksheet: 12 APs request 30 W each, degraded usable budget 300 W",
    "verify": "show power inline\nshow power inline GigabitEthernet1/0/18 detail\nshow environment all\nshow lldp neighbors detail",
    "expected": "Twelve allocations need 360 W. The degraded budget covers only ten 30 W reservations before other powered endpoints. Verify actual model limits and reserve.",
    "fault": "After maintenance two APs lose radios. Uplink throughput is normal and aggregate idle draw is only 195 W.",
    "diagnose": "Compare available power, allocation, consumption and operational status. Correlate AP events and cable pairs with negotiated LLDP or CDP data. Distinguish total budget exhaustion from a single-port class limit.",
    "lab": "Connect one lab AP and capture the change in allocated and measured power from startup through idle. Recalculate for a phone sharing the degraded budget at 15 W. Model a supply failure on paper. Identify which critical AP placements cannot lose service together.",
    "rollback": "Restore saved port settings and reconnect only the original lab device. Confirm expected radio state and switch power reserve.",
    "qa": [
      [
        "Would a higher static port reservation create capacity?",
        "It can change admission priorities but does not increase supply capacity. Check the system budget and physical port capability first."
      ],
      [
        "How would you validate a stack design?",
        "Map APs to actual power domains and supported sharing behavior. Test the loss of each domain against coverage requirements rather than averaging across all members."
      ]
    ],
    "design": "Plan an AP refresh with redundant coverage, a 15% reserve and one failed power supply. Explain how your placement keeps the production floor covered."
  },
  {
    "id": "xe-vrrp-families",
    "title": "VRRPv3 • Recover a split IPv4 and IPv6 gateway role",
    "platform": "IOS XE routing platforms • VRRPv3 dual-stack support required",
    "source": "https://www.cisco.com/c/en/us/td/docs/routers/ios-xe/network-services/network-services/m_fhrp-vrrpv3-xe.html",
    "why": "VRRPv3 maintains election state per address family. A virtual IPv4 address can move while the IPv6 gateway remains on another device. This may be intentional load sharing, or a failure if one device lacks upstream IPv6 reachability.",
    "flow": "Dual-stack client → shared VLAN 106 → routers A and B → two upstream test networks",
    "config": "On supported isolated routers enable VRRPv3 with fhrp version vrrp v3. Configure IPv4 group 6 with VIP 10.6.0.1 and IPv6 group 6 with virtual link-local FE80::6. Use physical 10.6.0.2 and .3 /24, distinct IPv6 link-local addresses and prefix 2001:db8:6::/64. Give A priority 120 and B 100 in each family. Configure the client with explicit virtual gateways for this trial.",
    "verify": "show vrrp brief\nshow vrrp\nshow ipv6 neighbors\nshow ip arp",
    "expected": "A holds both roles initially. Lowering only A's IPv6 priority below B's with preemption enabled moves the IPv6 role independently. Host gateway addresses remain fixed.",
    "fault": "IPv4 traffic follows A after recovery but IPv6 exits B. The two devices report different per-family priorities.",
    "diagnose": "Compare family-specific state, virtual link-local address and preemption. Check the host's actual IPv6 default router learned through advertisements or static configuration. Test upstream reachability independently.",
    "lab": "Use two licensed virtual routers and a Linux host. Run parallel family-specific pings to remote loopbacks. Change only the test IPv6 priority, record role and loss interval, then inspect ip -6 route on the host. Verify both directions before restoring aligned priorities.",
    "rollback": "Restore the original priorities and client default routes. Confirm the elected device for each family and remove isolated test advertisements.",
    "qa": [
      [
        "Does the same group number force synchronized elections?",
        "The address families exchange separate control information. Ensure configuration and upstream tracking reflect the required ownership for each family."
      ],
      [
        "Why might an IPv6 host ignore the expected gateway?",
        "A different router advertisement can install another default. Verify the selected route and link-local next hop on the endpoint."
      ]
    ]
  }
]);
window.addCases("cisco", "Routed cores and provider services", [
  {
    "id": "xe-eigrp-dual",
    "title": "EIGRP DUAL • Predict a local successor change",
    "platform": "IOS XE classic IPv4 EIGRP • single AS lab",
    "source": "https://www.cisco.com/c/en/us/td/docs/routers/ios-xe/ip-routing/b-ip-routing/m_ire-enhanced-igrp.html",
    "why": "A backup path can have a worse total metric yet qualify as loop-free. Compare the neighbor's reported distance to the local feasible distance, not just its total cost. Feasible distance is historical during the current passive period and can differ from the current best metric.",
    "flow": "R1 → R2 or R3 → shared destination 10.71.0.0/24",
    "config": "On R1 with two connected /30s and a matching EIGRP peer on each remote end:\nrouter eigrp 71\n network 192.0.2.0 0.0.0.3\n network 192.0.2.4 0.0.0.3\n! R2 and R3 advertise the destination through their own lab interfaces.",
    "verify": "show ip eigrp neighbors\nshow ip eigrp topology all-links\nshow ip route 10.71.0.0",
    "expected": "For illustrative (total/reported) values R2 (100/70), R3 (130/90) and feasible distance 100, R3 satisfies 90 < 100. A reported distance of exactly 100 fails.",
    "fault": "Both neighbors advertise the destination. After loss of R2 the prefix briefly goes active instead of using R3 immediately.",
    "diagnose": "Inspect the pre-failure topology including non-feasible paths. Compare reported distance to the recorded feasibility threshold. If no feasible successor exists, DUAL must coordinate a new result through queries.",
    "lab": "In three licensed IOS XE lab routers use separate links to R1 and a common test subnet behind R2 and R3. Vary downstream interface delay rather than physical speed. Capture both metric pairs before disconnecting only R1–R2. Compare failover timing and route state with the arithmetic fixture.",
    "rollback": "Reconnect R2 and restore recorded delay settings. Confirm stable neighbors and the intended passive topology entry.",
    "qa": [
      [
        "Does variance make every alternate eligible?",
        "No. An unequal-cost path must meet feasibility and configured variance and path limits. Raising variance cannot certify a potentially looping route."
      ],
      [
        "Does Active indicate a healthy forwarding path?",
        "It denotes an ongoing diffusing computation. Stable destinations normally appear Passive even while they carry traffic."
      ]
    ]
  },
  {
    "id": "xe-stub-boundary",
    "title": "EIGRP stub • Bound branch queries without hiding a transit site",
    "platform": "IOS XE classic EIGRP • stub routing feature",
    "source": "https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/iproute_eigrp/configuration/xe-16/ire-xe-16-book/ire-eigrp-stub-rtg.html",
    "why": "A receiving peer that recognizes a stub avoids sending it route queries. The stub also controls which routes it advertises. Applying the role to a site that provides backup transit can remove precisely the recovery path the architect intended.",
    "flow": "Hub H → branch S → branch LAN 10.72.0.0/24 | optional downstream router D",
    "config": "Configure only on a dedicated branch with upstream 192.0.2.1/30 and local gateway 10.72.0.1/24:\nrouter eigrp 72\n network 192.0.2.0 0.0.0.3\n network 10.72.0.0 0.0.0.255\n passive-interface GigabitEthernet2\n eigrp stub connected summary",
    "verify": "show ip eigrp neighbors detail\nshow ip eigrp topology\nshow ip protocols",
    "expected": "Hub learns the connected site LAN. A separate internal EIGRP route learned from D is not among connected and summary advertisements in this model.",
    "fault": "A recently converted stub still advertises its user LAN. A downstream warehouse prefix disappears from the hub.",
    "diagnose": "Check whether the warehouse route is learned, static, connected or summarized. Compare the stub's advertisement classes and evidence at the hub. Identify any intentional downstream dependence before choosing a change.",
    "lab": "Build H and S, verify stub indication at H and ping a LAN host. Attach D using another non-passive test link and advertise 10.72.8.0/24. Compare S and H. In a saved test clone remove the stub restriction and confirm the downstream prefix appears. Record adjacency disruption.",
    "rollback": "Restore the isolated baseline and remove D. Revalidate upstream advertisement classes before considering any role change elsewhere.",
    "qa": [
      [
        "Can a summary conceal a failed downstream subnet?",
        "Yes. A surviving contributor may keep the covering advertisement alive. Monitor critical components and inspect discard handling for holes."
      ],
      [
        "Why not enable stub at every small site?",
        "The appropriate criterion is forwarding role. A small dual-connected transit site may still have to propagate learned routes for failover."
      ]
    ],
    "design": "Classify a 30-site estate by transit obligations. Show how a site moving from leaf to regional recovery hub changes the permitted query and advertisement design."
  },
  {
    "id": "xe-isis-level",
    "title": "IS-IS • Restore an L1 site's exit through a valid attached router",
    "platform": "Catalyst 9000 IOS XE 17.x • IS-IS routing support",
    "source": "https://www.cisco.com/c/en/us/td/docs/switches/lan/c9000/lyr3-fwd/isis/is-is-configuration-guide/is-is.html",
    "why": "A Level 1 router can use an attached Level 1/2 router for destinations outside its area. A healthy local adjacency alone does not establish that the border remains attached to the Level 2 backbone. Contrast the local LSP with the inter-area path.",
    "flow": "L1 edge area 49.0001 → L1/L2 border → L2 core area 49.0002",
    "config": "Edge fragment for a numbered test interface:\nrouter isis CAMPUS\n net 49.0001.0000.0000.0001.00\n is-type level-1\ninterface GigabitEthernet1/0/1\n no switchport\n ip address 192.0.2.1 255.255.255.252\n ip router isis CAMPUS\n! Border system ID ends 0002. Core ends 0003.",
    "verify": "show isis neighbors\nshow isis database detail\nshow ip route isis\nshow ip route 0.0.0.0",
    "expected": "With a valid cross-area L2 adjacency and default attached-bit behavior, the edge can install an IS-IS default via the border. Local L1 routes survive loss of external attachment.",
    "fault": "An edge can ping the border but loses all remote prefixes. The L1 neighbor remains Up and the previous default has disappeared.",
    "diagnose": "Inspect the border's L2 neighbors and its attached indication in the L1 database. Separate adjacency failure from deliberate attached-bit suppression or explicit default origination policy.",
    "lab": "Use three supported lab routers. Connect border .2 to core over 192.0.2.4/30. Advertise a remote core loopback and verify edge lookup. Isolate only the border-core link. Compare L1 neighbor, LSP and default before and after convergence. Restore and test a remote ping with a known return path.",
    "rollback": "Restore backbone connectivity first. Verify both levels and remote reachability before removing the three disposable routing instances.",
    "qa": [
      [
        "Why can L2 peer across distinct area addresses?",
        "L2 forms the inter-area topology. L1 adjacency requires compatible area membership, while L2 can connect different areas."
      ],
      [
        "Would a permanent static default fix this incident?",
        "It could hide the lost attachment and forward into a dead end. Establish an actual external path or use conditional origination."
      ]
    ]
  },
  {
    "id": "xe-vpnv4",
    "title": "MPLS L3VPN • Trace a missing route from CE to VPNv4 and back",
    "platform": "Catalyst 9000 IOS XE 17.x • MPLS-capable models and entitlement required",
    "source": "https://www.cisco.com/c/en/us/td/docs/switches/lan/c9000/mpls/mpls-configuration-guide/mpls-layer-3-vpn.html",
    "why": "An RD makes customer prefixes distinct in the VPNv4 control plane. Route targets determine import policy. End-to-end delivery also requires usable transport toward the egress PE and a VPN label that identifies the forwarding context.",
    "flow": "CE1 → PE1 VRF RED → P → PE2 VRF RED → CE2",
    "config": "On PE1 of a prebuilt IGP, MPLS and MP-BGP lab:\nvrf definition RED\n rd 65000:101\n address-family ipv4\n  route-target export 65000:71\n  route-target import 65000:71\n exit-address-family\n! PE2 uses RD 65000:102 and the same target. Enable VPNv4 extended community exchange between PEs.",
    "verify": "show bgp vpnv4 unicast all\nshow ip route vrf RED\nshow mpls forwarding-table\nshow mpls ldp neighbor",
    "expected": "PE2 learns 10.73.1.0/24 with RD 65000:101 and target 65000:71. Its RED table installs the route. An unrelated BLUE VRF does not.",
    "fault": "PE2 VPNv4 contains the prefix but RED has no route. PE2 imports 65000:17 while the received target ends in 71.",
    "diagnose": "Inspect attachment VRF, CE route export, transmitted communities, receiving import and next-hop reachability in that order. If RED installs the route but traffic fails, trace labels to the remote loopback and verify CE return routing.",
    "lab": "Build RED sites on 10.73.1.0/24 and 10.73.2.0/24 in an isolated licensed topology. Originate the CE-connected networks into the corresponding BGP VRF families. Test matching imports, introduce the transposed import on PE2 in a clone, then restore and verify both directions plus BLUE isolation.",
    "rollback": "Restore VRF import sets before removing test CE adjacency. Confirm no shared target was accidentally added to BLUE.",
    "qa": [
      [
        "Why do two labels often appear at ingress?",
        "The transport label steers traffic toward the egress PE. The VPN label selects forwarding treatment there. Penultimate-hop popping can change the observed stack near egress."
      ],
      [
        "Can identical RDs enforce isolation?",
        "No. Import targets and policy govern distribution. Unique RDs can help preserve distinct paths for the same prefix."
      ]
    ]
  },
  {
    "id": "xe-sr-index",
    "title": "Segment Routing • Resolve a prefix SID across unequal global blocks",
    "platform": "IOS XE Segment Routing with IS-IS • SR-MPLS capable platform",
    "source": "https://www.cisco.com/c/en/us/td/docs/routers/ios-xe/segment-routing/segment-routing-guide/m_seg-routing-isis.html",
    "why": "A prefix-SID index can be common across the domain while its local label differs by router. Derive the outgoing transport label using the next router's advertised global block when the SID is an index. Check capacity before assuming every node can represent it.",
    "flow": "Ingress A → transit B → transit C → egress D loopback 10.74.0.4/32",
    "config": "On a supported isolated IS-IS topology enable MPLS segment routing under the routing process, advertise loopback prefixes and assign index 104 to D's /32. Use a single contiguous SRGB per node. Worksheet: A 16000–23999, B 20000–27999, C 24000–31999. Treat these as model ranges until platform reservations are checked.",
    "verify": "show isis database detail\nshow mpls forwarding-table\nshow ip route 10.74.0.4",
    "expected": "For advertised index 104, B expects 20104 and C expects 24104. A's outgoing label toward B is 20104. PHP can remove the label before D.",
    "fault": "A trace shows different label values along the route. An inventory script flags corruption because it compares every hop to 16104.",
    "diagnose": "Confirm the advertisement carries an index rather than an absolute value. Check each node's SRGB bounds and forwarding entry. Compare each outgoing label to its receiving neighbor's expectation.",
    "lab": "Use four licensed nodes or model their forwarding tables. Change B's worksheet block to only 100 labels and identify why index 104 cannot fit. Restore the original block and compare predicted labels with the transit rows. Trace B→C separately from C→D.",
    "rollback": "Restore saved SR assignments and IGP settings without changing shared label reservations. Verify original loopback reachability and transport labels.",
    "qa": [
      [
        "Does a prefix SID prescribe a physical path?",
        "Normally it follows the selected algorithm toward a prefix. A specific adjacency or traffic engineering policy is needed to constrain individual links."
      ],
      [
        "Why standardize SRGBs if unequal ranges work?",
        "Uniform blocks simplify troubleshooting and reduce tool assumptions. Still validate platform reservations and supported sizes before standardizing."
      ]
    ],
    "design": "Plan coexistence with legacy label distribution. Identify transport continuity checks, reserved label ranges and the point at which a pilot can safely revert."
  }
]);
window.addCases("cisco", "ACI and multisite forwarding", [
  {
    "id": "aci-arp",
    "title": "ACI • Locate a silent endpoint without flooding every bridge domain",
    "platform": "Cisco APIC and ACI leaf fabric • hardware-backed lab for forwarding tests",
    "source": "https://www.cisco.com/c/en/us/support/docs/technical-details/222179-understand-arp-flooding-and-arp-gleaning.html",
    "why": "ARP flooding and unknown unicast forwarding are distinct bridge-domain choices. With a routed subnet and ARP suppression behavior, the fabric can generate a glean request to discover an unknown target. A silent host with the wrong gateway or missing subnet context can remain invisible.",
    "flow": "EPG A host 10.81.0.10 → ingress leaf → fabric lookup → target leaf → silent .20",
    "config": "In an isolated APIC tenant create VRF LAB, bridge domain BD81 and subnet 10.81.0.1/24 with unicast routing. Bind one EPG to two test access paths on different leaves with valid VLAN encapsulations. Start with ARP flooding disabled and hardware proxy for unknown unicast. Record both settings separately.",
    "verify": "Leaf: show endpoint ip 10.81.0.20\nLinux client: ip neigh show\nLinux target: tcpdump -ni eth0 arp",
    "expected": "Simulated evidence (Device tested: 0): The first conversation triggers discovery. After a response, the target IP and MAC resolve to the intended leaf path. Flooding behavior and endpoint learning are separate observations.",
    "design": "Precondition: confirm Bridge Domain unicast routing and target EPG static path encapsulation match before troubleshooting silent endpoints. Risk & Rollback: enabling global ARP flooding increases BUM load; restore initial BD proxy/ARP-suppression and clean test static bindings on completion.",
    "fault": "After migration .20 is absent from the endpoint table. The physical interface is up but the target sees no ARP requests.",
    "diagnose": "Identify the exact EPG path and encapsulation, check bridge-domain subnet and tenant VRF, then inspect whether the target receives a request and replies. Compare the endpoint record before and after the target originates traffic.",
    "lab": "Use two lab hosts. Start the target with a clean neighbor table and capture requests while the client pings it. Compare discovery with a target-originated ping. In a clone remove only the target static path binding, retest and restore it. Record the first working packet and endpoint location.",
    "rollback": "Restore the original binding and ARP settings. Remove the isolated tenant only after verifying no shared path dependencies.",
    "qa": [
      [
        "Why might enabling flooding appear to solve it?",
        "It changes who receives discovery traffic. It can conceal subnet or endpoint-learning issues and increase broadcast load across the domain."
      ],
      [
        "Does a present MAC establish IP reachability?",
        "No. Verify IP-to-MAC association, VRF, gateway and remote path. A stale MAC location can still point to the wrong interface."
      ]
    ]
  },
  {
    "id": "aci-contract",
    "title": "ACI contracts • Prove the consumer and provider port semantics",
    "platform": "Cisco ACI • enforced VRF, separate EPGs",
    "source": "https://www.cisco.com/c/en/us/products/collateral/networking/cloud-networking/application-centric-infrastructure/contract-guide.html",
    "why": "A contract expresses communication between policy groups. A client starts with an ephemeral source port and a known server destination port. Reversing those fields can break every new connection despite complete endpoint and route learning.",
    "flow": "FrontEnd EPG 10.82.1.10:51000 → contract HTTPS → API EPG 10.82.2.20:443",
    "config": "In a disposable tenant create two routed bridge domains in one enforced VRF with .1/24 gateways. Assign distinct EPGs. Add a TCP filter with destination 443, source unspecified. Attach to one subject with bidirectional application and reverse filter ports enabled. FrontEnd consumes and API provides. Exclude preferred-group and broad inherited exceptions in this fixture.",
    "verify": "APIC: inspect deployed contract, subject and filter entries\nLeaf: show zoning-rule\nClient: curl --max-time 4 https://api.lab/",
    "expected": "Simulated evidence (Device tested: 0): The forward entry matches destination 443 and the return entry reverses port direction. HTTPS succeeds. A test listener on 8443 remains unreachable.",
    "fault": "DNS resolves and both endpoints appear on the correct leaves. A generated rule matches source 443 toward API. The client SYN uses 51000.",
    "diagnose": "Check consumer and provider classes, effective contract scope, subject direction and deployed filter fields. Verify the return rule independently. A GUI contract object does not establish correct policy deployment.",
    "lab": "Run listeners on API ports 443 and 8443 using lab certificates. Record both tests. In a cloned subject set source 443 instead of destination 443. Compare the failing tuple and rule, then restore and verify negative coverage with the unused port.",
    "rollback": "Withdraw the cloned subject and restore approved attachments. Verify that no broad temporary contract remains between application tiers.",
    "qa": [
      [
        "Is reverse filtering identical to a stateful firewall?",
        "A reverse policy entry describes allowed headers. Do not infer session semantics solely from bidirectional filter programming. Verify platform stateful features separately."
      ],
      [
        "Why check policy classes as well as IP addresses?",
        "A mistaken EPG binding changes the classes used for enforcement even when addresses and default gateways are correct."
      ]
    ],
    "design": "Design contracts for a three-tier application with shared DNS. Include explicit consumers, providers, test ports and a negative path preventing direct web-to-database access."
  },
  {
    "id": "aci-l3out",
    "title": "ACI L3Out • Separate external route import from security classification",
    "platform": "Cisco ACI • routed L3Out and enforced VRF",
    "source": "https://www.cisco.com/c/en/us/support/docs/cloud-systems-management/application-policy-infrastructure-controller-apic/218046-troubleshoot-aci-external-forwarding.html",
    "why": "An external EPG subnet can classify traffic for contracts. Route exchange depends on separate controls, including protocol policy and enabled import or export enforcement. A learned path does not automatically classify its source as a permitted external group.",
    "flow": "External CE 192.0.2.2 → border leaf .1/30 → external EPG → application EPG 10.83.0.20",
    "config": "In a licensed ACI sandbox create an L3Out in VRF LAB with a routed /30 and eBGP CE advertising 10.183.0.0/24. Define that prefix under an external EPG with External Subnets for the External EPG. Allow only HTTPS consumption from this EPG. Advertise the application subnet 10.83.0.0/24 using the intended BD association and export policy.",
    "verify": "Border leaf: show ip route vrf LAB:LAB\nBorder leaf: show zoning-rule\nCE: show ip bgp 10.83.0.0",
    "expected": "Simulated evidence (Device tested: 0): CE sees the application return prefix and border leaf has the external client route. Only clients classified into the authorized external EPG can open the test service.",
    "design": "Precondition: verify External EPG (`l3extInstP`) subnet classification separately from BGP/OSPF import/export route control. Risk & Rollback: avoid overly broad 0.0.0.0/0 classification unless scoped carefully; restore baseline external prefix lists and verify route counts on border leaves.",
    "fault": "Both routing tables contain the expected /24s. Only 10.183.0.128/25 reaches the service. EPG classification was configured for that half alone.",
    "diagnose": "Compare one working and one failing source. Inspect most-specific external subnet classification and effective contracts before changing BGP. If the route is absent instead, check import policy, peer and next-hop resolution.",
    "lab": "Use CE clients .10 and .140. Start with the narrow classification and compare requests. Correct the external EPG to the approved /24. Verify both succeed and a separate unapproved prefix remains denied. Confirm routing stayed stable throughout.",
    "rollback": "Restore original external policy and withdraw only disposable advertisements. Compare pre/post route counts and active contracts.",
    "qa": [
      [
        "Why avoid classifying everything as 0.0.0.0/0?",
        "A broad class can include unanticipated external sources. Use explicit ownership boundaries and account for more-specific classifiers."
      ],
      [
        "Could a successful border-leaf ping be misleading?",
        "The source and policy context differ from a tenant workload. Test the actual client identity and return destination through the deployed contract."
      ]
    ]
  },
  {
    "id": "nxos-msite",
    "title": "Nexus EVPN Multi-Site • Separate DCI health from site isolation",
    "platform": "Nexus 9000 NX-OS 10.3(x) • supported Multi-Site border gateways",
    "source": "https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/103x/configuration/vxlan/cisco-nexus-9000-series-nx-os-vxlan-configuration-guide-release-103x/m_configuring_multisite_93x.html",
    "why": "A border gateway must reach its local fabric and the remote site. If local-facing links fail while inter-site reachability survives, continuing to attract remote traffic toward the isolated gateway can create a black hole. Tracking must describe actual failure domains.",
    "flow": "Site 1 leaf → BGW-A or BGW-B → routed DCI → Site 2 BGW → remote leaf",
    "config": "Use a prebuilt licensed Multi-Site topology with two border gateways in Site 1. Assign lab VNI 1084 and distinct site IDs. On the isolated BGW designate only local fabric-facing routed uplinks for fabric tracking and routed inter-site links for DCI tracking. Example interface fragments:\ninterface Ethernet1/1\n evpn multisite fabric-tracking\ninterface Ethernet1/2\n evpn multisite dci-tracking",
    "verify": "show nve multisite fabric-links\nshow nve multisite dci-links\nshow nve peers\nshow bgp l2vpn evpn summary",
    "expected": "Simulated evidence (Device tested: 0): Both link classes are healthy before testing. On isolation of A's last local tracked path, forwarding should converge through B for the protected tenant. Observe actual withdrawal behavior on the target release.",
    "fault": "Remote clients lose a subset of flows after local maintenance. DCI sessions remain established on A despite no valid local forwarding path.",
    "diagnose": "Audit tracking membership against physical links. Compare local VTEP reachability, BGW advertisements and remote next hops. Check whether an unrelated live link incorrectly masks the aggregate local failure.",
    "lab": "Use hosts 10.84.0.10 and .20 across two test sites. Record ten flows and both gateway counters. Disconnect only A's virtual fabric uplink in the isolated model. Measure remote recovery through B. Restore it before testing A's DCI loss. Record changes independently.",
    "rollback": "Reattach links individually, wait for stable peer and route state, then validate balanced new flows and tenant isolation. Restore saved interface classifications.",
    "design": "Precondition: maintain independent fabric-tracking and dci-tracking interface classes across dual border gateways per site to avoid split-brain blackholing. Operational risk: stretching L2 VNIs blindly expands broadcast and mobility failure domains; limit L2 stretch to documented workloads and reserve deterministic L3 Anycast VIP/PIP convergence.",
    "qa": [
      [
        "Why not infer fabric health from DCI BGP alone?",
        "The remote neighbor proves a control path to the gateway. It cannot prove the gateway still reaches its local endpoints."
      ],
      [
        "Would you stretch every VNI by default?",
        "Extend only services with a documented L2 requirement. A smaller inter-site scope reduces shared flooding, mobility and failure exposure."
      ]
    ]
  }
]);
window.addCases("cisco", "Meraki and Catalyst WAN operations", [
  {
    "id": "mx-registry",
    "title": "Meraki Auto VPN • Distinguish registry reachability from peer establishment",
    "platform": "Meraki MX Auto VPN • licensed Dashboard lab, firmware-dependent status labels",
    "source": "https://documentation.meraki.com/SASE_and_SD-WAN/MX/Troubleshooting_and_Support/Troubleshooting/Site-to-Site_VPN_Troubleshooting",
    "why": "MX peers coordinate through the VPN registry. Successful Dashboard connectivity, successful registration and a working peer tunnel are different checks. Upstream NAT behavior can prevent stable peer mappings despite normal Internet access.",
    "flow": "Branch MX → upstream NAT → VPN registry ⇄ hub MX | branch ⇄ encrypted peer path ⇄ hub",
    "config": "In an authorized two-MX sandbox select a hub advertising 10.91.0.0/24 and a spoke advertising 10.92.0.0/24. Configure automatic NAT traversal on the test connection. Record upstream address ownership, both registered endpoints and participating subnets. Use current Dashboard firewall requirements for the actual organization.",
    "verify": "Dashboard → VPN status and event log\nCompare WAN captures at the upstream lab router\nLinux spoke: ip route get 10.91.0.10",
    "expected": "Dashboard and registry are reachable and the peer becomes connected. A spoke client can reach the authorized hub listener. Keep separate timestamps for all three events.",
    "fault": "Dashboard is green and the registry responds. One peer never establishes after the upstream router is replaced. Simulated evidence shows different external mappings toward different destinations.",
    "diagnose": "Check registered public address and port, WAN packet direction, upstream NAT behavior and peer status. If the tunnel is healthy, investigate overlapping prefixes, participation flags and VPN policy instead.",
    "lab": "Run a controlled HTTPS probe between lab clients .10 in each /24. Collect a baseline from both Dashboard networks. Compare the incident fixture with a second scenario showing a healthy tunnel but an unadvertised spoke LAN. Toggle only the disposable LAN participation flag and observe the forwarding change.",
    "rollback": "Restore the original advertised test prefixes and upstream configuration. Confirm the peer recovers without opening unrelated inbound services.",
    "qa": [
      [
        "Will changing the local subnet solve a failed registry check?",
        "Usually no. Registry communication depends on the WAN path. Resolve that before analyzing exported private prefixes."
      ],
      [
        "When consider manual NAT traversal?",
        "If automatic traversal is incompatible with a controlled upstream NAT design, evaluate the documented stable mapping configuration. Confirm both endpoints and ownership before scheduling changes."
      ]
    ]
  },
  {
    "id": "mx-ha-vip",
    "title": "Meraki MX • Separate LAN heartbeats from shared WAN identity",
    "platform": "Meraki MX routed warm spare • supported matching pair and Dashboard access",
    "source": "https://documentation.meraki.com/SASE_and_SD-WAN/MX/Design_and_Configure/Deployment_Guides/MX_Warm_Spare_-_High_Availability_Pair",
    "why": "A routed pair uses LAN heartbeat communication to coordinate roles. A WAN virtual IP can preserve the public identity across failover when upstream addressing supports it. The two mechanisms solve different problems.",
    "flow": "Lab clients → access VLANs carrying heartbeat → MX pair → provider subnet → test listener",
    "config": "Use a dedicated Dashboard network with a compatible spare. Model one upstream /29 with router .1, primary .2, spare .3 and shared .4. Use actual assigned addresses on an authorized Internet-facing lab. Configure warm spare by serial number, select virtual uplink addressing where supported and verify both devices have a valid LAN adjacency.",
    "verify": "Dashboard appliance status → warm spare roles\nDashboard packet capture on test LAN: ip proto 112\nTest listener: compare observed client address before and after role change",
    "expected": "Exactly one active appliance forwards and the receiver sees the shared address absent additional upstream NAT. A fresh request succeeds after the spare activates. Existing application recovery is measured independently.",
    "fault": "Both appliances remain cloud reachable but each appears active. Recent access-switch changes removed a common LAN forwarding path.",
    "diagnose": "Check VLAN reachability, spanning-tree state and heartbeat visibility from each member. Do not start by changing WAN VIPs. Verify that apparent dual activity is current rather than delayed Dashboard reporting.",
    "lab": "Use two spare MX units and one test switch only. Record normal advertisements and remote source identity. Power down the dedicated primary under an approved lab procedure, time first successful new HTTPS request and verify role transition. Analyze the dual-active fixture offline without disconnecting heartbeats between live peers.",
    "rollback": "Restore primary power and confirm stable roles before reconnecting other lab clients. Revert test VLAN and address changes through the supported Dashboard workflow.",
    "qa": [
      [
        "Why reserve three upstream addresses?",
        "Each device needs its own uplink identity plus a shared VIP in this model. Verify the provider subnet and upstream address restrictions."
      ],
      [
        "Does a stable public IP guarantee uninterrupted TCP?",
        "No. Session handling, neighbor convergence and endpoint behavior remain relevant. Track established and new requests separately."
      ]
    ],
    "design": "Compare a shared /29 with individual uplink addressing. Quantify provider address usage, partner allowlist changes and test coverage for LAN versus WAN failures."
  },
  {
    "id": "sdwan-service-leak",
    "title": "Catalyst SD-WAN • Share DNS between service VPNs without merging tenants",
    "platform": "Catalyst SD-WAN IOS XE 17.x • supported inter-service-VPN leak feature required",
    "source": "https://www.cisco.com/c/en/us/td/docs/routers/sdwan/26x-later/routing/routing-configuration-guide/route-leaking-between-vpns-ref/configure-route-leaking.html",
    "why": "A service VPN gives a routing context. Sharing DNS requires a route to the resolver and a return path to approved clients. Prefix import does not enforce application ports. Check whether the installed route remains local or is redistributed into the overlay.",
    "flow": "VPN 10 client 10.93.1.10 → local edge → VPN 20 DNS 10.93.2.53 | VPN 30 excluded",
    "config": "On a disposable supported edge use Manager configuration groups or the supported localized route-leaking workflow. Define exact prefix lists for the resolver /32 and client subnet /24. Match the actual source route granularity. If DNS is only a connected /24, first provide a real /32 lab route via a downstream router. Import the /32 into 10 and the client route into 20. Add scoped UDP and TCP 53 enforcement.",
    "verify": "show ip route vrf 10 10.93.2.53\nshow ip route vrf 20 10.93.1.10\nshow ip route vrf 30 10.93.2.53\nshow sdwan omp routes",
    "expected": "VPN 10 has the intended DNS path, 20 has client return reachability and 30 has no matching path in the test model. No unexpected advertisements reach other sites.",
    "fault": "An exact /32 import shows no result. The source VPN contains only a connected 10.93.2.0/24.",
    "diagnose": "Compare source RIB entries with prefix length matching, source protocol and direction of the route policy. An import filter cannot create a missing host route. Check the return side separately.",
    "lab": "Deploy to one licensed test edge after preview. Run dig @10.93.2.53 lab.example from VPNs 10 and 30. Verify TCP fallback from 10 and a denied HTTP control. Remove the return import in a clone and compare timeout with the original missing-forward-route failure.",
    "rollback": "Restore the previous manager revision and verify both imported directions disappear together. Check remote OMP tables for unintended redistribution.",
    "qa": [
      [
        "Why avoid importing the whole connected subnet?",
        "That expands reachability to other service hosts. Use a routable /32 or dedicated appropriately scoped service subnet with independent traffic policy."
      ],
      [
        "What happens with overlapping tenant addresses?",
        "A common return table may be unable to choose the right tenant. Keep services in separate contexts or introduce deliberate source differentiation."
      ]
    ]
  },
  {
    "id": "sdwan-omp-scope",
    "title": "Catalyst SD-WAN • Contain a centralized route policy rollout",
    "platform": "Catalyst SD-WAN Controller and Manager • IOS XE WAN edges",
    "source": "https://www.cisco.com/c/en/us/customer-success/cisco-catalyst-sd-wan/getting-started-guide/define-central-control-policies-and-data-policies-on-vsmart--vsm.html",
    "why": "An inbound control policy can change what the controller accepts from a site. Outbound policy shapes advertisements toward selected sites. A mistaken direction can remove a branch prefix for every receiver instead of limiting one audience.",
    "flow": "Origin 101 → OMP controller → receivers 102 and 103 in VPN 10",
    "config": "In a detached Manager policy copy create a site list containing only 102 and an exact data prefix 10.101.0.0/24. In a control policy match the relevant OMP route in VPN 10, reject that destination for the selected receiver and explicitly accept remaining routes. Apply outbound toward the 102 site list. Review existing centralized policy dependencies before any lab activation.",
    "verify": "show sdwan control connections\nshow sdwan omp routes\nshow ip route vrf 10 10.101.0.8",
    "expected": "Site 103 retains the destination, 102 loses the exact advertisement and both keep unrelated control prefixes. Test reachability separately because a covering summary may remain.",
    "fault": "After a policy deployment every receiver loses the prefix while control connections stay established. The controller no longer accepts it from 101.",
    "diagnose": "Compare origin advertisement, controller acceptance and each receiver's learned routes. Review inbound versus outbound attachment, site-list expansion and default action. Establish where the prefix first disappears.",
    "lab": "Use three lab edges or exported tables. Record the expected prefix matrix for 101, 102 and 103. Apply the scoped policy only to an isolated fabric. Compare each receiver and check an unrelated route. Introduce a covering summary on paper and explain why denial may still need data-plane enforcement.",
    "rollback": "Restore the exact prior centralized policy revision. Verify both receivers relearn intended routes and neighboring VPNs remain unchanged.",
    "qa": [
      [
        "Why is absence of an exact route insufficient evidence of isolation?",
        "A default or shorter covering route can still carry traffic. Validate forwarding and use explicit traffic authorization where required."
      ],
      [
        "How would you reduce risk for a global policy?",
        "Expand all object references before rollout, compare an expected route matrix for representative sites and retain a tested prior revision."
      ]
    ]
  }
]);
window.addCases("cisco", "Firewall and model-driven operations", [
  {
    "id": "ftd-hairpin",
    "title": "Secure Firewall • Recover a same-interface published service",
    "platform": "FMC-managed Secure Firewall Threat Defense • verify NAT support on installed release",
    "source": "https://www.cisco.com/c/en/us/support/docs/security/secure-firewall-management-center/221985-configure-hairpin-with-firepower-managem.html",
    "why": "An inside user resolves a public name to a translated address on the same firewall that protects the real server. Both directions must visit the translator. A destination rewrite alone may let the server reply directly to its local client and break the original tuple.",
    "flow": "10.95.0.10 → inside → 192.0.2.50:443 → inside → 10.95.0.20:443 | source translated to inside interface",
    "config": "In an isolated routed FTD lab use inside 10.95.0.1/24. In FMC create objects for the client, public VIP and real server. Create a manual inside-to-inside NAT rule translating the destination to the real server and dynamically translating the client to the inside interface. Restrict service to test HTTPS. Confirm applicable same-interface and access policy permissions. Preview ordering before deploying to the test device.",
    "verify": "FTD diagnostic CLI:\nshow nat detail\nshow xlate\npacket-tracer input inside tcp 10.95.0.10 51000 192.0.2.50 443 detailed",
    "expected": "Trace predicts inside output and a permitted translation. The real server sees 10.95.0.1. The client sees the published peer. Validate using actual connection evidence as well as simulation.",
    "fault": "External clients work. Inside client receives a SYN-ACK directly from 10.95.0.20 after sending its SYN to 192.0.2.50.",
    "diagnose": "Confirm name resolution and original destination first. Compare untranslation, egress, access decision and translated source. If the server sees the original client on its own subnet, inspect its connected return route.",
    "lab": "Run curl --resolve web.lab:443:192.0.2.50 https://web.lab/ with a trusted lab certificate. Compare server logs and xlate state. In a saved test clone omit client translation and observe the direct return. Restore and verify a second unauthorized client remains blocked on the published path.",
    "rollback": "Revert the scoped FMC changes, deploy only to the lab and remove the name override. Verify original publication behavior with fresh connections.",
    "qa": [
      [
        "Why consider split DNS?",
        "Resolving directly to the real server avoids hairpin translation. It also changes access enforcement and may expose direct same-subnet traffic, so compare security requirements."
      ],
      [
        "Does packet-tracer prove the backend accepted TLS?",
        "It models forwarding decisions. Validate the real certificate, listener, return path and application response independently."
      ]
    ]
  },
  {
    "id": "fmc-log-end",
    "title": "FMC • Explain missing application and byte fields in connection events",
    "platform": "Secure Firewall Management Center 7.3 • managed FTD connection logging",
    "source": "https://www.cisco.com/c/en/us/td/docs/security/secure-firewall/management-center/admin/730/management-center-admin-73/events-connection-logging.html",
    "why": "A beginning event records what was known when a connection started. Application identity and totals may become available later. A long-lived session can make end-only reporting look like missing telemetry until the connection closes.",
    "flow": "Client 10.96.0.10 → FTD access rule → server 10.97.0.20 → event pipeline → FMC",
    "config": "Create a disposable access rule scoped to two lab endpoints and TCP/443. On its Logging tab enable management-center connection events at beginning and end if supported for the chosen allow action. Avoid unrelated event destinations. Deploy to one device after reviewing the diff. Record rule name and device clock.",
    "verify": "FMC Analysis → Connections → Events, filter by initiator, responder and time\nFTD diagnostic CLI: show conn address 10.96.0.10",
    "expected": "For an accepted test session the early event may lack final identity and byte totals. A later event provides additional context after closure and event delivery. Treat multiple records as observations of one flow.",
    "fault": "The dashboard counts two transactions while the web server records one transfer. One event has no meaningful byte total.",
    "diagnose": "Compare connection identifiers where available, initiating tuple, device and time. Check configured logging points and event delivery delay. If no end event appears, inspect active state and rule actually matched before troubleshooting storage.",
    "lab": "Serve a known-size test file. Start a throttled HTTPS download, inspect the active connection and initial event, then close the connection and inspect later fields. Compare an end-only trial and count logical sessions. Do not equate packet-level totals with application file size.",
    "rollback": "Restore the original logging policy and deploy the reviewed revision. Stop the test listener and retain only sanitized event samples.",
    "qa": [
      [
        "When is beginning logging useful?",
        "It gives earlier evidence for long-running activity where waiting for closure would delay response. Balance that with event load and incomplete initial classification."
      ],
      [
        "Why might an end-only report lag even after the client exits?",
        "The device may retain state until timeout, then queue and transmit the event. Compare firewall lifecycle and collector timestamps separately."
      ]
    ]
  },
  {
    "id": "xe-netconf-schema",
    "title": "IOS XE upgrades • Detect a changed NETCONF model contract",
    "platform": "IOS XE 17.18.x NETCONF • authorized read-only sandbox",
    "source": "https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/prog/configuration/1718/b-1718-programmability-cg/netconf_protocol.html",
    "why": "A successful NETCONF hello confirms a session and advertised capabilities. It does not guarantee a particular native model revision or that an older XML filter still addresses the expected data. Capture schema evidence before upgrading a collector fleet.",
    "flow": "Read-only collector → NETCONF hello → supported module inventory → filtered running data → parser contract",
    "config": "Use an already enabled licensed lab device with an approved read-only account. Submit the following RPC via a NETCONF client that handles transport framing. Check the advertised native namespace before testing.\n<rpc xmlns=\"urn:ietf:params:xml:ns:netconf:base:1.0\" message-id=\"91\">\n <get-config><source><running/></source>\n <filter type=\"subtree\"><native xmlns=\"http://cisco.com/ns/yang/Cisco-IOS-XE-native\"><hostname/></native></filter>\n </get-config>\n</rpc>",
    "verify": "show netconf-yang sessions\nshow platform software yang-management process\nCompare hello module revisions or the supported YANG library and rpc-reply message-id 91.",
    "expected": "The reply contains the intended hostname in the native namespace. A successful empty data container must fail a mandatory-field check. An rpc-error requires separate classification.",
    "fault": "After an image change the collector reports every device unnamed. Authentication works and an intentionally wrong namespace reproduces empty data or an XML error.",
    "diagnose": "Compare raw redacted replies before parsing. Check namespace URIs, module revisions, unsupported paths and data authorization. Distinguish an empty response from an actual unnamed device before updating inventory.",
    "lab": "Capture a baseline hello and one read-only hostname response. Replay locally with a changed XML prefix but unchanged URI and verify namespace-aware parsing. Then change the URI. Require the collector to quarantine the record and preserve the last valid identity. Compare supported modules after a lab upgrade.",
    "rollback": "Close the read-only session, remove sanitized test artifacts when finished and retain the prior parser until both image families pass. No device write is required.",
    "qa": [
      [
        "Why avoid matching the literal XML prefix?",
        "Prefixes are local aliases and may change between replies. Match the namespace URI and element name to preserve semantics."
      ],
      [
        "How would you gate an image rollout?",
        "Run known mandatory reads on a canary, compare schema evidence and reject silent field loss before deprecating the previous collector path."
      ]
    ]
  }
]);
// Cisco engineering cases · isolated labs, expected evidence is simulated.
