(()=>{
const guide='https://docs.fortinet.com/document/fortigate/'
const profiles=guide+'7.6.4/administration-guide/680955/security-profiles'
const access=guide+'7.6.4/administration-guide/14906/administrator-account-options'
const perf=guide+'7.6.0/administration-guide/152469/checking-cpu-and-memory-resources'
const release='https://community.fortinet.com/fortigate-3/recommended-release-for-fortios-116639'
function unit(id,title,source,why,flow,config,verify,expected,fault,diagnose,lab,rollback,questions,extra={}){
 return {id:'ft-'+id,title,source,platform:'FortiOS 7.6 · '+(source.includes('/document/fortigate/')?source.split('/')[5]:'confirm target build'),why,flow,config,verify,expected,fault,diagnose,lab:lab.split('|'),rollback,qa:questions.split('|').map(q=>q.split('~')),...extra}
}
addCases('fortinet','Platform operations and lifecycle',[
unit('size','Select hardware and prove capacity under failure',perf,
'Separate routing and negotiation on the control plane from management jobs and packet forwarding. Network processors accelerate eligible forwarding. Content processors assist supported inspection operations. Verify the exact chip and port map per SKU before applying NP6 or NP7 assumptions. VM performance depends on scheduled cores and virtual NICs.',
'Clients 10.1.0.0/16 → HQ pair → two carriers. At peak one surviving unit must carry all traffic. Benchmark with actual TLS mix and logging.',
'Simulated acceptance sheet\npeak 3 Gbit/s, 24k new sessions/s, 900k concurrent\nreserve 25% of capacity\nA measured 5 Gbit/s, 28k/s, 1.5M\nB measured 4.5 Gbit/s, 36k/s, 1.4M',
'get system performance status\nget system status',
'Minimum 4 Gbit/s, 32k/s and 1.2M. Only B clears all three. Check one-minute bursts separately.',
'During reconnections A drops new checkouts at 28k/s while bandwidth stays under 4 Gbit/s.',
'Setup load exceeds the reserve criterion. Compare admission rate and busy cores against a link-drop hypothesis using interface errors and a slow ramp.',
'Divide each demand by 0.75. Document which constraint excludes A.|Repeat for 30k new sessions/s. Check whether B still qualifies and explain why a pair cannot rescue the degraded case.',
'Stop the isolated generator at the first missed transaction. Keep the prior platform until the single-node test passes.',
'Why can two 10G ports mislead procurement?~Port speed says little about inspected throughput. Replay representative objects and concurrent handshakes on the intended policy mix.|Where does branch sizing differ from a DC?~Branch decisions often hinge on tunnel counts and uplink shape. In a DC measure east-west packet rate, port locality, state and reconnect bursts.|Why test a Rugged SKU separately?~Environmental rating, power and connectors gate plant eligibility before performance. Check supported software and spares against the site lifetime.',
{design:'Select branch, plant and HQ platforms for a 30% annual growth rate. Show the first constraint to fail and an independent management path.'}),
unit('trial','Build an isolated FortiGate-VM range',guide+'7.6.4/administration-guide/441460/permanent-trial-mode-for-fortigate-vm',
'The 7.6.4 permanent evaluation allows one free copy per FortiCloud account, one CPU, 2 GB RAM and up to three each of interfaces, policies and routes. Low encryption restrictions except GUI management and FortiManager communications, no FortiCare or FortiGuard support. Two VDOMs maximum with admin root and one traffic VDOM in multi-VDOM mode.',
'Linux A 192.0.2.2/24 → port2 .1 | VM console | port3 .1 → Linux B 198.51.100.2/24. Port1 for isolated management. No bridged production interfaces.',
'config system interface\n edit "port2"\n  set mode static\n  set ip 192.0.2.1 255.255.255.0\n next\n edit "port3"\n  set mode static\n  set ip 198.51.100.1 255.255.255.0\n next\nend',
'get system status\nget router info routing-table all\nget system arp',
'Valid license and connected routes on both live segments. Each client resolves its gateway. With no forwarding grant a cross-segment application must fail.',
'License invalid immediately after importing a KVM image with the right RAM.',
'Resource sizing alone does not activate the trial. Check registration, time and DNS before editing forwarding policy.',
'Use a legally obtained image on isolated KVM bridges. In Proxmox, EVE-NG or GNS3 verify adapter order and support independently. Activate via authorized GUI or use the worksheet.|From console label NICs by MAC, configure unused ports and set Linux gateways. Compare neighbor tables after one connection.|Add a scoped grant from the policy lab only within license limits. Use licensed training for HA and encrypted overlays.',
'Remove test grants before reverting interfaces and detaching disposable bridges. Never clone an entitlement.',
'Why does ARP prove little about firewall access?~A host learns its local next hop before a routed flow is evaluated. Confirm destination receipt and return state separately.|Can a free VM validate the production IPS contract?~No. Service entitlement and current databases are part of the acceptance test. Record those tests as pending on licensed equipment.|How would you rehearse routing without another FortiGate?~Use a Linux FRRouting peer in an isolated segment, keeping route counts within limits. This proves exchange behavior only within the tested constraints.'),
unit('admin','Stage management access without locking out operators',access,
'Interface allowaccess exposes a service. Trusted hosts constrain administrator sources and an access profile limits actions. Forward transit policies do not grant GUI access. Require MFA on privileged accounts and test recovery separately.',
'Jump host 192.0.2.20 → dedicated port2 192.0.2.1. Keep console attached. Existing lab-reader has a read-only profile.',
'config system interface\n edit "port2"\n  set allowaccess https\n next\nend\nconfig system admin\n edit "lab-reader"\n  set trusthost1 192.0.2.20 255.255.255.255\n next\nend',
'show system interface port2\nshow system admin lab-reader',
'Only HTTPS is listed on port2. A fresh reader session from .20 can view but cannot edit. Treat admin configuration output as sensitive.',
'Reader works locally but the bastion fails. Management log records srcip=192.0.2.30.',
'A jump gateway translates the source. Compare observed address with approved hosts before blaming MFA. A shared translated source weakens attribution.',
'In System > Administrators inspect all access profiles and trusted entries. Confirm console recovery and save prior allowaccess values.|Apply to the existing disposable account. Test fresh authorized, unauthorized and insufficient-privilege cases. Verify certificate name and second factor.',
'From console restore exact previous service list and account restriction. Preserve the audit log and avoid broad temporary WAN management.',
'Does set allowaccess https add one service?~It replaces the list here. Record dependencies such as SNMP or SSH first and retain an independent console.|Why can ping still work with trusted hosts?~ICMP reachability does not imply admin login permission. Test actual HTTPS access and inspect local-in controls.|What can break after replacing the GUI certificate?~An incomplete chain or a DNS name absent from SAN can fail a managed browser. Test from a clean trust store before retiring the old certificate.'),
unit('relay','Trace VLAN tagging and DHCP relay across a routed core',guide+'7.6.4/administration-guide/836009/checking-fortios-network-settings',
'The relay turns a client broadcast into a server-directed exchange. Its gateway information selects the scope. A routed VLAN interface terminates tags, whereas switch members share a broadcast domain. Bind a VLAN to the actual trunk parent.',
'Client → access VLAN 120 → tagged port3 → users120 10.12.0.1/24 → routed DHCP 192.0.2.10. Use a licensed VM with unused standalone port3.',
'config system interface\n edit "users120"\n  set vdom "root"\n  set interface "port3"\n  set vlanid 120\n  set ip 10.12.0.1 255.255.255.0\n  set dhcp-relay-service enable\n  set dhcp-relay-ip 192.0.2.10\n next\nend',
'show system interface users120\nget router info routing-table details 192.0.2.10',
'Client obtains 10.12.0.x with gateway .1 and approved DNS. Server trace sees relay address 10.12.0.1.',
'Discover reaches server. Simulated DHCP log shows giaddr=10.12.0.1 no matching scope.',
'Delivery to server rules out the missing tag for this transaction. Match subnet and available leases before adjusting relay routing.',
'Prepare a lab scope .100–.120 and reverse route. Renew one disposable client.|Compare client and server captures by transaction ID. Disable the scope in the sandbox, then restore and repeat.',
'Return the client to its test VLAN. Remove VLAN dependencies before reverting the interface and scope.',
'What if no Discover arrives at the gateway?~Check access assignment, allowed trunk VLANs and aggregate parent membership. A route change cannot recover a missing frame.|Why separate DHCP success from DNS success?~A valid lease may deliver an unreachable resolver. Inspect option 6 and query the assigned server directly.|Can a zone repair a VLAN mismatch?~A zone groups interfaces for policy. It does not negotiate tags or aggregate physical links.'),
unit('clock','Recover the monitoring timeline before correlating incidents',guide+'7.6.0/administration-guide/84878',
'Device time controls certificate checks and timestamp correlation. Treat poll availability, event delivery and clock correctness as separate signals. A FortiGate-originated request may use a different source or resolver than a client.',
'port2 192.0.2.1 → NTP .10, resolver .11 and collector .12. Management VRF in the upstream core.',
'config system ntp\n set ntpsync enable\n set type custom\n config ntpserver\n  edit 1\n   set server "192.0.2.10"\n  next\n end\nend',
'diagnose sys ntp status\nshow system dns\nshow log syslogd setting',
'Time synchronizes and a new test login is within the agreed 5 seconds at the collector. Keep ingestion time separate.',
'SIEM shows login after logout. Device time trails collector by 11 minutes. SNMPv3 polling still succeeds.',
'Polling proves a management path, not clock discipline. Inspect peer selection, UDP 123 return and timezone normalization before blaming queues.',
'Record UTC at both ends. Configure the isolated time source and observe sync.|Send one benign event to the configured syslog target. Match serial and event time. Create a notification-only automation stitch on that event and verify one receipt.',
'Disable test notification before restoring previous peers. Preserve offset history for investigations.',
'Why use an IP in this recovery?~It breaks a dependency on name resolution while restoring time. Validate DNS separately and restore the managed design.|How could an automation stitch worsen an outage?~Repeated events can retrigger disruptive actions. Rate-limit notifications, require approval for changes and test duplicate suppression.|Why retain both timestamps?~A growing receive delay with stable event time indicates a collection problem. Correcting historical records in place can destroy forensic context.'),
unit('cpu','Distinguish a busy inspection worker from link saturation',perf,
'Averages hide per-process saturation. Separate new connection rate, packet rate and scanned bytes. First record a quiet sample using the same scope.',
'10.8.0.5 build client → proxy policy 18 → 198.51.100.40 package mirror.',
'Simulated 60 s samples\n09:00  200 Mbps  120 setups/s  WAD 12%\n09:05  205 Mbps 4900 setups/s  WAD 96%\nport errors delta 0',
'get system performance status\nget system performance top',
'After restoring client connection reuse, setups fall below 200/s at comparable throughput and response times recover.',
'One busy WAD worker and rising latency follow a packaging change. The link is 20% utilized.',
'Short TLS transactions are a stronger lead than line capacity. Compare connection reuse and policy hit times. A process name alone cannot identify the client.',
'Run two short read-only samples, quit interactive top with q. Record CPU, memory and setups.|Use a tiny lab batch with and without connection reuse. Compare median and slowest response while holding transferred bytes constant.',
'End the batch and revert the client test. Avoid process restarts that destroy live sessions and evidence.',
'Why collect setup rate before bandwidth graphs?~Handshake demand changes independently of bytes. A low average bit rate can coexist with expensive inspection.|How do I rule out an NPU regression?~Compare eligible flows with the same interfaces and profiles before and after the change. Proxy traffic is a poor control for a fast-path test.|When is a vendor escalation justified?~When the same supported workload reproducibly regresses on a specific build. Supply redacted samples and configuration differences with time and model.'),
unit('memory','Conserve mode and recovery hysteresis',guide+'7.6.3/administration-guide/194558/conserve-mode',
'FortiOS responds to pressure before exhaustion. Red triggers conserve mode, green controls recovery and extreme pressure can affect admission. Profile and fail-open settings influence inspection during pressure. Use the actual device thresholds.',
'10.7.0.0/24 → branch firewall → backup repository 198.51.100.19. Read-only tabletop.',
'Simulated samples · green 82 red 88 extreme 95\n01:00 79% off\n01:04 89% on\n01:07 85% on\n01:12 80% off',
'diagnose hardware sysinfo conserve\nget system performance status\ndiagnose debug crashlog read',
'The 85% observation is consistent with hysteresis. Verify a fresh inspected request and continuing log delivery after exit.',
'Web sessions still fail below red. No process crash appears in the supplied event interval.',
'Entry and recovery thresholds differ. Correlate with concurrent transfers and working set trends before labeling a leak. Crash history is sensitive and can be long.',
'Mark entry and exit on the timeline. Compare anonymous process samples at identical loads after the batch.|Propose throttling the backup at source. Check whether spare capacity exists on a peer before considering any failover.',
'Restore concurrency gradually after sustained green headroom. Never induce memory pressure or raise thresholds for this exercise.',
'Does exiting conserve prove protection was continuous?~No. Reconcile what was inspected or rejected during the interval with the configured failure behavior and logs.|How would you distinguish load from a leak?~Overlay repeated workload cycles. A rising post-cycle floor under comparable traffic warrants deeper investigation.|Why avoid a blind HA switch?~The standby may inherit the same workload or already be under pressure. Validate peer capacity and session behavior before moving traffic.'),
unit('upgrade','Gate a fleet upgrade by model, dependencies and rollback time',release,
'The October 2026 recommendation snapshot is model-dependent. A mature label cannot clear a PSIRT or an unsupported feature. Consult exact release notes, hardware support, special notices, known issues and the Upgrade Path Tool for every starting build. Check manager, analyzer, ADOM and switch compatibility at intermediate hops.',
'100 sites → FortiManager → FortiAnalyzer 192.0.2.45. Isolate HA and single-unit cohorts. Test an equivalent spare with protected backups first.',
'Change worksheet · simulated\nwindow 90m | restore 30m | decision margin 10m\nhop A 22m | hop B 25m | end tests 12m\nowner service lead | independent console operator',
'get system status\nget system ha status\ndiagnose debug config-error-log read',
'Latest rollback decision at minute 50. Planned 59 minutes exceeds it. Reject this window before the pilot.',
'Lab upgrade boots but an interface-bound rule is missing. Simulated conversion log shows invalid interface reference.',
'Compare source model, target port map and dependency sequence. A successful boot is independent of policy equivalence.',
'Record advisories, compensating controls, support expiry and binary checksum. Archive encrypted backup, keys under separate custody and an independently restorable revision.|Rehearse each supported hop. Test login, routes, NAT, overlay, HA sync and log arrival. Freeze installs during conversion.|Stage one pilot, four peers, then waves of 15 and 80 subdivided by site risk. Stop on any missing deny, failed service test or log gap.',
'Use approved recovery media and the matching build backup via console on the rehearsal unit. Verify the old service matrix before resuming management. Escalate if rollback reopens a security exposure.',
'Why not restore directly to a different model?~Interfaces, platform capabilities and defaults differ. Map dependencies, use a supported migration method and compare effective rules on a spare.|How does a PSIRT change sequencing?~Identify exposed affected builds, apply approved mitigations and prioritize a supported fixed target. Document any residual exposure during intermediate hops.|When should replacements outrank upgrades?~When the platform cannot run a supported fixed release or lacks measured headroom. Include license transfers, spare availability and cutover time in the decision.',
{design:'Defend a wave plan for two factories without out-of-band access. Include local hands, escalation chain and a rehearsal deadline.'})
])
addCases('fortinet','Inspection, identity and cloud',[
unit('tls','Separate CA trust, pinning and inspection exclusions',guide+'7.6.3/administration-guide/122078/deep-inspection',
'Certificate inspection exposes limited TLS metadata. Deep inspection establishes separate encrypted legs and presents a substitute certificate. Malware and content decisions depend on plaintext visibility. Use a dedicated managed CA and approved privacy boundaries.',
'Managed client 10.1.1.9 → policy 31 → lab portal 192.0.2.40. A second client uses a pinned application.',
'Existing disposable rule with UTM and approved cloned profile\nconfig firewall policy\n edit 31\n  set ssl-ssh-profile "LAB-DEEP"\n next\nend',
'show firewall policy 31\nshow firewall ssl-ssh-profile LAB-DEEP',
'Managed browser sees the approved lab issuer, matching SAN and successful response. Pinned client may reject a valid replacement chain.',
'Browser recovers after CA distribution but the application reports peer key mismatch only through policy 31.',
'Separate chain trust from key pinning. Compare server key fingerprints in controlled direct and inspected tests and review the application trust implementation.',
'Validate the original chain first. Bind the cloned profile only to the test client rule. Compare issuer, application outcome and inspection events.|Model a time-limited exception restricted to exact service and owner. Test that an unrelated site remains inspected.',
'Restore the previous profile and retire the test trust anchor. Document compensating endpoint controls and expiry for every exception.',
'Why can one browser work while a Java client fails?~Applications can have independent trust stores. Inspect issuer and the actual runtime store before widening exemptions.|What does a category exemption cost?~It removes content visibility for a changing set of sites. Review scope and control sensitive transfers elsewhere.|Does certificate inspection scan an encrypted upload?~No. Demonstrate the visibility boundary with a benign marker and confirm whether another control inspects the file.'),
unit('content','Prove file, DLP and sandbox coverage independently',profiles,
'File filtering acts on file characteristics. Data loss prevention evaluates sensitive content where visible. AV checks known malicious content while sandbox analysis can add a later verdict. Verify mode, protocol, size, archive handling and service entitlement individually.',
'Test workstation 10.3.0.5 → isolated upload policy 42 → 192.0.2.80. Use synthetic text only.',
'Policy 42 worksheet · supported proxy-capable unit\nA plain text LAB-REF-193 · DLP exact marker log\nB blank PDF · file type PDF block\nC neutral text · allow\nD encrypted archive · explicit unscannable handling',
'show firewall policy 42\nshow antivirus profile\nshow file-filter profile',
'A generates a content event, B a file event, C succeeds. Record D separately. Confirm submission and verdict timestamps if FortiSandbox is licensed.',
'Upload B blocked, A silent. Policy logs show file filter attached and no DLP profile.',
'A file event proves type recognition only. Check rule attachment, decoded direction and marker match with one variable changed per test.',
'Clone profiles under Security Profiles. Enable logging and bind to a test rule with approved TLS inspection.|Run A–D on fresh sessions and record rule ID, verdict and completion time. Compare an asynchronous verdict with the first transfer result.',
'Unbind clones and remove synthetic documents. Do not send sensitive samples to an external analysis service.',
'Why avoid using extension alone?~File names are metadata. Compare actual file format with type recognition and confirm handling of unknown formats.|Does sandbox submission prove a block?~Check whether the chosen mode holds the transfer. A later verdict may require containment after delivery.|When would a negative DLP test be inconclusive?~If the channel was encrypted, oversized or unsupported, a silent result cannot validate the detector. Confirm visibility with a positive control.'),
unit('ratings','Diagnose DNS filtering versus web categorization',profiles,
'DNS filtering acts on name lookups seen by the policy. Web filtering acts on web requests with available hostname or URL visibility. Application Control may identify an application later than the initial TCP grant. Check FortiGuard contract, rating connectivity and cache state independently.',
'10.4.0.11 → corporate resolver 192.0.2.53 → upstream. Separate HTTPS policy to portal.example.test 198.51.100.55.',
'Isolated local zone worksheet\nportal.example.test A 198.51.100.55\nDNS rule 50 local domain block with log\nHTTPS rule 51 approved category monitor',
'show firewall policy 50\nshow firewall policy 51\nshow dnsfilter profile\nshow webfilter profile',
'Fresh lookup produces the configured DNS action on 50. No new HTTPS session should be attributed to that failed lookup.',
'One browser still accesses the portal. Resolver log has no query for its address and client cache TTL is 180.',
'A cached response is plausible. Compare client resolver selection, cache expiry and existing connections before changing category policy.',
'Use a local synthetic DNS entry. Record one cold lookup and one warm lookup. Wait for expiry and repeat with a fresh browser session.|Review the explicitly configured rating-error action on paper. Explain the business impact of fail-open and fail-closed for this site.',
'Restore the test profile and local record. Avoid clearing shared caches. Recheck a permitted destination.',
'How can botnet-domain logs aid triage?~Correlate the client, resolver and time with endpoint telemetry. A shared resolver address alone does not identify a compromised host.|Why could two paths get different URL verdicts?~One may expose a full decrypted path and another only a hostname. Compare profile, version and lookup reachability.|What breaks if the rating service times out?~Behavior depends on the configured error policy. Alert on lookup health separately from ordinary category denies.'),
unit('ips','Resolve a signature regression with bounded exceptions',profiles,
'In flow inspection the engine evaluates traffic as it passes. Proxy inspection can reconstruct supported transactions. Changing modes alters resource use and available profile options. Check exact hardware support before comparing behavior.',
'QA client 10.4.2.5 → policy 71 → internal API 192.0.2.71. The API owner supplies a harmless regression request.',
'Simulated timeline\n10:00 database R1 policy 71 success\n10:10 database R2 policy 71 IPS event sample-17 block\n10:11 normal status request success',
'show firewall policy 71\nshow ips sensor\ndiagnose autoupdate versions',
'Identify the exact signature event and version, match its timestamp to the blocked transaction and preserve protection for other destinations.',
'Order submission fails while a basic status request passes and policy logs indicate accept.',
'The forwarding decision preceded content inspection. Compare request type and application logs with the security event before claiming a false positive.',
'In an isolated replica compare the approved request and a harmless control. Review endpoint version with its owner.|Draft a narrow exception only after security approval. Record expiry, monitoring, vendor case and an independent negative test.',
'Restore the original sensor after validating a corrected definition. Never remove the entire IPS profile as the initial test.',
'What evidence belongs in a support case?~Include sensor settings, redacted event, reproducible benign request, engine and database versions and affected builds.|Why separate AV and IPS licensing checks?~A policy reference does not prove current updates for either service. Verify each entitlement and last successful update on each node.|How should a temporary exception expire?~Assign an owner and automatic review deadline. Retest against updated definitions on a clone and remove the exception with evidence.'),
unit('spa','Trace FortiSASE private access and stale endpoint posture','https://docs.fortinet.com/document/fortisase/latest/concept-guide/890870/spa',
'Security service edge combines delivered controls such as secure web gateway and SaaS governance. CASB decisions concern cloud applications and actions. Private ZTNA can use a FortiGate access proxy for specific TCP services. A valid user identity does not assert endpoint compliance.',
'FortiClient → identity provider and posture service → access proxy 192.0.2.5 → private ERP 10.60.1.20:443.',
'Decision matrix · licensed tenant or worksheet\nFinance + managed + ERP → permit\nFinance + unknown → reject\nOther + managed → reject\nFinance + managed + SSH → reject',
'Compare identity assertion time, device ID, certificate validity, EMS tag age, proxy decision and backend connection log.',
'Only the first case reaches the backend. A rejected request creates no new ERP connection.',
'Identity succeeds but proxy denies. Simulated evidence shows compliant at 09:00, connector last success 08:15, tag absent.',
'The enforcement point has stale posture. Compare device identity and synchronization timestamps before reassigning group membership.',
'Map identity, posture and server checks separately. Review FortiClient, EMS and tenant subscriptions.|Repeat the matrix with expired posture and an unavailable backend. Distinguish access denial from a downstream application error.',
'Remove test entitlement and revoke temporary test sessions. Keep unknown devices denied during connector recovery.',
'Why retain a VPN during a ZTNA pilot?~Inventory protocol and dependency coverage first. Some applications need broader connectivity until a supported specific path is validated.|Which evidence distinguishes SWG and private access?~A public browsing decision records URL and web policy. For private access correlate proxy authorization with a private backend session.|How do you test revocation?~Remove a test entitlement and time new and established session behavior separately. Agree on a maximum exposure interval.',
{design:'Design access for finance staff and an external contractor with unmanaged endpoints. Specify fallback, ownership of posture and a revocation test.'}),
unit('azure','Restore symmetric Azure transit during HA movement','https://docs.fortinet.com/document/fortigate-public-cloud/7.6.0/azure-administration-guide/983245/ha-for-fortigate-vm-on-azure',
'In the active-passive dual load balancer pattern unicast FGCP coordinates peers. Cloud health probes, security groups, forwarding settings and effective routes still decide delivery. A guest election alone cannot move all paths.',
'Spoke A 10.20.1.0/24 → internal LB 10.0.1.10 → FortiGate-VM pair → spoke B 10.30.1.0/24.',
'User-defined route worksheet\nA destination 10.30.1.0/24 → virtual appliance 10.0.1.10\nB destination 10.20.1.0/24 → virtual appliance 10.0.1.10',
'get system ha status\nget router info routing-table details 10.30.1.5',
'Both effective routes point to the supported internal frontend and the active peer sees both directions. Measure probe convergence separately.',
'After failover A reaches B, replies go to old NIC 10.0.1.4. Both nodes agree on primary.',
'A more specific return UDR pins the old NIC. Inspect effective routes for the actual destination before tuning heartbeat timers.',
'Draw both effective routes and inspect probe eligibility, NSGs and IP forwarding. Model B with a stale /32.|Correct only the shadowing route in the worksheet. Compare a new transaction and a preexisting connection across role movement.',
'Restore exported route associations and backend membership if the synthetic transaction fails. Remove unused cloud resources after testing.',
'Why avoid copying an on-premises floating MAC design?~Cloud delivery follows provider forwarding constructs. Verify a supported load balancer or route-update pattern for the chosen image.|What does a successful health probe omit?~It says nothing about a particular spoke return route or application policy. Test the service from both subnets.|How do I separate provider and guest evidence?~Place effective NIC routes and probe history beside guest routing and session observations on a common UTC timeline.'),
unit('aws','Trace a GWLB inspection chain across availability zones','https://docs.fortinet.com/document/fortigate/6.4.0/new-features/253599/geneve-support-for-aws-gateway-load-balancer-6-4-4',
'Gateway Load Balancer uses GENEVE to deliver traffic to appliances. Track outer delivery separately from inner application addresses. The feature reference documents introduction in 6.4.4. Revalidate the chosen 7.6 AMI and topology against current deployment guidance.',
'10.11.0.7 → Transit Gateway → inspection VPC endpoint → GWLB → FortiGate target → GWLB → destination 10.22.0.9.',
'Simulated route audit\nspoke A association → inspection attachment\nspoke B association → direct A propagation\ninspection table → both spokes',
'Compare both TGW route-table associations and return propagation, appliance mode on inspection attachment, zonal endpoint routes and target health.',
'Both directions traverse inspection before delivery, and the same stateful target observes request and reply for the test flow.',
'Forward session shows original bytes only. Return table selects a direct 10.11.0.0/16 route.',
'The reverse association bypasses inspection. Affinity features cannot repair a route that never enters the inspection VPC.',
'Annotate each hop with the table consulted. Compare endpoint and target metrics for the same interval.|Change B association on paper and prove that the post-inspection table delivers without looping. Model a failed target and a new connection.',
'Restore the previous audited association if a loop appears. Keep affected workloads isolated until inspection is proven.',
'Why keep a separate delivery table?~A second lookup after inspection must reach the spoke directly. Reusing the diversion route there can loop.|Does a healthy target prove traffic symmetry?~No. Compare flow evidence for both directions and validate inspection attachment settings and routes.|What belongs in the cloud sizing test?~Measure packet size, encapsulation overhead, NIC limits, session setup rate and target loss under the intended licensing model.')
])
addCases('fortinet','Automation and control evidence',[
unit('delta','Detect reordered policies in sanitized exports','https://docs.fortinet.com/document/fortigate/7.4.10/administration-guide/399023/rest-api-administrator',
'Read a complete policy sequence with a restricted API administrator. Validate TLS, VDOM, pagination and success before comparison. Never sort rules by ID. This offline script consumes only synthetic ordered summaries, without tokens or network access.',
'Before and after JSON arrays → local Python 3.11+ → change review. Policy 9 protects 192.0.2.90 ahead of shared permit 2.',
`import json, sys

def index(rows):
    if not isinstance(rows, list) or not rows:
        raise ValueError("missing inventory")
    result = {}
    for row in rows:
        key = row["policyid"]
        if type(key) is not int or key <= 0 or key in result:
            raise ValueError("ambiguous policy ID")
        result[key] = row
    return result

def compare(before, after):
    a, b = index(before), index(after)
    return dict(order=list(a) != list(b),
                added=sorted(b.keys()-a.keys()),
                removed=sorted(a.keys()-b.keys()),
                changed=sorted(i for i in a.keys() & b.keys() if a[i] != b[i]))

if __name__ == "__main__":
    if len(sys.argv) == 1:
        a = [{"policyid":9,"action":"deny"},{"policyid":2,"action":"accept"}]
        b = a[::-1]
    elif len(sys.argv) == 3:
        with open(sys.argv[1], encoding="utf8") as x, open(sys.argv[2], encoding="utf8") as y:
            a, b = json.load(x), json.load(y)
    else:
        sys.exit("provide two synthetic arrays or no arguments")
    report = compare(a,b)
    print(json.dumps(report))
    sys.exit(1 if any(report.values()) else 0)`,
'python policy_delta.py\npython policy_delta.py before.json after.json',
'Default exit 1 with order true and empty change lists. Identical nonempty inputs exit 0. Treat any error as a closed gate.',
'Git shows the same two IDs and bodies. An unauthorized lab connection now succeeds.',
'A set comparison hides precedence changes. Inspect the first matching rule for the same interfaces and source. Expansion of referenced groups requires a separate snapshot.',
'Download and invoke without arguments. Compare two identical arrays, then reverse one, change an action and finally introduce a duplicate.|Keep only redacted reports in Git. Require independent review before accepting a new baseline.',
'Discard temporary inputs. Restore the approved ordering on an isolated clone and retest both transactions.',
'How should the collector handle 429 responses?~Honor Retry-After with a bounded delay and jitter for reads. Discard incomplete snapshots if the revision changes.|Why separate backup from inventory?~A policy list omits dependencies and secrets. Keep encrypted full backups outside Git and prove restoration against the matching build.|How would you avoid leaking an API token?~Use a scoped read profile, trusted runner source and secret injection into the authorization header. Suppress request dumps and rotate credentials.',
{file:'policy_delta.py',kind:'Executable offline · Python 3.11+'}),
unit('facts','Read address inventory with an explicit Ansible gate','https://docs.ansible.com/projects/ansible/latest/collections/fortinet/fortios/fortios_configuration_fact_module.html',
'Use the Fortinet collection with a dedicated lab inventory. Pin tested collection and HTTPAPI dependencies in the runner. This example refuses collection unless a separate flag and a token are present.',
'Disposable controller → lab_fgt group → root VDOM at 192.0.2.1 using a trusted lab certificate.',
`---
- name: Review lab objects
  hosts: lab_fgt
  gather_facts: false
  connection: ansible.netcommon.httpapi
  vars:
    ansible_network_os: fortinet.fortios.fortios
    ansible_httpapi_use_ssl: true
    ansible_httpapi_validate_certs: true
    ansible_httpapi_port: 443
  tasks:
    - name: Read only from explicitly enabled lab
      when:
        - lookup('env', 'FG_LAB') == 'yes'
        - lookup('env', 'FG_TOKEN') | length > 0
      no_log: true
      fortinet.fortios.fortios_configuration_fact:
        vdom: root
        access_token: "{{ lookup('env', 'FG_TOKEN') }}"
        selector: firewall_address
      register: objects
    - name: Report only the count
      when: objects is not skipped
      ansible.builtin.debug:
        msg: "{{ objects.meta.results | length }} objects"`,
'ansible-playbook -i lab.ini objects.yml --syntax-check',
'With dependencies present the play parses. With FG_LAB unset the read and count are skipped. A skipped task supplies no inventory evidence.',
'CI reports success yet there is no count. Simulated recap shows skipped=2.',
'The lab guard prevented execution. Inspect task status and inventory targeting without printing credentials.',
'Prepare a disposable group and check syntax. Leave the environment unset. Predict both skipped tasks.|Review a synthetic count of 12 against an expected 14. Check VDOM and permission scope before inferring deletion.',
'Remove the disposable inventory and expire any test token. Retain the redacted count only.',
'Why disable gather_facts?~This is an appliance HTTPAPI connection. Ordinary host discovery is unnecessary and can fail before the guarded task.|What if the certificate is untrusted?~Correct the controller trust chain and hostname. Disabling validation undermines token confidentiality.|What proves idempotency for a future writer?~Run twice against a disposable known baseline and require an empty second diff, including stable object mappings.',
{file:'objects.yml',kind:'Ansible · syntax check or licensed lab only'}),
unit('hcl','Review Terraform address ownership before adoption','https://registry.terraform.io/providers/fortinetdev/fortios/latest/docs/resources/fortios_firewall_address',
'Decide which system owns the object. An independent provider and FortiManager installing the same object can alternate values forever. Pin the reviewed provider through constraints and a committed lock file before operational use.',
'Isolated working directory → provider schema → proposed root address 192.0.2.64/26. No backend or device credentials required for format review.',
`terraform {
  required_providers {
    fortios = {
      source = "fortinetdev/fortios"
    }
  }
}

resource "fortios_firewall_address" "training" {
  name   = "LAB-NET"
  type   = "ipmask"
  subnet = "192.0.2.64 255.255.255.192"
}`,
'terraform fmt -check\nterraform init -backend=false\nterraform validate',
'Format and schema checks are independent of device acceptance. Initialization needs a trusted provider mirror or registry access.',
'Simulated plan proposes creation despite LAB-NET already existing in the manager package.',
'State lacks a binding. Resolve authoritative ownership, VDOM and supported import identity before any write. Matching names alone cannot prove equivalence.',
'Review the isolated file with fmt. Inspect the provider source and lock checksums before validation.|On paper compare desired /26 against a managed /25. Calculate the excluded half and identify consumers. Reject a replacement until ownership is resolved.',
'Do not apply or destroy. Preserve real state separately. Remove only the disposable working copy after review.',
'Why is validate insufficient?~It can catch schema defects but cannot prove object availability or effective policy reachability. Compare a reviewed plan to current authority.|What does a narrower prefix change?~Moving from 192.0.2.0/25 to .64/26 excludes .0 through .63. A deny object can become less restrictive.|How should state be protected?~Limit access, encrypt and lock state and exclude plans containing private values from public CI logs.',
{file:'training.tf',kind:'Terraform · static review only'}),
unit('fabric','Contain duplicate Security Fabric actions',guide+'7.6.4/cli-reference/225348970/config-automation-setting',
'A Fabric trust relationship lets devices share context. Distinguish shared settings from local event execution. A security rating finding is a lead to validate against business requirements before changing production.',
'Root 192.0.2.1 ↔ authorized downstream .2 → notification collector .12. No remediation actions in this rehearsal.',
'Simulated notification ledger\n10:00:01 D2 link-down E14 → local mail\n10:00:02 D2 link-down E14 → central ticket\n10:00:03 D2 link-down E14 → retry ticket',
'show automation setting\nshow system automation-stitch',
'One owned ticket per device and event ID. A separate device with the same event number still opens a distinct record.',
'Operators see three messages for one flap. Only one original device event exists.',
'Compare downstream and central triggers plus delivery retries. Matching time alone is insufficient to identify duplicates.',
'Review authorized serials and synchronization settings. Draw each trigger and destination.|Replay the ledger on paper with a bounded deduplication window. Introduce another serial and prove the alert survives.',
'Disable test notifications and restore prior ownership. Reconcile all events before closing the incident.',
'Why inspect fabric-sync before a local edit?~Synchronized settings can affect other members. Check authoritative scope and preview downstream impact.|Can an improved security rating prove availability?~No. Repeat service, denial and management tests because a hardening change can remove a required dependency.|What is a safe response to lost ticket acknowledgments?~Query by stable event identifier before retrying. Bound retries and retain a manual queue for unresolved deliveries.')
])
})()
