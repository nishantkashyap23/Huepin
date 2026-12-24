// Keep only the self-contained app shell. Never cache user photos or camera frames.
const root=self.registration.scope
const home=new URL('index.html',root).href
const cacheName='huepin-shell-v1.9.2:'+root
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const response=await fetch(home,{cache:'reload'})
 if(!response.ok||!response.headers.get('content-type')?.includes('text/html'))throw Error('Missing app')
 const cache=await caches.open(cacheName)
 await cache.put(home,response)
 await self.skipWaiting()
})()))
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 const keys=await caches.keys()
 for(const key of keys){
  if(key!==cacheName&&/^huepin-shell-v[0-9]+(?:[.][0-9]+)*:/.test(key)&&key.slice(key.indexOf(':')+1)===root){
   await caches.delete(key)
  }
 }
 await self.clients.claim()
})()))
self.addEventListener('fetch',event=>{
 const req=event.request,url=new URL(req.url)
 url.search='';url.hash=''
 if(req.mode!=='navigate'||req.method!=='GET'||![root,home].includes(url.href))return
 // Prefer an online update. Use the local copy when disconnected.
 const online=fetch(req,{cache:'no-cache'})
 const saved=online.then(async response=>{
  if(response.ok&&response.headers.get('content-type')?.includes('text/html')){
   const copy=response.clone()
   await (await caches.open(cacheName)).put(home,copy)
  }
 }).catch(()=>{})
 event.waitUntil(saved)
 event.respondWith(online.catch(async()=>{
  const cached=await (await caches.open(cacheName)).match(home)
  return cached||new Response('Reconnect to open Huepin again.',{status:503})
 }))
})
