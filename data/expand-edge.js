{
  const platform = 'FortiOS 7.4 • isolated licensed lab, indexed documentation only';
  const guide = 'https://docs.fortinet.com/document/fortigate/7.4.';
  window.addCases('fortinet', 'FortiGate • branch edge engineering', [
    {
      id:'fg-fgcp-udp', title:'FGCP pickup for mixed TCP and UDP workloads', platform,
      source:guide+'10/administration-guide/955521/session-pickup',
      why:'A successful file transfer across failover is weak evidence for a voice gateway. TCP state synchronization and connectionless session pickup have separate controls. A new UDP flow can mask the loss of the original translated tuple.',
      flow:'192.0.2.10 → FGCP pair → translated address:port → 198.51.100.20 • TCP download + UDP sequence numbers',
      config:'1. Use a healthy active/passive pair, identical builds and a dedicated test policy with source translation. Preserve existing settings.\n2. Compare these two lab options under config system ha. Start with only session-pickup enabled. In trial B enable both.\nconfig system ha\n    set session-pickup enable\n    set session-pickup-connectionless enable\nend',
      verify:'get system ha status\nshow full-configuration system ha',
      expected:'Tabletop sample: TCP connection survives. UDP sequence jumps from 401 to 408. Record six missing datagrams and compare the external tuple before drawing conclusions about state.',
      fault:'An operator treats HA configuration synchronization as proof that all transport sessions have synchronized.',
      diagnose:'Check session type and policy inspection mode. Align peer transition times with receiver sequence numbers and any NAT mapping change. Distinguish dropped in-flight packets from a permanent mapping change.',
      lab:'With two disposable Linux endpoints, model a TCP stream and a numbered UDP stream at 20 packets per second. During a scheduled isolated role transition compare trial A and B. On paper calculate the loss interval for the sample and explain why it is not the measured device failover time.',
      rollback:'Restore both original pickup settings, confirm synchronization and check normal traffic. Measure peer-link load before recommending the extra state in production.',
      qa:[['Does enabling UDP pickup guarantee uninterrupted audio?', 'No. It improves continuity of connectionless state. The forwarding gap, transport loss and receiver jitter buffer determine audible disruption.']]
    },
    {
      id:'fg-debug-fastpath', title:'Explain an empty debug flow on an accelerated session',
      platform:'FortiOS 7.4.10 • NPU-equipped hardware or tabletop, not emulated by a software VM',
      source:guide+'10/administration-guide/926361/diagnosing-npu-based-interfaces',
      why:'CPU flow diagnostics can show initial policy processing while subsequent packets use a network processor. A quiet diagnostic stream can coexist with a busy link. First establish which sessions and packet directions are visible.',
      flow:'first SYN → CPU policy and route → eligible session offloaded → hardware forwards later packets',
      config:'Dedicated lab only, bounded debugging with exclusive console access. Generate one fresh connection during the trace. Stop immediately afterwards.\ndiagnose debug flow filter clear\ndiagnose debug flow filter saddr 192.0.2.10\ndiagnose debug flow filter daddr 198.51.100.20\ndiagnose debug flow trace start 10\ndiagnose debug enable\n# Stop after probe\ndiagnose debug disable\ndiagnose debug flow trace stop\ndiagnose debug flow filter clear',
      verify:'get system status\nget router info routing-table details 198.51.100.20',
      expected:'Synthetic observation: first connection records route and policy, later transfer bytes rise at the endpoint without proportional CPU trace entries. Hardware model and offload status are needed to attribute this.',
      fault:'The engineer assumes a zero-line trace proves a switch upstream discarded every frame.',
      diagnose:'Confirm the correct VDOM, direction and original tuple. Compare an established transfer with a new source port. Check targeted session offload information for this hardware family and corroborate with endpoint counters.',
      lab:'Use a preconfigured routed test policy between two Linux /24 segments. Compare an established download with a fresh curl to the same server. On a VM label results as software-path observations. Never disable acceleration globally for this exercise.',
      rollback:'Stop the trace and disable debugging even if zero packets appeared. Clear lab flow filters. Do not retain diagnostic payloads.',
      qa:[['Why prefer a new test connection over clearing sessions?', 'It exercises fresh route and policy processing without interrupting existing transfers or destroying evidence about the original session.']]
    },
    {
      id:'fg-sla-return', title:'Coordinate SD-WAN egress and BGP return preference', platform,
      source:guide+'0/administration-guide/256748',
      why:'The branch can move outbound sessions after loss rises while a hub still sends replies over the degraded overlay. A routing adjacency can remain established throughout a brownout. Local service selection and remote route selection require distinct evidence.',
      flow:'branch 192.0.2.0/24 → tunnel A or B → hub 198.51.100.0/24 → independent BGP best path back',
      config:'1. Model two established overlay peers carrying the branch prefix. Assign both overlay interfaces to the lab SD-WAN zone.\n2. Define a hub responder and loss target for each member. Order the branch service A then B for the hub subnet when healthy.\n3. Design healthy and degraded outbound route maps. Agree how the hub will prefer the healthy advertisement using communities and import policy.',
      verify:'diagnose sys sdwan health-check\nget router info bgp summary\nget router info routing-table details 192.0.2.10',
      expected:'Simulated: A loss 8%, B loss 0%, target 2%. Both peers remain Established. After the decision window the branch selects B and the hub lookup for 192.0.2.10 should also select B.',
      fault:'The branch switches correctly, but the hub never interprets the community sent on A.',
      diagnose:'Inspect loss over the configured interval, service matching, attributes advertised on each peer and the actual hub import action. Run the final route lookup at the hub. Verify reverse traffic independently.',
      lab:'Tabletop three windows with A at 0%, 8% and 0% after recovery. Keep B healthy. Fill separate columns for SLA, branch choice, advertised attributes and hub choice. Repeat with hub policy missing.',
      rollback:'Restore previous service order and both route maps together. Verify baseline route symmetry after recovery thresholds are met.',
      qa:[['Would faster BGP keepalives solve the brownout?', 'The session may be entirely viable despite unacceptable application loss. Use representative performance probes and controlled route preference changes, including recovery hysteresis.']]
    },
    {
      id:'fg-ipsec-rekey', title:'Diagnose a single subnet lost at IPsec rekey', platform,
      source:guide+'1/administration-guide/044240/ipsec-related-diagnose-commands',
      why:'A working IKE association can support several Phase 2 definitions. A changed proposal or PFS requirement may surface on renewal while other selectors keep working. Align the first failure with renewal evidence before blaming the circuit.',
      flow:'192.0.2.0/24 → shared IKE gateway → selector A 198.51.100.0/25 and selector B 198.51.100.128/25',
      config:'1. In a disconnected pair of lab gateways start with matching selectors, approved proposals and PFS groups. Mirror local and remote networks on the peer.\n2. Route the remote /24 via the tunnel and permit test traffic without translation.\n3. Document both Phase 2 lifetimes and peer proposals. Model an uncoordinated PFS change for B on paper.',
      verify:'get vpn ipsec tunnel summary\nget router info routing-table details 198.51.100.200',
      expected:'Illustrative incident: two configured selectors, one active after renewal. The /24 still resolves through the intended tunnel. The lower half remains reachable.',
      fault:'Operations monitors .10 only. An application at .200 stops responding on a regular schedule.',
      diagnose:'Compare selector-specific SA state, logs and renewal time on both peers. Check proposals and PFS before attributing the failure. If both SAs exist, investigate policy, NAT and return routing instead. Treat detailed SA output as sensitive.',
      lab:'Create a sanitized timeline for 09:59 both probes healthy, 10:00 failed negotiation for B and 10:01 upper-half loss. Identify what would disprove the PFS hypothesis. Add a second probe without resetting the tunnel.',
      rollback:'Restore the previously agreed Phase 2 parameters on both sides. Verify both probes across a full renewal cycle.',
      qa:[['Does a recurring hourly outage prove a lifetime mismatch?', 'No. Renewal timing is a lead. Compare actual negotiations, proposal compatibility, SA replacement and forwarding counters rather than inferring a cause from periodicity.']]
    },
    {
      id:'fg-api-vdom', title:'Keep an incomplete VDOM inventory from triggering deletions', platform,
      source:guide+'10/administration-guide/399023/rest-api-administrator',
      why:'An authorized read may cover a smaller scope than the synchronization job expects. Treat missing scope as unknown. Otherwise a restricted service account can make an intact branch look decommissioned.',
      flow:'approved site manifest → scoped inventory reader → per-VDOM coverage gate → proposed differences → human review',
      config:'Offline Python fixture. Model read-only access from a dedicated management host. Use the smallest required administrator profile and explicit VDOM assignments in a real deployment.\nexpected = {"root", "plant"}\nresponses = {"root": {"status": "success", "results": []}}\ncomplete = set(responses) == expected and all(\n    x.get("status") == "success" and isinstance(x.get("results"), list)\n    for x in responses.values())\nprint("REVIEW" if complete else "HOLD")',
      verify:'python inventory_gate.py',
      expected:'First run prints HOLD. Adding a successful plant response with an empty list prints REVIEW. No branch authorizes deletion.',
      fault:'After a permissions change only root succeeds. A naive inventory diff marks every plant address as removed.',
      diagnose:'Compare requested and returned VDOMs, response status, page completeness, device identity and snapshot age. Audit role changes. Avoid expanding privileges solely to make the job pass.',
      lab:'Save only the Python lines as inventory_gate.py. Add a failed plant response, then a valid one. Test malformed results. Explain how to extend the fixture to distinguish partial pages from a complete empty set. Use no real tokens.',
      rollback:'Retain the last complete snapshot and discard incomplete candidates. Restore approved read scope through the normal owner and rerun in review mode.',
      qa:[['Why is a successful HTTP response insufficient?', 'Transport success does not establish application status or coverage. Validate the returned scope and completeness before calculating removals.']]
    },
    {
      id:'fg-route-leak', title:'Prove an outbound BGP allow list blocks more specifics', platform,
      source:guide+'4/administration-guide/535228/route-maps',
      why:'Advertising a more specific subnet can override a carefully engineered aggregate path downstream. A healthy BGP session proves transport and negotiation, not the business authorization of every advertisement.',
      flow:'local BGP candidates → outbound route map → neighbor 203.0.113.2 → received prefixes → remote best path',
      config:'1. In a disposable FortiGate–FRR peering use 203.0.113.1/30 and .2/30, AS 65001 and 65002.\n2. Build an IPv4 prefix list permitting exactly 192.0.2.0/24 without a longer range. Reference it in a permit rule of a dedicated outbound route map. Add a final deny.\n3. Attach outbound to the test neighbor only. Review policy order before presenting any routes.',
      verify:'get router info bgp summary\nget router info bgp neighbors 203.0.113.2 advertised-routes',
      expected:'Synthetic export: 192.0.2.0/24 only. Neither 192.0.2.128/25 nor 198.51.100.0/24 appears. Check the downstream BGP table independently.',
      fault:'An old permit-any route-map entry precedes the intended restriction.',
      diagnose:'Confirm the candidate routes exist locally. Inspect route-map sequence, exact prefix bounds and neighbor direction. Absence of a route never originated is not evidence that the filter works.',
      lab:'On paper process the aggregate, both contained /25s, an unrelated /24 and a default through the ordered rules. Repeat with a broad first permit. In a closed lab use only synthetic test prefixes and compare advertisements.',
      rollback:'Withdraw the synthetic candidates before detaching the test policy. Confirm the peer has no residual test routes.',
      qa:[['Why check downstream receipt separately?', 'The local export view cannot show remote import filtering or best-path choice. Verify both ends to distinguish advertisement from installation.']]
    }
  ]);
}
{
  const platform='PAN-OS 12.1 • licensed isolated firewall or tabletop';
  const docs='https://docs.paloaltonetworks.com/';
  window.addCases('palo-alto', 'PAN-OS • routing and automation decisions', [
    {
      id:'pan-api-job-proof', title:'Recover an interrupted XML API commit workflow', platform,
      source:docs+'ngfw/api/pan-os-xml-api-request-types-and-actions/asynchronous-and-synchronous-requests-to-the-pan-os-xml-api',
      why:'An asynchronous response can acknowledge submission before configuration validation or installation finishes. Retrying after a management timeout risks submitting work twice or committing a later administrator’s changes.',
      flow:'reviewed diff → submission → durable job identity → bounded polling → final result → running-state and traffic checks',
      config:'Offline Python model of normalized job records. Persist device identity and job ID together.\ndef gate(job):\n    if job.get("status") != "FIN":\n        return "RECONCILE"\n    return "TEST" if job.get("result") == "OK" else "HOLD"\nfor job in [{}, {"status":"ACT"}, {"status":"FIN","result":"FAIL"}, {"status":"FIN","result":"OK"}]:\n    print(gate(job))',
      verify:'python job_gate.py\n# Optional read-only PAN-OS console check for example job 42\nshow jobs id 42',
      expected:'Fixture output: RECONCILE, RECONCILE, HOLD, TEST. TEST grants permission to run acceptance probes only.',
      fault:'The orchestrator restarts after submission. Its in-memory job ID is gone and the original response is unavailable.',
      diagnose:'Reconcile the device job history, administrator, submission time and expected running diff. If attribution is ambiguous, stop automated writes. Set a polling deadline and retain the unresolved record for review.',
      lab:'Save the Python portion as job_gate.py. Add a finished job without a result and a queued job. Predict each state. Design an audit record containing the approved diff digest, target identity, job ID and validation evidence without API secrets.',
      rollback:'Discard the offline fixture. For an actual failed acceptance check, coordinate a scoped reverse diff and track its commit through the same job gate.',
      qa:[['What if the connection times out before a job ID is received?', 'The outcome is unknown. Reconcile history and running state before considering a retry. A timeout does not prove that the server discarded the request.']]
    },
    {
      id:'pan-pbf-cache', title:'Why identical destinations can take different WAN exits', platform,
      source:docs+'network-security/security-policy/administration/policy-based-forwarding',
      why:'PBF can decide before payload reveals an application. A cached application association may influence later sessions to the same destination tuple. Two applications sharing a service endpoint can therefore produce misleading first-run and repeat-run results.',
      flow:'trust 192.0.2.10 → first SYN → PBF or normal FIB → WAN A or B → 198.51.100.20:443',
      config:'1. On a dual-uplink lab route the server through A by default and prepare a verified B next hop.\n2. In Policies > Policy Based Forwarding match the client, server and TCP/443 service. Select B as egress with its valid next hop.\n3. Keep App-ID authorization in Security policy. Check corresponding source translation and reverse reachability for each uplink.',
      verify:'show routing route\nshow session all filter source 192.0.2.10',
      expected:'Illustrative: FIB selects A while a fresh matching session exits B. Unmatched traffic from .11 still uses A. Verify with egress interface and translated source in logs.',
      fault:'An application-specific steering rule appears to work only after the first connection. The team suspects unstable routing.',
      diagnose:'Compare rule matching at session start with final App-ID in end logs. Eliminate reused connections and inspect both WAN paths. Check whether the endpoint hosts multiple applications before treating cache behavior as proof.',
      lab:'Draw first and repeat HTTPS connections plus a control source. Compare service-based steering with an application-dependent design. State the risk of steering every application sharing that same IP and port.',
      rollback:'Remove the lab PBF rule and linked test translations. Confirm new sessions follow the original route through A.',
      qa:[['Can you choose a path by URL in the initial SYN?', 'The initial TCP packet carries no HTTP request. A later classification cannot retroactively change the initial forwarding decision. Use stable early attributes or redesign steering.']]
    },
    {
      id:'pan-ospf-grace-budget', title:'When graceful restart preserves a black hole', platform,
      source:docs+'ngfw/networking/ospf/configure-ospf-graceful-restart',
      why:'An OSPF helper can preserve a route through a restarting peer while its control plane recovers. That choice assumes forwarding continuity. If the transit interface or session path also fails, continuing to prefer that router can extend application loss.',
      flow:'branch → helper router → restarting firewall → 198.51.100.0/24 | alternate via higher-cost router',
      config:'1. In a classic virtual router lab prepare one area with primary and alternate transit paths. Check baseline adjacencies and metrics.\n2. Under OSPF advanced settings model the firewall as restarting device and identify the neighbor helper capability.\n3. Compare a requested 60-second grace period with a hypothetical helper limit of 45 seconds. Verify allowed ranges on the lab build.',
      verify:'show routing protocol ospf neighbor\nshow routing route',
      expected:'Illustrative timeline: restart at 0, control recovered at 30, no data gap when forwarding persists. A 55-second recovery exceeds the modeled helper limit. Earlier helper exit remains possible.',
      fault:'The route remains visible on the helper while the branch receives no application replies.',
      diagnose:'Align Grace LSA observations and helper events with independent end-to-end probes. Inspect actual next-hop resolution, forwarding state and return path. Check for topology changes ending assistance early.',
      lab:'Use a tabletop matrix of recovery at 30 or 55 seconds with forwarding either preserved or lost. Compare route stability, possible outage and use of the alternate. Avoid restarting a production process.',
      rollback:'Restore original helper settings if changed in the lab. Confirm normal adjacency, primary route and working fallback before concluding.',
      qa:[['Would you maximize the grace period?', 'Only if forwarding continuity is demonstrated and the helper limits support it. Longer retention can delay recovery when the data path fails.']]
    },
    {
      id:'pan-logical-router-scope', title:'Contain shared BGP profile drift during routing migration', platform,
      source:docs+'ngfw/networking/advanced-routing',
      why:'Advanced Routing Engine uses logical routers with reusable profiles and inheritance. Copying neighbor settings alone can miss inherited filtering and redistribution behavior. A profile edit can affect multiple consumers.',
      flow:'route source → redistribution profile → logical router → peer-group inheritance → peer export → remote RIB',
      config:'1. Inventory interfaces and routes in each classic virtual router. Record BGP neighbor, inherited policy and advertised prefixes.\n2. On paper map each instance to a logical router. Separate shared defaults from site-specific filtering.\n3. Check platform support and migration exceptions. Stage only on a licensed duplicate with console recovery. Do not switch engines as part of this exercise.',
      verify:'show system info\n# Classic engine baseline only\nshow routing protocol bgp summary\nshow routing route',
      expected:'Synthetic acceptance matrix: site A exports 192.0.2.0/24 only, site B exports 198.51.100.0/24 only. Both peers Established is necessary but does not demonstrate isolation.',
      fault:'A shared profile includes a redistribution change intended only for A. The B adjacency remains healthy while its advertisements expand.',
      diagnose:'Trace inherited configuration from profile to peer group to individual peer. Compare originated, exported and remote accepted prefixes against the baseline. Verify effective routes in each logical router using its runtime statistics.',
      lab:'Create a two-row consumer inventory with distinct allowed prefixes. Introduce a shared rule permitting both. Compute unexpected advertisements assuming both prefixes are present. Design a dedicated override or scoped profile and retest.',
      rollback:'Keep the original engine untouched. Revert the clone to its known baseline on any prefix mismatch. Include recovery time and version constraints in the migration plan.',
      qa:[['What should block a migration despite stable BGP?', 'Unexpected exports, missing return routes or lost separation between routing instances violate the design even when every peer is Established.']]
    },
    {
      id:'pan-monitor-target', title:'Avoid tunnel failover caused by an unreachable probe source', platform,
      source:docs+'network-security/ipsec-vpn/administration/set-up-tunnel-monitoring/define-a-tunnel-monitoring-profile',
      why:'A working tunnel can carry user networks but omit the tunnel-interface address from remote selectors or return routing. Monitoring then reports failure despite successful application probes. The chosen monitor action determines whether this also removes usable routes.',
      flow:'tunnel.10 source 192.0.2.1 → encrypted path → responder 198.51.100.10 → route back to probe source',
      config:'1. Assign an approved tunnel interface address on the isolated pair. Verify peer return routing, selectors and ICMP permission for that source.\n2. Create a Monitor Profile with Wait Recover for initial observations. Under Network > IPSec Tunnels enable Tunnel Monitor and select the remote target and profile.\n3. Evaluate Fail Over only after proving an independent alternative route and return path.',
      verify:'show vpn flow\nshow routing route',
      expected:'Illustrative: tunnel SA active and client probe healthy while monitor fails. Wait Recover keeps the tunnel in routing decisions. Fail Over disables the interface and dependent routes when its failure threshold is met.',
      fault:'The partner routes replies to the user prefix but lacks a path to the tunnel-interface subnet.',
      diagnose:'Compare probe source with the successful user source. Confirm the peer receives the ICMP request, performs a valid return lookup and encrypts the reply. Check whether the backup would accidentally satisfy the primary probe.',
      lab:'Tabletop two sources, 192.0.2.1 for monitoring and 203.0.113.10 for users. Allow return traffic only to the user prefix, then add a specific monitor return route. Predict results for both actions with and without a backup.',
      rollback:'Restore the original monitor profile and approved routes. Verify the preferred application path and monitor remain stable after recovery.',
      qa:[['Is Fail Over useful without another path?', 'It can withdraw a route but cannot create replacement connectivity. Evaluate which less-specific route becomes active and whether that fallback is permitted.']]
    }
  ]);
}
