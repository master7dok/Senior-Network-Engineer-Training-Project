// Cross-domain evidence reviews. These do not count as additional curriculum topics.
window.FIELD_REVIEWS=[
 ['factory-access','Factory access after a policy-node outage',
 'A packaging terminal stays authorized on the switch while its application stops. A second terminal is rejected immediately. Do you fail over authentication, modify the authorization profile or recover the address pool?',
 'Treat the two terminals separately. Rebuild EAP exchanges and correlate each NAS session to its assigned role and address. A rejection is an explicit decision. Successful authentication without an eligible lease requires a DHCP investigation. Preserve the access boundary while correcting the relevant dependency.',
 'ise-psn-timeline cppm-role-contract jn-relay-binding ddi-range-headroom',
 `07:10:00   client A reauth starts                server A timeout
07:10:06   fresh exchange on B                  Access-Accept
07:10:07   access switch                         VLAN 120 applied
07:10:08   relay                                 giaddr 10.12.0.1
07:10:09   DHCP scope 10.12.0.0/24              eligible free 0
07:10:12   client B on same switch              Access-Reject`,
 [['Reissue the certificate of A','The server accepted A. Investigate the next failing dependency before changing identity.'],
 ['Verify eligible addresses for A and inspect the rejection reason for B','Correct. Trace the offered role, relay and lease independently from the explicit policy rejection.'],
 ['Trigger another PSN failover for B','That can interrupt other sessions without correcting B’s actual policy decision.']],1,
 'Produce two separate incident timelines. Prove a new lease and application transaction for A. Keep B denied until the identity owner confirms entitlement.'],
 ['publication','Change a published service without breaking TLS',
 'A public application is moving from a direct VIP to an application gateway behind a new security boundary. Define the cutover evidence and the earliest safe rollback point.',
 'Baseline public and private DNS, record original and translated tuples, then validate each TLS leg with the correct SNI. Pilot one hostname with a bounded drain. Preserve the old pool and certificate until both positive and negative transactions pass through the new route.',
 'forti-vip-publish pan-publish-http az-appgw f5-drain',
 `Client       → orders.example.test     HTTP 502
Outside FGT   → 192.0.2.41:443          VIP hit
Inside FGT    → 10.31.0.20:443          application gateway replies
Gateway probe → 10.31.1.30:443          host orders.example.test
Server SAN    → api.example.test         chain trusted`,
 [['Replace the public certificate','The frontend has already delivered an HTTP error. First investigate the failed backend identity check.'],
 ['Extend the drain timer','Draining protects requests in progress. This evidence shows an unhealthy backend before new work starts.'],
 ['Compare backend host, SNI and SAN using the intended API name','Correct. Test the backend identity without disabling validation. Confirm the application accepts the intended Host header.']],2,
 'Capture a verified backend handshake, a response containing the expected order-service identifier and a denied request for an unrelated host.'],
 ['wan-policy','A shared DNS service breaks after a WAN policy wave',
 'One region lost resolution after a route import change. The service owner proposes importing the complete services VRF. Defend a narrower solution.',
 'Identify the exact resolver endpoints, service VPN and return prefixes. Compare hub advertisement, branch policy and effective forwarding separately. Pilot explicit routes plus authorized UDP and TCP DNS. Prove that other shared prefixes remain isolated.',
 'sdwan-service-leak sdwan-omp-scope aws-forward az-resolver',
 `Region W → DNS relay 10.40.1.12        request sent
Relay → upstream 192.0.2.53             UDP query received
Upstream 192.0.2.53 → 10.40.1.12        reply sent
Services VRF 10.40.1.12                 default discard
Regional WAN policy export               10.40.2.0/24 only`,
 [['Review the missing return prefix and authorize the smallest reachable relay scope','Correct. Verify ownership and return-policy intent before widening an export.'],
 ['Increase resolver cache duration','It may reduce query volume but cannot deliver replies to a discarded route.'],
 ['Change only the outbound DNS server port','The server receives the request. The supplied forwarding table explains why the reply fails.']],0,
 'Submit a two-direction route matrix and a denied neighboring subnet test. Roll back the pilot if any unrelated service becomes reachable.'],
 ['labels','Transport migration with unequal label blocks',
 'Two vendor teams disagree about labels during a segment routing pilot. One proposes standardizing every global block before investigating. What do you ask for?',
 'Ask for the advertised index, block boundaries at every next hop, the active algorithm and installed forwarding operations. Translate indices into local labels. Compare MPLS forwarding with IGP reachability and check protection paths before considering a disruptive renumbering.',
 'xe-sr-index jn-sr-mpls jn-forwarding-proof jn-rsvp-protection',
 `Prefix 192.0.2.44/32       SID index 44
A → B → C → D
B block                     16000..16999
C block                     24000..24999
B forwarding                in 16044 out 24044 via C
Alternate E block           32000..32031`,
 [['B must send 16044 because it received 16044','An advertised index is interpreted against the next node’s block. Numeric continuity is not required.'],
 ['The primary swap is consistent but E cannot represent index 44 in this block','Correct. A 32-entry contiguous block represents indices 0 through 31. Validate the repair path independently.'],
 ['The loopback route alone proves the backup is safe','An IP route cannot prove label programming or downstream resolution during protection.']],1,
 'Draw the expected primary operations, identify the invalid repair and retain the prior protected path until a labeled failure test succeeds.'],
 ['drain','Avoid synchronized application failures during a cloud deployment',
 'A new release changes connection reuse and shutdown behavior. Error rates peak during rollout even though the load balancer reports enough targets. Identify two independent failure mechanisms.',
 'Map errors to active requests and new connections. For interrupted requests compare drain and process exit timestamps. For new connections inspect per-destination or per-worker NAT usage and retries. Revert one variable at a time and verify first-attempt success.',
 'aws-drain aws-nat-ports gcp-nat-burst f5-client-attribution',
 `00 s  target A starts 75-second request
05 s  deregistration delay begins, configured 120 s
35 s  orchestrator kills process
36 s  application retries on healthy target B
37 s  ErrorPortAllocation sum rises on gateway
       400 workers × 160 connections to one IP:port/protocol
       one gateway IPv4 address`,
 [['Raise deregistration delay to 180 seconds only','The process exits before either delay expires. Additional wait at the load balancer cannot keep that process alive.'],
 ['Change the DNS TTL for the partner','No evidence indicates incorrect resolution. It does not repair the early process exit.'],
 ['Allow graceful completion and constrain connection creation with pooling','Correct. The interrupted request needs another 40 seconds. The modeled 64,000 connections also exceed one address for that destination tuple.']],2,
 'Document the shutdown budget, per-destination connection ceiling and a stop rule for first-attempt errors. Verify application-side deduplication before replaying work.'],
 ['optics','A redundant campus path degrades during maintenance',
 'After a link upgrade, one bundle member shows rising errors. Should a remote team remove the member immediately?',
 'First identify affected services, spare throughput, minimum-link policy, optical telemetry and whether traffic hashes onto both members. Compare FEC, error deltas and peer configuration. Schedule isolation only if the residual path meets both capacity and forwarding criteria.',
 'cat-udld jn-lacp-mux eos-dom-trend eos-breakout',
 `Port channel   2 × 10 Gbit/s forwarding, minimum active links 2
Peak demand    7.2 Gbit/s
Member 1       clean over the last 15 minutes
Member 2       300 new CRC errors, peer receive power declining
No alternate routed path is installed`,
 [['Do not remove the member until a service-continuity plan exists','Correct. The remaining member has raw capacity but falls below minimum links. Coordinate alternate forwarding or a maintenance window.'],
 ['Proceed because 7.2 is below 10','This overlooks the bundle operational threshold and possible loss of the complete logical interface.'],
 ['Conclude the transmitter is faulty and replace it remotely','The trend narrows the domain but does not distinguish connector loss, optics and the fiber path. Coordinate both ends.']],0,
 'Present the failure-domain map, paired counter deltas, recovery threshold and a step-by-step return to dual forwarding.']
]
for(const [id,title,brief,answer,topics] of FIELD_REVIEWS){
 INTERVIEW_PANELS.push({id:'field-'+id,title:'Cross-vendor · '+title,brief,answer,topics:topics.split(' ')})
}
