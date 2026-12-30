"use strict";
const $=id=>document.getElementById(id);
const BASIC_TYPES=["tree","flower","lake","house","rock"];
const TYPES=[...BASIC_TYPES,...(RELEASE>=16?SPECIAL_TYPES:[])];
const BASE={tree:10,flower:10,lake:12,house:15,rock:8,apiary:12,bridge:12,reeds:10,reserve:14,orchard:12,lookout:15};
const PAIR={"tree|tree":5,"flower|tree":6,"lake|tree":8,"flower|lake":6,"flower|house":10,"house|tree":6,"rock|tree":8,"lake|rock":5,"house|lake":6,"flower|flower":4,"lake|lake":6,"house|house":2,"house|rock":2,"flower|rock":3,"rock|rock":3};
const COMBOS=[
 {id:"forest",pts:30,animal:null},{id:"deer",pts:50,animal:"deer",rare:2},
 {id:"butterfly",pts:30,animal:"butterfly",rare:1},{id:"duck",pts:40,animal:"duck",rare:1},
 {id:"happiness",pts:30,animal:null},{id:"fox",pts:60,animal:"fox",rare:2},
 {id:"wetland",pts:60,animal:null},{id:"spirit",pts:150,animal:"spirit",rare:3}];
const LANGS=["zh","en","ja","ko","es","fr"];
const LANGNAME={zh:"繁體中文",en:"English",ja:"日本語",ko:"한국어",es:"Español",fr:"Français"};
// Brand name stays global; its localised subtitle and tagline switch with the UI.
const BRAND={
 zh:["生息之島","每一格，都孕育著生命。"],
 en:["Isle of Life","Every tile brings life."],
 ja:["生命の島","一マスごとに、命が芽吹く。"],
 ko:["생명의 섬","모든 칸에 생명이 피어납니다."],
 es:["Isla de vida","Cada casilla da vida."],
 fr:["Île de vie","Chaque case donne vie."]
};
function updateBrand(){
 const [subtitle,tagline]=BRAND[save.lang]||BRAND.en;
 $("brandSubtitle").textContent=subtitle;
 $("brandTagline").textContent=tagline;
 document.title="Sproutweave · "+subtitle;
}

const L={
zh:{challenge:"挑戰模式",free:"自由建造",best:"最高分",grade:"最佳評級",score:"生態分",turn:"回合",left:"空格",quests:"今日任務",confirm:"確認放置",cancel:"取消",will:"將觸發",guide:"生態圖鑑",combos:"生態組合",animals:"動物收藏",ach:"成就",daily:"每日任務",close:"關閉",again:"再建一座島",home:"回主選單",done:"島嶼完成！",expand:"島嶼擴建！",level:"島嶼等級",next:"下一級",max:"最高級",season:["春","夏","秋","冬"],stage:["荒蕪島嶼","棲地形成","萬物共生","夢幻生態島"],types:{tree:"樹木",flower:"花田",lake:"湖泊",house:"房屋",rock:"岩石",bulldoze:"拆除"},combo:{forest:"森林",deer:"小鹿來訪",butterfly:"蝴蝶飛舞",duck:"鴨子安家",happiness:"居民幸福",fox:"狐狸棲地",wetland:"濕地",spirit:"稀有精靈"},hint:{forest:"3 棵樹相鄰",deer:"森林旁有湖泊",butterfly:"花田旁有樹",duck:"湖旁長蘆葦（花或樹）",happiness:"房屋旁有花田",fox:"岩石旁有森林",wetland:"3 座湖泊相連",spirit:"森林＋濕地＋花田"},event:{meteor:"流星雨",rainbow:"彩虹",harvest:"豐收季"},questDone:"任務完成",achUnlock:"成就解鎖",remove:"拆除",replace:"替換"},
en:{challenge:"Challenge",free:"Free Build",best:"Best",grade:"Best Grade",score:"Eco Score",turn:"Turn",left:"empty",quests:"Daily Quests",confirm:"Place",cancel:"Cancel",will:"Will trigger",guide:"Field Guide",combos:"Eco Combos",animals:"Animals",ach:"Achievements",daily:"Daily Quests",close:"Close",again:"Build Again",home:"Home",done:"Island Complete!",expand:"Island Expanded!",level:"Island Lv.",next:"next",max:"MAX",season:["Spring","Summer","Autumn","Winter"],stage:["Barren Isle","Habitat Forming","Life Together","Dream Eco Isle"],types:{tree:"Tree",flower:"Flowers",lake:"Lake",house:"House",rock:"Rock",bulldoze:"Remove"},combo:{forest:"Forest",deer:"Deer Visit",butterfly:"Butterflies",duck:"Ducks Settle",happiness:"Happy Residents",fox:"Fox Habitat",wetland:"Wetland",spirit:"Rare Spirit"},hint:{forest:"3 adjacent trees",deer:"Lake by a forest",butterfly:"Flowers by a tree",duck:"Reeds by lake (flower/tree)",happiness:"House by flowers",fox:"Rock by a forest",wetland:"3 connected lakes",spirit:"Forest + Wetland + Flowers"},event:{meteor:"Meteor Shower",rainbow:"Rainbow",harvest:"Harvest"},questDone:"Quest Complete",achUnlock:"Achievement",remove:"Remove",replace:"Replace"},
ja:{challenge:"チャレンジ",free:"自由建築",best:"最高得点",grade:"最高ランク",score:"生態スコア",turn:"ターン",left:"空き",quests:"今日の任務",confirm:"配置する",cancel:"取消",will:"発動",guide:"図鑑",combos:"生態コンボ",animals:"動物",ach:"実績",daily:"デイリー任務",close:"閉じる",again:"もう一度",home:"ホーム",done:"島完成！",expand:"島が拡張！",level:"島レベル",next:"次",max:"最大",season:["春","夏","秋","冬"],stage:["荒れた島","棲地形成","万物共生","夢幻の島"],types:{tree:"木",flower:"花畑",lake:"湖",house:"家",rock:"岩",bulldoze:"撤去"},combo:{forest:"森",deer:"鹿の来訪",butterfly:"蝶",duck:"鴨の棲家",happiness:"住民の幸福",fox:"狐の棲地",wetland:"湿地",spirit:"稀少な精霊"},hint:{forest:"木3本隣接",deer:"森の側に湖",butterfly:"花畑の側に木",duck:"湖畔の葦",happiness:"家の側に花畑",fox:"岩の側に森",wetland:"湖3つ連結",spirit:"森＋湿地＋花畑"},event:{meteor:"流星雨",rainbow:"虹",harvest:"豊作"},questDone:"任務完了",achUnlock:"実績解除",remove:"撤去",replace:"置換"},
ko:{challenge:"챌린지",free:"자유 건설",best:"최고점",grade:"최고 등급",score:"생태 점수",turn:"턴",left:"빈칸",quests:"오늘의 퀘스트",confirm:"배치",cancel:"취소",will:"발동",guide:"도감",combos:"생태 콤보",animals:"동물",ach:"업적",daily:"일일 퀘스트",close:"닫기",again:"다시 짓기",home:"홈",done:"섬 완성!",expand:"섬 확장!",level:"섬 레벨",next:"다음",max:"최대",season:["봄","여름","가을","겨울"],stage:["황무지 섬","서식지 형성","만물 공생","꿈의 생태섬"],types:{tree:"나무",flower:"꽃밭",lake:"호수",house:"집",rock:"바위",bulldoze:"철거"},combo:{forest:"숲",deer:"사슴 방문",butterfly:"나비",duck:"오리 정착",happiness:"주민 행복",fox:"여우 서식지",wetland:"습지",spirit:"희귀 정령"},hint:{forest:"나무 3그루 인접",deer:"숲 옆 호수",butterfly:"꽃밭 옆 나무",duck:"호숫가 갈대",happiness:"집 옆 꽃밭",fox:"바위 옆 숲",wetland:"호수 3개 연결",spirit:"숲+습지+꽃밭"},event:{meteor:"유성우",rainbow:"무지개",harvest:"풍년"},questDone:"퀘스트 완료",achUnlock:"업적 달성",remove:"철거",replace:"교체"},
es:{challenge:"Desafío",free:"Construcción libre",best:"Récord",grade:"Mejor rango",score:"Puntos eco",turn:"Turno",left:"vacíos",quests:"Misiones diarias",confirm:"Colocar",cancel:"Cancelar",will:"Activará",guide:"Guía",combos:"Combos eco",animals:"Animales",ach:"Logros",daily:"Misiones diarias",close:"Cerrar",again:"Otra isla",home:"Inicio",done:"¡Isla completa!",expand:"¡Isla expandida!",level:"Isla Nv.",next:"siguiente",max:"MÁX",season:["Primavera","Verano","Otoño","Invierno"],stage:["Isla árida","Hábitat","Vida en común","Isla de ensueño"],types:{tree:"Árbol",flower:"Flores",lake:"Lago",house:"Casa",rock:"Roca",bulldoze:"Quitar"},combo:{forest:"Bosque",deer:"Visita del ciervo",butterfly:"Mariposas",duck:"Patos",happiness:"Vecinos felices",fox:"Hábitat del zorro",wetland:"Humedal",spirit:"Espíritu raro"},hint:{forest:"3 árboles juntos",deer:"Lago junto al bosque",butterfly:"Flores junto a un árbol",duck:"Juncos junto al lago",happiness:"Casa junto a flores",fox:"Roca junto al bosque",wetland:"3 lagos conectados",spirit:"Bosque+Humedal+Flores"},event:{meteor:"Lluvia de meteoros",rainbow:"Arcoíris",harvest:"Cosecha"},questDone:"Misión completa",achUnlock:"Logro",remove:"Quitar",replace:"Reemplazar"},
fr:{challenge:"Défi",free:"Construction libre",best:"Record",grade:"Meilleur rang",score:"Score éco",turn:"Tour",left:"vides",quests:"Quêtes du jour",confirm:"Placer",cancel:"Annuler",will:"Déclenchera",guide:"Guide",combos:"Combos éco",animals:"Animaux",ach:"Succès",daily:"Quêtes du jour",close:"Fermer",again:"Nouvelle île",home:"Accueil",done:"Île terminée !",expand:"Île agrandie !",level:"Île Nv.",next:"suivant",max:"MAX",season:["Printemps","Été","Automne","Hiver"],stage:["Île aride","Habitat","Vie ensemble","Île de rêve"],types:{tree:"Arbre",flower:"Fleurs",lake:"Lac",house:"Maison",rock:"Rocher",bulldoze:"Retirer"},combo:{forest:"Forêt",deer:"Visite du cerf",butterfly:"Papillons",duck:"Canards",happiness:"Habitants heureux",fox:"Habitat du renard",wetland:"Zone humide",spirit:"Esprit rare"},hint:{forest:"3 arbres adjacents",deer:"Lac près d'une forêt",butterfly:"Fleurs près d'un arbre",duck:"Roseaux au bord du lac",happiness:"Maison près des fleurs",fox:"Rocher près d'une forêt",wetland:"3 lacs connectés",spirit:"Forêt+Zone humide+Fleurs"},event:{meteor:"Pluie de météores",rainbow:"Arc-en-ciel",harvest:"Récolte"},questDone:"Quête terminée",achUnlock:"Succès",remove:"Retirer",replace:"Remplacer"}};
const ACH=[
 {id:"first",zh:"初次播種",en:"First Sprout",test:s=>s.placed>=1},
 {id:"forest",zh:"森林誕生",en:"Forest Born",test:s=>s.disc.has("forest")},
 {id:"deer",zh:"鹿的訪客",en:"Deer Friend",test:s=>s.disc.has("deer")},
 {id:"spirit",zh:"精靈眷顧",en:"Spirit Blessed",test:s=>s.disc.has("spirit")},
 {id:"allcombo",zh:"生態大師",en:"Eco Master",test:s=>s.disc.size>=8},
 {id:"score500",zh:"500 分",en:"500 Points",test:s=>s.best>=500},
 {id:"score1000",zh:"1000 分",en:"1000 Points",test:s=>s.best>=1000},
 {id:"expand7",zh:"島嶼擴建",en:"Island Grows",test:s=>s.maxN>=7},
 {id:"expand8",zh:"大島嶼",en:"Grand Island",test:s=>s.maxN>=8},
 {id:"quest",zh:"任務達人",en:"Quest Pro",test:s=>s.questsDone>=1},
 {id:"quest3",zh:"任務全清",en:"All Quests",test:s=>s.questsDone>=3},
 {id:"gradeS",zh:"S 級島嶼",en:"S-Rank Island",test:s=>s.bestGrade==="S"}];
