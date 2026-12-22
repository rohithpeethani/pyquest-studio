const CACHE='pyquest-studio-mobile-v2';
const ASSETS=[
 './index.html','./style.css','./polish.css','./studio.css','./mobile.css',
 './courses.js','./app.js','./walkthrough.js','./voice.js','./notes.js',
 './challenges.js','./upgrades.js','./accounts.js','./pointer.js','./roaming.js',
 './wordlight.js','./studio.js','./review.js','./mobile.js','./install.js',
 './manifest.webmanifest','./icon.svg','./icon-192.png','./icon-512.png','./icon-maskable.png','./apple-touch-icon.png'
];
const assetUrls=new Set(ASSETS.map(path=>new URL(path,self.location.href).href));
self.addEventListener('install',event=>{
 event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(ASSETS)));
});
self.addEventListener('activate',event=>{
 event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key.startsWith('pyquest-studio-mobile-')&&key!==CACHE).map(key=>caches.delete(key)))).then(()=>self.clients.claim()));
});
self.addEventListener('fetch',event=>{
 const request=event.request;
 if(request.method!=='GET')return;
 const url=new URL(request.url);
 if(url.origin!==self.location.origin)return;
 const navigation=request.mode==='navigate'&&url.pathname.startsWith(new URL('./',self.location.href).pathname);
 if(!navigation&&!assetUrls.has(url.href))return;
 event.respondWith((async()=>{
  const cache=await caches.open(CACHE);
  const cacheKey=navigation?new URL('./index.html',self.location.href).href:request;
  try{
   const response=await fetch(request);
   if(response.ok)await cache.put(cacheKey,response.clone());
   return response;
  }catch{
   return await cache.match(cacheKey)||Response.error();
  }
 })());
});
