// Standalone Python programs for exercises that can be reconciled without a tenant.
(()=>{
 const subjects=LEARNING_HUB.vendors.flatMap(v=>v.categories.flatMap(c=>c.subcategories.flatMap(s=>s.topics)))
 window.WORKSHOP_OUTPUTS={}
 function attach(id,name,task,code,output){
  const t=subjects.find(t=>t.id===id)
  const file=name+'.py'
  t.cliConfigs.push({title:'Offline Python · '+task,platform:'Python 3.11+ · no network or external packages',code,file})
  t.labExercise.steps.splice(-1,0,'Optional offline exercise · '+task+' Run python '+file+' in a scratch directory. Compare stdout with the model below, then restore the downloaded example. No device or account is required.\n'+output)
  WORKSHOP_OUTPUTS[file]=output
 }
 attach('aws-acl-return','acl_trace','Change the ephemeral port, test a narrower return range and observe the first matching rule.',`from ipaddress import ip_address, ip_network

# TCP only. Rules contain number, action, remote CIDR and destination port range.
def check(rules, remote, destination_port):
    if len(set(r[0] for r in rules)) != len(rules):
        raise ValueError("ambiguous rule number")
    for number, action, cidr, low, high in sorted(rules):
        if ip_address(remote) in ip_network(cidr) and low <= destination_port <= high:
            return number, action
    return "*", "deny"

web = (100, "allow", "10.1.1.0/24", 443, 443)
reply = (110, "allow", "10.1.1.0/24", 49152, 65535)
for rules, port in [([web], 443), ([web], 54122), ([web, reply], 54122),
                    ([web, reply], 35000)]:
    print(*check(rules, "10.1.1.8", port))`,'100 allow\n* deny\n110 allow\n* deny')
 attach('aws-nat-ports','mapping_budget','Move 40 workers to another destination, then reduce per-worker concurrency. Recalculate peak demand by destination.',`from collections import Counter
from math import ceil

# Independent destination tuples on a single modeled gateway.
def budget(groups, ceiling=0.70):
    if not 0 < ceiling <= 1:
        raise ValueError("invalid ceiling")
    demand = Counter()
    for target, workers, concurrency in groups:
        demand[target] += workers * concurrency
    return max(ceil(count/(55000 * ceiling)) for count in demand.values())

a = ("198.51.100.40",443,"TCP")
b = ("198.51.100.41",443,"TCP")
print(budget([(a,400,160)]))
print(budget([(a,360,160),(b,40,160)]))
print(budget([(a,400,80)]))`,'2\n2\n1')
 attach('gcp-psa-range','find_blocks','Compare aligned /22 and /23 allocations with four synthetic exclusions. Change one exclusion and justify the newly eligible range.',`from ipaddress import ip_network

region = ip_network("10.50.0.0/20")
blocked = [ip_network(f"10.50.{n}.0/24") for n in (0,4,8,12)]
for prefix in (22,23):
    candidates = [str(n) for n in region.subnets(new_prefix=prefix)
                  if not any(n.overlaps(other) for other in blocked)]
    print(prefix, candidates)`,"22 []\n23 ['10.50.2.0/23', '10.50.6.0/23', '10.50.10.0/23', '10.50.14.0/23']")
 attach('az-nsg','nsg_path','Reorder the subnet exception and broad denial. Keep NIC priority fixed and explain why it cannot override subnet processing.',`from ipaddress import ip_address, ip_network

def inbound(source, groups):
    for name, rules in groups:
        matches = [(p, action) for p, net, action in rules
                   if ip_address(source) in ip_network(net)]
        if not matches:
            return "unmodeled"
        priority, action = min(matches)
        if action == "deny":
            return f"{name} {priority} deny"
    return "allowed by modeled groups"

# One TCP service only. No stateful return processing.
broad = (220,"10.12.1.0/24","deny")
permit = (210,"10.12.1.8/32","allow")
nic = ("nic", [(100,"10.12.1.8/32","allow")])
for rules in ([broad],[broad,permit]):
    for ip in ("10.12.1.8","10.12.1.9"):
        print(inbound(ip,[("subnet",rules),nic]))`,'subnet 220 deny\nsubnet 220 deny\nallowed by modeled groups\nsubnet 220 deny')
 attach('ddi-zone-serial','soa_serial','Test equality, rollover and the undefined half-space case. Explain why an ordinary integer comparison fails.',`def compare(current, proposed):
    for n in (current, proposed):
        if type(n) is not int or not 0 <= n < 2**32:
            raise ValueError("invalid SOA serial")
    delta = (proposed-current) % (2**32)
    if delta == 0:
        return "equal"
    if delta == 2**31:
        return "undefined"
    return "newer" if delta < 2**31 else "older"

for pair in [(413,410),(413,413),(2**32-1,0),(0,2**31)]:
    print(compare(*pair))`,'older\nequal\nnewer\nundefined')
 attach('ddi-range-headroom','lease_overlap','Add a temporary hold and distinguish unique addresses from overlapping exclusions.',`pool = set(range(100,200))
excluded = set(range(100,110))
used = set(range(110,174))
for held in (set(),{108,173,180,181}):
    free = pool - (excluded | used | held)
    print("available",len(free),"shortfall",max(0,30-len(free)))`,'available 26 shortfall 4\navailable 24 shortfall 6')
 attach('xe-eigrp-dual','feasibility','Change the historical feasible distance without changing current total distance. Test the equality boundary.',`def candidates(fd, alternatives):
    # This applies the feasibility condition only. It is not a DUAL state machine.
    return sorted((total, via) for via,total,reported in alternatives if reported < fd)

paths = [("R3",130,90),("R4",115,100)]
for historical in (100,90,101):
    print(candidates(historical,paths))`,"[(130, 'R3')]\n[]\n[(115, 'R4'), (130, 'R3')]")
 attach('ft-project-wan','overlay_manifest','Render the eight spoke links twice. Change BRN to reuse PAR addressing and verify that the generator stops before publishing.',`from ipaddress import ip_network

def plan(sites):
    if set(sites) != {"KRK","FRA","PAR","BRN"}:
        raise ValueError("incomplete site list")
    if len(set(sites.values())) != len(sites):
        raise ValueError("duplicate addressing index")
    links = iter(ip_network("172.20.0.0/27").subnets(new_prefix=30))
    output = []
    for spoke in ("PAR","BRN"):
        n = sites[spoke]
        for hub in ("KRK","FRA"):
            for path in ("A","B"):
                subnet = next(links)
                output.append(f"{spoke}-{hub}-{path} {subnet[1]} {subnet[2]} 10.{n}.0.0/24")
    return output

sites = {"KRK":51,"FRA":52,"PAR":53,"BRN":54}
rows = plan(sites)
assert rows == plan(dict(reversed(list(sites.items()))))
print(rows[0])
print(rows[-1])
try:
    plan(dict(sites,BRN=53))
except ValueError as exc:
    print(exc)`,'PAR-KRK-A 172.20.0.1 172.20.0.2 10.53.0.0/24\nBRN-FRA-B 172.20.0.29 172.20.0.30 10.54.0.0/24\nduplicate addressing index')
})()
