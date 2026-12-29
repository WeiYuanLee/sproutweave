"use strict";
// Region art is a single lazy-loaded atlas. No continuous map render loop.
const WORLD_TEXT={
zh:["復育世界","拖曳地圖 · 雙指縮放 · 點選島嶼","尚未復育","復育中","已復育","完美復育","尚未解鎖","返回群島地圖","前往目前群島","復育進度","群島復育完成！","新的航線已開啟","縮小","放大","重設地圖","關卡","島嶼復育進度","下一座群島等著你"],
en:["Restore the world","Drag to explore · Pinch to zoom · Select an island","Unrestored","Restoring","Restored","Fully mastered","Locked","Back to world map","Go to current region","Restoration","Island restored!","A new sea route opens","Zoom out","Zoom in","Reset map","Levels","Islands restored","Another island awaits"],
ja:["世界を再生","ドラッグで移動 · ピンチで拡大 · 島を選択","未再生","再生中","再生完了","完全再生","未解放","群島マップへ","現在の群島へ","再生進捗","群島の再生完了！","新たな航路が開通","縮小","拡大","地図をリセット","ステージ","群島の再生進捗","次の群島へ"],
ko:["세계를 복원","끌어서 이동 · 두 손가락 확대 · 섬 선택","미복원","복원 중","복원 완료","완벽 복원","잠김","군도 지도로","현재 군도로","복원 진행률","군도 복원 완료!","새 항로가 열렸습니다","축소","확대","지도 초기화","레벨","군도 복원 진행률","다음 섬이 기다립니다"],
es:["Restaura el mundo","Arrastra · Pellizca para ampliar · Elige una isla","Sin restaurar","En restauración","Restaurada","Perfecta","Bloqueada","Volver al mapa","Ir a la región actual","Restauración","¡Isla restaurada!","Se abre una nueva ruta","Alejar","Acercar","Restablecer mapa","Niveles","Islas restauradas","Otra isla te espera"],
fr:["Restaurez le monde","Glissez · Pincez pour zoomer · Choisissez une île","Non restaurée","En restauration","Restaurée","Parfaite","Verrouillée","Retour à la carte","Région actuelle","Restauration","Île restaurée !","Une nouvelle route s'ouvre","Dézoomer","Zoomer","Réinitialiser","Niveaux","Îles restaurées","Une autre île vous attend"]
};
const worldText=()=>WORLD_TEXT[save.lang]||WORLD_TEXT.en;
const WORLD_DESKTOP=[[12,28],[32,16],[49,32],[67,16],[87,29],[88,68],[68,78],[48,60],[29,78],[12,64]];
const WORLD_MOBILE=[[25,9],[74,16],[27,27],[75,34],[25,45],[75,52],[27,63],[75,70],[25,81],[73,88]];
const WORLD_PALETTE=["#a8c780","#4b9b5c","#63b9ad","#c0ae72","#8495a4","#70a976","#588d9e","#5c9956","#d6bd85","#77b88b"];
let worldMapView={scale:1,x:0,y:0},worldMapObserver=null,worldMapCleanup=null,worldUnlockPulse=-1;
function worldRegion(i){
 const ids=LEVEL_IDS.slice(i*6,i*6+6),done=ids.filter(id=>save.missionRecords[id]?.cleared).length,stars=ids.reduce((s,id)=>s+(save.missionRecords[id]?.stars||0),0),unlocked=ids.some(missionUnlocked);
 return {ids,done,stars,unlocked,perfect:done===6&&stars===18,complete:done===6};
}
function worldRegionStatus(r){const w=worldText();return w[!r.unlocked?6:r.perfect?5:r.complete?4:r.done?3:2]}
function worldCurrentRegion(){return Math.max(0,Math.floor(LEVEL_IDS.indexOf(campaignProgress().next)/6))}
function worldOpenMap(){
 if(worldMapCleanup)worldMapCleanup();
 const modal=$("missionModal"),tabs=$("campaignTabs"),w=worldText(),current=worldCurrentRegion();
 modal.classList.add("world-view");modal.classList.remove("world-detail");
 $("missionTitle").textContent=w[0];$("missionIntro").hidden=true;
 $("worldDetail").hidden=true;$("worldToolbar").hidden=false;$("worldBack").hidden=true;
 $("worldHint").textContent=w[1];$("worldCurrent").textContent=w[8]+" · "+extraText()[5+current];
 $("worldCurrent").onclick=()=>renderMissionPicker(current);
 $("campaignWarn").hidden=true;$("missionList").hidden=true;
 tabs.hidden=false;tabs.innerHTML="";
 const viewport=document.createElement("div");viewport.className="world-viewport";viewport.setAttribute("aria-label",w[1]);
 const layer=document.createElement("div");layer.className="world-layer";
 const sea=document.createElement("canvas");sea.className="world-sea";sea.setAttribute("aria-hidden","true");layer.appendChild(sea);
 const nodes=[];
 for(let i=0;i<10;i++){
  const r=worldRegion(i),b=document.createElement("button");b.type="button";b.className="world-node"+(i===current?" current":"")+(r.complete?" restored":"")+(r.perfect?" perfect":"")+(!r.unlocked?" locked":"")+(i===worldUnlockPulse?" just-unlocked":"");
  b.dataset.region=String(i);b.style.setProperty("--growth",r.done/6);b.style.setProperty("--island",WORLD_PALETTE[i]);
  b.setAttribute("aria-label",extraText()[5+i]+" · "+worldRegionStatus(r)+" · "+r.done+"/6 · "+r.stars+"/18");
  const art=document.createElement("span");art.className="world-art";art.style.setProperty("--pos-x",String((i%5)*25)+"%");art.style.setProperty("--pos-y",String(Math.floor(i/5)*100)+"%");
  art.innerHTML='<span class="world-land"></span><span class="world-life"></span><span class="world-fog"></span>';
  const label=document.createElement("span");label.className="world-label";label.innerHTML='<b>'+extraText()[5+i]+'</b><small>'+ (r.perfect?'★ ':r.complete?'✓ ':'')+r.done+'/6'+(!r.unlocked?' · '+w[6]:'')+'</small>';
  b.appendChild(art);b.appendChild(label);b.onclick=()=>renderMissionPicker(i);
  layer.appendChild(b);nodes.push(b);
 }
 worldUnlockPulse=-1;
 viewport.appendChild(layer);tabs.appendChild(viewport);
 const controls=document.createElement("div");controls.className="world-controls";
 for(const [symbol,label,delta] of [["−",w[12],-.35],["+",w[13],.35],["↺",w[14],0]]){
  const b=document.createElement("button");b.type="button";b.textContent=symbol;b.setAttribute("aria-label",label);b.title=label;
  b.onclick=()=>{if(delta)zoom(worldMapView.scale+delta,viewport.clientWidth/2,viewport.clientHeight/2);else{worldMapView={scale:1,x:0,y:0};apply()}};controls.appendChild(b);
 }
 tabs.appendChild(controls);
 const legend=document.createElement("div");legend.className="world-legend";legend.innerHTML='<span class="unrestored">'+w[2]+'</span><span class="growing">'+w[3]+'</span><span class="restored">'+w[4]+'</span><span class="mastered">'+w[5]+'</span>';tabs.appendChild(legend);
 const clamp=(n,min,max)=>Math.max(min,Math.min(n,max));
 function apply(){const {scale}=worldMapView,W=viewport.clientWidth,H=viewport.clientHeight;worldMapView.x=clamp(worldMapView.x,W*(1-scale),0);worldMapView.y=clamp(worldMapView.y,H*(1-scale),0);layer.style.transform='translate('+worldMapView.x+'px,'+worldMapView.y+'px) scale('+scale+')';controls.children[0].disabled=scale<=1.001;controls.children[1].disabled=scale>=2.5}
 function zoom(s,x,y){s=clamp(s,1,2.5);const k=s/worldMapView.scale;worldMapView.x=x-(x-worldMapView.x)*k;worldMapView.y=y-(y-worldMapView.y)*k;worldMapView.scale=s;apply()}
 function paint(){
  const W=viewport.clientWidth,H=viewport.clientHeight;if(!W||!H)return;
  const compact=W<650,P=compact?WORLD_MOBILE:WORLD_DESKTOP,dpr=Math.min(window.devicePixelRatio||1,2);
  sea.width=Math.round(W*dpr);sea.height=Math.round(H*dpr);
  const ctx=sea.getContext("2d");if(!ctx)return;ctx.scale(dpr,dpr);
  const gradient=ctx.createLinearGradient(0,0,W,H);gradient.addColorStop(0,"#8bc6bd");gradient.addColorStop(.47,"#3a939f");gradient.addColorStop(1,"#1b576e");ctx.fillStyle=gradient;ctx.fillRect(0,0,W,H);
  // Static ocean texture and coastal shallows; path only displays unlocked routes brightly.
  for(let i=0;i<80;i++){const a=(Math.sin(i*127.1)*43758.5453)%1,b=(Math.sin(i*73.3+3)*13758.23)%1,x=Math.abs(a)*W,y=Math.abs(b)*H;ctx.strokeStyle=i%4===0?"#d3f1d92a":"#e0f6e51a";ctx.lineWidth=i%4===0?1.5:1;ctx.beginPath();ctx.ellipse(x,y,9+(i%9)*2,2+(i%3),-.12,Math.PI,Math.PI*1.8);ctx.stroke()}
  for(let i=0;i<10;i++){const [px,py]=P[i],x=px*W/100,y=py*H/100;const rr=compact?W*.185:W*.09;const g=ctx.createRadialGradient(x,y,0,x,y,rr);g.addColorStop(0,"#b1d8b855");g.addColorStop(1,"#c1eee000");ctx.fillStyle=g;ctx.fillRect(x-rr,y-rr,rr*2,rr*2);nodes[i].style.left=px+"%";nodes[i].style.top=py+"%"}
  for(let i=1;i<10;i++){const [ax,ay]=P[i-1],[bx,by]=P[i],x=ax*W/100,y=ay*H/100,X=bx*W/100,Y=by*H/100,open=worldRegion(i).unlocked;
   ctx.beginPath();ctx.moveTo(x,y);ctx.quadraticCurveTo((x+X)/2+(compact?0:15),(y+Y)/2+(compact?12:-30),X,Y);ctx.lineWidth=open?2.4:1.3;ctx.strokeStyle=open?"#f8e3a5d9":"#d8e9dd60";ctx.setLineDash(open?[4,5]:[2,7]);ctx.stroke();
  }
  ctx.setLineDash([]);apply();
 }
 let pointers=new Map(),dragged=false,start=null,blockUntil=0;
 function coords(e){const r=viewport.getBoundingClientRect();return {x:e.clientX-r.left,y:e.clientY-r.top}}
 function down(e){if(e.button!==0&&e.pointerType==="mouse")return;pointers.set(e.pointerId,coords(e));if(pointers.size===1){dragged=false;start=coords(e)}else if(pointers.size===2){dragged=true;for(const id of pointers.keys())try{viewport.setPointerCapture(id)}catch{}}}
 function move(e){if(!pointers.has(e.pointerId))return;const before=pointers.get(e.pointerId),now=coords(e),old=[...pointers.values()];pointers.set(e.pointerId,now);
  if(pointers.size===2){const a=old[0],b=old[1],c=[...pointers.values()][0],d=[...pointers.values()][1];const dist=Math.hypot(a.x-b.x,a.y-b.y),nd=Math.hypot(c.x-d.x,c.y-d.y);if(dist>0){zoom(worldMapView.scale*nd/dist,(a.x+b.x)/2,(a.y+b.y)/2);worldMapView.x+=(c.x+d.x-a.x-b.x)/2;worldMapView.y+=(c.y+d.y-a.y-b.y)/2;apply()}return}
  if(!dragged&&start&&Math.hypot(now.x-start.x,now.y-start.y)>7){dragged=true;try{viewport.setPointerCapture(e.pointerId)}catch{}}
  if(dragged){worldMapView.x+=now.x-before.x;worldMapView.y+=now.y-before.y;apply()}
 }
 function up(e){if(!pointers.has(e.pointerId))return;pointers.delete(e.pointerId);if(dragged)blockUntil=performance.now()+350;if(!pointers.size)start=null}
 function click(e){if(performance.now()<blockUntil){e.preventDefault();e.stopImmediatePropagation()}}
 viewport.addEventListener("pointerdown",down);viewport.addEventListener("pointermove",move);viewport.addEventListener("pointerup",up);viewport.addEventListener("pointercancel",up);viewport.addEventListener("lostpointercapture",up);viewport.addEventListener("click",click,true);
 viewport.addEventListener("wheel",e=>{if(!e.ctrlKey&&!e.metaKey)return;e.preventDefault();const p=coords(e);zoom(worldMapView.scale*Math.exp(-e.deltaY*.005),p.x,p.y)},{passive:false});
 worldMapView={scale:1,x:0,y:0};
 if(typeof ResizeObserver!=="undefined"){worldMapObserver=new ResizeObserver(paint);worldMapObserver.observe(viewport)}
 requestAnimationFrame(paint);
 worldMapCleanup=()=>{worldMapObserver?.disconnect();worldMapObserver=null;worldMapCleanup=null};
}
function worldShowDetail(page){
 if(worldMapCleanup)worldMapCleanup();
 const w=worldText(),r=worldRegion(page);
 $("missionModal").classList.remove("world-view");$("missionModal").classList.add("world-detail");
 $("missionTitle").textContent=extraText()[5+page];$("missionIntro").hidden=false;
 $("worldToolbar").hidden=true;$("worldBack").hidden=false;$("worldBack").textContent="‹ "+w[7];$("worldBack").onclick=()=>renderMissionPicker();
 $("campaignTabs").hidden=true;$("missionList").hidden=false;$("worldDetail").hidden=false;
 $("worldDetail").innerHTML='<div class="world-detail-art" style="--pos-x:'+((page%5)*25)+'%;--pos-y:'+Math.floor(page/5)*100+'%;--growth:'+r.done/6+'"><span class="world-land"></span><span class="world-life"></span><span class="world-fog"></span></div><div><strong>'+worldRegionStatus(r)+'</strong><p>'+w[9]+' '+r.done+'/6 · ★ '+r.stars+'/18</p><div class="world-meter"><i style="width:'+r.done/6*100+'%"></i></div></div>';
 $("missionList").scrollTop=0;
}
function worldRegionReward(page){
 const w=worldText(),r=worldRegion(page),next=page<9;
 if(next)worldUnlockPulse=page+1;
 return '<div class="world-reward" role="status"><div class="world-detail-art" style="--pos-x:'+((page%5)*25)+'%;--pos-y:'+Math.floor(page/5)*100+'%;--growth:1"><span class="world-land"></span><span class="world-life"></span></div><div><strong>'+w[10]+'</strong><p>'+extraText()[5+page]+' · '+r.done+'/6</p>'+(next?'<small>'+w[11]+' · '+extraText()[6+page]+'</small>':'')+'</div></div>';
}
