const assets=['/model','/mp.js','/mp.wasm','/vision.mjs','/three.js'].map(path=>new URL(path.slice(1),self.registration.scope).pathname)
self.onfetch=e=>{
 if(e.request.method==='GET'&&assets.includes(new URL(e.request.url).pathname)){
 e.respondWith(caches.open('repup-pages-v1').then(async c=>{
 const hit=await c.match(e.request)
 if(hit)return hit
 const res=await fetch(e.request)
 if(res.ok&&!res.redirected)await c.put(e.request,res.clone())
 return res
 }))
 }
}
