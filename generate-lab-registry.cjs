'use strict';
/**
 * Build-time generator for data/lab-registry.js (100% offline file:// compatible).
 * Scans every real directory inside labs/ so zero labs are hidden or duplicated manually.
 * Usage: node generate-lab-registry.cjs
 */
const fs = require('node:fs');
const path = require('node:path');

const repoRoot = __dirname;
const labsRoot = path.join(repoRoot, 'labs');
const outFile = path.join(repoRoot, 'data', 'lab-registry.js');

function inferVendorAndTech(dirName) {
  if (dirName.startsWith('wifi-')) return { vendor: 'cisco', tech: 'Wireless & RF' };
  if (dirName.startsWith('nexus-')) return { vendor: 'cisco', tech: 'Nexus & Data Center' };
  if (dirName.startsWith('multisite-')) return { vendor: 'cisco', tech: 'EVPN Multi-Site, DCI & NDFC' };
  if (dirName.startsWith('aci-')) return { vendor: 'cisco', tech: 'Cisco ACI' };
  if (dirName.startsWith('evpn-') && dirName !== 'evpn-vxlan-consistency') return { vendor: 'cisco', tech: 'VXLAN & BGP EVPN' };
  if (dirName.startsWith('sdwan-')) return { vendor: 'cisco', tech: 'Catalyst SD-WAN' };
  if (dirName.startsWith('sda-')) return { vendor: 'cisco', tech: 'SD-Access Fabric' };
  if (dirName.startsWith('catc-')) return { vendor: 'cisco', tech: 'Catalyst Center' };
  if (dirName.startsWith('nac-')) return { vendor: 'cisco', tech: 'ISE / NAC / 802.1X' };
  if (dirName.startsWith('cisco-')) return { vendor: 'cisco', tech: 'Campus Switching' };
  if (dirName.startsWith('rt-')) return { vendor: 'cisco', tech: 'Enterprise Routing' };
  if (dirName.includes('frr') || dirName.includes('bgp') || dirName.includes('ospf')) return { vendor: 'cross-vendor', tech: 'Enterprise Routing' };
  if (dirName.includes('evpn')) return { vendor: 'arista', tech: 'EVPN-VXLAN' };
  if (dirName.includes('k8s')) return { vendor: 'cloud-native', tech: 'Kubernetes & Cilium' };
  if (dirName.includes('f5')) return { vendor: 'services', tech: 'ADC / F5 BIG-IP' };
  if (dirName.includes('fw-nat')) return { vendor: 'palo-alto', tech: 'Firewall & NAT' };
  if (dirName.includes('ddi') || dirName.includes('sse') || dirName.includes('pki') || dirName.includes('cdn') || dirName.includes('ztna')) return { vendor: 'services', tech: 'Security & DDI Services' };
  if (dirName.includes('linux')) return { vendor: 'core-engineering', tech: 'Linux Networking' };
  if (dirName.includes('pcap')) return { vendor: 'core-engineering', tech: 'Packet Analysis' };
  return { vendor: 'cross-vendor', tech: 'NetOps & Automation' };
}

function titleFromDir(dirName) {
  return dirName
    .split('-')
    .map((w) => ({
      sda: 'SD-Access', catc: 'Catalyst Center', nac: 'ISE/NAC', wifi: 'Wi-Fi', rt: 'Routing',
      frr: 'FRR', bgp: 'BGP', ospf: 'OSPF', mtu: 'MTU', sgt: 'SGT', lisp: 'LISP', vxlan: 'VXLAN',
      evpn: 'EVPN', k8s: 'K8s', f5: 'F5', as3: 'AS3', ddi: 'DDI', dns: 'DNS', pki: 'PKI', crl: 'CRL',
      ocsp: 'OCSP', sse: 'SSE', pac: 'PAC', cdn: 'CDN', waf: 'WAF', ztna: 'ZTNA', scim: 'SCIM',
      poe: 'PoE', stp: 'STP', svl: 'SVL', rssi: 'RSSI', snr: 'SNR', rf: 'RF', ssid: 'SSID',
      api: 'API', swim: 'SWIM', gw: 'GW', isis: 'IS-IS', bfd: 'BFD', fhrp: 'FHRP', qos: 'QoS',
      psn: 'PSN', eap: 'EAP', mab: 'MAB', iosxe: 'IOS XE', mac: 'MAC', cli: 'CLI', c9800: 'C9800',
      ie3400: 'IE-3400', pcap: 'PCAP', pcaps: 'PCAPs', fw: 'FW', nat: 'NAT',
      vpc: 'vPC', lacp: 'LACP', vlan: 'VLAN', nxos: 'NX-OS', irb: 'IRB', arp: 'ARP',
      ecmp: 'ECMP', vtep: 'VTEP', vni: 'VNI', rt: 'RT', bum: 'BUM', mac: 'MAC',
      multisite: 'Multi-Site', dci: 'DCI', bgw: 'BGW', ndfc: 'NDFC', dr: 'DR',
      rto: 'RTO', rpo: 'RPO', srlg: 'SRLG', gir: 'GIR'
    }[w] || (w[0].toUpperCase() + w.slice(1))))
    .join(' ');
}

