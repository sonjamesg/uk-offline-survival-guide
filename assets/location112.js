export function phoneLocation(map,L,mark,journal=false){
 const mobile=/Android|iPhone|iPad|iPod/i.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1)
 if(!mobile||location.protocol==='file:'||!(navigator.standalone===true||matchMedia('(display-mode: standalone)').matches))return
 const canvas=map.getContainer(),box=document.createElement('section')
 box.className='phoneLoc'+(journal?' journalLoc':'')
 box.setAttribute('aria-label','Phone location')
 box.innerHTML='<button type="button" class="where">My location</button><div class="locatorBar" hidden><button type="button" class="mark">Mark my location</button><button type="button" class="centre">Centre</button><button type="button" class="stop">Stop</button></div><div class="locStatus" role="status" aria-live="polite"></div>'
 canvas.parentElement.append(box)
 const [start,add,centre,end]=box.querySelectorAll('button'),bar=box.children[1],status=box.lastElementChild
 let token=0,watch=null,fix,ring,dot,timer,following=false,active=false,originating=false,notice
 const tell=text=>{clearTimeout(notice);if(status.textContent!==text)status.textContent=text}
 function clear(){
  fix=null;add.disabled=centre.disabled=true
  dot?.remove();ring?.remove();dot=ring=null
 }
 function stop(msg=''){
  token++;active=false;clearInterval(timer)
  if(watch!==null){navigator.geolocation.clearWatch(watch);watch=null}
  clear();following=false;bar.hidden=true;start.hidden=false;tell(msg)
 }
 function valid(){
  if(!fix)return false
  const age=Date.now()-fix.time
  if(age>30000||age< -1000){clear();tell('Location out of date. Waiting for a fresh reading.');return false}
  return true
 }
 function recenter(){
  if(!valid())return
  following=true
  map.setView(fix.point,Math.max(map.getZoom(),fix.accuracy<=50?15:12),{animate:false})
 }
 function begin(){
  if(active||document.hidden||!canvas.isConnected||!canvas.offsetWidth)return
  if(!window.isSecureContext||!navigator.geolocation?.watchPosition)return stop('Location unavailable. Tap the map to mark a place manually.')
  const id=++token
  active=true;following=true;start.hidden=true;bar.hidden=false;add.disabled=centre.disabled=true
  tell('Finding your position… Phone accuracy varies. No trail is saved.')
  end.focus({preventScroll:true})
  function error(e){
   if(id!==token)return
   if(e.code===1)return stop('Location permission denied. Use the map manually or allow location in device settings.')
   clear();tell('No current fix. Waiting for your phone. You can still use the map manually.')
  }
  function read(p){
   if(id!==token)return
   if(document.hidden||!canvas.isConnected||!canvas.offsetWidth)return stop()
   const {latitude:lat,longitude:lng,accuracy:a}=p.coords
   if(![lat,lng,a,p.timestamp].every(Number.isFinite)||Math.abs(lat)>85||Math.abs(lng)>180||a<=0||a>1000)return error({})
   if(fix&&p.timestamp<fix.time)return
   fix={point:[lat,lng],accuracy:a,time:p.timestamp}
   if(!valid())return
   if(!dot){
    ring=L.circle(fix.point,{radius:a,color:'#2074ed',weight:2,fillOpacity:.16,interactive:false}).addTo(map)
    dot=L.marker(fix.point,{icon:L.divIcon({className:'phoneDot',iconSize:[20,20]}),interactive:false,keyboard:false,zIndexOffset:1000}).addTo(map)
   }else{ring.setLatLng(fix.point).setRadius(a);dot.setLatLng(fix.point)}
   centre.disabled=false;add.disabled=a>50
   if(following)recenter()
   const time=new Date(p.timestamp).toLocaleTimeString('en-GB',{hour:'2-digit',minute:'2-digit',second:'2-digit'})
   tell('Phone estimate · ±'+Math.ceil(a)+' m · '+time+(a>50?' · Wait for 50 m or better to mark.':''))
  }
  timer=setInterval(()=>{if(document.hidden||!canvas.offsetWidth||!canvas.isConnected)stop();else valid()},1000)
  try{
   const handle=navigator.geolocation.watchPosition(read,error,{enableHighAccuracy:true,maximumAge:0,timeout:15000})
   if(id===token)watch=handle;else navigator.geolocation.clearWatch(handle)
  }catch{stop('Phone location unavailable. You can mark a place manually.')}
 }
 start.onclick=begin
 end.onclick=()=>{stop();start.focus({preventScroll:true})}
 centre.onclick=recenter
 add.onclick=()=>{
  if(!active||!valid()||fix.accuracy>50)return
  const [lat,lon]=fix.point
  stop();originating=true;mark(lat,lon)
 }
 canvas.phoneStop=()=>stop()
 canvas.savedPhonePin=()=>{if(originating){originating=false;tell('Pin saved in Field Journal.');notice=setTimeout(()=>tell(''),5000)}}
 canvas.cancelPhonePin=()=>{originating=false}
 const manual=()=>{following=false},hide=()=>{if(document.hidden)stop()},leave=()=>stop()
 map.on('dragstart boxzoomstart',manual)
 canvas.addEventListener('pointerdown',manual,true)
 canvas.addEventListener('wheel',manual,true)
 canvas.addEventListener('keydown',manual,true)
 document.addEventListener('visibilitychange',hide)
 window.addEventListener('pagehide',leave)
 map.once('unload',()=>{
  stop();box.remove();map.off('dragstart boxzoomstart',manual)
  for(const evt of ['pointerdown','wheel','keydown'])canvas.removeEventListener(evt,manual,true)
  document.removeEventListener('visibilitychange',hide);window.removeEventListener('pagehide',leave)
  delete canvas.phoneStop;delete canvas.savedPhonePin;delete canvas.cancelPhonePin
 })
}
