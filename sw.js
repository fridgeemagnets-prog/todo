/* Action_Item: 늘 새 파일을 먼저 받고, 연결이 없거나 4초 넘게 느리면 마지막으로 받은 화면을 엽니다 */
const C='action-item-v1';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
  if(u.hostname==='www.gstatic.com'&&u.pathname.startsWith('/firebasejs/')){
    e.respondWith(caches.match(r).then(h=>h||fetch(r).then(x=>{if(x.ok){const k=x.clone();caches.open(C).then(c=>c.put(r,k))}return x})));return}
  if(u.origin!==location.origin||!u.pathname.startsWith(new URL(self.registration.scope).pathname))return;
  const key=u.origin+u.pathname;const nav=r.mode==='navigate';
  e.respondWith((async()=>{
    const net=fetch(r).then(x=>{if(x.ok){const k=x.clone();caches.open(C).then(c=>c.put(key,k))}return x});net.catch(()=>{});
    const old=await caches.match(key);if(!old)return net;
    try{return nav?await Promise.race([net,new Promise((_,no)=>setTimeout(no,4000))]):await net}catch(x){return old}
  })());
});
