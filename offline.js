// Only in the version for a link. It keeps the whole game on the phone, so the game opens without internet, also from the Home Screen.
// The build puts a mark of the content into the name below. With a new mark the browser fetches the new version, and it shows at the next start.
const box='panda-xiangqi-b3436ff282', files=['./','coach.png','valley.jpg','app.webmanifest','icon-180.png','icon-512.png'];
self.addEventListener('install',event=>event.waitUntil(caches.open(box).then(store=>store.addAll(files.map(file=>new Request(file,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(names=>Promise.all(names.filter(name=>name.startsWith('panda-xiangqi-') && name!==box).map(name=>caches.delete(name)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{
  if(event.request.method!=='GET' || !event.request.url.startsWith(self.registration.scope)) return;
  event.respondWith(caches.open(box).then(store=>store.match(event.request.mode==='navigate'?'./':event.request,{ignoreSearch:true})).then(kept=>kept || fetch(event.request)));
});