// ---------- save ----------
let save={best:0,bestGrade:"",lang:"zh",sound:true,mode:"challenge",disc:[],ach:[],animals:[],placed:0,maxN:6,questsDone:0,free:null,questDay:"",questProg:{},questClaimed:[],missionRecords:{},discoveries:[],dailyRecords:{},album:{}};
const SAVE_KEY="sproutweave-save-v"+RELEASE,CHALLENGE_KEY="sproutweave-challenge-v"+RELEASE,DAILY_RUN_KEY="sproutweave-daily-runs-v"+RELEASE;
try{
 const raw=localStorage.getItem(SAVE_KEY);
 if(raw)Object.assign(save,JSON.parse(raw));
 else {
  const prior=Array.from({length:RELEASE-12},(_,i)=>RELEASE-1-i).find(v=>localStorage.getItem("sproutweave-save-v"+v));
  const v12=localStorage.getItem("sproutweave-save-v12"),v11=localStorage.getItem("sproutweave-save-v11"),v10=localStorage.getItem("sproutweave-save-v10"),v09=localStorage.getItem("sproutweave-save-v09");
  const latest=prior?localStorage.getItem("sproutweave-save-v"+prior):v12||v11||v10||v09||localStorage.getItem("sproutweave-save-v08")||localStorage.getItem("sproutweave-save-v07");
  const old=JSON.parse(latest||localStorage.getItem("sproutweave-save")||"{}");
  for(const k of (latest?["lang","sound","free","missionRecords","disc","animals","ach","placed","maxN","questDay","questProg","questClaimed","questsDone","best","bestGrade","discoveries","dailyRecords",...(prior>=13?["album"]:[])]:["lang","sound","free"]))if(old[k]!==undefined)save[k]=old[k];
  const source=prior||(v12?12:v11?11:v10?10:v09?9:0);
  if(source&&!localStorage.getItem(CHALLENGE_KEY)){const run=localStorage.getItem("sproutweave-challenge-v"+String(source).padStart(2,"0"));if(run)localStorage.setItem(CHALLENGE_KEY,run)}
  if(source>=12&&!localStorage.getItem(DAILY_RUN_KEY)){const runs=localStorage.getItem("sproutweave-daily-runs-v"+source);if(runs)localStorage.setItem(DAILY_RUN_KEY,runs)}
 }
}catch(e){}
if(!save.missionRecords||typeof save.missionRecords!=="object")save.missionRecords={};
if(!Array.isArray(save.discoveries))save.discoveries=[];
if(!save.dailyRecords||typeof save.dailyRecords!=="object"||Array.isArray(save.dailyRecords))save.dailyRecords={};
for(const [day,r] of Object.entries(save.dailyRecords))if(!Number.isInteger(dayNumber(day))||!r||!Number.isInteger(r.stars)||r.stars<0||r.stars>3||!Number.isFinite(r.best)||!Number.isInteger(r.bestTurns)||r.bestTurns<0||typeof r.cleared!=="boolean"||!Number.isInteger(r.runs)||r.runs<1)delete save.dailyRecords[day];
function persist(){try{localStorage.setItem(SAVE_KEY,JSON.stringify(save))}catch(e){}}
for(const lang of LANGS)if(RELEASE>=16)Object.assign(L[lang].types,Object.fromEntries(SPECIAL_TYPES.map((k,i)=>[k,SPECIAL_NAMES[lang][i]])));
const t=()=>L[save.lang]||L.zh;
// Separate key so the legacy version cannot erase in-progress challenges.

