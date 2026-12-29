const vm=require("node:vm"),fs=require("node:fs"),assert=require("node:assert/strict");
const storage=new Map([["sproutweave-save",JSON.stringify({best:1690,lang:"zh",sound:false,free:null})],["sproutweave-challenge-v1","legacy-session"]]);
const oldSave=storage.get("sproutweave-save");
function boot(){
 const canvasCtx=new Proxy({}, {get(t,k){if(k==="createLinearGradient"||k==="createRadialGradient")return ()=>({addColorStop(){}});return t[k]||(()=>{})}});
 function el(id){const classes=new Set();let html="";return{style:{},dataset:{},className:"",classList:{add(k){classes.add(k)},remove(k){classes.delete(k)},contains(k){return classes.has(k)},toggle(k,b){b?classes.add(k):classes.delete(k)}},children:[],getContext(){return canvasCtx},appendChild(e){this.children.push(e)},setAttribute(k,v){if(k==="data-goal")this.dataset.goal=v},addEventListener(){},get innerHTML(){return html},set innerHTML(v){html=v;this.children=[]},textContent:"",getBoundingClientRect(){return {left:0,top:0,width:760,height:590}}}}
 const els=new Map(),get=id=>{if(!els.has(id))els.set(id,el(id));return els.get(id)};
 const context=vm.createContext({console,Date,Math,performance,Image:class{constructor(){this.complete=false}},matchMedia:()=>({matches:false}),document:{getElementById:get,createElement:el,documentElement:{lang:""},hidden:false,addEventListener(){},querySelector(){return null}},window:{addEventListener(){}},localStorage:{getItem:k=>storage.get(k),setItem:(k,v)=>storage.set(k,v),removeItem:k=>storage.delete(k)},requestAnimationFrame:()=>1,cancelAnimationFrame(){},setTimeout:()=>1,clearTimeout(){},setInterval:()=>1,clearInterval(){}});
 vm.runInContext("const RELEASE=13;",context);
 for(const name of ["levels.js","progression.js","daily.js","ecology.js","terrain-ui.js","event-ui.js","eco-ui.js","campaign-ui.js","daily-ui.js","hint-ui.js","ui-icons.js","scene.js","album.js","game.js"])vm.runInContext(fs.readFileSync(name,"utf8"),context,{filename:name});
 return {run:s=>vm.runInContext(s,context),get};
}
const plans=require("./level-plans.cjs");
let {run,get}=boot();
const runJSON=s=>JSON.parse(run("JSON.stringify("+s+")"));
assert.equal(run('save.lang'),"zh");assert.equal(run('save.best'),0);
assert.equal(run('LEVEL_IDS.length'),42);assert.equal(run('missionUnlocked("level01")'),true);assert.equal(run('missionUnlocked("level02")'),false);
assert.equal(run('campaignProgress().next'),"level01");
run('renderMissionPicker()');
assert.equal(get("missionList").children.length,6);
assert.ok(!get("missionList").children[0].disabled);
assert.ok(get("missionList").children.slice(1).every(b=>b.disabled));
assert.equal(get("campaignTabs").children.length,7);

// Every authored stage has a legal deterministic three-star solution within its action budget.
for(const [id,plan] of Object.entries(plans)){
 assert.ok(plan.length<=run('missionLimit('+JSON.stringify(id)+')'),id);
 assert.equal(run('missionClear('+JSON.stringify(id)+',ecoAnalyze(missionSeed('+JSON.stringify(id)+'),6,'+JSON.stringify(id)+'))'),false,id+" initial state");
 for(let i=0;i<run('missionLimit('+JSON.stringify(id)+')');i++){
  const offers=runJSON(`missionOffers("${id}",${i})`);
  assert.equal(new Set(offers).size,3,id);
  assert.deepEqual(offers,runJSON(`missionOffers("${id}",${i})`),id+" deterministic");
 }
}
function perform(x,y,type){
 const before=run('JSON.stringify(board)'),score=run('curScore().score'),turn=run('turn');
 run(`selTool=${type==="bulldoze"?3:`choices.indexOf("${type}")`};showPreview(${x},${y})`);
 assert.equal(run('preview?.type'),type,"valid offered action");
 assert.equal(run('JSON.stringify(board)'),before,"preview is nonmutating");
 const delta=run('preview.delta');
 assert.equal(run('threeStarPromptOpen'),false,"preview never opens the dialog");
 run('confirmPlace();drawWorld(16.67)');
 assert.equal(run('turn'),turn+1);
 assert.equal(run('curScore().score'),score+delta,"exact preview vs committed score");
}
run('startGame("challenge","level01")');
assert.equal(run('canRemove(missionId)'),false);assert.equal(run('turn'),0);
for(const step of plans.level01.slice(0,4))perform(...step);
assert.equal(run('missionStars(missionId,curScore().eco)'),2);
assert.equal(run('missionClear(missionId,curScore().eco)'),true);
assert.equal(get("finishBtn").hidden,false);
assert.equal(run("threeStarPromptOpen"),false,"two stars do not interrupt the game");
const state=run('JSON.stringify({missionId,board,turn,choices})');run('showMenu()');
({run,get}=boot());run('startGame("challenge")');assert.equal(run('JSON.stringify({missionId,board,turn,choices})'),state);
get("finishBtn").onclick();assert.equal(run('save.missionRecords.level01.stars'),2);assert.equal(run('save.missionRecords.level01.cleared'),true);
assert.equal(run('missionUnlocked("level02")'),true);assert.equal(run('missionUnlocked("level03")'),false);
assert.equal(run('save.missionRecords.level01.bestTurns'),4);
assert.ok(get("endCard").innerHTML.includes('id="nextBtn"'));
get("nextBtn").onclick();assert.equal(run('missionId'),"level02");assert.equal(run('turn'),0);
run('clearChallenge();showMenu();startGame("challenge","level01")');
for(const step of plans.level01)perform(...step);
assert.equal(run('threeStarPromptOpen'),true);
assert.equal(get("game").inert,true);
assert.equal(get("threeStarTitle").textContent,"三項任務全部達成！");
assert.equal(run('turn'),5);
assert.equal(run('save.missionRecords.level01.stars'),2,"not settled before user chooses");
run('showPreview(5,5);confirmPlace()');assert.equal(run('turn'),5,"modal blocks building");
({run,get}=boot());run('startGame("challenge")');
assert.equal(run('threeStarPromptOpen'),true,"unanswered prompt returns after reload");
get("threeStarKeep").onclick();
assert.equal(run('threeStarPromptOpen'),false);
assert.equal(get("game").inert,false);
assert.equal(run('turn'),5);
assert.equal(run('readChallenge().threeStarPromptSeen'),true);
({run,get}=boot());run('startGame("challenge")');
assert.equal(run('threeStarPromptOpen'),false,"continuation persists across reload");
run('showPreview(...emptyTiles()[0]);confirmPlace()');
assert.equal(run('turn'),6);
assert.equal(run('threeStarPromptOpen'),false,"no repeated prompt");
get("finishBtn").onclick();
assert.equal(run('save.missionRecords.level01.stars'),3);
get("nextBtn").onclick();
run('clearChallenge();startGame("challenge","level01")');
for(const step of plans.level01)perform(...step);
assert.equal(run('threeStarPromptOpen'),true,"new attempt prompts anew");
const runsBefore=run('save.missionRecords.level01.runs');
get("threeStarNext").onclick();get("threeStarNext").onclick();
assert.equal(run('save.missionRecords.level01.runs'),runsBefore+1,"direct next settles exactly once");
assert.equal(run('missionId'),"level02");assert.equal(run('turn'),0);
assert.equal(run('threeStarPromptOpen'),false);
assert.equal(get("endModal").classList.contains("show"),false);
run('clearChallenge();startGame("challenge","level01")');
for(const step of plans.level01.slice(0,4))perform(...step);
run('turn=missionLimit(missionId)-1');
perform(...plans.level01[4]);
assert.equal(run('over'),true,"last turn settles normally");
assert.equal(run('threeStarPromptOpen'),false);
assert.equal(get("endModal").classList.contains("show"),true);
get("nextBtn").onclick();
console.log("PASS: three-star trigger after placement, continue, persisted acknowledgement, unanswered reload, modal input block, one-click next, last-turn settlement.");

