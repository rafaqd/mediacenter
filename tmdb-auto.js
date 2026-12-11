'use strict';
// Conservative exact-title matching; do not guess between remakes.
const TMDBAuto=(()=>{
 const norm=s=>String(s||'').normalize('NFKD').replace(/\p{M}/gu,'').toLowerCase().replace(/[^\p{L}\p{N}]+/gu,' ').trim();
 function query(name){let title=String(name||'').replace(/[._]/g,' ').trim(),year='';const m=title.match(/^(.+?)\s+[\[(]?((?:19|20)\d{2})[\])]?$/);if(m&&m[1].trim()){title=m[1].trim();year=m[2];}return {title,year};}
 function match(name,results){const {title,year}=query(name),key=norm(title);if(!key)return null;const hits=new Map();for(const r of results||[]){if(!r.id||!([r.name,r.original_name].some(n=>norm(n)===key))||(year&&String(r.first_air_date||'').slice(0,4)!==year))continue;hits.set(r.id,r);}return hits.size===1?[...hits.values()][0]:null;}
 async function identify(name,episodes,api,existing){const q=query(name);let data=existing;if(!data){if(!q.title)return null;const result=await api.search(q.title,'tv',q.year);const r=match(name,result);if(!r)return null;data=await api.details('tv',r.id);}const seasons=new Map();for(const ep of episodes){if(ep.season!==null&&ep.season!==undefined&&!seasons.has(ep.season)){try{seasons.set(ep.season,await api.season(data.id,ep.season));}catch{seasons.set(ep.season,null);}}}const resolved=[];for(const ep of episodes){const e=seasons.get(ep.season)?.find(e=>e.episode_number===ep.episode);let episodeStill='';if(e?.still_path&&api.image)try{episodeStill=await api.image(e.still_path,'w300')}catch{}resolved.push({...ep,episodeTitle:e?.name||'',episodeStill,seasonFailed:seasons.get(ep.season)===null});}return {data,episodes:resolved};}
 function movieQuery(filename){
  let name=String(filename||'').replace(/\.(mp4|mkv|webm|avi|mov|m4v|wmv|mpeg|mpg|3gp|ts)$/i,'').replace(/[._]/g,' ').trim();
  name=name.replace(/\s*\[([^\]]*\b(?:2160p|1080p|720p|480p|4k|bluray|web[- ]?dl|x26[45]|hevc|hdr|dvdrip|brrip)\b[^\]]*)\]\s*$/i,'');
  name=name.replace(/\s+\[?\b(?:2160p|1080p|720p|480p|4k|blu[- ]?ray|web[- ]?(?:dl|rip)|hdrip|dvdrip|brrip|x26[45]|hevc|h26[45]|remux)\b.*$/i,'').trim().replace(/[-\s]+$/,'');
  return query(name);
 }
 function movieMatch(filename,results){const {title,year}=movieQuery(filename),key=norm(title),hits=new Map();if(!key)return null;for(const r of results||[]){if(!r.id||![r.title,r.original_title].some(n=>norm(n)===key)||(year&&String(r.release_date||'').slice(0,4)!==year))continue;hits.set(r.id,r);}return hits.size===1?[...hits.values()][0]:null;}
 async function identifyMovie(filename,api){const {title,year}=movieQuery(filename);if(!title)return null;const results=await api.search(title,'movie',year);const found=movieMatch(filename,results);return found?await api.details('movie',found.id):null;}
 return {norm,query,match,identify,movieQuery,movieMatch,identifyMovie};
})();
if(typeof module!=='undefined')module.exports=TMDBAuto;
