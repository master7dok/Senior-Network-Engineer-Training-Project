// Run from the project root with Chromium installed. Uses an isolated profile.
const fs=require('node:fs'),path=require('node:path'),os=require('node:os')
const {pathToFileURL}=require('node:url')
const http=require('node:http'),{execFile}=require('node:child_process')
const assert=require('node:assert/strict')
const chrome=process.env.CHROME || 'C:/Program Files/Google/Chrome/Application/chrome.exe'
const files=['index.html','styles.css',...Array.from(fs.readFileSync('index.html','utf8').matchAll(/script defer src="([^"]+)"/g),m=>m[1])]
const root=fs.mkdtempSync(path.join(os.tmpdir(),'hub-check-'))
for(const f of files){
 const dest=path.join(root,f)
 fs.mkdirSync(path.dirname(dest),{recursive:true})
 fs.copyFileSync(f,dest)
}
function test(){
 const $=s=>document.querySelector(s)
 const click=s=>$(s).click()
 const check=x=>{if(!x)throw Error('check failed '+location.hash)}
 const route=s=>{location.hash=s;window.dispatchEvent(new Event('hashchange'))}
 window.onload=async()=>{
 try{
 check($('#main-content').children.length)
 $('#global-search').value='OSPF'
 $('#global-search').dispatchEvent(new Event('input'))
 check($('.search-result-card'))
 click('#clear-search-btn')
 for(const v of LEARNING_HUB.vendors)for(const c of v.categories)for(const s of c.subcategories)for(const t of s.topics){
   route('/vendor/'+[v.id,c.id,s.id,t.id].join('/'))
   check($('#topic-notes')&&$('#topic-bookmark-btn').dataset.topicKey===v.id+'::'+t.id)
 }
 click('#topic-bookmark-btn')
 click('#topic-complete-btn')
 check(JSON.parse(localStorage.sne_hub_completed).length===1&&JSON.parse(localStorage.sne_hub_bookmarks).length===1)
 route('/roadmap');check($('.roadmap-checkbox'))
 route('/drill');check($('#main-content').textContent.length>100)
 route('/academy')
 click('#mock')
 for(let i=0;i<5;i++){click('#reveal');click('[data-score="2"]')}
 check($('#history').textContent.includes('10/15'))
 route('/academy/weeks');check(document.querySelectorAll('[data-done]').length===12)
 click('[data-done]')
 route('/academy/pan');check(document.querySelectorAll('[data-done]').length===30)
 const n=$('[data-note]')
 n.value='</textarea><i id="bad">test</i>'
 n.dispatchEvent(new Event('input',{bubbles:true}))
 route('/academy/weeks');check($('[data-done]').checked)
 route('/academy/pan');check(!$('#bad')&&$('[data-note]').value===n.value)
 route('/academy/career');check($('#export'))
 let payload
 window.Blob=class {constructor(parts){payload=parts[0]}}
 URL.createObjectURL=()=> 'blob:test'
 HTMLAnchorElement.prototype.click=()=>{}
 click('#export')
 const backup=JSON.parse(payload)
 check(backup.completed.length===1&&backup.bookmarks.length===1&&backup.records.history.length===1)
 const isolated=document.createElement('main')
 const storage={completed:'test_c',bookmarks:'test_b',drill:'test_d'}
 const state={route:{track:'career'},lang:'en',topicByKey:new Set(backup.completed),completed:new Set(),bookmarks:new Set(),drillStatus:{}}
 renderAcademy(isolated,state,String,storage)
 const restore=isolated.querySelector('#restore')
 await restore.onchange({target:{files:[{size:2,text:async()=>'{}'}]}})
 check(isolated.querySelector('#notice').textContent.includes('failed'))
 document.body.dataset.result='passed'
 }catch(e){document.body.dataset.result=e.stack}
 }
}
const index=path.join(root,'index.html')
fs.appendFileSync(index,'<script>('+test.toString()+')()</script>')
const server=http.createServer((req,res)=>{
 const f=req.url.slice(1)
 if(!files.includes(f))return res.writeHead(404).end()
 res.setHeader('Content-Type',f.endsWith('.js')?'text/javascript':f.endsWith('.css')?'text/css':'text/html')
 res.end(fs.readFileSync(path.join(root,f)))
})
server.listen(0,'127.0.0.1',async()=>{
 try{
 for(const [w,url] of [[390,pathToFileURL(index).href],[1440,'http://127.0.0.1:'+server.address().port+'/index.html']]){
 const {stdout}=await require('node:util').promisify(execFile)(chrome,['--headless','--disable-gpu','--no-first-run','--user-data-dir='+path.join(root,'profile'+w),'--window-size='+w+',900','--dump-dom',url],{windowsHide:true,timeout:20000,maxBuffer:5000000})
 const result=stdout.match(/<body[^>]*data-result="([^"]*)"/)?.[1]
 console.log(w,result||stdout.slice(-600))
 assert.equal(result,'passed')
 }
 }finally{server.close()}
})
