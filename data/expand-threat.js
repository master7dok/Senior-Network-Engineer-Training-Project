{
  const platform='PAN-OS 12.1 • isolated licensed lab or tabletop, check service subscriptions';
  const docs='https://docs.paloaltonetworks.com/';
  window.addCases('palo-alto','Inspection services • coverage and evidence',[
    {
      id:'pan-profile-coverage', title:'Measure inspection coverage after a FortiGate migration',platform,
      source:docs+'network-security/security-policy/administration/security-profiles/security-profile-groups',
      why:'A migrated allow rule can pass its connectivity test with essential inspection missing. Security Profile Groups bundle inspection choices for reuse. A group name alone cannot establish what was attached, which content was visible or which subscriptions were active.',
      flow:'client 192.0.2.10 → matched Security allow → attached profile group → applicable inspection engines → service logs → 198.51.100.20',
      config:'1. Inventory source policy intent by traffic direction, application, inspection function and logging requirement. Map functions rather than copying vendor profile names.\n2. In Objects > Security Profile Groups create lab-outbound from reviewed lab profiles. Record Anti-Spyware, Vulnerability Protection, Antivirus, URL Filtering and WildFire Analysis assignments separately.\n3. Under Policies > Security > Actions choose Group on a narrow logged test allow. Preview the diff and commit on an isolated firewall.',
      verify:'test security-policy-match from trust to dmz source 192.0.2.10 destination 198.51.100.20 protocol 6 destination-port 80\nshow system info',
      expected:'Synthetic review: match selects lab-web, its Actions panel references lab-outbound, and installed content versions are recorded. An ordinary HTTP 200 confirms transport only. No Threat event is expected merely because the group exists.',
      fault:'An earlier temporary application rule without the intended group receives the traffic. The correctly configured migrated rule has no hits.',
      diagnose:'Correlate actual end logs with rule name and application. Inspect the selected rule’s effective group, each member profile and service entitlements. Determine whether TLS limits visibility. Separate missing attachment from absence of a log-worthy event.',
      lab:'Build a three-row matrix for HTTP, encrypted HTTPS and DNS. For each record matched rule, expected profile, observable metadata and evidence still missing. Use an empty disposable HTTP directory and a second client .11 outside the allow. Score the migration against both connectivity and inspection requirements.',
      rollback:'Reinstate the approved baseline rule assignment if coverage differs. Verify the prior rule and controls on fresh sessions. Do not edit a shared group for a one-site experiment.',
      qa:[['How do you prove feature parity across vendors?', 'Translate each requirement into an expected behavior and independent acceptance evidence. Compare policy scope, direction, visibility and licensing before signing off a mapping.'],['Does attaching a profile group automatically expose encrypted payloads?', 'No. The group selects inspections. What each service can inspect depends on traffic type and available visibility, including applicable decryption policy.']]
    },
    {
      id:'pan-wildfire-report',title:'Explain a missing benign WildFire submission record',
      platform:'PAN-OS 12.1 • WildFire reporting worksheet, no upload required',
      source:docs+'advanced-wildfire/administration/monitor-wildfire-activity/configure-wildfire-submissions-log-settings/enable-logging-for-benign-and-grayware-samples',
      why:'File forwarding, analysis verdict and local log reporting are separate stages. Benign reporting can be disabled. A blank log view therefore cannot establish whether a permitted business document was analyzed. Even harmless documents can carry confidential metadata.',
      flow:'eligible transfer → matching rule and analysis profile → forwarding decision → verdict → reporting selection → local and forwarded logs',
      config:'Paper exercise. Do not submit files or connect to a cloud tenant.\n1. Record approved file classes, direction, analysis destination and data-handling owner for a hypothetical pilot.\n2. In the worksheet compare a matched WildFire Analysis profile with the firewall WildFire settings for Report Benign Files.\n3. Model changing reporting for one pilot only. Estimate the additional log volume before proposing a rollout.',
      verify:'show wildfire status\n# Offline alternative: compare the case records in the exercise',
      expected:'Synthetic records: case A has a benign file verdict and reporting off, so no benign entry is expected. Case B has reporting on and a benign file verdict. Check the local submission log before the collector. Connectivity status alone does not establish a per-file verdict.',
      fault:'A monitoring dashboard counts only forwarded log records. An analyst concludes that no files were analyzed after a reporting change.',
      diagnose:'Identify the specific traffic rule and profile, file eligibility and transfer visibility, then distinguish service availability from analysis evidence. Review report settings, verdict time, local filters and delivery to the collector in that order.',
      lab:'Compare A and B with case C, a benign email link. The cited procedure excludes benign email-link logging even with benign file reporting enabled. Add case D where a local record exists but the collector lacks it. Assign the next investigation owner to each case without generating any files.',
      rollback:'Discard the simulation. For an approved reporting pilot restore the prior reporting selection and confirm retention capacity, leaving analysis and protection settings unchanged.',
      qa:[['Can you certify that a specific file was forwarded from a healthy service status?', 'No. Request a permitted transaction-level record and correlate the profile and analysis evidence. Report unknown when those records are unavailable.'],['What is the cost of enabling benign reporting widely?', 'It can increase log volume, retention costs and exposure of metadata. Measure a limited pilot and agree who may access the data.']]
    },
    {
      id:'pan-url-actions',title:'Reconcile URL logs with a successful browsing test',
      platform:'PAN-OS 10.2 category action reference • confirm controls and URL entitlement on installed release',
      source:docs+'ngfw/help/10-2/objects/objects-security-profiles-url-filtering/url-filtering-categories',
      why:'Site Access actions allow and alert both permit browsing, but alert provides URL log visibility. Security-rule session logging is separate. A page may also create many resource requests, so page loads, sessions and URL records are different units.',
      flow:'browser → Security rule → URL profile category and Site Access action → permitted response → URL event if configured',
      config:'1. Prepare an isolated HTTP server 198.51.100.20 serving a static test page as catalog.example.test. Define a lab custom URL category for this host.\n2. Clone a lab URL profile and attach it only to the 192.0.2.10 test rule. Compare Site Access allow with alert while preserving the original credential controls.\n3. Log sessions at end. Record container-page settings and the exact local time for each request.',
      verify:'curl -i --resolve catalog.example.test:80:198.51.100.20 http://catalog.example.test/\n# On PAN-OS after the transaction\nshow system info',
      expected:'Illustrative: both runs return the same page. Site Access allow alone does not create an unblocked URL event. Alert should produce a matching URL record for the eligible page. Session logs may be present in both trials.',
      fault:'The operator changed the credential submission column rather than Site Access. The static page never submits credentials and URL visibility does not improve.',
      diagnose:'Inspect the active rule and attached profile, actual matched category, relevant action column and URL log filters. Confirm that the request reached the server instead of a browser cache. Review container-page filtering before comparing counts.',
      lab:'Use a simple index.html page with no external resources, authentication or forms. Record time, category, action, HTTP result, Traffic record and URL record for both trials. Add a local stylesheet and predict why one user action can produce more than one request.',
      rollback:'Restore the original profile assignment, remove the disposable category after checking references and stop the test listener. Keep only anonymized counts.',
      qa:[['Would Log at Session End replace URL alerts?', 'It supplies session context. URL visibility depends on the URL profile actions and logging controls, so the two records answer different questions.'],['Why use a local HTTP page for this comparison?', 'It controls the content and removes TLS visibility as a confounding variable. HTTPS needs a separate approved visibility test.']]
    },
    {
      id:'pan-dns-evidence',title:'Why a DNS dashboard cannot count every client lookup',
      platform:'PAN-OS 12.1 • DNS Security and logging entitlements vary',
      source:docs+'dns-security/administration/monitor-dns-security/view-dns-security-logs',
      why:'A recursive resolver can satisfy a query from cache, an upstream firewall may see only the resolver identity, and DNS Security telemetry forwards a subset of queries. A portal total is therefore a poor denominator for branch DNS availability.',
      flow:'Linux guest 192.0.2.10 → resolver 192.0.2.53 → upstream firewall → authoritative test zone | separate telemetry and log forwarding',
      config:'1. On a closed bench serve catalog.example.test A 198.51.100.20 with a 120-second TTL behind a caching resolver. Record whether the firewall sits before or after recursion.\n2. Review the matching DNS allow, attached Anti-Spyware settings and current subscription.\n3. On the worksheet separate local Threat logs, optional PAN-OS 12.1 DNS Security logging and service-side telemetry. Record viewer capabilities for benign entries.',
      verify:'dig @192.0.2.53 catalog.example.test A +noall +answer\ndig @192.0.2.53 catalog.example.test A +stats',
      expected:'Simulated: two guest queries, one upstream request for the A record when the second answer is cached. A benign record may be absent from the chosen viewer. The closed lab sends nothing to cloud services.',
      fault:'An operations report divides recorded DNS Security events by total endpoint requests and interprets the difference as packet loss.',
      diagnose:'Align time windows and query types. Compare client response status, resolver query logs and upstream counts separately. Identify the observed source, cache behavior, optional log settings and viewer limitations. Use direct synthetic response measurements for availability.',
      lab:'Model 100 client requests, 80 cache hits, 20 upstream queries and 6 telemetry records. Compute cache hit rate and explain why neither 14 nor 94 missing records proves failed DNS responses. Propose a separate endpoint success-rate measure.',
      rollback:'Return test-zone TTL and forwarding settings to baseline. Dispose of local test records after the exercise. Preserve approved production logging settings.',
      qa:[['What does an upstream log identifying only the resolver prove?', 'It describes the source visible at that boundary. Correlate resolver transactions or client-side evidence before assigning a request to an endpoint.'],['How would you measure DNS service reliability?', 'Use timed controlled lookups from each client segment. Track expected answer, status, latency and timeout counts independently from threat telemetry.']]
    },
    {
      id:'pan-threat-review',title:'Review a suspected inspection false positive without weakening the fleet',
      platform:'PAN-OS 12.1 • Threat Prevention decision exercise, no live exception',
      source:docs+'advanced-threat-prevention/administration/configure-threat-prevention/create-threat-exceptions',
      why:'A new content release and a failed business transaction can coincide without one causing the other. A shared profile exception can affect many sites. Establish the exact event, scope and business impact before sending an exception request for review.',
      flow:'synthetic application event → matched rule and profile → event identifier and content version → owner review → retest or escalation',
      config:'Tabletop only. Keep enforcement unchanged.\n1. Record the test application, timestamp, transaction outcome and firewall session reference.\n2. Match the event to the profile type, configured action and installed content version. Inventory every policy using that profile.\n3. Prepare an evidence package for application and vendor review with an owner, expiration date, validation criteria and reversal plan. Do not submit confidential payloads.',
      verify:'show system info\nshow jobs all',
      expected:'Synthetic incident: update 08:00, failed request 08:05, overlapping event 08:05 under a different session and destination. Temporal overlap alone fails the attribution test.',
      fault:'A team proposes changing the shared profile because a dashboard spike coincides with ERP failures at one factory.',
      diagnose:'Compare successful and failed transactions with consistent source, application and endpoint. Match event action and session identity, accounting for time zones. Check application release history, origin health and certificate validity. Confirm supported actions for the specific profile type.',
      lab:'Build a case table with one unrelated alert, one server HTTP 503 and one correlated blocking decision. Identify which merits vendor investigation and what evidence is still missing before declaring a false positive. Use only these synthetic records.',
      rollback:'No device changes are made. Close an unsupported exception request with evidence. For an existing approved pilot require its owner to verify baseline restoration and repeat the benign application test.',
      qa:[['Why does a correlated block still require investigation?', 'It establishes which control interrupted the session. Determining whether the decision was incorrect requires application context and vendor analysis.'],['What would you say during an outage bridge?', 'State the affected transaction, confirmed observations and remaining uncertainty. Assign evidence collection and a review deadline before considering any scoped change.']]
    }
  ]);
}
{
  const platform='PAN-OS 12.1 • authorized isolated lab or tabletop';
  const docs='https://docs.paloaltonetworks.com/';
  const tls=docs+'network-security/decryption/administration/';
  window.addCases('palo-alto','TLS and release engineering • migration acceptance',[
    {
      id:'pan-tls-triage',title:'Investigate a TLS failure spike after an application release',platform,
      source:tls+'monitoring-decryption/decryption-monitoring-tools',
      why:'A failure count can rise simply because traffic grew. Comparing failures per attempted session and then grouping by hostname, error family and client build separates a local regression from a capacity problem. One failed transaction can generate several retries.',
      flow:'client → forward proxy handshake → independent origin handshake → Decryption log reason → affected application cohort',
      config:'1. Prepare a synthetic service reports.example.test at 198.51.100.20 with a trusted lab chain and an existing authorized decryption pilot. Do not change protocol minimums.\n2. Record equal pre-release and post-release windows in ACC SSL Activity. Group failures by reason and SNI when available.\n3. Drill into matching Decryption log entries. Preserve only timestamp, failure stage, application version and test identity.',
      verify:'openssl s_client -connect 198.51.100.20:443 -servername reports.example.test -verify_hostname reports.example.test -verify_return_error -CAfile lab-ca.pem',
      expected:'Synthetic: 20 failures in 1,000 attempted sessions before, 60 in 6,000 after. Overall failure rate fell from 2% to 1%. A single upgraded cohort can still be worse.',
      fault:'An engineer interprets the tripled count as proof of appliance saturation. The new client cohort actually accounts for 45 failures in 300 attempts.',
      diagnose:'Calculate the cohort rate and compare with unaffected users. Inspect certificate versus protocol and resource reasons. Compare origin-side service evidence with client-facing validation. The client probe observes only the presented certificate, not each upstream negotiation.',
      lab:'Compute 45/300 and 15/5700 separately. Explain the effect of traffic mix. Draft a status report distinguishing session failure rate from unique user impact and identify the next two samples you need before escalation.',
      rollback:'Retain baseline TLS policies. On a disposable runner return to the last validated client image if necessary and repeat both cohort and service probes. Confirm the rate falls with comparable volumes.',
      qa:[['What if no SNI appears?', 'Correlate time, destination tuple, application and endpoint release. Missing SNI alone does not establish a handshake failure reason.'],['Which result would support an appliance capacity investigation?', 'Look for resource-related errors across unrelated destinations correlated with load and observed platform pressure rather than a single application build.']]
    },
    {
      id:'pan-tls-boundary',title:'Decide whether a TLS incompatibility warrants an exception',platform,
      source:tls+'decryption-exclusions',
      why:'Certificate pinning or mutual authentication may depend on the original peer relationship. A browser can trust an enterprise proxy while a purpose-built client requires a particular key or an end-to-end client certificate. Technical incompatibility and approved privacy boundaries require separate evidence.',
      flow:'managed client → TLS peer identity requirement → inspection boundary → origin authentication → business approval and monitoring',
      config:'Tabletop design review only. Preserve the existing controls.\n1. Document client version, application owner, expected server identity and whether client certificates are required.\n2. Inventory existing decryption policy, profile and exclusion ownership. Distinguish documented technical exclusions from an organizational privacy policy.\n3. Require an evidence-backed scope, alternative monitoring, accountable owner and review date for any proposed change.',
      verify:'openssl x509 -in lab-server.pem -noout -subject -issuer -dates -ext subjectAltName\nopenssl verify -purpose sslserver -CAfile lab-ca.pem lab-server.pem',
      expected:'Illustrative: the supplied public leaf verifies successfully. This confirms only the offline chain for that fixture. It cannot prove the application accepts the substituted peer or that mutual authentication completes.',
      fault:'A business application stops after an update. A successful browser test is used to dismiss the application owner’s report.',
      diagnose:'Compare OS trust with the application trust source and vendor requirements. Inspect existing failure records and origin authentication logs. Rule out expiry, absent intermediates and incorrect hostnames before classifying a technical incompatibility.',
      lab:'Classify three paper incidents: an expired origin, documented mandatory mutual authentication and an approved privacy boundary. Assign a remediation owner and required evidence to each. Explain why a shared hosting domain makes broad exceptions especially risky.',
      rollback:'Keep the original policy during the review. For a previously approved exception, schedule a compatibility retest and confirm that inspection is restored when the dependency is retired.',
      qa:[['Why prefer fixing an incomplete chain?', 'The origin owner can correct the trust defect for every client. Exempting the service would leave the underlying chain problem unresolved.'],['How do you document residual risk?', 'Identify the lost inspection capability, authorized applications, compensating endpoint and server evidence, review owner and condition for retirement.']]
    },
    {
      id:'pan-upgrade-ha',title:'Build stop conditions for a rolling HA maintenance window',
      platform:'PAN-OS 11.1 physical firewall HA upgrade guide • historical rehearsal, check the exact target guide',
      source:docs+'pan-os/11-1/pan-os-upgrade/upgrade-pan-os/upgrade-the-firewall-pan-os/upgrade-an-ha-firewall-pair',
      why:'Two healthy peers do not guarantee that either can carry peak traffic independently. A rolling upgrade temporarily reduces redundancy. A successful reboot with broken routing is a failed stage even if the software version is correct.',
      flow:'A active / B passive → B forwarding while A maintained → A returns passive → A proven forwarding → B maintained → healthy pair',
      config:'Disruptive sequence modeled on paper only.\n1. Record backups, independent console access, exact supported upgrade hops, content prerequisites, preemption setting, synchronization and single-peer capacity.\n2. In the cited 11.1 workflow model preemption disabled and a controlled suspension of original active A. Verify B carries traffic before maintenance on A.\n3. Model A returning to passive, a controlled handover back to A and maintenance on B only after A passes service checks. Repeat the vendor decision process at each supported hop.',
      verify:'show high-availability state\nshow system info\nshow routing route\nshow vpn ipsec-sa',
      expected:'Synthetic checkpoint: A returns on the intended build and B remains active. After handover A forwards branch traffic, restores required adjacencies and carries the test application before B is released for maintenance.',
      fault:'After the first handover a critical remote prefix disappears. The maintenance lead wants to proceed because HA roles look correct.',
      diagnose:'Stop the second upgrade. Compare the known-good route list, peer state, interface paths and application probes. Establish which peer is currently safe to carry traffic. Check permitted mixed-version behavior against the exact release guide.',
      lab:'Allocate a 90-minute window with 25 minutes reserved for recovery. At minute 52 the remaining work requires 20 minutes plus validation. Make the go/no-go decision. Prepare a communication update naming the working peer and outstanding fault.',
      rollback:'Preserve the healthy forwarding peer. Use the exact release recovery procedure and version-compatible backups in the rehearsal. Restore approved preemption only after both peers and all critical services meet baseline.',
      qa:[['Would you always upgrade the passive firewall first?', 'Follow the platform and release workflow. The cited procedure first transfers forwarding off the original active member and upgrades that member while it is suspended.'],['Why stop at minute 52?', 'Only 13 minutes remain before the recovery reserve. Even the estimated work exceeds that budget before validation begins.']]
    },
    {
      id:'pan-software-stage',title:'Distinguish a staged image from a safe upgrade path',platform,
      source:docs+'ngfw/help/12-1/device/device-software',
      why:'Available, downloaded, installed and running are different software states. A local image can still lack a required dependency or fail signature validation. Isolated plants also need a controlled transfer and a recovery plan independent of the update service.',
      flow:'approved release and prerequisites → authorized staging → dependency and signature checks → maintenance gate → observed running build',
      config:'Read-only rehearsal. Do not install or restart.\n1. Record hardware model, current version, management compatibility, subscriptions, content versions, free space and time source.\n2. In Device > Software compare the running marker, local availability, dependency details and job results. Read release notes separately for manually staged images.\n3. Build a version-specific path from the supported upgrade documentation. Mark missing dependencies, unresolved issues or absent recovery access as blockers.',
      verify:'show system info\nshow clock\nshow system disk-space\nshow jobs all',
      expected:'Synthetic inventory: target present locally, running build unchanged, mandatory content dependency missing. Readiness is HOLD. A successful staging job does not mean the firewall runs the target.',
      fault:'A plant firewall reports signature validation trouble after a prolonged power outage. Its displayed date is years behind the approved time source.',
      diagnose:'Verify clock and approved synchronization, image provenance and transfer integrity. Check available space and dependency status separately. Do not bypass signing checks or claim a supported direct jump from image availability.',
      lab:'Create a four-row checklist for a current image, target image, prerequisite content and recovery backup. Model one missing item at a time. For a disconnected site assign an owner for staging and an independent reviewer for compatibility evidence.',
      rollback:'Before installation stop at the current known-good release. Keep approved recovery images and compatible backups. After an actual change use only the release-specific vendor recovery procedure.',
      qa:[['Why can an uploaded image have no release-notes link?', 'The Device Software interface treats manually uploaded software differently. Retrieve the corresponding release notes through the approved documentation process before authorization.'],['What proves a rollout completed?', 'Observe the running build on each device, completed jobs, expected configuration and service checks. Image presence is only a staging result.']]
    },
    {
      id:'pan-optimizer-migration',title:'Retire a broad TCP/443 rule without losing month-end traffic',platform,
      source:docs+'ngfw/administration/app-id/security-policy-rule-optimization',
      why:'A migrated port-based rule can combine interactive applications, scheduled jobs and unidentified sessions. Policy Optimizer uses end-of-session logging to avoid transient application counts. An incomplete observation period can make a required monthly workflow look unused.',
      flow:'legacy service rule → completed session evidence → application owner review → narrow pilot rule above legacy → residual traffic review',
      config:'1. Model a legacy 192.0.2.0/24 to 198.51.100.20 TCP/443 rule. Confirm Log at Session End and document the available observation period.\n2. Review Policies > Security > Policy Optimizer for observed applications. Reconcile scheduled jobs, dependencies, approved ports and undecoded sessions with owners.\n3. On an isolated clone design a narrower rule for .10 above the original, retaining logging and inspection. Keep the existing fallback visible until the owner and validation gates are met.',
      verify:'show session all filter source 192.0.2.10 destination 198.51.100.20\nshow system info',
      expected:'Synthetic inventory: interactive traffic moves to the pilot rule. A month-end job remains on the original rule. Active session output is an instant observation, so compare with completed Traffic log history before proposing retirement.',
      fault:'Only session-start logging was enabled for most of the review period. The team mistakes sparse application history for low usage.',
      diagnose:'Check when end logging began, whether long sessions have closed, content version and visibility. Compare actual business cycles with the data window. Investigate residual applications and previously unknown ports without automatically approving every observed application.',
      lab:'Use a worksheet with daily interactive HTTPS, a month-end export and a quarterly maintenance job. At day 14 decide which workflows have representative evidence. Add an unauthorized application as a negative control and specify what must be denied in the final design.',
      rollback:'If the pilot breaks an approved dependency, restore the reviewed baseline on the clone and retest. Document the missing dependency before preparing another migration. Require explicit review before retiring any live fallback.',
      qa:[['Why is zero residual traffic for a week insufficient?', 'The observation window may omit month-end jobs, long-running sessions or disconnected sites. Compare with the business calendar and confirm logging coverage.'],['Why not permit every observed application?', 'Traffic history describes use, not authorization. Obtain owner approval, review dependencies and test denied flows before narrowing the original rule.']]
    }
  ]);
}
