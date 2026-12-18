/**
 * Batch 2 Deep Curriculum:
 * - Part A: 12 Network Automation & IaC Engineering Lessons (`automation`)
 * - Part B: 6 Cloud-Native / Kubernetes / Cilium / eBPF / SRE Lessons (`cloud-native`)
 * - Part C: 5 Enterprise Architecture & Core Reliability Lessons (`core-engineering`)
 * Preserves 100% offline file:// compatibility (<script defer> sequential loading).
 */
(() => {
  'use strict';

  const vendors = (window.LEARNING_HUB && window.LEARNING_HUB.vendors) || [];
  const automation = vendors.find(v => v.id === 'automation');
  const cloudNative = vendors.find(v => v.id === 'cloud-native');
  const core = vendors.find(v => v.id === 'core-engineering');

  const ensureCategory = (vendor, catDef) => {
    if (!vendor) return null;
    let cat = vendor.categories.find(c => c.id === catDef.id);
    if (!cat) {
      cat = { ...catDef, subcategories: [] };
      vendor.categories.push(cat);
    }
    return cat;
  };

  const ensureSubcategory = (vendor, catDef, subDef) => {
    const cat = ensureCategory(vendor, catDef);
    if (!cat) return null;
    let sub = cat.subcategories.find(s => s.id === subDef.id);
    if (!sub) {
      sub = { ...subDef, topics: [] };
      cat.subcategories.push(sub);
    }
    return sub;
  };

  const addTopic = (vendor, catDef, subDef, topic, hours = 3) => {
    const sub = ensureSubcategory(vendor, catDef, subDef);
    if (!sub) return;
    if (!sub.topics.some(t => t.id === topic.id)) {
      sub.topics.push(topic);
      if (typeof vendor.estimatedHours === 'number') {
        vendor.estimatedHours += hours;
      }
    }
  };

  // Ensure automation vendor officialDocs includes authoritative automation references
  if (automation && Array.isArray(automation.officialDocs)) {
    const extraDocs = [
      { label: 'Scrapli Async SSH/NETCONF Docs', url: 'https://carlmontanari.github.io/scrapli/' },
      { label: 'Nornir Framework Documentation', url: 'https://nornir.readthedocs.io/en/latest/' },
      { label: 'NetBox GraphQL & Webhook Docs', url: 'https://netboxlabs.com/docs/netbox/en/stable/integrations/graphql-api/' },
      { label: 'Pybatfish Pre-Change Validation Docs', url: 'https://pybatfish.readthedocs.io/en/latest/' },
      { label: 'Cisco pyATS / Genie Documentation', url: 'https://pubhub.devnetcloud.com/media/pyats/docs/overview/index.html' },
      { label: 'OpenConfig gNMI Specification', url: 'https://github.com/openconfig/reference/blob/master/rpc/gnmi/gnmi-specification.md' }
    ];
    for (const doc of extraDocs) {
      if (!automation.officialDocs.some(d => d.url === doc.url)) {
        automation.officialDocs.push(doc);
      }
    }
  }

  // ===========================================================================
  // PART A: 12 NETWORK AUTOMATION & IAC LESSONS (`automation`)
  // ===========================================================================
  const autoIacCat = {
    id: 'python-iac-testing-pipelines',
    name: 'Python Automation, IaC & Digital Twin Validation',
    icon: '🐍',
    summary: 'Asynchronous Python/Scrapli concurrency, deterministic TextFSM/TTP/Genie parsing, Nornir/NAPALM idempotency, Ansible Resource Modules, Terraform/OpenTofu state governance, NetBox GraphQL reconciliation, and Batfish/pyATS validation gates.'
  };

  const autoOpsCat = {
    id: 'observability-gitops-lifecycle',
    name: 'GitOps CI/CD, Streaming Telemetry, Secrets & SWIM',
    icon: '🔄',
    summary: 'Production Network GitOps CI/CD pipelines, OpenConfig gNMI streaming telemetry to Prometheus, secretless Vault/OIDC automation RBAC, and automated multi-vendor firmware SWIM orchestration.'
  };

  const subPythonOrch = {
    id: 'python-parsing-orchestration',
    name: 'Async Python, Deterministic Parsing & Nornir/Ansible IaC',
    summary: 'High-concurrency AsyncScrapli transport resilience, TextFSM/TTP/Genie structured parsing, Nornir 3 Jinja2/NAPALM idempotency, and Ansible Resource Module check-mode safety.'
  };

  const subStateTwin = {
    id: 'state-sot-digital-twin',
    name: 'Terraform State, NetBox Reconciliation & Batfish/pyATS Gates',
    summary: 'Remote state locking and moved/import refactoring, NetBox GraphQL + HMAC webhook reconciliation, Batfish pre-change reachability matrices, and pyATS/Suzieq post-change verification gates.'
  };

  const subGitopsSwim = {
    id: 'gitops-telemetry-secrets-swim',
    name: 'Network GitOps, gNMI Telemetry, Secretless Vault/OIDC & SWIM',
    summary: 'End-to-end GitHub/GitLab CI/CD pipelines, gNMI ON_CHANGE/SAMPLE telemetry, HashiCorp Vault OIDC JWT secretless authentication, and multi-vendor firmware SWIM orchestration.'
  };

  // ---------------------------------------------------------------------------
  // 1. auto-python-async-scrapli-retry
  // ---------------------------------------------------------------------------
  addTopic(
    automation,
    autoIacCat,
    subPythonOrch,
    {
      id: 'auto-python-async-scrapli-retry',
      title: 'Production Python asyncio + scrapli Concurrency, Semaphores, Exponential Backoff & Timeouts',
      level: 'Principal',
      studyTime: '3h',
      tags: ['Python', 'asyncio', 'Scrapli', 'Semaphore', 'Exponential Backoff', 'Timeouts', 'SSH'],
      reviewDate: '2026-12-17',
      designBrief: 'Bound async SSH/NETCONF concurrency with asyncio.Semaphore, separate retryable transport timeouts from terminal auth failures, enforce strict per-host deadlines, and guarantee session cleanup via async context managers.',
      overview: 'Naive synchronous SSH loops take hours across 1,000+ devices, while unbounded `asyncio.gather()` bursts saturate local file descriptors, exhaust device `line vty` pools, and trigger TACACS+/RADIUS account lockouts. Principal automation engineers design `AsyncScrapli` collectors with `asyncio.Semaphore` admission control, Full-Jitter exponential backoff reserved strictly for transient transport errors, explicit socket/transport/operation timeouts, and deterministic `async with` session teardown.',
      keyConcepts: [
        {
          term: 'Bounded Concurrency with asyncio.Semaphore',
          detail: 'Running 800 simultaneous `AsyncScrapli` handshakes spikes ephemeral CPU and triggers `ssh_exchange_identification` drops or AAA throttling. Wrapping each device task inside `async with sem:` (typically `20–50` concurrent connections per runner, further grouped by site) preserves high throughput while protecting jump-host descriptors (`ulimit -n`) and TACACS+ daemons.'
        },
        {
          term: 'Transient vs Terminal Exception Classification',
          detail: 'Never blindly retry every exception! Retrying `ScrapliAuthenticationFailed` 4 times across 50 devices triggers Active Directory / ISE / ClearPass brute-force account lockouts within seconds. Retry ONLY transient transport failures (`ScrapliTimeout`, `asyncio.TimeoutError`, `ConnectionResetError`) and fail fast on authentication or authorization errors.'
        },
        {
          term: 'Full-Jitter Exponential Backoff',
          detail: 'Synchronized retries (`sleep(2)`, `sleep(4)`) create thundering-herd spikes against a recovering TACACS+ server or WAN circuit. Full jitter (`random.uniform(0, min(cap, base * 2 ** attempt))`) spreads retry attempts smoothly across the backoff window while keeping maximum wait strictly bounded.'
        },
        {
          term: 'Layered Scrapli Timeouts & Event Loop Hygiene',
          detail: 'Separate `timeout_socket` (TCP SYN establish, e.g., 10s), `timeout_transport` (SSH/asyncssh handshake, e.g., 15s), and `timeout_ops` (CLI prompt return, e.g., 30s), capped by an outer `asyncio.wait_for` deadline. Never call blocking `time.sleep()` or synchronous `requests.get()` inside an `async def` coroutine—use `asyncio.sleep()` and `httpx.AsyncClient` so the event loop never stalls.'
        }
      ],
      architectureDetails: [
        'Transport Layer Selection (`asyncssh` vs `system`): `AsyncScrapli` pairs cleanly with `transport="asyncssh"` (pure-Python async I/O without spawning subprocesses per device). For legacy ciphers on older switches where `asyncssh` fails KEX negotiation, configure explicit `transport_options={"asyncssh": {...}}` or fall back to scoped jump-host SSH configs rather than weakening global crypto policies.',
        'Structured Result Aggregation Without Partial Silent Drops: Using `asyncio.TaskGroup` (Python 3.11+) or `asyncio.gather(..., return_exceptions=True)` must capture every host outcome into an explicit status ledger (`OK`, `AUTH_FAILED`, `TIMEOUT`, `PARSE_ERROR`). Dropping failed hosts from output tables creates silent inventory blind spots.',
        'Preconditions & Operational Risk Warning: Before scaling async concurrency above 25 devices against an enterprise fleet, verify TACACS+/RADIUS server max-concurrent-auth capacity, check switch `line vty 0 15` / `ip ssh maxstartups` limits, and confirm `ulimit -n` on the automation runner is at least `4096`. Retrying authentication errors or leaving unclosed connections after cancellation will exhaust VTY sessions and lock out on-call engineers during an outage.',
        'Deterministic Rollback & Safe Abort: Treat read-only async telemetry runs as side-effect free, but implement a global `auth_circuit_breaker` event (`asyncio.Event`) that immediately halts new task acquisitions if >= 3 devices fail authentication consecutively (indicating expired Vault/TACACS credentials). Ensure every connection uses `async with AsyncNetworkDriver(...) as conn:` so `asyncio.CancelledError` closes the underlying SSH channel cleanly.'
      ],
      cliConfigs: [
        {
          title: 'Bounded AsyncScrapli Collector with Full-Jitter Backoff & Auth Circuit Breaker',
          platform: 'Python 3.11+ / scrapli[asyncssh]',
          code: `import asyncio
import random
from scrapli.driver.core import AsyncIOSXEDriver
from scrapli.exceptions import ScrapliAuthenticationFailed, ScrapliTimeout

RETRYABLE = (ScrapliTimeout, asyncio.TimeoutError, ConnectionResetError)

async def collect_host(host: dict, sem: asyncio.Semaphore, auth_trip: asyncio.Event) -> dict:
    if auth_trip.is_set():
        return {"host": host["name"], "status": "ABORTED_AUTH_CIRCUIT_OPEN"}

    async with sem:
        for attempt in range(3):
            if auth_trip.is_set():
                return {"host": host["name"], "status": "ABORTED_AUTH_CIRCUIT_OPEN"}
            try:
                async with AsyncIOSXEDriver(
                    host=host["ip"],
                    auth_username=host["user"],
                    auth_password=host["pass"],
                    auth_strict_key=True,
                    transport="asyncssh",
                    timeout_socket=10,
                    timeout_transport=15,
                    timeout_ops=30,
                ) as conn:
                    res = await asyncio.wait_for(conn.send_command("show bgp summary"), timeout=35)
                    if res.failed:
                        return {"host": host["name"], "status": "CMD_FAILED", "raw": res.result}
                    return {"host": host["name"], "status": "OK", "raw": res.result}
            except ScrapliAuthenticationFailed:
                auth_trip.set()  # Prevent AD/TACACS account lockout across fleet
                return {"host": host["name"], "status": "AUTH_FAILED"}
            except RETRYABLE as exc:
                if attempt == 2:
                    return {"host": host["name"], "status": "TIMEOUT", "error": repr(exc)}
                delay = random.uniform(0.5, min(16.0, 2.0 * (2 ** attempt)))
                await asyncio.sleep(delay)
    return {"host": host["name"], "status": "UNKNOWN"}

async def run_fleet(hosts: list[dict], max_concurrency: int = 25) -> list[dict]:
    sem = asyncio.Semaphore(max_concurrency)
    auth_trip = asyncio.Event()
    tasks = [asyncio.create_task(collect_host(h, sem, auth_trip)) for h in hosts]
    return await asyncio.gather(*tasks)`
        },
        {
          title: 'Offline Async Semaphore & Circuit-Breaker Unit Test (pytest / Python 3.11+)',
          platform: 'Python 3.11+ / asyncio Offline Simulation',
          code: `import asyncio

async def mock_collect(idx: int, sem: asyncio.Semaphore, active: list[int], peak: list[int]):
    async with sem:
        active[0] += 1
        peak[0] = max(peak[0], active[0])
        await asyncio.sleep(0.02)
        active[0] -= 1
        return f"sw-{idx:02d}:OK"

async def verify_semaphore_bound():
    sem = asyncio.Semaphore(5)
    active, peak = [0], [0]
    results = await asyncio.gather(*(mock_collect(i, sem, active, peak) for i in range(40)))
    assert len(results) == 40
    assert peak[0] <= 5, f"Concurrency exceeded bound: {peak[0]}"
    print(f"Verified 40 tasks completed with max concurrent sessions={peak[0]}")

if __name__ == "__main__":
    asyncio.run(verify_semaphore_bound())`
        }
      ],
      expected: 'Simulated evidence (offline lab model): `verify_semaphore_bound()` executes 40 concurrent coroutines through `asyncio.Semaphore(5)` and reports `Verified 40 tasks completed with max concurrent sessions=5`; when a simulated `ScrapliAuthenticationFailed` occurs on host #1, `auth_trip.set()` short-circuits remaining queued tasks cleanly with `ABORTED_AUTH_CIRCUIT_OPEN` without hammering TACACS+.',
      comparisonTable: {
        title: 'Python SSH Concurrency Models Compared',
        headers: ['Pattern', 'Concurrency Mechanism', 'Typical Fleet Scale (500 Devices)', 'Primary Operational Hazard'],
        rows: [
          ['Sequential Netmiko loop', 'Single-threaded blocking I/O', '15–30 minutes', 'Misses tight change windows; single hung prompt stalls whole job'],
          ['ThreadPoolExecutor + Netmiko/Scrapli', 'OS threads (`max_workers=30`)', '45–90 seconds', 'Threads cannot preempt hung socket reads cleanly on timeout'],
          ['Unbounded `asyncio.gather()`', 'Coroutines without Semaphore', 'Fails at scale', 'Exhausts `ulimit -n`, VTY lines, and triggers AAA lockouts'],
          ['Bounded `AsyncScrapli` + Semaphore + Jitter', 'Event loop + `Semaphore(25)` + circuit breaker', '15–30 seconds', 'Requires strict non-blocking I/O inside coroutines (`httpx`/`asyncssh`)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Async fleet collector passes in a 5-switch lab, then fails with `Authentication failed` across 300 switches and locks out the automation service account in ISE/AD',
          causes: [
            'Retry logic caught base `Exception` and retried `ScrapliAuthenticationFailed` 3 times per switch after a stale Vault password rotation.',
            'Lack of an `auth_trip` circuit breaker allowed 300 parallel workers to submit bad credentials within 2 seconds.'
          ],
          resolution: [
            'Catch `ScrapliAuthenticationFailed` explicitly outside the retry tuple and trigger a shared `asyncio.Event` circuit breaker on first failure.',
            'Migrate automation authentication to short-lived SSH certificates or per-run Vault dynamic credentials.'
          ]
        },
        {
          symptom: 'Automation runner completes with timeouts, and subsequent manual SSH logins to core switches fail with `Connection refused` or no free VTY lines',
          causes: [
            '`asyncio.wait_for()` cancelled coroutines mid-command while drivers were created outside an `async with` context manager, leaking open SSH sessions until VTY `exec-timeout` expires.'
          ],
          resolution: [
            'Always instantiate `AsyncIOSXEDriver` / `AsyncEOSDriver` inside `async with ... as conn:` so `CancelledError` triggers `__aexit__` channel close.',
            'Verify switch VTY `exec-timeout 10 0` and configure dedicated VTY ranges (`line vty 16 31`) or `rotary` access for automation jump hosts.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why must an asynchronous Python automation collector classify exceptions before applying exponential backoff retries?',
          a: 'Transient network events (`ScrapliTimeout`, socket resets) often recover after a jittered pause, whereas terminal errors like `ScrapliAuthenticationFailed` or `PrivilegeError` will fail identically on every retry. Retrying auth errors across hundreds of devices creates a distributed brute-force burst that locks out the service account in RADIUS/TACACS+/AD, turning a minor secret sync issue into an operational outage.',
          difficulty: 'Principal'
        },
        {
          q: 'How does Full-Jitter exponential backoff outperform fixed exponential sleep in multi-site network collection?',
          a: 'Fixed exponential backoff (`2s, 4s, 8s`) keeps all failing coroutines synchronized in lockstep—creating repeated thundering-herd bursts against a recovering WAN link or AAA cluster. Full jitter (`random.uniform(0, cap)`) desynchronizes retries across the backoff window, smoothing control-plane load while preserving upper-bound latency.',
          difficulty: 'Senior'
        },
        {
          q: 'What happens if you call synchronous `requests.get()` or `time.sleep()` inside an `async def` Scrapli task?',
          a: 'Because `asyncio` runs coroutines cooperatively on a single event-loop thread, any blocking syscall stalls the entire event loop—freezing heartbeats, timeouts, and SSH I/O for every other device in flight. Async tasks must use `await asyncio.sleep()`, `httpx.AsyncClient`, or offload unavoidable sync code via `asyncio.to_thread()`.',
          difficulty: 'Senior'
        },
        {
          q: 'Why is `asyncio.Semaphore` alone insufficient if an automation runner collects telemetry from 12 branch offices over slow satellite/LTE links?',
          a: 'A single global `Semaphore(30)` can still schedule 15 sessions onto one slow branch router or flood one regional TACACS+ PSN. Production collectors pair a global semaphore with per-device/per-site concurrency budgets and strict `timeout_ops` + `wait_for` bounds.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Lab: Build a Bounded Async Collector with Retry Triage & Auth Circuit Breaker',
        objectives: [
          'Verify `asyncio.Semaphore` caps peak concurrent sessions strictly at the configured threshold.',
          'Prove transient timeouts retry with jitter while auth failures halt new acquisitions immediately.'
        ],
        steps: [
          'Run the offline `verify_semaphore_bound()` script in Python 3.11+ and confirm `peak[0] <= 5` across 40 tasks.',
          'Inject simulated `TimeoutError` on 2 mock hosts and `ScrapliAuthenticationFailed` on 1 host; verify retries execute only for timeouts and remaining queued tasks abort on auth trip.',
          'Test canceling a running task with `asyncio.wait_for(..., timeout=0.01)` inside `try ... finally` and confirm cleanup executes deterministically.'
        ]
      },
      references: [
        { label: 'Scrapli Async Documentation', url: 'https://carlmontanari.github.io/scrapli/' },
        { label: 'Python asyncio Standard Library Documentation', url: 'https://docs.python.org/3/library/asyncio.html' }
      ]
    }
  );

  // ---------------------------------------------------------------------------
  // 2. auto-textfsm-ttp-genie-parsing
  // ---------------------------------------------------------------------------
  addTopic(
    automation,
    autoIacCat,
    subPythonOrch,
    {
      id: 'auto-textfsm-ttp-genie-parsing',
      title: 'Deterministic CLI Parsing: TextFSM Templates, TTP & pyATS Genie Diff Assertions vs Fragile Regex',
      level: 'Senior',
      studyTime: '3h',
      tags: ['TextFSM', 'TTP', 'pyATS', 'Genie', 'Parsing', 'Diff', 'ntc-templates'],
      reviewDate: '2026-12-17',
      designBrief: 'Replace fragile ad-hoc regex scraping with state-driven TextFSM templates, hierarchical TTP templates, and canonical pyATS Genie Diff assertions with explicit volatile-counter exclusions.',
      overview: 'Ad-hoc Python `re.findall()` scripts silently break whenever a vendor OS wraps long interface names onto a new line, reorders columns, or prints `0` vs `Never`. Senior engineers rely on deterministic parsers: TextFSM (`ntc-templates`) for flat tabular CLI records, TTP (Template Text Parser) for deeply nested hierarchical outputs (such as BGP/route-map stanzas), and Cisco pyATS Genie (`parse()` + `Diff`) for normalized cross-platform operational models and automated state assertions.',
      keyConcepts: [
        {
          term: 'TextFSM State Machine & ntc-templates',
          detail: 'TextFSM evaluates CLI text line-by-line across explicit states (`Start`, custom sub-states) using `Value` regex definitions and `-> Record` transitions. Unlike single regex patterns, TextFSM handles multi-line interface blocks (`Filldown`, `Required`) cleanly and powers `ntc-templates` across dozens of NOS platforms.'
        },
        {
          term: 'TTP (Template Text Parser) Hierarchical Grouping',
          detail: 'When CLI output nests VRFs -> Address Families -> Neighbors -> Attributes, flat TextFSM tables become awkward. TTP uses Jinja-like `{{ var | re(...) }}` tags inside `<group name="vrf*">` blocks mirroring the actual CLI indentation, emitting clean nested JSON/YAML directly.'
        },
        {
          term: 'pyATS Genie Canonical Parsers & Diff Engine',
          detail: 'Genie normalizes platform-specific `show` output into unified Python dictionaries (`genie.ops` / `device.parse(...)`). Crucially, `genie.utils.diff.Diff(pre, post, exclude=[...])` compares structured trees rather than raw text lines, enabling exact assertions while ignoring volatile uptime or packet counters.'
        },
        {
          term: 'Silent Partial-Match & Empty-Record Traps',
          detail: 'The worst bug in CLI parsing is a template that silently returns `[]` or drops wrapped rows without raising an error! Production parsers assert non-empty anchor counts (e.g., parsed neighbor count == raw summary line count) or check NETCONF/gNMI structured models when available.'
        }
      ],
      architectureDetails: [
        'Choosing the Right Parser Layer: Prefer native YANG/JSON APIs (`RESTCONF`, `eAPI`, `AOS-CX REST`, `gNMI`) whenever the platform supports them cleanly. When CLI parsing is required (legacy NOS or missing YANG leaves), use Genie for Cisco/multi-OS canonical models, TextFSM for flat tabular tables (`show ip interface brief`, `show mac address-table`), and TTP for hierarchical config/state blocks.',
        'Handling Column Wrapping & Line-Break Drift: Across Cisco IOS-XE, NX-OS, and Arista EOS upgrades, long interface names (`HundredGigE1/0/24.100`) or long VRF names frequently wrap output onto a second line. TextFSM templates MUST include wrapped-line rules or `Continue` actions, and CI fixtures must store golden raw CLI captures from every supported NOS release in Git.',
        'Preconditions & Operational Risk Warning: Never gate a production cutover rollback solely on a newly edited TextFSM/TTP template that has not been regression-tested against golden CLI snapshots from all target OS versions. A single unparsed header or missed `Record` action yields an empty list `[]`, causing `all(p["state"] == "Established" for p in parsed)` in Python to evaluate vacuously to `True`!',
        'Deterministic Rollback & Parser Safety Gate: Enforce explicit minimum-record assertions (`assert len(parsed) > 0` or compare against `expected_peers` baseline) before evaluating operational predicates. Version-pin `ntc-templates` and `genie` packages in `requirements.lock` so upstream template changes never alter production pipeline parsing unexpectedly.'
      ],
      cliConfigs: [
        {
          title: 'TextFSM Template & Guarded Python Parser (Preventing Vacuous Empty-List Pass)',
          platform: 'Python 3.11+ / TextFSM',
          code: `import io
import textfsm

TEMPLATE = """Value Required INTERFACE (\\S+)
Value IP_ADDR (\\S+)
Value STATUS (up|down|administratively down)
Value PROTOCOL (up|down)

Start
  ^\\S+\\s+\\S+\\s+YES|^Interface -> Start
  ^\\s*\${INTERFACE}\\s+\${IP_ADDR}\\s+\\S+\\s+\\S+\\s+\${STATUS}\\s+\${PROTOCOL}\\s*$ -> Record
"""

RAW_CLI = """Interface              IP-Address      OK? Method Status                Protocol
GigabitEthernet1/0/1   10.10.1.1       YES NVRAM  up                    up
Loopback0              10.255.0.1      YES NVRAM  up                    up
TenGigabitEthernet1/1  unassigned      YES unset  administratively down down
"""

fsm = textfsm.TextFSM(io.StringIO(TEMPLATE))
rows = [dict(zip(fsm.header, r)) for r in fsm.ParseText(RAW_CLI)]
assert rows, "Parser returned empty set — aborting validation!"
up_ifaces = [r["INTERFACE"] for r in rows if r["STATUS"] == "up" and r["PROTOCOL"] == "up"]
print("Parsed count:", len(rows), "UP interfaces:", up_ifaces)`
        },
        {
          title: 'TTP Hierarchical BGP Parser & pyATS Genie Diff Exclusion Pattern',
          platform: 'Python 3.11+ / TTP & pyATS Genie',
          code: `# --- 1. TTP Hierarchical Template Snippet ---
from ttp import ttp

TTP_TEMPLATE = """
<group name="vrfs*">
VRF {{ vrf }}:
  <group name="neighbors*">
  Neighbor {{ neighbor_ip | IP }} AS {{ remote_as | DIGIT }} State {{ state }} Prefixes {{ pfx_rcvd | DIGIT }}
  </group>
</group>
"""

RAW_VRF_BGP = """
VRF PROD-CORE:
  Neighbor 10.1.0.2 AS 65002 State Established Prefixes 142
  Neighbor 10.1.0.6 AS 65003 State Established Prefixes 98
"""

parser = ttp(data=RAW_VRF_BGP, template=TTP_TEMPLATE)
parser.parse()
print(parser.result(format="json")[0])

# --- 2. pyATS Genie Diff with Volatile Field Exclusions ---
# from genie.utils.diff import Diff
# diff = Diff(pre_bgp_dict, post_bgp_dict, exclude=[
#     ".*up_time.*",
#     ".*msg_rcvd.*",
#     ".*msg_sent.*",
#     ".*keepalive.*"
# ])
# diff.findDiff()
# assert not str(diff), f"Unexpected BGP state drift:\\n{diff}"`
        }
      ],
      expected: 'Simulated evidence (offline lab model): TextFSM extracts 3 interface records and identifies `["GigabitEthernet1/0/1", "Loopback0"]` as `up/up` while guarding against empty `rows`; TTP emits nested JSON `[{"vrfs": [{"vrf": "PROD-CORE", "neighbors": [{"neighbor_ip": "10.1.0.2", "remote_as": 65002, "state": "Established", "pfx_rcvd": 142}, ...]}]}]`; Genie `Diff` isolates genuine neighbor state loss while suppressing benign `up_time` drift.',
      comparisonTable: {
        title: 'CLI Parsing & Structural Comparison Approaches',
        headers: ['Approach', 'Best Structure', 'Schema Normalization', 'Primary Failure Mode'],
        rows: [
          ['Raw Regex (`re`)', 'Single scalar extraction', 'None (custom dict)', 'Breaks silently on wrapped lines or whitespace shifts'],
          ['TextFSM (`ntc-templates`)', 'Flat tabular CLI (`show ...`)', 'Per-template column headers', 'Drops wrapped rows or emits `[]` if header rule drifts'],
          ['TTP (Template Text Parser)', 'Hierarchical multi-level CLI blocks', 'Custom nested JSON/YAML', 'Indented sub-blocks require careful `<group>` scoping'],
          ['pyATS Genie (`parse`/`Diff`)', 'Full NOS operational models', 'Canonical cross-OS schema', 'False-positive diffs unless volatile counters are excluded']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Pre/post BGP validation script reports `ALL_PEERS_ESTABLISHED` even though 2 of 6 BGP peers are missing from output after an IOS-XE upgrade',
          causes: [
            'The TextFSM template missed a new column/flag or long neighbor description wrapped onto two lines, causing `ParseText()` to return `[]`.',
            'Python evaluated `all(p["state"] == "Established" for p in parsed)` on an empty list `[]`, which returns `True` in Python!'
          ],
          resolution: [
            'Always assert `len(parsed) > 0` AND compare parsed neighbor IP set strictly against expected NetBox/baseline peer set (`set(parsed_ips) == set(expected_ips)`).',
            'Add a regression fixture test in CI using actual `show` output from the upgraded NOS version before fleet rollout.'
          ]
        },
        {
          symptom: 'pyATS Genie `Diff` aborts every change window post-check even when routing and interface health are 100% healthy',
          causes: [
            '`Diff(pre, post)` was invoked without `exclude=[...]` rules, flagging normal `up_time`, `last_reset`, `in_octets`, and `msg_sent` increments as structural changes.'
          ],
          resolution: [
            'Supply explicit regex exclusions for monotonic/time fields (`".*up_time.*"`, `".*counters.*"`, `".*last_.*"`) or assert targeted protocol invariants directly.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why can `all(p["state"] == "Established" for p in parsed_rows)` create a catastrophic false-positive in a network CI validation gate?',
          a: 'In Python, `all(...)` over an empty iterable vacuously returns `True`. If a TextFSM or TTP parser fails to match a slightly changed NOS header or wrapped line and returns `[]`, a naive `all()` check declares the device healthy even when zero peers were parsed or all BGP sessions dropped. Always assert non-empty output and exact set equality against expected peers from Source of Truth.',
          difficulty: 'Principal'
        },
        {
          q: 'When should you choose TTP over TextFSM for CLI parsing?',
          a: 'TextFSM excels at flat row-by-row tables like `show ip route` or `show mac address-table`, where a single `Record` maps cleanly to one dictionary. TTP excels when CLI output or running configs are deeply nested—such as VRFs containing multiple address families, each containing multiple BGP neighbors and timers—because TTP groups mirror indentation directly into nested JSON objects.',
          difficulty: 'Senior'
        },
        {
          q: 'What makes `genie.utils.diff.Diff` safer than `difflib.unified_diff` for comparing operational state before and after a change?',
          a: 'Text-based `unified_diff` breaks whenever list ordering shifts or whitespace changes, and forces clumsy line-by-line regex filtering. Genie `Diff` compares canonical nested Python dictionaries semantically by key, and supports targeted path regex exclusions (`exclude=[".*up_time.*"]`) so monotonic counters never mask a dropped neighbor or altered next-hop.',
          difficulty: 'Senior'
        },
        {
          q: 'Why should `ntc-templates` and parser dependencies be version-pinned in automation CI pipelines?',
          a: 'Community parser updates occasionally rename dictionary keys (for example `ip_address` vs `ipaddr`) or alter `Filldown` behavior across templates. Unpinned upgrades silently break downstream assertions or Ansible filters; pinning versions and running CI fixture tests against real device captures catches schema drift before deployment.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Regression-Test TextFSM, TTP & Empty-Result Guards Against Wrapped CLI Output',
        objectives: [
          'Demonstrate how an unguarded TextFSM rule drops wrapped interface lines.',
          'Validate nested TTP grouping and explicit expected-set assertions.'
        ],
        steps: [
          'Save the TextFSM snippet locally, add a wrapped interface entry (`HundredGigE1/0/1/1` on line 1, IP/status indented on line 2), and observe the initial missed row.',
          'Update the TextFSM state machine with a two-line continuation state (`Continue` / sub-state) so both wrapped and unwrapped formats parse cleanly.',
          'Add an assertion verifying `parsed_interfaces == expected_interfaces` so empty or partial parses exit non-zero.'
        ]
      },
      references: [
        { label: 'Google TextFSM Wiki & Language Spec', url: 'https://github.com/google/textfsm/wiki' },
        { label: 'TTP (Template Text Parser) Documentation', url: 'https://ttp.readthedocs.io/en/latest/' },
        { label: 'Cisco Genie / pyATS User Guide', url: 'https://pubhub.devnetcloud.com/media/genie-docs/docs/userguide/index.html' }
      ]
    }
  );

  // ---------------------------------------------------------------------------
  // 3. auto-nornir-jinja2-idempotency
  // ---------------------------------------------------------------------------
  addTopic(
    automation,
    autoIacCat,
    subPythonOrch,
    {
      id: 'auto-nornir-jinja2-idempotency',
      title: 'Nornir 3 Workflow Design: Inventory Plugins, Jinja2 Rendering & napalm_configure Replace Idempotency',
      level: 'Principal',
      studyTime: '3h',
      tags: ['Nornir 3', 'Jinja2', 'NAPALM', 'Idempotency', 'StrictUndefined', 'Diff', 'Rollback'],
      reviewDate: '2026-12-17',
      designBrief: 'Structure Nornir 3 pipelines using dynamic NetBox inventories, Jinja2 StrictUndefined with sorted deterministic loops, and NAPALM compare_config/replace dry-run gates with rollback.',
      overview: 'Nornir 3 brings native Python debugging, composable inventory plugins, and sub-minute multi-threaded execution without Ansible YAML loop overhead. However, fast multi-threaded deployment amplifies mistakes unless Jinja2 templates enforce `StrictUndefined` and deterministic sorting, inventory groups inherit defaults cleanly, and `napalm_configure` executes `--dry-run` diff inspection before choosing between `replace=False` (merge) and `replace=True` (full golden config replacement).',
      keyConcepts: [
        {
          term: 'Nornir 3 Inventory Hierarchy & Plugins',
          detail: 'Nornir resolves variables hierarchically from `hosts` -> `groups` (ordered) -> `defaults`, or dynamically via `NetBoxInventory2` (`nornir_netbox`). Filtering with `nr.filter(F(role="leaf") & F(site="dc1") & ~F(status="maintenance"))` scopes execution cleanly to specific failure domains.'
        },
        {
          term: 'Strict Jinja2 Rendering (`StrictUndefined` + Sorted Loops)',
          detail: 'Default Jinja2 silently renders missing variables (`{{ bgp_asn }}`) as empty strings—producing invalid CLI like `router bgp `! Always instantiate `Environment(undefined=StrictUndefined, trim_blocks=True, lstrip_blocks=True)` and pipe dictionaries/sets through `| dictsort` or `| sort` so API ordering jitter never triggers false config diffs.'
        },
        {
          term: 'NAPALM Merge (`replace=False`) vs Golden Replace (`replace=True`)',
          detail: '`replace=False` merges lines cleanly for incremental changes (e.g., adding NTP/ACL entries) but NEVER removes stale rogue lines. `replace=True` performs full configuration replacement (`configure replace` on IOS-XE / `configure session` on EOS / `commit replace` on Junos)—eliminating config drift completely, provided 100% of management, AAA, VRF, and PKI blocks are rendered in the golden template!'
        },
        {
          term: 'Dry-Run Diff Gate & Aggregate Result Checking',
          detail: 'Every Nornir deployment workflow runs a `dry_run=True` phase first (`napalm_configure` returns `result.diff`), failing closed if unexpected deletions (like removing `interface Loopback0` or `router bgp`) appear in the diff. Always inspect `result.failed_hosts` after every wave before proceeding.'
        }
      ],
      architectureDetails: [
        'Wave Execution via Runner Discipline: Never run `ThreadedRunner(num_workers=50)` directly across both members of an MLAG/vPC/SVL pair or across all WAN borders simultaneously. Group inventory by failure-domain `wave` (`wave_a`, `wave_b`), execute `wave_a` -> run automated `napalm_get` health gate -> require pass before running `wave_b`.',
        'Why Golden Replace (`replace=True`) Needs Day-0 Management Invariants: When `napalm_configure(replace=True)` executes IOS-XE `configure replace`, any configuration block omitted from the rendered candidate (including `ip ssh`, `aaa`, `username`, `crypto pki`, or management VRF routes) will be deleted immediately—permanently severing SSH access unless an automated rollback timer (`archive` / `commit confirmed`) recovers the box.',
        'Preconditions & Operational Risk Warning: Before enabling `replace=True` in production, validate that IOS-XE `archive` rollback (`path flash:archive`) is configured, test the full candidate config against a lab/Batfish snapshot, and require human or automated diff inspection whenever `diff` deletes L3 interfaces, BGP peers, or AAA lines. Never instantiate `StrictUndefined`-less Jinja2 in automated pushes.',
        'Deterministic Rollback: Save the pre-change running configuration via `napalm_get(getters=["config"])` locally as a timestamped artifact before touching the device. On EOS/Junos/IOS-XE, stage candidate changes inside transactional checkpoints or `archive` revert timers (`configure replace flash:pre.cfg force` or `rollback 1`) so an unreachable management plane self-heals within 5–10 minutes.'
      ],
      cliConfigs: [
        {
          title: 'Nornir 3 Jinja2 StrictUndefined Render & NAPALM Dry-Run Diff Gate (Python)',
          platform: 'Python 3.11+ / Nornir 3 / nornir-napalm / Jinja2',
          code: `from jinja2 import Environment, StrictUndefined
from nornir import InitNornir
from nornir.core.filter import F
from nornir_napalm.plugins.tasks import napalm_configure, napalm_get

ENV = Environment(undefined=StrictUndefined, trim_blocks=True, lstrip_blocks=True)

NTP_TEMPLATE = ENV.from_string("""! Managed by Nornir — deterministic sorted order
{% for srv in ntp_servers | sort %}
ntp server vrf {{ mgmt_vrf }} {{ srv }}
{% endfor %}
""")

def deploy_ntp_wave(task, dry_run: bool = True):
    # Render strictly; raises UndefinedError immediately if mgmt_vrf/ntp_servers missing
    cfg = NTP_TEMPLATE.render(
        mgmt_vrf=task.host["mgmt_vrf"],
        ntp_servers=task.host["ntp_servers"],
    )
    pre = task.run(task=napalm_get, getters=["ntp_stats"])
    res = task.run(
        task=napalm_configure,
        configuration=cfg,
        replace=False,
        dry_run=dry_run,
    )
    # Fail closed if dangerous deletions appear unexpectedly in diff
    if "-router bgp" in (res.diff or "") or "-aaa " in (res.diff or ""):
        raise RuntimeError(f"Unsafe deletion detected in diff on {task.host.name}")
    return {"pre_ntp": pre.result, "diff": res.diff}

# nr = InitNornir(config_file="config.yaml")
# wave_a = nr.filter(F(role="leaf") & F(wave="a"))
# result = wave_a.run(task=deploy_ntp_wave, dry_run=True)`
        },
        {
          title: 'Nornir 3 config.yaml & Failure-Domain Inventory Structure',
          platform: 'YAML (Nornir 3 Inventory)',
          code: `# config.yaml
inventory:
  plugin: SimpleInventory
  options:
    host_file: inventory/hosts.yaml
    group_file: inventory/groups.yaml
    defaults_file: inventory/defaults.yaml
runner:
  plugin: threaded
  options:
    num_workers: 20

---
# inventory/hosts.yaml (excerpt showing failure-domain wave tags)
leaf-01a:
  hostname: 10.250.10.11
  platform: ios
  groups: [dc1_leaf]
  data:
    wave: a
    mgmt_vrf: Mgmt-intf
    ntp_servers: ["10.250.0.10", "10.250.0.11"]
leaf-01b:
  hostname: 10.250.10.12
  platform: ios
  groups: [dc1_leaf]
  data:
    wave: b
    mgmt_vrf: Mgmt-intf
    ntp_servers: ["10.250.0.10", "10.250.0.11"]`
        }
      ],
      expected: 'Simulated evidence (offline lab model): Jinja2 renders `ntp server vrf Mgmt-intf 10.250.0.10` and `10.250.0.11` identically across repeated runs (`diff == ""` after first convergence); omitting `mgmt_vrf` raises `jinja2.exceptions.UndefinedError: \'mgmt_vrf\' is undefined` before any SSH session opens; any unexpected `-router bgp` line in `res.diff` aborts the task before `dry_run=False`.',
      comparisonTable: {
        title: 'NAPALM Configuration Strategies in Nornir',
        headers: ['Mode', 'Drift Removal', 'Mgmt Lockout Risk', 'Prerequisite'],
        rows: [
          ['`replace=False` (Merge)', 'No (adds/overwrites matching stanzas only)', 'Low', 'Cleanup tasks needed for deprecated lines'],
          ['`replace=True` (Full Replace)', 'Yes (100% declarative running == intent)', 'High if golden template omits AAA/mgmt', 'Full-device golden templates + `archive` / checkpoint rollback'],
          ['Scoped `replace` / Config Session', 'Yes within feature or transactional session', 'Medium', 'EOS `configure session` / Junos `commit confirmed`']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Nornir `napalm_configure(dry_run=True)` reports non-empty ACL/BGP diffs on every single CI run even though no intent changed',
          causes: [
            'Jinja2 iterated over unsorted NetBox API results or Python `set` objects, reordering ACEs or neighbor statements on each render.',
            'Or IOS-XE canonicalizes syntax (e.g., expanding `/24` to `255.255.255.0` or stripping default metrics) differently from the template text.'
          ],
          resolution: [
            'Sort all deterministic lists/dicts in Jinja2 (`| sort`, `| dictsort(by="key")`) and match the exact canonical CLI syntax the OS emits in `show running-config`.'
          ]
        },
        {
          symptom: 'After switching a fleet task from `replace=False` to `replace=True`, switches lose SSH and TACACS+ immediately after commit',
          causes: [
            'The golden Jinja2 template focused on L2/L3 interfaces and omitted `ip ssh`, `aaa new-model`, `line vty`, or `crypto pki` statements, which `configure replace` purged.'
          ],
          resolution: [
            'Revert via pre-configured IOS-XE `archive` rollback timer or OOB console (`configure replace flash:baseline.cfg force`), then render 100% of Day-0/mgmt/AAA blocks inside the golden template and validate diffs in `dry_run=True` first.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why is `StrictUndefined` mandatory in Jinja2 network configuration templates?',
          a: 'Default Jinja2 (`Undefined`) silently evaluates missing host variables as empty strings. A typo like `{{ bgp_peer_ip }}` renders `neighbor  remote-as 65001` or `switchport access vlan `, which can fail mid-push or configure default VLAN 1 silently. `StrictUndefined` crashes rendering locally in CI before any device connection is opened.',
          difficulty: 'Senior'
        },
        {
          q: 'What is the difference between `napalm_configure(replace=False)` and `replace=True`, and when is `replace=True` dangerous?',
          a: '`replace=False` merges lines incrementally—safe for targeted updates but unable to remove orphaned ACLs or stale static routes. `replace=True` replaces the entire running configuration with the rendered candidate, achieving 100% drift elimination; however, omitting any baseline AAA, SSH, VRF, or PKI block causes `configure replace` to erase management access immediately.',
          difficulty: 'Principal'
        },
        {
          q: 'How do you prevent Nornir `ThreadedRunner` from causing a dual-chassis outage on MLAG/vPC/SVL distribution switches?',
          a: 'Do not run `nr.run()` across the entire inventory blindly. Partition hosts by failure-domain `wave` (`wave="a"`, `wave="b"`), execute Wave A first, run a `napalm_get` / pyATS validation gate confirming LACP/BGP/MLAG stability, and abort before Wave B starts if any assertion fails.',
          difficulty: 'Principal'
        },
        {
          q: 'Why can a valid Jinja2 template still produce noisy diffs on every `napalm_configure(dry_run=True)` check?',
          a: 'If the template uses non-canonical CLI formatting (e.g., `permit tcp any any eq 443` when IOS-XE stores `eq www` or `443` differently, or unsorted JSON sets from an API), the candidate text never matches `show running-config` byte-for-byte. Sorting loops and aligning to canonical NOS output fixes idempotency.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Enforce Jinja2 StrictUndefined & Safe Diff Guards in Nornir',
        objectives: [
          'Catch missing host variables at render time using `StrictUndefined`.',
          'Prove deterministic template output across randomized input orderings.'
        ],
        steps: [
          'Run the Python Jinja2 snippet with `ntp_servers` ordered randomly; verify `| sort` guarantees identical rendered output every run.',
          'Remove `mgmt_vrf` from the host dict and verify `StrictUndefined` raises an explicit exception before transport.',
          'Simulate a `res.diff` containing `-router bgp 65001` and verify the diff guard aborts before deployment.'
        ]
      },
      references: [
        { label: 'Nornir Framework Official Documentation', url: 'https://nornir.readthedocs.io/en/latest/' },
        { label: 'NAPALM Network Automation Documentation', url: 'https://napalm.readthedocs.io/en/latest/' },
        { label: 'Jinja2 Template Designer Documentation', url: 'https://jinja.palletsprojects.com/en/stable/' }
      ]
    }
  );

  // ---------------------------------------------------------------------------
  // 4. auto-ansible-collections-checkmode
  // ---------------------------------------------------------------------------
  addTopic(
    automation,
    autoIacCat,
    subPythonOrch,
    {
      id: 'auto-ansible-collections-checkmode',
      title: 'Enterprise Ansible cisco.ios / arista.eos / paloaltonetworks.panos Check-Mode Diffs & Idempotent Resource Modules',
      level: 'Senior',
      studyTime: '3h',
      tags: ['Ansible', 'cisco.ios', 'arista.eos', 'paloaltonetworks.panos', 'Check Mode', 'Resource Modules'],
      reviewDate: '2026-12-17',
      designBrief: 'Use declarative Ansible Network Resource Modules (merged/replaced/overridden/gathered) rather than raw *_config line edits, understand check-mode blind spots, and guard PAN-OS commits cleanly.',
      overview: 'Legacy Ansible `ios_config` / `eos_config` playbooks depend on fragile text-block matching that leaves orphaned lines behind or reports false changes. Modern Ansible Certified Content Collections (`cisco.ios`, `arista.eos`, `paloaltonetworks.panos`) introduce schema-driven Resource Modules supporting structured state operations (`merged`, `replaced`, `overridden`, `deleted`, `gathered`, `rendered`, `parsed`) plus `--check --diff` previews—when paired with an understanding of check-mode coverage gaps and firewall commit semantics.',
      keyConcepts: [
        {
          term: 'Resource Module States (`merged`, `replaced`, `overridden`, `gathered`)',
          detail: '`merged` adds/updates only declared attributes; `replaced` replaces full configuration of the *listed* resource instances (e.g., `GigabitEthernet1/0/1`); `overridden` removes ANY unlisted instances on the device (dangerous for `l3_interfaces` if mgmt isn’t modeled!); `gathered` exports live structured YAML facts directly into Git.'
        },
        {
          term: 'Check-Mode (`--check --diff`) Coverage Boundaries',
          detail: 'Resource Modules compute structured diffs accurately in `--check` mode by comparing `gathered` facts against `want`. Conversely, imperative modules like `cli_command`, `ios_command`, or `panos_commit_firewall` skip execution (`skipped`) or cannot simulate candidate commit validation (`Device > Setup > Operations`) in `--check` mode.'
        },
        {
          term: 'PAN-OS XML/REST API & Commit Lock Mechanics',
          detail: 'Unlike IOS-XE where config lines take effect immediately, `paloaltonetworks.panos` stages candidate XML over HTTPS (`provider` or `httpapi`). Changes do NOT impact traffic until `panos_commit_firewall` / `panos_commit_push` runs—and GUI admins holding a config lock (`Panorama > Commit > Lock Management`) will block Ansible commits unless locks are coordinated.'
        },
        {
          term: 'Connection Plugins (`network_cli`, `httpapi`, `netconf`)',
          detail: '`ansible.netcommon.network_cli` drives SSH terminal interactions (`cisco.ios`, `arista.eos` CLI); `httpapi` uses HTTPS JSON-RPC (`arista.eos` eAPI, `arubanetworks.aoscx` REST); `netconf` speaks RFC 6241 XML over TCP/830 (`junipernetworks.junos`). Never store clear-text `ansible_password` in inventory—inject via Vault/OIDC.'
        }
      ],
      architectureDetails: [
        'Preventing `state: overridden` Outages via Baseline `gathered` Audits: Before switching any production role from `merged` to `overridden` (especially on `ios_vlans`, `ios_l3_interfaces`, or `eos_bgp_address_family`), run `state: gathered` first and reconcile 100% of active interfaces/VLANs—including `Loopback0`, SVI uplinks, and management ports—into source-of-truth variables.',
        'PAN-OS Check-Mode & Candidate Validation Workflow: In Palo Alto automation (`paloaltonetworks.panos`), GUI administrators manage policies under `Policies > Security` and `Panorama > Commit > Push to Devices`. Playbooks should stage objects/rules via `panos_security_rule`, gate `panos_commit_firewall` behind `when: not ansible_check_mode`, and check `panos_check_firewall` readiness before committing.',
        'Preconditions & Operational Risk Warning: Running `ios_l3_interfaces` or `eos_l2_interfaces` with `state: overridden` when an undocumented uplink or OOB interface is missing from `host_vars` will immediately delete its IP/VLAN and sever management connectivity. Similarly, running `--check` without `--diff` hides which specific interfaces or rules would be deleted.',
        'Deterministic Rollback: For IOS-XE/EOS, enable `backup: yes` on `*_config` or execute pre-change `ios_config` / `eos_config` snapshot save (`save_when: modified` only after post-checks pass, leaving `startup-config` clean for reload recovery!). On PAN-OS, snapshot candidate/running config (`panos_export`) and execute `load config version` or `revert` via `panos_op` / GUI `Device > Setup > Operations > Revert to last saved configuration`.'
      ],
      cliConfigs: [
        {
          title: 'Idempotent Resource Modules (cisco.ios & arista.eos) with Check-Mode Diff Gate',
          platform: 'Ansible Core 2.16+ (cisco.ios / arista.eos)',
          code: `---
- name: Idempotent VLAN & L3 Interface Enforcement (Check-Mode Safe)
  hosts: campus_and_dc
  gather_facts: false
  tasks:
    - name: Gather current L3 interfaces before proposing changes
      cisco.ios.ios_l3_interfaces:
        state: gathered
      register: current_l3
      when: ansible_network_os == 'cisco.ios.ios'

    - name: Enforce modeled L3 interfaces using replaced (never blind overridden!)
      cisco.ios.ios_l3_interfaces:
        config:
          - name: Loopback0
            ipv4:
              - address: 10.255.0.10/32
          - name: HundredGigE1/0/1
            ipv4:
              - address: 10.10.0.1/31
        state: replaced
      when: ansible_network_os == 'cisco.ios.ios'

    - name: Enforce Arista EOS VLANs declaratively via eAPI httpapi
      arista.eos.eos_vlans:
        config:
          - vlan_id: 110
            name: CORP_USERS
            state: active
          - vlan_id: 120
            name: VOICE_UC
            state: active
        state: merged
      when: ansible_network_os == 'arista.eos.eos'

# Dry-run execution:
# ansible-playbook -i inventory.yml site-net.yml --check --diff`
        },
        {
          title: 'Palo Alto PAN-OS Idempotent Security Policy & Gated Commit Playbook',
          platform: 'Ansible (paloaltonetworks.panos Collection)',
          code: `---
# GUI Equivalent: Policies > Security & Commit > Commit (validate readiness first)
- name: Stage PAN-OS Security Rule & Gated Commit
  hosts: panos_firewalls
  connection: local
  gather_facts: false
  vars:
    pan_provider:
      ip_address: "\{{ ansible_host }}"
      api_key: "\{{ lookup('env', 'PANOS_API_KEY') }}"
  tasks:
    - name: Ensure firewall has no pending blocking locks before staging
      paloaltonetworks.panos.panos_check_firewall:
        provider: "\{{ pan_provider }}"
        timeout: 60

    - name: Idempotently create/update App-ID rule (never hits data plane until commit!)
      paloaltonetworks.panos.panos_security_rule:
        provider: "\{{ pan_provider }}"
        rule_name: "ALLOW-APP-TO-DB-TLS"
        source_zone: ["app-tier"]
        destination_zone: ["db-tier"]
        source_ip: ["10.40.10.0/24"]
        destination_ip: ["10.40.20.10"]
        application: ["ssl", "postgresql"]
        service: ["application-default"]
        action: "allow"
        group_profile: "Strict-Best-Practice"
        state: "present"
      register: rule_stage

    - name: Commit only when rules changed AND NOT running in --check mode
      paloaltonetworks.panos.panos_commit_firewall:
        provider: "\{{ pan_provider }}"
        description: "Ansible CI change \{{ lookup('env', 'GIT_SHA') | default('manual') }}"
      when:
        - rule_stage.changed
        - not ansible_check_mode`
        }
      ],
      expected: 'Simulated evidence (offline lab model): Running `ansible-playbook site-net.yml --check --diff` prints exact structured before/after YAML diffs for `ios_l3_interfaces` (`state: replaced`) without modifying device running-config, and `panos_commit_firewall` evaluates `skipping` when `ansible_check_mode` is `true` while reporting exact rule additions staged.',
      comparisonTable: {
        title: 'Ansible Resource Module States & Blast Radius',
        headers: ['State', 'Behavior on Declared Items', 'Behavior on Undeclared Items', 'Risk Level'],
        rows: [
          ['`merged`', 'Adds/updates specified keys only', 'Left untouched', 'Low (incremental safe)'],
          ['`replaced`', 'Replaces all sub-attributes of listed item (e.g., 1 interface)', 'Unlisted interfaces/VLANs untouched', 'Medium (scoped replacement)'],
          ['`overridden`', 'Replaces all listed items', 'DELETES all unlisted interfaces/VLANs!', 'High (requires 100% baseline coverage)'],
          ['`gathered`', 'Read-only export of live state as Ansible YAML', 'No changes made', 'Zero (ideal for drift audits & onboarding)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Executing `ios_l3_interfaces` with `state: overridden` during a small VLAN addition immediately drops management connectivity to the switch',
          causes: [
            '`state: overridden` instructs Ansible to enforce the declared list as the ONLY L3 interfaces on the device—deleting `Loopback0`, `Vlan99` management SVI, or `Mgmt-intf` because they were omitted from the playbook.'
          ],
          resolution: [
            'Use `state: replaced` when modifying specific interfaces, or first export the full baseline via `state: gathered` and protect management interfaces in `host_vars`.'
          ]
        },
        {
          symptom: 'Ansible `--check` passed with `failed=0`, yet the actual production run failed at `panos_commit_firewall` with `Commit failed: another administrator holds a lock`',
          causes: [
            '`panos_commit_firewall` was skipped during `--check`, and `--check` does not detect active Panorama/GUI candidate locks or semantic cross-rule validation errors.'
          ],
          resolution: [
            'Run `panos_check_firewall` pre-flight, coordinate Panorama/GUI locks (`Commit > Lock Management`), and execute `validate` job (`show jobs id`) on a staging firewall/Panorama before production push.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Explain the critical operational difference between `state: replaced` and `state: overridden` in Ansible Network Resource Modules.',
          a: '`state: replaced` scopes its full-state replacement strictly to the specific resource instances listed in your playbook (for example, resetting all IPv4/IPv6 attributes on `GigabitEthernet1/0/1` while leaving every other interface untouched). `state: overridden` enforces the playbook as the complete truth for the entire resource type across the whole device—removing IPs or deleting VLANs on any unlisted interface.',
          difficulty: 'Principal'
        },
        {
          q: 'Why can `ansible-playbook --check` report zero failures while still hiding a breaking configuration error?',
          a: 'Modules like `command`, `cli_command`, or `panos_commit_firewall` either skip in check mode or cannot simulate device-side semantic commit validation (such as duplicate router-IDs, Panorama shared object locks, or dependent tasks needing registered variables from skipped steps). Check mode validates template syntax and resource diffs, not full control-plane acceptance.',
          difficulty: 'Senior'
        },
        {
          q: 'Why should `save_when: modified` in `ios_config`/`eos_config` be deferred until post-change validation passes?',
          a: 'If a change breaks remote management reachability and you saved `running-config` to `startup-config` automatically, a scheduled power-cycle or reload recovers into the broken configuration. Deferring `copy running startup` until after pyATS/reachability checks pass preserves `startup-config` as an instant hardware-reload rollback safety net.',
          difficulty: 'Principal'
        },
        {
          q: 'How do you bootstrap an existing brownfield switch fleet into idempotent Ansible Resource Modules safely?',
          a: 'Run a read-only playbook with `state: gathered` across all resource modules (`interfaces`, `l2_interfaces`, `l3_interfaces`, `vlans`, `bgp_global`) to dump live state into structured YAML, commit it to Git as `host_vars`, then run `--check --diff` to confirm zero unintended changes before enforcing.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Compare Resource Module States & Check-Mode Behavior Offline',
        objectives: [
          'Distinguish `merged`, `replaced`, and `overridden` impacts using `ansible-playbook --check --diff`.',
          'Gate commit actions safely when `ansible_check_mode` is true.'
        ],
        steps: [
          'Run `cisco.ios.ios_l3_interfaces` with `state: gathered` against a disposable virtual IOS-XE target (or inspect `rendered` state offline with `state: rendered`).',
          'Test `state: replaced` vs `state: overridden` with `--check --diff` on an interface list missing `Loopback0` and observe the proposed deletion warning.',
          'Confirm `when: not ansible_check_mode` skips commit tasks cleanly during dry-run checks.'
        ]
      },
      references: [
        { label: 'Ansible Playbook Check Mode & Diff Guide', url: 'https://docs.ansible.com/ansible/latest/playbook_guide/playbooks_checkmode.html' },
        { label: 'Ansible cisco.ios Certified Collection Docs', url: 'https://docs.ansible.com/ansible/latest/collections/cisco/ios/index.html' },
        { label: 'Ansible arista.eos Certified Collection Docs', url: 'https://docs.ansible.com/ansible/latest/collections/arista/eos/index.html' },
        { label: 'Palo Alto Networks PAN-OS Ansible Collection Docs', url: 'https://pan.dev/ansible/docs/panos/' }
      ]
    }
  );

  // ---------------------------------------------------------------------------
  // 5. auto-terraform-cloud-net-state
  // ---------------------------------------------------------------------------
  addTopic(
    automation,
    autoIacCat,
    subStateTwin,
    {
      id: 'auto-terraform-cloud-net-state',
      title: 'Terraform / OpenTofu State Locking, Remote Backends, moved Refactoring & Drift Detection for Cloud Transit',
      level: 'Principal',
      studyTime: '3h',
      tags: ['Terraform', 'OpenTofu', 'State Locking', 'moved', 'Drift Detection', 'Cloud Transit', 'Lifecycle'],
      reviewDate: '2026-12-17',
      designBrief: 'Protect cloud Transit Gateways and ExpressRoute/Direct Connect state with remote locking and prevent_destroy, refactor module addresses via moved/import blocks without outages, and automate plan-based drift detection.',
      overview: 'In cloud networking (AWS Transit Gateway, Direct Connect VIFs, Azure Virtual WAN, GCP Cloud Router), Terraform/OpenTofu state maps declarative HCL to live SDN resources. Refactoring a module name carelessly or running two concurrent CI jobs without state locking can trigger `destroy` + `recreate` of production Transit Gateways—causing immediate multi-region outages. Principal engineers govern remote locked/encrypted state, use declarative `moved` / `import` blocks for zero-downtime refactoring, guard core transit with `prevent_destroy`, and run scheduled `plan -detailed-exitcode` drift checks.',
      keyConcepts: [
        {
          term: 'Remote Backends, State Locking & Encryption',
          detail: 'Never store `.tfstate` in Git (contains sensitive BGP MD5 keys, PSKs, and IP maps). Store state in remote versioned backends (`s3` with `use_lockfile = true` / DynamoDB or `azurerm` blob lease) so concurrent pipelines serialize cleanly. OpenTofu 1.7+ natively supports client-side AES-GCM `encryption` blocks on state and plan files.'
        },
        {
          term: 'Zero-Downtime Refactoring (`moved {}` & `import {}`)',
          detail: 'Renaming a resource or wrapping standalone VPC/TGW attachments inside a reusable `module` changes the state address. Without a `moved { from = ... to = ... }` block, Terraform plans to DESTROY the live attachment and create a new one! `import {}` brings click-ops resources cleanly into state without risky legacy `terraform import` CLI mutations.'
        },
        {
          term: 'Lifecycle Guardrails (`prevent_destroy` & `create_before_destroy`)',
          detail: 'Adding `lifecycle { prevent_destroy = true }` on critical `aws_ec2_transit_gateway`, `aws_dx_gateway`, or `azurerm_express_route_circuit` resources forces `terraform plan` to abort with an explicit error rather than proposing replacement—blocking accidental outages caused by immutable attribute edits (like changing CIDR or ASN).'
        },
        {
          term: 'Automated Drift Detection (`-detailed-exitcode`)',
          detail: 'Scheduled CI cron runs `terraform plan -input=false -refresh-only -detailed-exitcode` (or full `plan`). Exit code `0` = no drift, `1` = API/auth failure, `2` = live out-of-band console edits detected (alert & open review PR; never auto-apply blindly over an active incident hotfix!).'
        }
      ],
      architectureDetails: [
        'Blast-Radius State Segmentation: Never place an entire global AWS/Azure estate inside one monolithic state file! Split state by layer and failure domain: `01-core-transit-tgw` (rarely changes, strict `prevent_destroy`), `02-inspection-fw`, and per-region/per-spoke `03-spoke-vpcs` connected via `terraform_remote_state` or data sources.',
        'Saved Plan Integrity (`-out=tfplan`): An approved PR plan can diverge if someone modifies console routes or merges another PR before `apply`. Bind CI `apply` strictly to the cryptographically hashed saved plan artifact (`terraform apply -input=false tfplan`) generated during the PR review stage.',
        'Preconditions & Operational Risk Warning: Running `terraform force-unlock <LOCK_ID>` without first verifying that no other CI runner or engineer process is actively applying will split-brain state writes and orphan cloud transit gateways. Likewise, editing immutable attributes (such as `amazon_side_asn` or `vpc_id`) without `prevent_destroy` schedules a silent delete-and-recreate.',
        'Deterministic Rollback: Enable object versioning on the S3/Azure Storage state bucket so corrupted state metadata can be restored to an exact prior object version (`aws s3api list-object-versions`). Because `terraform apply` does not auto-rollback a half-failed cloud apply, keep state files small per layer and capture `terraform show -json tfplan` pre-apply to construct compensating rollbacks cleanly.'
      ],
      cliConfigs: [
        {
          title: 'Locked Remote State, prevent_destroy Guard & moved/import Refactoring',
          platform: 'Terraform 1.8+ / OpenTofu 1.8+ (HCL)',
          code: `terraform {
  required_version = ">= 1.7.0"
  backend "s3" {
    bucket       = "corp-netops-tfstate-prod"
    key          = "transit/eu-west-1/tgw.tfstate"
    region       = "eu-west-1"
    encrypt      = true
    use_lockfile = true
  }
}

# Zero-downtime refactor: move standalone TGW resource into module.transit_hub
moved {
  from = aws_ec2_transit_gateway.core
  to   = module.transit_hub.aws_ec2_transit_gateway.this
}

# Declarative import of existing Direct Connect Gateway created via Console
import {
  to = aws_dx_gateway.corp_dxgw
  id = "11112222-3333-4444-5555-666677778888"
}

resource "aws_dx_gateway" "corp_dxgw" {
  name            = "corp-global-dxgw"
  amazon_side_asn = "64512"

  lifecycle {
    prevent_destroy = true
  }
}`
        },
        {
          title: 'CI Plan Inspection Gate Blocking Destructive Transit Actions & Drift Cron',
          platform: 'Bash / jq / Terraform CLI',
          code: `#!/usr/bin/env bash
set -euo pipefail

status=0
terraform plan -input=false -detailed-exitcode -out=tfplan || status=\$?

case "\$status" in
  0) echo "CLEAN: Zero infrastructure drift or pending changes."; exit 0 ;;
  1) echo "ERROR: Terraform plan failed (syntax or auth error)."; exit 1 ;;
  2)
    echo "CHANGES_DETECTED: Auditing plan JSON for destructive actions..."
    destructive=\$(terraform show -json tfplan | jq '[.resource_changes[]? | select(.change.actions | index("delete") or index("replace"))] | length')
    if [ "\$destructive" -gt 0 ]; then
      echo "BLOCKED: \$destructive destructive delete/replace actions require Principal Architect sign-off!"
      exit 2
    fi
    echo "SAFE_ADD_UPDATE: Plan passed automated non-destructive check."
    ;;
esac`
        }
      ],
      expected: 'Simulated evidence (offline lab model): `terraform plan -detailed-exitcode` exits `2` when `moved {}` relocates `aws_ec2_transit_gateway.core` into `module.transit_hub`, showing `0 to add, 0 to change, 0 to destroy` (`# has moved to ...`), and the JSON plan gate reports `SAFE_ADD_UPDATE` while blocking any `delete`/`replace` action on protected transit gateways.',
      comparisonTable: {
        title: 'Terraform / OpenTofu State Safety Mechanisms',
        headers: ['Mechanism', 'Purpose', 'Prevents Outage When...'],
        rows: [
          ['Remote State Locking', 'Serializes state writes across runners/engineers', 'Two PRs merge concurrently and try modifying the same TGW route table'],
          ['`moved {}` Block', 'Rebinds state address declaratively in Git', 'Refactoring flat HCL files into reusable modules without recreating live resources'],
          ['`prevent_destroy = true`', 'Aborts plan if destroy/replace is proposed', 'Modifying an immutable attribute like `amazon_side_asn` or `vpc_id`'],
          ['`plan -detailed-exitcode` + `jq`', 'Distinguishes clean (0), error (1), and drift/change (2)', 'Scheduled drift detection catches out-of-band console UDR/SG hotfixes']
        ]
      },
      troubleshooting: [
        {
          symptom: 'After renaming a Terraform module from `module "tgw_eu"` to `module "transit_eu"`, `terraform plan` schedules destruction of the live Transit Gateway and all 40 VPC attachments',
          causes: [
            'Terraform maps HCL resource addresses in `.tfstate` by full module path; renaming the module makes Terraform view the old path as orphaned (`destroy`) and the new path as missing (`create`).'
          ],
          resolution: [
            'Add a `moved { from = module.tgw_eu to = module.transit_eu }` block, run `terraform plan`, and verify `0 to destroy` before applying.',
            'Keep `lifecycle { prevent_destroy = true }` on core transit resources so this mistake fails immediately during planning.'
          ]
        },
        {
          symptom: 'All cloud network pipelines fail with `Error acquiring the state lock` after a CI runner crashed mid-plan',
          causes: [
            'A killed runner left a stale lock entry in the remote backend (`s3` `.tflock` / DynamoDB / Azure Blob lease).'
          ],
          resolution: [
            'Confirm in CI/CD logs that zero jobs are actually running against that state key (`Who` + `Created` timestamp in lock error).',
            'Only after confirming zero active writers, run `terraform force-unlock <LOCK_ID>` and re-run `terraform plan` cleanly.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why can refactoring Terraform directory or module names cause a catastrophic network outage, and how does `moved {}` prevent it?',
          a: 'Terraform tracks resources in `.tfstate` by exact HCL address (`module.old.aws_ec2_transit_gateway.main`). Renaming the module causes Terraform to interpret the old address as deleted and the new address as brand new—scheduling live TGW/VPN destruction and recreation. A `moved { from = ... to = ... }` block updates the state pointer in-place with zero API mutations to live cloud infrastructure.',
          difficulty: 'Principal'
        },
        {
          q: 'Why is a monolithic single `.tfstate` file an anti-pattern for enterprise cloud networking?',
          a: 'One state file couples critical shared infrastructure (Transit Gateways, Direct Connect, Inspection Firewalls) with high-churn spoke VPCs/Subnets. A lock or bug in one spoke blocks all regions, API refresh takes minutes, and any apply risk touches the global backbone. Splitting state by tier and region limits blast radius cleanly.',
          difficulty: 'Senior'
        },
        {
          q: 'What should a scheduled drift-detection cron job do when `terraform plan -detailed-exitcode` returns exit code `2`?',
          a: 'It should alert the network team and open a review ticket/PR showing the exact JSON diff—NEVER run `terraform apply -auto-approve` automatically! Exit code `2` during an incident may reflect an intentional emergency console route bypass made by on-call engineers that auto-apply would revert mid-outage.',
          difficulty: 'Principal'
        },
        {
          q: 'Why must `terraform apply` always consume a saved plan artifact (`tfplan`) generated during review rather than re-planning?',
          a: 'Between PR approval and merge/apply, external console drift or upstream module updates could change planned operations from an innocent route update to a destructive replacement. Applying the exact reviewed `tfplan` artifact guarantees deterministic execution.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Refactor HCL Safely with moved {} & Inspect JSON Plan Gates Offline',
        objectives: [
          'Prove `moved {}` relocates state addresses with `0 to destroy`.',
          'Test the `-detailed-exitcode` + `jq` CI gate against simulated non-destructive vs destructive plans.'
        ],
        steps: [
          'In a disposable local directory using `terraform_data` (or `null_resource`), create `terraform_data.hub` and run `terraform apply -auto-approve`.',
          'Rename it to `terraform_data.core_hub` WITHOUT `moved {}`, run `terraform plan`, and observe the proposed destroy + create.',
          'Add `moved { from = terraform_data.hub to = terraform_data.core_hub }`, re-run `terraform plan -detailed-exitcode`, and confirm `0 to destroy`.'
        ]
      },
      references: [
        { label: 'Terraform State Management & Locking Docs', url: 'https://developer.hashicorp.com/terraform/language/state' },
        { label: 'Terraform Refactoring with moved Blocks', url: 'https://developer.hashicorp.com/terraform/language/modules/develop/refactoring' },
        { label: 'OpenTofu State & Encryption Documentation', url: 'https://opentofu.org/docs/language/state/' }
      ]
    }
  );

  // ---------------------------------------------------------------------------
  // 6. auto-netbox-graphql-webhooks
  // ---------------------------------------------------------------------------
  addTopic(
    automation,
    autoIacCat,
    subStateTwin,
    {
      id: 'auto-netbox-graphql-webhooks',
      title: 'NetBox GraphQL Queries, Config Contexts, Webhooks -> FastAPI Reconciliation & Schema Enforcement',
      level: 'Principal',
      studyTime: '3h',
      tags: ['NetBox', 'GraphQL', 'Webhooks', 'FastAPI', 'Config Contexts', 'HMAC', 'Source of Truth'],
      reviewDate: '2026-12-17',
      designBrief: 'Eliminate N+1 REST API bottlenecks with single-roundtrip NetBox GraphQL queries, govern hierarchical Config Context merges, verify Webhook HMAC-SHA512 signatures in FastAPI, and enforce Pydantic/validator contracts before pushing configs.',
      overview: 'Using NetBox solely as a passive IP spreadsheet wastes its value as an active Source of Truth (SoT). Senior automation architects extract full device topologies, interfaces, BGP sessions, and merged Config Contexts in a single GraphQL roundtrip, enforce data hygiene with NetBox Custom Validators and Pydantic schemas, and connect NetBox Event Rules/Webhooks into HMAC-verified FastAPI workers that debounce bursts and reconcile only affected devices cleanly.',
      keyConcepts: [
        {
          term: 'GraphQL vs REST N+1 Problem',
          detail: 'Building a leaf switch config via REST API often demands 10+ chained paginated calls (devices -> interfaces -> IP addresses -> VLANs -> VRFs -> cables -> BGP sessions). NetBox GraphQL (`/graphql/`) fetches the exact nested object graph for an entire site in ONE read-only POST query.'
        },
        {
          term: 'Config Contexts Hierarchy & Merge Semantics',
          detail: 'Config Contexts (`Customization > Config Contexts` in NetBox UI) attach structured JSON/YAML metadata (NTP, syslog, QoS maps, BGP communities) by Region, Site, Role, Platform, or Tag using numeric `weight` (`1000` overrides `500`). Dictionaries deep-merge while lists concatenate—beware weight ties causing nondeterministic overrides!'
        },
        {
          term: 'Event Rules, Webhooks & HMAC-SHA512 Signatures',
          detail: 'NetBox Event Rules (`Operations > Integrations > Event Rules` & `Webhooks`) fire JSON payloads upon `created`/`updated`/`deleted` events matching object filters (e.g., `status == "active"`). Receivers MUST validate the `X-Hook-Signature` HMAC-SHA512 header using constant-time `hmac.compare_digest()` before trusting any payload.'
        },
        {
          term: 'Asynchronous FastAPI Worker & Burst Coalescing',
          detail: 'Never execute blocking SSH/Nornir pushes inside an HTTP webhook handler! Return `202 Accepted` immediately from FastAPI after HMAC verification, validate schema via Pydantic, and push `(device_id, event_seq)` onto a debounced queue so bulk NetBox CSV imports coalesce into one clean idempotent run per device.'
        }
      ],
      architectureDetails: [
        'Schema Hygiene via Custom Validators & Pydantic: Garbage into NetBox produces broken router configs. Pair NetBox `CUSTOM_VALIDATORS` (rejecting missing Loopback0 on `core`/`leaf` roles or invalid MTU values at save time) with strict Python Pydantic validation in the automation consumer before Jinja2 rendering starts.',
        'Handling Concurrent & Out-of-Order Webhook Delivery: Two rapid edits to a device (`edit 1: VLAN 10`, `edit 2: VLAN 20`) can deliver webhook #2 slightly ahead of webhook #1 over HTTP retries. Never apply deltas blindly from the webhook JSON snapshot—treat the webhook purely as a lightweight trigger (`"reconcile device leaf-01"`), then re-query current authoritative state via GraphQL!',
        'Preconditions & Operational Risk Warning: Attaching a Webhook directly to production config pushes without Event Rule `conditions` (`status == "active"`, `role in [...]`) or manual Change Control approval means an accidental typo in NetBox GUI immediately deploys to live switches! Always gate production webhook pipelines behind PR generation or `custom_fields.auto_remediate == true` + Batfish validation.',
        'Deterministic Rollback: Enable NetBox Change Logging (`ObjectChange`) to audit exact pre/post attribute diffs (`prechange_data` vs `postchange_data`) with actor attribution. If a NetBox edit triggers a bad config render, revert the NetBox object snapshot or Git intent PR and re-run the idempotent reconciliation job.'
      ],
      cliConfigs: [
        {
          title: 'Single-Roundtrip NetBox GraphQL Query & Pydantic Schema Guard (Python)',
          platform: 'Python 3.11+ / NetBox 4.x GraphQL API / Pydantic v2',
          code: `import httpx
from pydantic import BaseModel, Field, IPvAnyInterface

GRAPHQL_QUERY = """
query ($site: String!) {
  device_list(filters: { site: { slug: { exact: $site } }, status: STATUS_ACTIVE }) {
    name
    role { slug }
    config_context
    primary_ip4 { address }
    interfaces {
      name
      enabled
      mtu
      ip_addresses { address vrf { name } }
    }
  }
}
"""

class DeviceContract(BaseModel):
    name: str
    primary_ip4_cidr: IPvAnyInterface
    ntp_servers: list[str] = Field(min_length=2)

def fetch_site_intent(netbox_url: str, token: str, site_slug: str) -> list[DeviceContract]:
    resp = httpx.post(
        f"{netbox_url}/graphql/",
        headers={"Authorization": f"Token {token}", "Content-Type": "application/json"},
        json={"query": GRAPHQL_QUERY, "variables": {"site": site_slug}},
        timeout=15.0,
    )
    resp.raise_for_status()
    payload = resp.json()
    if payload.get("errors"):
        raise ValueError(f"NetBox GraphQL error: {payload['errors']}")

    validated = []
    for dev in payload["data"]["device_list"]:
        validated.append(DeviceContract(
            name=dev["name"],
            primary_ip4_cidr=dev["primary_ip4"]["address"],
            ntp_servers=dev["config_context"].get("ntp_servers", []),
        ))
    return validated`
        },
        {
          title: 'HMAC-SHA512 Verified FastAPI Webhook Receiver -> Debounced Queue (Python)',
          platform: 'Python 3.11+ / FastAPI (Webhook Listener)',
          code: `import hashlib
import hmac
import os
from fastapi import BackgroundTasks, FastAPI, Header, HTTPException, Request

app = FastAPI(title="NetBox Reconciliation Gateway")
WEBHOOK_SECRET = os.environ.get("NETBOX_WEBHOOK_SECRET", "lab-secret").encode()

def verify_hmac(raw_body: bytes, signature_header: str | None) -> bool:
    if not signature_header:
        return False
    expected = hmac.new(WEBHOOK_SECRET, raw_body, hashlib.sha512).hexdigest()
    return hmac.compare_digest(expected, signature_header.strip().lower())

async def enqueue_reconcile(device_name: str, event: str):
    # Re-query NetBox GraphQL inside worker (never trust stale webhook snapshot directly!)
    print(f"Queued debounced GraphQL reconciliation for {device_name} ({event})")

@app.post("/hooks/netbox", status_code=202)
async def handle_netbox_webhook(
    request: Request,
    background: BackgroundTasks,
    x_hook_signature: str | None = Header(default=None),
):
    raw_body = await request.body()
    if not verify_hmac(raw_body, x_hook_signature):
        raise HTTPException(status_code=401, detail="Invalid X-Hook-Signature")

    payload = await request.json()
    data = payload.get("data", {})
    status_slug = (data.get("status") or {}).get("value")
    if status_slug != "active":
        return {"status": "ignored", "reason": "non-active device"}

    background.add_task(enqueue_reconcile, data.get("name", "unknown"), payload.get("event", "updated"))
    return {"status": "accepted"}`
        }
      ],
      expected: 'Simulated evidence (offline lab model): Single GraphQL query returns full `device_list` + `config_context` + nested `interfaces` in 1 HTTP call (eliminating 10+ REST pages); FastAPI validates `X-Hook-Signature` with constant-time `hmac.compare_digest()`, returns `202 Accepted` for `status=active`, and rejects tampered bodies with HTTP `401`.',
      comparisonTable: {
        title: 'NetBox Consumption Patterns Compared',
        headers: ['Pattern', 'API Roundtrips (50 Devices)', 'Consistency / Freshness', 'Ideal Use Case'],
        rows: [
          ['Chained REST Calls', '50–300+ paginated GETs', 'Subject to mid-read pagination drift', 'Targeted single-object CRUD writes'],
          ['GraphQL Query (`/graphql/`)', '1 POST query', 'Single-query consistent read of nested trees', 'Config rendering & inventory generation'],
          ['Direct Webhook Payload Push', '0 queries (push only)', 'Fails on out-of-order HTTP retries', 'Anti-pattern for production config pushes'],
          ['HMAC Webhook -> GraphQL Re-Read', '1 query per debounced job', 'Always authoritative + burst-safe', 'Event-driven Git PR or reconciliation triggers']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Two switches in the same site receive different Syslog/NTP Config Context lists or an unexpected override after adding a new Config Context',
          causes: [
            'Both Config Contexts were created with identical `weight` (default `1000`), creating ambiguous merge order, or one context used a list field expecting replacement whereas NetBox concatenates lists across merged contexts.'
          ],
          resolution: [
            'Assign distinct monotonic weights (`100` Global, `500` Region, `1000` Site, `2000` Role/Device) in `Customization > Config Contexts` and inspect the merged output in Device > Config Context UI tab or GraphQL.'
          ]
        },
        {
          symptom: 'Bulk IP prefix import in NetBox triggers 400 webhook events in 3 seconds, crashing the automation worker and sending partial device configurations',
          causes: [
            'Webhook handler executed synchronous SSH pushes per HTTP request without queuing/debouncing, AND relied on raw webhook JSON instead of re-querying authoritative state.'
          ],
          resolution: [
            'Return `202 Accepted` immediately after HMAC validation, coalesce duplicate `(device_id)` events over a 10–30s debounce window in Redis/Celery, and re-fetch authoritative state via GraphQL.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why should a webhook-driven automation worker treat a NetBox webhook payload only as a trigger and re-query NetBox GraphQL before rendering configs?',
          a: 'HTTP webhook deliveries can arrive out of order during retries or omit deeply nested related objects (like recently edited peer cables or Config Contexts). Treating the webhook purely as an authenticated signal (`reconcile device X`) and querying current authoritative state via GraphQL guarantees deterministic, race-free rendering.',
          difficulty: 'Principal'
        },
        {
          q: 'How does NetBox GraphQL solve the REST API pagination & N+1 bottleneck, and what caveat remains?',
          a: 'GraphQL lets the client specify exact nested fields (`devices -> interfaces -> ip_addresses -> vrf` + `config_context`) in a single HTTP request, slashing latency from dozens of REST roundtrips to one call. However, overly broad GraphQL queries without `filters` across thousands of devices can exhaust NetBox worker RAM—always filter by `site`, `role`, or `status`.',
          difficulty: 'Senior'
        },
        {
          q: 'Why is `hmac.compare_digest()` required when validating NetBox `X-Hook-Signature` headers in FastAPI?',
          a: 'Standard string comparison (`==`) exits early at the first mismatching byte, exposing subtle timing side-channel leaks. `hmac.compare_digest()` runs in constant time over the HMAC-SHA512 hex digest computed on raw request bytes (`await request.body()`), protecting against timing attacks and JSON re-serialization mismatches.',
          difficulty: 'Senior'
        },
        {
          q: 'What is the danger of wiring NetBox webhooks directly to immediate production `netmiko`/`scrapli` configuration pushes without a Git/Batfish gate?',
          a: 'An operator typo in the NetBox web GUI (`status: active` saved prematurely or wrong BGP ASN) immediately pushes untested changes to production routers with zero peer review, diff inspection, or digital twin verification. Production webhooks should open automated GitOps PRs or trigger pre-checked change pipelines.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Lab: Validate GraphQL Pydantic Contracts & HMAC Webhook Signatures Locally',
        objectives: [
          'Verify Pydantic v2 catches missing `ntp_servers` or malformed primary IPv4 CIDRs before config rendering.',
          'Test FastAPI HMAC-SHA512 verification against valid vs tampered webhook payloads.'
        ],
        steps: [
          'Run `DeviceContract` locally with a valid mock JSON dictionary and with `ntp_servers=["10.0.0.1"]` (only 1 server) to confirm `ValidationError` blocks rendering.',
          'Compute an HMAC-SHA512 signature over a sample JSON body in Python, POST to the FastAPI `/hooks/netbox` route via `TestClient`, and verify `202` vs `401` on a 1-byte tampered payload.'
        ]
      },
      references: [
        { label: 'NetBox GraphQL API Documentation', url: 'https://netboxlabs.com/docs/netbox/en/stable/integrations/graphql-api/' },
        { label: 'NetBox Webhooks & Event Rules Documentation', url: 'https://netboxlabs.com/docs/netbox/en/stable/integrations/webhooks/' },
        { label: 'NetBox Config Contexts Documentation', url: 'https://netboxlabs.com/docs/netbox/en/stable/features/context-data/' }
      ]
    }
  );

  // ---------------------------------------------------------------------------
  // 7. auto-batfish-prechange-verification
  // ---------------------------------------------------------------------------
  addTopic(
    automation,
    autoIacCat,
    subStateTwin,
    {
      id: 'auto-batfish-prechange-verification',
      title: 'Pre-Change Digital Twin Verification with Batfish: BGP Session Compatibility & Reachability Matrix Assertions',
      level: 'Principal',
      studyTime: '3h',
      tags: ['Batfish', 'pybatfish', 'Digital Twin', 'BGP', 'Reachability', 'ACL', 'Pre-Change'],
      reviewDate: '2026-12-17',
      designBrief: 'Model multi-vendor BGP, OSPF, and ACL configurations deterministically before deployment using pybatfish differential snapshots, asserting zero broken sessions, zero shadowed ACL rules, and preserved critical reachability matrices.',
      overview: 'Syntax checks (`terraform validate` / Jinja rendering) cannot tell you whether a new BGP route-map accidentally blackholes cloud prefixes or an edited firewall ACL shadows a critical rule. Batfish builds an exact, vendor-neutral mathematical model of RIBs, FIBs, BGP/OSPF control planes, and packet filters purely from static device configurations—allowing CI/CD pipelines to test 100% of reachability invariants across candidate snapshots in seconds without booting expensive VM/hardware labs.',
      keyConcepts: [
        {
          term: 'Snapshot-Based Control & Data Plane Simulation',
          detail: 'Batfish ingests a directory of raw multi-vendor device configs (`configs/*.cfg`) plus optional `batfish/external_bgp_announcements.json` and `layer1_topology.json`, parsing Cisco IOS/NX-OS, Arista EOS, Juniper Junos, and Palo Alto PAN-OS into vendor-independent forwarding graphs.'
        },
        {
          term: 'BGP Session Compatibility & Status Checks',
          detail: '`bf.q.bgpSessionCompatibility()` catches mismatched remote ASNs, missing `update-source`, and conflicting authentication settings *before* routing starts. `bf.q.bgpSessionStatus()` verifies every intended eBGP/iBGP session reaches `ESTABLISHED` in the simulated topology (`NOT_ESTABLISHED` or `UNIQUE_MATCH` failures fail the PR immediately).'
        },
        {
          term: 'Differential Reachability (`differentialReachability`)',
          detail: 'Comparing `snapshot="candidate"` against `reference_snapshot="baseline"` computes the mathematical set difference of all possible 5-tuple IP packets (`srcIps`, `dstIps`, `applications`) across the entire network—exposing any flow that previously reached production and is now dropped or routed out an unexpected exit.'
        },
        {
          term: 'ACL / Filter Analysis (`searchFilters` & `testFilters`)',
          detail: '`bf.q.filterLineReachability()` identifies completely shadowed or redundant ACL/firewall rules, while `testFilters()` + `searchFilters(action="DENY")` prove a proposed ACL permits approved monitoring/TLS traffic and denies unauthorized lateral movement before merge.'
        }
      ],
      architectureDetails: [
        'Closing External Modeling Gaps (`external_bgp_announcements.json` & `layer1_topology.json`): Batfish cannot simulate peers whose configurations are absent from the snapshot (such as ISP routers or AWS Direct Connect endpoints). Supply `external_bgp_announcements.json` so simulated border routers receive realistic upstream prefixes and verify downstream propagation accurately.',
        'Understanding Batfish Model Boundaries (What Digital Twins Do NOT Catch): Batfish verifies configuration semantics, RIB/FIB convergence, and stateless/stateful filter logic—it does NOT model hardware ASIC TCAM overflow, interface optical DOM/CRC errors, MTU fragmentation bugs on specific transceivers, or OS software defects. Pair Batfish pre-checks with Containerlab or canary waves + pyATS post-checks.',
        'Preconditions & Operational Risk Warning: Before relying on `differentialReachability()` as an automated CI blocker, ensure 100% of perimeter firewalls, L3 core switches, and `external_bgp_announcements.json` defaults are included in the snapshot directory. Missing an internal VRF or un-modeled cloud peer causes false `NO_ROUTE` / `EXITS_NETWORK` verdicts that erode engineer trust and tempt teams to bypass the gate.',
        'Deterministic Rollback & CI Gate Behavior: Batfish is strictly read-only (`dry-run` simulation over snapshots) and never modifies production devices. If a candidate snapshot fails `bgpSessionStatus` or `differentialReachability` assertions in CI, block the PR merge immediately, emit the exact failing packet trace (`Flow` + `Traces`), and require an explicit fix commit before re-evaluation.'
      ],
      cliConfigs: [
        {
          title: 'pybatfish Pre-Change Differential Reachability & BGP Gate (Python / pytest)',
          platform: 'Python 3.11+ / pybatfish',
          code: `from pybatfish.client.session import Session
from pybatfish.datamodel import HeaderConstraints, PathConstraints

def validate_candidate_snapshot(bf_host: str, base_dir: str, cand_dir: str):
    bf = Session(host=bf_host)
    bf.set_network("corp-backbone")
    bf.init_snapshot(base_dir, name="baseline", overwrite=True)
    bf.init_snapshot(cand_dir, name="candidate", overwrite=True)

    # 1. Fail if any configured BGP session fails compatibility or establishment
    bgp = bf.q.bgpSessionStatus(snapshot="candidate").answer().frame()
    broken = bgp[bgp["Established_Status"] != "ESTABLISHED"]
    assert broken.empty, f"Broken BGP sessions in candidate:\\n{broken[['Node', 'Remote_Node', 'Established_Status']]}"

    # 2. Prove critical App -> DB path stays ACCEPTED across candidate change
    reach = bf.q.reachability(
        pathConstraints=PathConstraints(startLocation="leaf-01"),
        headers=HeaderConstraints(srcIps="10.40.10.0/24", dstIps="10.40.20.10", dstPorts=["5432"], ipProtocols=["TCP"]),
        actions="SUCCESS",
    ).answer(snapshot="candidate").frame()
    assert not reach.empty, "CRITICAL: App-to-DB TCP/5432 reachability lost in candidate!"

    # 3. Differential Reachability: detect ANY newly dropped flows vs baseline
    diff = bf.q.differentialReachability(
        headers=HeaderConstraints(srcIps="10.0.0.0/8", dstIps="10.0.0.0/8"),
    ).answer(snapshot="candidate", reference_snapshot="baseline").frame()
    assert diff.empty, f"Unintended reachability regression detected:\\n{diff[['Flow', 'Snapshot_Action', 'Reference_Action']]}"`
        },
        {
          title: 'Batfish ACL Shadowing & Filter Reachability Audit (Python)',
          platform: 'Python 3.11+ / pybatfish Filter Verification',
          code: `from pybatfish.client.session import Session
from pybatfish.datamodel import HeaderConstraints

def audit_edge_acls(bf: Session, snapshot: str = "candidate"):
    # 1. Detect completely shadowed/unreachable ACL lines before deploying
    shadowed = bf.q.filterLineReachability(snapshot=snapshot).answer().frame()
    unreachable = shadowed[shadowed["Unreachable_Line"].notna()]
    assert unreachable.empty, f"Shadowed ACL rules detected:\\n{unreachable[['Sources', 'Unreachable_Line', 'Blocking_Lines']]}"

    # 2. Assert SSH (TCP/22) from untrusted Internet is strictly DENIED at edge filter
    ssh_leak = bf.q.searchFilters(
        filters="/EDGE-IN/",
        headers=HeaderConstraints(srcIps="0.0.0.0/0", dstPorts=["22"], ipProtocols=["TCP"]),
        action="PERMIT",
    ).answer(snapshot=snapshot).frame()
    assert ssh_leak.empty, f"SECURITY VIOLATION: Edge ACL permits TCP/22:\\n{ssh_leak}"`
        }
      ],
      expected: 'Simulated evidence (offline lab model): `validate_candidate_snapshot()` passes `bgpSessionStatus` (`0` non-ESTABLISHED rows), confirms `TCP/5432` reachability `SUCCESS`, and exits cleanly when `differentialReachability` returns an empty DataFrame; injecting an unintended `deny tcp any any eq 5432` line in a candidate ACL fails `assert not reach.empty` and `assert diff.empty` with the exact blocking device and ACL line.',
      comparisonTable: {
        title: 'Pre-Change Network Verification Methods Compared',
        headers: ['Method', 'Speed (50-Node Fabric)', 'Coverage', 'Key Limitation'],
        rows: [
          ['Syntax / YAML Lint', '< 2 seconds', 'Formatting & schema types only', 'Blind to routing loops, BGP drops, and ACL shadowing'],
          ['Batfish Digital Twin', '5–20 seconds', 'Full mathematical RIB/FIB/BGP/OSPF/ACL space', 'Does not model hardware TCAM, optics, or NOS firmware bugs'],
          ['Containerlab (cEOS/FRR/vJunos)', '2–10 minutes', 'Real NOS control-plane & Linux dataplane', 'Only tests probes you explicitly run; heavy RAM for 50+ nodes'],
          ['Canary + pyATS Live Probe', '5–15 minutes', 'Real hardware ASIC + optics + live traffic', 'Touches 1 real failure domain (requires pre-flight twin first!)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Batfish `bgpSessionStatus()` reports `NOT_ESTABLISHED` (`NO_LOCAL_IP` / `HALF_OPEN`) on a border router peering with AWS Direct Connect even though config is valid',
          causes: [
            'The remote peer router is owned by an ISP or cloud provider whose configuration is absent from `configs/`, so Batfish has no peer endpoint to pair with.'
          ],
          resolution: [
            'Define `isp_border` / `aws_dx` nodes or supply `batfish/external_bgp_announcements.json` + `isp_config.json` inside the snapshot so Batfish models external eBGP advertisements accurately.'
          ]
        },
        {
          symptom: '`differentialReachability()` passes unexpectedly after removing a critical subnet route, failing to catch a branch outage',
          causes: [
            'The candidate snapshot contained a broad `0.0.0.0/0` default route pointing toward an Internet firewall, so traffic to the dropped branch subnet matched `0.0.0.0/0` (`EXITS_NETWORK`) instead of `NO_ROUTE`!'
          ],
          resolution: [
            'Assert explicit `PathConstraints(endLocation=...)` and `routes()` existence (`bf.q.routes(network="10.80.0.0/16")`) for every critical branch/cloud summary rather than relying solely on `SUCCESS` disposition.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why does Batfish `differentialReachability` verify a network change more thoroughly than running 20 ICMP ping tests in Containerlab?',
          a: 'Ping tests only probe 20 specific source/destination tuples you remembered to script. Batfish uses symbolic BDD analysis over the full FIB and ACL graph to test all mathematically possible 5-tuple packet headers simultaneously against baseline vs candidate snapshots—finding corner-case regressions on obscure ports or subnets in seconds.',
          difficulty: 'Principal'
        },
        {
          q: 'What critical failure modes can slip past Batfish and still cause an outage during production deployment?',
          a: 'Batfish analyzes configuration logic, not physical hardware or NOS runtime bugs. It cannot detect ASIC TCAM exhaustion, transceiver DOM/FEC optical degradation, mismatched physical duplex/MTU, asymmetric state bugs inside a specific PAN-OS/IOS-XE firmware release, or a missing `write memory` across power cycles.',
          difficulty: 'Principal'
        },
        {
          q: 'How does `filterLineReachability()` improve firewall and ACL governance over time?',
          a: 'Long-lived enterprise ACLs accumulate hundreds of rules where an earlier broad permit/deny shadows a newer specific entry beneath it. `filterLineReachability()` identifies completely shadowed and partially unreachable lines mathematically before deployment, keeping rulebases clean and preventing false security assumptions.',
          difficulty: 'Senior'
        },
        {
          q: 'Why should `searchFilters()` always assert BOTH positive permits and negative security denials?',
          a: 'Permitting everything (`permit ip any any`) passes reachability assertions while breaking security compliance, whereas denying too broadly breaks applications. Pairing `reachability(actions="SUCCESS")` for business flows with `searchFilters(action="PERMIT")` assertions blocking prohibited admin ports (`22`, `3389`, `445`) enforces both availability and zero trust.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Catch an ACL Shadow & BGP Regression with Batfish Differential Reachability',
        objectives: [
          'Build a baseline vs candidate config snapshot pair for two routers and an ACL.',
          'Observe `filterLineReachability()` and `differentialReachability()` failing CI deterministically.'
        ],
        steps: [
          'Start a local `batfish/batfish` Docker container (`docker run -p 9997:9997 -p 9996:9996 batfish/batfish`) and place two simple IOS/FRR router configs in `baseline/` and `candidate/`.',
          'In `candidate/`, insert a higher-priority `deny tcp any 10.40.20.0 0.0.0.255 eq 5432` line above an existing `permit` line and run the `pybatfish` audit script.',
          'Verify both `filterLineReachability()` (shadowed line) and `differentialReachability()` fail with exact traceback, then remove the bad rule and re-verify green pass.'
        ]
      },
      references: [
        { label: 'Pybatfish Official Documentation', url: 'https://pybatfish.readthedocs.io/en/latest/' },
        { label: 'Batfish Network Analysis Documentation', url: 'https://batfish.readthedocs.io/en/latest/' }
      ]
    }
  );

  // ---------------------------------------------------------------------------
  // 8. auto-pyats-postchange-gates
  // ---------------------------------------------------------------------------
  addTopic(
    automation,
    autoIacCat,
    subStateTwin,
    {
      id: 'auto-pyats-postchange-gates',
      title: 'Post-Change Automated Health Validation with Cisco pyATS / Suzieq Golden Diffs & Rollback Triggers',
      level: 'Principal',
      studyTime: '3h',
      tags: ['pyATS', 'aetest', 'Suzieq', 'Golden Diff', 'Post-Check', 'Rollback Trigger', 'Verification'],
      reviewDate: '2026-12-17',
      designBrief: 'Decouple deployment tasks from automated post-change verification using Cisco pyATS aetest / Suzieq multi-vendor assertions against golden pre-change baselines, triggering deterministic rollbacks on invariant breach.',
      overview: 'Deployment tools (`Ansible`, `Nornir`, `Terraform`) only prove that an API or CLI accepted syntax (`HTTP 200` / `changed=true`)—never that the forwarding plane remained healthy. Senior engineers run dedicated post-change validation suites using **Cisco pyATS / Genie (`aetest`)** or **Suzieq** (`sq-poller` + Parquet assertions) to compare live BGP, OSPF, EVPN VNI, interface CRC/drop deltas, and route counts against pre-change golden baselines—automatically triggering rollback before advancing to the next maintenance wave.',
      keyConcepts: [
        {
          term: 'Decoupling Push Engine from Verification Gate',
          detail: 'Never let the same script that blindly pushed config declare success solely from SSH exit codes. Run an independent verification job (`pyATS aetest` or `suzieq` assert) over read-only transport measuring actual operational state across control plane, L2/L3 interfaces, and synthetic application paths.'
        },
        {
          term: 'pyATS AEtest Lifecycle (`CommonSetup`, `Testcase`, `CommonCleanup`)',
          detail: '`pyATS aetest` structures network tests cleanly like software unit suites: `CommonSetup` connects to devices via `testbed.yaml` and loads pre-change golden snapshots; parameterized `@aetest.test` methods assert invariants per protocol; `CommonCleanup` disconnects cleanly and generates machine-readable JSON/HTML audit reports.'
        },
        {
          term: 'Delta-Based Counter Assertions vs Absolute Counters',
          detail: 'A 5-year-old core fiber interface may already have `14` historical CRC errors (`in_crc_errors = 14`). Checking `in_crc_errors == 0` fails unnecessarily, whereas checking `post_crc - pre_crc == 0` catches *new* physical optical degradation introduced during the change window immediately!'
        },
        {
          term: 'Suzieq Multi-Vendor Network Observability & Assertions',
          detail: 'Suzieq polls Cisco, Arista, Juniper, Cumulus, and Linux nodes into time-series Apache Parquet tables, exposing instant network-wide assertions (`suzieq-cli bgp assert`, `evpnVni assert`, `ospf assert`, `interfaces assert`) that verify peer symmetry and MTU consistency across heterogeneous fabrics.'
        }
      ],
      architectureDetails: [
        'Designing High-Signal Post-Change Invariants: Validate at four layers: (1) Physical/L2 (`in_crc_errors_delta == 0`, LACP `selected` port count intact, MLAG/vPC `peer-link` operational), (2) Control Plane (100% expected BGP/OSPF peers `Established`/`FULL` with `received_prefixes >= 0.95 * pre_prefixes`), (3) Data Plane (`ping`/`traceroute` ECMP paths + synthetic HTTPS/DNS probe), and (4) System Health (zero new crashfiles, CPU < 75%).',
        'Why Convergence Grace Periods Matter: Checking BGP `Established` 500 milliseconds after clearing a session or reloading a line card produces transient false failures while prefixes are still exchanging. Build bounded retry polling (e.g., poll every 5s up to 60s wait window) inside `@aetest.test` before firing the rollback trigger.',
        'Preconditions & Operational Risk Warning: Before executing an automated rollback hook when a post-change gate fails, confirm the rollback mechanism itself (`configure replace`, `commit confirmed` abort, or Git revert) cannot compound a partial outage—for example, never trigger automatic parallel reload rollbacks on both distribution switches, and respect a max retry/rollback count (`1` auto-rollback, then freeze and page on-call!).',
        'Deterministic Rollback & Audit Retention: Save pre-change golden pyATS/Suzieq JSON snapshots and post-change `aetest` results (`results.zip`) into CI build artifacts or object storage keyed by Change Ticket ID (`CHG-xxxx`). On any `FAILED` assertion in Wave A, abort Wave B immediately, invoke the device rollback task (`napalm rollback` / `configure replace flash:pre.cfg force`), and re-run `aetest` to confirm recovery.'
      ],
      cliConfigs: [
        {
          title: 'Cisco pyATS AEtest Post-Change Golden Diff & Rollback Trigger (Python)',
          platform: 'Python 3.11+ / Cisco pyATS / Genie aetest',
          code: `import json
from pyats import aetest

class CommonSetup(aetest.CommonSetup):
    @aetest.subsection
    def load_golden_baseline(self, steps, golden_path="golden_pre.json"):
        with open(golden_path) as f:
            self.parent.parameters["golden"] = json.load(f)

class PostChangeHealthGate(aetest.Testcase):
    @aetest.test
    def verify_bgp_peers_and_prefixes(self, golden, live_state):
        for host, pre_bgp in golden["bgp"].items():
            post_bgp = live_state["bgp"].get(host, {})
            for peer, pre_info in pre_bgp.items():
                post_info = post_bgp.get(peer)
                if not post_info or post_info["state"] != "Established":
                    self.failed(f"{host}: BGP peer {peer} NOT Established (triggering rollback)")
                if post_info["pfx_rcvd"] < int(pre_info["pfx_rcvd"] * 0.95):
                    self.failed(f"{host}: BGP peer {peer} prefix drop {pre_info['pfx_rcvd']} -> {post_info['pfx_rcvd']}")

    @aetest.test
    def verify_zero_new_crc_drops(self, golden, live_state):
        for host, pre_ifaces in golden["interfaces"].items():
            for ifname, pre_cnt in pre_ifaces.items():
                post_cnt = live_state["interfaces"][host][ifname]
                if post_cnt["in_crc_errors"] > pre_cnt["in_crc_errors"]:
                    self.failed(f"{host} {ifname}: New CRC errors detected post-change!")

# Trigger pipeline rollback automatically if pyats run exits non-zero`
        },
        {
          title: 'Suzieq Multi-Vendor Fabric Assertions (CLI & Python Gate)',
          platform: 'Suzieq 0.22+ (Multi-Vendor EOS / NX-OS / Junos / IOS-XE)',
          code: `# 1. Assert 100% BGP peering health & ASN symmetry across entire multi-vendor fabric
suzieq-cli bgp assert --namespace=dc1-prod

# 2. Assert interface MTU consistency, duplex & operational up across links
suzieq-cli interface assert --namespace=dc1-prod --what=mtu-value,ifname

# 3. Assert OSPF state & EVPN VNI reachability invariants post-change
suzieq-cli ospf assert --namespace=dc1-prod
suzieq-cli evpnVni assert --namespace=dc1-prod

# 4. Programmatic JSON gate for CI/CD (non-zero exit if any assertion fails)
python3 -c "
from suzieq.sqobjects import get_sqobject
df = get_sqobject('bgp')().aver(namespace=['dc1-prod'])
bad = df[df['assert'] != 'pass']
assert bad.empty, f'Suzieq BGP assert failed:\\n{bad}'
print('Suzieq fabric assertion PASSED')
"`
        }
      ],
      expected: 'Simulated evidence (offline lab model): `PostChangeHealthGate` evaluates pre-change `golden_pre.json` against live operational telemetry; when a simulated peer drops from `140` to `10` prefixes (`< 95%`) or `in_crc_errors` increments from `14` to `15`, `self.failed(...)` terminates the job with non-zero status and triggers Wave-A rollback before Wave B proceeds.',
      comparisonTable: {
        title: 'Post-Change Verification Tools Compared',
        headers: ['Tool', 'Strength', 'Data Model', 'Best Use Case'],
        rows: [
          ['Cisco pyATS / Genie (`aetest`)', 'Deep per-device NOS parsing + golden `Diff` + HTML/JSON test harness', 'Genie canonical Python schemas', 'Targeted maintenance gates across IOS-XE/NX-OS/IOS-XR/EOS/Junos'],
          ['Suzieq (`sq-poller` + CLI)', 'Time-series Parquet history + cross-device graph `assert` checks', 'Vendor-neutral Parquet tables', 'Multi-vendor spine-leaf fabric invariants & historical time-travel diffs'],
          ['NAPALM `getters` + `pytest`', 'Lightweight Python integration inside Nornir pipelines', 'Normalized basic dicts (`facts`, `bgp`, `interfaces`)', 'Fast simple assertions in smaller standardized environments']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Post-change `pyATS` gate passes right after BGP config push, yet customer traffic drops 15 seconds later',
          causes: [
            'The verification script checked only `state == "Established"` immediately after session establishment without waiting for BGP route exchange (`pfx_rcvd >= 95%`) or verifying FIB/RIB next-hop installation.'
          ],
          resolution: [
            'Assert both `state == "Established"` AND `pfx_rcvd` thresholds plus end-to-end synthetic data-plane probes (`ping`/HTTP) after a convergence soak period.'
          ]
        },
        {
          symptom: 'An automated rollback hook enters an infinite rollback-retry loop after a failed firmware/config change',
          causes: [
            'CI workflow was configured with `retry: 3` on a failing post-check/rollback stage, repeatedly flapping the device between candidate and baseline.'
          ],
          resolution: [
            'Separate deployment from rollback into distinct conditional steps with a strict `max_rollbacks: 1` state lock, pausing automation and paging on-call engineers if post-rollback verification still fails.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why is asserting `post_crc - pre_crc == 0` better than `post_crc == 0` in post-change interface checks?',
          a: 'Production core interfaces frequently carry small non-zero historical CRC counters from an optic swap years earlier (`clear counters` shouldn’t be relied on). Asserting `post_crc == 0` generates constant false failures on legacy links, whereas checking delta == 0 catches *newly introduced* physical/FEC errors during the current change window accurately.',
          difficulty: 'Senior'
        },
        {
          q: 'Why should an automated post-change validation gate inspect prefix counts and FIB/data-plane probes rather than just BGP `Established` state?',
          a: 'A BGP session can be TCP-connected and `Established` while advertising zero routes due to a misapplied `prefix-list`, `route-map deny`, or `maximum-prefix` soft-reconfig drop. Checking both peer session state and expected received/advertised prefix thresholds plus synthetic reachability proves actual forwarding continuity.',
          difficulty: 'Principal'
        },
        {
          q: 'How does Suzieq differ architecturally from running ad-hoc `pyATS` scripts at the moment of a change?',
          a: 'Ad-hoc `pyATS` runs capture point-in-time snapshots right before and after a change. Suzieq runs a continuous `sq-poller` writing versioned Apache Parquet tables over time, enabling cross-device graph invariants (`bgp assert`, `evpnVni assert` checking ASN/MTU symmetry across peers) and historical "what changed since yesterday 14:00 UTC?" forensics.',
          difficulty: 'Principal'
        },
        {
          q: 'What guardrails must wrap an automated rollback trigger inside a CI/CD pipeline?',
          a: 'Enforce a single automated rollback execution (`max_attempts=1`) followed by immediate re-verification; never reload or roll back redundant HA peers simultaneously; and halt all downstream deployment waves cleanly while preserving diagnostic logs for RCA.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Build a Delta-Aware pyATS Golden Diff Gate',
        objectives: [
          'Detect BGP prefix drops > 5% and positive CRC deltas automatically.',
          'Ignore benign historical CRC counts when zero new errors occur.'
        ],
        steps: [
          'Create `golden_pre.json` with 2 BGP peers (`140` prefixes each) and `Gi1/0/1` having `in_crc_errors: 5`.',
          'Run `PostChangeHealthGate` against a matching live JSON (`in_crc_errors: 5`, `pfx_rcvd: 140`) and confirm green PASS.',
          'Modify live JSON to `pfx_rcvd: 80` (simulated route-map filter leak) and then `in_crc_errors: 6`; verify both cases fail deterministically with clear rollback triggers.'
        ]
      },
      references: [
        { label: 'Cisco pyATS Overview Documentation', url: 'https://pubhub.devnetcloud.com/media/pyats/docs/overview/index.html' },
        { label: 'Suzieq Network Observability Documentation', url: 'https://suzieq.readthedocs.io/en/latest/' }
      ]
    }
  );

  // ---------------------------------------------------------------------------
  // 9. auto-gitops-gitlab-github-cicd
  // ---------------------------------------------------------------------------
  addTopic(
    automation,
    autoOpsCat,
    subGitopsSwim,
    {
      id: 'auto-gitops-gitlab-github-cicd',
      title: 'Network GitOps CI/CD Pipeline: PR Lint -> Batfish/pytest Sim -> Canary Wave -> Manual Gate -> Prod + Drift Cron',
      level: 'Principal',
      studyTime: '3.5h',
      tags: ['GitOps', 'CI/CD', 'GitHub Actions', 'GitLab CI', 'Canary', 'Drift Detection', 'Approval Gate'],
      reviewDate: '2026-12-17',
      designBrief: 'Architect a 6-stage Network GitOps pipeline combining PR lint/Batfish/pytest simulation, single-device Canary Wave soak, protected Manual Approval gates, concurrency locks, and non-destructive scheduled Drift Crons.',
      overview: 'True Network GitOps elevates Git pull requests—not device CLI sessions—as the single control plane for network changes. A production-grade pipeline enforces six deterministic stages: (1) PR Static Lint & Schema Checks, (2) Config Render + Digital Twin Sim (Batfish/Containerlab `pytest`), (3) Canary Wave rollout to 1 isolated lab/non-critical POP with automated soak probes, (4) Protected Environment Manual Approval Gate (four-eyes review), (5) Failure-domain Wave Fleet Deployment under strict `concurrency`/`resource_group` locking, and (6) Scheduled Drift Cron opening reconciliation alerts without clobbering emergency incident fixes.',
      keyConcepts: [
        {
          term: 'Six-Stage Network GitOps Pipeline Architecture',
          detail: 'PR opened -> Stage 1 Lint (`yamllint`, `ruff`, Pydantic/NetBox schema) -> Stage 2 Sim (Jinja2 render + Batfish/Containerlab `pytest`) -> Merge to `main` -> Stage 3 Canary Wave (1 non-critical router/leaf + 5-min soak + pyATS gate) -> Stage 4 Protected Manual Gate -> Stage 5 Production Waves (A then B) -> Stage 6 Scheduled Drift Cron.'
        },
        {
          term: 'Pipeline Concurrency Locks (`concurrency` / `resource_group`)',
          detail: 'If Engineer A merges a BGP policy PR and Engineer B merges an ACL PR 30 seconds later, parallel runners will race on candidate locks and overwrite diffs! Enforcing GitHub `concurrency: group: netops-prod-fabric, cancel-in-progress: false` (or GitLab `resource_group: prod-fabric`) queues deployments strictly FIFO—never cancel a running network apply mid-push!'
        },
        {
          term: 'Protected Environments & Four-Eyes Manual Gates',
          detail: 'GitHub Environments (`Settings > Environments > production > Required reviewers`) and GitLab Protected Environments (`CI/CD > Protected environments` + `when: manual`) enforce separation of duties: PR authors cannot self-approve production deployment, and OIDC production Vault credentials unlock ONLY after reviewer sign-off.'
        },
        {
          term: 'Canary Wave + Soak Window Before Fleet Blast',
          detail: 'Even after passing Batfish, deploy first to 1 canary node/site, run automated synthetic traffic + telemetry checks over a soak timer (e.g., 5–10 minutes checking CRC deltas, BGP stability, and error-budget burn), and require green pass before unlocking production fleet waves.'
        }
      ],
      architectureDetails: [
        'Why `cancel-in-progress: false` Is Mandatory on Network Pipelines: For web stateless apps, cancelling an older deploy mid-run is harmless. On stateful routers and firewalls, killing a Nornir/Ansible/Terraform runner mid-commit leaves stale NETCONF locks, partial VLAN edits, or uncommitted candidate deltas. Queue jobs sequentially with `cancel-in-progress: false`.',
        'Drift Cron Design (Detect & PR, Never Blind Auto-Revert): Schedule a nightly/hourly `schedule: cron` workflow comparing `intended` Git/NetBox configs against live device state (`napalm compare_config` / `terraform plan -detailed-exitcode`). When drift occurs, alert Slack/Teams/PagerDuty and optionally open a remediation PR—never silently overwrite an on-call engineer’s 03:00 P1 emergency bypass!',
        'Preconditions & Operational Risk Warning: Never grant CI runners permission to commit back to `main` skipping branch protection, never allow fork PRs (`pull_request_target`) access to runner SSH jump hosts or Vault tokens, and always test rollback paths (`revert` commit + re-run) on the canary wave.',
        'Deterministic Rollback: Because every deployed state corresponds to an immutable Git commit SHA, emergency rollback consists of `git revert <bad_sha>` -> expedited emergency PR approval -> pipeline replays the exact prior golden configuration cleanly through the canary-gated wave order (or immediate `archive` / `commit confirmed` revert on the canary node itself).'
      ],
      cliConfigs: [
        {
          title: 'Production Network GitOps Pipeline (GitHub Actions .github/workflows/netops.yml)',
          platform: 'GitHub Actions YAML (PR Sim -> Canary -> Manual Gate -> Prod + Drift)',
          code: `name: Network-GitOps-Pipeline
on:
  pull_request:
    branches: [main]
  push:
    branches: [main]
  schedule:
    - cron: "0 */4 * * *" # 4-hour Drift Detection Cron

concurrency:
  group: netops-fabric-\${{ github.ref }}
  cancel-in-progress: false # CRITICAL: never kill active router/firewall commits mid-flight!

jobs:
  lint-and-batfish-sim:
    if: github.event_name != 'schedule'
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - run: yamllint inventory/ && ruff check scripts/
      - run: python3 scripts/render_configs.py --check-strict
      - run: pytest tests/test_batfish_invariants.py -v

  canary-wave:
    needs: lint-and-batfish-sim
    if: github.event_name == 'push' && github.ref == 'refs/heads/main'
    environment: canary
    runs-on: [self-hosted, netops-runner]
    steps:
      - uses: actions/checkout@v4
      - run: python3 scripts/deploy_nornir.py --wave canary --dry-run false
      - run: sleep 120 && pyats run job jobs/post_change_gate.py --wave canary

  prod-fleet-wave:
    needs: canary-wave
    # GUI: Settings > Environments > production > Required reviewers (4-eyes approval!)
    environment: production
    runs-on: [self-hosted, netops-runner]
    steps:
      - uses: actions/checkout@v4
      - run: python3 scripts/deploy_nornir.py --wave prod-a --verify-gate
      - run: python3 scripts/deploy_nornir.py --wave prod-b --verify-gate

  drift-detection-cron:
    if: github.event_name == 'schedule'
    runs-on: [self-hosted, netops-runner]
    steps:
      - uses: actions/checkout@v4
      - run: python3 scripts/check_drift.py --mode report-only`
        },
        {
          title: 'GitLab CI Equivalent with Resource Group Lock & Manual Protected Gate',
          platform: 'GitLab CI YAML (.gitlab-ci.yml)',
          code: `# GUI: Settings > CI/CD > Protected environments (restrict 'prod-deploy' to Maintainers/NetArch)
stages: [lint, digital_twin, canary, prod_approval, drift]

lint_and_render:
  stage: lint
  script:
    - yamllint inventory/
    - python3 scripts/render_configs.py --out rendered/

batfish_verification:
  stage: digital_twin
  script:
    - pytest tests/test_batfish_invariants.py

canary_deploy_and_soak:
  stage: canary
  resource_group: core-fabric-lock
  rules: [{ if: '$CI_COMMIT_BRANCH == "main" && $CI_PIPELINE_SOURCE != "schedule"' }]
  script:
    - python3 scripts/deploy_nornir.py --wave canary
    - python3 scripts/soak_and_pyats_gate.py --wave canary --soak-sec 180

prod_wave_rollout:
  stage: prod_approval
  resource_group: core-fabric-lock
  environment: { name: production }
  when: manual # Blocks until independent peer clicks Play in GitLab UI
  rules: [{ if: '$CI_COMMIT_BRANCH == "main" && $CI_PIPELINE_SOURCE != "schedule"' }]
  script:
    - python3 scripts/deploy_nornir.py --wave prod-a --verify-gate
    - python3 scripts/deploy_nornir.py --wave prod-b --verify-gate`
        }
      ],
      expected: 'Simulated evidence (offline lab model): Opening a PR triggers `lint-and-batfish-sim` only; merging to `main` sequentially queues via `netops-fabric-refs/heads/main` (`cancel-in-progress: false`), deploys `canary-wave` + 120s soak + `pyats` verification, pauses at `environment: production` awaiting independent human approval, and runs `drift-detection-cron` every 4 hours in `--mode report-only`.',
      comparisonTable: {
        title: 'GitOps Pipeline Controls & Operational Risks Mitigated',
        headers: ['Control', 'GitHub / GitLab Feature', 'Incident Prevented'],
        rows: [
          ['PR Digital Twin Gate', '`pull_request` + `pytest`/`pybatfish`', 'BGP blackholes & shadowed ACLs merged blindly into `main`'],
          ['FIFO Runner Lock', '`concurrency` (`cancel-in-progress: false`) / `resource_group`', 'Two simultaneous merges corrupting running configs mid-session'],
          ['Canary Wave + Soak', 'Dedicated `canary` stage + `pyats` / probe wait', 'Fleet-wide firmware/routing bug taking down all POPs simultaneously'],
          ['Protected Environment Gate', 'GitHub `Required reviewers` / GitLab `when: manual`', 'Unreviewed or self-approved production changes during business hours'],
          ['Report-Only Drift Cron', '`schedule` cron `--mode report-only`', 'Silent out-of-band CLI drift OR accidentally wiping an active P1 hotfix']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Two approved PRs merge within 10 seconds and leave Switch-Core-01 with half of PR #1 and half of PR #2, breaking OSPF area summarization',
          causes: [
            'CI pipeline lacked `concurrency` / `resource_group` serialization, or set `cancel-in-progress: true` (killing PR #1 mid-transaction).'
          ],
          resolution: [
            'Add `concurrency: group: ...` with `cancel-in-progress: false` (or GitLab `resource_group`) so production deployments strictly serialize one commit at a time.'
          ]
        },
        {
          symptom: 'Nightly GitOps drift-reconciliation job breaks an emergency VPN bypass that on-call engineers applied manually 2 hours earlier during a carrier cut',
          causes: [
            'Scheduled cron ran in auto-remediate (`--apply`) mode instead of `report-only` / alert-and-open-PR mode.'
          ],
          resolution: [
            'Configure drift crons strictly to detect, alert, and generate an explanatory PR diff—requiring human triage to decide whether to codify the hotfix into Git or revert it safely.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why must `cancel-in-progress: false` be configured on Network CI/CD deployment jobs even though `cancel-in-progress: true` is common for web builds?',
          a: 'Cancelling an old stateless container build is safe, whereas interrupting an in-flight Nornir/Ansible/Terraform network deployment mid-run leaves open NETCONF candidate locks, half-written BGP neighbor stanzas, or corrupted Terraform `.tfstate`. Setting `cancel-in-progress: false` queues subsequent commits FIFO safely.',
          difficulty: 'Principal'
        },
        {
          q: 'Why should a scheduled network drift-detection cron alert and open a PR instead of auto-applying Git intent directly?',
          a: 'Out-of-band drift frequently reflects an emergency break-glass change applied by an on-call engineer during an active outage. Blindly auto-reverting drift without context immediately re-breaks production during the incident; alerting + opening a PR lets engineers either formalize the emergency fix into Git or cleanly schedule its removal.',
          difficulty: 'Principal'
        },
        {
          q: 'What is the purpose of a Canary Wave + soak period if Batfish simulation already passed in the PR stage?',
          a: 'Batfish validates static config logic, not real hardware ASIC behavior, transceiver optics, live ISP peering timers, or NOS software bugs. Deploying to one isolated Canary device/site and soaking for 5–10 minutes under live traffic + pyATS/gNMI telemetry catches runtime issues with near-zero blast radius.',
          difficulty: 'Senior'
        },
        {
          q: 'Why should `pull_request` workflows from untrusted branches or forks NEVER run on self-hosted runners inside the management VRF?',
          a: 'Self-hosted runners sit inside privileged management networks with reachability to routers, NetBox, and Vault. A malicious PR modifying `tests/` could execute arbitrary code inside the management VRF. Keep PR linting/Batfish in ephemeral isolated cloud runners and restrict privileged self-hosted runners to protected `main` environments after review.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Lab: Dry-Run a Multi-Stage Network GitOps Workflow with Concurrency & Drift Detection',
        objectives: [
          'Validate YAML/Python linting, strict template rendering, and `report-only` drift classification.',
          'Verify pipeline gating logic prevents `prod` execution without prior canary success.'
        ],
        steps: [
          'Inspect the GitHub Actions / GitLab CI YAML definitions and map each stage to its exact failure boundary.',
          'Run `yamllint` + `ruff` + `pytest` locally on a sample rendered inventory and verify exit code 0.',
          'Simulate a drift-check script returning exit code `2` (out-of-band diff) and verify it emits an alert/PR payload without invoking device write tasks.'
        ]
      },
      references: [
        { label: 'GitHub Actions Deployment Environments & Gates', url: 'https://docs.github.com/en/actions/deployment/targeting-different-environments/using-environments-for-deployment' },
        { label: 'GitLab CI/CD YAML Reference', url: 'https://docs.gitlab.com/ee/ci/yaml/' }
      ]
    }
  );

  // ---------------------------------------------------------------------------
  // 10. auto-gnmi-openconfig-streaming
  // ---------------------------------------------------------------------------
  addTopic(
    automation,
    autoOpsCat,
    subGitopsSwim,
    {
      id: 'auto-gnmi-openconfig-streaming',
      title: 'Model-Driven Streaming Telemetry with OpenConfig YANG, gNMI Subscribe (ON_CHANGE/SAMPLE) & Prometheus Exporter',
      level: 'Principal',
      studyTime: '3h',
      tags: ['gNMI', 'OpenConfig', 'YANG', 'Streaming Telemetry', 'gNMIc', 'Prometheus', 'ON_CHANGE', 'SAMPLE'],
      reviewDate: '2026-12-17',
      designBrief: 'Replace CPU-heavy SNMP polling with mTLS-secured gNMI Subscribe streams (ON_CHANGE for state transitions, SAMPLE for monotonic counters) mapped from OpenConfig YANG paths into Prometheus/PromQL alerts.',
      overview: 'Legacy SNMPv3 polling every 5 minutes misses microburst queue drops, saturates router control-plane CPUs with OID tree walks, and outputs untyped vendor MIBs. Model-driven telemetry using **gNMI (gRPC Network Management Interface)** over HTTP/2 + TLS streams structured **OpenConfig YANG** state directly from switch memory into collectors like `gNMIc` and Prometheus—giving sub-second visibility into BGP transitions (`ON_CHANGE`) and 10-second interface queue/CRC telemetry (`SAMPLE`).',
      keyConcepts: [
        {
          term: 'gNMI RPCs (`Capabilities`, `Get`, `Set`, `Subscribe`)',
          detail: 'gNMI runs over gRPC/HTTP2 (typically TCP `57400` or `9339` or `6030`) secured via TLS/mTLS. `Capabilities` discovers supported YANG models and encodings (`JSON_IETF`, `PROTO`); `Get`/`Set` replace SNMP GET / NETCONF edits; `Subscribe` establishes persistent bidirectional streaming telemetry.'
        },
        {
          term: 'Subscription Modes: `STREAM` (`SAMPLE` vs `ON_CHANGE` vs `TARGET_DEFINED`)',
          detail: '`SAMPLE` pushes periodic snapshots at fixed intervals (e.g., `10s`)—ideal for monotonically changing packet/byte/queue counters. `ON_CHANGE` emits updates IMMEDIATELY when a discrete leaf changes (`session-state: ESTABLISHED -> ACTIVE`, `oper-status: UP -> DOWN`)—ZERO polling lag! Never put `ON_CHANGE` on `in-octets` byte counters!'
        },
        {
          term: 'OpenConfig Vendor-Neutral YANG Paths',
          detail: 'OpenConfig abstracts Cisco, Arista, and Juniper counters under unified paths: `/interfaces/interface/state/counters` (`in-errors`, `out-discards`), `/network-instances/network-instance/protocols/protocol/bgp/neighbors/neighbor/state/session-state`, and `/components/component/optical-channel/state` (Rx/Tx DOM power).'
        },
        {
          term: 'gNMIc Collector -> Prometheus / PromQL Counter Semantics',
          detail: '`gNMIc` subscribes to hundreds of switches, enriches labels (`device`, `interface`, `site`), and exposes `/metrics` or pushes via `remote_write` into Prometheus/VictoriaMetrics. Always query monotonic OpenConfig counters in PromQL with `rate()` or `increase()`, which handle 64-bit counter resets cleanly.'
        }
      ],
      architectureDetails: [
        'Dial-In (gNMI `Subscribe`) vs Dial-Out (gRPC MDT): Standard OpenConfig gNMI uses **Dial-In** (collector initiates TCP/gRPC to switch port `57400` in Mgmt VRF and sends `SubscribeRequest`). Some Cisco IOS-XE/XR MDT deployments also support Dial-Out (`mdt` destination), where routers initiate outbound TLS sessions to collectors behind NAT/firewalls. Standardize on mTLS client+server certificates in both modes.',
        'Bandwidth & Collector Cardinality Engineering: Subscribing to full `/interfaces/...` trees at `1s` across 1,000 48-port switches generates millions of Prometheus time-series (`high cardinality`) and exhausts TSDB memory. Subscribe selectively to high-value leaves (`in-errors`, `out-discards`, `in-octets`, `out-octets`, `session-state`) at `10s–15s` `SAMPLE` and `ON_CHANGE` for discrete states.',
        'Preconditions & Operational Risk Warning: Before deploying gNMI in production, verify switch CPU headroom, bind the gNMI server strictly to the Management VRF (`Mgmt-intf` / `MGMT`) with ACLs allowing ONLY collector IPs, and ensure NTP + SANs (`IP:<mgmt_ip>`, `DNS:<fqdn>`) match collector mTLS trustpoints. Setting `ON_CHANGE` on rapidly oscillating counters or optics dBm values floods the switch gRPC daemon and collector.',
        'Deterministic Rollback: Keep SNMPv3 read-only monitoring running in parallel during gNMI onboarding until dashboards and PromQL alerts pass parity checks. To disable a misbehaving gNMI subscription immediately without touching routing, stop the `gnmic` collector container/unit or execute `no gnmi-yang` / `no management api gnmi` on the device.'
      ],
      cliConfigs: [
        {
          title: 'gNMIc Multi-Subscription Collector Config (ON_CHANGE + SAMPLE -> Prometheus)',
          platform: 'YAML (gNMIc 0.38+ Collector)',
          code: `targets:
  spine-01.dc1:
    address: 10.250.0.11:57400
    tls-ca: /etc/gnmic/certs/ca.crt
    tls-cert: /etc/gnmic/certs/collector.crt
    tls-key: /etc/gnmic/certs/collector.key
    encoding: json_ietf

subscriptions:
  iface-counters-10s:
    mode: stream
    stream-mode: sample
    sample-interval: 10s
    paths:
      - /interfaces/interface/state/counters/in-errors
      - /interfaces/interface/state/counters/out-discards
      - /interfaces/interface/state/counters/in-octets
      - /interfaces/interface/state/counters/out-octets

  bgp-oper-onchange:
    mode: stream
    stream-mode: on_change
    heartbeat-interval: 60s
    paths:
      - /network-instances/network-instance/protocols/protocol/bgp/neighbors/neighbor/state/session-state
      - /interfaces/interface/state/oper-status

outputs:
  prom-metrics:
    type: prometheus
    listen: :9804
    metric-prefix: gnmi_oc`
        },
        {
          title: 'Switch gNMI Server (IOS-XE / Arista EOS) & PromQL Tail-Drop / BGP Rules',
          platform: 'Cisco IOS-XE 17.15 / Arista EOS + Prometheus PromQL',
          code: `! --- 1. Cisco IOS-XE 17.15 gNMI mTLS Server (Mgmt VRF) ---
netconf-yang
gnmi-yang
gnmi-yang server
gnmi-yang port 57400
! (Bind trustpoint & ACL restricting 57400 to collector subnet)

! --- 2. Arista EOS gNMI Server (Mgmt VRF) ---
management api gnmi
   transport grpc MGMT-GNMI
      vrf MGMT
      port 6030
      ssl profile GNMI-MTLS-PROFILE
   provider eos-native

# --- 3. PromQL Alerting Rules on OpenConfig gNMI Metrics ---
# Alert immediately on any interface CRC error increase or egress queue tail-drop rate
# expr: rate(gnmi_oc_interfaces_interface_state_counters_in_errors[2m]) > 0
# expr: rate(gnmi_oc_interfaces_interface_state_counters_out_discards[2m]) > 5`
        }
      ],
      expected: 'Simulated evidence (offline lab model): `gnmic subscribe` establishes mTLS HTTP/2 streams to `10.250.0.11:57400`, emits `/interfaces/interface[name=Ethernet1]/state/counters/out-discards` every `10s` (`SAMPLE`), delivers an instantaneous `ON_CHANGE` event within `< 150ms` when BGP transitions `ESTABLISHED -> IDLE`, and exposes typed Prometheus metrics on `:9804/metrics`.',
      comparisonTable: {
        title: 'SNMPv3 Polling vs OpenConfig gNMI Streaming Telemetry',
        headers: ['Dimension', 'Legacy SNMPv3 Polling', 'OpenConfig gNMI Telemetry'],
        rows: [
          ['Transport & Security', 'UDP/161 polling; USM auth/priv per packet', 'gRPC/HTTP2 over TLS/mTLS (TCP/57400 or 6030)'],
          ['Data Modeling', 'Unstructured vendor-specific ASN.1 OID MIBs', 'Strongly typed OpenConfig YANG models (`JSON_IETF`/`PROTO`)'],
          ['Detection Latency', 'Poller interval (60s–300s) misses microbursts', 'Sub-second `ON_CHANGE` state push + 5–10s `SAMPLE` counters'],
          ['Control-Plane Load', 'High CPU spikes during full MIB table walks', 'Low push-only incremental serialization from device DB']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Enabling `ON_CHANGE` telemetry subscription across all `/interfaces/interface/state` paths causes switch gRPC CPU > 80% and drops collector buffers',
          causes: [
            'Subscribing at the parent container `/interfaces/interface/state` with `ON_CHANGE` forces the switch to stream every byte/packet counter update multiple times per second!'
          ],
          resolution: [
            'Split subscriptions: bind `ON_CHANGE` strictly to discrete enum leaves (`oper-status`, `session-state`) with a `60s` heartbeat, and use `SAMPLE` (`10s–15s`) for all numeric counters.'
          ]
        },
        {
          symptom: '`gnmic` logs `rpc error: code = Unavailable desc = connection error: x509: certificate is valid for 127.0.0.1, not 10.250.0.11`',
          causes: [
            'Switch TLS certificate lacked an IP/DNS Subject Alternative Name (SAN) matching the management address, or `gnmi` server bound to the default VRF instead of `MGMT`.'
          ],
          resolution: [
            'Issue switch server certs with explicit `IP SAN` + `DNS SAN` matching the management FQDN/IP, and verify `show netconf-yang status` / `show management api gnmi` binds the target VRF.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why must you NEVER configure gNMI `ON_CHANGE` mode on `/interfaces/interface/state/counters/in-octets`?',
          a: 'Traffic counters increment continuously on every packet. Applying `ON_CHANGE` forces the switch telemetry agent to serialize and stream constant updates as fast as its internal cadence permits, saturating switch CPU, management bandwidth, and TSDB ingestion. Use `SAMPLE` (e.g., 10s) for monotonic counters and reserve `ON_CHANGE` strictly for discrete state transitions (`oper-status`, BGP `session-state`).',
          difficulty: 'Principal'
        },
        {
          q: 'What does `heartbeat-interval` accomplish on an `ON_CHANGE` gNMI subscription?',
          a: 'When a BGP session stays `ESTABLISHED` for days, `ON_CHANGE` emits zero messages. Without `heartbeat-interval` (e.g., 60s), a Prometheus collector cannot distinguish between a healthy quiet state and a silently wedged telemetry stream or stale series. Heartbeats periodically re-emit the last state so staleness alerts remain accurate.',
          difficulty: 'Principal'
        },
        {
          q: 'How does OpenConfig YANG simplify multi-vendor observability compared to SNMP MIBs?',
          a: 'SNMP requires maintaining separate vendor MIB parsers (`CISCO-*`, `ARISTA-*`, `JUNIPER-*`) for basic BGP states or optical power. OpenConfig defines a shared, vendor-neutral YANG schema so a single `gnmic` subscription path and single Grafana/PromQL rule work uniformly across Arista EOS, Cisco IOS-XE/XR, and Juniper Junos.',
          difficulty: 'Senior'
        },
        {
          q: 'Why should PromQL always wrap OpenConfig gNMI byte/error counters in `rate()` or `increase()`?',
          a: 'OpenConfig telemetry counters are monotonically increasing integers since device boot (or counter wrap/restart). Comparing raw counter values fails across reboots or counter resets; `rate()` and `increase()` compute per-second slopes cleanly and detect/handle counter resets automatically.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Validate gNMI Subscription Split & PromQL Microburst Detection',
        objectives: [
          'Separate `SAMPLE` counter subscriptions from `ON_CHANGE` state subscriptions in `gnmic`.',
          'Test `rate()` PromQL detection of incremental interface errors and discards.'
        ],
        steps: [
          'Review the `gnmic.yaml` subscription block and verify `in-octets`/`out-discards` use `stream-mode: sample` while `session-state`/`oper-status` use `on_change` with `heartbeat-interval: 60s`.',
          'Optionally run `gnmic` against a local Arista cEOS or Nokia SR Linux Containerlab node (`gnmic -a clab-topo-srl --insecure capabilities`) to inspect OpenConfig YANG capabilities.',
          'Validate the PromQL `rate(...[2m]) > 0` alert expression using mock Prometheus metrics.'
        ]
      },
      references: [
        { label: 'OpenConfig gNMI Protocol Specification', url: 'https://github.com/openconfig/reference/blob/master/rpc/gnmi/gnmi-specification.md' },
        { label: 'gNMIc Collector Official Documentation', url: 'https://gnmic.openconfig.net/' },
        { label: 'Prometheus PromQL Querying Basics', url: 'https://prometheus.io/docs/prometheus/latest/querying/basics/' }
      ]
    }
  );

  // ---------------------------------------------------------------------------
  // 11. auto-vault-oidc-secrets-rbac
  // ---------------------------------------------------------------------------
  addTopic(
    automation,
    autoOpsCat,
    subGitopsSwim,
    {
      id: 'auto-vault-oidc-secrets-rbac',
      title: 'Secretless Automation Pipelines: HashiCorp Vault Dynamic Creds, GitHub/GitLab OIDC JWT & Audit Trails',
      level: 'Principal',
      studyTime: '3h',
      tags: ['HashiCorp Vault', 'OIDC', 'JWT', 'Secretless', 'SSH CA', 'RBAC', 'Audit Trail'],
      reviewDate: '2026-12-17',
      designBrief: 'Eliminate static CI repository passwords and long-lived SSH keys by federating GitHub/GitLab OIDC JWTs into HashiCorp Vault JWT auth, minting short-TTL signed SSH certs and dynamic creds with bound_claims RBAC and immutable audit attribution.',
      overview: 'Storing static TACACS+ passwords, cloud IAM access keys, or unrotated SSH private keys inside GitHub/GitLab Secrets turns one leaked token or misconfigured branch workflow into a full network compromise. Secretless automation replaces static secrets with **OIDC Workload Identity Federation**: the CI runner obtains an ephemeral cryptographically signed JWT from GitHub/GitLab, exchanges it with **HashiCorp Vault** under strict `bound_claims` (`repository`, `ref: refs/heads/main`, `environment: production`), and receives short-lived dynamic SSH certificates or cloud STS tokens tied directly to the commit SHA in Vault and TACACS+ audit logs.',
      keyConcepts: [
        {
          term: 'OIDC JWT Federation (`id-token: write`)',
          detail: 'Instead of keeping a static `VAULT_TOKEN` in CI, GitHub Actions/GitLab CI mints a short-lived OIDC JWT (`iss`, `sub`, `repository`, `ref`, `environment`, `sha`) per job. Vault verifies the JWT signature against the provider’s public JWKS endpoint (`oidc_discovery_url`) without shared static secrets.'
        },
        {
          term: 'Strict `bound_claims` & `bound_subject` RBAC',
          detail: 'Never configure a Vault JWT role with only `bound_claims: { repository_owner: "my-org" }`—that would allow ANY unreviewed feature branch or test repo in the org to fetch production network credentials! Bind strictly to `repository`, `ref: "refs/heads/main"`, and `environment: "production"` (or require `job_workflow_ref`).'
        },
        {
          term: 'Vault SSH Client CA vs Static Private Keys',
          detail: 'Instead of sharing one static SSH key across 20 runners, the runner generates an ephemeral keypair in memory and asks Vault (`ssh-client-signer/sign/netops-role`) to sign the public key with a 10-minute TTL (`valid_before`), `valid_principals: "netops-ci"`, and extensions embedding the Git commit SHA. Devices trust only the Vault CA public key (`TrustedUserCAKeys` / IOS-XE/EOS SSH cert trust).'
        },
        {
          term: 'End-to-End Cryptographic Audit Attribution',
          detail: 'Vault Audit Devices log the JWT `actor`, `repository`, `sha`, `entity_id`, and exact secret/SSH cert leased. Correlating Vault `serial` / SSH `key_id` with TACACS+ / syslog command accounting proves *which* PR and *who* approved every CLI/RESTCONF push.'
        }
      ],
      architectureDetails: [
        'Handling Network Devices Without Native SSH CA Support: While Linux servers, Arista EOS, and modern platforms support OpenSSH CA certificates cleanly, legacy IOS/FW appliances often only accept username/password or static SSH keys. For those devices, store per-environment credentials in Vault KV v2 rotated automatically via Vault/broker rotation, issue read-only least-privilege tokens (`ttl=15m`) scoped per site/role, and revoke the Vault token in the CI `always()` step.',
        'Token Scoped Blast Radius & Dual-Role Separation: Separate read-only CI roles (`netops-pr-plan`: reads Batfish/NetBox read-only token, valid on PRs) from privileged deployment roles (`netops-prod-apply`: allowed ONLY on `environment: production` + `refs/heads/main` after manual reviewer approval).',
        'Preconditions & Operational Risk Warning: Before removing static break-glass passwords or switching runners to Vault OIDC + SSH CA, verify strict NTP synchronization across Vault, runners, and target switches (`> 30s` clock drift fails `valid_after`/`valid_before` SSH certificate checks!), keep an offline/OOB hardware-token break-glass account stored in an encrypted physical/dedicated vault in case Vault itself is unreachable during a network outage, and test `bound_claims` rejection from a non-`main` branch.',
        'Deterministic Rollback & Emergency Revocation: If a CI runner or job is suspected compromised, immediately disable the Vault JWT role (`vault delete auth/jwt/role/netops-prod`) or revoke all active leases (`vault lease revoke -prefix auth/jwt/`), cutting access within the short TTL (`<= 15m`) without rotating static passwords on 1,000 switches. To recover from an OIDC outage during a P1 incident, follow the documented break-glass OOB bastion runbook.'
      ],
      cliConfigs: [
        {
          title: 'HashiCorp Vault OIDC JWT Auth Role & Ephemeral SSH CA Signer Setup',
          platform: 'HashiCorp Vault CLI / HCL (GUI: Access > Auth Methods > JWT)',
          code: `# 1. Enable JWT auth pointing at GitHub Actions OIDC JWKS
vault auth enable jwt
vault write auth/jwt/config \\
  oidc_discovery_url="https://token.actions.githubusercontent.com" \\
  bound_issuer="https://token.actions.githubusercontent.com"

# 2. Least-privilege HCL policy for production deploy ONLY
vault policy write netops-prod-policy - <<EOF
path "ssh-client-signer/sign/netops-ci" { capabilities = ["create", "update"] }
path "secret/data/netops/prod/*"         { capabilities = ["read"] }
EOF

# 3. Bind JWT role strictly to main branch + production protected environment!
vault write auth/jwt/role/netops-prod - <<EOF
{
  "role_type": "jwt",
  "user_claim": "actor",
  "bound_audiences": "https://token.actions.githubusercontent.com",
  "bound_claims": {
    "repository": "corp-infra/network-gitops",
    "ref": "refs/heads/main",
    "environment": "production"
  },
  "token_policies": ["netops-prod-policy"],
  "token_ttl": "15m",
  "token_max_ttl": "20m"
}
EOF`
        },
        {
          title: 'Secretless GitHub Actions Job Exchanging OIDC JWT for Ephemeral Vault SSH Cert',
          platform: 'GitHub Actions YAML + HashiCorp Vault SSH Signer',
          code: `jobs:
  deploy-prod-fabric:
    environment: production
    runs-on: [self-hosted, netops-runner]
    permissions:
      id-token: write # Required to mint OIDC JWT
      contents: read
    steps:
      - uses: actions/checkout@v4

      - name: Authenticate to Vault via OIDC JWT (Zero Static Secrets!)
        id: vault
        uses: hashicorp/vault-action@v3
        with:
          url: https://vault.corp.example:8200
          method: jwt
          role: netops-prod
          exportToken: true
          secrets: |
            secret/data/netops/prod/netbox token | NETBOX_API_TOKEN ;

      - name: Mint 10-minute Ephemeral SSH Certificate Bound to Git SHA
        env:
          VAULT_TOKEN: \${{ steps.vault.outputs.vault_token }}
        run: |
          ssh-keygen -t ed25519 -N "" -f /tmp/ephem_key -C "sha-\${{ github.sha }}"
          vault write -field=signed_key ssh-client-signer/sign/netops-ci \\
            public_key=@/tmp/ephem_key.pub valid_principals="netops-ci" > /tmp/ephem_key-cert.pub
          python3 scripts/deploy_nornir.py --ssh-key /tmp/ephem_key

      - name: Deterministic Token & Key Cleanup
        if: always()
        env:
          VAULT_TOKEN: \${{ steps.vault.outputs.vault_token }}
        run: |
          vault token revoke -self || true
          rm -f /tmp/ephem_key /tmp/ephem_key.pub /tmp/ephem_key-cert.pub`
        }
      ],
      expected: 'Simulated evidence (offline lab model): Feature-branch jobs attempting `vault write auth/jwt/login role=netops-prod` fail with `error validating claims: claim "ref" does not match`; approved `main` jobs inside `environment: production` mint a `15m` Vault token + signed `ed25519` SSH cert embedding `sha-<commit>`, deploy cleanly, and execute `vault token revoke -self` in `always()`.',
      comparisonTable: {
        title: 'Automation Credential Management Models Compared',
        headers: ['Model', 'Credential Lifetime', 'Leak Blast Radius', 'Audit Attribution'],
        rows: [
          ['Static SSH Key / Password in Git CI', 'Months / Years', 'Full access until manual fleet password rotation', 'Generic shared service account only'],
          ['Vault Static KV + AppRole SecretID', 'Static KV + rotatable SecretID', 'SecretID rotation gap if leaked in CI', 'Tracks CI runner ID, weak commit link'],
          ['Vault OIDC JWT + Dynamic Creds / SSH CA', '5–15 minutes per job', 'Zero static CI secrets; expires automatically in minutes', 'Exact Git actor, repo, branch, environment & SHA logged']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Approved `main` branch deployment fails Vault authentication with `claim "environment" does not match` or `invalid audience`',
          causes: [
            'The GitHub Actions job omitted `environment: production` (so the JWT omitted the `environment` claim), OR `bound_audiences` did not match the audience requested by `vault-action`.'
          ],
          resolution: [
            'Ensure the CI job sets `environment: production` matching `bound_claims.environment` in the Vault JWT role, and align `audience` (`jwtAudience`) with `bound_audiences`.'
          ]
        },
        {
          symptom: 'Ephemeral Vault-signed SSH certificate works in DC-1 but fails on DC-2 devices with `Permission denied (publickey)`',
          causes: [
            'NTP clock drift on DC-2 exceeded Vault’s `valid_after` skew tolerance (e.g., switch clock 2 minutes behind UTC), OR `TrustedUserCAKeys` was missing on DC-2 nodes.'
          ],
          resolution: [
            'Verify NTP synchronization (`show ntp status` / `chronyc tracking`) across Vault servers, CI runners, and all network devices; confirm CA public key enrollment on DC-2.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why is omitting `ref` or `environment` from Vault OIDC `bound_claims` dangerous even if `repository` is restricted?',
          a: 'If `bound_claims` only checks `repository`, any developer who creates an unreviewed feature branch or modifies a workflow YAML on a branch can mint a valid OIDC JWT and pull production network secrets from Vault! Binding `ref: "refs/heads/main"` AND `environment: "production"` forces GitHub/GitLab branch protection and peer approval gates before Vault ever issues a production token.',
          difficulty: 'Principal'
        },
        {
          q: 'How do ephemeral Vault SSH certificates improve network security over rotating static SSH keys quarterly?',
          a: 'Static SSH keys remain valid until manually purged from every switch `authorized_keys` / AAA config, and give no trace of which CI run used them. Vault-signed SSH certificates expire automatically in 10–15 minutes (`valid_before`), never require pushing per-user keys to switches (switches only trust the single Vault CA public key), and embed exact `key_id`/commit SHA metadata for forensics.',
          difficulty: 'Principal'
        },
        {
          q: 'What break-glass precaution must exist when migrating all network automation and Bastion SSH to HashiCorp Vault?',
          a: 'Avoid circular dependency ("chicken-and-egg" lockouts): if the core network outage severs reachability to the Vault cluster itself, engineers still need access to fix routing! Maintain a dedicated, hardware-MFA-protected OOB break-glass local/emergency credential stored offline in a secure break-glass vault and never dependent on live WAN reachability to Vault.',
          difficulty: 'Principal'
        },
        {
          q: 'Why should a CI job still execute `vault token revoke -self` inside an `if: always()` step even when the Vault token TTL is only 15 minutes?',
          a: 'If a job finishes in 45 seconds, the short-lived token would otherwise remain valid for the remaining 14 minutes—exposing an unnecessary window if self-hosted runner logs or memory were inspected. Explicit revocation in `always()` shrinks token exposure strictly to actual execution duration.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Test OIDC Claim Binding & Short-TTL SSH Certificate Lifecycle',
        objectives: [
          'Verify Vault `bound_claims` rejects non-`main` JWT claims.',
          'Sign and inspect an ephemeral SSH certificate TTL and `principals` via `ssh-keygen -L`.'
        ],
        steps: [
          'In a local `vault server -dev` container, enable `ssh` secrets engine (`vault secrets enable -path=ssh-client-signer ssh`) and configure a CA.',
          'Create role `netops-ci` with `ttl: 10m`, sign a local test public key, and inspect it using `ssh-keygen -L -f /tmp/ephem_key-cert.pub` to verify `Valid: from ... to ...` and `Principals: netops-ci`.',
          'Review the `auth/jwt/role/netops-prod` JSON and document why removing `environment` or `ref` widens blast radius.'
        ]
      },
      references: [
        { label: 'HashiCorp Vault JWT / OIDC Auth Docs', url: 'https://developer.hashicorp.com/vault/docs/auth/jwt' },
        { label: 'GitHub Actions OIDC with HashiCorp Vault Guide', url: 'https://docs.github.com/en/actions/security-for-github-actions/security-hardening-your-deployments/configuring-openid-connect-in-hashicorp-vault' },
        { label: 'HashiCorp Vault KV Secrets Engine Docs', url: 'https://developer.hashicorp.com/vault/docs/secrets/kv' }
      ]
    }
  );

  // ---------------------------------------------------------------------------
  // 12. auto-firmware-swim-orchestration
  // ---------------------------------------------------------------------------
  addTopic(
    automation,
    autoOpsCat,
    subGitopsSwim,
    {
      id: 'auto-firmware-swim-orchestration',
      title: 'Automated Multi-Vendor Firmware Upgrade Orchestration: Pre-Flight Space/Peer Checks, Staging & Abort Criteria',
      level: 'Principal',
      studyTime: '3.5h',
      tags: ['SWIM', 'Firmware Upgrade', 'Catalyst 9000', 'Install Mode', 'Pre-Flight', 'SHA-512', 'Abort Criteria'],
      reviewDate: '2026-12-17',
      designBrief: 'Automate Software Image Management (SWIM) safely across multi-vendor switches and firewalls using SHA-512 staging, bootflash/HA pre-flight invariants, non-disruptive pre-staging, and strict per-wave abort criteria.',
      overview: 'Automating firmware upgrades across hundreds of switches and firewalls without rigorous pre-flight invariants and wave boundaries turns a bad flash file or dual-peer reload into a multi-site hardware recovery emergency. Enterprise **SWIM (Software Image Management)** pipelines split upgrades into distinct non-disruptive phases (Golden Image Catalog + SHA-512 verification -> Pre-Flight Health & Space Gates -> Out-of-Window Image Staging) before executing failure-domain wave activation with automated post-reload pyATS/BGP health checks and hard Abort Criteria.',
      keyConcepts: [
        {
          term: 'Golden Image Catalog & Cryptographic Verification',
          detail: 'Maintain a vetted Golden Image registry mapping hardware PID (`C9300-48UXM`, `DCS-7050SX3`, `PA-3420`) -> target NOS version -> exact vendor SHA-512 checksum. Never rely solely on file size—verify on-device `verify /sha512 flash:...` (or `sha512sum`) *before* scheduling activation!'
        },
        {
          term: 'Mandatory Pre-Flight Invariants (Fail Before Transfer/Reload)',
          detail: 'Before upgrading ANY device, assert: (1) free flash/bootflash >= `2.5x` image size (run `install remove inactive` first if low!), (2) `running-config == startup-config` (`write memory` saved), (3) HA/SVL/VSX/MLAG peer is `In-Sync` / `SSO Ready` (NEVER upgrade a degraded single-leg HA pair!), (4) dual PSUs healthy, and (5) golden BGP/OSPF/LACP neighbor baseline captured.'
        },
        {
          term: 'Non-Disruptive Pre-Staging vs Maintenance Window Activation',
          detail: 'Copy images and expand packages during normal business hours (`staging` phase) with zero traffic impact, confirming SHA-512 and `boot` variables (`packages.conf` in IOS-XE Install Mode). During the maintenance window, only reload/switchover executes—cutting window duration by 60–80%.'
        },
        {
          term: 'Wave Isolation & Hard Abort Criteria',
          detail: 'Upgrade Canary -> Wave A (Peer 1 / Secondary HA node) -> Post-Reload Soak & pyATS Gate -> Wave B (Peer 2 / Primary HA node). Abort the entire fleet immediately if: (a) Canary fails to rejoin within SLA, (b) new CRC/optic alarms appear, (c) BGP/OSPF/STP/NAC fails parity, or (d) any device enters ROMMON/failsafe.'
        }
      ],
      architectureDetails: [
        'IOS-XE Bundle vs Install Mode & Catalyst Center SWIM: Modern Catalyst 9000 switches MUST run **Install Mode** (`boot system flash:packages.conf`, upgraded via `install add file ... activate commit`) rather than legacy Bundle Mode (`.bin`), which wastes RAM and breaks fast reload/ISSU. In Catalyst Center GUI (`Design > Image Repository` & `Provision > Inventory > Software Images`), tag Golden Images and schedule `Distribute` separately from `Activate`.',
        'Multi-Vendor HA Sequencing Nuances: On Palo Alto HA (`ha-passive` first -> suspend/failover -> upgrade peer), Aruba VSX (`vsx update-software` orchestrating Secondary then Primary), and Arista MLAG (`reload-delay` + single-chassis maintenance mode with BGP graceful-restart/drain), automation MUST never schedule both peers in the same Ansible/Nornir parallel batch!',
        'Preconditions & Operational Risk Warning: Attempting `install add file ... activate commit` on a Catalyst 9300 StackWise ring with insufficient free `flash:` across any stack member (`flash-1:` through `flash-4:`) or mismatched `boot` statements drops members into `V-Mismatch` or ROMMON during reload! Always check free space on EVERY stack member and run `install remove inactive` beforehand. Never initiate an automated upgrade if PSU/fan redundancy is degraded or if an out-of-band console server is unreachable.',
        'Deterministic Rollback: On IOS-XE `install add ... activate` (without immediate `commit`), the switch automatically reverts to the prior `packages.conf` set if `install commit` is not confirmed within the abort timer (`install abort`). For already-committed or non-transactional NOS platforms, retain the previous Golden Image on `flash:`/`/mnt/flash` alongside `startup-config` backup so operators (or `boot-config` rollback) can restore prior firmware on next reload cleanly.'
      ],
      cliConfigs: [
        {
          title: 'Python / Nornir SWIM Pre-Flight Gate (Space, SHA-512, Stack & HA Sync Check)',
          platform: 'Python 3.11+ / SWIM Pre-Flight Automation',
          code: `def evaluate_swim_preflight(device: dict) -> tuple[bool, list[str]]:
    reasons = []
    # 1. Require 2.5x image size free on ALL stack/supervisor flash filesystems
    required_mb = int(device["image_size_mb"] * 2.5)
    for member, free_mb in device["flash_free_mb_by_member"].items():
        if free_mb < required_mb:
            reasons.append(f"{member} low flash: {free_mb}MB < {required_mb}MB required")

    # 2. Verify SHA-512 hash already matches Golden Catalog on target device
    if device["staged_sha512"].lower() != device["expected_sha512"].lower():
        reasons.append("SHA-512 mismatch on staged image")

    # 3. Never upgrade an HA/MLAG/VSX/SVL node if peer is NOT healthy/synced!
    if device["is_ha_pair"] and device["ha_sync_state"] not in ("SSO_READY", "IN_SYNC", "ACTIVE_PASSIVE_SYNC"):
        reasons.append(f"Degraded HA state: {device['ha_sync_state']}")

    # 4. Require saved config & healthy power before reload
    if device["unsaved_config_diff"]:
        reasons.append("Unsaved running-config changes detected")
    if device["psu_faults"] > 0:
        reasons.append(f"Hardware PSU fault count={device['psu_faults']}")

    return (len(reasons) == 0, reasons)

# Abort entire fleet wave if any Canary or Wave-A device returns (False, reasons) or fails post-reload pyATS gate`
        },
        {
          title: 'Catalyst 9300/9500 Non-Interactive Install Mode SWIM & Arista EOS Staging',
          platform: 'Cisco IOS-XE 17.12/17.15 & Arista EOS CLI (Pre-Stage vs Activate)',
          code: `! === 1. Cisco IOS-XE Install Mode (GUI equiv: Catalyst Center > Provision > Image Update) ===
! Pre-Stage (Zero Traffic Impact — Run Days Ahead)
show boot
dir all-filesystems | include bytes free
install remove inactive
copy https://repo.corp.example/images/cat9k_iosxe.17.12.04.SPA.bin flash:
verify /sha512 flash:cat9k_iosxe.17.12.04.SPA.bin
write memory

! Maintenance Window Activation (With Auto-Abort Timer Rollback Safety!)
! Using separate activate + 15-min auto-abort timer instead of blind 'commit':
install add file flash:cat9k_iosxe.17.12.04.SPA.bin activate auto-abort-timer 00:15:00
! (Switch reloads; if automated pyATS post-check passes within 15 min, confirm:)
install commit
! (If unreachable or pyATS fails -> do nothing or run 'install abort' to auto-rollback!)

! === 2. Arista EOS Pre-Stage + Graceful Maintenance Drain ===
! copy https://repo.corp.example/EOS-4.32.2F.swi flash:
! verify /sha512 flash:EOS-4.32.2F.swi
! configure session SWIM-PRE && boot system flash:EOS-4.32.2F.swi && commit
! (During window: BGP maintenance mode -> reload -> verify MLAG/BGP -> exit maintenance)`
        }
      ],
      expected: 'Simulated evidence (offline lab model): `evaluate_swim_preflight()` rejects any switch whose `flash-2` has `< 2.5x` image free space, `ha_sync_state == "DEGRADED"`, or `unsaved_config_diff == True` BEFORE copying or reloading; on IOS-XE, `install add ... activate auto-abort-timer 00:15:00` automatically rolls back to prior packages if automation cannot run `install commit` within 15 minutes.',
      comparisonTable: {
        title: 'SWIM Upgrade Failure Modes & Automated Controls',
        headers: ['Failure Risk', 'Platform Example', 'Automated SWIM Guardrail'],
        rows: [
          ['Flash exhaustion mid-expansion', 'Catalyst 9300 member-2 flash full', 'Check `free >= 2.5x` on ALL stack members + `install remove inactive`'],
          ['Corrupted SCP/HTTPS transfer', 'Truncated `.bin`/`.swi` image', 'Mandatory on-box `verify /sha512` matching Golden Catalog before reload'],
          ['Simultaneous HA pair outage', 'Both vPC/VSX/PA-HA nodes rebooted together', 'Inventory `wave` partitioning + `ha_sync_state` pre-check'],
          ['Broken routing post-upgrade', 'New NOS introduces BGP/MTU regression', '`auto-abort-timer` + post-reload pyATS gate + hard Canary Abort']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Catalyst 9300 stack reboots after an automated upgrade and Member 3 fails to join with `V-Mismatch` or drops into `switch:` ROMMON',
          causes: [
            'Pre-flight script checked free flash only on the Active switch (`flash:`), ignoring `flash-3:` which filled up during `.pkg` expansion, OR `boot system` still referenced an old `.bin` instead of `packages.conf`.'
          ],
          resolution: [
            'Verify `dir all-filesystems` checks every stack member (`flash-1:`..`flash-N:`) for `>= 2.5x` image size, ensure `boot system flash:packages.conf` + `no boot manual`, and use `software auto-upgrade` / `install add ... activate`.'
          ]
        },
        {
          symptom: 'Upgrading Switch-A of an MLAG/VSX pair causes 100% traffic outage instead of hitless failover',
          causes: [
            'Automation failed to verify pre-flight `peer-link` / ISL health and downstream orphan-port redundancy (some servers were single-homed to Switch-A only, or Switch-B had an active BGP/STP fault).'
          ],
          resolution: [
            'Enforce `ha_sync_state == IN_SYNC` pre-flight, validate single-homed vs dual-homed attachment expectations, and gracefully drain BGP (`bgp maintenance` / AS-prepend / cost-out) prior to reload.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why must a SWIM pre-flight script enforce `free_space >= 2.5x` image size on EVERY stack member rather than checking only the primary switch flash?',
          a: 'In IOS-XE Install Mode, copying the `.bin` image (`1x`) and extracting sub-packages (`~1x`) plus retaining rollback backup files requires well over twice the image size across EVERY physical switch flash in the stack (`flash-1:` through `flash-N:`). Checking only active `flash:` allows member 3 to fail extraction silently and boot into `V-Mismatch` or ROMMON.',
          difficulty: 'Principal'
        },
        {
          q: 'How does separating IOS-XE `install activate auto-abort-timer` from `install commit` provide deterministic rollback safety?',
          a: 'If `install add ... activate commit` is issued in one command and the new NOS breaks management reachability or BGP, the change is permanently committed. Omitting `commit` and setting `auto-abort-timer 00:15:00` tells the switch to revert automatically to the prior working software packages if automation fails to reach the box and send `install commit` after post-reload verification.',
          difficulty: 'Principal'
        },
        {
          q: 'Why should SWIM pipelines split image distribution/staging from maintenance-window activation?',
          a: 'Copying 1–2 GB NOS binaries over slow WAN links to 200 branch switches and running SHA-512 checksums takes hours and causes zero packet impact. Executing distribution during business days ensures 100% of images are verified on flash before the tight maintenance window opens, minimizing window duration and WAN congestion.',
          difficulty: 'Senior'
        },
        {
          q: 'What strict Abort Criteria should stop an automated fleet upgrade mid-rollout?',
          a: 'Halt immediately if: (1) any Canary or Wave-A node misses its reload SLA, (2) post-reload pyATS/Suzieq fails BGP/OSPF/LACP/CRC parity checks, (3) an HA/MLAG/VSX pair fails to re-sync within its soak window, or (4) syslog/telemetry records crashinfo or hardware PSU/optic alarms.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Build & Test a SWIM Pre-Flight Gate & Rollback Timer Runbook',
        objectives: [
          'Catch low stack-member flash, SHA-512 mismatch, and degraded HA peer state before upgrade.',
          'Validate the two-step `activate auto-abort-timer` -> `pyATS gate` -> `install commit` decision flow.'
        ],
        steps: [
          'Run `evaluate_swim_preflight()` in Python with a clean mock switch dictionary and confirm `(True, [])`.',
          'Mutate `flash_free_mb_by_member["flash-3"]` below `2.5x`, then mutate `ha_sync_state` to `"DEGRADED"`, confirming immediate abort before staging/reload.',
          'Document the exact IOS-XE/EOS/PAN-OS pre-stage vs window-activation command sequence with rollback SLA.'
        ]
      },
      references: [
        { label: 'Cisco Catalyst 9000 Software Upgrade Guide (Install Mode)', url: 'https://www.cisco.com/c/en/us/support/docs/switches/catalyst-9300-series-switches/216231-upgrade-guide-for-cisco-catalyst-9000-sw.html' },
        { label: 'Cisco Catalyst Center SWIM User Guide', url: 'https://www.cisco.com/c/en/us/td/docs/cloud-systems-management/network-automation-and-management/dna-center/2-3-7/user_guide/b_cisco_dna_center_ug_2_3_7.html' }
      ]
    }
  );

  // ===========================================================================
  // PART B: 6 CLOUD-NATIVE / KUBERNETES / CILIUM / SRE LESSONS (`cloud-native`)
  // ===========================================================================
  const k8sCat = { id: 'k8s-cilium-networking' };
  const sreCat = { id: 'network-sre-reliability' };

  const subK8sPolicyMesh = {
    id: 'k8s-policy-gateway-multicluster',
    name: 'Zero-Trust NetworkPolicy, ClusterMesh & Gateway API',
    summary: 'Zero-trust default-deny NetworkPolicy semantics, Cilium ClusterMesh multi-cluster Global Services & identity sync, and Gateway API TLS termination/passthrough/canary traffic management with ExternalDNS.'
  };

  const subK8sEbpfTelco = {
    id: 'k8s-ebpf-sriov-telco',
    name: 'Runtime eBPF Security (Tetragon) & Multus / SR-IOV Data Planes',
    summary: 'Kernel-level runtime tracing and synchronous socket/process enforcement with Cilium Tetragon, and multi-homed Multus + SR-IOV / DPDK deterministic low-latency Pod networking.'
  };

  const subSreChaos = {
    id: 'sre-chaos-capacity-engineering',
    name: 'Network Chaos GameDays & Tail-Latency Capacity Modeling',
    summary: 'Hypothesis-driven Chaos GameDays, graceful Pod/LB connection draining, and M/M/1 N-1 capacity headroom math preventing tail-latency collapses.'
  };

  // ---------------------------------------------------------------------------
  // 13. k8s-networkpolicy-default-deny
  // ---------------------------------------------------------------------------
  addTopic(
    cloudNative,
    k8sCat,
    subK8sPolicyMesh,
    {
      id: 'k8s-networkpolicy-default-deny',
      title: 'Kubernetes NetworkPolicy Zero-Trust Default-Deny, namespaceSelector/podSelector Semantics & DNS Pitfalls',
      level: 'Principal',
      studyTime: '3h',
      tags: ['Kubernetes', 'NetworkPolicy', 'Zero Trust', 'CoreDNS', 'namespaceSelector', 'podSelector', 'CNI'],
      reviewDate: '2026-12-17',
      designBrief: 'Isolate Kubernetes namespaces with default-deny Ingress/Egress NetworkPolicies, avoid the fatal YAML list OR-vs-AND selector bug, preserve CoreDNS/NodeLocal DNSCache paths, and verify CNI enforcement.',
      overview: 'By default, Kubernetes operates as a flat all-to-all network where any compromised Pod can scan databases across every namespace. Enforcing zero-trust micro-segmentation with native `NetworkPolicy` requires mastering its additive allow-only semantics, applying default-deny `Ingress` and `Egress` baselines cleanly, avoiding the classic YAML list `OR` vs `AND` `namespaceSelector`/`podSelector` bug, and preserving CoreDNS (`UDP/TCP 53`) and health-probe paths.',
      keyConcepts: [
        {
          term: 'Additive Allow-Only Semantics (No Explicit Deny)',
          detail: 'Standard Kubernetes `NetworkPolicy` has zero `action: Deny` rules. Once ANY policy selects a Pod (`podSelector`) for `Ingress` or `Egress`, all non-matching traffic in that direction is implicitly dropped. Creating an empty `podSelector: {}` policy with `policyTypes: ["Ingress", "Egress"]` establishes a strict namespace Default-Deny baseline.'
        },
        {
          term: 'CRITICAL YAML Trap: Combined AND vs Separate-Item OR Selectors',
          detail: 'In YAML `from:` / `to:` arrays, writing `- namespaceSelector: ...` and `podSelector: ...` under ONE hyphen (`-`) means logical **AND** (only Pods with that label INSIDE that specific namespace). Putting two separate hyphens (`- namespaceSelector:` followed by `- podSelector:`) means logical **OR**—accidentally permitting matching Pods from EVERY namespace in the cluster!'
        },
        {
          term: 'DNS Egress Pitfalls (CoreDNS + NodeLocal DNSCache)',
          detail: 'Applying `default-deny-egress` immediately breaks service discovery unless UDP/TCP `53` is explicitly allowed to `kube-system` Pods (`k8s-app: kube-dns`). Even trickier: if the cluster runs `NodeLocal DNSCache` (`169.254.20.10` link-local IP), Pod egress rules MUST allow `169.254.20.10/32` or standard `podSelector` rules will drop DNS!'
        },
        {
          term: 'CNI Enforcement & Kubelet Probe Interaction',
          detail: 'Kubernetes API accepts `NetworkPolicy` objects even on CNIs that silently ignore them (`flannel`, basic `bridge`)! Always verify CNI enforcement (`Cilium`, `Calico`). Note that `kubelet` local HTTP/TCP liveness probes originate from the host node IP and are permitted automatically on compliant CNIs, whereas external cloud LB probes require CIDR allowance.'
        }
      ],
      architectureDetails: [
        'Dual-Layer Isolation (`NetworkPolicy` + `CiliumNetworkPolicy` / Calico): Native `NetworkPolicy` is namespace-scoped and covers L3/L4 (`IPBlock`, `namespaceSelector`, `podSelector`, ports). When teams need cluster-wide policies, DNS FQDN rules (`toFQDNs`), or L7 HTTP enforcement, pair namespace default-deny baselines with `CiliumNetworkPolicy` or Calico `GlobalNetworkPolicy` (which also supports explicit `Deny` above allow rules).',
        'Why `ipBlock` Exceptions Fail for Ephemeral Cluster Pods: Never rely on `ipBlock: cidr: 10.244.0.0/16` to restrict intra-cluster Pods—Pod IPs rotate constantly and CNI SNAT (`kube-proxy`) can rewrite source IPs on NodePort/ClusterIP hops. Always match intra-cluster workloads via `namespaceSelector` + `podSelector` labels, reserving `ipBlock` strictly for external egress (`except: ["169.254.169.254/32"]` blocking Cloud IMDS metadata!).',
        'Preconditions & Operational Risk Warning: Never apply a `default-deny-egress` `NetworkPolicy` to a production namespace without first bundling the CoreDNS (`UDP/TCP 53`), `NodeLocal DNSCache`, observability scrape (`Prometheus`), and application dependency allow-policies in the same atomic Git commit—and verify via `hubble observe` / `calico` audit logs before cutting over. Applying `default-deny-ingress` on `kube-system` or ingress-controller namespaces without permitting LB health checks will crash cluster ingress immediately.',
        'Deterministic Rollback: Keep `default-deny` manifests in a separate GitOps overlay or labeled cleanly (`policy-tier: baseline-deny`). To restore traffic immediately during a policy outage, run `kubectl delete networkpolicy default-deny-all -n <namespace>` (or delete the offending policy) and confirm Pod DNS/API probes recover within seconds.'
      ],
      cliConfigs: [
        {
          title: 'Zero-Trust Default-Deny + Safe AND-Combined Ingress & CoreDNS/IMDS-Blocked Egress',
          platform: 'Kubernetes networking.k8s.io/v1 (YAML)',
          code: `apiVersion: networking.k8s.io/v1
kind: NetworkPolicy
metadata:
  name: default-deny-all
  namespace: app-payments
spec:
  podSelector: {}
  policyTypes: [Ingress, Egress]
---
apiVersion: networking.k8s.io/v1
kind: NetworkPolicy
metadata:
  name: allow-dns-and-db-egress
  namespace: app-payments
spec:
  podSelector:
    matchLabels:
      app: payment-api
  policyTypes: [Ingress, Egress]
  ingress:
    # COMBINED single array item = logical AND (ONLY gateway Pods inside infra-gateway!)
    - from:
        - namespaceSelector:
            matchLabels:
              kubernetes.io/metadata.name: infra-gateway
          podSelector:
            matchLabels:
              app: api-gateway
      ports:
        - protocol: TCP
          port: 8443
  egress:
    # Mandatory CoreDNS egress (AND combined selector!)
    - to:
        - namespaceSelector:
            matchLabels:
              kubernetes.io/metadata.name: kube-system
          podSelector:
            matchLabels:
              k8s-app: kube-dns
      ports:
        - protocol: UDP
          port: 53
        - protocol: TCP
          port: 53
    # External HTTPS egress while explicitly blocking Cloud Metadata 169.254.169.254
    - to:
        - ipBlock:
            cidr: 0.0.0.0/0
            except:
              - 10.0.0.0/8
              - 172.16.0.0/12
              - 192.168.0.0/16
              - 169.254.169.254/32
      ports:
        - protocol: TCP
          port: 443
# Rollback: kubectl delete netpol default-deny-all allow-dns-and-db-egress -n app-payments`
        },
        {
          title: 'NetworkPolicy Enforcement Validation & Negative Lateral-Movement Test',
          platform: 'kubectl & Cilium Hubble Verification (Diagnostic Only)',
          code: `# 1. Confirm NetworkPolicy objects and namespace metadata labels exist
kubectl get netpol -n app-payments -o wide
kubectl get ns infra-gateway kube-system --show-labels

# 2. Negative test: unauthorized Pod in 'dev-sandbox' MUST time out connecting to payment-api:8443
kubectl -n dev-sandbox run probe --rm -i --restart=Never --image=busybox:1.36 -- \\
  nc -zv -w 3 payment-api.app-payments.svc.cluster.local 8443

# 3. Positive test: DNS resolution + allowed path from infra-gateway succeeds
kubectl -n app-payments exec deploy/payment-api -- nslookup kubernetes.default.svc.cluster.local

# 4. Inspect real-time policy drops on Cilium
# hubble observe --namespace app-payments --verdict DROPPED --last 20`
        }
      ],
      expected: 'Simulated evidence (offline lab model): `probe` in `dev-sandbox` fails with `nc: timed out` against `payment-api.app-payments:8443`, `nslookup` inside `payment-api` succeeds via CoreDNS `UDP/53`, and `ipBlock` `except: [169.254.169.254/32]` blocks Pod SSRF attempts against cloud instance metadata while permitting external `TCP/443`.',
      comparisonTable: {
        title: 'YAML Selector Syntax: AND vs OR Semantics',
        headers: ['YAML Structure', 'Boolean Logic', 'Security Impact'],
        rows: [
          ['`- namespaceSelector: {A}` + `podSelector: {B}` (1 hyphen)', 'A **AND** B', 'Strict: only Pods `{B}` inside Namespace `{A}`'],
          ['`- namespaceSelector: {A}` then `- podSelector: {B}` (2 hyphens)', 'A **OR** B', 'DANGEROUS: admits ALL Pods in `{A}` PLUS `{B}` in EVERY namespace!'],
          ['`podSelector: {}` with `policyTypes: [Ingress, Egress]`', 'Selects all Pods; empty allow list', 'Zero-Trust Default-Deny baseline for the entire namespace']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Applying a security policy meant to restrict `payment-api` solely to `api-gateway` in `infra-gateway` still allows a Pod labeled `app: api-gateway` inside `dev-test` to connect',
          causes: [
            'The `from:` list contained two separate YAML array dashes (`- namespaceSelector:` followed by `- podSelector:`), which evaluates as logical OR instead of AND.'
          ],
          resolution: [
            'Remove the second dash so `namespaceSelector` and `podSelector` belong to the exact same `NetworkPolicyPeer` array object, and add an automated OPA/Kyverno CI lint check flagging multi-item `from:`/`to:` OR patterns.'
          ]
        },
        {
          symptom: 'All Pods in `app-payments` fail external API calls with `Temporary failure in name resolution` right after adding `default-deny-all`',
          causes: [
            '`policyTypes` included `Egress`, dropping `UDP/53` to CoreDNS (`kube-system`), OR the cluster uses `NodeLocal DNSCache` (`169.254.20.10/32`) which is not matched by `podSelector`!'
          ],
          resolution: [
            'Confirm whether `NodeLocal DNSCache` is running (`kubectl -n kube-system get ds node-local-dns`); allow both CoreDNS `kube-system` `UDP/TCP 53` and `ipBlock: 169.254.20.10/32` if NodeLocal DNS is enabled.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why is the two-dash YAML mistake (`- namespaceSelector` followed by `- podSelector`) one of the most dangerous Kubernetes security bugs?',
          a: 'In a `NetworkPolicy` `from:` or `to:` array, each hyphen (`-`) starts an independent `NetworkPolicyPeer` item evaluated with logical **OR**. Writing `- namespaceSelector` and `- podSelector` as two separate items permits EVERY Pod in the matching namespace OR any Pod with that label in ANY namespace (even an untrusted `sandbox` namespace!). Combining both keys under a single `-` evaluates logical **AND**.',
          difficulty: 'Principal'
        },
        {
          q: 'Why does permitting CoreDNS `kube-system` Pods still fail DNS resolution after `default-deny-egress` on clusters using `NodeLocal DNSCache`?',
          a: 'With `NodeLocal DNSCache`, Pods send DNS queries to a host-local link-local IP (`169.254.20.10` or `169.254.25.10`) running in `hostNetwork: true`, not to CoreDNS Pod IPs. A `podSelector`-only DNS rule does not match host-networked link-local endpoints, so you must also permit `ipBlock: { cidr: 169.254.20.10/32 }` on UDP/TCP 53.',
          difficulty: 'Principal'
        },
        {
          q: 'Why does Kubernetes `NetworkPolicy` rely on `except:` inside `ipBlock` (`0.0.0.0/0`) to block RFC 1918 and cloud metadata (`169.254.169.254`)?',
          a: 'Because `NetworkPolicy` has no explicit `Deny` action, allowing internet egress via `0.0.0.0/0` without `except:` would also let compromised Pods probe internal RFC 1918 subnets and fetch IAM role credentials from `169.254.169.254`. Using `except:` carves those sensitive CIDRs cleanly out of the internet-egress allowance.',
          difficulty: 'Senior'
        },
        {
          q: 'What happens if you deploy a valid `NetworkPolicy` YAML on a cluster running standard Flannel without a policy controller?',
          a: 'The Kubernetes API server accepts and stores the `NetworkPolicy` object cleanly (`201 Created`) because it is a core API resource, yet ZERO traffic is blocked—leaving operators with a false sense of security! Always test negative isolation probes after enabling enforcement on Cilium or Calico.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Catch the OR-vs-AND Selector Bug & Verify Default-Deny DNS Isolation',
        objectives: [
          'Reproduce how two hyphens in `from:` allow unauthorized cross-namespace Pods.',
          'Validate single-item AND enforcement and IMDS `169.254.169.254/32` exclusion.'
        ],
        steps: [
          'Create two namespaces (`infra-gateway` and `rogue-ns`), each running a Pod labeled `app: api-gateway`.',
          'Apply `default-deny-all` + an `ingress` rule mistakenly written with two hyphens (`- namespaceSelector` + `- podSelector`), and observe BOTH Pods reach `payment-api`.',
          'Fix the indentation to a single `-` item (AND), re-test, and confirm `infra-gateway` succeeds while `rogue-ns` is blocked.'
        ]
      },
      references: [
        { label: 'Kubernetes Network Policies Official Docs', url: 'https://kubernetes.io/docs/concepts/services-networking/network-policies/' },
        { label: 'Kubernetes Declare Network Policy Walkthrough', url: 'https://kubernetes.io/docs/tasks/administer-cluster/declare-network-policy/' }
      ]
    }
  );

  // ---------------------------------------------------------------------------
  // 14. k8s-cilium-clustermesh-multicluster
  // ---------------------------------------------------------------------------
  addTopic(
    cloudNative,
    k8sCat,
    subK8sPolicyMesh,
    {
      id: 'k8s-cilium-clustermesh-multicluster',
      title: 'Cilium ClusterMesh Global Services, Cross-Cluster Identity Sync & Non-Overlapping Cluster CIDR Math',
      level: 'Principal',
      studyTime: '3.5h',
      tags: ['Cilium', 'ClusterMesh', 'Multi-Cluster', 'Global Services', 'CiliumIdentity', 'CIDR'],
      reviewDate: '2026-12-17',
      designBrief: 'Connect multi-region Kubernetes clusters via Cilium ClusterMesh using strictly non-overlapping PodCIDRs, unique cluster-ids, shared cilium-ca trust, Global Services with local affinity, and cross-cluster identity policies.',
      overview: 'Scaling Kubernetes across failure domains, regions, or clouds breaks down when teams stretch single etcd clusters too far or bridge clusters via slow double-Ingress hairpinning. **Cilium ClusterMesh** links independent Kubernetes clusters into a unified L3 datapath and security domain: `clustermesh-apiserver` synchronizes `CiliumIdentity` security labels and Pod/Node states across clusters so Pods communicate directly Pod-to-Pod, **Global Services** load-balance seamlessly across regions with failover affinity, and `CiliumNetworkPolicy` enforces identity-based zero trust across cluster boundaries.',
      keyConcepts: [
        {
          term: 'Non-Overlapping PodCIDR & Node Routability Invariants',
          detail: 'ClusterMesh requires **strictly non-overlapping PodCIDRs** across all meshed clusters (e.g., Cluster 1 = `10.244.0.0/16`, Cluster 2 = `10.245.0.0/16`—NEVER default `10.244.0.0/16` on both!) AND IP reachability between worker Node IPs across clusters (via VPC peering, AWS TGW, Azure vWAN, or BGP underlay).'
        },
        {
          term: 'Unique `cluster.id` (1–255) & Identity Namespace Encoding',
          detail: 'Every cluster MUST receive a unique `cluster.name` and numeric `cluster.id` (`1` through `255` in standard mode, or up to `511` with extended bits). Cilium prefixes synchronized `CiliumIdentity` bits with the origin cluster ID and encodes `io.cilium.k8s.policy.cluster` labels automatically.'
        },
        {
          term: 'Global Services (`service.cilium.io/global` & `affinity`)',
          detail: 'Annotating a Service with `service.cilium.io/global: "true"` merges backend Pod endpoints from all matching clusters into local eBPF LB maps! Adding `service.cilium.io/affinity: "local"` keeps 100% of traffic on healthy local-cluster Pods for low latency and zero cross-AZ/region egress cost, failing over automatically to remote clusters only when local endpoints drop to zero.'
        },
        {
          term: 'Shared `cilium-ca` Trust & `clustermesh-apiserver` Control Plane',
          detail: 'Each cluster runs a `clustermesh-apiserver` exposed via an internal LoadBalancer/NodePort VIP. All participating clusters must share a common root CA (`cilium-ca` Secret) so mTLS certificates validate cleanly across `cilium clustermesh connect` without breaking KVStore synchronization.'
        }
      ],
      architectureDetails: [
        'Datapath Encapsulation vs Native Cross-Cluster BGP: In `tunnel-protocol: vxlan/geneve`, cross-cluster Pod packets encapsulate from Node A (Cluster 1) directly to Node B (Cluster 2) across the underlying WAN/VPC. In `routingMode: native`, cross-cluster PodCIDRs must be advertised across the physical/cloud transit fabric (BGP/VPC route tables) without NAT, preserving zero encapsulation overhead.',
        'Cross-Cluster Zero-Trust Policy (`io.cilium.k8s.policy.cluster`): Because `clustermesh-apiserver` replicates `CiliumIdentity` metadata into every node’s eBPF `ipcache`, a `CiliumNetworkPolicy` in Cluster 1 can permit ingress strictly from `app: checkout, io.cilium.k8s.policy.cluster: eu-west-2`—never trusting broad `0.0.0.0/0` or remote cluster CIDRs!',
        'Preconditions & Operational Risk Warning: Attempting to mesh two existing clusters whose `PodCIDR` blocks overlap (`10.244.0.0/16` in both) or share duplicate `cluster.id` values causes immediate local-routing hijacks and eBPF identity collisions! Furthermore, exposing `clustermesh-apiserver` via a public LoadBalancer without strict mTLS + VPC security groups leaks cluster endpoint maps. Always verify `cilium-ca` root continuity and non-overlapping IPAM in NetBox before meshing.',
        'Deterministic Rollback: Global Services and ClusterMesh control planes decouple gracefully: to isolate a misbehaving remote cluster immediately without touching local Pods, remove `service.cilium.io/global: "true"` (or `shared: "false"`) on the affected Service or execute `cilium clustermesh disconnect --destination-context <remote>` to halt remote state sync cleanly.'
      ],
      cliConfigs: [
        {
          title: 'Cilium ClusterMesh Deployment, Global Service (Local Affinity) & Cross-Cluster Policy',
          platform: 'Kubernetes / Cilium 1.16+ (YAML)',
          code: `# Cluster 1 PodCIDR: 10.244.0.0/16 (cluster.id=1, name=prod-eu-1)
# Cluster 2 PodCIDR: 10.245.0.0/16 (cluster.id=2, name=prod-eu-2)
apiVersion: v1
kind: Service
metadata:
  name: ledger-grpc
  namespace: core-ledger
  annotations:
    service.cilium.io/global: "true"
    service.cilium.io/shared: "true"
    service.cilium.io/affinity: "local" # Prefer local endpoints; failover to remote cluster only if 0 local ready!
spec:
  ports:
    - port: 9090
      targetPort: 9090
  selector:
    app: ledger-srv
---
apiVersion: cilium.io/v2
kind: CiliumNetworkPolicy
metadata:
  name: allow-remote-checkout-only
  namespace: core-ledger
spec:
  endpointSelector:
    matchLabels:
      app: ledger-srv
  ingress:
    - fromEndpoints:
        - matchLabels:
            app: checkout-api
            k8s:io.kubernetes.pod.namespace: app-checkout
            k8s:io.cilium.k8s.policy.cluster: prod-eu-2
      toPorts:
        - ports: [{ port: "9090", protocol: "TCP" }]
# Rollback: kubectl annotate svc ledger-grpc -n core-ledger service.cilium.io/global-`
        },
        {
          title: 'Cilium ClusterMesh Enable, Connect & Endpoint Health Verification',
          platform: 'Cilium CLI & cilium-dbg (Lab / Operational Diagnostic)',
          code: `# 1. Enable ClusterMesh API server (with shared cilium-ca already synced across contexts)
cilium clustermesh enable --context prod-eu-1 --service-type LoadBalancer
cilium clustermesh enable --context prod-eu-2 --service-type LoadBalancer

# 2. Establish bidirectional mTLS mesh synchronization
cilium clustermesh connect --context prod-eu-1 --destination-context prod-eu-2

# 3. Verify ClusterMesh connectivity, synced nodes, identities & global endpoints
cilium clustermesh status --context prod-eu-1 --wait
kubectl --context prod-eu-1 -n kube-system exec ds/cilium -- cilium-dbg service list | grep -A6 "9090"

# 4. Observe cross-cluster identity flow verdicts live
hubble observe --namespace core-ledger --last 30`
        }
      ],
      expected: 'Simulated evidence (offline lab model): `cilium clustermesh status --wait` reports `Cluster prod-eu-2 connected` with synced identities/endpoints; `cilium-dbg service list` shows local endpoints flagged `preferred` (`affinity: local`) alongside remote `10.245.x.x:9090` backends; scaling `ledger-srv` to `0` replicas in `prod-eu-1` shifts eBPF socket-LB traffic seamlessly to `prod-eu-2` with zero DNS TTL wait.',
      comparisonTable: {
        title: 'Multi-Cluster Kubernetes Connectivity Patterns',
        headers: ['Pattern', 'DNS / Failover Speed', 'Cross-Cluster Identity Policy', 'IPAM Constraint'],
        rows: [
          ['External Ingress + DNS Failover', 'Slow (bound by DNS TTL 60–300s)', 'Lost behind Ingress SNAT/TLS', 'Overlapping PodCIDRs allowed'],
          ['Cilium ClusterMesh Global Services', 'Instant (<1s eBPF backend map update)', 'Full `CiliumIdentity` preserved across clusters', 'Strict non-overlapping PodCIDRs & routable Node IPs'],
          ['Sidecar Service Mesh (Istio Multi-Cluster)', 'Fast Envoy EDS failover', 'SPIFFE mTLS identity (higher CPU/RAM overhead)', 'Requires Envoy sidecar per Pod + E/W Gateway']
        ]
      },
      troubleshooting: [
        {
          symptom: 'After connecting two clusters with ClusterMesh, Pods in Cluster 1 reach remote Service IPs sporadically or packets blackhole silently',
          causes: [
            'Both clusters were bootstrapped with identical default PodCIDR (`10.244.0.0/16`)—so nodes route remote Pod IPs onto local host interfaces instead of across the ClusterMesh tunnel.',
            'Or security groups / NACLs between AWS/Azure VPCs blocked VXLAN (`UDP/8472`) or Geneve (`UDP/6081`) between worker Node IPs.'
          ],
          resolution: [
            'Verify `kubectl get ciliumnodes -o jsonpath="{range .items[*]}{.metadata.name}{\'\t\'}{.spec.ipam.podCIDRs}{\'\n\'}{end}"` across both clusters to confirm zero CIDR overlap.',
            'Permit `UDP/8472` (or `UDP/6081`), `ICMP`, and `clustermesh-apiserver` `TCP/2379` between worker node subnets across peering/TGW.'
          ]
        },
        {
          symptom: 'Global Service routes 50% of requests over expensive cross-region WAN links even when local Pods in the same cluster are completely healthy',
          causes: [
            'Service carried `service.cilium.io/global: "true"` without `service.cilium.io/affinity: "local"`, causing Cilium eBPF to load-balance uniformly across local and remote backends.'
          ],
          resolution: [
            'Annotate the Service with `service.cilium.io/affinity: "local"` (both clusters if symmetric) and confirm via `cilium-dbg service list` that local backends carry active preference.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why does Cilium ClusterMesh require strictly non-overlapping PodCIDRs across meshed clusters, whereas Ingress-based multi-cluster topologies do not?',
          a: 'ClusterMesh links clusters at L3 without NAT/Ingress proxies—each node learns remote Pod `/32` endpoints into its eBPF `ipcache` and forwards directly to remote Pod IPs over VXLAN/Geneve or native routing. If two clusters share `10.244.0.0/16`, a node cannot distinguish a local Pod IP from a remote Pod IP, causing immediate routing loops and blackholes.',
          difficulty: 'Principal'
        },
        {
          q: 'How does `service.cilium.io/affinity: "local"` improve both latency and cloud FinOps on a multi-region ClusterMesh Global Service?',
          a: 'Without `affinity: "local"`, Cilium distributes connections equally across all local and remote endpoints—paying cross-region data transfer fees and adding RTT on half of all calls. `affinity: "local"` forces eBPF socket-LB to select healthy local-cluster Pods exclusively while keeping remote-cluster endpoints ready in the map for sub-second automatic failover if all local Pods fail.',
          difficulty: 'Principal'
        },
        {
          q: 'Why is sharing a common `cilium-ca` root Secret required before running `cilium clustermesh connect`?',
          a: '`clustermesh-apiserver` exposes each cluster’s etcd state over mutual TLS. If Cluster A and Cluster B generated independent self-signed `cilium-ca` certificates during Helm install, `cilium-agent` TLS handshakes reject the remote `clustermesh-apiserver` certificate until both clusters trust the same CA chain.',
          difficulty: 'Senior'
        },
        {
          q: 'How does ClusterMesh enforce least-privilege access from a specific workload in Cluster B to a database in Cluster A without relying on IP allowlists?',
          a: 'ClusterMesh synchronizes `CiliumIdentity` tables across clusters and automatically stamps the origin cluster name into identity labels (`io.cilium.k8s.policy.cluster`). Cluster A’s `CiliumNetworkPolicy` matches the remote Pod’s exact namespace, app labels, and cluster name directly in eBPF `ipcache`—immune to Pod IP churn.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Plan Non-Overlapping ClusterMesh CIDR Math & Verify Global Service Affinity',
        objectives: [
          'Allocate disjoint PodCIDR, ServiceCIDR, and ClusterID tuples for a 3-cluster mesh.',
          'Validate cross-cluster `CiliumNetworkPolicy` and `affinity: local` annotations.'
        ],
        steps: [
          'Using Python `ipaddress` (or NetBox), verify `10.244.0.0/16`, `10.245.0.0/16`, and `10.246.0.0/16` have zero overlap and assign unique `cluster.id` (`1`, `2`, `3`).',
          'Review the `ledger-grpc` Global Service manifest and trace what happens in `cilium-dbg service list` when local replicas scale from `3 -> 0 -> 3`.',
          'Write a rollback checklist demonstrating how removing `service.cilium.io/global` isolates a cluster cleanly.'
        ]
      },
      references: [
        { label: 'Cilium ClusterMesh Official Architecture Docs', url: 'https://docs.cilium.io/en/stable/network/clustermesh/' },
        { label: 'Cilium ClusterMesh Global Services Guide', url: 'https://docs.cilium.io/en/stable/network/clustermesh/services/' }
      ]
    }
  );

  // ---------------------------------------------------------------------------
  // 15. k8s-gateway-api-tls-canary
  // ---------------------------------------------------------------------------
  addTopic(
    cloudNative,
    k8sCat,
    subK8sPolicyMesh,
    {
      id: 'k8s-gateway-api-tls-canary',
      title: 'Production Gateway API TLS Termination/Passthrough, Weighted Traffic Splits, Mirroring & ExternalDNS Integration',
      level: 'Principal',
      studyTime: '3h',
      tags: ['Gateway API', 'HTTPRoute', 'TLSRoute', 'BackendTLSPolicy', 'Canary', 'RequestMirror', 'ExternalDNS'],
      reviewDate: '2026-12-17',
      designBrief: 'Deploy production Gateway API topologies covering Edge Terminate + BackendTLSPolicy re-encryption, End-to-End SNI TLSRoute Passthrough, weighted canary splits with RequestMirror shadowing, and automated ExternalDNS lifecycle.',
      overview: 'Kubernetes Gateway API (`v1` / `v1.2+`) replaces fragile vendor-specific `Ingress` annotations with standardized, portable, role-separated CRDs. Production platform architects must choose accurately between Edge TLS Termination (`tls.mode: Terminate` + `BackendTLSPolicy` re-encryption) and End-to-End SNI Passthrough (`TLSRoute` + `tls.mode: Passthrough`), execute safe canary releases using weighted `backendRefs` and `RequestMirror` shadow traffic, and wire `ExternalDNS` cleanly to `Gateway` hostnames.',
      keyConcepts: [
        {
          term: 'TLS Termination + `BackendTLSPolicy` vs `TLSRoute` Passthrough',
          detail: 'In `tls.mode: Terminate`, the Gateway terminates client TLS using `certificateRefs` (managed by `cert-manager`), enabling L7 header/path routing (`HTTPRoute`), and can re-encrypt to backend Pods via `BackendTLSPolicy` validating backend CA certs. In `tls.mode: Passthrough` + `TLSRoute`, the Gateway reads ONLY the TLS ClientHello SNI header and forwards encrypted TCP untouched to Pods requiring direct mTLS.'
        },
        {
          term: 'Weighted Canary Splits & Header Routing (`HTTPRoute`)',
          detail: '`HTTPRoute` supports native traffic weights across multiple `backendRefs` (e.g., `weight: 95` stable vs `weight: 5` canary) and deterministic header matches (`X-Canary: true`) without proprietary NGINX/ALB annotations. Weights do not have to sum to 100 (`weight: 0` drains a backend cleanly without deleting the ref).'
        },
        {
          term: 'Fire-and-Forget Shadow Testing (`RequestMirror`)',
          detail: 'Adding `filters: [{ type: RequestMirror, requestMirror: { backendRef: ... } }]` asynchronously duplicates live HTTP GET/idempotent requests to a shadow service for telemetry/performance validation while returning ONLY the primary backend’s response to users—and discards mirror failures safely.'
        },
        {
          term: 'Automated DNS Lifecycle with `ExternalDNS`',
          detail: 'Running `external-dns` with `--source=gateway-httproute` (and `--source=gateway-tlsroute`) automatically watches `HTTPRoute`/`TLSRoute` `hostnames`, joins them with the parent `Gateway.status.addresses` VIP, and reconciles Route53 / Azure DNS / Cloudflare records with TXT ownership tracking.'
        }
      ],
      architectureDetails: [
        'Why Passthrough (`TLSRoute`) Cannot Match HTTP Paths or Inject Headers: Because the Gateway never decrypts TLS payloads in `Passthrough` mode, L7 features (`path` matching, `RequestHeaderModifier`, `RequestMirror`, WAF inspection) are impossible—routing relies solely on outer TLS SNI hostnames (`TLSRoute.spec.hostnames`). Choose `Terminate` + `BackendTLSPolicy` whenever L7 observability, canary header routing, or WAF is required.',
        'Cross-Namespace Security Boundaries (`allowedRoutes` + `ReferenceGrant`): Restrict which application namespaces can bind routes onto a shared `Gateway` listener via `allowedRoutes.namespaces.from: Selector`, and remember that referencing a backend `Service` or TLS `Secret` across namespaces STILL requires an explicit `ReferenceGrant` in the target namespace.',
        'Preconditions & Operational Risk Warning: Enabling `RequestMirror` on routes handling non-idempotent `POST`/`PUT` financial mutations or writing into a shadow service connected to the production database causes duplicate charges and state corruption! Always restrict mirroring to safe read paths (`method: GET`) or ensure shadow backends run in read-only/isolated DB mode. Also ensure `Gateway` listener `hostname` intersects `HTTPRoute.spec.hostnames` or `ExternalDNS` will skip record creation.',
        'Deterministic Rollback: To roll back a failing Canary release immediately without redeploying containers, patch `HTTPRoute` canary `weight` to `0` (`kubectl patch httproute ...`) or revert the `HTTPRoute` Git commit—shifting 100% of active routing back to the stable `Service` within milliseconds.'
      ],
      cliConfigs: [
        {
          title: 'Gateway TLS Termination, Weighted Canary + RequestMirror & BackendTLSPolicy',
          platform: 'Kubernetes Gateway API v1.2 (YAML)',
          code: `apiVersion: gateway.networking.k8s.io/v1
kind: Gateway
metadata:
  name: prod-edge-gw
  namespace: infra-gateway
  annotations:
    cert-manager.io/cluster-issuer: corp-acme-prod
spec:
  gatewayClassName: cilium
  listeners:
    - name: https-edge
      protocol: HTTPS
      port: 443
      hostname: "*.api.corp.example"
      tls:
        mode: Terminate
        certificateRefs: [{ name: wildcard-api-tls }]
      allowedRoutes:
        namespaces: { from: Selector, selector: { matchLabels: { gateway-onboarded: "true" } } }
---
apiVersion: gateway.networking.k8s.io/v1
kind: HTTPRoute
metadata:
  name: orders-canary-mirror
  namespace: app-orders
spec:
  parentRefs: [{ name: prod-edge-gw, namespace: infra-gateway, sectionName: https-edge }]
  hostnames: ["orders.api.corp.example"]
  rules:
    - matches:
        - path: { type: PathPrefix, value: /v1/catalog }
          method: GET
      filters:
        - type: RequestMirror
          requestMirror:
            backendRef: { name: orders-shadow, port: 8443 }
      backendRefs:
        - { name: orders-stable, port: 8443, weight: 95 }
        - { name: orders-canary, port: 8443, weight: 5 }
---
apiVersion: gateway.networking.k8s.io/v1alpha3
kind: BackendTLSPolicy
metadata:
  name: orders-reencrypt
  namespace: app-orders
spec:
  targetRefs:
    - group: ""
      kind: Service
      name: orders-stable
  validation:
    hostname: orders.internal.corp.example
    caCertificateRefs: [{ group: "", kind: ConfigMap, name: internal-ca-bundle }]
# Rollback canary immediately: set orders-canary weight: 0 and orders-stable weight: 100`
        },
        {
          title: 'End-to-End SNI TLSRoute Passthrough & ExternalDNS Controller Configuration',
          platform: 'Kubernetes Gateway API TLSRoute + ExternalDNS CLI Flags',
          code: `# 1. Gateway Listener + TLSRoute for End-to-End Pod mTLS Passthrough
apiVersion: gateway.networking.k8s.io/v1
kind: Gateway
metadata:
  name: mtls-passthrough-gw
  namespace: infra-gateway
spec:
  gatewayClassName: cilium
  listeners:
    - name: sni-passthrough
      protocol: TLS
      port: 443
      hostname: "vault.corp.example"
      tls:
        mode: Passthrough
      allowedRoutes:
        kinds: [{ group: gateway.networking.k8s.io, kind: TLSRoute }]
        namespaces: { from: All }
---
apiVersion: gateway.networking.k8s.io/v1alpha2
kind: TLSRoute
metadata:
  name: vault-sni-route
  namespace: sec-vault
spec:
  parentRefs: [{ name: mtls-passthrough-gw, namespace: infra-gateway, sectionName: sni-passthrough }]
  hostnames: ["vault.corp.example"]
  rules:
    - backendRefs: [{ name: vault-active, port: 8200 }]

# 2. ExternalDNS args watching Gateway API routes automatically:
# --source=gateway-httproute --source=gateway-tlsroute --txt-owner-id=prod-eu-k8s`
        }
      ],
      expected: 'Simulated evidence (offline lab model): `kubectl get gateway,httproute,tlsroute -A` shows `Accepted: True` and `Programmed: True` with external VIP `198.51.100.55`; `ExternalDNS` creates `orders.api.corp.example -> 198.51.100.55` and `vault.corp.example -> 198.51.100.56`; `GET /v1/catalog` sends `95%` to `orders-stable`, `5%` to `orders-canary`, and async mirrors shadow copies to `orders-shadow` while client receives only primary response.',
      comparisonTable: {
        title: 'Gateway API TLS & Routing Patterns Compared',
        headers: ['Pattern', 'Gateway Decrypts TLS?', 'L7 Path / Header / Mirror Support', 'Typical Workload'],
        rows: [
          ['`Terminate` + `HTTPRoute`', 'Yes (at Gateway)', 'Full (paths, canary weights, mirrors, WAF)', 'Public/internal REST & gRPC APIs'],
          ['`Terminate` + `BackendTLSPolicy`', 'Yes + re-encrypts to Pods', 'Full L7 + end-to-end encrypted hop', 'Zero-trust PCI/regulated microservices'],
          ['`Passthrough` + `TLSRoute`', 'No (SNI routing only)', 'None (opaque encrypted TCP stream)', 'HashiCorp Vault, Kafka mTLS, legacy client-cert apps']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Canary `HTTPRoute` is created cleanly, yet `ExternalDNS` logs zero DNS updates and `HTTPRoute` stays missing from DNS',
          causes: [
            '`ExternalDNS` was deployed with legacy `--source=ingress --source=service` only, omitting `--source=gateway-httproute`.',
            'Or the `Gateway` listener `allowedRoutes` namespace selector did not include `app-orders` (`gateway-onboarded: "true"` label missing), leaving `HTTPRoute` `Accepted: False`!'
          ],
          resolution: [
            'Check `kubectl describe httproute orders-canary-mirror -n app-orders` for `NotAllowedByListeners` and add the required namespace label.',
            'Enable `--source=gateway-httproute` (and RBAC read access to `gateway.networking.k8s.io`) in the `external-dns` Deployment.'
          ]
        },
        {
          symptom: 'Enabling `RequestMirror` causes duplicate payment/order writes in the staging database',
          causes: [
            'The `RequestMirror` filter matched `/` (`PathPrefix: /`) including `POST /v1/checkout`, and the shadow Service shared a production database or external webhook endpoint.'
          ],
          resolution: [
            'Restrict `RequestMirror` rules explicitly to read-only idempotent `method: GET` paths and isolate shadow workloads completely from production databases/queues.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'When must an architect choose `TLSRoute` (`mode: Passthrough`) instead of `HTTPRoute` (`mode: Terminate` + `BackendTLSPolicy`)?',
          a: 'Choose `TLSRoute` Passthrough when the backend application strictly requires terminating the client’s original TLS handshake itself—for example, client mutual-TLS authentication where the backend inspects the raw client certificate directly, or compliance rules forbidding intermediate proxy decryption. The tradeoff is losing L7 HTTP path matching, header injection, and `RequestMirror`.',
          difficulty: 'Principal'
        },
        {
          q: 'How does `RequestMirror` differ operationally from a weighted canary (`weight: 5`) during a risky software release?',
          a: 'Weighted canary sends 5% of real users exclusively to the canary version—meaning errors impact 5% of live users directly. `RequestMirror` duplicates live traffic asynchronously to a shadow backend while returning ONLY the stable primary response to clients, letting engineers validate latency, crashes, and log anomalies under real traffic shapes with zero user error exposure.',
          difficulty: 'Principal'
        },
        {
          q: 'Why does `Gateway` `allowedRoutes` protect multi-tenant clusters better than legacy Kubernetes `Ingress`?',
          a: 'With legacy `Ingress`, any developer in any namespace could create an `Ingress` claiming `api.corp.example` and potentially hijack or collide routes on a shared LoadBalancer. Gateway API puts infrastructure control on the `Gateway` listener (`allowedRoutes.namespaces.selector` + `hostname` scoping), rejecting unauthorized namespace attachments cleanly.',
          difficulty: 'Senior'
        },
        {
          q: 'What does `BackendTLSPolicy` solve in Gateway API zero-trust architectures?',
          a: 'In early Gateway API versions, terminating TLS at the edge left backend Pod traffic unencrypted or unverified unless vendor annotations were added. `BackendTLSPolicy` provides a standard CRD specifying the CA trust bundle (`ConfigMap`) and expected SAN `hostname` that the Gateway proxy must verify when opening TLS connections to backend Pods.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Validate Gateway API Canary Weights, AllowedRoutes & Mirror Safety',
        objectives: [
          'Verify `HTTPRoute` fails attachment without matching `allowedRoutes` namespace labels.',
          'Configure `95/5` weighted split and instant `weight: 0` canary rollback.'
        ],
        steps: [
          'Deploy a `Gateway` with `allowedRoutes.namespaces.selector` requiring `gateway-onboarded=true`.',
          'Apply an `HTTPRoute` in an unlabeled namespace, observe `Accepted: False` (`NotAllowedByListeners`), then label the namespace and confirm `Accepted: True`.',
          'Shift `orders-canary` from `weight: 5` -> `0` and confirm zero traffic routes to the canary Service.'
        ]
      },
      references: [
        { label: 'Kubernetes Gateway API Official Documentation', url: 'https://gateway-api.sigs.k8s.io/' },
        { label: 'Gateway API TLS Guides (Terminate & Passthrough)', url: 'https://gateway-api.sigs.k8s.io/guides/tls/' },
        { label: 'Gateway API HTTP Traffic Splitting Guide', url: 'https://gateway-api.sigs.k8s.io/guides/traffic-splitting/' },
        { label: 'ExternalDNS Official Documentation', url: 'https://kubernetes-sigs.github.io/external-dns/latest/' }
      ]
    }
  );

  // ---------------------------------------------------------------------------
  // 16. k8s-ebpf-tetragon-observability
  // ---------------------------------------------------------------------------
  addTopic(
    cloudNative,
    k8sCat,
    subK8sEbpfTelco,
    {
      id: 'k8s-ebpf-tetragon-observability',
      title: 'Runtime Kernel Security & Socket Observability with Cilium Tetragon Tracing Policies & Low-Overhead Alerts',
      level: 'Principal',
      studyTime: '3h',
      tags: ['Tetragon', 'eBPF', 'Runtime Security', 'TracingPolicy', 'kprobe', 'LSM', 'Observability'],
      reviewDate: '2026-12-17',
      designBrief: 'Detect and synchronously block container breakouts, rogue shells, unexpected outbound tcp_connect sockets, and ServiceAccount token reads inside the Linux kernel via Cilium Tetragon TracingPolicies with minimal CPU overhead.',
      overview: 'Network policies (`NetworkPolicy` / `CiliumNetworkPolicy`) inspect packets only after a process opens a socket—they cannot see a container spawning `/bin/sh`, reading `/var/run/secrets/kubernetes.io/serviceaccount/token`, or exploiting a kernel capability before exfiltrating data over an allowed HTTPS port. **Cilium Tetragon** attaches eBPF probes directly to Linux kernel **kprobes**, **tracepoints**, **LSM hooks**, and socket calls (`tcp_connect`), enforcing synchronous in-kernel prevention (`Sigkill` / `Override` `-EPERM`) and emitting Pod-enriched JSON telemetry at `< 1–2%` overhead.',
      keyConcepts: [
        {
          term: 'In-Kernel eBPF Filtering vs Userspace Agents',
          detail: 'Legacy Falco/auditd pipelines ship raw syscalls into userspace for rule evaluation—spiking CPU and dropping events under burst load. Tetragon executes `matchNamespaces`, `matchArgs`, `matchBinaries`, and `matchCapabilities` filters **inside the eBPF kernel program itself**, emitting events to ring buffers ONLY when a rule actually matches.'
        },
        {
          term: 'Synchronous In-Kernel Enforcement (`Sigkill` & `Override`)',
          detail: 'Async userspace security tools kill malicious shells *milliseconds after* `curl` or `cat /etc/shadow` already finished executing! Tetragon’s `action: Sigkill` or LSM `Override` (`-EPERM`) fires **synchronously inside the kernel syscall** before the dangerous read/connect returns to the process—preventing race conditions cleanly.'
        },
        {
          term: 'Socket & Process Lineage Correlation (`process_kprobe` + `tcp_connect`)',
          detail: 'Tetragon links every outbound `tcp_connect` or file read back to the full Kubernetes Pod metadata (`namespace`, `pod`, `container`, `image`) AND full Linux parent process tree (`parent_exec_id`: e.g., `nginx -> /bin/sh -> curl 198.51.100.99:443`), instantly distinguishing legitimate app traffic from RCE reverse shells.'
        },
        {
          term: 'Audit-First Rollout Strategy (`TracingPolicy` vs `TracingPolicyNamespaced`)',
          detail: 'Cluster-wide `TracingPolicy` applies across nodes; `TracingPolicyNamespaced` delegates scoped rules cleanly to one namespace. Always deploy new policies in **observe/audit mode** (omitting `Sigkill` / `Override`) first to verify zero false positives on legitimate initContainers/sidecars before turning on enforcement.'
        }
      ],
      architectureDetails: [
        'Low-Overhead Hook Selection Strategy: Never attach an unfiltered kprobe to ultra-hot syscalls (`__x64_sys_read`, `vfs_write`, `sys_enter_openat`) without strict `matchArgs` prefix checks (e.g., `/etc/shadow`, `/var/run/secrets/kubernetes.io/serviceaccount/token`) and `matchNamespaces` scoping. Prefer targeted kernel functions (`tcp_connect`, `security_file_open`, `security_bprm_check`, `sys_execve`) where call frequency is orders of magnitude lower.',
        'Bridging Hubble (Network) and Tetragon (Host/Socket Runtime): Hubble shows *which* Pod IP connected to `api.example.com:443`, while Tetragon proves *which binary inside the container* (`java` vs spawned `python3 -c ...` shell) initiated `tcp_connect`—closing the final blind spot when attackers exfiltrate over permitted TLS ports.',
        'Preconditions & Operational Risk Warning: Attaching `action: Sigkill` directly in production without an audit/soak period will immediately terminate legitimate readiness scripts, Envoy hot-restarts, or Helm pre-stop hooks that spawn `/bin/sh` or `curl`! Ensure kernel >= 5.8 with BTF (`/sys/kernel/btf/vmlinux`) enabled (and BPF LSM enabled in kernel cmdline `lsm=...,bpf` if using `Override` on LSM hooks). Never deploy unfiltered `openat`/`read` kprobes across high-I/O database nodes.',
        'Deterministic Rollback: Tetragon policies are purely declarative Kubernetes CRDs (`TracingPolicy` / `TracingPolicyNamespaced`). To stop false-positive kills or high ring-buffer CPU immediately, run `kubectl delete tracingpolicy <policy-name>` (or `kubectl delete tracingpolicynamespaced ... -n <ns>`), which detaches the eBPF probe from the kernel instantly with zero Pod restarts.'
      ],
      cliConfigs: [
        {
          title: 'Tetragon TracingPolicy: Detect Unexpected Socket Connects & SA Token Reads (Audit-Safe)',
          platform: 'Cilium Tetragon CRD (cilium.io/v1alpha1 YAML)',
          code: `apiVersion: cilium.io/v1alpha1
kind: TracingPolicyNamespaced
metadata:
  name: detect-rogue-connect-and-sa-token
  namespace: prod-payments
spec:
  kprobes:
    # 1. Monitor outbound tcp_connect ONLY from shells/scripting tools inside prod-payments
    - call: "tcp_connect"
      syscall: false
      args:
        - index: 0
          type: "sock"
      selectors:
        - matchBinaries:
            - operator: "In"
              values: ["/bin/sh", "/bin/bash", "/usr/bin/curl", "/usr/bin/wget", "/usr/bin/nc"]
          # Audit first! Only add matchActions: [{ action: Sigkill }] AFTER 7-day clean soak!
    # 2. Monitor reads of Kubernetes ServiceAccount JWT token by non-app processes
    - call: "security_file_open"
      syscall: false
      args:
        - index: 0
          type: "file"
      selectors:
        - matchArgs:
            - index: 0
              operator: "Prefix"
              values: ["/var/run/secrets/kubernetes.io/serviceaccount"]
          matchBinaries:
            - operator: "NotIn"
              values: ["/usr/local/bin/payment-api"]
# Rollback: kubectl delete tracingpolicynamespaced detect-rogue-connect-and-sa-token -n prod-payments`
        },
        {
          title: 'Tetragon Live Event Filtering, Ring-Buffer Drop Check & PromQL Alerting',
          platform: 'Tetragon CLI (tetra) & Prometheus PromQL',
          code: `# 1. Stream compact Pod-enriched security events in real time
kubectl -n kube-system exec ds/tetragon -c tetragon -- \\
  tetra getevents -o compact --namespace prod-payments

# 2. Check Tetragon internal eBPF ring-buffer loss counters (must stay 0!)
kubectl -n kube-system exec ds/tetragon -c tetragon -- \\
  curl -s http://localhost:2112/metrics | grep -E "tetragon_ringbuf_perf_event_errors|tetragon_events_total"

# 3. PromQL alert for unexpected binary tcp_connect or ringbuf saturation
# expr: sum(rate(tetragon_events_total{namespace="prod-payments", policy="detect-rogue-connect-and-sa-token"}[2m])) > 0
# expr: rate(tetragon_ringbuf_perf_event_errors[5m]) > 0`
        }
      ],
      expected: 'Simulated evidence (offline lab model): Running `curl https://198.51.100.99` from an interactive `kubectl exec` `/bin/sh` inside `prod-payments` immediately emits a `process_kprobe tcp_connect` JSON event showing `binary: "/usr/bin/curl"`, `parent: "/bin/sh"`, `pod: "payment-api-..."`, and destination `198.51.100.99:443`, while normal `payment-api` traffic generates zero events and `tetragon_ringbuf_perf_event_errors` remains `0`.',
      comparisonTable: {
        title: 'Kubernetes Security Observability Layers',
        headers: ['Layer', 'Primary Signal', 'Blind Spot Solved', 'Enforcement Timing'],
        rows: [
          ['`NetworkPolicy` / `CiliumNetworkPolicy`', 'Pod IP / `CiliumIdentity` / L7 DNS+HTTP', 'Stops unauthorized inter-Pod network flows', 'Packet/socket network boundary'],
          ['Hubble Flow Telemetry', 'L3/L4/L7 flow logs + drop verdicts', 'Answers *which* Pod & verdict dropped traffic', 'Passive eBPF ringbuf observation'],
          ['Tetragon `TracingPolicy`', 'Syscalls, `process_exec`, `tcp_connect`, file opens', 'Reveals *which binary/shell* opened a socket or read secrets', 'Synchronous in-kernel `Sigkill`/`Override` before return']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Node CPU spikes 15% and `tetragon_ringbuf_perf_event_errors` climbs rapidly right after deploying a new `TracingPolicy`',
          causes: [
            'The `TracingPolicy` hooked a high-frequency syscall (`sys_enter_openat` or `tcp_sendmsg`) without restrictive `matchArgs`/`matchBinaries`/`matchNamespaces` selectors inside the eBPF program.'
          ],
          resolution: [
            'Delete or scope the noisy policy immediately (`kubectl delete tracingpolicy ...`), move filtering selectors strictly into `spec.kprobes[].selectors`, and target lower-frequency hooks (`security_file_open`, `tcp_connect`).'
          ]
        },
        {
          symptom: 'Adding `action: Sigkill` to a shell-blocking `TracingPolicy` puts production application Pods into `CrashLoopBackOff`',
          causes: [
            'The container image’s `ENTRYPOINT` wrapper or Kubernetes `livenessProbe` invokes `/bin/sh -c ...` legitimately, and the policy lacked an audit burn-in period or `matchBinaries` exclusion.'
          ],
          resolution: [
            'Remove `Sigkill` (`kubectl apply` audit-only version) immediately, inspect `tetra getevents` parent-process trees (`parent_exec_id`), and either convert entrypoints to distroless static binaries or scope `Sigkill` away from known init sequences.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'How does Cilium Tetragon’s in-kernel filtering keep CPU overhead low compared to traditional userspace auditd/syscall security agents?',
          a: 'Traditional agents forward massive streams of raw kernel syscalls across the kernel/userspace boundary for userspace pattern matching—saturating ring buffers and CPU under heavy I/O. Tetragon compiles `matchNamespaces`, `matchArgs`, and `matchBinaries` predicates directly into eBPF bytecode inside the kernel, discarding non-matching syscalls in nanoseconds and pushing events to userspace only on actual policy hits.',
          difficulty: 'Principal'
        },
        {
          q: 'Why is synchronous in-kernel enforcement (`Sigkill` / LSM `Override`) fundamentally stronger than async userspace detection?',
          a: 'An async userspace daemon only reads an alert event after the kernel syscall has already completed—giving an attacker milliseconds to spawn a process, read a JWT token, or transmit an initial packet before `kill -9` arrives. Tetragon executes `Sigkill` or `-EPERM` synchronously inside the eBPF hook *before* the kernel returns data or executes the binary.',
          difficulty: 'Principal'
        },
        {
          q: 'What security blind spot remains if a cluster enforces strict `CiliumNetworkPolicy` egress (`toFQDNs`) without runtime observability like Tetragon?',
          a: 'If an application inside a permitted Pod suffers remote code execution (RCE), an attacker can execute `/bin/sh` and abuse the Pod’s *legitimately allowed* `TCP/443` egress or read mounted ServiceAccount tokens (`CAP` / file access) inside the container. NetworkPolicy cannot distinguish `payment-api` from an injected shell inside the same Pod; Tetragon catches the process lineage instantly.',
          difficulty: 'Senior'
        },
        {
          q: 'Why must new Tetragon `TracingPolicy` rules always soak in audit-only mode before enabling `action: Sigkill`?',
          a: 'Many containers legitimately invoke `/bin/sh`, `curl`, or read `/etc` files during startup hooks, health probes, or sidecar log rotation. Enabling `Sigkill` immediately without observing `tetra getevents` across full deploy/probe cycles will crash production Pods into `CrashLoopBackOff`.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Observe Process-to-Socket Lineage with Tetragon Without Breaking Workloads',
        objectives: [
          'Correlate `process_exec` and `tcp_connect` events for an interactive shell inside a Pod.',
          'Monitor `tetragon_ringbuf_perf_event_errors` to verify zero dropped telemetry events.'
        ],
        steps: [
          'Deploy Tetragon in a disposable Kind/k3d cluster (`helm install tetragon cilium/tetragon -n kube-system`) and verify DaemonSet readiness.',
          'Apply the `detect-rogue-connect-and-sa-token` `TracingPolicyNamespaced` in audit-only mode (no `Sigkill`).',
          'Run `kubectl exec` to launch `/bin/sh` and `curl` an external endpoint, observe the correlated Pod/binary/socket trace in `tetra getevents -o compact`, and verify zero ringbuf drops in `/metrics`.'
        ]
      },
      references: [
        { label: 'Cilium Tetragon Official Documentation', url: 'https://tetragon.io/docs/' },
        { label: 'Tetragon TracingPolicy Concept & Spec', url: 'https://tetragon.io/docs/concepts/tracing-policy/' }
      ]
    }
  );

  // ---------------------------------------------------------------------------
  // 17. k8s-multus-sriov-industrial-telco
  // ---------------------------------------------------------------------------
  addTopic(
    cloudNative,
    k8sCat,
    subK8sEbpfTelco,
    {
      id: 'k8s-multus-sriov-industrial-telco',
      title: 'Multus Meta-CNI Multiple Interfaces, SR-IOV / DPDK User-Plane NIC Binding & Deterministic Low-Latency Pods',
      level: 'Principal',
      studyTime: '3.5h',
      tags: ['Multus', 'SR-IOV', 'DPDK', 'vfio-pci', 'NetworkAttachmentDefinition', 'NUMA', 'Telco', '5G UPF'],
      reviewDate: '2026-12-17',
      designBrief: 'Attach secondary isolated data-plane interfaces to Kubernetes Pods via Multus NetworkAttachmentDefinition, bind hardware SR-IOV VFs to vfio-pci/DPDK for line-rate user planes, prevent default-gateway hijacks on net1, and align NUMA + HugePages.',
      overview: 'Standard Kubernetes restricts every Pod to a single `eth0` network interface managed by one CNI—adequate for stateless microservices, but unusable for 5G UPF telecom workloads, financial low-latency trading engines, and industrial OT gateways requiring separate physical VLANs or kernel-bypass **SR-IOV / DPDK** user planes. **Multus** acts as a meta-CNI orchestrating multiple secondary interfaces (`net1`, `net2`) via `NetworkAttachmentDefinition` CRDs, while the **SR-IOV Network Device Plugin** slices physical NICs into hardware Virtual Functions (`vfio-pci` or kernel `netdev`) paired with NUMA alignment and 1Gi HugePages.',
      keyConcepts: [
        {
          term: 'Multus Meta-CNI & `NetworkAttachmentDefinition` (NAD)',
          detail: 'Multus delegates `eth0` (primary Kubernetes CNI: Cilium/Calico handling Pod-to-Pod, CoreDNS, `ClusterIP`, and health probes) and parses Pod annotations (`k8s.v1.cni.cncf.io/networks`) to invoke secondary CNI plugins (`sriov`, `macvlan`, `ipvlan`, `bridge`) creating `net1`, `net2`, etc.'
        },
        {
          term: 'SR-IOV Physical Function (PF) -> Virtual Functions (VF)',
          detail: 'SR-IOV exposes PCIe hardware slices (VFs) directly to Pods, bypassing host Linux bridging, `veth` pairs, and `iptables`/eBPF overhead! The `sriov-network-device-plugin` advertises allocatable VFs (`intel.com/sriov_dpdk`) as Kubernetes extended Pod `resources.requests/limits`.'
        },
        {
          term: 'Kernel `netdevice` vs DPDK `vfio-pci` Binding',
          detail: 'Binding a VF to a kernel driver (`iavf`/`mlx5_core`) attaches a fast standard Linux `net1` interface inside the Pod `netns` usable by normal sockets. Binding a VF to **`vfio-pci`** removes the Linux kernel driver completely so a **DPDK** userspace poll-mode driver (`PMD`) inside the Pod drives NIC hardware DMA rings directly with zero kernel interrupts!'
        },
        {
          term: 'Deterministic Hardware Invariants (IOMMU, NUMA & HugePages)',
          detail: 'Line-rate DPDK/SR-IOV stalls unless: (1) hardware virtualization + IOMMU (`intel_iommu=on iommu=pt`) are active in BIOS/kernel, (2) kubelet sets `topologyManagerPolicy: single-numa-node` & `cpuManagerPolicy: static` so pinned CPUs, `hugepages-1Gi`, and the PCIe VF NIC sit on the SAME NUMA socket, and (3) secondary `net1` IPAM NEVER overwrites the Pod default route (`0.0.0.0/0`).'
        }
      ],
      architectureDetails: [
        'Preventing Secondary-Interface Default Route Hijack: When Multus attaches `net1` via `whereabouts` or `static` IPAM, if the NAD specifies a `gateway` (`0.0.0.0/0`), traffic to Kubernetes `ClusterIP` or external APIs may exit `net1` instead of `eth0` and fail! Always omit default gateways on secondary NADs and inject ONLY explicit static subnet `routes` (e.g., `10.190.0.0/16`) on `net1`.',
        'MTU & Security Policy Implications of SR-IOV Bypass: Because SR-IOV VFs bypass the host root network namespace completely, host `NetworkPolicy` / `CiliumNetworkPolicy` / `iptables` CANNOT see or filter `net1` VF traffic! Enforce VLAN tagging (`vlan: 250`, `spoofChk: on`, `trust: off`) directly at the PF NIC hardware switch-embedded layer (`ip link set pf0 vf 0 ...`) and external perimeter firewalls.',
        'Preconditions & Operational Risk Warning: Attempting SR-IOV/DPDK deployment without BIOS VT-d / AMD-Vi + `intel_iommu=on iommu=pt` kernel parameters leaves `vfio-pci` binding failing or `Pending` Pods; mixing `cpu`/`hugepages` and NIC PCIe slots across NUMA Node 0 and Node 1 cuts throughput via UPI/xGMI cross-socket hops and adds microseconds of jitter. Furthermore, forgetting `spoofChk: on` (when not intentionally bonding/bridging inside Pod) allows compromised telco/NFV Pods to spoof arbitrary VLANs or MACs directly onto ToR switch trunks.',
        'Deterministic Rollback: Keep primary `eth0` CNI (`Cilium`/`Calico`) strictly independent of Multus secondary plugins for Kubernetes control traffic. To detach or revert a broken SR-IOV `NetworkAttachmentDefinition` or `SriovNetworkNodePolicy`, remove the `k8s.v1.cni.cncf.io/networks` annotation from the Deployment and roll Pods, or drain the worker node (`kubectl drain`) before resetting VF counts (`sriov_numvfs=0`) or driver bindings.'
      ],
      cliConfigs: [
        {
          title: 'Multus SR-IOV NetworkAttachmentDefinition + NUMA/HugePage DPDK Pod Spec',
          platform: 'Kubernetes Multus / SR-IOV CNI (YAML)',
          code: `apiVersion: k8s.cni.cncf.io/v1
kind: NetworkAttachmentDefinition
metadata:
  name: sriov-upf-dataplane
  namespace: telco-upf
  annotations:
    k8s.v1.cni.cncf.io/resourceName: intel.com/sriov_dpdk
spec:
  config: '{
    "cniVersion": "0.3.1",
    "type": "sriov",
    "name": "sriov-upf-net",
    "vlan": 250,
    "spoofchk": "on",
    "trust": "off",
    "ipam": {
      "type": "whereabouts",
      "range": "10.190.250.0/24",
      "routes": [
        { "dst": "10.190.0.0/16", "gw": "10.190.250.1" }
      ]
      // CRITICAL: NO default 0.0.0.0/0 gateway on net1 so eth0 preserves K8s/CoreDNS routing!
    }
  }'
---
apiVersion: v1
kind: Pod
metadata:
  name: upf-dataplane-01
  namespace: telco-upf
  annotations:
    k8s.v1.cni.cncf.io/networks: sriov-upf-dataplane
spec:
  containers:
    - name: dpdk-upf
      image: registry.corp.example/telco/upf-dpdk:2.4
      securityContext:
        capabilities:
          add: ["IPC_LOCK", "NET_RAW"]
      resources:
        requests:
          cpu: "4" # Integer CPU + memory match required for Guaranteed QoS + NUMA pinning
          memory: "4Gi"
          hugepages-1Gi: "4Gi"
          intel.com/sriov_dpdk: "1"
        limits:
          cpu: "4"
          memory: "4Gi"
          hugepages-1Gi: "4Gi"
          intel.com/sriov_dpdk: "1"
# Rollback: remove annotation 'k8s.v1.cni.cncf.io/networks' & intel.com/sriov_dpdk resource`
        },
        {
          title: 'SR-IOV Node Policy (vfio-pci DPDK) & Hardware VF Diagnostics',
          platform: 'Kubernetes SR-IOV Network Operator + Linux Worker CLI',
          code: `# 1. SriovNetworkNodePolicy carving 8 DPDK vfio-pci VFs from NIC ports 0-7 on PF ens1f0
apiVersion: sriovnetwork.openshift.io/v1
kind: SriovNetworkNodePolicy
metadata:
  name: upf-dpdk-policy
  namespace: openshift-sriov-network-operator
spec:
  nodeSelector:
    feature.node.kubernetes.io/network-sriov.capable: "true"
  resourceName: sriov_dpdk
  priority: 99
  numVfs: 8
  mtu: 9000
  deviceType: vfio-pci # Use 'netdevice' for kernel net1 sockets; 'vfio-pci' for DPDK PMD!
  nicSelector:
    pfNames: ["ens1f0#0-7"]

# --- 2. Worker Node Verification Commands (Diagnostic Only) ---
# Confirm IOMMU active & VF hardware allocations / NUMA socket affinity:
# cat /proc/cmdline | grep -i iommu
# ip link show ens1f0
# cat /sys/class/net/ens1f0/device/numa_node
# kubectl describe node worker-telco-01 | grep -A5 "Allocatable:"`
        }
      ],
      expected: 'Simulated evidence (offline lab model): `kubectl describe node worker-telco-01` shows `intel.com/sriov_dpdk: 8`; `upf-dataplane-01` boots cleanly on NUMA Node 0 with `PCIDEVICE_INTEL_COM_SRIOV_DPDK` environment variable injected into the DPDK container, `eth0` retains cluster DNS/API default route, and `ip link show ens1f0` confirms hardware `vlan 250, spoof checking on` on VF 0.',
      comparisonTable: {
        title: 'Kubernetes Pod Data-Plane Interfaces Compared',
        headers: ['Data Plane', 'Kernel Traversal', 'Cilium/Calico NetworkPolicy Applies?', 'Latency / Throughput Profile'],
        rows: [
          ['Primary CNI (`veth` + eBPF/BGP)', 'Full Pod netns + host eBPF/kernel stack', 'Yes (full Kubernetes/Cilium policy)', 'Tens of microseconds; 10–40 Gbps'],
          ['Multus + SR-IOV (`netdevice`)', 'Host bridge bypassed; Pod kernel TCP/IP', 'NO (enforce via PF VLAN/ToR ACLs!)', 'Low jitter; line-rate 25–100 Gbps'],
          ['Multus + SR-IOV (`vfio-pci` DPDK)', 'Zero kernel involvement (userspace PMD)', 'NO (pure hardware VF + DPDK app)', 'Sub-microsecond deterministic packet forwarding']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Pod with Multus secondary interface `net1` passes pings on `10.190.250.0/24`, then loses reachability to CoreDNS, Kubernetes API (`10.96.0.1`), and `kubectl logs` traffic',
          causes: [
            'The `NetworkAttachmentDefinition` IPAM block configured a `gateway` (`0.0.0.0/0` default route) on `net1`, overriding `eth0` as the Pod’s primary default gateway!'
          ],
          resolution: [
            'Remove the default `0.0.0.0/0` gateway from `net1` IPAM and specify only explicit destination prefixes (`routes: [{ dst: "10.190.0.0/16", gw: "10.190.250.1" }]`) so `eth0` remains the cluster default route.'
          ]
        },
        {
          symptom: 'DPDK Pod remains stuck in `Pending` with event `0/4 nodes available: Insufficient intel.com/sriov_dpdk` or `Topology Affinity Error`',
          causes: [
            'Worker BIOS/kernel lacked `intel_iommu=on iommu=pt`, OR `TopologyManager` (`single-numa-node`) rejected scheduling because all free `4` Guaranteed CPUs / `hugepages-1Gi` resided on NUMA Node 1 while the SR-IOV NIC sat on PCIe NUMA Node 0.'
          ],
          resolution: [
            'Verify `/proc/cmdline` IOMMU flags, check `lscpu` + `/sys/class/net/<pf>/device/numa_node`, and ensure balanced free integer CPUs and `hugepages-1Gi` exist on the NIC’s exact NUMA node.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why must Kubernetes `NetworkPolicy` NEVER be relied on to secure an SR-IOV VF interface attached via Multus?',
          a: 'SR-IOV hardware Virtual Functions bypass the host Linux kernel’s `veth`, bridge, `iptables`, and `tc` eBPF hooks completely—passing packets straight between the physical NIC PCIe VF and the Pod. Because the host CNI datapath never sees those packets, `NetworkPolicy` / `CiliumNetworkPolicy` cannot enforce rules on `net1`; security must be enforced via NIC PF VLAN isolation (`spoofchk: on`), VRF segmentation on ToR switches, and perimeter firewalls.',
          difficulty: 'Principal'
        },
        {
          q: 'What breaks inside a multi-homed Pod if a secondary Multus `NetworkAttachmentDefinition` injects a `0.0.0.0/0` default gateway, and how do you fix it?',
          a: 'A secondary default route on `net1` can preempt `eth0`’s default gateway, routing cluster `Service` / CoreDNS / external traffic out the isolated data-plane VLAN where no Kubernetes cluster routing exists. Fix it by omitting default `gateway` from the secondary IPAM block and declaring only targeted static `routes` for the data-plane subnet.',
          difficulty: 'Principal'
        },
        {
          q: 'Explain the architectural difference between `deviceType: netdevice` and `deviceType: vfio-pci` in SR-IOV Kubernetes Pods.',
          a: 'With `netdevice`, the kernel VF driver stays bound, exposing a normal Linux `net1` interface inside the Pod usable by standard `socket()` applications without code changes. With `vfio-pci`, the host/Pod unbinds the kernel driver so a userspace DPDK poll-mode driver accesses hardware NIC queues and `hugepages-1Gi` DMA buffers directly—eliminating kernel context switches for maximum PPS.',
          difficulty: 'Senior'
        },
        {
          q: 'Why do SR-IOV/DPDK Pods require `TopologyManager: single-numa-node` and Guaranteed QoS (`requests == limits` integer CPUs)?',
          a: 'If kubelet pins Pod vCPUs and 1Gi HugePages on NUMA Node 1 while the physical PCIe NIC resides on NUMA Node 0, every packet crosses the CPU interconnect (UPI/xGMI), slashing PPS and adding tail-latency spikes. Integer Guaranteed CPUs + `single-numa-node` force CPU, memory, HugePages, and SR-IOV PCIe VF to align on the same CPU socket.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Lab: Audit Multus Routing & SR-IOV NUMA Alignment',
        objectives: [
          'Verify secondary `NetworkAttachmentDefinition` IPAM avoids hijacking `eth0` default routing.',
          'Validate Guaranteed QoS + NUMA/IOMMU checklist requirements for `vfio-pci` Pods.'
        ],
        steps: [
          'Inspect the `sriov-upf-dataplane` JSON CNI config and confirm `routes` contains only `10.190.0.0/16` (no `0.0.0.0/0`).',
          'Check the `upf-dataplane-01` Pod spec for integer `cpu`, matching `requests == limits` (Guaranteed QoS), and `hugepages-1Gi`.',
          'In a Linux VM/node, verify `/proc/cmdline` (`iommu=pt`) and `/sys/class/net/*/device/numa_node` mappings.'
        ]
      },
      references: [
        { label: 'Multus CNI Official Project & Specs', url: 'https://github.com/k8snetworkplumbingwg/multus-cni' },
        { label: 'Kubernetes SR-IOV Network Device Plugin', url: 'https://github.com/k8snetworkplumbingwg/sriov-network-device-plugin' },
        { label: 'DPDK Data Plane Development Kit Docs', url: 'https://www.dpdk.org/' }
      ]
    }
  );

  // ---------------------------------------------------------------------------
  // 18. sre-chaos-gamedays-capacity
  // ---------------------------------------------------------------------------
  addTopic(
    cloudNative,
    sreCat,
    subSreChaos,
    {
      id: 'sre-chaos-gamedays-capacity',
      title: 'Network Chaos GameDays: Controlled Fault Injection, Connection Draining & Tail-Latency Capacity Modeling',
      level: 'Principal',
      studyTime: '3h',
      tags: ['SRE', 'Chaos Engineering', 'GameDay', 'tc netem', 'Connection Draining', 'Capacity Modeling', 'Tail Latency'],
      reviewDate: '2026-12-17',
      designBrief: 'Run bounded hypothesis-driven Network Chaos GameDays with automated abort triggers, eliminate rolling-deploy 502s via preStop graceful draining, and enforce N-1 queueing capacity margins below the 70% utilization knee.',
      overview: 'Redundant links, Pod PDBs, and BGP multipath give zero real confidence until tested under controlled adversity. **Network Chaos GameDays** validate failover assumptions intentionally using hypothesis-driven fault injection (`tc netem` packet loss/latency, controlled BGP/link shutdowns) wrapped in strict blast-radius containment and abort triggers. Equally critical, SREs eliminate self-inflicted rolling-deploy `502` outages through **graceful connection draining** (`preStop` + `GOAWAY`) and size network links using queueing theory so `N-1` failovers never push utilization past the **70% tail-latency knee**.',
      keyConcepts: [
        {
          term: 'Hypothesis-Driven GameDay Protocol',
          detail: 'Every GameDay defines: (1) **Steady-State Hypothesis** ("p99 API latency < 120ms and error rate < 0.05% during 1% WAN loss or single-leaf failure"), (2) **Blast Radius** (1 canary namespace/rack, business hours with all owners on call!), (3) **Hard Abort Condition** (error budget burn > 5% -> instant `trap` revert), and (4) **Findings Backlog**.'
        },
        {
          term: 'Graceful Connection Draining (`preStop` + Endpoint Propagation Lag)',
          detail: 'During a Pod rollout or LB drain, Kubernetes sends `SIGTERM` to the Pod *in parallel* with updating `EndpointSlice` across `kube-proxy`/Envoy/cloud LBs! Without `lifecycle.preStop.exec` (`sleep 10–15`), the app closes its listening socket immediately while LBs still forward new connections for 2–8 seconds—causing `502 Bad Gateway` and TCP `RST` bursts.'
        },
        {
          term: 'Queueing Knee & Tail-Latency Amplification (`M/M/1` Math)',
          detail: 'In queueing theory (`W ≈ 1 / (1 - rho)`), queue delay scales linearly at low utilization (`20–50%`) then explodes asymptotically past `70–80%` utilization (`rho`): moving from `50%` (`2x`) to `90%` (`10x`) multiplies jitter and tail drops dramatically even when average bandwidth looks "under 100%".'
        },
        {
          term: 'N-1 / N-2 Peak Failover Headroom Rule',
          detail: 'If two 10G links run at `65%` average utilization (`13 Gbps` total) and one link fails, the surviving 10G link hits `100%` (`130%` offered load -> catastrophic tail drop!). In a dual-homed `N+1` pair, steady-state peak traffic per link MUST stay `<= 35–40%` (`<= 70–80%` total across the pair) so `N-1` failure keeps the survivor below the `70–80%` queueing knee.'
        }
      ],
      architectureDetails: [
        'Safe Fault Injection Scoping (`tc netem` / Chaos Mesh / Envoy Faults): Never inject `tc netem` onto a host physical NIC (`eth0` on a shared worker node) during a GameDay—that breaks kubelet, etcd, and unrelated namespaces! Scope `netem` strictly inside an isolated Pod `netns` (`nsenter`), a dedicated lab/canary veth, or an L7 Envoy/Cilium fault-injection header (`x-chaos-test: true`), ALWAYS backed by a deadman auto-cleanup timer.',
        'HTTP/2 & gRPC Draining Nuances: Unlike HTTP/1.1 (`Connection: close`), persistent HTTP/2 and gRPC multiplex thousands of RPCs over one long-lived TCP socket. Even if a LoadBalancer removes the backend from new-connection pools, existing multiplexed connections stay pinned unless the Pod sends an HTTP/2 `GOAWAY` frame upon `SIGTERM` before sleeping in `preStop` and closing sockets cleanly within `terminationGracePeriodSeconds`.',
        'Preconditions & Operational Risk Warning: Never run a Chaos GameDay while an active incident, change freeze, or degraded HA/redundancy condition exists—and never run unannounced "surprise chaos" in production without pre-notified engineers and verified monitoring! Verify steady-state metrics, NTP clocks, and a `< 5-second` deadman rollback (`trap cleanup EXIT INT TERM` or Chaos Mesh `duration` timeout) before injecting the first fault.',
        'Deterministic Rollback: Every fault injection script MUST bind a maximum duration (`timeout 120s`) and deterministic `EXIT` trap (`tc qdisc del dev ... root`) so a lost SSH session cannot leave synthetic packet loss stuck on an interface. For rolling connection-drain issues, pause rollout immediately (`kubectl rollout pause`) and `kubectl rollout undo` to restore healthy endpoints.'
      ],
      cliConfigs: [
        {
          title: 'Deadman-Guarded Network Chaos Fault Injection Script (tc netem in Isolated netns)',
          platform: 'Linux iproute2 / tc netem (Isolated Canary Test Namespace)',
          code: `#!/usr/bin/env bash
set -euo pipefail

# Target ONLY an isolated canary Pod netns PID (never shared worker physical eth0!)
TARGET_PID="\${1:?Usage: $0 <canary_pod_pid>}"
DURATION_SEC=90

cleanup() {
  echo "[ROLLBACK] Removing netem qdisc cleanly from PID \$TARGET_PID..."
  nsenter -t "\$TARGET_PID" -n tc qdisc del dev eth0 root 2>/dev/null || true
}
trap cleanup EXIT INT TERM

echo "[GAMEDAY] Injecting 40ms +/-10ms delay + 1.5% loss for \${DURATION_SEC}s..."
nsenter -t "\$TARGET_PID" -n tc qdisc replace dev eth0 root netem delay 40ms 10ms distribution normal loss 1.5%

# Poll steady-state synthetic probe; abort early if p99 or error rate breaches threshold!
for i in \$(seq 1 18); do
  sleep 5
  echo "Sample \$i/18: steady-state probe within SLO threshold..."
done
echo "[GAMEDAY] Completed safely; trap will restore clean qdisc."`
        },
        {
          title: 'Zero-502 Graceful Connection Draining (Deployment) + N-1 Capacity Headroom Model (Python)',
          platform: 'Kubernetes Deployment YAML + Python 3.11+ Queueing Calculator',
          code: `# 1. Kubernetes Deployment with preStop drain buffer (> kube-proxy/LB sync lag!)
apiVersion: apps/v1
kind: Deployment
metadata:
  name: checkout-api
spec:
  template:
    spec:
      terminationGracePeriodSeconds: 45
      containers:
        - name: api
          image: registry.corp.example/checkout-api:4.2
          lifecycle:
            preStop:
              exec:
                # Delay SIGTERM so kube-proxy/Envoy/NLB stop sending NEW traffic first!
                command: ["/bin/sh", "-c", "sleep 12"]
---
# 2. Python N-1 Failure Capacity & M/M/1 Tail-Latency Amplification Model
python3 -c "
def mm1_amplification(rho: float) -> float:
    return 1.0 / (1.0 - rho) if rho < 1.0 else float('inf')

for links, offered_gbps, link_cap in [(2, 8.0, 10.0), (2, 13.0, 10.0)]:
    normal_rho = offered_gbps / (links * link_cap)
    n1_rho = offered_gbps / ((links - 1) * link_cap)
    print(f'Offered={offered_gbps}G on {links}x{link_cap}G -> Normal rho={normal_rho:.0%} ({mm1_amplification(normal_rho):.1f}x) | N-1 rho={n1_rho:.0%} ({mm1_amplification(n1_rho):.1f}x)')
"`
        }
      ],
      expected: 'Simulated evidence (offline lab model): `nsenter ... tc qdisc replace dev eth0 root netem ...` injects `40ms` jittered latency + `1.5%` packet loss exclusively inside the target canary Pod netns and restores zero-loss forwarding on exit via `trap cleanup`; Python `mm1_amplification()` shows `8.0G` on `2x10G` runs at `40%` (`1.7x`) normal and `80%` (`5.0x`) under `N-1`, while `13.0G` (`65%` normal) explodes to `130%` (`inf` packet drops) upon single-link failure.',
      comparisonTable: {
        title: 'Capacity Headroom vs N-1 Failure Behavior (2x10G Redundant Pair)',
        headers: ['Total Peak Traffic', 'Normal Per-Link Load', 'Surviving Link Load (N-1)', 'M/M/1 Queueing Delay Factor', 'SRE Verdict'],
        rows: [
          ['6.0 Gbps', '30%', '60%', '2.5x', 'Healthy — comfortable headroom for microbursts'],
          ['7.5 Gbps', '37.5%', '75%', '4.0x', 'Warning threshold — schedule circuit upgrade'],
          ['9.0 Gbps', '45%', '90%', '10.0x', 'Critical — tail latency & VoIP/TCP drops on failover'],
          ['13.0 Gbps', '65%', '130% (Overload)', 'Infinite (tail drop)', 'Broken HA — redundant pair fails during single link loss!']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Rolling Kubernetes deployments emit short bursts of HTTP `502 Bad Gateway` and `Connection reset by peer` despite healthy readiness probes',
          causes: [
            'Container received `SIGTERM` and exited immediately in 50ms while `kube-proxy`, Envoy, or external cloud LoadBalancers still took 3–8 seconds to drain `EndpointSlice` entries across nodes.'
          ],
          resolution: [
            'Add a `lifecycle.preStop.exec` `sleep 10`–`15` hook (ensuring `terminationGracePeriodSeconds` > `preStop` + longest in-flight request duration) and emit HTTP/2 `GOAWAY` during graceful shutdown.'
          ]
        },
        {
          symptom: 'A dual-homed 2x10G WAN circuit never exceeded 65% utilization on PRTG/Grafana 5-minute graphs, yet every fiber cut triggers severe application timeouts',
          causes: [
            'Running two 10G links at 65% average equals 13 Gbps aggregate load—exceeding the 10 Gbps physical ceiling of the surviving single circuit during `N-1` failure!'
          ],
          resolution: [
            'Cap steady-state capacity utilization alerts at `<= 40%` per circuit (`N-1 <= 80%`) for redundant pairs, upgrade capacity before reaching `40%`, and validate failover capacity during GameDays.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why do rolling Kubernetes deployments drop live user requests with `502 Bad Gateway` even when readiness probes pass cleanly, and how does `preStop` fix it?',
          a: 'Pod termination triggers `SIGTERM` to the container and `EndpointSlice` removal asynchronously in parallel. Because `kube-proxy`/Envoy/cloud LBs take several seconds to propagate updated endpoints across all worker nodes, new requests continue arriving at the terminating Pod IP after the app closed its socket. A `preStop: sleep 12` keeps the listening socket open handling late arrivals while endpoints finish draining globally before `SIGTERM` starts.',
          difficulty: 'Principal'
        },
        {
          q: 'Explain why a redundant `2 x 10 Gbps` WAN link pair running at `55%` normal utilization fails SRE capacity standards.',
          a: '`55%` across `2 x 10G` equals `11 Gbps` aggregate traffic. When one link fails (`N-1`), all `11 Gbps` shifts onto the single remaining `10 Gbps` link (`110%` offered load), causing massive bufferbloat and tail drops! Even at `45%` (`9 Gbps`), surviving utilization hits `90%`, pushing `M/M/1` queueing latency `10x` above baseline. Trigger capacity upgrades around `35–40%` normal utilization (`70–80%` `N-1`).',
          difficulty: 'Principal'
        },
        {
          q: 'What guardrails differentiate a professional Network Chaos GameDay from reckless production fault testing?',
          a: 'A GameDay starts with a written Steady-State Hypothesis and clear SLO abort criteria, limits Blast Radius to an isolated canary slice during staffed hours, verifies backups/redundancy are 100% healthy beforehand, uses hard automated deadman timers (`trap` / duration limits) that auto-revert faults within seconds, and documents systemic follow-up action items.',
          difficulty: 'Senior'
        },
        {
          q: 'Why does average interface bandwidth utilization hide microburst packet loss and tail-latency degradation?',
          a: 'SNMP/telemetry counters averaged over 1–5 minutes smooth out millisecond bursts (`100ms` of 10G congestion inside a 1-minute average shows only a slight bump) and miss non-linear queueing spikes past `70–80%` link saturation. Always monitor egress queue discards, sub-10s telemetry, and `p99` application latency alongside `N-1` utilization math.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Measure M/M/1 Failover Headroom & Verify Deadman-Trapped Fault Injection',
        objectives: [
          'Model `N-1` link failure amplification across redundant circuits in Python.',
          'Validate `preStop` draining timings against `terminationGracePeriodSeconds`.'
        ],
        steps: [
          'Run the Python `mm1_amplification()` script across offered loads from `2.0 Gbps` to `12.0 Gbps` on `2x10G` and plot the `70%`/`80%`/`90%` queueing knee.',
          'Test the `tc netem` deadman `trap` script inside a disposable local Docker/network-namespace lab container (`ip netns add chaos-lab`) and verify `SIGINT` (`Ctrl+C`) immediately cleans up the `netem` qdisc.'
        ]
      },
      references: [
        { label: 'Google SRE Book: Testing for Reliability', url: 'https://sre.google/sre-book/testing-reliability/' },
        { label: 'Google SRE Book: Handling Overload & Graceful Degradation', url: 'https://sre.google/sre-book/handling-overload/' }
      ]
    }
  );

  // ===========================================================================
  // PART C: 5 ENTERPRISE ARCHITECTURE & CORE RELIABILITY LESSONS (`core-engineering`)
  // ===========================================================================
  const entArchCat = {
    id: 'enterprise-architecture-design',
    name: 'Enterprise Network Architecture, DDI, QoS & Change Engineering',
    icon: '🏛️',
    summary: 'Principal-level design patterns for Campus vs Data Center fabrics, Hybrid Multi-Transport WANs, resilient Enterprise DDI (DNS/DHCP/IPAM), end-to-end QoS trust boundaries for real-time voice/Teams microbursts, and zero-surprise change window engineering.'
  };

  const subCampusWanDdi = {
    id: 'campus-wan-ddi-architecture',
    name: 'Campus, Hybrid WAN & Enterprise DDI Architecture',
    summary: 'L3 Routed Access vs EVPN Campus, Dark Fiber/MPLS/SD-WAN/Cloud hybrid WAN diversity, and resilient Anycast DNS + Active-Active DHCP + nibble-boundary IPAM.'
  };

  const subQosChange = {
    id: 'qos-change-window-reliability',
    name: 'End-to-End QoS & Change Window Engineering',
    summary: 'Zero-trust DSCP access boundaries, hierarchical WAN shapers for VoIP/Teams microbursts, and time-budgeted maintenance engineering with hard abort gates.'
  };

  // ---------------------------------------------------------------------------
  // 19. core-arch-campus-campus2dc
  // ---------------------------------------------------------------------------
  addTopic(
    core,
    entArchCat,
    subCampusWanDdi,
    {
      id: 'core-arch-campus-campus2dc',
      title: 'Modern Campus vs Data Center Architecture: L3 Routed Access vs EVPN Campus, Failure Domains & Dual-Core Diversity',
      level: 'Principal',
      studyTime: '3h',
      tags: ['Campus Design', 'L3 Routed Access', 'EVPN Campus', 'Data Center', 'Failure Domain', 'Dual Core', 'STP'],
      reviewDate: '2026-12-17',
      designBrief: 'Contrast Campus user/IoT/PoE requirements against Data Center Clos fabrics, isolate broadcast failure domains via L3 Routed Access or EVPN Campus overlays, and enforce physical/control-plane dual-core diversity.',
      overview: 'Applying Data Center Spine-Leaf designs blindly to a Campus—or stretching Campus L2 VLANs across Data Center racks—creates fragile failure domains and operational debt. While Data Centers optimize east-west server throughput, ECMP, and deterministic micro-segmentation, Campuses serve dense PoE/Wi-Fi/802.1X endpoints, dynamic IoT/OT segmentation, and north-south WAN/cloud flows. Principal architects choose deliberately between **L3 Routed Access**, **EVPN-VXLAN Campus**, and traditional **Collapsed/Three-Tier MLAG**, while guaranteeing genuine physical and control-plane diversity across dual cores.',
      keyConcepts: [
        {
          term: 'Campus vs Data Center Traffic & Feature Asymmetry',
          detail: 'Data Center fabrics prioritize 25G/100G/400G server multi-homing, shallow-to-deep buffer symmetry, lossless RoCEv2/ECN, and predictable east-west Clos scaling. Campus networks prioritize PoE+ / UPOE budgets, 802.1X/MACsec/profiling NAC, wireless CAPWAP/tunnel termination, multicast (mDNS/AirGroup), and blast-radius containment against user loops.'
        },
        {
          term: 'L3 Routed Access (OSPF/BGP to the IDF Closet)',
          detail: 'Terminating Layer 2 strictly inside each IDF closet stack and running routed `/30`/`/31` ECMP uplinks (OSPF + BFD) to dual cores eliminates inter-closet Spanning Tree completely—confining broadcast storms, ARP floods, and TCNs to a single wiring closet while delivering sub-second ECMP convergence.'
        },
        {
          term: 'EVPN-VXLAN Campus Fabric (Macro/Micro VRFs + Anycast Gateway)',
          detail: 'When Campus IoT/building-automation/roaming requires stretching a logical VLAN/subnet across buildings WITHOUT Spanning Tree hazards, EVPN-VXLAN maps each closet VTEP over an L3 routed underlay, provides **Anycast Gateway** at every access switch, suppresses ARP storms (`Type-2` proxy-ARP), and enforces VRF/SGT segmentation cleanly.'
        },
        {
          term: 'True Dual-Core Physical & Control-Plane Diversity',
          detail: 'Dual-core switches placed in the same rack on one UPS PDU and connected through one fiber riser share single points of failure! True diversity mandates separate MDF/BDF rooms or fire zones, independent A/B UPS feeds, diverse conduit paths, and conscious evaluation of **shared control plane** (SVL/VSX split-brain bug risk) vs **independent L3 cores** (BGP/OSPF + ECMP).'
        }
      ],
      architectureDetails: [
        'Selecting L3 Routed Access vs EVPN Campus vs Legacy L2 Access: Choose **L3 Routed Access** for greenfield/refreshed standard corporate campuses where every floor/closet has unique IP subnets (zero overlay complexity, minimal licensing/ASIC constraints, trivial troubleshooting). Choose **EVPN Campus** (Cisco SD-Access or standard BGP-EVPN on Catalyst/AOS-CX/Junos) when multi-building L2 mobility, dynamic 802.1X VRF macro-segmentation, or seamless wireless/wired policy consistency is required.',
        'Campus-to-Data-Center Interconnect Boundary: NEVER stretch a Campus Spanning Tree domain or Campus EVPN Type-2/VXLAN control plane directly into the Data Center Leaf-Spine fabric! Always place an explicit **Layer 3 Border / VRF-Lite / Firewall Peering Boundary** between Campus Core and Data Center Border Leafs so a campus user broadcast storm or NAC flap cannot impact production servers.',
        'Preconditions & Operational Risk Warning: Before converting a legacy L2 trunked campus closet to L3 Routed Access, audit legacy printers, BMS/HVAC controllers, and multicast paging systems that assume shared L2 subnets across buildings—migrating them without subnet/relay planning breaks L2 discovery. Also remember that shared-chassis virtual technologies (StackWise Virtual / VSX / MLAG) reduce L2 complexity at the core, yet introduce shared firmware/control-plane upgrade risk compared to fully independent L3 routed cores.',
        'Deterministic Rollback: Stage Campus-to-Core routed migrations closet-by-closet using parallel routed uplink VLANs alongside existing L2 trunks (verified via `show ip ospf neighbor` / `bfd` before pruning legacy L2 VLANs from trunk allowed-lists). Retain pre-cutover closet SVI/trunk configs on flash so reverting trunk allowed-lists and shutting the new routed P2P subinterface restores legacy L2 forwarding within 60 seconds.'
      ],
      cliConfigs: [
        {
          title: 'L3 Routed Access Closet -> Dual-Core ECMP Pattern (IOS-XE / AOS-CX)',
          platform: 'Cisco IOS-XE 17.x / Aruba AOS-CX (Routed Access Design)',
          code: `! === IDF Closet Switch: L2 stays strictly local inside closet VLANs! ===
vlan 110
 name CORP_DATA_FL3
interface Vlan110
 ip address 10.30.110.1 255.255.255.0
 ip helper-address 10.250.10.10
 ip helper-address 10.250.10.11

! Diverse /31 Routed Uplinks to Core-A (Building MDF-A) & Core-B (Building BDF-B)
interface TwentyFiveGigE1/0/49
 description UPLINK-TO-CORE-A-DIVERSE-RISER-1
 no switchport
 ip address 10.254.30.1 255.255.255.254
 ip ospf network point-to-point
 bfd interval 100 min_rx 100 multiplier 3

interface TwentyFiveGigE2/0/49
 description UPLINK-TO-CORE-B-DIVERSE-RISER-2
 no switchport
 ip address 10.254.30.3 255.255.255.254
 ip ospf network point-to-point
 bfd interval 100 min_rx 100 multiplier 3

router ospf 10
 router-id 10.254.0.30
 auto-cost reference-bandwidth 1000000
 passive-interface default
 no passive-interface TwentyFiveGigE1/0/49
 no passive-interface TwentyFiveGigE2/0/49
 network 10.30.110.0 0.0.0.255 area 10
 network 10.254.30.0 0.0.0.3 area 0
 bfd all-interfaces`
        },
        {
          title: 'Campus vs DC Interconnect Boundary & Dual-Core Failure-Domain Audit',
          platform: 'Multi-Vendor Diagnostic Verification Checklist (IOS-XE / AOS-CX / Junos)',
          code: `# 1. Verify zero STP root / TCN leakage between closets & DC core
show spanning-tree summary
show spanning-tree detail | include Topology Change

# 2. Verify symmetrical ECMP L3 forwarding + sub-second BFD across both diverse risers
show ip ospf neighbor
show bfd neighbors
show ip route 10.30.110.0

# 3. Verify Campus-to-DC handoff enforces explicit L3 VRF/NGFW boundary (NO L2 VXLAN/VLAN stretch!)
show ip bgp vpnv4 all summary
show interfaces trunk`
        }
      ],
      expected: 'Simulated evidence (offline architecture model): IDF closet switch establishes two `FULL` OSPF + `Up` BFD (`300ms` dead) `/31` ECMP links toward Core-A and Core-B; `show spanning-tree summary` confirms zero STP domain spanning across closets; pulling Riser-1 fiber shifts 100% of VLAN 110 traffic onto Core-B within `< 300ms` with zero STP reconvergence.',
      comparisonTable: {
        title: 'Campus Access Design Models Compared',
        headers: ['Model', 'STP Scope', 'East-West Mobility / VRF Stretch', 'Complexity & Failure Containment'],
        rows: [
          ['Legacy L2 Access + Collapsed MLAG Core', 'Spans access-to-core (large blast radius)', 'Easy VLAN stretch (fragile)', 'Low initial setup; high TCN/loop risk across floors'],
          ['L3 Routed Access (OSPF/BGP ECMP)', 'Strictly confined inside single IDF closet', 'None (requires per-closet subnets)', 'Simple, ultra-resilient, sub-second ECMP convergence'],
          ['EVPN-VXLAN Campus Fabric', 'Zero inter-closet STP (routed underlay)', 'Seamless Anycast GW + VRF macro-segmentation', 'Higher operational complexity, ASIC/NAC dependencies']
        ]
      },
      troubleshooting: [
        {
          symptom: 'A single desk mini-switch plugged into Floor 2 drops VoIP and Wi-Fi across three separate buildings simultaneously',
          causes: [
            'The campus uses legacy L2 trunk uplinks stretching VLANs across all buildings (`VTP`/`trunk all`), propagating broadcast storms and STP Topology Change Notifications directly through the Core.'
          ],
          resolution: [
            'Immediately enable `bpduguard` + `storm-control` on all access ports; long-term, migrate IDF closets to L3 Routed Access or EVPN Campus and prune stretched L2 VLANs from inter-building links.'
          ]
        },
        {
          symptom: 'Dual-core campus pair (`Core-A` and `Core-B`) suffers total simultaneous building blackout during scheduled UPS battery maintenance',
          causes: [
            'Both cores were mounted in the same MDF rack powered off the same A-side UPS PDU, OR both core uplinks traversed the exact same vertical shaft/duct.'
          ],
          resolution: [
            'Relocate `Core-B` to a physically separate BDF/core room on independent B-side power/cooling and audit fiber riser routes via facility CAD drawings to enforce true physical diversity.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why should an architect NEVER stretch a Campus EVPN/VXLAN or L2 Spanning Tree domain directly into the Data Center Leaf-Spine fabric?',
          a: 'Campus networks experience constant port flaps, NAC re-authentications, IoT MAC moves, and rogue user loops. Stretching L2 or even a shared EVPN Type-2 MAC plane into the Data Center exports campus churn, ARP storms, and security risks directly to production servers. Always enforce a strict L3 routed/firewall boundary between Campus Core and DC Border Leafs.',
          difficulty: 'Principal'
        },
        {
          q: 'When does L3 Routed Access outperform EVPN-VXLAN Campus, and when is EVPN Campus worth the complexity?',
          a: 'L3 Routed Access excels in standard corporate offices where unique per-closet subnets work cleanly: zero overlay tunneling, no VTEP MTU tuning, minimal licensing, and trivial OSPF/BGP troubleshooting. EVPN Campus becomes worth the complexity when legacy OT/IoT devices or seamless multi-building roaming genuinely require mobility of identical subnets + dynamic VRF segmentation without STP.',
          difficulty: 'Principal'
        },
        {
          q: 'What single-point-of-failure traps commonly defeat "dual-core" campus designs?',
          a: 'Four classic shared-fate traps: (1) both cores plugged into the same UPS/PDU circuit, (2) both uplink fibers pulled through the same physical riser conduit, (3) shared StackWise Virtual / VSX control plane hitting an identical software bug or split-brain on both chassis simultaneously, and (4) single DNS/DHCP/ISE server dependency without local survivability.',
          difficulty: 'Senior'
        },
        {
          q: 'How does L3 Routed Access eliminate Spanning Tree convergence outages when a primary core link fails?',
          a: 'With L3 Routed Access, both uplinks from an IDF switch are active routed `/31` ECMP interfaces running OSPF/BGP with BFD (`~300ms` detection)—never STP `Blocking` ports! When Link 1 fails, BFD notifies the RIB/FIB in sub-second time and hardware ECMP hashes all flows straight onto Link 2 with zero STP recalculation or MAC flushing.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Design a Failure-Domain Isolated Campus-to-DC Topology',
        objectives: [
          'Eliminate inter-closet L2 trunks via `/31` OSPF + BFD ECMP uplinks.',
          'Audit physical power, conduit, and Campus-to-DC L3 handoff boundaries.'
        ],
        steps: [
          'Draw a 2-building campus + 1 DC topology identifying exact STP boundaries (confined per IDF), L3 underlay links, and firewall/VRF border handoffs.',
          'Verify the IDF `/31` OSPF + BFD configuration ensures both uplinks forward simultaneously (`ECMP`) rather than STP active/blocked.',
          'Write a physical diversity checklist covering Power (A/B PDU), Cooling, Riser Ducts, and Core Control-Plane independence.'
        ]
      },
      references: [
        { label: 'Cisco High Availability Campus Network Design Guide', url: 'https://www.cisco.com/c/en/us/td/docs/solutions/Enterprise/Campus/HA_campus_DG/hacampusdg.html' },
        { label: 'HPE Aruba AOS-CX VSX Design & Best Practices', url: 'https://arubanetworking.hpe.com/techdocs/AOS-CX/10.13/HTML/vsx/Content/home.htm' },
        { label: 'IETF RFC 7432 (BGP MPLS-Based Ethernet VPN)', url: 'https://datatracker.ietf.org/doc/rfc7432/' }
      ]
    }
  );

  // ---------------------------------------------------------------------------
  // 20. core-arch-enterprise-wan-hybrid
  // ---------------------------------------------------------------------------
  addTopic(
    core,
    entArchCat,
    subCampusWanDdi,
    {
      id: 'core-arch-enterprise-wan-hybrid',
      title: 'Hybrid Enterprise WAN Architecture: Dark Fiber DWDM vs Carrier MPLS vs Dual-Internet SD-WAN + Cloud Direct Connect',
      level: 'Principal',
      studyTime: '3h',
      tags: ['Enterprise WAN', 'Dark Fiber', 'DWDM', 'MPLS', 'SD-WAN', 'Direct Connect', 'ExpressRoute', 'Diversity'],
      reviewDate: '2026-12-17',
      designBrief: 'Select and integrate Dark Fiber DWDM, Carrier MPLS, Dual-Internet SD-WAN, and AWS Direct Connect/Azure ExpressRoute with audited physical conduit diversity and symmetric BGP routing.',
      overview: 'Modern enterprise WANs rarely rely on a single transport. Regional headquarters and data centers demand deterministic sub-millisecond **Dark Fiber + DWDM** lambdas, legacy latency-sensitive sites may retain **Carrier MPLS L3VPN** SLAs, global branches scale cost-effectively on **Dual-Internet SD-WAN** (IPsec/GENEVE overlays with dynamic BFD/loss steering), and multi-cloud workloads attach via **AWS Direct Connect / Azure ExpressRoute** POPs. Principal architects must engineer cost/SLA tradeoffs, audit physical last-mile conduit diversity (avoiding single-trench failures), and prevent WAN-to-Cloud asymmetric firewall drops.',
      keyConcepts: [
        {
          term: 'Transport Economics & Deterministic SLA Matrix',
          detail: 'Dark Fiber DWDM offers 10G/100G/400G dedicated wavelengths and zero carrier packet drops at high metro CapEx. Carrier MPLS delivers contractual QoS/DSCP SLAs and low jitter at high $/Mbps OpEx. Dual-Internet DIA + SD-WAN delivers 10x bandwidth/dollar with Application-Aware Routing (`loss/jitter/latency` SLA failover) but zero core Internet QoS guarantees.'
        },
        {
          term: 'The Last-Mile Shared-Fate Conduit Trap',
          detail: 'Buying two "diverse" ISPs (ISP-A and ISP-B) means nothing if both carriers sub-lease the exact same local Telco manhole/conduit entering your building! Demand KML/KMZ fiber route maps (`Building Entrance Diversity` + `Carrier POP Diversity`) and run diverse cellular/5G/Starlink tertiary links where physical dual-entry trenches are impossible.'
        },
        {
          term: 'Cloud On-Ramp Integration (Direct Connect / ExpressRoute vs Internet IPsec)',
          detail: 'Route latency-critical cloud traffic from SD-WAN hubs/data centers into AWS Direct Connect / Azure ExpressRoute at colocation carrier hotels (Equinix/Digital Realty), using Internet IPsec ONLY as a pre-engineered lower-preference backup (`AS-Path prepend` + lower `Local-Pref`). Always summarize on-prem CIDRs to respect DX (`100–200` routes) & ExpressRoute quotas!'
        },
        {
          term: 'Symmetry Between SD-WAN Local Internet Breakout & Cloud Direct Connect',
          detail: 'If a branch breaks out SaaS directly via local SD-WAN DIA while corporate private cloud prefixes (`10.100.0.0/16`) travel via SD-WAN Hub -> Direct Connect -> Cloud, ensure stateful inspection appliances see BOTH directions of any inspected flow—avoiding outbound local NAT/IPsec paired with inbound HQ Direct Connect asymmetry!'
        }
      ],
      architectureDetails: [
        'BGP Path Engineering Across Multi-Transport WANs: When merging Dark Fiber (primary), Carrier MPLS (secondary), and SD-WAN Overlay (tertiary) at regional hubs, enforce strict deterministic preference tiers (`Local-Pref 300 -> 200 -> 100` outbound AND matching `MED` / `AS-Path Prepend` inbound) plus BFD (`300ms x 3`) so both traffic directions stay symmetric on the same active transport.',
        'MTU & Fragmentation Across Hybrid Transports: Dark Fiber and MPLS often support `9000B` or `1500B+` payload clean, whereas Internet SD-WAN IPsec/GENEVE overlays reduce effective path MTU to `~1380–1420B`. Enforce uniform `ip tcp adjust-mss 1360` at SD-WAN tunnel edges and verify PMTUD ICMP Type 3 Code 4 passes unblocked across edge firewalls.',
        'Preconditions & Operational Risk Warning: Never cut over a branch or HQ from MPLS to SD-WAN dual-DIA without testing worst-case `N-1` circuit failure during peak VoIP/Teams load, verifying `MSS` clamping, and confirming physical entry conduit separation via carrier KMZ diagrams. Allowing un-summarized `/24` campus routes into AWS Direct Connect Transit/Private VIFs (`>100` or `>200` prefixes) immediately tears down the BGP session!',
        'Deterministic Rollback: Keep existing MPLS CE/PE BGP sessions active in standby (`Local-Pref 50` / `AS-Path prepend`) throughout any SD-WAN migration soak window (`14–30 days`). To fall back immediately during SD-WAN brownout or asymmetry, raise MPLS BGP `Local-Pref` above SD-WAN (`300`) or shut the SD-WAN overlay tunnel interface cleanly without de-provisioning carrier circuits.'
      ],
      cliConfigs: [
        {
          title: 'Multi-Transport WAN Hub BGP + BFD Symmetry Policy (Dark Fiber > MPLS > SD-WAN)',
          platform: 'Cisco IOS-XE / FRRouting Border Router Pattern',
          code: `router bgp 65100
 bgp log-neighbor-changes
 ! 1. Dark Fiber DWDM Primary (Local-Pref 300)
 neighbor 10.254.1.2 remote-as 65100
 neighbor 10.254.1.2 description DARK-FIBER-DWDM-100G
 neighbor 10.254.1.2 fall-over bfd
 ! 2. Carrier MPLS L3VPN Secondary (Local-Pref 200)
 neighbor 172.16.10.1 remote-as 64500
 neighbor 172.16.10.1 description CARRIER-MPLS-CE
 ! 3. Cloud Direct Connect Transit VIF (Strict Summary Export < 100 Routes!)
 neighbor 169.254.20.1 remote-as 64512
 neighbor 169.254.20.1 description AWS-DX-TRANSIT-VIF
 neighbor 169.254.20.1 fall-over bfd
 !
 address-family ipv4 unicast
  neighbor 10.254.1.2 route-map PREF-300 in
  neighbor 172.16.10.1 route-map PREF-200 in
  neighbor 172.16.10.1 route-map PREPEND-2X out
  neighbor 169.254.20.1 prefix-list CORP-SUMMARIES-OUT out
!
ip prefix-list CORP-SUMMARIES-OUT seq 10 permit 10.0.0.0/12 le 20`
        },
        {
          title: 'Enterprise WAN Site Carrier Diversity & Cloud On-Ramp Pre-Flight Contract (YAML)',
          platform: 'Network Architecture Acceptance Checklist (YAML / Python Audit)',
          code: `site_acceptance_contract:
  site_id: "FRA-HQ-01"
  physical_diversity:
    primary_isp: { carrier: "Carrier-A", conduit_entry: "North-Street-Vault", pop: "FRA-POP-1" }
    secondary_isp: { carrier: "Carrier-B", conduit_entry: "South-Alley-Vault", pop: "FRA-POP-3" }
    kmz_verified_zero_shared_trench: true
  cloud_onramp:
    aws_dx_advertised_prefix_count: 14   # MUST stay << 100/200 VIF hard limit!
    azure_er_peering: "Dual-MSEE-Active-Active"
    sdwan_tunnel_tcp_mss_clamp: 1360
  failover_budget:
    bfd_detection_ms: 300
    peak_n1_utilization_pct: 68          # Must stay < 70-80% queueing knee!`
        }
      ],
      expected: 'Simulated evidence (offline design model): `show bgp ipv4 unicast` prefers Dark Fiber (`LP 300`) symmetrically in both directions; simulating a DWDM fiber cut drops BFD in `<= 300ms`, shifting traffic immediately to Carrier MPLS (`LP 200`, `AS-Path prepend 2x`); AWS Direct Connect receives exactly `14` summarized `/16`/`/20` blocks (`<< 100` VIF session-reset threshold).',
      comparisonTable: {
        title: 'Enterprise WAN Transport Selection Matrix',
        headers: ['Transport', 'Latency & Jitter', 'Cost per Mbps', 'Physical / Operational Caveat'],
        rows: [
          ['Dark Fiber + DWDM', 'Sub-ms deterministic', 'Fixed fiber lease + optics (lowest at 10G–400G)', 'Metro/regional reach; requires dual conduits & OLP/optical monitoring'],
          ['Carrier MPLS L3VPN', 'Predictable SLA + DSCP CoS', 'High ($/Mbps)', 'Long lead times (60–90 days); expensive for cloud/video growth'],
          ['Dual-Internet DIA + SD-WAN', 'Variable (Internet best-effort)', 'Very low ($/Mbps)', 'Requires 2 diverse ISPs + BFD AAR steering + TCP MSS clamping'],
          ['Cloud DX / ExpressRoute', 'Consistent private POP hop', 'Port fee + low egress $/GB', 'Strict BGP route limits + colocation POP diversity required']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Dual-ISP SD-WAN branch drops 100% offline during local municipal street construction despite buying circuits from two different carriers',
          causes: [
            'Both ISPs leased last-mile dark fiber from the exact same local access provider (ILEC) entering through one single building conduit—a classic shared-fate physical outage.'
          ],
          resolution: [
            'Audit KMZ/KML fiber route paths with both carriers, mandate separate building entry points (North vs South conduit), and add an out-of-band LTE/5G cellular modem as tertiary underlay.'
          ]
        },
        {
          symptom: 'AWS Direct Connect BGP session resets immediately with `Maximum-prefix limit exceeded` during campus OSPF-to-BGP redistribution',
          causes: [
            'Redistribution exported hundreds of granular `/24`/`/30` branch subnets across the Direct Connect VIF, breaching the `100` (Private VIF) / `200` (Transit VIF) prefix cap.'
          ],
          resolution: [
            'Enforce strict outbound prefix-lists (`CORP-SUMMARIES-OUT` containing only aggregated `/16`/`/20` blocks) on border routers and never perform unfiltered IGP-to-eBGP redistribution toward cloud VIFs.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why can buying circuits from two completely different ISPs still leave a site vulnerable to a single backhoe fiber cut?',
          a: 'Regional ISPs frequently resell or lease last-mile fiber access from the same incumbent local telco (ILEC) running through a single street trench and building DEMARC conduit. Without inspecting KMZ/KML path maps for Entrance Diversity and Carrier POP Diversity—or adding a wireless LTE/5G/LEO tertiary link—both circuits share physical fate.',
          difficulty: 'Principal'
        },
        {
          q: 'How do you prevent asymmetric routing between a primary AWS Direct Connect / ExpressRoute path and a backup Internet IPsec VPN?',
          a: 'Ensure both sides agree on path preference symmetrically: on-prem sets higher `Local-Pref` (`200`) on Direct Connect and lower `Local-Pref` (`100`) + `AS-Path prepend` on IPsec backup; simultaneously verify the cloud side (AWS TGW/VGW or Azure vWAN) strictly prefers DX/ER over VPN—never rely on longer specific prefixes leaking across only one leg!',
          difficulty: 'Principal'
        },
        {
          q: 'Why is summarizing on-prem prefixes critical before peering BGP over AWS Direct Connect or Azure ExpressRoute?',
          a: 'AWS Direct Connect enforces hard BGP prefix limits (`100` prefixes per Private/Transit VIF, `200` on Transit VIFs in newer quotas) and tears down the entire BGP session immediately if exceeded! Summarizing branch `/24`s into clean regional `/16`–`/20` supernets keeps tables small, stable, and resilient to branch link flaps.',
          difficulty: 'Senior'
        },
        {
          q: 'Why does migrating from MPLS to Dual-Internet SD-WAN often break large file transfers or SAML logins unless edge TCP MSS clamping is adjusted?',
          a: 'MPLS typically carries clean `1500B` (or jumbo) frames natively, whereas SD-WAN overlays encapsulate packets inside IPsec + UDP/GENEVE headers (`~60–100B` overhead). Without clamping `tcp adjust-mss 1360` at the SD-WAN edge when `ICMP Frag Needed` is dropped on the Internet, large `1500B` DF=1 TLS packets silently blackhole.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Audit a Multi-Transport WAN Cutover & Prefix Budget',
        objectives: [
          'Verify symmetric outbound `Local-Pref` + inbound `AS-Path prepend` across Dark Fiber, MPLS, and Cloud Direct Connect.',
          'Validate outbound prefix summarization stays safely under cloud VIF quotas.'
        ],
        steps: [
          'Review the `router bgp 65100` policy and trace packet flow before and after a simulated BFD failure on Dark Fiber (`10.254.1.2`).',
          'Write a Python `ipaddress` check verifying a list of 60 `/24` branch subnets aggregates cleanly into `<= 8` `/16`–`/20` summaries for `CORP-SUMMARIES-OUT`.',
          'Complete the `site_acceptance_contract` checklist for a hypothetical branch office requiring dual-conduit entry.'
        ]
      },
      references: [
        { label: 'AWS Direct Connect Official Documentation', url: 'https://docs.aws.amazon.com/directconnect/latest/UserGuide/Welcome.html' },
        { label: 'Azure Hybrid Networking Reference Architectures', url: 'https://learn.microsoft.com/en-us/azure/architecture/reference-architectures/hybrid-networking/' },
        { label: 'IETF RFC 3031 (MPLS Architecture)', url: 'https://datatracker.ietf.org/doc/rfc3031/' }
      ]
    }
  );

  // ---------------------------------------------------------------------------
  // 21. core-arch-dns-dhcp-ipam-ddi
  // ---------------------------------------------------------------------------
  addTopic(
    core,
    entArchCat,
    subCampusWanDdi,
    {
      id: 'core-arch-dns-dhcp-ipam-ddi',
      title: 'Enterprise DDI Architecture: Split-Brain DNS Security, Anycast Resolvers, Active-Active DHCP Failover & IPv4/IPv6 IPAM',
      level: 'Principal',
      studyTime: '3h',
      tags: ['DDI', 'DNS', 'Anycast', 'Split-Brain DNS', 'DHCP Failover', 'IPAM', 'ISC Kea', 'DHCPv6', 'RDNSS'],
      reviewDate: '2026-12-17',
      designBrief: 'Eliminate Tier-0 DDI outages via BGP Anycast DNS resolvers wired to live UDP/TCP 53 health probes, split-horizon security governance, active-active DHCP failover with dual ip helper-addresses, and nibble-aligned IPv4/IPv6 IPAM.',
      overview: 'Before a single packet traverses a firewall or TLS session completes, endpoints must lease an IP (DHCP/SLAAC) and resolve names (DNS). Because DDI is Tier-0 critical infrastructure, single-server DHCP outages or misconfigured Anycast DNS routes paralyze entire enterprises. Principal architects design resilient **Anycast recursive DNS** (`RFC 4786`) guarded by application-layer BGP health checks, manage **Split-Horizon DNS** safely without split-brain zone drift, deploy **Active-Active DHCP failover** (`MCLT` + dual SVI `ip helper-address`), and govern hierarchical **IPv4/IPv6 nibble-aligned IPAM**.',
      keyConcepts: [
        {
          term: 'Anycast DNS Resolvers (`RFC 4786`) & Health-Driven BGP Withdrawal',
          detail: 'Advertising identical `/32` (`10.250.53.53`) and `/128` loopback VIPs via BGP/OSPF from regional DDI nodes routes clients automatically to the nearest healthy resolver. CRITICAL CATCH: Never advertise the `/32` statically! Run a local health daemon (`ExaBGP`/`FRR` + DNS query probe) that **withdraws the BGP VIP immediately** if `named`/`unbound` crashes or stops answering UDP/TCP 53.'
        },
        {
          term: 'Split-Horizon DNS vs Split-Brain Security Risks',
          detail: 'Split-horizon serves private RFC 1918 answers (`10.20.5.10`) internally and public VIPs externally for the same domain (`app.corp.example`). Poorly governed split-DNS causes split-brain outages when internal views forget records present externally (NXDOMAIN failures!), break DNSSEC validation if zones share keys inconsistently, or expose internal hostnames externally.'
        },
        {
          term: 'Active-Active DHCPv4 Failover (`RFC 8156`/ISC Kea HA) vs DHCPv6/SLAAC',
          detail: 'DHCPv4 Active-Active / Hot-Standby pairs synchronize lease states (`MCLT` — Maximum Client Lead Time, e.g., `1800s`) so surviving peers renew leases seamlessly without duplicate IP collisions—provided EVERY campus SVI sets `ip helper-address` to **BOTH** failover peers! For IPv6, remember Android strictly refuses DHCPv6—requiring **SLAAC + RDNSS (`RFC 8106`)** on user/BYOD Wi-Fi!'
        },
        {
          term: 'Hierarchical Nibble-Boundary IPv4/IPv6 IPAM',
          detail: 'Plan IPAM blocks cleanly along Regional -> Site -> Security Zone boundaries (`/16` region -> `/20` site -> `/24` VLAN for IPv4; `/44` region -> `/48` site -> `/56` zone -> `/64` VLAN nibble boundaries for IPv6!) so core BGP and perimeter firewall policies aggregate thousands of subnets into single clean rules.'
        }
      ],
      architectureDetails: [
        'Why Ping-Based Health Checks Fail Anycast DNS: Checking interface link state (`up/up`) or ICMP ping on an Anycast DNS server leaves the BGP `/32` VIP advertised even if `named`/`unbound` deadlocks, runs out of file descriptors, or loses upstream root reachability—blackholing 100% of queries routed to that POP! Always trigger BGP withdrawal via actual `dig @127.0.0.1 ...` UDP + TCP query health probes.',
        'Preventing DHCP Exhaustion & Rogue Server Spoofing: Enable **DHCP Snooping** (`ip dhcp snooping`) on access switches trusting ONLY authorized uplinks, cap DHCP Discover rate (`limit rate 15`), keep `lease time` balanced (`8–24h` wired corporate, `1–2h` high-churn guest Wi-Fi), and alert when any IPv4 pool hits `> 80%` utilization.',
        'Preconditions & Operational Risk Warning: Before lowering DNS TTLs or converting static resolver IPs to Anycast `/32` VIPs, ensure firewall/ACL rules permit both UDP AND TCP port 53 (DNSSEC / large responses fall back to TCP/53!), verify DNS resolver loopbacks do NOT source outbound recursive queries using the shared Anycast VIP (outbound recursion MUST source from a unique per-node management/egress IP so replies don’t land on a different Anycast POP!), and test single-peer DHCP failover on a non-production VLAN first.',
        'Deterministic Rollback: Always maintain two distinct resolver IPs in DHCP Option 6 (`10.250.53.53` Anycast VIP + `10.250.53.54` secondary Anycast or regional unicast backup) so losing one Anycast plane still resolves cleanly. For DNS zone edits, store internal/external DNS zones in Git/Terraform/Infoblox DDI audit snapshots with incremented SOA serials so bad zone pushes revert deterministically within the zone TTL.'
      ],
      cliConfigs: [
        {
          title: 'Health-Coupled Anycast DNS BGP Advertisement & ISC Kea DHCPv4 HA Failover',
          platform: 'FRRouting BGP + Kea DHCPv4 HA (JSON / Config)',
          code: `# 1. Anycast DNS Loopback + Unique Egress IP (CRITICAL: recurse via unique IP, serve via Anycast!)
# lo:0 = 10.250.53.53/32 (Anycast VIP advertised ONLY when local DNS health probe passes!)
# eth0 = 10.250.10.21/24 (Unique per-node IP used for outbound recursive upstream queries & SSH!)
! FRR BGP snippet (route-map / BFD / ExaBGP health script withdraws 10.250.53.53/32 on DNS fail):
router bgp 65530
 neighbor 10.250.10.1 remote-as 65100
 address-family ipv4 unicast
  redistribute connected route-map ANYCAST-DNS-VIP
!
ip prefix-list VIP-53 seq 10 permit 10.250.53.53/32
route-map ANYCAST-DNS-VIP permit 10
 match ip address prefix-list VIP-53

# 2. ISC Kea DHCPv4 Active-Active (load-balancing) HA Snippet:
# "high-availability": [{
#   "this-server-name": "dhcp-eu-1",
#   "mode": "load-balancing",
#   "heartbeat-delay": 10000,
#   "max-response-delay": 60000,
#   "max-unacked-clients": 5,
#   "peers": [
#     { "name": "dhcp-eu-1", "url": "http://10.250.10.10:8000/", "role": "primary" },
#     { "name": "dhcp-eu-2", "url": "http://10.250.10.11:8000/", "role": "secondary" }
#   ]
# }]`
        },
        {
          title: 'Dual-Stack SVI Relay (Dual DHCPv4 Helpers + SLAAC/RDNSS + DHCPv6) & IPv6 Nibble Plan',
          platform: 'Cisco IOS-XE Dual-Stack Campus SVI Pattern',
          code: `! Campus Access SVI: MUST point ip helper-address to BOTH DHCPv4 HA failover peers!
interface Vlan120
 description CORP-USER-DUALSTACK
 ip address 10.30.120.1 255.255.255.0
 ip helper-address 10.250.10.10
 ip helper-address 10.250.10.11
 !
 ! IPv6 SLAAC + RDNSS (Required for Android + macOS/Windows compatibility!)
 ipv6 address 2001:db8:30:120::1/64
 ipv6 nd other-config-flag
 ipv6 nd ra dns server 2001:db8:250::53 1800
 ipv6 dhcp relay destination 2001:db8:250::10
 ipv6 dhcp relay destination 2001:db8:250::11

! --- Hierarchical Nibble-Boundary IPAM Standard (4-bit Hex Alignment!) ---
! Global Allocation : 2001:db8::/32
! EU Region Block   : 2001:db8:1000::/36  (nibbles: 1xxx)
! Site FRA-01       : 2001:db8:1010::/48  (single clean BGP summary!)
! Site FRA-01 VLANs : 2001:db8:1010:0000::/64 .. 2001:db8:1010:ffff::/64`
        }
      ],
      expected: 'Simulated evidence (offline DDI model): Killing `unbound`/`named` on `dns-eu-1` fails the local UDP/TCP 53 health check within 3 seconds, withdrawing `10.250.53.53/32` from BGP so edge routers shift queries cleanly to `dns-eu-2`; on Campus `Vlan120`, dual `ip helper-address` relays DHCPDISCOVER simultaneously to both `10.250.10.10` and `10.250.10.11` so single-server failure causes zero lease outage.',
      comparisonTable: {
        title: 'Enterprise DDI Resilience Mechanisms',
        headers: ['Service Layer', 'Single-Point Anti-Pattern', 'Enterprise Resilient Pattern'],
        rows: [
          ['DNS Recursive Resolvers', 'Static 2 IPs with manual client failover delays', 'BGP Anycast VIP (`10.250.53.53`) + UDP/TCP 53 health withdrawal + unique egress IP'],
          ['Split-Horizon DNS', 'Un-synced manual edits across internal/external views', 'Git/DDI automated zone sync + clear internal subdomain (`corp.internal`) when feasible'],
          ['DHCPv4 Service', 'Single DHCP server or single `ip helper-address`', 'Active-Active/Hot-Standby HA pair (`MCLT`) + BOTH IPs on every SVI relay'],
          ['IPv6 Endpoint Config', 'Stateful DHCPv6-only (breaks Android devices!)', 'SLAAC + RDNSS (`RFC 8106`) (+ optional stateless DHCPv6 options)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'One of two Anycast DNS servers stalls after a daemon crash, yet routers keep forwarding 50% of DNS queries to the dead node causing intermittent 5-second user timeouts',
          causes: [
            'The `/32` Anycast loopback VIP was statically redistributed into OSPF/BGP (`network 10.250.53.53/32`) with no health-check script coupling BGP withdrawal to live UDP/TCP 53 resolution.'
          ],
          resolution: [
            'Couple BGP advertisement (via ExaBGP / FRR health script / keepalived route toggle) strictly to live `dig @127.0.0.1` resolution checks so failed daemons withdraw the `/32` within 3–5 seconds.'
          ]
        },
        {
          symptom: 'Users intermittently lose internal resolution or outbound recursive DNS fails when Anycast resolvers talk to upstream external/root DNS servers',
          causes: [
            'The recursive resolver sourced its outbound upstream queries using the shared Anycast VIP (`10.250.53.53`), so replies returned to a *different* Anycast node in another region and dropped!'
          ],
          resolution: [
            'Bind `query-source` / `outgoing-interface` in BIND/Unbound strictly to each server’s unique per-node unicast IP (`10.250.10.21`), reserving `10.250.53.53` exclusively for client-facing listener sockets.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why must an Anycast DNS resolver NEVER use its Anycast VIP as the source IP for outbound recursive queries?',
          a: 'Clients send queries *to* the shared Anycast VIP (`10.250.53.53`) and receive answers back from that node. However, if that server sends an outbound recursive query to an upstream root/authoritative server sourced from `10.250.53.53`, the upstream answer routes to whichever Anycast POP happens to be topologically closest to the upstream server—often a completely different DDI appliance that never sent the query and drops it! Outbound recursion must always source from a unique per-node unicast IP.',
          difficulty: 'Principal'
        },
        {
          q: 'What breaks when an enterprise deploys Stateful DHCPv6-only on corporate Wi-Fi without SLAAC + RDNSS?',
          a: 'Android devices intentionally omit Stateful DHCPv6 client support (relying on SLAAC + RDNSS `RFC 8106` or 464XLAT). Enforcing DHCPv6-only leaves every Android phone and tablet without an IPv6 address or DNS server on Wi-Fi. Always advertise SLAAC (`A=1` flag) plus `ipv6 nd ra dns server` (RDNSS) alongside optional stateless DHCPv6.',
          difficulty: 'Principal'
        },
        {
          q: 'Why do SVI interfaces still need BOTH DHCP failover peer IPs configured via `ip helper-address` even when ISC Kea or Infoblox runs Active-Active HA?',
          a: 'DHCP failover peers synchronize leases over a back-end control link, not by sharing an L2 VIP across routed campus VLANs! When a switch SVI forwards a client’s broadcast `DHCPDISCOVER` as unicast, if only Peer-1 is listed as `ip helper-address`, Peer-2 never sees the request during a Peer-1 outage. Configuring both helpers ensures failover completes automatically.',
          difficulty: 'Senior'
        },
        {
          q: 'What are the advantages of deploying a dedicated internal subdomain (`corp.example.net` / `internal.corp.com`) vs pure Split-Horizon DNS for the exact same apex domain?',
          a: 'Pure Split-Horizon sharing identical zone names across internal and external views suffers frequent record drift (users on VPN fail to reach public SaaS/marketing records missing from internal views) and complicates DNSSEC signing. Isolating internal private records into a distinct subdomain eliminates split-brain drift and keeps DNSSEC boundaries clean.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Validate Anycast DNS Source-IP Separation & Dual-Stack DHCP/RDNSS Configs',
        objectives: [
          'Verify outbound query-source separation on Anycast resolvers.',
          'Audit IPv6 nibble-boundary IPAM allocations and dual `ip helper-address` coverage.'
        ],
        steps: [
          'Inspect the FRR Anycast DNS config and identify why `eth0` (`10.250.10.21`) must be configured as `outgoing-interface` in Unbound/BIND.',
          'Check `Vlan120` SVI configuration and verify `ipv6 nd ra dns server` (RDNSS) + dual `ip helper-address` entries exist.',
          'Plan a 4-site IPv6 `/48` nibble-aligned IPAM allocation under `2001:db8:1000::/36` keeping clean `/48` summaries per site.'
        ]
      },
      references: [
        { label: 'IETF RFC 4786 (Operation of Anycast Services)', url: 'https://datatracker.ietf.org/doc/rfc4786/' },
        { label: 'IETF RFC 8415 (DHCP for IPv6)', url: 'https://datatracker.ietf.org/doc/rfc8415/' },
        { label: 'ISC Kea DHCPv4 High Availability Docs', url: 'https://kea.readthedocs.io/en/latest/arm/dhcp4-srv.html' },
        { label: 'ISC BIND DNS Official Overview', url: 'https://www.isc.org/bind/' }
      ]
    }
  );

  // ---------------------------------------------------------------------------
  // 22. core-arch-qos-teams-voice-microburst
  // ---------------------------------------------------------------------------
  addTopic(
    core,
    entArchCat,
    subQosChange,
    {
      id: 'core-arch-qos-teams-voice-microburst',
      title: 'End-to-End Enterprise QoS Trust Boundaries: DSCP Marking, Catalyst/Aruba/WAN Queueing & VoIP/Teams Microbursts',
      level: 'Principal',
      studyTime: '3h',
      tags: ['QoS', 'DSCP', 'Trust Boundary', 'LLQ', 'Shaping', 'Microburst', 'Microsoft Teams', 'WMM'],
      reviewDate: '2026-12-17',
      designBrief: 'Enforce zero-trust QoS remarking on access ports, align RFC 4594/8325 DSCP markings across Wi-Fi WMM and wired Catalyst/Aruba switches, police Priority Queues against starvation, and prevent WAN carrier policer tail-drops via egress shaping.',
      overview: 'On uncongested gigabit links, QoS queues do almost nothing—yet during **millisecond microbursts** (file backups, OS updates, Teams video surges) or WAN serialization bottlenecks, un-engineered queues destroy voice/video quality instantly. Principal QoS design enforces a strict **Zero-Trust Boundary** at the access switch, classifies real-time Voice (`EF / 46`), Interactive Video (`AF41 / 34`), and Scavenger (`CS1 / 8`) consistently across Wi-Fi WMM (`RFC 8325`), Catalyst/Aruba switching, and WAN edge routers—and wraps WAN sub-rate circuits in **Hierarchical Egress Shaping** so carrier policers never drop packets blindly.',
      keyConcepts: [
        {
          term: 'Zero-Trust Access Edge Boundary (`DSCP 0` Default Reset)',
          detail: 'Never enable unconditional `trust dscp` on regular user PC ports! Any misconfigured application or malicious workstation sending `DSCP 46 (EF)` would hijack the strict Priority Queue and starve routing protocols and real VoIP phones. Untrusted ports MUST remark all ingress traffic to `DSCP 0 (BE)` unless authenticated by IP Phone CDP/LLDP-MED or explicit Teams/App policy.'
        },
        {
          term: 'RFC 4594 / RFC 8325 DSCP Alignment & Wi-Fi WMM Mapping',
          detail: 'Standardize 4–8 traffic classes end-to-end: Voice (`EF=46`, WMM `AC_VO`), Interactive Video/Teams (`AF41=34`, WMM `AC_VI`), Call Signaling (`CS3=24`), Transactional Apps (`AF21=18`), Best Effort (`DF=0`, WMM `AC_BE`), and Scavenger/Backups (`CS1=8`, WMM `AC_BK`). Remember: legacy switches often strip or mis-map DSCP across trunks unless `mls qos` / `trust dscp` runs on *uplinks*!'
        },
        {
          term: 'Policed Priority Queue (LLQ) Prevents Starvation',
          detail: 'Strict Priority Queueing (`priority level 1`) serves Voice/EF packets ahead of all other queues for near-zero jitter. ALWAYS bound PQ with an explicit admission rate (`priority percent 15` or policer)—an unpoliced Priority Queue during a video loop or misclassified burst completely starves BGP/OSPF hellos, SSH, and bulk TCP ACKs!'
        },
        {
          term: 'Carrier Policer vs Enterprise Egress Shaper (Microburst Cure)',
          detail: 'When your router has a `1 Gbps` physical Ethernet handoff onto a `100 Mbps` contracted MPLS/DIA carrier circuit, transmitting bursts at `1 Gbps` hits the carrier’s hard `100 Mbps` ingress policer—causing chaotic tail drops across *all* classes! Wrapping your class-based queues inside a parent **`shape average 95000000`** forces microbursts into your own router’s intelligent LLQ/WFQ buffers rather than the carrier’s blind policer.'
        }
      ],
      architectureDetails: [
        'Microsoft Teams & UC Media Classification (`Port-Range` vs `DSCP`): Windows/macOS endpoints frequently strip DSCP headers unless Group Policy (`QoS Policy` matching `ms-teams.exe` UDP `50000–50019` Audio -> `EF/46`, `50020–50039` Video -> `AF41/34`, `50040–50059` App Sharing -> `AF21/18`) is deployed via Intune/AD—AND access switches must explicitly permit those exact UDP destination port tuples onto `EF`/`AF41` instead of trusting arbitrary PC DSCP.',
        'Shallow-Buffer Switch Microbursts (`10G/25G -> 1G` Speed Mismatch): Even at 20% average link load, multiple 10G/25G servers bursting simultaneously toward a 1G/10G uplink overflow shallow switch shared-buffer pools in microseconds (`out-discards`). Tune switch QoS buffer allocations (giving `AF`/`BE` sufficient burst headroom while keeping `EF` short-buffered) and monitor `out-discards` via gNMI `SAMPLE` every 10s.',
        'Preconditions & Operational Risk Warning: Before deploying ingress remarking or egress WAN shaping on a live campus/WAN interface, audit whether routing/control-plane traffic (`CS6`, OSPF/BGP/BFD) shares bandwidth safely (`bandwidth remaining` guarantees) and verify carrier QoS contract profiles (e.g., carrier only honors `EF`, `AF41`, `AF21`, `BE` and drops or remarks unrecognized DSCPs!). Enabling an oversized parent `shape` or overly tight `priority percent` policer during peak hours immediately drops live voice calls.',
        'Deterministic Rollback: On Catalyst IOS-XE / WAN routers / Aruba AOS-CX, detach a malfunctioning `service-policy` cleanly in one command (`no service-policy output WAN-HQOS-OUT` or `no apply qos`) without dropping the physical interface or clearing routing adjacencies, restoring default FIFO forwarding instantly.'
      ],
      cliConfigs: [
        {
          title: 'Zero-Trust Access QoS Boundary + WAN Hierarchical Shaper (Cisco IOS-XE MQC)',
          platform: 'Cisco IOS-XE 17.x (Campus Access + WAN Edge HQoS)',
          code: `! === 1. Access Switch Port: Trust Phone / Classify Teams; Reset Everything Else to BE (0)! ===
ip access-list extended ACL-TEAMS-VOICE
 permit udp any any range 50000 50019
ip access-list extended ACL-TEAMS-VIDEO
 permit udp any any range 50020 50039

class-map match-any CM-TEAMS-VOICE
 match access-group name ACL-TEAMS-VOICE
class-map match-any CM-TEAMS-VIDEO
 match access-group name ACL-TEAMS-VIDEO

policy-map PM-ACCESS-IN
 class CM-TEAMS-VOICE
  set dscp ef
 class CM-TEAMS-VIDEO
  set dscp af41
 class class-default
  set dscp default

! === 2. WAN Edge Router: Parent 95Mbps Shaper Protecting 100Mbps Carrier Policer ===
class-map match-any CM-WAN-VOICE
 match dscp ef
class-map match-any CM-WAN-VIDEO
 match dscp af41
class-map match-any CM-WAN-CTRL
 match dscp cs6 cs3
class-map match-any CM-WAN-SCAVENGER
 match dscp cs1

policy-map PM-WAN-QUEUES
 class CM-WAN-VOICE
  priority level 1 percent 15   ! Bounded LLQ: prevents control-plane starvation!
 class CM-WAN-VIDEO
  bandwidth remaining percent 30
  fair-queue
 class CM-WAN-CTRL
  bandwidth remaining percent 10
 class CM-WAN-SCAVENGER
  bandwidth remaining percent 1
 class class-default
  bandwidth remaining percent 59
  random-detect dscp-based

policy-map PM-WAN-SHAPER-95M
 class class-default
  shape average 95000000        ! 95% of 100M CIR -> buffers bursts locally before carrier drops!
   service-policy PM-WAN-QUEUES

! Rollback: interface Gi0/0/0 -> no service-policy output PM-WAN-SHAPER-95M`
        },
        {
          title: 'Aruba AOS-CX Access Trust / QoS Queueing & Live Drop Diagnostics',
          platform: 'Aruba AOS-CX 10.13+ & Cisco Catalyst QoS Diagnostics',
          code: `! --- 1. Aruba AOS-CX Trust Boundary & Switch Uplink Trust ---
qos trust dscp
! On access ports (untrusted PCs): override port trust to none + remark via classifier policy
interface 1/1/1-1/1/48
   qos trust none
! On trunks/uplinks to core & APs: trust DSCP preserved across WMM/Switch fabric
interface 1/1/49-1/1/52
   qos trust dscp

# --- 2. Live Queue-Drop & DSCP Preservation Verification ---
# Cisco IOS-XE WAN/Catalyst: inspect per-class offered rate, queue depth & drops
show policy-map interface GigabitEthernet0/0/0 output
show platform hardware fed switch active qos queue stats interface TenGigabitEthernet1/0/1

# Aruba AOS-CX: inspect queue drops & trust mode
show qos queue-profile
show interface 1/1/49 qos`
        }
      ],
      expected: 'Simulated evidence (offline QoS model): `show policy-map interface Gi0/0/0 output` confirms `PM-WAN-SHAPER-95M` shapes egress cleanly at `95 Mbps`, `CM-WAN-VOICE` (`EF`) reports `0` packet drops with sub-5ms queue wait even while `class-default` bulk TCP traffic pushes `95 Mbps` saturation and absorbs tail drops/ECN marks; untrusted PC traffic claiming fake `DSCP 46` on non-Teams ports is remarked to `DSCP 0` on ingress.',
      comparisonTable: {
        title: 'Enterprise QoS Traffic Classes (RFC 4594 / RFC 8325 Aligned)',
        headers: ['Traffic Class', 'DSCP (Decimal)', 'Wi-Fi WMM AC', 'Queue Treatment'],
        rows: [
          ['Real-Time Voice (VoIP / Teams Audio)', '`EF` (`46`)', '`AC_VO` (UP 6)', 'Policed Strict Priority (`LLQ <= 15%`)'],
          ['Interactive Video (Teams / Zoom)', '`AF41` (`34`)', '`AC_VI` (UP 4)', 'Guaranteed Bandwidth + WRED (`~25–30%`)'],
          ['Network Control (BGP/OSPF/BFD)', '`CS6` (`48`)', '`AC_VO`/`AC_VI`', 'Protected Control Bandwidth (`5–10%`)'],
          ['Transactional Apps (ERP / TLS)', '`AF21` (`18`)', '`AC_BE`', 'Guaranteed Minimum + Fair Queue'],
          ['Bulk / Backup / OS Updates', '`CS1` (`8`)', '`AC_BK`', 'Scavenger Minimal (`1–5%`, drops first!)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Microsoft Teams audio cuts out every 2–3 minutes during file downloads even though average WAN link utilization graphs show only 35% of 100 Mbps',
          causes: [
            'The enterprise router attaches via 1 Gbps physical handoff to a 100 Mbps carrier MPLS/DIA circuit WITHOUT an egress `shape average 95000000` policy—so sub-second 1G microbursts slam into the carrier’s blind 100 Mbps policer and drop Voice `EF` packets alongside bulk data.'
          ],
          resolution: [
            'Apply a parent `shape average 95000000` (95% of CIR) wrapping the child `PM-WAN-QUEUES` LLQ policy on the WAN egress interface, and verify `CM-WAN-VOICE` drops drop to `0` in `show policy-map interface`.'
          ]
        },
        {
          symptom: 'VoIP/Teams packets arrive at the WAN router stamped as `DSCP 0 (Best Effort)` despite Intune GPO setting `DSCP 46` on Windows laptops',
          causes: [
            'An intermediate access or distribution switch had `qos trust none` (or default untrusted mode on an uplink/AP port) and reset all incoming DSCP values to `0` mid-path.'
          ],
          resolution: [
            'Trace DSCP via Wireshark/SPAN across Access -> Core -> WAN; set `qos trust dscp` on all inter-switch trunks and AP ports, and classify Teams UDP ports explicitly on access switch ingress.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why does a `100 Mbps` WAN circuit delivered over a `1 Gbps` physical Ethernet handoff suffer VoIP drops even when average utilization is under `40%`, and how does Hierarchical QoS fix it?',
          a: 'Because the router transmits packets onto the wire at `1 Gbps` line rate during brief sub-second microbursts. Without an egress shaper, the router’s `1 Gbps` interface never senses congestion, so its QoS queues never even engage—meanwhile the carrier’s `100 Mbps` ingress policer sees bursts > 100 Mbps and drops packets indiscriminately (including `EF` Voice!). Adding a parent `shape average 95000000` induces backpressure locally inside the router so child LLQ prioritizes Voice before bytes ever leave the box.',
          difficulty: 'Principal'
        },
        {
          q: 'Why is trusting `DSCP 46 (EF)` blindly on every corporate desktop access port a critical availability and security risk?',
          a: 'Any user application, P2P torrent client, or attacker tool can mark packets `DSCP 46`. If access ports trust arbitrary DSCPs, malicious bursts hijack the Strict Priority Queue (`LLQ`), exhausting PQ bandwidth and starving real voice calls or even BGP/OSPF control traffic. Always treat access ports as untrusted (`set dscp 0` by default) and classify authorized phones/Teams flows explicitly.',
          difficulty: 'Principal'
        },
        {
          q: 'Why must a Strict Priority Queue (`priority level 1`) ALWAYS include an admission rate ceiling (`percent 15` / policer)?',
          a: 'An unpoliced Strict Priority Queue always empties its queue before lower-priority queues receive transmission slots. If an unexpected video conference storm or loop floods the priority class at 100% of link rate, unpoliced LLQ completely starves OSPF/BGP/SSH and drops management sessions. Bounded PQ keeps voice jitter low under normal load while protecting remaining classes.',
          difficulty: 'Senior'
        },
        {
          q: 'How does `RFC 8325` ensure Microsoft Teams / VoIP prioritization survives the transition from Wi-Fi WMM onto wired switches?',
          a: 'Wi-Fi uses 802.11e WMM User Priorities (`AC_VO`, `AC_VI`, `AC_BE`, `AC_BK`), while wired Ethernet/IP uses DSCP. Historically, APs mapped `CS6/EF` inconsistently (`UP 6` vs `UP 7` starvation). `RFC 8325` standardizes exact DSCP-to-WMM mappings (`EF 46 -> UP 6 AC_VO`, `AF41 34 -> UP 4 AC_VI`, `CS1 8 -> UP 1 AC_BK`) across enterprise APs and switch uplinks.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Verify Zero-Trust Access Remarking & WAN Parent Shaping Math',
        objectives: [
          'Validate access-port ACL classification for Teams UDP ranges vs `class-default` reset to `DSCP 0`.',
          'Calculate parent `shape average` headroom (`95%` CIR) to account for L2 Ethernet/VLAN framing overhead.'
        ],
        steps: [
          'Inspect `PM-ACCESS-IN` and verify unauthorized UDP port `9000` carrying spoofed `DSCP 46` falls into `class-default` (`set dscp default`).',
          'Explain why `PM-WAN-SHAPER-95M` sets `95000000` (not `100000000`) on a `100 Mbps` CIR carrier handoff (accounting for Ethernet preamble/IFG/VLAN overhead).',
          'Write the exact single-line rollback command to remove the WAN output policy cleanly without bouncing the interface.'
        ]
      },
      references: [
        { label: 'IETF RFC 4594 (DiffServ Service Classes Guidelines)', url: 'https://datatracker.ietf.org/doc/rfc4594/' },
        { label: 'IETF RFC 8325 (DiffServ to IEEE 802.11 Mapping)', url: 'https://datatracker.ietf.org/doc/rfc8325/' },
        { label: 'Cisco IOS-XE 17 Modular QoS CLI Configuration Guide', url: 'https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/qos_mqc/configuration/xe-17/qos-mqc-xe-17-book.html' }
      ]
    }
  );

  // ---------------------------------------------------------------------------
  // 23. core-arch-change-window-rollback
  // ---------------------------------------------------------------------------
  addTopic(
    core,
    entArchCat,
    subQosChange,
    {
      id: 'core-arch-change-window-rollback',
      title: 'Zero-Surprise Maintenance Engineering: Preconditions, Rehearsed Restoration Time Budgets, Stop Gates & Soak Windows',
      level: 'Principal',
      studyTime: '3h',
      tags: ['Change Management', 'Rollback', 'Maintenance Window', 'Deadman Timer', 'Soak Window', 'configure replace', 'commit confirmed'],
      reviewDate: '2026-12-17',
      designBrief: 'Structure high-risk network maintenance around written Preconditions, a Rehearsed Restoration Time Budget (RRTB), a non-negotiable Point-of-No-Return Stop Gate, atomic rollback mechanisms, and post-change Soak Windows.',
      overview: 'Most catastrophic multi-hour enterprise outages do not happen because an engineer lacked a CLI command—they happen because a 2-hour maintenance window slipped into live troubleshooting until no time remained to roll back before business hours! **Zero-Surprise Maintenance Engineering** treats every network change like an aviation flight plan: explicit **Preconditions** (never cut over a degraded HA pair!), a **Rehearsed Restoration Time Budget (RRTB)** tested prior to the window, a hard **Point-of-No-Return Stop Gate** (Deadman Timer), atomic rollback execution (`configure replace` / `commit confirmed`), and a mandatory **Post-Change Soak Window**.',
      keyConcepts: [
        {
          term: 'Mandatory Preconditions (Go/No-Go Entry Gate)',
          detail: 'Never start a disruptive change unless: (1) redundant peer/link is verified 100% healthy *at T-0* (no existing failed PSU, missing BGP neighbor, or degraded vPC/VSX peer!), (2) out-of-band console reachability is confirmed live, (3) pre-change golden config + pyATS/CLI baselines are archived off-box, and (4) rollback commands are pre-staged locally on device flash.'
        },
        {
          term: 'Rehearsed Restoration Time Budget (RRTB) & Hard Stop Gate',
          detail: 'Measure actual rollback duration in lab/staging BEFORE the window (e.g., `15 minutes` to restore config, reconverge BGP, and re-verify apps). Inside a `120-minute` maintenance window (`00:00–02:00`), subtracting `15 min` RRTB + `15 min` post-rollback soak sets `01:30` as the **non-negotiable Hard Stop Gate**—if validation is not green by `01:30`, abort immediately without arguing for "just 10 more minutes"!'
        },
        {
          term: 'Atomic / Timed Rollback Mechanisms (`commit confirmed`, `configure replace`, `archive`)',
          detail: 'Manual `no <line>` undo scripts frequently miss order dependencies or lock out SSH mid-rollback. Use native OS atomic rollbacks: Junos `commit confirmed 10`, IOS-XE `configure terminal revert timer 10` + `configure replace flash:pre-chg.cfg force`, or Arista `configure session` + `rollback clean-config` so unreachable boxes self-heal automatically.'
        },
        {
          term: 'Post-Change Soak Window & Delayed Failure Detection',
          detail: 'Declaring victory 30 seconds after BGP `Established` misses ARP aging (`4h`), DHCP lease renewals, BGP scanner runs (`60s`), NAT session timeouts, and morning traffic ramp! Enforce an explicit **15–30 minute Soak Window** on-bridge monitoring synthetic probes, queue discards, and error logs before closing the change.'
        }
      ],
      architectureDetails: [
        'Why "Just 5 More Minutes of Troubleshooting" Breaches Business SLAs: Under incident stress at `01:40`, confirmation bias convinces engineers they are one command away from fixing a stubborn routing issue. If that command fails at `01:55`, executing rollback takes 15 minutes (`02:10` business impact!) or leaves half-reverted config. Separating the **Implementer** from a **Timekeeper / Change Lead** enforces the Stop Gate objectively.',
        'Order-Independent Rollback Testing: Before opening a maintenance window, verify that `configure replace` (IOS-XE) does NOT fail on interface-shutdown dependencies, AAA locks, or crypto keys (`archive` `path flash:arch` tested via `show archive config differences`). On firewalls (Panorama/FortiManager), keep a pre-change named config revision/snapshot ready for instant revert.',
        'Preconditions & Operational Risk Warning: Never enter a maintenance window on an already-degraded HA pair ("we will upgrade Switch-A while Switch-B has a failed uplink"), never run a change whose rollback requires a device reload without factoring full POST/boot time (`8–12 min` on modular Catalyst/Nexus!) into the RRTB, and never save `running-config` to `startup-config` until the Soak Window finishes completely green.',
        'Deterministic Rollback: Stage `flash:pre-chg-baseline.cfg` on every target device at `T-10 min`, activate automatic revert timers (`configure terminal revert timer 10` / `commit confirmed 10`) before applying risky routing/ACL edits, and if ANY Stop Gate triggers, run `configure replace flash:pre-chg-baseline.cfg force` (or let `commit confirmed` expire cleanly) and re-run the baseline pyATS/synthetic checklist.'
      ],
      cliConfigs: [
        {
          title: 'Zero-Surprise Change Plan & Time-Budgeted Abort Gate Artifact (YAML)',
          platform: 'Enterprise Change Engineering Runbook (YAML)',
          code: `change_id: CHG-2026-1217-CORE-BGP
window_utc: "00:00 - 02:00 (120m total)"
rehearsed_restoration_time_budget_min: 15
post_rollback_verify_soak_min: 15
hard_stop_abort_gate_utc: "01:30" # MANDATORY: abort & execute rollback if NOT green at 01:30!

preconditions_T0:
  - "Out-of-band serial console & Mgmt VRF SSH verified reachable"
  - "Core-A and Core-B both PSU/fan healthy; zero active P1/P2 alarms"
  - "Golden pre-change pyATS snapshot + startup-config archived off-box & on flash:"
  - "Do NOT run 'write memory' until final 20-minute Soak Window completes green!"

execution_checkpoints:
  - t_plus_00: "Freeze non-essential ops; stage flash:pre-chg-baseline.cfg & enable revert timer"
  - t_plus_20: "Apply candidate BGP policy on Core-A; run pyATS + synthetic app probes"
  - t_plus_50: "Execute Core-B wave only after Core-A 100% green"
  - t_plus_90: "HARD STOP GATE (01:30 UTC): If ANY critical probe fails -> STOP troubleshooting, execute rollback!"

soak_window:
  duration_min: 20
  checks: ["BGP pfx_rcvd parity", "zero CRC/queue drop delta", "synthetic TLS/DNS/Voice pass", "write memory"]`
        },
        {
          title: 'Atomic Timed Rollback Commands (Cisco IOS-XE, Juniper Junos, Arista EOS)',
          platform: 'Cisco IOS-XE / Juniper Junos / Arista EOS CLI',
          code: `! === 1. Cisco IOS-XE Timed Configuration Rollback + Clean Replace ===
! Enable archive first (one-time prerequisite):
archive
 path flash:cfg-archive
 maximum 10

! During window: stage baseline & enter timed config session (auto-reverts in 10 min if unconfirmed!)
copy running-config flash:pre-chg-baseline.cfg
configure terminal revert timer 10
 ! ... apply risky BGP / ACL / Mgmt VRF change ...
end
! Check diffs & probes immediately; ONLY if healthy confirm:
configure confirm
! Or execute instant deterministic rollback (zero reload required!):
configure replace flash:pre-chg-baseline.cfg force

# === 2. Juniper Junos Atomic Confirmed Commit ===
# edit
# ... apply routing/firewall changes ...
# commit confirmed 10    (Auto-rolls back in 10 minutes unless 'commit check' / 'commit' is run!)
# commit                 (Confirms only after external probes pass!)

! === 3. Arista EOS Config Session Atomic Abort / Rollback ===
! configure session CHG-8841
! ... stage edits ...
! show session-config diffs
! commit timer 00:10:00  (Or 'abort' before commit; 'configure replace flash:pre-chg.cfg' after!)`
        }
      ],
      expected: 'Simulated evidence (offline runbook model): `configure terminal revert timer 10` on IOS-XE (or `commit confirmed 10` on Junos) automatically restores the exact pre-change running configuration if an ACL/BGP mistake severs SSH management, while `configure replace flash:pre-chg-baseline.cfg force` reverts partial edits deterministically in `< 15 seconds`—well within the `15-minute` RRTB inside the `01:30 UTC` Stop Gate.',
      comparisonTable: {
        title: 'Rollback Mechanisms Across Network Platforms',
        headers: ['Platform', 'Timed Auto-Revert Command', 'Immediate Manual Revert', 'Primary Trap to Avoid'],
        rows: [
          ['Cisco IOS-XE', '`configure terminal revert timer <min>`', '`configure replace flash:pre.cfg force`', 'Forgetting `archive` config prerequisite before entering `revert timer`'],
          ['Juniper Junos', '`commit confirmed <min>`', '`rollback 1` + `commit`', 'Running `commit` prematurely before external service probes finish'],
          ['Arista EOS', '`configure session` + `commit timer`', '`rollback clean-config` / `configure replace`', 'Executing `write memory` before the 20-minute soak window passes'],
          ['Palo Alto PAN-OS', 'Commit validation + Checkpoint snapshot', '`load config version` + `commit`', 'Confusing local candidate `revert` with already-committed active Panorama state']
        ]
      },
      troubleshooting: [
        {
          symptom: 'A scheduled 2-hour maintenance window causes a 4-hour daytime business outage after a BGP route-map issue ran past window close',
          causes: [
            'The change plan lacked a Rehearsed Restoration Time Budget (RRTB) and Hard Stop Gate (`01:30 UTC`), allowing engineers to keep troubleshooting live until `02:05`—leaving zero time to execute and verify rollback.'
          ],
          resolution: [
            'Enforce a non-negotiable Stop Gate (`Window_End - RRTB - Post_Rollback_Soak`) led by a dedicated Timekeeper; stop debugging immediately at the Stop Gate, execute pre-staged `configure replace` / `commit confirmed` rollback, and debug offline post-window.'
          ]
        },
        {
          symptom: 'A firewall/router change appeared 100% healthy at `00:45`, engineers signed off and went to sleep, and P1 outage alerts fired at `01:15`',
          causes: [
            'Team exited immediately after SSH/BGP up without running a 20-minute Soak Window—missing delayed ARP/MAC aging expiry, DHCP renewal timeouts, or idle TCP state-table resets.'
          ],
          resolution: [
            'Mandate a 15–30 minute Soak Window watching live gNMI/Prometheus golden signals and synthetic end-to-end transaction tests before saving `startup-config` and closing the bridge.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'What is a Rehearsed Restoration Time Budget (RRTB), and how do you calculate the Hard Stop Gate for a maintenance window?',
          a: 'RRTB is the empirically measured time required to execute full rollback AND verify service recovery (including switch reload time if firmware rollback needs a reboot). Subtract RRTB plus a post-rollback verification soak (e.g., `15 min + 15 min = 30 min`) from the maintenance end time (`02:00 UTC` -> Hard Stop Gate = `01:30 UTC`). Any un-remediated fault at `01:30` triggers mandatory immediate rollback rather than live guesswork.',
          difficulty: 'Principal'
        },
        {
          q: 'Why is `configure replace flash:pre.cfg force` (or `commit confirmed`) vastly safer than writing manual `no ...` rollback CLI scripts?',
          a: 'Manual `no ...` undo scripts routinely fail mid-execution due to line-ordering dependencies, forgotten implicit sub-commands, or deleted interface policies—leaving the device half-reverted. `configure replace` computes and executes the exact semantic diff back to the pre-change snapshot atomically, while `revert timer` / `commit confirmed` triggers automatically even if SSH is severed.',
          difficulty: 'Principal'
        },
        {
          q: 'Why should an engineer NEVER run `write memory` (`copy running startup`) until AFTER the post-change Soak Window passes?',
          a: 'If a subtle bug locks out SSH/RESTCONF or causes a slow memory/control-plane deadlock 10 minutes into a soak window, an untouched `startup-config` lets on-site hands or smart PDUs power-cycle the box straight back into clean pre-change state. Saving prematurely erases that hardware-level escape hatch.',
          difficulty: 'Senior'
        },
        {
          q: 'Why should a team refuse to start a high-risk maintenance cutover when one node of an HA pair or one PSU is already degraded at `T-0`?',
          a: 'Maintenance windows consume your operational safety margin intentionally. Starting a cutover with `N-1` redundancy already lost means ANY minor transient glitch, reboot, or unexpected cable/optic fault turns into a complete single-point-of-failure outage with zero failover buffer. Fix the degraded precondition first and reschedule.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Author a Time-Budgeted Change Plan & Test Timed Auto-Rollback',
        objectives: [
          'Calculate exact Hard Stop Gates from window length, reload/rollback RRTB, and soak requirements.',
          'Practice `configure terminal revert timer` / `commit confirmed` recovery without manual intervention.'
        ],
        steps: [
          'Given a `90-minute` maintenance window (`23:00–00:30`) for a Catalyst 9500 firmware + BGP cutover where reload takes `10 min` and validation takes `10 min`, compute the exact `hard_stop_abort_gate` (`00:10`).',
          'In a lab router (IOS-XE CSR/Cat8000v or FRR/vJunos), verify `archive` path configuration, intentionally apply an ACL blocking SSH inside `configure terminal revert timer 2`, wait 2 minutes, and confirm automatic SSH restoration.'
        ]
      },
      references: [
        { label: 'Google SRE Book: Release Engineering', url: 'https://sre.google/sre-book/release-engineering/' },
        { label: 'Google SRE Workbook: Canarying & Safe Rollouts', url: 'https://sre.google/workbook/canarying-releases/' }
      ]
    }
  );
})();
