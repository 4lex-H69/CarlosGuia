(() => {
    // Only handle a PKCE return started by REP UP in this tab.
    const repCode=new URL(location.href).searchParams.get('code');
    if(repCode && sessionStorage.getItem('repup-login') && Date.now()-Number(sessionStorage.getItem('repup-login'))<900000 && localStorage.getItem('repup-v1-code-verifier')){
        sessionStorage.removeItem('repup-login');
        location.replace('./repup/?code='+encodeURIComponent(repCode));
        return;
    }
    const $=id=>document.getElementById(id);
    const make=(tag,text='')=>Object.assign(document.createElement(tag),{textContent:text});
    const url=new URL(location.href), placeId=url.searchParams.get('lugar');
    const place=lugaresVCP.find(p=>p.id===placeId);
    const options=[...lugaresVCP].sort((a,b)=>a.nombre.localeCompare(b.nombre,'es'));
    const cfg=window.FORO_CONFIG, live=Boolean(cfg.url || cfg.publicKey);
    let client,owner=null,sessionUser=null;
    let access={admin:false,registered:false,ban_reason:null};
    const localKey='vcp-foro-preview-v1', pageSize=12;
    let offset=0,generation=0;
    const button=(label,handler)=>{const b=make('button',label);b.type='button';b.onclick=handler;return b;};
    const link=(label,href)=>{const a=make('a',label);a.href=href;return a;};
    function locationLink(id){return 'foro.html?lugar='+encodeURIComponent(id);}
    function readLocal(){return JSON.parse(localStorage.getItem(localKey)||'{"vcp_posts":[],"vcp_comments":[]}');}
    async function identity(){
        if(!live){owner=localStorage.getItem('vcp-preview-owner')||crypto.randomUUID();localStorage.setItem('vcp-preview-owner',owner);return;}
        if(!client)throw Error('Revisá la URL y la clave pública en foro-config.js.');
        if(!access.registered){openAccount();throw Error('Ingresá con una cuenta confirmada para participar.');}
        if(access.ban_reason)throw Error('Tu cuenta está bloqueada. Motivo: '+access.ban_reason);
    }
    async function rows(table,filter={},start=0,count=pageSize){
        if(!live)return readLocal()[table].filter(r=>Object.entries(filter).every(([k,v])=>r[k]===v))
            .sort((a,b)=>b.created_at.localeCompare(a.created_at)||b.id.localeCompare(a.id)).slice(start,start+count);
        if(!client)throw Error('Configuración incompleta del foro.');
        const {data,error}=await client.from(table).select('*').match(filter).order('created_at',{ascending:false}).order('id',{ascending:false}).range(start,start+count-1);
        if(error)throw error;return data;
    }
    async function save(table,data){
        await identity();
        if(live){const {error}=await client.from(table).insert(data);if(error)throw error;}
        else{const state=readLocal();state[table].push({...data,owner_id:owner,created_at:new Date().toISOString()});localStorage.setItem(localKey,JSON.stringify(state));}
    }
    async function remove(table,id){
        if(!confirm('¿Borrar este aporte?'))return false;
        if(live){
            const {data,error}=await client.from(table).delete().eq('id',id).select('id').maybeSingle();
            if(error)throw error;
            if(!data)throw Error('El aporte ya fue eliminado o tu cuenta no tiene permiso.');
        }
        else{const state=readLocal();state[table]=state[table].filter(r=>r.id!==id||r.owner_id!==owner);if(table==='vcp_posts')state.vcp_comments=state.vcp_comments.filter(r=>r.post_id!==id);localStorage.setItem(localKey,JSON.stringify(state));}
        return true;
    }
    async function action(btn,info,fn){
        btn.disabled=true;info.textContent='';
        try{await fn();}catch(e){info.textContent='No se completó la operación. '+(e.message||'Volvé a intentar.');}finally{btn.disabled=false;}
    }
    async function compress(file){
        if(!file)return null;
        if(!file.type.startsWith('image/')||file.size>16*1024*1024)throw Error('Elegí una imagen de hasta 16 MB.');
        const img=new Image(),src=URL.createObjectURL(file);
        try{img.src=src;await img.decode();const canvas=document.createElement('canvas');
            for(const side of [1080,800,600,400]){
                const k=Math.min(1,side/Math.max(img.width,img.height));canvas.width=Math.max(1,Math.round(img.width*k));canvas.height=Math.max(1,Math.round(img.height*k));
                const ctx=canvas.getContext('2d');ctx.fillStyle='white';ctx.fillRect(0,0,canvas.width,canvas.height);ctx.drawImage(img,0,0,canvas.width,canvas.height);
                const out=canvas.toDataURL('image/jpeg',.75);if(out.length<=350000)return out;
            }throw Error('Probá con una imagen más pequeña.');
        }finally{URL.revokeObjectURL(src);}
    }
    function thread(post){
        const box=make('details');box.append(make('summary','Comentarios'));
        const list=make('div'),msg=make('p');msg.setAttribute('role','status');
        const form=make('form'),label=make('label','Tu comentario'),body=make('textarea');
        body.required=true;body.maxLength=600;label.append(body);
        const nickname=make('input');nickname.required=true;nickname.maxLength=40;nickname.value=$('alias').value;
        const author=make('label','Apodo');author.append(nickname);const send=make('button','Comentar');
        form.append(author,label,send);const more=button('Ver comentarios anteriores',()=>action(more,msg,()=>load(false)));
        let skip=0;
        async function load(reset){
            if(reset){skip=0;list.replaceChildren();}
            const page=await rows('vcp_comments',{post_id:post.id},skip,21);
            for(const r of page.slice(0,20)){
                const entry=make('div');entry.className='reply';entry.append(make('strong',r.alias),make('p',r.body));
                if(owner===r.owner_id&&!access.ban_reason){const del=button('Borrar',()=>action(del,msg,async()=>{if(await remove('vcp_comments',r.id))await load(true);}));entry.append(del);}
                appendModeration(entry,r,'delete_comment',()=>load(true));
                list.append(entry);
            }
            if(!page.length&&!skip)list.append(make('p','Podés dejar el primer comentario.'));
            skip+=Math.min(20,page.length);more.hidden=page.length<=20;
        }
        box.ontoggle=()=>{if(box.open)load(true).catch(e=>msg.textContent='No se pudieron leer los comentarios. '+e.message);};
        form.onsubmit=e=>{e.preventDefault();action(send,msg,async()=>{
            if(!nickname.value.trim()||!body.value.trim())throw Error('Completá el apodo y el comentario.');
            await save('vcp_comments',{id:crypto.randomUUID(),post_id:post.id,alias:nickname.value.trim(),body:body.value.trim()});
            body.value='';localStorage.setItem('vcp-alias',nickname.value.trim());await load(true);
        });};
        box.append(list,more,form,msg);return box;
    }
    function card(post){
        const article=make('article');article.className='forum-card';
        const p=lugaresVCP.find(x=>x.id===post.place);article.append(link(p?.nombre||'Lugar',locationLink(post.place)));
        const meta=make('p',post.alias+' · '+new Date(post.created_at).toLocaleDateString('es-AR')+(post.stars?' · '+post.stars+'/5 ★':''));
        article.append(meta,make('p',post.body));
        if(post.photo?.startsWith('data:image/jpeg;base64,')){const image=make('img');image.src=post.photo;image.loading='lazy';image.alt='Foto de la visita de '+post.alias;article.append(image);}
        article.append(thread(post));
        if(owner===post.owner_id&&!access.ban_reason){const msg=make('p'),del=button('Borrar mi publicación',()=>action(del,msg,async()=>{if(await remove('vcp_posts',post.id))await loadFeed(true);}));article.append(del,msg);}
        appendModeration(article,post,'delete_post',()=>loadFeed(true));
        return article;
    }
    async function loadFeed(reset){
        const token=++generation;
        if(reset){offset=0;$('feed').replaceChildren();}
        $('next').hidden=true;
        try{const page=await rows('vcp_posts',place?{place:place.id}:{},offset,pageSize+1);
            if(token!==generation)return;
            for(const p of page.slice(0,pageSize))$('feed').append(card(p));
            if(!page.length&&!offset){
                const empty=make('div');empty.className='forum-empty';
                const icon=make('i');icon.className='fa-regular fa-comments';icon.setAttribute('aria-hidden','true');
                empty.append(icon,make('h3',place?'Primera reseña del lugar':'Todavía no hay publicaciones'),make('p','Compartí cómo fue tu visita para ayudar a quienes están planeando la suya.'));
                empty.append(button('Escribir una reseña',()=>{$('alias').focus();}));$('feed').append(empty);
            }
            offset+=Math.min(page.length,pageSize);$('next').hidden=page.length<=pageSize;
        }catch(e){if(token!==generation)return;const msg=make('p','No se pudieron cargar las publicaciones. '+e.message);$('feed').append(msg,button('Reintentar',()=>loadFeed(true)));}
    }
    const picker=$('place-picker'), pickerQuery=$('picker-query'), pickerList=$('picker-list');
    let browseMode=false;
    function renderPicker(){
        const term=normalizar(pickerQuery.value.trim());
        pickerList.replaceChildren();
        if(browseMode&&!term)pickerList.append(link('Toda la comunidad','foro.html'));
        const matches=options.filter(p=>normalizar(p.nombre+' '+(p.direccion||'')).includes(term));
        for(const p of matches){
            const caption=p.nombre+(p.direccion?' · '+p.direccion:'');
            pickerList.append(browseMode?link(caption,locationLink(p.id)):button(caption,()=>{
                $('destination').value=p.id;$('pick-destination').textContent=p.nombre;picker.close();
            }));
        }
        if(!matches.length)pickerList.append(make('p','Sin coincidencias.'));
    }
    function openPicker(browse){
        browseMode=browse;pickerQuery.value='';renderPicker();picker.showModal();pickerQuery.focus();
    }
    $('browse').onclick=()=>openPicker(true);$('pick-destination').onclick=()=>openPicker(false);
    $('picker-close').onclick=()=>picker.close();pickerQuery.oninput=renderPicker;
    const stars=[...document.querySelectorAll('[data-stars]')];
    function setRating(value,animate=false){
        $('stars').value=value||'';
        $('rating-text').textContent=value?value+' de 5 estrellas':'Sin puntaje';
        stars.forEach((star,index)=>{
            const active=index<value;
            star.classList.toggle('lit',active);star.setAttribute('aria-pressed',String(active));
            if(active&&animate)star.animate([{transform:'scale(.85)'},{transform:'scale(1.23)'},{transform:'scale(1)'}],{duration:290,delay:index*30});
        });
    }
    for(const star of stars)star.onclick=()=>setRating(Number($('stars').value)===+star.dataset.stars?0:+star.dataset.stars,!matchMedia('(prefers-reduced-motion: reduce)').matches);
    setRating(0);
    let attachment=null,previewUrl;
    function showAttachment(file){
        if(previewUrl)URL.revokeObjectURL(previewUrl);
        attachment=file||null;
        $('photo-preview').hidden=!attachment;
        if(attachment){previewUrl=URL.createObjectURL(attachment);$('preview-image').src=previewUrl;}
        else{$('preview-image').removeAttribute('src');$('camera').value='';$('photo').value='';previewUrl=null;}
    }
    const cameraDialog=$('camera-dialog'), cameraVideo=$('camera-video');
    $('take-photo').onclick=async()=>{
        if(matchMedia('(pointer: coarse)').matches || !navigator.mediaDevices?.getUserMedia){$('camera').click();return;}
        cameraDialog.showModal();
        $('capture-photo').disabled=true;
        try {
            const stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:'environment'}}});
            if(!cameraDialog.open){stream.getTracks().forEach(track=>track.stop());return;}
            cameraVideo.srcObject=stream;
            await cameraVideo.play();
            $('capture-photo').disabled=false;
        } catch {
            if(cameraDialog.open)cameraDialog.close();
            $('notice').textContent='No se pudo abrir la cámara. Podés elegir una foto en Galería.';
        }
    };
    $('close-camera').onclick=()=>cameraDialog.close();
    cameraDialog.onclose=()=>{
        cameraVideo.srcObject?.getTracks().forEach(track=>track.stop());
        cameraVideo.srcObject=null;
    };
    $('capture-photo').onclick=()=>{
        if(!cameraVideo.videoWidth)return;
        const frame=document.createElement('canvas');
        frame.width=cameraVideo.videoWidth;frame.height=cameraVideo.videoHeight;
        frame.getContext('2d').drawImage(cameraVideo,0,0);
        cameraDialog.close();
        frame.toBlob(blob=>{if(blob)showAttachment(new File([blob],'foto.jpg',{type:'image/jpeg'}));},'image/jpeg',.9);
    };
    $('choose-photo').onclick=()=>$('photo').click();
    for(const id of ['camera','photo'])$(id).onchange=()=>{const file=$(id).files[0];if(file)showAttachment(file);};
    $('remove-photo').onclick=()=>showAttachment(null);
    if(place){document.title=place.nombre+' · Foro VCP';$('headline').textContent=place.nombre;$('location-info').textContent=[place.categoriaLabel,place.direccion].filter(Boolean).join(' · ');
        $('destination').value=place.id;$('forum-destination').hidden=true;
        $('place-links').append(link('Cómo llegar ↗',place.mapsDirUrl));if(place.fuente)$('place-links').append(link('Fuente de la ficha ↗',place.fuente));if(place.fotoFuente)$('place-links').append(link('Fuente de la imagen ↗',place.fotoFuente));if(place.point)$('place-links').append(link('Ubicar en el WO','index.html?local='+encodeURIComponent(place.id)+'#mapa-3d'));
    }else if(placeId){$('location-info').textContent='Lugar desconocido. Estás viendo la comunidad general.';}
    const hero=document.querySelector('.forum-hero');
    const cover=place?.imagen || (!place?'img/costanera.jpg':null);
    if(cover)hero.style.setProperty('--forum-cover','url("'+cover+'")');
    $('mode').textContent=live?'Tus publicaciones y fotos son públicas.':'Vista de prueba en este navegador. Tus aportes se guardan en este dispositivo.';
    $('alias').value=localStorage.getItem('vcp-alias')||'';
    $('publish').onsubmit=e=>{e.preventDefault();const btn=e.target.querySelector('button');action(btn,$('notice'),async()=>{
        if(live)await identity();
        if(!$('alias').value.trim()||!$('story').value.trim())throw Error('Completá tu apodo y experiencia.');
        if(!$('destination').value)throw Error('Elegí el lugar de tu publicación.');
        const data={id:crypto.randomUUID(),place:$('destination').value,alias:$('alias').value.trim(),body:$('story').value.trim(),stars:Number($('stars').value)||null,photo:await compress(attachment)};
        await save('vcp_posts',data);localStorage.setItem('vcp-alias',data.alias);$('story').value='';showAttachment(null);setRating(0);$('notice').textContent=live?'Publicado en la comunidad.':'Guardado en la vista de prueba.';await loadFeed(true);
    });};
    $('next').onclick=()=>loadFeed(false);
    const accountDialog=$('account-dialog'), moderationDialog=$('moderation-dialog'), reasonDialog=$('reason-dialog');
    for(const dialog of [accountDialog,moderationDialog,reasonDialog]){
        dialog.querySelector('[data-close]').onclick=()=>dialog.close();
    }
    function openAccount(){if(!accountDialog.open)accountDialog.showModal();}
    $('account-toggle').onclick=openAccount;$('account-cta').onclick=openAccount;

    const googleSignIn=$('google-sign-in');
    const authRedirect=new URL(location.pathname,location.origin).href;
    googleSignIn.onclick=()=>action(googleSignIn,$('account-notice'),async()=>{
        const {error}=await client.auth.signInWithOAuth({
            provider:'google',
            options:{redirectTo:authRedirect}
        });
        if(error)throw error;
    });

    async function showGoogleIfEnabled(){
        try{
            const response=await fetch(cfg.url.replace(/\/$/,'')+'/auth/v1/settings',{
                headers:{apikey:cfg.publicKey},
                cache:'no-store'
            });
            if(!response.ok)return;
            const settings=await response.json();
            googleSignIn.hidden=settings.external?.google!==true;
        }catch{
            // El acceso por correo sigue disponible si el proveedor no se puede consultar.
        }
    }

    let registering=false;
    function authMode(create){
        registering=create;
        $('tab-login').setAttribute('aria-pressed',String(!create));
        $('tab-register').setAttribute('aria-pressed',String(create));
        $('login-password').autocomplete=create?'new-password':'current-password';
        $('login-password').minLength=create?8:0;
        $('account-submit').textContent=create?'Crear mi cuenta':'Ingresar';
        $('account-notice').textContent='';
    }
    $('tab-login').onclick=()=>authMode(false);$('tab-register').onclick=()=>authMode(true);
    $('account-form').onsubmit=e=>{
        e.preventDefault();
        action($('account-submit'),$('account-notice'),async()=>{
            const credentials={email:$('login-email').value.trim(),password:$('login-password').value};
            const result=registering
                ? await client.auth.signUp({...credentials,options:{emailRedirectTo:authRedirect}})
                : await client.auth.signInWithPassword(credentials);
            if(result.error)throw result.error;
            $('login-password').value='';
            if(result.data.session){accountDialog.close();}
            else $('account-notice').textContent='Revisá tu correo y abrí el enlace de confirmación.';
        });
    };
    $('sign-out').onclick=()=>action($('sign-out'),$('account-notice'),async()=>{
        const {error}=await client.auth.signOut();
        if(error)throw error;
        accountDialog.close();
    });
    let sessionVersion=0;
    async function updateSession(user){
        const version=++sessionVersion;
        let permissions={admin:false,registered:false,ban_reason:null};
        if(user&&!user.is_anonymous){
            const {data,error}=await client.rpc('vcp_forum_access');
            if(version!==sessionVersion)return;
            if(error)$('notice').textContent='No se pudieron comprobar los permisos. '+error.message;
            else permissions=data;
        }
        if(version!==sessionVersion)return;
        sessionUser=user&&!user.is_anonymous?user:null;
        owner=sessionUser?.id||null;
        access=permissions;
        $('account-signed').hidden=!sessionUser;
        $('account-guest').hidden=Boolean(sessionUser);
        $('account-email').textContent=sessionUser?.email||'';
        $('account-cta').hidden=Boolean(sessionUser);
        $('open-moderation').hidden=!access.admin;
        if(!access.admin&&moderationDialog.open)moderationDialog.close();
        $('account-status-text').textContent=access.ban_reason
            ? 'Cuenta bloqueada para participar. Motivo: '+access.ban_reason
            : access.registered ? 'Sesión iniciada'+(access.admin?' · Administración':'')
            : 'Ingresá o creá una cuenta para publicar y comentar.';
        await loadFeed(true);
    }

    let pendingModeration=null;
    function requestModeration(operation,target,headline,done){
        pendingModeration={operation,target,done};
        $('reason-heading').textContent=headline;
        $('reason-text').value='';
        $('reason-notice').textContent='';
        reasonDialog.showModal();
    }
    function appendModeration(parent,entry,operation,done){
        if(!access.admin)return;
        const bar=make('div');bar.className='moderation-actions';
        bar.append(
            button('Retirar contenido',()=>requestModeration(operation,entry.id,'Retirar por incumplimiento',done)),
            button('Bloquear autor',()=>requestModeration('ban',entry.owner_id,'Bloquear cuenta de '+entry.alias,done))
        );
        parent.append(bar);
    }
    $('reason-form').onsubmit=e=>{
        e.preventDefault();
        action($('reason-submit'),$('reason-notice'),async()=>{
            const {operation,target,done}=pendingModeration;
            const reason=$('reason-text').value.trim();
            if(!reason)throw Error('Escribí un motivo para dejar registro.');
            const {error}=await client.rpc('vcp_forum_moderate',{operation,target,reason});
            if(error)throw error;
            reasonDialog.close();
            await done();
        });
    };
    let accountOffset=0;
    async function loadAccounts(reset){
        if(reset){accountOffset=0;$('admin-accounts').replaceChildren();}
        $('admin-next').hidden=true;
        const {data,error}=await client.rpc('vcp_forum_accounts',{search:$('admin-query').value.trim(),page_offset:accountOffset});
        if(error)throw error;
        if(!data.length&&reset)$('admin-accounts').append(make('p','Sin cuentas para mostrar.'));
        for(const entry of data.slice(0,25)){
            const line=make('div');line.className='admin-account';
            line.append(make('strong',entry.email),make('p',entry.ban_reason?'Bloqueada · '+entry.ban_reason:'Activa'));
            if(entry.user_id!==owner){
                const label=entry.ban_reason?'Desbloquear':'Bloquear';
                line.append(button(label,()=>requestModeration(entry.ban_reason?'unban':'ban',entry.user_id,label+' cuenta',()=>loadAccounts(true))));
            }
            $('admin-accounts').append(line);
        }
        accountOffset+=Math.min(25,data.length);
        $('admin-next').hidden=data.length<26;
    }
    $('open-moderation').onclick=()=>{
        moderationDialog.showModal();action($('open-moderation'),$('moderation-notice'),()=>loadAccounts(true));
    };
    $('account-search').onsubmit=e=>{e.preventDefault();action(e.submitter,$('moderation-notice'),()=>loadAccounts(true));};
    $('admin-next').onclick=()=>action($('admin-next'),$('moderation-notice'),()=>loadAccounts(false));

    async function init(){
        if(!live){owner=localStorage.getItem('vcp-preview-owner');await loadFeed(true);return;}
        try{
            client=window.supabase.createClient(cfg.url,cfg.publicKey);
            $('account-toggle').hidden=false;
            $('forum-account-status').hidden=false;
            void showGoogleIfEnabled();
            client.auth.onAuthStateChange((event,session)=>{
                if(event!=='TOKEN_REFRESHED')setTimeout(()=>updateSession(session?.user),0);
            });
        }catch(e){$('notice').textContent='Revisá la configuración. '+e.message;await loadFeed(true);}
    }
    init();
})();
