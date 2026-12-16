const version="fzz-ed76c6b76b7a9945",assets=["app.webmanifest", "art/apple.png", "art/back.png", "art/banana.png", "art/bao.png", "art/bbq.png", "art/berry.png", "art/bibim.png", "art/bottom.png", "art/bowl.png", "art/bread.png", "art/burger.png", "art/cake.png", "art/chicken.png", "art/coffee.png", "art/confetti.png", "art/crab.png", "art/croissant.png", "art/die.png", "art/donut.png", "art/dumpling.png", "art/edit.png", "art/egg.png", "art/fish.png", "art/fries.png", "art/grape.png", "art/greens.png", "art/history.png", "art/ice.png", "art/inside2.png", "art/inside3.png", "art/inside4.png", "art/inside5.png", "art/inside6.png", "art/inside7.png", "art/inside8.png", "art/juice.png", "art/kiwi.png", "art/melon.png", "art/noodle.png", "art/onigiri.png", "art/orange.png", "art/pepper.png", "art/pin.png", "art/pizza.png", "art/plus.png", "art/porridge.png", "art/pot.png", "art/potato.png", "art/ramen.png", "art/rays.png", "art/reload.png", "art/rice.png", "art/rim.png", "art/salad.png", "art/share.png", "art/shine.png", "art/shrimp.png", "art/sketchegg.png", "art/sketchpizza.png", "art/sketchramen.png", "art/sketchtea.png", "art/soup.png", "art/star.png", "art/steamer.png", "art/sushi.png", "art/tea.png", "art/tick.png", "art/title.png", "art/trash.png", "art/wrap.png", "art/x.png", "base.css", "game.js", "icon-192.png", "icon-512.png", "index.html", "menu.html", "poster.js", "web.css", "web.js"] 
self.addEventListener('install',e=>e.waitUntil((async()=>{
  const cache=await caches.open(version)
  for(let start=0;start<assets.length;start+=8){
    await cache.addAll(assets.slice(start,start+8).map(path=>new Request(path,{cache:'reload'})))
  }
  await self.skipWaiting()
})()))
self.addEventListener('activate',e=>e.waitUntil((async()=>{
  for(const key of await caches.keys())if(key.startsWith('fzz-') && key!==version)await caches.delete(key)
  await self.clients.claim()
})()))
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET' || !e.request.url.startsWith(self.registration.scope))return
  const path=new URL(e.request.url).pathname.slice(new URL(self.registration.scope).pathname.length)||'index.html'
  if(assets.includes(path))e.respondWith((async()=>{
    const cache=await caches.open(version)
    return (await cache.match(path))||fetch(e.request)
  })())
})