// Replay all stages through the actual game, use every offer, preview, placement, removal,
// rendering, autosave, finish, persistent records, and sequential unlock transitions.
let actions=0;
for(const [id,plan] of Object.entries(plans)){
 run(`clearChallenge();startGame("challenge","${id}")`);
 assert.equal(run('missionId'),id);
 assert.equal(run('turn'),0);
 assert.equal(run('canRemove(missionId)'),Number(id.slice(5))>=6);
 for(const step of plan){if(run("threeStarPromptOpen"))get("threeStarKeep").onclick();perform(...step);actions++}
 assert.equal(run('missionStars(missionId,curScore().eco)'),3,id);
 assert.equal(run('missionClear(missionId,curScore().eco)'),true,id);
 if(run("threeStarPromptOpen"))get("threeStarKeep").onclick();
 get("finishBtn").onclick();
 assert.equal(run(`save.missionRecords.${id}.cleared`),true,id);
 assert.equal(run(`save.missionRecords.${id}.stars`),3,id);
 assert.equal(run('readChallenge()'),null);
 const next=run(`nextMission("${id}")`);if(next)assert.equal(run(`missionUnlocked("${next}")`),true,id);
 else assert.ok(get("endCard").innerHTML.includes("全部關卡完成"));
}
run('clearChallenge();startGame("challenge","level42")');
for(const step of plans.level42){if(run("threeStarPromptOpen"))get("threeStarKeep").onclick();perform(...step)}
assert.equal(run("threeStarPromptOpen"),true);
assert.equal(get("threeStarNext").textContent,"完成挑戰");
get("threeStarNext").onclick();
assert.equal(run("over"),true);assert.equal(run("readChallenge()"),null);
assert.ok(get("endCard").innerHTML.includes("全部關卡完成"));
assert.equal(run('campaignProgress().cleared'),42);assert.equal(run('campaignProgress().stars'),126);
assert.equal(run('save.missionRecords.level01.bestTurns'),4);
assert.equal(run('save.discoveries.length'),4);
console.log("PASS: 42 hand-authored 3-star solutions, "+actions+" live game actions, 126 stars, deterministic offers, two-star clearance, sequential unlock, replay and best-turn records.");

// Fail a timed-out attempt: no new clearance when the main goal fails, even with optional goals.
run('clearChallenge();startGame("challenge","level02");board=emptyBoard(6);board[0][0]="lake";board[0][1]="lake";board[0][2]="lake";board[1][0]="flower";board[0][3]="flower";invalidateBoard()');
// Force two shore flowers around a SINGLE lake, so both bonuses succeed but the main duck goal does not.
run('board=emptyBoard(6);board[1][1]="lake";board[1][2]="lake";board[1][3]="lake";board[0][1]="flower";board[2][1]="flower";invalidateBoard()');
assert.equal(run('missionStars(missionId,curScore().eco)'),2);assert.equal(run('missionClear(missionId,curScore().eco)'),false);
run('endChallenge()');assert.ok(get("endCard").innerHTML.includes("挑戰未完成"));
assert.equal(run('save.missionRecords.level02.cleared'),true,"replay failure does not revoke earned clearance");
assert.ok(!get("endCard").innerHTML.includes('id="nextBtn"'));
run('clearChallenge();startGame("challenge","level01")');
for(let i=0;i<7;i++){run('showPreview(...emptyTiles()[0]);confirmPlace()');if(i<6)assert.equal(run('over'),false)}
assert.equal(run('over'),true);assert.equal(run('turn'),7);assert.equal(run('readChallenge()'),null);

// Removal tools and UI feedback survive save/reload; evolution can be reversed.
run('clearChallenge();startGame("challenge","level06");selTool=3;findEmpty()');
assert.ok(run('preview?.type==="bulldoze"'));assert.ok(run('preview.impact.delta.pressure<0'));
run('confirmPlace();showMenu()');const resumed=run('JSON.stringify({missionId,board,turn,choices})');
({run,get}=boot());run('startGame("challenge")');assert.equal(run('JSON.stringify({missionId,board,turn,choices})'),resumed);
assert.equal(run('turn'),1);
run('clearChallenge();startGame("challenge","level12")');for(const step of plans.level12){if(run("threeStarPromptOpen"))get("threeStarKeep").onclick();perform(...step)}
if(run("threeStarPromptOpen"))get("threeStarKeep").onclick();
assert.equal(run('curScore().eco.metrics.rareDeer'),1);assert.ok(run('creatures.some(c=>c.id==="goldDeer")'));
run('selTool=3;showPreview(2,1)');assert.ok(run('preview.ecoAfter.metrics.rareDeer===0'));
run('confirmPlace();drawWorld(16)');assert.ok(run('!creatures.some(c=>c.id==="goldDeer")'));
assert.ok(run('save.discoveries.includes("rareDeer")'));

