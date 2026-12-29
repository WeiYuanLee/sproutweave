const vm=require("node:vm"),fs=require("node:fs"),assert=require("node:assert/strict");
const storage=new Map([["sproutweave-save",JSON.stringify({best:1690,lang:"zh",sound:false,free:null})],["sproutweave-challenge-v1","legacy-session"]]);
const oldSave=storage.get("sproutweave-save");
function boot(){
 const canvasCtx=new Proxy({}, {get(t,k){if(k==="createLinearGradient"||k==="createRadialGradient")return ()=>({addColorStop(){}});return t[k]||(()=>{})}});
 function el(id){const classes=new Set();return{style:{},className:"",classList:{add(k){classes.add(k)},remove(k){classes.delete(k)},contains(k){return classes.has(k)},toggle(k,b){b?classes.add(k):classes.delete(k)}},children:[],getContext(){return canvasCtx},appendChild(e){this.children.push(e)},setAttribute(){},addEventListener(){},innerHTML:"",textContent:"",getBoundingClientRect(){return {left:0,top:0,width:760,height:590}}}}
 const els=new Map(),get=id=>{if(!els.has(id))els.set(id,el(id));return els.get(id)};
 const context=vm.createContext({console,Date,Math,performance,Image:class{constructor(){this.complete=false}},matchMedia:()=>({matches:false}),document:{getElementById:get,createElement:el,documentElement:{lang:""},hidden:false,addEventListener(){},querySelector(){return null}},window:{addEventListener(){}},localStorage:{getItem:k=>storage.get(k),setItem:(k,v)=>storage.set(k,v),removeItem:k=>storage.delete(k)},requestAnimationFrame:()=>1,cancelAnimationFrame(){},setTimeout:()=>1,clearTimeout(){},setInterval:()=>1,clearInterval(){}});
 for(const name of ["ecology.js","eco-ui.js","scene.js","game.js"])vm.runInContext(fs.readFileSync(name,"utf8"),context,{filename:name});
 return {run:s=>vm.runInContext(s,context),get};
}
let {run,get}=boot();
assert.equal(run('save.lang'),"zh");assert.equal(run('save.sound'),false);assert.equal(run('save.best'),0);
assert.equal(run('missionUnlocked("spirit")'),false);
assert.equal(run('ecoAnalyze(emptyBoard(6)).metrics.forest'),0);
// Each objective has legal layouts within 24 actions.
const plans={
 forest:[...Array.from({length:6},(_,i)=>[i,0,"tree"]),[0,1,"lake"],[1,1,"lake"],[3,1,"rock"],[4,1,"rock"]],
 wetland:[...Array.from({length:5},(_,i)=>[i,1,"lake"]),...Array.from({length:4},(_,i)=>[i,2,"flower"])],
 village:[[0,0,"house"],[2,0,"house"],[0,3,"house"],[2,3,"house"],[1,0,"tree"],[1,3,"tree"],[0,1,"flower"],[2,1,"flower"],[0,4,"flower"],[2,4,"flower"],...Array.from({length:5},(_,i)=>[4,i,"tree"]),[5,3,"lake"],[5,4,"lake"],[5,5,"lake"]],
 spirit:[...Array.from({length:6},(_,i)=>[i,0,"tree"]),...Array.from({length:4},(_,i)=>[i,1,"flower"]),...Array.from({length:4},(_,i)=>[i,3,"lake"])]
};
function layout(plan){const b=Array.from({length:6},()=>Array(6).fill(null));for(const [x,y,t] of plan)b[y][x]=t;return b}
for(const [id,plan] of Object.entries(plans)){
 assert.ok(plan.length<=24);assert.equal(run(`missionStars("${id}",ecoAnalyze(${JSON.stringify(layout(plan))}))`),3,id);
 for(let i=0;i<24;i++)assert.equal(run(`new Set(missionOffers("${id}",${i})).size`),3)
}
// Seeded offer replay: even with an unavailable required piece counting as a skipped turn,
 // every preplanned legal layout remains reachable across many offer sequences.
 for(const [id,plan] of Object.entries(plans)){
  for(let seed=1;seed<=100;seed++){
   const pending=plan.map(p=>p[2]);let state=seed;
   for(let t=0;t<24&&pending.length;t++){
    const offers=run(`missionOffers("${id}",${t},(()=>{let s=${state};return()=>{s=(Math.imul(s,1664525)+1013904223)>>>0;return s/4294967296}})())`);
    state=(Math.imul(state,1664525)+1013904223)>>>0;
    const i=pending.findIndex(v=>offers.includes(v));if(i>=0)pending.splice(i,1);
   }
   assert.equal(pending.length,0,id+" offer seed "+seed);
  }
 }