const HELP={
 zh:{find:"找空格",resume:"繼續挑戰",hint:"已定位空格，點擊「確認放置」即可建造。"},
 en:{find:"Find empty tile",resume:"Resume challenge",hint:"Empty tile selected. Press Place to build."},
 ja:{find:"空きマスを探す",resume:"チャレンジを再開",hint:"空きマスを選択しました。「配置」で建築。"},
 ko:{find:"빈칸 찾기",resume:"도전 계속하기",hint:"빈칸을 선택했습니다. 배치를 눌러 건설하세요."},
 es:{find:"Buscar casilla vacía",resume:"Continuar desafío",hint:"Casilla seleccionada. Pulsa Colocar para construir."},
 fr:{find:"Trouver une case vide",resume:"Reprendre le défi",hint:"Case sélectionnée. Appuyez sur Placer pour construire."}
};
const help=()=>HELP[save.lang]||HELP.en;
function dailyRuns(){
 try{const runs=JSON.parse(localStorage.getItem(DAILY_RUN_KEY)||"{}");return runs&&typeof runs==="object"&&!Array.isArray(runs)?runs:{}}catch(e){return {}}
}
function readChallenge(id=null){
 try{
  const daily=isDailyMission(id);
  if(daily)dailyMissionId(id.slice(6));
  const v=daily?dailyRuns()[id]:JSON.parse(localStorage.getItem(CHALLENGE_KEY)||"null");
  if(!v||v.N!==6||(daily?v.missionId!==id:!LEVEL_IDS.includes(v.missionId))||!Object.hasOwn(MISSIONS,v.missionId)||!Array.isArray(v.board)||v.board.length!==v.N||
   !v.board.every(r=>Array.isArray(r)&&r.length===v.N&&r.every(c=>c===null||TYPES.includes(c)))||
   !levelBoardValid(v.missionId,v.board)||!Number.isInteger(v.turn)||v.turn<0||v.turn>missionLimit(v.missionId)||(!canRemove(v.missionId)&&v.board.flat().filter(Boolean).length!==v.turn+missionSeed(v.missionId).flat().filter(Boolean).length)||!Array.isArray(v.choices)||v.choices.length!==3||
   new Set(v.choices).size!==3||!v.choices.every(c=>MISSIONS[v.missionId]?.special?missionOffers(v.missionId,v.turn).includes(c):BASIC_TYPES.includes(c))||!Number.isFinite(v.bonusScore)||
   v.bonusScore<0||![0,1,2,3].includes(v.season))return null;
  // Daily offers are fixed by date and turn: do not accept a stale or mismatched deck.
  if(daily&&JSON.stringify(v.choices)!==JSON.stringify(missionOffers(id,v.turn)))return null;
  return v;
 }catch(e){return null}
}
function saveChallenge(){
 if(mode!=="challenge"||over)return;
 try{
  const value={missionId,N,board,ages,bonusScore,season,choices,selTool,turn,actions,ecoView,threeStarPromptSeen,eventHistory,undoStep};
  if(isDailyMission(missionId)){
   const runs=dailyRuns(),recent=new Set(recentDailyDays().map(day=>"daily-"+day));
   for(const id of Object.keys(runs))if(!recent.has(id)&&id!==missionId)delete runs[id];
   runs[missionId]=value;localStorage.setItem(DAILY_RUN_KEY,JSON.stringify(runs));
  }else localStorage.setItem(CHALLENGE_KEY,JSON.stringify(value));
 }catch(e){}
}
function clearChallenge(id=missionId){
 try{if(isDailyMission(id)){const runs=dailyRuns();delete runs[id];localStorage.setItem(DAILY_RUN_KEY,JSON.stringify(runs))}else localStorage.removeItem(CHALLENGE_KEY)}catch(e){}
}

// ---------- state ----------
let eventHistory=cleanEventHistory(null);
let mode="challenge",N=6,board=emptyBoard(6),ages=emptyBoard(6).map(r=>r.map(()=>0)),bonusScore=0,turn=0,actions=0,season=0,choices=[],selTool=null,preview=null,over=false;
let ripples=[],particles=[],floaters=[],eventFx=null,animalPos={};
let missionId=LEVEL_IDS[0],ecoView=true,inspectedTile=null;
let threeStarPromptSeen=false,threeStarPromptOpen=false,runEpoch=0;
let undoStep=null,runDialog=null,keyGuardUntil=0;
const PATCH_COPY={
 zh:["復原一步","重開本關","確定重開本關？","將清除本關尚未結算的建造進度，已收藏的島嶼不受影響。","回合已用完","你仍可復原最後一步，或確認結算。","確認結算","Tab 選擇按鈕；0.8 秒後可用空白鍵或 Enter 確認。","格","預覽已取消"],
 en:["Undo","Restart level","Restart this level?","Unsettled building progress will be discarded. Collected islands are unchanged.","No turns left","Undo your last move or finish the challenge.","Finish","Use Tab to choose a button. Space or Enter works after 0.8 seconds.","Tile","Preview canceled"],
 ja:["一手戻す","やり直す","このステージをやり直す？","未確定の進行状況が消えます。収集済みの島はそのままです。","残りターンなし","最後の一手を戻すか、結果を確定してください。","結果を確定","Tabで選択。0.8秒後にSpaceまたはEnterで確定。","マス","プレビューを取消"],
 ko:["한 수 되돌리기","레벨 재시작","이 레벨을 다시 시작할까요?","미정산 진행 상황은 삭제되며 수집한 섬은 유지됩니다.","남은 턴 없음","마지막 행동을 되돌리거나 결과를 확정하세요.","결과 확정","Tab으로 선택하고 0.8초 후 Space 또는 Enter로 확인하세요.","칸","미리보기 취소"],
 es:["Deshacer","Reiniciar nivel","¿Reiniciar este nivel?","Se perderá el progreso sin finalizar. Las islas guardadas se conservan.","Sin turnos","Deshaz el último movimiento o confirma el resultado.","Finalizar","Tab para elegir. Espacio o Enter después de 0,8 segundos.","Casilla","Vista previa cancelada"],
 fr:["Annuler un coup","Recommencer","Recommencer ce niveau ?","La progression non validée sera perdue. Les îles collectionnées sont conservées.","Plus de tours","Annulez le dernier coup ou validez le résultat.","Terminer","Tab pour choisir. Espace ou Entrée après 0,8 seconde.","Case","Aperçu annulé"]
};
const patchText=()=>PATCH_COPY[save.lang]||PATCH_COPY.en;
const cloneState=v=>JSON.parse(JSON.stringify(v));
const undoStats=()=>cloneState(Object.fromEntries(["best","placed","disc","animals","discoveries","ach"].map(k=>[k,save[k]])));
function captureUndo(){return {missionId,N,board:cloneState(board),ages:cloneState(ages),bonusScore,season,choices:[...choices],selTool,turn,actions,ecoView,threeStarPromptSeen,eventHistory:cloneState(eventHistory),statsBefore:undoStats()}}
function validUndo(u){return !!(u&&u.missionId===missionId&&u.N===N&&u.turn===turn-1&&u.board?.length===N&&u.board.every(r=>Array.isArray(r)&&r.length===N&&r.every(v=>v===null||TYPES.includes(v)))&&levelBoardValid(missionId,u.board)&&u.ages?.length===N&&u.ages.every(r=>Array.isArray(r)&&r.length===N&&r.every(Number.isFinite))&&JSON.stringify(u.choices)===JSON.stringify(missionOffers(missionId,u.turn))&&Number.isFinite(u.bonusScore)&&[0,1,2,3].includes(u.season))}
function guardKeys(){keyGuardUntil=Date.now()+800}
function tileLabel(x,y){return patchText()[8]+" "+(x+1)+", "+(y+1)}
function cancelPreview(){preview=null;inspectedTile=null;locatedTile=null;$("previewBar").classList.remove("show");resetEcoFeedback()}
function atRunLimit(){return mode==="challenge"&&(turn>=missionLimit(missionId)||(!canRemove(missionId)&&!emptyTiles().length))}
function closeRunDialog(){if(!runDialog)return;runDialog=null;$("runModal").classList.remove("show");$("game").inert=false;guardKeys()}
function openRunDialog(kind){
 if(over||mode!=="challenge"||hintOpen||settingsOpen||threeStarPromptOpen||runDialog)return;
 const p=patchText();runDialog=kind;$("runTitle").textContent=p[kind==="restart"?2:4];$("runBody").textContent=p[kind==="restart"?3:5];
 $("runKeys").textContent=p[7];$("runSafe").textContent=kind==="restart"?t().cancel:p[0];$("runSafe").disabled=kind==="limit"&&!validUndo(undoStep);
 $("runAccept").textContent=kind==="restart"?p[1]:p[6];$("game").inert=true;$("runModal").classList.add("show");guardKeys();
 ($("runSafe").disabled?$("runModal"):$("runSafe")).focus?.();
}
function undoPlacement(){
 if(mode!=="challenge"||over||hintOpen||settingsOpen||!validUndo(undoStep))return;
 const u=undoStep;closeRunDialog();closeThreeStarPrompt();runEpoch++;undoStep=null;
 // Roll back only counters unchanged since this move, preserving other modes' newer progress.
 for(const k of Object.keys(u.statsBefore||{}))if(u.statsAfter&&JSON.stringify(save[k])===JSON.stringify(u.statsAfter[k]))save[k]=cloneState(u.statsBefore[k]);
 ({board,ages,bonusScore,season,choices,selTool,turn,actions,ecoView,threeStarPromptSeen,eventHistory}=u);
 preview=null;inspectedTile=null;animalPos={};ripples=[];floaters=[];bursts=[];eventFx=null;invalidateBoard();resetScene();cancelPreview();renderToolbar();updateHUD();saveChallenge();persist();guardKeys();$("board").focus?.();
}
function updateRunControls(){const p=patchText(),active=mode==="challenge"&&!over;$("undoBtn").hidden=!active;$("restartBtn").hidden=!active;$("undoBtn").textContent=p[0];$("restartBtn").textContent=p[1];$("undoBtn").disabled=!validUndo(undoStep);}