// Six languages: all titles, actual level cards, main/bonus labels, menu brand, results.
for(const lang of ["zh","en","ja","ko","es","fr"]){
 run('showMenu()');get("langSelMenu").value=lang;get("langSelMenu").onchange();
 assert.equal(get("brandSubtitle").textContent,run('BRAND[save.lang][0]'));
 assert.equal(run('campaignText().titles.length'),42);
 assert.ok(run('LEVEL_IDS.every(id=>!!levelName(id))'));
 run('clearChallenge();startGame("challenge","level01")');
 for(const step of plans.level01)perform(...step);
 assert.equal(get("threeStarTitle").textContent,run("threeStarText().title"));
 assert.equal(get("threeStarKeep").textContent,run("threeStarText().keep"));
 assert.equal(get("threeStarNext").textContent,run('threeStarText().next+" ›"'));
 get("threeStarKeep").onclick();run('showMenu()');
 run('renderMissionPicker(3)');
 for(const card of get("missionList").children)assert.ok(!card.innerHTML.includes("undefined"));
 run('updateHUD()');assert.ok(get("goalGrid").innerHTML.includes(run('campaignText().main')));
}
run('save.lang="zh";showMenu();clearChallenge();startGame("free")');
function place(x,y,type){run(`selTool="${type}";showPreview(${x},${y});confirmPlace();drawWorld(16.67)`)}
place(1,1,"tree");place(1,2,"tree");place(2,1,"tree");place(2,2,"lake");place(3,2,"lake");place(3,3,"lake");place(2,3,"flower");
assert.equal(run('curScore().has.spirit'),true);assert.equal(run('curScore().eco'),null);assert.ok(run('N>=7'));
const free=run('JSON.stringify({N,board})');run('showMenu();startGame("free")');assert.equal(run('JSON.stringify({N,board})'),free);
const oldV08=JSON.stringify({best:1188,lang:"en",sound:false,discoveries:["ancient"],missionRecords:{forest:{stars:3,best:1000,runs:1}},free:null});
storage.set("sproutweave-save-v08",oldV08);storage.set("sproutweave-challenge-v08","keep-this-v08-run");storage.delete("sproutweave-save-v13");storage.delete("sproutweave-challenge-v13");
({run,get}=boot());assert.equal(run('save.best'),1188);assert.equal(run('save.lang'),"en");assert.equal(run('save.discoveries[0]'),"ancient");
assert.equal(run('campaignProgress().cleared'),0);assert.equal(run('missionUnlocked("level02")'),false);
assert.equal(storage.get("sproutweave-save-v08"),oldV08);assert.equal(storage.get("sproutweave-challenge-v08"),"keep-this-v08-run");assert.equal(storage.get("sproutweave-save"),oldSave);
console.log("PASS: failed-main-goal handling, automatic end, save/resume, reversible evolution, six locales, free-build regression, isolated version migration.");

// v0.10 geographic chapter regression tests: no fake empty or removable tiles.
run('save.lang="zh";clearChallenge();save.missionRecords.level24={cleared:true,stars:3};startGame("challenge","level25")');
assert.equal(run('missionId'),"level25");
assert.equal(run('emptyTiles().length'),29,"2 protected trees + 5 mountains");
assert.ok(run('emptyTiles().every(([x,y])=>terrainAt(missionId,x,y)===".")'));
assert.ok(get("terrainPanel").innerHTML.includes("山地"));
assert.ok(get("terrainPanel").innerHTML.includes("未連通"));
const terrainInitial=run('JSON.stringify(board)');
run('selTool=choices.indexOf("tree");showPreview(1,2);showPreview(2,0)');
assert.equal(run('preview'),null,"blocked click cancels old valid preview");
assert.ok(get("ecoNote").innerHTML.includes("不可建造"));
run('confirmPlace()');assert.equal(run('turn'),0);
run('selTool=3;showPreview(0,2);confirmPlace()');
assert.equal(run('preview'),null);assert.equal(run('JSON.stringify(board)'),terrainInitial);
assert.ok(get("ecoNote").innerHTML.includes("不可拆除"));
// Defense in depth: even a stale/manual preview cannot change protected objects.
run('preview={x:0,y:2,type:"bulldoze",delta:0,trig:[]};confirmPlace();preview=null');
assert.equal(run('turn'),0);assert.equal(run('board[2][0]'),"tree");
run('preview={x:2,y:0,type:"tree",delta:0,trig:[]};confirmPlace();preview=null');
assert.equal(run('turn'),0);assert.equal(run('board[0][2]'),null);
run('selTool=0;findEmpty()');assert.ok(run('tileMutable(...locatedTile)'));
run('preview=null');
for(const step of plans.level25.slice(0,2))perform(...step);
assert.equal(run('curScore().eco.metrics.corridor'),0);
run('selTool=choices.indexOf("tree");showPreview(3,2)');
assert.equal(run('curScore().eco.metrics.corridor'),0);
assert.equal(run('preview.ecoAfter.metrics.corridor'),1);
assert.equal(run('preview.ecoAfter.metrics.migration'),0);
assert.ok(get("terrainPanel").innerHTML.includes("→"));
run('confirmPlace();drawWorld(16)');
assert.equal(run('curScore().eco.metrics.corridor'),1);
assert.equal(run('curScore().eco.metrics.migration'),0);
perform(...plans.level25[3]);
assert.equal(run('curScore().eco.metrics.migration'),1);
assert.ok(run('creatures.some(c=>c.route&&c.route.length===5)'));
assert.ok(run('curScore().eco.routes[0].path.every((k,i,a)=>!i||k.split(",").map(Number).reduce((d,p,j)=>d+Math.abs(p-Number(a[i-1].split(",")[j])),0)===1)'));
run('var migrant=creatures.find(c=>c.route);worldTime=migrant.wait+1;updateCreature(migrant,16)');
assert.ok(run('migrant.target&&migrant.target[0]===1&&migrant.target[1]===2'),"deer moves along route immediately, one adjacent step");
get("threeStarKeep").onclick();
run('selTool=3;showPreview(2,2)');
assert.equal(run('preview.ecoAfter.metrics.corridor'),0);
assert.equal(run('preview.ecoAfter.metrics.migration'),0);
run('confirmPlace();drawWorld(16)');
assert.equal(run('curScore().eco.metrics.corridor'),0);
assert.ok(run('!creatures.some(c=>c.route)'),"migration stops when connectivity is lost");
const geoSaved=run('JSON.stringify({board,missionId,turn,threeStarPromptSeen})');
({run,get}=boot());run('startGame("challenge")');assert.equal(run('JSON.stringify({board,missionId,turn,threeStarPromptSeen})'),geoSaved);
assert.equal(run('terrainAt(missionId,2,0)'),"#");
const validRun=storage.get("sproutweave-challenge-v13");
const corrupt=JSON.parse(validRun);corrupt.board[0][2]="lake";storage.set("sproutweave-challenge-v13",JSON.stringify(corrupt));assert.equal(run('readChallenge()'),null);
corrupt.board[0][2]=null;corrupt.board[2][0]=null;storage.set("sproutweave-challenge-v13",JSON.stringify(corrupt));assert.equal(run('readChallenge()'),null);
storage.set("sproutweave-challenge-v13",validRun);
// Protected houses remain environmental disturbance sources, never finder targets.
run('clearChallenge();save.missionRecords.level26={cleared:true,stars:3};startGame("challenge","level27")');
perform(...plans.level27[0]);assert.equal(run('curScore().eco.metrics.pressure'),1);
assert.ok(run('removableTiles().every(([x,y])=>tileMutable(x,y))'));
run('selTool=3;showPreview(0,0);confirmPlace()');assert.equal(run('board[0][0]'),"house");
assert.equal(run('turn'),1);
run('clearChallenge();save.missionRecords.level25={cleared:true,stars:3};startGame("challenge","level26")');
run('showPreview(0,0);confirmPlace()');assert.equal(run('turn'),0);assert.ok(get("ecoNote").innerHTML.includes("淺海"));
assert.equal(run('curScore().eco.metrics.water'),1,"shoals are not lakes");
for(const lang of ["zh","en","ja","ko","es","fr"]){
 run('save.lang="'+lang+'";updateHUD();renderMissionPicker(5)');
 assert.ok(get("terrainPanel").innerHTML.includes(run("terrainText().shoal")));
 assert.ok(get("missionList").children.every(b=>!b.innerHTML.includes("undefined")));
 assert.ok(run('LEVEL_IDS.every(id=>!!levelName(id))'));
}
console.log("PASS: immutable terrain and seeded objects, no false empty/pressure finder target, corridor adjacency and forecast, reversible migration and animated movement, valid saves, six terrain locales.");

