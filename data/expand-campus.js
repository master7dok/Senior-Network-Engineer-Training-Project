// Isolated lab fragments from global configuration mode. Outputs are simulated summaries.
(() => {
  const ios = "Catalyst 9300 · IOS XE 17.12.x";
  const guide = "https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-12/configuration_guide/";
  const l2 = guide + "lyr2/b_1712_lyr2_9300_cg.pdf";
  window.addCases("cisco", "Campus change rehearsals", [
    {
      id: "c9300-lacp-rehearsal", title: "Prove EtherChannel resilience before handover", platform: ios, source: l2 + "#page=112",
      why: "A reachable gateway proves one working path. Acceptance requires every intended member to carry traffic and enough residual capacity during maintenance. LACP negotiates bundle membership while a separate hash selects the outgoing member.",
      flow: "Host A → access switch → Po12 [Gi1/0/1 + Gi1/0/2] → distribution switch → Host B",
      config: `interface range GigabitEthernet1/0/1 - 2
 switchport
 switchport mode trunk
 switchport trunk allowed vlan 120
 channel-group 12 mode active`,
      verify: `show etherchannel summary
show lacp neighbor
show interfaces trunk
show interfaces counters errors`,
      expected: "Po12(SU) LACP Gi1/0/1(P) Gi1/0/2(P). S means Layer 2, U means in use, P means bundled. Verify VLAN 120 is forwarding on Po12.",
      fault: "The second cable terminates on an independent switch. Both links show carrier yet the bundle has one usable member.",
      diagnose: "Compare partner system IDs and operational keys first. Confirm the patch map, member speeds, switchport mode and allowed VLANs. Never force static aggregation to conceal incompatible partners.",
      lab: "Use two isolated switches with VLAN 120 and access hosts 192.0.2.11/24 and .12. Configure both ends before patching. Ping continuously, disconnect one member and measure lost probes. Restore and repeat on the other member. Record surviving capacity.",
      rollback: "Disconnect both test links before restoring saved interface and port-channel stanzas. Reconnect one verified path first to avoid parallel standalone links.",
      qa: [["Can one TCP stream validate aggregate bandwidth?", "A stable hash usually keeps a flow on one link. Vary fields used by the configured hash across several flows and compare member counter deltas."]]
    },
    {
      id: "c9300-edge-boundary", title: "Recover an edge port after an unexpected BPDU", platform: ios, source: l2 + "#page=88",
      why: "PortFast accelerates endpoint forwarding. BPDU Guard enforces the assumption that this port terminates a host. Accidentally applying the same profile to a downstream industrial bridge can disconnect an entire cell.",
      flow: "Test laptop → Gi1/0/8 → VLAN 120 | temporary bridge → BPDU → edge shutdown",
      config: `interface GigabitEthernet1/0/8
 switchport mode access
 switchport access vlan 120
 spanning-tree portfast
 spanning-tree bpduguard enable`,
      verify: `show interfaces status err-disabled
show logging | include BPDUGUARD
show spanning-tree interface GigabitEthernet1/0/8 detail`,
      expected: "Gi1/0/8 err-disabled bpduguard after the test bridge sends a BPDU. Match the event timestamp to the cable change.",
      fault: "Technicians add a switch to an endpoint jack. The port stops forwarding even though there is only one cable.",
      diagnose: "Confirm the err-disable cause, identify the connected asset and inspect the physical path. Receipt of a BPDU is enough to trigger protection. A loop need not exist.",
      lab: "On an isolated switch with VLAN 120 verify laptop reachability to a second host. Replace the laptop with a single attached STP-enabled spare switch. Record the event. Remove the bridge before recovering the port.",
      rollback: "With the authorized endpoint restored, cycle only the lab port using shutdown then no shutdown in interface mode. Verify reachability and no recurring event. Restore the original port profile.",
      qa: [["Would root guard achieve the same result?", "Root guard reacts to superior BPDUs to protect root placement. An endpoint boundary may require rejecting any BPDU, including inferior ones."]]
    },
    {
      id: "c9300-dhcp-boundary", title: "Trace a missing DHCP offer across the trust boundary", platform: ios, source: guide + "ip/b_1712_ip_9300_cg/configuring_dhcp.html",
      why: "DHCP snooping checks incoming messages according to interface trust and builds bindings from successful lease exchanges. An incorrect server-facing boundary can strand new clients while existing leases appear healthy.",
      flow: "Client Gi1/0/8 → VLAN 120 → Gi1/0/24 → DHCP server | OFFER and ACK return on trusted ingress",
      config: `interface GigabitEthernet1/0/24
 ip dhcp snooping trust
 exit
ip dhcp snooping vlan 120
ip dhcp snooping`,
      verify: `show ip dhcp snooping
show ip dhcp snooping binding
show ip dhcp snooping statistics`,
      expected: "Operational VLAN 120, trusted Gi1/0/24 and a dynamic entry tying the leased IP and MAC to Gi1/0/8 after ACK.",
      fault: "A patch move changes the ingress for server replies to an untrusted port. Discover reaches the server but the client never receives Offer.",
      diagnose: "Compare client and server captures by transaction ID. If the server stays silent, check pool and relay information option handling. If it responds, inspect the return interface and snooping drops.",
      lab: "Use a dedicated switch, existing access VLAN 120, a DHCP server at 192.0.2.2/24 accepting Option 82 and a disposable client. Obtain a fresh lease, move the server to an untrusted access jack and request another lease. Compare messages and counters.",
      rollback: "Return the server to Gi1/0/24 and renew. Restore prior global, VLAN and interface settings from the snapshot after checking downstream binding consumers.",
      qa: [["Why can one successful ping mislead the change owner?", "A leased client can keep forwarding until renewal. Require a fresh lease and inspect the new binding to validate the full service."]]
    },
    {
      id: "c9300-dai-static-cell", title: "Stage ARP inspection beside static industrial endpoints", platform: ios, source: guide + "sec/b_1712_sec_9300_cg/configuring_dynamic_arp_inspection.pdf",
      why: "Dynamic ARP inspection validates incoming ARP on untrusted ports. Static controllers often lack a DHCP binding, so a valid sender can lose reachability once cached neighbor information expires.",
      flow: "Static simulator 192.0.2.40 → ARP request → VLAN 120 inspection → DHCP test host",
      config: `arp access-list CELL120
 permit ip host 192.0.2.40 mac host 0200.0000.0040
 exit
ip arp inspection filter CELL120 vlan 120
ip arp inspection vlan 120`,
      verify: `show ip dhcp snooping binding
show ip arp inspection vlan 120
show ip arp inspection statistics vlan 120`,
      expected: "VLAN 120 active with CELL120. The permitted simulator contributes ACL forwards and the leased endpoint contributes DHCP forwards.",
      fault: "A replacement device keeps its IP but changes MAC. ARP requests now fail inspection despite correct access VLAN membership.",
      diagnose: "Compare the sender pair with the approved asset record and ACL. Check the leased peer binding separately. Without the static keyword, unmatched ACL traffic can fall back to binding validation.",
      lab: "Complete the DHCP exercise first. Add a Linux simulator with the listed static IP and MAC. Test fresh ARP in both directions. Substitute a second lab NIC with the first disconnected and compare drop counters. No live controllers.",
      rollback: "Reconnect the original simulator. If restoring the pre-test state, revert VLAN inspection before detaching its ACL and verify both directions after neighbor refresh.",
      qa: [["Why avoid trusting the whole cell port as a quick fix?", "Trust bypasses ingress validation for all senders behind that port. A reviewed static permit preserves checks on other endpoints."]]
    }
  ]);
  const cx = "Aruba CX 6200 · AOS-CX 10.13";
  const docs = "https://www.arubanetworks.com/techdocs/AOS-CX/10.13/PDF/";
  window.addCases("aruba", "Campus migration rehearsals", [
    {
      id: "cx6200-ap-trunk", title: "Keep AP management and bridged clients separate", platform: cx, source: docs + "l2_bridging_4100i-6000-6100-6200.pdf",
      why: "An AP can reach management while locally bridged users fail. Untagged management and tagged client frames have independent VLAN requirements. Confirm the SSID forwarding mode before changing access trunks.",
      flow: "AP management untagged → native 110 | bridged staff tagged 120 → CX → DHCP service",
      config: `interface 1/1/10
 no shutdown
 no routing
 vlan trunk native 110
 vlan trunk allowed 110,120`,
      verify: `show running-config interface 1/1/10
show vlan 120
show mac-address-table vlan 120`,
      expected: "Port 1/1/10 carries VLAN 120 tagged. A transmitting bridged client appears in the VLAN 120 MAC table while management remains on 110.",
      fault: "After migration, AP status is green and authentication succeeds, but the staff laptop has no lease.",
      diagnose: "Confirm the assigned role and VLAN. Check for the client MAC at the AP-facing port and then upstream. If visible throughout, follow DHCP replies and relay scope. For tunneled service inspect the tunnel termination instead.",
      lab: "Precreate VLANs 110 and 120 with isolated DHCP scopes. Use a licensed lab AP or Linux host with untagged and VLAN 120 interfaces. Test both leases, omit 120 from the test port allowed list and repeat with fresh clients.",
      rollback: "Restore the recorded native VLAN and exact allowed set. Confirm AP management, a fresh client lease and an application transaction.",
      qa: [["Why avoid allowing every VLAN during migration?", "It obscures required dependencies and extends unnecessary broadcast domains to the edge. Capture the intended SSID mappings and permit only those needed."]]
    },
    {
      id: "cx6200-lldp-audit", title: "Reconcile a physical AP move with LLDP inventory", platform: cx, source: docs + "monitoring_6200.pdf#page=89",
      why: "Port descriptions survive patch changes. LLDP provides time-limited neighbor observations that can challenge inventory assumptions before applying an AP profile.",
      flow: "AP chassis and port TLVs → CX local port → timestamped inventory → reviewed discrepancy",
      config: `interface 1/1/10
 description LAB-AP-A`,
      verify: `show lldp neighbor-info 1/1/10
show lldp neighbor-info
show interface 1/1/10`,
      expected: "Local 1/1/10, remote chassis 02:00:00:00:00:10 and a remote port identifier. Record identifier subtype and observation time alongside the values.",
      fault: "Two snapshots report the same AP on different ports after patching. An old advertisement may still be aging out.",
      diagnose: "Compare link events with advertised lifetime. Recollect after expiry, correlate the AP serial with the management inventory and flag persistent conflicts for physical inspection.",
      lab: "Attach a spare LLDP-speaking switch on one cable to 1/1/10. Record its identity, move to an equivalently isolated 1/1/11 and sample immediately and after expiry. Document whether link-down removed the entry early.",
      rollback: "Restore original cabling and port description. Verify exactly one current adjacency. Keep historical observations separate from live topology.",
      qa: [["Is the advertised system name a safe primary key?", "Names can repeat or change. Use scoped chassis and port identifiers, retain their subtypes and reconcile with managed asset IDs before automation."]]
    },
    {
      id: "cx-vsx-downlink", title: "Commission a downstream LAG into a VSX pair", platform: "CX 8325 · AOS-CX 10.13 · downstream switch", source: docs + "vsx.pdf#page=98",
      why: "A downstream switch sees one logical partner across two VSX peers when their multi-chassis LAG is correctly provisioned. The downstream configuration is an ordinary LAG. Logical consistency must be verified before depending on redundancy.",
      flow: "Downstream lag 1 → 1/1/17 to primary + 1/1/18 to secondary → common VLAN 120",
      config: `interface lag 1
 no shutdown
 no routing
 vlan trunk native 1
 vlan trunk allowed 1,120
 lacp mode active
 exit
interface 1/1/17
 no shutdown
 lag 1
 exit
interface 1/1/18
 no shutdown
 lag 1`,
      verify: `show lacp interfaces
show running-config interface lag 1`,
      expected: "Both members have the same partner system ID and compatible partner keys. Each is synchronized, collecting and distributing.",
      fault: "One leg terminates on an ordinary peer-local LAG. Identical port descriptions conceal incompatible partner information.",
      diagnose: "Compare actor and partner state on each interface. Verify both peer configurations reference the intended multi-chassis LAG. Only after bundling is correct compare allowed VLANs end to end.",
      lab: "Use a preconfigured isolated VSX pair and matching peer-side multi-chassis trunk. Create VLAN 120 downstream. Attach one cable at a time and record partner identity. Ping between VLAN 120 endpoints with each leg individually.",
      rollback: "Disconnect the added leg before restoring original aggregation settings on both sides. Verify the known single path before reconnecting anything else.",
      qa: [["Does successful LACP prove VLAN parity?", "LACP confirms aggregation state. It cannot prove a particular tagged VLAN is forwarded through both peers. Exercise each path separately."]]
    },
    {
      id: "cx-vsx-peer-health", title: "Distinguish VSX keepalive loss from ISL failure", platform: "CX 8325 pair · AOS-CX 10.13", source: docs + "vsx.pdf#page=33",
      why: "The inter-switch link carries peer traffic and synchronization. Keepalive provides an independent liveness signal to help distinguish peer failure from lost interconnection. Shared transport weakens that distinction.",
      flow: "Primary ⇄ ISL lag 256 ⇄ secondary | independent routed keepalive via LAB-KA VRF",
      config: `vsx
 inter-switch-link lag 256
 keepalive peer 192.0.2.2 source 192.0.2.1 vrf LAB-KA`,
      verify: `show vsx status
show lacp interfaces
show running-config vsx`,
      expected: "ISL State: In-Sync. Keepalive State: Keepalive-Established. Peer roles complementary. Confirm both views and capture the normal downstream member count.",
      fault: "A routed maintenance change breaks keepalive while downstream traffic still passes. The next ISL outage would remove a second independent signal.",
      diagnose: "Inspect both peers, confirm ISL health and trace the keepalive VRF route and reverse path. Check source addressing and intervening filtering. Defer maintenance affecting the ISL until keepalive recovers.",
      lab: "Use dedicated equipment with console access, existing roles, ISL LAG and routed LAB-KA interfaces .1 and .2/30. Fragment shows primary only. Reverse addresses on secondary. Disconnect only the dedicated keepalive cable and compare status with continuous probes. Never combine faults.",
      rollback: "Restore the dedicated link, verify established keepalive and synchronized ISL from both consoles, then compare downstream LACP and traffic with baseline.",
      qa: [["Would you route keepalive only across the ISL?", "No. Losing the ISL would also remove the peer liveness path. Trace physical dependencies before claiming the paths are independent."]]
    }
  ]);
})();
