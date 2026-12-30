const vm=require("node:vm"),fs=require("node:fs"),assert=require("node:assert/strict");
const storage=new Map([["sproutweave-save",JSON.stringify({best:1690,lang:"zh",sound:false,free:null})],["sproutweave-challenge-v1","legacy-session"]]);
const oldSave=storage.get("sproutweave-save");
function boot(release){
 const canvasCtx=new Proxy({}, {get(t,k){if(k==="createLinearGradient"||k==="createRadialGradient")return ()=>({addColorStop(){}});return t[k]||(()=>{})}});
 function el(id){const classes=new Set();let html="";return{style:{setProperty(){}},dataset:{},className:"",classList:{add(k){classes.add(k)},remove(k){classes.delete(k)},contains(k){return classes.has(k)},toggle(k,b){b?classes.add(k):classes.delete(k)}},children:[],getContext(){return canvasCtx},appendChild(e){this.children.push(e)},setAttribute(k,v){if(k==="data-goal")this.dataset.goal=v},addEventListener(){},get innerHTML(){return html},set innerHTML(v){html=v;this.children=[]},textContent:"",getBoundingClientRect(){return {left:0,top:0,width:760,height:590}}}}
 const els=new Map(),get=id=>{if(!els.has(id))els.set(id,el(id));return els.get(id)};
 const context=vm.createContext({console,Date,Math,performance,Image:class{constructor(){this.complete=false}},matchMedia:()=>({matches:false}),document:{getElementById:get,createElement:el,documentElement:{lang:""},hidden:false,addEventListener(){},querySelector(){return null}},window:{addEventListener(){}},localStorage:{getItem:k=>storage.get(k),setItem:(k,v)=>storage.set(k,v),removeItem:k=>storage.delete(k)},requestAnimationFrame:()=>1,cancelAnimationFrame(){},setTimeout:()=>1,clearTimeout(){},setInterval:()=>1,clearInterval(){}});
 vm.runInContext("const RELEASE="+release+";",context);
 for(const name of ["levels.js","progression.js","daily.js","ecology.js","terrain-ui.js","event-ui.js","eco-ui.js","world-map.js","campaign-ui.js","daily-ui.js","hint-ui.js","ui-icons.js","scene.js","album.js","game.js"])vm.runInContext(fs.readFileSync(name,"utf8"),context,{filename:name});
 return {run:s=>vm.runInContext(s,context),get};
}

const plans=require("./level-plans.cjs"),dailyPlans=require("./daily-plans.cjs");
const j=(run,s)=>JSON.parse(run("JSON.stringify("+s+")"));
for(const release of [14,15,16,17,18,19,20]){
 storage.clear();let {run,get}=boot(release);
 const key="sproutweave-challenge-v"+release;
 const ids=j(run,'LEVEL_IDS'),newPlans=j(run,'NEXT_PLANS');
 assert.equal(ids.length,release===14?48:release===15?54:60);
 let actions=0;
 for(const id of ids){
  const plan=plans[id]||newPlans[id];assert.ok(plan,id);
  run('startGame("challenge",'+JSON.stringify(id)+')');
  assert.equal(run('missionId'),id);
  assert.equal(run('missionClear(missionId,curScore().eco)'),false,id+" initial");
  for(const [x,y,type] of plan){
   if(run('threeStarPromptOpen'))run('continueThreeStar()');
   run('selTool='+ (type==='bulldoze'?'3':'choices.indexOf('+JSON.stringify(type)+')')+';showPreview('+x+','+y+')');
   assert.equal(run('preview?.type'),type,id+" action "+x+","+y);
   const pred=run('preview.delta'),score=run('curScore().score'),expected=j(run,'preview.ecoAfter.metrics');
   const pre=run('JSON.stringify(eventHistory)');
   assert.equal(run('JSON.stringify(eventHistory)'),pre);
   run('confirmPlace();drawWorld(16.67)');
   assert.equal(run('curScore().score'),score+pred,id+" exact preview");
   assert.deepEqual(j(run,'curScore().eco.metrics'),expected,id+" exact ecology");
   actions++;
  }
  assert.equal(run('missionStars(missionId,curScore().eco)'),3,id+" "+JSON.stringify(j(run,'curScore().eco.metrics')));
  if(run('threeStarPromptOpen'))run('continueThreeStar()');
  run('endChallenge()');assert.equal(run('save.missionRecords['+JSON.stringify(id)+'].cleared'),true,id);
  assert.equal(run('save.album['+JSON.stringify(id)+'].stars'),3,id);
 }
 assert.equal(run('campaignProgress().cleared'),ids.length);
 for(const lang of ["zh","en","ja","ko","es","fr"]){
  run('save.lang='+JSON.stringify(lang)+';showMenu();renderMissionPicker('+ (ids.length/6-1)+')');
  assert.ok(get("missionList").children.every(b=>!b.innerHTML.includes("undefined")),lang);
  run('startGame("challenge",'+JSON.stringify(ids.at(-1))+');updateHUD()');
  assert.ok(!get("goalGrid").innerHTML.includes("undefined"),lang);
  run('showMenu();openAlbum()');assert.ok(get("albumIslandTitle").textContent.length>0);run('closeAlbum()');
 }
 // Verify saved growth is deterministic and survives reload.
 run('save.lang="zh";clearChallenge();startGame("challenge","level43");selTool=choices.indexOf("lake");showPreview(2,2);confirmPlace()');
 const history=run('JSON.stringify(curScore().eco.growthTicks)'),saved=storage.get(key);
 assert.ok(saved);({run,get}=boot(release));run('startGame("challenge","level43")');assert.equal(run('turn'),1);assert.equal(run('JSON.stringify(curScore().eco.growthTicks)'),history);
 // Test the cut-out sea is not clickable and excluded from buildable count.
 if(release>=15){run('clearChallenge();startGame("challenge","level49");selTool=0;showPreview(0,0)');assert.equal(run('preview'),null);assert.equal(run('tileMutable(0,0)'),false);assert.equal(run('emptyTiles().some(([x,y])=>x===0&&y===0)'),false)}
 console.log("PASS v0."+release+": "+ids.length+" campaign solutions, "+actions+" placements, save/reload, previews, six locales");
}