function runLater(fn,delay){const epoch=runEpoch;return setTimeout(()=>{if(epoch===runEpoch)fn()},delay)}
const key=(x,y)=>x+","+y;
function emptyBoard(n){return Array.from({length:n},()=>Array(n).fill(null))}
function neighbors(x,y,n){const r=[];[[1,0],[-1,0],[0,1],[0,-1]].forEach(d=>{const a=x+d[0],b=y+d[1];if(a>=0&&b>=0&&a<n&&b<n)r.push([a,b])});return r}
function groupSize(b,n,x,y,type){const seen=new Set([key(x,y)]),st=[[x,y]];while(st.length){const[cx,cy]=st.pop();neighbors(cx,cy,n).forEach(([a,c])=>{if(b[c][a]===type&&!seen.has(key(a,c))){seen.add(key(a,c));st.push([a,c])}})}return seen}
function combosOn(b,n){
 const has={};let forestCells=new Set(),wetCells=new Set();
 for(let y=0;y<n;y++)for(let x=0;x<n;x++){const c=b[y][x];if(!c)continue;
  if(c==="tree"&&groupSize(b,n,x,y,"tree").size>=3)groupSize(b,n,x,y,"tree").forEach(k=>forestCells.add(k));
  if(c==="lake"&&groupSize(b,n,x,y,"lake").size>=3)groupSize(b,n,x,y,"lake").forEach(k=>wetCells.add(k));}
 has.forest=forestCells.size>=3;has.wetland=wetCells.size>=3;
 let flower=false;
 for(let y=0;y<n;y++)for(let x=0;x<n;x++){const c=b[y][x];if(!c)continue;if(c==="flower")flower=true;
  const nb=neighbors(x,y,n).map(([a,d])=>b[d][a]);
  if(c==="lake"&&neighbors(x,y,n).some(([a,d])=>forestCells.has(key(a,d))))has.deer=true;
  if(c==="flower"&&nb.includes("tree"))has.butterfly=true;
  if(c==="lake"&&(nb.includes("flower")||nb.includes("tree")))has.duck=true;
  if(c==="house"&&nb.includes("flower"))has.happiness=true;
  if(c==="rock"&&neighbors(x,y,n).some(([a,d])=>forestCells.has(key(a,d))))has.fox=true;}
 has.spirit=!!(has.forest&&has.wetland&&flower);
 return has}
function scoreOf(b,n,bonus,ec=null){
 let s=bonus||0;
 for(let y=0;y<n;y++)for(let x=0;x<n;x++){const c=b[y][x];if(!c)continue;s+=BASE[c];
  [[1,0],[0,1]].forEach(d=>{const a=x+d[0],e=y+d[1];if(a<n&&e<n&&b[e][a]){const k=[c,b[e][a]].sort().join("|");s+=PAIR[k]||0}})}
 const eco=mode==="challenge"?(ec||ecoAnalyze(b,n,missionId,turn,eventHistory)):null;
 const has=eco?eco.has:combosOn(b,n);COMBOS.forEach(c=>{if(has[c.id])s+=c.pts});
 if(eco?.growthTicks)s+=EXTRA_KEYS.reduce((sum,k,i)=>sum+(eco.metrics[k]||0)*(i<6?5:12),0);
 if(eco)s+=eco.metrics.ancient*40+eco.metrics.lotus*30+eco.metrics.rareDeer*90+eco.metrics.rareDuck*70-eco.metrics.pressure*12-eco.dry.size*12-eco.flooded.size*8+eco.ducklings.size*25+eco.fawns.size*35;
 return{score:Math.max(0,s),has,eco}}
function curScore(){
 if(scoreRevision!==boardRevision){scoreCache=scoreOf(board,N,0);scoreRevision=boardRevision;}
 return {score:scoreCache.score+bonusScore,has:scoreCache.has,eco:scoreCache.eco};
}
function levelOf(s){return s>=1100?5:s>=750?4:s>=450?3:s>=200?2:1}
function stageOf(s){return s>=900?3:s>=500?2:s>=200?1:0}
function gradeOf(s){return s>=1100?"S":s>=800?"A":s>=500?"B":"C"}
// ---------- quests ----------
function todayStr(){const d=new Date();return d.getFullYear()+"-"+(d.getMonth()+1)+"-"+d.getDate()}
function seedRand(seed){let h=2166136261;for(const ch of seed){h^=ch.charCodeAt(0);h=Math.imul(h,16777619)}return()=>{h=Math.imul(h^h>>>15,2246822519);h^=h>>>13;return(h>>>0)/4294967296}}
const QUESTPOOL=[
 {id:"trees",goal:5,zh:"放置 5 棵樹",en:"Place 5 trees"},
 {id:"flowers",goal:4,zh:"放置 4 片花田",en:"Place 4 flower fields"},
 {id:"lakes",goal:3,zh:"放置 3 座湖泊",en:"Place 3 lakes"},
 {id:"houses",goal:3,zh:"放置 3 間房屋",en:"Place 3 houses"},
 {id:"rocks",goal:4,zh:"放置 4 塊岩石",en:"Place 4 rocks"},
 {id:"place12",goal:12,zh:"放置 12 個物件",en:"Place 12 objects"},
 {id:"combo2",goal:2,zh:"觸發 2 種生態組合",en:"Trigger 2 combos"},
 {id:"score400",goal:400,zh:"生態分達到 400",en:"Reach 400 eco score"}];
function dailyQuests(){const r=seedRand(todayStr());const pool=[...QUESTPOOL];const out=[];
 while(out.length<3){out.push(pool.splice(Math.floor(r()*pool.length),1)[0])}return out}
function ensureQuestDay(){if(save.questDay!==todayStr()){save.questDay=todayStr();save.questProg={};save.questClaimed=[];persist()}}
function questBump(id,amt){if(mode!=="free")return;ensureQuestDay();save.questProg[id]=(save.questProg[id]||0)+amt;
 dailyQuests().forEach(q=>{if(q.id===id&&save.questProg[id]>=q.goal&&!save.questClaimed.includes(id)){
  save.questClaimed.push(id);save.questsDone++;bonusScore+=30;banner(t().questDone+" +30");sfx("quest")}});
 persist();updateHUD()}
function questSet(id,val){if(mode!=="free")return;ensureQuestDay();if(val>(save.questProg[id]||0)){save.questProg[id]=val;
 dailyQuests().forEach(q=>{if(q.id===id&&val>=q.goal&&!save.questClaimed.includes(id)){
  save.questClaimed.push(id);save.questsDone++;bonusScore+=30;banner(t().questDone+" +30");sfx("quest")}});
 persist();updateHUD()}}
// ---------- audio ----------
let AC=null,ambientNodes=null;
function audio(){if(!AC)AC=new(window.AudioContext||window.webkitAudioContext)();if(AC.state==="suspended")AC.resume();return AC}
function tone(f,d,type,g,slide){if(!save.sound||pausedByHost||document.hidden||$("game").style.display!=="block")return;try{const ac=audio(),o=ac.createOscillator(),gn=ac.createGain();
 o.type=type||"sine";o.frequency.value=f;if(slide)o.frequency.exponentialRampToValueAtTime(slide,ac.currentTime+d);
 gn.gain.setValueAtTime(g||.05,ac.currentTime);gn.gain.exponentialRampToValueAtTime(.0001,ac.currentTime+d);
 o.connect(gn).connect(ac.destination);o.start();o.stop(ac.currentTime+d)}catch(e){}}
function sfx(kind){if(kind==="mature"){tone(560,.13,"sine",.035,760);setTimeout(()=>tone(890,.16,"triangle",.028,1120),65)}
 else if(kind==="place"){tone(520,.12,"sine",.05,760)}
 else if(kind==="tree"){tone(340,.2,"triangle",.04,520);setTimeout(()=>tone(680,.14,"sine",.025,900),70)}
 else if(kind==="flower"){tone(880,.16,"sine",.04,1174);setTimeout(()=>tone(1318,.18,"sine",.03),90)}
 else if(kind==="house"){tone(392,.14,"triangle",.05);setTimeout(()=>tone(587,.2,"triangle",.05),100)}
 else if(kind==="rock"){tone(190,.12,"square",.03,140)}
 else if(kind==="duck"){tone(620,.09,"sawtooth",.028,430);setTimeout(()=>tone(620,.09,"sawtooth",.028,430),140)}
 else if(kind==="fox"){tone(990,.12,"sine",.035,1320)}
 else if(kind==="spirit"){tone(1568,.5,"sine",.045,2093);setTimeout(()=>tone(2093,.6,"sine",.035),160)}
 else if(kind==="deer"){tone(740,.22,"triangle",.04,990)}
 else if(kind==="lake"){tone(700,.25,"sine",.05,420);setTimeout(()=>tone(980,.18,"sine",.03,720),110)}
 else if(kind==="combo"){tone(659,.18,"triangle",.06);setTimeout(()=>tone(880,.22,"triangle",.06),110);setTimeout(()=>tone(1318,.3,"triangle",.05),230)}
 else if(kind==="quest"){tone(784,.15,"triangle",.06);setTimeout(()=>tone(1174,.25,"triangle",.06),120)}
 else if(kind==="event"){tone(1046,.4,"sine",.05,1568)}else if(kind==="remove"){tone(300,.15,"sine",.04,180)}}
