(() => {
const tracker = "https://arubanetworking.hpe.com/techdocs/ClearPass/6.11/PolicyManager/Content/CPPM_UserGuide/Monitoring/session_details.htm";
  window.addCases("aruba", "Identity and wireless service assurance", [
    {
      id: "cppm-service-trace", title: "Explain a successful login with the wrong network role", platform: "ClearPass Policy Manager 6.11 · RADIUS", source: tracker,
      why: "An Access-Accept confirms the decision made for one request. To explain the actual access, trace the selected service, evaluated identity, enforcement output and resulting access device session. A migration can change request attributes despite identical credentials.",
      flow: "Supplicant → new authenticator → ClearPass service → authorization → RADIUS response → installed role",
      config: `Synthetic request pair, same test user
08:00 NAS=LAB-A Called-Station-Id=AA-BB-CC-00-00-01:STAFF
      service=Corp-WLAN result=Accept role=Staff
08:05 NAS=LAB-B Called-Station-Id=AA-BB-CC-00-00-02
      service=Fallback result=Accept role=Limited
Corp-WLAN condition: Called-Station-Id ends with :STAFF`,
      verify: `Access Tracker → RADIUS request → Summary
Input → compare supplied RADIUS attributes
Output → compare enforcement attributes`,
      expected: "Only the first request satisfies the suffix test. The second lacks the SSID and selects Fallback. No credential reset is justified by this evidence.",
      fault: "After moving to the new controller, employees authenticate successfully but receive restricted access.",
      diagnose: "Correlate the specific client and transaction time. Find the first divergence before checking group membership. Verify the actual installed role on the controller because returned attributes may also be unsupported.",
      lab: [
        "Annotate the two records offline. In a licensed sandbox, compare equivalent requests from two registered test authenticators using a disposable identity.",
        "Propose a consistent identifier format on the lab authenticator. Retest staff and a guest SSID on the same NAS. Guest must never match the employee service."
      ],
      rollback: "Restore the prior identifier format and service matching rules. Reauthenticate only test identities and verify the restricted fallback remains available.",
      qa: [["Why avoid matching only the new NAS address?", "A controller can host several SSIDs. Matching its address alone can collapse distinct service boundaries. Preserve a trustworthy discriminator and test a negative case."]]
    },
    {
      id: "cppm-role-contract", title: "Separate ClearPass role mapping from enforcement", platform: "ClearPass Policy Manager 6.10 · legacy policy review", source: "https://arubanetworking.hpe.com/techdocs/ClearPass/6.10/PolicyManager/Content/CPPM_UserGuide/identity/ConfiguringRoleMapping.html",
      why: "A role is an intermediate identity classification. Enforcement consumes that classification with other conditions to choose a response. Returning the same result for two roles can hide a broken distinction until a sensitive service is added.",
      flow: "Directory evidence → internal role → service-specific enforcement → access profile",
      config: `Worksheet only
Group contains Engineers → Engineering
Group contains Contractors → External
Neither → Other
Required policy: External takes precedence over Engineering
alice: Engineers
ben: Engineers, Contractors
cy: no group evidence`,
      verify: `Build one row per identity:
source groups | evaluated roles | winning enforcement rule | returned profile
Check the actual policy evaluation mode before interpreting multiple matches.`,
      expected: "Alice receives the engineering profile. Ben receives restricted external access. Cy receives the minimal fallback. Verify this requirement against observed decisions rather than assuming order.",
      fault: "Ben gets employee access because the first matching engineering condition wins before the contractor restriction.",
      diagnose: "Inspect the role set first. If External never appears, investigate attribute retrieval or mapping evaluation. If both roles exist, inspect the enforcement conditions and evaluation order.",
      lab: [
        "Use the supplied offline identity matrix. Model a first-match mapping with Engineering first and show where external evidence is lost.",
        "Reorder the restrictive rule first in the model. Add a contractor-only identity and a missing-directory-result case. Verify both avoid internal access. In a licensed test tenant use cloned policies bound only to a lab service."
      ],
      rollback: "Restore the original policy references on the lab service. Check dependencies before removing a clone shared by other services.",
      qa: [["Can a mapping change affect more than one network?", "A shared classification policy can feed several enforcement decisions. Enumerate referencing services and test representative wired and wireless outcomes before deployment."]]
    },
    {
      id: "cppm-coa-session", title: "Trace a posture change to the correct live session", platform: "ClearPass Policy Manager 6.11 · dynamic authorization", source: tracker,
      why: "Updating endpoint posture changes an input to future decisions. Changing a live session requires a supported authorization action or a subsequent authentication. Session identifiers can change while a client roams.",
      flow: "Posture result → Policy Manager → current NAS → live session → role update or reauthentication → service probe",
      config: `Synthetic timeline
09:12 NAS-A session 041 restricted
09:15 NAS-B session 072 restricted, same endpoint
09:16 posture becomes compliant
09:17 dynamic authorization to NAS-A session 041 fails`,
      verify: `Access Tracker → select the active RADIUS transaction
Compare NAS identity and accounting session ID with device session details
Review dynamic authorization response and final applied role`,
      expected: "The targeted historical session differs from the active one. Verify the current NAS independently, then require a fresh authorized result, correct role and working test service.",
      fault: "The endpoint passes remediation but remains restricted after an action against an old request.",
      diagnose: "Check current session ownership, device support and enabled dynamic authorization. Separate a timeout from an explicit negative response. If acknowledged, confirm the authorization result and lease after any VLAN transition.",
      lab: [
        "Use the timeline to select the correct session. In a licensed isolated tenant, confirm that the NAS supports the selected action and that the client belongs solely to the exercise.",
        "Trigger only the approved lab reauthentication. Compare timestamps, role, address and application reachability before and after. Keep a second client connected to confirm isolation."
      ],
      rollback: "Return the synthetic posture to its original value, reauthenticate the test client and verify restricted reachability. Avoid bulk session actions.",
      qa: [["Is a positive acknowledgment sufficient for closure?", "It establishes a protocol result. The application still depends on the new policy, addressing and forwarding state, which need independent verification."]]
    },
    {
      id: "cx-auth-precedence", title: "Find a silent fallback from 802.1X to MAC authentication", platform: "AOS-CX 10.13 · CX 6200", source: "https://arubanetworking.hpe.com/techdocs/AOS-CX/10.13/HTML/security_6200-6300-6400/Content/Chp_Port_acc/Port_acc_gen_cmds/sho-por-acc-cli-det-fl-ml-pl-10.htm",
      why: "An authenticated session may have succeeded through a weaker method than planned. Checking method history, authorization state and VLAN together prevents declaring an identity rollout complete on the strength of connectivity alone.",
      flow: "Laptop → 1/1/7 → dot1x timeout → mac-auth success → limited role → remediation VLAN",
      config: `Synthetic policy fixture
Port 1/1/7 supports dot1x and mac-auth
Valid employee certificate → Staff VLAN 120
Registered lab MAC only → Limited VLAN 190
Client 02:00:00:00:00:07`,
      verify: `show port-access clients interface 1/1/7 detail
show port-access clients mac 02:00:00:00:00:07 detail`,
      expected: "Auth History shows a dot1x timeout followed by mac-auth success. Authorization shows Limited applied and VLAN 190. Recovery requires dot1x success and the intended Staff assignment.",
      fault: "A client appears authenticated but cannot reach its normal service. The help desk proposes adding the service to the fallback role.",
      diagnose: "Compare method timestamps with ClearPass. A timeout alone cannot distinguish a transport loss from a server delay. Compare a working supplicant on the same jack and check the matching server transaction before touching policy.",
      lab: [
        "Annotate the fixture or use a licensed isolated switch already configured for both methods. Compare a known-good certificate client with an approved MAC-only test endpoint.",
        "Record selected method, applied role and fresh DHCP lease per endpoint. Check the fallback cannot reach the staff-only test service. Reconnect the certificate client and validate its positive control."
      ],
      rollback: "Restore the original port profile and test registrations. Remove temporary MAC permissions and confirm the fallback remains restricted.",
      qa: [["Why compare the MAC-specific view with the port view?", "A phone and attached computer can share one physical port. Matching the correct endpoint avoids treating a successful phone session as evidence about the laptop."]]
    },
    {
      id: "central-roam-timeline", title: "Separate radio handoff time from application interruption", platform: "HPE Aruba Networking Classic Central · online help, tenant features vary", source: "https://arubanetworking.hpe.com/techdocs/central/latest/content/nms/clients/wireless-live-events.htm?TocPath=Home%7CClients%7CWireless+Client+Details%7C_____2",
      why: "A warehouse transaction can fail after fast reassociation. Joining wireless events to endpoint probes distinguishes the radio interval from later delays in policy, addressing or upstream forwarding. Management timestamps alone may lack the precision for subsecond measurements.",
      flow: "Scanner AP-A → AP-B → authorization → gateway probe → transaction endpoint",
      config: `Synthetic synchronized times in milliseconds
0 last successful transaction
40 reassociation starts
110 reassociation completes
160 authorization confirmed
1380 first successful gateway probe
1450 first successful transaction`,
      verify: `Classic Central → Manage → Clients → wireless client → Live Events
Linux test endpoint on lab VLAN:
ip -brief address
ip neigh show
ping -D -i 0.2 -c 50 192.0.2.1`,
      expected: "Observed transaction gap 1450 ms, reassociation 70 ms and 1220 ms between authorization and first successful gateway probe. Probe cadence bounds precision. The unexplained interval merits a forwarding investigation.",
      fault: "The team blames slow roaming and wants to increase transmit power across the site.",
      diagnose: "Validate clock alignment and compare the same client in both directions. Check assigned VLAN, gateway neighbor resolution and MAC learning at AP-B. A first successful probe gives an upper bound on recovery, not an exact transition time.",
      lab: [
        "Compute intervals offline. For an optional live exercise use two lab APs, licensed Classic Central, one SSID with the same test subnet and a Linux client. Confirm live troubleshooting is supported for that client.",
        "Walk the same path three times while logging probes and test transactions. Compare against a stationary control. Record AP identities and missing telemetry separately."
      ],
      rollback: "Stop live troubleshooting and endpoint probes. Restore test SSID settings if changed and remove temporary evidence containing client identifiers according to lab retention rules.",
      qa: [["Would you enable fast transition solely from this trace?", "The measured radio exchange is a small portion of the interruption. Locate the post-authorization delay first, then test fast transition separately with representative clients."]]
    },
    {
      id: "airwave-shift-diagnostics", title: "Use AirWave history to investigate shift-specific drops", platform: "AirWave 8.3.0 · Help Desk Guide", source: "https://arubanetworking.hpe.com/techdocs/AirWave/8304/AirWave_8.3.0_Helpdesk_Guide.pdf#page=6",
      why: "A healthy current reading can obscure an intermittent problem. AirWave client diagnostics and AP-side signal history help compare an affected client with peers at the actual incident time. Sampling can hide short events.",
      flow: "Client uplink → AP receiver → AirWave signal history and events ↔ shift transaction timeline",
      config: `Synthetic event log, all times local
13:50 A and B on AP-4, healthy
14:02 A moves behind loaded rack, AP-side signal quality falls
14:03 A retries transaction, B remains healthy
14:05 A returns to aisle, signal recovers
14:20 help desk opens current dashboard`,
      verify: `Clients → Diagnostics → Match Events
Inspect Signal Quality graph over the affected interval
Correlate AP, client identity, floor location and transaction time`,
      expected: "A’s deterioration coincides with movement while stationary B remains stable. This prioritizes a location or endpoint hypothesis. The event series alone cannot prove attenuation caused the transaction failure.",
      fault: "The dashboard is green when support checks it. Operators report failures at the same aisle during loaded shifts.",
      diagnose: "Compare client uplink measurements with endpoint downlink observations. Repeat the route using a second device at scanner height. If both degrade at the same position, investigate coverage and obstruction. If only A fails, compare radio, driver and power behavior.",
      lab: [
        "Use the supplied event log to design a two-client crossover experiment. In a licensed AirWave lab, inspect a synthetic test client and align server and endpoint clocks.",
        "Swap devices between the fixed and moving positions. Record signal history, missed transactions and AP changes for each run. Flag missing samples instead of filling gaps with assumed good signal."
      ],
      rollback: "Return test devices to baseline positions and stop transaction generation. Keep the existing RF plan until an isolated change and repeat survey justify modification.",
      qa: [["Why retain old monitoring evidence during a Central migration?", "Historical baselines help distinguish preexisting coverage gaps from regressions. Confirm which fields, sample intervals and retention periods remain comparable across platforms."]]
    }
  ]);
})();
(() => {
  const campus = "Catalyst 9300 · IOS XE 17.12.x";
  const l2 = "https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-12/configuration_guide/lyr2/b_1712_lyr2_9300_cg.pdf";
  const ospf = "https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-12/configuration_guide/rtng/b_1712_rtng_9300_cg.pdf";
  window.addCases("cisco", "Distribution failure domains", [
    {
      id: "c9300-mst-boundary", title: "Detect an accidental MST region boundary", platform: campus, source: l2 + "#page=64",
      why: "Two distribution blocks use different roots for office and manufacturing traffic. A replacement switch can join the physical ring while sitting outside the intended MST region. At the boundary the common spanning tree governs external connectivity, so per-instance load sharing may disappear.",
      flow: "D1 root for MST1 ↔ D2 root for MST2 → access A → D1 | VLAN 120 in MST1, VLAN 130 in MST2",
      config: `spanning-tree mst configuration
 name LAB-EU
 revision 7
 instance 1 vlan 120
 instance 2 vlan 130
 show pending
 exit
spanning-tree mode mst`,
      verify: `show spanning-tree mst configuration
show spanning-tree mst 1
show spanning-tree mst 2
show spanning-tree mst detail`,
      expected: "All switches report LAB-EU, revision 7 and identical mappings. On A, equal-cost paths select D1 for instance 1 and D2 for instance 2 with the specified roots.",
      fault: "The replacement maps VLAN 130 to instance 1. Its name and revision match the incumbents but the mapping digest differs.",
      diagnose: "Compare complete region definitions, including mappings for unused VLANs. Inspect boundary flags, actual root IDs and costs. Raising the revision on just one device creates another mismatch.",
      lab: [
        "Use three isolated switches with console access and initially disconnected trunks. Configure the fragment on all three. On D1 set spanning-tree mst 1 priority 4096 and on D2 set spanning-tree mst 2 priority 4096.",
        "Allow both VLANs across all trunks. Connect one link at a time, wait for stability and draw forwarding paths. On A remap VLAN 130 to instance 1 and document the changed boundary and path.",
        "Reconcile the mapping, then verify both VLANs independently with test hosts. Record transient loss during reconvergence."
      ],
      rollback: "Open the lab triangle before changing STP modes. Restore original region definitions, priorities and modes on each console, then reconnect after confirming root placement.",
      qa: [["Does the highest revision distribute the mapping?", "MST revision identifies a region together with name and mapping. Each switch must have the intended definition. A higher revision cannot repair peers."]]
    },
    {
      id: "c9300-root-contract", title: "Keep an upstream root election inside distribution", platform: campus, source: l2 + "#page=95",
      why: "A managed downstream bridge is allowed to send BPDUs, yet should never become the preferred path to root. Root guard enforces this topology decision by blocking the affected instance when superior information arrives.",
      flow: "D1 intended root → Gi1/0/12 designated trunk → downstream bridge B → workstation",
      config: `spanning-tree vlan 120 priority 8192
interface GigabitEthernet1/0/12
 spanning-tree guard root`,
      verify: `show spanning-tree vlan 120
show spanning-tree inconsistentports
show logging | include ROOTGUARD`,
      expected: "B at default priority leaves D1 root. With B at priority 4096, Gi1/0/12 enters root-inconsistent for VLAN 120. Correcting B permits automatic recovery after superior information stops.",
      fault: "A replacement arrives with a saved low bridge priority. Its uplink remains electrically up but workstations lose service.",
      diagnose: "Check the actual root bridge and downstream advertised priority, including extended system ID. Distinguish root-inconsistent from err-disable. Trace beyond B if another bridge supplied superior information.",
      lab: [
        "Use two isolated Rapid PVST+ switches, VLAN 120 and one trunk. Configure D1 as shown. Place one host on either side at 192.0.2.21/24 and .22.",
        "On B set spanning-tree vlan 120 priority 4096. Compare pings with physical status and inconsistency output. Restore B to priority 32768 and time recovery."
      ],
      rollback: "Correct the downstream election first. Restore D1 priority and interface policy from baseline with the lab trunk disconnected if the original topology is uncertain.",
      qa: [["Where would root guard be harmful?", "An uplink expected to become a legitimate root port must accept superior information. Guarding it can isolate an access switch during normal operation or failover."]]
    },
    {
      id: "c9300-loopguard-evidence", title: "Reason through a silent alternate uplink", platform: campus, source: l2 + "#page=96",
      why: "An alternate port normally receives superior BPDUs. If those disappear while carrier remains up, ordinary aging may allow an unsafe transition to forwarding. Loop guard holds the affected instance inconsistent until expected BPDUs return.",
      flow: "D1 root → A primary | D1 → D2 → A alternate | A still sees carrier from D2",
      config: `spanning-tree loopguard default`,
      verify: `show spanning-tree summary
show spanning-tree vlan 120 detail
show spanning-tree inconsistentports
show interfaces GigabitEthernet1/0/2`,
      expected: "Healthy alternate receives increasing BPDU counts. Fault worksheet shows Gi1/0/2 up/up, BPDU receive delta 0 and VLAN0120 loop-inconsistent. Restored BPDUs permit reevaluation.",
      fault: "A secondary fiber remains up and traffic through the primary looks normal. The alternate no longer receives the control traffic needed to establish a safe role.",
      diagnose: "Compare BPDU deltas with the peer’s transmitted count over several Hello intervals. Check optics in both directions, physical errors and intermediate transport. A control-plane filter and a one-way optical fault can produce similar symptoms.",
      lab: [
        "Use a dedicated Rapid PVST+ triangle with point-to-point links, no conflicting guard settings and an established alternate on A Gi1/0/2. Enable the global setting on A only, understanding its switch-wide scope.",
        "Record healthy counters twice. Model the fault using the supplied worksheet only. Compare it with physically disconnecting the spare cable, which should show link down instead of the simulated up/up condition.",
        "Reconnect and confirm the alternate role and rising BPDU receive counters. Explain why pulling a cable alone cannot demonstrate loop guard activation."
      ],
      rollback: "Keep the suspect path isolated until bidirectional control traffic is confirmed. Restore the original global setting in the lab and verify each active VLAN before closing the triangle.",
      qa: [["Should you clear the inconsistent state by disabling protection?", "That can let a silent path forward into a loop. Repair the missing BPDU path and observe automatic recovery while keeping a known safe topology."]]
    },
    {
      id: "ios-hsrp-tracking", title: "Calculate an HSRP failover before pulling the uplink", platform: "Cisco IOS XE 17.x · HSRP-capable routers", source: "https://www.cisco.com/c/en/us/support/docs/ip/hot-standby-router-protocol-hsrp/13780-6.html",
      why: "Reachability of the virtual gateway can survive loss of upstream connectivity. Object tracking lowers priority on the isolated router, but the surviving peer must outrank it and be configured to preempt.",
      flow: "Client 192.0.2.20 → VIP 192.0.2.1 → R1 .2 or R2 .3 → independent routed uplinks → 198.51.100.10",
      config: `track 10 interface GigabitEthernet0/0/1 line-protocol
interface GigabitEthernet0/0/0
 ip address 192.0.2.2 255.255.255.0
 standby 1 ip 192.0.2.1
 standby 1 priority 105
 standby 1 preempt
 standby 1 track 10 decrement 10`,
      verify: `show track 10
show standby brief
show standby
show ip route 198.51.100.10`,
      expected: "R1 priority 105 while healthy, then 95 after local line-protocol failure. Healthy R2 at 100 becomes active. R1 regains priority and preempts after recovery.",
      fault: "An inherited decrement of 3 leaves R1 at 102. Traffic still reaches R1 even after the track object reports Down.",
      diagnose: "Calculate effective priorities including all simultaneous decrements. Confirm preemption on the prospective winner and inspect routing to the test target. If failure is beyond a still-up interface, this object will remain Up.",
      lab: [
        "Use two lab routers with the listed interface names, enabled links, working independent routes and return paths. Configure R1 as shown. Mirror on R2 with .3 and priority 100, tracking its own uplink.",
        "Start continuous probes from the client to both VIP and remote target. Disconnect R1’s routed uplink. Measure service interruption and compare both router states.",
        "Reconnect and measure failback. Explain how delayed preemption could protect a recovering router whose routes converge after carrier."
      ],
      rollback: "Restore uplinks and confirm stable upstream routes before returning gateway priorities and tracking objects to baseline. Keep console access independent of the VIP.",
      qa: [["What would you monitor beyond a carrier handoff?", "Use a meaningful routed target with a probe constrained to the intended path. Avoid accidental success through the backup and account for a target-only outage."]]
    },
    {
      id: "c9300-ospf-passive", title: "Advertise a client SVI without forming access adjacencies", platform: campus + " · OSPF entitlement required", source: ospf + "#page=146",
      why: "A client subnet needs return reachability. Running OSPF Hellos on that segment creates an unnecessary neighbor relationship opportunity. Passive interfaces retain the connected prefix in the OSPF topology while suppressing adjacency formation.",
      flow: "VLAN 120 192.0.2.0/24 → C9300 → Gi1/0/24 198.51.100.1/30 ↔ peer .2 area 0",
      config: `router ospf 20
 passive-interface default
 no passive-interface GigabitEthernet1/0/24
 network 192.0.2.0 0.0.0.255 area 0
 network 198.51.100.0 0.0.0.3 area 0`,
      verify: `show ip ospf neighbor
show ip ospf interface Vlan120
show ip protocols
show ip route 192.0.2.0`,
      expected: "Only the transit peer reaches FULL. Vlan120 is passive. The remote router learns O 192.0.2.0/24, while the originating switch keeps its connected route.",
      fault: "A new routed port replaces Gi1/0/24 but the active-interface exception still names the old port.",
      diagnose: "Verify operational IP and area membership on the replacement. Inspect passive state before investigating timers. If adjacency exists but the prefix is absent, confirm SVI line protocol and network selection.",
      lab: [
        "On an isolated routing-enabled switch use a live access host on VLAN 120, SVI .1/24 and the shown routed transit. Configure a peer with a distinct router ID and active transit in area 0.",
        "Apply the test process and inspect the route on the peer. In the isolated process temporarily make the transit passive. Record which adjacency and routes disappear. Restore the narrow exception."
      ],
      rollback: "Restore the explicit active-interface list and original area selectors before returning the lab to baseline. Do not remove passive defaults globally to recover one adjacency.",
      qa: [["Why does the remote prefix survive a passive client interface?", "OSPF can describe the network as a stub link in the router LSA and flood that LSA over the active transit adjacency."]]
    },
    {
      id: "c9300-ospf-maintenance", title: "Drain an OSPF circuit without losing the adjacency", platform: campus + " · OSPF entitlement required", source: ospf + "#page=141",
      why: "OSPF calculates a directional sum of outgoing costs. Raising one interface metric can move outbound traffic while return traffic stays on the maintenance link. Both directions matter when a stateful service sits on one path.",
      flow: "A → B (10) → D (10) | A → C (15) → D (15) | D loopback 203.0.113.9/32 cost 1",
      config: `interface GigabitEthernet1/0/23
 ip ospf cost 50`,
      verify: `show ip ospf interface GigabitEthernet1/0/23
show ip ospf neighbor
show ip route 203.0.113.9
traceroute 203.0.113.9`,
      expected: "At A, route cost 21 via B becomes 31 via C because the old path now costs 61. The A–B adjacency stays FULL. D may continue returning via B.",
      fault: "The change owner sees the new next hop and declares the circuit idle. Reverse flows still traverse B to A.",
      diagnose: "Compare destination and source prefixes at opposite ends. Check equal-cost alternatives, route types and most-specific routes. Confirm with bidirectional interface counter deltas since traceroute samples individual probes.",
      lab: [
        "Build an isolated four-router OSPF area 0 diamond with symmetric costs as drawn and A–B on A Gi1/0/23. Give A a source loopback 192.0.2.9/32. Verify both loopbacks are advertised.",
        "Raise the A-side metric. Compare route and probe paths in both directions. Model the reciprocal change on B and verify the link remains available if the alternative fails."
      ],
      rollback: "Restore original explicit costs or automatic calculation as recorded. Check bidirectional service and stable neighbors after each step.",
      qa: [["Is a high cost equivalent to shutting the link?", "It remains eligible if other paths disappear and still carries routing traffic. Verify data-plane drain and control dependencies before physical maintenance."]]
    }
  ]);
})();
