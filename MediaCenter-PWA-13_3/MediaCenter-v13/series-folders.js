'use strict';
// Pure folder-layout parser. Paths are relative to the selected series root.
const SeriesFolders=(()=>{
 const natural=(a,b)=>a.localeCompare(b,undefined,{numeric:true,sensitivity:'base'});
 const seasonNumber=s=>{const m=s.trim().match(/^(?:(?:temporada|season|temp|t|s)\s*[-_. ]*)?(\d{1,3})$/i);return m?Number(m[1]):/^(especiales|specials)$/i.test(s.trim())?0:null;};
 function episodeNumber(name){const base=name.replace(/\.[^.]+$/,'');const explicit=base.match(/(?:^|[^a-z0-9])(?:s\d{1,3}[ ._-]*e|\d{1,3}x|(?:episodio|episode|cap[ií]tulo|cap|ep|e)[ ._-]*)(\d{1,4})(?!\d)/i);if(explicit)return +explicit[1]||null;const leading=base.match(/^(\d{1,4})(?:$|[ ._-])/);return leading&&+leading[1]>0?+leading[1]:null;}
 function organize(entries){
  const groups=new Map(), result=[];let skipped=0;
  for(const entry of entries){const parts=String(entry.path||'').split('/').filter(Boolean);if(parts.length<3){skipped++;continue;}const season=seasonNumber(parts[1]);if(season===null){skipped++;continue;}const name=parts[0].trim();if(!name){skipped++;continue;}const key=JSON.stringify([name,season]);if(!groups.has(key))groups.set(key,[]);groups.get(key).push({...entry,series:{name,season,episode:episodeNumber(parts.at(-1))}});}
  for(const group of groups.values()){
   group.sort((a,b)=>natural(a.path,b.path));const used=new Set();for(const x of group){const n=x.series.episode;if(n!==null&&!used.has(n))used.add(n);else x.series.episode=null;}
   let n=1;for(const x of group){if(x.series.episode===null){while(used.has(n))n++;x.series.episode=n;used.add(n++);}result.push(x);}
  }
  return {entries:result.sort((a,b)=>natural(a.series.name,b.series.name)||a.series.season-b.series.season||a.series.episode-b.series.episode),skipped};
 }
 return {organize,seasonNumber,episodeNumber};
})();
if(typeof module!=='undefined')module.exports=SeriesFolders;