function setAmbient(on){try{if(on&&save.sound&&!ambientNodes){const ac=audio();
  const len=ac.sampleRate*2,buf=ac.createBuffer(1,len,ac.sampleRate),d=buf.getChannelData(0);
  for(let i=0;i<len;i++)d[i]=(Math.random()*2-1)*.4;
  const src=ac.createBufferSource();src.buffer=buf;src.loop=true;
  const f=ac.createBiquadFilter();f.type="lowpass";f.frequency.value=420;
  const g=ac.createGain();g.gain.value=.018;src.connect(f).connect(g).connect(ac.destination);src.start();
  const chirp=setInterval(()=>{if(!save.sound)return;const r=Math.random();
   if(r<.55){const f=2100+Math.random()*1000;tone(f,.13,"sine",.011,f*1.35);
    if(Math.random()<.6)setTimeout(()=>tone(f*1.12,.11,"sine",.009,f*1.45),170)}
   else if(r<.8)tone(1250+Math.random()*500,.22,"sine",.008,760)},3400);
  const src2=ac.createBufferSource();src2.buffer=buf;src2.loop=true;src2.playbackRate.value=.7;
  const f2=ac.createBiquadFilter();f2.type="bandpass";f2.frequency.value=1500;f2.Q.value=.8;
  const g2=ac.createGain();g2.gain.value=.006;
  const lfo=ac.createOscillator();lfo.frequency.value=.23;const lg=ac.createGain();lg.gain.value=.0035;
  lfo.connect(lg).connect(g2.gain);src2.connect(f2).connect(g2).connect(ac.destination);src2.start();lfo.start();
  ambientNodes={src,chirp,src2,lfo}}
 else if(!on&&ambientNodes){ambientNodes.src.stop();if(ambientNodes.src2)ambientNodes.src2.stop();if(ambientNodes.lfo)ambientNodes.lfo.stop();clearInterval(ambientNodes.chirp);ambientNodes=null}}catch(e){}}
// Renderer lives in scene.js; all game state remains in this module.
const cv=$("board");
let bursts=[],hearts=[],smokes=[],trails=[],animalState={};
let boardRevision=0,scoreRevision=-1,scoreCache=null;
let emptyRevision=-1,emptyCache=[],locatedTile=null;
function tileMutable(x,y){return mode!=="challenge"||terrainAt(missionId,x,y)==="."}
function emptyTiles(){
 if(emptyRevision!==boardRevision){emptyCache=[];for(let y=0;y<N;y++)for(let x=0;x<N;x++)if(!board[y][x]&&tileMutable(x,y))emptyCache.push([x,y]);emptyRevision=boardRevision}
 return emptyCache;
}
function invalidateBoard(){boardRevision++;scoreRevision=-1;locatedTile=null;inspectedTile=null;}
function removableTiles(){
 const ec=curScore().eco;if(!ec)return [];
 const candidates=[];
 for(let y=0;y<N;y++)for(let x=0;x<N;x++)if(board[y][x]==="house"&&tileMutable(x,y)){
  const affected=neighbors(x,y,N).filter(([a,b])=>ec.pressure.has(key(a,b)));
  if(affected.length){const immediate=affected.filter(([a,b])=>neighbors(a,b,N).filter(([u,v])=>board[v][u]==="house").length===1).length;candidates.push({tile:[x,y],immediate,affected:affected.length})}
 }
 // Prioritize houses whose removal immediately restores the most habitat.
 return candidates.sort((a,b)=>b.immediate-a.immediate||b.affected-a.affected).map(c=>c.tile);
}
function updateFinder(){
 const finder=$("emptyBtn"),removing=mode==="challenge"&&selectedType()==="bulldoze",tiles=removing?removableTiles():emptyTiles();
 finder.hidden=mode!=="challenge"||tiles.length===0||over;
 finder.textContent=(removing?v8Text().findPressure:help().find);finder.title=removing?v8Text().findPressure:hintText().emptyHelp;
 finder.disabled=tiles.length===0||over;
}
function findEmpty(){
 if(mode!=="challenge"||over||pausedByHost||hintOpen||settingsOpen)return;
 const removing=selectedType()==="bulldoze",tiles=removing?removableTiles():emptyTiles();if(!tiles.length)return;
 const i=locatedTile?tiles.findIndex(([x,y])=>x===locatedTile[0]&&y===locatedTile[1]):-1;
 locatedTile=tiles[(i+1)%tiles.length];
 if(!selectedType())selTool=0;
 showPreview(...locatedTile);
 $("buildHint").textContent=hintText().confirm;
}
function drawChoices(){
 const bag=[...BASIC_TYPES];
 for(let i=bag.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[bag[i],bag[j]]=[bag[j],bag[i]]}
 return bag.slice(0,3)
}
// ---------- UI ----------
let bannerTimer=null,bannerQueue=[],bannerBusy=false;
function banner(msg){bannerQueue.push(msg);if(!bannerBusy)nextBanner()}
function nextBanner(){const b=$("banner");const msg=bannerQueue.shift();
 if(msg===undefined){bannerBusy=false;b.classList.remove("show");return}
 bannerBusy=true;b.textContent=msg;b.classList.add("show");
 clearTimeout(bannerTimer);bannerTimer=setTimeout(nextBanner,2100)}
function updateHUD(){
 const{score}=curScore(),lv=levelOf(score),thr=[0,200,450,750,1100,1100];
 $("scorePill").textContent=t().score+" "+score;
 const empty=emptyTiles().length,h=hintText();
 $("boardEmpty").textContent=formatHint(h.remaining,empty);
 $("game").classList.toggle("free-mode",mode==="free");
 for(const [id,label] of [["seasonBtn",h.season+" · "+t().season[season]],["soundBtn",h.sound],["guideBtn",h.guide],["homeBtn",h.home],["buildHelpBtn",h.hint]]){$(id).title=label;$(id).setAttribute("aria-label",label)}
 updateFinder();updateRunControls();
 $("turnPill").textContent=mode==="challenge"?(t().turn+" "+turn+"/"+missionLimit(missionId)):(""+t().free);
 ensureQuestDay();const done=dailyQuests().filter(q=>save.questClaimed.includes(q.id)).length;
 $("questPill").hidden=mode==="challenge";$("questPill").textContent=t().quests+" "+done+"/3";
 renderSettings();
 updateAlbumControls();
 setControlIcon($("soundBtn"),save.sound?"sound":"mute");$("soundBtn").setAttribute("aria-pressed",String(save.sound));
 const lo=thr[lv-1],hi=thr[lv];$("levelfill").style.width=(lv>=5?100:Math.min(100,(score-lo)/(hi-lo)*100))+"%";
 $("stageLine").hidden=mode==="challenge";$("stageLine").textContent=mode==="challenge"?"":t().level+" Lv."+lv+" · "+t().stage[stageOf(score)]+(lv<5?(" · "+t().next+" "+hi):" · "+t().max);
 if(mode==="free")$("turnPill").classList.remove("turn-warning");
 $("levelbar").hidden=mode==="challenge";
 ecoGoals(preview?.ecoAfter||null);
 if((mode!=="challenge"||!isDailyMission(missionId))&&score>save.best){save.best=score;persist()}
 checkAchievements()}
function renderToolbar(){
 const bar=$("toolbar");bar.innerHTML="";
 resetEcoFeedback();
 const tools=mode==="challenge"?(canRemove(missionId)?[...choices,"bulldoze"]:choices):[...BASIC_TYPES,"bulldoze"];
 tools.forEach((type,i)=>{const b=document.createElement("button");
  const role={tree:"forest",lake:"water",flower:"pollinator",house:"homes",rock:"fox"};
  const toolSub=mode==="challenge"?"":type==="bulldoze"?"":BASE[type]+" pt";
  b.className="tool"+(selTool===type&&mode==="free"||mode==="challenge"&&selTool===i?" sel":"");
  b.setAttribute("aria-pressed",b.classList.contains("sel"));b.title=mode==="challenge"?(ecoText().tips[type]||t().types[type]):t().types[type];b.innerHTML=`<span class="ic tool-art art-${type}" aria-hidden="true">${SPECIAL_TYPES.includes(type)?'<canvas class="special-art" width="100" height="76"></canvas>':'<img src="assets/'+type+'.webp" alt="" onerror="this.hidden=true;this.parentElement.classList.add(\'fallback\')">'}<span class="art-fallback"></span></span><div class="nm">${t().types[type]}</div>${toolSub?`<div class="pt">${toolSub}</div>`:""}`;
  b.onclick=()=>{const tile=preview?[preview.x,preview.y]:locatedTile;selTool=mode==="challenge"?i:type;preview=null;inspectedTile=null;$("previewBar").classList.remove("show");Array.from(bar.children).forEach((btn,j)=>{btn.classList.toggle("sel",j===i);btn.setAttribute("aria-pressed",j===i)});resetEcoFeedback();updateFinder();
   if(mode==="challenge"){saveChallenge();if(tile&&(type==="bulldoze"?!!board[tile[1]][tile[0]]:!board[tile[1]][tile[0]]))showPreview(...tile)}};
  bar.appendChild(b);if(SPECIAL_TYPES.includes(type)){const icon=b.querySelector?.("canvas");if(icon)paintSpecialIcon(icon,type)}})}