// Import a true v0.9 run and records exactly once, retain both editions independently.
run('save.lang="zh";clearChallenge();startGame("challenge","level01")');
perform(...plans.level01[0]);
const v09run=storage.get("sproutweave-challenge-v13");
const v09record=JSON.stringify({lang:"zh",sound:false,missionRecords:Object.fromEntries(Array.from({length:24},(_,i)=>["level"+String(i+1).padStart(2,"0"),{stars:3,cleared:true,best:100}])),discoveries:["ancient"],best:100});
storage.set("sproutweave-save-v09",v09record);storage.set("sproutweave-challenge-v09",v09run);
storage.delete("sproutweave-save-v13");storage.delete("sproutweave-challenge-v13");
({run,get}=boot());
assert.equal(run('campaignProgress().cleared'),24);
assert.equal(run('campaignProgress().stars'),72);
assert.equal(run('campaignProgress().next'),"level25");
assert.equal(run('missionUnlocked("level25")'),true);
assert.equal(run('missionUnlocked("level26")'),false);
run('startGame("challenge")');assert.equal(run('missionId'),"level01");assert.equal(run('turn'),1);
run('clearChallenge();startGame("challenge","level25")');assert.equal(run('missionId'),"level25");
run('clearChallenge()');({run,get}=boot());assert.equal(run('readChallenge()'),null,"old run never resurrects");
assert.equal(storage.get("sproutweave-save-v09"),v09record);assert.equal(storage.get("sproutweave-challenge-v09"),v09run);
console.log("PASS: v0.9 records and unfinished challenge import once; old version untouched; level25 unlocks from existing clears.");

// Weather changes only when a real action commits; forecasts are exact and non-mutating.
run('save.lang="zh";clearChallenge();save.missionRecords.level36={cleared:true,stars:3};startGame("challenge","level37")');
assert.equal(run('curScore().eco.weather'),"clear");
assert.ok(get("weatherPanel").innerHTML.includes("乾旱"));
const dryPlan=plans.level37;
perform(...dryPlan[0]);
run('selTool=choices.indexOf("tree");showPreview(0,0)');
assert.equal(run('curScore().eco.weather'),"clear");
assert.equal(run('preview.ecoAfter.weather'),"drought");
assert.ok(run('preview.ecoAfter.dry.has("4,4")'));
assert.ok(get("weatherPanel").innerHTML.includes("放置後"));
assert.equal(run('turn'),1);
run('confirmPlace();drawWorld(16.7)');
assert.equal(run('turn'),2);
assert.equal(run('curScore().eco.weather'),"drought");
assert.ok(run('curScore().eco.dry.has("4,4")'));
assert.equal(run('board[4][4]'),"lake");
assert.ok(run('!curScore().eco.clean.has("4,4")'));
assert.ok(run('!worldAmbient.some(a=>a.x===4&&a.y===4)'));
assert.ok(run('!curScore().eco.duckSites.has("4,4")'));
perform(4,3,"tree");
assert.ok(run('curScore().eco.clean.has("4,4")'));
assert.equal(run('curScore().eco.metrics.droughtReady'),3);
assert.equal(run('curScore().eco.metrics.droughtRecord'),3);
run('selTool=3;showPreview(4,3);confirmPlace();drawWorld(16.7)');
assert.ok(run('curScore().eco.dry.has("4,4")'));
assert.equal(run('curScore().eco.metrics.droughtRecord'),3,"historical record does not disappear");
const weatherSave=run('JSON.stringify({eventHistory,weather:curScore().eco.weather,turn,record:curScore().eco.metrics.droughtRecord})');
({run,get}=boot());run('startGame("challenge")');
assert.equal(run('JSON.stringify({eventHistory,weather:curScore().eco.weather,turn,record:curScore().eco.metrics.droughtRecord})'),weatherSave);

// Rain refills a dry lake and can flood unsheltered shoreline flowers.
// Compare the same b under each phase without changing the board.
run('clearChallenge();save.missionRecords.level37={cleared:true,stars:3};startGame("challenge","level38")');
run('selTool=choices.indexOf("rock");showPreview(0,0);confirmPlace()');
run('selTool=choices.indexOf("tree");showPreview(0,1);confirmPlace();drawWorld(16.7)');
assert.equal(run('curScore().eco.weather'),"rain");
assert.equal(run('curScore().eco.flooded.size'),2);
assert.equal(run('curScore().eco.metrics.shore'),0);
assert.equal(run('board[1][2]'),"flower");
assert.ok(run('!curScore().eco.pollinators.has("2,1")'));
run('selTool=choices.indexOf("tree");showPreview(4,2)');
assert.ok(run('preview.ecoAfter.rainShelter.has("3,2")'));
assert.ok(run('!preview.ecoAfter.flooded.has("3,2")'));
run('confirmPlace();drawWorld(16.7)');
assert.equal(run('curScore().eco.flooded.size'),1);
assert.equal(run('curScore().eco.metrics.rainShelter'),1);
assert.equal(run('curScore().eco.metrics.shore'),1);
assert.ok(run('ecoAnalyze(missionSeed("level41"),6,"level41",2).dry.size===2'));
assert.ok(run('ecoAnalyze(missionSeed("level41"),6,"level41",5).dry.size===0'));

