const cfg=window.FORO_CONFIG
const auth=window.supabase.createClient(cfg.url,cfg.publicKey,{auth:{storageKey:'repup-v1',flowType:'pkce',detectSessionInUrl:false}})
const initial=async()=>{
 const code=new URL(location.href).searchParams.get('code')
 if(code){
  history.replaceState(null,'',location.pathname)
  const {error}=await auth.auth.exchangeCodeForSession(code)
  if(error)throw Error('Google no pudo completar el acceso. Volvé a intentarlo desde Perfil.')
 }
 return (await auth.auth.getSession()).data.session
}
let ready=initial(),account,cloud=false
export async function login(){
 sessionStorage.setItem('repup-login',String(Date.now()))
 const {error}=await auth.auth.signInWithOAuth({provider:'google',options:{redirectTo:new URL('../foro.html',location.href).href}})
 if(error)throw error
}
export async function logout(){
 await auth.auth.signOut({scope:'local'});location.reload()
}
function offline(action,d){
 const key='repup-local:'+ (account||'guest')
 const p=JSON.parse(localStorage.getItem(key)||'null')||{coins:0,skin:0,owned:1,prices:[0,30,65,120,180],history:[],best:0,leaders:[],uid:0}
 if(action==='start'){
  p.round={ex:d.ex,id:crypto.randomUUID(),start:Date.now()}
  localStorage.setItem(key,JSON.stringify(p));return p.round
 }
 if(action==='finish'&&p.round?.id===d.id){
  p.history.unshift({...p.round,secs:d.secs,reps:d.reps});p.coins+=d.reps
  if(p.round.ex===0&&d.secs===60)p.best=Math.max(p.best,d.reps)
  delete p.round
 }
 if(action==='correct'){
  const r=p.history.find(v=>v.id===d.id&&v.ex===0)
  if(!r||!Number.isInteger(d.reps)||d.reps<0||d.reps>2*r.secs)throw Error('Revisá la cantidad ingresada')
  r.detected??=r.reps
  r.reps=d.reps
  r.manual=true
  p.coins+=Math.max(0,d.reps-(r.credited??r.detected))
  r.credited=Math.max(r.credited??r.detected,d.reps)
 }
 if(action==='equip'){
  const cost=p.owned&(1<<d.i)?0:p.prices[d.i]
  if(cost>p.coins)throw Error('Faltan monedas')
  p.coins-=cost;p.owned|=1<<d.i;p.skin=d.i
 }
 localStorage.setItem(key,JSON.stringify(p))
 return {...p,linked:!!account,local:true}
}
export async function request(action,data){
 if(action==='me'){
  account=(await ready)?.user.id
  cloud=false
  if(account&&localStorage.repMode!=='local'){
   const {data:p,error}=await auth.rpc('repup_api',{op:'me',args:{}})
   if(!error){cloud=true;return p}
   if(error.code!=='PGRST202'&&error.code!=='42883')throw Error('No se pudo consultar tu progreso. Probá recargar.')
  }
 }
 if(!cloud)return offline(action,data)
 const {data:p,error}=await auth.rpc('repup_api',{op:action,args:data})
 if(error)throw Error('No se pudo guardar en Supabase. Revisá la conexión y tu sesión.')
 return p
}
