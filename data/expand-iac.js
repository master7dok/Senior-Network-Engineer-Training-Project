window.addCases("automation", "Model-driven configuration safety", [
  {
    "id": "netconf-confirm-window",
    "title": "NETCONF • Recover an interrupted candidate commit",
    "platform": "RFC 6241 §8.4 • :candidate and :confirmed-commit:1.1, no persistent token",
    "source": "https://www.rfc-editor.org/rfc/rfc6241.html",
    "why": "A remote configuration change can remove the very path needed to reverse it. A nonpersistent confirmed commit places the recovery timer on the device. Acceptance of the RPC starts a provisional period. Confirm only after independent tests establish that management and service paths survived.",
    "flow": "Client session 41 → lock clean candidate → stage and validate → provisional running → independent observer → session 41 confirms or server restores prior state",
    "config": "Offline XML transcript, no transport framing. Preconditions: both capabilities advertised, exclusive change window, reviewed candidate and saved running snapshot.\n<rpc xmlns=\"urn:ietf:params:xml:ns:netconf:base:1.0\" message-id=\"71\">\n  <commit><confirmed/><confirm-timeout>120</confirm-timeout></commit>\n</rpc>\n<!-- Same session, only after independent checks -->\n<rpc xmlns=\"urn:ietf:params:xml:ns:netconf:base:1.0\" message-id=\"72\">\n  <commit/>\n</rpc>",
    "verify": "Review timeline in seconds:\n0  reply 71 <ok/>\n18 fresh management connection passes\n35 application probe fails\n45 client process loses session\n130 read running and compare with baseline",
    "expected": "With no persist element, server termination of the session before confirmation triggers restoration. If the transport failure is undetected, expiry supplies the fallback. No RPC 72 should be sent on the failed branch.",
    "fault": "The automation runner marks the first ok reply successful and exits. The intended change disappears after the session closes.",
    "diagnose": "Check hello capabilities, RPC IDs and server-side session timeline. Compare running configuration after recovery, candidate contents and service baseline. A session that still exists on the server may outlive local process failure.",
    "lab": "Draw a state machine using the transcript. Replay success at 60 seconds, failure at 35 and validation finishing at 125. Allow confirmation only for the first case. Include margin for request latency and verify final running state even after a successful reply.",
    "rollback": "In the simulation cancel a pending transaction from its owning session or allow expiry. Verify restoration, inspect residual candidate changes and release owned locks. Never discard someone else's staged edits.",
    "qa": [
      [
        "Why not confirm from the observer session?",
        "This transaction has no persist token. Only the original session can confirm it. The observer should report evidence to the owning client."
      ],
      [
        "Does confirmed commit protect multiple routers atomically?",
        "Each router owns a separate transaction and timer. Plan for partial confirmation and rehearse compensation when only some peers commit."
      ]
    ]
  },
  {
    "id": "restconf-stale-write",
    "title": "RESTCONF • Detect stale intent before replacing a leaf",
    "platform": "RFC 8040 • YANG JSON, server with strong entity tags, ietf-interfaces model",
    "source": "https://www.rfc-editor.org/rfc/rfc8040.html",
    "why": "Two operators can independently read the same leaf and overwrite each other's changes. An entity tag identifies a representation version. A conditional request lets the server reject a stale edit instead of relying on the client to time a second read perfectly.",
    "flow": "Reader A GET → strong ETag v7 → operator B updates to v8 → A sends If-Match v7 → precondition fails",
    "config": "Offline HTTP excerpt. No live requests.\nGET /restconf/data/ietf-interfaces:interfaces/interface=Ethernet1/description HTTP/1.1\nHost: lab.example\nAccept: application/yang-data+json\n\nHTTP/1.1 200 OK\nETag: \"v7\"\nContent-Type: application/yang-data+json\n\n{\"ietf-interfaces:description\":\"Spare\"}\n\nReview this proposed request after B assigns the link to OT:\nPUT /restconf/data/ietf-interfaces:interfaces/interface=Ethernet1/description HTTP/1.1\nHost: lab.example\nIf-Match: \"v7\"\nContent-Type: application/yang-data+json\n\n{\"ietf-interfaces:description\":\"Guest\"}",
    "verify": "Offline checks only. Compare GET and proposed PUT URIs, current tag v8 versus supplied v7, HTTP response status and resulting leaf value.",
    "expected": "Expected HTTP 412 Precondition Failed when v7 no longer matches. The new OT value remains. A fresh GET of the same leaf supplies the current representation and tag.",
    "fault": "The runner treats 412 as transient and retries without the precondition, silently overwriting a newer assignment.",
    "diagnose": "Check target URI, exact quoted strong tag and intervening edits. Re-read the same resource. Compare original, proposed and current values. Conflicting business ownership requires adjudication rather than blind retry.",
    "lab": "On paper replay unchanged v7, changed v8 and absent tag. Classify them as eligible conditional update, conflict and missing concurrency support. Sketch a client that blocks automatic writes in the latter two cases. Explain why replacing only a leaf limits scope.",
    "rollback": "No change is made by the failed precondition. If an earlier update succeeded, review its current owner and use a newly guarded compensating edit only when it remains appropriate.",
    "qa": [
      [
        "Is a weak ETag enough for If-Match?",
        "If-Match uses strong comparison. A weak validator cannot establish this precondition. Use supported concurrency controls or serialize edits."
      ],
      [
        "Why avoid replacing the entire interface?",
        "A broader replacement may disturb unrelated configuration. Align the read, validator and edit with the smallest supported resource that represents the intended change."
      ]
    ]
  }
]);
window.addCases("automation", "Terraform gates for network intent", [
  {
    "id": "tf-validate-contract",
    "title": "Terraform • Separate syntax, module contracts and deployment inputs",
    "platform": "Terraform CLI ≥1.5 • provider-free local fixture, no backend credentials",
    "source": "https://developer.hashicorp.com/terraform/cli/commands/validate",
    "why": "A reusable network module needs checks at more than one stage. Static validation can pass a module whose supplied VLAN would be rejected at planning time. The lab restricts IDs to an illustrative site allocation, not the full IEEE range.",
    "flow": "main.tf → initialize locally → validate configuration → plan with actual site values → inspect outputs",
    "config": "Save as main.tf in a new empty directory:\nvariable \"access_vlan\" {\n  type = number\n  validation {\n    condition = (\n      var.access_vlan >= 100 && var.access_vlan <= 199 &&\n      floor(var.access_vlan) == var.access_vlan\n    )\n    error_message = \"Choose an integer VLAN from the site pool 100 through 199.\"\n  }\n}\noutput \"vlan\" {\n  value = var.access_vlan\n}",
    "verify": "terraform init -backend=false\nterraform validate\nterraform plan -input=false -var='access_vlan=150'\nterraform plan -input=false -var='access_vlan=150.5'\nterraform plan -input=false -var='access_vlan=200'",
    "expected": "Validation succeeds for the module. The first plan proposes output vlan = 150. The fractional and out-of-pool inputs each fail variable validation. No resources are declared.",
    "fault": "A pipeline reports a valid module but the maintenance job rejects the actual site. Another version accepts 150.5 because its author checked only bounds.",
    "diagnose": "Inspect exactly which step ran and which values it received. Distinguish parse errors, references to undeclared variables, input contract failures and conflicts with external inventory. Validation alone cannot reserve a VLAN.",
    "lab": "Run the example without applying. Test 99, 100, 199 and 200. Deliberately mistype the variable name in the output and compare the earlier validation failure to a bad runtime value. Restore the reference and rerun.",
    "rollback": "Discard only the disposable working directory after reviewing results. No provider, infrastructure mutation or remote state is needed.",
    "qa": [
      [
        "Why use an integer condition with a numeric variable?",
        "The number type can represent fractions. Bounds alone would admit values the device cannot encode as VLAN identifiers."
      ],
      [
        "How would you check whether VLAN 150 is already occupied?",
        "Read the authoritative allocation for that site and compare observed assignments. Resolve ownership before reserving under a controlled transaction. Static validation has no live inventory context."
      ]
    ]
  },
  {
    "id": "tf-plan-exit",
    "title": "Terraform • Make a CI gate understand a proposed network change",
    "platform": "Terraform CLI ≥1.5 • local outputs, POSIX shell, no providers",
    "source": "https://developer.hashicorp.com/terraform/cli/commands/plan",
    "why": "A nonzero plan status may mean a proposed change or a real error. Collapsing both into failure creates noisy pipelines. Ignoring both can approve a broken network plan. A reviewed proposal still requires explicit authorization before deployment.",
    "flow": "Disposable root → detailed plan status → no change / human review / block → retain decision evidence",
    "config": "Save as main.tf in a separate empty directory:\nvariable \"site\" {\n  type    = string\n  default = \"krk\"\n}\noutput \"site_label\" {\n  value = \"edge-${var.site}\"\n}",
    "verify": "terraform init -backend=false\nstatus=0\nterraform plan -input=false -detailed-exitcode || status=$?\ncase \"$status\" in\n  0) echo 'No changes' ;;\n  2) echo 'Review required' ;;\n  *) echo 'Block pipeline' >&2; exit 1 ;;\nesac",
    "expected": "A new root with a planned output produces 2. A root with no resources or outputs and empty state produces 0. An invalid reference produces 1. This script classifies results only. It never grants deployment permission.",
    "fault": "A log-processing pipeline captures the exit code of its final formatter instead of Terraform. A malformed route module appears clean.",
    "diagnose": "Capture the plan status immediately before any other command. Inspect CI shell error handling and pipelines. Keep execution failure distinct from a review-required result. Fail closed on unknown codes.",
    "lab": "Run in three fresh local folders containing the sample, a completely empty main.tf, and the sample referencing var.missing. Record each result. Design a separate manual gate requiring review of replacements, lost routes and affected sites for status 2.",
    "rollback": "Do not apply. Delete only disposable fixtures if desired. Treat any saved plan as sensitive because values may appear in cleartext even when console rendering masks them.",
    "qa": [
      [
        "Is a zero status proof of reachability?",
        "It indicates no planned difference under that run's inputs and observed state. Routing, policy and actual endpoint behavior still require service checks."
      ],
      [
        "Why bind approval to a specific plan?",
        "Replanning after approval can change the proposed operations. Tie review to the artifact and input revision. Recreate and review again if state or assumptions change."
      ]
    ]
  }
]);
window.addCases("automation", "Ansible preflight and evidence", [
  {
    "id": "ansible-check-scope",
    "title": "Ansible • Interpret a dry run with partial module coverage",
    "platform": "ansible-core • localhost Linux fixture, check-mode support varies by module",
    "source": "https://docs.ansible.com/ansible/latest/playbook_guide/playbooks_checkmode.html",
    "why": "A play recap can look reassuring when tasks were skipped. A controller-side preview can test rendering and change prediction without proving the target command would run. Review task coverage before using a dry run to justify a maintenance window.",
    "flow": "localhost → predicted artifact → synthetic command without check support for this invocation → recap",
    "config": "Save as preview.yml inside a new empty directory:\n- hosts: localhost\n  connection: local\n  gather_facts: false\n  tasks:\n    - name: Stage a synthetic VLAN manifest\n      ansible.builtin.copy:\n        dest: \"{{ playbook_dir }}/manifest.txt\"\n        content: \"site=krk vlan=140\\n\"\n        mode: '0600'\n    - name: Simulate the handoff without creates or removes\n      ansible.builtin.command: /usr/bin/true\n      changed_when: false",
    "verify": "ansible-playbook -i localhost, preview.yml --syntax-check\nansible-playbook -i localhost, preview.yml --check --diff\ntest ! -e manifest.txt",
    "expected": "In the empty directory the copy predicts changed, the command is skipped and no manifest is created. The diff displays synthetic contents only.",
    "fault": "An engineer reports that every deployment phase passed because failed=0. The external handoff never executed.",
    "diagnose": "Read task names and skipped counts. Verify check-mode support for each module and whether later tasks depend on registered data absent during simulation. Disable diff output for confidential content.",
    "lab": "Run the preview twice without creating the file. Both runs still predict change. Manually place the matching manifest with mode 0600 in the lab and repeat. Distinguish an unchanged copy from a skipped handoff.",
    "rollback": "Remove only the manually created lab manifest. Keep real inventory out of this exercise. Never force a state-changing deployment task to run just to improve check-mode coverage.",
    "qa": [
      [
        "Why can two consecutive previews both report changed?",
        "Neither writes the proposed state. They compare against the same starting file. Idempotence must be evaluated after convergence in a disposable environment."
      ],
      [
        "How do you handle unsupported network modules?",
        "Record the evidence gap. Validate rendered intent, use supported read-only observations, then exercise the task against a licensed isolated target with a recovery plan."
      ]
    ]
  },
  {
    "id": "ansible-peer-assert",
    "title": "Ansible • Fail closed on partial BGP evidence",
    "platform": "ansible-core • ansible.builtin.assert on localhost, normalized fixtures",
    "source": "https://docs.ansible.com/ansible/latest/collections/ansible/builtin/assert_module.html",
    "why": "Counting two established sessions cannot prove that the correct peers survived. A duplicate observation can hide a missing peer. Validate collection success, completeness, uniqueness and protocol state before authorizing the next wave.",
    "flow": "Collector fixture → reject empty baseline → compare peer membership and count → require established state",
    "config": "Save as gate.yml:\n- hosts: localhost\n  connection: local\n  gather_facts: false\n  vars:\n    collected: true\n    expected: ['192.0.2.1', '192.0.2.2']\n    peers:\n      - {ip: '192.0.2.1', state: Established}\n      - {ip: '192.0.2.1', state: Established}\n  tasks:\n    - name: Check one VRF and address family\n      ansible.builtin.assert:\n        that:\n          - collected is true\n          - expected | length > 0\n          - (expected | unique | length) == (expected | length)\n          - (peers | map(attribute='ip') | sort | list) == (expected | sort)\n          - (peers | rejectattr('state', 'equalto', 'Established') | list | length) == 0\n        fail_msg: 'Hold this site for peer reconciliation'",
    "verify": "ansible-playbook -i localhost, gate.yml --syntax-check\nansible-playbook -i localhost, gate.yml",
    "expected": "The duplicate fails sorted list comparison. Changing just the second observation to .2 passes. An Idle state fails even when both addresses are correct.",
    "fault": "A retry appended duplicate peer records. An earlier count-only gate authorized work on the redundant router while one path was already down.",
    "diagnose": "Retain collector result, timestamp and scope. Check for duplicate rows before deduplication. Compare peer keys including VRF, address family and local device in larger inventories.",
    "lab": "Run duplicate, corrected, Idle and collected=false cases. Predict the first failed condition for each. Add a stale snapshot case and specify a maximum evidence age based on the change interval.",
    "rollback": "Stop the simulated rollout on assertion failure. Refresh evidence before retrying. This check makes no changes and cannot reverse a preceding configuration task.",
    "qa": [
      [
        "Why compare sorted lists instead of just sets?",
        "Set conversion removes duplicates. Sorted lists retain multiplicity while ignoring order, so duplicated evidence remains detectable."
      ],
      [
        "Does Established justify releasing the next wave?",
        "Review critical advertised and received prefixes, forwarding and service probes too. A healthy transport can carry an empty route set."
      ]
    ]
  }
]);
window.addCases("automation", "NetBox read-only inventory contracts", [
  {
    "id": "netbox-page-integrity",
    "title": "NetBox • Reconcile a paginated inventory without false removals",
    "platform": "NetBox REST API • stable documentation, offset pagination, Node.js 18+ local fixture",
    "source": "https://netbox.readthedocs.io/en/stable/integrations/rest-api/",
    "why": "The first list response may contain only a fraction of a site's devices. During a long read, inserts or removals can shift page boundaries. A complete row count can hide duplicated IDs and missing hardware. Never treat a partial export as a removal instruction.",
    "flow": "GET /api/dcim/devices/?limit=2 → next page → terminal null → coverage decision",
    "config": "Save as pages.cjs. These are abbreviated response fixtures only.\nconst pages = [\n  {count: 4, next: '/api/dcim/devices/?limit=2&offset=2', results: [{id:1},{id:2}]},\n  {count: 4, next: null, results: [{id:2},{id:4}]}\n];\nconst ids = pages.flatMap(p => p.results.map(d => d.id));\nconst ok = pages.every(p => p.count === ids.length)\n  && pages.at(-1).next === null\n  && new Set(ids).size === ids.length;\nconsole.log(ok ? 'Coverage checks passed' : 'Hold reconciliation');\nif (!ok) process.exitCode = 1;",
    "verify": "node pages.cjs",
    "expected": "Four rows but only three unique IDs. Initial run holds reconciliation. Replacing the second page's 2 with 3 passes these limited checks.",
    "fault": "A collector reports one switch removed after pagination overlapped during a concurrent inventory edit.",
    "diagnose": "Compare IDs, reported totals, page sequence and terminal link. Disallow loops and unexpected origins in next links before any authenticated follow-up. A stable count does not guarantee a transactionally consistent snapshot.",
    "lab": "Run the supplied fixture, corrected copy and a copy missing page two. Add a changed count. Specify how to retain the last known complete export and identify stale records without writing back to NetBox.",
    "rollback": "Discard inconsistent reads and retry within a bounded budget. No credentials or live API calls are needed. Reconcile surprising removals against a second independent source.",
    "qa": [
      [
        "Why not request every row at once?",
        "Servers can cap page sizes. Large responses consume memory and increase timeout risk. Follow documented pagination and measure completeness."
      ],
      [
        "Can these checks prove all records existed together?",
        "No. Concurrent edits can preserve both count and uniqueness. Use a consistent export mechanism when required or compare successive reads and flag uncertainty."
      ]
    ]
  },
  {
    "id": "netbox-scope-filters",
    "title": "NetBox • Verify the exact scope of a site selection",
    "platform": "NetBox REST API • stable filtering syntax, Node.js 18+ local fixture",
    "source": "https://netbox.readthedocs.io/en/stable/reference/filtering/",
    "why": "Filtering multiple values is field-dependent. A repeated region can broaden the result while repeated tag filters narrow it to objects having both tags. Misunderstanding the distinction silently excludes sites from a readiness report.",
    "flow": "Site inventory → region membership → both required tags → compare with independently approved IDs",
    "config": "Read-only request contract for review:\nGET /api/dcim/sites/?region=north&region=south&tag=pilot&tag=wireless\n\nSave the following JavaScript as scope.cjs:\nconst sites = [\n  [11,'north',['pilot','wireless']],\n  [12,'south',['pilot']],\n  [13,'south',['pilot','wireless']],\n  [14,'east',['pilot','wireless']]\n];\nconst selected = sites.filter(([,region,tags]) =>\n  ['north','south'].includes(region) &&\n  ['pilot','wireless'].every(t => tags.includes(t))\n).map(([id]) => id);\nconsole.log(selected.join(','));",
    "verify": "node scope.cjs",
    "expected": "11,13. Site 12 lacks wireless and site 14 is in the wrong region. Changing every to some also admits 12.",
    "fault": "A rollout report omits a pilot site because its owner expected a union of tag memberships. Another client serialized repeated keys as a single last value.",
    "diagnose": "Capture the encoded query without credentials and compare with the deployment's API schema. Verify region and tag slugs, pagination and object permissions. Compute missing and excess IDs against reviewed scope.",
    "lab": "Run the fixture. Add a wireless-only northern site and predict both selection modes. For a union, model two complete filtered reads and deduplicate by ID. Compare the union to the intersection and explain the operational difference.",
    "rollback": "Keep the previous approved list intact. Mark discrepancies for review rather than silently relaxing filters. The exercise requires no NetBox credentials or writes.",
    "qa": [
      [
        "How can a correct query still miss a site?",
        "Object permissions, stale tags, incomplete pagination or an outdated source can reduce results. Compare with an independent expected list before trusting the export."
      ],
      [
        "Why retain numeric IDs when names are clearer?",
        "Within one NetBox instance a rename need not change object identity. Keep both the instance and ID for reconciliation and the current name for operators."
      ]
    ]
  }
]);
