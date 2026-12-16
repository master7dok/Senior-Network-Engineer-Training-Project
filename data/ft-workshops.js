(()=>{
 const vendor=LEARNING_HUB.vendors.find(v=>v.id==='fortinet')
 const topics=vendor.categories.flatMap(c=>c.subcategories.flatMap(s=>s.topics))
 const find=id=>topics.find(t=>t.id===id)
 const refs=[
  "https://community.fortinet.com/fortimanager-27/technical-tip-how-to-monitor-a-task-via-the-fortimanager-api-221152",
  "https://community.fortinet.com/fortianalyzer-6/technical-tip-api-calls-to-search-logs-from-analytics-database-logview-in-fortianalyzer-188625",
  "https://docs.fortinet.com/document/fortigate/7.6.4/administration-guide/702257/configuration-backups-and-reset",
  "https://docs.fortinet.com/document/fortigate/7.6.4/administration-guide/567758/aggregation-and-redundancy",
  "https://docs.fortinet.com/document/fortigate/7.4.0/administration-guide/457149/snmp-v3-users",
  "https://docs.fortinet.com/document/fortigate/7.6.4/administration-guide/313152/out-of-band-management-with-reserved-management-interfaces",
  "https://docs.fortinet.com/document/fortigate/7.6.6/administration-guide/929997/ssl-ssh-inspection"
]
 function exercise(id,index,title,platform,code,steps,file){
   const t=find(id)
   t.references.push({url:refs[index],label:title+' · '+platform})
   t.cliConfigs.push({title,platform,code,file})
   t.labExercise.steps.splice(-1,0,...steps)
 }
 exercise('ftc-preview',0,'FortiManager JSON-RPC · reconcile per-device outcomes','Offline Python 3.11+ · normalized task snapshot',`# No network or credentials. One normalized terminal row per device.
def decide(task, targets):
    if not targets or task.get("state") != "done":
        return "HOLD"
    rows = task.get("devices", [])
    if len(rows) != len(targets) or {r["name"] for r in rows} != targets:
        return "SCOPE"
    for r in rows:
        if r.get("state") != "done" or r.get("err") != 0:
            return "RECONCILE"
    return "VERIFY"

targets = {"BR01", "BR02"}
task = {"state":"done", "devices":[
    {"name":"BR01", "state":"done", "err":0},
    {"name":"BR02", "state":"done", "err":1}]}
print(decide(task, targets))
task["devices"][1]["err"] = 0
print(decide(task, targets))
task["devices"].pop()
print(decide(task, targets))`,[
 'Offline extension · Run python task_gate.py. A successful JSON-RPC read of /task/task/222 confirms a query. Inspect task state plus individual results. Normalize history and copy phases into one reviewed outcome per target before using this teaching function.',
 'Expect RECONCILE, VERIFY, SCOPE. Simulate an interrupted poll by changing the outer state. Require HOLD and bound read retries. Never resubmit the original install because a poll timed out. Compare the installed revision and service checks before releasing the next wave.',
 'Delete the scratch script or restore the original fixture. Never include a live session in a saved response.'
 ],'task_gate.py')
 exercise('ftc-soc',1,'FortiAnalyzer API · validate a log-search result set','Offline Python 3.11+ · normalized Log View pages',`# Synthetic stable export with unique lab event keys.
def report(tid, total, pages):
    events = set()
    for task, offset, batch in pages:
        if task != tid or offset != len(events) or not batch:
            return "INCOMPLETE"
        for key in batch:
            if key in events:
                return "DUPLICATE"
            events.add(key)
    return "COMPLETE" if len(events) == total else "INCOMPLETE"

a = (31, 0, ["a", "b"])
print(report(31, 3, [a, (31, 2, ["c"])]))
print(report(31, 3, [a, (32, 2, ["c"])]))
print(report(31, 3, [a, (31, 2, ["b"])]))`,[
 'Offline extension · Fix the ADOM, UTC window and log type. In the documented API sequence a search creates a task ID. Poll with a deadline, then read /logview/adom/root/logsearch/31 with a limit and offset. Check response fields against the deployed analyzer version.',
 'Run python log_pages.py. Expect COMPLETE, INCOMPLETE, DUPLICATE. Try returning an empty final page. Investigate truncation before concluding a deny is absent. Use composite keys proven unique for the exported dataset. A session ID alone can repeat.',
 'Close any authorized test search according to the product guide and discard working data. This fixture creates no remote task.'
 ],'log_pages.py')
 exercise('ft-upgrade',2,'Backup automation · gate an encrypted recovery artifact','FortiOS 7.6.4 · offline Python 3.11+',`import hashlib
import hmac
from pathlib import Path
from tempfile import TemporaryDirectory

def gate(path, trusted_digest, expected_build, actual_build):
    if expected_build != actual_build or path.stat().st_size == 0:
        return "HOLD"
    with path.open("rb") as src:
        actual = hashlib.file_digest(src, "sha256").hexdigest()
    return "RESTORE TEST" if hmac.compare_digest(actual, trusted_digest) else "HOLD"

with TemporaryDirectory() as directory:
    path = Path(directory) / "mock.bin"
    sample = b"synthetic bytes only"
    path.write_bytes(sample)
    reference = hashlib.sha256(sample).hexdigest()
    print(gate(path, reference, "A", "A"))
    print(gate(path, reference, "B", "A"))
    path.write_bytes(sample[:4])
    print(gate(path, reference, "A", "A"))`,[
 'Recovery extension · In the isolated GUI use Configuration > Backup, confirm global versus VDOM scope and enable encryption. Store recovery credentials separately. For scheduled exports use an approved protected destination and monitor arrival, age, size and model/build metadata. Keep a separately authenticated digest.',
 'Run python restore_gate.py on synthetic files. Expect RESTORE TEST then two HOLD results. A digest cannot establish decryptability or authenticity if the attacker controls both files.',
 'Only on a matching disposable spare with a console, rehearse a documented restore. Expect interruption. Compare administrative access, dependent objects, routes and prohibited traffic with the original. Remove temporary copies under the retention policy. The Python fixture cleans its own directory.'
 ],'restore_gate.py')
 exercise('ft-relay',3,'Build a tagged aggregate and prove member failure','FortiOS 7.6.4 · licensed spare with unused ports',`config system interface
 edit "LAB-LAG"
  set vdom "root"
  set type aggregate
  set member "port4" "port5"
  set lacp-mode active
 next
 edit "LAB-121"
  set vdom "root"
  set interface "LAB-LAG"
  set vlanid 121
  set ip 10.12.1.1 255.255.255.0
  set allowaccess ping
 next
end
diagnose netlink aggregate name LAB-LAG`,[
 'Aggregate extension · Confirm free physical members with no switch, DHCP or policy references. A hardware switch bridges within supported silicon, a software switch bridges through software and a loopback is a logical address independent of a single cable. Do not remove active switch members for this lab.',
 'Connect both ports to one isolated LACP partner carrying tagged 121. From 10.12.1.5/24 ping .1. Verify both members collect and distribute. Disconnect one lab jumper, measure loss and reconnect. If the bundle stays up but the gateway fails, compare allowed VLANs on the logical port channel.',
 'Restore both links, then remove the child VLAN before its parent and restore the peer switch snapshot.'
 ])
 exercise('ft-clock',4,'SNMPv3 polling and notification proof','FortiOS 7.4.0 · private management segment',`System > SNMP → enable agent and add a v3 user
Manager 192.0.2.12 | authentication and privacy | unique vault secrets
Test port2 administrative access → include SNMP without removing existing services
Enable queries and select a harmless test notification
show system snmp user
show system interface port2`,[
 'Use an isolated manager and restrict the management path to that source. Agree on supported authentication and encryption algorithms at both ends. Treat configuration output as sensitive.',
 'Poll system uptime twice via the manager and check increasing values. On an unused monitored test port generate a link event. A successful UDP 161 request does not verify delivery of notifications to UDP 162. Compare receiver identity, sender route and event selection.',
 'Remove the test notification and user, restore the original access list and verify the management login.'
 ])
 exercise('ftw-election',5,'Observe a secondary independently of the cluster address','FortiOS 7.6.4 · isolated HA pair',`System > HA → reserve a free management port on the lab pair
Dedicated subnet 192.0.2.0/24 | management gateway 192.0.2.1
Member A 192.0.2.11 | member B 192.0.2.12
Use separate consoles to configure and verify the member-specific settings
get system ha status
show system ha`,[
 'Keep FortiManager on the supported cluster management address. Confirm the reserved interface is free of production references. Configure restricted access and test both member addresses from a dedicated jump host.',
 'Map serials to .11 and .12. During the planned isolated election observe role movement without assuming the reserved IP follows the primary. A missing secondary GUI warrants checking its own return gateway and interface settings.',
 'Restore original management paths from console, verify each member and only then release the reservation.'
 ])
 exercise('ft-tls',6,'Review SSH inspection separately from HTTPS','FortiOS 7.6.6 · supported inspection platform',`Security Profiles > SSL/SSH Inspection → clone a supported profile
Test source 10.1.1.9 → disposable SSH server 192.0.2.42 TCP/22
Policy A control → original inspection profile
Policy B phased test → reviewed SSH inspection settings
show firewall ssl-ssh-profile
show firewall policy`,[
 'Use synthetic accounts and a dedicated known-hosts file. Obtain the expected host fingerprint from the server console. Test one policy at a time with a new session and compare profile attachment, negotiated behavior and logs.',
 'Stop on any unexplained key change. Assess host identity verification and supported client algorithms with the security owner. HTTPS CA distribution alone cannot establish trust in an SSH host key.',
 'Restore the control policy and remove the test clone and temporary account. Preserve the trusted host inventory.'
 ])
 refs.push(...[
  "https://docs.fortinet.com/document/fortigate/7.6.4/cli-reference/857448677/config-system-ha",
  "https://docs.fortinet.com/document/fortigate/7.6.4/administration-guide/597174/community-lists",
  "https://docs.fortinet.com/document/fortigate/7.6.6/administration-guide/157796/configuring-vip-groups",
  "https://docs.fortinet.com/document/fortigate/7.6.0/parallel-path-processing-life-of-a-packet/364543/parallel-path-processing",
  "https://docs.fortinet.com/document/fortigate/7.6.4/cli-reference/314783845/config-system-zone",
  "https://docs.fortinet.com/document/fortigate/7.6.0/best-practices/133704/registration",
  "https://docs.fortinet.com/document/fortigate/7.6.7/fortios-release-notes/760203/introduction-and-supported-models"
])
 find('ft-upgrade').keyConcepts.push({term:'Dated selection example · October 2026 vendor table',detail:'FortiGate-60E was listed at 7.4.13, while 60F, Rugged-60F and 100F were listed at 7.6.8. Treat these as historical candidates. Recheck exact model, current PSIRT fixed builds, service lifecycle, compatibility and supported hops before choosing a target. A lab reference version here is never a deployment recommendation.'})
 exercise('ftw-cluster-mode',7,'Virtual clustering · capacity rehearsal','FortiOS 7.6.4 · supported multi-VDOM hardware',`Read-only checks on a prebuilt test pair
show system ha
get system ha status
Simulated ownership
Virtual cluster 1 · A primary · OFFICE 3.2 Gbps
Virtual cluster 2 · B primary · PLANT 1.6 Gbps
Each node tested at 5.0 Gbps with the same inspection mix`,[
 'Identify the vcluster-status setting and actual ownership in the supplied cluster. Trace one transaction per traffic VDOM. Never infer ownership solely from the global management role.',
 'On loss of either unit the survivor needs 4.8 Gbps, leaving 4% reserve. A requirement for 20% spare capacity requires 6 Gbps per survivor. Reject the design before any live failure rehearsal. No state was changed.'
 ])
 exercise('ft-r-bgp',8,'Separate route classification from export authorization','FortiOS 7.6.4 · unbound lab objects',`config router community-list
 edit "LAB-REGION"
  set type standard
  config rule
   edit 10
    set action permit
    set match "65200:34"
   next
  end
 next
end
config router route-map
 edit "LAB-REVIEW"
  config rule
   edit 10
    set action permit
    set match-community "LAB-REGION"
   next
  end
 next
end
show router community-list
show router route-map`,[
 'Compare three offers on paper. 203.0.113.0/24 via 65201 with 65200:34, the same prefix via 65202 with that tag, and a /25 via 65201 without it. The community test alone cannot distinguish the first two. Require exact prefix and expected AS path before accepting the first.',
 'Keep the illustration unbound. For redistribution, tag imports at the border and reject those origins on the return boundary. Withdraw the only contributing route in the worksheet and verify that a persistent discard route cannot conceal a dead summary. Delete the unused map before its community list.'
 ])
 exercise('ft-r-reflect',9,'Group publications and trace two translation boundaries','FortiOS 7.6.6 · policy NAT IPv4',`# Two pre-existing test TCP/443 VIPs on wan1
config firewall vipgrp
 edit "LAB-PORTALS"
  set interface "wan1"
  set member "LAB-WEB-A" "LAB-WEB-B"
 next
end
show firewall vipgrp
show firewall vip`,[
 'Independent topology · Test edge 203.0.113.40 and .41 forwards to 192.0.2.40 and .41 on the lab WAN. Map those VIPs to 10.1.1.40 and .41 respectively. Keep the upstream source unchanged. Review each real destination and interface before binding the group to a scoped HTTPS rule.',
 'Request both external names and compare the tuple at each edge. If .41 reaches the FortiGate but the server sees no SYN, verify second-stage membership before changing provider NAT. Verify another port is denied. Restore the original policy reference before removing the group and temporary mappings.'
 ])
 exercise('ft-r-order',10,'Packet decision diagrams · compare three routes through the same unit','FortiOS 7.6.0 · simplified first-packet paths',`Transit · profile-based policy NAT
10.1.0.5:50100 → source validation and session lookup → route to wan1
→ matching allow and security profiles → SNAT 192.0.2.2:allocated → upstream
Reply → matching reverse state → inverse translation → client

Inbound publication · policy NAT
198.51.100.8 → VIP 192.0.2.5:443 → DNAT 10.2.0.8:443
→ route to Apps → transit policy referencing VIP → permitted inspection path → server

Device administration
192.0.2.20 → own management IP → local service and local-in controls
→ administrator restrictions and authentication → GUI`,[
 'Mark the addresses used for routing and policy at each hop. A mapped address changes route selection before egress. In central NAT separate the DNAT entry from the firewall permit and review central SNAT independently.',
 'These are decision diagrams. They omit parallel hardware paths, session setup internals and content verdicts that require later packets. Contrast an established session with a new one and document the expected implicit denial when no transit rule matches. Discard the worksheet after recording the comparison.'
 ])
 exercise('ft-r-ipv6',11,'Merge interfaces without opening lateral traffic','FortiOS 7.6.4 · free routed interfaces only',`config system zone
 edit "LAB-CLIENTS"
  set interface "port6" "port7"
  set intrazone deny
 next
end
show system zone
show firewall policy`,[
 'Independent isolated topology · port6 2001:db8:6::1/64 and port7 2001:db8:7::1/64, hosts ::20 on each. Check the original policy references before grouping. Use unused interfaces and retain console access.',
 'Check local neighbor discovery with ip -6 neigh on each client. The peer LAN is routed. Verify that a new inter-member connection is denied without an explicit allow. Model a scoped exception for one TCP service and compare a second port. Revert test references before removing the zone.'
 ])
 exercise('ft-ratings',12,'Build a service entitlement manifest','FortiOS 7.6.0 · check exact contract',`System > FortiGuard → License Information
Record both serials, subscription, expiration UTC and update status
diagnose autoupdate versions
Simulated evidence · peer A current AV/IPS, peer B expired rating service`,[
 'Separate base routing, static address policies and local objects from subscription-backed signature updates, live URL and DNS rating, cloud analysis and OT content. Record the applicable SKU and support terms for each. Check EMS, FortiSASE and sandbox entitlements separately.',
 'Compare database timestamps to contract status. A current-looking cached signature does not establish a right to future updates. Verify both members independently and hold the cutover if a required service is missing. Do not disconnect registration or alter system time to simulate expiry.'
 ])
 exercise('ft-azure',13,'Preflight an image replacement against instance support','FortiOS 7.6.7 release notes · Azure',`Candidate A · existing F-series instance
Candidate B · replacement family pending marketplace verification
Required controls · private management, two data paths, HA heartbeat, logging`,[
 'FortiOS 7.6.7 release notes identify Azure F-series and Fs-series as unsupported from 7.6.1. Reject candidate A for this upgrade. Keep B pending until supported VM size, NIC limits, region, license and HA design are confirmed.',
 'Draft an isolated replacement, compare effective routes and probes, and retain the prior nodes until both a denied flow and a permitted transaction pass. Revert the test associations if either result differs.'
 ])
})()
