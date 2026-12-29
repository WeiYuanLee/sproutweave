"use strict";
/* Pure ecology model: four-neighbour adjacency, no hidden multipliers, no random simulation.
   Run only after board changes or when previewing a placement. */
function canRemove(id){return !!MISSIONS[id]?.removal}
function missionLimit(id){return MISSIONS[id].limit}
function missionSeed(id){const types={T:"tree",L:"lake",H:"house",F:"flower",R:"rock",".":null};return MISSIONS[id].seed.map(row=>[...row].map(c=>types[c]))}
function nextMission(id){const i=LEVEL_IDS.indexOf(id);return i>=0?LEVEL_IDS[i+1]||null:null}
// Terrain is immutable level metadata, never a buildable tile or an ecological lake.
function terrainAt(id,x,y){return MISSIONS[id]?.land?.[y]?.[x]||"."}
function levelBoardValid(id,b){
 const seed=missionSeed(id);
 return b.every((row,y)=>row.every((v,x)=>{const land=terrainAt(id,x,y);return land==="P"?v===seed[y][x]:land==="."||v===null}));
}
function weatherAt(id,turn=0){
 const schedule=MISSIONS[id]?.weather;if(!schedule)return null;
 return schedule.reduce((phase,[at,next])=>at<=turn?next:phase,"clear");
}
function cleanEventHistory(value,n=6){
 const source=value&&typeof value==="object"?value:{};
 const sites=a=>Array.isArray(a)?[...new Set(a.filter(k=>typeof k==="string"&&/^[0-7],[0-7]$/.test(k)&&k.split(",").every(x=>Number(x)<n)))].slice(0,n*n):[];
 return {duck:sites(source.duck),deer:sites(source.deer),growth:growthHistory(source.growth),droughtRecord:Number.isInteger(source.droughtRecord)?Math.max(0,Math.min(n*n,source.droughtRecord)):0};
}
function eventCarry(ec){return cleanEventHistory({duck:ec?.nursery.duck,deer:ec?.nursery.deer,growth:ec?.growthTicks,droughtRecord:ec?.metrics.droughtRecord})}
function ecoAnalyze(b,n=b.length,id=null,turn=0,history=null){
 const weather=weatherAt(id,turn),past=cleanEventHistory(history,n),dry=new Set(),flooded=new Set(),rainShelter=new Set(),ducklings=new Set(),fawns=new Set(),nursery={duck:[],deer:[]};
 const cells=[],quiet=new Set(),clean=new Set(),pressure=new Set(),pollinators=new Set(),shoreFlowers=new Set(),greenHomes=new Set(),deerSites=new Set(),duckSites=new Set(),foxSites=new Set();
 const at=(x,y)=>b[y]?.[x]??null, k=(x,y)=>x+","+y;
 const adj=(x,y)=>[[x-1,y],[x+1,y],[x,y-1],[x,y+1]].filter(([a,c])=>a>=0&&c>=0&&a<n&&c<n);
 const near=(x,y,fn)=>adj(x,y).some(([a,c])=>fn(at(a,c),k(a,c)));
 for(let y=0;y<n;y++)for(let x=0;x<n;x++){
  const v=at(x,y),spot=k(x,y);if(!v)continue;
  cells.push([x,y,v,spot]);
  if(v==="tree"||v==="lake"){
   if(near(x,y,v=>v==="house")&&!(MISSIONS[id]?.special&&near(x,y,v=>v==="reserve")))pressure.add(spot);
   else (v==="tree"?quiet:clean).add(spot);
  }
 }
 // A dry spell removes water availability but preserves the built lake and its tile.
 if(weather==="drought"){
  for(const spot of clean){const [x,y]=spot.split(",").map(Number);
   if(!near(x,y,(_,a)=>quiet.has(a)||clean.has(a)))dry.add(spot);
  }
  for(const spot of dry)clean.delete(spot);
 }
 if(weather==="rain")for(const [x,y,v,spot] of cells)if(v==="flower"){
  const adjacent=adj(x,y),water=adjacent.filter(([a,b])=>clean.has(k(a,b))).length;
  const shelter=near(x,y,(v,a)=>quiet.has(a)||v==="rock");
  if(water>=2&&!shelter)flooded.add(spot);
  if(water>0&&shelter)rainShelter.add(spot);
 }
 function groups(set){
  const seen=new Set(),out=[];
  for(const id of set){if(seen.has(id))continue;const r=[id.split(",").map(Number)];seen.add(id);
   for(let i=0;i<r.length;i++)for(const [x,y] of adj(...r[i])){const a=k(x,y);if(set.has(a)&&!seen.has(a)){seen.add(a);r.push([x,y])}}
   out.push(r);
  }return out;
 }
 const forestRegions=groups(quiet),lakeRegions=groups(clean),habitatForest=new Set(forestRegions.filter(r=>r.length>=3).flat().map(([x,y])=>k(x,y)));
 const largest=rs=>rs.reduce((m,r)=>Math.max(m,r.length),0);
 for(const [x,y,v,id] of cells){
  if(v==="flower"&&!flooded.has(id)){
   if(near(x,y,(_,a)=>quiet.has(a)))pollinators.add(id);
   if(near(x,y,(_,a)=>clean.has(a)))shoreFlowers.add(id);
  }
  if(v==="lake"&&clean.has(id)){
   if(near(x,y,(_,a)=>habitatForest.has(a)))deerSites.add(id);
   if(near(x,y,(v,a)=>v==="flower"&&!flooded.has(a)||quiet.has(a)))duckSites.add(id);
  }
  if(v==="rock"&&near(x,y,(_,a)=>habitatForest.has(a)))foxSites.add(id);
  if(v==="house"&&near(x,y,v=>v==="tree")&&near(x,y,(v,a)=>v==="flower"&&!flooded.has(a))&&!near(x,y,v=>v==="lake"))greenHomes.add(id);
 }
 const special=specialEcology(b,n,id,quiet,clean,pressure,pollinators,duckSites,flooded);
 // A region evolves only while its actual ecological conditions hold.
 const ancient=new Set(),lotus=new Set(),rareDeer=new Set(),rareDuck=new Set();
 function borderSites(region,sites){return new Set(region.flatMap(([x,y])=>adj(x,y).map(([a,b])=>k(a,b))).filter(id=>sites.has(id)))}
 for(const region of forestRegions){
  const water=borderSites(region,clean),anchor=k(...region[0]);
  if(region.length>=6&&water.size>=1)ancient.add(anchor);
  if(region.length>=6&&water.size>=2)rareDeer.add(anchor);
 }
 for(const region of lakeRegions){
  const flowers=borderSites(region,shoreFlowers),anchor=k(...region[0]);
  if(region.length>=4&&flowers.size>=2)lotus.add(anchor);
  if(region.length>=5&&flowers.size>=3)rareDuck.add(anchor);
 }
 // Each numbered corridor links a specific pair of protected trees, not just any group.
 // A connected route is the shortest orthogonal path across currently quiet trees.
 // Migration additionally needs a clean drinking site bordering the same forest.
 const routes=[];
 for(const [source,dest] of MISSIONS[id]?.corridors||[]){
  const queue=quiet.has(source)?[source]:[],parent=new Map(queue.map(k=>[k,null]));
  for(let i=0;i<queue.length&&!parent.has(dest);i++){
   const p=queue[i];for(const [x,y] of adj(...p.split(",").map(Number))){const q=k(x,y);if((quiet.has(q)||special.bridgeLinks.has(q))&&!parent.has(q)){parent.set(q,p);queue.push(q)}}
  }
  const path=[];
  if(parent.has(dest))for(let p=dest;p!==null;p=parent.get(p))path.unshift(p);
  const forest=path.length?forestRegions.find(r=>r.some(([x,y])=>k(x,y)===source)):null;
  const drink=!!forest&&forest.length>=3&&borderSites(forest,clean).size>0;
  routes.push({source,dest,path,migration:drink});
 }
 // Breeding is earned by maintaining the same suitable site for two committed
 // breeding turns. Preview uses the same immutable previous-turn history.
 if(weather==="breeding"){
  for(const spot of clean){
   const [x,y]=spot.split(",").map(Number);
   const cover=adj(x,y).filter(([a,b])=>quiet.has(k(a,b))||at(a,b)==="flower"&&!flooded.has(k(a,b)));
   if(cover.length>=2&&cover.some(([a,b])=>at(a,b)==="flower"))nursery.duck.push(spot);
  }
  const waterSites=new Set();
  for(const region of forestRegions)if(region.length>=3){
   const water=borderSites(region,clean);if(water.size>=2)for(const spot of water)waterSites.add(spot);
  }
  nursery.deer=[...waterSites];
  for(const spot of nursery.duck)if(past.duck.includes(spot))ducklings.add(spot);
  for(const spot of nursery.deer)if(past.deer.includes(spot))fawns.add(spot);
 }
 const droughtReady=weather==="drought"?clean.size:0;
 const metrics={droughtReady,rainShelter:rainShelter.size,ducklings:ducklings.size,fawns:fawns.size,droughtRecord:Math.max(past.droughtRecord,droughtReady),corridor:routes.filter(r=>r.path.length>0).length,migration:routes.filter(r=>r.migration).length,ancient:ancient.size,lotus:lotus.size,rareDeer:rareDeer.size,rareDuck:rareDuck.size,forest:largest(forestRegions),water:largest(lakeRegions),deer:deerSites.size,duck:duckSites.size,fox:foxSites.size,shore:shoreFlowers.size,pollinator:pollinators.size,homes:greenHomes.size,pressure:pressure.size};
 if(MISSIONS[id]?.special)for(const [k,set] of Object.entries(special))metrics[k]=set.size;
 const has={forest:metrics.forest>=3,wetland:metrics.water>=3,deer:metrics.deer>0,duck:metrics.duck>0,fox:metrics.fox>0,butterfly:metrics.pollinator>0,happiness:metrics.homes>0,spirit:metrics.forest>=3&&metrics.water>=3&&metrics.pollinator>0};
 return enhanceEcology({weather,dry,flooded,rainShelter,ducklings,fawns,nursery,metrics,has,quiet,clean,pressure,pollinators,shoreFlowers,greenHomes,deerSites,duckSites,foxSites,forestRegions,lakeRegions,habitatForest,ancient,lotus,rareDeer,rareDuck,routes,special},b,n,id,turn,past);
}
function missionProgress(id,eco){return MISSIONS[id].goals.map(([key,target,op])=>({key,target,op,value:eco.metrics[key],done:op==="max"?eco.metrics[key]<=target:eco.metrics[key]>=target}));}
function missionStars(id,eco){return missionProgress(id,eco).filter(g=>g.done).length;}
function missionClear(id,eco){const goals=missionProgress(id,eco);return goals[0].done&&goals.filter(g=>g.done).length>=2}
function ecologyDelta(before,after){
 const delta={};for(const k in before.metrics)delta[k]=after.metrics[k]-before.metrics[k];
 const gained=[],lost=[];
 for(const key of Object.keys(after.has)){if(after.has[key]&&!before.has[key])gained.push(key);if(before.has[key]&&!after.has[key])lost.push(key)}
 const improved=[],worsened=[];
 for(const id of before.pressure)if(!after.pressure.has(id))improved.push(id);
 for(const id of after.pressure)if(!before.pressure.has(id))worsened.push(id);
 for(const field of ["quiet","clean","pollinators","shoreFlowers","greenHomes","deerSites","duckSites","foxSites","ancient","lotus","rareDeer","rareDuck","rainShelter","ducklings","fawns"]){
  for(const id of after[field])if(!before[field].has(id))improved.push(id);
  for(const id of before[field])if(!after[field].has(id))worsened.push(id);
 }
 for(const field of ["dry","flooded"]){
  for(const id of after[field])if(!before[field].has(id))worsened.push(id);
  for(const id of before[field])if(!after[field].has(id))improved.push(id);
 }
 return {delta,gained,lost,improved:[...new Set(improved)],worsened:[...new Set(worsened)]};
}
function missionOffers(id,turn){
 const m=MISSIONS[id],types=["tree","flower","lake","house","rock",...(m.special?SPECIAL_TYPES.filter(t=>m.focus.includes(t)):[])];
 // Fixed per-level sequence: retrying a level has exactly the same options.
 let seed=(m.number*0x9e3779b9+turn*0x85ebca6b)>>>0;
 const rng=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296};
 const first=m.deck[turn]||m.focus[turn%m.focus.length],other=m.focus.filter(x=>x!==first);
 const second=other.length?other[Math.floor(rng()*other.length)]:types.find(x=>x!==first);
 const rest=types.filter(x=>x!==first&&x!==second),out=[first,second,rest[Math.floor(rng()*rest.length)]];
 for(let i=out.length-1;i>0;i--){const j=Math.floor(rng()*(i+1));[out[i],out[j]]=[out[j],out[i]]}
 return out;
}