// Two committed breeding rounds, never a preview-only or wall-clock event.
run('clearChallenge();save.missionRecords.level38={cleared:true,stars:3};startGame("challenge","level39")');
for(const step of plans.level39.slice(0,2))perform(...step);
assert.equal(run('curScore().eco.weather'),"breeding");
assert.equal(run('curScore().eco.nursery.duck.length'),2);
assert.equal(run('curScore().eco.metrics.ducklings'),0);
const breedBefore=run('JSON.stringify(eventHistory)');
run('selTool=choices.indexOf("lake");showPreview(4,2);drawWorld(16.7)');
assert.equal(run('preview.ecoAfter.metrics.ducklings'),2);
assert.equal(run('curScore().eco.metrics.ducklings'),0);
assert.equal(run('JSON.stringify(eventHistory)'),breedBefore);
run('showMenu()');({run,get}=boot());run('startGame("challenge")');
assert.equal(run('curScore().eco.metrics.ducklings'),0);
perform(...plans.level39[2]);
assert.equal(run('curScore().eco.metrics.ducklings'),2);
assert.equal(run('creatures.filter(c=>c.id==="duckling").length'),2);
run('showMenu()');({run,get}=boot());run('startGame("challenge");drawWorld(16.7)');
assert.equal(run('curScore().eco.metrics.ducklings'),2);
assert.ok(run('threeStarPromptOpen'));
get("threeStarKeep").onclick();
run('selTool=3;showPreview(2,3);confirmPlace();drawWorld(16.7)');
assert.equal(run('curScore().eco.metrics.ducklings'),1,"habitat loss removes the young animal");
assert.equal(run('creatures.filter(c=>c.id==="duckling").length'),1);
run('clearChallenge();save.missionRecords.level39={cleared:true,stars:3};startGame("challenge","level40")');
for(const step of plans.level40)perform(...step);
assert.equal(run('curScore().eco.metrics.fawns'),2);
assert.equal(run('creatures.filter(c=>c.id==="fawn").length'),2);
assert.ok(run('creatures.length<=14'));
for(const lang of ["zh","en","ja","ko","es","fr"]){
 run('save.lang="'+lang+'";updateHUD();renderMissionPicker(6)');
 assert.ok(get("weatherPanel").innerHTML.includes(run('eventText().phase[3]')));
 assert.ok(get("goalGrid").innerHTML.includes(run('ecoText().metrics.fawns[0]')));
 assert.ok(get("missionList").children.every(b=>!b.innerHTML.includes("undefined")));
 assert.ok(run('LEVEL_IDS.every(id=>!!levelName(id))'));
}
console.log("PASS: deterministic weather, exact event previews, no time-driven progression, dry lake recovery, rain flooding and shelter, drought record, two-turn breeding, visible young animals, habitat loss, reload and six event locales.");

// Existing v0.10 root/preview records and active run migrate once; old versions remain untouched.
run('clearChallenge();save.lang="zh";startGame("challenge","level01")');perform(...plans.level01[0]);
const v10run=storage.get("sproutweave-challenge-v13");
const v10record=JSON.stringify({lang:"zh",sound:false,missionRecords:Object.fromEntries(Array.from({length:36},(_,i)=>["level"+String(i+1).padStart(2,"0"),{stars:3,cleared:true,best:100}])),discoveries:["ancient"],best:100});
storage.set("sproutweave-save-v10",v10record);storage.set("sproutweave-challenge-v10",v10run);
storage.delete("sproutweave-save-v13");storage.delete("sproutweave-challenge-v13");
({run,get}=boot());
assert.equal(run('campaignProgress().cleared'),36);
assert.equal(run('campaignProgress().stars'),108);
assert.equal(run('campaignProgress().next'),"level37");
run('startGame("challenge")');assert.equal(run('missionId'),"level01");assert.equal(run('turn'),1);
run('clearChallenge();startGame("challenge","level37")');assert.equal(run('missionId'),"level37");
run('clearChallenge()');({run,get}=boot());assert.equal(run('readChallenge()'),null);
assert.equal(storage.get("sproutweave-save-v10"),v10record);assert.equal(storage.get("sproutweave-challenge-v10"),v10run);
console.log("PASS: v0.10 records and active run import once, level37 unlocked from previous clears, stable version untouched.");

