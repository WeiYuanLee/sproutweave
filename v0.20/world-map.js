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
// World appreciation copy in every supported locale.
const LIVING_TEXT={
 zh:["生息世界","世界已完美復育","十座島嶼重獲生命。謝謝你，讓這片海洋再次繁盛。","欣賞我的世界","返回關卡地圖","儲存世界紀念圖","正在製作紀念圖…","無法輸出圖片，請再試一次。","世界復育完成","挑戰未滿星關卡","動態效果","返回主頁","稍後欣賞","全部群島","復育完成","匯出 PNG"],
 en:["Living World","A world fully restored","Ten islands breathe again. Thank you for bringing this ocean back to life.","Admire my world","Back to levels","Save world postcard","Creating your postcard…","Couldn't export the image. Try again.","World restored","Improve remaining stars","Motion effects","Back to home","Admire later","All islands","Restored","Export PNG"],
 ja:["生命の世界","世界の完全再生","十の島が息を吹き返しました。この海を再び豊かにしてくれてありがとう。","世界を眺める","ステージマップへ","記念画像を保存","記念画像を作成中…","画像を保存できません。再試行してください。","世界再生完了","未獲得の星に挑戦","動きの効果","ホームへ","後で眺める","すべての島","再生完了","PNG を保存"],
 ko:["살아 숨 쉬는 세계","세계 완벽 복원","열 개의 섬이 다시 살아났습니다. 이 바다를 되살려 주셔서 감사합니다.","나의 세계 감상","레벨 지도로","세계 기념 이미지 저장","기념 이미지 만드는 중…","이미지를 내보낼 수 없습니다. 다시 시도하세요.","세계 복원 완료","남은 별에 도전","움직임 효과","홈으로","나중에 감상","모든 섬","복원 완료","PNG 내보내기"],
 es:["Mundo vivo","Mundo restaurado por completo","Diez islas vuelven a respirar. Gracias por devolver la vida al océano.","Admirar mi mundo","Volver a niveles","Guardar postal del mundo","Creando tu postal…","No se pudo guardar. Inténtalo de nuevo.","Mundo restaurado","Mejorar las estrellas restantes","Animaciones","Volver al inicio","Admirar más tarde","Todas las islas","Restaurada","Exportar PNG"],
 fr:["Monde vivant","Un monde entièrement restauré","Dix îles revivent. Merci d'avoir rendu sa vie à cet océan.","Admirer mon monde","Retour aux niveaux","Enregistrer la carte souvenir","Création de la carte…","Impossible d'exporter l'image. Réessayez.","Monde restauré","Améliorer les étoiles restantes","Animations","Retour à l'accueil","Admirer plus tard","Toutes les îles","Restaurée","Exporter en PNG"]
};
const livingText=()=>LIVING_TEXT[save.lang]||LIVING_TEXT.en;
function worldPerfect(){return LEVEL_IDS.length>0&&LEVEL_IDS.every(id=>save.missionRecords[id]?.cleared&&save.missionRecords[id]?.stars===3)}
function worldNextRegion(){const p=campaignProgress();if(p.cleared===LEVEL_IDS.length){const i=LEVEL_IDS.findIndex(id=>(save.missionRecords[id]?.stars||0)<3);return i>=0?Math.floor(i/6):-1}return worldCurrentRegion()}
// Geometry is calculated from the rendered viewport. Reserve measured label space, with
// alternate columns offset by only a few pixels so that no same-column islands overlap.
function worldLayout(W,H,scenic=false){
 const compact=W<650||W/H<.88, label=scenic?0:(compact?40:42);
 const side=compact?12:22, top=compact?10:16;
 const rows=compact?5:3, gap=compact?9:13, pitch=(H-top*2)/rows;
 const art=Math.max(18,Math.floor(Math.min(compact?W*.34:W*.205,pitch-label-gap,compact?150:215)));
 const nodeWidth=Math.max(art, Math.min(compact?W*.43:W*.21,compact?150:215)), h=art+label;
 const xs=compact?[.24,.74,.29,.78,.22,.70,.28,.76,.24,.70]:[.13,.35,.59,.84,.86,.61,.36,.12,.29,.71];
 const row=compact?[0,0,1,1,2,2,3,3,4,4]:[0,0,0,0,1,1,1,1,2,2];
 const offsets=compact?[-1,1,1,-1,-1,1,1,-1,-1,1]:[-1,1,-1,1,1,-1,1,-1,0,0];
 const slack=Math.max(0,pitch-h-gap), nudge=Math.min(compact?7:13,slack*.35);
 return {compact,art,nodeWidth,label,h,positions:xs.map((x,i)=>({x:Math.max(side+nodeWidth/2,Math.min(W-side-nodeWidth/2,x*W)),y:top+(row[i]+.5)*pitch+offsets[i]*nudge})),W,H};
}
function paintWorldSea(ctx,W,H,layout,scenic){
 const grad=ctx.createLinearGradient(0,0,W,H);grad.addColorStop(0,"#91d0c9");grad.addColorStop(.36,"#378e9c");grad.addColorStop(.76,"#216a82");grad.addColorStop(1,"#164d70");ctx.fillStyle=grad;ctx.fillRect(0,0,W,H);
 const sun=ctx.createRadialGradient(W*.18,H*.12,0,W*.18,H*.12,Math.max(W,H)*.7);sun.addColorStop(0,"#f6eacc45");sun.addColorStop(1,"#f6eacc00");ctx.fillStyle=sun;ctx.fillRect(0,0,W,H);
 for(let i=0;i<105;i++){let x=Math.abs(Math.sin(i*127.1)*43758.5453%1)*W,y=Math.abs(Math.sin(i*73.3+3)*13758.23%1)*H;ctx.strokeStyle=i%4===0?"#e2f8e33b":"#d6ece625";ctx.lineWidth=i%4===0?1.5:1;ctx.beginPath();ctx.ellipse(x,y,8+i%9*2.5,1.5+i%3,-.16,Math.PI,Math.PI*1.83);ctx.stroke()}
 for(const p of layout.positions){const y=p.y-layout.label/2,r=layout.art*.68;const g=ctx.createRadialGradient(p.x,y,r*.1,p.x,y,r);g.addColorStop(0,"#b9e8c06d");g.addColorStop(.7,"#9cddd338");g.addColorStop(1,"#b1e9d000");ctx.fillStyle=g;ctx.fillRect(p.x-r,y-r,2*r,2*r)}
 if(!scenic)for(let i=1;i<10;i++){const a=layout.positions[i-1],b=layout.positions[i],ay=a.y-layout.label/2,by=b.y-layout.label/2,open=worldRegion(i).unlocked;ctx.beginPath();ctx.moveTo(a.x,ay);ctx.quadraticCurveTo((a.x+b.x)/2,(ay+by)/2+(layout.compact?7:-12),b.x,by);ctx.lineWidth=open?2:1;ctx.strokeStyle=open?"#fae5a9d5":"#d5e9df70";ctx.setLineDash(open?[4,6]:[2,7]);ctx.stroke()}ctx.setLineDash([]);
}
// Ambient canvas is deliberately low resolution and 20 FPS. It does not animate the board.
function paintWorldAmbient(ctx,W,H,time,scenic){
 ctx.clearRect(0,0,W,H);
 for(let i=0;i<12;i++){const p=(time*.00012+i*.183)%1,x=(.07+((i*71)%89)/100)*W,y=(.09+((i*37)%84)/100)*H;ctx.globalAlpha=.32*Math.sin(Math.PI*p);ctx.strokeStyle="#dcf9e9";ctx.lineWidth=1.1;ctx.beginPath();ctx.ellipse(x,y,6+p*12,1.3+p*3,0,0,Math.PI*2);ctx.stroke()}
 ctx.globalAlpha=1;
 // A tiny sailboat sails through the open water, with a short wake.
 const bx=W*(.48+.07*Math.sin(time/14000)),by=H*(.14+.72*((time/95000+.2)%1)),size=Math.max(9,Math.min(16,W/64));
 ctx.save();ctx.translate(bx,by);ctx.strokeStyle="#cceee883";ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(0,6);ctx.lineTo(-size*.5,14);ctx.moveTo(0,6);ctx.lineTo(size*.5,14);ctx.stroke();ctx.fillStyle="#82583c";ctx.beginPath();ctx.moveTo(-size*.58,2);ctx.lineTo(size*.58,2);ctx.lineTo(size*.3,6);ctx.lineTo(-size*.3,6);ctx.closePath();ctx.fill();ctx.fillStyle="#fff1c6";ctx.beginPath();ctx.moveTo(-1,-size);ctx.lineTo(-size*.54,1);ctx.lineTo(-1,1);ctx.closePath();ctx.fill();ctx.fillStyle="#ebbf78";ctx.beginPath();ctx.moveTo(1,-size*.8);ctx.lineTo(size*.48,1);ctx.lineTo(1,1);ctx.closePath();ctx.fill();ctx.restore();
 for(let i=0;i<(scenic?5:3);i++){const x=((time*.016/W+i*.12+.12)%1)*W,y=H*(.24+i*.095)+Math.sin(time*.0013+i*2)*8,flap=3+Math.sin(time*.009+i)*2;ctx.strokeStyle="#fff7ddc9";ctx.lineWidth=1.6;ctx.beginPath();ctx.moveTo(x-7,y-flap);ctx.quadraticCurveTo(x-3,y-flap-1,x,y);ctx.quadraticCurveTo(x+3,y-flap-1,x+7,y-flap);ctx.stroke()}
 // A few translucent cloud wisps drift over the sea.
 for(let i=0;i<3;i++){const x=((time*.004/W+i*.39+.14)%1)*W,y=H*(.16+i*.31),r=32+W*.025;const g=ctx.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,"#eaf4ec12");g.addColorStop(1,"#eaf4ec00");ctx.fillStyle=g;ctx.fillRect(x-r,y-r,r*2,r*2)}
}
function worldImage(src){return new Promise((resolve,reject)=>{const im=new Image();im.onload=()=>resolve(im);im.onerror=reject;im.src=src})}
async function worldExport(){
 const b=$("worldExport"),status=$("worldExportStatus"),l=livingText();if(!worldPerfect()||b.disabled)return;
 b.disabled=true;status.textContent=l[6];try{
  const im=await worldImage("assets/world-islands.webp"),portrait=$("campaignTabs").clientWidth<650;
  const W=portrait?1200:1800,H=portrait?1800:1200,header=portrait?142:128,footer=76,canvas=document.createElement("canvas");canvas.width=W;canvas.height=H;
  const ctx=canvas.getContext("2d"),mapH=H-header-footer;
  ctx.fillStyle="#143c46";ctx.fillRect(0,0,W,H);
  ctx.save();ctx.translate(0,header);const factor=portrait?3:2,layout=worldLayout(W/factor,mapH/factor,true);ctx.scale(factor,factor);paintWorldSea(ctx,W/factor,mapH/factor,layout,true);
  for(let i=0;i<10;i++){const pos=layout.positions[i],sw=im.width/5,sh=im.height/2,a=layout.art;ctx.drawImage(im,(i%5)*sw,Math.floor(i/5)*sh,sw,sh,pos.x-a/2,pos.y-a/2,a,a)}
  ctx.restore();ctx.fillStyle="#f0dfaa";ctx.font="bold 35px sans-serif";ctx.textAlign="center";ctx.fillText("SPROUTWEAVE",W/2,54);ctx.fillStyle="#f0f3e4";ctx.font="26px sans-serif";ctx.fillText(l[1],W/2,97);ctx.font="22px sans-serif";ctx.fillText("60 / 60 · ★ 180 / 180",W/2,H-29);
  const blob=await new Promise((resolve,reject)=>canvas.toBlob(b=>b?resolve(b):reject(new Error("PNG")),"image/png"));
  const url=URL.createObjectURL(blob),a=document.createElement("a");a.href=url;a.download="Sproutweave-Living-World.png";document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),30000);status.textContent="";
 }catch(e){status.textContent=l[7]}finally{b.disabled=false}
}

