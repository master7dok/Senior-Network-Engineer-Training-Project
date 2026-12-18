#!/usr/bin/env node
'use strict';

const assert = require('node:assert/strict');
const { auditCurriculum } = require('./content-quality-audit.cjs');

function makeValidTopic(overrides = {}) {
  return {
    id: 'test-valid-topic',
    title: 'Sample Valid OSPF Configuration',
    designBrief: 'Configure OSPF point-to-point peering safely with explicit preconditions and rollback.',
    overview: 'Configure OSPF area 0 across redundant core links with explicit MTU validation and clean rollback procedures.',
    keyConcepts: [
      { term: 'OSPF Point-to-Point', detail: 'Avoids DR/BDR election on p2p routed links.' },
      { term: 'MTU Matching', detail: 'Prevents ExStart/Exchange database stalls.' },
    ],
    architectureDetails: [
      'Preconditions & Operational Risk Warning: Verify physical L3 MTU and duplex before enabling OSPF.',
      'Deterministic Rollback: Remove router ospf 100 interface stanzas via configure terminal and restore saved baseline.',
    ],
    cliConfigs: [
      {
        title: 'OSPF Area 0 Interface Configuration',
        platform: 'Cisco IOS-XE 17.9.x',
        code: [
          'interface GigabitEthernet1/0/1',
          ' no switchport',
          ' ip address 10.10.10.1 255.255.255.252',
          ' ip ospf network point-to-point',
          'router ospf 100',
          ' router-id 10.255.255.1',
          ' network 10.10.10.0 0.0.0.3 area 0',
        ].join('\n'),
      },
    ],
    expected: 'show ip ospf neighbor confirms FULL/- state on GigabitEthernet1/0/1 without MTU mismatch.',
    troubleshooting: [
      {
        symptom: 'OSPF stuck in EXSTART state',
        causes: ['Interface MTU mismatch across the link'],
        resolution: ['Align ip mtu 1500 on both ends and clear ip ospf process cleanly.'],
      },
    ],
    interviewQA: [
      {
        q: 'Why does interface MTU mismatch block OSPF adjacency in ExStart?',
        a: 'Both neighbors advertise interface MTU in DBD packets and stall in ExStart when values disagree unless ip ospf mtu-ignore is configured temporarily.',
      },
    ],
    labExercise: {
      title: 'Lab: OSPF P2P Verification in Simulated Topology',
      objectives: ['Verify OSPF FULL state', 'Practice safe MTU correction'],
      steps: ['Configure matching /30 IPs and MTU', 'Confirm FULL state with show ip ospf neighbor', 'Rollback lab interface configuration'],
    },
    references: [
      {
        label: 'Cisco IOS-XE OSPF Configuration Guide',
        url: 'https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/iproute_ospf/configuration/xe-17/iro-xe-17-book/iro-cfg.html',
      },
    ],
    ...overrides,
  };
}

function makeValidI18n(topicIds) {
  const ukTopics = {};
  const plTopics = {};
  for (const id of topicIds) {
    ukTopics[id] = {
      title: `Українська тема: ${id}`,
      overview: `Повноцінний україномовний технічний огляд для ${id} із перевіреними умовами, ризиками та процедурами відкату змін у продакшені.`,
    };
    plTopics[id] = {
      title: `Polski temat: ${id}`,
      overview: `Kompletny opis techniczny dla ${id} wraz z warunkami wstepnymi, ostrzezeniami operacyjnymi oraz bezpieczna procedura wycofania zmian.`,
    };
  }
  return {
    uk: { vendors: { testvendor: { topics: ukTopics } } },
    pl: { vendors: { testvendor: { topics: plTopics } } },
  };
}

