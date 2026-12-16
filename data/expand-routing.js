{
 const bgp='https://docs.frrouting.org/en/stable-10.2/bgp.html'
 const ospf='https://docs.frrouting.org/en/stable-10.2/ospfd.html'
 const platform='FRRouting 10.2 · vtysh · disposable Linux lab'
 const db=[
 ['frr-ebgp-policy','Established with zero accepted prefixes',bgp,
 'The traditional FRR profile can require explicit eBGP policy in each direction. Negotiated capabilities and keepalives establish a session even when NLRI exchange is intentionally restricted. This is a frequent failure during migration from permissive defaults.',
 'R1 AS65001 10.0.12.1/30 ↔ R2 AS65002 10.0.12.2/30. Originate only the local loopback. Accept precisely the peer loopback.',
 `ip prefix-list FROM2 seq 10 permit 10.255.0.2/32
ip prefix-list TO2 seq 10 permit 10.255.0.1/32
router bgp 65001
 address-family ipv4 unicast
  neighbor 10.0.12.2 prefix-list FROM2 in
  neighbor 10.0.12.2 prefix-list TO2 out`,
 'show bgp ipv4 unicast summary\nshow bgp neighbors 10.0.12.2\nshow bgp ipv4 unicast neighbors 10.0.12.2 advertised-routes',
 'With policy enforcement enabled a missing direction may show (Policy). After mirrored rules both sides accept exactly one /32.',
 'Peering is established. Review reports zero imported routes even though R2 has a valid local prefix.',
 'Read the neighbor policy messages. Check that the network statement has an exact backing route, then compare prefix lists and advertised routes. An inbound permit cannot compensate for a missing outbound policy on R2.',
 'Use the supplied R1/R2 files. On a lab clone remove only FROM2 from the R1 neighbor. Observe received and sent columns separately. Restore the filter, request a supported route refresh if needed, then verify loopback-to-loopback traffic.',
 'Restore both original prefix lists. Avoid disabling policy enforcement globally. A permissive workaround could export unrelated connected routes.',
 ['What does an Established session actually prove?','TCP and BGP negotiation succeeded and the session is live. Inspect negotiated address families, export policy, import policy, next-hop validity and actual FIB installation separately.'],
 ['Why test an unauthorized prefix in the lab?','A positive test proves only that one route crossed. A second local network outside the contract must remain absent at the peer even when intentionally originated.']],
 ['frr-aggregate','A summary remains advertised after the last useful service fails',bgp,
 'A BGP aggregate is driven by contributing routes in the BGP table. A surviving infrastructure prefix may keep a large block visible even if the application subnet has disappeared. An upstream can continue sending traffic to a site with no service.',
 'R1 originates 10.40.1.0/24 and 10.40.2.0/24 → aggregate 10.40.0.0/16 → R2. R2 must have no independent route to the failed child in this experiment.',
 `router bgp 65001
 address-family ipv4 unicast
  network 10.40.1.0/24
  network 10.40.2.0/24
  aggregate-address 10.40.0.0/16 summary-only`,
 'show bgp ipv4 unicast 10.40.0.0/16\nshow bgp ipv4 unicast neighbors 10.0.12.2 advertised-routes\nshow ip route 10.40.1.8',
 'R2 learns only the /16 from these contributors. Removing the first network leaves the summary. Removing both withdraws it after convergence unless another contributor exists.',
 'Traffic for a failed application still arrives at the primary edge instead of the recovery site.',
 'Compare all contributing prefixes, any discard route and the alternate advertisement. A backup /16 can lose to an equally specific preferred path. Determine whether the backup should announce a more specific subnet during recovery.',
 'Add two connected test LANs to R1 and permit the /16 in TO2 and reciprocal FROM1. Apply the aggregate. Withdraw each network statement in turn. Observe R2 then restore both. Compare the behavior with a more specific backup announcement.',
 'Remove the aggregate only after validating required specific advertisements and receiving filters. Restore original neighbor contracts and test routes.',
 ['Does any connected route automatically contribute to a BGP aggregate?','The relevant more specific must exist in the BGP table. Check local origination or redistribution. A connected-only route in the main table is insufficient.'],
 ['Why retain a discard route for a summary?','It can terminate traffic to uncovered addresses locally rather than returning them via default and creating a loop. Monitor discard hits so summarization does not conceal service loss.']],
 ['frr-next-hop','iBGP propagation across a nontransitive underlay',bgp,
 'An iBGP speaker can preserve the external next hop when propagating an eBGP route. Internal TCP connectivity between routers does not imply reachability to the transit network facing a provider.',
 'R2 external 10.0.12.2 → R1 border → R3 internal 10.0.13.3. R3 knows 10.0.13.1 but lacks 10.0.12.0/30 and a default.',
 `router bgp 65001
 neighbor 10.0.13.3 remote-as 65001
 address-family ipv4 unicast
  neighbor 10.0.13.3 next-hop-self`,
 'show bgp ipv4 unicast 10.255.0.2/32\nshow ip route 10.0.12.2\nshow ip route 10.255.0.2/32',
 'On R3 before correction the external next hop is inaccessible. After correction the selected next hop is 10.0.13.1 and the route can install.',
 'The prefix appears on R3 in BGP but no usable route exists in the forwarding table.',
 'Inspect next-hop recursion before manipulating preference. Confirm the new next hop resolves via a path independent of the affected BGP prefix. If the route is valid but absent, inspect competing route sources and forwarding installation.',
 'Add R3 AS65001 with a routed R1 link 10.0.13.1/29 to 10.0.13.3/29 and a reciprocal iBGP neighbor. First omit next-hop-self. Record R3 tables before and after the change. A successful round trip also needs an authorized return source.',
 'Restore the original peer policy and remove the R3 test connection. Validate underlay recursion before reverting any working next-hop rewrite.',
 ['Should every provider peering LAN enter the IGP?','That expands infrastructure scope and couples transit changes to the underlay. Border next-hop rewriting can contain the policy if the border itself is reliably reachable.'],
 ['What would next-hop-self hide during troubleshooting?','Internal routers now resolve the border address. The actual provider next hop must be inspected at the border, especially when comparing two external exits.']],
 ['frr-community','Prevent accidental onward export with NO_EXPORT',bgp,
 'Standard communities carry routing intent across policy boundaries. NO_EXPORT allows internal distribution but limits announcement beyond the receiving confederation boundary. The receiver has to actually receive the community.',
 'R1 AS65001 → R2 AS65002 → R3 AS65003. R1 sends its test host route to R2. R2 may use the route internally. R3 must not learn it.',
 `route-map INTERNAL-ONLY permit 10
 match ip address prefix-list TO2
 set community no-export additive
router bgp 65001
 address-family ipv4 unicast
  neighbor 10.0.12.2 send-community standard
  neighbor 10.0.12.2 route-map INTERNAL-ONLY out`,
 'show bgp ipv4 unicast 10.255.0.1/32\nshow bgp ipv4 unicast neighbors 10.0.23.3 advertised-routes',
 'R2 sees Community: no-export on the host route. The route is absent from advertisements toward the external R3.',
 'A partner learns a prefix that should have remained inside the transit AS.',
 'Work from the originating policy to the receiving attributes. Check community transmission, replacement by intermediate route maps and alternate origins of the same prefix. A new aggregate can have distinct attributes.',
 'Extend R2 to AS65003 across 10.0.23.2/29 and .3 using explicit host filters. Verify R3 learns the host initially. Apply the R1 route map and run the verification at R2. Confirm withdrawal on R3 and continued R2 reachability.',
 'Remove the external test session before restoring baseline exports. Keep explicit outbound allowlists even when communities are honored.',
 ['Why use additive?','Replacing all standard communities could remove preexisting classification or traffic engineering intent. Inspect the received attribute set before and after.'],
 ['Is a community an authorization boundary?','A policy can remove it and another route can be originated independently. Use explicit export controls, route monitoring and agreed prefix ownership.']],
 ['frr-ospf-stub','Contain external route scale inside a stub area',ospf,
 'A conventional stub area suppresses AS-external Type 5 LSAs and uses an ABR-originated default for external destinations. This changes failure visibility at the edge. An ABR can still advertise default into the area while an upstream service is impaired.',
 'R0 area 0 ↔ R1 ABR ↔ area 10 R2. R0 injects a synthetic external prefix. R2 has no local external redistribution.',
 `router ospf
 area 0.0.0.10 stub`,
 'show ip ospf neighbor\nshow ip ospf database external\nshow ip ospf database summary\nshow ip route ospf',
 'R2 has a Full adjacency after matching area flags, no Type 5 for the test route and an inter-area default through the ABR.',
 'An area conversion leaves neighbors missing and the branch loses routes.',
 'Compare area IDs, external routing capability in Hellos and configured area type on every participating router. Once adjacency recovers verify both the new default and the ABR onward path. A stub flag mismatch prevents normal neighbor formation.',
 'Use an isolated three-router chain with area 10 on 10.0.12.0/30 and area 0 on 10.0.1.0/30. Record the ordinary-area LSDB. Change R1 first and observe the mismatch. Change R2, then compare LSAs and an external destination probe.',
 'Restore the former area type on both sides in a coordinated window. Expect adjacency renegotiation. Verify external routes return before withdrawing any temporary path.',
 ['Does a stub area remove all inter-area routes?','A regular stub can still receive summary LSAs. Suppressing other summaries is a separate design choice. Check actual ABR behavior.'],
 ['How would you retain local redistribution at the branch?','Consider an NSSA where supported and examine Type 7 origination, ABR translation and default handling before conversion. A conventional stub excludes this requirement.']],
 ['frr-ospf-drain','OSPF restart safety with max-metric router LSAs',ospf,
 'A router can form adjacencies before all dependent forwarding services recover. Advertising high transit cost on startup lets other routers learn the node while preferring a usable bypass. The effect depends on actual alternative paths.',
 'R1 → R2 → R4 normally costs 20. R1 → R3 → R4 costs 40. An R2 restart temporarily makes the latter the preferred transit path.',
 `router ospf
 max-metric router-lsa on-startup 120`,
 'show ip ospf database router\nshow ip ospf neighbor\nshow ip route 10.255.0.4/32',
 'During the timer R2 transit links advertise high metric and R1 selects R3 after SPF. Once normal costs return R1 selects R2 if the original topology is intact.',
 'Traffic returns to a rebooted node as soon as the IGP converges while its dependent policy is still loading.',
 diagnoseText(),
 'Build the diamond in area 0 with point-to-point links. Set both directed interface costs to 10 along the upper path and 20 on the lower. Add the startup setting on R2, save only inside the lab and restart the isolated process. Sample the route on R1 and compare with R2 service readiness.',
 'Restore the saved lab configuration and monitor traffic redistribution. Ensure R3 capacity can carry the full load during the drain.',
 ['Can high metrics isolate a single-homed host?','Its only path may still traverse R2. High cost discourages transit but does not withdraw every reachable prefix. Identify exceptions explicitly.'],
 ['How would you choose 120 seconds for production?','It is a lab value. Measure worst credible dependency startup under load, define readiness probes and retain a manual hold procedure when a fixed timer is inadequate.']]
 ]
 function diagnoseText(){return 'Correlate the first Full adjacency, first transit route and first successful service probe. If the backup also routes through R2, raising cost cannot create path diversity. If service startup exceeds the timer, a fixed delay alone is insufficient.'}
 window.addCases('core-engineering','Routing policy and convergence',db.map(([id,title,source,why,flow,config,verify,expected,fault,diagnose,lab,rollback,...qa])=>({
   id,title,platform,source,why,flow,config,verify,expected,fault,diagnose,lab,rollback,qa
 })))
}
