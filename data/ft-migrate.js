// English comparison worksheets. Reviewed 2026-12-16. Use synthetic traffic in isolated labs.
window.FT_MIGRATIONS = [
  [
    'FortiGate versus Palo Alto • publish a DMZ application',
    'A FortiGate in non-central NAT mode can reference a virtual IP (VIP) as the firewall policy destination. PAN-OS separates translation from Security policy. For inbound DNAT, the Security rule uses the original destination address and the destination zone reached after translation. The NAT rule uses the original routing context.',
    'Record the incoming tuple 192.0.2.10 → 203.0.113.50 TCP/443 and the mapped server 198.51.100.20 in DMZ. On FortiGate inventory VIP interface, port forwarding and policy references. For PAN-OS map the public address into a NAT rule and a separate outside-to-DMZ Security rule. Review App-ID, service and inspection requirements independently before committing.',
    'Check public address ownership and the upstream route first. Compare FortiGate forward traffic logs and session translations with PAN-OS Traffic log original and NAT destination fields. An incoming SYN without a server response calls for a server gateway and return-path check. A wrong Security match calls for comparing the original address and resulting zone.',
    'Central NAT changes the FortiGate workflow. Confirm mode before conversion. Test permitted HTTPS, an unapproved client, direct access to the server and an internal client using the public name. Restore the original VIP path if translation, inspection or segregation differs.',
    'https://docs.paloaltonetworks.com/ngfw/networking/nat/nat-policy-rules'
  ],
  [
    'FortiGate versus Cisco Secure Firewall • preserve inspection',
    'For an internet edge, compare FortiOS profile-based firewall rules with Cisco Secure Firewall Threat Defense managed by FMC 7.6. A FortiGate accept policy can attach security profiles. Cisco access control policy (ACP) rules can associate intrusion and file policies with allowed traffic. A Cisco Trust action changes inspection behavior.',
    'Inventory the FMC deployment target, prefilter decisions, ACP order, default action, intrusion policy, file policy, decryption and event settings. Translate each authorized application into a FortiGate interface or zone pair, source, destination, service and applicable profiles. Record unsupported controls separately. Stage one destination before expanding the policy.',
    'Compare the actual deployed FMC revision and connection event rule with the FortiGate policy ID and applicable inspection logs. Check whether an earlier decision bypassed downstream inspection. A successful HTTPS connection establishes reachability, while the actual profile and available TLS visibility determine what can be inspected.',
    'An FMC Trust rule is not interchangeable with an inspected accept rule. In a disposable lab compare a benign page, an approved file type and a denied test destination. Require equivalent logging and approved handling of inspection gaps before moving egress. Keep the prior policy revision and route available for reversal.',
    'https://www.cisco.com/c/en/us/td/docs/security/secure-firewall/management-center/device-config/760/management-center-device-config-76/access-policies.html'
  ],
  [
    'FortiGate versus Check Point • transfer a shared branch policy',
    'Check Point R82 separates a SmartConsole management session, its published revision and installation of a policy package on gateways. Ordered and inline layers affect evaluation. FortiManager distributes policy packages to selected FortiGate devices or VDOMs. The same package label does not guarantee equivalent scope or decisions.',
    'Export a sanitized decision table for each branch. Include layer entry conditions, cleanup actions, object scope, Install On targets, translation and logging. Rebuild the end-to-end decisions as ordered FortiGate policies. Use per-device mappings for different local networks. Review the generated install preview for a single pilot.',
    'Correlate the Check Point log origin, matched layer and rule with the installed policy shown by fw stat. At the FortiGate check VDOM, selected egress, policy ID and translated tuple. When a shared object differs at one branch, inspect deployment mappings before editing a global object.',
    'Flattening an inline layer can accidentally permit traffic that previously reached a cleanup drop. Test a valid branch user, another site with the same service name and a flow outside every exception. If any outcome differs, restore the previous forwarding owner and verify its installed package.',
    'https://sc1.checkpoint.com/documents/R82/WebAdminGuides/EN/CP_R82_SecurityManagement_AdminGuide/CP_R82_SecurityManagement_AdminGuide.pdf'
  ],
  [
    'FortiGate versus Juniper SRX • preserve a segmented plant boundary',
    'Junos SRX organizes ordinary security policy by from-zone and to-zone and orders rules within a context. FortiGate policies match incoming and outgoing interfaces or zones within a VDOM. A Junos application object can describe transport ports, so its name alone does not establish equivalence to FortiGuard Application Control.',
    'Record SRX interface units, zone membership, routing instances, address books, application sets and relevant global policies. Expand one client-to-historian flow into source prefix, routed destination, protocol and port. Rebuild named service and policy objects in the target VDOM. Keep device management traffic separate from transit access.',
    'On SRX compare show security policies and show security flow session for the test flow. On FortiGate verify the destination route, original tuple, policy ID and return bytes. A valid route into an unexpected zone can make a correct-looking policy unreachable. Check both new connections and stateful replies.',
    'A Junos commit confirmed recovery timer does not travel with an exported policy. Establish independent console recovery and a timed restoration plan. Test a permitted read-only service, an unauthorized peer and a new connection initiated from the server side. Reverse the handoff if segmentation changes.',
    'https://www.juniper.net/documentation/us/en/software/junos/security-policies/topics/concept/policy-overview.html'
  ],
  [
    'FortiManager versus Panorama • control policy inheritance',
    'A FortiManager administrative domain (ADOM) scopes managed devices and policy data. Packages, object mappings and provisioning templates control deployment. Panorama device groups govern policy and objects, while templates and stacks manage device and network settings. A device group is not a direct substitute for an ADOM.',
    'For two regional branches list Panorama Shared and parent pre-rules, child rules, local policy, post-rules and overrides. Record the effective value on each firewall. Rebuild the intended decisions with FortiManager packages, global policies where appropriate and per-device mappings. Preview both policy and device settings before a one-site install.',
    'Compare Panorama commit and push jobs separately. Look for inherited object differences, template priority and local overrides. In FortiManager inspect ADOM version, database versus device differences, installation targets and per-device task results. Verify the installed rule on the actual firewall using a fresh session.',
    'An identical shared rule can resolve to different servers at different sites. Test Krakow using 198.51.100.20 and Paris using 203.0.113.20, including cross-site denials. Freeze concurrent writes and preserve both the management revision and the device backup. Stop the wave on any unexpected generated change.',
    'https://docs.paloaltonetworks.com/panorama/administration/manage-firewalls/manage-device-groups/manage-the-rule-hierarchy'
  ],
  [
    'FortiAnalyzer versus Panorama Log Collectors and enterprise SIEM',
    'FortiAnalyzer separates indexed Analytics logs from retained Archive logs. Panorama and dedicated Log Collectors provide centralized PAN-OS logging with storage quotas. An independent SIEM can correlate multiple vendors, but its normalized fields and retention depend on the ingestion pipeline. Retained history and immediately searchable history are different commitments.',
    'Define a retention matrix per log class, ADOM or tenant. Map device serial, VDOM or vsys, timestamps, policy identifiers, source and translated addresses into a common record. Stage an approved parallel feed. Estimate daily raw volume from measured events per second and mean bytes, then size indexing and redundancy separately.',
    'Generate a benign permitted flow and a controlled policy denial. Compare source log, local collector receipt, search visibility and downstream SIEM ingestion timestamps. If totals differ, check end-of-session logging, filters, time zones, retransmissions and deduplication before diagnosing transport loss.',
    'Do not assume historical archives can be imported into a different search engine unchanged. Retrieve an older synthetic event and measure the time to make it searchable. Validate role restrictions, field fidelity and query latency before ending the original feed. Preserve the old archive under its approved retention rules.',
    'https://docs.fortinet.com/document/fortianalyzer/7.6.6/administration-guide/743670/configuring-log-storage-policy'
  ],
  [
    'Fortinet Secure SD-WAN versus Cisco Catalyst SD-WAN',
    'Cisco Catalyst SD-WAN Application-Aware Routing uses path measurements such as BFD-derived loss, latency and jitter across overlay tunnels. FortiGate steers traffic among SD-WAN members using rules and performance SLAs. A transport color, a tunnel endpoint and an SD-WAN zone represent different design choices.',
    'Inventory Cisco site lists, service VPNs, transport colors, route advertisements and application SLA classes. Map isolation to appropriate routing and policy boundaries. Define FortiGate underlay and overlay members, controlled probe targets, quality or cost strategy and return routing. Use FortiManager device mappings to preserve local carrier assignments.',
    'Compare the Cisco application route statistics and installed policy with FortiGate diagnose sys sdwan health-check and diagnose sys sdwan service. Confirm the selected route and actual session egress. Probe the same endpoint over each path, because a nearby ISP responder and a remote overlay peer measure different segments.',
    'Do not transfer thresholds without matching measurement windows and endpoints. At a pilot branch model carrier-up loss, hard disconnection, recovery and both paths below target. Record application interruptions and remote BGP selection. Restore Cisco advertisements and handoff ownership if critical traffic loses its return path.',
    'https://www.cisco.com/c/en/us/customer-success/cisco-catalyst-sd-wan/getting-started-guide/configure-and-apply-application-aware-routing--aar--policies-for.html'
  ],
  [
    'FortiSwitch versus Cisco Catalyst and Aruba CX • replace an access stack',
    'In FortiLink mode a FortiGate manages FortiSwitch settings. Cisco Catalyst IOS XE and Aruba AOS-CX can use local or centralized configuration. Map the wire behavior of native, allowed and untagged VLANs explicitly. Cisco EtherChannel, Aruba LAG and FortiSwitch aggregation all require compatible member and peer settings.',
    'Capture an AP port carrying untagged management VLAN 10 and tagged client VLANs 20 and 30. Record PoE demand, LLDP, spanning-tree role and NAC requirements. On the managed FortiSwitch define the VLANs and port membership through the controller. Stage a single lab port before the uplink migration.',
    'Compare Catalyst show interfaces trunk and AOS-CX show vlan with the FortiSwitch managed port configuration. Follow the AP MAC in VLAN 10, client MAC in VLAN 20, DHCP lease and ingress counters. If management works but clients fail, check tagged membership at every hop before changing wireless policy.',
    'StackWise, VSF, VSX and FortiSwitch multi-chassis options have different hardware and failure semantics. Check exact model and release support. Validate AP reboot, PoE budget, both SSIDs, an unauthorized VLAN and a single uplink failure. Keep the original patch plan for rollback.',
    'https://docs.fortinet.com/document/fortiswitch/7.6.0/fortilink-guide/546342/configuring-vlans'
  ],
  [
    'Fortinet ZTNA versus Palo Alto GlobalProtect and Zscaler ZPA',
    'FortiClient EMS evaluates endpoint information into Zero Trust tags for FortiGate enforcement. An HTTPS access proxy can publish a specific service. GlobalProtect can supply user identity and HIP posture for PAN-OS Security policy. ZPA associates application segments with server groups and App Connectors. A network tunnel and application-specific access expose different scopes.',
    'Define one approved ERP hostname and TCP/443, identity group, managed-device criteria and a denied control. Map EMS tags to explicit posture conditions rather than names. For GlobalProtect identify the gateway, HIP profile and application rule. For ZPA confirm every eligible connector group can resolve and reach the origin.',
    'Trace identity assertion, posture freshness, access decision, client name resolution, TLS validation and origin availability separately. Compare the observed EMS tag, HIP result or ZPA access record with the intended user. A healthy connector may still use the wrong private DNS view.',
    'Verify subscription, client OS, protocol and posture refresh behavior for the deployed versions. Test an authorized user, an unqualified endpoint, posture change, a sibling application and origin failure. Preserve a restricted recovery path during pilot rollback. A successful login alone does not prove least privilege.',
    'https://docs.fortinet.com/document/fortigate/latest/administration-guide/855420/zero-trust-network-access-introduction'
  ]
];