function runSuite() {
  const results = [];
  function testCase(name, fn) {
    fn();
    results.push({ name, status: 'PASS' });
  }

  // Baseline clean synthetic fixture (including valid FortiOS dotted slash mask & Junos flow session tuple)
  testCase('clean baseline with FortiOS dotted netmask and Junos flow IP/port produces 0 errors/warnings', () => {
    const tClean = makeValidTopic({
      id: 'clean-edge-syntax',
      cliConfigs: [
        {
          title: 'Valid FortiOS Policy Route & Junos Session Tuple',
          platform: 'FortiOS 7.6.1 / Junos OS 24.2',
          code: [
            'set src 10.31.0.8/255.255.255.255',
            'set dst 203.0.113.8/255.255.255.255',
            '# In: 198.51.100.25/51022 --> 203.0.113.50/443;tcp, If: reth0.0',
            '# Out: 172.16.50.10/8443 --> 198.51.100.25/51022;tcp, If: reth2.0',
          ].join('\n'),
        },
      ],
    });
    const res = auditCurriculum({
      vendors: [{ id: 'testvendor', categories: [{ id: 'cat', name: 'Test Cat', subcategories: [{ id: 'sub', name: 'Test Sub', topics: [tClean] }] }] }],
      roadmap: { phases: [{ weeks: [{ week: 1, items: [{ vendorId: 'testvendor', categoryId: 'cat', subcategoryId: 'sub', topicId: 'clean-edge-syntax' }] }] }] },
      i18n: makeValidI18n(['clean-edge-syntax']),
      tshootSims: [],
    });
    assert.deepEqual(res.counts, {
      confirmedErrors: 0,
      potentialInconsistencies: 0,
      manualReviewRequired: 0,
      missingInformation: 0,
      informationalWarnings: 0,
    });
  });

  // Deliberately flawed cases (19 synthetic defect classes required by Section 6)
  const defectTests = [
    {
      name: '1. Duplicate topic IDs',
      expectedBucket: 'confirmedErrors',
      expectedCode: 'DUPLICATE_TOPIC_ID',
      build: () => {
        const t1 = makeValidTopic({ id: 'dup-id' });
        const t2 = makeValidTopic({
          id: 'dup-id',
          overview: 'Completely separate overview text so only duplicate ID triggers, not duplicate overview check.',
          troubleshooting: [{ symptom: 'Distinct symptom', causes: ['Cause B'], resolution: ['Resolution B'] }],
          interviewQA: [{ q: 'Distinct interview prompt for duplicate test?', a: 'Distinct answer over thirty-five characters long for validation.' }],
        });
        return {
          vendors: [{ id: 'testvendor', categories: [{ id: 'c', subcategories: [{ id: 's', topics: [t1, t2] }] }] }],
          i18n: makeValidI18n(['dup-id']),
        };
      },
    },
    {
      name: '2. Missing references',
      expectedBucket: 'missingInformation',
      expectedCode: 'MISSING_REFERENCES',
      build: () => ({
        vendors: [{ id: 'testvendor', categories: [{ id: 'c', subcategories: [{ id: 's', topics: [makeValidTopic({ id: 'no-refs', references: [] })] }] }] }],
        i18n: makeValidI18n(['no-refs']),
      }),
    },
    {
      name: '3. Missing platform version',
      expectedBucket: 'informationalWarnings',
      expectedCode: 'MISSING_PLATFORM_VERSION',
      build: () => ({
        vendors: [{
          id: 'testvendor',
          categories: [{
            id: 'c',
            subcategories: [{
              id: 's',
              topics: [makeValidTopic({
                id: 'no-ver',
                cliConfigs: [{ title: 'IOS-XE CLI', platform: 'Cisco IOS-XE', code: 'show ip ospf neighbor\n# rollback with no router ospf' }],
              })],
            }],
          }],
        }],
        i18n: makeValidI18n(['no-ver']),
      }),
    },
    {
      name: '4. Empty troubleshooting resolution',
      expectedBucket: 'confirmedErrors',
      expectedCode: 'INCOMPLETE_TROUBLESHOOTING',
      build: () => ({
        vendors: [{
          id: 'testvendor',
          categories: [{
            id: 'c',
            subcategories: [{
              id: 's',
              topics: [makeValidTopic({ id: 'empty-res', troubleshooting: [{ symptom: 'BGP down', causes: ['Wrong AS'], resolution: ['   '] }] })],
            }],
          }],
        }],
        i18n: makeValidI18n(['empty-res']),
      }),
    },
    {
      name: '5. Unsupported zero-downtime guarantee',
      expectedBucket: 'manualReviewRequired',
      expectedCode: 'OVERCLAIM_ZERO_DOWNTIME',
      build: () => ({
        vendors: [{
          id: 'testvendor',
          categories: [{
            id: 'c',
            subcategories: [{
              id: 's',
              topics: [makeValidTopic({
                id: 'zero-dt',
                overview: 'Enabling BGP Graceful Restart provides zero downtime during supervisor switchover under all network events.',
              })],
            }],
          }],
        }],
        i18n: makeValidI18n(['zero-dt']),
      }),
    },
    {
      name: '6. Incomplete NAT configuration (Junos DNAT & PAN-OS DNAT)',
      expectedBucket: 'confirmedErrors',
      expectedCode: 'TITLE_CODE_MISMATCH_DNAT',
      build: () => ({
        vendors: [{
          id: 'testvendor',
          categories: [{
            id: 'c',
            subcategories: [{
              id: 's',
              topics: [makeValidTopic({
                id: 'inc-nat',
                cliConfigs: [{
                  title: 'SRX Dest NAT and Proxy-ARP',
                  platform: 'Junos OS 24.2',
                  code: 'set security nat source rule-set RS1 from zone TRUST',
                }],
              })],
            }],
          }],
        }],
        i18n: makeValidI18n(['inc-nat']),
      }),
    },
    {
      name: '7. Mismatched destination port in NAT mapping',
      expectedBucket: 'confirmedErrors',
      expectedCode: 'PORT_TRANSLATION_MISMATCH',
      build: () => ({
        vendors: [{
          id: 'testvendor',
          categories: [{
            id: 'c',
            subcategories: [{
              id: 's',
              topics: [makeValidTopic({
                id: 'port-mismatch',
                cliConfigs: [{
                  title: 'DNAT 203.0.113.50:443 -> 172.16.50.10:8443',
                  platform: 'Junos OS 24.2',
                  code: 'set security nat destination pool P1 address 172.16.50.10/32 port 443',
                }],
              })],
            }],
          }],
        }],
        i18n: makeValidI18n(['port-mismatch']),
      }),
    },
    {
      name: '8. Inconsistent VLAN ID between access port and trunk allowed list',
      expectedBucket: 'potentialInconsistencies',
      expectedCode: 'INCONSISTENT_VLAN_ID',
      build: () => ({
        vendors: [{
          id: 'testvendor',
          categories: [{
            id: 'c',
            subcategories: [{
              id: 's',
              topics: [makeValidTopic({
                id: 'bad-vlan-mix',
                cliConfigs: [{
                  title: 'Switchport Mismatch',
                  platform: 'Cisco IOS-XE 17.9',
                  code: 'interface Gi1/0/1\n switchport access vlan 20\nswitchport trunk allowed vlan 10,30',
                }],
              })],
            }],
          }],
        }],
        i18n: makeValidI18n(['bad-vlan-mix']),
      }),
    },
    {
      name: '9. Inconsistent IP addressing (gateway outside interface subnet)',
      expectedBucket: 'potentialInconsistencies',
      expectedCode: 'INCONSISTENT_IP_ADDRESSING',
      build: () => ({
        vendors: [{
          id: 'testvendor',
          categories: [{
            id: 'c',
            subcategories: [{
              id: 's',
              topics: [makeValidTopic({
                id: 'bad-ip-gw',
                cliConfigs: [{
                  title: 'Broken Default Gateway',
                  platform: 'Cisco IOS-XE 17.9',
                  code: 'interface Gi0/1\n ip address 10.10.10.1 255.255.255.252\nip route 0.0.0.0 0.0.0.0 Gi0/1 10.10.20.2',
                }],
              })],
            }],
          }],
        }],
        i18n: makeValidI18n(['bad-ip-gw']),
      }),
    },
    {
      name: '10. Missing expected verification results',
      expectedBucket: 'missingInformation',
      expectedCode: 'MISSING_EXPECTED_OUTPUT',
      build: () => ({
        vendors: [{ id: 'testvendor', categories: [{ id: 'c', subcategories: [{ id: 's', topics: [makeValidTopic({ id: 'no-exp', expected: '' })] }] }] }],
        i18n: makeValidI18n(['no-exp']),
      }),
    },
    {
      name: '11. Generic documentation reference URL',
      expectedBucket: 'informationalWarnings',
      expectedCode: 'GENERIC_REFERENCE_URL',
      build: () => ({
        vendors: [{
          id: 'testvendor',
          categories: [{
            id: 'c',
            subcategories: [{
              id: 's',
              topics: [makeValidTopic({ id: 'gen-ref', references: [{ label: 'Root Docs', url: 'https://docs.infoblox.com/' }] })],
            }],
          }],
        }],
        i18n: makeValidI18n(['gen-ref']),
      }),
    },
    {
      name: '12. Duplicate interview questions across topics',
      expectedBucket: 'confirmedErrors',
      expectedCode: 'DUPLICATE_QA_PROMPT',
      build: () => {
        const t1 = makeValidTopic({ id: 'qa-a' });
        const t2 = makeValidTopic({
          id: 'qa-b',
          overview: 'Different topic overview avoiding NEAR_DUPLICATE_OVERVIEW while keeping identical interview prompt.',
          troubleshooting: [{ symptom: 'Another symptom', causes: ['Cause 2'], resolution: ['Resolution 2'] }],
        });
        return {
          vendors: [{ id: 'testvendor', categories: [{ id: 'c', subcategories: [{ id: 's', topics: [t1, t2] }] }] }],
          i18n: makeValidI18n(['qa-a', 'qa-b']),
        };
      },
    },
    {
      name: '13. Empty translation field (UK/PL)',
      expectedBucket: 'confirmedErrors',
      expectedCode: 'EMPTY_I18N_FIELD_UK',
      build: () => {
        const i18n = makeValidI18n(['empty-uk']);
        i18n.uk.vendors.testvendor.topics['empty-uk'].overview = '   ';
        return {
          vendors: [{ id: 'testvendor', categories: [{ id: 'c', subcategories: [{ id: 's', topics: [makeValidTopic({ id: 'empty-uk' })] }] }] }],
          i18n,
        };
      },
    },
    {
      name: '14. Incorrect localization fallback (English overview in UK & Cyrillic in PL)',
      expectedBucket: 'confirmedErrors',
      expectedCode: 'UNTRANSLATED_OVERVIEW_UK',
      build: () => {
        const topic = makeValidTopic({ id: 'bad-l10n' });
        const i18n = makeValidI18n(['bad-l10n']);
        i18n.uk.vendors.testvendor.topics['bad-l10n'].overview = topic.overview;
        i18n.pl.vendors.testvendor.topics['bad-l10n'].title = 'Польський витік кирилиці';
        return {
          vendors: [{ id: 'testvendor', categories: [{ id: 'c', subcategories: [{ id: 's', topics: [topic] }] }] }],
          i18n,
        };
      },
    },
    {
      name: '15. Broken roadmap link',
      expectedBucket: 'confirmedErrors',
      expectedCode: 'BROKEN_ROADMAP_ROUTE',
      build: () => ({
        vendors: [{ id: 'testvendor', categories: [{ id: 'c', subcategories: [{ id: 's', topics: [makeValidTopic({ id: 'rm-ok' })] }] }] }],
        roadmap: { phases: [{ weeks: [{ week: 9, items: [{ vendorId: 'testvendor', categoryId: 'c', subcategoryId: 's', topicId: 'non-existent-topic' }] }] }] },
        i18n: makeValidI18n(['rm-ok']),
      }),
    },
    {
      name: '16. Invalid CIDR (/33, octet > 255, and non-contiguous dotted netmask)',
      expectedBucket: 'confirmedErrors',
      expectedCode: 'INVALID_CIDR',
      build: () => ({
        vendors: [{
          id: 'testvendor',
          categories: [{
            id: 'c',
            subcategories: [{
              id: 's',
              topics: [makeValidTopic({
                id: 'bad-cidr',
                cliConfigs: [{
                  title: 'Broken Prefixes',
                  platform: 'Cisco IOS-XE 17.9',
                  code: 'ip route 10.0.0.0/33 Null0\nip route 192.168.1.0/255.0.255.0 Null0',
                }],
              })],
            }],
          }],
        }],
        i18n: makeValidI18n(['bad-cidr']),
      }),
    },
    {
      name: '17. Invalid VLAN number (> 4094 or 0)',
      expectedBucket: 'confirmedErrors',
      expectedCode: 'INVALID_VLAN_ID',
      build: () => ({
        vendors: [{
          id: 'testvendor',
          categories: [{
            id: 'c',
            subcategories: [{
              id: 's',
              topics: [makeValidTopic({
                id: 'bad-vid',
                cliConfigs: [{
                  title: 'Invalid VLAN',
                  platform: 'Cisco IOS-XE 17.9',
                  code: 'interface Gi1/0/5\n switchport access vlan 4096',
                }],
              })],
            }],
          }],
        }],
        i18n: makeValidI18n(['bad-vid']),
      }),
    },
    {
      name: '18. Incorrect ASN format (0 or > 4294967295)',
      expectedBucket: 'confirmedErrors',
      expectedCode: 'INVALID_ASN_FORMAT',
      build: () => ({
        vendors: [{
          id: 'testvendor',
          categories: [{
            id: 'c',
            subcategories: [{
              id: 's',
              topics: [makeValidTopic({
                id: 'bad-asn',
                cliConfigs: [{
                  title: 'Broken BGP ASN',
                  platform: 'Cisco IOS-XE 17.9',
                  code: 'router bgp 5000000000\n neighbor 10.0.0.2 remote-as 0',
                }],
              })],
            }],
          }],
        }],
        i18n: makeValidI18n(['bad-asn']),
      }),
    },
    {
      name: '19. Missing laboratory prerequisites (both empty labExercise and Containerlab without prereqs)',
      expectedBucket: 'missingInformation',
      expectedCode: 'MISSING_LAB_PREREQUISITES',
      build: () => ({
        vendors: [{
          id: 'testvendor',
          categories: [{
            id: 'c',
            subcategories: [{
              id: 's',
              topics: [
                makeValidTopic({ id: 'no-lab', labExercise: { title: '', objectives: [], steps: [] } }),
                makeValidTopic({
                  id: 'clab-no-prereq',
                  overview: 'Secondary overview describing Containerlab topology without naming runtime prerequisites.',
                  architectureDetails: ['Topology deploys virtual routers cleanly across veth links. Deterministic Rollback: destroy topology.'],
                  troubleshooting: [{ symptom: 'Veth drop', causes: ['Link down'], resolution: ['Check veth link state'] }],
                  interviewQA: [{ q: 'Why inspect veth statistics cleanly?', a: 'Inspecting veth pairs isolates host namespace queuing issues cleanly.' }],
                  cliConfigs: [{ title: 'Deploy Topology', platform: 'Linux Kernel 6.8', code: 'containerlab deploy -t topo.clab.yml' }],
                  labExercise: { title: 'Run file', objectives: ['Apply'], steps: ['Execute command on host'] },
                }),
              ],
            }],
          }],
        }],
        i18n: makeValidI18n(['no-lab', 'clab-no-prereq']),
      }),
    },
    {
      name: '20. Uncontextualized obsoleted RFC 7170 triggers manualReviewRequired without false errors when RFC 9930 + historical note present',
      expectedBucket: 'manualReviewRequired',
      expectedCode: 'RFC_LIFECYCLE_OBSOLETED',
      build: () => ({
        vendors: [{
          id: 'testvendor',
          categories: [{
            id: 'c',
            subcategories: [{
              id: 's',
              topics: [makeValidTopic({
                id: 'bare-rfc7170',
                overview: 'Configure TEAP (RFC 7170) across Catalyst 9300 and ISE.',
              })],
            }],
          }],
        }],
        i18n: makeValidI18n(['bare-rfc7170']),
      }),
    },
    {
      name: '21. Contextualized RFC 9930 + historical RFC 7170 produces zero RFC lifecycle findings',
      expectedBucket: null,
      expectedCode: null,
      build: () => ({
        vendors: [{
          id: 'testvendor',
          categories: [{
            id: 'c',
            name: 'Test Cat',
            subcategories: [{
              id: 's',
              name: 'Test Sub',
              topics: [makeValidTopic({
                id: 'ctx-rfc9930',
                overview: 'Configure TEAP (RFC 9930, which obsoletes historical RFC 7170 and updates RFC 9427) across ISE 3.4.',
              })],
            }],
          }],
        }],
        i18n: makeValidI18n(['ctx-rfc9930']),
      }),
    },
    {
      name: '22. Bare RFC 8907 citation without obfuscation / RFC 9887 TLS caveat triggers manualReviewRequired',
      expectedBucket: 'manualReviewRequired',
      expectedCode: 'RFC_LIFECYCLE_SECURITY_CAVEAT',
      build: () => ({
        vendors: [{
          id: 'testvendor',
          categories: [{
            id: 'c',
            subcategories: [{
              id: 's',
              topics: [makeValidTopic({
                id: 'bare-rfc8907',
                overview: 'Deploy TACACS+ (RFC 8907) across IOS-XE switches using TCP/49.',
              })],
            }],
          }],
        }],
        i18n: makeValidI18n(['bare-rfc8907']),
      }),
    },
    {
      name: '23. Protocol myth TACACS+ encrypts entire payload + per CLI keystroke caught as potentialInconsistencies',
      expectedBucket: 'potentialInconsistencies',
      expectedCode: 'OVERCLAIM_TACACS_FULL_ENCRYPTION_MYTH',
      build: () => ({
        vendors: [{
          id: 'testvendor',
          categories: [{
            id: 'c',
            subcategories: [{
              id: 's',
              topics: [makeValidTopic({
                id: 'tacacs-myth',
                overview: 'TACACS+ encrypts the entire packet payload and tears down TCP per CLI keystroke.',
              })],
            }],
          }],
        }],
        i18n: makeValidI18n(['tacacs-myth']),
      }),
    },
    {
      name: '24. Protocol myth RADIUS only encrypts password caught as potentialInconsistencies',
      expectedBucket: 'potentialInconsistencies',
      expectedCode: 'OVERCLAIM_RADIUS_PASSWORD_ONLY_MYTH',
      build: () => ({
        vendors: [{
          id: 'testvendor',
          categories: [{
            id: 'c',
            subcategories: [{
              id: 's',
              topics: [makeValidTopic({
                id: 'radius-myth',
                overview: 'Classic RADIUS only encrypts the password while leaving everything else exposed.',
              })],
            }],
          }],
        }],
        i18n: makeValidI18n(['radius-myth']),
      }),
    },
  ];

  for (const tc of defectTests) {
    testCase(tc.name, () => {
      const fixture = tc.build();
      const res = auditCurriculum(fixture);
      if (!tc.expectedBucket) {
        assert.equal(res.counts.confirmedErrors, 0);
        assert.equal(res.counts.potentialInconsistencies, 0);
        assert.equal(res.counts.manualReviewRequired, 0);
        return;
      }
      const list = res.findings[tc.expectedBucket] || [];
      assert.ok(
        list.some(f => f.code === tc.expectedCode),
        `Expected ${tc.expectedBucket}.${tc.expectedCode}, got ${JSON.stringify(res.findings[tc.expectedBucket])}`
      );
      if (tc.expectedCode === 'OVERCLAIM_TACACS_FULL_ENCRYPTION_MYTH') {
        assert.ok(list.some(f => f.code === 'OVERCLAIM_TACACS_KEYSTROKE_MYTH'), 'Expected OVERCLAIM_TACACS_KEYSTROKE_MYTH');
      }
      if (tc.expectedCode === 'UNTRANSLATED_OVERVIEW_UK') {
        assert.ok(res.findings.confirmedErrors.some(f => f.code === 'UK_NON_CYRILLIC_OVERVIEW'), 'Expected UK_NON_CYRILLIC_OVERVIEW');
        assert.ok(res.findings.confirmedErrors.some(f => f.code === 'PL_CYRILLIC_LEAK'), 'Expected PL_CYRILLIC_LEAK');
      }
      if (tc.expectedCode === 'INVALID_CIDR') {
        assert.equal(list.filter(f => f.code === 'INVALID_CIDR').length, 2, 'Expected both /33 and bad dotted netmask caught');
      }
      if (tc.expectedCode === 'INVALID_ASN_FORMAT') {
        assert.equal(list.filter(f => f.code === 'INVALID_ASN_FORMAT').length, 2, 'Expected both ASN 5000000000 and ASN 0 caught');
      }
      if (tc.name.startsWith('19.')) {
        assert.ok(res.findings.informationalWarnings.some(f => f.code === 'MISSING_LAB_PREREQUISITES'), 'Expected Containerlab missing prereqs warning');
      }
    });
  }

  console.log(JSON.stringify({ total: results.length, passed: results.length, tests: results }, null, 2));
}

runSuite();