// Independent legacy edition import, direct jump and sequential update.
storage.clear();let {run,get}=boot(13);
run('save.lang="zh";startGame("challenge","level01")');
for(const [x,y,type] of plans.level01){run('selTool=choices.indexOf("'+type+'");showPreview('+x+','+y+');confirmPlace();if(threeStarPromptOpen)continueThreeStar()')}
run('endChallenge();showMenu();startGame("challenge","level02");selTool=choices.indexOf("lake");showPreview(0,0);confirmPlace();showMenu()');
const campaign=storage.get("sproutweave-challenge-v13"),oldAlbum=run('JSON.stringify(save.album)');
const day=run('dailyDate()'),dailyId=run('dailyMissionId(dailyDate())');
run('startGame("challenge","'+dailyId+'")');
const step=dailyPlans[run('MISSIONS[missionId].dailyTemplate')][0],coord=j(run,'dailyTransform('+step[0]+','+step[1]+',MISSIONS[missionId].variant)');
run('selTool=choices.indexOf("'+step[2]+'");showPreview('+coord.join(",")+');confirmPlace();showMenu()');
const daily=storage.get("sproutweave-daily-runs-v13");
for(const v of [14,15,16,17,18,19,20]){
 ({run,get}=boot(v));
 assert.equal(run('JSON.stringify(save.album)'),oldAlbum);
 assert.equal(run('readChallenge().missionId'),"level02");
 assert.equal(run('readChallenge("'+dailyId+'").turn'),1);
 assert.equal(storage.get("sproutweave-challenge-v13"),campaign);assert.equal(storage.get("sproutweave-daily-runs-v13"),daily);
}
assert.equal(JSON.parse(storage.get("sproutweave-save-v13")).album.level01.stars,3);
console.log("PASS: v0.13 to v0.20 sequential migration preserves album, campaign, daily saves.");
// 56 dates through latest version, exact ecology, all old puzzles remain 3-star.
const first=run('dayNumber(dailyDate())')-55;
for(let n=first;n<=first+55;n++){
 const date=run('dateFromDay('+n+')'),id=run('dailyMissionId("'+date+'")');
 run('clearChallenge("'+id+'");startGame("challenge","'+id+'")');
 for(const [x,y,type] of dailyPlans[run('MISSIONS[missionId].dailyTemplate')]){
  const coords=j(run,'dailyTransform('+x+','+y+',MISSIONS[missionId].variant)');
  if(run('threeStarPromptOpen'))run('continueThreeStar()');
  run('selTool=choices.indexOf("'+type+'");showPreview('+coords.join(",")+')');
  assert.equal(run('preview?.type'),type);const projected=run('preview.delta'),score=run('curScore().score');
  run('confirmPlace()');assert.equal(run('curScore().score'),score+projected);
 }
 assert.equal(run('missionStars(missionId,curScore().eco)'),3,id);run('endChallenge()');
}
console.log("PASS: all 56 legacy daily layouts in v0.20.");
// Growth progress only changes on committed actions; habitat destruction resets it.
run('save.missionRecords.level42={cleared:true,stars:3};startGame("challenge","level43")');
const before=run('JSON.stringify(eventHistory)');run('selTool=choices.indexOf("lake");showPreview(2,2);showPreview(2,2)');
assert.equal(run('JSON.stringify(eventHistory)'),before);
run('confirmPlace()');assert.equal(run('curScore().eco.growthTicks["forest:1,0"]'),1);
const reset=run('(()=>{const b=board.map(r=>r.slice());b[0][0]="house";return ecoAnalyze(b,6,"level43",turn+1,eventCarry(curScore().eco)).growthTicks["forest:1,0"]||0})()');
assert.equal(reset,0);console.log("PASS: maturity advances by committed turns, disruption resets and preview does not consume time.");

