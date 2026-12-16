{
  const platform='Check Point R82 • licensed isolated Gaia security gateways and SmartConsole';
  const docs='https://sc1.checkpoint.com/documents/R82/WebAdminGuides/EN/';
  const management=docs+'CP_R82_SecurityManagement_AdminGuide/CP_R82_SecurityManagement_AdminGuide.pdf';
  window.addCases('services','Check Point • policy and gateway operations',[
    {
      id:'cp-publish-install', title:'A published change still hits the old cleanup rule', platform,
      source:management,
      why:'SmartConsole edits belong to a management session. Publishing makes them available on the management server. The target gateway needs a successful installation of the relevant policy package before the intended access change can take effect. A successful install elsewhere can be misleading.',
      flow:'administrator session → published revision → selected package and target → gateway enforcement → fresh application probe',
      config:'1. On a routed lab gateway connect 192.0.2.0/24 and 198.51.100.0/24 with .1 gateways. Confirm a logged cleanup drop.\n2. In SmartConsole create host objects for 192.0.2.10 and 198.51.100.20. Above cleanup insert an Accept rule limited to that pair and HTTPS. Track Log.\n3. Review the session and publish. Test before installation. Then install Access Control on the intended lab target and check the per-target task result.',
      verify:'fw stat\n# Linux client, lab CA already trusted\ncurl --connect-timeout 4 --resolve app.test:443:198.51.100.20 https://app.test/',
      expected:'Synthetic comparison: management revision at 10:03, gateway still shows 09:00 policy. After installation the gateway timestamp advances and .10 reaches the test page. Control host .11 still matches cleanup.',
      fault:'An administrator selects a similarly named test gateway instead of the branch gateway. The task reports success.',
      diagnose:'Match log origin with the expected gateway or cluster. Compare package name, installation time and selected targets. Identify the actual matched rule and layer before changing rule order. Isolate certificate errors from transport denial.',
      lab:'Use a preconfigured lab HTTPS endpoint with a trusted app.test certificate. Record the policy identifier, matched rule and curl outcome before publication, after publication and after install. Repeat from .11. If no license is available, annotate those three states on paper.',
      rollback:'Remove only the test change after checking dependencies. Publish and install the reviewed package on every lab target actually changed. Confirm both hosts return to baseline.',
      qa:[['How could installation succeed while the ticket remains unresolved?', 'Success describes the selected package and targets. Compare the traffic log origin and actual installed policy with the approved path.'],['Why use a second client?', 'It tests the intended boundary. A positive result alone would also be consistent with accidentally permitting the entire subnet.']]
    },
    {
      id:'cp-clusterxl-path', title:'ClusterXL reports Active and Standby but the VIP stalls', platform,
      source:docs+'CP_R82_Installation_and_Upgrade_Guide/CP_R82_Installation_and_Upgrade_Guide.pdf',
      why:'In a high-availability ClusterXL deployment the member role, synchronization health and adjacent Layer 2 forwarding are separate observations. A switch may prevent the new active member from receiving VIP traffic even when both members agree on roles.',
      flow:'client 192.0.2.10 → cluster VIP .1 → member .2 or .3 → server 198.51.100.20 | separate sync network',
      config:'1. Use a prebuilt two-member High Availability cluster in an isolated VLAN. Give each data subnet a cluster VIP .1 and member IPs .2 and .3. Keep management and synchronization separate.\n2. Review cluster topology and installed policy on both members. Record configured virtual MAC behavior.\n3. Prepare one established transfer and independent short requests. Do not trigger a live outage for this exercise.',
      verify:'cphaprob state\ncphaprob -a if\nfw stat\n# On adjacent Linux guest\nip neigh show 192.0.2.1',
      expected:'Illustrative after role transition: member .3 Active and .2 Standby. The switch must deliver traffic for the currently valid VIP MAC to .3. With a stable virtual MAC the host neighbor entry can remain unchanged.',
      fault:'A virtual switch rejects the moved MAC. Both new requests and an established transfer stop after the role transition.',
      diagnose:'Compare cluster state from both peers and inspect monitored interfaces. Correlate adjacent neighbor and switch forwarding tables with port-security events and guest traffic counters. If fresh flows succeed while old transfers reset, investigate synchronization separately.',
      lab:'Tabletop two failures. At 12:00 the active member changes and the forwarding entry stays on the old port. At 12:10 the port is correct but existing transfers reset. Write a different first test for each and identify the switch evidence needed.',
      rollback:'Leave HA roles untouched in the tabletop. In an isolated rehearsal restore approved VLAN and MAC settings and verify peer agreement, application continuity and new traffic.',
      qa:[['Must a failover change the client ARP entry?', 'It depends on the MAC mode. With a stable virtual MAC the forwarding location can move while the client mapping stays valid.'],['Does a working management IP clear the data path?', 'Management can use an independent interface. Test the actual VIP, service and return path through the active member.']]
    },
    {
      id:'cp-manual-arp', title:'A manual static NAT rule has zero hits', platform,
      source:management,
      why:'For an on-link published address, the upstream host needs a destination MAC before an IP packet can reach the gateway. A manual translation rule by itself cannot answer an unresolved neighbor query. A routed address block has different delivery requirements.',
      flow:'outside .30 ARPs for 203.0.113.50 → Gaia external interface .1 → static DNAT → 198.51.100.20:443',
      config:'1. Use a standalone lab gateway 203.0.113.1/24 outside and 198.51.100.1/24 inside. Confirm .50 is reserved and unused.\n2. Define a scoped manual NAT rule from tester 203.0.113.30 to .50 HTTPS translating destination to the internal host. Configure matching access and logging.\n3. Review the manual proxy ARP mapping on the external segment using the correct interface MAC and supported Gaia workflow. Publish and install policy.',
      verify:'fw stat\n# On outside Linux test host\nip route get 203.0.113.50\nip neigh show 203.0.113.50',
      expected:'Simulated before proxy ARP: directly connected route, neighbor FAILED and no request in firewall logs. After ownership is correct, the neighbor resolves to the external MAC and a fresh connection reaches policy evaluation.',
      fault:'A migration from automatic to manual NAT omitted the on-link address ownership step.',
      diagnose:'Determine whether the upstream device resolves the VIP or routes via a next hop. For direct delivery verify ARP request and reply on the correct VLAN. Once packets arrive, check rule order, translated route and backend return gateway.',
      lab:'On an isolated segment compare a directly connected /24 with a more specific upstream /32 route via .1 on paper. For each draw the address being resolved and identify which MAC should receive the frame. Test the published service only with the reserved lab address.',
      rollback:'Remove only the lab translation and access entries, publish and install, then retire the matching proxy ARP entry. Check for other mappings before changing shared state.',
      qa:[['Would you add proxy ARP for every translated address?', 'No. First determine the upstream forwarding decision. A routed block delivered via a gateway needs resolution of that next hop.'],['How do zero hits guide diagnosis?', 'Check that packets reach the correct interface before editing policy. Verify logging scope as well, since an empty log alone cannot prove missing ingress.']]
    }
  ]);
}
{
  const platform='Zscaler Internet Access • cloud tenant, historical reference architecture, verify tenant controls';
  const docs='https://help.zscaler.com/downloads/zia/reference-architecture/';
  window.addCases('services','Zscaler • private access and web forwarding',[
    {
      id:'zpa-group-path',title:'Private application fails only when one connector group is selected',
      platform:'Zscaler Private Access • authorized tenant or tabletop, indexed help excerpt',
      source:'https://help.zscaler.com/zpa/about-connector-groups',
      why:'A connected App Connector can reach the cloud service while lacking a usable route or DNS answer for the origin. Associating an application with multiple groups assumes each eligible group can actually reach the relevant application.',
      flow:'authorized user → ZPA service → App Connector in group A or B → private DNS and TCP/443 → erp.example.test',
      config:'1. Model erp.example.test:443 as a dedicated application segment. Limit access to a synthetic pilot identity and keep a denied control account.\n2. Associate its server group with connector groups A and B only after testing reachability from each location.\n3. Record the resolver, egress subnet and expected server address 198.51.100.20 for each group.',
      verify:'dig erp.example.test A +short\nopenssl s_client -connect erp.example.test:443 -servername erp.example.test -verify_hostname erp.example.test -verify_return_error',
      expected:'Synthetic comparison from authorized Linux test guests colocated with each connector network: A resolves .20 and validates TLS. B resolves a retired .21 and times out. These probes approximate the origin path only.',
      fault:'The application team expands eligibility to a second region whose resolver has stale private-zone data.',
      diagnose:'Correlate the failure time with access decisions and selected connector telemetry. Compare private DNS, origin routing, permitted source and certificate chain in the affected location. Validate with the actual authorized client after local checks.',
      lab:'Build a two-group readiness matrix for DNS, TCP, TLS and application response. Give B the wrong DNS answer. Explain why adding more connectors to B cannot repair the shared dependency. Confirm the control identity remains denied.',
      rollback:'Reinstate the last verified group association after checking available capacity. Repair the isolated resolver and requalify B before broadening eligibility.',
      qa:[['Does connector health prove application availability?', 'It confirms only part of the path. Test origin-side resolution and service reachability as well as end-user authorization.'],['Why avoid a broad network access rule during diagnosis?', 'It changes the scope of access without proving a connector can reach the origin. Keep the application boundary and test each dependency independently.']]
    },
    {
      id:'zia-pac-decision',title:'A browser uses the proxy while a scheduled job takes another path',platform,
      source:docs+'traffic-forwarding-zscaler-internet-access/Traffic-Fowarding-in-ZIA-Reference-Architecture.pdf',
      why:'A PAC file is evaluated by cooperating applications. Browser policy alone cannot establish that every service uses the same forwarding path. DIRECT expresses a proxy decision, while a separate network tunnel may still carry the traffic through inspection.',
      flow:'application → PAC evaluator if supported → selected proxy or direct connection → network forwarding → destination',
      config:'Offline JavaScript fixture only. Do not deploy these reserved names.\nfunction FindProxyForURL(url, host) {\n  if (host === "intranet.example.test") return "DIRECT"\n  return "PROXY edge-a.example.test:8080; PROXY edge-b.example.test:8080"\n}\nfor (const host of ["intranet.example.test","web.example.test"]) {\n  console.log(FindProxyForURL("https://" + host, host))\n}',
      verify:'node pac-fixture.js',
      expected:'The intranet name returns DIRECT. The public test name returns two ordered proxy choices. The script tests only string decisions. Actual failover behavior depends on the consuming application.',
      fault:'An unattended inventory client uses its own HTTP library and never loads the managed browser PAC file.',
      diagnose:'Identify the process account and supported proxy configuration. Compare the effective PAC revision, local decisions, connection destination and service logs. Check for network-layer forwarding before declaring an inspection gap.',
      lab:'Save the JavaScript portion as pac-fixture.js. Add intranet.example.test.invalid as a negative control and verify it selects the proxy list. Diagram the scheduled client separately and propose an approved forwarding method compatible with that application.',
      rollback:'Discard the local fixture. If validating an authorized tenant pilot, restore the original client assignment and verify the previous log path.',
      qa:[['Would appending DIRECT improve availability?', 'Some clients could attempt a direct path when proxies fail. That changes the security boundary and requires explicit policy review.'],['Why might a DIRECT transaction still reach ZIA?', 'A branch tunnel or other network forwarding mechanism can independently service the connection after the browser has made its decision.']]
    },
    {
      id:'zia-ca-migration',title:'A Linux automation runner fails during an inspection CA migration',platform,
      source:docs+'tlsssl-inspection-zscaler-internet-access/TLS-SSL-Inspection-with-Zscaler-Internet-Access.pdf',
      why:'An inspected TLS connection involves separate client-facing and origin-facing trust decisions. A managed browser may receive the new enterprise trust chain while a container still uses an older image-specific CA bundle. An HTTP access rule cannot repair a failed TLS handshake.',
      flow:'runner trust bundle → proxy-issued leaf → ZIA inspection → origin certificate → synthetic HTTPS endpoint',
      config:'1. Prepare an authorized synthetic HTTPS endpoint and a managed test browser plus disposable Linux runner. Use the same forwarding method or record differences explicitly.\n2. In a limited pilot verify the approved CA chain and expiry dates. Stage the new trust bundle alongside the old before changing the issuing chain.\n3. Rebuild the test image from its managed CA source. Leave verification enabled.',
      verify:'curl --verbose --head https://reports.example.test/\n# Explicit approved lab CA bundle for comparison\ncurl --cacert pilot-bundle.pem --head https://reports.example.test/',
      expected:'Simulated on an inspected lab path: default runner reports an untrusted issuer. The approved complete pilot bundle permits an HTTP response. Confirm the intended issuer and hostname before inferring success.',
      fault:'The host OS trust store was updated, but an immutable runner image retained its embedded CA set.',
      diagnose:'Compare issuer, trust source, hostname, clock and observed proxy path for both clients. Check the service-side origin validation separately. A different issuer can also mean the clients took different paths.',
      lab:'Use only a tenant-approved synthetic endpoint without cookies or credentials. Compare default and explicit bundle checks inside the same disposable image. Redact verbose logs. On paper define rollout gates covering browser, runner and pinned applications.',
      rollback:'Restore the last trusted pilot chain and image if verification fails. Keep required old trust until rollback risk has passed. Remove temporary lab files through the disposable environment lifecycle.',
      qa:[['Why avoid turning certificate checks off?', 'A successful request would no longer demonstrate endpoint authentication. Compare against an approved bundle while preserving hostname and trust validation.'],['How do you separate inspection CA failure from origin expiry?', 'Check the presented issuer and client trust result, then review the service-side origin validation event. Repair the failing leg instead of expanding a blanket exception.']]
    }
  ]);
}
{
  const platform='Infoblox NIOS • WAPI 2.13.7 documentation mirror, isolated Grid or tabletop';
  const docs='https://ipam.illinois.edu/wapidoc/';
  window.addCases('services','Infoblox • DDI service reliability',[
    {
      id:'nios-dns-views',title:'A new recursive resolver changes the answer at one factory',platform,
      source:docs+'objects/view.html',
      why:'A DNS view can serve different data for the same name. When an intermediary forwards queries, the authoritative service normally sees the resolver as its client. Moving branches to a shared resolver can collapse distinctions that previously depended on source addresses.',
      flow:'plant client → recursive resolver 192.0.2.53 → authoritative Grid member 198.51.100.53 → selected view → cached answer',
      config:'1. In a licensed lab Grid define plant and fallback DNS views. Scope plant to resolver 192.0.2.53 and order it before the general match.\n2. Add app.example.test A 198.51.100.20 in plant and 203.0.113.20 in fallback. Use a short lab TTL and record the original settings.\n3. Prepare a second resolver 192.0.2.54 outside the match. Forward the test zone only.',
      verify:'dig @192.0.2.53 app.example.test A +noall +answer\ndig @192.0.2.54 app.example.test A +noall +answer',
      expected:'Synthetic: .53 returns 198.51.100.20 and .54 returns 203.0.113.20. Both can return NOERROR. Verify resolver egress addresses at the authoritative service.',
      fault:'An upstream NAT translates both resolvers to one address, so both clients receive the fallback answer.',
      diagnose:'Compare the requested name and type, resolver choice, source observed by the authority, view order and remaining TTL. Trace one uncached lookup from each resolver before changing records.',
      lab:'Draw a source-to-view table before and after introducing shared translation. Repeat the two queries after cache expiry on a disposable Grid. Decide whether distinct forwarding paths or common data better fit the site boundary.',
      rollback:'Revert the lab forwarding rules and remove the test zone copies before retiring the lab views. Verify the baseline after TTL expiry.',
      qa:[['Why might a direct query return a misleading answer?', 'The test workstation can select a different view than its normal recursive resolver. Reproduce the actual request path.'],['Would a shorter TTL correct the mapping?', 'It only reduces persistence of a cached answer. The next lookup still selects the wrong view until the source or matching logic is corrected.']]
    },
    {
      id:'nios-relay-peer',title:'DHCP failover survives in the Grid but fails at one relay',platform,
      source:docs+'objects/dhcpfailover.html',
      why:'A server failover relationship and a relay destination list solve different problems. A healthy relationship does not deliver client broadcasts to the surviving member. Existing clients can hold valid leases while new devices fail to acquire an address.',
      flow:'client VLAN 192.0.2.0/24 → relay .1 → NIOS primary 198.51.100.11 and secondary .12 → relayed offer',
      config:'1. In an isolated model assign a DHCP range .100–.150 to a NIOS failover association covering both servers. Record the server types and current peer health.\n2. On the test VLAN compare a relay list containing .11 with a list containing both .11 and .12.\n3. Confirm return routes to the relay and identify any filtering of relay traffic. Keep the segment detached from enterprise DHCP.',
      verify:'ip -4 addr show\n# Linux relay lab only, bounded protocol observation\nsudo tcpdump -ni eth1 -c 12 "udp port 67 or udp port 68"',
      expected:'Synthetic relay observation: one client transaction ID is forwarded to both peers. A valid offer reaches the relay and then the test guest. Both servers need not offer simultaneously.',
      fault:'A replacement switch retains only the primary relay target. During primary maintenance the secondary never sees a new discovery.',
      diagnose:'Follow the transaction ID from client VLAN to server subnet. Verify relay address, destination list, association membership and free leases. If a valid offer returns to the relay, inspect VLAN delivery and DHCP snooping trust.',
      lab:'On paper remove the primary path while preserving the peer relationship. Compare an already leased workstation with a newly booted guest. In an isolated test use synthetic clients only and stop the observer after one exchange.',
      rollback:'Restore the captured relay configuration, stop observation and discard test captures. Never force a partner state to compensate for a missing relay destination.',
      qa:[['What evidence separates a relay problem from exhaustion?', 'A missing relayed discovery points to delivery. A received discovery with no available eligible lease points toward allocation or scope state.'],['Why can monitoring stay green?', 'Server reachability and existing leases can survive. Add a controlled acquisition test for the actual client segment.']]
    },
    {
      id:'nios-wapi-page',title:'Prevent a partial WAPI export from erasing the IPAM baseline',platform,
      source:docs+'index.html',
      why:'A positive _max_results can silently truncate an ordinary search. A successful response may represent only one page. Treat the results as provisional until every continuation has been retrieved and validated.',
      flow:'network query → result plus next_page_id → next request with _page_id → validate coverage → reviewed snapshot',
      config:'Offline fixture only. Model GET /wapi/v2.13.7/network?_paging=1&_return_as_object=1&_max_results=1\npages = {None: {"result":["192.0.2.0/24"], "next_page_id":"b"}, "b":{"result":["198.51.100.0/24"]}}\nkey, seen, rows = None, set(), []\nwhile True:\n    if key in seen or key not in pages: raise ValueError("Incomplete export")\n    seen.add(key)\n    page = pages[key]\n    rows.extend(page["result"])\n    if "next_page_id" not in page: break\n    key = page["next_page_id"]\nprint(rows)',
      verify:'python pages.py',
      expected:'The fixture prints both /24s. Removing page b or returning the same continuation twice raises Incomplete export before publication.',
      fault:'A collector replaces the previous 48-site snapshot after reading the first page. Thousands of legitimate records appear deleted.',
      diagnose:'Check paging options, continuation history, response shape and account visibility. Compare network views and expected site coverage. Reconcile concurrent edits before interpreting an apparent removal.',
      lab:'Save only the Python portion as pages.py. Run the normal, missing-page and repeated-token fixtures. Add a duplicate network in another network view and explain why a production key must include the view. Do not query the documentation host.',
      rollback:'Discard failed candidates and retain the prior complete snapshot. Require operator review of anomalous removal counts before downstream synchronization.',
      qa:[['Is the continuation token a page number?', 'Treat it as opaque. Pass the server value in _page_id and detect repeats rather than constructing offsets.'],['Does the last page prove complete enterprise coverage?', 'It proves traversal of the requested result set. A changed filter or restricted role can still omit entire network views.']]
    }
  ]);
}
