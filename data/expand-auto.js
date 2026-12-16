// The same Python fragments are executed by python-test.cjs without network access.
{
 const exercise=(id,title,mod,why,flow,config,expected,fault,diagnose,lab,rollback,qa)=>({
   id,title,platform:'Python 3.11+ · standard library · offline fixtures',
   source:'https://docs.python.org/3/library/'+mod+'.html',why,flow,config,expected,
   verify:'python3 '+id+'.py',fault,diagnose,
   lab:'Save the first block as '+id+'.py. Run with Python 3. '+lab,rollback,qa
 })
 window.addCases('automation','Pre-change and post-change validation',[
 exercise('ipam-boundaries','Catch overlapping IPAM allocations without blocking VRF reuse','ipaddress',
 'Global uniqueness is the wrong invariant in a segmented estate. A prefix is ambiguous when two peer allocations claim intersecting space within one routing context. Compare allocations of the same role so an aggregate does not conflict with its intended children.',
 'IPAM export → normalize network and VRF → compare within address family → reject the proposed change before rendering.',
 `from ipaddress import ip_network
from itertools import combinations
rows = [('OT','10.0.0.0/23'), ('IT','10.0.1.0/24'),
        ('OT','10.0.1.128/25')]
nets = [(vrf, ip_network(raw, strict=True)) for vrf,raw in rows]
for (a,x),(b,y) in combinations(nets, 2):
    if a == b and x.version == y.version and x.overlaps(y):
        print('CONFLICT', a, x, y)`,
 'CONFLICT OT 10.0.0.0/23 10.0.1.128/25',
 'A new production line gets a subnet already covered by another allocation. Exact string comparison passes.',
 'Compare network and broadcast boundaries. The /23 includes the entire next /24. Check which VRF imports the routes and whether NAT changes the visible addressing before offering renumbering.',
 'Move the OT /25 to 10.0.2.0/25 and expect no conflicts. Supply 10.0.2.7/25 next and explain the strict parsing failure. Convert the finding into a nonzero CI exit.',
 'Reject the proposed allocation before devices change. If already deployed, suspend advertisement under change control and restore the previous IPAM reservation and route together.',
 [['Why allow the IT overlap?','Separate VRFs have independent lookups. The check assumes no shared services import. Revalidate effective imports at every leak point.'],['How would you scale the pairwise comparison?','Partition by VRF and family, sort intervals by start and track the furthest end. Preserve the owner of that end to report a useful first collision.']]),
 exercise('route-gate','Prove the selected next hop for critical destinations','ipaddress',
 'Counting routes misses a dangerous change when a more specific prefix silently attracts traffic. Validate critical application addresses against the installed best routes within one forwarding table.',
 'Application inventory → selected FIB prefixes → longest matching network → allowed exit for this site.',
 `from ipaddress import ip_address, ip_network
fib = {'0.0.0.0/0':'wan', '10.8.0.0/16':'inspect',
       '10.8.4.0/24':'backup'}
for host in ('10.8.4.9','10.8.5.9'):
    candidates = [ip_network(n) for n in fib if ip_address(host) in ip_network(n)]
    winner = max(candidates, key=lambda n:n.prefixlen, default=None)
    print(host, fib.get(str(winner),'NO_ROUTE'))`,
 '10.8.4.9 backup\n10.8.5.9 inspect',
 'A firewall loses visibility for one API after branch failover even though the summary route is stable.',
 'Confirm the specific route in the correct VRF, identify its origin and inspect the return direction. This fixture assumes one installed next hop per prefix. ECMP requires checking the entire next-hop set.',
 'Remove the /24 and rerun. Then remove all entries to exercise NO_ROUTE. Extend the test with a list of exits authorized per application.',
 'Stop the rollout on an unexpected exit. Restore the prior route policy and verify new sessions at the inspection point.',
 [['Why ignore administrative distance here?','These are already installed prefixes. Distance helps select sources for the same prefix before this lookup. A preferred /16 cannot defeat an installed matching /24.'],['Could the real packet still use another path?','Yes. Policy routing, another VRF or encapsulation could change the lookup. Compare the probe ingress and forwarding context with the fixture.']]),
 exercise('policy-diff','Detect policy shadowing in an ordered configuration diff','difflib',
 'Treating every configuration as a set discards rule order. A permit and deny can both remain present while an application loses access. Preserve sequence and discard only known nonsemantic fields.',
 'Approved ordered ACL → proposed ordered ACL → diff with context → reachability review → release gate.',
 `from difflib import unified_diff
before = ['allow payroll tcp/443','deny all']
after = before[::-1]
print('\\n'.join(unified_diff(before, after, 'approved', 'proposal', lineterm='')))
assert set(before) == set(after)`,
 '--- approved\n+++ proposal\n@@ -1,2 +1,2 @@\n+deny all\n allow payroll tcp/443\n-deny all',
 'Compliance reports no changes yet the first matching rule now drops payroll.',
 'Compare the running sequence with the rendered artifact. Resolve groups, inspect the first matching rule and correlate its counters with a fresh application probe. A text diff flags risk but cannot establish full policy equivalence.',
 'Add a narrower monitoring exception before the deny. Predict both the authorized and denied flow. Then sort both inputs to reproduce a false clean result.',
 'Retain the ordered backup and restore through the normal approval process. Verify a negative probe as well as payroll access.',
 [['When is sorting safe in network automation?','Only for explicitly unordered structures such as a set of unique inventory labels. Rule order, preference lists and repeated terms require schema-aware treatment.'],['Would you auto-approve whitespace changes?','Only after parsing with the target grammar. Whitespace can be data in descriptions, banners or quoted strings. Retain the raw diff for review.']]),
 exercise('site-batches','Build failure-domain-aware deployment waves','graphlib',
 'Dependency ordering alone allows two redundant peers to reboot together. Express both technical prerequisites and explicit change sequencing. Require evidence between waves so readiness never means mere job completion.',
 'Backup gate → first distribution peer → validation milestone → second peer. An independent lab site may proceed alongside the first peer.',
 `from graphlib import TopologicalSorter
graph = {'backup':(), 'A':('backup',), 'health':('A',),
         'B':('health',), 'pilot':('backup',)}
ts = TopologicalSorter(graph)
ts.prepare()
while ts.is_active():
    wave = sorted(ts.get_ready())
    print(*wave)
    ts.done(*wave)  # Simulation only`,
 'backup\nA pilot\nhealth\nB',
 'A maintenance scheduler marked both distribution switches ready after a shared backup task.',
 'Inspect dependency edges and peer membership. A common predecessor permits concurrency. Add an explicit validation node and require independent uplink, gateway and application evidence before acknowledging it.',
 'Set B to depend only on backup and observe the unsafe grouping. Then create a cycle by making A depend on B. Explain why graph validation must run before the first deployment.',
 'On a failed check freeze subsequent waves, recover the changed peer over an independent channel and repeat the baseline probes. Restart from verified state.',
 [['How do you prevent a stale success from releasing the next wave?','Bind evidence to the change ID, peer identity, artifact digest and observation time. Invalidate success after any intervening deployment.'],['Why can two independent sites still collide?','They may share a WAN headend, controller or operations team. Model shared bottlenecks and enforce concurrency limits separately from dependencies.']]),
 exercise('collector-failures','Make partial inventory failures visible','concurrent.futures',
 'A successful batch job can silently drop unreachable switches from the inventory. Preserve the expected device set and distinguish a failed collection from a verified removal.',
 'Snapshot of intended hosts → bounded worker pool → per-device outcome → completeness gate → publish or retain last known good.',
 `from concurrent.futures import ThreadPoolExecutor, as_completed
def collect(host):
    if host == 'sw2':
        raise TimeoutError(host)
    return 'OK'
out = {}
with ThreadPoolExecutor(max_workers=2) as pool:
    jobs = {pool.submit(collect,h):h for h in ('sw1','sw2','sw3')}
    for job in as_completed(jobs):
        try:
            out[jobs[job]] = job.result()
        except TimeoutError:
            out[jobs[job]] = 'STALE'
for key in sorted(out):
    print(key,out[key])`,
 'sw1 OK\nsw2 STALE\nsw3 OK',
 'The topology map shows a missing switch after one management timeout.',
 'Compare expected IDs, submitted jobs and terminal outcomes. Differentiate transport timeout, parsing failure and an authoritative decommission. Store collection timestamp separately from the last successful observation.',
 'Make sw3 fail too. Compute fresh coverage and refuse publication below your documented threshold. Simulate an unexpected ValueError and verify it is not misclassified as reachability loss.',
 'Keep the earlier snapshot with explicit stale flags. Retry only failed reads with bounded backoff and per-site limits.',
 [['Will a future timeout stop the underlying SSH operation?','A caller can stop waiting while a worker remains blocked. Set connection and read deadlines in the transport and close each session in a finally block.'],['How do you choose worker count across 48 sites?','Measure latency, management-plane limits and AAA capacity. Start with small site and global budgets, observe throttle events and reduce concurrency when failures correlate.']]),
 exercise('netconf-errors','Parse NETCONF failures by namespace and error path','xml.etree.elementtree',
 'An RPC reply can contain several errors. A naive unqualified XML search returns no matches under a default namespace, creating a false success during staged changes.',
 'Trusted test reply → correlate message-id → find rpc-error elements → separate warning from error → inspect path before deciding on recovery.',
 `from xml.etree import ElementTree as ET
ns = '{urn:ietf:params:xml:ns:netconf:base:1.0}'
reply = ET.fromstring("""<rpc-reply xmlns="urn:ietf:params:xml:ns:netconf:base:1.0" message-id="7">
<rpc-error><error-type>application</error-type>
<error-tag>invalid-value</error-tag><error-severity>error</error-severity>
<error-path>/interfaces</error-path></rpc-error></rpc-reply>""")
for err in reply.findall(ns+'rpc-error'):
    print(reply.get('message-id'),*(err.findtext(ns+k,'?') for k in
        ('error-severity','error-tag','error-path')))`,
 '7 error invalid-value /interfaces',
 'A pipeline declares success while the requested interface change never appears.',
 'Check the raw trusted fixture, qualified element names, session and message ID. Require the operation-specific success element and read back intended state. An error may follow earlier successful edits depending on error handling.',
 'Remove the namespace from the search and observe empty output. Restore it and duplicate the error with a different tag. Extend the parser to reject unexpected IDs and unknown reply shapes.',
 'Stop before commit. Inspect candidate differences and ownership before discarding anything. For a direct edit compare running state against the snapshot and plan compensating changes.',
 [['Why avoid searching for the string ok?','It may occur in payload text or an unrelated response. Validate the qualified reply and expected child for the matching RPC.'],['How should production parsers handle untrusted XML?','Use the supported client library with hardened XML parsing, bounded input and authenticated transport. This small parser only handles a controlled fixture.']])
 ])
}
