export function maps126({R,db,regions,raw,make,paint,allowed,UI,JreadPins,Docs125,pins,zip}){
const Zi=e=>/^(?:survival-db:(?:vault|worksheet-v1-(?:energy|pet|access|carer)|vitals-log|pins|checklist:[a-z0-9-]+)|osu-house-1:(?:family|stock|garden)|osu-(?:household-planner|private-quizzes|sanitation-kit)-1|uk\.daily-check\.v1\.[0-9a-fT:.Z-]+|uk\.suggestion\.draft\.v1)$/.test(e),Qi=(e,t)=>JSON.stringify(e)===JSON.stringify(t),$i=async e=>Array.from(new Uint8Array(await crypto.subtle.digest(`SHA-256`,new TextEncoder().encode(JSON.stringify(e)))),e=>e.toString(16).padStart(2,`0`)).join(``);async function Da(){let e=Object.fromEntries(Object.keys(localStorage).filter(Zi).map(e=>[e,localStorage.getItem(e)])),t=await JreadPins(),n=(await Docs125.all()).map(({original,...d})=>d);if(e[`survival-db:pins`]&&!Qi([...JSON.parse(e[`survival-db:pins`])].sort((e,t)=>e.id.localeCompare(t.id)),[...t].sort((e,t)=>e.id.localeCompare(t.id))))throw Error(`Pin copies differ. Export pins separately from the map before continuing.`);return t.length&&(e[`survival-db:pins`]=JSON.stringify(t)),{format:`UK-private-1`,data:e,pins:t,docs:n}}async function Oa(e){e.length&&await new Promise((t,n)=>{let r=indexedDB.open(`survival-db-pins`,1);r.onerror=()=>n(Error(`Cannot open pin storage.`)),r.onsuccess=()=>{let i=r.result;try{let r=i.transaction(`pins`,`readwrite`);r.oncomplete=()=>{i.close(),t()},r.onabort=()=>{i.close(),n(Error(`Cannot save pins.`))};for(let t of e)r.objectStore(`pins`).add(t)}catch(e){i.close(),n(e)}}})}function ka(){let[e,t]=R.useState(``),[n,r]=R.useState(``),[i,a]=R.useState(!1),[o,s]=R.useState(!1);async function c(e){if(!e)return;a(!0);let n=[],r=[];try{if(e.size>64e6)throw Error(`File too large.`);let{payload:i,digest:a}=JSON.parse(await e.text());if(i.format!==`UK-private-1`||a!==await $i(i)||!Array.isArray(i.docs)||!Array.isArray(i.pins))throw Error(`Invalid or damaged backup.`);let o=await Da(),s=Object.entries(i.data),empty123=(k,v)=>{if(k!=="survival-db:vault"||!v)return false;let x=JSON.parse(v);return x&&typeof x==="object"&&!Array.isArray(x)&&Object.entries(x).every(([key,val])=>key==="bookmarks"?Array.isArray(val)&&!val.length:["notes","rallyPoints","radio","familyContacts","medicalIds","pmrChannel","checkIn","gridRefs"].includes(key)&&val==="")};for(let[e,t]of s){if(!Zi(e)||typeof t!=`string`||JSON.parse(t)===void 0)throw Error(`Unknown record.`);if(o.data[e]!=null&&o.data[e]!==t&&!empty123(e,o.data[e]))throw Error(`Different records already exist. Use a fresh browser profile.`)}if(!Qi(JSON.parse(i.data[`survival-db:pins`]||`[]`),i.pins)||i.pins.some(e=>typeof e.id!=`string`||!Number.isFinite(e.lat)||!Number.isFinite(e.lon)||Math.abs(e.lat)>90||Math.abs(e.lon)>180))throw Error(`Invalid pins.`);if(o.pins.length&&i.pins.length&&!Qi(o.pins,i.pins))throw Error(`Pin conflict.`);let c=i.docs.filter(e=>{if(typeof e.id!=`string`||typeof e.text!=`string`)throw Error(`Invalid document.`);let t=o.docs.find(t=>t.id===e.id);if(t&&!Qi(e,t))throw Error(`Document conflict.`);return!t});if(!confirm(`Restore ${count(i.pins.length,"pin")}, ${count(i.docs.length,"document")} and ${count(s.filter(([k])=>k!=="survival-db:pins").length,"other record group")}? Only use your own backup. Close other tabs first. Conflicts stop the restore.`))return;for(let[e,t]of s){let old=localStorage.getItem(e);if(old===t)continue;if(old!==null&&!empty123(e,old))throw Error("Records changed in another tab.");localStorage.setItem(e,t);n.push([e,old,t])}for(let e of c)await Docs125.add(e),r.push(e.id);o.pins.length||await Oa(i.pins),window.dispatchEvent(new Event('regions126')),t(`Restored. Close and reopen the guide. Import your map files separately.`)}catch(e){for(let [k,old,added] of n)if(localStorage.getItem(k)===added){if(old===null)localStorage.removeItem(k);else localStorage.setItem(k,old)}for(let e of r)await Docs125.remove(e).catch(()=>{});t(`Restore stopped. Keep the backup. `+e.message)}finally{a(!1)}}return UI.jsxs(`div`,{children:[UI.jsx(`p`,{children:`Includes pins, notes, household records, extracted text, checklists and drafts. On the new device choose Restore your own backup and select UK-private-records.json.`}),UI.jsx(`button`,{disabled:i,className:`ghost-btn`,onClick:async function(){a(!0);try{let e=await Da(),n=new Blob([JSON.stringify({payload:e,digest:await $i(e)})],{type:`application/json`});if(n.size>64e6)throw Error(`Backup too large. Keep the original folder and records.`);let r=document.createElement(`a`);r.download=`UK-private-records.json`,r.href=URL.createObjectURL(n),r.click(),setTimeout(()=>URL.revokeObjectURL(r.href),3e4),t(`Check Downloads for UK-private-records.json before continuing. Keep it private.`)}catch(e){t(`Backup failed. Keep this copy. `+e.message)}finally{a(!1)}},children:`Back up private records`}),UI.jsxs(`label`,{style:{display:`block`,marginTop:14},children:[`Restore your own backup`,UI.jsx(`input`,{type:`file`,accept:`.json`,disabled:i,onChange:e=>{c(e.target.files[0]),e.target.value=``}})]}),UI.jsx(`p`,{role:`status`,children:e})]})}
 const records=Da,restore=ka,docs=Docs125.all
 const h=R.createElement,states=new Map(),cache=new Map(),locks=new Map(),listeners=new Set()
 const fire=()=>listeners.forEach(f=>f())
 const set=(e,v)=>{states.set(e.sha,v);fire()}
 const status=(e,has)=>states.get(e.sha)||(has?'On file · unchecked':'Not saved')
 const interrupted='Interrupted. Try again.',failed='Needs re-import',ready='Ready offline',checking='Checking…',unavailable='Storage unavailable'
 let queue=Promise.resolve(),channel
 const dependent=new Set()
 function resetSources(){
  if(!dependent.size)return
  for(const k of dependent)clear(k)
  dependent.clear()
  window.dispatchEvent(new Event('regions126'))
 }
 window.addEventListener('focus',resetSources)
 window.addEventListener('pageshow',resetSources)
 function clear(k){dependent.delete(k);cache.delete(k);states.delete(k);fire()}
 function changed(k){try{channel?.postMessage(k)}catch{}window.dispatchEvent(new Event('regions126'))}
 function listen(){
  if(!allowed()||channel)return
  try{channel=new BroadcastChannel('regions-126');channel.onmessage=({data:k})=>{clear(k);window.dispatchEvent(new Event('regions126'))}}catch{}
 }
 function useRefresh(){
  const[,update]=R.useReducer(x=>x+1,0)
  R.useEffect(()=>{listen();listeners.add(update);return()=>listeners.delete(update)},[])
 }
 const digest=async b=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',b)),n=>n.toString(16).padStart(2,'0')).join('')
 async function inspect(e,blob,copy){
  if(!(blob instanceof Blob)||blob.size!==e.bytes)throw Error('length')
  const bytes=await blob.arrayBuffer()
  if(bytes.byteLength!==e.bytes||await digest(bytes)!==e.sha)throw Error('Checksum')
  const source=copy?new Blob([bytes],{type:'application/octet-stream'}):blob
  bytes.transfer?.(0);const reader=make(new File([source],e.sha))
  await reader.getHeader()
  const x=Math.floor((e.lon+180)*1024/360),y=Math.floor((1-Math.asinh(Math.tan(e.lat*Math.PI/180))/Math.PI)*512)
  const tile=await reader.getZxy(10,x,y)
  if(!tile?.data?.byteLength)throw Error('tile')
  const canvas=document.createElement('canvas'),ctx=canvas.getContext('2d')
  if(!ctx)throw Error('canvas')
  paint(canvas,10,x,y,10,1,x,y,tile,ctx,e)
  const pixels=ctx.getImageData(0,0,512,512).data
  if(!pixels.some((v,i)=>v!==pixels[i%4]))throw Error('blank sample')
  return {source,reader}
 }
 function serial(fn){const task=queue.then(fn);queue=task.catch(()=>{});return task}
 async function read(e,force=false){
  if(!allowed())return null
  if(!force&&cache.has(e.sha))return cache.get(e.sha)
  const job=serial(async()=>{
   let b
   try{b=await raw(e)}catch(err){
    if(cache.get(e.sha)===job)set(e,err.message==='Missing region'?failed:unavailable)
    return null
   }
   if(!b){if(cache.get(e.sha)===job)set(e,'Not saved');return null}
   try{
    if(b instanceof File)dependent.add(e.sha)
    let r=await inspect(e,b,false)
    if(cache.get(e.sha)===job)set(e,ready)
    return r
   }catch(err){if(cache.get(e.sha)===job)set(e,err.message==='canvas'?'Map display unavailable':failed);return null}
  })
  cache.set(e.sha,job);set(e,checking)
  return job
 }
 async function verify(e){return !!await read(e,true)}
 async function write(e,file,signal){
  if(!allowed())throw Error(unavailable)
  if(locks.has(e.sha))throw Error('busy')
  locks.set(e.sha,1)
  try{
   const result=await serial(async()=>{
    signal?.throwIfAborted()
    const payload=file?(await inspect(e,file,true)).source:null
    const store=await db()
    signal?.throwIfAborted()
    await new Promise((yes,no)=>{
     const tx=store.transaction('maps','readwrite'),s=tx.objectStore('maps')
     const stop=()=>{try{tx.abort()}catch{}}
     signal?.addEventListener('abort',stop,{once:true})
     const finish=()=>signal?.removeEventListener('abort',stop)
     tx.oncomplete=()=>{finish();yes()}
     tx.onabort=()=>{finish();no(tx.error||Error(interrupted))}
     try{if(payload)s.put(payload,e.sha);else s.delete(e.sha)}catch(err){stop();no(err)}
    })
    clear(e.sha);changed(e.sha)
    return !!payload
   })
   if(result&&!await verify(e))throw Error('readback')
  }finally{locks.delete(e.sha)}
 }
 async function file(e){
  const item=await read(e,true)
  if(!item)throw Error('readback')
  return item.source
 }
 async function tile(e,z,x,y){
  const v=await read(e)
  if(!v)return
  try{return await v.reader.getZxy(z,x,y)}catch{cache.set(e.sha,Promise.resolve(null));set(e,failed)}
 }
 function useRegion(e,has){
  useRefresh()
  R.useEffect(()=>{if(has&&e&&!cache.has(e.sha))read(e)},[e?.sha,has,e&&status(e,has)])
 }
 function check(e,has,busy){
  if(!has)return null
  return h('button',{type:'button',className:'ghost-btn',disabled:busy||status(e,has)===checking,onClick:()=>verify(e)},'Check map again')
 }
 const help=err=>err.name==='QuotaExceededError'||err.message==='space'?'Not enough free space. Keep your original and try again.':err.message==='readback'?'Saved copy could not be verified. Keep your original.':err.name==='AbortError'||err.message===interrupted?interrupted:err.message==='length'||err.message==='Checksum'?'File size or checksum failed. Choose the original region file.':'Could not complete this step. Check storage permissions and keep the originals.'
 const stores129=[['survival-db-imports','documents','id'],['survival-db-pins','pins','id'],['osu-field-journal-v1','state'],['uk-regional-maps-1','maps'],['survival-db-tiles','regions','id'],['survival-db-tiles','tiles','id']]
 const localKey=k=>Zi(k)||/^survival-db:(theme|grid-down|tourniquet-at)$/.test(k)||['osu.map.style.v1','offline-map-reminder-v1','osu-journal-show-areas'].includes(k)
 const ck=(ok,why='This backup is damaged or incompatible.')=>{if(!ok)throw Error(why)}
 const open129=([name,store,path])=>new Promise((yes,no)=>{
  let r=indexedDB.open(name,1)
  r.onupgradeneeded=()=>{for(const [n,s,p] of stores129)if(n===name)r.result.createObjectStore(s,p?{keyPath:p}:undefined)}
  r.onerror=r.onblocked=()=>no(Error('Storage unavailable'))
  r.onsuccess=()=>{r.result.onversionchange=()=>r.result.close();yes(r.result)}
 })
 async function io129(i,mode,key,value,compare){
  if(i===-1){
   ck(localKey(key)||mode==='keys')
   if(mode==='keys')return Object.keys(localStorage).filter(localKey).sort()
   if(mode==='get')return localStorage.getItem(key)??undefined
   if(mode==='add'){ck(localStorage.getItem(key)===null,'Conflict');localStorage.setItem(key,value);return}
   if(await compare(localStorage.getItem(key))&&localStorage.getItem(key)===value)localStorage.removeItem(key)
   else throw Error('Conflict')
   return
  }
  let def=stores129[i],d=await open129(def)
  try{return await new Promise((yes,no)=>{
   let t=d.transaction(def[1],mode==='get'||mode==='keys'?'readonly':'readwrite'),s=t.objectStore(def[1])
   if(mode==='remove'){
    const check=s.get(key);check.onsuccess=()=>{
     const current=check.result
     if(!current||JSON.stringify(current)!==JSON.stringify(value)||(i===0&&current.original?.size!==value.original?.size)){t.abort();return}
     s.delete(key)
    }
    t.oncomplete=()=>yes();t.onabort=()=>no(Error('Conflict'));return
   }
   let r=mode==='keys'?s.getAllKeys():mode==='get'?s.get(key):mode==='add'?(def[2]?s.add(value):s.add(value,key)):s.delete(key)
   t.oncomplete=()=>yes(r.result);t.onabort=()=>no(t.error||Error('Storage unavailable'))
  })}finally{d.close()}
 }
 const json129=v=>new Blob([JSON.stringify(v)])
 const parse129=async b=>JSON.parse(await b.text(),(k,v)=>{ck(!['__proto__','prototype','constructor'].includes(k));return v})
 function shape129(i,k,v){
  ck(Number.isInteger(i)&&i>=-1&&i<stores129.length&&typeof k==='string'&&k.length>0&&k.length<512)
  if(i===-1){
   ck(localKey(k)&&typeof v==='string')
   if(!['osu.map.style.v1','offline-map-reminder-v1','osu-journal-show-areas'].includes(k))JSON.parse(v)
   return
  }
  if(i===3){ck(v instanceof Blob&&pins.some(e=>e.sha===k&&e.bytes===v.size));return}
  ck(v&&typeof v==='object'&&!Array.isArray(v))
  if(i===2){ck(k==='journal'&&v.meta&&Array.isArray(v.areas)&&Array.isArray(v.categories)&&!v.pending,'Journal is busy or unreadable. Reopen it first.');return}
  ck(v.id===k&&k!=='__proto__'&&k!=='constructor'&&k!=='prototype')
  if(i===0)ck(typeof v.text==='string'&&(!v.original||v.original instanceof Blob))
  if(i===1)ck(Number.isFinite(v.lat)&&Number.isFinite(v.lon)&&Math.abs(v.lat)<=90&&Math.abs(v.lon)<=180)
  if(i===5)ck(v.blob instanceof Blob)
 }
 async function pack129(i,k,v){
  shape129(i,k,v)
  let original=i===3?v:i===0?v.original:i===5?v.blob:null
  if(original){const bytes=await original.arrayBuffer();original=new Blob([bytes],{type:original.type});bytes.transfer?.(0)}
  if(i===3)await inspect(pins.find(e=>e.sha===k),original,false)
  const obj=i===3?null:i===0&&original?{...v,original:null}:i===5?{...v,blob:null}:v
  const j=json129(obj);ck(j.size<=64000000,'A record is too large. No complete backup made.')
  const b=original?new Blob([j,original]):j
  const hash=i===3?k:await digest(await b.arrayBuffer())
  return {b,row:[i,k,j.size,b.size,hash,original?original.type:null]}
 }
 async function unpack129(f,off,row){
  ck(Array.isArray(row)&&row.length===6)
  const [i,k,j,n,hash,type]=row
  ck(Number.isInteger(i)&&i>=-1&&i<=5&&typeof k==='string'&&Number.isInteger(j)&&j>0&&j<=64000000&&Number.isInteger(n)&&n>=j&&n<=220000000&&off+n<=f.size)
  const b=f.slice(off,off+n)
  ck(hash===(i===3?k:await digest(await b.arrayBuffer())))
  let v=await parse129(b.slice(0,j))
  if(type!==null){
   ck(typeof type==='string'&&type.length<150&&[0,3,5].includes(i))
   const bytes=await b.slice(j).arrayBuffer(),x=new Blob([bytes],{type});bytes.transfer?.(0)
   if(i===3)v=x
   else if(i===0){ck(x.size<=12582912);v.original=x}
   else v.blob=x
  }else ck(n===j)
  shape129(i,k,v)
  if(i===3)await inspect(pins.find(e=>e.sha===k),v,false)
  return v
 }
 const pretty129=rows=>{
  const n=i=>rows.filter(r=>r[0]===i).length
  return [n(-1)+' settings and forms',count(n(1),'pin'),count(n(2),'Journal record'),count(n(0),'document'),count(rows.filter(r=>r[0]===0&&r[5]!==null).length,'original'),count(n(3),'regional map'),n(5)?count(n(5),'legacy tile'):null].filter(Boolean).join(' · ')
 }
 async function make129(progress){
  ck(allowed())
  const rows=[],parts=[],date=new Date().toISOString()
  for(let i=-1;i<stores129.length;i++){
   let keys=await io129(i,'keys')
   for(let k of keys){
    progress('Checking '+(i===3?'regional map '+(rows.filter(r=>r[0]===3).length+1):'record '+(rows.length+1))+'…')
    const v=await io129(i,'get',k),{row,b}=await pack129(i,k,v)
    parts.push(b);rows.push(row)
   }
  }
  const meta=json129({app:'Offline Survival',version:'1.5.133',format:1,date,rows})
  ck(meta.size<=16000000&&rows.length<=100000)
  const trailer=await digest(await meta.arrayBuffer())+String(meta.size).padStart(9,'0')+'OSBK1'
  const f=new Blob([...parts,meta,trailer],{type:'application/octet-stream'})
  await review129(f,progress,false)
  return {f,date,rows}
 }
 async function review129(f,progress,compare=true){
  ck(allowed()&&f.size>78&&f.size<6000000000)
  const footer=await f.slice(-78).text()
  ck(/^[a-f0-9]{64}[0-9]{9}OSBK1$/.test(footer))
  const size=Number(footer.slice(64,73));ck(size<16000001&&size+78<=f.size)
  const end=f.size-size-78,meta=f.slice(end,end+size)
  ck(await digest(await meta.arrayBuffer())===footer.slice(0,64))
  const {rows,app,format,date,version}=await parse129(meta)
  ck(app==='Offline Survival'&&format===1&&Array.isArray(rows)&&rows.length<=100000&&new Date(date).toISOString()===date&&/^1\.5\.\d+$/.test(version))
  let off=0,seen=new Set(),add=[],conflicts=0
  for(let row of rows){
   progress('Verifying '+(seen.size+1)+' of '+rows.length+'…')
   await unpack129(f,off,row)
   let [i,k,j,n,hash]=row,key=JSON.stringify([i,k])
   ck(!seen.has(key));seen.add(key)
   if(compare){
    const old=await io129(i,'get',k)
    if(old===undefined)add.push({row,off})
    else if((await pack129(i,k,old)).row[4]!==hash)conflicts++
   }
   off+=n
  }
  ck(off===end)
  return {rows,add,conflicts,date,version}
 }
 async function restore129(f,progress){
  let {rows,add,conflicts,date,version}=await review129(f,progress)
  const headline=version+' · '+date.slice(0,10)+'\n'+pretty129(rows)
  if(conflicts)return headline+'\n'+conflicts+' different existing records. Nothing changed. Use an empty profile or device to keep both copies.'
  if(!add.length)return headline+'\nEverything already matches. Nothing changed.'
  if(!confirm(headline+'\nRestore '+add.length+' missing entries? Close all other guide tabs first. Existing entries will stay.'))return 'Cancelled. Nothing changed.'
  let done=[]
  try{
   for(const {row,off} of add){
    const [i,k]=row
    progress('Restoring '+(done.length+1)+' of '+add.length+'…')
    let v=await unpack129(f,off,row)
    await io129(i,'add',k,v);done.push(row)
    ck((await pack129(i,k,await io129(i,'get',k))).row[4]===row[4])
   }
   for(const row of rows){let [i,k,,,hash]=row;if(i<3)ck((await pack129(i,k,await io129(i,'get',k))).row[4]===hash)}
   for(let [i,k] of done)if(i===3){clear(k);changed(k)}
   return 'Restored and checked. Reopen the guide to use your records.\n'+pretty129(rows)
  }catch(err){
   let partial=false
   for(const [i,k,,,hash] of done.reverse())try{
    const v=await io129(i,'get',k)
    if((await pack129(i,k,v)).row[4]!==hash)partial=true
    else await io129(i,'remove',k,v,x=>x===v)
   }catch{partial=true}
   return partial?'Restore interrupted. Some entries may remain. Keep both copies and check before retrying.':'Restore stopped. New entries rolled back. Check available storage and keep the old guide.'
  }
 }
 function Whole129(){
  const [msg,M]=R.useState(''),[busy,B]=R.useState(false),[out,O]=R.useState(null),input=R.useRef()
  const run=async job=>{if(busy)return;B(true);O(null);M('Checking…');try{await job()}catch(e){M('Could not verify everything. Keep the old guide and all backup files. Check storage, documents and saved maps. No complete transfer confirmed.')}finally{B(false)}}
  const save=async()=>{const {f,date,rows}=await make129(M);O({f,name:'Offline-Survival-'+date.replace(/[:.]/g,'-')+'.osbackup'});M('Checked and ready to save · '+(f.size/1e6).toFixed(2)+' MB\n'+pretty129(rows))}
  const part=192*1024**2,n=out?Math.ceil(out.f.size/part):0
  const download=(blob,name)=>{let a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),300000)}
  const button=(text,fn,key)=>h('button',{key,type:'button',className:'ghost-btn',disabled:busy,style:{minHeight:50,fontSize:'1rem',fontWeight:650,padding:'10px 16px',whiteSpace:'normal',margin:'5px 8px 6px 0',background:text==='Save backup file'?'#d7b15a':undefined,color:text==='Save backup file'?'#111':undefined},onClick:fn},text)
  return h('section',{className:'panel whole129',style:{overflowWrap:'anywhere'}},
   h('h3',null,'Back up and restore'),
   h('p',null,'Save open forms and close other guide tabs. Your file includes saved notes, forms, preferences, Field Journal places, photos and areas, stored documents and downloaded maps. Keep any document originals you did not save in the guide separately.'),
   h('p',null,h('strong',null,'Private and unencrypted. '),'Keep the backup somewhere safe. Only restore your own files.'),
   button('Back up everything',()=>run(save)),button('Restore backup',()=>input.current.click()),
   h('input',{ref:input,type:'file',hidden:true,multiple:true,onChange:e=>{let a=Array.from(e.target.files).sort((x,y)=>x.name.localeCompare(y.name));e.target.value='';if(a.length)run(async()=>M(await restore129(a.length===1?a[0]:new Blob(a),M)))}}),
   h('p',{'role':'status',style:{whiteSpace:'pre-line'}},msg),
   out&&h('div',null,button('Save backup file',()=>download(out.f,out.name)),n>1&&h('details',null,h('summary',null,'Large file? Save smaller parts instead'),h('p',null,'Save each part. On the new device select all parts together under Restore backup.'),...Array.from({length:n},(_,i)=>button('Save part '+(i+1)+' of '+n,()=>download(out.f.slice(i*part,(i+1)*part),out.name+'.'+String(i+1).padStart(3,'0')),i)))),
   h('p',null,'On the new copy open Settings, choose Restore backup and select the file. Check your records and maps offline before removing the old copy. Folder permissions and temporary walking traces do not transfer.'))
 }
 function Panel(){
  const [seen,show]=R.useState(false)
  return h('details',{className:'panel transferPanel126',onToggle:e=>{if(e.target.open)show(true)}},
   h('summary',{style:{minHeight:44,fontWeight:700,cursor:'pointer',padding:'10px 0'}},'Back up and transfer'),
   seen&&h(Transfer))
 }
 function count(n,label){return n+' '+label+(n===1?'':'s')}
 function Transfer(){
  useRefresh()
  const [keys,K]=R.useState(null),[counts,C]=R.useState(null),[busy,B]=R.useState(false),[msg,M]=R.useState(''),input=R.useRef()
  const target=R.useRef(null)
  const scan=async()=>{try{K(await regions())}catch{K(false)}
    try{const a=await records(),d=await docs();C([a.pins.length,a.docs.length,d.filter(v=>v.original instanceof Blob).length,Object.keys(a.data).filter(k=>k!=='survival-db:pins').length])}catch(e){C(e.message?.startsWith('Pin copies differ')?'Pin copies differ. Back up your Journal separately. Keep the old copy.':false)}}
  R.useEffect(()=>{scan();window.addEventListener('regions126',scan);window.addEventListener('focus',scan);return()=>{window.removeEventListener('regions126',scan);window.removeEventListener('focus',scan)}},[])
  const run=async fn=>{if(busy)return;B(true);M('Checking…');try{M(await fn())}catch(e){M(help(e))}finally{B(false);scan()}}
  const act=(title,fn)=>h('button',{type:'button',className:'ghost-btn',disabled:busy,onClick:()=>run(fn)},title)
  const link=(to,label)=>h('a',{href:zip?'#/'+to:'/'+to+'/',className:'ghost-btn'},label)
  const list=keys?pins.filter(e=>keys.includes(e.sha)):[]
  const save=async e=>{let url=URL.createObjectURL(await file(e)),a=document.createElement('a');a.href=url;a.download=e.id+'.pmtiles';a.click();setTimeout(()=>URL.revokeObjectURL(url),60000);return 'Check Downloads for '+a.download+'. Keep it with your backup.'}
  return h('section',{className:'transfer126'},
   h('style',null,'.transfer126{overflow-wrap:anywhere}.transfer126 .ghost-btn,.transfer126 button{min-height:44px;margin:4px 6px 4px 0;white-space:normal;max-width:100%}.transfer126 input:not([hidden]){max-width:100%;display:block;margin:8px 0 12px}.transfer126 input::file-selector-button{min-height:44px;padding:6px 12px}.transfer126 h3{margin-top:1.2em}.transfer126 .region126{border-top:1px solid #82967770;padding:12px 0}.transfer126 [role=status]:not(:empty){border-left:3px solid #d7b15a;padding:8px}.transfer126 .counts126{font-weight:bold}'),

   h('p',null,'Keep the old copy until you have checked the new one offline. Save open forms first. Your backup files are private and unencrypted.'),
   h('h3',null,'1. Private records'),
   h('p',{className:'counts126'},typeof counts==='string'?counts:counts?count(counts[0],'pin')+' · '+count(counts[1],'document')+' · '+count(counts[3],'other record group'):counts===false?'Could not check records. Keep your old copy.':'Counting…'),
   h(restore),
   h('h3',null,'2. Journal photos and areas'),
   h('p',null,'For photos, custom categories and caution areas, also export the full Journal backup. On the new device restore private records first, then import that Journal file.'),link('journal','Open Field Journal'),
   h('h3',null,'3. Regional maps'),
   h('p',null,keys===false?unavailable:keys===null?'Looking for maps…':count(list.length,'region')+' on file. Check each one before travel. Save one file per region. On the new device choose Import a map for each file.'),
   list.map(e=>h('div',{key:e.sha,className:'region126'},h('b',null,e.title),h('div',{'aria-live':'polite'},e.id+' · '+(e.bytes/1e6).toFixed(1)+' MB · '+status(e,true)),act('Check map',async()=>{await verify(e);return e.id+' · '+status(e,true)}),[failed,'Not saved'].includes(status(e,true))?h('button',{type:'button',className:'ghost-btn',disabled:busy,onClick:()=>{target.current=e;input.current.click()}},'Re-import '+e.id):act('Save map file',()=>save(e)))),
   h('input',{hidden:true,ref:input,type:'file',accept:'.pmtiles',onChange:t=>{let f=t.target.files[0];t.target.value='';if(f)run(async()=>{const matches=pins.filter(e=>e.bytes===f.size),e=matches.length===1?matches[0]:matches.find(x=>f.name===x.id+'.pmtiles');if(!e||target.current&&e.id!==target.current.id)throw Error('length');await write(e,f);return e.title+' · '+ready})}}),
   h('button',{type:'button',className:'ghost-btn',disabled:busy||keys===false,onClick:()=>{target.current=null;input.current.click()}},'Import a map'),link('map','Open Map'),h('p',{role:'status'},msg),
   h('h3',null,'4. Original documents'),
   h('p',null,(Array.isArray(counts)?count(counts[2],'original')+' kept here. ':'')+'Only extracted text goes into the records file. In Library choose Save original for each file you kept, or keep your own original separately.'),link('library','Open Library'))
 }
 return {Whole129,verifyInput:(e,t)=>inspect(e,t,false),write,read,verify,file,tile,useRegion,status,check,Panel,help,ready,clear,useRefresh}
}
