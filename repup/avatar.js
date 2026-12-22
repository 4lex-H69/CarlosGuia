export const skins=['Volt','Glaciar','Solar','Orquídea','Rubí']
export const colors=['#bcfc57','#53dbff','#ffb546','#c88eff','#ff5479']
let renderer
export function avatar(i){
 const canvas=document.querySelector('article canvas')
 if(!canvas)return
 const T=THREE
 try{renderer??=new T.WebGLRenderer({alpha:true,antialias:true})}catch{return canvas.replaceWith('⚡')}
 const r=renderer;canvas.replaceWith(r.domElement)
 const root=new T.Scene(),body=new T.Group(),cam=new T.PerspectiveCamera(31,1,.1,40)
 root.add(body);cam.position.set(0,.25,8.7);cam.lookAt(0,0,0)
 const paint=(c,m=.35)=>new T.MeshStandardMaterial({color:c,roughness:.38,metalness:m})
 const armor=paint(colors[i]),black=paint(0x141d28),dark=paint(0x3d4958),white=paint(0xeaf2ee),glass=paint(0x09121b,.68),led=new T.MeshBasicMaterial({color:colors[i]})
 function part(x,y,z,a,b,c,mat,kind=0,angle=0){
 const g=[()=>new T.SphereGeometry(1,28,18),()=>new T.BoxGeometry(2,2,2),()=>new T.CylinderGeometry(1,.81,2,10),()=>new T.TorusGeometry(1,.065,8,40)][kind]()
 const mesh=new T.Mesh(g,mat);mesh.scale.set(a,b,c);mesh.position.set(x,y,z);mesh.rotation.z=angle;body.add(mesh);return mesh
 }
 part(0,.24,0,.75,.68,.43,black,2)
 part(0,.55,0,.8,.42,.49,white)
 part(0,1.41,0,.71,.65,.64,armor)
 part(0,1.39,.31,.69,.47,.47,black)
 part(0,1.41,.4,.64,.4,.43,glass)
 part(0,1.12,.55,.2,.047,.11,dark,1)
 for(let j=0;j<3;j++)part(0,-.04-j*.16,.36,.39-j*.035,.12,.12,dark,2)
 part(0,-.53,0,.57,.28,.38,black)
 for(const s of [-1,1]){
 part(.25*s,1.44,.784,.145,.047,.034,led,0,.17*s)
 part(.685*s,1.37,.01,.105,.23,.24,dark)
 part(.755*s,1.37,.03,.056,.146,.15,armor)
 if(i===1||i===4)part(.51*s,1.89,0,.09,.34,.13,white,2,-s*.39)
 if(i===3)part(.73*s,1.6,0,.18,.24,.17,armor)
 part(.795*s,.67,.02,.315,.31,.37,armor)
 part(.939*s,.26,.03,.196,.39,.22,dark,2,s*.28)
 part(1.04*s,-.03,.08,.2,.2,.2,black)
 part(1.04*s,-.27,.19,.24,.31,.26,white,2,-s*.14)
 part(.99*s,-.51,.26,.216,.062,.23,armor,2)
 part(.97*s,-.68,.31,.202,.19,.21,black)
 for(let j=0;j<4;j++)part((.84+j*.086)*s,-.73,.48,.041,.095,.045,dark)
 part(.39*s,.53,.41,.35,.115,.076,armor,0,s*.32)
 part(.355*s,-.9,0,.269,.397,.295,dark,2,s*.115)
 part(.398*s,-1.25,0,.227,.207,.226,black)
 part(.398*s,-1.24,.147,.2,.217,.181,armor)
 part(.43*s,-1.6,0,.226,.327,.25,white,2,s*.09)
 part(.45*s,-1.944,.1,.266,.172,.412,dark)
 part(.45*s,-2.04,.1,.27,.062,.4,armor,2)
 if(i===2||i===4)for(let j=0;j<3;j++)part(s*(.72+.11*j),.93-.13*j,-.2,.11,.37,.16,armor,2,-s*.7)
 }
 part(0,.55,.5,.2,.2,.055,black)
 part(0,.55,.55,.123,.123,.04,led,3)
 part(0,.55,.57,.056,.056,.022,white,1,.78)
 if(i===3)part(0,2.15,0,.47,.47,.47,led,3).rotation.x=1.44
 root.add(new T.HemisphereLight(0xe7f6ff,0x615570,1.9))
 for(const [x,y,z,col] of [[3,5,4,0xffffff],[-3,1,-2,0x80cfff]]){
 const light=new T.DirectionalLight(col,3.3);light.position.set(x,y,z);root.add(light)
 }
 const node=r.domElement
 let rotation=-.35,drag
 function draw(){
 const {clientWidth:w,clientHeight:h}=node
 if(!w||!h)return
 cam.aspect=w/h;cam.position.z=Math.max(8.7,5.5/cam.aspect);cam.updateProjectionMatrix()
 r.setSize(w*1.6,h*1.6,false);body.rotation.y=rotation;r.render(root,cam)
 }
 node.onpointerdown=e=>{node.setPointerCapture(e.pointerId);drag=e.clientX}
 node.onpointermove=e=>{if(drag!=null){rotation+=(e.clientX-drag)*.018;drag=e.clientX;body.rotation.y=rotation;r.render(root,cam)}}
 node.onlostpointercapture=()=>drag=null
 const obs=new ResizeObserver(draw);obs.observe(node);draw()
 return ()=>{obs.disconnect();body.traverse(m=>{m.geometry?.dispose();m.material?.dispose()})}
}
