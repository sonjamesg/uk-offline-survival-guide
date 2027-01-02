const key123='survival-db:vault',norm123=x=>String(x||'').toLowerCase().replace(/[^\p{L}\p{N}]+/gu,' ').trim(),routes123={'what to do with your pooh':['/guide/sanitation'],'pooh':['/guide/sanitation'],'emergency toilets':['/guide/sanitation']}
for(const line of ('cpr|choking|child choking|baby choking|recovery position|cardiac arrest:protocol/act-cpr-choking\nbleeding|severe bleeding|deep cut:protocol/act-severe-bleeding\npower cut|no electricity|power outage|blackout:guide/power-cut-first-hour\nno water|no tap water|water cut|water outage:guide/mains-water-outage-household\nco alarm|carbon monoxide|carbon monoxide alarm:medical/carbon-monoxide\nflood|flash flood|flooding:playbook/flood\ni cut my finger|cut finger:guide/wound-care,protocol/act-severe-bleeding\nburn|burnt my hand|burned my hand|burns|scald:medical/burns-scalds\nepipen|anaphylaxis|epi pen:medical/anaphylaxis\n999|112|rescue:guide/uk-emergency-help\nfit|fits:act,medical/seizure\nsomeone collapsed|collapsed|chest pain|fall|unconscious|first aid|help:act,guide/uk-emergency-help\nfield journal|journal:journal\noffline maps|map|maps:map\nwater:protocol/act-water,guide/tap-water-notice,guide/mains-water-outage-household\nno heating:guide/one-room-warmth\nration calculator:tools/ration\ngas leak|smell gas:guide/gas-leak-building-collapse\nmilitary:insights/storm-support/\nfire:guide/house-flat-wildfire-escape\nboil notice|unsafe tap|boil water:guide/tap-water-notice\npoisoning:medical/poisoning\nasthma:medical/asthma-attack\nno phone signal|phone signal:guide/phone-network-outage\nmushrooms|mushroom|fungi:fungi\nplants:plants\nmedical equipment:guide/medical-power-backup-plan\nbackup:settings\npet food|dog:guide/pet-emergency-plan\npotatoes:tools/garden\nallergy:medical/anaphylaxis,medical/allergic-rash\nheatstroke|shivering:protocol/act-cold-heat\n12 volt:guide/vehicle-12v-power\nevacuate:guide/bug-in-bug-out\nflooded road:guide/uk-flood-storm-surge\ncarer|baby:guide/babies-elderly-vulnerable-offgrid\nfridge:storage\nkit:kit\ncamp stove:kit/outdoor-stove\nbattery radio:kit/battery-radio\npower bank:kit/portable-power-bank\nwet clothing:protocol/act-cold-heat\nlost:playbook/lost-temperate\nshelter:shelter-security\ntide:guide/north-cornwall-tides\nfish:fishing\nmackerel:coast/mackerel\nbandage:checklists/first-aid-kit\nelectricity:guide/power-cut-first-hour\nwalking:map\ndrink:guide/water-storage\nphone charger:guide/vehicle-12v-power\nhome:').split('\n')){
 const [qs,paths]=line.split(':');for(let q of qs.split('|'))routes123[q]=paths.split(',').map(x=>'/'+x)
}
const names123={'/fungi':'Fungi','/plants':'Plants','/fishing':'Fishing','/storage':'Food storage','/shelter-security':'Shelter, winter and security','/kit':'Recommended Kit','/kit/outdoor-stove':'Outdoor stove','/kit/battery-radio':'Battery radio','/kit/portable-power-bank':'Portable power bank','/act':'Act Now • choose the emergency','/journal':'Field Journal','/map':'Offline maps','/':'Home','/tools/garden':'Garden planner','/settings':'Data and backups','/tools/ration':'Ration calculator'}
const cache123=new WeakMap()
function rank123(docs,str,kind,severity){
 const q=norm123(str),words=q.split(' '),prior=Object.hasOwn(routes123,q)?routes123[q]:[],rows=[],seen=new Set
 if(!q)return []
 for(const d of docs){
 let path=d.href.replace(/^#/,'').replace(/\/$/,'')||'/';seen.add(path)
 if((kind&&d.kind!==kind)||(severity&&d.severity!==severity))continue
 let v=cache123.get(d)
 if(!v){v=[d.title,d.tags.join(' '),d.summary,String(d.text||'').slice(0,12000)].map(x=>' '+norm123(x)+' ');cache123.set(d,v)}
 let n=prior.findIndex(x=>x===path||x===path+'/'),points=words.map(w=>v.findIndex(x=>x.includes(' '+w+' ')))
 if(n<0&&points.includes(-1))continue
 let score=n>=0?10000-n:v[0].trim()===q?9000:(v[0].includes(' '+q+' ')?400:0)+(d.kind==='protocol'?35:d.kind==='medical'?20:0)-points.reduce((a,b)=>a+b,0)*50
 rows.push({doc:d,score,snippet:d.summary||''})
 }
 if(!kind&&!severity)prior.forEach((path,i)=>{if(!seen.has(path.replace(/\/$/,'')||'/')&&names123[path])rows.push({score:10000-i,doc:{href:path,id:path,kind:'tool',severity:'routine',title:names123[path],summary:''},snippet:''})})
 return rows.filter(x=>!prior.length||x.score>=9000||x.doc.kind==='manual'||(x.score>=200&&!['fit','fall','999','112','co alarm','someone collapsed','chest pain'].includes(q))).sort((a,b)=>b.score-a.score)
}
let last123
document.addEventListener('focusin',e=>{if(!e.target.closest('.search-modal'))last123=e.target},true)
document.addEventListener('click',e=>{if(!document.querySelector('.search-modal')&&e.target.closest('button'))last123=e.target.closest('button')},true)
function dialog123(u,reset){
 const back=last123,el=u.current,box=el.closest('.search-modal')
 reset();el.focus();el.select()
 function key(e){
 const links=[...box.querySelectorAll('input,button,select,a[href]')].filter(x=>x.offsetWidth&&!x.disabled)
 if(e.key==='Tab'){e.preventDefault();let i=links.indexOf(document.activeElement);links[(i+(e.shiftKey?-1:1)+links.length)%links.length].focus()}
 if(e.key==='Enter'&&e.target===el&&el.value.trim()&&!e.isComposing){
 e.preventDefault();let a=box.querySelector('a.hit');if(a){if((routes123[norm123(el.value)]||[]).length>1)a.focus();else a.click()}}
 }
 document.addEventListener('keydown',key,true)
 return ()=>{document.removeEventListener('keydown',key,true);if(back?.isConnected)back.focus({preventScroll:true})}
}
function alert123(text,id='storage'){
 let a=document.getElementById('notice123'+id)
 if(!a){a=document.createElement('aside');a.id='notice123'+id;a.setAttribute('role','alert');a.style.cssText='position:relative;z-index:10;background:#ffe7a2;color:#211d14;padding:12px 18px;font:600 16px/1.45 system-ui';document.body.prepend(a)}
 a.textContent=text;return a
}
function limited123(){alert123('Read-only for local records. Storage is blocked or full. You can still read guides. Copy unsaved changes before leaving. Do not clear your data.').scrollIntoView({block:'nearest'})}
try{let k='probe'+Math.random();localStorage.setItem(k,'1');localStorage.removeItem(k)}catch{limited123()}
try{if(!window.indexedDB)throw Error();let r=indexedDB.open('survival-db-imports');r.onupgradeneeded=()=>r.transaction.abort();r.onerror=()=>{if(r.error.name!=='AbortError')db123()};r.onsuccess=()=>r.result.close()}catch{db123()}
function db123(){alert123('Device database unavailable. Files, places and detailed maps may be unavailable. Keep your backups.','db')}
function write123(k,v){
 try{localStorage.setItem(k,JSON.stringify(v));return true}catch(e){limited123();if(!['theme','grid-down','vault'].includes(k.slice(12)))throw e;return false}
}
function read123(value,d,k){
 const parsed=JSON.parse(value);if(k==='theme'&&!['tactical','daylight','night'].includes(parsed))return d
 if(k==='vault'&&(!parsed||typeof parsed!=='object'||Array.isArray(parsed)||Object.entries(parsed).some(([k,v])=>k!=='bookmarks'&&typeof v!=='string')))return d
 return parsed===null||Array.isArray(d)&&!Array.isArray(parsed)?d:parsed
}
const blocked123=new Set
function save123(old,next,done){
 const changes=Object.keys(next).filter(k=>JSON.stringify(next[k])!==JSON.stringify(old[k]))
 if(!changes.length)return
 function save(){
 try{
 const raw=localStorage.getItem(key123),live=raw===null?{}:read123(raw,null,'vault')
 if(!live)throw Error()
 const conflicts=changes.filter(k=>blocked123.has(k)||JSON.stringify(live[k]??(k==='bookmarks'?[]:''))!==JSON.stringify(old[k])&&JSON.stringify(live[k])!==JSON.stringify(next[k]))
 if(conflicts.length){
 conflicts.forEach(k=>blocked123.add(k));let a=alert123('Another tab changed '+conflicts.join(', ')+'. This draft is unsaved. Copy both versions below before reloading.','conflict')
 for(const [title,data] of [['Saved',live],['Your draft',next]]){
 let d=document.createElement('details'),h=document.createElement('summary'),v=document.createElement('textarea');h.textContent=title;v.readOnly=true;v.setAttribute('aria-label',title);v.value=changes.map(k=>k+': '+JSON.stringify(data[k])).join('\n');d.append(h,v);a.append(d)}
 a.scrollIntoView({block:"nearest"})
 return
 }
 for(const k of changes)live[k]=next[k]
 if(write123(key123,live)&&!blocked123.size)done?.()
 }catch{limited123()}
 }
 if(navigator.locks)navigator.locks.request(key123,save).catch(limited123);else save()
}


export {rank123,dialog123,read123,write123,save123,db123}