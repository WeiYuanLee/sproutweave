"use strict";
// Island album: compact immutable snapshots, no canvas images in local storage.
// A single selected island is painted only on selection or asset load.
const ALBUM_COPY={
 zh:{title:"島嶼收藏",intro:"通關時自動收藏最佳島嶼。自由建造可手動收藏；每日收藏保留最近 365 座。",campaign:"主線",daily:"每日",free:"自由建造",empty:"還沒有收藏。完成挑戰或在自由建造中收藏你的島嶼。",earned:"新的最佳島嶼已收入收藏",collect:"收藏這座島",saved:"已收藏這座島",same:"這座島已收藏",full:"收藏已滿，請先從收藏中移除一座自由建造島嶼。",download:"下載島嶼圖片",remove:"移除收藏",confirm:"再次點擊確認移除",island:"自由島嶼",prev:"上一頁",next:"下一頁",wild:"動物",date:"收藏日期",noTile:"先建造物件再收藏。"},
 en:{title:"Island Collection",intro:"Your best cleared islands are collected automatically. Save free-build islands manually; the latest 365 daily islands are kept.",campaign:"Campaign",daily:"Daily",free:"Free build",empty:"No islands yet. Clear a challenge or collect an island in Free Build.",earned:"New best island added to your collection",collect:"Collect this island",saved:"Island collected",same:"This island is already collected",full:"Collection full. Remove a free-build island first.",download:"Download island image",remove:"Remove island",confirm:"Click again to remove",island:"Free island",prev:"Previous page",next:"Next page",wild:"Wildlife",date:"Collected",noTile:"Build something before collecting."},
 ja:{title:"島のコレクション",intro:"クリアした最高記録の島を自動保存。自由建築は手動で収集し、デイリー島は最新365件を保存します。",campaign:"チャレンジ",daily:"デイリー",free:"自由建築",empty:"まだ島がありません。チャレンジをクリアするか、自由建築で島を収集しましょう。",earned:"最高記録の島をコレクションに追加",collect:"この島を収集",saved:"島を保存しました",same:"この島は保存済みです",full:"自由建築の島を削除して空きを作ってください。",download:"島の画像を保存",remove:"島を削除",confirm:"もう一度押すと削除",island:"自由の島",prev:"前のページ",next:"次のページ",wild:"動物",date:"収集日",noTile:"建築してから収集しましょう。"},
 ko:{title:"섬 컬렉션",intro:"클리어한 최고의 섬을 자동으로 수집합니다. 자유 건설은 직접 저장하며, 일일 섬은 최근 365개를 보관합니다.",campaign:"챌린지",daily:"일일",free:"자유 건설",empty:"아직 섬이 없습니다. 챌린지를 완료하거나 자유 건설에서 섬을 수집하세요.",earned:"최고 기록의 섬을 컬렉션에 추가했습니다",collect:"이 섬 수집",saved:"섬을 수집했습니다",same:"이미 수집한 섬입니다",full:"자유 건설 섬을 먼저 제거하세요.",download:"섬 이미지 다운로드",remove:"섬 제거",confirm:"다시 눌러 제거",island:"자유 섬",prev:"이전 페이지",next:"다음 페이지",wild:"동물",date:"수집일",noTile:"먼저 건설하세요."},
 es:{title:"Colección de islas",intro:"Las mejores islas superadas se guardan automáticamente. Guarda las islas libres manualmente; se conservan las últimas 365 diarias.",campaign:"Campaña",daily:"Diario",free:"Construcción libre",empty:"Aún no hay islas. Completa un desafío o guarda una isla libre.",earned:"Nueva mejor isla añadida a la colección",collect:"Guardar esta isla",saved:"Isla guardada",same:"Esta isla ya está guardada",full:"Elimina primero una isla libre.",download:"Descargar imagen de la isla",remove:"Eliminar isla",confirm:"Pulsa otra vez para eliminar",island:"Isla libre",prev:"Página anterior",next:"Página siguiente",wild:"Fauna",date:"Fecha",noTile:"Construye algo antes de guardar."},
 fr:{title:"Collection d’îles",intro:"Les meilleures îles réussies sont gardées automatiquement. Enregistre les îles libres manuellement ; les 365 dernières îles du jour sont conservées.",campaign:"Campagne",daily:"Du jour",free:"Construction libre",empty:"Aucune île. Termine un défi ou collectionne une île libre.",earned:"Nouvelle meilleure île ajoutée à la collection",collect:"Collectionner cette île",saved:"Île collectionnée",same:"Cette île est déjà collectionnée",full:"Retire d’abord une île libre.",download:"Télécharger l’image de l’île",remove:"Retirer l’île",confirm:"Cliquer à nouveau pour retirer",island:"Île libre",prev:"Page précédente",next:"Page suivante",wild:"Faune",date:"Date",noTile:"Construis avant de collectionner."}
};
const albumText=()=>ALBUM_COPY[save.lang]||ALBUM_COPY.en;
const ALBUM_FREE_LIMIT=12,ALBUM_DAILY_LIMIT=365,ALBUM_PAGE_SIZE=5;
let albumOpen=false,albumFilter="campaign",albumPageIndex=0,albumSelected=null,albumRemovePending=false;
function albumKind(id){return LEVEL_IDS.includes(id)?"campaign":isDailyMission(id)?"daily":/^free-\d+-\d+$/.test(id)?"free":null}
function validAlbumSnapshot(id,s){
 const kind=albumKind(id);
 if(!kind||!s||typeof s!=="object"||!Number.isFinite(s.score)||s.score<0||!Number.isInteger(s.turn)||s.turn<0||!Number.isInteger(s.stars)||s.stars<0||s.stars>3||![0,1,2,3].includes(s.season)||!Number.isFinite(s.time)||s.time<0||![6,7,8].includes(s.n)||!Array.isArray(s.board)||s.board.length!==s.n||!s.board.every(r=>Array.isArray(r)&&r.length===s.n&&r.every(v=>v===null||TYPES.includes(v))))return false;
 if(kind==="free")return s.stars===0&&s.board.flat().some(Boolean);
 if(kind==="daily")dailyMissionId(id.slice(6));
 return s.n===6&&s.turn<=missionLimit(id)&&s.stars>=2&&levelBoardValid(id,s.board);
}
function cleanAlbum(){
 const raw=save.album&&typeof save.album==="object"&&!Array.isArray(save.album)?save.album:{};
 save.album=Object.fromEntries(Object.entries(raw).filter(([id,s])=>validAlbumSnapshot(id,s)));
 trimDailyAlbum();
}
function trimDailyAlbum(){
 const ids=Object.keys(save.album).filter(id=>albumKind(id)==="daily").sort().reverse();
 for(const id of ids.slice(ALBUM_DAILY_LIMIT))delete save.album[id];
}
function captureIsland(state,stars){
 // Refresh only if the last placement has not been rendered yet.
 if(wildRevision!==boardRevision)rebuildCreatures();
 return {n:N,board:board.map(r=>r.slice()),ages:ages.map(r=>r.map(a=>Number.isFinite(a)?Math.max(0,Math.min(10,a)):3)),season,score:state.score,turn,stars,time:Date.now(),history:cleanEventHistory(eventHistory,N),
  wildlife:creatures.slice(0,14).map(a=>({id:a.id,x:a.x,y:a.y,dir:a.dir===-1?-1:1})),
  habitats:COMBOS.filter(c=>state.has[c.id]).map(c=>c.id)};
}
function betterIsland(s,p){return !p||s.stars>p.stars||s.stars===p.stars&&(s.score>p.score||s.score===p.score&&s.turn<p.turn)}
function collectChallenge(state){
 if(!missionClear(missionId,state.eco))return false;
 const stars=missionStars(missionId,state.eco),previous=save.album[missionId];
 if(!betterIsland({stars,score:state.score,turn},previous))return false;
 save.album[missionId]=captureIsland(state,stars);trimDailyAlbum();return !!save.album[missionId];
}
function collectFreeIsland(){
 const a=albumText(),status=$("collectStatus");
 if(mode!=="free"||over)return;
 const show=msg=>{status.textContent=msg;status.hidden=false};
 if(!board.flat().some(Boolean))return show(a.noTile);
 const free=Object.entries(save.album).filter(([id])=>albumKind(id)==="free");
 const fingerprint=JSON.stringify([board,season]);
 if(free.some(([,s])=>JSON.stringify([s.board,s.season])===fingerprint))return show(a.same);
 if(free.length>=ALBUM_FREE_LIMIT)return show(a.full);
 let id="free-"+Date.now()+"-0",i=0;while(save.album[id])id="free-"+Date.now()+"-"+(++i);
 save.album[id]=captureIsland(curScore(),0);persist();show(a.saved);
}
function updateAlbumControls(){
 $("collectFree").hidden=mode!=="free";
 $("collectFree").textContent=albumText().collect;
 $("collectStatus").hidden=true;
}
function renderAlbumMenu(){
 const count=Object.keys(save.album).length;
 $("btnAlbum").textContent=albumText().title+" · "+count;
}
function albumIds(kind){
 return Object.keys(save.album).filter(id=>albumKind(id)===kind).sort((a,b)=>kind==="campaign"?LEVEL_IDS.indexOf(a)-LEVEL_IDS.indexOf(b):kind==="daily"?b.localeCompare(a):save.album[b].time-save.album[a].time||b.localeCompare(a));
}
function albumName(id){
 if(albumKind(id)==="campaign")return missionTitle(id);
 if(albumKind(id)==="daily"){dailyMissionId(id.slice(6));return dailyText().names[MISSIONS[id].dailyTemplate]+" · "+id.slice(6)}
 return albumText().island+" · "+new Date(save.album[id].time).toLocaleString(save.lang==="zh"?"zh-TW":save.lang,{month:"short",day:"numeric",hour:"2-digit",minute:"2-digit"});
}
function paintAlbumIsland(id){
 const s=save.album[id];if(!s)return;
 paintIslandSnapshot($("albumCanvas"),s,id);$("albumCanvas").setAttribute("aria-label",albumName(id));
}
function paintIslandSnapshot(canvas,s,id){
 const c=canvas.getContext("2d",{alpha:false}),kind=albumKind(id),mission=kind==="free"?null:id;
 const ec=mission?ecoAnalyze(s.board,s.n,mission,s.turn,s.history):null;
 terrain(c,s.board,s.n,s.season,stageOf(s.score),false,ec,mission?MISSIONS[mission].land:null);
 const draw=[];
 for(let y=0;y<s.n;y++)for(let x=0;x<s.n;x++)if(s.board[y][x]&&s.board[y][x]!=="lake")draw.push({d:x+y,x,y,type:s.board[y][x]});
 const wildlife=Array.isArray(s.wildlife)?s.wildlife.slice(0,14).filter(a=>a&&["duck","deer","fox","butterfly","spirit","goldDeer","goldDuck","duckling","fawn"].includes(a.id)&&Number.isFinite(a.x)&&Number.isFinite(a.y)&&a.x>=0&&a.y>=0&&a.x<s.n&&a.y<s.n):[];
 for(const a of wildlife)draw.push({d:a.x+a.y+.08,a:{...a,phase:0,spawn:-10000,dir:a.dir===-1?-1:1}});
 draw.sort((a,b)=>a.d-b.d);
 for(const o of draw){if(o.a)drawCreature(c,o.a,s.n,s.season,0);else drawObject(c,o.type,iso(o.x,o.y,s.n),s.season,Number.isFinite(s.ages?.[o.y]?.[o.x])?Math.max(0,Math.min(10,s.ages[o.y][o.x])):3,false,0,1,(!!ec?.ancient.has(o.x+","+o.y)||!!ec?.matured?.forest.has(o.x+","+o.y)||!!ec?.matured?.flowers.has(o.x+","+o.y)||!!ec?.matured?.homes.has(o.x+","+o.y)))}

 drawLakeMarkers(c,s.board,s.n,ec);
}
function renderAlbumDetail(id){
 albumSelected=id;albumRemovePending=false;
 const s=save.album[id],a=albumText();$("albumDetail").hidden=!s;
 if(!s)return;
 $("albumIslandTitle").textContent=albumName(id);
 const stats=$("albumStats");stats.innerHTML="";
 const chips=[t().score+" "+s.score, ...(albumKind(id)==="free"?[]:["★".repeat(s.stars)+"☆".repeat(3-s.stars),t().turn+" "+s.turn+"/"+missionLimit(id)]),t().season[s.season],a.date+" "+new Date(s.time).toLocaleDateString(save.lang==="zh"?"zh-TW":save.lang)];
 if(albumKind(id)!=="free"&&weatherAt(id,s.turn))chips.push(phaseLabel(weatherAt(id,s.turn)));
 for(const value of chips){const span=document.createElement("span");span.textContent=value;stats.appendChild(span)}
 const habitats=$("albumHabitats");habitats.innerHTML="";
 for(const k of (Array.isArray(s.habitats)?s.habitats:[]).filter(k=>COMBOS.some(c=>c.id===k))){const chip=document.createElement("span");chip.innerHTML=guideArt(k)+t().combo[k];habitats.appendChild(chip)}
 $("albumExport").textContent=a.download;$("albumRemove").hidden=albumKind(id)!=="free";$("albumRemove").textContent=a.remove;
 paintAlbumIsland(id);
}
function renderAlbum(){
 const a=albumText(),ids=albumIds(albumFilter),pages=Math.max(1,Math.ceil(ids.length/ALBUM_PAGE_SIZE));
 albumPageIndex=Math.max(0,Math.min(pages-1,albumPageIndex));
 $("albumTitle").textContent=a.title;$("albumIntro").textContent=a.intro;
 $("albumClose").textContent=t().close;$("albumCloseX").setAttribute("aria-label",t().close);
 const tabs=$("albumTabs");tabs.innerHTML="";
 for(const kind of ["campaign","daily","free"]){
  const btn=document.createElement("button");btn.textContent=a[kind]+" "+albumIds(kind).length+(kind==="campaign"?"/"+LEVEL_IDS.length:kind==="free"?"/12":"");btn.setAttribute("aria-pressed",String(kind===albumFilter));btn.className=kind===albumFilter?"active":"";
  btn.onclick=()=>{albumFilter=kind;albumPageIndex=0;albumSelected=null;renderAlbum()};tabs.appendChild(btn);
 }
 const pageIds=ids.slice(albumPageIndex*ALBUM_PAGE_SIZE,(albumPageIndex+1)*ALBUM_PAGE_SIZE),list=$("albumList");list.innerHTML="";
 if(!pageIds.includes(albumSelected))albumSelected=pageIds[0]||null;
 for(const id of pageIds){const s=save.album[id],btn=document.createElement("button"),name=document.createElement("b"),info=document.createElement("small");
  name.textContent=albumName(id);info.textContent=(s.stars?"★".repeat(s.stars)+"☆".repeat(3-s.stars)+" · ":"")+t().score+" "+s.score;
  btn.appendChild(name);btn.appendChild(info);btn.className="album-island"+(id===albumSelected?" selected":"");btn.setAttribute("aria-pressed",String(id===albumSelected));
  btn.onclick=()=>{albumSelected=id;for(const b of list.children){const selected=b===btn;b.className="album-island"+(selected?" selected":"");b.setAttribute("aria-pressed",String(selected))}renderAlbumDetail(id)};list.appendChild(btn)
 }
 $("albumEmpty").hidden=ids.length>0;$("albumEmpty").textContent=a.empty;$("albumPages").hidden=pages===1;
 $("albumPage").textContent=(albumPageIndex+1)+"/"+pages;$("albumPrev").disabled=albumPageIndex===0;$("albumNext").disabled=albumPageIndex>=pages-1;
 $("albumPrev").setAttribute("aria-label",a.prev);$("albumNext").setAttribute("aria-label",a.next);
 renderAlbumDetail(albumSelected);
}
function openAlbum(){
 albumOpen=true;albumFilter=["campaign","daily","free"].find(k=>albumIds(k).length)||"campaign";albumPageIndex=0;albumSelected=null;
 stopRender();$("menu").inert=true;$("albumModal").classList.add("show");renderAlbum();$("albumCloseX").focus?.();
}
function closeAlbum(){
 if(!albumOpen)return;albumOpen=false;albumSelected=null;$("albumModal").classList.remove("show");$("menu").inert=false;renderAlbumMenu();if(!pausedByHost)startRender();$("btnAlbum").focus?.()
}
function setupAlbumControls(){
 cleanAlbum();
 $("btnAlbum").onclick=openAlbum;$("albumClose").onclick=closeAlbum;$("albumCloseX").onclick=closeAlbum;
 $("albumPrev").onclick=()=>{albumPageIndex--;renderAlbum()};$("albumNext").onclick=()=>{albumPageIndex++;renderAlbum()};
 $("collectFree").onclick=collectFreeIsland;
 $("albumRemove").onclick=()=>{if(albumKind(albumSelected)!=="free")return;if(!albumRemovePending){albumRemovePending=true;$("albumRemove").textContent=albumText().confirm;return}delete save.album[albumSelected];persist();renderAlbum()};
 $("albumExport").onclick=()=>{if(!albumSelected)return;const canvas=$("albumCanvas"),link=document.createElement("a");link.download="sproutweave-"+albumSelected+".png";link.href=canvas.toDataURL("image/png");link.click()};
 $("albumModal").addEventListener("click",e=>{if(e.target===$("albumModal"))closeAlbum()});
 $("albumModal").addEventListener("keydown",e=>{if(e.key==="Escape"){e.preventDefault();closeAlbum()}else if(e.key==="Tab"){const buttons=[$("albumCloseX"),...$("albumTabs").children,...$("albumList").children,...($("albumPages").hidden?[]:[$("albumPrev"),$("albumNext")]),...($("albumDetail").hidden?[]:[$("albumExport"),...($("albumRemove").hidden?[]:[$("albumRemove")])]),$("albumClose")].filter(b=>!b.disabled);const i=buttons.indexOf(document.activeElement);e.preventDefault();buttons[(i+(e.shiftKey?-1:1)+buttons.length)%buttons.length].focus?.()}});
 for(const im of Object.values(S))im.addEventListener?.("load",()=>{if(albumOpen&&albumSelected)paintAlbumIsland(albumSelected)});
}
