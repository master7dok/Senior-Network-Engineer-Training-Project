{
 const rows=[
 ['template-contract','Reject partial configuration before staging','string',
 'A missing input can silently produce a plausible-looking trunk. Strict substitution is the first gate, followed by domain checks and a target parser. This fixture uses Python Template to isolate binding errors without extra libraries.',
 'Approved site data → validate VLAN range → bind all variables → review IOS-style fragment → staging queue',
 `from string import Template
tpl = Template('interface $port\\n switchport access vlan $vlan')
for row in [dict(port='Gi1/0/4',vlan=41),dict(port='Gi1/0/5'),
            dict(port='Gi1/0/6',vlan=4095)]:
    try:
        if not 1 <= row['vlan'] <= 4094:
            raise ValueError('reserved')
        print(tpl.substitute(row))
    except (KeyError,ValueError) as err:
        print('HOLD',err)`,
 "interface Gi1/0/4\n switchport access vlan 41\nHOLD 'vlan'\nHOLD reserved",
 'One missing VLAN in a site manifest creates a partially rendered change set.',
 'Compare source types with the schema. Catch missing keys separately from invalid values. Validate allowed interface names against inventory and the site VLAN catalog. A value within the numeric range can still be prohibited.',
 'Remove port from the valid row. Test an unassigned but syntactically valid VLAN. Make the entire batch fail before returning any artifacts if one row fails.',
 'Quarantine the batch and retain the prior reviewed render. Regenerate all dependent snippets after correcting the source record.',
 ['Would you use safe_substitute to keep an overnight job running?','It may preserve an unresolved variable. Continue collecting errors if useful, but block deployment of any artifact with unresolved mandatory fields.'],
 ['What would change with Jinja2?','Use strict handling for undefined variables, test conditional branches and inspect whitespace-sensitive output. Neither engine knows the actual switch port mode.']],
 ['transaction-ledger','Record inventory changes as one transaction','sqlite3',
 'A site import that commits device rows before interface rows can publish incomplete topology. Wrap related writes in one local database transaction and preserve the previous revision when a constraint fails.',
 'Staged observations → uniqueness checks → transactional insert → commit snapshot → downstream publication',
 `import sqlite3
db = sqlite3.connect(':memory:')
db.execute('create table ports(device text, port text, unique(device,port))')
with db:
    db.execute('insert into ports values (?,?)', ('sw1','Gi1'))
try:
    with db:
        db.executemany('insert into ports values (?,?)',
                       [('sw1','Gi2'),('sw1','Gi1')])
except sqlite3.IntegrityError:
    print('ROLLED BACK')
print(db.execute('select * from ports').fetchall())
db.close()`,
 "ROLLED BACK\n[('sw1', 'Gi1')]",
 'An import adds a new interface and then encounters a duplicate on the same chassis. Readers see a partial revision.',
 'Identify transaction boundaries and whether the importer swallowed a constraint exception inside its commit context. Check whether events were published before the database acknowledged the transaction.',
 'Run the fault and verify Gi2 is absent. Replace the duplicate with Gi3. Compare results with a version committing each row independently.',
 'Abort publication, restore the last complete revision and reconcile subscribers that consumed partial events.',
 ['Can a database rollback reverse switch configuration?','No. Network device commits are external side effects. Keep a separate per-device operation ledger, use verification and execute a tested compensating change if needed.'],
 ['How would you model periodic rediscovery?','Include observation revision and stable device identity, then enforce uniqueness within the revision. Publish only validated revisions and expire old observations under a retention policy.']],
 ['bounded-retry','Unit-test a read retry without contacting devices','unittest.mock',
 'A transient timeout during a read can justify another attempt. Repeating every exception hides contract errors and amplifies shared incidents. A deterministic mock makes the attempt budget testable without sleeping.',
 'Collector → read attempt → classify transport failure → bounded retry → validated result or stale state',
 `from unittest.mock import Mock
def poll(read):
    for attempt in range(3):
        try:
            return read()
        except TimeoutError:
            if attempt == 2:
                return 'STALE'
for replies in [[TimeoutError(), 'UP'], [TimeoutError()]*3]:
    read = Mock(side_effect=replies)
    print(poll(read), read.call_count)`,
 'UP 2\nSTALE 3',
 'A nightly outage generates a burst of simultaneous reconnects against a shared controller.',
 'Multiply worker count by retry budget and compare with API quotas. Distinguish auth failures, schema failures and timeouts. The fixture omits delay intentionally. Real clients need a bounded deadline, jitter and service-specific retry guidance.',
 'Add a ValueError and verify it propagates immediately. Add a mock delay callback and assert it is called only between retryable attempts. Compare worst-case wait with the polling interval.',
 'Reduce worker concurrency, disable repeated retries during the outage and retain the last successful observation with a stale marker.',
 ['Why is retrying a change different from retrying a read?','A lost acknowledgement may follow a committed change. Query effective state and correlate operation IDs before deciding to retry.'],
 ['Can three attempts exceed a 30-second budget?','Yes. Three 15-second read timeouts already exceed it, before backoff. Allocate time from a common monotonic deadline.']],
 ['session-cleanup','Release device sessions after parser failure','contextlib',
 'An inventory worker that leaks connections after parser exceptions can exhaust terminal lines. Model connection ownership separately from the work done inside the session.',
 'Connect → collect raw output → parse → close in finally → report outcome',
 `from contextlib import contextmanager
@contextmanager
def session(device):
    print('OPEN',device)
    try:
        yield device
    finally:
        print('CLOSE',device)
try:
    with session('sw1') as host:
        raise ValueError('unexpected header')
except ValueError as exc:
    print('ERROR',exc)`,
 'OPEN sw1\nCLOSE sw1\nERROR unexpected header',
 'New collectors cannot establish sessions after a command-output format change.',
 'Check active sessions and idle times against exception timestamps. Establish whether the transport was opened before the parser failed and whether cleanup ran for every exit path. Do not treat longer session timeouts as a fix.',
 'Replace the failure with success and compare the close event. Nest two sessions and verify reverse release order. Design an adapter using the documented disconnect method of your lab client.',
 'Pause the leaking job, close owned sessions through their supported client lifecycle and confirm capacity recovers before resuming the canary.',
 ['What if cleanup itself raises an exception?','Retain the original error context and log cleanup failure separately. A failed close can mask the parser fault. Inspect both before classifying the run.'],
 ['Does finally guarantee cleanup after a host crash?','No. Pair client cleanup with server-side idle limits, bounded pools and an independent management route.']],
 ['change-state','Distinguish unknown commit state from verification failure','enum',
 'A network job can fail before submission, after submission but before acknowledgement, or after successful deployment. Treating every outcome as failed encourages unsafe replay.',
 'Staged → submitted → unknown or applied → verified or recovery review. Unknown requires reconciliation before another write.',
 `from enum import Enum
class Phase(Enum):
    SENT = 1
    UNKNOWN = 2
    APPLIED = 3
    VERIFIED = 4
edges = {(Phase.SENT,'timeout'):Phase.UNKNOWN,
         (Phase.UNKNOWN,'readback-match'):Phase.APPLIED,
         (Phase.APPLIED,'probe-ok'):Phase.VERIFIED}
state = Phase.SENT
for event in ['timeout','resubmit','readback-match','probe-ok']:
    if (state,event) not in edges:
        print('BLOCK',event)
        continue
    state = edges[state,event]
    print(state.name)`,
 'UNKNOWN\nBLOCK resubmit\nAPPLIED\nVERIFIED',
 'A firewall change is queued twice after the management connection resets.',
 'Recover the original operation identifier and compare desired configuration with fresh running state. A matching readback still requires service verification. A mismatch may indicate a pending job or another owner, so inspect job status first.',
 'Add a negative service probe and a recovery-review state. Reject a success event arriving before matching readback. Record every accepted transition with time and actor.',
 'Freeze subsequent waves and route unresolved jobs to the change owner. Do not reapply the previous configuration while a job may still be committing.',
 ['Why persist an UNKNOWN state?','Restarting the runner must preserve ambiguity. A durable unknown record blocks a second worker from assuming no change was sent.'],
 ['Can config equality alone close the ticket?','It establishes the intended values but not route convergence or application success. Check positive and negative outcomes on a fresh flow.']],
 ['artifact-identity','Avoid duplicate provisioning requests after runner restart','uuid',
 'Stable operation keys allow workers to correlate retries across restarts. A deterministic identifier must include the target, tenant and approved change revision. A device hostname alone can repeat across countries.',
 'Canonical request fields → deterministic operation ID → durable uniqueness constraint → reconcile prior result before submission',
 `from uuid import uuid5, NAMESPACE_URL
from json import dumps
def key(site, serial, revision):
    name = dumps(['lab.example',site,serial,revision],separators=(',',':'))
    return uuid5(NAMESPACE_URL,name)
a = key('PL01','SIM1',3)
print(a == key('PL01','SIM1',3))
print(a == key('PL01','SIM1',4))
print(a == key('DE01','SIM1',3))`,
 'True\nFalse\nFalse',
 'A scheduler restart resubmits the same approved operation with a fresh random correlation value.',
 'Compare logical change identifiers and submitted artifacts. Include the operation type and a version tied to immutable desired data. Enforce uniqueness atomically at the submission store. UUID generation alone does not serialize workers.',
 'Repeat the fixture across processes. Add a device rename while retaining serial and compare with a replacement serial. Add a new operation field and test backward-compatible reconciliation.',
 'Preserve both historical identifiers, halt duplicate submissions and reconcile the actual device state before marking either job complete.',
 ['Can a deterministic UUID act as authorization?','No. Anyone with the inputs can reproduce it. Use access controls and signed approvals separately from request correlation.'],
 ['Why include the revision when the target is unchanged?','Two valid revisions on one device must remain distinct. Without revision, the second change could be incorrectly suppressed as a retry.']],
 ['maintenance-scope','Match a deployment cohort without accidental wildcard expansion','fnmatch',
 'Naming conventions often drive initial pilots. A permissive wildcard can include distribution switches or unrelated sites. Compare actual selection with an independently approved target set before scheduling.',
 'Inventory names → explicit case-sensitive pattern → set comparison → hold on unexpected or missing members',
 `from fnmatch import fnmatchcase
inventory = ['PL01-ACC01','PL01-ACC02','PL01-CORE01','PL010-ACC01']
approved = {'PL01-ACC01','PL01-ACC02'}
for pattern in ['PL01*','PL01-ACC[0-9][0-9]']:
    chosen = {h for h in inventory if fnmatchcase(h,pattern)}
    print('EXTRA',sorted(chosen-approved),'MISSING',sorted(approved-chosen))`,
 "EXTRA ['PL01-CORE01', 'PL010-ACC01'] MISSING []\nEXTRA [] MISSING []",
 'A branch pilot unexpectedly includes the regional core and another plant.',
 'Review prefix ambiguity, escaping and case handling. Confirm target identity against serial and management realm. A regex-like pattern in a glob engine can behave differently from a regular expression.',
 'Remove an approved member, then add a third legitimate access switch not covered by the change. Verify both differences block the rollout. Compare the result on a case-insensitive inventory export.',
 'Discard the expanded job, keep the approved revision intact and regenerate targets from immutable inventory identifiers.',
 ['Is an exact match on hostname sufficient before upgrade?','A hostname may have moved to replacement hardware. Verify platform, serial, software baseline and peer relationships against the approved snapshot.'],
 ['Why block a smaller wave with no unexpected devices?','A missing member can violate prerequisites or leave a dependent change half-complete. Require an explicit decision about the reduced scope.']],
 ['change-overlap','Detect cross-site maintenance collisions in UTC','itertools',
 'Two independently approved windows can interrupt the same service when they share an upstream dependency. Half-open intervals avoid treating adjoining windows as overlapping, though operational buffers may still be required.',
 'UTC windows → dependency sets → pairwise overlap → coordination report → revised schedule',
 `from itertools import combinations
jobs = [('A',60,120,{'AAA','WAN'}),
        ('B',90,150,{'AAA'}),
        ('C',120,180,{'WAN'})]
for a,b in combinations(jobs,2):
    common = a[3] & b[3]
    start,end = max(a[1],b[1]),min(a[2],b[2])
    if start < end and common:
        print(a[0],b[0],sorted(common),end-start)`,
 "A B ['AAA'] 30",
 'Two sites lose administrative access while separate teams upgrade their local access and central identity systems.',
 'Compare dependency IDs and actual change timestamps including rollback. Site labels alone conceal shared AAA, DNS, jump hosts and provider circuits. Determine whether each dependency can tolerate concurrent work.',
 'Interpret values as minutes after midnight UTC. Add a 15-minute recovery buffer to A and observe the collision with C. Extend to absolute UTC timestamps for jobs crossing midnight.',
 'Move the second activity after confirmed service recovery. Recalculate conflicts whenever an earlier window extends or rollback begins.',
 ['Why flag a shared service if both changes are read-only?','Read-only jobs can still consume capacity. Refine the model with operation type, load budget and service redundancy so the review distinguishes contention from disruptive maintenance.'],
 ['What would a large scheduler use instead of checking every pair?','Index by dependency, sort events by start time and maintain active intervals. Compare only overlapping jobs within a relevant dependency group.']]
 ]
 window.addCases('automation','Safe change pipelines',rows.map(([id,title,mod,why,flow,config,expected,fault,diagnose,lab,rollback,...qa])=>({
   id,title,platform:'Python 3.11+ · offline release engineering',source:'https://docs.python.org/3/library/'+mod+'.html',
   why,flow,config,verify:'python3 '+id+'.py',expected,fault,diagnose,lab:'Save the first block to '+id+'.py. Run it locally. '+lab,rollback,qa
 })))
}
