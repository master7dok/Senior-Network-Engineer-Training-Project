{
  const platform='Panorama and PAN-OS 12.1 • authorized isolated management lab or tabletop';
  const docs='https://docs.paloaltonetworks.com/';
  const panorama=docs+'panorama/administration/';
  const manage=panorama+'manage-firewalls/';
  window.addCases('palo-alto','Panorama • policy ownership across sites',[
    {
      id:'panorama-rule-layers', title:'A regional exception never reaches the local rulebase',platform,
      source:manage+'manage-device-groups/manage-the-rule-hierarchy',
      why:'A distributed change can look correct in a single rulebase while the merged policy makes it unreachable. Security rules match in order. Parent pre-rules can enforce a mandatory boundary before site administrators see the session. Post-rules run after local rules and cannot revoke an earlier matching allow.',
      flow:'Shared pre → Europe pre → Krakow pre → local → Krakow post → Europe post → Shared post → default rules',
      config:'1. Model a Europe device group with Krakow and Paris children. Use routed trust and dmz zones on both sites. Define a Shared pre-rule denying trust to dmz TCP/443 for 198.51.100.20 with logging.\n2. In Krakow create a candidate pre-rule allowing only 192.0.2.10 to that service. Preview the combined rule order for a specific firewall.\n3. If the exception is approved, model a narrowly targeted rule above the deny at the owning layer. Validate its device scope and keep the original denial for other clients.',
      verify:'test security-policy-match from trust to dmz source 192.0.2.10 destination 198.51.100.20 protocol 6 destination-port 443\ntest security-policy-match from trust to dmz source 192.0.2.11 destination 198.51.100.20 protocol 6 destination-port 443',
      expected:'Illustrative baseline: both tests select Shared deny. After an approved targeted exception, .10 selects the exception only in Krakow. .11 and the Paris control still select the deny.',
      fault:'An engineer reorders the child rule repeatedly and expects it to outrank the Shared pre-rule.',
      diagnose:'Trace one original tuple through the effective firewall policy. Record actual matching rule, target and location. Inspect targeting and inherited rules first. The CLI match test cannot prove a complete TLS transaction or final App-ID.',
      lab:'Draw a matrix of two clients across two sites. Predict the matched rule in each cell before and after the exception. Then move the denial to Shared post on paper and identify the new risk introduced by a permissive local rule.',
      rollback:'Withdraw the scoped exception in the owning layer, commit and push only affected sites. Confirm all four baseline decisions with new sessions.',
      qa:[['Can a local deny neutralize an overly broad parent pre-allow?', 'No. The matching pre-rule has already decided the action. Narrow that rule or introduce a preceding constraint under the appropriate owner.'],['Where would you place a default organizational fallback?', 'Use a post-rule when sites must have room for more-specific local decisions. Mandatory restrictions need early enforcement and tightly controlled exceptions.']]
    },
    {
      id:'panorama-stack-collision', title:'A stack creates an impossible interface configuration',platform,
      source:manage+'manage-templates-and-template-stacks/configure-a-template-stack',
      why:'Template priority resolves overlapping settings. Independently defined attributes can survive the merge, so each template may look reasonable while the combined interface is invalid. The same issue can affect many sites sharing a foundation template.',
      flow:'Site template above Region above Base → merged interface settings → template stack validation → device configuration',
      config:'1. On a disconnected model list ethernet1/3 as Layer 2 with VLAN plant in Base. In Site specify Layer 3 and address 192.0.2.1/24 for that same port.\n2. Under Panorama > Templates inspect a test stack with Site at the top. Preview the merged interface before pushing anything.\n3. Redesign the stack so one owner defines the port mode and all related VLAN, zone and routing attributes. Keep common DNS and time settings in Base.',
      verify:'show config pushed-template\nshow interface ethernet1/3',
      expected:'Synthetic failed preview: Layer 3 interface retains an incompatible VLAN assignment from Base. Correct design shows one routed interface in its intended zone without Layer 2 membership. Verification commands describe installed state only.',
      fault:'A switch-to-routed handoff conversion fails validation. Moving Site higher changes one field but leaves a dependency behind.',
      diagnose:'Build a per-field ownership table. Check duplicate fields, attributes defined in only one template, stack-level values and local overrides. Compare the intended stack with what the firewall actually received.',
      lab:'Use a worksheet with rows for type, VLAN, address, zone and virtual router. Compute effective values in both stack orders. Identify why simply reversing priority can introduce a different inconsistency. Validate the redesigned candidate on an unused interface.',
      rollback:'Restore the former stack assignment and port owner on the isolated device. Preview and validate before pushing. Avoid force-overwriting unrelated local settings.',
      qa:[['Why might changing priority fix DNS but fail for an interface?', 'A duplicate DNS value can have a straightforward winner. A port has multiple coupled attributes whose validity depends on the selected mode.'],['How do you contain the impact of a plant-specific handoff?', 'Limit interface ownership to an appropriate site or hardware template and inspect every consuming stack before editing shared settings.']]
    },
    {
      id:'panorama-object-shadow', title:'One site still uses the retired DNS destination',
      platform:'Panorama 11.2 object controls • isolated management lab',
      source:docs+'ngfw/help/11-2/objects/move-clone-override-or-revert-objects/override-or-revert-an-object',
      why:'A shared rule name can hide a site-specific value. When overrides are permitted and ancestor precedence is off, a child can supply its own definition of an inherited address. Updating Shared then changes only consumers still using its value.',
      flow:'Shared object dns-service → Europe → Krakow override .53 | Paris inherited .54 → effective DNS rule',
      config:'1. Define Shared address dns-service as 198.51.100.53. Use it in a logged scoped DNS allow with a downstream deny. Confirm override policy in the lab.\n2. Under Objects > Addresses create a Krakow override for that object. Model a Shared migration to .54.\n3. Compare inherited and effective values. If the old override is no longer authorized, use Revert for this object in Krakow after inspecting every reference.',
      verify:'test security-policy-match from trust to dmz source 192.0.2.10 destination 198.51.100.53 protocol 17 destination-port 53\ntest security-policy-match from trust to dmz source 192.0.2.10 destination 198.51.100.54 protocol 17 destination-port 53',
      expected:'Illustrative site matrix after the Shared change: Krakow permits .53 and Paris permits .54. After targeted reversion both permit .54. Test TCP/53 separately against the approved design.',
      fault:'The same centralized rule appears installed everywhere, but only Krakow times out when a client uses the new resolver.',
      diagnose:'Inspect the object at the rule owner and consuming child. Check override markers, ancestor precedence, device push state and original destination in DNS logs. Verify actual resolver configuration on the client.',
      lab:'Compare outcomes for child override, inherited value and a deliberately different site resolver. List other policies that reuse dns-service before proposing reversion. Demonstrate a successful query and an unauthorized destination denial.',
      rollback:'Record the old site value and ownership. If recovery is required, restore only the approved child value and repush to that site. Avoid global precedence changes as an incident workaround.',
      qa:[['Why avoid enabling ancestor precedence globally to fix this branch?', 'Other sites may rely on reviewed local exceptions. Changing the global resolution policy alters unrelated effective objects.'],['What would you include in an object audit?', 'Name, definition owner, effective value per child, references, override rationale and expiry. Compare effective values as well as policy names.']]
    },
    {
      id:'panorama-scope-review', title:'Prevent a central push from committing a local experiment',platform,
      source:panorama+'administer-panorama/preview-validate-or-commit-configuration-changes',
      why:'Committing centrally updates Panorama. Pushing applies selected configuration to devices. The Merge with Device Candidate Config option can include pending local edits in a device commit, even if a different administrator authored them. A central diff alone cannot establish the complete risk.',
      flow:'Panorama committed scope + optional local candidate merge → per-device validation and commit → effective running state',
      config:'1. On a disposable firewall stage an unused local address lab-pending for 192.0.2.99 without committing it. Stage a different central object referenced by a test policy.\n2. Review the Panorama commit preview and selected devices. Open push selections and inspect Merge with Device Candidate Config.\n3. Stop before deployment while local ownership is unclear. Have the lab owner revert the unused object, confirm a clean local diff and validate a one-device pilot.',
      verify:'show jobs all\nshow config pushed-shared-policy\nshow config running | match lab-pending',
      expected:'Illustrative final state: central commit succeeds, pilot device job succeeds, intended policy appears and lab-pending is absent from running. Central success alone leaves device deployment unknown.',
      fault:'The planned change concerns only an address group. A local administrator has staged an unrelated interface edit that would be included in the device commit.',
      diagnose:'Freeze concurrent edits, gather central and local diffs, examine merge settings, job details and timestamps for each serial number. Validate actual forwarding and independent management access after installation.',
      lab:'Model three devices with a clean candidate, an unrelated pending change and an offline peer. Build a rollout table separating central state, pushed state and service validation. Release only the clean canary in the simulation.',
      rollback:'For a committed unexpected edit, coordinate a scoped correction with its owner and verify both layers. Do not discard other administrators’ pending work or assume a central revert undoes local changes.',
      qa:[['How could a one-rule change interrupt an unrelated service?', 'The actual device commit can include a local candidate change. Inspect that diff before approval.'],['What evidence closes a multi-device push?', 'Record the committed revision, target list, individual device results, outstanding failures and fresh positive and negative probes for each site.']]
    },
    {
      id:'panorama-standalone-import', title:'Rehearse standalone firewall onboarding without duplicate policy',platform,
      source:manage+'transition-a-firewall-to-panorama-management/migrate-a-firewall-to-panorama-management',
      why:'Importing creates a central representation of a local configuration. Ownership transfer requires a separate migration workflow. A normal push over existing local rules and objects can create duplicate definitions or change evaluation order. The configuration bundle step can remove local policy and objects.',
      flow:'standalone baseline → Panorama import → device group and template review → migration bundle gate → effective policy comparison',
      config:'Tabletop exercise only. Do not deploy a migration bundle to a working firewall.\n1. Record software compatibility, virtual systems, target serial, zones, rule order, routing, management access and configuration backups.\n2. Map Import Device Configuration to Panorama into dedicated staging ownership. Review local network settings separately from policies and objects.\n3. Mark the vendor configuration bundle step as disruptive. Require a proven recovery path, isolated rehearsal and change approval before any ownership transfer. Defer consolidation until equivalence is proven.',
      verify:'show system info\nshow panorama-status\nshow routing route\nshow config pushed-shared-policy',
      expected:'Synthetic acceptance: same required routes, same decision for every control flow, management connected and expected rules visible at the intended owner. A connected management channel alone is insufficient.',
      fault:'Two branches use an object named ERP with different addresses. Immediate consolidation silently points one site at the wrong endpoint.',
      diagnose:'Compare object values and references by source virtual system. Rebuild effective order including local rules and Shared policy. Map each rule to the intended zones and verify that the template supplies them.',
      lab:'Use site A ERP 198.51.100.20 and site B ERP 203.0.113.20. Build separate staging maps and test intended site access plus cross-site denial. Add a route and management reachability gate. Explain why a firewall HA pair needs the dedicated HA migration procedure.',
      rollback:'Keep the original standalone system untouched. In the rehearsal document who restores the local backup, how central pushes are held during recovery and which probes prove the original policy and management path are back.',
      qa:[['Why separate onboarding from policy optimization?', 'An equivalence baseline isolates migration defects. Simultaneous cleanup makes it hard to distinguish deliberate changes from lost configuration.'],['What makes the migration bundle a special approval point?', 'It changes local ownership and can remove local policy and objects. A failed transfer requires a known restore path independent of central management.']]
    }
  ]);
}
{
  const platform='GlobalProtect • PAN-OS 12.1 lab, confirm endpoint build, OS and feature entitlements';
  const docs='https://docs.paloaltonetworks.com/';
  const gp=docs+'globalprotect/administration/';
  window.addCases('palo-alto','GlobalProtect • remote access fault isolation',[
    {
      id:'gp-client-identity',title:'Portal login succeeds but gateway client authentication fails',platform,
      source:gp+'globalprotect-user-authentication/set-up-client-certificate-authentication',
      why:'The portal can supply configuration while a separate gateway independently checks the endpoint. A valid certificate chain does not guarantee that the profile can derive the intended username. Device identity and user identity answer different access questions.',
      flow:'client → portal configuration → selected gateway → certificate validation → username mapping → authorized tunnel',
      config:'1. On a disconnected authorized tenant model a portal and gateway with separate authentication settings. Issue a disposable user certificate with the intended organizational username field.\n2. In Device > Certificate Profile specify the issuing CA and username source matching the lab certificate. Review revocation handling.\n3. Under Network > GlobalProtect > Gateways inspect the Authentication settings and certificate requirement. Document whether independent user authentication is also required.',
      verify:'openssl x509 -in pilot-user.pem -noout -subject -issuer -dates -ext subjectAltName\nopenssl verify -purpose sslclient -CAfile lab-ca.pem pilot-user.pem',
      expected:'Synthetic: chain verifies OK and SAN contains the lab user principal. A profile extracting the subject common name instead might resolve a device label. The PEM checks cannot prove the endpoint holds an accessible private key.',
      fault:'A certificate template changed the subject to a device identifier while retaining user identity in a SAN. Only newly enrolled users fail gateway login.',
      diagnose:'Separate portal success from gateway failure by timestamp. Compare selected certificate, issuer, validity, key usage and profile extraction against a working enrollment. Check identity normalization and revocation reachability before changing authentication.',
      lab:'Use public portions of two synthetic leaf certificates directly signed by the lab CA. Draw a table of subject, SAN, selected identity and expected account. Test one authorized identity and a denied control. Never collect endpoint private keys.',
      rollback:'Return the pilot gateway to its former validated profile or reissue the lab leaf with the approved identity format. Retire disposable credentials through the lab CA.',
      qa:[['Can the gateway reject a certificate that OpenSSL accepts?', 'Yes. The gateway may require a particular issuer, identity field or revocation status. Local validation tests only the supplied chain and purpose.'],['Why avoid a shared user certificate?', 'A shared credential weakens attribution and selective revocation. Distinct identities support targeted retirement and audit.']]
    },
    {
      id:'gp-split-route',title:'A connected client sends one ERP subnet to its home LAN',
      platform:'PAN-OS 11.1 gateway settings • Windows test endpoint, route-based split tunneling',
      source:docs+'ngfw/help/11-1/globalprotect/network-globalprotect-gateways/globalprotect-gateways-agent-tab/client-settings-tab',
      why:'The client gateway profile distributes access routes. A more-specific connected prefix can win over a broader included route in an ordinary route-based fixture. An active tunnel icon says little about which interface carries one destination.',
      flow:'ERP name → 192.0.2.200 → client route lookup → local 192.0.2.128/25 versus tunnel 192.0.2.0/24 → gateway policy',
      config:'1. Model a disposable Windows guest with a directly connected 192.0.2.128/25 home segment. Use a distinct tunnel pool in 203.0.113.0/24.\n2. In the gateway Agent > Client Settings review the matching user profile and Split Tunnel access routes. Include 192.0.2.0/24 in the lab profile.\n3. For this worksheet assume local access is allowed and there are no process, domain or additional enforcement controls. Compare with a separately approved host-specific route design.',
      verify:'Resolve-DnsName erp.example.test\nFind-NetRoute -RemoteIPAddress 192.0.2.200\nFind-NetRoute -RemoteIPAddress 192.0.2.20\nTest-NetConnection 192.0.2.200 -Port 443',
      expected:'Simulated: .20 selects the tunnel /24 while .200 selects the local /25. A permitted tunnel /32 for .200 would be more specific in this route-only model. Verify the actual installed routes on the endpoint.',
      fault:'A user works through a mobile hotspot but fails from home. The gateway shows no attempted session for .200.',
      diagnose:'Compare DNS responses, assigned profile, destination-specific route and source address on both networks. Check endpoint enforcement before assuming pure longest-prefix behavior. Once traffic enters the gateway, inspect policy and return routes to the VPN client pool.',
      lab:'Map .20 and .200 across an overlapping and a non-overlapping client LAN. Identify the selected interface before collecting firewall evidence. Explain the operational burden of host exceptions compared with a non-overlapping service address.',
      rollback:'Remove any test-specific profile assignment, reconnect and verify expected private and local destinations. Do not leave manual persistent endpoint routes behind.',
      qa:[['Will lowering the tunnel interface metric always fix this?', 'Metrics do not normally override a more-specific prefix. Inspect destination routes and client enforcement first.'],['How do you distinguish DNS failure from wrong forwarding?', 'Compare the resolved address with the intended one, then inspect the route for that exact address. Correct name resolution can coexist with incorrect forwarding.']]
    },
    {
      id:'gp-prelogon-saml',title:'Boot connectivity works but user policy never takes over',platform,
      source:docs+'ngfw/administration/authentication/pre-logon-followed-by-saml-authentication',
      why:'Pre-logon authenticates a managed machine before an interactive user exists. A narrow bootstrap policy can support DNS and required directory services. SAML authentication must then establish the user context before business authorization applies.',
      flow:'machine certificate → pre-logon tunnel → minimum startup services → interactive SAML → user mapping → role-based access',
      config:'1. Use a disposable managed client with lab machine certificate and approved SAML test identity. Review portal pre-logon connection method, gateway certificate profile and user authentication settings.\n2. Limit pre-logon access to named startup dependencies such as DNS 198.51.100.53. Keep ERP 198.51.100.20 restricted to the intended user group.\n3. Enable logging on both test decisions and correlate the user transition with gateway events.',
      verify:'show global-protect-gateway current-user\nshow user ip-user-mapping ip 203.0.113.10',
      expected:'Illustrative: the assigned test tunnel address initially carries pre-logon context. After user authentication the effective mapping identifies the user. Recheck the actual assigned address, especially if a new tunnel is created.',
      fault:'The user signs into Windows using cached credentials. GlobalProtect SAML authentication remains incomplete, so only startup policy matches.',
      diagnose:'Compare boot time, local sign-in, identity-provider result and gateway mapping. Verify DNS, clock and reachability of authentication dependencies. Check group membership only after confirming the user identity reached the gateway.',
      lab:'Tabletop three phases: machine only, authorized user and unauthorized user. Predict DNS and ERP access in each. Contrast Windows tunnel reassignment with macOS tunnel recreation for the documented SAML workflow. Verify the deployed client behavior separately.',
      rollback:'Remove the pilot assignment and restore the previous connection method using independent management access. Verify a normal user login before retiring test identities.',
      qa:[['Why avoid granting ERP to pre-logon during an outage?', 'A machine certificate does not establish the interactive user’s entitlement. Restore the authentication path and preserve the application boundary.'],['Does successful desktop login prove gateway authentication?', 'No. The operating system can accept cached credentials while the VPN still lacks the required identity-provider assertion.']]
    },
    {
      id:'gp-internal-ptr',title:'Internal host detection changes after a DNS migration',
      platform:'GlobalProtect • classic internal host detection, PAN-OS 10.1 legacy UI reference',
      source:docs+'ngfw/help/10-1/globalprotect/network-globalprotect-portals/globalprotect-portals-agent-configuration-tab/globalprotect-portals-agent-internal-tab',
      why:'Classic internal host detection checks whether a configured IP resolves in reverse to an expected hostname. A correct forward A record or successful ping does not establish that result. Resolver selection and the scope of reverse zones matter after a DDI migration.',
      flow:'client network change → reverse lookup for 192.0.2.40 → expected inside.example.test → internal or external gateway behavior',
      config:'1. Prepare an internal lab PTR for 40.2.0.192.in-addr.arpa pointing to inside.example.test. Keep this synthetic record limited to the intended resolver view.\n2. In the matching portal agent configuration compare internal detection IP and hostname with the PTR.\n3. Test a managed internal endpoint and an external test guest using their normal approved resolvers. Keep authentication policy independent of detection.',
      verify:'nslookup 192.0.2.40\nnslookup inside.example.test\n# Explicit internal laboratory resolver comparison\nnslookup 192.0.2.40 192.0.2.53',
      expected:'Synthetic: the internal default resolver returns inside.example.test for the reverse query. The external fixture has no matching answer. A working forward lookup alone is inconclusive.',
      fault:'After a site migration the new resolver forwards the forward zone but lacks the private reverse-zone delegation. Office clients attempt external connectivity.',
      diagnose:'Check the actual agent profile, default resolver, negative caching and reverse delegation. Compare explicit and default resolver results before modifying gateway settings. Inspect client event timing around network changes.',
      lab:'Construct cases for correct PTR, absent PTR and stale PTR pointing at a retired name. Predict the classic detection outcome. Then document why publishing the same internal reference externally can invalidate that distinction.',
      rollback:'Restore the previous scoped DNS delegation or approved agent reference. Retest both network locations after cache expiry and remove temporary DNS records.',
      qa:[['Is the reference host required to answer ICMP?', 'The classic check depends on the reverse DNS result. Host reachability is a separate observation.'],['Is a matching PTR sufficient authorization?', 'No. Location detection guides connection behavior. Identity, device posture and explicit policy must still govern resource access.']]
    },
    {
      id:'gp-renewal-sni',title:'Certificate renewal breaks the portal on a shared interface',platform,
      source:gp+'get-started/enable-ssl-between-globalprotect-components/globalprotect-certificate-best-practices',
      why:'The client validates the certificate served by the endpoint it actually reaches. Portal and gateway sharing an interface can use the gateway SSL/TLS Service Profile during the handshake. Updating only the apparent portal profile may leave the wrong certificate in service.',
      flow:'vpn.example.test → 203.0.113.10:443 → effective gateway TLS profile → presented chain → hostname and trust validation → login',
      config:'1. Inventory all names used by pilot clients, interface addresses, profile references and expiry dates. Use a lab certificate with matching common name and DNS SAN for vpn.example.test and a complete issuing chain.\n2. Review Device > Certificate Management > SSL/TLS Service Profile and both GlobalProtect authentication tabs. Stage the approved common profile for shared-interface components.\n3. Preserve the previous working profile and independent console access. Validate on a disposable gateway before expanding scope.',
      verify:'openssl s_client -connect 203.0.113.10:443 -servername vpn.example.test -verify_hostname vpn.example.test -verify_return_error -CAfile pilot-ca.pem -showcerts',
      expected:'Simulated: Verify return code: 0 (ok) with the intended leaf and issuer. Check serial and expiry as well, because an older certificate can remain valid during overlap.',
      fault:'The certificate inventory contains the new leaf, yet the endpoint continues presenting the previous gateway certificate.',
      diagnose:'Trace DNS to the actual termination point. Compare the served serial with both profile bindings and installed configuration. Check other load-balanced endpoints independently. A client failing before authentication may produce no identity-provider event.',
      lab:'On paper model two profiles and one interface. Predict which certificate is served before and after aligning both profiles. Repeat with a second DNS address retaining the old leaf and explain intermittent failures. Use only synthetic hostnames and lab CA material.',
      rollback:'Rebind both components to the still-valid previous profile if needed. Commit, verify every termination point and complete a pilot login. Never revert to an expired or revoked certificate.',
      qa:[['Why specify both -servername and -verify_hostname?', 'The first supplies SNI for certificate selection. The second asks the client to validate the expected endpoint identity.'],['What evidence completes a renewal?', 'Verify the served chain, hostname, expected serial and expiry at every endpoint, then demonstrate portal retrieval and a working gateway tunnel from a managed client.']]
    }
  ]);
}