function selectedType(){return mode==="challenge"?(canRemove(missionId)&&selTool===3?"bulldoze":choices[selTool]):selTool}
function showPreview(x,y){
 if(over||pausedByHost||threeStarPromptOpen||runDialog||atRunLimit()||hintOpen||settingsOpen||!Number.isInteger(x)||!Number.isInteger(y)||x<0||y<0||x>=N||y>=N)return;
 const type=selectedType();if(!type)return;
 if(mode==="challenge"&&!tileMutable(x,y)){inspectTerrainTile(x,y);return}
 if(mode==="challenge"&&board[y][x]&&type!=="bulldoze"){inspectEcoTile(x,y);return}
 if(mode==="free"&&type!=="bulldoze"&&board[y][x]===type)return;
 if(type==="bulldoze"&&!board[y][x])return;
 setBoardNotice();
 const before=curScore();
 const nb=board.map(r=>[...r]);nb[y][x]=type==="bulldoze"?null:type;
 const after=scoreOf(nb,N,bonusScore,mode==="challenge"?ecoAnalyze(nb,N,missionId,turn+1,eventCarry(before.eco)):null);
 const delta=after.score-before.score;
 const trig=COMBOS.filter(c=>after.has[c.id]&&!before.has[c.id]);
 inspectedTile=null;
 const impact=mode==="challenge"?ecologyDelta(before.eco,after.eco):null;
 preview={x,y,type,delta,trig:trig.map(c=>c.id),impact,ecoAfter:after.eco};
 $("pvDelta").textContent=(delta>=0?"+":"")+delta;$("pvDelta").classList.toggle("negative",delta<0);
 $("pvText").textContent=(type==="bulldoze"?t().remove:t().types[type])+
  (trig.length?(" · "+t().will+" "+trig.map(c=>t().combo[c.id]).join("、")):"")+" · "+tileLabel(x,y);
 $("confirmBtn").textContent=(type==="bulldoze"?t().remove:t().confirm);$("cancelBtn").textContent=t().cancel;
 $("previewBar").classList.add("show");$("buildHint").textContent=mode==="challenge"?hintText().confirm:hintText().freeConfirm;if(impact)renderEcoPreview(type,before.eco,after.eco,impact)}
function confirmPlace(){
 if(!preview||over||pausedByHost||threeStarPromptOpen||runDialog||atRunLimit()||hintOpen||settingsOpen)return;const{x,y,type,delta,trig,impact}=preview;
 if(mode==="challenge"&&(!tileMutable(x,y)||board[y][x]&&!(canRemove(missionId)&&type==="bulldoze")||type==="bulldoze"&&!canRemove(missionId)))return;
 if(type==="bulldoze"&&!board[y][x])return;
 if(mode==="challenge")undoStep=captureUndo();
 const replacing=board[y][x]&&type!=="bulldoze";
 const previousEco=mode==="challenge"?curScore().eco:null;eventHistory=eventCarry(previousEco);
 board[y][x]=type==="bulldoze"?null:type;ages[y][x]=1;invalidateBoard();markPlaced(x,y,type);
 preview=null;setBoardNotice();$("previewBar").classList.remove("show");
 actions++;turn++;save.placed++;
 const{cx,cy}=iso(x,y,N);floaters.push({x:cx,y:cy-30,text:(delta>=0?"+":"")+delta,t0:Date.now()});
 // chain ripple: placed cell then neighbors sequentially
 ripples.push({x,y,t0:Date.now(),delay:0});
 const chainCol={tree:"#57b95e",flower:"#ff8fb5",lake:"#4daed2",house:"#ff6b9d",rock:"#b9c4cc",bulldoze:"#e84a4a"}[type]||"#c9b774";
 bursts.push({x:cx,y:cy-16,t0:Date.now(),delay:60,col:chainCol,seed:Math.random()*7});
 neighbors(x,y,N).forEach(([a,b],i)=>{ripples.push({x:a,y:b,t0:Date.now(),delay:150*(i+1)});
  const np=iso(a,b,N);bursts.push({x:np.cx,y:np.cy-14,t0:Date.now(),delay:150*(i+1)+70,col:chainCol,seed:Math.random()*7})});
 for(let j=0;j<N;j++)for(let i=0;i<N;i++)if(board[j][i])ages[j][i]=(ages[j][i]||1)+.34;
 sfx(type==="bulldoze"?"remove":SPECIAL_TYPES.includes(type)?"place":type);
 if(type!=="bulldoze"){questBump({tree:"trees",flower:"flowers",lake:"lakes",house:"houses",rock:"rocks"}[type],1);questBump("place12",1)}
 // combos discovered
 const state=curScore(),has=state.has;let newCombo=0;
 if(RELEASE>=18&&state.eco?.growthTicks&&EXTRA_KEYS.slice(0,6).some(k=>(state.eco.metrics[k]||0)>(previousEco?.metrics[k]||0))){banner(extraText()[0]);sfx("mature")}
 if(state.eco?.weather&&state.eco.weather!==previousEco?.weather){banner(phaseLabel(state.eco.weather));sfx("event")}
 if(state.eco){const newFinds=EVO_KEYS.filter(k=>state.eco.metrics[k]>0&&!save.discoveries.includes(k));if(newFinds.length){save.discoveries.push(...newFinds);banner(newFinds.map(k=>ecoText().metrics[k][0]).join(" · "));}}
 COMBOS.forEach(c=>{if(has[c.id]&&!save.disc.includes(c.id)){save.disc.push(c.id);newCombo++;
  if(c.animal&&!save.animals.includes(c.id))save.animals.push(c.id)}});
 if(trig.length){runLater(()=>{if(mode==="free")banner(trig.map(id=>t().combo[id]).join("  "));sfx("combo");
   trig.forEach(id=>{if(["duck","fox","spirit","deer"].includes(id))runLater(()=>sfx(id),260)})},420)}
 if(newCombo)questBump("combo2",newCombo);
 questSet("score400",curScore().score);
 // season every 12 actions
 if(actions%12===0){season=(season+1)%4;if(mode==="free")banner(t().season[season])}
 // expansion
 const score=curScore().score;
 if(mode==="free"){if(N===6&&score>=280)expand(7);else if(N===7&&score>=620)expand(8)}
 // random event
 if(mode==="free"&&!over&&Math.random()<.09){const kinds=["meteor","rainbow","harvest"];
  const kind=kinds[Math.floor(Math.random()*3)];const pts=kind==="harvest"?50:40;
  bonusScore+=pts;eventFx={kind,t0:Date.now()};
  runLater(()=>{banner(t().event[kind]+" +"+pts);sfx("event")},trig.length?1500:500)}
 if(mode==="challenge"){choices=missionOffers(missionId,turn);selTool=canRemove(missionId)&&type==="bulldoze"&&removableTiles().length?3:0;
  if(atRunLimit()&&RELEASE<20)return endChallenge();}
 else saveFree();
 persist();renderToolbar();updateHUD();
 if(impact&&mode==="challenge")renderEcoPreview(type,null,curScore().eco,impact,true);
 if(mode==="challenge"){undoStep.statsAfter=undoStats();saveChallenge();if(atRunLimit()){openRunDialog("limit");return}}
 checkThreeStarPrompt()}
function expand(n){const nb=emptyBoard(n),na=emptyBoard(n).map(r=>r.map(()=>0));
 for(let y=0;y<N;y++)for(let x=0;x<N;x++){nb[y][x]=board[y][x];na[y][x]=ages[y][x]}
 board=nb;ages=na;N=n;invalidateBoard();markExpansion();save.maxN=Math.max(save.maxN,n);animalPos={};
 banner(t().expand+" "+n+"×"+n);sfx("combo");persist()}
function saveFree(){save.free={N,board,ages,bonusScore,season};persist()}
function checkAchievements(){
 const ctx={placed:save.placed,disc:new Set(save.disc),best:save.best,maxN:save.maxN,
  questsDone:save.questsDone,bestGrade:save.bestGrade};
 ACH.forEach(a=>{if(!save.ach.includes(a.id)&&a.test(ctx)){save.ach.push(a.id);persist();
  runLater(()=>banner(t().achUnlock+"："+(save.lang==="zh"?a.zh:a.en)),900)}})}