// Challenge pressure, lost habitat, preview without mutation, then actual render and creature removal.
run('startGame("challenge","forest")');
run(`board=${JSON.stringify(layout(plans.forest))};ages=emptyBoard(6).map(r=>r.map(()=>4));turn=10;actions=10;invalidateBoard();choices=["house","lake","tree"];selTool=0;updateHUD();drawWorld(16.67)`);
assert.equal(run('curScore().eco.metrics.forest'),6);
assert.equal(run('curScore().eco.metrics.deer'),2);
assert.equal(run('curScore().has.deer'),true);
assert.equal(run('creatures.some(c=>(c.id==="deer"||c.id==="goldDeer"))'),true);
const boardBefore=run('JSON.stringify(board)');
run('showPreview(2,1);drawWorld(16.67)');
assert.equal(run('JSON.stringify(board)'),boardBefore);
assert.equal(run('preview.ecoAfter.metrics.forest'),3);
assert.equal(run('preview.ecoAfter.metrics.deer'),0);
assert.equal(run('preview.impact.delta.pressure'),2);
assert.ok(get("ecoNote").innerHTML.includes("棲地干擾"));
assert.ok(get("ecoNote").innerHTML.includes("將離開"));
assert.equal(run('curScore().has.deer'),true);
run('confirmPlace();drawWorld(16.67)');
assert.equal(run('curScore().has.deer'),false);
assert.equal(run('creatures.some(c=>(c.id==="deer"||c.id==="goldDeer"))'),false);
assert.equal(run('curScore().eco.metrics.pressure'),2);
assert.equal(run('curScore().score'),run('scoreOf(board,N,bonusScore).score'));
run('showPreview(2,1)');assert.equal(run('preview'),null);assert.ok(get("ecoNote").innerHTML.includes("住宅"));
const persisted=run('JSON.stringify({missionId,board,turn,choices,ecoView})');
({run,get}=boot());assert.ok(get("btnChallenge").textContent.includes("繼續挑戰"));run('startGame("challenge")');assert.equal(run('JSON.stringify({missionId,board,turn,choices,ecoView})'),persisted);
run('findEmpty()');assert.ok(run('preview!==null'));run('drawWorld(16)');
assert.ok(run('emptyTiles().length===25'));
run('clearChallenge();startGame("challenge","forest")');
// End all clear and unlock; save old data remains untouched
run(`board=${JSON.stringify(layout(plans.forest))};turn=10;actions=10;invalidateBoard();updateHUD();endChallenge()`);
assert.equal(run('save.missionRecords.forest.stars'),3);
assert.equal(run('missionUnlocked("spirit")'),true);
assert.ok(get("endCard").innerHTML.includes("已解鎖精靈之境"));
assert.equal(storage.has("sproutweave-challenge-v08"),false);
run('endChallenge()');assert.equal(run('save.missionRecords.forest.runs'),1);
run('startGame("challenge","wetland")');
for(let i=0;i<24;i++){
 run('(()=>{const [x,y]=emptyTiles()[0];showPreview(x,y);confirmPlace();drawWorld(16)})()');
 assert.equal(run('N'),6);assert.equal(run('curScore().score'),run('scoreOf(board,N,bonusScore).score'));
}
assert.equal(run('turn'),24);assert.equal(run('over'),true);assert.equal(storage.has("sproutweave-challenge-v08"),false);
// Free build legacy behaviour preserved, with its own copy and expansion
run('showMenu();startGame("free")');
function place(x,y,type){run(`selTool="${type}";showPreview(${x},${y});confirmPlace();drawWorld(16.67)`)}
place(1,1,"tree");place(1,2,"tree");place(2,1,"tree");place(2,2,"lake");place(3,2,"lake");place(3,3,"lake");place(2,3,"flower");
assert.equal(run('curScore().has.spirit'),true);assert.equal(run('curScore().eco'),null);assert.ok(run('N>=7'));
const free=run('JSON.stringify({N,board})');run('showMenu();startGame("free")');assert.equal(run('JSON.stringify({N,board})'),free);
assert.equal(storage.get("sproutweave-save"),oldSave);assert.equal(storage.get("sproutweave-challenge-v1"),"legacy-session");
console.log("PASS: four feasible mission layouts, 96 unique offers, preview and confirmed loss of deer habitat, animal removal, tile inspection, save/restore, unlock, 24-turn automatic end, old free-build and saves preserved.");
// v0.8 restoration: seeded damaged islands, independent action budgets and visible recovery.
run('clearChallenge();startGame("challenge","restoreForest")');
assert.equal(run('turn'),0);assert.ok(run('board.flat().filter(Boolean).length>0'));
assert.equal(run('missionLimit(missionId)'),16);
assert.ok(run('curScore().eco.metrics.pressure>0'));
assert.equal(run('missionProgress(missionId,curScore().eco)[2].done'),false);
run('selTool=3;findEmpty()');
assert.ok(run('preview.type==="bulldoze"&&board[preview.y][preview.x]==="house"'));
assert.ok(run('preview.impact.delta.pressure<0'));assert.ok(get("ecoNote").innerHTML.includes("棲地干擾"));
const seedCount=run('board.flat().filter(Boolean).length');
run('confirmPlace()');assert.equal(run('turn'),1);assert.equal(run('board.flat().filter(Boolean).length'),seedCount-1);
const restoring=run('JSON.stringify({missionId,board,turn,choices})');
({run,get}=boot());run('startGame("challenge")');assert.equal(run('JSON.stringify({missionId,board,turn,choices})'),restoring);
run('selTool=3;findEmpty();confirmPlace()');
assert.equal(run('curScore().eco.metrics.pressure'),0);assert.equal(run('missionProgress(missionId,curScore().eco)[2].done'),true);
run('selTool=choices.indexOf("tree");showPreview(2,1)');
assert.ok(run('preview.ecoAfter.metrics.ancient===1&&preview.ecoAfter.metrics.rareDeer===1'));
assert.ok(get("ecoNote").innerHTML.includes("金角鹿"));
const predictedForestScore=run('curScore().score+preview.delta');
run('confirmPlace();drawWorld(16)');
assert.equal(run('curScore().score'),predictedForestScore);
assert.equal(run('missionStars(missionId,curScore().eco)'),3);
assert.ok(run('creatures.some(c=>c.id==="goldDeer")'));
assert.ok(run('save.discoveries.includes("ancient")&&save.discoveries.includes("rareDeer")'));
run('selTool=3;showPreview(2,1)');assert.equal(run('preview.ecoAfter.metrics.rareDeer'),0);
run('confirmPlace();drawWorld(16)');assert.ok(run('!creatures.some(c=>c.id==="goldDeer")'));
assert.ok(run('save.discoveries.includes("rareDeer")'));assert.equal(run('turn'),4);
run('clearChallenge();startGame("challenge","restoreWetland");selTool=3;showPreview(0,1);confirmPlace();selTool=3;showPreview(2,1);confirmPlace();selTool=choices.indexOf("lake");showPreview(2,1)');
assert.equal(run('preview.ecoAfter.metrics.lotus'),1);
assert.equal(run('preview.ecoAfter.metrics.rareDuck'),1);
run('confirmPlace();drawWorld(16)');
assert.equal(run('missionStars(missionId,curScore().eco)'),3);
assert.ok(run('creatures.some(c=>c.id==="goldDuck")'));
assert.equal(run('save.discoveries.length'),4);
for(const lang of ["zh","en","ja","ko","es","fr"]){
 run(`save.lang="${lang}";updateHUD();renderToolbar();showGuide();renderMissionPicker()`);
 assert.ok(!get("goalGrid").innerHTML.includes("undefined"));
 assert.ok(!get("guideCard").innerHTML.includes("undefined"));
 assert.ok(run('EVO_KEYS.every(k=>!!ecoText().metrics[k])'));
}
run('save.lang="zh";endChallenge()');assert.equal(run('save.missionRecords.restoreWetland.stars'),3);
assert.ok(get("endCard").innerHTML.includes("0 ≤ 0"));
assert.equal(storage.has("sproutweave-challenge-v08"),false);
run('startGame("challenge","restoreForest")');
for(let i=0;i<16;i++){run('(()=>{const [x,y]=emptyTiles()[0];showPreview(x,y);confirmPlace();drawWorld(16)})()')}
assert.equal(run('turn'),16);assert.ok(run('over'));
assert.ok(!storage.has("sproutweave-challenge-v08"));
const legacyV07=JSON.stringify({best:1234,lang:"en",sound:false,missionRecords:{forest:{stars:3,best:1234,runs:1}},free:null});
storage.set("sproutweave-save-v07",legacyV07);storage.set("sproutweave-challenge-v07","keep-this-v07-run");
storage.delete("sproutweave-save-v08");
({run,get}=boot());
assert.equal(run('save.best'),1234);
assert.equal(run('save.missionRecords.forest.stars'),3);
assert.equal(run('save.lang'),"en");
assert.equal(storage.get("sproutweave-save-v07"),legacyV07);
assert.equal(storage.get("sproutweave-challenge-v07"),"keep-this-v07-run");
console.log("PASS: two restoration puzzles, demolition and independent counters, save/resume, evolution previews, rare animal arrival/departure, persistent collection, six locales, mission finish, automatic 16-turn end, versioned migration.");

// Actual menu-selector event updates brand text in all six languages and persists it.
for(const lang of ["zh","en","ja","ko","es","fr"]){
 run('showMenu()');get("langSelMenu").value=lang;get("langSelMenu").onchange();
 assert.equal(get("brandSubtitle").textContent,run('BRAND[save.lang][0]'));
 assert.equal(get("brandTagline").textContent,run('BRAND[save.lang][1]'));
 assert.equal(run("save.lang"),lang);
}
({run,get}=boot());assert.equal(get("brandSubtitle").textContent,"Île de vie");
console.log("PASS: six-language live brand subtitle/tagline switching and persistence.");
