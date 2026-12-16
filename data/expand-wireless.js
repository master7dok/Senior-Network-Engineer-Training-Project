// Synthetic wireless cases. Fixtures describe isolated lab intent, never production credentials.
(() => {
  const best = "https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/technical-reference/c9800-best-practices.html";
  window.addCases("cisco", "Catalyst 9800 wireless operations", [
    {
      id: "c9800-tag-resolution", title: "Resolve an absent SSID through the Catalyst 9800 tag model",
      platform: "Catalyst 9800 · IOS XE 17.x · configuration model", source: "https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/config-guide/New-Configuration-Model/b_catalyst-9800-configuration-model.pdf#page=80",
      why: "An AP can join successfully and still advertise the wrong WLAN set. A policy tag maps WLAN profiles to policy profiles. A site tag controls site behavior, including the Flex profile where applicable. An RF tag selects radio profiles. Comparing these independently avoids changing every AP attached to a shared profile.",
      flow: "AP identity → policy tag → WLAN profile STAFF + policy profile CORP → SSID advertisement → client service",
      config: `Synthetic pre-change inventory
AP-LAB-01 | FLOOR-A | MAIN-SITE | OFFICE-RF
AP-LAB-02 | FLOOR-B | MAIN-SITE | OFFICE-RF
FLOOR-A: STAFF → CORP, VISITOR → GUEST
FLOOR-B: VISITOR → GUEST
Intent: STAFF and VISITOR on both test APs`,
      verify: `show ap tag summary
show wireless tag policy summary
show wireless tag policy detailed FLOOR-B
show wlan summary`,
      expected: "Only AP-LAB-02 uses FLOOR-B. STAFF exists globally but has no binding there. After the lab correction both SSIDs appear on the target radio and a staff client receives the intended network.",
      fault: "The replacement AP has clients on VISITOR but the corporate network is missing. Both APs use the same RF profile.",
      diagnose: "Verify operational radio state and global WLAN status. Compare effective tag assignments and the source of each assignment, then resolve the WLAN-to-policy mapping. Check the full list of APs sharing the affected tag before editing it.",
      lab: [
        "Map both APs offline. Identify whether changing FLOOR-B could affect unrelated floors. In a licensed controller sandbox, clone the intended policy tag and bind only the replacement lab AP.",
        "Allow for interruption during reassignment. Verify STAFF association, addressing and expected role. Confirm VISITOR still works and no unrelated AP acquired STAFF."
      ],
      rollback: "Reapply the recorded test AP assignment and verify the original WLAN set after any rejoin. Remove the clone only after checking references.",
      qa: [
        ["Why would adding another global WLAN fail?", "A global definition alone supplies no AP-specific mapping. Resolve the effective policy tag and verify the referenced policy profile."],
        ["Which artifact makes a bulk migration reviewable?", "Export one row per AP with intended and observed tags plus resolved WLAN, policy and VLAN mappings. Flag differences before changing the first site."]
      ]
    },
    {
      id: "c9800-flex-outage", title: "Predict FlexConnect service during branch isolation",
      platform: "Catalyst 9800 · IOS XE 17.x · FlexConnect", source: best,
      why: "Local switching keeps selected data traffic at the branch. Authentication, DHCP, DNS and application destinations can still depend on the WAN. Treat existing sessions, fresh associations and lease renewal as separate availability tests.",
      flow: "STAFF → Flex AP → branch VLAN 120 → local service | authentication → central AAA | VISITOR → controller tunnel",
      config: `Lab intent
Site tag BR-LAB → Flex profile BR-LAB-FLEX
STAFF: locally switched, central authentication only, no fallback
STAFF VLAN 120: local DHCP, local resolver and 192.0.2.120 service
VISITOR: centrally switched
AP control and central AAA share one lab WAN`,
      verify: `show ap tag summary
show wireless profile flex detailed BR-LAB-FLEX
show wireless tag site detailed BR-LAB
show wireless client summary`,
      expected: "An already authorized local session may retain local service until reauthentication. A new central-only authentication has no reachable server. The centrally switched guest path loses its controller termination. Record actual behavior per tested software.",
      fault: "The branch reports successful local printing during an outage, yet replacement laptops cannot connect. The pilot had tested only one associated client.",
      diagnose: "Classify each traffic path by switching and authentication location. Identify whether DHCP renewal, name resolution and reauthentication occur during the outage. Controller telemetry can become stale, so gather endpoint evidence locally.",
      lab: [
        "Create a matrix for an existing staff client, a fresh staff client and a guest. Record addressing and successful transactions on the isolated bench before loss.",
        "With independent bench console access interrupt only the simulated WAN. Compare an IP transaction, a DNS-based transaction and a new login. Restore the WAN and verify controller rejoin and new-client service."
      ],
      rollback: "Restore the lab WAN and original policy assignments. Confirm the AP returns to connected operation and both local and tunneled services match baseline.",
      qa: [
        ["Does local switching guarantee offline onboarding?", "Onboarding also requires an available authentication path and addressing. Test cold association separately from continuity of an established session."],
        ["What would you present to branch management?", "List each business operation, required dependencies, measured outage behavior and maximum tested isolation duration. Explicitly identify services that require the WAN."]
      ]
    },
    {
      id: "c9800-capwap-phases", title: "Find the last successful CAPWAP join phase",
      platform: "Catalyst 9800 · IOS XE 17.x · compatible Cisco AP", source: "https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9800-series-wireless-controllers/218396-troubleshoot-catalyst-9800-ap-join-or-di.html",
      why: "An AP reboot and a failed join both present as missing coverage. Controller history distinguishes discovery, secure control establishment, join and configuration. Correlate by the correct AP identifier because Ethernet and radio MACs can differ.",
      flow: "AP boot → IP and discovery → DTLS control → Join → configuration → operational AP",
      config: `Synthetic evidence, one boot window
Ethernet MAC 0200.0000.0011 | radio MAC 0200.0000.0022
Discovery requests 4 | replies observed at AP 4
DTLS attempts 4 | successful control sessions 0
Join requests 0 | reference AP on same subnet joined`,
      verify: `show wireless stats ap history mac-address 0200.0000.0011
show wireless stats ap mac 0200.0000.0022 discovery detailed
show wireless stats ap mac 0200.0000.0022 join detailed
show wireless dtls connections
show wireless management trustpoint`,
      expected: "Discovery completes in both directions. The first missing success is DTLS control. No join request should be expected until the secure channel can be established.",
      fault: "The team proposes changing the DHCP discovery options even though the AP already selects and reaches the intended controller.",
      diagnose: "Check AP and controller time, identity certificate validity, supported image combination and matching timestamped DTLS messages. Compare the failing AP with the healthy reference. Discovery success alone cannot establish that larger exchanges cross the path.",
      lab: [
        "Draw the measured phase boundary and rank likely causes. On a licensed lab controller substitute real test AP identifiers in the read-only commands.",
        "Observe one normal bench AP join and save only sanitized phase timestamps. Compare with the synthetic failure and name the next observation needed to distinguish certificate errors from transport loss."
      ],
      rollback: "Keep trust verification intact. Restore any experimental lab addressing to baseline and confirm normal join, stable uptime and correct service tags.",
      qa: [
        ["Which evidence would shift you back to discovery?", "An AP that never receives a response from its intended controller needs discovery and return-path investigation before later join checks."],
        ["Why record counters over a bounded interval?", "Cumulative counts can mix previous software or failure events. Use timestamps and deltas for one AP boot attempt."]
      ]
    },
    {
      id: "c9800-sso-gate", title: "Decide whether a controller pair is ready for maintenance",
      platform: "Catalyst 9800 · IOS XE 17.2.x HA reference · historical syntax", source: "https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-2/config-guide/b_wl_17_2_cg/high_availability.pdf#page=16",
      why: "A peer appearing in inventory does not establish Stateful Switchover readiness. Check operational redundancy mode, active and standby roles, communication and the intended management paths before approving a maintenance event.",
      flow: "AP population → active controller ↔ redundancy port ↔ standby controller | redundant management interfaces → upstream network",
      config: `Synthetic preflight
Expected: SSO, one active, one hot standby
Observed: ACTIVE, peer not hot, communications down
Management path to active reachable
Planned event: remove power from active during bench maintenance`,
      verify: `show redundancy states
show chassis rmi
show ap summary
show wireless client summary`,
      expected: "The fixture fails readiness. A healthy comparison should show ACTIVE and STANDBY HOT with communications up and intended RMI addresses. Confirm operational mode and service baseline separately.",
      fault: "An engineer treats a successful ping to the active controller as sufficient evidence to proceed with a switchover.",
      diagnose: "Stop the event. Review redundancy link reachability, peer software and platform compatibility, RMI addressing and upstream connectivity. Correlate recent peer resets against maintenance logs before retrying readiness checks.",
      lab: [
        "Use the fixture to write a go/no-go checklist. In a prebuilt licensed HA sandbox collect both controller views without triggering failover.",
        "Define acceptance probes for an established voice call, a new association and a DHCP renewal. Compare the proposed evidence with an AP count alone. Document thresholds and who can stop the test."
      ],
      rollback: "Cancel the simulated maintenance while redundancy is degraded. Restore the last validated bench connectivity and confirm hot standby and service tests before rescheduling.",
      qa: [
        ["Does a hot standby guarantee zero application loss?", "It establishes a controller readiness state. Upstream convergence, client state and service dependencies can still interrupt applications. Measure those independently."],
        ["How would you report remaining exposure?", "State which controller currently owns service, what redundancy evidence is missing, affected AP scope and the risk of taking the active unit offline."]
      ]
    },
    {
      id: "c9800-six-discovery", title: "Separate 6 GHz discovery from security compatibility",
      platform: "Catalyst 9800 · IOS XE 17.x · 6 GHz-capable AP and client required", source: best,
      why: "A shared SSID can conceal different security advertisements by band. A client seeing the network on 5 GHz may lack the regulatory support, driver capability or security method needed on 6 GHz. Check what the radio actually advertises.",
      flow: "Client scan → 6 GHz BSSID → advertised security capabilities → association → enterprise authentication",
      config: `Isolated compatibility matrix
Pilot WLAN 17: WPA3-Enterprise, PMF required on 6 GHz
Client A: 6 GHz, approved enterprise profile, PMF
Client B: 5 GHz only
Client C: 6 GHz radio, legacy WPA2-only enterprise profile`,
      verify: `show wlan id 17
show ap tag summary
show wireless client summary
# Offline capture on a compatible monitor adapter
tshark -r pilot.pcapng -Y "wlan.fc.type_subtype == 8" -V`,
      expected: "A is eligible for the pilot, B cannot use 6 GHz and C may discover the BSSID but lacks a matching configured security method. Confirm the selected band and client capabilities from evidence.",
      fault: "An engineer observes a successful 5 GHz connection to the same SSID and closes a 6 GHz compatibility ticket.",
      diagnose: "Verify authorized country configuration, enabled radio, WLAN mapping and actual BSSID. Inspect security and protected management frame requirements in the beacon. Correlate client profile selection before investigating server-side EAP logs.",
      lab: [
        "Using authorized training captures compare the RSN information and BSSID of 5 and 6 GHz advertisements. Fill the three-client eligibility matrix.",
        "In a supported lab test one compatible device and one legacy device. Record the actual associated band, authentication outcome and application result. Preserve the existing legacy service during the pilot."
      ],
      rollback: "Remove the isolated pilot assignment and restore the prior lab client profile. Keep required management frame protection and regulatory settings intact.",
      qa: [
        ["Why might AAA show no rejection for client C?", "The supplicant can reject an incompatible advertised security method before initiating enterprise authentication. Check the client event sequence first."],
        ["How do you count successful migrations?", "Count expected-capable devices actually associated on the target band with successful business transactions. Track unsupported clients separately."]
      ]
    },
    {
      id: "c9800-dfs-evidence", title: "Separate DFS channel evacuation from routine RRM changes",
      platform: "Catalyst 9800 · IOS XE 17.10.x · 5 GHz DFS", source: "https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-10/config-guide/b_wl_17_10_cg/m_dfs_ewlc.html",
      why: "A channel change can be a planned radio resource management decision or a required response to radar detection. The mitigation differs. Model the service effect of losing an occupied channel without trying to override regulatory behavior.",
      flow: "AP on DFS channel → detection event → affected channel vacated → eligible replacement channel → client recovery",
      config: `Synthetic controller timeline
10:01:00 AP-A records radar event
10:01:01 AP-A leaves its previous channel
10:01:06 scanner transactions recover
10:20:00 AP-B changes channel during scheduled RRM cycle
No matching detection event recorded for AP-B`,
      verify: `show ap dot11 5ghz summary
show ap auto-rf dot11 5ghz
show logging | include RADAR|DFS`,
      expected: "AP-A has a correlated event and a six-second observed transaction gap from the first timestamp. AP-B needs separate evidence. A channel number change alone proves neither radar nor interference.",
      fault: "The proposed fix is to remove every DFS channel from all facilities following a single interruption.",
      diagnose: "Group events by radio, time and channel. Compare affected and neighboring APs, client recovery and available replacement capacity. Account for channel width and any required channel availability checks. Verify time synchronization before drawing conclusions.",
      lab: [
        "Review the supplied timeline offline. Compare a fictional floor with eight available 20 MHz channels against the same floor with four. Sketch which neighbors would need to reuse channels.",
        "Use historic authorized test logs only. Compare recurrence and business impact with a narrower local channel plan. Do not generate radar signals or disable DFS enforcement."
      ],
      rollback: "Keep the approved channel plan unless a controlled pilot is justified. Restore the original lab RF profile and verify channel utilization and scanner transaction success after any pilot.",
      qa: [
        ["Why can fewer channels worsen reliability?", "Reduced reuse distance increases contention among cells. Compare busy-hour airtime and latency against the risk of evacuation."],
        ["Can you assign a universal recovery time?", "Recovery depends on replacement channel eligibility, AP capabilities and client behavior. Measure it for the specific deployment."]
      ]
    }
  ]);

  window.addCases("aruba", "Wireless forwarding and service diagnostics", [
    {
      id: "aos10-mixed-collision", title: "Predict a forwarding change caused by a gateway VLAN addition",
      platform: "AOS 10 · mixed forwarding WLAN with gateway cluster", source: "https://arubanetworking.hpe.com/techdocs/aos/aos10/design/forwarding/",
      why: "In mixed forwarding, the assigned VLAN ID determines whether client traffic is bridged at the AP or tunneled to its gateway cluster. Introducing a VLAN on the cluster can change forwarding intent for existing assignments even when the authentication response is unchanged.",
      flow: "Client → AP → assigned VLAN lookup → local trunk if absent from cluster | tunnel if present",
      config: `Offline plan
WLAN LAB-MIX targets cluster GW-A
Cluster initially has VLANs 210 and 220
Employees receive 210, scanners receive 120
Change request adds 120 on GW-A for a different service`,
      verify: `# Linux test client before and after fresh association
ip -brief address
ip route
ip neigh show
# Compare with Central client assignment and gateway session evidence`,
      expected: "Employees tunnel in both models. Scanners bridge in the original model and tunnel after the updated cluster VLAN inventory is applied to new sessions. Verify actual session placement independently.",
      fault: "Newly connected scanners obtain an unexpected network while the RADIUS response still assigns 120.",
      diagnose: "Compare the assigned VLAN ID with cluster VLANs at both timestamps. Verify DHCP server identity, gateway MAC and observed forwarding point. Review every mixed profile targeting this cluster before changing shared VLANs.",
      lab: [
        "Create a before-and-after matrix for 120, 210 and 220. Mark which gateway and DHCP scope should serve each client.",
        "On a separate licensed clean-room tenant use a disposable profile and fresh test associations. Compare gateway sessions with local switch MAC learning. Avoid changing a shared cluster."
      ],
      rollback: "Restore the isolated cluster inventory and client assignment. Reassociate the test endpoints and verify expected addressing and service.",
      qa: [
        ["Why can a VLAN addition affect unrelated users?", "Mixed forwarding interprets VLAN presence as a forwarding choice. Shared numeric IDs can couple otherwise separate services."],
        ["Which preventative check belongs in change review?", "Compare proposed gateway VLANs with every locally intended VLAN used by a mixed profile on that cluster. Require explicit review of intersections."]
      ]
    },
    {
      id: "aos10-bucket-map", title: "Locate the active gateway for one tunneled client",
      platform: "AOS 10 · gateway cluster · active and standby UDG assignments", source: "https://arubanetworking.hpe.com/techdocs/aos/aos10/design/gw-clusters/roles/",
      why: "The gateway coordinating a cluster and the gateway anchoring an individual user session have separate roles. The cluster publishes a bucket map. The client address selects a bucket and that entry identifies the active and standby user gateways.",
      flow: "AP → client MAC suffix → bucket index → active UDG for client traffic | standby UDG for recovery",
      config: `Synthetic cluster snapshot
Cluster leader GW-A
Bucket 7   active GW-B | standby GW-A
Bucket 4   active GW-A | standby GW-B
Client 1 02:00:00:01:02:04
Client 2 02:00:00:01:02:07`,
      verify: `# Offline Python 3, no imports
for suffix in ["01:02:04", "01:02:07"]:
    a, b, c = [int(x, 16) for x in suffix.split(":")]
    print(suffix, a ^ b ^ c)`,
      expected: "Client 1 maps to 7 and GW-B. Client 2 maps to 4 and GW-A. The supplied table is illustrative. Obtain a current cluster-specific map before making any operational inference.",
      fault: "Troubleshooting starts on the leader and no active session appears there for client 1.",
      diagnose: "Confirm the current association MAC, target cluster and map timestamp. Calculate the index and check the active user gateway. Compare recent membership changes and standby assignment if the expected session is absent.",
      lab: [
        "Run the offline calculation and annotate both paths. Replace the first suffix with 00:03:04. Explain why the two distinct addresses can select the same bucket.",
        "Model bucket 7 moving to GW-A after a membership change. Separate what the new map predicts from evidence needed to prove an existing application session survived."
      ],
      rollback: "Discard the modified worksheet and restore the original map for comparison. No live gateway changes are needed.",
      qa: [
        ["Does an equal number of buckets imply equal throughput?", "Clients generate very different traffic volumes. Compare measured load, session counts and application mix per gateway."],
        ["What can invalidate a previously correct calculation?", "A changed client address or cluster map can change assignment. Recheck both before treating a missing session as a fault."]
      ]
    },
    {
      id: "aos10-airgroup-discovery", title: "Troubleshoot a printer that works by IP but disappears from discovery",
      platform: "AOS 10 · AirGroup · Central-managed APs", source: "https://arubanetworking.hpe.com/techdocs/aos/aos10/services/airgroup/architecture/",
      why: "Service discovery and the subsequent application connection are separate transactions. AirGroup processes advertisements and applies visibility policies. A reachable printer can remain absent from discovery if registration, synchronization or client visibility fails.",
      flow: "Printer → AP discover cache → Central policy and cache updates → client AP Central cache → discovery response → direct print service",
      config: `Synthetic printer at 192.0.2.50
Advertised service: _ipp._tcp.local
Printer AP sees registration
Staff client sees service, guest cannot
Intended visibility: staff only
Second staff client on AP-B cannot discover printer`,
      verify: `# Authorized offline capture, Wireshark CLI
tshark -r discovery.pcapng -Y "udp.port == 5353" -V
# Linux client with Avahi installed
avahi-browse -rt _ipp._tcp`,
      expected: "The guest’s absence is intended. Affected staff should receive a resolvable service instance, target and port. Successful discovery still needs a separate application test.",
      fault: "The migration team proposes extending the printer VLAN to every AP because direct IP printing works from AP-B.",
      diagnose: "Compare requested service type, client role and expected location visibility. Verify server discovery at the source, then the policy-filtered cache available to AP-B. Check advertisement lifetime and synchronization before revising routing.",
      lab: [
        "Use an isolated printer simulator and two authorized test profiles or work through the fixture offline. Split the failure into registration, discovery response, resolution and application reachability.",
        "Compare the same staff client on each AP. Verify the approved staff profile sees the service and the guest does not. Retest direct access policy independently."
      ],
      rollback: "Remove the synthetic service and restore the original visibility scope. Verify unrelated services remain discoverable for their intended users.",
      qa: [
        ["Does hiding a service secure its data path?", "Clients may already know the address. Enforce access on the application path as well as limiting discovery."],
        ["Why can the source AP’s cache look correct while discovery fails?", "Local learning precedes policy processing and synchronization. Check which records are available for the querying client’s AP and role."]
      ]
    },
    {
      id: "aos10-dmo-load", title: "Explain a multicast video quality change as audience size grows",
      platform: "AOS 10 · Classic Central WLAN advanced settings · DMO where supported", source: "https://arubanetworking.hpe.com/techdocs/central/latest/content/aos10x/cfg/aps/conf_wlan_ssid.htm?TocPath=Home%7CConfiguring+APs+in+ArubaOS+10%7CConfiguring+WLAN+Properties+on+APs%7C_____3",
      why: "Dynamic Multicast Optimization can convert a multicast stream into separate unicast transmissions on the wireless link. That can improve delivery for a small audience but consumes more airtime as receivers increase. Thresholds can change observed behavior without a wired fault.",
      flow: "Video source → wired multicast → AP → individual wireless copies or group transmission → viewers",
      config: `Synthetic test profile
DMO enabled across test SSIDs on the same VLAN
Client threshold enabled: 6
Channel utilization threshold: 80%
Trial A: 3 viewers, 35% utilization
Trial B: 8 viewers, 45% utilization
Trial C: 3 viewers, 90% utilization`,
      verify: `# Compare authorized monitor-mode captures, filtered to test AP
tshark -r video.pcapng -Y "wlan.fc.type == 2 && wlan.ta == 02:00:00:00:00:10" -T fields -e frame.time_relative -e wlan.ra -e wlan.fc.retry`,
      expected: "Trial A is below both thresholds. B crosses the client threshold and C the utilization threshold. Expect group transmission in B and C under the modeled policy. Confirm over-air addressing with an isolated stream.",
      fault: "A video pilot works with three viewers. Larger sessions show loss even though wired stream rates stay flat.",
      diagnose: "Compare client count and utilization with configured thresholds and correlate changes with wireless receiver addresses. Check retries, PHY rates and application sequence gaps separately. Exclude unrelated data before counting copies.",
      lab: [
        "Compute payload demand for three copies of a 2 Mb/s stream versus eight. Explain why 6 and 16 Mb/s represent replicated payload only and cannot directly predict airtime.",
        "Model A, B and C offline. On an isolated supported AP vary one factor at a time with a synthetic low-rate stream. Compare video gaps and a second client’s transaction latency."
      ],
      rollback: "Stop test streams and return all affected test SSIDs on the VLAN to the recorded DMO settings. Verify ordinary traffic latency.",
      qa: [
        ["Why inspect both wired and wireless captures?", "The wired side can carry a single unchanged stream while the AP changes its on-air delivery method."],
        ["Would raising the client threshold always help?", "Extra copies and retries can consume capacity. Validate viewer quality together with the impact on other applications."]
      ]
    },
    {
      id: "aos8-power-evidence", title: "Distinguish AP power constraints from a failed peripheral",
      platform: "ArubaOS 8.7+ · AP-530 and AP-550 series · terminating managed device", source: "https://arubanetworking.hpe.com/techdocs/CLI-Bank/Content/aos8/sh-ap-pwrmgmt-stat.htm",
      why: "A powered AP can remain reachable while individual functions differ from expectations. Compare reported supply, IPM state, thermal conditions, radio chains and peripheral status with the precise model’s supported power profile before replacing hardware.",
      flow: "PoE switch budget → negotiated AP supply → AP feature state → peripheral availability",
      config: `Synthetic comparison
AP-LAB-01 before move: peripheral functional
After move: AP reachable, USB disabled, radios active
Unknown: previous power source, USB policy and thermal state
Control: same model and firmware on original test port`,
      verify: `show ap power-mgmt-statistics ap-name AP-LAB-01
show ap power-mgmt-statistics ap-name AP-LAB-02`,
      expected: "Collect Power Supply, USB Status, IPM Enable, ITM Status, radio state and consumption. A disabled USB function alone does not establish a power deficit.",
      fault: "The access switch changed during refresh and the attached test peripheral stopped working. The replacement team assumes a defective AP.",
      diagnose: "Compare AP-side power status with switch allocations, per-port limits and total available budget. Verify feature configuration and thermal conditions against the control. Check exact device documentation before drawing conclusions about reduced-power behavior.",
      lab: [
        "Use two equivalent supported APs or the worksheet. Record model, release, negotiated power and feature state. Compare with the known-good AP.",
        "On a spare bench return the test AP to the approved known-good port using the same peripheral and cable. Allow boot to finish and compare results. Change one variable per subsequent trial."
      ],
      rollback: "Restore the recorded patching and test AP profile. Confirm both radio and peripheral operation without overriding power or thermal management.",
      qa: [
        ["Why is current power consumption insufficient evidence?", "Instantaneous draw can be below the available allocation or change with load. Check negotiated supply and model requirements as well."],
        ["What belongs in the access refresh acceptance sheet?", "Record feature-level operation, power negotiation, headroom under expected load, firmware and representative endpoint tests for each AP model."]
      ]
    },
    {
      id: "aos8-effective-config", title: "Trace an inherited Mobility Conductor setting before migration",
      platform: "ArubaOS 8.x · Mobility Conductor hierarchy · legacy estate", source: "https://arubanetworking.hpe.com/techdocs/ArubaOS/oxygen/AOS-8%20Command%20Line%20Interface%20Guide/s/show-configuration.html",
      why: "A node’s local committed configuration may omit inherited values. Pending edits represent another state. An export that captures only local lines or unapproved changes can produce a misleading AOS 10 migration baseline.",
      flow: "Parent policy → site override → effective device configuration → observed client behavior",
      config: `Illustrative hierarchy, profile names only
/md/LAB: shared baseline specifies LAB-STAFF
/md/LAB/A: local committed selection LAB-PILOT
/md/LAB/B: no override
Pending parent edit: LAB-NEXT
Approved migration scope: current service at B only`,
      verify: `show configuration node-hierarchy
show configuration committed /md/LAB
show configuration committed /md/LAB/B
show configuration pending /md/LAB
show configuration effective /md/LAB/B`,
      expected: "B inherits the active LAB-STAFF selection in this worksheet. The pending LAB-NEXT change is outside the baseline. A’s local LAB-PILOT selection should remain separate.",
      fault: "An exported build omits the inherited staff service at B and includes a profile from the neighboring pilot site.",
      diagnose: "Confirm the selected hierarchy and managed-device path. Compare local committed values with effective configuration, then review pending changes and actual device behavior. A profile existing in a parent node does not prove it is assigned at a child.",
      lab: [
        "Using the worksheet produce a migration row per site with source node, inherited setting, local override, pending delta and approved behavior.",
        "In an authorized lab inspect only sanitized profile data. Translate the effective service into target requirements for SSID, authentication and forwarding. Validate on a single isolated pilot before wider deployment."
      ],
      rollback: "Keep source hierarchy unchanged. Discard the incorrect draft, restore the approved target pilot assignment and confirm both source sites retain their original service.",
      qa: [
        ["Should you deploy all pending edits to simplify export?", "Pending changes may belong to another window or engineer. Capture the effective approved state and reconcile outstanding work with its owner."],
        ["How would you validate equivalence across different management models?", "Compare client-visible outcomes, including authentication, assigned access, addressing and permitted transactions. Object names alone cannot establish parity."]
      ]
    }
  ]);
})();
