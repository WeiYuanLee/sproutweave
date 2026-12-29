"use strict";
// Independently authored daily puzzles. Each date selects a scenario and a
// rotation/reflection of its board. The date also seeds the offered objects.
// Never insert these into LEVEL_IDS: the campaign's progress stays independent.
const DAILY_MS=86400000;
const DAILY_TEMPLATES=[
 {icon:"🌳",limit:8,goals:[["forest",4],["deer",1],["fox",1]],
  seed:["......",".T.T..","......","......","......","......"],
  land:["......",".P.P..","......","......","......","......"],
  removal:false,deck:["tree","tree","lake","rock"],focus:["tree","lake","rock","flower"]},
 {icon:"🪷",limit:8,goals:[["water",4],["shore",3],["lotus",1]],
  seed:["......",".L.L..",".F....","......","......","......"],
  removal:false,deck:["lake","lake","flower","flower"],focus:["lake","flower","tree"]},
 {icon:"🏡",limit:9,goals:[["homes",2],["forest",3],["pressure",2,"max"]],
  seed:["......",".HT...","....T.","....H.","......","......"],
  removal:true,deck:["flower","flower","tree","tree","tree"],focus:["house","tree","flower"]},
 {icon:"🦌",limit:9,goals:[["corridor",1],["migration",1],["forest",6]],
  seed:["......",".T..T.","......","......","......","......"],
  land:["......",".P#.P.","......","......","..~~..","......"],
  corridors:[["1,1","4,1"]],removal:false,deck:["tree","tree","tree","tree","lake"],focus:["tree","lake","flower"]},
 {icon:"☀️",limit:8,goals:[["droughtReady",5],["droughtRecord",5],["water",4]],
  seed:["......",".LT...","......","....L.","......","......"],
  weather:[[0,"clear"],[2,"drought"]],removal:false,
  deck:["lake","tree","lake","lake"],focus:["lake","tree","flower"]},
 {icon:"🌧️",limit:9,goals:[["rainShelter",3],["shore",3],["water",3]],
  seed:["......","..FF..","..LL..","......","......","......"],
  land:["#.....","......","......","......","......","......"],
  weather:[[0,"clear"],[2,"rain"]],removal:false,
  deck:["tree","rock","lake","flower","rock"],focus:["tree","rock","lake","flower"]},
 {icon:"🐣",limit:9,goals:[["ducklings",2],["fawns",2],["forest",3]],
  seed:["......","..TT..",".FLL..","......","......","......"],
  weather:[[0,"clear"],[3,"breeding"]],removal:false,
  deck:["flower","tree","rock","flower"],focus:["tree","flower","lake","rock"]}
];
function dailyDate(now=new Date()){
 return String(now.getFullYear()).padStart(4,"0")+"-"+String(now.getMonth()+1).padStart(2,"0")+"-"+String(now.getDate()).padStart(2,"0");
}
function dayNumber(day){
 if(typeof day!=="string"||!/^\d{4}-\d{2}-\d{2}$/.test(day))return NaN;
 const ms=Date.parse(day+"T00:00:00Z");
 return Number.isFinite(ms)&&new Date(ms).toISOString().slice(0,10)===day?ms/DAILY_MS:NaN;
}
function dateFromDay(n){return new Date(n*DAILY_MS).toISOString().slice(0,10)}
function recentDailyDays(today=dailyDate()){
 const n=dayNumber(today);return Array.from({length:7},(_,i)=>dateFromDay(n-i));
}
function dailyTransform(x,y,variant){
 if(variant>=4)x=5-x;
 for(let i=0;i<variant%4;i++)[x,y]=[5-y,x];
 return [x,y];
}
function transformDailyGrid(rows,variant){
 const dst=Array.from({length:6},()=>Array(6).fill("."));
 rows.forEach((row,y)=>[...row].forEach((c,x)=>{const [a,b]=dailyTransform(x,y,variant);dst[b][a]=c}));
 return dst.map(row=>row.join(""));
}
function dailyMissionId(day){
 const num=dayNumber(day);if(!Number.isInteger(num)||num<0)return null;
 const id="daily-"+day;if(Object.hasOwn(MISSIONS,id))return id;
 const template=num%DAILY_TEMPLATES.length,variant=Math.floor(num/DAILY_TEMPLATES.length)%8,base=DAILY_TEMPLATES[template];
 const m={...base,number:num+1000,dailyDate:day,dailyTemplate:template,variant,seed:transformDailyGrid(base.seed,variant)};
 if(base.land)m.land=transformDailyGrid(base.land,variant);
 if(base.corridors)m.corridors=base.corridors.map(pair=>pair.map(p=>dailyTransform(...p.split(",").map(Number),variant).join(",")));
 MISSIONS[id]=m;return id;
}
function isDailyMission(id){return typeof id==="string"&&/^daily-\d{4}-\d{2}-\d{2}$/.test(id)&&Number.isInteger(dayNumber(id.slice(6)))&&dayNumber(id.slice(6))>=0}
function dailyRecordBeats(candidate,previous){
 if(!previous)return true;
 for(const k of ["cleared","stars","best"]){const a=Number(candidate[k]||0),b=Number(previous[k]||0);if(a!==b)return a>b}
 return candidate.bestTurns<(previous.bestTurns??Infinity);
}
function makeDailyRecord(previous,stars,score,turn,passed){
 const candidate={stars,best:score,bestTurns:turn,cleared:passed};
 const improved=dailyRecordBeats(candidate,previous);
 return {record:{...(improved?candidate:previous),runs:(previous?.runs||0)+1},improved};
}
