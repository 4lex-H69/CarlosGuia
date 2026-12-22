export const names=['Flexiones','Sentadillas','Saltos de tijera']
export const hints=['De perfil, apoyá las manos bajo los hombros. Bajá con el tronco alineado y volvé a extender los brazos.','De perfil, llevá la cadera hacia atrás, doblá las rodillas y volvé a pararte. Mantené los talones apoyados.','De frente, empezá con pies juntos y brazos bajos. Abrí las piernas y subí las manos sobre la cabeza. Volvé al inicio.']
export function illustration(i,down=false){
 const pt=[
 ['M18 13L60 26L99 36M22 15L22 39H15','M18 24L60 30L99 36M22 25L35 31L20 39H14'],
 ['M51 11V39H42M51 15L41 26','M48 17L61 28H43V39H35M48 20H27'],
 ['M55 11V25L51 39M55 25L59 39M46 25L55 12L64 25','M55 11V25L35 39M55 25L75 39M37 3L55 14L73 3']
 ][i][+down]
 const [x,y]=[[11,down?22:10],[down?45:51,down?11:6],[55,6]][i]
 return `<svg viewBox="0 0 110 46" width="48%" aria-label="${down?'Segunda posición':'Inicio'}"><path stroke="#455160" d="M5 42H105"/><path stroke="#c1fa5e" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" fill="none" d="${pt}"/><circle fill="white" cx="${x}" cy="${y}" r="4"/></svg>`
}
const angle=(a,b,c)=>Math.abs(Math.atan2((a.x-b.x)*(c.y-b.y)-(a.y-b.y)*(c.x-b.x),(a.x-b.x)*(c.x-b.x)+(a.y-b.y)*(c.y-b.y)))*180/Math.PI
export class Counter{
 constructor(ex){this.ex=ex;this.reps=0;this.reset()}
 reset(){this.phase=0;this.since=0;this.streak=0;this.side=null;this.last=0}
 step(points,w,h,t){
 if(t-this.last>1000)this.reset()
 this.last=t
 const p=points?.map(a=>({...a,x:a.x*w,y:a.y*h}))
 const visible=i=>p&&p[i]?.visibility>.55&&p[i].x>=0&&p[i].x<=w&&p[i].y>=0&&p[i].y<=h
 const bad=msg=>{this.phase=0;this.streak=0;this.side=null;return msg}
 let up=false,down=false
 if(this.ex===2){
 if(![0,11,12,15,16,23,24,27,28].every(visible))return bad('Mostrá las manos y los pies')
 const width=Math.abs(p[11].x-p[12].x)
 const feet=Math.abs(p[27].x-p[28].x)
 up=feet<width*1.2&&[15,16].every(i=>p[i].y>p[i-4].y)
 down=feet>width*1.45&&[15,16].every(i=>p[i].y<p[0].y)
 }else{
 const ids=this.ex?[11,23,25,27]:[11,13,15,23,27]
 const good=i=>ids.every(j=>visible(j+i))
 const side=this.side??[0,1].filter(good).sort((a,b)=>ids.reduce((v,j)=>v+p[j+b].visibility-p[j+a].visibility,0))[0]
 if(side==null||!good(side))return bad('Mostrá todo el cuerpo de perfil')
 this.side=side
 const [shoulder,elbow,wrist,hip,knee,ankle]=[11,13,15,23,25,27].map(j=>p[j+side])
 if(!this.ex){
 if(Math.abs(shoulder.x-ankle.x)<Math.abs(shoulder.y-ankle.y)||wrist.y<=shoulder.y||angle(shoulder,hip,ankle)<145)return bad('Alineá hombros, cadera y pies')
 const a=angle(shoulder,elbow,wrist);up=a>151;down=a<105
 }else{
 if(shoulder.y>=hip.y||hip.y>=ankle.y)return bad('Ponete de perfil')
 const a=angle(hip,knee,ankle);up=a>154;down=a<115
 }
 }
 if(this.phase===2&&t-this.since>12000)this.phase=0
 const hit=this.phase===1?down:up
 this.streak=hit?this.streak+1:0
 if(this.streak>=2){
 this.streak=0
 if(this.phase===0){this.phase=1;this.since=t}
 else if(this.phase===1)this.phase=2
 else if(t-this.since>=500){this.reps++;this.phase=1;this.since=t}
 }
 return this.phase===0?'Posición inicial':this.phase===1?(this.ex===2?'Abrí':'Bajá'):(this.ex===2?'Cerrá':'Subí')
 }
}