function endChallenge(advance=false){
 if(over||mode!=="challenge"||hintOpen||settingsOpen)return;
 closeRunDialog();closeThreeStarPrompt();undoStep=null;
 over=true;clearChallenge();preview=null;inspectedTile=null;$("previewBar").classList.remove("show");
 const state=curScore(),score=state.score,id=missionId;
 const daily=isDailyMission(id);
 const regionIndex=RELEASE>=19&&!daily?Math.floor(LEVEL_IDS.indexOf(id)/6):-1;
 const wasRestored=regionIndex>=0&&worldRegion(regionIndex).complete;
 const wasPerfect=RELEASE>=20&&worldPerfect();
 const collected=collectChallenge(state);
 $("endCard").innerHTML=daily?dailyMissionResults(id,state.eco,score):missionResults(id,state.eco,score);
 const regionRestored=regionIndex>=0&&!wasRestored&&worldRegion(regionIndex).complete;
 const newWorldPerfect=RELEASE>=20&&!daily&&!wasPerfect&&worldPerfect();
 if(newWorldPerfect)$("endCard").innerHTML=$("endCard").innerHTML.replace('<div class="result-actions">','<div class="world-reward"><div><strong>'+livingText()[1]+'</strong><p>'+livingText()[2]+'</p></div></div><div class="result-actions"><button id="worldVictoryBtn">'+livingText()[3]+'</button>');
 if(regionRestored)$("endCard").innerHTML=$("endCard").innerHTML.replace('<div class="result-actions">',worldRegionReward(regionIndex)+'<div class="result-actions">');
 if(collected)$("endCard").innerHTML+='<p class="album-earned" role="status">'+albumText().earned+'</p>';
 if(!daily){save.best=Math.max(save.best,score);if(missionStars(id,state.eco)===3)save.bestGrade="S";}
 persist();updateHUD();
 const next=nextMission(id);
 if(advance&&next&&!regionRestored&&!newWorldPerfect&&missionClear(id,state.eco)){startGame("challenge",next);if(!threeStarPromptOpen)$("board").focus?.();return}
 if(RELEASE>=18&&missionClear(id,state.eco)){
  const canvas=document.createElement("canvas");canvas.width=SCENE_W;canvas.height=SCENE_H;canvas.className="victory-island";canvas.setAttribute("aria-label",extraText()[15]);$("endCard").appendChild(canvas);paintIslandSnapshot(canvas, captureIsland(state,missionStars(id,state.eco)),id);
 }
 $("endCard").insertAdjacentHTML?.("beforeend",'<p class="keyboard-help">'+patchText()[7]+'</p>');
 $("endModal").classList.add("show");$("game").inert=true;guardKeys();$("endHomeBtn").focus?.();
 if(newWorldPerfect)$("worldVictoryBtn").onclick=()=>{$("endModal").classList.remove("show");showMenu();renderMissionPicker()};
 if(missionClear(id,state.eco)&&next)$("nextBtn").onclick=()=>{$("endModal").classList.remove("show");startGame("challenge",next)};
 $("againBtn").onclick=()=>{$("endModal").classList.remove("show");showMenu();if(daily)renderDailyPicker();else renderMissionPicker()};
 $("retryBtn").onclick=()=>{$("endModal").classList.remove("show");startGame("challenge",id)};
 $("endHomeBtn").onclick=()=>{$("endModal").classList.remove("show");showMenu()}
}
function showGuide(){
 ensureQuestDay();
 const mkeys={forest:"forest",deer:"deer",butterfly:"pollinator",duck:"duck",happiness:"homes",fox:"fox",wetland:"water",spirit:"pollinator"};
 const hint=id=>mode==="challenge"?(id==="spirit"?ecoText().desc.spirit:ecoText().metrics[mkeys[id]][1]):t().hint[id];
 const comboRows=COMBOS.map(c=>{const known=save.disc.includes(c.id);
  return`<div class="row${known?"":" locked"}"><span>${known?guideArt(c.id)+t().combo[c.id]:"？？？"}</span>
   <span>${hint(c.id)} · ${c.pts}pt</span></div>`}).join("");
 const animalRows=COMBOS.filter(c=>c.animal).map(c=>{const known=save.animals.includes(c.id);
  return`<div class="row rare${c.rare}${known?"":" locked"}"><span>${known?guideArt(c.id)+t().combo[c.id]:hint(c.id)}</span>
   <span>${"★".repeat(c.rare)}${"☆".repeat(3-c.rare)}</span></div>`}).join("");
 const achRows=ACH.map(a=>`<div class="row"><span>${save.ach.includes(a.id)?"":uiIcon("lock")} ${save.lang==="zh"?a.zh:a.en}</span>
  <span>${save.ach.includes(a.id)?"✔":""}</span></div>`).join("");
 const questRows=dailyQuests().map(q=>{const p=Math.min(save.questProg[q.id]||0,q.goal);
  return`<div class="row"><span>${save.lang==="zh"?q.zh:q.en}</span><b>${p}/${q.goal}${save.questClaimed.includes(q.id)?" ✔":""}</b></div>
  <div class="qbar"><i style="width:${p/q.goal*100}%"></i></div>`}).join("");
 $("guideCard").innerHTML=`<h2>${t().guide}</h2>${mode==="challenge"?("<p>"+ecoText().rules+"</p>"+(MISSIONS[missionId].land?"<p>"+terrainText().guide+"</p>":"")+(MISSIONS[missionId].weather?PHASES.slice(1).map((phase,i)=>"<p><b>"+phaseLabel(phase)+"</b> · "+eventText().rules[i+1]+"</p>").join(""):"")):""}<h3>${t().combos}</h3>${comboRows}
  <h3>${t().animals}</h3>${animalRows}${discoveryGuide()}${mode==="free"?("<h3>"+t().daily+"</h3>"+questRows):""}
  <h3>${t().ach} ${save.ach.length}/12</h3>${achRows}
  <div style="text-align:center"><button id="guideClose">${t().close}</button></div>`;
 $("guideModal").classList.add("show");
 $("guideClose").onclick=()=>$("guideModal").classList.remove("show")}
function startGame(m,id=null){
 closeDailyPicker(false);
 if(m==="challenge"&&isDailyMission(id))dailyMissionId(id.slice(6));
 runEpoch++;closeRunDialog();closeSettings(false);closeHint(false);closeThreeStarPrompt();$("game").inert=false;undoStep=null;threeStarPromptSeen=false;$("endModal").classList.remove("show");
 mode=m;save.mode=m;over=false;preview=null;animalPos={};ripples=[];floaters=[];bursts=[];eventFx=null;resetScene();
 $("previewBar").classList.remove("show");
 if(m==="free"&&save.free&&[6,7,8].includes(save.free.N)&&Array.isArray(save.free.board)&&save.free.board.length===save.free.N&&save.free.board.every(r=>Array.isArray(r)&&r.length===save.free.N&&r.every(v=>v===null||TYPES.includes(v)))){N=save.free.N;board=save.free.board;ages=Array.isArray(save.free.ages)&&save.free.ages.length===N?save.free.ages:emptyBoard(N).map(r=>r.map(()=>3));
  bonusScore=save.free.bonusScore||0;season=save.free.season||0;selTool="tree"}
 else{N=6;board=emptyBoard(6);ages=emptyBoard(6).map(r=>r.map(()=>0));bonusScore=0;season=0;
  selTool=m==="challenge"?0:"tree"}
 const pending=m==="challenge"?readChallenge(id):null;
 const resumed=pending&&(!id||pending.missionId===id)?pending:null;
 if(m==="challenge"){missionId=resumed?.missionId||(Object.hasOwn(MISSIONS,id)&&missionUnlocked(id)?id:campaignProgress().next);ecoView=resumed?.ecoView!==false;threeStarPromptSeen=resumed?.threeStarPromptSeen===true;}
 if(m==="challenge"&&!resumed){board=missionSeed(missionId);ages=board.map(r=>r.map(c=>c?3:0))}
 if(resumed){
  N=resumed.N;board=resumed.board;
  ages=Array.from({length:N},(_,y)=>Array.from({length:N},(_,x)=>Number.isFinite(resumed.ages?.[y]?.[x])?resumed.ages[y][x]:3));
  bonusScore=resumed.bonusScore;season=resumed.season;
 }
 eventHistory=cleanEventHistory(resumed?.eventHistory,N);
 invalidateBoard();turn=m==="challenge"?(resumed?.turn||0):board.flat().filter(c=>c).length;actions=turn;
 choices=resumed?resumed.choices:mode==="challenge"?missionOffers(missionId,turn):drawChoices();
 if(resumed)selTool=[0,1,2,...(canRemove(missionId)?[3]:[])].includes(resumed.selTool)?resumed.selTool:0;
 undoStep=validUndo(resumed?.undoStep)?resumed.undoStep:null;
 keyboardTile=[0,0];
 if(m==="challenge")saveChallenge();
 $("menu").style.display="none";$("game").style.display="block";
 setAmbient(true);persist();renderToolbar();updateHUD();if(RELEASE>=20&&atRunLimit())openRunDialog("limit");else checkThreeStarPrompt()}
