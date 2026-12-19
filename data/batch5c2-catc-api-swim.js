/**
 * Batch 5C.2 Cisco Catalyst Center Expert Engineering — Module 2 (16 Topics: Waves 2 & 3):
 * - Subcategory 4 (catc-rest-intent-apis): 8 topics (Auth/Token/RBAC/TLS, Pagination offset<=500 & Silent Truncation,
 *   Device/Site/Health/Topology/Compliance APIs, Async taskId/Polling/Command Runner, Rate Limiting 429/Backoff/Retries,
 *   API Versioning v1 vs v2 & Schema Validation, SWIM/Template/PnP API Workflows, Offline Mocked Harnesses & Secrets)
 * - Subcategory 5 (catc-swim-campaigns): 8 topics (Golden Image Catalog/PID Matrix/Install vs Bundle, Flash 2.5x & Stack/SVL/ROMMON,
 *   Pre-Checks/Post-Checks & Stop Conditions, Distribution vs Activation over Constrained WAN, 2000-Switch 3-Region Wave Math,
 *   SWIM Failure Taxonomy, Rollback Limitations & Manual IOS-XE/ROMMON Recovery, Change Evidence & Audit Reports)
 */
(() => {
  'use strict';

  const vendors = (window.LEARNING_HUB && window.LEARNING_HUB.vendors) || [];
  const cisco = vendors.find((v) => v.id === 'cisco');

  const ensureCategory = (vendor, catDef) => {
    if (!vendor) return null;
    let cat = vendor.categories.find((c) => c.id === catDef.id);
    if (!cat) {
      cat = { ...catDef, subcategories: [] };
      vendor.categories.push(cat);
    }
    return cat;
  };

  const ensureSubcategory = (vendor, catDef, subDef) => {
    const cat = ensureCategory(vendor, catDef);
    if (!cat) return null;
    let sub = cat.subcategories.find((s) => s.id === subDef.id);
    if (!sub) {
      sub = { ...subDef, topics: [] };
      cat.subcategories.push(sub);
    }
    return sub;
  };

  const addTopic = (vendor, catDef, subDef, topic, hours = 3) => {
    const sub = ensureSubcategory(vendor, catDef, subDef);
    if (!sub) return;
    if (!sub.topics.some((t) => t.id === topic.id)) {
      sub.topics.push(topic);
      if (typeof vendor.estimatedHours === 'number') vendor.estimatedHours += hours;
    }
  };

  const CAT = {
    id: 'catalyst-center-masterclass',
    name: 'Catalyst Center Enterprise Engineering (2.3.7.x / 3.x)',
    icon: '🧭',
    summary: 'Complete Principal-level engineering mastery of Cisco Catalyst Center.'
  };

  const SUB_API = {
    id: 'catc-rest-intent-apis',
    name: 'REST Intent APIs, Async Tasks, Pagination & Testing',
    summary: 'Authentication X-Auth-Token TTL, 1-based offset/limit<=500 pagination, inventory/health/topology/command-runner endpoints, 429 exponential backoff, schema checks, and mocked offline harnesses.'
  };

  const SUB_SWIM = {
    id: 'catc-swim-campaigns',
    name: 'SWIM Lifecycle & 2,000-Switch Global Upgrade Campaigns',
    summary: 'Golden image compliance, flash 2.5x/ROMMON pre-checks, distribution vs activation WAN sizing, 3-region concurrency math, failure modes, manual rollback recovery, and change evidence.'
  };

  const REFS = {
    devnet: 'https://developer.cisco.com/docs/dna-center/',
    plat237: 'https://www.cisco.com/c/en/us/td/docs/cloud-systems-management/network-automation-and-management/Catalyst-Center-Platform-Documentation/2-3-7/user-guide/b-cisco-catalyst-center-platform-ug-2-3-7.html',
    plat33: 'https://www.cisco.com/c/en/us/td/docs/cloud-systems-management/network-automation-and-management/Catalyst-Center-Platform-Documentation/3-3-x/user-guide/cisco-catalyst-center-platform-ug-3-3-x.html',
    ug237: 'https://www.cisco.com/c/en/us/td/docs/cloud-systems-management/network-automation-and-management/catalyst-center/2-3-7/user_guide/b_cisco_catalyst_center_user_guide_237.html',
    invCh11: 'https://www.cisco.com/c/en/us/td/docs/cloud-systems-management/network-automation-and-management/catalyst-center/2-3-7/user_guide/b_cisco_catalyst_center_user_guide_237/b_cisco_dna_center_ug_2_3_7_chapter_011.html',
    ug32: 'https://www.cisco.com/c/en/us/td/docs/cloud-systems-management/network-automation-and-management/catalyst-center/3-2-x/user-guide/cisco-catalyst-center-user-guide-3-2-x.html',
    admin237: 'https://www.cisco.com/c/en/us/td/docs/cloud-systems-management/network-automation-and-management/catalyst-center/2-3-7/admin_guide/b_cisco_catalyst_center_admin_guide_237.html',
    matrix: 'https://www.cisco.com/c/dam/en/us/td/docs/Website/enterprise/catalyst_center_compatibility_matrix/index.html',
    mfgProf: 'https://www.cisco.com/c/en/us/td/docs/cloud-systems-management/network-automation-and-management/catalyst-center/cisco-validated-solution-profiles/validated-profile-mfg-nonfabric.html',
    iosxeUp: 'https://www.cisco.com/c/en/us/support/docs/switches/catalyst-9300-series-switches/216231-upgrade-guide-for-cisco-catalyst-9000-sw.html'
  };

  // =========================================================================
  // SUBCATEGORY 4: REST INTENT APIS, ASYNC TASKS & TESTING (8 Topics)
  // =========================================================================

  addTopic(cisco, CAT, SUB_API, {
    id: 'catc-api-auth-token-tls-rbac',
    title: 'Catalyst Center REST Fundamentals: Intent vs Integration Namespaces, X-Auth-Token TTL & Strict TLS',
    level: 'Senior',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-18',
    designBrief: 'Authenticate securely against Catalyst Center 2.3.7.x / 3.x REST gateways via `/dna/system/api/v1/auth/token`, refresh 3600s JWT tokens proactively, enforce Corp CA TLS validation, and isolate read/write RBAC namespaces.',
    tags: ['REST API', 'X-Auth-Token', 'TLS', 'RBAC', 'Intent API', 'Integration API'],
    overview: 'Catalyst Center exposes northbound APIs through Kong API Gateway across two primary functional groups: **Intent APIs** (`/dna/intent/api/v1|v2/*` for inventory, sites, health, SWIM, templates, topology, command-runner) and **Integration / Event APIs** (ITSM, webhooks, Event Subscriptions, bundle integrations). Every script starts with `POST /dna/system/api/v1/auth/token` using HTTP Basic auth to receive a `3600s` (1-hour) JWT passed in `X-Auth-Token`. Disabling TLS certificate checks (`verify=False`) or ignoring mid-run 401 token expiry causes chronic production outages.',
    keyConcepts: [
      { term: 'Intent APIs vs Integration / System APIs', detail: '`/dna/system/api/v1/auth/token` issues auth tokens. `/dna/intent/api/...` queries and orchestrates network state. Platform Integration/Events APIs bridge external systems (ServiceNow CMDB/Incidents, Splunk, webhooks) and require Platform bundle licensing/activation.' },
      { term: '1-Hour (3600s) `X-Auth-Token` Lifecycle', detail: 'Long-running 4,000-device inventory collectors, SWIM orchestrators, or multi-page health audits that cache one startup token without tracking wall-clock elapsed time (`> 50 min`) or intercepting HTTP `401` crash mid-run!' },
      { term: 'Strict TLS Verification (Never Normalize `verify=False`)', detail: 'Replace the factory self-signed appliance cert with an Enterprise CA-signed cert covering VIP IP + FQDN in SAN, then validate explicitly (`verify=os.environ["CATC_CA_BUNDLE"]`) inside all production `requests` / `httpx` clients.' }
    ],
    architectureDetails: [
      'Client authentication pattern: Build one shared `CatClient` session helper holding `token_acquired_monotonic`, refreshing automatically at `>= 3000s` OR seamlessly once on HTTP `401`, capping consecutive 401 refreshes (`max=1`) so bad credentials never lock out an AD service account!',
      'HTTP methods contract: `GET` queries state, `POST` triggers asynchronous tasks (`202` + `taskId`) or creates resources, `PUT` mutates configurations, `DELETE` decommissions resources—never log `Authorization: Basic` or `X-Auth-Token` headers into console/SIEM logs!',
      'Precondition & Risk Warning: Using `verify=False` + `urllib3.disable_warnings()` in automation pipelines exposes REST credentials and JWT bearer tokens to on-path interception on corporate management VLANs.',
      'Deterministic Rollback: Rotate compromised API tokens/service passwords in Enterprise Vault & Catalyst Center RBAC immediately; re-enable strict CA bundle validation in CI/CD linter before deploying scripts.'
    ],
    cliConfigs: [
      {
        title: 'Production Python Token Manager w/ CA Verification & Proactive 50-Min Refresh',
        platform: 'Python 3.11+ (Simulated Offline-Safe Auth Pattern)',
        code: `import os
import time
import requests

class CatCenterClient:
    def __init__(self, base_url: str, ca_bundle: str):
        self.base_url = base_url.rstrip("/")
        self.session = requests.Session()
        self.session.verify = ca_bundle  # Strictly validate Enterprise CA chain!
        self._token = None
        self._issued_at = 0.0

    def authenticate(self) -> None:
        resp = self.session.post(
            f"{self.base_url}/dna/system/api/v1/auth/token",
            auth=(os.environ["CATC_USER"], os.environ["CATC_PASSWORD"]),
            timeout=15,
        )
        resp.raise_for_status()
        self._token = resp.json()["Token"]
        self._issued_at = time.monotonic()

    def headers(self) -> dict[str, str]:
        if not self._token or (time.monotonic() - self._issued_at) > 3000:
            self.authenticate()
        return {"X-Auth-Token": self._token, "Accept": "application/json"}`
      },
      {
        title: 'Authenticated curl Health & Token Check (Explicit CA Trust)',
        platform: 'curl 8+ / Linux Bastion OpenSSL (Simulated)',
        code: `export TOKEN=$(curl -sS --cacert /etc/ssl/certs/corp-ca.pem -X POST \\
  https://catcenter.corp.example/dna/system/api/v1/auth/token \\
  -u "\${CATC_USER}:\${CATC_PASSWORD}" | python3 -c "import sys,json;print(json.load(sys.stdin)['Token'])")

curl -sS --cacert /etc/ssl/certs/corp-ca.pem \\
  -H "X-Auth-Token: \${TOKEN}" -H "Accept: application/json" \\
  "https://catcenter.corp.example/dna/intent/api/v1/network-device/count"`
      }
    ],
    expected: 'Simulated evidence: Strict CA-verified `POST /dna/system/api/v1/auth/token` fetches a `3600s` JWT passed in `X-Auth-Token`, proactively refreshed at `<=50 min` alongside Observer vs Admin RBAC isolation.',
    comparisonTable: {
      title: 'Catalyst Center API HTTP Status Codes & Auth/RBAC Handling',
      headers: ['HTTP Code', 'Meaning in Catalyst Center', 'Correct Client Response'],
      rows: [
        ['`200 OK`', 'Synchronous query/task read succeeded', 'Parse `response` payload + check `isError` on `/task` endpoints'],
        ['`202 Accepted`', 'Asynchronous operation accepted (`POST`)', 'Extract `response.taskId` and poll `/dna/intent/api/v1/task/{taskId}`'],
        ['`401 Unauthorized`', '`X-Auth-Token` expired (3600s) or wrong credentials', 'Refresh token ONCE; abort & alert on repeated 401 to avoid AD lockout'],
        ['`403 Forbidden`', 'RBAC user lacks write/CLI role (`Observer` calling `POST`)', 'Never retry; verify RBAC privilege scope vs intent']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Long-running firmware audit script succeeds for first 58 minutes, then crashes with HTTP `401 Unauthorized` at switch #3,400',
        causes: ['Catalyst Center JWT tokens expire after 1 hour (`3600s`); script fetched a single token at startup and never refreshed proactively or handled 401 replay.'],
        resolution: ['Track `time.monotonic() - issued_at > 3000` (50-min refresh threshold) AND add a single bounded `401 -> re-auth -> retry` interceptor in your HTTP wrapper.']
      },
      {
        symptom: 'Automated script runs trigger Active Directory account lockouts for `api-cmdb-ro` during password rotation',
        causes: ['Tight infinite retry loop retried `POST /auth/token` hundreds of times in seconds with stale credentials on HTTP `401`.'],
        resolution: ['Treat `401` on `/auth/token` itself as fatal immediate stop (zero automated retries on Basic credential failure!).']
      }
    ],
    interviewQA: [
      { q: 'How long is a Catalyst Center `X-Auth-Token` valid, and how should a Python automation tool handle token expiration cleanly?', a: 'B1-B2: It lasts one hour, so refresh it before expiry or on 401. Senior Detail: `POST /dna/system/api/v1/auth/token` issues a JWT valid for 3,600 seconds. Long-running collectors should proactively refresh after ~50 minutes (3,000s) using monotonic clocks and permit at most ONE reactive refresh on HTTP 401 on intent calls—never looping retries on `/auth/token` itself so you do not lock out AD service accounts.', difficulty: 'Senior' },
      { q: 'Why do production engineering teams forbid `verify=False` and `disable_warnings()` in Catalyst Center Python integrations?', a: 'Disabling TLS verification allows silent Man-in-the-Middle interception of Basic credentials and 1-hour `Network-Admin` bearer tokens; always sign the controller VIP/FQDN with Enterprise PKI and verify via CA bundle.', difficulty: 'Senior' },
      { q: 'What is the difference between Catalyst Center Intent APIs and Integration APIs?', a: 'Intent APIs (`/dna/intent/api/*`) handle CRUD and operational orchestration across inventory, sites, health, SWIM, and templates, whereas Integration APIs/webhooks connect external ITSM (ServiceNow), ticketing, and event sinks.', difficulty: 'Senior' },
      { q: 'If an automated script receives HTTP `403 Forbidden` on `POST /cli/read-request`, why shouldn’t it retry with exponential backoff?', a: 'HTTP 403 indicates an explicit RBAC policy denial (e.g., an `Observer` read-only token calling a `POST` poller endpoint), which will never succeed on retry; log the authorization defect and fail fast.', difficulty: 'Senior' }
    ],
    labExercise: {
      title: 'Lab: Test Auth Token Lifecycle & RBAC Errors in Interactive API Playground',
      objectives: ['Browser open to `#/academy/catalyst-center` Intent API Playground tab'],
      steps: [
        'Select `POST /dna/system/api/v1/auth/token` with scenario `200 OK` and inspect JWT payload structure.',
        'Switch scenario to `401 Unauthorized (Expired Token)` and `403 Forbidden (RBAC)` to compare HTTP status & corrective rules.',
        'Inspect the generated Python snippet verifying `os.environ` secrets and `verify=CA_BUNDLE`.'
      ]
    },
    references: [
      { label: 'DevNet Cisco Catalyst Center REST API Documentation', url: REFS.devnet },
      { label: 'Cisco Catalyst Center Platform User Guide, Release 2.3.7.x', url: REFS.plat237 }
    ]
  });

  addTopic(cisco, CAT, SUB_API, {
    id: 'catc-api-pagination-offset-count-truncation',
    title: 'API Pagination Mastery: 1-Based `offset`, `limit <= 500` Cap, `/count` Reconciliation & Silent Truncation',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-18',
    designBrief: 'Eliminate silent 500-device inventory truncation by mastering Catalyst Center 1-based `offset=1`, hard `limit<=500` bounds, `/network-device/count` parity verification, and sorted deterministic paging.',
    tags: ['Pagination', 'offset', 'limit 500', 'Silent Truncation', 'network-device/count'],
    overview: 'By far the #1 production bug in Catalyst Center automation scripts across 2,000+ device fleets: calling `GET /dna/intent/api/v1/network-device` **without explicit pagination loops**! Catalyst Center caps responses at **500 records per request** (`limit <= 500`, default varies by endpoint/version) and uses **1-based `offset`** indexing (`offset=1`, then `501`, `1001`, ...). Worse, dynamic mid-collection device additions or skipped `offset` math can drop devices silently unless reconciled directly against `/dna/intent/api/v1/network-device/count`!',
    keyConcepts: [
      { term: '1-Based `offset` Indexing (`offset=1` vs Zero-Based Trap)', detail: 'Unlike Python lists or many REST APIs starting at `offset=0`, Catalyst Center Intent APIs start at **`offset=1`**. Passing `offset=0` triggers HTTP 400 or misaligned window boundaries; subsequent pages advance by `offset += limit` (`1 -> 501 -> 1001`).' },
      { term: 'Maximum `limit=500` Ceiling & Timeout Trade-off', detail: 'Requesting `limit=1000` fails or caps at `500`. Under heavy appliance load or slow WAN telemetry, querying huge JSON device blobs with `limit=500` can hit 60s Kong timeouts—dropping to `limit=100` or `250` improves resilience cleanly.' },
      { term: 'Authoritative `/count` Loop Reconciliation', detail: 'Query `GET /dna/intent/api/v1/network-device/count` BEFORE and/or AFTER your pagination loop: if `len(collected_ids) < authoritative_count`, alert or fail the pipeline (`TRUNCATED_INVENTORY`) instead of syncing partial data to NetBox/ServiceNow!' }
    ],
    architectureDetails: [
      'Deterministic ordering & deduplication: Store fetched devices in a dictionary keyed by UUID `d["id"]` (`seen_by_uuid[d["id"]] = d`) and supply explicit sort order (`sortBy=hostname&order=asc` where supported) so an inventory change between page 2 and page 3 never duplicates one switch while skipping another!',
      'Loop termination invariant: Break cleanly when `len(page) == 0` OR `len(page) < limit`, then explicitly verify `len(collected) >= expected_count` (or warn on minor delta if discovery ran concurrently).',
      'Precondition & Risk Warning: Never push deletion diffs into NetBox/ITSM ("remove any switch missing from latest API run") if pagination omitted pages or failed with HTTP 504 on page 6—silent partial results trigger catastrophic false decommissioning!',
      'Deterministic Rollback: Wrap CMDB/NetBox sync consumers behind an explicit completeness assertion (`len(collected) >= 0.99 * count_endpoint` AND `0` HTTP page errors) before computing delete/archive operations.'
    ],
    cliConfigs: [
      {
        title: 'Safe Paginated Catalyst Center Collector w/ `/count` Verification (Python 3.11+)',
        platform: 'Python 3.11+ Stdlib / Requests Pattern',
        code: `def fetch_all_devices(client, limit: int = 250) -> list[dict]:
    if not (1 <= limit <= 500):
        raise ValueError("Catalyst Center Intent API requires 1 <= limit <= 500")
    cnt_resp = client.get("/dna/intent/api/v1/network-device/count")
    expected_total = cnt_resp["response"]

    by_id = {}
    offset = 1  # Strictly 1-based indexing!
    while True:
        page = client.get(
            "/dna/intent/api/v1/network-device",
            params={"offset": offset, "limit": limit},
        ).get("response", [])
        if not page:
            break
        for dev in page:
            by_id[dev["id"]] = dev
        if len(page) < limit:
            break
        offset += limit

    if len(by_id) != expected_total:
        raise RuntimeError(f"Incomplete inventory export: collected={len(by_id)} vs count={expected_total}")
    return list(by_id.values())`
      },
      {
        title: '1-Based Pagination Window Test Sequence (Simulated)',
        platform: 'Cisco Catalyst Center 2.3.7.x / 3.x API Playground (catc-tools)',
        code: `# For 4,000 logical devices with limit=500 -> 8 sequential calls:
#   Page 1: GET /dna/intent/api/v1/network-device?offset=1&limit=500     -> 500 items
#   Page 2: GET /dna/intent/api/v1/network-device?offset=501&limit=500   -> 500 items
#   ...
#   Page 8: GET /dna/intent/api/v1/network-device?offset=3501&limit=500  -> 500 items
#   Page 9: GET /dna/intent/api/v1/network-device?offset=4001&limit=500  -> [] (Clean EOF)`
      }
    ],
    expected: 'Simulated evidence: 1-based paging loop (`offset=1`, `limit=500`) stops cleanly only after reconciling total deduplicated UUID count `len(devices) === GET /network-device/count` (`4,000 == 4,000`), catching silent truncation.',
    comparisonTable: {
      title: 'Common Catalyst Center Pagination Bugs & Remediation',
      headers: ['Bug Pattern', 'Observed Production Impact', 'Deterministic Fix'],
      rows: [
        ['No `offset`/`limit` loop', 'Script fetches <=500 switches and silently ignores remaining 3,500 devices', 'Loop `offset = 1`, increment `offset += limit` until empty / short page'],
        ['Using `offset=0` (zero-based)', 'HTTP 400 Bad Request or off-by-one record overlap between page 1 and 2', 'Initialize `offset = 1` strictly per DevNet spec'],
        ['Requesting `limit=5000`', 'HTTP 400 error or controller silently caps at `500`, cutting loop prematurely', 'Clamp `limit <= 500` (`100–250` optimal for busy appliances)'],
        ['No `/count` reconciliation', 'Timeout on Page 4 treated as complete list; CMDB deletes 2,500 switches!', 'Assert collected UUID count against `/network-device/count` before downstream sync']
      ]
    },
    troubleshooting: [
      {
        symptom: 'CMDB sync script shows 500 devices consistently while Catalyst Center GUI shows 4,000 total switches and APs',
        causes: ['Script executed single unpaginated `GET /dna/intent/api/v1/network-device` hitting the default max page size without incrementing `offset`.'],
        resolution: ['Implement 1-based `offset += limit` (`limit <= 500`) loop reconciled directly against `/network-device/count`.']
      },
      {
        symptom: 'Collected device list has 3,998 unique IDs even though `count=4000` and zero HTTP errors occurred',
        causes: ['An active discovery job inserted/reordered rows mid-pagination without stable sorting (`sortBy`), causing two items to shift across a page boundary.'],
        resolution: ['Pass explicit deterministic sort parameters where supported AND deduplicate by UUID `id` (`by_id`), re-running or flagging minor delta for retry.']
      }
    ],
    interviewQA: [
      { q: 'How would you detect that a REST API export from Catalyst Center silently dropped 1,500 switches out of 2,000?', a: 'B1-B2: Compare how many devices you actually downloaded against the separate `/count` endpoint. Senior Detail: Always query `GET /dna/intent/api/v1/network-device/count` alongside paginated fetches (`offset=1, limit<=500`), deduplicate by unique device UUID, and verify collected length matches authoritative count—failing loudly (`exit 2`) before CMDB reconciliation if fewer records arrive.', difficulty: 'Principal' },
      { q: 'What happens if a Python script copies standard zero-based pagination (`offset=0`, `offset+=500`) to Catalyst Center Intent APIs?', a: 'Catalyst Center uses 1-based `offset` (`offset=1` -> `501` -> `1001`). Sending `offset=0` triggers HTTP 400 validation errors or misaligned page frames.', difficulty: 'Senior' },
      { q: 'Why might an engineer intentionally lower `limit` from `500` to `200` on large loaded clusters even though `500` is supported?', a: 'Large multi-member switch records serialize verbose software/role/metadata fields; reducing `limit` to `100–250` shrinks payload latency per HTTP request and avoids HTTP `504 Gateway Timeout` on loaded Maglev pods.', difficulty: 'Senior' },
      { q: 'Why is using `len(response) < limit` alone insufficient if the exact fleet count happens to be `2,000` and `limit=500`?', a: 'When `2000 % 500 == 0`, Page 4 (`offset=1501..2000`) still returns full 500 items, requiring a 5th call returning `[]`—AND if Page 4 threw a handled exception or network drop, comparing against `/network-device/count` catches the missing tail immediately.', difficulty: 'Principal' }
    ],
    labExercise: {
      title: 'Lab: Trigger & Debug `partial-response` & Invalid Pagination in API Playground',
      objectives: ['`#/academy/catalyst-center` Intent API Playground'],
      steps: [
        'Run `GET /dna/intent/api/v1/network-device` with `offset=0` and verify HTTP `400` validation rejection.',
        'Run scenario `partial-response` with `limit=500` and observe how `/count=4000` reveals `3,500` omitted devices.',
        'Test `GET /dna/intent/api/v1/network-device/count` and verify exact `4000` total count.'
      ]
    },
    references: [
      { label: 'DevNet Cisco Catalyst Center REST API Documentation', url: REFS.devnet },
      { label: 'Cisco Catalyst Center Platform User Guide, Release 3.3.x', url: REFS.plat33 }
    ]
  });

  addTopic(cisco, CAT, SUB_API, {
    id: 'catc-api-core-endpoints-inventory-sites-health',
    title: 'Core Intent Endpoints Reference: Devices, Physical Inventory, Sites, Health, Topology & Config Archives',
    level: 'Senior',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-18',
    designBrief: 'Map exact documented Intent API endpoints (`2.3.7.x / 3.1.x`) for network devices, interfaces, sites/membership, device/client health, issues, topology, and configuration archives without guessing schemas.',
    tags: ['API Endpoints', 'network-device', 'site', 'device-health', 'topology', 'compliance'],
    overview: 'Precision matters: API endpoints must NEVER be guessed (`networkDevices/count` vs verified `network-device/count`, `/v1/site` vs `/v2/site`). Every automation engineer working on Catalyst Center 2.3.7.x / 3.1.x relies on a core vocabulary spanning **Inventory** (`/network-device`, `/interface`, `/physical-component`), **Hierarchy** (`/site`, `/membership`), **Assurance** (`/device-health`, `/client-health`, `/issues`, `/events`), **Topology** (`/topology/physical-topology`), and **Compliance / Archives** (`/compliance`, `/network-device-archive/cleartext`). Always validate query/version applicability against your cluster’s built-in DevNet Swagger/Platform catalog (`Platform > Developer Toolkit > APIs`).',
    keyConcepts: [
      { term: 'Inventory & Interface / Physical Detail Endpoints', detail: 'List devices: `GET /dna/intent/api/v1/network-device` (`count`: `.../network-device/count`, single device by ID: `.../network-device/{id}`, by IP: `.../network-device/ip-address/{ipAddress}`). Interfaces: `GET /dna/intent/api/v1/interface/network-device/{deviceId}`. Hardware components: `.../network-device/{id}/physical-component`.' },
      { term: 'Hierarchy, Membership & Topology Endpoints', detail: 'Sites: `GET|POST /dna/intent/api/v1/site` (and `/v2/site` for expanded filter support across newer releases). Site membership devices: `GET /dna/intent/api/v1/membership/{siteId}`. Physical Topology graph: `GET /dna/intent/api/v1/topology/physical-topology` (`topologyType=physical` nodes & links).' },
      { term: 'Assurance, Compliance & Config Archive Endpoints', detail: 'Health: `GET /dna/intent/api/v1/device-health`, `.../client-health`, issues `GET /dna/intent/api/v1/issues`. Config archives / compliance detail: Platform API catalog exposes compliance & config archive endpoints (note: verify `/network-device-config` / compliance detail paths directly inside your cluster Release API Docs since schema paths vary across `2.3.x` -> `3.x`!).' }
    ],
    architectureDetails: [
      'Version check workflow: Catalyst Center embeds the exact interactive OpenAPI/Swagger specification for its running build right inside **`Platform > Developer Toolkit > APIs`**. Always cross-check optional query parameters (`siteId`, `deviceRole`, `time`) there before committing scripts across cluster upgrades.',
      'Filtering vs Full Fetch trade-off: Passing `family=Switches and Hubs` or `platformId=C9300-48UXM` filters cleanly server-side on `/network-device`, cutting payload size by 50–80% when you do not need Wireless AP records.',
      'Precondition & Risk Warning: Reading clear-text configuration archives via API (`/network-device-config` or archive endpoints) exposes SNMP strings/PSK blocks if saved insecurely on disk—apply strict encryption/masking and temporary file cleanup!',
      'Deterministic Rollback: Freeze verified OpenAPI schemas in Git alongside automated contract tests checking expected JSON keys (`response[].id`, `managementIpAddress`, `collectionStatus`) before deploying script changes.'
    ],
    cliConfigs: [
      {
        title: 'Documented Core Catalyst Center Intent API Reference Map (2.3.7.x / 3.1.x)',
        platform: 'Cisco Catalyst Center 2.3.7.x / 3.x DevNet REST API v1/v2',
        code: `# === Inventory & Hardware ===
GET  /dna/intent/api/v1/network-device                        # Paginated devices (offset, limit, family, platformId)
GET  /dna/intent/api/v1/network-device/count                  # Total count (pagination verification)
GET  /dna/intent/api/v1/network-device/{id}                   # Single device by UUID
GET  /dna/intent/api/v1/network-device/ip-address/{ipAddress} # Lookup by management IP
GET  /dna/intent/api/v1/interface/network-device/{deviceId}   # Ports & status on switch

# === Hierarchy & Topology ===
GET  /dna/intent/api/v1/site                                  # Global / Area / Building / Floor hierarchy
GET  /dna/intent/api/v1/site/count                            # Site count
GET  /dna/intent/api/v1/membership/{siteId}                   # Devices assigned to a specific site
GET  /dna/intent/api/v1/topology/physical-topology            # CDP/LLDP nodes & physical links JSON

# === Assurance & Ops ===
GET  /dna/intent/api/v1/device-health                         # Device health score metrics
GET  /dna/intent/api/v1/client-health                         # Wired/Wireless client health score summary
GET  /dna/intent/api/v1/issues                                # Correlated Assurance issues (issueId, severity)
GET  /dna/intent/api/v1/task/{taskId}                         # Async job progress & fileId pointer`
      },
      {
        title: 'Querying Topology & Device Health Selectively (Python Mocked Filter Example)',
        platform: 'Python 3.11+ DevNet Pattern',
        code: `# Fetch switches only (skips 2,000 AP payloads when auditing switching fleet)
params = {"family": "Switches and Hubs", "offset": 1, "limit": 250}
# Fetch degraded Assurance devices cleanly (health <= 7 / query params per Platform catalog)
health_params = {"scoreType": "HEALTH", "limit": 100, "offset": 1}
print("Switch filter:", params, "| Health filter:", health_params)`
      }
    ],
    expected: 'Simulated evidence: Selective filtered queries against `/network-device`, `/site`, `/device-health`, `/physical-topology`, and `/compliance` extract compact telemetry payloads without oversized full-dump loops.',
    comparisonTable: {
      title: 'Endpoint Selection Guide by Operational Objective',
      headers: ['Engineering Question', 'Best API Endpoint', 'Key Response Fields to Inspect'],
      rows: [
        ['How many devices exist in total?', '`GET .../network-device/count`', '`response` integer (authoritative total)'],
        ['Which switches failed collection?', '`GET .../network-device`', '`reachabilityStatus`, `collectionStatus`, `lastUpdated`'],
        ['Which site hosts switch UUID X?', '`GET .../site` + `.../membership/{siteId}`', '`siteHierarchy`, `siteId`, `device[]`'],
        ['Which ports have speed/duplex drops?', '`GET .../interface/network-device/{id}`', '`portName`, `status`, `speed`, `interfaceType`'],
        ['Why did a site score drop to 5/10?', '`GET .../issues` + `.../device-health`', '`name`, `severity`, `priority`, `issueOccurrences`']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Script returns HTTP `404 Not Found` calling `.../networkDevices/count` or `/v1/network-device/vlan/{id}`',
        causes: ['Engineer copied an unverified camelCase path (`networkDevices/count`) or mismatched endpoint release path from a generic blog instead of DevNet OpenAPI docs.'],
        resolution: ['Verify exact path inside **Catalyst Center > Platform > Developer Toolkit > APIs** (`/dna/intent/api/v1/network-device/count`).']
      },
      {
        symptom: 'Calling `GET /dna/intent/api/v1/client-health` returns null metrics for yesterday’s timestamp window',
        causes: ['Query epoch timestamps supplied in **seconds** instead of **milliseconds** (`int(time.time() * 1000)` required by Catalyst Center Assurance APIs!).'],
        resolution: ['Convert Unix epoch startTime/endTime strictly to 13-digit **milliseconds** (`* 1000`).']
      }
    ],
    interviewQA: [
      { q: 'Why do Assurance time-range queries (`startTime`, `endTime`) return empty data when standard Unix Python `time.time()` integers are passed directly?', a: 'B1-B2: Catalyst Center expects timestamps in milliseconds, not seconds. Senior Detail: `time.time()` returns ~10-digit epoch seconds (putting a date in 1970 from a millisecond parser’s view!). Catalyst Center Intent/Assurance APIs require 13-digit Unix epoch **milliseconds** (`int(ts * 1000)`).', difficulty: 'Senior' },
      { q: 'How do you avoid hardcoding outdated endpoint paths across Catalyst Center 2.3.7.x -> 3.1.x -> 3.2.x upgrades?', a: 'Inspect the controller’s built-in **Platform > Developer Toolkit > APIs** interactive catalog and Release Deprecation notes for each target version, and maintain schema contract tests against `/v1` vs `/v2` site/inventory payloads.', difficulty: 'Senior' },
      { q: 'Why should an audit script filter `family="Switches and Hubs"` server-side before paginating if only evaluating switches?', a: 'Filtering server-side removes 2,000+ Wireless AP JSON objects from pagination, halving API call count, Kong load, and memory consumption.', difficulty: 'Senior' },
      { q: 'Where do you inspect live Catalyst Center neighbor relationships via API instead of scraping CDP CLI output one switch at a time?', a: 'Query `GET /dna/intent/api/v1/topology/physical-topology` (and layer-2/3 topology endpoints) to inspect controller-correlated CDP/LLDP `nodes` and `links` JSON centrally.', difficulty: 'Senior' }
    ],
    labExercise: {
      title: 'Lab: Correlate `/network-device/count`, `/site` & `/device-health` in Playground',
      objectives: ['`#/academy/catalyst-center` API Playground'],
      steps: [
        'Run `network-device-count`, `site-list`, and `device-health` inside the Playground.',
        'Trigger `404 unsupported-endpoint` to verify explicit failure handling on malformed API paths.',
        'Map which response JSON keys connect a switch UUID to its site and current health score.'
      ]
    },
    references: [
      { label: 'DevNet Cisco Catalyst Center REST API Documentation', url: REFS.devnet },
      { label: 'Cisco Catalyst Center Platform User Guide, Release 2.3.7.x', url: REFS.plat237 }
    ]
  });

  addTopic(cisco, CAT, SUB_API, {
    id: 'catc-api-async-tasks-polling-command-runner',
    title: 'Asynchronous Operations, Task IDs, `/task/{taskId}` Polling & Command Runner `/file/{fileId}` Workflows',
    level: 'Principal',
    studyTime: '3 hrs',
    reviewDate: '2026-12-18',
    designBrief: 'Build deterministic async state-machine polling for Command Runner, SWIM, PnP, and Template pushes—chaining `202 taskId` -> `GET /task/{taskId}` -> `isError` audit -> `GET /file/{fileId}` output retrieval.',
    tags: ['Async Tasks', 'taskId', 'Command Runner', 'fileId', 'Polling', 'isError'],
    overview: 'Every mutating or heavy action in Catalyst Center (**Command Runner** `POST .../cli/read-request`, SWIM distribution/activation, template deployments, site assignments) executes **asynchronously**. Catalyst Center immediately responds with **HTTP `202 Accepted` + `taskId`**—NOT the CLI text or firmware success result! Production bugs arise when scripts stop after seeing HTTP 202, misinterpret HTTP `200` on `/task/{taskId}` as success while **`isError === true`**, or forget bounded polling timeouts.',
    keyConcepts: [
      { term: 'Three-Stage Command Runner Pipeline (`POST` -> `Task Poll` -> `File Download`)', detail: 'Stage 1: `POST /dna/intent/api/v1/network-device-poller/cli/read-request` (`commands`, `deviceUuids`) -> receives `taskId`. Stage 2: Poll `GET /dna/intent/api/v1/task/{taskId}` until `endTime` exists (`!isError`), parsing embedded JSON in `progress` to extract `fileId`. Stage 3: `GET /dna/intent/api/v1/file/{fileId}` returns array of CLI command outputs per switch UUID!' },
      { term: '`isError: true` Inside HTTP `200 OK` Task Responses', detail: 'Polling `/dna/intent/api/v1/task/{taskId}` almost ALWAYS returns HTTP `200 OK` even when the underlying SSH command or SWIM action failed! Automation MUST inspect `response.isError === true` and `response.failureReason` / `progress` explicitly.' },
      { term: 'Command Runner Security & Read-Only Scope Boundary', detail: 'Command Runner intentionally blocks configuration (`conf t`) and destructive (`reload`/`write erase`) keywords server-side—use Template Programmer or controlled CLI workflows for edits, while Command Runner executes safe read-only `show` triage cleanly.' }
    ],
    architectureDetails: [
      'Parsing `task.response.progress`: In Command Runner, Catalyst Center packs `{"fileId":"..."}` as a **JSON-encoded string inside `response.progress`** on completion (rather than a direct nested object)! Always handle `json.loads(progress)` safely inside `try/except` in case `progress` holds a plain human text message while still running or on failure.',
      'Bounded deadline polling: Never write `while not endTime:` without a hard deadline (`max_wait_sec = 120` for Command Runner, `1800` for SWIM distribution) and polite sleep backoff (`2s -> 4s -> 8s` capped at `15s`) so tasks never hang cron queues indefinitely.',
      'Precondition & Risk Warning: Firing simultaneous `Command Runner` requests across `2,000` device UUIDs inside one single batch saturates switch VTY pools and controller worker threads; chunk Command Runner requests to `50–100` switches per batch cleanly!',
      'Deterministic Rollback: Read-only Command Runner introduces zero config mutation; if a chunk task times out or hits `isError=true`, log the failed `taskId` + `deviceUuids`, skip downstream analysis for those UUIDs, and isolate per-switch SSH/ACL causes.'
    ],
    cliConfigs: [
      {
        title: 'Python Complete 3-Stage Command Runner Async Engine (Simulated Offline Pattern)',
        platform: 'Python 3.11+ Stdlib Async Task Poller',
        code: `import json
import time

def run_command_runner_poll(client, device_uuids: list[str], commands: list[str], timeout_sec: int = 120):
    submit = client.post(
        "/dna/intent/api/v1/network-device-poller/cli/read-request",
        json={"commands": commands, "deviceUuids": device_uuids, "timeout": 30},
    )
    task_id = submit["response"]["taskId"]
    deadline = time.monotonic() + timeout_sec
    delay = 2.0

    while time.monotonic() < deadline:
        task = client.get(f"/dna/intent/api/v1/task/{task_id}")["response"]
        if task.get("isError"):
            raise RuntimeError(f"Task {task_id} failed: {task.get('failureReason') or task.get('progress')}")
        if task.get("endTime"):
            meta = json.loads(task["progress"])  # Command Runner nests fileId JSON string!
            file_id = meta["fileId"]
            return client.get(f"/dna/intent/api/v1/file/{file_id}")
        time.sleep(delay)
        delay = min(10.0, delay * 1.5)
    raise TimeoutError(f"Command Runner task {task_id} exceeded {timeout_sec}s")`
      },
      {
        title: 'Task Polling Response Anatomy (`progress` String vs `isError: true`)',
        platform: 'Cisco Catalyst Center 2.3.7.x / 3.x Task API v1 JSON',
        code: `// Completed Command Runner task (HTTP 200)
{
  "response": {
    "id": "7f2e91a0-5b3c-4d22-91ab-9c88102f0042",
    "isError": false,
    "progress": "{\\"fileId\\":\\"e9b412c0-78aa-44c1-b811-11092a341200\\"}",
    "endTime": 1797601255000
  }
}`
      }
    ],
    expected: 'Simulated evidence: `POST` Command Runner returns `HTTP 202 + taskId`, task polling catches `HTTP 200` with `isError: true` cleanly, and final file download parses CLI JSON output per switch UUID.',
    comparisonTable: {
      title: 'Async Task States & Decision Outcomes',
      headers: ['Task Response Shape', 'HTTP Status', 'Automation Action'],
      rows: [
        ['Initial `POST` accepted', '`202 Accepted`', 'Capture `response.taskId` and enter bounded poll loop'],
        ['`endTime` absent & `isError: false`', '`200 OK`', 'Task still running; sleep with capped backoff and re-poll'],
        ['`isError: true`', '`200 OK`', '**FAIL IMMEDIATELY**: Log `failureReason`/`progress`; never trust HTTP 200'],
        ['`endTime` present & `isError: false`', '`200 OK`', 'Parse `fileId` / `data` / `additionalStatusURL` cleanly and download result']
      ]
    },
    troubleshooting: [
      {
        symptom: 'SWIM orchestration pipeline logs "SUCCESS" for all switches immediately after POST, yet zero images moved onto switch flash',
        causes: ['Script checked `if resp.status_code in (200, 202): return True` without polling `/dna/intent/api/v1/task/{taskId}` to discover underlying validation/transfer failure!'],
        resolution: ['Implement strict `/task/{taskId}` loop checking BOTH `endTime` existence and `isError === false` before marking any async workflow complete.']
      },
      {
        symptom: 'Command Runner script throws `JSONDecodeError` whenever a task fails or finishes prematurely',
        causes: ['Script unconditionally called `json.loads(task["progress"])` when `progress` contained a plain human error string instead of `{"fileId": "..."}`.'],
        resolution: ['Check `if task.get("isError")` BEFORE attempting to parse `progress`, and guard `json.loads` cleanly on completion.']
      }
    ],
    interviewQA: [
      { q: 'Why does receiving HTTP `202` and then HTTP `200` from `/task/{taskId}` NOT guarantee your Catalyst Center operation succeeded?', a: 'B1-B2: `202` only means queued, and `/task` returns HTTP `200` even for failed jobs (`isError: true`). Senior Detail: HTTP `202` returns a `taskId` placeholder before execution finishes, and `GET /task/{taskId}` reports `200 OK` just to deliver the JSON envelope—meaning your automation MUST inspect `response.isError === false` AND wait for `endTime` before parsing the output `fileId`.', difficulty: 'Principal' },
      { q: 'Walk through the exact 3 REST API steps needed to collect `show etherchannel summary` across 100 switches via Command Runner.', a: '1. `POST /dna/intent/api/v1/network-device-poller/cli/read-request` with `commands` and chunked `deviceUuids` -> get `taskId`. 2. Poll `GET /dna/intent/api/v1/task/{taskId}` until `endTime` is set and `isError=false`, parsing `fileId` from `response.progress`. 3. Fetch parsed command output via `GET /dna/intent/api/v1/file/{fileId}`.', difficulty: 'Senior' },
      { q: 'Why should Command Runner jobs across 2,000 switches be chunked (e.g. 50 UUIDs per request) rather than passing all 2,000 UUIDs in one POST?', a: 'One 2,000-device POST fans out huge simultaneous SSH queues inside Catalyst Center and risk timing out VTY sessions or generating multi-megabyte `/file/{fileId}` payloads that exceed request memory timeouts.', difficulty: 'Principal' },
      { q: 'Why does Catalyst Center block `configure terminal` inside Command Runner?', a: 'Command Runner is explicitly sandboxed as a read-only diagnostic poller (`show` / read commands); mutating configurations must go through audited Templates, Provisioning, or explicit Network Intent APIs with diff previews.', difficulty: 'Senior' }
    ],
    labExercise: {
      title: 'Lab: Execute `async-accepted` & `async-failed` Flows in API Playground',
      objectives: ['`#/academy/catalyst-center` Playground tab'],
      steps: [
        'Test `POST /cli/read-request` under scenario `async-accepted` (HTTP 202 + `taskId`).',
        'Switch to `GET /task/{taskId}` under `async-failed` and verify `HTTP 200` + `isError: true` + `failureReason`.',
        'Trace where `fileId` appears in completed Command Runner `progress` strings.'
      ]
    },
    references: [
      { label: 'DevNet Cisco Catalyst Center REST API Documentation', url: REFS.devnet },
      { label: 'Cisco Catalyst Center Platform User Guide, Release 3.3.x', url: REFS.plat33 }
    ]
  });

  addTopic(cisco, CAT, SUB_API, {
    id: 'catc-api-rate-limits-backoff-timeouts-retries',
    title: 'Rate Limits (`429`), Jittered Exponential Backoff, Request Timeouts & Idempotent Retry Design',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-18',
    designBrief: 'Protect Catalyst Center Kong gateway and switch VTY pools against thundering-herd retries using `429 Retry-After` honoring, jittered exponential backoff, finite max-retry budgets, and strict write-idempotency.',
    tags: ['Rate Limit', '429', 'Retry-After', 'Exponential Backoff', 'Timeouts', 'Idempotency'],
    overview: 'Sending concurrent async asyncio/threaded bursts from Nornir or Jenkins pipelines straight at Catalyst Center’s Kong API gateway triggers **HTTP `429 Too Many Requests` (`Retry-After`)** or **HTTP `503/504`** under heavy inventory/health loads. Worse, naive retry loops *without jitter* synchronize every worker into slamming the cluster at exact intervals ("thundering herd"), while blindly retrying non-idempotent `POST` writes (like site creation or image activation) duplicates tasks!',
    keyConcepts: [
      { term: 'Observing Kong Gateway Rate Limits & Concurrency Budgets', detail: 'Catalyst Center enforces per-minute / burst rate limits at Kong (`~100–250 req/min` depending on endpoint family & cluster release—never hardcode single magic rates across releases; adapt dynamically via HTTP `429` + `Retry-After`!). Limit parallel Python worker pools to `<= 4–8` concurrent HTTP workers.' },
      { term: 'Jittered Exponential Backoff Formula', detail: 'When encountering `429` or transient `502/503/504`, honor `Retry-After` header if present, otherwise wait `min(max_delay, base * 2^attempt) + random.uniform(0, jitter)` up to finite `max_retries=5`—never retry `400/403/404`!' },
      { term: 'Idempotency Separation (Safe `GET` vs Guarded `POST`)', detail: 'Retrying a `GET /network-device` after HTTP 503 is strictly safe/idempotent. Retrying a timed-out `POST /site` or `POST /image/activation` can spawn duplicate tasks unless you check existing state / `GET` confirmation first!' }
    ],
    architectureDetails: [
      'Explicit per-call `timeout=(connect_sec, read_sec)`: Always set tuple timeouts (`timeout=(5, 30)`) in Python `requests`. Calling `requests.get(url)` with no timeout hangs worker threads permanently if firewall silently drops packets.',
      'Precondition & Risk Warning: Firing aggressive multi-threaded loops (`ThreadPoolExecutor(max_workers=50)`) against Catalyst Center starves GUI logins and Assurance ingestion pods during business hours.',
      'Deterministic Rollback: Cap client retry count (`<= 5`), isolate retries strictly to `[429, 502, 503, 504]`, and log `X-RateLimit` / `Retry-After` metrics so CI/CD schedules adjust concurrency cleanly.'
    ],
    cliConfigs: [
      {
        title: 'Resilient HTTP Request Wrapper w/ Retry-After, Jitter & Idempotency Guard',
        platform: 'Python 3.11+ Production API Client Helper',
        code: `import random
import time

RETRYABLE_STATUSES = {429, 502, 503, 504}

def resilient_get(session, url: str, headers: dict, params: dict | None = None, max_attempts: int = 5):
    for attempt in range(1, max_attempts + 1):
        resp = session.get(url, headers=headers, params=params, timeout=(5, 30))
        if resp.status_code == 200:
            return resp.json()
        if resp.status_code not in RETRYABLE_STATUSES or attempt == max_attempts:
            resp.raise_for_status()
        retry_after = resp.headers.get("Retry-After")
        wait = float(retry_after) if (retry_after and retry_after.isdigit()) else min(30.0, 2.0 * (2 ** (attempt - 1)))
        wait += random.uniform(0.1, 1.0)  # Jitter prevents synchronized thundering herd!
        time.sleep(wait)`
      },
      {
        title: 'HTTP Status Retryability Decision Matrix',
        platform: 'Python 3.11+ / Catalyst Center 2.3.7.x API Client Standard',
        code: `# HTTP 400 / 403 / 404 -> NEVER retry (fix input params, RBAC, or endpoint path!)
# HTTP 401             -> Refresh X-Auth-Token ONCE; abort on second 401 (protect AD!)
# HTTP 429             -> Honor Retry-After + jitter backoff (max 5 attempts)
# HTTP 502 / 503 / 504 -> Retry GET with backoff; for POST check state BEFORE re-submitting!`
      }
    ],
    expected: 'Simulated evidence: API wrapper respects `Retry-After` + jittered exponential backoff strictly on idempotent `429/502/503/504` responses while failing fast on `400/401/403/404`.',
    comparisonTable: {
      title: 'Naive Loop vs Enterprise Backoff Resilience',
      headers: ['Dimension', 'Naive `while True` Script', 'Enterprise Client Wrapper'],
      rows: [
        ['**HTTP Timeout**', 'Omitted (hangs forever on dropped TCP)', '`timeout=(5, 30)` connect/read bounds'],
        ['**HTTP 429 Handling**', 'Immediate loop -> ban/DoS Kong', 'Honors `Retry-After` + jittered `2^n` sleep, max 5'],
        ['**HTTP 400/404 Handling**', 'Wastes 5 useless retries', 'Fails fast immediately on deterministic client errors'],
        ['**POST Timeouts (504)**', 'Re-sends identical mutation blindly', 'Queries recent tasks/state first to verify if server accepted it']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Jenkins nightly NetBox collector triggers burst of HTTP `429` and then fails completely after exceeding wait threshold',
        causes: ['Script spawned 32 parallel worker threads querying `/interface/network-device/{id}` per switch across 2,000 switches instantaneously, saturating Kong rate limits.'],
        resolution: ['Reduce concurrency (`<= 4` workers), enable `resilient_get()` honoring `Retry-After` + jitter, and cache stable device interface snapshots incrementally.']
      },
      {
        symptom: 'Retry handler created duplicate site objects or ran two overlapping Command Runner batches after a `504 Gateway Timeout`',
        causes: ['Client retried `POST` after gateway timed out reading server reply, even though Maglev already queued the `POST` internally.'],
        resolution: ['Treat `POST` timeouts cautiously: check recent `/dna/intent/api/v1/task?startTime=...` or `GET /site` before re-issuing mutating `POST` requests.']
      }
    ],
    interviewQA: [
      { q: 'What happens when a Python client ignores `429 Retry-After` and retries immediately in a loop, and how does jitter prevent a thundering herd?', a: 'B1-B2: Immediate retries overload the API gateway and prolong throttling. Senior Detail: Retrying immediately triggers continuous `429` rejections, while deterministic backoff (`2s, 4s, 8s`) still synchronizes 20 workers into colliding again at the exact same second. Adding bounded random **jitter** spreads retries smoothly while `Retry-After` honors Kong gateway replenishment.', difficulty: 'Senior' },
      { q: 'Which HTTP error codes should NEVER be retried identically in a Catalyst Center API client?', a: '`400` Bad Request (broken query params), `403` Forbidden (missing RBAC permission), and `404` Not Found (wrong URI/resource) represent non-transient client/permission errors that fail identically on every retry.', difficulty: 'Senior' },
      { q: 'Why is retrying a `POST` request after an HTTP `504 Gateway Timeout` fundamentally riskier than retrying a `GET` request?', a: '`504` means Kong timed out waiting on an upstream Maglev pod—meaning the backend may still have accepted and queued the mutation! Re-sending `POST` blindly risks double execution; inspect `/task` or target state first.', difficulty: 'Principal' },
      { q: 'Why should Python `requests` calls always pass tuple `timeout=(5, 30)` instead of relying on defaults?', a: 'By default `python-requests` has NO timeout (`timeout=None`), causing an automation job to hang indefinitely on silent firewall/half-open socket stalls.', difficulty: 'Senior' }
    ],
    labExercise: {
      title: 'Lab: Simulate `429 Rate Limit` & `504 Timeout` in Interactive API Playground',
      objectives: ['`#/academy/catalyst-center` API Playground'],
      steps: [
        'Run scenario `rate-limit` and observe HTTP `429` + `Retry-After: 5` header.',
        'Switch to `timeout` (`504`) and compare safe `GET` recovery vs `POST` idempotency verification.',
        'Run `python3` or review `resilient_get()` jitter bounds in offline script.'
      ]
    },
    references: [
      { label: 'DevNet Cisco Catalyst Center REST API Documentation', url: REFS.devnet },
      { label: 'Cisco Catalyst Center Platform User Guide, Release 3.3.x', url: REFS.plat33 }
    ]
  });

  addTopic(cisco, CAT, SUB_API, {
    id: 'catc-api-versioning-schema-validation-compat',
    title: 'API Versioning (`v1` vs `v2`), Deprecation Lifecycle, Schema Validation & Backward Compatibility',
    level: 'Senior',
    studyTime: '2 hrs',
    reviewDate: '2026-12-18',
    designBrief: 'Bulletproof Catalyst Center automations against controller upgrades by validating response JSON contracts, handling null/optional keys defensively, and tracking `/v1` vs `/v2` site and assurance deprecations.',
    tags: ['API Versioning', 'Schema Validation', 'Deprecation', 'Backward Compatibility', 'JSON'],
    overview: 'Across Catalyst Center 2.3.7.x -> 3.1.x -> 3.2.x -> 3.3.x, Cisco evolves REST APIs—migrating certain endpoints from `/dna/intent/api/v1/` toward `/dna/intent/api/v2/` (such as Site / Design / Issue improvements) while occasionally deprecating legacy attributes or returning `null` for uncollected hardware fields. Production scripts using rigid direct dict indexing (`dev["serialNumber"].split(",")`) crash on a single `None` field!',
    keyConcepts: [
      { term: 'Defensive Schema Extraction (`.get()` & Null Coercion)', detail: 'When a switch is `Unreachable` or mid-collection, Catalyst Center frequently returns `"serialNumber": null` or omits optional keys. Using `(dev.get("serialNumber") or "").split(",")` instead of `dev["serialNumber"].split(",")` prevents `AttributeError` crashes.' },
      { term: 'Endpoint Deprecation Tracking (`v1` vs `v2` & Release Notes)', detail: 'Before upgrading Catalyst Center, diff deprecated APIs in Release Notes & DevNet Changelog (e.g., older site/PnP/compliance schemas evolving between `v1` and `v2`). Maintain explicit endpoint adapter mappings cleanly.' },
      { term: 'Contract / Schema Assertion Tests in CI', detail: 'Validate expected types (`isinstance(payload.get("response"), list)`, presence of `id`, `hostname`, `managementIpAddress`) at ingestion time rather than crashing half-way through a CMDB write loop.' }
    ],
    architectureDetails: [
      'Version check header/envelope: Every Catalyst Center JSON envelope carries `"version": "1.0"` alongside `"response"`. Record controller software version via platform version endpoint so schema adapters switch seamlessly across multi-cluster estates (e.g., EMEA on 2.3.7.x, AMER on 3.2.x).',
      'Precondition & Risk Warning: Ignoring `Deprecation` headers or untested schema drift prior to upgrading Catalyst Center from 2.3.7.x to 3.2.x breaks ITSM ServiceNow and NetBox sync pipelines unexpectedly the morning after upgrade.',
      'Deterministic Rollback: Run read-only API contract smoke tests against offline captured fixtures AND your lab/pre-prod controller before upgrading production Catalyst Center.'
    ],
    cliConfigs: [
      {
        title: 'Null-Safe Defensive Contract Validator (Python 3.11+)',
        platform: 'Python 3.11+ Schema Contract Guard',
        code: `def parse_device_record(raw: object) -> dict:
    if not isinstance(raw, dict):
        raise TypeError("Expected dict device record from Catalyst Center API")
    required = ("id", "hostname", "managementIpAddress")
    missing = [k for k in required if not raw.get(k)]
    if missing:
        raise ValueError(f"Schema drift / incomplete device payload missing: {missing}")
    return {
        "id": str(raw["id"]),
        "hostname": str(raw["hostname"]),
        "ip": str(raw["managementIpAddress"]),
        "serials": [s.strip() for s in (raw.get("serialNumber") or "").split(",") if s.strip()],
        "sw_version": raw.get("softwareVersion") or "UNKNOWN_UNCOLLECTED",
        "collection_status": raw.get("collectionStatus") or "UNKNOWN",
    }`
      },
      {
        title: 'Offline Contract Check Handling `null` & Missing Fields',
        platform: 'Cisco Catalyst Center 2.3.7.x Device JSON Payload (Simulated)',
        code: `// Simulated JSON when switch unreachable during discovery:
{
  "id": "dev-sw-0303",
  "hostname": "DE-S06-MFG-SW03",
  "managementIpAddress": "10.240.1.55",
  "serialNumber": null,
  "softwareVersion": null,
  "collectionStatus": "Unreachable"
}`
      }
    ],
    expected: 'Simulated evidence: Null-safe Python schema validator gracefully handles `null` `softwareVersion` / `serialNumber` values from `Uncollected` devices and flags `v1` vs `v2` contract drift pre-run.',
    comparisonTable: {
      title: 'Fragile Script Pattern vs Defensive Production Code',
      headers: ['Pattern', 'Behavior on Schema Null/Change', 'Defensive Pattern'],
      rows: [
        ['`dev["softwareVersion"].startswith("17.")`', 'Raises `AttributeError` when `null`', '`(dev.get("softwareVersion") or "").startswith("17.")`'],
        ['Assumes `"response"` is always a `list`', 'Breaks on count/error dict payloads', '`isinstance(body.get("response"), list)` check'],
        ['No deprecation audit pre-upgrade', 'Controller 3.x upgrade breaks `/v1` call', 'Diff Release Notes + API contract tests in staging']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Nightly collector crashes with `TypeError: object of type NoneType has no len()` ONLY when one branch switch loses WAN connectivity',
        causes: ['Script indexed `dev["serialNumber"]` directly; Catalyst Center returned `"serialNumber": null` for an `Unreachable` device.'],
        resolution: ['Apply `parse_device_record()` null-safe coercion everywhere optional or collection-dependent attributes appear.']
      },
      {
        symptom: 'After upgrading Catalyst Center to 3.2.x, a legacy reporting script receives `404` or renamed attributes on site hierarchy fields',
        causes: ['Deprecated v1 path/field was retired in newer Catalyst Center release without updating script endpoint to v2 schema.'],
        resolution: ['Verify new endpoint path in Platform > Developer Toolkit > APIs and update adapter layer with explicit schema check.']
      }
    ],
    interviewQA: [
      { q: 'Why do Catalyst Center JSON inventory scripts crash on `serialNumber` or `softwareVersion` weeks after working cleanly in tests?', a: 'B1-B2: Unreachable or partially collected switches can return `null` instead of strings. Senior Detail: When a switch loses reachability or fails collection mid-discovery, fields like `serialNumber` or `softwareVersion` serialize as JSON `null` (`None` in Python). Defensive parsing (`or ""`) and strict schema contract validators prevent single failed devices from crashing an entire 4,000-device collector.', difficulty: 'Senior' },
      { q: 'How do you handle `v1` vs `v2` Catalyst Center endpoint differences safely when operating clusters on both 2.3.7.x and 3.x?', a: 'Query controller platform version at session start (or pass cluster target config), isolate raw endpoints inside an adapter class, and test against stored response fixtures in CI before production execution.', difficulty: 'Principal' },
      { q: 'What is the danger of silently coalescing missing required keys (`id`, `hostname`, `managementIpAddress`) to empty strings?', a: 'Coalescing structural primary identifiers masks major schema changes and creates orphan blank keys in CMDB; distinguish mandatory primary keys (fail fast on missing) from nullable telemetry/collection fields (default cleanly).', difficulty: 'Senior' },
      { q: 'Where can an engineer inspect the exact JSON schema and deprecated endpoints for their exact running Catalyst Center patch level?', a: 'Open Catalyst Center GUI **Platform > Developer Toolkit > APIs**, which serves version-locked interactive OpenAPI docs specific to that controller release.', difficulty: 'Senior' }
    ],
    labExercise: {
      title: 'Lab: Validate Defensive JSON Parsing Against Null & Schema-Drift Fixtures',
      objectives: ['Offline Python JSON fixture testing `null` fields and missing keys'],
      steps: [
        'Pass a simulated unreachable switch with `serialNumber: null` into `parse_device_record()`.',
        'Verify missing `hostname` raises `ValueError` while `null` `softwareVersion` defaults cleanly to `UNKNOWN_UNCOLLECTED`.',
        'Review `unsupported-endpoint` scenario inside the API Playground.'
      ]
    },
    references: [
      { label: 'DevNet Cisco Catalyst Center REST API Documentation', url: REFS.devnet },
      { label: 'Cisco Catalyst Center Feature Deprecation Notice', url: 'https://www.cisco.com/c/en/us/td/docs/cloud-systems-management/network-automation-and-management/dna-center/tech_notes/catalyst-center-deprecated-features.html' }
    ]
  });

  addTopic(cisco, CAT, SUB_API, {
    id: 'catc-api-swim-template-pnp-workflows',
    title: 'Programmatic SWIM, Template Programmer & Plug and Play (PnP) REST API Workflows',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-18',
    designBrief: 'Chain multi-step REST API pipelines for SWIM (`/image/importation`, `/distribution`, `/activation/device`), Template deployment (`/template-programmer/template/deploy`), and PnP device claiming with human approval gates.',
    tags: ['SWIM API', 'Template API', 'PnP API', 'Orchestration', 'Async'],
    overview: 'Beyond read-only inventory, Catalyst Center Intent APIs automate full provisioning and SWIM lifecycles: checking repository golden images (`/dna/intent/api/v1/image/importation`), distributing images (`POST /image/distribution`), previewing CLI templates (`POST /template-programmer/template/preview`), and claiming PnP serials (`GET/POST /onboarding/pnp-device`). Because mutating endpoints affect live production devices, **mandatory dry-run previews, batch limits, and async `/task/{taskId}` verification are non-negotiable**.',
    keyConcepts: [
      { term: 'SWIM Lifecycle API Separation (`importation` -> `distribute` -> `activate`)', detail: 'Modern Catalyst Center APIs use `/dna/intent/api/v1/networkDeviceImages/{id}/distribute` (or `/distribute/bulk`) and `/{id}/activate` (or `/activate/bulk`). Legacy `POST /dna/intent/api/v1/image/distribution` and `POST /dna/intent/api/v1/image/activation/device` are deprecated/sunset in newer releases — verify release-specific DevNet docs before deploying scripts.' },
      { term: 'Template Preview Before Deployment Rule', detail: 'Always invoke Template Programmer **preview** (`POST /dna/intent/api/v1/template-programmer/template/preview`) and require human or automated diff verification before triggering `POST .../template/deploy`!' },
      { term: 'PnP Onboarding API (`pnp-device`)', detail: 'List unclaimed devices (`GET /dna/intent/api/v1/onboarding/pnp-device`), validate serial (`SUDI`) + PID against expected BOM, bind Site + Day-0 Template + Image via `POST .../site-claim`, and track async onboarding task states.' }
    ],
    architectureDetails: [
      'Never chain `distribution` + `activation` inside one un-gated script across 500 switches: verify `distribution` `isError===false` across every wave member, pause for Change Ticket Go-Gate, and activate Pilot switches first!',
      'Template deployment status caveat: A template `taskId` reaching `isError: false` confirms Catalyst Center pushed CLI lines cleanly—still run post-deployment Compliance & Command Runner verification (`show run | sec ...`) to verify operational intent!',
      'Precondition & Risk Warning: Automating `POST /dna/intent/api/v1/onboarding/pnp-device/site-claim` without validating target switch PID + serial number against physical BOM risks pushing Branch-B variables onto Branch-A hardware!',
      'Deterministic Rollback: Save rendered template preview artifacts + pre-change configs per `deviceUuid` in Git before executing `template/deploy` so exact inverse CLI commands can be re-rendered immediately on failure.'
    ],
    cliConfigs: [
      {
        title: 'Documented Write / Provisioning Intent APIs (Pre-Check First Pattern)',
        platform: 'Cisco Catalyst Center 2.3.7.x / 3.x APIs (Simulated Payloads)',
        code: `# === 1. SWIM Inspection & Safe Stage (Modern networkDeviceImages APIs) ===
GET  /dna/intent/api/v1/networkDeviceImages
POST /dna/intent/api/v1/networkDeviceImages/distribute/bulk
# Legacy (deprecated/sunset in newer releases): POST /dna/intent/api/v1/image/distribution

# === 2. SWIM Activation (Separate Change Window ONLY after Distribution taskId passes!) ===
POST /dna/intent/api/v1/networkDeviceImages/activate/bulk
# Legacy (deprecated/sunset in newer releases): POST /dna/intent/api/v1/image/activation/device

# === 3. Template Preview vs Deploy & PnP ===
POST /dna/intent/api/v1/template-programmer/template/preview
POST /dna/intent/api/v1/template-programmer/template/deploy
GET  /dna/intent/api/v1/onboarding/pnp-device`
      },
      {
        title: 'Human-Gated Template Preview Verification Check (Python)',
        platform: 'Python 3.11+ Template Safety Gate',
        code: `preview_cli = """
ntp server 10.250.10.21 prefer
no shutdown
"""
FORBIDDEN = ("write erase", "reload", "no ip routing", "default interface")
hits = [cmd for cmd in FORBIDDEN if cmd in preview_cli.lower()]
if hits:
    raise RuntimeError(f"BLOCKED DEPLOY: Dangerous CLI detected in template preview: {hits}")
print("Preview safety scan passed; ready for human change approval.")`
      }
    ],
    expected: 'Simulated evidence: API orchestration enforces read-only SWIM/Template preview + diff approval (`--dry-run` gate) before submitting `POST` distribution or deployment tasks.',
    comparisonTable: {
      title: 'Safe Orchestration Gates for Mutating Catalyst Center APIs',
      headers: ['Workflow', 'Preflight Check via API', 'Mandatory Safety Gate'],
      rows: [
        ['**SWIM Distribution**', 'Query flash & `collectionStatus == Managed`', 'Run daytime non-disruptive; track `taskId` per switch'],
        ['**SWIM Activation**', 'Confirm `Distributed` state & Canary healthy', 'Maintain wave concurrency cap + Stop Criteria abort check'],
        ['**Template Deploy**', 'Call `.../template/preview` with variables', 'Scan rendered CLI + archive pre-change baseline before deploy'],
        ['**PnP Site Claim**', 'Match `serialNumber` + `productId` vs BOM', 'Validate Site ID + Day-0 template preview before claim']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Calling `POST /image/distribution` returns HTTP `202` followed by task `isError: true` ("Device not reachable or insufficient space")',
        causes: ['Script skipped checking device `collectionStatus` and stack member flash free space before invoking SWIM distribution API.'],
        resolution: ['Run automated readiness check confirming `Reachable + Managed + freeFlash >= 2.5x image` cleanly prior to posting distribution jobs.']
      },
      {
        symptom: 'Automated template deployment rendered empty VLAN lines (`switchport access vlan `) silently breaking switchports',
        causes: ['Site/device variable map lacked required `data_vlan` key and Template Editor bypassed mandatory input validation without checking rendered preview first.'],
        resolution: ['Enforce automated schema validation of all Jinja2/Velocity template variables AND parse `/template/preview` output for unset parameters before allowing `template/deploy`.']
      }
    ],
    interviewQA: [
      { q: 'Why must any script automating Catalyst Center Template deployment call `.../template/preview` before `.../template/deploy`?', a: 'B1-B2: Preview lets you check the exact CLI commands before applying them to a live switch. Senior Detail: Jinja2/Velocity variable resolution bugs (null site variables or bad conditionals) can generate malformed interfaces or missing VLANs; rendering `/template/preview` lets automation and change engineers inspect and lint exact IOS-XE commands BEFORE mutating network devices.', difficulty: 'Senior' },
      { q: 'In the SWIM REST API workflow, why should Distribution (`POST /image/distribution`) never automatically chain straight into Activation inside one synchronous block?', a: 'Over 50 WAN sites, distribution can take hours and encounter flash/checksum errors safely with zero outage; decoupling Distribution allows verifying 100% SHA-512 staging ahead of tightly bounded maintenance windows.', difficulty: 'Principal' },
      { q: 'What checks must precede an automated `POST /onboarding/pnp-device/site-claim` API call?', a: 'Verify `state == Unclaimed`, confirm SUDI `serialNumber` and hardware `platformId` against approved site BOM, confirm exact target `siteId`, and validate the Day-0 template preview against site pools.', difficulty: 'Senior' },
      { q: 'What happens operationally if your script assumes a `202` from `/image/distribution` means the image sits cleanly on switch flash?', a: 'It blindly schedules activation on an un-staged switch; `202` only means queued. Always poll `/task/{taskId}` until `endTime` and `isError === false`.', difficulty: 'Senior' }
    ],
    labExercise: {
      title: 'Lab: Run Template CLI Safety Scanner & SWIM API Stage Sequence',
      objectives: ['Offline Python preview validator', '`#/academy/catalyst-center` SWIM & API tabs'],
      steps: [
        'Test `POST /dna/intent/api/v1/image/distribution` inside the API Playground and inspect the resulting async `taskId`.',
        'Extend the Python preview scanner to reject unintended `shutdown` on uplink `Port-channel` interfaces.',
        'Trace the pre-flight invariants preventing activation if distribution failed.'
      ]
    },
    references: [
      { label: 'DevNet Cisco Catalyst Center REST API Documentation', url: REFS.devnet },
      { label: 'Cisco Catalyst Center Platform User Guide, Release 2.3.7.x', url: REFS.plat237 }
    ]
  });

  addTopic(cisco, CAT, SUB_API, {
    id: 'catc-api-offline-mock-testing-secrets',
    title: 'Validating Scripts Safely Offline: Mocked JSON Fixtures, Automated Unit Tests & Secret Hygiene',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-18',
    designBrief: 'Guarantee automation reliability before production using offline HTTP response mocks, pytest/unittest negative test suites (`null`, `429`, `401`, truncated pages), and secret-free Git CI pipelines.',
    tags: ['Testing', 'Offline Mocks', 'unittest', 'Secrets Management', 'CI/CD', 'Validation'],
    overview: 'You do **not** validate a Python script by running it live against 4,000 production switches! Experienced automation engineers decouple business logic from HTTP transport (`requests` / `urllib`), inject **offline mocked HTTP responses** reproducing every real Catalyst Center failure mode (`401` expiry, `429 Retry-After`, `500`, `isError: true` task, paginated 3-page split, `null` serials, and duplicate records), and enforce zero hardcoded passwords or `verify=False` checks in CI/CD.',
    keyConcepts: [
      { term: 'Transport Separation (Pure Functions + Client Adapter)', detail: 'Keep parsing, logical-to-physical stack expansion, SWIM readiness math, and NetBox diff builders as **pure deterministic functions** taking lists/dicts—trivial to test in milliseconds offline without network hardware!' },
      { term: 'Comprehensive Negative Test Matrix', detail: 'Every Catalyst Center Python utility should verify: (1) valid multi-page collection, (2) silent truncation mismatch (`collected != count`), (3) expired token `401`, (4) `429` + `Retry-After` backoff, (5) `null` serials/SW versions, (6) duplicate management IPs/serials, (7) async task `isError: true`, (8) bad JSON / schema change.' },
      { term: 'Zero-Secret Hygiene & Environment Injection', detail: 'Read credentials strictly from OS environment variables (`os.environ`), KMS, or HashiCorp Vault; scan commits via `gitleaks`/pre-commit hooks; redact `Token` values from debug logs and sanitized portfolio READMEs.' }
    ],
    architectureDetails: [
      'Fixture sanitization discipline: When generating real offline test fixtures from your lab or controller, ALWAYS strip real FQDNs, internal management IPs (map to RFC 5737 `192.0.2.x` / `198.51.100.x` / `203.0.113.x` or synthetic `10.240.x.x` labs), serial prefixes, and PII!',
      'Dry-run default flag (`--dry-run` / `--apply`): Every mutating CLI script (`provisioning`, `NetBox write`, `SWIM`) defaults to non-destructive diff output unless `--apply` AND change-ticket gate checks pass.',
      'Precondition & Risk Warning: NEVER run an unmocked AI-generated or refactored pagination/reconciliation script directly against production write APIs; even read-only loops can storm Kong if retry caps fail.',
      'Deterministic Rollback: Keep every script pure, versioned in Git, passing `unittest` offline in CI/CD cleanly (`exit 0`), and keep backup snapshots before applying writes.'
    ],
    cliConfigs: [
      {
        title: 'Offline Mock Transport `unittest` Harness (Zero Network Required, Stdlib Only)',
        platform: 'Python 3.11+ unittest Offline Framework',
        code: `import unittest

class MockCatCenterTransport:
    def __init__(self, routes: dict):
        self.routes = routes
        self.calls = []

    def get(self, path: str, params: dict | None = None):
        key = (path, tuple(sorted((params or {}).items())))
        self.calls.append(key)
        res = self.routes[key]
        if isinstance(res, Exception):
            raise res
        return res

class TestOfflineCollector(unittest.TestCase):
    def test_catches_silent_truncation(self):
        mock = MockCatCenterTransport({
            ("/dna/intent/api/v1/network-device/count", ()): {"response": 2},
            ("/dna/intent/api/v1/network-device", (("limit", 500), ("offset", 1))): {"response": [{"id": "1"}]},
        })
        # Compare mock count vs collected length -> mismatch detected offline in <1ms!
        self.assertNotEqual(len(mock.get("/dna/intent/api/v1/network-device", {"offset": 1, "limit": 500})["response"]),
                            mock.get("/dna/intent/api/v1/network-device/count")["response"])`
      },
      {
        title: 'Secret Hygiene & Env-Var Contract Validation',
        platform: 'Python 3.11+ / Pre-Commit CI Secret & Mock Check',
        code: `python3 -m unittest discover -s labs/catc-pagination-validator -v
# Zero credentials in source: grep -rn "password\\s*=\\s*['\"]" labs/catc-* -> 0 hits!
# TLS verification strictly enabled: never verify=False in production code.`
      }
    ],
    expected: 'Simulated evidence: Offline `unittest` transport suite validates `401`, `429`, `504`, `null`, and truncated `/count` fixtures in `<1s` with zero hardcoded tokens or live network access.',
    comparisonTable: {
      title: '12 Mandatory Offline Test Cases for Catalyst Center Scripts',
      headers: ['Test Class', 'Simulated Condition', 'Expected Defensive Outcome'],
      rows: [
        ['**Multi-Page Pagination**', '`count=1200`, `limit=500` (3 pages)', 'Fetches pages `offset=1,501,1001`, returns `1200` unique UUIDs'],
        ['**Silent Truncation**', '`count=4000` vs 500 returned', 'Halts CMDB delete & flags `INCOMPLETE_EXPORT` exit code'],
        ['**Auth & Rate Limits**', '`401` expired token, `429 Retry-After`', 'Proactive refresh / bounded jitter backoff without DoS'],
        ['**Corrupt/Null Schemas**', '`null` serial, missing `hostname`, bad JSON', 'Raises explicit error on mandatory PK, defaults nullable fields cleanly']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Script passes manual test in 10-device DevNet sandbox yet fails catastrophically on 4,000-device enterprise deployment',
        causes: ['Sandbox held <500 devices (`1` page, clean strings, `0` rate limits, `<1 min` runtime), leaving pagination loops, 1-hr token expiry, `429` backoff, and `null` serials completely untested!'],
        resolution: ['Test every script offline using synthetic multi-thousand-device mocked fixtures (`offset=1..3501`) and failure injection tests before deploying against enterprise controllers.']
      },
      {
        symptom: 'Audit scan rejects repository PR due to hardcoded lab password in Python example',
        causes: ['Developer left `AUTH = ("admin", "LabPass123!")` inside script header during testing.'],
        resolution: ['Move secrets strictly to `os.environ` / secret vault bindings, rotate exposed lab secret immediately, and scrub commit history before publishing.']
      }
    ],
    interviewQA: [
      { q: 'How would you validate a Catalyst Center Python automation script before running it in production when no 4,000-device hardware lab exists?', a: 'B1-B2: Decouple business logic from HTTP calls and test with mocked JSON data covering failures. Senior Detail: Build an offline test suite with mocked HTTP/transport layers covering multi-page pagination (>500 items), 401 token refresh, 429 Retry-After backoff, partial collection mismatches, `null` serial numbers, duplicate IPs, and async `isError=true` task failures, defaulting scripts to `--dry-run` diff output.', difficulty: 'Principal' },
      { q: 'Why do bugs in DevNet Sandbox-tested scripts appear only at enterprise scale (`>500` devices)?', a: 'Small sandboxes hold fewer than 500 devices (hiding pagination truncation), finish in seconds (hiding 3600s JWT expiration), rarely trigger Kong 429 rate limits, and contain clean synthetic lab records lacking real `Partial Collection Failure` / `null` fields.', difficulty: 'Senior' },
      { q: 'How do you manage credentials and logs safely in enterprise Catalyst Center Python pipelines?', a: 'Inject credentials solely via `os.environ`/Vault, validate TLS using CA bundles (never `verify=False`), mask `X-Auth-Token` headers in HTTP debug logs, and redact hostnames/serials when sharing sanitized artifacts.', difficulty: 'Senior' },
      { q: 'Why are pure transformation functions superior to inline `requests.get()` parsing loops?', a: 'Separating pure logic (`reconcile(catc_json, netbox_json)`) enables instantaneous deterministic unit testing, clean edge-case reproduction, and reusable CLI/CI/IDE execution without live network dependencies.', difficulty: 'Senior' }
    ],
    labExercise: {
      title: 'Lab: Execute Negative-Case `unittest` Fixtures Against Mocked Catalyst Center APIs',
      objectives: ['Python 3.11+', 'Completed `labs/catc-*` offline packages'],
      steps: [
        'Run `MockCatCenterTransport` tests checking `count` mismatch detection cleanly offline.',
        'Add a negative case simulating `isError: true` inside an HTTP 200 `/task/{id}` response.',
        'Verify zero hardcoded passwords and zero `verify=False` across all automation modules.'
      ]
    },
    references: [
      { label: 'DevNet Cisco Catalyst Center REST API Documentation', url: REFS.devnet },
      { label: 'Cisco Catalyst Center Platform User Guide, Release 3.3.x', url: REFS.plat33 }
    ]
  });

  // =========================================================================
  // SUBCATEGORY 5: SWIM LIFECYCLE & 2,000-SWITCH CAMPAIGNS (8 Topics)
  // =========================================================================

  addTopic(cisco, CAT, SUB_SWIM, {
    id: 'catc-swim-golden-image-repository-compatibility',
    title: 'SWIM Image Repository, Golden Image Tagging, PID Matrix & IOS-XE Install vs Bundle Mode',
    level: 'Senior',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-18',
    designBrief: 'Manage Catalyst Center Image Repository imports, SHA/MD5 checksum verification, per-family Golden Image assignments, AP/WLC SMUs, and strict Install Mode enforcement across C9200/C9300/C9500/C9600/IE3400.',
    tags: ['SWIM', 'Golden Image', 'Image Repository', 'Install Mode', 'PID Compatibility'],
    overview: 'In Cisco Catalyst Center, **Software Image Management (SWIM)** tracks **Golden Images** per device family/role (supporting distinct approved versions for `C9200L`, `C9300`, `C9500`, `C9606R`, and `IE-3400`, plus C9800 WLC SMUs and APSP patches!). Golden Images MUST run IOS-XE **Install Mode** (`packages.conf` unpacked onto flash) rather than Bundle Mode (`.bin` boot), because Catalyst Center SWIM distribution, rollback abort timers, and xFSU rely strictly on Install Mode.',
    keyConcepts: [
      { term: 'Golden Image Tagging Scope (Global vs Site + Device Role)', detail: 'Tag one validated long-lived IOS-XE release (e.g., `17.12.4` MD) per PID family at `Global`, overriding carefully per specific `Site` or `Role` only when regulatory OT validation (`IE-3400` manufacturing cell) requires an approved freeze exception!' },
      { term: 'Bundle Mode vs Install Mode on Catalyst 9000', detail: 'Bundle mode (`boot system flash:cat9k...bin`) keeps the full binary compressed in RAM, breaks Install atomic activation, and fails automated xFSU/SWIM upgrades cleanly. Always convert to Install Mode (`install add file ... activate commit` + `boot system flash:packages.conf`) ahead of mass SWIM campaigns.' },
      { term: 'Compatibility Matrix & ROMMON Prerequisites', detail: 'Consult Cisco IOS-XE Release Notes & Compatibility Matrix before tagging a Golden Image: jumping across major trains (e.g. `16.12/17.3` -> `17.12/17.15`) frequently triggers mandatory **ROMMON FPGA auto-upgrades** extending reload windows by +5–10 minutes!' }
    ],
    architectureDetails: [
      'Golden Image integrity checks: Import software directly from Cisco.com (`CCO`) or verified local archive uploads, validating SHA-512 hash matches Cisco Software Central checksum before clicking **Mark Golden**.',
      'SMU & Sub-package hygiene: Do not forget Catalyst 9800 WLC AP Device Packs / APSPs and cold/hot SMUs tracked in the same Repository—leaving WLC AP-pack mismatches drops Wi-Fi 6E/7 AP joins!',
      'Precondition & Risk Warning: Marking a new image as Golden at `Global` instantly flags ALL non-matching switches across 50 sites as **Software Non-Compliant** (even before you schedule any maintenance), alerting compliance dashboards cleanly—never mark an untested candidate release Golden at Global before Canary validation!',
      'Deterministic Rollback: Keep the prior validated Golden Image stored safely in Catalyst Center Image Repository (and on standby flash if disk space permits cleanly after `install remove inactive`) so if an unexpected OS defect surfaces post-commit, re-tagging the previous release Golden enables structured fallback waves.'
    ],
    cliConfigs: [
      {
        title: 'Verify Install Mode & Image Integrity Pre-SWIM (IOS-XE Catalyst 9300/9500)',
        platform: 'Cisco IOS-XE 17.12 / 17.15',
        code: `! 1. Confirm switch already boots Install Mode (packages.conf, NOT Bundle .bin)
show boot
! Expected: BOOT variable = flash:packages.conf; Manual Boot = no;

! 2. Inspect currently installed / committed / active packages
show install summary
! Ensure state shows Activated & Committed ('C'), NOT uncommitted 'U' or 'I'!

! 3. Inspect ROMMON version vs Release Notes prerequisite
show rom-monitor r0
show version | include System image|ROM:`
      },
      {
        title: 'Converting Legacy Bundle Switch to Install Mode Ahead of SWIM Fleet Wave',
        platform: 'Cisco IOS-XE 17.12+ Catalyst 9300 Install Conversion',
        code: `! Only run in approved maintenance prep if legacy switch still runs Bundle Mode:
install remove inactive
! Verify free flash >= 2.5x across ALL stack members via 'dir all-filesystems'
! Configure boot variable to packages.conf after install add/activate/commit:
configure terminal
 no boot system
 boot system flash:packages.conf
 no boot manual
end
write memory`
      }
    ],
    expected: 'Simulated evidence: `show version` and `show install summary` verify Catalyst 9300/9500 `Install` mode readiness and Golden Image SHA-512 alignment before fleet distribution begins.',
    comparisonTable: {
      title: 'SWIM Golden Image Platform Considerations Across 5-Family Fleet',
      headers: ['Platform Family', 'Target Role', 'Critical SWIM Caveat'],
      rows: [
        ['`C9300-48UXM` (Stack)', 'Campus Access', 'Must verify `>= 2.5x` flash on EVERY stack member (`flash-1..flash-4`)'],
        ['`C9200L-48P-4X`', 'Branch Access', 'Smaller flash footprint (`2 GB` total on older variants): `install remove inactive` mandatory!'],
        ['`IE-3400-8T2S`', 'OT Manufacturing Cell', 'Verify strict plant production stoppage window & OT validation matrix'],
        ['`C9500-48Y4C` / `C9606R`', 'Dist / Core SVL', 'Check ISSU/xFSU or staggered reload + ROMMON impact on SVL standby first'],
        ['`C9800-40/80` + APs', 'Wireless', 'Pair WLC SWIM with pre-downloaded Rolling AP Upgrade waves']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Catalyst 9200L / 9300 fails SWIM Activation even though Image Distribution succeeded onto `flash:`',
        causes: ['Switch is still configured in **Bundle Mode** (`boot system flash:...bin`), OR has `Manual Boot = yes` stopping unattended reload in ROMMON!'],
        resolution: ['Verify `show boot` before SWIM wave: set `no boot manual`, ensure `boot system flash:packages.conf`, commit existing packages, and re-run SWIM pre-check.']
      },
      {
        symptom: 'Unplanned +12 minute outage occurs on `C9300` upgrade from 17.3 to 17.12 despite historical 6-minute reload timings',
        causes: ['17.12 bundle triggered an automatic **ROMMON / MCU microcode FPGA upgrade** during boot, adding an extra hardware power-cycle phase.'],
        resolution: ['Read Release Notes ROMMON upgrade tables ahead of campaign, update window durations to `20–25 min` per batch when crossing major ROMMON gates, and validate timing on Canary switch first!']
      }
    ],
    interviewQA: [
      { q: 'Why does Catalyst Center SWIM strongly require Catalyst 9000 switches to operate in IOS-XE Install Mode rather than legacy Bundle Mode?', a: 'B1-B2: Install Mode unpacks software cleanly so pre-checks, sub-package activation, and rollbacks work reliably. Senior Detail: Bundle mode runs straight from a compressed `.bin` consuming extra RAM, disables ISSU/xFSU capabilities, and prevents granular `install activate / commit / rollback` package lifecycle tracking used by Catalyst Center SWIM.', difficulty: 'Senior' },
      { q: 'Why should an engineer avoid tagging a newly downloaded IOS-XE image as Golden at `Global` before Canary pilot approval?', a: 'Tagging a release Golden at `Global` immediately flips compliance reporting for all 4,000 devices across 50 sites to Non-Compliant and allows regional operators or automated jobs to pull an unvalidated image before ROMMON/feature regressions are checked.', difficulty: 'Senior' },
      { q: 'What silent risk does jumping from IOS-XE `17.3.x` directly to `17.12.x` introduce for maintenance window timing on Catalyst 9300 stacks?', a: 'Mandatory automatic ROMMON / FPGA firmware upgrades included inside the newer train add extra reset cycles during boot—doubling reload time from ~6 minutes to ~12–15 minutes per stack!', difficulty: 'Principal' },
      { q: 'Why can Catalyst 9200 switches require tighter pre-staging hygiene than C9500 cores in SWIM?', a: 'Compact fixed flash storage on entry C9200 models leaves far less spare MB after `.pkg` unpacking and old logs/crashinfo, requiring aggressive `install remove inactive` cleanup beforehand.', difficulty: 'Senior' }
    ],
    labExercise: {
      title: 'Lab: Validate Golden Catalog Mapping & Pre-SWIM `show boot` Matrix',
      objectives: ['Offline switch PID list (`C9200L`, `C9300`, `C9500`, `IE-3400`)'],
      steps: [
        'Inspect `show boot` and `show install summary` outputs validating `packages.conf` Install Mode and `no boot manual`.',
        'Design per-family Golden Image assignments allowing OT manufacturing plant version exceptions cleanly.',
        'Add ROMMON upgrade buffer minutes into major train jump schedules.'
      ]
    },
    references: [
      { label: 'Cisco Catalyst 9000 Software Upgrade Guide (Install Mode)', url: REFS.iosxeUp },
      { label: 'Cisco Catalyst Center User Guide, Release 2.3.7.x', url: REFS.ug237 }
    ]
  });

  addTopic(cisco, CAT, SUB_SWIM, {
    id: 'catc-swim-preflight-flash-stack-rommon',
    title: 'SWIM Pre-Flight Readiness: Flash `2.5x` on All Stack Members, Config Save, HA/SVL Sync & Pre/Post-Checks',
    level: 'Principal',
    studyTime: '3 hrs',
    reviewDate: '2026-12-18',
    designBrief: 'Build unbreakable SWIM pre-checks catching low flash on non-active stack members (`flash-2:`..`flash-8:`), unsaved `running-config`, degraded SVL/PSU redundancy, and missing baseline BGP/OSPF/ISE snapshots.',
    tags: ['SWIM Pre-checks', 'Flash 2.5x', 'StackWise', 'SVL', 'Post-checks', 'Abort Criteria'],
    overview: 'Most catastrophic SWIM failures happen **before the image is even activated**—because pre-checks only verified the active switch `flash:` or skipped checking unsaved configurations! In an IOS-XE StackWise stack or StackWise Virtual pair, expanding `.pkg` files while keeping rollback sets demands **`>= 2.5x` image size free on EVERY member’s flash (`flash-1:` through `flash-N:`)**, `running-config` saved to `startup-config` (`write memory`), dual-PSU health, and full `SSO Ready` / SVL peer health.',
    keyConcepts: [
      { term: 'Universal Member Flash Invariant (`>= 2.5x` on ALL Stack Members)', detail: 'Active `flash:` having 5 GB free means NOTHING if Member 3 (`flash-3:`) has only 900 MB free! Extraction fails silently or mid-upgrade on Member 3, booting that switch into `V-Mismatch` or ROMMON while production traffic halves.' },
      { term: 'Saved Configuration (`wr mem`) & Uncommitted Install State Guard', detail: 'If engineers made emergency VLAN/ACL edits without `write memory`, SWIM reboot erases those changes permanently! Similarly, if a previous install sits uncommitted (`Uncommitted` state), launching a new SWIM upgrade fails!' },
      { term: 'Custom SWIM Pre-Checks & Post-Checks (Catalyst Center Feature)', detail: 'Catalyst Center 2.3.7.x / 3.x lets admins bind CLI **Pre-Checks & Post-Checks** (e.g., `show ip ospf neighbor`, `show etherchannel summary`, `show authentication sessions brief`, `show switch`) comparing neighbor/interface counts automatically before & after activation!' }
    ],
    architectureDetails: [
      'Stack `software auto-upgrade`: Ensure `software auto-upgrade enable` (or Catalyst Center stack distribution orchestration) is aligned consistently; always verify `dir all-filesystems` free space across `flash-1:`..`flash-N:` and run `install remove inactive` 24–48h prior!',
      'Custom Pre/Post Check Caution: Catalyst Center automated diff checks verify CLI presence or regex changes, yet semantic SLA validation (proving industrial PLC SCADA polling resumed or ISE CoA works) often still benefits from external pyATS / Command Runner gates!',
      'Precondition & Risk Warning: NEVER initiate SWIM activation on ANY StackWise Virtual pair (`C9500` / `C9600`) or dual-core router pair when the peer is already down (`REDUNDANCY_STATE != SSO`), PSU/fan redundancy is degraded, or OOB console access is broken.',
      'Deterministic Rollback: When any pre-check fails BEFORE activation, **do not bypass pre-checks**—mark device `Missing Prerequisites` / `Pre-check Failed`, clean flash via `install remove inactive` (`non-disruptive`), save config, and reschedule cleanly.'
    ],
    cliConfigs: [
      {
        title: 'SWIM Pre-Flight CLI Inspection Battery Across Stack / SVL (IOS-XE)',
        platform: 'Cisco IOS-XE 17.12 / 17.15',
        code: `! === Mandatory Pre-Check Commands (Embed in Catalyst Center SWIM Pre-Checks) ===
dir all-filesystems | include Directory|bytes free   ! Must show >= 2.5x image on ALL flash-N:
show install summary                                ! No 'Uncommitted' packages pending!
show archive config differences                     ! Empty output proves running == startup!
show switch                                         ! All stack members 'Ready' (zero V-Mismatch!)
show redundancy states                              ! 'STANDBY HOT' / 'sso' on SVL & dual-sup!
show environment power all                          ! Dual PSUs 'OK'
show etherchannel summary                           ! Zero 'I'/'s'/'D' suspended uplink legs!
show ip ospf neighbor                               ! Record golden routing neighbor baseline`
      },
      {
        title: 'Safe Flash Reclamation Ahead of SWIM Distribution (Zero Outage)',
        platform: 'Cisco IOS-XE 17.12+ Flash Cleanup (`install remove inactive`)',
        code: `! Run safely during business hours BEFORE Distribution wave:
install remove inactive
! Confirm prompt removes orphaned .pkg / old .bin files cleanly without impacting active boot!`
      }
    ],
    expected: 'Simulated evidence: `dir all-filesystems` + `show install summary` + `show switch` confirm `>=2.5x` free flash across EVERY stack member (`flash-1:` through `flash-N:`) plus committed prior state.',
    comparisonTable: {
      title: 'Five Pre-Flight Failures & What Happens If Ignored',
      headers: ['Pre-Flight Defect', 'Safe Pre-Check Action', 'Consequence If Ignored'],
      rows: [
        ['`flash-3:` has 1.1x free space', '`Missing Prerequisites` -> run `install remove inactive`', 'Member 3 fails `.pkg` extract -> **`V-Mismatch` / ROMMON**'],
        ['Unsaved `running-config` delta', 'Flag `Config Unsaved` -> `write memory` first', 'Production port/ACL changes vanish on reboot!'],
        ['Uncommitted prior install (`I`/`U`)', 'Verify `install commit` cleanly before starting', 'SWIM activation fails immediately (`Pending operation`)'],
        ['SVL Standby / PSU fault active', 'Hold Wave (`Pre-check Failed`)', 'Single remaining PSU/leg drops entire building offline!'],
        ['`show etherchannel summary` has down leg', 'Fix SFP/fiber first', 'Rebooting primary distribution isolates single-homed closet']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Catalyst Center SWIM Pre-check flags `flash` insufficient even though `show flash:` displays 4.2 GB free',
        causes: ['Switch is a 3-member `C9300` stack and `flash-2:` or `flash-3:` holds orphaned crashinfo/packet-capture `.pcap` files or old `.bin` images leaving `< 2.5x` space on that secondary member.'],
        resolution: ['Run `dir flash-2:` / `dir flash-3:`, delete leftover `.pcap`/old images, execute `install remove inactive`, and re-run SWIM pre-check.']
      },
      {
        symptom: 'After switch reload in SWIM, users lose VLAN 120 added manually 3 weeks earlier',
        causes: ['Manual change on switch was never saved to NVRAM (`write memory`) and SWIM pre-checks skipped `show archive config differences` check.'],
        resolution: ['Mandate pre-SWIM `write memory` & diff verification inside every automated SWIM workflow; restore VLAN 120 from pre-change snapshot.']
      }
    ],
    interviewQA: [
      { q: 'Why do SWIM upgrades fail mid-reload on Catalyst 9300 stacks when `show flash:` on the Active switch showed plenty of space?', a: 'B1-B2: Secondary stack members each have separate flash storage that can run out of space too. Senior Detail: In StackWise stacks, `flash:` shows only Member 1. Members 2..N have independent flash filesystems (`flash-2:`, `flash-3:`) that all unpack sub-packages (`>= 2.5x` space needed). Checking `dir all-filesystems` before SWIM catches low secondary member flash cleanly.', difficulty: 'Principal' },
      { q: 'What silent disaster occurs if an engineer triggers SWIM activation on a switch with unsaved changes in `running-config`?', a: 'Any operational CLI changes made since the last `write memory` exist only in DRAM running-config and are wiped completely during reload, breaking live ports, ACLs, or routing.', difficulty: 'Senior' },
      { q: 'Why must Catalyst Center SWIM Post-Checks compare operational routing/LACP state (`show ip ospf neighbor`, `show etherchannel summary`) rather than relying only on "ICMP Reachable"?', a: 'A switch can answer ping on Management/Loopback while its access LACP trunks are suspended (`I`), SFP optics failed after link bounce, or OSPF MTU mismatch dropped adjacency—leaving users completely offline despite Reachable status.', difficulty: 'Principal' },
      { q: 'Why is `install remove inactive` safe to run ahead of a maintenance window?', a: 'It deletes only unused/orphaned `.pkg` and image remnants not referenced by the active running `packages.conf` boot set, reclaiming gigabytes of flash with zero traffic or reboot impact.', difficulty: 'Senior' }
    ],
    labExercise: {
      title: 'Lab: Enforce Stack-Member Flash & HA Pre-Checks in `#/academy/catalyst-center` SWIM Tab',
      objectives: ['`#/academy/catalyst-center` Tab 3 (SWIM Simulator)'],
      steps: [
        'Run `SWIM Campaign FSM` simulating `insufficient-flash` and `missing-stack-member` faults.',
        'Observe exact state blocking (`Missing Prerequisites` / `Pre-check Failed`) preventing distribution/activation.',
        'Verify pre-check command list (`dir all-filesystems`, `show archive config differences`, `show install summary`).'
      ]
    },
    references: [
      { label: 'Cisco Catalyst 9000 Software Upgrade Guide (Install Mode)', url: REFS.iosxeUp },
      { label: 'Cisco Catalyst Center User Guide, Release 3.2.x', url: REFS.ug32 }
    ]
  });

  addTopic(cisco, CAT, SUB_SWIM, {
    id: 'catc-swim-distribution-vs-activation-wan-math',
    title: 'SWIM Distribution vs Activation Decoupling & WAN Bandwidth / Transfer Time Engineering',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-18',
    designBrief: 'Calculate exact image transfer durations over constrained 100M–1G factory WAN links, cap SCP/HTTPS concurrency to avoid choking ERP traffic, and separate daytime Distribution from tight maintenance Activation.',
    tags: ['Distribution', 'Activation', 'WAN Bandwidth', 'Concurrency', 'Transfer Math'],
    overview: 'Copying 1.24 GB IOS-XE `.bin` images simultaneously from the central Catalyst Center Enterprise VIP to 40 switches across a **100 Mbps plant WAN link** saturates 100% of the pipe—crashing plant ERP/MES traffic and failing SCP sessions with timeouts! Principal engineers **decouple Distribution (staging) from Activation (reload)**, compute realistic WAN transfer windows (`size * 8 / effective_WAN_cap`), throttle concurrent transfers per site, and complete 100% SHA-512 verification BEFORE maintenance night.',
    keyConcepts: [
      { term: 'Distribution Phase (Non-Disruptive Daytime Pre-Staging)', detail: 'Copies image to target switch flash (`HTTPS`/`SCP` via Catalyst Center image server) + validates checksums/flash extraction WITHOUT altering active boot behavior or reloading any switch. Schedule days ahead with WAN-safe rate limits!' },
      { term: 'WAN Transfer Time Formula & Concurrency Throttling', detail: '`Transfer Seconds = (Switches * Image_MB * 8 bits/byte) / (Allowed_WAN_Mbps)`. Example: 40 `C9300` switches × `1,240 MB` = `49.6 GB` (~`396.8 Gb`). Capping SWIM transfers to `40 Mbps` on a 100M WAN circuit takes ~`9,920s (~2.75 hours)`—requiring daytime staging days ahead!' },
      { term: 'Activation Phase (Bounded Maintenance Reload Window)', detail: 'Activation swaps `packages.conf` boot pointers, triggers hardware reload (`~10–15 min` incl. stack convergence / ROMMON if applicable), reconnects controller, executes post-checks, and runs commit/verify.' }
    ],
    architectureDetails: [
      'Local Distribution Server / HTTP/SCP proximity caveat: Across APAC/AMER global branches with 150–250 ms latency to an EMEA Catalyst Center cluster, TCP window scaling & high-RTT SCP throughput throttle single-stream transfers badly; adjust concurrency (`2–4` switches per site) + start distribution 3–5 days early!',
      'SWIM activation timeout trap: If engineers kick off BOTH Distribution + Activation inside a 2-hour night window across a 100M plant link, switches spend 2 hours still copying files—forcing abrupt job abortion mid-window with 0 switches upgraded!',
      'Precondition & Risk Warning: NEVER blast unthrottled concurrent SWIM distributions over low-bandwidth plant/warehouse MPLS WANs without verifying QoS scavenger/bulk-data queue caps so SCP traffic cannot starve Voice/Citrix/ERP.',
      'Deterministic Rollback: Distribution alone does NOT alter active OS boot pointers; if a Distribution stalls or hits WAN saturation, pause/cancel pending distributions immediately with ZERO switch outages.'
    ],
    cliConfigs: [
      {
        title: 'Python WAN SWIM Transfer Duration & Concurrency Calculator (Stdlib)',
        platform: 'Python 3.11+ Maintenance Planning Script',
        code: `def estimate_site_distribution_minutes(num_switches: int, image_mb: int, wan_mbps: int, wan_share: float = 0.4) -> float:
    # Reserve 60% of branch WAN strictly for production traffic (max 40% SWIM bulk transfer!)
    effective_mbps = max(5.0, wan_mbps * wan_share)
    total_megabits = num_switches * image_mb * 8.0
    seconds = total_megabits / effective_mbps
    return round(seconds / 60.0, 1)

print("100M Warehouse (40x 1.24GB):", estimate_site_distribution_minutes(40, 1240, 100), "min (~2.8 hrs)")
print("1G Campus (40x 1.24GB):    ", estimate_site_distribution_minutes(40, 1240, 1000), "min (~17 min)")`
      },
      {
        title: 'QoS Bulk Scavenger Guard for SWIM Staging Over Enterprise WAN',
        platform: 'Cisco IOS-XE 17.12+ WAN Edge QoS Policy Concept',
        code: `! Classify SCP/HTTPS bulk file flows from Catalyst Center VIP 10.255.10.50 -> AF11 / Scavenger CS1
ip access-list extended ACL_CATC_SWIM_BULK
 permit tcp host 10.255.10.50 eq 22 any
 permit tcp host 10.255.10.50 eq 443 any
! Cap class BULK_SWIM via fair-queue/bandwidth percent so ERP/Voice retain SLA during daytime staging!`
      }
    ],
    expected: 'Simulated evidence: WAN concurrency planner bounds daytime SWIM distribution under DSCP `CS1`/`AF11` limits (calculating exact transfer hours over `100 Mbps` vs `1 Gbps` links) separate from night activation.',
    comparisonTable: {
      title: 'Coupled Upgrade Night vs Decoupled Enterprise SWIM Pipeline',
      headers: ['Metric', 'Combined Distribute + Activate in Window', 'Decoupled Stage Early + Window Activate'],
      rows: [
        ['**100M Plant Transfer Time**', 'Consumes 165 min of a 180-min night window!', '`0 min` inside night window (done 3 days earlier!)'],
        ['**Corrupted Download Impact**', 'Discovered at 02:00 AM maintenance failure', 'Caught & retried during normal business hours'],
        ['**Maintenance Activation Capacity**', '0–10 switches per window', 'Full concurrency window (40+ access switches in staggered batches)']
      ]
    },
    troubleshooting: [
      {
        symptom: '4-hour weekend upgrade window finishes only 6 of 40 warehouse switches before change freeze expires',
        causes: ['Combined SWIM task scheduled Distribution + Activation together across a 100M circuit while also encountering slow 180ms TCP SCP throughput from central DC.'],
        resolution: ['Split campaign cleanly: pre-stage Distribution 72h prior with QoS throttling (`max 2–4` switches concurrent per slow WAN), verify 100% `Distributed` state Friday noon, and run Activation-only Saturday night.']
      },
      {
        symptom: 'Daytime SWIM distribution over 100M manufacturing link triggers plant ERP timeout complaints',
        causes: ['Unthrottled parallel SWIM distribution flooded 100% of the WAN link without QoS class-map shaping/bulk caps.'],
        resolution: ['Pause concurrent distribution queue, restrict per-site concurrent transfers (`<= 2`), and enforce DSCP AF11/CS1 WAN QoS policing on controller/DC WAN egress.']
      }
    ],
    interviewQA: [
      { q: 'Why must enterprise SWIM campaigns decouple image Distribution from image Activation across 50 distributed sites?', a: 'B1-B2: Copying multi-gigabyte images over WAN happens hours ahead without interrupting production switching, saving your short maintenance window purely for controlled reloads. Senior Detail: On a 100 Mbps factory circuit capped to 40 Mbps bulk share, 40 × 1.24 GB images require nearly 3 hours just to copy and verify SHA-512! Decoupling Distribution catches flash/network faults days early and cuts outage window runtime significantly.', difficulty: 'Principal' },
      { q: 'How do you prevent daytime SWIM pre-staging from starving latency-sensitive ERP or VoIP across a branch WAN?', a: 'Cap parallel transfers per site, apply QoS classification marking Catalyst Center bulk SCP/HTTPS traffic into lower-priority/scavenger queues (`CS1`/`AF11`), and size bulk transfer bandwidth below 40% of circuit CIR.', difficulty: 'Senior' },
      { q: 'Why can high WAN RTT (150–250 ms intercontinental) make real SCP transfer speeds much slower than nominal line rate?', a: 'Standard SSH/SCP uses small fixed sliding windows per stream compared to modern TCP autotuning; high RTT drops per-stream throughput sharply, making early staging and bounded parallel streams critical.', difficulty: 'Principal' },
      { q: 'If 3 switches at a site fail Distribution (`Distribution Failed`), can you simply activate them during Saturday’s maintenance window?', a: 'No! Strict SWIM state integrity blocks `Distribution Failed -> Activation Scheduled`; those switches have unverified or absent images and must fix flash/reachability and complete `Distributed` first.', difficulty: 'Senior' }
    ],
    labExercise: {
      title: 'Lab: Model 100M vs 1G WAN Transfer Windows in `#/academy/catalyst-center` SWIM Tab',
      objectives: ['`#/academy/catalyst-center` Tab 3 (SWIM Campaign FSM)'],
      steps: [
        'Run `estimate_site_distribution_minutes()` for 40 × `C9300` (1240 MB) over `100M` vs `1000M` circuits.',
        'Adjust maintenance window (`120m` vs `240m`) and concurrency (`4` vs `12`) inside the SWIM Simulator to observe `Window Fit?` flips.',
        'Attempt `Distribution Failed -> Activation Scheduled` programmatically in `catc-tools.test.cjs` verification rules.'
      ]
    },
    references: [
      { label: 'Cisco Catalyst Center User Guide, Release 2.3.7.x', url: REFS.ug237 },
      { label: 'Cisco Catalyst 9000 Software Upgrade Guide (Install Mode)', url: REFS.iosxeUp }
    ]
  });

  addTopic(cisco, CAT, SUB_SWIM, {
    id: 'catc-swim-2000switch-campaign-wave-architecture',
    title: 'Global 2,000-Switch SWIM Campaign Design: 3 Regions, Waves, Pilot Sizing, Concurrency & Stop Conditions',
    level: 'Principal',
    studyTime: '3.5 hrs',
    reviewDate: '2026-12-18',
    designBrief: 'Orchestrate a 2,000-switch upgrade across 50 sites (EMEA/AMER/APAC) balancing manufacturing shift freezes, canary/pilot sizing, failure-domain staggering, local hands reserves, and explicit Stop Conditions.',
    tags: ['2000 Switches', 'Campaign', 'Waves', 'Canary Pilot', 'Concurrency', 'Abort Criteria'],
    overview: 'Upgrading **2,000 switches across 50 sites in 3 geographical regions (EMEA, AMER, APAC)** is an operational engineering program—not one giant "Select All -> Update" button! Manufacturing plants run 24/6 shift schedules with rare maintenance windows, uneven WAN bandwidth, and variable local IT remote-hands support. Success requires **Canary Pilot -> Wave A (Non-Critical/Secondary Leg) -> Post-Soak Gate -> Wave B (Primary Leg / Critical Manufacturing)** with **hard numeric Stop Conditions** and explicit **Recovery Capacity Reserves**.',
    keyConcepts: [
      { term: 'Canary Pilot & Cohort Stratification', detail: 'Never roll out a new Golden Image to 500 switches at once! Start with a **Lab + Single Friendly Office Canary (`3–5` switches across target PIDs)**, soak `48–72 hours` watching CPU/memory/Assurance/ISE logs, THEN scale to progressive regional waves.' },
      { term: 'Failure-Domain Wave Isolation (Never Upgrade Both Redundant Legs Simultaneously)', detail: 'Within a building having dual distribution (`Dist-A`, `Dist-B`) or dual WAN routers: upgrade **Wave A (Redundant Leg 1)** -> verify full LACP/OSPF/BGP restoration + 15-min soak -> only THEN touch **Wave B (Primary Leg 2)**. On manufacturing plant cells (`IE-3400`), align strictly with scheduled line shutdowns!' },
      { term: 'Hard Stop Conditions & Recovery Hands Reserve', detail: 'Do NOT outrun your ability to drive/dispatch OOB hands! Limit total switches activating simultaneously per night to match available NOC + site remote-hands triage capacity (`e.g. <= 1–2 plants/night`, `concurrency 5–8 per wave`), and ABORT remaining waves automatically if `>1` switch enters `Recovery Required` or critical LACP/routing degrades.' }
    ],
    architectureDetails: [
      'Geographic 3-region rolling window design: Execute APAC (`UTC+8/+9`), EMEA (`UTC+1`), and AMER (`UTC-5/-6`) windows sequentially matching local off-peak hours and local language/remote-hands availability—never overload Central NOC across all 3 time zones concurrently!',
      'Catalyst Center Flex Ordering (`2.3.7+`): Release 2.3.7 enhanced sequential/parallel device grouping in SWIM; explicitly sequence Access stacks BEFORE or AFTER Distribution pairs depending on STP/LACP architecture so Distribution never reloads underneath actively rebooting Access stacks!',
      'Precondition & Risk Warning: Scheduling 300 switches across 15 unattended manufacturing sites in one single automated job overwhelms NOC escalation paths if an IOS-XE bug locks 10 sites in `Recovery Required` simultaneously.',
      'Deterministic Rollback / Wave Hold: A Stop Condition halts *unstarted downstream waves* instantaneously via Cancel/Pause in SWIM—preserving remaining healthy sites untouched while NOC focuses 100% on isolating/recovering the single failed pilot/wave.'
    ],
    cliConfigs: [
      {
        title: '50-Site / 2,000-Switch Enterprise SWIM Wave Blueprint (Synthetic Schedule)',
        platform: 'Cisco Catalyst Center 2.3.7.x SWIM Wave Runbook Standard',
        code: `WAVE 0 (Week 1 — Canary Pilot):   1x Friendly Office (PL-S02-OFC: 1x C9500, 3x C9300, 2x C9200L) -> 72h Soak Gate
WAVE 1 (Week 2 — Warehouses/Offices):  Non-24x7 sites (<100 switches/night, max 1-2 sites per local remote hands)
WAVE 2 (Week 3-5 — Manufacturing Plants): Pre-booked Plant Line-Maintenance Windows ONLY (local engineer ON-SITE/on-call!)
WAVE 3 (Week 6 — R&D & Core SVL Pairs): Staggered SVL Standby -> Failover Verify -> SVL Active (Zero dual-node concurrent reload!)

HARD STOP CONDITIONS (Mandatory Abort Criteria):
  [1] >= 1 Core/SVL switch fails post-check or enters ROMMON/Recovery Required -> STOP ALL!
  [2] >= 2 Access stacks in a wave fail reconnect within 25-min SLA -> HALT NEXT SITE!
  [3] New post-upgrade CRC/SFP errors, CPU >70%, or 802.1X ISE failure spike -> HALT ROLLOUT!`
      },
      {
        title: 'Post-Wave Automated Gate Calculation (Python Fleet Aggregator Concept)',
        platform: 'Python 3.11+ Wave Stop-Condition Evaluator',
        code: `def should_abort_campaign(wave_results: list[dict], max_recovery_failures: int = 1) -> tuple[bool, str]:
    recovery = [d["hostname"] for d in wave_results if d["state"] in ("Recovery Required", "Post-check Failed")]
    if len(recovery) >= max_recovery_failures:
        return True, f"ABORT TRIGGERED: {len(recovery)} switch(es) failed post-check/recovery: {recovery}"
    return False, f"PASS: All {len(wave_results)} wave switches completed cleanly."`
      }
    ],
    expected: 'Simulated evidence: 3-region staged campaign separates A/B distribution cores into staggered nights, enforces Ring 0 canary soak, and halts downstream waves automatically upon post-check failure.',
    comparisonTable: {
      title: 'Enterprise Campaign Sizing Variables Across Site Tiers',
      headers: ['Site Type (Of 50)', 'Maintenance Constraint', 'Pilot / Concurrency Rule', 'Local Hands Requirement'],
      rows: [
        ['**Manufacturing Plant (`MFG`)**', 'Strict scheduled line outage windows', 'Pre-stage 72h early; `max 4–6` stacks concurrent', '**Mandatory on-site or confirmed OOB console**'],
        ['**Logistics Warehouse (`WHS`)**', 'Night shift gaps (`02:00–05:00` local)', 'Slow `100M` WAN: `max 2` concurrent transfers', 'Verified OOB LTE / terminal server tested'],
        ['**Corporate Office (`OFC`)**', 'Weekend nights', 'Standard `6–8` switches concurrent per building', 'Standard L2 NOC + Monday AM floor walk'],
        ['**Data Center Core (`DC`)**', 'Dedicated Core CAB window', '`1` chassis / SVL member at a time (Sequential)', '**On-site DC engineer + TAC Proactive Case**']
      ]
    },
    troubleshooting: [
      {
        symptom: 'SWIM campaign stalls cleanly at 50% in `Warehouse-A` with `Pre-check Failed` after earlier EMEA waves passed cleanly',
        causes: ['Campaign failed to audit branch flash/duplex readiness ahead of maintenance week; `Warehouse-A` switches had `1.2x` flash remaining from uncleaned `.bin` bundles.'],
        resolution: ['Run automated **SWIM Upgrade Readiness Engine** (`labs/catc-swim-readiness-engine/`) across all 2,000 switches 7 days before ANY wave opens so non-ready switches get `install remove inactive` beforehand!']
      },
      {
        symptom: 'Both Distribution switches reload inside the same batch window, dropping an entire manufacturing hall for 14 minutes',
        causes: ['Automation grouped both `Dist-SW01` and `Dist-SW02` into one unordered SWIM task with `concurrency >= 2`.'],
        resolution: ['Partition redundant core/dist peers cleanly across **Wave A (odd/standby)** and **Wave B (even/primary)** with mandatory inter-wave LACP/OSPF verification gates!']
      }
    ],
    interviewQA: [
      { q: 'How would you structure a global firmware upgrade campaign across 2,000 switches spanning 50 manufacturing, office, and DC sites in 3 regions?', a: 'B1-B2: Stage images early, test a small canary pilot, upgrade in small regional waves keeping dual switches separated, and stop if anything fails. Senior Detail: Split Distribution 72h ahead via QoS-throttled daytime staging; start with a 3–5 switch multi-PID Canary + 72h soak; advance through Office/Warehouse waves into pre-booked plant outage windows with tested OOB console reserves; partition redundant Distribution/Core pairs strictly across Wave A/B with pyATS post-checks and automatic Abort thresholds.', difficulty: 'Principal' },
      { q: 'Why must "Recovery Reserves" (OOB console & local IT hands capacity) dictate your nightly SWIM concurrency limit?', a: 'Even with a 99.5% success rate across 2,000 switches, ~10 switches statistically hit flash, SFP, or ROMMON recovery issues—if you activate 400 switches in one night with only 2 OOB engineers, multiple plants can sit dark waiting for console cable intervention.', difficulty: 'Principal' },
      { q: 'What are three concrete Stop Conditions that must immediately halt downstream SWIM waves?', a: '(1) Any Core/Dist SVL failure or >=1–2 access stacks stuck in `Recovery Required`, (2) Post-check failure showing dropped BGP/OSPF peers or halved LACP EtherChannel links, or (3) Post-upgrade CRC/SFP errors or ISE 802.1X failure spike.', difficulty: 'Senior' },
      { q: 'What enhancement in Catalyst Center 2.3.7 helps prevent simultaneous dual-node outages during multi-switch SWIM?', a: 'Flexible sequential/parallel device grouping lets administrators isolate redundant distribution/core pairs sequentially while safely running independent access closets in bounded parallel batches.', difficulty: 'Senior' }
    ],
    labExercise: {
      title: 'Lab: Plan a Safe 2,000-Switch Wave Campaign Using SWIM Simulator',
      objectives: ['`#/academy/catalyst-center` SWIM Simulator Tab'],
      steps: [
        'Plan a `C9300-48UXM` wave across `PL` vs `ALL` countries adjusting maintenance window and concurrency until `Window Fit? = YES`.',
        'Review `Pilot / Wave-A / Wave-B` counts and Stop Criteria invariants.',
        'Inject `post-routing-fail` on the lead switch and verify Stop Condition abort logic triggers.'
      ]
    },
    references: [
      { label: 'Release Notes for Cisco Catalyst Center, Release 2.3.7.x', url: 'https://www.cisco.com/c/en/us/td/docs/cloud-systems-management/network-automation-and-management/catalyst-center/2-3-7/release_notes/b_cisco_catalyst_center_237_release_notes.html' },
      { label: 'Validated Profile: Manufacturing (Non-Fabric) Vertical', url: REFS.mfgProf }
    ]
  });

  addTopic(cisco, CAT, SUB_SWIM, {
    id: 'catc-swim-failure-taxonomy-state-machine',
    title: 'SWIM Failure Classification & FSM Integrity: Distribution vs Activation vs Reconnection vs Post-Routing Failures',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-18',
    designBrief: 'Diagnose distinct SWIM failure domains (`Pre-check`, `Distribution`, `Activation`, `Reboot/Reconnection`, `Post-check Routing/Interface`) without false retries or impossible state jumps.',
    tags: ['SWIM Failures', 'FSM', 'Distribution Failed', 'Activation Failed', 'Reconnection', 'Routing'],
    overview: 'Treating all failed SWIM tasks identically wastes maintenance windows! A **`Distribution Failed`** outcome (WAN disconnect or corrupted SHA-512 on flash) causes **no traffic-plane disruption** and never touches switch boot pointers; an **`Activation Failed`** (`auto-abort-timer` or syntax block pre-reload) cancels reload cleanly; a **`Reconnection Pending` timeout** means the switch rebooted yet management path (`OSPF`, `VTY ACL`, `SFP speed`) broke on the new OS; and **`Post-check Failed`** catches silent forwarding/uplink breaks while management IP still pings!',
    keyConcepts: [
      { term: 'Zero-Outage Pre-Reload Faults (`Missing Prerequisites`, `Pre-check Failed`, `Distribution Failed`)', detail: 'Traffic forwarding is 100% untouched! Typical triggers: `<2.5x` flash, `install commit` not finalized from prior upgrade, SCP blocked by firewall/ACL, or truncated file SHA-512 mismatch.' },
      { term: 'In-Window Activation & Reconnect Faults (`Activation In Progress`, `Reconnection Pending`, `Recovery Required`)', detail: 'Switch actively reloaded! Reconnect timeouts stem from: (a) genuine boot failure / `V-Mismatch` / ROMMON (`switch:` prompt), OR (b) switch booted cleanly into new OS yet management return route broke (BGP/OSPF bug, port-channel member suspended, DHCP Mgmt pool exhausted).' },
      { term: 'State-Machine Integrity (Forbidden State Jumps)', detail: 'In both Catalyst Center operational reality and our educational 15-state SWIM FSM, a device in `Distribution Failed` **CANNOT transition** directly to `Activation Scheduled` or `Completed`—it must remediate transfer prerequisites and succeed `Distributed` first!' }
    ],
    architectureDetails: [
      'Timeout false alarms on Catalyst 9300 8-member stacks or ROMMON bumps: Larger stacks take up to 12–18 minutes to boot all ASICs and negotiate StackWise ring; premature reconnection polls should check console / ping rather than blindly declaring permanent brick at minute 7!',
      'Uplink SFP transceiver negotiation regressions post-upgrade: Newer IOS-XE trains occasionally enforce stricter FEC (`RS-FEC`) or optical DOM checks on third-party/older 25G/10G optics—leaving uplink `notconnect`/`err-disabled` after reload!',
      'Precondition & Risk Warning: NEVER blindly click retry **Activate** on a switch stuck in `Reconnection Pending` or `Post-check Failed` until inspecting OOB console / `show logging`—blind double-reboots compound stack recovery!',
      'Deterministic Rollback: Connect via OOB console / LTE terminal server immediately when `Reconnection Pending` exceeds SLA; distinguish healthy boot w/ routing issue (fix interface/routing non-destructively) vs boot loop/ROMMON (boot prior `packages.conf` / golden image from flash).'
    ],
    cliConfigs: [
      {
        title: 'First-5-Minute OOB Console Triage When Switch Fails Reconnection Post-SWIM',
        platform: 'Cisco IOS-XE 17.12+ OOB Console & ROMMON Triage',
        code: `! Scenario A — Switch IS at IOS-XE EXEC prompt (OS booted, Mgmt path broken!):
show ip interface brief | exclude unassigned   ! Did VLAN/Trunk/Loopback come up?
show etherchannel summary                     ! Any Po1 leg in 'I' or 's'?
show ip route 10.255.10.50                    ! Can switch route back to Catalyst Center VIP?
show logging | tail 50                        ! Check SFP unsupported-transceiver / auth drops!

! Scenario B — Switch dropped to 'switch:' ROMMON prompt (Boot failure!):
dir flash:                                    ! Locate prior working packages.conf / .bin
! Boot prior golden backup directly from flash (verify exact file name in dir flash:):
boot flash:cat9k_iosxe.17.09.04a.SPA.bin`
      },
      {
        title: 'Educational 15-State SWIM Failure Classification Matrix',
        platform: 'Cisco Catalyst Center 2.3.7.x / 3.x Educational 15-State SWIM FSM',
        code: `Pre-Reload (0% Traffic Impact): Not Eligible | Missing Prerequisites | Pre-check Failed | Distribution Failed
In-Window Reload (Service Impact): Activation In Progress | Rebooting | Reconnection Pending
Post-Reboot Audit: Post-check Failed (Mgmt up, L2/L3 broken!) | Recovery Required (OOB console needed!)`
      }
    ],
    expected: 'Simulated evidence: 15-state SWIM FSM rejects invalid jumps (`Distribution Failed -> Completed`) and separates OOB Scenario A (IOS-XE up, uplink routing broken) from Scenario B (ROMMON `switch:` boot prompt).',
    comparisonTable: {
      title: 'SWIM Failure Taxonomy, Impact & Recovery Strategy',
      headers: ['Failure Stage', 'Traffic Impact?', 'Primary Diagnostic Clues', 'Immediate Response'],
      rows: [
        ['**Distribution Failed**', 'Zero outage', 'SCP/HTTPS timeout, SHA-512 error, ACL drop', 'Check Enterprise VIP reachability + retry Distribution daytime'],
        ['**Pre-check Failed**', 'Zero outage', 'Low `flash-N:`, unsaved config, degraded stack/SVL', 'Run `install remove inactive` / `wr mem` / fix member'],
        ['**Reconnection Timeout (OS Up)**', 'Site/uplink impacted', 'OOB shows IOS-XE up, uplink Po1/OSPF down', 'Inspect `show etherchannel` / SFP FEC / OSPF MTU on OOB'],
        ['**Reconnection Timeout (ROMMON)**', 'Full switch offline', 'OOB shows `switch:` prompt or `V-Mismatch`', 'Boot prior backup image from `flash:` via OOB console'],
        ['**Post-check Failed**', 'Partial app/port loss', 'Mgmt pings ok, `show ip bgp`/`ospf` neighbor lost', 'Inspect post-check diff; invoke `install rollback` or fix routing']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Switch finishes SWIM activation reboot cleanly in Catalyst Center (`Managed`), yet warehouse VoIP phones and plant APs stay dead',
        causes: ['SWIM reported `Activation Complete` / `Managed` over out-of-band link or single active leg while downstream PoE module (`show power inline`), 802.1X ISE link, or `Po2` trunk regressed (`Post-check Failed`).'],
        resolution: ['Always include service-plane checks (`show power inline`, `show authentication sessions count`, `show ip ospf neighbor`) inside SWIM Post-Checks before declaring success!']
      },
      {
        symptom: 'After SWIM Activation, switch stays in `Reconnection Pending` on controller, and OOB shows switch up on old OS `17.9.4a`',
        causes: ['IOS-XE `install activate auto-abort-timer` fired safely OR boot variable pointed to legacy image—rolling switch back cleanly, yet controller missed final SNMP trap during rollback window.'],
        resolution: ['Verify `show version` and `show install summary` via SSH/OOB, resync Inventory in Catalyst Center (`Sync`), and inspect `boot` variable / rollback cause in `flash:`.']
      }
    ],
    interviewQA: [
      { q: 'What happens operationally when SWIM image Distribution succeeds on 49 switches, yet Activation fails or times out on Switch #12?', a: 'B1-B2: The other 49 switches are unaffected, and Switch #12 depends on whether it rolled back cleanly or needs OOB console recovery. Senior Detail: First confirm via OOB console or ping whether Switch #12 actually crashed into ROMMON/V-Mismatch, rolled back automatically via IOS-XE abort timer, or booted the new OS cleanly while breaking its uplink SFP/OSPF management path (`Reconnection Pending`). Meanwhile, Stop Conditions halt further waves until Switch #12’s root cause is proven.', difficulty: 'Principal' },
      { q: 'Why can a switch transition straight back to operational traffic on the OLD IOS-XE version after an unsuccessful activation?', a: 'When upgrades leverage `install add ... activate auto-abort-timer` without immediate `commit`, failure to confirm `install commit` within the timer forces the switch to reload automatically back into its committed prior `packages.conf` set!', difficulty: 'Senior' },
      { q: 'How do you distinguish a `Distribution Failed` incident from a `Post-check Failed` incident during a night window?', a: '`Distribution Failed` occurs pre-reload (transfer/checksum/SCP failure) with no device reboot and no forwarding outage; `Post-check Failed` occurs AFTER reboot when management connectivity returned yet CLI assertions (`OSPF neighbor`, `EtherChannel`, `BGP`) mismatched baseline.', difficulty: 'Senior' },
      { q: 'Why is an explicit educational FSM preventing `Distribution Failed -> Completed` helpful when testing automation orchestrators?', a: 'Real orchestration state machines must enforce precondition invariants so bugs in retry scripts can never falsely stamp a switch `Completed` when its image never passed verification onto flash.', difficulty: 'Senior' }
    ],
    labExercise: {
      title: 'Lab: Trace All 11 Failure Scenarios Inside `#/academy/catalyst-center` SWIM FSM',
      objectives: ['`#/academy/catalyst-center` Tab 3'],
      steps: [
        'Test `interrupted-transfer`, `reconnect-timeout`, `post-routing-fail`, and `manual-intervention-required` in the Simulator.',
        'Compare final FSM states (`Distribution Failed` vs `Recovery Required` vs `Post-check Failed`).',
        'Review OOB console Scenario A (OS booted) vs Scenario B (ROMMON `switch:` prompt) playbooks.'
      ]
    },
    references: [
      { label: 'Cisco Catalyst 9000 Software Upgrade Guide (Install Mode)', url: REFS.iosxeUp },
      { label: 'Catalyst Center Base Automation Services Troubleshooting Guide', url: 'https://www.cisco.com/c/en/us/td/docs/cloud-systems-management/network-automation-and-management/dna-center/tech_notes/b_cisco_dna_center_base_automation_services_troubleshooting_guide.html' }
    ]
  });

  addTopic(cisco, CAT, SUB_SWIM, {
    id: 'catc-swim-rollback-boundaries-manual-recovery',
    title: 'SWIM Rollback Boundaries, `install rollback` Limits, Manual ROMMON Recovery & Change Evidence Audit',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-18',
    designBrief: 'Avoid assuming magic one-click SWIM undo by mastering exact IOS-XE `install abort`/`install rollback`, Catalyst Center Golden Re-Tag downgrade workflows, USB/TFTP ROMMON recovery, and immutable change audit trails.',
    tags: ['SWIM Rollback', 'install rollback', 'ROMMON Recovery', 'Change Evidence', 'Audit Trail'],
    overview: 'A dangerous myth in enterprise networking assumes Catalyst Center has an instant "Undo Firmware Upgrade" button for every failure! **Realistic truth:** Catalyst Center coordinates `install` / SWIM workflows, yet once `install commit` executes (or when a switch loses management reachability / enters ROMMON / hits stack `V-Mismatch`), **the controller cannot reach the dead box!** Reliable recovery requires understanding exact IOS-XE release `install` state rules, staging rollback `.bin` images cleanly, and exporting immutable Change Evidence reports.',
    keyConcepts: [
      { term: 'Pre-Commit Auto-Abort vs Post-Commit `install rollback`', detail: 'Before `install commit`, IOS-XE retains `auto-abort-timer` or `install abort`. After `commit`, IOS-XE `install rollback to id <base_id>` requires the older install point’s packages STILL present on flash (NOT wiped prematurely by immediate `install remove inactive`!) AND triggers another **full traffic-disrupting reload**!' },
      { term: 'Catalyst Center "Downgrade via Re-Marking Previous Golden" Limitation', detail: 'Re-tagging the older release as Golden in Image Repository allows Catalyst Center to push a standard downgrade wave ONLY if the switch remains **reachable & managed**! Dead/unmanaged/ROMMON switches strictly require OOB console recovery.' },
      { term: 'Immutable Change Evidence Package (Pre + During + Post)', detail: 'Every enterprise SWIM campaign must archive: pre-change Golden Config backup, pre-check CLI/Assurance baseline, SHA-512 hash log, exact activation timestamps, post-check diff (`show version`, `show install summary`, OSPF/BGP/LACP), and incident exceptions for SOC2/ISO-27001 audits.' }
    ],
    architectureDetails: [
      'NEVER run `install remove inactive` *immediately* after a successful activation inside the same night window: wait `7–14 days` of healthy soak before purging inactive rollback points, unless flash space urgently requires cleanup cleanly later!',
      'Stack `V-Mismatch` emergency recovery: When Member 2 boots mismatched version, ensure `software auto-upgrade enable` is set on Active or manually copy matching packages via console/USB (`flash-2:`) and sync reboot carefully.',
      'Precondition & Risk Warning: Downgrading across major IOS-XE trains (e.g. `17.15 -> 17.3`) may fail if ROMMON firmware updated forward permanently or newer CLI syntax (`startup-config`) fails legacy parser! Always test downgrade compatibility in Release Notes first.',
      'Deterministic Rollback: Retain prior committed base install point (`show install rollback`) + backed-up `startup-config` + `usbflash0:` emergency Golden `.bin` on-site at remote manufacturing plants lacking local TAC stock!'
    ],
    cliConfigs: [
      {
        title: 'IOS-XE Safe Rollback Verification & Post-Upgrade Soak Hygiene',
        platform: 'Cisco IOS-XE 17.12 / 17.15',
        code: `! Check available rollback IDs preserved on flash before running ANY cleanup!
show install rollback
show install summary

! Option 1 (Wait — prior to install commit / timer abort):
! install abort

! Option 2 (Post-commit — ONLY if prior base install point preserved on flash! Triggers reload):
! install rollback to base
! Confirm running config saved BEFORE rollback reload: write memory

! Option 3 (DO NOT run immediately night-of — run ONLY after 7-14 day healthy soak!):
! install remove inactive`
      },
      {
        title: 'Emergency ROMMON (`switch:`) TFTP / USB Recovery Workflow (Simulated)',
        platform: 'Cisco Catalyst 9300 IOS-XE 17.12+ ROMMON Recovery SOP',
        code: `# Console connected directly to switch: Prompt displays "switch:"
switch: dir usbflash0:
# Verify USB or flash holds known good golden .bin (e.g. cat9k_iosxe.17.09.04a.SPA.bin)
switch: boot usbflash0:cat9k_iosxe.17.09.04a.SPA.bin
# Once booted into EXEC, restore Install Mode cleanly via:
# install add file usbflash0:cat9k_iosxe.17.09.04a.SPA.bin activate commit`
      }
    ],
    expected: 'Simulated evidence: Preserving inactive `.pkg` files for 7–14 days enables fast `install rollback` on booted switches, while ROMMON recovery SOP restores `switch:` boot failures via local flash/USB.',
    comparisonTable: {
      title: 'SWIM Failure vs Realistic Rollback Capability',
      headers: ['Failure State', 'Can Catalyst Center Auto-Rollback?', 'Actual Recovery Mechanism'],
      rows: [
        ['Unreachable after reload (OS bug)', '**No** (controller lost IP reachability)', 'OOB console -> boot prior `packages.conf`/USB image + restore config archive'],
        ['Reachable with bad L2/routing bug post-commit', 'Partial (re-tag old Golden & schedule downgrade)', 'CLI `install rollback to id <X>` OR SWIM Golden downgrade (causes reload!)'],
        ['`activation auto-abort-timer` expires pre-commit', 'Native IOS-XE timer reverts autonomously', 'Switch reloads back to prior committed packages cleanly'],
        ['`ROMMON` / `V-Mismatch` on Stack Member', '**No** (requires physical/OOB access)', 'Local OOB console `boot flash:` / `usbflash0:` + `software auto-upgrade`']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Operations lead clicks `install rollback to base` after discovering a 17.12 routing bug 4 hours post-upgrade, and IOS-XE rejects `No rollback point found`',
        causes: ['Engineer ran `install remove inactive` immediately at the end of the maintenance script, deleting the prior committed sub-packages needed for `install rollback`!'],
        resolution: ['Copy prior Golden `.bin` back onto `flash:` via SCP/HTTPS (or USB) and execute full controlled `install add file ... activate commit` downgrade—updating SOP to forbid `install remove inactive` until `>= 7 days` soak!']
      },
      {
        symptom: 'Manufacturing plant switch stuck in `switch:` ROMMON 40 minutes after scheduled reload while NOC stays hours away',
        causes: ['Site lacked tested OOB console terminal server AND lacked a pre-positioned labeled `usbflash0:` golden `.bin` drive on-site.'],
        resolution: ['Mandate pre-tested OOB console access + labeled site emergency USB key holding the prior known-good Golden `.bin` + archived running-config prior to plant SWIM waves.']
      }
    ],
    interviewQA: [
      { q: 'Does Catalyst Center automatically roll back every failed SWIM firmware upgrade across 2,000 switches? Explain what actually happens.', a: 'B1-B2: No—controllers cannot auto-fix unreachable switches or stack crashes; OOB recovery is needed. Senior Detail: Catalyst Center cannot recover a switch once management connectivity or IOS-XE boot breaks (leaving `Reconnection Pending` or ROMMON). Rollback depends on IOS-XE `auto-abort-timer` (only pre-commit), preserving inactive rollback packages for `install rollback` (reloading again), or local OOB USB/TFTP restoration.', difficulty: 'Principal' },
      { q: 'Why should your SWIM runbook prohibit running `install remove inactive` at the end of maintenance night?', a: '`install remove inactive` deletes the previous version’s inactive `.pkg` files—destroying your fast local `install rollback to id <X>` fallback if an application regression appears 24 hours later! Wait 7–14 days of healthy soak before cleaning up.', difficulty: 'Principal' },
      { q: 'If a switch reaches `Completed` in SWIM, yet LACP breaks on an obscure trunk 2 days later, how can Catalyst Center downgrade it safely?', a: 'Re-designate the prior validated software release as Golden for that targeted site/switch cohort in Image Repository and run a scheduled Distribute + Activate downgrade wave (verifying Release Notes downgrade/ROMMON compatibility first!).', difficulty: 'Senior' },
      { q: 'What five artifacts belong inside an automated Change Evidence report after completing a 50-switch wave?', a: 'Export pre-change Golden Config hashes, Pre-Check CLI/neighbor baseline counts, SHA-512 image staging verification, exact wave transition logs (`taskId` + timestamps), and Post-Check neighbor/Assurance parity diffs.', difficulty: 'Senior' }
    ],
    labExercise: {
      title: 'Lab: Audit `install rollback` Prerequisites & Build Change Evidence Pack',
      objectives: ['IOS-XE `show install rollback` simulation', 'Pre-staged emergency `.bin` checklist'],
      steps: [
        'Trace why `install remove inactive` breaks instant `install rollback to id` until delayed post-soak.',
        'Document the 5-step USB/OOB ROMMON recovery checklist for unattended remote plants.',
        'Generate a simulated SWIM Change Evidence bundle from `catc-tools` or `labs/catc-change-report-generator/`.'
      ]
    },
    references: [
      { label: 'Cisco Catalyst 9000 Software Upgrade Guide (Install Mode)', url: REFS.iosxeUp },
      { label: 'Cisco Catalyst Center Administrator Guide, Release 2.3.7.x', url: REFS.admin237 }
    ]
  });

  addTopic(cisco, CAT, SUB_SWIM, {
    id: 'catc-swim-post-upgrade-routing-l2-reconciliation',
    title: 'Post-Upgrade L2/L3 Faults: Routing Adjacency Regressions, Optics FEC Drops & Post-SWIM Inventory Resync',
    level: 'Principal',
    studyTime: '2 hrs',
    reviewDate: '2026-12-18',
    designBrief: 'Diagnose silent post-SWIM failures where switches ping cleanly yet lose BGP/OSPF peers, hit 25G SFP28 FEC mismatches, or report stale OS versions on Catalyst Center dashboards due to skipped resync.',
    tags: ['Post-Upgrade', 'OSPF', 'BGP', 'SFP28 FEC', 'Inventory Resync', 'Reconnection'],
    overview: 'Even when Catalyst Center SWIM marks Activation **Succeeded** and the switch rejoins `Managed`, real production networks can break subtly: new IOS-XE defaults tighten 25G `RS-FEC` negotiation on third-party DACs/SFP28s, asymmetric MTU/BFD regressions drop OSPF/BGP peers, or Catalyst Center itself fails the post-activation inventory resync leaving dashboards displaying the **old software version**!',
    keyConcepts: [
      { term: 'Why Management Pings Pass While BGP/OSPF/Clients Drop Post-Reload', detail: 'In dual-uplink Distribution cores, Loopback0/Management still routes over Link-A while Link-B’s 25G SFP28 transceiver (`fec auto` vs `cl91`) fails link-up on new OS code—halving ECMP capacity or blackholing specific VRF paths!' },
      { term: 'Incorrect Software Version Displayed After Successful Upgrade', detail: 'Immediately post-reboot, SSH/SNMP `show version` reports `17.12.4`, yet Catalyst Center Inventory keeps displaying `17.9.4a` until the delayed post-upgrade Inventory Resync completes (or fails silently if VTY ACL/SNMP timeout occurred during heavy CPU boot load!).' },
      { term: 'Automated PyATS / Command Runner Parity Diff Gate', detail: 'Compare exact pre-change vs post-change counts for: up-interfaces (`show int status | count connected`), OSPF neighbors (`FULL`), BGP `Established` peers, active LACP `P` ports, and CRC deltas!' }
    ],
    architectureDetails: [
      'Boot-time CPU soak discipline: Right after a C9300/C9500 boots (`0–5 min`), IOSd processes, 802.1X authenticators, and OSPF LSA pacing spike CPU temporarily; wait `3–5 minutes` post-reconnection before triggering final PyATS/Command Runner parity checks to avoid transient false alerts.',
      'Precondition & Risk Warning: Never accept Catalyst Center’s "Device Reconnected" green icon alone as final wave sign-off across distribution/WAN edge switches—verify full routing table size (`show ip route summary`) and optic Rx levels (`show interfaces transceiver detail`).',
      'Deterministic Rollback: Capture full pre-upgrade transceiver FEC + BGP/OSPF summary baselines (`labs/catc-change-report-generator/`); if an unresolvable optic/protocol regression impacts production after minor troubleshooting (`fec cl91/off` check), invoke controlled rollback immediately within the change window.'
    ],
    cliConfigs: [
      {
        title: 'Post-Activation Parity & Regression Triage Commands (IOS-XE)',
        platform: 'Cisco IOS-XE 17.12 / 17.15',
        code: `! Execute after 3-5 min boot stabilization window (Automated via Command Runner / pyATS)
show version | include IOS XE Software|System image
show interfaces status | include notconnect|err-disabled
show etherchannel summary
show ip ospf neighbor
show bgp all summary
show platform hardware fed switch active fwd-asic drops exceptions

! If 25G uplink stayed down post-upgrade (FEC alignment check):
show interfaces TwentyFiveGigE1/0/49 capabilities | include FEC`
      },
      {
        title: 'Automated Pre vs Post Routing/Interface Parity Diff Logic (Python)',
        platform: 'Python 3.11+ Post-Check Assertion',
        code: `def check_post_upgrade_parity(pre: dict, post: dict) -> list[str]:
    alerts = []
    if post["up_ports"] < pre["up_ports"]:
        alerts.append(f"LOST INTERFACES: {pre['up_ports']} -> {post['up_ports']}")
    if post["ospf_full"] < pre["ospf_full"]:
        alerts.append(f"LOST OSPF NEIGHBORS: {pre['ospf_full']} -> {post['ospf_full']}")
    if post["bgp_est"] < pre["bgp_est"]:
        alerts.append(f"LOST BGP PEERS: {pre['bgp_est']} -> {post['bgp_est']}")
    if post["crc_errors"] > pre["crc_errors"] + 5:
        alerts.append(f"NEW CRC SPIKE: {pre['crc_errors']} -> {post['crc_errors']}")
    return alerts`
      }
    ],
    expected: 'Simulated evidence: Automated pre/post diff reconciles `OSPF`/`BGP` neighbor states, `EtherChannel` bundle flags (`P`), `spanning-tree` roots, and transceiver DOM levels immediately after activation reload.',
    comparisonTable: {
      title: 'Post-Upgrade Symptom -> Diagnostic Check -> Fix',
      headers: ['Post-Reload Anomaly', 'Controller View', 'Root Cause & Fix'],
      rows: [
        ['UI shows old OS version after `Completed`', 'Incorrect SW compliance red', 'Post-activation Resync throttled/skipped -> trigger Inventory Resync manually'],
        ['25G/100G uplink down between `C9500` & firewall', '`Degraded` health / lost path', 'OS changed default `fec` -> verify `fec auto`/`cl91` parity across both ends'],
        ['Users lose specific subnets; switch pings ok', 'UI shows Reachable!', 'OSPF/BGP peer stuck in `EXSTART` / denied -> run pre/post neighbor diff']
      ]
    },
    troubleshooting: [
      {
        symptom: 'All 20 switches upgraded cleanly over Saturday night (`show version` confirms `17.12.4`), yet Catalyst Center Compliance UI still marks 4 of them `17.9.4a` Non-Compliant on Monday',
        causes: ['Automatic post-SWIM inventory sync timed out during simultaneous multi-switch reboot storm, leaving the Catalyst Center database holding stale pre-upgrade `softwareVersion`.'],
        resolution: ['Select the 4 switches in `Provision > Inventory`, run **Actions > Inventory > Resync Device**, confirm `collectionStatus === "Managed"` and `17.12.4` reflected cleanly.']
      },
      {
        symptom: 'Distribution C9500 upgrades cleanly, pings Catalyst Center, yet drops WAN peer OSPF adjacency after reboot',
        causes: ['Upgraded IOS-XE tightened interface MTU / BFD check or newly enforced `passive-interface` / crypto key syntax change.'],
        resolution: ['Run `check_post_upgrade_parity()` against pre-change baseline, inspect `show ip ospf interface` / `show logging`, remediate or roll back cleanly inside window.']
      }
    ],
    interviewQA: [
      { q: 'Why can Catalyst Center report an upgraded switch as `Reachable` after SWIM activation while half a factory has lost routing connectivity?', a: 'B1-B2: Management IP reachability works over one remaining path while routing or another uplink broke. Senior Detail: Loopback0 often stays reachable via a secondary link while a primary OSPF neighbor, BGP session, or 25G SFP28 link (`FEC` mismatch) fails to recover on the new OS. Only automated pre/post routing & interface parity diffs prove zero regression.', difficulty: 'Principal' },
      { q: 'After upgrading 50 switches via SWIM, why might 3 switches still display the OLD software version inside Catalyst Center Inventory?', a: 'Either the automated post-activation Inventory Resync encountered a transient VTY/SNMP timeout during boot CPU convergence and failed silently (`Partial Collection Failure`), or scheduled sync hasn’t re-polled those UUIDs yet.', difficulty: 'Senior' },
      { q: 'Why should post-upgrade parity checks wait 3–5 minutes after initial switch ping returns?', a: 'LACP port-channels, OSPF SPF/LSA exchange, BGP hold/establishment, and 802.1X EAPoL re-authentication take 2–4 minutes post-boot to reach steady state; instant polls trigger false failures.', difficulty: 'Senior' },
      { q: 'What optical layer regression should you watch for when upgrading 25G Catalyst 9300/9500 uplinks to newer IOS-XE builds?', a: 'Watch `RS-FEC` vs `BASE-R` (`cl91`/`cl74`/`off`) negotiation defaults and stricter Cisco DOM SFP validation on non-Cisco / older AOC/DAC cables (`err-disabled` or silent link down).', difficulty: 'Principal' }
    ],
    labExercise: {
      title: 'Lab: Run Automated Pre/Post Parity Check on Routing & Interface Counts',
      objectives: ['Offline pre-change and post-change JSON metric dictionaries'],
      steps: [
        'Run `check_post_upgrade_parity()` with intact vs degraded (`lost 1 OSPF peer`, `+20 CRC`) post-upgrade fixtures.',
        'Add check for `collectionStatus == "Managed"` and `softwareVersion == golden_target` post-resync.',
        'Verify abort/rollback trigger criteria.'
      ]
    },
    references: [
      { label: 'Cisco Catalyst Center User Guide — Manage Your Inventory', url: REFS.invCh11 },
      { label: 'Cisco Catalyst 9000 Software Upgrade Guide (Install Mode)', url: REFS.iosxeUp }
    ]
  });
})();
