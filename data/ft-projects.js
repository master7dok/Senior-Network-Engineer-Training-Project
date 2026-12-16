// Offline blueprints. Each case contains one scored rehearsal inside a larger project.
window.addCases('fortinet', 'Enterprise capstones · Design, build and acceptance', [
  {
    id: 'ft-project-hq',
    title: 'Headquarters • Prove independent firewall and carrier recovery',
    platform: 'FortiOS 7.6.0 · FGCP active/passive · matching licensed lab appliances',
    source: 'https://docs.fortinet.com/document/fortigate/7.6.0/administration-guide/900885',
    why: 'HLD • A firewall pair protects against appliance loss. Separate carrier handoffs protect against path loss. Test each independently because an upstream outage can leave every monitored Ethernet link up. Keep guest traffic outside corporate routing and terminate publication in a dedicated DMZ.',
    flow: 'ISP A + ISP B → independent handoff switches → FGCP pair ⇄ corporate core → users and servers | pair → guest • DMZ • routed IPsec branch | isolated management → FortiManager and FortiAnalyzer',
    design: 'Deliver a carrier and power dependency diagram, an interface matrix, a publication flow in both directions and a time-stamped recovery report. Decide whether inbound service must survive either carrier loss. Budget a separate publishing mechanism when the business requires that guarantee.',
    kind: 'HQ LLD · lab worksheet and scoped CLI fragment',
    config: `ISP A port1 192.0.2.2/29 via .1, VIP .3
ISP B port2 198.51.100.2/29 via .1, VIP .3
port3 10.40.0.1/30 → core .2, OSPF area 0
Core VLAN 10 users 10.40.10.0/24, VLAN 20 servers 10.40.20.0/24
port4 guest 10.40.30.1/24, port5 DMZ 10.40.40.1/24
port6 management 10.40.50.0/24, manager .10, analyzer .11
port7 and port8 dedicated heartbeat links
Branch 10.41.10.0/24 via two route-based IPsec paths

Example on a clean lab VDOM with policy NAT and test listener ready:
config firewall vip
 edit "HQ-A-HTTPS"
  set extintf "port1"
  set extip 192.0.2.3
  set mappedip "10.40.40.10"
  set portforward enable
  set protocol tcp
  set extport 443
  set mappedport 443
 next
end`,
    verify: `get system ha status
get router info ospf neighbor
get router info routing-table details 10.41.10.10
get vpn ipsec tunnel summary
show firewall vip
show firewall policy`,
    expected: 'Simulated acceptance • one primary and one synchronized secondary. Core adjacency Full. Each VIP reaches only DMZ TCP/443. Guest-to-server and DMZ-to-user attempts are denied and logged. Ten consecutive new HTTPS probes succeed after each recovery, first success within a proposed lab target of 30 seconds. Report existing-session survival separately.',
    fault: 'Simulated • after a provider-side outage, port1 remains up, FGCP roles do not change and corporate HTTPS fails. The preferred default still resolves through 192.0.2.1.',
    diagnose: 'Check the downstream service from each path and inspect route withdrawal. The physical handoff is healthy but the upstream service is unavailable. A chassis failover would leave the same bad path selected.',
    lab: [
      'Allocate three study blocks for build, test and review. Use a disconnected hypervisor, two compatible FortiGate VMs with stable interface ordering, a routing VM per ISP, core and branch routers, Linux clients and matching trial or licensed management systems. If unavailable, replay the evidence on paper and label the result as a design review.',
      'Save individual baselines. Configure an isolated active/passive cluster over two heartbeat links, a unique cluster group and matching port connections. Confirm configuration synchronization before adding policy. Keep console access independent of the cluster.',
      'Peer only with the core on port3. Accept the two approved corporate prefixes. Keep guest and DMZ behind the pair. Document that core-local user-to-server traffic needs core enforcement or relocation of those gateways. Create monitored provider defaults and two branch IPsec paths with no Internet SNAT on branch traffic.',
      'Permit corporate web with inspection profiles supported by the lab subscriptions. Restrict guest to approved DNS and public test web via interface SNAT. Deny internal ranges first. Publish the second VIP on port2 using its own address. Permit test sources to each VIP on HTTPS only. Require DMZ return via .1. Permit branch users only to the designated ERP listener.',
      'Import the baseline into FortiManager before central changes. Review install preview and verify synchronized time, traffic denies, HA events and tunnel events in FortiAnalyzer. Run one fresh HTTPS request per second to controlled listeners. Save anonymous tuples and first-success timestamps.',
      'Simulate loss beyond ISP A, correct health withdrawal in the model and repeat. Restore A before testing a primary VM outage. Test surviving VIP directly and then through a simulated DNS client with a cached failed address. A working alternate VIP alone cannot rescue a stale DNS answer.'
    ],
    rollback: 'Abort if both peers claim primary or any forbidden path succeeds. Isolate the disposable data links, restore handoffs and known-good manager revision, then verify one primary, cluster sync, routes and the complete allow/deny matrix before reconnecting test clients.',
    second: ['Simulated • VIP B connects from the external test client but the public test name fails for another 120 seconds.', 'The resolver still returns VIP A. The backup listener and routing already work.', 'Record TTL and health-check delay. Retest after expiry and document residual exposure for clients that pin addresses.'],
    qa: [
      ['Would you monitor the ISP port as the only failover signal?', 'No. The adjacent switch can keep carrier up during a deeper outage. Monitor beyond the handoff, bind checks to each path and distinguish a provider fault from failure of a common target.'],
      ['Can the HA pair inspect every corporate VLAN crossing?', 'The L3 core routes its locally connected networks itself. Move selected gateways to firewall zones or enforce explicit core segmentation if east-west control is required.'],
      ['Why test the same server through both VIPs?', 'It holds the application constant while exercising separate provider addressing, ingress policies and return paths. DNS failover then becomes an independent test.']
    ]
  },
  {
    id: 'ft-project-wan',
    title: 'International SD-WAN • Stage a regional rollout and survive path degradation',
    platform: 'FortiOS 7.6 family · route-based IPsec and BGP · verify manager compatibility',
    source: 'https://docs.fortinet.com/sdwan',
    why: 'HLD • Two hubs provide regional service access. Each site has two independent transports. Keep tunnel health, service quality, prefix reachability and application permission as separate acceptance gates. A shortcut is appropriate only where direct spoke traffic may bypass hub inspection.',
    flow: 'Kraków HQ hub ⇄ regional hub ⇄ both spokes | office and plant each → ISP A and ISP B → encrypted hub overlays → ERP | FortiManager → staged deployment → FortiAnalyzer evidence',
    design: 'Prepare a two-hub diagram for four synthetic sites, a per-site inventory contract and a deployment manifest. Show how a branch reaches ERP after losing one ISP, one hub and then the management path. Identify the capacity bottleneck in each case.',
    kind: 'WAN LLD · declarative deployment inputs, not an import file',
    config: `site    role       LAN              router ID       ASN
KRK     HQ         10.51.0.0/24     10.255.51.1     65100
FRA     regional   10.52.0.0/24     10.255.52.1     65100
PAR     office     10.53.0.0/24     10.255.53.1     65153
BRN     plant      10.54.0.0/24     10.255.54.1     65154
For site number n = 51..54, LAN gateway .1
WAN A 192.0.2.(4*n+2)/30, ISP next hop one lower
WAN B 198.51.100.(4*n+2)/30, ISP next hop one lower
PAR → KRK A/B: 172.20.0.0/30, 172.20.0.4/30
PAR → FRA A/B: 172.20.0.8/30, 172.20.0.12/30
BRN → KRK A/B: 172.20.0.16/30, 172.20.0.20/30
BRN → FRA A/B: 172.20.0.24/30, 172.20.0.28/30
Hub interconnect: 172.20.0.32/30, KRK .33, FRA .34
For spoke tunnels use lower host on hub, higher on spoke.
Example PAR export intent: permit exact 10.53.0.0/24, reject other origins.
ERP rule: HTTPS to 10.51.0.20, prefer healthy KRK overlay.
Reporting rule: HTTPS to 10.52.0.20, prefer healthy FRA overlay.`,
    verify: `get vpn ipsec tunnel summary
get router info bgp summary
get router info routing-table details 10.51.0.20
diagnose sys sdwan health-check
diagnose sys sdwan service4`,
    expected: 'Simulated acceptance • four established overlay peers per spoke at baseline. Each advertises its own /24 only. Authorized HTTPS resumes within a proposed 45 seconds after one transport failure. Direct office-to-plant access stays blocked. Repeated inventory rendering yields an identical reviewed change set.',
    fault: 'Simulated • loss on PAR–KRK A reaches 15%. Tunnels and BGP remain established. New ERP sessions continue on A because the probe measures only the local provider gateway.',
    diagnose: 'Review SLA target, source and actual member selection. A local gateway never exercises the degraded overlay. Compare application reachability through B, then use a representative remote responder per overlay and retest after the configured failure interval.',
    lab: [
      'Use four licensed lab gateways, two isolated router clouds and Linux clients. Provide a FortiManager and FortiAnalyzer lab or substitute exported fixture reviews. Schedule separate blocks for control plane, deployment and failure evidence. Emulate ISP reachability between the documentation ranges without public Internet access.',
      'Build four route-based IKEv2 tunnels per spoke, one per hub and transport combination. Pin peer endpoint routes to underlays. Use eBGP over each numbered link and iBGP between hubs over the protected interconnect with resolvable next hops. Filter site exports and restrict hub advertisements to intended services. Verify eligible alternate routes before SD-WAN selection.',
      'Group overlays by role. Apply observed lab limits of 3% loss and 120 ms latency as proposed test thresholds with hysteresis. Permit ERP and reporting HTTPS with no overlay SNAT. Deny direct office-to-plant access. Keep ADVPN off for this matrix. Model an optional direct path for two trusted offices only after specifying inspection and supported routing changes.',
      'Automate the deployment plan offline. For each sorted site record validate unique LAN, router ID, tunnel subnet and provider binding. Generate FortiManager metadata values and normalized interface mappings. Render the template twice and compare outputs. Reject missing fields or duplicate allocations. Preview PAR only, verify policy and SLA references and archive a revision before approving the next site.',
      'Collect synchronized application samples, selected member, BGP state and FortiAnalyzer traffic events. Simulate degraded A, total A loss and loss of KRK overlay termination separately. Keep the HQ service reachable via FRA and inter-hub transit for the last test. A total HQ outage also removes the single ERP server. Record that as a service dependency.',
      'With management disconnected in the model, verify existing local forwarding and defer new installations. Reconcile manager and device revisions on recovery. Compare the observed rollout with the approved inventory and log any unexpected prefixes.'
    ],
    rollback: 'Pause at the first unintended route, policy exposure or missed recovery objective. Restore transport health before reverting the canary package and template revision. Check the management path and exact prefix set before resuming the rollout.',
    second: ['Simulated • BRN peer is Established but 10.53.0.0/24 appears as its advertised LAN.', 'The rollout reused PAR metadata. The established session authenticates a peer but does not validate ownership of the advertised route.', 'Reject the duplicate at the hub import boundary, correct site metadata and preview only BRN. Verify both sites independently before releasing the batch.'],
    qa: [
      ['Why keep separate checks for BGP and SD-WAN?', 'BGP determines available routes. An eligible route may traverse a poor path. The SLA determines measured quality, and the actual service test verifies selection and application success.'],
      ['Can FRA guarantee ERP continuity after HQ loss?', 'Only if an independent service replica and its dependencies are available. An alternate route to an offline server does not restore service. Distinguish hub termination loss from complete facility loss.'],
      ['What would block a shortcut rollout?', 'Mandatory centralized inspection, untrusted site pairs or unsupported overlay routing are sufficient reasons. Confirm policy equivalence, failback and direct-path logging before a controlled pilot.']
    ]
  },
  {
    id: 'ft-project-plant',
    title: 'Manufacturing • Approve a controlled IT/OT maintenance window',
    platform: 'FortiOS 7.6 family design · NIST SP 800-82 Rev. 3 · isolated simulation only',
    source: 'https://csrc.nist.gov/pubs/sp/800/82/r3/final',
    why: 'HLD • Preserve local process autonomy. Separate enterprise users, wireless contractors, industrial DMZ and cell networks. The broker terminates the remote session, while a named plant operator controls any second connection. Keep cyclic control traffic local to the cell. All endpoints here are synthetic Linux services.',
    flow: 'Aruba contractor SSID → Cisco Catalyst access → FortiGate HA → industrial DMZ broker | controlled second session → engineering simulator | Cisco IE ↔ SCALANCE cell → outbound telemetry relay → industrial DMZ → enterprise reporting',
    design: 'Create a zone-and-conduit HLD and port-level LLD. Include gateway ownership, tagged uplinks, management dependencies, time synchronization, an access approval record, incident contacts and a rollback decision tree. Explain what continues locally after WAN and firewall loss.',
    kind: 'Plant LLD · isolated worksheet and address-object example',
    config: `VLAN 110 IT             10.61.10.0/24   reporting server .20
VLAN 120 contractor     10.61.20.0/24   Aruba test client .40
VLAN 130 industrial DMZ 10.61.30.0/24   broker .10, relay .20
VLAN 140 engineering    10.61.40.0/24   Linux simulator .15
VLAN 150 cell           10.61.50.0/24   synthetic publisher .25
VLAN 160 management     10.61.60.0/24   log collector .30
FortiGate pair owns each .1. No parallel L3 switch gateways.
Catalyst → firewall trunk 110,120,130,160
Cell aggregation → firewall trunk 140,150
Cisco IE → SCALANCE isolated cell segment 150

config firewall address
 edit "LAB-IDMZ-BROKER"
  set subnet 10.61.30.10 255.255.255.255
 next
end`,
    verify: `get system ha status
show system interface
show firewall policy
get router info routing-table details 10.61.50.25
# Cisco Catalyst lab
show interfaces trunk
show spanning-tree vlan 120
# Linux test endpoint with trusted lab certificate
curl --max-time 4 https://broker.lab.example/`,
    expected: 'Simulated acceptance • broker access requires approved identity and time window. Direct IT and contractor access to the cell is denied. Local synthetic process samples have no gaps during WAN loss. A missed relay sample triggers an alert and buffered telemetry reconciles after recovery. Unauthorized test access generates a timestamped deny record.',
    fault: 'Simulated • contractor associates and receives 10.61.20.40 but cannot reach the broker. Firewall logs show no matching ingress. Catalyst uplink allows 110,130,160 only.',
    diagnose: 'Confirm the SSID role, local DHCP source, client gateway resolution and complete VLAN path. An omitted VLAN on the firewall-facing trunk prevents gateway resolution even with a valid local lease. A firewall allow rule cannot repair missing Layer 2 transport.',
    lab: [
      'Use a disconnected topology simulator or approved spare hardware. Represent Cisco IE, Siemens SCALANCE and Aruba roles with labeled bridges if equipment is unavailable. Use two compatible lab firewalls, Linux HTTPS responders and a synthetic timestamp publisher. Never connect this exercise to a real plant, controller or safety system.',
      'Record the owner, expiry and expected direction of each flow. Permit the authenticated contractor only to the broker over HTTPS. Require MFA, approval, recording and a time-limited second session from broker to the engineering simulator on HTTPS. No contractor routing into cells. Terminate access at expiry and verify active sessions also end.',
      'Allow only the synthetic cell publisher to initiate HTTPS to the DMZ relay. Let the reporting server read from the relay via a separate HTTPS session. Keep the relay and broker isolated with host controls or separate segments because their shared VLAN bypasses routed firewall policy. Restrict management to the dedicated zone.',
      'Capture a five-minute baseline of local synthetic samples and relay receipts. Prepare a change sheet with operations approval, named rollback owner, known-good trunk lists, HA status and out-of-band recovery. Review the missing-VLAN fixture and correct the simulated trunk without broadening other allowed VLANs.',
      'Compare guest, contractor, IT and cell test identities against the policy matrix. Simulate WAN loss and one firewall VM failure separately. Measure local sample gaps, broker recovery, buffered sequence numbers and collector receipt. Test rollback immediately if a prohibited path succeeds.',
      'Incident exercise: a broker session persists beyond its ticket. Notify the plant duty owner, terminate only the synthetic remote session, preserve authentication and firewall evidence, and confirm the local publisher remains healthy. Document timing, containment authority, evidence custody and a corrective access-expiry test.'
    ],
    rollback: 'Abort on lost local samples, unapproved access or loss of independent management. Restore the saved virtual trunk and policy revisions in dependency order. Keep contractor access closed until the owner verifies local service and authorizes reopening. Reconcile buffered telemetry before sign-off.',
    second: ['Simulated • the access schedule closes but an established broker session remains active.', 'New-session admission and existing-session termination are separate controls. An idle timer can be extended by ongoing activity.', 'Revoke the specific broker session in the simulator, enforce a hard session lifetime and verify both a fresh denial and termination of the prior connection.'],
    qa: [
      ['Why keep industrial traffic local during a firewall maintenance event?', 'Local control dependencies need predictable timing. Crossing an HA boundary can introduce convergence delays. Document the flows that truly need a routed conduit and test them separately.'],
      ['What does a firewall log miss inside the industrial DMZ?', 'Peers on the same VLAN can communicate directly. Establish host-level controls or separate routed zones and collect broker and relay logs to verify lateral isolation.'],
      ['Who decides whether a maintenance incident justifies broader isolation?', 'The authorized plant operations and safety owners follow the approved incident plan with security responders. Present affected dependencies and evidence before proposing an action that could interrupt a process.']
    ]
  }
])
