// English lab scenarios reviewed 2026-12-15. Expected results are predictions, not device captures.
window.WEEKS = [
  {
    title: "PAN-OS • Prove least privilege",
    lesson: "Read Security Policy on rule order. A route selects the destination zone. The first matching security rule determines whether a new session can proceed. A successful management login proves little about forwarding.",
    task: "Linux A 10.1.1.10/24 → PAN-OS 11.1 trust .1 and DMZ .1 → B 10.1.2.10/24. Use local .1 gateways. Bind python3 -m http.server 8000 --bind 10.1.2.10 on B. In Network assign both L3 ports to one virtual router and distinct zones. In Policies allow A to B TCP/8000 only, application any for this isolated service test. Log at session end. Add a logged interzone deny below. Validate and commit. Repeat with deny above allow.",
    check: "curl --max-time 4 http://10.1.2.10:8000/ should return a listing then fail on a fresh connection after reorder. Record both rule names and actions in Monitor > Traffic. Explain how to constrain application identity after observing traffic. Stop the server.",
    source: "https://docs.paloaltonetworks.com/pan-os/11-1/pan-os-admin/policy/security-policy"
  },
  {
    title: "PAN-OS • Publish a service",
    lesson: "Read NAT Policy Rules. Translation and permission are independent decisions. Write two tuples and distinguish the zone selected by routing to the original address from the zone of the translated server.",
    task: "Reuse week 1 with A as outside. Route 192.0.2.50/32 via 10.1.1.1 on A and install a covering 192.0.2.0/24 route toward outside on the firewall via a separate lab router 10.1.1.254. Under Policies > NAT match outside to outside, VIP TCP/8000, translate destination to B. Permit outside to DMZ for A and the original VIP only. Commit. Change just the security destination to B and retest.",
    check: "curl --max-time 4 http://192.0.2.50:8000/ works before the edit. Compare original and translated destinations in traffic details. Predict the deny after the edit. Restore VIP and prove direct access to B still fails. Explain why the server gateway matters.",
    source: "https://docs.paloaltonetworks.com/ngfw/networking/nat/nat-policy-rules"
  },
  {
    title: "IKEv2 • Tunnel up, payload missing",
    lesson: "Read RFC 7296 §2.9 on traffic selectors. An IKE SA protects negotiation. Child SAs protect selected data. Neither creates complete application reachability by itself.",
    task: "PAN-OS 11.1 192.0.2.1/30 ↔ FortiGate 192.0.2.2/30. Linux LANs 10.3.1.10 and 10.3.2.10 /24 via local .1. Create route-based IKEv2 peers with matching supported proposals, disposable shared secret and mirrored LAN selectors. Route each remote /24 via its tunnel. Permit lab ICMP both ways without NAT. Once working, remove only the return LAN route on the FortiGate in this isolated topology with no default.",
    check: "From left run ping -c 5 10.3.2.10. Compare PAN-OS show vpn ike-sa and show vpn ipsec-sa with tunnel byte counters and ip route get 10.3.1.10 on the right host. Identify the last successful hop before restoring the route. Explain why rekeying would miss this fault.",
    source: "https://www.rfc-editor.org/rfc/rfc7296.html"
  },
  {
    title: "HA • Measure service recovery",
    lesson: "Read High Availability on HA1 control and HA2 state. A peer can take over while upstream forwarding still points elsewhere. Separate role transition, neighbor convergence and session survival.",
    task: "Duplicate the week 1 firewall on a supported paired PAN-OS 11.1 platform with separate management addresses, dedicated HA1 192.0.2.1/30 and .2, direct HA2 and shared data segments. Configure active/passive with unique device priorities and preemption off. Check configuration and session sync. Compare Panorama device group policy with local routing settings if licensed. Start a long download and repeated fresh requests. Suspend the active member via HA operational controls only in the isolated lab.",
    check: "Record show high-availability state on both peers, last good request, first recovery and whether the download resumed. Pass when exactly one active forwards and five new requests succeed. Return suspended member to functional and confirm sync before teardown. Explain how a Fortinet pair would be evaluated using the same acceptance tests.",
    source: "https://docs.paloaltonetworks.com/pan-os/11-1/pan-os-admin/high-availability"
  },
  {
    title: "Cisco to Aruba • VLAN handoff",
    lesson: "Read RFC 3580 §3.31 on VLAN assignment. Authorization can succeed while the selected VLAN is absent from an uplink. Separate endpoint authentication from bridge forwarding.",
    task: "Catalyst IOS XE access → tagged uplink → AOS-CX → Linux B. Assign A 10.5.20.10/24 and B .20 in access VLAN 20. Create VLAN 20 on both switches and carry it tagged with matching unused native VLAN. Confirm baseline. Exclude VLAN 20 on the lab CX uplink only. Reproduce the symptoms of an accepted client assigned to an unreachable VLAN.",
    check: "ping -c 3 10.5.20.20 and ip neigh on A should show failed resolution after cache expiry. Compare show vlan on CX with show interfaces trunk on Catalyst and locate the last learned MAC. Restore VLAN membership. Explain which evidence rules out a RADIUS failure.",
    source: "https://www.rfc-editor.org/rfc/rfc3580.html"
  },
  {
    title: "ClearPass • Accepted but offline",
    lesson: "Read RFC 2865 §§4.2–4.3. An Access-Accept conveys an authorization response. Client addressing and successful roaming require additional evidence.",
    task: "Two lab Aruba APs bridge one test SSID into week 5. NAS 10.6.0.2/24, ClearPass 10.6.0.3/24, DHCP 10.5.20.2/24 with scope .100–.120. Register the actual RADIUS source, use lab EAP-TLS certificates with server validation and return VLAN 20. Walk between APs and record BSSID, RSSI and latency. Return an unused VLAN 21 for one test identity and reconnect without a cached lease.",
    check: "Match Access Tracker timestamps and attributes with client association and a Wireshark dhcp filter. Expect acceptance but no usable lease on VLAN 21. Restore VLAN 20 and confirm renewal and ping to .20. Compare Central or AirWave history if available. Explain why changing transmit power cannot repair authorization mapping.",
    source: "https://www.rfc-editor.org/rfc/rfc2865.html"
  },
  {
    title: "OSPF • Stuck adjacency",
    lesson: "Read RFC 2328 §10.6 on Database Description processing. Hello compatibility does not guarantee database synchronization. A peer can reject a description advertising a larger MTU than its interface accepts.",
    task: "Two FRRouting Linux VMs 192.0.2.1/30 and .2, loopbacks 10.7.0.1/32 and .2. Enable ospfd, configure distinct router IDs and advertise link and passive loopbacks in area 0. Verify Full. On a disconnected lab data NIC lower one MTU to 1400 while the other stays 1500, then reconnect.",
    check: "Use vtysh -c 'show ip ospf neighbor', ip link and Wireshark ospf. Expect failure to sustain Full and repeated database negotiation. Compare advertised MTUs, align both to 1500 and verify remote /32 with ip route. Explain why ignoring MTU could still break larger payloads.",
    source: "https://www.rfc-editor.org/rfc/rfc2328.html"
  },
  {
    title: "Junos to FRR • eBGP export contract",
    lesson: "Read RFC 8212 on explicit policy. A TCP session and Established state prove peer communication. They do not prove that intended routes passed import and export filters. Defaults vary across implementations.",
    task: "Junos AS 65001 192.0.2.1/30 ↔ FRR AS 65002 .2. Install lab loopbacks 10.8.1.1/32 and 10.8.2.1/32. Configure IPv4 eBGP and originate only the local loopback per peer. Set exact inbound and outbound prefix allowlists with final reject. On Junos change export match to 10.8.1.2/32 using commit confirmed 5.",
    check: "Compare show route advertising-protocol bgp 192.0.2.2 with FRR show bgp ipv4 unicast summary. Expect zero prefixes received on FRR while Established persists. Let confirmed commit expire, verify one prefix per side and explain how to catch accidental default export before rollout.",
    source: "https://www.rfc-editor.org/rfc/rfc8212.html"
  },
  {
    title: "Hybrid cloud • Automate route review",
    lesson: "Read Azure virtual network traffic routing on longest prefix and source precedence. A more specific route can bypass a planned inspection hop. Model ordinary IPv4 routes only, excluding special platform routes.",
    task: "Offline Python 3 model. Branch 10.9.0.0/16, Azure spoke 10.10.0.0/16, inspection appliance 10.11.0.4. Store JSON rows for spoke routes 0.0.0.0/0 → appliance and 10.9.0.0/16 → VPN. Use ipaddress.ip_network and max by prefixlen over matching rows, rejecting ties for manual review. Assert branch traffic must traverse inspection. Add 10.9.1.0/24 → appliance and retest two destinations.",
    check: "Run python -m unittest with 10.9.1.5 and 10.9.2.5. The /24 fixes only the first. Replace /16 next hop in the model and prove both pass. Draw the appliance onward and return paths. Explain what AWS transit gateway association and propagation data you would request before adapting this model. Discard fixtures.",
    source: "https://learn.microsoft.com/en-us/azure/virtual-network/virtual-networks-udr-overview"
  },
  {
    title: "Arista EVPN • Missing imports",
    lesson: "Read RFC 7432 §§7.2 and 7.10 on MAC advertisements and route targets. An EVPN update can exist in BGP without being imported into the intended tenant. The RFC describes EVPN control plane concepts. Use platform guidance for VXLAN encapsulation.",
    task: "Two licensed EOS virtual leaves with reachable VTEP loopbacks 10.10.0.1/32 and .2 across an FRR routed spine. Use a supported EVPN-VXLAN sample for your image, iBGP EVPN between leaves, extended communities, unique RDs, VLAN 20 mapped to VNI 10020, common RT 65000:20 and ingress replication. Attach Linux 10.20.0.10/24 and .20. Generate traffic. Change only leaf 2 import RT to 65000:21.",
    check: "Compare show bgp evpn route-type mac-ip and show vxlan address-table before and after. Distinguish received routes from installed remote MACs. Confirm loopback reachability remains. Restore RT, renew endpoint traffic and verify remote learning on both leaves. Explain why checking VNI alone falls short.",
    source: "https://www.rfc-editor.org/rfc/rfc7432.html"
  },
  {
    title: "Capstone I • Dual-path plant design",
    lesson: "Read RFC 5880 §6 on BFD detection. A fast failure detector cannot prove physical path diversity. Model a common duct failure separately from single-link failure.",
    task: "Build a miniature plant using week 5 access, week 6 WLAN, week 1 firewall and two FRR routers with parallel /30s 192.0.2.0 and 192.0.2.4, low host on plant side. Route VLAN 20 via firewall to plant router over 10.11.0.0/30 (.1 firewall, .2 router). Use OSPF costs 10 and 50 toward hub loopback 10.11.1.1/32. Set VLAN 20 gateway 10.5.20.1 on the firewall, route 10.11.1.1/32 via 10.11.0.2 and advertise only the plant static route 10.5.20.0/24 via 10.11.0.1 into OSPF. Permit only test ICMP from VLAN 20 to hub. Log timestamped probes in Python. Disconnect primary then both links.",
    check: "Deliver HLD with shared risks, LLD with port and route tables and two outage durations. Use show ip route 10.11.1.1 on plant FRR and ping -D 10.11.1.1 from WLAN. Require recovery over secondary and explicit outage when both fail. Restore secondary then primary. Defend whether faster timers justify greater sensitivity.",
    source: "https://www.rfc-editor.org/rfc/rfc5880.html"
  },
  {
    title: "Capstone II • Regional cutover panel",
    lesson: "Read RFC 5424 §6 on timestamps and host identity. A timeline is defensible only if events can be attributed to the correct device and clocks are comparable.",
    task: "Clone the restored week 11 site. Add Linux collector 10.11.1.10/24 behind hub gateway 10.11.1.1/24 replacing the hub loopback with a LAN. Advertise that LAN, update the firewall hub route to 10.11.1.0/24 via 10.11.0.2, allow authorized test logging and HTTP TCP/8000 from VLAN 20 to collector only. Bind week 1 test service to collector IP. Forward lab firewall logs to collector, record clock offsets and automate HTTP checks with Python urllib. Introduce week 6 identity fault and fail the primary circuit together.",
    check: "Run curl --max-time 4 http://10.11.1.10:8000/ from wired and wireless clients. Correlate Access Tracker, routing and firewall records. Restore authorization while secondary carries traffic, prove five successful probes per client plus denied access to a second port. Restore primary. Deliver a five-minute English incident review and a STAR answer distinguishing this simulation from work experience.",
    source: "https://www.rfc-editor.org/rfc/rfc5424.html"
  },
].map(week => ({
  ...week,
  lesson: week.lesson + " Read the linked reference, sketch both traffic directions and state one failure prediction before testing.",
  task: "Isolated lab only. Use Linux and legally licensed vendor images or dedicated test hardware with the listed features. Save a clean snapshot or configuration first. " + week.task,
  check: week.check + " Save sanitized evidence, restore the baseline and verify the original result. In a 90-second mock answer, defend your diagnosis and name one observation that would disprove it."
}));