// v0.19: restored artwork and locked routes follow real save records, including migration.
storage.clear();({run,get}=boot(19));
run('for(let i=0;i<42;i++)save.missionRecords[LEVEL_IDS[i]]={cleared:true,stars:3};');
assert.equal(run('worldCurrentRegion()'),7);
assert.equal(run('worldRegion(0).perfect'),true);
assert.equal(run('worldRegion(6).done'),6);
assert.equal(run('worldRegion(7).unlocked'),true);
assert.equal(run('worldRegion(8).unlocked'),false);
run('renderMissionPicker()');
assert.equal(get("missionList").hidden,true);
assert.equal(get("campaignTabs").children[0].children[0].children.length,11); // ocean + ten islands
assert.equal(get("campaignTabs").children[0].children[0].children[8].dataset.region,"7");
assert.ok(get("campaignTabs").children[0].children[0].children[8].className.includes("current"));
assert.ok(get("campaignTabs").children[0].children[0].children[9].className.includes("locked"));
run('renderMissionPicker(8)');
assert.equal(get("missionList").hidden,false);
assert.equal(get("missionList").children.length,6);
assert.ok(get("missionList").children.every(b=>b.disabled));
run('for(let i=42;i<48;i++)save.missionRecords[LEVEL_IDS[i]]={cleared:true,stars:2};');
assert.equal(run('worldCurrentRegion()'),8);
assert.equal(run('worldRegion(7).complete'),true);
assert.equal(run('worldRegion(7).perfect'),false);
assert.equal(run('worldRegion(8).unlocked'),true);
assert.ok(run('worldRegionReward(7)').includes('新的航線已開啟'));
for(const lang of ["zh","en","ja","ko","es","fr"]){
 run('save.lang="'+lang+'";renderMissionPicker()');
 const nodes=get("campaignTabs").children[0].children[0].children.slice(1);
 assert.equal(nodes.length,10);assert.ok(nodes.every(b=>!b.className.includes("undefined")));
 run('renderMissionPicker(7)');assert.ok(!get("worldDetail").innerHTML.includes("undefined"));
}
console.log("PASS: world map state, seven restored regions, route unlocking, locked level details, six locales.");

// v0.20: actual box geometry instead of approximate percent positions.
storage.clear();({run,get}=boot(19));
run('for(const id of LEVEL_IDS)save.missionRecords[id]={cleared:true,stars:3};persist()');
({run,get}=boot(20));
assert.equal(run('worldPerfect()'),true);assert.equal(run('worldNextRegion()'),-1);
run('renderMissionPicker()');
assert.equal(get("worldEndTitle").hidden,false);
assert.ok(get("worldEndTitle").innerHTML.includes("180/180"));
assert.equal(get("campaignTabs").children[0].children[0].children.length,12);
assert.ok(get("campaignTabs").children[0].children[0].children.slice(2).every(n=>n.className.includes("perfect")));
get("worldEndingLater").onclick();assert.equal(get("worldEndTitle").hidden,true);
assert.equal(run('save.worldCelebrated'),true);
run('renderMissionPicker()');assert.equal(get("worldEndTitle").hidden,true);
get("worldCurrent").onclick();
assert.equal(get("campaignSummary").hidden,true);assert.equal(get("worldExport").hidden,false);
assert.ok(get("missionModal").classList.contains("world-scenic"));
get("worldCurrent").onclick();assert.equal(get("campaignSummary").hidden,false);
assert.equal(get("worldExport").hidden,true);
run('save.missionRecords.level60.stars=2');
assert.equal(run('worldPerfect()'),false);assert.equal(run('worldNextRegion()'),9);
run('renderMissionPicker()');assert.equal(get("worldEndTitle").hidden,true);assert.equal(get("worldExport").hidden,true);
for(const lang of ["zh","en","ja","ko","es","fr"]){run('save.lang="'+lang+'";renderMissionPicker()');assert.ok(get("worldCurrent").textContent.length>0);assert.ok(!get("worldCurrent").textContent.includes("undefined"))}
for(const [w,h] of [[304,370],[344,410],[374,510],[414,600],[480,650],[640,480],[768,1024],[844,300],[1024,600],[1366,700],[1800,950]]){
 for(const scenic of [false,true]){const l=j(run,'worldLayout('+w+','+h+','+scenic+')'),hh=l.art+l.label+2;
  let rects=l.positions.map(p=>({l:p.x-l.nodeWidth/2,r:p.x+l.nodeWidth/2,t:p.y-hh/2,b:p.y+hh/2}));
  assert.ok(rects.every(b=>b.l>=0&&b.r<=w&&b.t>=0&&b.b<=h),JSON.stringify({w,h,scenic,l}));
  for(let i=0;i<10;i++)for(let j=i+1;j<10;j++){const a=rects[i],b=rects[j];assert.ok(a.r<=b.l||b.r<=a.l||a.b<=b.t||b.b<=a.t,JSON.stringify({w,h,scenic,i,j,a,b}))}
 }
}
console.log("PASS: portrait/landscape map geometry (22 layouts), 60/60 180/180 migration, one-time completion, scenic mode, export gating and six languages.");
