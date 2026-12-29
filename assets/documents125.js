export function makeDocs125(R,preview,pdfLib,zip){
 const h=R.createElement,cap=1000000,limit=12*1024**2,tooBig='File exceeds 12 MiB. Keep the original and choose a smaller file.',space='Not saved. Device storage is unavailable or full. Keep your original and try again.',listeners=new Set()
 let memory=[],bus,working=false
 const signal=()=>listeners.forEach(fn=>fn())
 function announce(){signal();try{bus?.postMessage(1)}catch{}}
 function subscribe(fn){
  if(!preview()&&!bus)try{bus=new BroadcastChannel('guide-documents-125');bus.onmessage=signal}catch{}
  let seq=0
  function refresh(){const i=++seq;all().then(v=>{if(i===seq)fn(v)}).catch(()=>{if(i===seq)fn([],true)})}
  listeners.add(refresh);refresh()
  window.addEventListener('focus',refresh);window.addEventListener('pageshow',refresh)
  return ()=>{seq++;listeners.delete(refresh);window.removeEventListener('focus',refresh);window.removeEventListener('pageshow',refresh)}
 }
 const duplicate='This file is already here. No second copy was saved.'
 function guard(rows,d){
  if(!d||typeof d.id!=='string'||typeof d.text!=='string'||!d.text.trim()||typeof d.name!=='string'||d.text.length>cap)throw Error('Invalid or oversized document. Keep your backup.')
  if(rows.some(x=>x.id===d.id||d.digest&&x.digest===d.digest||x.name===d.name&&x.text===d.text&&(!x.digest||!d.digest)))throw Error(duplicate)
  if(rows.length>=32||rows.reduce((n,x)=>n+(x.text?.length||0),d.text.length)>4000000||rows.reduce((n,x)=>n+(x.original?.size||0),d.original?.size||0)>32*1024**2)throw Error('Document limit reached. Keep your originals and export saved text before making space.')
 }
 function transact(action,d){
  const change=(rows,store)=>{
   if(action==='add'){guard(rows,d);if(store)store.add(d);else memory=[...memory,d]}
   if(action==='remove'){if(store)store.delete(d);else memory=memory.filter(x=>x.id!==d)}
   return rows
  }
  if(preview())return Promise.resolve(change(memory.slice()))
  return new Promise((ok,fail)=>{
   let req,done=false
   const stop=()=>{done=true;fail(Error(space))}
   try{req=indexedDB.open('survival-db-imports',1)}catch{return stop()}
   req.onblocked=stop;req.onerror=stop
   req.onupgradeneeded=()=>{if(done)return req.transaction.abort();req.result.createObjectStore('documents',{keyPath:'id'})}
   req.onsuccess=()=>{
    const db=req.result;if(done)return db.close()
    try{
     const tx=db.transaction('documents',action?'readwrite':'readonly'),store=tx.objectStore('documents');let rows,issue
     tx.oncomplete=()=>{db.close();ok(rows)}
     tx.onabort=()=>{db.close();fail(issue||Error(space))}
     if(action==='remove')return change([],store)
     let g=store.getAll()
     g.onsuccess=()=>{try{rows=change(g.result,store)}catch(err){issue=err;tx.abort()}}
    }catch{db.close();stop()}
   }
  })
 }
 async function all(){return (await transact()).sort((a,b)=>String(b.importedAt||'').localeCompare(String(a.importedAt||'')))}
 async function add(d){await transact('add',d);announce()}
 async function remove(id){await transact('remove',id);announce()}
 function pdfWorker(){
  if(!zip)return Promise.resolve('/assets/pdf-reader125.js')
  if(globalThis.docWorker125)return Promise.resolve(URL.createObjectURL(new Blob([globalThis.docWorker125],{type:'text/javascript'})))
  return new Promise((ok,fail)=>{
   const el=document.createElement('script')
   el.src=new URL('assets/pdf-local125.js',document.baseURI).href
   el.onerror=()=>fail(Error('worker'));el.onload=()=>globalThis.docWorker125?ok(pdfWorker()):fail(Error('worker'))
   document.head.append(el)
  })
 }
 async function pdf(bytes,show){
  let port,url,job,lib,timer
  const timed=new Promise((_,fail)=>{timer=setTimeout(()=>fail(Error('timeout')),45000)})
  try{
   lib=await pdfLib();url=await pdfWorker()
   port=new Worker(url);lib.GlobalWorkerOptions.workerPort=port
   const stopped=new Promise((_,fail)=>{port.onerror=()=>fail(Error('worker'))})
   job=lib.getDocument({data:bytes,isEvalSupported:false,useWorkerFetch:false,disableAutoFetch:true,disableStream:true,enableXfa:false,verbosity:0})
   return await Promise.race([timed,stopped,(async()=>{
    const reader=await job.promise, total=reader.numPages
    let text='',offsets=[],empty=0,cut=false,count=0
    for(let i=1;i<=Math.min(total,80);i++){
     if(text.length>=cap-2){cut=true;break}
     show('Reading page '+i+' of '+total)
     const p=await reader.getPage(i),content=await p.getTextContent()
     const part=content.items.map(t=>t.str||'').join(' ').replace(/\s+/g,' ').trim()
     p.cleanup();count=i
     if(!part){empty++;continue}
     if(text)text+='\n\n'
     offsets.push([text.length,i])
     if(part.length>cap-text.length)cut=true
     text+=part.slice(0,cap-text.length)
     if(cut)break
    }
    if(!text.trim())throw Error('empty')
    return {text,offsets,partial:cut||empty>0||count<total,detail:'Read '+count+' of '+total+' pages.'+(cut?' Character limit reached.':'')+(empty?' No selectable text on '+empty+' page(s).':'')}
   })()])
  }catch(e){
   if(e.name==='PasswordException')throw Error('Password required. Choose an unlocked PDF you have permission to use.')
   if(e.message==='empty')throw Error('No selectable text found in the first 80 pages. Scans need a searchable copy. Keep the original.')
   if(e.message==='timeout')throw Error('Reading took too long. Try a smaller PDF.')
   if(e.message==='worker'||!job)throw Error('The local PDF reader could not start. Reopen the complete guide or use a text copy.')
   throw Error('This PDF could not be read. It may be damaged or unsupported. Keep your original.')
  }finally{
   clearTimeout(timer)
   try{job?.destroy().catch(()=>{})}catch{}
   if(lib)lib.GlobalWorkerOptions.workerPort=null
   port?.terminate();if(zip&&url)URL.revokeObjectURL(url)
  }
 }
 async function extract(file,keep,show){
  const kind=file.name.split('.').pop().toLowerCase()
  if(!/\.(pdf|md|txt)$/i.test(file.name))throw Error('Choose PDF, TXT or Markdown (.md).')
  if(file.size>limit)throw Error(tooBig)
  if(!file.size)throw Error('This file is empty.')
  let bytes=new Uint8Array(await file.arrayBuffer())
  const digest=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',bytes)),n=>n.toString(16).padStart(2,'0')).join('')
  const original=keep&&!preview()?new Blob([bytes],{type:'application/octet-stream'}):null
  let parsed
  if(kind==='pdf')parsed=await pdf(bytes,show)
  else{
   let raw
   try{raw=new TextDecoder('utf-8',{fatal:true}).decode(bytes);if(raw.includes('\x00'))throw Error()}catch{throw Error('Choose a UTF-8 text file. Binary or unsupported encoding detected.')}
   if(!raw.slice(0,cap).trim())throw Error('No readable text in the import range.')
   parsed={text:raw.slice(0,cap),partial:raw.length>cap,detail:'Read '+Math.min(raw.length,cap).toLocaleString('en-GB')+' of '+raw.length.toLocaleString('en-GB')+' characters.'}
  }
  if(/[\uD800-\uDBFF]$/.test(parsed.text))parsed.text=parsed.text.slice(0,-1)
  const record={id:'import-'+crypto.randomUUID(),name:file.name,kind,digest,importedAt:new Date().toISOString(),...parsed}
  if(original)record.original=original
  return record
 }
 function status(d){
  return d.detail?(d.partial?'Partial text. ':'')+d.detail+' All extracted text searchable.':('Earlier import. '+(d.note||'Completeness unknown. Keep the original.'))
 }
 function context(d,pos){
  let pg
  if(Array.isArray(d.offsets))for(const pair of d.offsets){if(!Array.isArray(pair)||pair[0]>pos)break;pg=pair[1]}
  return Number.isInteger(pg)?'Page '+pg:'Character '+(pos+1).toLocaleString('en-GB')
 }
 function read(d,pos=0,len=0){
  const pop=document.createElement('dialog'),back=document.activeElement
  pop.className='docReader125';pop.style.cssText='background:#172018;color:#edf4ea;width:min(760px,94vw);max-height:88dvh;border:1px solid #91a48a;border-radius:12px;padding:0;overflow:auto;overflow-wrap:anywhere'
  function append(tag,text,parent=pop){let n=document.createElement(tag);n.textContent=text;parent.append(n);return n}
  const bar=append('div','');bar.style.cssText='position:sticky;top:0;background:#202d20;padding:12px;display:flex;align-items:center;gap:12px;justify-content:space-between'
  append('strong',d.name+' · '+context(d,pos),bar);pop.setAttribute('aria-label','Read document')
  const close=append('button','Close',bar);close.className='ghost-btn';close.onclick=()=>pop.close()
  append('p',status(d)).style.padding='0 16px'
  const body=append('div','');body.style.cssText='padding:16px;white-space:pre-wrap;line-height:1.65'
  body.append(document.createTextNode(d.text.slice(0,pos)))
  let match=append('mark',d.text.slice(pos,pos+len),body)
  body.append(document.createTextNode(d.text.slice(pos+len)));document.body.append(pop)
  pop.onclose=()=>{pop.remove();if(back?.isConnected)back.focus({preventScroll:true})}
  pop.showModal();if(len)match.scrollIntoView({block:'center'})
 }
 function download(d,original){
  let url=URL.createObjectURL(original?d.original:new Blob([d.text],{type:'text/plain;charset=utf-8'})),a=document.createElement('a')
  a.href=url;a.download=(String(d.name).replace(/[^\p{L}\p{N}_. -]/gu,'_')+(original?'':'.txt'));a.click();setTimeout(()=>URL.revokeObjectURL(url),60000)
 }
 const cache=new WeakMap()
 function search(rows,query,kind,severity){
  const q=query.trim().toLowerCase()
  if(!q||q.length>300||kind&&kind!=='manual'||severity&&severity!=='routine')return []
  const hits=[]
  for(let d of rows){
   if(typeof d.text!=='string'||typeof d.name!=='string')continue
   if(!cache.has(d))cache.set(d,d.text.toLowerCase())
   const text=cache.get(d),at=text.indexOf(q),pos=Math.max(0,at)
   if(at<0&&!d.name.toLowerCase().includes(q))continue
   let start=pos
   if(d.text.length!==text.length&&at>0){let i=0;start=0;for(const ch of d.text){if(i>=pos)break;i+=ch.toLowerCase().length;start+=ch.length}}
   hits.push({score:q.length>=3?290:0,doc:{kind:'manual',title:d.name,id:d.id,severity:'routine',href:'/library#doc-'+hits.length,summary:'Personal document'},snippet:context(d,start)+' · '+(start>44?'…':'')+d.text.slice(Math.max(0,start-44),start+92),open125:()=>read(d,start,at<0?0:q.length)})
  }
  return hits
 }
 function Panel(){
  const [rows,set]=R.useState([]),[notice,say]=R.useState(''),[busy,wait]=R.useState(false),[keep,toggle]=R.useState(false),[err,error]=R.useState(false),input=R.useRef()
  R.useEffect(()=>subscribe((d,e)=>{set(d);error(!!e)}),[])
  async function pick(files){
   if(!files.length||working)return
   if(files.length!==1)return say('Choose one file at a time.')
   working=true;wait(true);say('Reading locally…')
   try{
    const d=await extract(files[0],keep,say)
    await add(d);say((preview()?'Preview only. ': 'Saved on this device. ')+status(d))
   }catch(e){say(e.name==='Error'?e.message:'Could not import. Keep the original and check available storage.')}
   finally{wait(false);working=false}
  }
  const btn=(label,fn)=>h('button',{type:'button',className:'ghost-btn',disabled:busy,onClick:fn},label)
  return h('section',{className:'panel importer docs125',onDragOver:e=>e.preventDefault(),onDrop:e=>{e.preventDefault();pick([...e.dataTransfer.files])}},
   h('style',null,'.docs125{overflow-wrap:anywhere}.docs125 .choice{display:flex;align-items:start;gap:.7rem;margin:14px 0}.docs125 input[type=checkbox]{width:22px;height:22px;flex:none;margin:0}.docs125 button{min-height:44px}.docs125 .response{border-left:3px solid #d7b15a;padding:10px;background:#80937217}.docs125 .card{min-width:0}.docs125 .toolbar{flex-wrap:wrap}.docs125 summary{cursor:pointer;padding:8px 0}.docs125 .card-grid{grid-template-columns:repeat(auto-fit,minmax(min(100%,290px),1fr))}'),
   h('h2',null,'Personal documents'),
   h('p',null,preview()?'Website preview. Files stay in memory in this tab only. Refreshing or leaving clears them.':'Private to this browser on this device. Keep your originals separately. Nothing is uploaded.'),
   h('p',null,'PDF with selectable text, UTF-8 TXT or MD. Up to 12 MiB per file. Search covers the first 80 PDF pages and up to 1,000,000 characters per file. Scans need a searchable copy.'),
   h('details',null,h('summary',null,'Storage and backups'),h('p',null,'Up to 32 files and 4,000,000 characters in total. Character limits count UTF-16 units. PDF layout and images are not reproduced. Check the original for tables, illustrations and safety information.'),!preview()&&h('p',null,'Optional originals use up to 32 MiB in total. Stored copies are not encrypted by this guide. Original files are not included in guide backups. Download them separately.')),
   !preview()&&h('label',{className:'choice'},h('input',{type:'checkbox',checked:keep,disabled:busy,onChange:e=>toggle(e.target.checked)}),'Keep a copy of the original on this device too'),
   h('input',{type:'file',hidden:true,ref:input,accept:'.pdf,.md,.txt',onChange:e=>{let f=[...e.target.files];e.target.value='';pick(f)}}),
   h('button',{className:'solid-btn',type:'button',disabled:busy||err,onClick:()=>input.current.click()},busy?'Reading…':'Choose a document'),
   h('p',{role:'status',className:'response',hidden:!notice&&!err},err?space:notice),
   !rows.length&&!err&&h('p',null,'No documents here yet. Choose a file or drop one here.'),
   h('div',{className:'card-grid'},rows.map(d=>h('article',{className:'card',key:d.id},h('div',{className:'meta'},[String(d.kind||'text').toUpperCase(),d.partial?'Partial':d.detail?'Indexed':'Earlier import',d.original instanceof Blob?'Original kept':'Text only'].join(' · ')),h('h3',null,d.name),h('p',null,status(d)),h('p',null,String(d.text||'').slice(0,110)),h('div',{className:'toolbar'},btn('Read',()=>read(d)),btn('Save text',()=>download(d,false)),d.original instanceof Blob&&btn('Save original',()=>download(d,true)),btn('Remove',async()=>{if(confirm('Remove this document and its stored copy from this browser?'))try{await remove(d.id);say('Removed.')}catch{say('Could not remove the document. Check storage.')}}))))))
 }
 return {Panel,subscribe,add,remove,all,search}
}
