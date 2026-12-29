"use strict";
/* Pure ecology model: four-neighbour adjacency, no hidden multipliers, no random simulation.
   Run only after board changes or when previewing a placement. */
const RUN_LIMIT=24;
const MISSIONS={
 forest:{icon:"🌳",goals:[["forest",6],["deer",2],["fox",2]],focus:["tree","lake","rock","tree"]},
 wetland:{icon:"🦆",goals:[["water",5],["shore",4],["duck",4]],focus:["lake","flower","lake","tree"]},
 village:{icon:"🏡",goals:[["homes",4],["forest",5],["water",3]],focus:["house","tree","flower","lake"]},
 spirit:{icon:"✨",goals:[["forest",6],["water",4],["pollinator",4]],focus:["tree","lake","flower","tree"]},
 restoreForest:{icon:"🌱",limit:16,goals:[["forest",6],["rareDeer",1],["pressure",0,"max"]],focus:["tree","lake","tree","rock"],seed:["TTHT..","TTHL..",".TL...","......","..R...","......"]},
 restoreWetland:{icon:"🪷",limit:18,goals:[["water",5],["rareDuck",1],["pressure",0,"max"]],focus:["lake","flower","lake","tree"],seed:[".FL...","HLHLF.",".LLF..","..T...","......","......"]}
};
function isRestoration(id){return !!MISSIONS[id]?.seed}
function missionLimit(id){return MISSIONS[id]?.limit||RUN_LIMIT}
function missionSeed(id){const types={T:"tree",L:"lake",H:"house",F:"flower",R:"rock",".":null};return (MISSIONS[id]?.seed||Array(6).fill("......")).map(row=>[...row].map(c=>types[c]))}
function ecoAnalyze(b,n=b.length){
 const cells=[],quiet=new Set(),clean=new Set(),pressure=new Set(),pollinators=new Set(),shoreFlowers=new Set(),greenHomes=new Set(),deerSites=new Set(),duckSites=new Set(),foxSites=new Set();
 const at=(x,y)=>b[y]?.[x]??null, k=(x,y)=>x+","+y;
 const adj=(x,y)=>[[x-1,y],[x+1,y],[x,y-1],[x,y+1]].filter(([a,c])=>a>=0&&c>=0&&a<n&&c<n);
 const near=(x,y,fn)=>adj(x,y).some(([a,c])=>fn(at(a,c),k(a,c)));
 for(let y=0;y<n;y++)for(let x=0;x<n;x++){
  const v=at(x,y),id=k(x,y);if(!v)continue;
  cells.push([x,y,v,id]);
  if(v==="tree"||v==="lake"){
   if(near(x,y,v=>v==="house"))pressure.add(id);
   else (v==="tree"?quiet:clean).add(id);
  }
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
  if(v==="flower"){
   if(near(x,y,(_,a)=>quiet.has(a)))pollinators.add(id);
   if(near(x,y,(_,a)=>clean.has(a)))shoreFlowers.add(id);
  }
  if(v==="lake"&&clean.has(id)){
   if(near(x,y,(_,a)=>habitatForest.has(a)))deerSites.add(id);
   if(near(x,y,(v,a)=>v==="flower"||quiet.has(a)))duckSites.add(id);
  }
  if(v==="rock"&&near(x,y,(_,a)=>habitatForest.has(a)))foxSites.add(id);
  if(v==="house"&&near(x,y,v=>v==="tree")&&near(x,y,v=>v==="flower")&&!near(x,y,v=>v==="lake"))greenHomes.add(id);
 }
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
 const metrics={ancient:ancient.size,lotus:lotus.size,rareDeer:rareDeer.size,rareDuck:rareDuck.size,forest:largest(forestRegions),water:largest(lakeRegions),deer:deerSites.size,duck:duckSites.size,fox:foxSites.size,shore:shoreFlowers.size,pollinator:pollinators.size,homes:greenHomes.size,pressure:pressure.size};
 const has={forest:metrics.forest>=3,wetland:metrics.water>=3,deer:metrics.deer>0,duck:metrics.duck>0,fox:metrics.fox>0,butterfly:metrics.pollinator>0,happiness:metrics.homes>0,spirit:metrics.forest>=3&&metrics.water>=3&&metrics.pollinator>0};
 return {metrics,has,quiet,clean,pressure,pollinators,shoreFlowers,greenHomes,deerSites,duckSites,foxSites,forestRegions,lakeRegions,habitatForest,ancient,lotus,rareDeer,rareDuck};
}
function missionProgress(id,eco){return MISSIONS[id].goals.map(([key,target,op])=>({key,target,op,value:eco.metrics[key],done:op==="max"?eco.metrics[key]<=target:eco.metrics[key]>=target}));}
function missionStars(id,eco){return missionProgress(id,eco).filter(g=>g.done).length;}
function ecologyDelta(before,after){
 const delta={};for(const k in before.metrics)delta[k]=after.metrics[k]-before.metrics[k];
 const gained=[],lost=[];
 for(const key of Object.keys(after.has)){if(after.has[key]&&!before.has[key])gained.push(key);if(before.has[key]&&!after.has[key])lost.push(key)}
 const improved=[],worsened=[];
 for(const id of before.pressure)if(!after.pressure.has(id))improved.push(id);
 for(const id of after.pressure)if(!before.pressure.has(id))worsened.push(id);
 for(const field of ["quiet","clean","pollinators","shoreFlowers","greenHomes","deerSites","duckSites","foxSites","ancient","lotus","rareDeer","rareDuck"]){
  for(const id of after[field])if(!before[field].has(id))improved.push(id);
  for(const id of before[field])if(!after[field].has(id))worsened.push(id);
 }
 return {delta,gained,lost,improved:[...new Set(improved)],worsened:[...new Set(worsened)]};
}
function missionOffers(id,turn,rng=Math.random){
 const focus=MISSIONS[id].focus,first=focus[turn%focus.length];let j=1;
 while(focus[(turn+j)%focus.length]===first)j++;
 const second=focus[(turn+j)%focus.length],rest=["tree","flower","lake","house","rock"].filter(x=>x!==first&&x!==second);
 const out=[first,second,rest[Math.floor(rng()*rest.length)]];
 for(let i=out.length-1;i>0;i--){const j=Math.floor(rng()*(i+1));[out[i],out[j]]=[out[j],out[i]]}
 return out;
}