// v0.11.2: all goal instructions visible, progressive hints, settings and board-local empty count.
run('save.lang="zh";clearChallenge();save.missionRecords.level24={cleared:true,stars:3};startGame("challenge","level25")');
assert.ok(get("stageLine").hidden);
assert.equal(get("stageLine").textContent,"");
assert.equal(get("boardEmpty").textContent,run('formatHint(hintText().remaining,emptyTiles().length)'));
assert.ok(!get("emptyBtn").textContent.includes(String(run('emptyTiles().length'))));
assert.equal((get("goalGrid").innerHTML.match(/class="goal-rule"/g)||[]).length,3);
assert.ok(get("goalGrid").innerHTML.includes(run('ecoText().metrics.corridor[1]')));
assert.ok(/data-goal="0" class="goal[^"]* priority"/.test(get("goalGrid").innerHTML));
for(const rule of JSON.parse(run('JSON.stringify(missionProgress(missionId,curScore().eco).map(g=>ecoText().metrics[g.key][1]))')))assert.ok(get("goalGrid").innerHTML.includes('<span class="goal-rule">'+rule+'</span>'));
assert.ok(get("ecoNote").hidden);
const boardBeforeHint=run('JSON.stringify({board,turn,eventHistory})');
run("openGoalHint(0)");
assert.equal(run('hintOpen'),true);
assert.equal(get("game").inert,true);
assert.ok(get("hintBody").innerHTML.includes(run('ecoText().metrics.corridor[1]')));
run('showPreview(...emptyTiles()[0]);confirmPlace();findEmpty()');
assert.equal(run('JSON.stringify({board,turn,eventHistory})'),boardBeforeHint);
get("hintClose").onclick();
assert.equal(run('hintOpen'),false);
assert.equal(get("game").inert,false);
run('findEmpty()');
assert.ok(run('preview'));
const previewBeforeSettings=run('JSON.stringify({x:preview.x,y:preview.y,type:preview.type,delta:preview.delta,turn})');
get("settingsBtn").onclick();
assert.equal(run('settingsOpen'),true);
assert.equal(get("game").inert,true);
assert.ok(get("seasonDescription").textContent.includes("不影響生態"));
const oldSeason=run('season');get("seasonBtn").onclick();
assert.equal(run('season'),(oldSeason+1)%4);
assert.equal(run('JSON.stringify({x:preview.x,y:preview.y,type:preview.type,delta:preview.delta,turn})'),previewBeforeSettings);
run('confirmPlace()');
assert.equal(run('turn'),0);
get("settingsClose").onclick();
assert.equal(get("game").inert,false);
get("cancelBtn").onclick();
for(const step of plans.level25)perform(...step);
assert.equal(run('threeStarPromptOpen'),true);
get("threeStarKeep").onclick();
assert.ok(!get("goalGrid").innerHTML.includes(" priority"));
assert.equal((get("goalGrid").innerHTML.match(/class="goal-rule"/g)||[]).length,3);
assert.ok(get("ecoNote").innerHTML.includes("data-hint"));
assert.ok((get("ecoNote").innerHTML.match(/class="impact-chip /g)||[]).length<=2);
run('openImpactHint()');
assert.equal(run('hintOpen'),true);
assert.ok(get("hintBody").innerHTML.includes("hint-impact"));
get("hintClose").onclick();
run('selTool=0;showPreview(2,0)');
assert.ok(!get("boardNotice").hidden);
assert.ok(get("boardNotice").textContent.includes("不可建造"));
run('clearChallenge();save.missionRecords.level36={cleared:true,stars:3};startGame("challenge","level37")');
assert.ok(get("weatherPanel").innerHTML.includes("乾旱"));
assert.ok(!get("weatherPanel").innerHTML.includes(run('eventText().rules[1]')));
run('openWeatherHint()');
assert.ok(get("hintBody").innerHTML.includes(run('eventText().rules[1]')));
get("hintClose").onclick();
run('openStatusHint()');assert.ok(get("hintBody").innerHTML.includes(run('ecoText().metrics.forest[0]')));
get("hintClose").onclick();
for(const lang of ["zh","en","ja","ko","es","fr"]){
 run('save.lang="'+lang+'";updateHUD();openGoalHint(0)');
 assert.ok(get("hintBody").innerHTML.includes(run('ecoText().metrics.droughtReady[1]')));
 for(const rule of JSON.parse(run('JSON.stringify(missionProgress(missionId,curScore().eco).map(g=>ecoText().metrics[g.key][1]))')))assert.ok(get("goalGrid").innerHTML.includes('<span class="goal-rule">'+rule+'</span>'));
 assert.equal(get("boardEmpty").textContent,run('formatHint(hintText().remaining,emptyTiles().length)'));
 get("hintClose").onclick();
 run('openSettings()');assert.equal(get("settingsTitle").textContent,run('settingsText()[0]'));get("settingsClose").onclick();
}
run('startGame("free")');assert.ok(get("missionPanel").hidden);assert.ok(!get("stageLine").hidden);assert.ok(!get("stageLine").textContent.includes("×"));assert.ok(get("emptyBtn").hidden);
console.log("PASS: compact HUD, board-local remaining cells, all three actionable goals visible, hint/impact/weather dialogs, settings modal, nonmutating seasonal appearance and six locale checks.");

// v0.12: imports v0.11.2 once (including active weather history), with both old
// save keys unchanged. Campaign and daily runs each have separate storage.
run('save.lang="zh";clearChallenge();startGame("challenge","level37")');
perform(...plans.level37[0]);
const v11run=storage.get("sproutweave-challenge-v13"),v11record=storage.get("sproutweave-save-v13");
storage.set("sproutweave-save-v11",v11record);storage.set("sproutweave-challenge-v11",v11run);
storage.delete("sproutweave-save-v13");storage.delete("sproutweave-challenge-v13");
({run,get}=boot());run('startGame("challenge")');
assert.equal(run('missionId'),"level37");assert.equal(run('turn'),1);
assert.equal(storage.get("sproutweave-save-v11"),v11record);assert.equal(storage.get("sproutweave-challenge-v11"),v11run);
const campaignActive=storage.get("sproutweave-challenge-v13"),recordsBefore=run('JSON.stringify(save.missionRecords)'),bestBefore=run('save.best');
const dailyPlans=require("./daily-plans.cjs");
assert.equal(run('LEVEL_IDS.length'),42);
assert.equal(run('dayNumber("2026-02-30")'),NaN);
assert.equal(run('dailyMissionId("not-a-date")'),null);
assert.deepEqual(runJSON('recentDailyDays("2027-01-03")'),["2027-01-03","2027-01-02","2027-01-01","2026-12-31","2026-12-30","2026-12-29","2026-12-28"]);

// One complete 56-day rotation/reflection cycle, with seven original puzzles,
// all transformed terrain/corridor coordinates, deterministic offers, and a
// legal 3-star solution for every date under its specific offer stream.
let dailyActions=0;const unique=new Set(),uniqueLayouts=new Set();
const todayNum=run('dayNumber(dailyDate())');
for(let n=todayNum-55;n<=todayNum;n++){
 const day=run('dateFromDay('+n+')'),id=run('dailyMissionId("'+day+'")'),template=run('MISSIONS["'+id+'"].dailyTemplate'),variant=run('MISSIONS["'+id+'"].variant');
 unique.add(template+":"+variant);
 const start=runJSON('MISSIONS["'+id+'"]');
 uniqueLayouts.add(JSON.stringify([start.seed,start.land,start.corridors,start.goals,start.weather]));
 assert.equal(run('nextMission("'+id+'")'),null);
 assert.equal(run('missionClear("'+id+'",ecoAnalyze(missionSeed("'+id+'"),6,"'+id+'"))'),false,id);
 assert.equal(run('missionUnlocked("'+id+'")'),true);
 for(let t=0;t<start.limit;t++){
  const offers=runJSON('missionOffers("'+id+'",'+t+')');
  assert.equal(new Set(offers).size,3,id);assert.deepEqual(offers,runJSON('missionOffers("'+id+'",'+t+')'));
 }
 run('startGame("challenge","'+id+'")');
 assert.equal(run('missionId'),id);assert.equal(run('turn'),0);
 for(const [x,y,type] of dailyPlans[template]){
  const [a,b]=runJSON('dailyTransform('+x+','+y+','+variant+')');
  perform(a,b,type);dailyActions++;
  if(run('threeStarPromptOpen'))run('continueThreeStar()');
 }
 assert.equal(run('missionStars(missionId,curScore().eco)'),3,id+":"+JSON.stringify(runJSON('curScore().eco.metrics')));
 assert.equal(run('missionClear(missionId,curScore().eco)'),true,id);
 run('endChallenge()');
 assert.equal(run('save.dailyRecords["'+day+'"].stars'),3);
 assert.equal(run('save.album["'+id+'"].stars'),3);
 assert.equal(run('JSON.stringify(save.album["'+id+'"].board)'),run('JSON.stringify(board)'));
 assert.ok(get("endCard").innerHTML.includes('id="retryBtn"'));
 assert.ok(!get("endCard").innerHTML.includes('id="nextBtn"'));
 assert.equal(run('readChallenge("'+id+'")'),null);
 assert.equal(storage.get("sproutweave-challenge-v13"),campaignActive);
 assert.equal(run('JSON.stringify(save.missionRecords)'),recordsBefore);
 assert.equal(run('save.best'),bestBefore);
}
assert.equal(unique.size,56);assert.equal(uniqueLayouts.size,56);
 assert.equal(run('albumIds("daily").length'),56);
console.log("PASS: 56 daily date variants, "+dailyActions+" legal reference actions, 168 attainable stars; no campaign progress/best-score mutations.");

// Retry and resume one day's board while preserving another day's pending run.
const today=run('dailyDate()'),yesterday=run('recentDailyDays()[1]');
const todayId=run('dailyMissionId("'+today+'")'),yesterdayId=run('dailyMissionId("'+yesterday+'")');
run('startGame("challenge","'+todayId+'")');
const dailyOpening=run('JSON.stringify({board,choices})');
const stepToday=dailyPlans[run('MISSIONS[missionId].dailyTemplate')][0],coordToday=runJSON('dailyTransform('+stepToday[0]+','+stepToday[1]+',MISSIONS[missionId].variant)');
perform(...coordToday,stepToday[2]);
const pendingToday=run('JSON.stringify(readChallenge("'+todayId+'"))');
run('showMenu();startGame("challenge","'+yesterdayId+'")');
const stepYesterday=dailyPlans[run('MISSIONS[missionId].dailyTemplate')][0],coordYesterday=runJSON('dailyTransform('+stepYesterday[0]+','+stepYesterday[1]+',MISSIONS[missionId].variant)');
perform(...coordYesterday,stepYesterday[2]);
const pendingYesterday=run('JSON.stringify(readChallenge("'+yesterdayId+'"))');
run('showMenu()');({run,get}=boot());
assert.equal(run('JSON.stringify(readChallenge("'+todayId+'"))'),pendingToday);
assert.equal(run('JSON.stringify(readChallenge("'+yesterdayId+'"))'),pendingYesterday);
run('startGame("challenge")');assert.equal(run('missionId'),"level37");assert.equal(run('turn'),1);
run('showMenu();renderDailyPicker()');assert.ok(run('dailyPickerOpen'));assert.equal(get("dailyList").children.length,7);
assert.ok(get("dailySummary").textContent.includes("7/7"));
get("dailyList").children[0].onclick();assert.equal(run('missionId'),todayId);assert.equal(run('turn'),1);
assert.equal(run('dailyPickerOpen'),false);
run('clearChallenge();startGame("challenge","'+todayId+'")');
assert.equal(run('JSON.stringify({board,choices})'),dailyOpening);
assert.equal(run('JSON.stringify(readChallenge("'+yesterdayId+'"))'),pendingYesterday);
assert.equal(storage.get("sproutweave-save-v11"),v11record);assert.equal(storage.get("sproutweave-challenge-v11"),v11run);
assert.equal(run('LEVEL_IDS.length'),42);
assert.equal(run('dailyRecordBeats({cleared:true,stars:2,best:10,bestTurns:3},{cleared:false,stars:2,best:1000,bestTurns:1})'),true);
assert.equal(run('dailyRecordBeats({cleared:true,stars:3,best:100,bestTurns:8},{cleared:true,stars:3,best:100,bestTurns:7})'),false);
assert.equal(run('dailyRecordBeats({cleared:true,stars:3,best:101,bestTurns:8},{cleared:true,stars:3,best:100,bestTurns:7})'),true);
const pastRecord=run('JSON.stringify(save.dailyRecords["'+today+'"])');
run('endChallenge()');const newRec=runJSON('save.dailyRecords["'+today+'"]'),prevRec=JSON.parse(pastRecord);
assert.equal(newRec.runs,prevRec.runs+1);assert.equal(newRec.stars,prevRec.stars);assert.equal(newRec.best,prevRec.best);assert.equal(newRec.bestTurns,prevRec.bestTurns);
run('showMenu()');
for(const lang of ["zh","en","ja","ko","es","fr"]){
 run('save.lang="'+lang+'";showMenu();renderDailyPicker()');
 assert.ok(get("btnDaily").textContent.includes(run('dailyText().title')));
 assert.ok(get("dailyTitle").textContent.includes(run('dailyText().title')));
 assert.ok(get("dailyList").children[0].innerHTML.includes(run('dailyText().names[MISSIONS[dailyMissionId(dailyDate())].dailyTemplate]')));
 assert.ok(get("dailyList").children[0].innerHTML.includes(run('dailyText().today')));
 get("dailyClose").onclick();assert.equal(run("dailyPickerOpen"),false);
}
console.log("PASS: v0.11 migration, daily date rollover/archive, two concurrent daily runs plus campaign run, reload, exact retry offers, record comparison, and six daily locales.");

// Daily three-star modal finishes the date, never advances or clears campaign.
run('save.lang="zh";clearChallenge("'+todayId+'");startGame("challenge","'+todayId+'")');
for(const [x,y,type] of dailyPlans[run('MISSIONS[missionId].dailyTemplate')]){
 const [a,b]=runJSON('dailyTransform('+x+','+y+',MISSIONS[missionId].variant)');
 perform(a,b,type);
 if(run('threeStarPromptOpen'))break;
}
assert.equal(run('threeStarPromptOpen'),true);
assert.equal(get("threeStarNext").textContent,run('dailyText().finish'));
get("threeStarNext").onclick();assert.equal(run('over'),true);assert.equal(run('missionId'),todayId);
assert.ok(get("endCard").innerHTML.includes(run('dailyText().passed')));
assert.equal(storage.get("sproutweave-challenge-v13"),campaignActive);
get("againBtn").onclick();assert.ok(run('dailyPickerOpen'));get("dailyClose").onclick();
console.log("PASS: actual daily three-star finish, result and return-to-archive actions.");

// v0.12.1: intentional line icons and existing sprite art instead of native emoji.
// Text stars and checkmarks are intentionally retained as game status symbols.
const nativeEmoji=/[\u{1F000}-\u{1FAFF}\u2600-\u2604\u2614\u2615\u2699\u26A0\u26C4\u26C5\u26F0-\u26FF\u2728\u2744\u2B50\uFE0F]/u;
const cleanText=(value,label)=>assert.ok(!nativeEmoji.test(value),label+" contains native emoji");
for(const file of fs.readdirSync(".").filter(f=>/\.(js|html)$/.test(f)))cleanText(fs.readFileSync(file,"utf8"),file);
for(const lang of ["zh","en","ja","ko","es","fr"]){
 run('save.lang="'+lang+'";showMenu();renderDailyPicker()');
 for(const id of ["btnChallenge","btnFree","btnDaily","dailyTitle","dailySummary","menuMeta"])cleanText(get(id).innerHTML+get(id).textContent,id+" "+lang);
 for(const entry of get("dailyList").children)cleanText(entry.innerHTML,lang+" daily");
 get("dailyClose").onclick();
 run('renderMissionPicker(6)');
 for(const entry of get("missionList").children)cleanText(entry.innerHTML,lang+" campaign");
 run('startGame("challenge","level42");updateHUD()');
 for(const id of ["soundBtn","guideBtn","homeBtn","settingsBtn","statusBtn"])assert.ok(get(id).innerHTML.includes("<svg"),id);
 for(const id of ["scorePill","turnPill","missionName","missionCount","weatherPanel","ecoSummary","boardEmpty","seasonBtn"])cleanText(get(id).innerHTML+get(id).textContent,id+" "+lang);
 run('save.disc=["forest"];showGuide()');
 assert.ok(get("guideCard").innerHTML.includes("assets/tree.webp"));
 cleanText(get("guideCard").innerHTML,lang+" guide");
 get("guideClose").onclick();
 run('showMenu()');
}
console.log("PASS: consistent line controls, existing guide art, and emoji-free interface in all six locales.");

// v0.13: archive actual cleared islands, immutable snapshots, ranking and free-build.
run('save.lang="zh";save.album={};showMenu();startGame("challenge","level01")');
for(const step of plans.level01)perform(...step);
run('endChallenge()');
const archived=run('JSON.stringify(save.album.level01)');
assert.ok(archived);
assert.equal(run('save.album.level01.stars'),3);
assert.ok(get("endCard").innerHTML.includes(run('albumText().earned')));
run('showMenu();startGame("challenge","level01")');
for(const step of plans.level01.slice(0,4))perform(...step);
run('endChallenge()');assert.equal(run('JSON.stringify(save.album.level01)'),archived,"weaker replay cannot replace");
run('showMenu();startGame("challenge","level01");endChallenge()');assert.equal(run('JSON.stringify(save.album.level01)'),archived,"failed runs not collected");
run('showMenu();openAlbum()');assert.equal(run('albumOpen'),true);assert.equal(get("menu").inert,true);assert.equal(get("albumList").children.length,1);assert.equal(run('albumSelected'),"level01");assert.equal(run('pausedWorld'),true);
assert.ok(get("albumIslandTitle").textContent.includes(run('levelName("level01")')));
get("albumClose").onclick();assert.equal(get("menu").inert,false);assert.equal(run('pausedWorld'),false);
run('startGame("free");save.free=null;board=emptyBoard(6);ages=emptyBoard(6).map(r=>r.map(()=>0));N=6;bonusScore=0;turn=0;invalidateBoard();collectFreeIsland()');
assert.equal(run('albumIds("free").length'),0);
run('selTool="tree";showPreview(0,0);confirmPlace();collectFreeIsland()');
assert.equal(run('albumIds("free").length'),1);
const freeId=run('albumIds("free")[0]'),freeBoard=run('JSON.stringify(save.album[albumIds("free")[0]].board)');
run('collectFreeIsland()');assert.equal(run('albumIds("free").length'),1);
run('selTool="flower";showPreview(1,0);confirmPlace();collectFreeIsland()');assert.equal(run('albumIds("free").length'),2);assert.equal(run('JSON.stringify(save.album["'+freeId+'"].board)'),freeBoard);
run('showMenu();openAlbum();albumFilter="free";renderAlbum()');
const removing=run('albumSelected');get("albumRemove").onclick();assert.ok(run('save.album["'+removing+'"]'));get("albumRemove").onclick();assert.ok(!run('save.album["'+removing+'"]'));
get("albumCloseX").onclick();({run,get}=boot());
assert.equal(run('JSON.stringify(save.album.level01)'),archived);assert.equal(run('albumIds("free").length'),1);
for(const lang of ["zh","en","ja","ko","es","fr"]){
 run('save.lang="'+lang+'";showMenu();openAlbum()');
 assert.equal(get("albumTitle").textContent,run('albumText().title'));
 assert.ok(get("albumExport").textContent.length>0);cleanText(get("albumTitle").textContent+get("albumIntro").textContent,lang+" album");
 get("albumClose").onclick();
}
// One-time v0.12 import of records, settings and both save families.
run('save.lang="fr";showMenu();startGame("challenge","level01")');perform(...plans.level01[0]);
run('showMenu();startGame("challenge","'+todayId+'")');
const dailyStep=dailyPlans[run('MISSIONS[missionId].dailyTemplate')][0],dailyCoord=runJSON('dailyTransform('+dailyStep[0]+','+dailyStep[1]+',MISSIONS[missionId].variant)');perform(...dailyCoord,dailyStep[2]);
run('showMenu()');
const oldV12=storage.get("sproutweave-save-v13"),oldV12Campaign=storage.get("sproutweave-challenge-v13"),oldV12Daily=storage.get("sproutweave-daily-runs-v13");
storage.set("sproutweave-save-v12",oldV12);storage.set("sproutweave-challenge-v12",oldV12Campaign);storage.set("sproutweave-daily-runs-v12",oldV12Daily);
storage.delete("sproutweave-save-v13");storage.delete("sproutweave-challenge-v13");storage.delete("sproutweave-daily-runs-v13");
({run,get}=boot());
assert.equal(run('save.lang'),"fr");assert.equal(run('readChallenge().turn'),1);assert.equal(run('readChallenge("'+todayId+'").turn'),1);
assert.equal(run('JSON.stringify(save.dailyRecords)'),JSON.stringify(JSON.parse(oldV12).dailyRecords));assert.equal(run('Object.keys(save.album).length'),0,"old records cannot recreate islands");
run('startGame("challenge","level01")');assert.equal(run('turn'),1);
assert.equal(storage.get("sproutweave-save-v12"),oldV12);assert.equal(storage.get("sproutweave-challenge-v12"),oldV12Campaign);assert.equal(storage.get("sproutweave-daily-runs-v12"),oldV12Daily);
console.log("PASS: actual collected islands, weaker/failed replay protection, immutable free snapshots, duplicates, confirmed removal, read-only painting, six locales, v0.12 migration and preserved saves.");
