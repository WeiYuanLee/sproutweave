const vm=require("node:vm"),fs=require("node:fs"),assert=require("node:assert/strict");
const storage=new Map([["sproutweave-save",JSON.stringify({best:1690,lang:"zh",sound:false,free:null})],["sproutweave-challenge-v1","legacy-session"]]);
const oldSave=storage.get("sproutweave-save");
function boot(release){
 const canvasCtx=new Proxy({}, {get(t,k){if(k==="createLinearGradient"||k==="createRadialGradient")return ()=>({addColorStop(){}});return t[k]||(()=>{})}});
 let active=null;
 function el(id){const classes=new Set();let html="";return{tagName:"BUTTON",focus(){active=this},click(){this.onclick?.()},contains(){return true},style:{setProperty(){}},dataset:{},className:"",classList:{add(k){classes.add(k)},remove(k){classes.delete(k)},contains(k){return classes.has(k)},toggle(k,b){b?classes.add(k):classes.delete(k)}},children:[],getContext(){return canvasCtx},appendChild(e){this.children.push(e)},setAttribute(k,v){if(k==="data-goal")this.dataset.goal=v},addEventListener(){},get innerHTML(){return html},set innerHTML(v){html=v;this.children=[]},textContent:"",getBoundingClientRect(){return {left:0,top:0,width:760,height:590}}}}
 const els=new Map(),get=id=>{if(!els.has(id))els.set(id,el(id));return els.get(id)};
 const context=vm.createContext({console,Date,Math,performance,Image:class{constructor(){this.complete=false}},matchMedia:()=>({matches:false}),document:{get activeElement(){return active},getElementById:get,createElement:el,documentElement:{lang:""},hidden:false,addEventListener(){},querySelector(){return null}},window:{addEventListener(){}},localStorage:{getItem:k=>storage.get(k),setItem:(k,v)=>storage.set(k,v),removeItem:k=>storage.delete(k)},requestAnimationFrame:()=>1,cancelAnimationFrame(){},setTimeout:()=>1,clearTimeout(){},setInterval:()=>1,clearInterval(){}});
 vm.runInContext("const RELEASE="+release+";",context);
 for(const name of ["levels.js","progression.js","daily.js","ecology.js","terrain-ui.js","event-ui.js","eco-ui.js","world-map.js","campaign-ui.js","daily-ui.js","hint-ui.js","ui-icons.js","scene.js","album.js","game.js"])vm.runInContext(fs.readFileSync(name,"utf8"),context,{filename:name});
 return {run:s=>vm.runInContext(s,context),get};
}


let {run,get}=boot(20);
const j=s=>JSON.parse(run("JSON.stringify("+s+")"));
run('startGame("challenge","level01")');
const before=j('({board,ages,turn,actions,season,choices,bonusScore,eventHistory,score:curScore().score,stats:undoStats()})');
run('showPreview(...emptyTiles()[0]);confirmPlace()');
assert.equal(run('turn'),1);assert.equal(get("undoBtn").disabled,false);
({run,get}=boot(20));run('startGame("challenge","level01")');assert.equal(run('validUndo(undoStep)'),true);
run('undoPlacement()');assert.deepEqual(j('({board,ages,turn,actions,season,choices,bonusScore,eventHistory,score:curScore().score,stats:undoStats()})'),before);
assert.equal(run('undoStep'),null);
run('showPreview(...emptyTiles()[0]);guardedKeyboard({type:"keydown",key:"Escape",preventDefault(){}})');assert.equal(run('preview'),null);
run('showPreview(...emptyTiles()[0]);confirmPlace();openRunDialog("restart")');assert.equal(run('runDialog'),"restart");get("runSafe").onclick();assert.equal(run('turn'),1);
run('openRunDialog("restart")');get("runAccept").onclick();assert.equal(run('turn'),0);assert.equal(run('undoStep'),null);
const plan=require("./level-plans.cjs").level01;
for(const [x,y,type] of plan){run('selTool=choices.indexOf("'+type+'");showPreview('+x+','+y+');confirmPlace()');if(run('threeStarPromptOpen')||run('runDialog'))break}
assert.equal(run('threeStarPromptOpen'),true);assert.equal(run('document.activeElement===$("threeStarKeep")'),true);
run('guardedKeyboard({type:"keydown",key:" ",repeat:false,preventDefault(){},stopImmediatePropagation(){}});guardedKeyboard({type:"keydown",key:"Enter",repeat:true,preventDefault(){},stopImmediatePropagation(){}})');
assert.equal(run('threeStarPromptOpen'),true);assert.equal(run('over'),false);
run('keyGuardUntil=0;guardedKeyboard({type:"keydown",key:" ",repeat:false,preventDefault(){},stopImmediatePropagation(){}})');
assert.equal(run('threeStarPromptOpen'),false);assert.equal(run('over'),false);
run('undoPlacement()');assert.equal(run('missionStars(missionId,curScore().eco)<3'),true);
run('clearChallenge();startGame("challenge","level01");while(!atRunLimit()){showPreview(...emptyTiles()[0]);confirmPlace();if(threeStarPromptOpen)continueThreeStar()}');
assert.equal(run('runDialog'),"limit");assert.equal(run('over'),false);const max=run('turn');
({run,get}=boot(20));run('startGame("challenge","level01")');assert.equal(run('runDialog'),"limit");get("runSafe").onclick();assert.equal(run('turn'),max-1);
run('showPreview(...emptyTiles()[0]);confirmPlace()');get("runAccept").onclick();assert.equal(run('over'),true);assert.equal(run('readChallenge()'),null);
run('clearChallenge();startGame("challenge","level01");board=emptyBoard(N);board[2][2]="lake";board[2][3]="tree";board[3][2]="tree";board[3][3]="tree";invalidateBoard();drawWorld(16)');
assert.equal(run('lakeCovered(board,N,2,2)'),true);
assert.deepEqual(j('hitWorldTile(iso(2,2,N).cx,iso(2,2,N).cy)'),[2,2]);
run('worldHits=[];recordTile=[3,2];addWorldHit(400,300,100,100);recordTile=[3,3];addWorldHit(400,300,80,80);recordTile=null');
assert.deepEqual(j('hitWorldTile(400,260)'),[3,3]);
console.log("PASS P0: undo + reload, restart cancel/confirm, Esc, modal guard and safe focus, last-turn undo/settlement, lake overlay hit and painter order.");
