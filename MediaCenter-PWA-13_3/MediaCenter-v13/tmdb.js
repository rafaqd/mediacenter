'use strict';
const TMDB=(()=>{
 const KEY='mc-tmdb-token',ttl=180*86400000;
 const token=()=>localStorage.getItem(KEY)||'';
 async function request(path,params={},credential=token()){
  if(!credential)throw Error('Configura tu token de lectura en Configuración.');
  const url=new URL('https://api.themoviedb.org/3/'+path);url.search=new URLSearchParams({language:'es-ES',...params});
  const r=await fetch(url,{headers:{Authorization:'Bearer '+credential,Accept:'application/json'},cache:'no-store',signal:AbortSignal.timeout(20000)});
  if(!r.ok)throw Error(r.status===401?'Token no válido.':r.status===429?'Límite de consultas. Intenta más tarde.':'TMDB respondió '+r.status);return r.json();
 }
 const imageURL=(path,size='w500')=>typeof path==='string'&&/^\/[a-zA-Z0-9_.-]+$/.test(path)?'https://image.tmdb.org/t/p/'+size+path:'';
 async function image(path,size){const url=imageURL(path,size);if(!url)return '';const r=await fetch(url,{signal:AbortSignal.timeout(20000)});if(!r.ok)throw Error('No se pudo descargar la imagen.');const b=await r.blob();if(!b.type.startsWith('image/'))throw Error('Imagen inválida.');return new Promise((ok,no)=>{const f=new FileReader();f.onload=()=>ok(f.result);f.onerror=no;f.readAsDataURL(b)})}
 function clean(name){return name.replace(/\.[a-z0-9]{2,5}$/i,'').replace(/[._]/g,' ').replace(/\bS\d{1,2}E\d{1,3}.*$/i,'').replace(/\b(?:2160p|1080p|720p|480p|4k|BluRay|WEB[- ]?DL|HDRip|x26[45]|HEVC)\b.*$/i,'').replace(/\s*\(?\b(?:19|20)\d{2}\b\)?\s*$/,'').trim()}
 async function search(q,type,year=''){const result=await request('search/'+type,{query:q,include_adult:'false',...(year?(type==='tv'?{first_air_date_year:year}:{primary_release_year:year}):{})});return (result.results||[]).slice(0,15)}
 async function details(type,id){if(!['movie','tv'].includes(type)||!Number.isInteger(+id)||+id<1)throw Error('Selección inválida');const d=await request(type+'/'+id,{append_to_response:'credits'});const [poster,backdrop]=await Promise.all([image(d.poster_path,'w500').catch(()=>''),image(d.backdrop_path,'w1280').catch(()=>'')]);return {id:d.id,type,title:d.title||d.name||'',year:(d.release_date||d.first_air_date||'').slice(0,4),overview:d.overview||'',genres:(d.genres||[]).map(g=>g.name),rating:d.vote_count?d.vote_average:null,cast:(d.credits?.cast||[]).slice(0,8).map(c=>c.name),poster,backdrop,savedAt:Date.now()}}
 async function logo(type,id){if(!['tv','movie'].includes(type)||!Number.isInteger(id)||id<1)return '';const d=await request(type+'/'+id+'/images',{language:'',include_image_language:'es,en,null'});const logos=(d.logos||[]).filter(x=>x.file_path&&x.width>=100);const rank=x=>x.iso_639_1==='es'?0:x.iso_639_1==='en'?1:x.iso_639_1==null?2:3;logos.sort((a,b)=>rank(a)-rank(b)||(b.vote_average||0)-(a.vote_average||0)||(b.width||0)-(a.width||0));return logos.length?await image(logos[0].file_path,'w500'):'';}
 async function season(id,n){const d=await request('tv/'+id+'/season/'+n);return d.episodes||[]}
 return {logo,season,image,token,save:v=>localStorage.setItem(KEY,v),clear:()=>localStorage.removeItem(KEY),test:v=>request('configuration',{},v),search,details,clean,imageURL,valid:m=>!!m&&Date.now()-m.savedAt<ttl};
})();
