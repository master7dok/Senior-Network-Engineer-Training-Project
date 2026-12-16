{
 const exercises=[
 ['counter-rollover','Counter rollover versus a silent interface reset','decimal',
 'At 1 Gbit/s a 32-bit octet counter can wrap in about 34 seconds. A five-minute poll cannot distinguish several wraps. Prefer high-capacity counters, inspect discontinuity metadata and calculate using actual elapsed time.',
 'Port samples → stable interface identity → continuity test → modulo delta → line-rate sanity bound → time series',
 `from decimal import Decimal
def rate(old,new,seconds,speed,same_epoch,bits):
    if not same_epoch or seconds <= 0:
        return 'DISCONTINUITY'
    delta = (new-old) % (1 << bits)
    limit = Decimal(speed)*seconds/8
    if delta > limit:
        return 'IMPOSSIBLE'
    if delta+(1 << bits) <= limit:
        return 'AMBIGUOUS'
    return delta*8//seconds
for gap,epoch in [(10,True),(60,True),(10,False)]:
    print(rate(4294967200,104,gap,10**9,epoch,32))`,
 '160\nAMBIGUOUS\nDISCONTINUITY',
 'A dashboard shows near-zero throughput during a busy shift, followed by a huge spike after reboot.',
 'Confirm counter width, speed units, sampling interval and identity. The first pair spans 200 octets and gives 160 bit/s over 10 seconds. At 60 seconds an extra wrap fits the physical budget, so this value is no longer uniquely recoverable.',
 'Change width to 64 and use realistic monotonic samples. Then inject a negative time interval and an impossible byte jump. Explain how each result affects billing and alerting.',
 'Quarantine ambiguous samples. Restore the earlier chart definition while replaying validated raw data with explicit gaps.',
 ['Why is absolute value of a negative delta dangerous?','A small wrap can look like nearly a full counter of traffic. A reset is different again. Preserve sample epochs and use modulo arithmetic only across a continuous observation.'],
 ['Does switching to 64-bit counters solve interface replacement?','No. An index can be reassigned to another interface. Match stable identity, inventory version and discontinuity state before computing a delta.']],
 ['topology-reciprocity','Reconcile asymmetric LLDP evidence before drawing the map','collections',
 'The authoritative unit of evidence is a directed observation at a specific time. A physical cable usually provides two reciprocal observations. Canonicalizing a pair too early hides stale records and mistaken endpoint normalization.',
 'Raw chassis and port observations → normalize identifiers → deduplicate directed records → check reverse → assign confidence',
 `from collections import Counter
edges = Counter([('A/1','B/1'),('B/1','A/1'),
                 ('A/2','C/1'),('A/2','C/1')])
for a,b in sorted(edges):
    if (b,a) not in edges:
        print('ONE-SIDED',a,b,edges[a,b])
    elif a < b:
        print('PAIRED',a,b)`,
 'PAIRED A/1 B/1\nONE-SIDED A/2 C/1 2',
 'A new switch appears twice in the visualization while its uplink has no reverse record.',
 'Check local and remote port ID subtype, polling windows and chassis identity. Two identical observations could be retries. Look at C inventory collection status before assuming a missing physical link.',
 'Add a reciprocal record for C. Then simulate a cable move by retaining an old A/2 observation toward another endpoint. Extend the audit to flag multiple current peers on a point-to-point port.',
 'Publish uncertain edges as provisional and retain the prior inventory relationship until cabling evidence is reconciled.',
 ['How do you handle modular stacks advertising a common chassis ID?','Combine chassis and port identity with membership context. Keep raw values and map physical members through inventory instead of creating one node per advertisement.'],
 ['Should an LLDP-free port be marked unused?','No. A silent industrial endpoint can still forward traffic. Corroborate link state, counters, MAC history and the asset register before retiring a port.']],
 ['backup-integrity','Check exact backup integrity before semantic comparison','hashlib',
 'An encrypted backup store still needs integrity and provenance. Byte identity and configuration equivalence answer different operational questions. Preserve the exact artifact for recovery and derive a second, normalized comparison only when transformations are justified.',
 'Raw bytes → SHA-256 digest → independently protected manifest → restore rehearsal → semantic diff',
 `from hashlib import sha256
approved = b'hostname lab-a\\ninterface Ethernet1\\n'
manifest = sha256(approved).hexdigest()
for blob in [approved, approved.replace(b'\\n',b'\\r\\n'), approved[:12]]:
    print('MATCH' if sha256(blob).hexdigest()==manifest else 'REVIEW')`,
 'MATCH\nREVIEW\nREVIEW',
 'An automated restore fails despite a clean text diff in the portal.',
 'Inspect encoding, line endings, truncation and the original transfer mode. Compare the raw digest before allowing any normalization. Check that the manifest belongs to the intended serial number and configuration version.',
 'Introduce CRLF conversion, remove the final line and append whitespace. Compare byte hashes with a line-oriented diff. Define separate criteria for integrity and configuration equivalence.',
 'Keep the last independently verified artifact immutable. Restore only after a compatible lab image accepts it and basic service tests pass.',
 ['Can an unkeyed digest authenticate the backup author?','Anyone able to replace both files can recompute it. Protect the manifest separately with appropriate signing or authenticated storage and access audit.'],
 ['What can a valid hash still miss?','A matching file can be incomplete at collection time, belong to a different device or depend on separate certificates. Rehearse a full restore and validate those dependencies.']],
 ['inventory-contract','Reject ambiguous inventory rows before config generation','csv',
 'A spreadsheet update can convert a leading-zero site ID to an integer, duplicate an address or insert a space. The automation pipeline should reject ambiguous input before opening any sessions.',
 'CSV → schema and types → management realm uniqueness → approved inventory revision → rendered targets',
 `import csv
from ipaddress import ip_address
lines = ['site,realm,ip','007,A,192.0.2.9','008,A,192.0.2.9',
         '009,B,192.0.2.9','7,B,192.0.2.10']
seen = {}
for r in csv.DictReader(lines):
    site = r['site']
    if not (len(site)==3 and site.isascii() and site.isdigit()):
        print('BAD_SITE',site)
        continue
    key = r['realm'], ip_address(r['ip'].strip())
    if key in seen:
        print('DUPLICATE',seen[key],site)
    else:
        seen[key] = site`,
 'DUPLICATE 007 008\nBAD_SITE 7',
 'A nightly inventory run connects twice to one address and places the resulting backup in the wrong site directory.',
 'Check the natural key and realm selection. The duplicate inside A violates this lab contract. The same address inside B may be legitimate but requires a separate management path.',
 'Insert a malformed address and verify the batch fails before publishing. Add a list of permitted realms, validate headers and report line numbers without exposing credentials.',
 'Pin the previous validated export and quarantine the input. Verify the affected target identities against serial numbers before resuming automation.',
 ['Why avoid auto-padding the site field?','A malformed identifier may collide with a real site. Reject and reconcile against the authoritative system. Padding is safe only when the data owner defines it as equivalent.'],
 ['How should the runner select a connection context?','Use the approved realm to select the management proxy or routing context, then verify the device identity. A private IP alone is insufficient in overlapping estates.']],
 ['log-timeline','Reconstruct a cross-border incident through a clock change','datetime',
 'During an autumn clock transition two events with the same local hour can be almost an hour apart. Offset-aware timestamps establish ordering, while device clock drift still limits confidence.',
 'Controller event + RADIUS event + probe → parse UTC offsets → sort by instant → compare uncertainty intervals',
 `from datetime import datetime, timezone
events = [('restore','2026-10-25T02:01:00+01:00'),
          ('loss','2026-10-25T02:59:30+02:00')]
ordered = sorted((datetime.fromisoformat(t).astimezone(timezone.utc),n)
                 for n,t in events)
for t,n in ordered:
    print(t.isoformat(),n)
print(int((ordered[-1][0]-ordered[0][0]).total_seconds()))`,
 '2026-10-25T00:59:30+00:00 loss\n2026-10-25T01:01:00+00:00 restore\n90',
 'A post-incident timeline claims service recovery preceded the change that caused the outage.',
 'Validate actual timestamp offsets, poll time versus event time and clock synchronization history. Compare the same session identifier at two observers to estimate relative offset. Keep raw timestamps for later correction.',
 'Sort the input timestamp strings lexically, then compare with UTC ordering. Introduce a collector receiving events three minutes late. Define which timestamp belongs in the outage calculation.',
 'Keep the original event stream. Republish corrected timelines with the transformation version and flag uncertain intervals instead of silently shifting device timestamps.',
 ['Does synchronized UTC prove which event caused the incident?','It constrains ordering. Causality still needs a mechanism, independent observations and a test or recovery event linking the change to the symptom.'],
 ['How do you handle a log without a timezone?','Use authoritative device settings and the historical rule for that location. If an hour is ambiguous, preserve both possibilities until another timestamp or sequence identifier disambiguates it.']],
 ['latency-distribution','Prevent successful probes from hiding tail loss','statistics',
 'An average of successful replies excludes the most severe failures. Track availability alongside latency and specify the quantile method. Short samples are useful for testing the calculation, not for estimating a monthly service objective.',
 'Scheduled probes → separate timed-out attempts → sort successes → compute nearest-rank p95 → evaluate both objectives',
 `from statistics import median
from math import ceil
data = [12]*18+[410,None,None]
good = sorted(t for t in data if t is not None)
if good:
    p95 = good[ceil(.95*len(good))-1]
    print('median',median(good),'p95',p95)
    print('received',len(good),'of',len(data))
else:
    print('NO REPLIES')`,
 'median 12 p95 410\nreceived 19 of 21',
 'A WAN provider quotes a median of 12 ms while manufacturing reports repeated transaction timeouts.',
 'Confirm the target, protocol, packet size, timing and timeout used by the provider. Compare service probes over the affected shift. Two losses plus one slow success are critical evidence even with a stable median.',
 'Replace all observations with timeouts, then add a second site with twice the sample frequency. Compare per-site and pooled results. Explain how the busier site changes the aggregate.',
 'Retain the old metric during a parallel evaluation. Recalculate from retained samples and document changes to denominators before adjusting alert thresholds.',
 ['Can you average site p95s into a fleet p95?','No. Merge compatible raw observations or histograms and compute the quantile on the chosen population. If sites need equal business weight, specify that objective separately.'],
 ['How do you distinguish a lost reply from an unexecuted probe?','Track scheduler heartbeats and an attempt ID. A collection gap indicates missing evidence. Report unknown coverage separately from confirmed transport timeouts.']],
 ['artifact-schema','Distinguish an empty route set from a broken API response','json',
 'An API returning valid JSON may still break the collector contract. Silent defaults such as data.get("routes", []) convert a renamed field into an apparent mass withdrawal.',
 'Fixture → parse document → validate schema version and required fields → accept inventory or stop reconciliation',
 `import json
samples = ['{"version":1,"routes":[]}', '{"version":2,"paths":[]}',
           '{"version":1,"routes":null}', '{"version":1,"routes":["a"]}']
for raw in samples:
    obj = json.loads(raw)
    if obj.get('version') != 1 or not isinstance(obj.get('routes'),list):
        print('BAD CONTRACT')
    elif not all(isinstance(r,dict) and 'prefix' in r for r in obj['routes']):
        print('BAD ROW')
    else:
        print('VALID',len(obj['routes']))`,
 'VALID 0\nBAD CONTRACT\nBAD CONTRACT\nBAD ROW',
 'After a controller upgrade a cleanup job proposes deleting every learned route from the source of truth.',
 'Compare raw responses from old and new builds using a test account. Inspect version, pagination, permissions and device scope. A schema-valid empty result still requires a deletion guard and a second observation.',
 'Add a valid prefix object. Introduce an unsupported version with a familiar field and require explicit migration. Extend the fixture to validate prefix syntax and completeness before publication.',
 'Disable destructive synchronization, restore the pinned adapter and retain the previous known inventory until contract tests pass for each controller version.',
 ['What risk remains after schema validation?','A restricted account can return a well-formed subset. Verify scope against expected site counts and independent sentinels. Block bulk removals until reconciled.'],
 ['What should a vendor adapter expose to downstream systems?','A versioned internal schema with stable IDs, collection time, completeness and provenance. Keep raw vendor-specific differences inside the adapter and preserve fixtures for regression tests.']],
 ['cli-parser-drift','Catch a silent parser regression after a software upgrade','re',
 'Text collectors can continue returning partial results when a vendor changes a column or status token. A parser should classify every candidate row or record an explicit failure, especially before a compliance decision.',
 'Synthetic normalized port rows → full-line match → typed status → rejected-row report → inventory coverage gate',
 `import re
pattern = re.compile(r'(?P<port>Gi[0-9/]+)\\s+(?P<state>up|down)\\s+(?P<mtu>\\d+)')
rows = ['Gi1/0/1 up 1500','Gi1/0/2 err-disabled 1500',
        'Gi1/0/3 down 1500 extra']
for number,line in enumerate(rows,1):
    m = pattern.fullmatch(line)
    if m:
        print(m['port'],m['state'],int(m['mtu']))
    else:
        print('UNPARSED',number)`,
 'Gi1/0/1 up 1500\nUNPARSED 2\nUNPARSED 3',
 'The port compliance report improves suddenly after a firmware rollout but disabled interfaces disappeared from its denominator.',
 'Compare raw line counts and parsed identities across software families. Test one rejected status and one changed column separately. Check for paging, terminal wrapping and incomplete command output before modifying the grammar.',
 'Add an explicit err-disabled state. Keep the extra-column row rejected until its semantics are known. Compare expected rows per device and design a fallback using structured telemetry.',
 'Pin the previous parser per software family. Suspend compliance publication on low coverage and reprocess retained sanitized fixtures before accepting a new rule.',
 ['Why use fullmatch on a normalized row?','A prefix match could ignore new trailing columns that change meaning. Strict matching surfaces drift. The input here is a normalized teaching format, not a universal IOS parser.'],
 ['How do you prevent a single parser bug from affecting all regions?','Canary new builds on representative software and hardware classes. Compare parsed identities and rejection rates against the previous version before expanding coverage.']]
 ]
 window.addCases('automation','Inventory and telemetry engineering',exercises.map(([id,title,mod,why,flow,config,expected,fault,diagnose,lab,rollback,...qa])=>({
   id,title,platform:'Python 3.11+ · offline synthetic observations',source:'https://docs.python.org/3/library/'+mod+'.html',
   why,flow,config,verify:'python3 '+id+'.py',expected,fault,diagnose,lab:'Save the code as '+id+'.py and run locally. '+lab,rollback,qa
 })))
}
