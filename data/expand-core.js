{
 const rfc=n=>'https://www.rfc-editor.org/rfc/rfc'+n
 window.addCases('core-engineering','Packet evidence and failure boundaries',[
 {
 id:'ipv6-ptb',title:'IPv6 black holes across a smaller tunnel path',platform:'Linux iproute2 and iputils · IPv6 PMTUD',source:rfc(8201),
 why:'IPv6 transit routers cannot fragment a forwarded datagram to fit a smaller egress. The sender needs a Packet Too Big indication or a transport that can discover an effective size by probing. Small requests may succeed while a response repeatedly stalls.',
 flow:'A 2001:db8:1::2/64 → R eth1 ::1 → R eth2 2001:db8:2::1/64 MTU 1400 → B 2001:db8:2::2/64. A starts with a 1500-byte link. R reports MTU 1400 to A.',
 config:'ip link set dev eth2 mtu 1400\nsysctl -w net.ipv6.conf.all.forwarding=1',
 verify:'ping -6 -c 2 -M do -s 1352 2001:db8:2::2\nping -6 -c 2 -M do -s 1353 2001:db8:2::2\nip -6 route get 2001:db8:2::2',
 expected:'1352 + 8 ICMPv6 + 40 IPv6 = 1400. The next byte triggers Packet too big: mtu=1400 or a local message-too-long indication after learning.',
 fault:'SSH login works across the overlay but large transfers stall after adding encapsulation.',
 diagnose:'Compare both directions with fresh destinations or account for cached PMTU. Capture icmpv6.type == 2 in Wireshark on the isolated ingress. A report at R but none at A points to filtering of the error path. Check real encapsulation overhead before lowering a fleet MTU.',
 lab:'Use three isolated Linux VMs with static addresses, .1-equivalent ::1 default gateways and 1500-byte links. Apply the block on R, run probes on A, then test in reverse. Explain any locally generated errors before declaring packet loss.',
 rollback:'Restore the original egress MTU and forwarding setting on R. Verify with a fresh endpoint. Lowering MTU on an active interface can affect every flow.',
 qa:[['Why might MSS clamping leave the incident unresolved?','It limits negotiated TCP payload for new sessions. UDP, existing TCP sessions and other protocols may still exceed the path. Restore useful ICMPv6 feedback and validate application traffic.'],['What packet evidence distinguishes this from an ACL blocking the server?','Compare a successful small exchange with a larger request on the same permitted path. A PTB quoting the original header and an exact size boundary strongly support a path limit.']]
 },
 {
 id:'ra-forwarding',title:'IPv6 default route vanishes when a Linux VM becomes a router',platform:'Linux IPv6 sysctl · router discovery',source:rfc(4861),
 why:'A VM can retain a valid on-link prefix and neighbor entries after losing its default router. Linux forwarding settings affect whether it accepts router advertisements. A dual-role appliance may need an explicit per-interface policy.',
 flow:'Upstream router fe80::1 → RA on eth0 → default router list → remote destinations. Prefix information also drives address configuration on a separate lifetime.',
 config:'sysctl -w net.ipv6.conf.eth0.accept_ra=2',
 verify:'sysctl net.ipv6.conf.all.forwarding net.ipv6.conf.eth0.accept_ra\nip -6 route show default\nip -6 neigh show dev eth0',
 expected:'With forwarding on and RA acceptance explicitly enabled, a valid advertisement can install default via fe80::1 dev eth0 proto ra with a decreasing expiry time.',
 fault:'An appliance can reach the local router but no longer reaches a remote prefix several minutes after enabling forwarding.',
 diagnose:'Inspect default route lifetime, forwarding state and RA acceptance. Check for advertisements with a positive router lifetime. A zero router lifetime withdraws default-router service even if prefix options are still present. Also inspect network manager overrides.',
 lab:'Use a trusted isolated upstream advertising 2001:db8:1::/64 and a Linux test router with forwarding enabled. Compare accept_ra=1 and 2 after fresh advertisements and expiry. Check local and remote forwarding separately.',
 rollback:'Restore the saved sysctl and intended static or managed default. Accepting RAs on an untrusted segment can redirect traffic.',
 qa:[['Why does a global IPv6 address survive without a usable default?','Prefix and router lifetimes are independent. Confirm the next hop and its interface scope separately from the address lifetime.'],['Why is the gateway link-local?','RAs use a link-local source to identify the neighboring router. The same link-local value can appear on other links, so preserve the outgoing interface in the route.']]
 },
 {
 id:'dns-negative-ttl',title:'Restore a missing DNS record without chasing stale negatives',platform:'BIND 9 zone fragment · dig',source:rfc(2308),
 why:'Recreating a deleted record does not invalidate existing negative cache entries. The authoritative SOA TTL and MINIMUM bound the negative answer. Changing the new record TTL alone cannot remove an earlier cached failure.',
 flow:'Application → recursive resolver 10.1.0.53 → authority 10.1.0.54 for lab.example. A cached NXDOMAIN can end the lookup at the recursive layer.',
 config:'$ORIGIN lab.example.\n$TTL 300\n@ 120 IN SOA ns hostmaster ( 2026121501 3600 600 86400 60 )\n@ IN NS ns\nns IN A 10.1.0.54',
 verify:'dig @10.1.0.54 api.lab.example A +norecurse\ndig @10.1.0.53 api.lab.example A +noall +comments +authority +answer',
 expected:'Before creation NXDOMAIN and SOA with negative TTL at most 60 in this setup. After publication the authority returns 10.1.0.8 while a primed resolver may retain NXDOMAIN until expiry.',
 fault:'One office still sees a missing service after DNS recovery while a new client site works.',
 diagnose:'Compare authority serials, delegation, resolver IP, view and remaining negative TTL. NOERROR with no requested RRset can indicate NODATA. If recursive answers have recovered, check process-local caches and actual search suffixes.',
 lab:'Load the zone into a disposable authoritative server reachable through a separate lab recursor. Query the absent name, add api IN A 10.1.0.8, increment serial and reload the zone. Poll both until they agree. Query AAAA at the existing name.',
 rollback:'Remove the test zone and any dedicated stub forwarding rule. For a live correction publish the restored data with a higher serial and avoid clearing unrelated cached entries.',
 qa:[['Would decreasing the A-record TTL ahead of a brand-new launch protect you?','Only positive responses use that TTL. Stage the record early and consider negative retention for names previously queried.'],['Why inspect serials before clearing a resolver?','A lagging secondary can repopulate the same negative result. Confirm all authoritative copies before targeting the affected cache.']]
 },
 {
 id:'dhcp-return-relay',title:'DHCP relay • Trace the return path after a gateway migration',platform:'Kea DHCPv4 subnet fragment · Linux tcpdump',source:rfc(2131),
 why:'A relay turns a local broadcast into a server-directed exchange. In a conventional giaddr-based design it identifies the client subnet and a return destination. The server may be reachable from the relay source yet have no route to the selected gateway address.',
 flow:'Test client → VLAN 41 relay 10.41.0.1 → server 10.90.0.8 → UDP 67 on relay → client UDP 68. Compare transaction ID and client identity at each boundary.',
 config:'{"subnet4":[{"id":41,"subnet":"10.41.0.0/24","pools":[{"pool":"10.41.0.100 - 10.41.0.120"}],"option-data":[{"name":"routers","data":"10.41.0.1"}]}]}',
 verify:'ip route get 10.41.0.1\ntcpdump -ni eth0 -c 12 -vv "udp port 67 or udp port 68"',
 expected:'Server sees Discover with giaddr 10.41.0.1 and sends Offer toward 10.41.0.1:67. A matching Request and ACK complete allocation.',
 fault:'Clients renewing prior leases remain online but a replacement terminal never obtains an address.',
 diagnose:'Place bounded captures only on the synthetic client and server LAN. No forwarded Discover suggests relay or VLAN membership. Discover without Offer suggests selection, exclusions or exhaustion. Offer leaving server without relay receipt warrants checking return route and ACL. If received, inspect snooping trust on the downstream path.',
 lab:'Use an isolated VLAN, authorized relay and Kea server. Merge subnet4 into Dhcp4, configure the relay target and compare a fresh lease with a renewal. In a cloned table remove only the return path for VLAN 41 and identify the first missing packet.',
 rollback:'Restore the saved route and subnet definition, stop the test DHCP service before reconnecting adapters and discard synthetic leases.',
 qa:[['Why can a renewal succeed when onboarding fails?','At T1 a bound client can unicast to the known server. That can avoid the initial broadcast relay path. Compare the packet state and destination before clearing leases.'],['How do you distinguish a lost Offer from a wrong gateway option?','A missing Offer prevents address selection. A wrong router option appears in the ACK and causes off-subnet failures after the client binds. Verify the lease and route.']]
 },
 {
 id:'ecmp-hash-skew',title:'ECMP • A single elephant flow hides unequal link use',platform:'Linux IPv4 multipath · iproute2',source:rfc(2992),
 why:'Equal route weights distribute hash space. A handful of large transfers can dominate byte counters even if many small flows distribute evenly. Hash inputs and path membership determine what actually moves.',
 flow:'Collector 10.0.0.9 → Linux R → eth1 via 10.1.0.2 or eth2 via 10.2.0.2 → 192.0.2.8. Both paths have equal cost and working reverse reachability.',
 config:'ip route add 192.0.2.0/24 nexthop via 10.1.0.2 dev eth1 weight 1 nexthop via 10.2.0.2 dev eth2 weight 1\nsysctl -w net.ipv4.fib_multipath_hash_policy=1',
 verify:'ip route show 192.0.2.0/24\nfor p in 4001 4002 4003 4004 4005 4006 4007 4008; do ip route get 192.0.2.8 from 10.0.0.9 iif eth0 ipproto tcp sport "$p" dport 443; done',
 expected:'Two nexthops in the FIB. A fixed tuple usually repeats the same exit. Different source ports can change the exit under L4 hashing. Eight samples need not split evenly.',
 fault:'Both uplinks are healthy but one saturates during a replication job. A single throughput test never exceeds one link.',
 diagnose:'Compare per-flow volume with interface counters and queue drops. Verify installed members and hash fields, including whether tunnel headers hide inner entropy. Check whether only tuples mapped to one member fail to isolate a broken path.',
 lab:'On a disposable Linux router with connected peers, compare policy 0 and 1 while varying only the source port. Expand the sample and count selected exits. Model one flow carrying 90 percent of bytes. Predict the impact of moving it.',
 rollback:'Delete the added route and restore the saved hash policy. Changing hashing can reorder existing traffic across the namespace.',
 qa:[['Should we switch to per-packet balancing?','Only with explicit support and a tolerance for reordering. Prefer multiple application streams or better hash entropy. Verify loss and transport behavior under load.'],['How would a failed ECMP path present to users?','Reconnections change source ports and may move to another member. Group successful and failed tuples by actual exit rather than relying on one ping.']]
 }
 ])
}