function firstTitleFromReadme(fullPath, fallback) {
  const readme = path.join(fullPath, 'README.md');
  if (!fs.existsSync(readme)) return fallback;
  const line = fs.readFileSync(readme, 'utf8').split(/\r?\n/).find((l) => l.trim().startsWith('#'));
  return line ? line.replace(/^#+\s*/, '').trim().slice(0, 110) : fallback;
}

const entries = [];

// 1. Browser Interactive Workbenches (9 AVAILABLE NOW, zero install)
const workbenches = [
  ['sim-cisco-tools', 'cisco-tools.js', 'Cisco Campus Hardware, PoE, Optics, STP & Upgrade Workbench', 'cisco', 'Campus Switching', 'Senior', 45, '#/academy/cisco', '15 unit tests PASS'],
  ['sim-routing-tools', 'routing-tools.js', 'BGP 13-Step, OSPF SPF/LSA, LPM, BFD, QoS & Redistribution Lab', 'cisco', 'Enterprise Routing', 'Senior', 60, '#/academy/routing', '38 unit tests PASS'],
  ['sim-nac-tools', 'nac-tools.js', 'Cisco ISE Policy Sets, IBNS 2.0, TrustSec & EAP/TEAP Flow Trainer', 'cisco', 'ISE / NAC / 802.1X', 'Senior', 45, '#/academy/nac', '32 unit tests PASS'],
  ['sim-catc-tools', 'catc-tools.js', 'Catalyst Center API Pagination, Inventory Reconciler, SWIM & Sizing', 'cisco', 'Catalyst Center', 'Senior', 50, '#/academy/catalyst-center', '65 unit tests PASS'],
  ['sim-wireless-tools', 'wireless-tools.js', 'Enterprise Wireless, RF Link Budget, ETSI/FCC Channels, C9800 & Migration', 'cisco', 'Wireless & RF', 'Senior', 60, '#/academy/wireless', '96+ unit tests PASS'],
  ['sim-sda-tools', 'sda-tools.js', 'Cisco SD-Access LISP, VXLAN-GPO MTU, Roles, SGT, Border/Fusion & Migration', 'cisco', 'SD-Access Fabric', 'Senior', 70, '#/academy/sda', '60+ unit tests PASS'],
  ['sim-sdwan-tools', 'sdwan-tools.js', 'Cisco Catalyst SD-WAN Workbench (10 Tools: OMP, TLOC/BFD, AAR, Policy, QoS, Migration & Challenge)', 'cisco', 'Catalyst SD-WAN', 'Senior', 80, '#/academy/sdwan', '146 unit tests PASS'],
  ['sim-nexus-tools', 'nexus-tools.js', 'Cisco Nexus & Data Center Workbench (8 Tools: Capacity, vPC Failure/Consistency, LACP, Optics, Console, Maintenance & Challenge)', 'cisco', 'Nexus & Data Center', 'Senior', 90, '#/academy/nexus', '128 unit tests PASS'],
  ['sim-evpn-tools', 'evpn-tools.js', 'Cisco VXLAN & BGP EVPN Workbench (10 Tools: Fabric, Encap, Routes, RD/RT, IRB, BUM/ARP, Mobility, Reachability, Console & Challenge)', 'cisco', 'VXLAN & BGP EVPN', 'Principal', 110, '#/academy/evpn', '188 unit tests PASS'],
  ['sim-multisite-tools', 'multisite-tools.js', 'Cisco EVPN Multi-Site, DCI & NDFC Workbench (10 Tools: Topology, DCI Capacity, BGW, Packet Walk, Route Propagation, NDFC Intent/API, GIR, DR & Incident Commander)', 'cisco', 'EVPN Multi-Site, DCI & NDFC', 'Principal', 120, '#/academy/multisite', '204 unit tests PASS'],
  ['sim-aci-tools', 'aci-tools.js', 'Cisco ACI Engineering Workbench (12 Tools: Fabric, MIT Explorer, Access Dependency, Tenant/VRF/BD/EPG, Contracts, EP Learning, Packet Walk, L3Out, APIC API, Console, Migration Gate & Incident Commander)', 'cisco', 'Cisco ACI', 'Principal', 140, '#/academy/aci', '253 unit tests PASS'],
  ['sim-tshoot-218', 'tshoot-sim.js', '4-Stage Branching Incident Troubleshooting Simulator (423 Scenarios)', 'cross-vendor', 'Troubleshooting', 'Senior', 120, '#/academy/tshoot', 'Browser-tested EN/UK/PL'],
  ['sim-fortinet-study', 'academy.js', 'Fortinet FortiOS 7.6 Interactive Study & Change-Plan Workbench', 'fortinet', 'Firewall & Security', 'Senior', 60, '#/academy/fortinet', 'fortinet-test.cjs PASS'],
  ['sim-evidence-reviews', 'academy.js', 'Cross-Vendor Scored Evidence Challenges', 'cross-vendor', 'Troubleshooting', 'Senior', 45, '#/academy/evidence', 'Browser-tested'],
  ['sim-practical-path', 'practical-path.js', 'Personalized Practical Learning Path (12-Week Core, 8-Week SD-WAN, 8-Week Nexus, 10-Week EVPN, 8-Week Multi-Site & 10-Week ACI)', 'cross-vendor', 'Career & Labs', 'Senior', 30, '#/academy/practical-path', 'Browser-tested'],
  ['guide-arch-projects', 'academy.js', '84 Architecture Capstones, 40 Migration Projects & 6 Config Reviews', 'cross-vendor', 'Architecture & Migrations', 'Principal', 860, '#/academy/projects', 'EN/UK/PL verified']
];

for (const [id, src, title, vendor, technology, difficulty, est, route, ver] of workbenches) {
  const isGuided = id.startsWith('guide-');
  entries.push({
    id,
    sourcePath: src,
    title,
    vendor,
    technology,
    difficulty,
    estimatedMinutes: est,
    labType: isGuided ? 'GUIDED_EXERCISE' : 'BROWSER_SIMULATION',
    status: 'AVAILABLE NOW',
    runtime: 'Browser JS',
    platform: 'Static HTML/JS',
    executionTarget: 'Local Browser',
    requiredEnvironment: 'Browser only',
    requiredSoftware: ['Modern browser (Chrome / Edge / Firefox)'],
    requiredImage: 'None',
    licenseRequirement: 'None',
    windowsCompatible: true,
    pythonRequired: false,
    linuxRequired: false,
    dockerRequired: false,
    noAdditionalInstall: true,
    verified: true,
    deviceTested: false,
    simulatedEvidence: true,
    objectives: [`Practice ${technology} decisions interactively offline`],
    prerequisites: ['Basic enterprise networking fundamentals'],
    setupInstructions: 'Open directly via index.html (file://) or static HTTP server.',
    executionInstructions: `Navigate to ${route} inside the portal.`,
    expectedEvidence: 'Deterministic calculated outputs, reasoning score, or completed rubric.',
    verificationMethod: ver,
    resetProcedure: 'Reload route or click Reset button inside the workbench.',
    validationStatus: ver,
    relatedTopics: [],
    artifacts: [src],
    route,
    actionKind: isGuided ? 'OPEN EXERCISE' : 'OPEN SIMULATOR'
  });
}

// 2. Scan ALL real directories inside labs/
const labDirs = fs.readdirSync(labsRoot, { withFileTypes: true })
  .filter((d) => d.isDirectory() && d.name !== '__pycache__')
  .map((d) => d.name)
  .sort();

for (const dir of labDirs) {
  const full = path.join(labsRoot, dir);
  if (/^sdwan-topo-\d\d$/.test(dir)) {
    const spec = JSON.parse(fs.readFileSync(path.join(full, 'topology.json'), 'utf8'));
    if (spec.id !== dir) throw new Error('Invalid topology ID ' + dir);
    const sourcePath = 'labs/' + dir;
    entries.push({
      id: dir, sourcePath, title: spec.title, vendor: 'Cisco', technology: 'SD-WAN',
      difficulty: 'Senior', estimatedMinutes: 60, labType: 'DOCUMENTATION_ONLY',
      status: 'VERIFICATION REQUIRED', runtime: 'Markdown Documentation', platform: 'Repository Docs',
      executionTarget: 'Design review', requiredEnvironment: 'Isolated emulator for implementation',
      requiredSoftware: ['Markdown reader'], requiredImage: 'C8000V and control components for implementation',
      licenseRequirement: 'Cisco entitlement for implementation',
      windowsCompatible: true, pythonRequired: false, linuxRequired: false, dockerRequired: false,
      noAdditionalInstall: true, verified: false, deviceTested: false, simulatedEvidence: false,
      objectives: [spec.objective], prerequisites: ['Review README prerequisites and safety precautions'],
      setupInstructions: 'Documentation only. Implementation requires an isolated emulator, licensed vendor images and release verification.',
      executionInstructions: spec.workflow + '\n' + spec.fault,
      expectedEvidence: spec.solution, verificationMethod: spec.commands.join(' · '),
      resetProcedure: 'Restore coordinated snapshots and original wiring following README.',
      validationStatus: 'REQUIRES VERIFICATION', relatedTopics: [],
      artifacts: [sourcePath + '/README.md', sourcePath + '/topology.json'], route: null, actionKind: 'READ LESSON'
    });
    continue;
  }
  const files = fs.readdirSync(full).filter((f) => fs.statSync(path.join(full, f)).isFile()).sort();
  const pyFiles = files.filter((f) => f.endsWith('.py') && !f.startsWith('test_'));
  const testFiles = files.filter((f) => f.startsWith('test_') && f.endsWith('.py'));
  const clabFiles = files.filter((f) => f.endsWith('.clab.yml') || f.endsWith('.clab.yaml'));
  const shFiles = files.filter((f) => f.endsWith('.sh'));
  const hasConf = files.some((f) => f.endsWith('.conf') || f.endsWith('.cfg'));
  const jsonFiles = files.filter((f) => f.endsWith('.json'));
  const { vendor, tech } = inferVendorAndTech(dir);
  const title = firstTitleFromReadme(full, titleFromDir(dir));

  let labType = 'OFFLINE_PYTHON';
  let status = 'AVAILABLE NOW';
  let runtime = 'Python 3.11+ stdlib';
  let platform = 'Windows / Linux / macOS';
  let linuxReq = false;
  let dockerReq = false;
  let pyReq = pyFiles.length > 0 || testFiles.length > 0;
  let winCompat = true;
  let setup = 'No external packages required — Python 3.11+ standard library only.';
  let execPs = '';
  let execLinux = '';

  if (clabFiles.length > 0 && !pyReq) {
    labType = 'CONTAINERLAB';
    status = 'LOCAL SETUP REQUIRED';
    runtime = 'Docker + Containerlab + FRR';
    platform = 'Linux / WSL2';
    linuxReq = true;
    dockerReq = true;
    winCompat = false;
    setup = 'Requires Linux host or WSL2 with Docker Engine and Containerlab installed.';
    execPs = `wsl -e bash -lc "cd labs/${dir} && sudo containerlab deploy -t ${clabFiles[0]}"`;
    execLinux = `cd labs/${dir} && sudo containerlab deploy -t ${clabFiles[0]}`;
  } else if (shFiles.length > 0 && !pyReq) {
    labType = 'LOCAL_LINUX';
    status = 'LOCAL SETUP REQUIRED';
    runtime = 'Linux shell / iproute2';
    platform = 'Linux / WSL2';
    linuxReq = true;
    winCompat = false;
    setup = 'Requires Linux host or WSL2 with iproute2/netns privileges.';
    execPs = `wsl -e bash -lc "cd labs/${dir} && bash ${shFiles[0]}"`;
    execLinux = `cd labs/${dir} && bash ${shFiles[0]}`;
  } else if (hasConf && !pyReq) {
    labType = 'GUIDED_EXERCISE';
    status = 'LOCAL SETUP REQUIRED';
    runtime = 'FRRouting / Emulator config';
    platform = 'Linux / WSL2 / Containerlab';
    linuxReq = true;
    winCompat = false;
    setup = 'Config starter artifact for FRRouting or equivalent container lab.';
    execPs = `Get-Content labs\\${dir}\\${files[0]}`;
    execLinux = `cat labs/${dir}/${files[0]}`;
  } else {
    const mainPy = pyFiles[0] || '';
    const sampleJson = jsonFiles[0] || '';
    const testPy = testFiles[0] || '';
    const psParts = [`Set-Location ".\\labs\\${dir}"`, '$env:PYTHONDONTWRITEBYTECODE="1"'];
    const lxParts = [`cd labs/${dir}`];
    if (testPy) {
      psParts.push(`python -B -m unittest ${testPy}`);
      lxParts.push(`PYTHONDONTWRITEBYTECODE=1 python3 -B -m unittest ${testPy}`);
    }
    if (mainPy && sampleJson) {
      psParts.push(`python -B ${mainPy} --input ${sampleJson}`);
      lxParts.push(`PYTHONDONTWRITEBYTECODE=1 python3 -B ${mainPy} --input ${sampleJson}`);
    } else if (mainPy) {
      psParts.push(`python -B ${mainPy} --help`);
      lxParts.push(`PYTHONDONTWRITEBYTECODE=1 python3 -B ${mainPy} --help`);
    }
    execPs = psParts.join(' ; ');
    execLinux = lxParts.join(' && ');
    if (clabFiles.length > 0) {
      dockerReq = true;
      setup += ` Optional Containerlab topology (${clabFiles[0]}) requires Linux/WSL2 + Docker.`;
    }
  }

  entries.push({
    id: `lab-${dir}`,
    sourcePath: `labs/${dir}`,
    title,
    vendor,
    technology: tech,
    difficulty: 'Senior',
    estimatedMinutes: labType === 'OFFLINE_PYTHON' ? 20 : 45,
    labType,
    status,
    runtime,
    platform,
    executionTarget: labType === 'OFFLINE_PYTHON' ? 'Local CLI (VS Code / PowerShell / bash)' : 'Local Linux / Containerlab',
    requiredEnvironment: labType === 'OFFLINE_PYTHON' ? 'Python 3.11+ stdlib' : runtime,
    requiredSoftware: labType === 'OFFLINE_PYTHON' ? ['Python 3.11+', 'VS Code (recommended)'] : ['Linux / WSL2', ...(dockerReq ? ['Docker Engine', 'Containerlab'] : [])],
    requiredImage: clabFiles.length > 0 ? 'FRRouting container image (see clab YAML)' : 'None',
    licenseRequirement: 'None (open source / stdlib)',
    windowsCompatible: winCompat,
    pythonRequired: pyReq,
    linuxRequired: linuxReq,
    dockerRequired: dockerReq,
    noAdditionalInstall: false,
    verified: testFiles.length > 0,
    deviceTested: false,
    simulatedEvidence: true,
    objectives: [`Inspect and execute ${dir} using synthetic offline fixtures`],
    prerequisites: labType === 'OFFLINE_PYTHON' ? ['Python 3.11+'] : ['Linux / WSL2 CLI basics'],
    setupInstructions: setup,
    executionInstructions: `PowerShell:\n${execPs}\n\nLinux/WSL2:\n${execLinux}`,
    expectedEvidence: testFiles.length > 0 ? `unittest passes (OK) and deterministic findings from synthetic fixtures.` : 'Topology deploys or config loads cleanly in isolated lab.',
    verificationMethod: testFiles.length > 0 ? `python -B -m unittest ${testFiles[0]}` : 'Manual inspection / emulator deploy',
    resetProcedure: 'Stateless synthetic lab — no persistent changes; destroy containerlab topology if deployed.',
    validationStatus: testFiles.length > 0 ? 'Automated unit test in python-test.cjs' : 'Static artifact (Linux/Docker required)',
    relatedTopics: [],
    artifacts: files.map((f) => `labs/${dir}/${f}`),
    route: status === 'AVAILABLE NOW' ? '#/academy/projects' : null,
    actionKind: labType === 'OFFLINE_PYTHON' ? 'DOWNLOAD LAB FILES' : 'VIEW SETUP INSTRUCTIONS'
  });
}

// 3. Future Proxmox / Emulator / Licensed Appliance / Physical Hardware Entries (NO fake Launch buttons!)
const plannedEntries = [
  {
    id: 'plan-cml-sda', sourcePath: 'PROXMOX_INTEGRATION_ROADMAP.md', title: 'Cisco SD-Access Fabric Control/Edge/Border Lab (CML)',
    vendor: 'cisco', technology: 'SD-Access Fabric', difficulty: 'Expert', estimatedMinutes: 240,
    labType: 'CISCO_CML', status: 'EMULATOR REQUIRED', runtime: 'Cisco Modeling Labs', platform: 'Proxmox Nested VM (Planned)',
    executionTarget: 'Future Proxmox Lab Host', requiredEnvironment: 'CML VM + authorized images',
    requiredSoftware: ['Cisco Modeling Labs'], requiredImage: 'Catalyst 9000v (licensed)', licenseRequirement: 'Valid Cisco CML license required',
    windowsCompatible: false, pythonRequired: false, linuxRequired: true, dockerRequired: false, noAdditionalInstall: false, verified: false,
    objectives: ['Build multi-node LISP/VXLAN-GPO fabric control and border lab'],
    prerequisites: ['Authorized CML license', 'Verify sizing in official Cisco docs before procurement'],
    setupInstructions: 'NOT YET CONNECTED — verify Cisco CML nested virtualization and memory sizing prior to deployment.',
    executionInstructions: 'Future Proxmox orchestration contract documented in FUTURE_LAB_API_CONTRACT.md.',
    expectedEvidence: 'Live CLI show lisp / show cts / show ip route vrf captures.',
    verificationMethod: 'Pending physical/virtual lab provisioning', resetProcedure: 'Revert CML lab snapshot.',
    validationStatus: 'PLANNED — NOT VERIFIED', relatedTopics: ['sda5c4-arch-node-roles'], artifacts: ['PROXMOX_INTEGRATION_ROADMAP.md'], route: null, actionKind: 'VIEW SETUP INSTRUCTIONS'
  },
  {
    id: 'plan-eveng-aruba-cx', sourcePath: 'LAB_EXECUTION_MATRIX.md', title: 'Aruba AOS-CX VSX + EVPN-VXLAN Multi-Vendor Lab (EVE-NG)',
    vendor: 'aruba', technology: 'Campus Switching', difficulty: 'Senior', estimatedMinutes: 180,
    labType: 'EVE_NG', status: 'EMULATOR REQUIRED', runtime: 'EVE-NG Community / Pro', platform: 'Proxmox Nested VM (Planned)',
    executionTarget: 'Future Proxmox Lab Host', requiredEnvironment: 'EVE-NG VM + Aruba OVA',
    requiredSoftware: ['EVE-NG'], requiredImage: 'Aruba AOS-CX OVA (authorized)', licenseRequirement: 'Authorized HPE Aruba image access required',
    windowsCompatible: false, pythonRequired: false, linuxRequired: true, dockerRequired: false, noAdditionalInstall: false, verified: false,
    objectives: ['Validate VSX keepalive, MCLAG, and EVPN-VXLAN interoperability'],
    prerequisites: ['EVE-NG host', 'Authorized AOS-CX image'], setupInstructions: 'Planned integration — no live host configured.',
    executionInstructions: 'Refer to LAB_EXECUTION_MATRIX.md.', expectedEvidence: 'show vsx status / show bgp l2vpn evpn summary.',
    verificationMethod: 'Pending emulator deployment', resetProcedure: 'Wipe/restore EVE-NG lab snapshot.',
    validationStatus: 'PLANNED — NOT VERIFIED', relatedTopics: [], artifacts: ['LAB_EXECUTION_MATRIX.md'], route: null, actionKind: 'VIEW SETUP INSTRUCTIONS'
  },
  {
    id: 'plan-va-panos', sourcePath: 'PROXMOX_INTEGRATION_ROADMAP.md', title: 'Palo Alto VM-Series HA Active/Passive & GlobalProtect Lab',
    vendor: 'palo-alto', technology: 'Firewall & Security', difficulty: 'Senior', estimatedMinutes: 180,
    labType: 'VIRTUAL_APPLIANCE', status: 'LICENSE REQUIRED', runtime: 'KVM / QEMU VM', platform: 'Proxmox VE (Planned)',
    executionTarget: 'Future Proxmox Lab Host', requiredEnvironment: 'Licensed VM-Series evaluation/commercial VM',
    requiredSoftware: ['Proxmox VE / KVM'], requiredImage: 'PAN-OS VM-Series qcow2', licenseRequirement: 'Valid Palo Alto Networks license required',
    windowsCompatible: false, pythonRequired: false, linuxRequired: true, dockerRequired: false, noAdditionalInstall: false, verified: false,
    objectives: ['Configure HA1/HA2, NAT, security policies, and GlobalProtect'],
    prerequisites: ['Valid PAN-OS license', 'Isolated virtual bridges'], setupInstructions: 'Verify current official VM-Series sizing before provisioning.',
    executionInstructions: 'Future API contract only.', expectedEvidence: 'show high-availability state / show session all.',
    verificationMethod: 'Pending license & host setup', resetProcedure: 'Restore Proxmox golden snapshot.',
    validationStatus: 'PLANNED — LICENSE REQUIRED', relatedTopics: [], artifacts: ['PROXMOX_INTEGRATION_ROADMAP.md'], route: null, actionKind: 'VIEW SETUP INSTRUCTIONS'
  },
  {
    id: 'plan-va-fortigate', sourcePath: 'PROXMOX_INTEGRATION_ROADMAP.md', title: 'Fortinet FortiGate-VM 7.6 HA + ADVPN + FortiManager Lab',
    vendor: 'fortinet', technology: 'Firewall & Security', difficulty: 'Senior', estimatedMinutes: 180,
    labType: 'VIRTUAL_APPLIANCE', status: 'LICENSE REQUIRED', runtime: 'KVM / QEMU VM', platform: 'Proxmox VE (Planned)',
    executionTarget: 'Future Proxmox Lab Host', requiredEnvironment: 'FortiGate-VM / FortiManager-VM',
    requiredSoftware: ['Proxmox VE / KVM'], requiredImage: 'FortiOS 7.6 VM qcow2', licenseRequirement: 'Fortinet account / license required',
    windowsCompatible: false, pythonRequired: false, linuxRequired: true, dockerRequired: false, noAdditionalInstall: false, verified: false,
    objectives: ['Validate FGCP HA, SD-WAN ADVPN, and FMG revision conflict rollback'],
    prerequisites: ['Valid Fortinet license'], setupInstructions: 'Verify FortiOS 7.6 VM trial limitations before use.',
    executionInstructions: 'Future API contract only.', expectedEvidence: 'get system ha status / diagnose sys sdwan.',
    verificationMethod: 'Pending license & host setup', resetProcedure: 'Restore Proxmox snapshot.',
    validationStatus: 'PLANNED — LICENSE REQUIRED', relatedTopics: [], artifacts: ['PROXMOX_INTEGRATION_ROADMAP.md'], route: null, actionKind: 'VIEW SETUP INSTRUCTIONS'
  },
  {
    id: 'plan-va-ise-catc', sourcePath: 'FUTURE_LAB_API_CONTRACT.md', title: 'Cisco ISE Evaluation + Catalyst Center Sandbox API Integration',
    vendor: 'cisco', technology: 'ISE / NAC / 802.1X', difficulty: 'Expert', estimatedMinutes: 240,
    labType: 'VIRTUAL_APPLIANCE', status: 'VERIFICATION REQUIRED', runtime: 'KVM / ESXi / DevNet Sandbox', platform: 'Dedicated Lab Server / Cloud Sandbox',
    executionTarget: 'Future Lab / DevNet Always-On', requiredEnvironment: 'ISE eval VM or DevNet Sandbox',
    requiredSoftware: ['ESXi/KVM or DevNet'], requiredImage: 'Cisco ISE / DN-SW-APL (licensed)', licenseRequirement: 'Cisco eval/enterprise license required',
    windowsCompatible: false, pythonRequired: false, linuxRequired: true, dockerRequired: false, noAdditionalInstall: false, verified: false,
    objectives: ['Validate live REST API pagination and pxGrid integration against sandbox'],
    prerequisites: ['Verify official DN-SW-APL and ISE compute specs before procurement'], setupInstructions: 'Not connected.',
    executionInstructions: 'Use DevNet Always-On Sandbox or future authorized server.', expectedEvidence: 'Sanitized HTTP 200/429 JSON payloads.',
    verificationMethod: 'Pending official sizing verification', resetProcedure: 'Revert sandbox/VM snapshot.',
    validationStatus: 'VERIFICATION REQUIRED', relatedTopics: [], artifacts: ['FUTURE_LAB_API_CONTRACT.md'], route: null, actionKind: 'VIEW SETUP INSTRUCTIONS'
  },
  {
    id: 'plan-hw-wifi-rf', sourcePath: 'LAB_CENTER.md', title: 'Physical RF Survey, PoE++ mGig, C9800 & Industrial Scanner Pilot',
    vendor: 'cisco', technology: 'Wireless & RF', difficulty: 'Expert', estimatedMinutes: 300,
    labType: 'PHYSICAL_HARDWARE_REQUIRED', status: 'HARDWARE REQUIRED', runtime: 'Physical Lab Bench', platform: 'On-Prem RF Test Rig',
    executionTarget: 'Physical Lab Only', requiredEnvironment: 'Physical APs, PoE++ switch, survey adapter',
    requiredSoftware: ['Spectrum analyzer / survey tool'], requiredImage: 'Physical hardware only', licenseRequirement: 'Hardware + RF regulatory compliance',
    windowsCompatible: false, pythonRequired: false, linuxRequired: false, dockerRequired: false, noAdditionalInstall: false, verified: false,
    objectives: ['Capture real RSSI/SNR, multipath, DFS radar, and industrial scanner roams'],
    prerequisites: ['Authorized RF test space'], setupInstructions: 'Cannot be faithfully emulated in Proxmox/CML/EVE-NG.',
    executionInstructions: 'Execute on physical test bench following safety and ETSI/FCC limits.', expectedEvidence: 'Real Ekahau/APoS plots and Radiotap PCAPs.',
    verificationMethod: 'Physical measurement required', resetProcedure: 'Restore AP/WLC baseline config.',
    validationStatus: 'HARDWARE REQUIRED', relatedTopics: [], artifacts: ['LAB_CENTER.md'], route: null, actionKind: 'VIEW SETUP INSTRUCTIONS'
  },
  {
    id: 'doc-proxmox-arch', sourcePath: 'PROXMOX_INTEGRATION_ROADMAP.md', title: 'Future Proxmox VE Integration Architecture & API Contract',
    vendor: 'cross-vendor', technology: 'Lab Platform', difficulty: 'Senior', estimatedMinutes: 30,
    labType: 'DOCUMENTATION_ONLY', status: 'PLANNED', runtime: 'Markdown Documentation', platform: 'Repository Docs',
    executionTarget: 'Design Phase Only', requiredEnvironment: 'Markdown reader',
    requiredSoftware: ['Any editor / browser'], requiredImage: 'None', licenseRequirement: 'None',
    windowsCompatible: true, pythonRequired: false, linuxRequired: false, dockerRequired: false, noAdditionalInstall: true, verified: true,
    objectives: ['Review zero-secret, isolated-bridge Proxmox integration blueprint'],
    prerequisites: ['Read LAB_CENTER.md'], setupInstructions: 'Read directly from repository root.',
    executionInstructions: 'Design docs only — zero live API deployment.', expectedEvidence: 'Completed security & isolation checklist before Phase 1.',
    verificationMethod: 'Manual architecture review', resetProcedure: 'N/A',
    validationStatus: 'DOCUMENTATION ONLY', relatedTopics: [], artifacts: ['LAB_CENTER.md', 'PROXMOX_INTEGRATION_ROADMAP.md', 'LAB_EXECUTION_MATRIX.md', 'FUTURE_LAB_API_CONTRACT.md'], route: null, actionKind: 'READ LESSON'
  }
];

for (const p of plannedEntries) {
  entries.push({ ...p, deviceTested: false, simulatedEvidence: false });
}

// Verify unique IDs
const idSet = new Set();
for (const e of entries) {
  if (idSet.has(e.id)) throw new Error(`Duplicate lab registry ID: ${e.id}`);
  idSet.add(e.id);
}

const header = `/**
 * Auto-generated by generate-lab-registry.cjs — DO NOT EDIT MANUALLY.
 * Total entries: ${entries.length} (from ${workbenches.length} workbenches/exercises, ${labDirs.length} labs/ directories, ${plannedEntries.length} planned/emulator/hardware entries).
 * 100% offline file:// compatible (<script defer>, zero fetch()).
 */
(function (root) {
  'use strict';
  const data = ${JSON.stringify(entries, null, 2)};
  if (typeof module === 'object' && module.exports) module.exports = data;
  if (root && typeof root === 'object') root.LAB_REGISTRY_DATA = data;
})(typeof window !== 'undefined' ? window : globalThis);
`;

fs.writeFileSync(outFile, header, 'utf8');
console.log(JSON.stringify({
  outFile: 'data/lab-registry.js',
  totalEntries: entries.length,
  workbenches: workbenches.length,
  scannedLabDirs: labDirs.length,
  planned: plannedEntries.length
}, null, 2));