const WORLD_DESKTOP=[[12,24],[30,19],[49,25],[67,18],[87,27],[88,68],[68,76],[48,69],[29,75],[12,65]];
const WORLD_MOBILE=[[25,9],[74,16],[27,27],[75,34],[25,45],[75,52],[27,63],[75,70],[25,81],[73,88]];
const WORLD_PALETTE=["#a8c780","#4b9b5c","#63b9ad","#c0ae72","#8495a4","#70a976","#588d9e","#5c9956","#d6bd85","#77b88b"];
let worldMapView={scale:1,x:0,y:0},worldMapObserver=null,worldMapCleanup=null,worldUnlockPulse=-1;
function worldRegion(i){
 const ids=LEVEL_IDS.slice(i*6,i*6+6),done=ids.filter(id=>save.missionRecords[id]?.cleared).length,stars=ids.reduce((s,id)=>s+(save.missionRecords[id]?.stars||0),0),unlocked=ids.some(missionUnlocked);
 return {ids,done,stars,unlocked,perfect:done===6&&stars===18,complete:done===6};
}
function worldRegionStatus(r){const w=worldText();return w[!r.unlocked?6:r.perfect?5:r.complete?4:r.done?3:2]}
function worldCurrentRegion(){return Math.max(0,Math.floor(LEVEL_IDS.indexOf(campaignProgress().next)/6))}
function worldOpenMap(scenic=false,skipEnding=false){
 if(worldMapCleanup)worldMapCleanup();
 const modal=$("missionModal"),tabs=$("campaignTabs"),w=worldText(),l=livingText(),current=RELEASE>=20?worldNextRegion():worldCurrentRegion();
 scenic=RELEASE>=20&&scenic&&worldPerfect();
 if(RELEASE>=20){modal.classList.toggle("world-scenic",scenic);modal.classList.add("living-world");$("worldHeaderClose").hidden=false;$("worldHeaderClose").textContent="×";$("worldHeaderClose").setAttribute("aria-label",l[11]);$("worldHeaderClose").onclick=()=>{$("missionClose").onclick()};$("worldHeaderClose").title=l[11];$("worldExport").hidden=!scenic;$("worldExport").textContent=l[5];$("worldExport").onclick=worldExport;$("worldExportStatus").textContent="";$("worldEndTitle").hidden=true;stopRender();}
 modal.classList.add("world-view");modal.classList.remove("world-detail");
 $("missionTitle").textContent=scenic?l[0]:w[0];$("missionIntro").hidden=true;
 $("worldDetail").hidden=true;$("worldToolbar").hidden=false;$("worldBack").hidden=true;
 $("worldHint").textContent=w[1];$("worldCurrent").textContent=w[8]+" · "+extraText()[5+current];
 $("worldCurrent").onclick=()=>renderMissionPicker(current);
 if(RELEASE>=20){
  const perfect=worldPerfect();$("campaignSummary").hidden=scenic;
  $("worldHint").textContent=scenic?l[1]:w[1];$("worldCurrent").textContent=scenic?l[4]:perfect?l[3]:campaignProgress().cleared===LEVEL_IDS.length?l[9]:w[8]+" · "+extraText()[5+current];
  $("worldCurrent").onclick=()=>scenic?worldOpenMap(false,true):perfect?(save.worldCelebrated=true,persist(),worldOpenMap(true,true)):renderMissionPicker(current);
  $("worldMotion").hidden=false;$("worldMotion").textContent=l[10];$("worldMotion").setAttribute("aria-pressed",save.worldMotion!==false&&!reduceMotion?"true":"false");$("worldMotion").disabled=reduceMotion;
  $("worldMotion").onclick=()=>{save.worldMotion=save.worldMotion===false;persist();worldOpenMap(scenic,true)};
 }

 $("campaignWarn").hidden=true;$("missionList").hidden=true;
 tabs.hidden=false;tabs.innerHTML="";
 const viewport=document.createElement("div");viewport.className="world-viewport";viewport.setAttribute("aria-label",w[1]);
 const layer=document.createElement("div");layer.className="world-layer";
 const sea=document.createElement("canvas");sea.className="world-sea";sea.setAttribute("aria-hidden","true");layer.appendChild(sea);
 const ambiance=RELEASE>=20?document.createElement("canvas"):null;if(ambiance){ambiance.className="world-ambient";ambiance.setAttribute("aria-hidden","true");layer.appendChild(ambiance)}
 const nodes=[];
 for(let i=0;i<10;i++){
  const r=worldRegion(i),b=document.createElement("button");b.type="button";b.className="world-node"+(i===current?" current":"")+(r.complete?" restored":"")+(r.perfect?" perfect":"")+(!r.unlocked?" locked":"")+(i===worldUnlockPulse?" just-unlocked":"");
  b.dataset.region=String(i);b.style.setProperty("--growth",r.done/6);b.style.setProperty("--island",WORLD_PALETTE[i]);
  b.setAttribute("aria-label",extraText()[5+i]+" · "+worldRegionStatus(r)+" · "+r.done+"/6 · "+r.stars+"/18");
  const art=document.createElement("span");art.className="world-art";art.style.setProperty("--pos-x",String((i%5)*25)+"%");art.style.setProperty("--pos-y",String(Math.floor(i/5)*100)+"%");
  art.innerHTML='<span class="world-land"></span><span class="world-life"></span><span class="world-fog"></span>';
  const label=document.createElement("span");label.className="world-label";label.innerHTML='<b>'+extraText()[5+i]+'</b><small>'+ (r.perfect?'★ ':r.complete?'✓ ':'')+(!r.unlocked?w[6]:r.done+'/6')+'</small>';
  b.appendChild(art);b.appendChild(label);b.onclick=()=>{if(!scenic)renderMissionPicker(i)};if(scenic){b.tabIndex=-1;b.setAttribute("aria-hidden","true")}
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
 const legend=document.createElement("div");legend.className="world-legend";legend.innerHTML='<span class="unrestored">'+w[2]+'</span><span class="growing">'+w[3]+'</span><span class="restored">'+w[4]+'</span><span class="mastered">'+w[5]+'</span>';tabs.appendChild(legend);if(RELEASE>=20)legend.hidden=scenic;
 const clamp=(n,min,max)=>Math.max(min,Math.min(n,max));
 function apply(){const {scale}=worldMapView,W=viewport.clientWidth,H=viewport.clientHeight;worldMapView.x=clamp(worldMapView.x,W*(1-scale),0);worldMapView.y=clamp(worldMapView.y,H*(1-scale),0);layer.style.transform='translate('+worldMapView.x+'px,'+worldMapView.y+'px) scale('+scale+')';controls.children[0].disabled=scale<=1.001;controls.children[1].disabled=scale>=2.5}
 function zoom(s,x,y){s=clamp(s,1,2.5);const k=s/worldMapView.scale;worldMapView.x=x-(x-worldMapView.x)*k;worldMapView.y=y-(y-worldMapView.y)*k;worldMapView.scale=s;apply()}
 let ambientRaf=0,ambientLast=0,ambientLayout=null;
 function animateAmbient(ts){ambientRaf=0;if(!ambiance||document.hidden||!ambientLayout||save.worldMotion===false||reduceMotion)return;if(ts-ambientLast>=50){ambientLast=ts;paintWorldAmbient(ambiance.getContext("2d"),ambiance.width,ambiance.height,ts,scenic)}ambientRaf=requestAnimationFrame(animateAmbient)}
 function paint(){
  const W=viewport.clientWidth,H=viewport.clientHeight;if(!W||!H)return;
  const compact=W<650,P=compact?WORLD_MOBILE:WORLD_DESKTOP,dpr=Math.min(window.devicePixelRatio||1,2);
  if(RELEASE>=20){const layout=worldLayout(W,H,scenic);sea.width=Math.round(W*dpr);sea.height=Math.round(H*dpr);const ctx=sea.getContext("2d");ctx.scale(dpr,dpr);paintWorldSea(ctx,W,H,layout,scenic);
   for(let i=0;i<10;i++){const p=layout.positions[i],n=nodes[i];n.style.left=p.x+"px";n.style.top=p.y+"px";n.style.width=layout.nodeWidth+"px";n.style.setProperty("--world-size",layout.art+"px");n.style.setProperty("--world-label-height",layout.label+"px")}
   ambiance.width=W;ambiance.height=H;ambientLayout=layout;if(!reduceMotion&&save.worldMotion!==false&&!document.hidden&&!ambientRaf)ambientRaf=requestAnimationFrame(animateAmbient);apply();return}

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
 const onVisibility=()=>{if(document.hidden){if(ambientRaf)cancelAnimationFrame(ambientRaf);ambientRaf=0}else if(ambiance&&save.worldMotion!==false&&!reduceMotion&&!ambientRaf)ambientRaf=requestAnimationFrame(animateAmbient)};
 if(RELEASE>=20)document.addEventListener("visibilitychange",onVisibility);
 worldMapCleanup=()=>{worldMapObserver?.disconnect();worldMapObserver=null;if(ambientRaf)cancelAnimationFrame(ambientRaf);ambientRaf=0;document.removeEventListener?.("visibilitychange",onVisibility);worldMapCleanup=null};
 if(RELEASE>=20&&worldPerfect()&&!save.worldCelebrated&&!skipEnding&&!scenic)showWorldEnding();

}
function showWorldEnding(){
 const l=livingText();if(!worldPerfect())return;
 $("worldEndTitle").hidden=false;$("worldEndTitle").innerHTML='<div class="world-ending-card"><span class="world-ending-mark">✦</span><h2>'+l[1]+'</h2><p>'+l[2]+'</p><strong>60/60 · ★ 180/180</strong><button id="worldEndingAdmire">'+l[3]+'</button><button class="ghost" id="worldEndingLater">'+l[12]+'</button></div>';
 const finish=(view)=>{save.worldCelebrated=true;persist();$("worldEndTitle").hidden=true;if(view)worldOpenMap(true,true)};
 $("worldEndingAdmire").onclick=()=>finish(true);$("worldEndingLater").onclick=()=>finish(false);
}
function worldShowDetail(page){
 if(worldMapCleanup)worldMapCleanup();
 if(RELEASE>=20){$("missionModal").classList.remove("living-world","world-scenic");$("worldHeaderClose").hidden=true;$("worldExport").hidden=true;$("worldMotion").hidden=true;$("worldEndTitle").hidden=true;$("campaignSummary").hidden=false;startRender()}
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
