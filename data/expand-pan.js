{
  const platform = 'PAN-OS 12.1 • isolated VM-Series or licensed NGFW';
  const docs = 'https://docs.paloaltonetworks.com/';
  const nat = docs + 'ngfw/networking/nat/nat-policy-rules';
  const vpn = docs + 'network-security/ipsec-vpn/administration/troubleshooting';
  window.addCases('palo-alto', 'PAN-OS • packet walks and change rehearsals', [
    {
      id: 'pan-publish-http', title: 'Publishing a DMZ service behind a public VIP', platform,
      source: nat,
      why: 'A FortiGate VIP migration can preserve translation yet break access if the new security rule uses the real server address. The original destination determines the NAT match. The route to the translated destination determines the security destination zone.',
      flow: '203.0.113.30 → outside VIP 203.0.113.50:80 → DNAT → dmz 198.51.100.20:80',
      config: '1. Assign outside 203.0.113.1/24 and dmz 198.51.100.1/24 to one virtual router. Use .1 as each host gateway.\n2. Policies > NAT: match outside to outside, tester to VIP TCP/80. Translate destination to 198.51.100.20.\n3. Policies > Security: allow outside to dmz, tester to VIP, web-browsing on application-default. Log at session end. Preview and commit.',
      verify: 'show session all filter source 203.0.113.30\nshow arp all',
      expected: 'Illustrative session summary during transfer: source 203.0.113.30, destination 203.0.113.50, application web-browsing. Traffic log NAT destination should be 198.51.100.20.',
      fault: 'A colleague changes the security destination to 198.51.100.20. The published URL times out.',
      diagnose: 'Check tester ARP for VIP, then confirm the connected outside route, NAT order and translated server route. Compare original address with security criteria. Check server return gateway before widening access.',
      lab: 'Use two Linux guests and a disposable HTTP listener serving an empty directory. From the tester run curl -I --max-time 5 http://203.0.113.50 then repeat against the real address. Expect HTTP 200 only via VIP. Introduce the fault, repeat with fresh connections and save both rule decisions.',
      rollback: 'Restore the VIP criterion and retest. After the exercise remove both lab rules, commit and stop the listener.',
      qa: [['Why is the NAT destination zone outside?', 'Before translation the VIP belongs to the connected outside subnet. After translation the lookup selects dmz. The two policy types use different destination-zone contexts.'], ['Why test the real IP too?', 'A successful VIP request proves availability. A direct request exposes overly permissive rules that could bypass the intended publication boundary.']]
    },
    {
      id: 'pan-hairpin-snat', title: 'U-turn NAT with a same-subnet server', platform,
      source: nat,
      why: 'An internal DNS answer points to a public address. Destination translation alone lets a server on the client subnet reply directly. The client expects the public endpoint and the firewall misses the return packet.',
      flow: '192.0.2.10 → 203.0.113.50 → [source 192.0.2.1, destination 192.0.2.20] → server → firewall → client',
      config: '1. Connect both Linux hosts to trust 192.0.2.1/24. Route the VIP subnet via outside.\n2. Add a trust to outside NAT match for .10 to VIP TCP/80. Translate destination to 192.0.2.20 and source using Dynamic IP and Port on the trust interface.\n3. Log an explicit trust to trust allow for client to VIP web-browsing on application-default. Commit.',
      verify: 'show session all filter source 192.0.2.10',
      expected: 'Illustrative server access log: 192.0.2.1 GET / HTTP/1.1 200. The firewall Traffic log retains the original client address.',
      fault: 'A successful server-side SYN receipt accompanies repeated client timeouts when source translation is omitted.',
      diagnose: 'Compare the server neighbor table with its route to the original client. In a direct return the server resolves the client MAC. With translation it resolves the firewall instead.',
      lab: 'Build this on a separate lab VLAN. Compare curl --max-time 5 http://203.0.113.50 before and after enabling source translation. Record client response and server source address. Explain the cost to server-side attribution.',
      rollback: 'Remove the test mapping and explicit security rule. Verify the original internal service path. Check intrazone defaults separately.',
      qa: [['When could you preserve client IP?', 'If separate routed subnets force replies through the translating firewall, DNAT may suffice. Test the reverse route before removing SNAT.'], ['What would split DNS change?', 'Internal clients could resolve the real address and avoid hairpinning. Local traffic on a shared subnet would then bypass firewall inspection.']]
    },
    {
      id: 'pan-selector-gap', title: 'IKEv2 succeeds but a remote subnet is missing', platform,
      source: vpn,
      why: 'IKE authenticates peers. Child SAs protect negotiated traffic selectors. With a policy-based partner, broad local routing cannot compensate for a narrower encryption domain.',
      flow: '192.0.2.10 → tunnel.10 → partner → 198.51.100.10 succeeds / 198.51.100.200 fails',
      config: '1. Start from a working licensed lab tunnel with local 192.0.2.0/24 and remote 198.51.100.0/24.\n2. Check Network > IPsec Tunnels > Proxy IDs. Define the approved local and remote prefixes and mirror them in reverse on the peer.\n3. Verify tunnel route, scoped ICMP permission and exemption from outbound source NAT. Commit on both ends.',
      verify: 'show vpn ike-sa\nshow vpn ipsec-sa\nshow vpn flow',
      expected: 'Illustrative: IKE established, IPsec SA installed, encapsulation and decapsulation counters rise during both test runs. An installed SA alone cannot establish prefix coverage.',
      fault: 'After replacement, both peers use the lower /25 as the remote site domain. Monitoring probes only .10.',
      diagnose: 'Compare negotiated ranges with actual source and destination after any NAT. Check the return route and partner decrypt counters. A /25 starting at .0 ends at .127 and excludes .200.',
      lab: 'Use disposable endpoints .10 and .200 configured to answer ICMP. Capture counters before and after three pings to each. In a separate checkpoint negotiate the narrower range and repeat once the new SA is active.',
      rollback: 'Restore the authorized mirrored selectors. Confirm the new SA and both destination tests before retiring the lab.',
      qa: [['Why might the partner report no incoming packets?', 'The local route can select a tunnel while the traffic falls outside negotiated selectors. Verify actual encapsulation before escalating to the carrier.']]
    },
    {
      id: 'pan-vpn-one-way', title: 'Locate one-way loss across an encrypted WAN', platform,
      source: vpn,
      why: 'A green tunnel and a rising outbound counter do not show whether a server replied. Paired observations let two teams locate the failing segment without resetting shared SAs.',
      flow: 'client → A encrypt → B decrypt → server → B encrypt → A decrypt → client',
      config: '1. Use a dedicated tunnel linking 192.0.2.0/24 and 198.51.100.0/24. Route each remote prefix through its tunnel interface.\n2. Permit only test ICMP from 192.0.2.10 to 198.51.100.20 across both firewalls. Enable end logging.\n3. Verify Linux server gateway 198.51.100.1 points to B.',
      verify: 'show vpn flow\nshow session all filter source 192.0.2.10',
      expected: 'Simulated deltas for five isolated echoes: A encrypt +5, B decrypt +5, B encrypt +0, A decrypt +0. Investigate the remote cleartext path first.',
      fault: 'The server uses a second gateway that lacks a route to the client.',
      diagnose: 'Verify B forwards requests and the server receives them. On the server inspect ip route get 192.0.2.10. If replies reach B, inspect route, session and selectors there before considering transport loss.',
      lab: 'Take simultaneous snapshots on both peers. Run ping -c 5 198.51.100.20. Compare the simulated failure with your baseline. Draw how results differ if encrypted replies instead disappear in transit.',
      rollback: 'Restore the server gateway from its checkpoint. Confirm five replies and bidirectional counter growth. Remove the test permissions.',
      qa: [['Why avoid clearing the tunnel?', 'It disrupts unrelated sessions and destroys useful state. A peer that decrypts requests but never encrypts replies warrants a return-path check first.']]
    },
    {
      id: 'pan-stage-map', title: 'Map translated traffic to capture stages', platform,
      source: docs + 'ngfw/help/12-1/monitor/monitor-packet-capture/building-blocks-for-a-custom-packet-capture',
      why: 'A filter matching only the original tuple can hide the packet being sought. Captures consume resources and may contain private data, so define a narrow synthetic probe first.',
      flow: 'receive: tester → VIP | transmit: tester → real server | receive: server → tester | transmit: VIP → tester',
      config: '1. Reuse the isolated DMZ publication exercise. Open Monitor > Packet Capture.\n2. Define tightly scoped filters for test source 203.0.113.30 to VIP TCP/80 and server 198.51.100.20 TCP/80 back to tester.\n3. Assign separate receive, firewall, transmit and drop files. Enable filtering and capture only for one synthetic request, then stop both.',
      verify: 'show session all filter source 203.0.113.30',
      expected: 'Illustrative Wireshark trace: SYN to VIP on receive, SYN to real server on transmit. Compare TCP sequence and time. A successful request need not produce a drop record.',
      fault: 'Only the outbound SYN appears in the analyst’s view. The display filter selects the public address.',
      diagnose: 'Remove the display restriction on the isolated trace. Check both address pairs and directions. Confirm capture scope and platform offload behavior before treating an absent frame as wire loss.',
      lab: 'Predict all four tuples before one HTTP request. Compare against both Linux endpoints. Record which observations would justify investigating the server gateway.',
      rollback: 'Turn off capture and filtering, remove only the lab definitions and dispose of synthetic captures.',
      qa: [['What does transmit prove?', 'It establishes a forwarding observation at the firewall. Delivery still requires corroboration from the downstream segment or destination.']]
    },
    {
      id: 'pan-ha-continuity', title: 'Measure HA session continuity independently of reachability', platform: platform + ' • matching active/passive pair',
      source: docs + 'ngfw/administration/high-availability/ha-links-and-backup-links',
      why: 'HA1 coordinates control and HA2 synchronizes runtime state. A successful role transition can coexist with interrupted transfers. New sessions and established sessions measure different outcomes.',
      flow: 'client 192.0.2.10 → active/passive pair → 198.51.100.20 | peer control HA1 | state HA2',
      config: '1. Start with a preconfigured isolated pair and dedicated management access to each peer.\n2. Under Device > High Availability inspect control and data links, backup paths and session synchronization.\n3. Verify matching policy and forwarding networks. Abort if sync is incomplete or either peer is unhealthy.',
      verify: 'show high-availability state\nshow session all filter source 192.0.2.10',
      expected: 'Illustrative log: transfer started 10:00:00, last successful short request 10:01:04, next success 10:01:07. Three seconds between successes is a sampling bound, not an exact outage.',
      fault: 'New requests resume quickly while a long-lived TCP transfer restarts.',
      diagnose: 'Compare pre-event peer session visibility, HA2 status and role timestamps. Check MAC learning, ARP and routing convergence. Separate TCP retransmissions from a new handshake.',
      lab: 'Tabletop or disposable pair only. Run a rate-limited HTTP download plus one short request per second. During a scheduled lab role change record both streams. Score by maximum request gap and whether the original connection survives.',
      rollback: 'Return the pair to its approved role and monitoring baseline. Verify healthy synchronization and repeat both probes before closing the exercise.',
      qa: [['What would you present to an application owner?', 'Report the observed new-request gap, whether the transaction retried and whether data integrity was verified. Show device transition time separately.']]
    }
  ]);
}
