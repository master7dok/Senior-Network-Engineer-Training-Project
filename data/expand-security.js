{
  const platform = 'Standalone PAN-OS 12.1 • isolated licensed lab';
  const admin = 'https://docs.paloaltonetworks.com/ngfw/administration/';
  window.addCases('palo-alto', 'PAN-OS • change control and inspection', [
    {
      id:'pan-commit-ownership', title:'Shared candidate configuration during a maintenance freeze', platform,
      source:admin + 'firewall-administration/launch-the-web-interface/commit-validate-and-preview-firewall-configuration-changes',
      why:'An object saved by one administrator may be referenced by a pending policy owned by another. Committing unrelated changes during an incident can widen the outage. Validation checks configuration consistency while the running policy still handles traffic.',
      flow:'administrator edits → shared candidate → preview scope → validate dependencies → commit job → running configuration → traffic test',
      config:'1. Export a named baseline from Device > Setup > Operations. Keep console access.\n2. In Objects > Addresses create an unused host lab-client for 192.0.2.10. Review the Commit dialog and preview differences.\n3. Restrict changes to the intended administrator where available. Validate, inspect warnings and commit only an independent reviewed diff.',
      verify:'show jobs all\nshow config running | match lab-client',
      expected:'Simulated: validation succeeds, running search is empty. After a successful commit the running search contains lab-client. Check job type and ID because validation also generates a job.',
      fault:'An unrelated administrator has a pending routing change. A second pending rule depends on an object excluded from the intended commit.',
      diagnose:'Compare author, scope and referenced objects against the change ticket. If validation reports missing dependencies, coordinate ownership and sequence the object first. Recheck the preview immediately before submission.',
      lab:'Using two authorized lab accounts, stage independent address objects .10 and .11. Preview the full and restricted diffs. Apply only .10 and demonstrate that .11 remains pending. With one account, model the two diffs on paper.',
      rollback:'Have each owner revert their pending edit or remove their committed test object after checking references. Verify the resulting diff before committing. A wholesale snapshot restore risks undoing unrelated work.',
      qa:[['Why could the change board reject a valid configuration?', 'Syntax and dependency checks cannot demonstrate intended traffic behavior, approved scope or recovery access. Supply a scoped diff, proof of access and positive and negative tests.']]
    },
    {
      id:'pan-ha-failure-vote', title:'Choosing an HA failure condition for redundant paths', platform:'PAN-OS 12.1 • active/passive pair or tabletop',
      source:admin + 'high-availability/set-up-activepassive-ha/define-ha-failover-conditions/define-ha-failover-conditions-pan-os',
      why:'A carrier can lose upstream forwarding while Ethernet remains up. One unreliable ICMP target can also trigger a needless transition. Decide whether the passive path would actually improve service before choosing a failure threshold.',
      flow:'active virtual router → WAN → probes 198.51.100.10 and 203.0.113.10 → destination group → path group → HA decision',
      config:'1. In Device > High Availability > Link and Path Monitoring identify one lab virtual router and two controlled ICMP responders beyond the first hop.\n2. Model a single destination group using All for its failure condition. Record conditions at every enclosing level.\n3. Compare with link monitoring for physical carrier loss. Leave production thresholds unchanged.',
      verify:'show high-availability state\nshow routing route',
      expected:'Illustrative after probe thresholds expire: one target lost → destination group healthy with All. Both lost → group failed. Check higher-level conditions and peer eligibility separately.',
      fault:'A maintenance window on one responder causes unnecessary failover under Any even though application latency is unchanged.',
      diagnose:'Compare probe source, route, ICMP filtering and target uptime on both possible paths. Correlate system HA events with interface changes. Shared upstream failure can affect both peers.',
      lab:'On paper enumerate up/up, down/up, up/down and down/down for Any and All. Then assign each target to a different critical service. Explain which partial outage All would hide and propose separate service alarms.',
      rollback:'Restore the original monitor groups and thresholds from the reviewed diff in the lab. Confirm role stability and both probe paths before another trial.',
      qa:[['Would you always select All?', 'No. It suppresses single-target noise but can hide one critical path failure. Model service dependencies and prove that the standby has a working alternative.']]
    },
    {
      id:'pan-app-port-exception', title:'App-ID exception for a nonstandard listener', platform,
      source:admin + 'app-id/application-default',
      why:'A valid application on an unexpected port may fail under application-default. A service object restricts transport ports while App-ID restricts classified traffic. Dropping either constraint changes the exposure.',
      flow:'192.0.2.10 → trust → application and service check → dmz → 198.51.100.20 TCP/18080',
      config:'1. Use routed /24 lab segments with .1 firewall gateways. Check the installed web-browsing definition excludes TCP/18080.\n2. Create a logged trust to dmz web-browsing rule for these two hosts with application-default.\n3. Add a separate, time-limited rule above it retaining application and addresses but selecting a TCP/18080 service. Preview and commit each phase.',
      verify:'show session all filter destination 198.51.100.20',
      expected:'Illustrative after the exception: a sustained HTTP request matches the named exception on 18080. A completed short request may appear only in Traffic logs. A second source .11 remains blocked.',
      fault:'A broader port-based allow above the intended rule makes the baseline succeed. The operator mistakenly credits App-ID.',
      diagnose:'Inspect the actual rule, application, port and session end reason. Compare first-match ordering and use fresh connections. An early deny may precede complete application identification.',
      lab:'Run python -m http.server 18080 in an empty disposable Linux directory. Compare curl -I --max-time 5 http://198.51.100.20:18080 from .10 and .11 before and after the exception. Record the rule name with each success.',
      rollback:'Stop the listener and remove the exception and unused service. Restore the original rulebase. Verify the host pair no longer receives the nonstandard permission.',
      qa:[['Why keep a separate rule?', 'It gives the exception its own owner, expiry and hit count while preserving default-port enforcement for unrelated flows.']]
    },
    {
      id:'pan-decrypt-scope', title:'Prove the scope of a TLS inspection pilot', platform:'PAN-OS 11.1 policy reference • verify controls on installed release',
      source:'https://docs.paloaltonetworks.com/ngfw/help/11-1/policies/policies-decryption',
      why:'A decryption rule selects traffic for inspection. Security policy independently authorizes access. Forward proxy produces two TLS legs, so an endpoint trust error and an upstream certificate error require different remediation.',
      flow:'managed client → TLS to proxy-issued certificate → firewall → separate TLS to origin',
      config:'1. Start with a sanctioned lab CA, managed test client 192.0.2.10 and HTTPS origin 198.51.100.20 named app.test. Verify origin chain and DNS first.\n2. In Policies > Decryption scope SSL Forward Proxy to that client and origin. Place approved no-decrypt exceptions first.\n3. Use the existing lab decryption profile and trust configuration. Preview, commit and retest with a fresh TLS connection.',
      verify:'openssl s_client -connect 198.51.100.20:443 -servername app.test -verify_hostname app.test -verify_return_error',
      expected:'Simulated Linux output with an appropriately trusted pilot CA: issuer identifies the lab proxy, Verify return code: 0 (ok). A control host outside scope sees the original trusted issuer.',
      fault:'Only a command-line client fails. Its CA bundle differs from the browser trust store.',
      diagnose:'Compare presented leaf issuer, hostname and chain in both clients. Check policy order and origin validation. Distinguish an unmanaged trust bundle from application pinning. Never distribute Forward Untrust as a trusted root.',
      lab:'Compare issuer and validation on pilot and control Linux guests using synthetic data. Collect only certificate metadata. Explain why successful validation alone cannot prove decryption occurred.',
      rollback:'Withdraw the pilot rule, commit and verify the original issuer returns. Remove lab-only trust anchors from disposable clients.',
      qa:[['What justifies a decryption exception?', 'Demonstrate an approved privacy boundary or reproducible incompatibility. Document the narrow match, compensating controls, owner and review date.']]
    }
  ]);
}
{
  const platform = 'F5 BIG-IP LTM • 11.5.1 legacy concepts, use a supported licensed VE for practice';
  const docs = 'https://techdocs.f5.com/kb/en-us/products/big-ip_ltm/manuals/product/';
  const ltm = docs + 'ltm-concepts-11-5-1/';
  window.addCases('services', 'F5 BIG-IP LTM • delivery incidents', [
    {
      id:'ltm-member-monitor', title:'Green node, unavailable checkout service', platform,
      source:ltm + '6.html',
      why:'A node represents an address. A member adds a service port within a pool. An ICMP response or TCP handshake can mask an application returning an error page. A shared node failure can also affect several pools at once.',
      flow:'client 192.0.2.10 → shop_vs 192.0.2.80:80 → shop_pool → 198.51.100.11:8080 or .12:8080',
      config:'1. On a two-arm lab VE use self addresses 192.0.2.1/24 and 198.51.100.1/24. Route Linux guest replies through the VE.\n2. In Local Traffic > Pools create shop_pool with both members. Point a Standard HTTP virtual server shop_vs at it.\n3. Clone the HTTP monitor. Send GET /ready HTTP/1.1\\r\\nHost: shop.test\\r\\nConnection: close\\r\\n\\r\\n and require READY_OK. Attach it to the pool.',
      verify:'tmsh show ltm pool /Common/shop_pool members\ntmsh show ltm virtual /Common/shop_vs',
      expected:'Simulated after timeout: .11:8080 available, .12:8080 unavailable. Newly balanced requests reach .11. Node reachability may remain healthy on both.',
      fault:'The decoy response says NOT_READY_OK. A substring check still finds the configured token.',
      diagnose:'Compare direct response bodies from the monitor network. Verify Host, path, inherited monitor settings and minimum successful checks. Use an unambiguous readiness marker absent from all error bodies.',
      lab:'Serve a ready file containing READY_OK with python -m http.server 8080 in each empty lab directory. Change .12 to MAINTENANCE. Wait for the configured timeout and compare member counters across fresh requests. Then try the decoy body and document the false positive.',
      rollback:'Restore the file and verify both members recover. Save a clean checkpoint for later exercises. Remove the virtual server before deleting its pool and monitor at final cleanup.',
      qa:[['Should readiness check every dependency?', 'Only include failures for which removing this member improves service. If every member shares a failed dependency, indiscriminate removal can turn partial degradation into a total outage.']]
    },
    {
      id:'ltm-return-snat', title:'Prove why a one-arm VIP needs a return path', platform,
      source:ltm + '17.html',
      why:'A Standard virtual server proxies two transport connections. Preserving the client address on the server leg requires the reply to traverse BIG-IP. On a common subnet a member can deliver replies straight to the client.',
      flow:'192.0.2.10 → 192.0.2.80:80 | BIG-IP self 192.0.2.1 → 192.0.2.11:8080',
      config:'1. Use a separate isolated /24 VLAN with client, self IP, VIP and one Linux member. Create a Standard virtual server one_arm and pool arm_pool.\n2. Start with Source Address Translation set to None.\n3. Record the client-facing result. Change only this virtual server to Auto Map and repeat with a fresh connection.',
      verify:'tmsh list ltm virtual /Common/one_arm source-address-translation\ntmsh show ltm pool /Common/arm_pool members',
      expected:'Illustrative after Auto Map on the single-self-IP fixture: server logs show 192.0.2.1 as client. The original host receives the response from the VIP.',
      fault:'The member is healthy yet user requests stall. Monitor traffic works because it originates from the load balancer.',
      diagnose:'Run ip route get 192.0.2.10 on the member. A directly connected result allows bypass. Compare source addresses at the server before and after the change, then correlate with VIP request counts.',
      lab:'Serve an empty disposable directory on TCP/8080. Compare curl --max-time 5 http://192.0.2.80 from .10 across both settings. Sketch the return tuple that bypasses BIG-IP and explain why the client cannot use it.',
      rollback:'Restore the original translation selection. Delete the temporary one-arm objects and disconnect this separate segment.',
      qa:[['What is the operational cost of SNAT?', 'Backend logs lose the original network source and translation ports are finite. Plan attribution through a trusted proxy boundary and size the translation pool for concurrency.']]
    },
    {
      id:'ltm-cookie-affinity', title:'Differentiate HTTP affinity from session durability', platform,
      source:ltm + '11.html',
      why:'Cookie Insert gives a returning HTTP client a member selection hint. It does not replicate checkout state. A steady backend across requests can also result from connection reuse, so force new connections when testing.',
      flow:'first request → member A → Set-Cookie → new connection with cookie → member A while eligible',
      config:'1. Restore the two-member shop_vs fixture. Set round robin and distinct index.html bodies A and B.\n2. Ensure an HTTP profile is attached. Clone a Cookie persistence profile with Insert and select it as default persistence on shop_vs.\n3. Use a disposable client directory with no existing cookie jar.',
      verify:'curl -i -c shop.jar http://192.0.2.80/\ncurl -i -b shop.jar http://192.0.2.80/\ntmsh show ltm pool /Common/shop_pool members',
      expected:'Illustrative: first response includes Set-Cookie and body A, repeated independent requests with that jar return A while eligible. Requests without cookies can reach either member.',
      fault:'A test passes while using one persistent connection but fails across new connections because the client discards cookies.',
      diagnose:'Compare response Set-Cookie and subsequent request Cookie metadata locally. Inspect domain, path, Secure attribute and expiry. Check member eligibility before blaming persistence.',
      lab:'Compare five fresh curl invocations with and without shop.jar. Change the selected member readiness file to MAINTENANCE and wait for unavailability. Observe the surviving member and explain what happens to process-local state.',
      rollback:'Restore both readiness markers and previous persistence selection. Discard the test cookie jar and verify pool availability.',
      qa:[['Would source address persistence solve a large office proxy problem?', 'Many clients can share one translated source and overload a member. Per-client cookies improve distribution when HTTP is visible, but durable state still needs application support.']]
    },
    {
      id:'ltm-tls-legs', title:'Isolate a backend TLS failure after certificate rotation',
      platform:'F5 BIG-IP LTM • 13.0 profile reference, use a supported licensed VE',
      source:docs + 'ltm-profiles-reference-13-0-0/6.html',
      why:'Client SSL makes BIG-IP the TLS server facing the user. Server SSL makes it the TLS client facing the origin. A successful VIP certificate check says nothing about the backend trust chain.',
      flow:'client → shop.test 192.0.2.80:443 [Client SSL] → HTTP processing → [Server SSL] origin.test 198.51.100.11:8443',
      config:'1. Reuse the routed lab. Create a separate HTTPS pool pointing to a lab origin on 8443.\n2. Attach a Client SSL profile with the shop.test certificate and chain to shop_tls on port 443.\n3. Attach a Server SSL profile with origin SNI, required certificate verification, a trusted lab CA and expected origin name. Verify exact controls on your release.',
      verify:'tmsh list ltm virtual /Common/shop_tls profiles\nopenssl s_client -connect 192.0.2.80:443 -servername shop.test -verify_hostname shop.test -verify_return_error\nopenssl s_client -connect 198.51.100.11:8443 -servername origin.test -verify_hostname origin.test -verify_return_error',
      expected:'Illustrative with appropriate Linux CA stores: both legs independently show Verify return code: 0 (ok). Also require an HTTP response via VIP. The Linux probe cannot establish what the VE trusts.',
      fault:'After a backend CA change the browser still receives a valid shop.test certificate, yet the transaction fails.',
      diagnose:'Run each probe from its authorized segment. Compare origin issuer, intermediates, SNI and validity against the Server SSL profile trust bundle. Check whether a TCP-only monitor missed the TLS failure.',
      lab:'Use synthetic lab certificates or trace on paper. Keep the frontend issuer fixed and rotate the origin to a second lab CA absent from the VE. Predict each handshake and the application result. Restore trust through the approved CA chain.',
      rollback:'Restore the previous origin certificate and Server SSL profile if validation fails. Confirm application success before retiring old trust. Remove lab keys with the disposable environment.',
      qa:[['When is a green TCP monitor insufficient?', 'The listener can accept TCP while TLS authentication fails. Use a health check representative of the required handshake and independently verify the full client transaction.']]
    }
  ]);
}
