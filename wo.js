(() => {
    const el = id => document.getElementById('wo-'+id);
    const stage=el('stage'), floor=el('floor'), query=el('query');
    const svg=(name,attrs={})=>{
        const node=document.createElementNS('http://www.w3.org/2000/svg',name);
        for(const [key,value] of Object.entries(attrs)) node.setAttribute(key,value);
        return node;
    };
    // Coordinate frame follows the numbered sectors on the supplied architectural drawing.
    const origins=[1090,735,380,25];
    // Walkable silhouettes and central openings traced from the floor plan.
    const contours=[
        ['15,1327 125,1211 347,1092 668,1300 642,1340 614,1388 575,1374 501,1390 399,1319 158,1453',''],
        ['48,970 145,846 331,738 873,1033 730,1119 510,1002 382,955 207,1083','231,885 285,849 351,836 471,891 491,922 423,907 310,909 249,919'],
        ['50,608 172,488 147,477 333,378 871,680 760,740 731,772 487,643 389,612 184,729 137,686 255,610 191,573','235,516 298,461 359,460 451,511 503,565 437,543 392,524 341,544 266,553'],
        ['50,253 156,140 145,124 334,26 842,316 709,399 512,294 415,247 197,376','224,165 288,121 350,128 446,173 483,211 424,193 349,191 271,203']
    ];
    const colors=['#29deff','#a68aff','#4cefc5','#ff80d2'];
    const unproject=(x,y,l,z=0)=>[(x-450)/.866,(y-origins[l]-175)/.52,z];
    const places=lugaresVCP.filter(p=>p.point);
    const add=(level,name,x,y,keywords='')=>places.push({floor:level,nombre:name,point:[x,y],keywords});
    [[0,601,1337],[1,335,747],[2,336,389],[3,335,38]].forEach(([l,x,y])=>add(l,'Sanitarios',x,y,'baños toilette'));
    [[0,513,1318],[1,513,958],[2,513,602],[3,513,240]].forEach(([l,x,y])=>add(l,'Ascensor',x,y,'elevador accesibilidad'));
    add(0,'Entrada Costanera',42,1236,'salida Sabattini');add(0,'Entrada peatonal',829,1114,'salida 9 de Julio');
    add(3,'Cines',218,238,'cine películas');add(3,'Teatro',604,264);
    let angle=0,zoom=1,selected=null,panX=0,panY=0;
    const layers=[];
    for(let level=0;level<4;level++){
        const group=svg('g', {style:'--floor-glow:'+colors[level]});
        const outline=contours[level].map(line=>line.split(' ').filter(Boolean).map(pair=>unproject(...pair.split(',').map(Number),level)));
        const bottom=svg('path',{class:'wo-rim'});
        const sides=svg('path',{class:'wo-rim'});
        const top=svg('path',{class:'wo-wire','fill-rule':'evenodd'});
        const units=svg('path',{class:'wo-unit'});
        group.append(bottom,sides,top,units);
        const markers=places.filter(p=>p.floor===level).map(p=>{
            const hit=svg('circle',{r:p.unit?9:12,class:p.unit?'wo-hit':'wo-hit service',role:'button',tabindex:'0','aria-label':p.nombre});
            const title=svg('title');title.textContent=p.nombre;hit.append(title);
            hit.onclick=()=>{if(!dragged)select(p);};
            hit.onkeydown=e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();select(p);}};
            p.marker=hit;group.append(hit);
            return {p,world:unproject(...p.point,level)};
        });
        const label=svg('text',{class:'wo-level-label',x:38});
        label.textContent=level?'N'+level:'PB';
        group.append(label);
        layers.push({group,outline,bottom,sides,top,units,markers,label});
        stage.append(group);
    }
    function paint(){
        const all=floor.value==='all';
        stage.classList.toggle('overview',all);
        stage.setAttribute('viewBox',all?'0 0 900 740':'0 0 900 500');
        const orbit=angle*Math.PI/180, cosine=Math.cos(orbit), sine=Math.sin(orbit);
        const scale=zoom*(all?.69:.88);
        layers.forEach(({group,outline,bottom,sides,top,units,markers,label},level)=>{
            const visible=all||+floor.value===level;
            group.style.display=visible?'':'none';
            if(!visible)return;
            const height=all?level*132:0;
            label.setAttribute('y',all?559-height:55);
            function project([x,y,z]){
                return [450+panX+scale*.866*(x*cosine-y*sine), (all?559:245)+panY+scale*.52*(x*sine+y*cosine)-height-z*scale];
            }
            const path=(shape,z)=>shape.length?'M'+shape.map(([x,y])=>project([x,y,z]).join(',')).join('L')+'Z':'';
            bottom.setAttribute('d',path(outline[0],-18));
            sides.setAttribute('d',outline[0].map(([x,y])=>'M'+project([x,y,0]).join(',')+'L'+project([x,y,-18]).join(',')).join(''));
            top.setAttribute('d',outline.map(shape=>path(shape,0)).join(''));
            const footprints=[];
            for(const {p,world} of markers){
                const [cx,cy]=project(world);
                p.marker.setAttribute('cx',cx);p.marker.setAttribute('cy',cy);
                if(!p.unit)continue;
                const [x,y]=world, w=13;
                footprints.push(path([[x-w,y],[x,y-w*1.5],[x+w,y],[x,y+w*1.5]],1));
            }
            units.setAttribute('d',footprints.join(''));
        });
        el('minus').disabled=zoom<=.55;el('plus').disabled=zoom>=2.5;
    }
    function info(){
        el('detail').replaceChildren();
        if(!selected)return;
        const text=document.createElement('strong');text.textContent=selected.nombre+' · Nivel '+selected.floor+(selected.unit?' · Local '+selected.unit:'');el('detail').append(text);
        if(selected.id){const a=document.createElement('a');a.href='foro.html?lugar='+encodeURIComponent(selected.id);a.textContent='Abrir ficha y foro →';el('detail').append(a);}
    }
    function list(){
        const term=normalizar(query.value.trim());
        const visible=places.filter(p=>(term || floor.value==='all' || p.floor===+floor.value)&&normalizar([p.nombre,p.keywords,p.unit].filter(Boolean).join(' ')).includes(term));
        el('results').replaceChildren();
        for(const p of visible){const b=document.createElement('button');b.textContent=p.nombre+' · N'+p.floor+(p.unit?' / '+p.unit:'');b.onclick=()=>select(p);el('results').append(b);}
        if(!visible.length)el('results').textContent='No hay coincidencias.';
    }
    function select(p){
        selected?.marker.classList.remove('marked');selected=p;p.marker.classList.add('marked');floor.value=p.floor;syncFloors();query.value='';zoom=1.25;angle=0;panX=(450-p.point[0])*.55;panY=(origins[p.floor]+175-p.point[1])*.55;paint();list();info();
    }
    function scale(delta){zoom=Math.min(2.5,Math.max(.55,zoom*delta));paint();}
    function reset(){zoom=1;angle=0;panX=0;panY=0;paint();}
    floor.onchange=()=>{selected?.marker.classList.remove('marked');selected=null;query.value='';reset();info();list();};
    function syncFloors(){
        for (const button of document.querySelectorAll('[data-wo-floor]')) button.setAttribute('aria-pressed',String(button.dataset.woFloor===floor.value));
    }
    for (const button of document.querySelectorAll('[data-wo-floor]')) button.onclick=()=>{
        floor.value=button.dataset.woFloor;syncFloors();floor.onchange();
    };
    syncFloors();
    query.oninput=list;
    el('plus').onclick=()=>scale(1.2);el('minus').onclick=()=>scale(1/1.2);el('reset').onclick=reset;
    el('left').onclick=()=>{angle-=15;paint();};el('right').onclick=()=>{angle+=15;paint();};
    stage.onkeydown=e=>{const key={ArrowLeft:'left',ArrowRight:'right','+':'plus','-':'minus',Home:'reset'}[e.key];if(key){e.preventDefault();el(key).click();}};
    const touches=new Map();let dragged=false,distance=0,start=0,startY=0;
    const span=()=>{const [a,b]=Array.from(touches.values());return Math.hypot(a.x-b.x,a.y-b.y);};
    stage.onpointerdown=e=>{if(!touches.size){dragged=false;start=e.clientX;startY=e.clientY;}touches.set(e.pointerId,{x:e.clientX,y:e.clientY});if(touches.size===2){distance=span();dragged=true;}};
    stage.onpointermove=e=>{const prev=touches.get(e.pointerId);if(!prev)return;touches.set(e.pointerId,{x:e.clientX,y:e.clientY});
        if(touches.size===2){const next=span();if(distance>0)scale(next/distance);distance=next;}
        else if(dragged||Math.hypot(e.clientX-start,e.clientY-startY)>4){dragged=true;stage.setPointerCapture(e.pointerId);if(zoom>1 || e.shiftKey){const box=stage.getBoundingClientRect();const units=Math.max(900/box.width,stage.viewBox.baseVal.height/box.height);panX+=(e.clientX-prev.x)*units;panY+=(e.clientY-prev.y)*units;}
            else angle+=(e.clientX-prev.x)*.45;
            paint();}
    };
    window.addEventListener('pointerup',e=>touches.delete(e.pointerId));window.addEventListener('pointercancel',e=>touches.delete(e.pointerId));
    stage.addEventListener('wheel',e=>{if(e.ctrlKey||e.metaKey){e.preventDefault();scale(e.deltaY<0?1.1:1/1.1);}},{passive:false});
    const linked=places.find(p=>p.id===new URLSearchParams(location.search).get('local'));if(linked)select(linked);else{paint();list();}
})();
