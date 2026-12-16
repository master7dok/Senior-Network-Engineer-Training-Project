// All exercises use synthetic evidence or disconnected training benches.
window.addCases("core-engineering", "Industrial Ethernet and plant change control", [
  {
    id: "ot-mrp-domain", title: "Commission a SCALANCE X MRP ring without closing an unverified loop",
    platform: "SCALANCE X · STEP 7 V20 · MRP-capable hardware", source: "https://docs.tia.siemens.cloud/r/en-us/v20/configuring-scalance-x/w/m/configuring-scalance-x/useful-information/redundancy-mode/mrp/configuration-in-step-7?contentId=YuVzDzq1mvy9rjcsMJHwMQ",
    why: "Media Redundancy Protocol provides a redundant physical ring with a controlled forwarding path. A manager supervises the ring and changes forwarding on failure. Design acceptance depends on the maximum interruption tolerated by the application, including recovery when a cable returns.",
    flow: "XC208 manager P1 → client A → client B → manager P2 | final link initially open",
    config: `STEP 7 project worksheet · PROFINET interface → Media redundancy
Domain: LAB-CELL-1 on all three devices
XC208: Manager | A and B: Client
Ring ports: two supported physical ports per device, checked against device catalog
Diagnostics: enable ring change reporting where supported`,
    verify: `STEP 7 online diagnostics → compare configured and actual domain, role and ring ports
Linux lab host 192.0.2.10/24 → test peer across ring:
ping -D -i 0.2 -c 100 192.0.2.11`,
    expected: "A consistent domain with one active manager. After a controlled link break, diagnostics identify an open ring and connectivity returns. A 200 ms probe interval cannot certify a tighter process deadline.",
    fault: "The spare uses a different domain. All links in the open chain pass traffic, yet the commissioning checklist fails.",
    diagnose: "Keep one link disconnected. Compare every participant’s assigned domain and physical ring ports, including the spare. Check model support for the proposed pair before attributing the issue to timers.",
    lab: [
      "Use an offline STEP 7 project or three supported isolated switches with licensed engineering tools. Label the closing cable. Deliberately mismatch one project domain offline and have a peer find it.",
      "Correct the project. Only on a validated bench with matching operational settings close the ring. Record alarms on loss and restoration of one link. Use a sequence-numbered simulator at the required sample rate for acceptance."
    ],
    rollback: "Reopen the marked link first. Restore saved projects and verify the original chain before reassessing ring closure.",
    qa: [
      ["Would a clean ping test prove MRP met a 40 ms deadline?", "A probe can fall outside the interruption. Compare timestamped cyclic traffic and the receiver’s actual gap limit through failure and restoration."],
      ["Can you add any managed switch to the ring?", "Validate MRP participation, firmware, port eligibility and compatibility first. An unmanaged forwarding path could undermine the intended topology."]
    ]
  },
  {
    id: "ot-prp-lan-diversity", title: "Detect lost PRP redundancy while the application stays green",
    platform: "Cisco IE3400 · IOS XE 17.4 reference · Network Advantage", source: "https://www.cisco.com/c/en/us/td/docs/switches/lan/cisco_ie3X00/software/17_4/b_redundancy_17-4_iot_switch_cg/m_prp_17-4.html",
    why: "Parallel Redundancy Protocol sends copies through two independent LANs. A receiving redundancy function delivers the first valid copy and discards duplicates. One surviving LAN can conceal loss of resilience, so monitor both member paths and the application.",
    flow: "Host A → RedBox 1 ⇉ independent LAN A and LAN B ⇉ RedBox 2 → Host B",
    config: `Isolated design fixture · preconfigured PRP RedBoxes
VLAN 30 | A 192.0.2.31/24 | B 192.0.2.32/24
Channel 1 member pair Gi1/1 and Gi1/2
Path A via switch A, supply A, tray A
Path B via switch B, supply B, tray B`,
    verify: `show prp channel detail
show interfaces GigabitEthernet1/1
show interfaces GigabitEthernet1/2`,
    expected: "Both members initially carry copies. During the simulated A interruption only the B path delivers new frames. B’s endpoint sees one delivery per sequence. Recheck both paths after repair.",
    fault: "The application has no missed transactions, yet the member facing LAN A reports no new traffic during a known test stream.",
    diagnose: "Inspect individual PRP member status, directional deltas and supervision evidence at both ends. Trace each LAN independently through VLAN handling, patching and power. Aggregate reachability cannot identify the failed component.",
    lab: [
      "Draw the fixture and flag any shared tray, switch, PSU or inter-LAN bridge. Use two licensed preconfigured RedBoxes and two separate bench LANs if available.",
      "Send numbered test messages. Remove only the A test cable, correlate receiver sequences with member counters and restore A. Require healthy duplicate reception before testing B."
    ],
    rollback: "Restore labeled paths without bridging the LANs together. Confirm both member counters advance and the endpoint receives one copy per transaction.",
    qa: [
      ["How does PRP differ from a two-member LAG?", "A LAG normally selects a member for each flow. PRP intentionally replicates traffic over independent LANs and eliminates duplicates at reception."],
      ["What remains a single point for an ordinary endpoint?", "Its connection to the RedBox, the RedBox itself and local power may still be shared. Dual network paths cannot repair failure before replication."]
    ]
  },
  {
    id: "ot-hsr-redbox", title: "Attach a conventional terminal to an HSR ring",
    platform: "Cisco IE3400 · IOS XE 17.4 HSR-SAN example", source: "https://www.cisco.com/c/en/us/td/docs/switches/lan/cisco_ie3X00/software/17_4/b_redundancy_17-4_iot_switch_cg/m_hsr_iosxe_iotswitch.html",
    why: "High-availability Seamless Redundancy uses ring participants that understand HSR framing. Copies travel in opposite directions. A RedBox represents a singly attached node, keeping ordinary Ethernet equipment outside the forwarding ring.",
    flow: "Terminal → IE3400 RedBox → clockwise and counterclockwise paths around DANH nodes → receiver",
    config: `Offline wiring review
HSR ring 1: Gi1/1 and Gi1/2 on IE3400
Terminal: separate SAN-facing port
Bench ring: RedBox → DANH-A → DANH-B → RedBox
Invalid proposal: add ordinary Ethernet switch inline between A and B`,
    verify: `show hsr ring 1 detail
show interfaces GigabitEthernet1/1
show interfaces GigabitEthernet1/2`,
    expected: "The RedBox reports the intended ring pair. Both directions show activity under the test load. One segment failure leaves a route around the opposite side for surviving nodes.",
    fault: "A migration drawing inserts a standard access switch into the forwarding ring and allocates an existing PRP instance to the same switch.",
    diagnose: "Check every ring device for HSR capability. For the documented release, check the single-instance restriction and mutual exclusion of PRP and HSR. A free port pair is insufficient evidence of support.",
    lab: [
      "Redraw the fixture with the terminal behind the RedBox. Trace one sequence number along both paths and mark duplicate elimination.",
      "Model a break between A and B. Then model loss of the terminal’s own cable. Explain the different outcomes. On an isolated prebuilt HSR bench, inspect member state before and after a single segment interruption."
    ],
    rollback: "Reconnect the labeled ring segment on the verified HSR bench. Confirm healthy activity in both directions. Keep conventional devices on SAN-facing interfaces.",
    qa: [
      ["When might HSR suit a facility better than PRP?", "A physical ring can suit a linear plant with a return cable and compatible participants. Compare duplication load, supported node count and failure domains against two independently built LANs."],
      ["Can you infer zero interruption for every fault?", "A surviving path can cover a single segment loss. Endpoint, common power or multiple failures can still interrupt service. Specify the exact fault set before making a claim."]
    ]
  },
  {
    id: "ot-profinet-spare", title: "Preserve PROFINET topology-based device replacement",
    platform: "Siemens S7-1500 / ET 200MP · IM 155-5 MF HF · manual collection V21", source: "https://docs.tia.siemens.cloud/r/simatic_s7_1500_et_200mp_manual_collection_eses_21/device-specific-information/interface-modules/interface-module-im-155-5-mf-hf-6es7155-5mu00-0cn0/profinet-io/profinet-io-functions/device-replacement-with-topology-configuration",
    why: "In supported projects an IO controller can assign a replacement device name from configured topology and discovered neighbor relationships. Matching VLAN membership alone cannot demonstrate that the controller sees the intended physical position.",
    flow: "IO controller → switch P4 → replacement P1 | switch P5 → neighboring test station",
    config: `Synthetic project
Expected: lab-switch P4 ↔ io-cell-a P1
Observed: lab-switch P6 ↔ unnamed spare P1
P4 and P6 share the same VLAN
All devices must support LLDP and the replacement workflow`,
    verify: `STEP 7 → compare configured topology with online neighbor data
Record local port, remote port, device identity and diagnostics
Confirm expected station name and simulated IO data exchange`,
    expected: "P6 differs from the engineered P4 connection. With approved topology restored and a compatible commissioning-ready spare, the controller can associate the device with its intended station name.",
    fault: "The new device links successfully after switch replacement but remains unnamed. The migration sheet preserved VLANs and omitted port-level topology.",
    diagnose: "Check physical neighbors, LLDP participation, device compatibility and whether the spare retains another project’s identity. Escalate prior configuration handling to the controls owner. Do not reset a deployed device.",
    lab: [
      "In a disconnected project construct the two port maps. Identify the first differing edge and document why a Layer 3 reachability test misses it.",
      "Optionally use an approved training rack with no process outputs, a supported new spare and licensed STEP 7. Restore the expected cable map. Verify station identity, diagnostics and simulated cyclic data with the controls engineer."
    ],
    rollback: "Restore original module and port map with the bench isolated. Verify one unique station identity and record the revised cable schedule.",
    qa: [
      ["Why preserve port labels during a like-for-like replacement?", "The controller may depend on the exact neighbor relationship for naming. Functionally equivalent access ports can represent different positions."],
      ["What should the network team hand over?", "Provide intended and observed adjacency tables, timing of link events and switch settings. The controls owner validates the IO configuration and application acceptance."]
    ]
  },
  {
    id: "ot-ptp-packet-pair", title: "Interpret a one-step to two-step PTP capture",
    platform: "Cisco Catalyst IE3x00 Rugged · transparent mode · check installed release against current guide", source: "https://www.cisco.com/c/en/us/td/docs/IIOT/switches/ie3x00/config/sys-mgmt/sys-mgmt-ie3x00/g_configuring-precision-time-protocol/ptp-config-guidelines.html",
    why: "A transparent clock accounts for residence time through the switch. On the documented platform a one-step Sync entering this mode can leave as a two-step exchange. Looking only at the outgoing Sync hides the associated precise timestamp.",
    flow: "Grandmaster → tap A → IE transparent clock → tap B → test receiver | single PTP VLAN",
    config: `Synthetic capture for VLAN 40, domain 0, same sourcePortIdentity
A  Sync      sequenceId 81  twoStepFlag 0
B  Sync      sequenceId 81  twoStepFlag 1
B  Follow_Up sequenceId 81  preciseOriginTimestamp present
B  Sync      sequenceId 82  twoStepFlag 1`,
    verify: `# Read-only offline Wireshark CLI, authorized bench files only
tshark -r ingress.pcapng -Y ptp -V
tshark -r egress.pcapng -Y ptp -V`,
    expected: "Sequence 81 is complete. Sequence 82 cannot be classified until the capture extends beyond the expected Follow_Up and packet loss in the capture path has been considered.",
    fault: "After migration a reviewer reports missing origin timestamps from outgoing Sync messages and requests replacement of the switch.",
    diagnose: "Correlate domain, source identity, sequence and two-step flag. Review Follow_Up, correction information, selected profile, port VLAN and receiver lock. Do not equate packet capture timestamps from independent hosts with hardware clock offset.",
    lab: [
      "Use the fixture offline. Match each outgoing Sync to its companion. Extend the worksheet with a Follow_Up for sequence 82 from a different domain. Explain why it cannot complete this exchange.",
      "With authorized training captures compare both sides in Wireshark. Confirm the configured mode and collect the receiver’s own offset distribution during stable operation and after a path change."
    ],
    rollback: "End bench captures, remove temporary mirror sessions and restore recorded clock mode and VLAN settings if changed. Confirm the expected grandmaster and stable offset before acceptance.",
    qa: [
      ["Why is a missing Follow_Up on one mirror inconclusive?", "The capture may stop early or lose packets. Compare a longer capture with receiver diagnostics before attributing loss to the network."],
      ["Would a transparent clock solve arbitrary path asymmetry?", "Residence correction addresses time inside the device. Unequal directional propagation can still bias delay estimation. Validate the actual path and receiver error."]
    ]
  },
  {
    id: "ot-multicast-membership", title: "Follow a multicast industrial stream after the querier disappears",
    platform: "Catalyst 9300 · IOS XE 17.12.x · IPv4 IGMP snooping", source: "https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-12/configuration_guide/ip_mcast_rtng/b_1712_ip_mcast_rtng_9300_cg.pdf#page=80",
    why: "Some EtherNet/IP installations use multicast for cyclic data. A snooping switch learns interested receiver ports from IGMP messages. Dynamic membership can age when periodic queries stop. The resulting flooding or loss depends on the platform’s treatment of unregistered groups.",
    flow: "Producer Gi1/0/1 → VLAN 40 group 239.10.40.1 → listener Gi1/0/2 | querier via Gi1/0/24",
    config: `Lab fixture · no controllers
Producer 192.0.2.41/24 sends one synthetic UDP packet per second
Listener 192.0.2.42/24 joins 239.10.40.1
Observer 192.0.2.43/24 does not join
Dedicated lab querier 192.0.2.1/24`,
    verify: `show ip igmp snooping vlan 40
show ip igmp snooping groups vlan 40
show ip igmp snooping querier
show ip igmp snooping mrouter`,
    expected: "The receiver port appears for 239.10.40.1 after joining. Queries prompt renewed reports. With the only querier absent, inspect expiry and measure delivery to both listener and observer instead of assuming a fixed timeout.",
    fault: "A routed interface was retired because the cell needed only Layer 2. Several minutes later uninterested endpoints begin receiving the test stream.",
    diagnose: "Check for surviving queriers and periodic general queries, then compare reports and group state before and after aging. Confirm multicast-router ports separately. Verify unknown multicast behavior before blaming the producer.",
    lab: [
      "Use an isolated VLAN with a preconfigured querier, a low-rate UDP generator and two test receivers. Record membership, observed queries and actual packets at both receivers.",
      "Disconnect only the dedicated bench querier. Observe beyond the configured membership lifetime, then restore and verify a fresh report and selective delivery. Keep traffic synthetic and rate limited."
    ],
    rollback: "Restore the querier first, verify group learning, stop the test generator and withdraw listener membership. Restore baseline VLAN settings.",
    qa: [
      ["Is IGMP snooping itself a querier?", "Snooping observes control traffic. Query generation is a separate function that needs a capable, configured device on the segment."],
      ["Does the exercise validate real EtherNet/IP timing?", "It tests forwarding membership only. A real application requires approved validation of packet intervals, loss tolerance and device-specific behavior."]
    ]
  },
  {
    id: "ot-conduit-review", title: "Design a historian exchange across IT and OT zones",
    platform: "ISA/IEC 62443-3-2:2020 concepts · ISA implementation paper · design exercise", source: "https://www.isa.org/documents/d/isa-public/white-paper-iiot-system-implementation-and-certification-based-on-isa-iec-62443#page=40",
    why: "Group assets with compatible security requirements into zones and define controlled communication between them through conduits. Purdue levels can suggest functional placement. A risk assessment still needs explicit system boundaries, consequences and business dependencies.",
    flow: "Cell simulator → OT collector → industrial DMZ replica ← enterprise report reader",
    config: `Offline requirements, no firewall configuration
Collector 192.0.2.10 initiates synthetic HTTPS upload to replica 198.51.100.10
Reader 203.0.113.10 initiates HTTPS reports to replica
Reader to cell: no requirement
Replica outage: collection continues locally for 30 minutes at test load`,
    verify: `For each proposed session record:
origin zone | destination zone | initiator | service | owner | purpose | loss consequence
Validate both approved flows and a denied reader-to-cell case using the paper model`,
    expected: "Two independently justified sessions terminate at the replica. The reader needs no direct cell route. Collector buffering at 2 MB/min requires at least 60 MB of payload capacity before overhead for this scenario.",
    fault: "The first design places the collector and reporting service in one unrestricted segment because both run on identical operating systems.",
    diagnose: "Compare operational consequences, patch ownership, trust and recovery constraints. Trace any dependency on central DNS, time and identity. Determine how a replica outage affects collection and how queued records drain.",
    lab: [
      "Draw the system boundary, group assets by requirements and document one credible availability impact per zone. Trace each initiator and the corresponding stateful replies.",
      "Assume 30 minutes of backlog and restored upload capacity of 5 MB/min while arrivals continue at 2 MB/min. Show that 60 MB clears in 20 minutes at the net 3 MB/min. Document a decision if throughput drops below ingress."
    ],
    rollback: "Revert the design draft to its reviewed revision if critical dependencies lack owners. Preserve outstanding risks and require operations approval before any deployment.",
    qa: [
      ["Does assigning VLANs establish IEC 62443 compliance?", "VLANs are one implementation choice. A documented risk assessment, requirements, implemented controls and evidence of verification are still needed."],
      ["Why model the direction of session initiation separately from data direction?", "An enterprise reader can initiate a request and receive a large report in reply. Confusing data direction with session initiation creates incorrect policy requirements."]
    ]
  },
  {
    id: "ot-switch-window", title: "Set a hard rollback deadline for a multi-vendor cell migration",
    platform: "NIST SP 800-82 Rev. 3 · OT operations tabletop · SCALANCE to Cisco IE", source: "https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-82r3.pdf#page=129",
    why: "An industrial switch replacement changes more than VLAN syntax. The decision to continue must leave enough time to restore service and obtain operational acceptance before the approved window ends. Network reachability alone cannot release a cell to operations.",
    flow: "Change lead → controls owner confirms test readiness → isolated replacement → network checks → application sign-off → operations handover",
    config: `Synthetic window 22:00–23:00
Restore original switch and cabling: 14 min
Controls acceptance: 9 min
Contingency: 7 min
At 22:26 basic links pass, but simulated cyclic traffic is absent
Proposed additional diagnosis: 8 min`,
    verify: `Offline comparison worksheet
Physical port and optic → VLAN and tagging → LLDP neighbor
Ring roles and eligible ports → multicast membership → clock profile
Controls owner: simulator sequence gaps, alarm state, recovery sign-off`,
    expected: "Latest rollback start is 22:30. At 22:26 only four minutes remain before that gate. An eight-minute investigation exceeds the budget. Start recovery while the original equipment and controls team are available.",
    fault: "The migration lead treats successful gateway pings as acceptance despite absent simulated cyclic traffic and an unresolved timing profile mismatch.",
    diagnose: "Compare original and proposed feature matrices by exact hardware, image and license. A missing required redundancy mode or incompatible clock profile blocks the proposed design. Capture evidence and avoid improvised changes during the recovery reserve.",
    lab: [
      "Run a tabletop with a network lead, controls owner and operations approver. Map a fictional SCALANCE port schedule to a proposed IE model. Mark every unknown feature as unverified. Keep all physical systems untouched.",
      "Calculate the deadline before the exercise. Inject the 22:26 result. State the decision, restoration owner and next communication time in English. Repeat with a five-minute increase in reconnection time."
    ],
    rollback: "In the exercise return to the labeled original switch and saved configuration, verify neighbors and traffic against baseline, obtain controls acceptance and document residual alarms before handover.",
    qa: [
      ["How would you justify stopping a nearly completed change?", "The remaining work exceeds the approved recovery reserve. Explain the missing service evidence, the deadline and how a rehearsed rollback protects the production start."],
      ["Which artifact improves the next attempt most?", "Capture the first failed acceptance check with timestamps, expected versus actual dependency and accountable owner. Reproduce that failure on a bench before requesting a new window."]
    ]
  }
]);
