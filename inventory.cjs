// Usage: node inventory.cjs. Counts source records, not rendered screenshots.
require('./validate.cjs')
const fs=require('node:fs'), assert=require('node:assert/strict')
const target={'core-engineering':60,cisco:60,aruba:40,'palo-alto':60,fortinet:113,juniper:65,arista:60,extreme:45,cloud:30,automation:30,services:40,'cloud-native':35}
const manifest={...require('./reference-review.json'),...require('./resume-references.json')}
const encor=new Set(['cisco-cef-cam-tcam-paths','cisco-enterprise-arch-intervlan','cisco-iosxe-qos-mqc','cisco-eigrp-dual-wide-metrics','cisco-pbr-fhrp-nsf-sso','cisco-trustsec-sxp-sgacl','cisco-catcenter-assurance','cisco-c9800-ha-rrm','cisco-ipv6-fhs','cisco-aci-multipod-l3out','cisco-sdwan-appqoe-zbfw','pan-scm-prisma-access','pan-gp-hip-saml','pan-dp-resource-exhaustion','pan-expedition-hw-refresh','aruba-central-groups-templates','aruba-clearpass-ha-onguard','aruba-cisco-migration-playbook','aruba-aos10-gw-cluster','forti-advpn2-loopback','forti-ot-iec62443-nis2','k8s-namespaces-veth-cni-paths','k8s-cilium-ebpf-bgp-hubble','k8s-calico-mtu-encap-tshoot','sre-sli-slo-blameless-rca','core-tcp-state-congestion','core-quic-http3-tls13','core-ipv6-nat64-464xlat','core-ospfv3-ipv6-design','pan-policy-zone-nat-deep','pan-wildfire-dns-security','pan-ipsec-ikev2-routebased','pan-enterprise-firewall-migration','cloud-aws-tgw-gwlb-inspection','cloud-azure-vwan-expressroute','cloud-multicloud-hybrid-dns','aruba-edgeconnect-sdwan','aruba-ekahau-warehouse-rf','ot-purdue-iec62443-conduits'])
const extension=t=>Boolean(t.reviewDate)||encor.has(t.id)
const unique=a=>new Set(a).size
const accessible=new Set(fs.readFileSync('fortinet-links.txt','utf8').trim().split(/\r?\n/).filter(l=>l.startsWith('200 ')).map(l=>l.split(' ')[1]))
const report=['# Curriculum inventory • 2026-12-17','',
'Before and after counts use the 17469d4 checkout and the additive curriculum modules. Each cell shows baseline → current. Design counts separately tagged whiteboard briefs. Older architecture explanations are excluded from that count. Labs include worksheets and simulations. Blocks include verification commands, GUI instructions, configuration, code and fixtures. They are not all executable CLI examples. See FORTINET_BACKLOG.md for the dedicated comparison against 6fac746.','',
'|Domain|Topics|Interview Q&A|Blocks|Troubleshooting|Labs|Design|PL / UK topic overlays|Remaining topics|',
'|---|---:|---:|---:|---:|---:|---:|---:|---:|']
const all=[]
const totals=Array.from({length:6},()=>[0,0])
const gap=[]
let translations=0
for(const v of LEARNING_HUB.vendors){
 const ts=v.categories.flatMap(c=>c.subcategories.flatMap(s=>s.topics))
 const old=ts.filter(t=>!extension(t))
 const measures=[t=>1,t=>t.interviewQA.length,t=>t.cliConfigs.length,t=>t.troubleshooting.length,t=>+!!t.labExercise,t=>+!!t.designBrief]
 const cells=measures.map((f,i)=>[old,ts].map((list,j)=>{
  const n=list.reduce((sum,t)=>sum+f(t),0)
  totals[i][j]+=n
  return n
 }).join(' → '))
 const overlays=['pl','uk'].map(lang=>ts.filter(t=>LEARNING_I18N[lang].vendors[v.id]?.topics?.[t.id]?.title).length)
 translations+=overlays[0]
 const missing=Math.max(0,target[v.id]-ts.length)
 gap.push(missing)
 report.push('|'+[v.name,...cells,overlays.join(' / '),missing].join('|')+'|')
 all.push(...ts)
}
assert.equal(totals[0][0],106)
report.push('|Total|'+totals.map(pair=>pair.join(' → ')).join('|')+'|'+translations+' / '+translations+'|'+gap.reduce((a,b)=>a+b,0)+'|')
const added=all.filter(extension)
const byMode={}
for(const block of all.flatMap(t=>t.cliConfigs)){
 const hint=blockContext(block)
 byMode[hint]=(byMode[hint]||0)+1
}
report.push('','## Procedure labels','','Display hints from command-context.js are pattern matches across all blocks. Each block has one primary hint. Mixed procedures can contain additional commands. These counts do not measure verified command syntax or production safety.','',...Object.entries(byMode).map(([k,v])=>'- '+k+' · '+v))
const questions=all.flatMap(t=>t.interviewQA.map(x=>x.q)).concat(ROLE_DECK.map(x=>x[1]),INTERVIEW_PANELS.map(p=>p.brief),DIAGNOSTICS.map(r=>r[1]))
assert.equal(unique(questions.map(q=>q.toLowerCase().trim())),questions.length)
report.push('', 'The diagnostic quiz contributes '+DIAGNOSTICS.length+' additional multiple-choice questions with explanations.')
const refs=[...new Set(added.flatMap(t=>t.references.map(r=>r.url.split('#')[0])))].sort()
const groups={}
for(const url of refs){
 const state=manifest[url]||(accessible.has(url)?'HTTP 200 during Fortinet review':'Pending review')
 ;(groups[state]??=[]).push(url)
}
const commands=/^(?:ip (?:link set|route add|prefix-list)|sysctl -w|interface |router (?:bgp|ospf)|route-map |spanning-tree |set (?:interfaces|protocols|policy-options|firewall|services)|enable jumbo-frame|monitor session|sflow destination|config system |aws ec2 (?:create|enable)|gcloud (?:dns|compute) .*create|az network route-table route create|vsx$|arp access-list|track \d)/mi
const configs=added.filter(t=>commands.test(t.cliConfigs[0].code))
report.push('','The Academy role deck adds '+ROLE_DECK.length+' predicted prompts and the timed interviews add '+INTERVIEW_PANELS.length+' opening briefs. Their four incident rounds reuse case material and are excluded from question totals. Across all banks '+unique(questions.map(q=>q.toLowerCase().trim()))+' of '+questions.length+' prompts have distinct normalized text. Semantic overlap is possible. The '+PAN_PATH.length+' PAN assignments and '+WEEKS.length+' weekly exercises are tracked separately.',
 '', 'A conservative command-pattern check finds '+configs.length+' new first blocks with identifiable CLI configuration lines. This is a lower bound, not a syntax or execution test. Remaining first blocks include GUI procedures, worksheets and scripts. The incident modules pair exercises with verification. The '+ENCOR_CHECKS.length+' ENCOR trace exercises and '+FIELD_REVIEWS.length+' scored evidence reviews are counted separately from embedded interview questions. A like-for-like executable CLI count is unavailable for legacy mixed blocks.',
 '', 'Matched topic IDs: '+configs.map(t=>t.id).join(', ')+'.',
 '', '## Reference coverage', '', 'Distinct new topic reference URLs after removing section anchors: '+refs.length+'. Review status refers to document access during authoring. It does not certify every command, software version or linked page. Baseline sources were not reverified.')
for(const [state,urls] of Object.entries(groups)){
 report.push('','### '+state+' ('+urls.length+')','',...urls.map(u=>'- <'+u+'>'))
}
fs.writeFileSync('INVENTORY.md',report.join('\n')+'\n')
console.log(report.slice(5,19).join('\n'), Object.entries(groups).map(([k,v])=>[k,v.length]))
