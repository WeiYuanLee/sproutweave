const vm=require("node:vm"),fs=require("node:fs"),assert=require("node:assert/strict");
const canvasCtx=new Proxy({}, {get(t,k){if(k==="createLinearGradient"||k==="createRadialGradient")return ()=>({addColorStop(){}});return t[k]||(()=>{})}});
function el(id){return{style:{},className:"",classList:{add(){},remove(){},contains(){return false}},children:[],getContext(){return canvasCtx},appendChild(e){this.children.push(e)},setAttribute(){},addEventListener(){},innerHTML:"",textContent:"",getBoundingClientRect(){return {left:0,top:0,width:760,height:590}}}}
const els=new Map(),get=id=>{if(!els.has(id))els.set(id,el(id));return els.get(id)};
const storage=new Map([["sproutweave-save",JSON.stringify({best:1690,lang:"zh",sound:false,disc:["forest"],animals:[],ach:[],free:null})]]);
const context=vm.createContext({console,Date,Math,performance,Image:class{constructor(){this.complete=false}},matchMedia:()=>({matches:false}),document:{getElementById:get,createElement:el,documentElement:{lang:""},hidden:false,addEventListener(){},querySelector(){return null}},window:{addEventListener(){}},localStorage:{getItem:k=>storage.get(k),setItem:(k,v)=>storage.set(k,v),removeItem:k=>storage.delete(k)},requestAnimationFrame:()=>1,cancelAnimationFrame(){},setTimeout:()=>1,clearTimeout(){},setInterval:()=>1,clearInterval(){}});
vm.runInContext(fs.readFileSync('scene.js','utf8'),context);
vm.runInContext(fs.readFileSync('game.js','utf8'),context);
function run(s){return vm.runInContext(s,context)}
assert.equal(run('save.best'),1690);
for(let i=0;i<300;i++)assert.equal(run('new Set(drawChoices()).size'),3);
run('startGame("free")');
const place=(type,x,y)=>{run(`selTool="${type}";showPreview(${x},${y});confirmPlace();drawWorld(16.67)`);assert.equal(run(`board[${y}][${x}]`),type);assert.equal(run('curScore().score'),run('scoreOf(board,N,bonusScore).score'))};
place("tree",1,1);place("tree",1,2);place("tree",2,1);assert.equal(run('curScore().has.forest'),true);
place("lake",2,2);assert.equal(run('curScore().has.duck'),true);assert.equal(run('curScore().has.deer'),true);
place("lake",3,2);place("lake",3,3);place("flower",2,3);assert.equal(run('curScore().has.spirit'),true);
place("rock",0,2);place("house",4,3);
assert.equal(run('N>=7'),true);
assert.equal(run('creatures.every(c=>c.allowed.length>0)'),true);
const initial=run('JSON.stringify({board,score:curScore().score,N})');
run('showMenu();startGame("free")');assert.equal(run('JSON.stringify({board,score:curScore().score,N})'),initial);
run('selTool="bulldoze";showPreview(1,1);confirmPlace();drawWorld(16.67)');assert.equal(run('board[1][1]'),null);assert.equal(run('curScore().score'),run('scoreOf(board,N,bonusScore).score'));
run('showMenu();startGame("challenge")');
for(let i=0;i<70&&!run('over');i++){run('(()=>{const i=board.flat().findIndex(v=>!v);if(i>=0){selTool=0;showPreview(i%N,Math.floor(i/N));confirmPlace();drawWorld(16.67)}})()');assert.equal(run('new Set(choices).size'),3);assert.equal(run('curScore().score'),run('scoreOf(board,N,bonusScore).score'));}
assert.equal(run('over'),true);assert.equal(run('board.flat().every(Boolean)'),true);
// Regression: the only empty tile is surrounded by mature trees.
assert.equal(storage.has("sproutweave-challenge-v1"),false);
run('startGame("challenge");N=8;board=Array.from({length:8},()=>Array(8).fill("tree"));board[3][3]=null;ages=Array.from({length:8},()=>Array(8).fill(20));bonusScore=40;turn=63;actions=63;choices=["lake","rock","tree"];selTool=0;invalidateBoard();saveChallenge();updateHUD();drawWorld(16.67)');
assert.equal(run('emptyTiles().length'),1);
assert.equal(get("emptyBtn").hidden,false);
assert.ok(get("emptyBtn").textContent.includes("1"));
const beforeResume=run('JSON.stringify({N,board,choices,selTool,bonusScore,turn,season})');
// Fresh page boot with the same storage, not just returning to the menu.
const reloaded=vm.createContext({...context,window:{addEventListener(){}},document:context.document});
vm.runInContext(fs.readFileSync('scene.js','utf8'),reloaded);
vm.runInContext(fs.readFileSync('game.js','utf8'),reloaded);
assert.ok(get("btnChallenge").textContent.includes("繼續挑戰"));
vm.runInContext('startGame("challenge")',reloaded);
assert.equal(vm.runInContext('JSON.stringify({N,board,choices,selTool,bonusScore,turn,season})',reloaded),beforeResume);
run('showMenu();startGame("challenge")');
assert.equal(run('JSON.stringify({N,board,choices,selTool,bonusScore,turn,season})'),beforeResume);
run('findEmpty();drawWorld(16.67)');
assert.equal(run('preview.x+"," + preview.y'),"3,3");
assert.equal(run('turn'),63);
run('confirmPlace();drawWorld(16.67)');
assert.equal(run('board[3][3]'),"lake");
assert.equal(run('turn'),64);
assert.equal(run('over'),true);
assert.equal(get("emptyBtn").hidden,true);
assert.equal(storage.has("sproutweave-challenge-v1"),false);
console.log("PASS: hidden final tile, locate preview, resume existing round, confirm and conclude at 64/64, clear saved challenge.");
console.log("PASS: 300 unique choice draws, 8 combo logic, free build/save restore, expansion, demolition, score cache parity, full challenge and render smoke test.");console.log("Final:",run('JSON.stringify({N,score:curScore().score,turn,over})'));
