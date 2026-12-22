import {request,login,logout} from './cloud.js?v=2'
import {avatar,skins,colors} from './avatar.js'
import {Counter,illustration,names,hints} from './counter.js?v=2'
const $=s=>document.querySelector(s),main=$('main'),modal=$('dialog'),nav=$('nav'),wallet=$('#wallet')
let player,dispose,tab=0,ex=0,detector,camera,round,seq=0,ctx,lock
const paths=['M3 10L12 3L21 10V21H15V14H9V21H3Z','M4 8V16M7 5V19M7 12H17M17 5V19M20 8V16','M5 3L20 18M16 21L22 15M19 3L4 18M2 15L8 21','M3 8L5 3H19L21 8L19 12V21H5V12ZM3 8H21','M12 3A4 4 0 1 0 12.01 3M4 21Q4 14 12 14T20 21']
nav.innerHTML=['Inicio','Entrenar','Versus','Tienda','Perfil'].map((v,i)=>`<button data-tab="${i}"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="${paths[i]}"/></svg>${v}</button>`).join('')
const btn=(a,t,style='primary')=>`<button class="${style}" data-act="${a}">${t}</button>`
function alertBox(html){modal.innerHTML=html+btn('close','Cerrar','');modal.showModal()}
function error(e){alertBox('<h2>Algo salió mal</h2><p></p>');modal.querySelector('p').textContent=e.message}
async function api(action,data={}){
 const out=await request(action,data)
 if(out.history)player=out
 return out
}
const who=uid=>uid===0?"Modo local":'Atleta '+String(uid).padStart(4,'0')
const total=list=>list.reduce((n,v)=>n+v.reps,0)
const day=t=>new Date(t).toLocaleDateString('es-AR')
const stats=items=>'<div class=stats>'+items.map(([v,k])=>`<div><span class=num>${v}</span>${k}</div>`).join('')+'</div>'
function hero(i,n){return `<article><canvas aria-label="Avatar 3D giratorio"></canvas><div><small>Serie 01 / ${skins[i]}</small><h1>NIVEL ${Math.floor(n/25)+1}</h1><p>${n%25*4} / 100 XP</p><progress max=100 value=${n%25*4}></progress><p>Arrastrá para girar</p></div></article>`}
function cards(){return names.map((name,i)=>`<button class="row exercise" data-act="ex${i}">${illustration(i,true)}<div>${name}<p>${['Pecho y tríceps','Piernas y glúteos','Cardio'][i]} · 60 s</p></div>↗</button>`).join('')}
function render(t=tab,preview=player.skin){
 dispose?.();tab=t;nav.hidden=wallet.hidden=false
 wallet.textContent='◉ '+player.coins
 ;[...nav.children].forEach((b,i)=>b.classList.toggle('active',i===t))
 const {history,uid,rival,best,leaders,owned,prices,skin,linked}=player
 const n=total(history),today=total(history.filter(h=>day(h.start)===day(Date.now())))
 const metrics=stats([[n,'Reps'],[history.length,'Series'],[best,'Récord VS']])
 if(t===0)main.innerHTML=hero(skin,n)+metrics+`<div class=card><div class=row><small>Misión diaria</small><b>${today} / 15</b></div><h2>${today>=15?'¡Misión cumplida!':'Sumá 15 repeticiones'}</h2><progress max=15 value=${today}></progress></div>`+btn('train','Elegir entrenamiento →')+'<p>+4 XP y 1 moneda por repetición. Elegí tu ritmo.</p>'
 if(t===1)main.innerHTML='<h1>Entrenar</h1><p>Elegí una serie. La cámara cuenta las repeticiones completas.</p>'+cards()+'<div class=card><small>Antes de empezar</small><p>Calentá, despejá el piso y apoyá el teléfono en una base estable. Descansá entre series. Frená si sentís dolor o mareos.</p></div>'
 if(t===2)main.innerHTML=`<h1>Arena</h1><p>Flexiones · 60 segundos · Duelo por marcas</p><article><div style="width:100%"><small>${rival?'Próximo rival · '+who(rival.uid):'Desafío personal'}</small><h1 class=big>${(rival?.score??best)+1}</h1><p>${rival?'Reps para ganar 10 monedas extra':'Nadie tiene una marca superior. Superá tu récord.'}</p></div></article>`+btn('ex0','Competir con cámara')+`<p>Las series completas de flexiones con al menos una repetición participan automáticamente con tu alias. Tu mejor marca es ${best}.</p><h2>Clasificación</h2>`+(leaders.map((l,i)=>`<div class="row card"><small>#${i+1}</small>${who(l.uid)} ${l.uid===uid?'(vos)':''}<b>${l.score} reps</b></div>`).join('')||'<p>Todavía no hay marcas registradas.</p>')
 if(t===2&&player.local)main.innerHTML='<h1>Desafío personal</h1><p>Tu récord local es de '+best+' flexiones en 60 segundos. Intentá superarlo.</p>'+btn('ex0','Entrenar con cámara')
 if(t===3)main.innerHTML='<h1>Armería</h1>'+hero(preview,n)+skins.map((v,i)=>`<div class="card row"><button data-act="see${i}"><span class=dot style="background:${colors[i]}"></span>${v}</button><button data-act="buy${i}" ${skin===i||(!(owned&1<<i)&&prices[i]>player.coins)?'disabled':''}>${skin===i?'En uso':owned&1<<i?'Equipar':'◉ '+prices[i]}</button></div>`).join('')+'<p>Tocá el nombre para ver la armadura. Al comprarla queda equipada.</p>'
 if(t===4){
 main.innerHTML=`<h1>${who(uid)}</h1><p>${linked?'Sesión iniciada con Google':'Invitado · Datos del navegador'}</p>${metrics}<div class=card><small>Tu cuenta</small><p>${player.local?'Progreso solo en este dispositivo. Las series locales quedan separadas de la clasificación y de la cuenta online.':'Series y compras guardadas en Supabase.'} La cámara se procesa en tu teléfono.</p><div id=google></div></div><h2>Actividad</h2>`+stats([[Math.round(history.reduce((s,h)=>s+h.secs,0)/60),'Minutos'],[new Set(history.map(h=>day(h.start))).size,'Días activos'],[n*4,'XP']])+btn('export','Descargar mi historial')+(history.map((h,i)=>`<div class="row card"><div>${names[h.ex]}<p>${day(h.start)} · ${h.secs} s</p></div><b>${h.reps} reps${h.manual?' · manual':''}</b>${player.local&&h.ex===0?btn('edit'+i,'Corregir',''):''}</div>`).join('')||'<p>Completá tu primera serie para verla acá.</p>')+'<details><summary>Instalar en el celular</summary><p>En Chrome para Android, elegí Instalar aplicación o Agregar a pantalla principal. En Safari para iPhone, Compartir y luego Agregar a inicio. Descargá primero el historial local.</p></details>'
 googleButton()
 }
 if(player.local&&[0,2].includes(t))main.insertAdjacentHTML('afterbegin','<div class="card"><small>Modo local</small><p>'+(player.linked?'Google conectado. La clasificación espera la activación de las tablas de REP UP.':'Practicá en este dispositivo. Entrá con Google para consultar el modo online.')+'</p>'+btn(player.linked?'profile':'login',player.linked?'Ver perfil':'Continuar con Google','')+'</div>')
 if(t===0||t===3)dispose=avatar(t===0?skin:preview)
 window.scrollTo(0,0)
}
function googleButton(){
 $('#google').innerHTML=player.linked?btn('logout','Cerrar sesión de REP UP','')+btn('mode',player.local?'Comprobar acceso online':'Ver progreso local',''):btn('login','Continuar con Google')
}
function setup(i){
 ex=i;dispose?.()
 main.innerHTML=`<h1>${names[i]}</h1><div class=card><small>Inicio → movimiento</small><div class=row>${illustration(i)}${illustration(i,true)}</div><p>${hints[i]}</p></div><p>${i===0?'Apoyá el celular horizontal, de costado y cerca del piso. Mostrá el hombro, el codo y la muñeca. Esperá el tono de inicio. Cada repetición suena.':'Encuadrá el cuerpo completo con luz de frente.'} El conteo es orientativo.</p>${i===0&&!player.local?'<p>Una serie de 60 s con repeticiones publica tu marca bajo el alias '+who(player.uid)+'.</p>':''}<select id=facing><option value=user>Frontal</option><option value=environment>Trasera</option></select>${btn('camera','Preparar cámara')}${btn('train','Volver','')}`
}
function release(){
 seq++;camera?.getTracks().forEach(t=>t.stop());camera=null;lock?.release();lock=null
}
let edge,loading
async function prepare(){
 const id=++seq,facing=$('#facing').value
 nav.hidden=wallet.hidden=true
 main.innerHTML='<h2>Preparando la cámara…</h2><p>Esperando permiso y cargando el modelo local.</p>'+btn('cancel','Cancelar','')
 try{
 if(!navigator.mediaDevices)throw Error('Abrí la app mediante HTTPS en Chrome o Safari.')
 const stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:facing,width:{ideal:960},height:{ideal:720}},audio:false})
 if(id!==seq){stream.getTracks().forEach(t=>t.stop());return}
 camera=stream
 const video=document.createElement('video');video.playsInline=true;video.muted=true;video.srcObject=stream;await video.play()
 if(id!==seq)return
 if(!detector){
 loading??=import('./vision.mjs').then(({PoseLandmarker:P})=>{
 edge=P.POSE_CONNECTIONS
 return P.createFromOptions({wasmLoaderPath:'./mp.js',wasmBinaryPath:'./mp.wasm'},{baseOptions:{modelAssetPath:'./model'},runningMode:'VIDEO',numPoses:1})
 })
 detector=await loading
 }
 if(id!==seq)return
 main.innerHTML=`<div class=row><div><small>${names[ex]}</small><h1 id=reps>0 reps</h1></div><h1 id=clock>60 s</h1></div><canvas id=feed></canvas><h2 id=cue></h2><div id=actions>${btn('go',ex===0?'Iniciar al detectar la postura':'Iniciar · 5 s para ubicarte')}${btn('cancel','Volver','')}</div><video playsinline muted></video>`
 const c=$('#feed'),g=c.getContext('2d')
 main.append(video)
 round={id:null,count:new Counter(ex),start:0}
 let last=-1
 function loop(){
 if(id!==seq)return
 const now=performance.now(),d=(now-round.start)/1000
 if(round.id&&d>=60){finish(60);return}
 if(round.start)$('#clock').textContent=d<0?Math.ceil(-d)+'…':Math.ceil(60-d)+' s'
 if(video.readyState>=2&&last!==video.currentTime){
 last=video.currentTime
 const w=video.videoWidth,h=video.videoHeight
 if(c.width!==w||c.height!==h){c.width=w;c.height=h}
 g.setTransform(facing==='user'?-1:1,0,0,1,facing==='user'?w:0,0);g.drawImage(video,0,0)
 const p=detector.detectForVideo(video,now).landmarks[0]
 if(p){
 g.lineWidth=4;g.strokeStyle='#c1fa5e';g.beginPath()
 for(const {start:a,end:b} of edge)if(a>=11&&p[a].visibility>.55&&p[b].visibility>.55){g.moveTo(p[a].x*w,p[a].y*h);g.lineTo(p[b].x*w,p[b].y*h)}
 g.stroke()
 }
 const n=round.count.reps
 let cue=round.id||ex===0?round.count.step(p,w,h,now):p?'Cuerpo detectado':'Buscando tu postura…'
 if(ex===0&&!round.id){
   if(round.count.ready&&round.armed&&!round.busy)startRound(id)
   if(round.count.ready)cue=round.armed?'Preparando la serie…':'Postura lista'
   else if(round.armed)cue='Reloj detenido · '+cue
 }
 if(round.id&&ex===0&&!round.count.ready&&now-(round.alertAt||0)>3500){beep(170);round.alertAt=now}
 if(round.id&&n!==round.count.reps){$('#reps').textContent=(n+1)+(n?' reps':' rep');beep(650)}
 $('#cue').textContent=cue+(round.rival?' · Meta '+(round.rival.score+1):'')
 }
 requestAnimationFrame(safeLoop)
 }
 function safeLoop(){try{loop()}catch(e){release();render(1);error(e)}}
 safeLoop()
 }catch(e){if(id===seq){loading=null;release();render(1);error(e)}}
}
function beep(freq){if(!ctx)return;const o=ctx.createOscillator(),g=ctx.createGain();o.frequency.value=freq;g.gain.value=.05;o.connect(g).connect(ctx.destination);o.start();o.stop(ctx.currentTime+.14)}
async function go(){
 const id=seq
 if(window.AudioContext){ctx??=new AudioContext();ctx.resume()}
 $('#actions').innerHTML=btn('cancel','Cancelar','')
 round.count.reset();round.count.reps=0
 if(ex===0){round.armed=true;$('#clock').textContent='En espera'}
 else round.start=performance.now()+5000
 try{const l=await navigator.wakeLock?.request('screen');if(seq===id)lock=l;else l?.release()}catch{}
 if(ex!==0)setTimeout(()=>startRound(id),Math.max(0,round.start-performance.now()))
}
async function startRound(id){
 if(seq!==id)return
 round.busy=true
 try{
 const r=await api('start',{ex})
 if(seq!==id)return
 round.count.reps=0
 Object.assign(round,r,{start:performance.now()});beep(430)
 $('#actions').innerHTML=btn('stop','Terminar serie')
 }catch(e){release();render(1);error(e)}

}
function pendingKey(){return 'repup-pending-'+player.uid+'-'+(player.linked?'linked':'guest')}
function finish(secs){
 const data={id:round.id,reps:round.count.reps,secs}
 release();beep(300)
 localStorage[pendingKey()]=JSON.stringify({...data,uid:player.uid})
 save()
}
async function save(){
 main.innerHTML='<h2>Guardando…</h2>'
 const data=JSON.parse(localStorage[pendingKey()])
 try{
 await api('finish',data);localStorage.removeItem(pendingKey())
 const r=player.history[0],bonus=r.rival!==null&&r.secs===60&&r.reps>r.rival
 render(0)
 alertBox(`<small>${bonus?'¡Duelo ganado!':'Serie guardada'}</small><h1>${data.reps} ${data.reps===1?'rep':'reps'}</h1><p>${data.secs} segundos · +${data.reps*4} XP · +${data.reps+(bonus?10:0)} monedas</p><p>Descansá antes de la próxima serie.</p>${player.local&&r.ex===0?btn('edit0','Corregir repeticiones'):''}`)
 }catch{main.innerHTML='<h2>Serie pendiente</h2><p>Revisá tu conexión.</p>'+btn('save','Reintentar')+btn('discard','Descartar serie','')}
}
wallet.onclick=()=>render(3)
document.onclick=async e=>{
 const b=e.target.closest('button');if(!b)return
 const a=b.dataset.act
 try{
 if(b.dataset.tab!=null)return render(+b.dataset.tab)
 if(!a)return
 if(a.startsWith('ex'))return setup(+a[2])
 if(a.startsWith('see'))return render(3,+a[3])
 if(a.startsWith('buy')){b.disabled=true;await api('equip',{i:+a[3]});return render(3)}
 if(a==='profile')render(4)
 if(a.startsWith('edit')){
 const i=Number(a.slice(4)),r=player.history[i]
 alertBox('<h2>Corregir flexiones</h2><p>Serie de '+r.secs+' s. Anotá el total que hiciste. Solo se guarda en este dispositivo y queda fuera del ranking.</p><input type=number inputmode=numeric min=0 max="'+(2*r.secs)+'" value="'+r.reps+'">'+btn('fix'+i,'Guardar total'))
 modal.querySelector('input').select()
 }
 if(a.startsWith('fix')){
 const r=player.history[Number(a.slice(3))]
 await api('correct',{id:r.id,reps:modal.querySelector('input').valueAsNumber})
 modal.close();render(4)
 }
 if(a==='train')render(1)
 if(a==='camera')await prepare()
 if(a==='cancel'){release();render(1)}
 if(a==='go')await go()
 if(a==='stop')finish(Math.min(60,Math.max(1,Math.floor((performance.now()-round.start)/1000))))
 if(a==='save')await save()
 if(a==='discard'&&confirm('¿Descartar la serie sin guardarla?')){localStorage.removeItem(pendingKey());render(0)}
 if(a==='close')modal.close()
 if(a==='login')await login()
 if(a==='logout')await logout()
 if(a==='mode'){localStorage.repMode=player.local?'cloud':'local';location.reload()}
 if(a==='export'){const link=document.createElement('a');link.download='entrenamientos.json';link.href=URL.createObjectURL(new Blob([JSON.stringify(player.history,null,2)]));link.click();setTimeout(()=>URL.revokeObjectURL(link.href),2000)}
 }catch(e){b.disabled=false;error(e)}
}
function interrupt(){
 if(!nav.hidden||!camera)return
 if(round?.id&&round.start&&$('#feed'))finish(Math.max(1,Math.min(59,Math.floor((performance.now()-round.start)/1000))))
 else{release();render(1)}
}
document.onvisibilitychange=()=>{if(document.hidden&&$('#feed'))interrupt()}
addEventListener('pagehide',release)
async function init(){
 try{
 await api('me')
 if(localStorage[pendingKey()]&&JSON.parse(localStorage[pendingKey()]).uid===player.uid){nav.hidden=wallet.hidden=true;await save()}else render()
 }catch(e){
 main.innerHTML='<p>Revisá tu conexión y recargá la página.</p>';error(e)
 }
}
init()
if('serviceWorker' in navigator)navigator.serviceWorker.register('./sw.js').catch(()=>{})
