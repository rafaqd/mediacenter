'use strict';
// Separate cache: never touches the media database or copies video files.
const TitleLogos=(()=>{
 const memory=new Map(),pending=new Map(),retry=new Map();
 const CACHE='mc-title-logos-v1';
 const queue=[];let active=0;
 function scheduled(task){return new Promise((resolve,reject)=>{queue.push({task,resolve,reject});drain()})}
 function drain(){while(active<3&&queue.length){const j=queue.shift();active++;Promise.resolve().then(j.task).then(j.resolve,j.reject).finally(()=>{active--;drain()})}}
 const keyURL=key=>new URL('./.title-logo-cache/'+encodeURIComponent(key),location.href).href;
 async function load(key){if(memory.has(key))return memory.get(key);if(pending.has(key))return pending.get(key);if(Date.now()<(retry.get(key)||0))return null;
 const job=(async()=>{let cache;try{cache=await caches.open(CACHE);const response=await cache.match(keyURL(key));if(response){const data=await response.json();if(data.logo||Date.now()-data.saved<30*86400000){memory.set(key,data.logo||'');return data.logo||'';}}}catch{}
 if(!navigator.onLine||!TMDB.token())return null;
 try{const [type,id]=key.split(':');const logo=await scheduled(()=>TMDB.logo(type,Number(id)));memory.set(key,logo);try{await cache?.put(keyURL(key),new Response(JSON.stringify({logo,saved:Date.now()}),{headers:{'Content-Type':'application/json'}}));}catch{}return logo;}catch{retry.set(key,Date.now()+60000);return null;}})();pending.set(key,job);try{return await job}finally{pending.delete(key)}}
 const hydrating=new WeakSet();
 function hydrate(root){if(!root)return;for(const el of root.querySelectorAll('[data-title-key]')){if(hydrating.has(el)||el.querySelector('img'))continue;hydrating.add(el);load(el.dataset.titleKey).then(logo=>{if(!logo||!el.isConnected){hydrating.delete(el);return}const img=new Image();img.className='official-title';img.alt=el.textContent.trim();img.onload=()=>{if(el.isConnected&&!el.querySelector('img')){el.append(img);el.classList.add('has-logo')}hydrating.delete(el)};img.onerror=()=>hydrating.delete(el);img.src=logo;}).catch(()=>hydrating.delete(el));}}
 window.addEventListener('online',()=>hydrate(document));return {hydrate};
})();
