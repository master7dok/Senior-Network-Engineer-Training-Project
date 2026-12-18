// Role priorities use the existing self-assessment records, never inferred experience.
const COMPETENCY_DOMAINS=[
 'Enterprise Networking',
 'Routing & Switching',
 'Firewall Engineering',
 'Palo Alto',
 'Fortinet',
 'Aruba',
 'Network Security',
 'Cloud Networking',
 'Data Center Networking',
 'Automation',
 'Industrial Networking',
 'Technical Leadership',
 'Architecture Design',
 'English Technical Communication'
]
const COMPETENCY_DIMENSIONS=[
 'Theoretical',
 'Configuration',
 'Troubleshooting',
 'Architecture',
 'Production Proof'
]
let activeCompetencyRecords=null
if(typeof document!=='undefined'&&!window.__sneCompetencyBound){
 window.__sneCompetencyBound=true
 document.addEventListener('change',e=>{
  const box=e.target
  if(!box||box.type!=='checkbox'||!box.closest('#competency-readiness-matrix'))return
  const domain=box.dataset.domain
  const dim=box.dataset.dim
  if(!COMPETENCY_DOMAINS.includes(domain)||!COMPETENCY_DIMENSIONS.includes(dim))return
  let stored={}
  try{stored=JSON.parse(localStorage.getItem('sne_academy_v1'))||{}}catch{}
  if(!stored||typeof stored!=='object'||Array.isArray(stored))stored={}
  const matrix=(stored.competency_matrix&&typeof stored.competency_matrix==='object'&&!Array.isArray(stored.competency_matrix))?stored.competency_matrix:{}
  const row=(matrix[domain]&&typeof matrix[domain]==='object'&&!Array.isArray(matrix[domain]))?matrix[domain]:{}
  if(box.checked)row[dim]=true
  else delete row[dim]
  if(Object.keys(row).length)matrix[domain]=row
  else delete matrix[domain]
  stored.competency_matrix=matrix
  if(activeCompetencyRecords&&typeof activeCompetencyRecords==='object'){
   activeCompetencyRecords.competency_matrix=matrix
  }
  try{localStorage.setItem('sne_academy_v1',JSON.stringify(stored))}catch{}
  const root=box.closest('#competency-readiness-matrix')
  if(!root)return
  const tr=box.closest('tr')
  if(tr){
   const rowChecked=tr.querySelectorAll('input[type="checkbox"]:checked').length
   const scoreCell=tr.querySelector('.comp-row-score')
   if(scoreCell)scoreCell.textContent=rowChecked+'/'+COMPETENCY_DIMENSIONS.length
  }
  const total=COMPETENCY_DOMAINS.length*COMPETENCY_DIMENSIONS.length
  const checked=root.querySelectorAll('input[type="checkbox"]:checked').length
  const summary=root.querySelector('#competency-summary')
  if(summary)summary.textContent='Verified: '+checked+' / '+total+' ('+Math.round((checked/total)*100)+'%)'
 })
}
window.renderCareerPaths=(state,records,esc)=>{
 activeCompetencyRecords=records
 const paths=[
 ['Senior Network Engineer',['Campus resilience','Wireless migration','OSPF','Dark fiber','Incident response'],'Optional depth · DC fabrics and private cloud.','Prepare a staged campus migration. Draw the L2 boundary and routing handoff. Demonstrate a failed uplink, measured application recovery and a tested way back.'],
 ['Network Security Engineer',['PAN-OS policy','Firewall operations','Aruba access','Incident response','Automation'],'Optional depth · cloud security and identity proxies.','Submit a sanitized policy review with original and translated tuples, a permitted flow, a rejected flow, inspection evidence and a rollback decision.'],
 ['Network Architect',['BGP and WAN','Architecture board','Azure hybrid','AWS transit','Campus resilience'],'Optional depth · OT isolation and distributed application delivery.','Compare two transit designs using failure domains, route ownership, peak load and operational complexity. Include a diagram, a rejected alternative and an acceptance matrix.'],
 ['Principal Engineer',['Leadership and English','Architecture board','Automation','Incident response','BGP and WAN'],'Optional depth · product governance and capacity economics.','Defend a standard across countries with different maintenance windows. Set pilot exit criteria, exception ownership and a metric that would cause you to stop rollout.']
 ]
 const deck=window.ROLE_DECK
 const score=i=>records['q'+i]?.score
 const summary=paths.map(([name,groups,option,proof])=>{
  const pool=deck.map((q,i)=>i).filter(i=>groups.includes(deck[i][0]))
  const ready=pool.filter(i=>score(i)>=2)
  const priority=pool.filter(i=>!(score(i)>=2)).sort((a,b)=>(score(a)??1.5)-(score(b)??1.5))[0]
  return `<details><summary>${esc(name)} · ${ready.length}/${pool.length}</summary>
  <p>Essential · ${esc(groups.join(' · '))}</p><p>${esc(option)}</p><p>Portfolio test · ${esc(proof)}</p>
  ${priority===undefined?'<p>All priority prompts rated 2 or above. Defend the design under a new failure.</p>':'<p>Practice next · <a href="#/academy/role/'+priority+'">'+esc(deck[priority][1])+'</a></p>'}
  </details>`
 }).join('')
 const savedMatrix=(records&&typeof records.competency_matrix==='object'&&records.competency_matrix!==null&&!Array.isArray(records.competency_matrix))?records.competency_matrix:{}
 let verifiedTotal=0
 const matrixRows=COMPETENCY_DOMAINS.map(domain=>{
  const row=(savedMatrix[domain]&&typeof savedMatrix[domain]==='object'&&!Array.isArray(savedMatrix[domain]))?savedMatrix[domain]:{}
  let rowCount=0
  const cells=COMPETENCY_DIMENSIONS.map(dim=>{
   const checked=Boolean(row[dim])
   if(checked){rowCount++;verifiedTotal++}
   return `<td style="min-width:auto;padding:.45rem;text-align:center"><input type="checkbox" data-domain="${esc(domain)}" data-dim="${esc(dim)}" aria-label="${esc(domain)} · ${esc(dim)}" ${checked?'checked':''}></td>`
  }).join('')
  return `<tr><th scope="row" style="min-width:11rem;padding:.45rem">${esc(domain)}</th>${cells}<td class="comp-row-score" style="min-width:auto;padding:.45rem;text-align:center">${rowCount}/${COMPETENCY_DIMENSIONS.length}</td></tr>`
 }).join('')
 const totalCells=COMPETENCY_DOMAINS.length*COMPETENCY_DIMENSIONS.length
 const competencySection=`<article id="competency-readiness-matrix"><h2>Competency Readiness Matrix</h2>
 <p>Track verified competence across 14 domains and 5 dimensions. <strong>Marking topics complete never auto-awards competence</strong> — check a dimension only when you can demonstrate it independently.</p>
 <p id="competency-summary" role="status">Verified: ${verifiedTotal} / ${totalCells} (${Math.round((verifiedTotal/totalCells)*100)}%)</p>
 <div style="overflow-x:auto"><table><thead><tr><th style="min-width:11rem;padding:.45rem">Domain</th>${COMPETENCY_DIMENSIONS.map(d=>`<th style="min-width:auto;padding:.45rem;text-align:center">${esc(d)}</th>`).join('')}<th style="min-width:auto;padding:.45rem;text-align:center">Score</th></tr></thead><tbody>${matrixRows}</tbody></table></div></article>`
 return `<article><h2>Role-specific readiness</h2>
 <p>Each ratio counts practice prompts you rated at least 2/3. A score reflects your self-assessment. Use the portfolio test to check it against evidence. The same skill can matter for several roles.</p>
 ${summary}</article>
 ${competencySection}
 ${(() => {
    const roles = window.ENGINEERING_ROLES || [];
    if (!roles.length) return '';
    const langObj = (state.lang !== 'en' && window.LEARNING_I18N && window.LEARNING_I18N[state.lang]) || {};
    const rMap = langObj.engineeringRoles || {};
    const rUi = langObj.engineeringRolesUi || {};
    const heading = (rUi.heading || 'Role-Based Senior & Principal Interview Tracks ({count})').replace('{count}', String(roles.length));
    const intro = rUi.intro || 'Structured oral rehearsal scenarios across senior infrastructure, security, automation, and architecture tracks. Attempt your 30-second executive summary before revealing the model response and scoring rubric.';
    return `<article id="engineering-role-tracks"><h2>${esc(heading)}</h2>
  <p>${esc(intro)}</p>
  ${roles.map(r => {
    const rov = rMap[r.name] || {};
    const roleTitle = rov.roleTitle || r.name;
    const grpList = (rov.groups && rov.groups.length ? rov.groups : r.groups) || [];
    const origQ = rov.questionOriginal || r.question;
    const transQ = rov.questionTranslated;
    const crit = (rov.criteria && rov.criteria.length ? rov.criteria : r.criteria) || [];
    return `<details><summary>${esc(roleTitle)} · ${esc(grpList.join(' · '))}</summary>
  <p><strong>${esc(rUi.englishPromptLabel || rUi.scenarioLabel || 'Scenario:')}</strong> ${esc(origQ)}</p>
  ${transQ ? `<p><strong>${esc(rUi.translatedPromptLabel || 'Translated Scenario:')}</strong> ${esc(transQ)}</p>` : ''}
  <details><summary>${esc(rUi.revealSummary || 'Reveal Model Answer, Worked Example & Scoring Criteria')}</summary>
  <p><strong>${esc(rUi.shortAnswer || 'Short Interview Answer:')}</strong> ${esc(rov.short || r.short)}</p>
  <p><strong>${esc(rUi.expandedAnswer || 'Expanded Technical Reasoning:')}</strong> ${esc(rov.expanded || r.expanded)}</p>
  <p><strong>${esc(rUi.example || 'Worked Example:')}</strong> ${esc(rov.example || r.example)}</p>
  <p><strong>${esc(rUi.followup || 'Panel Follow-Ups:')}</strong> ${esc(rov.followup || r.followup)}</p>
  <p><strong>${esc(rUi.criteria || 'Scoring Criteria:')}</strong></p><ul>${crit.map(c => `<li>${esc(c)}</li>`).join('')}</ul>
  </details></details>`;
  }).join('')}</article>`;
  })()}
 ${(window.ENGLISH_LEADERSHIP_PHRASEBOOK && window.ENGLISH_LEADERSHIP_PHRASEBOOK.length) ? `<article id="english-leadership-phrasebook"><h2>Professional English &amp; Technical Leadership Communication (${window.ENGLISH_LEADERSHIP_PHRASEBOOK.length})</h2>
 <p>Practical phrasing across three registers (Concise B1–B2, Senior Engineering, Management-Facing) for incident bridges, Change Advisory Board pushes, TAC escalations, rollbacks, and offer discussions.</p>
 ${window.ENGLISH_LEADERSHIP_PHRASEBOOK.map(item => `<details><summary>${esc(item.title)}</summary>
 <p><em>Context:</em> ${esc(item.context)}</p>
 <p><strong>Concise (B1–B2):</strong> ${esc(item.simpleB1B2)}</p>
 <p><strong>Senior Engineering:</strong> ${esc(item.seniorEngineering)}</p>
 <p><strong>Management-Facing:</strong> ${esc(item.managementFacing)}</p>
 ${Array.isArray(item.keyTerms) && item.keyTerms.length ? `<p><strong>Key Terms:</strong> ${esc(item.keyTerms.join(', '))}</p>` : ''}
 ${Array.isArray(item.avoidPhrases) && item.avoidPhrases.length ? `<p><strong>Avoid:</strong> ${esc(item.avoidPhrases.join(' | '))}</p>` : ''}
 </details>`).join('')}</article>` : ''}
 <article><h2>Certification decisions · reviewed 16 December 2026</h2>
 <p>Pick a role first. Check the linked vendor page for exam language, regional availability, prerequisites and retirement before paying. An exam code alone does not establish a credential.</p>
 <details><summary>Security and firewall operations</summary>
 <p><a href="https://www2.paloaltonetworks.com/services/education/palo-alto-networks-ngfw-engineer">Palo Alto Networks Certified Next-Generation Firewall Engineer</a> covers deployment and administration. Rehearse a policy install, object correction, automation review and troubleshooting handoff in the <a href="#/academy/pan">PAN track</a> before scheduling.</p>
 <p>For <a href="#/academy/fortinet">Fortinet</a> start with NSE 4 in FortiOS. Use a qualifying Secure Networking specialization before the architecture track. The linked qualification section covers the 2026 program transition.</p></details>
 <details><summary>Enterprise routing and campus access</summary>
 <p><a href="https://www.cisco.com/site/us/en/learn/training-certifications/certifications/enterprise/ccnp-enterprise/index.html">Cisco CCNP Enterprise</a> combines a core and a concentration exam. Choose advanced routing if route filtering and failure recovery are recurring responsibilities. Explain an adjacently learned route that never becomes an installed route.</p>
 <p><a href="https://certification-learning.hpe.com/tr/datacard/Exam/HPE7-A01">HPE Network Campus Access Professional exam HPE7-A01</a> combines wired, wireless, RF, security and troubleshooting. Trace a roaming client from reassociation to its first successful application request. Confirm the full credential requirements separately.</p>
 <p><a href="https://www.juniper.net/content/dam/www/assets/training/us/en/jncis-ent-flyer.pdf">Juniper JNCIS-ENT</a> lists JNCIA-Junos as prerequisite. Practice policy import, candidate comparison and automatic rollback before progressing to enterprise specialist work.</p></details>
 <details><summary>Hybrid and cloud networking</summary>
 <p><a href="https://learn.microsoft.com/en-us/credentials/certifications/azure-network-engineer-associate/">Microsoft Certified Azure Network Engineer Associate</a> · AZ-700. Rehearse gateway transit, application delivery, private connectivity and security decisions in <a href="#/academy/library/lab">cloud labs</a>.</p>
 <p><a href="https://aws.amazon.com/certification/certified-advanced-networking-specialty/">AWS Certified Advanced Networking – Specialty</a> has a published final exam date of 31 December 2026. Already earned credentials retain their normal three-year term. For a three-month plan use hybrid connectivity, routing and security as portfolio objectives. Verify available alternatives in the live catalog.</p></details></article>
 <article><h2>Build a defensible portfolio</h2>
 <p>HLD · State the service objective, business impact of failure, two alternatives, trust boundaries, operating costs and the decision owner. LLD · Assign interfaces, VLANs, prefix ownership, rule direction, dependencies and rollback commands. Test both against the same outage and reconcile any assumptions.</p>
 <p>Change meeting · Ask the application owner to define acceptable loss. Reserve recovery time before allocating implementation minutes. Agree which signal triggers rollback, who calls it and when the next update is due.</p>
 <p>CV and LinkedIn · Distinguish your own work from the team outcome. Use a verified site count or recovery measurement only with permission. Describe lab work as lab work. Publish a sanitized design drawing and a fault analysis without customer names, internal addressing or console exports.</p>
 <p>STAR rehearsal · Choose one real migration. State the risk in one sentence, identify your decision, explain the evidence behind it and describe the observed result. Then answer “What would you change if the maintenance window were halved?”</p>
 <p>Offer discussion · “Could you confirm the contractual base, annual bonus criteria, on-call rotation and compensation for maintenance windows? I would also like to understand which global services this role owns.” Record guaranteed and conditional pay separately before comparing offers.</p></article>`
}