function showMenu(){
 closeDailyPicker(false);
 runEpoch++;closeRunDialog();closeSettings(false);closeHint(false);closeThreeStarPrompt();$("game").inert=false;
 updateBrand();resetScene();
 if(mode==="free")saveFree();
 $("game").style.display="none";$("menu").style.display="";setAmbient(false);
 const c=campaignText(),p=campaignProgress(),active=readChallenge();
 $("btnChallenge").textContent=t().challenge;$("btnFree").textContent=t().free;renderDailyMenu();renderAlbumMenu();
 ensureQuestDay();
 $("menuMeta").innerHTML='<div class="menu-campaign"><span>'+c.cleared+' <b>'+p.cleared+'/'+LEVEL_IDS.length+'</b></span><span>'+c.stars+' <b>'+p.stars+'/'+LEVEL_IDS.length*3+'</b></span><span>'+v8Text().atlas+' <b>'+save.discoveries.length+'/4</b></span></div><div class="menu-progress"><i style="width:'+p.cleared/LEVEL_IDS.length*100+'%"></i></div>'+(active?'<button id="resumeRunBtn">'+c.resume+' · '+levelNumber(active.missionId)+'</button>':p.cleared===LEVEL_IDS.length?c.complete:c.current+' · '+levelNumber(p.next)+' '+levelName(p.next));
 if(active)$("resumeRunBtn").onclick=()=>startGame("challenge",active.missionId);
 drawPreviewIsland()}
function fillLang(sel){sel.innerHTML=LANGS.map(l=>`<option value="${l}">${LANGNAME[l]}</option>`).join("");
 sel.value=save.lang;sel.onchange=()=>{save.lang=sel.value;persist();updateBrand();
  $("langSel").value=save.lang;$("langSelMenu").value=save.lang;
  document.documentElement.lang=save.lang==="zh"?"zh-Hant":save.lang;
  if($("game").style.display==="block"){const keepSettings=settingsOpen,tile=preview?[preview.x,preview.y]:inspectedTile;if(keepSettings)closeSettings(false);preview=null;renderToolbar();updateHUD();if(tile)showPreview(...tile);if(keepSettings)openSettings()}else showMenu()}}
// board click -> iso inverse
cv.addEventListener("pointerdown",e=>{
 if(over||pausedByHost||hintOpen||settingsOpen||runDialog||threeStarPromptOpen||e.button>0)return;const r=cv.getBoundingClientRect();
 const px=(e.clientX-r.left)*cv.width/r.width,py=(e.clientY-r.top)*cv.height/r.height;
 const {tw,th,cx:ox,cy:oy}=iso(0,0,N);
 const dx=(px-ox)/(tw/2),dy=(py-oy)/(th/2);
 const hit=hitWorldTile(px,py);const [x,y]=hit||[Math.round((dx+dy)/2),Math.round((dy-dx)/2)];keyboardTile=[x,y];
 if(x<0||y<0||x>=N||y>=N)return;
 if(preview&&preview.x===x&&preview.y===y){confirmPlace();return}
 showPreview(x,y)});
let keyboardTile=[0,0];
cv.addEventListener("keydown",e=>{
 if(over||pausedByHost||hintOpen||settingsOpen||!["ArrowLeft","ArrowRight","ArrowUp","ArrowDown","Enter"," "].includes(e.key))return;
 e.preventDefault();
 if(preview)keyboardTile=[preview.x,preview.y];
 const [x,y]=keyboardTile;
 if(e.key==="Enter"||e.key===" "){if(preview&&preview.x===x&&preview.y===y)confirmPlace();else showPreview(x,y);return}
 const d={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];
 keyboardTile=[Math.max(0,Math.min(N-1,x+d[0])),Math.max(0,Math.min(N-1,y+d[1]))];
 showPreview(...keyboardTile)
});

$("emptyBtn").onclick=findEmpty;
$("confirmBtn").onclick=confirmPlace;
$("cancelBtn").onclick=cancelPreview;
$("undoBtn").onclick=undoPlacement;
$("restartBtn").onclick=()=>openRunDialog("restart");
$("runSafe").onclick=()=>{if(runDialog==="limit")undoPlacement();else{closeRunDialog();$("board").focus?.()}};
$("runAccept").onclick=()=>{const kind=runDialog;closeRunDialog();if(kind==="restart"){const id=missionId;clearChallenge(id);startGame("challenge",id);$("board").focus?.()}else if(kind==="limit")endChallenge()};
function modalKeyTarget(){return runDialog?$("runModal"):threeStarPromptOpen?$("threeStarModal"):$("endModal").classList.contains("show")?$("endModal"):null}
function guardedKeyboard(e){
 const modal=modalKeyTarget(),activate=e.key==="Enter"||e.key===" "||e.code==="Space";
 if(activate&&(modal||Date.now()<keyGuardUntil||e.repeat)){
  e.preventDefault();e.stopImmediatePropagation?.();
  if(e.type==="keydown"&&modal&&!e.repeat&&Date.now()>=keyGuardUntil){
   const b=document.activeElement;if(b?.tagName==="BUTTON"&&!b.disabled&&modal.contains?.(b))b.click();
  }return;
 }
 if(e.type!=="keydown")return;
 if(modal&&e.key==="Tab"){const btns=Array.from(modal.querySelectorAll?.("button:not([disabled])")||[]);if(btns.length){e.preventDefault();e.stopImmediatePropagation?.();const i=btns.indexOf(document.activeElement);btns[(i<0?(e.shiftKey?btns.length-1:0):(i+(e.shiftKey?-1:1)+btns.length)%btns.length)].focus?.()}return}
 if(e.key==="Escape"){
  if(runDialog==="restart"){e.preventDefault();closeRunDialog();$("board").focus?.()}
  else if(!modal&&!hintOpen&&!settingsOpen&&$("game").style.display==="block"&&preview){e.preventDefault();cancelPreview();$("board").focus?.()}
 }
}
document.addEventListener("keydown",guardedKeyboard,true);
document.addEventListener("keyup",guardedKeyboard,true);
$("btnChallenge").onclick=()=>renderMissionPicker();
$("missionClose").onclick=()=>{if(RELEASE>=19&&worldMapCleanup)worldMapCleanup();$("missionModal").classList.remove("show");if(RELEASE>=20){$("worldEndTitle").hidden=true;startRender()}};
$("missionModal").addEventListener("click",e=>{if(e.target.id==="missionModal")$("missionClose").onclick()});
$("ecoToggle").onclick=()=>{ecoView=!ecoView;ecoGoals(preview?.ecoAfter||null);saveChallenge()};
$("finishBtn").onclick=()=>{if(mode==="challenge"&&!threeStarPromptOpen&&!hintOpen&&!settingsOpen&&missionClear(missionId,curScore().eco))endChallenge()};
$("threeStarKeep").onclick=continueThreeStar;
$("threeStarNext").onclick=()=>{if(threeStarPromptOpen&&missionStars(missionId,curScore().eco)===3)endChallenge(true)};
$("threeStarModal").addEventListener("keydown",e=>{
 if(e.key==="Escape"){e.preventDefault();continueThreeStar()}
 if(e.key==="Tab"){e.preventDefault();const next=$("threeStarNext"),keep=$("threeStarKeep");(document.activeElement===next?keep:next).focus?.()}
});
$("btnFree").onclick=()=>startGame("free");
$("homeBtn").onclick=showMenu;
$("guideBtn").onclick=showGuide;
$("seasonBtn").onclick=()=>{if(!settingsOpen)return;season=(season+1)%4;updateHUD();if(mode==="free")saveFree();else saveChallenge()};
$("soundBtn").onclick=()=>{save.sound=!save.sound;persist();setAmbient(save.sound&&$("game").style.display==="block");updateHUD()};
$("guideModal").addEventListener("click",e=>{if(e.target.id==="guideModal")e.target.classList.remove("show")});
// day/night 150s cycle
// Page lifecycle: stop work while backgrounded. No animation catch-up on resume.
let pausedByHost=false;
function pauseGame(){pausedByHost=true;setAmbient(false);if(AC&&AC.state==="running")AC.suspend().catch(()=>{});stopRender();}
function resumeGame(){pausedByHost=false;if(document.hidden)return;if($("game").style.display!=="block"){renderDailyMenu();if(dailyPickerOpen)renderDailyPicker()}setAmbient(save.sound&&$("game").style.display==="block");if(!albumOpen&&!(RELEASE>=20&&$("missionModal").classList.contains("show")&&$("missionModal").classList.contains("world-view")))startRender();}
document.addEventListener("visibilitychange",()=>{if(document.hidden)pauseGame();else resumeGame()});
window.addEventListener("pagehide",pauseGame);
window.addEventListener("pageshow",resumeGame);

setupUiIcons();setupHintControls();setupDailyControls();setupAlbumControls();
fillLang($("langSel"));fillLang($("langSelMenu"));
document.documentElement.lang=save.lang==="zh"?"zh-Hant":save.lang;
$("ver").textContent="v0."+RELEASE+(RELEASE===20?".1":"");persist();showMenu();startRender();
