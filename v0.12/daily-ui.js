"use strict";
const DAILY_COPY={
 zh:{title:"每日挑戰",today:"今日",recent:"最近 7 天",clears:"已通關",best:"最佳紀錄",score:"生態分",resume:"繼續挑戰",play:"開始挑戰",replay:"再次挑戰",list:"每日挑戰列表",fresh:"尚未挑戰",newBest:"新的個人紀錄！",finish:"每日挑戰結算",passed:"每日挑戰完成！",failed:"每日挑戰尚未達標",rule:"每天有一座不同的島。同一天的關卡及物件選項固定，可反覆挑戰最佳紀錄。",history:"七日內的挑戰可自由補玩，與主線進度分開。",names:["雙樹新林","荷塘花岸","村落與森林","跨山遷徙","旱季水源","雨中花園","新生命"]},
 en:{title:"Daily challenge",today:"Today",recent:"Last 7 days",clears:"Cleared",best:"Personal best",score:"Eco score",resume:"Resume",play:"Play",replay:"Replay",list:"Daily challenges",fresh:"Not played",newBest:"New personal best!",finish:"Finish daily challenge",passed:"Daily challenge cleared!",failed:"Daily challenge incomplete",rule:"A different island each day. The same date has fixed tiles and offers, so retry for a better record.",history:"Replay the last seven days anytime. Campaign progress is separate.",names:["Twin-tree grove","Lotus shore","Village and woods","Mountain migration","Water in drought","Rain garden","New life"]},
 ja:{title:"毎日のチャレンジ",today:"今日",recent:"過去7日間",clears:"クリア",best:"自己ベスト",score:"生態スコア",resume:"再開",play:"開始",replay:"再挑戦",list:"デイリー一覧",fresh:"未プレイ",newBest:"自己ベスト更新！",finish:"デイリー終了",passed:"デイリークリア！",failed:"デイリー未達成",rule:"毎日異なる島。日ごとに島と物件の候補が固定され、何度でも記録に挑戦できます。",history:"過去7日間の島も遊べます。通常のステージ進行とは別です。",names:["双樹の森","蓮と花の岸辺","村と森林","山を越える移動","乾季の水源","雨の庭","新しい命"]},
 ko:{title:"일일 도전",today:"오늘",recent:"최근 7일",clears:"완료",best:"개인 최고 기록",score:"생태 점수",resume:"이어하기",play:"시작",replay:"재도전",list:"일일 도전 목록",fresh:"미도전",newBest:"개인 최고 기록 갱신!",finish:"일일 도전 완료",passed:"일일 도전 성공!",failed:"일일 도전 미완료",rule:"매일 다른 섬. 같은 날짜의 지도와 선택지는 고정되며 기록에 다시 도전할 수 있습니다.",history:"최근 7일 도전을 언제든 플레이하세요. 캠페인 진행과 별개입니다.",names:["쌍나무 숲","연꽃 물가","마을과 숲","산길 이동","가뭄의 물","빗속 정원","새 생명"]},
 es:{title:"Desafío diario",today:"Hoy",recent:"Últimos 7 días",clears:"Completados",best:"Mejor marca",score:"Puntuación eco",resume:"Continuar",play:"Jugar",replay:"Repetir",list:"Desafíos diarios",fresh:"Sin jugar",newBest:"¡Nuevo récord personal!",finish:"Finalizar desafío diario",passed:"¡Desafío diario superado!",failed:"Desafío diario incompleto",rule:"Una isla diferente cada día. El mapa y las opciones son fijos para cada fecha; repite para mejorar tu récord.",history:"Juega los últimos siete días. El progreso de campaña es independiente.",names:["Arboleda gemela","Orilla de loto","Aldea y bosque","Migración montañosa","Agua en sequía","Jardín de lluvia","Nueva vida"]},
 fr:{title:"Défi quotidien",today:"Aujourd'hui",recent:"7 derniers jours",clears:"Terminés",best:"Record personnel",score:"Score éco",resume:"Reprendre",play:"Jouer",replay:"Rejouer",list:"Défis quotidiens",fresh:"Non joué",newBest:"Nouveau record personnel !",finish:"Terminer le défi",passed:"Défi quotidien réussi !",failed:"Défi quotidien incomplet",rule:"Une île différente chaque jour. Carte et objets sont fixes pour une même date ; rejouez pour améliorer votre record.",history:"Rejouez les sept derniers jours. La campagne est indépendante.",names:["Bosquet jumeau","Rive aux lotus","Village et bois","Migration en montagne","Eau en sécheresse","Jardin sous la pluie","Nouvelle vie"]}
};
const dailyText=()=>DAILY_COPY[save.lang]||DAILY_COPY.en;
function dailyTitle(id){const m=MISSIONS[id],d=dailyText();return m.icon+" "+d.title+" · "+d.names[m.dailyTemplate]+" · "+m.dailyDate.slice(5)}
function dailySummary(today=dailyDate()){
 const dates=recentDailyDays(today),records=dates.map(day=>save.dailyRecords[day]);
 return {dates,clears:records.filter(r=>r?.cleared).length,stars:records.reduce((sum,r)=>sum+(r?.stars||0),0)};
}
function renderDailyMenu(){
 const d=dailyText(),day=dailyDate(),record=save.dailyRecords[day],id=dailyMissionId(day);
 $("btnDaily").textContent="📅 "+d.title+(record?" · ★ "+record.stars+"/3":readChallenge(id)?" · "+d.resume:"");
}
let dailyPickerOpen=false;
function closeDailyPicker(restore=true){
 if(!dailyPickerOpen)return;
 dailyPickerOpen=false;$("dailyModal").classList.remove("show");$("menu").inert=false;
 if(restore)$("btnDaily").focus?.();
}
function renderDailyPicker(today=dailyDate()){
 const d=dailyText(),p=dailySummary(today),u=ecoText(),c=campaignText();
 $("dailyTitle").textContent="📅 "+d.title;$("dailyIntro").textContent=d.rule;
 $("dailyHistory").textContent=d.history;$("dailyClose").textContent=t().close;
 $("dailySummary").textContent=d.recent+" · "+d.clears+" "+p.clears+"/7 · ★ "+p.stars+"/21";
 const list=$("dailyList");list.innerHTML="";
 p.dates.forEach((day,i)=>{
  const id=dailyMissionId(day),m=MISSIONS[id],r=save.dailyRecords[day],active=readChallenge(id),b=document.createElement("button");
  b.type="button";b.className="daily-choice"+(i===0?" daily-today":"")+(r?.cleared?" daily-cleared":"");
  b.dataset&&(b.dataset.day=day);const name=m.icon+" "+d.names[m.dailyTemplate];
  const stars="★".repeat(r?.stars||0)+"☆".repeat(3-(r?.stars||0));
  const status=active?d.resume:r?d.replay:d.play;
  const [metric,target,op]=m.goals[0],condition=u.metrics[metric][1]+" · "+(op==="max"?"≤":"≥")+target;
  b.innerHTML='<span class="daily-date">'+(i===0?d.today+' · ':'')+day+'</span><span class="daily-name">'+name+'</span><span class="daily-stars">'+stars+(r?.cleared?' ✓':'')+'</span>'+(i===0?'<span class="daily-condition">'+condition+' · '+m.limit+' '+c.turns+'</span>':'')+'<span class="daily-best">'+(r?d.best+' '+r.best+' '+d.score:d.fresh)+'</span><span class="daily-action">'+status+' ›</span>';
  b.onclick=()=>{closeDailyPicker(false);startGame("challenge",id)};
  list.appendChild(b);
 });
 dailyPickerOpen=true;$("menu").inert=true;$("dailyModal").classList.add("show");$("dailyClose").focus?.();
}
function dailyMissionResults(id,ec,score){
 const d=dailyText(),c=campaignText(),u=ecoText(),day=MISSIONS[id].dailyDate;
 const goals=missionProgress(id,ec),stars=missionStars(id,ec),passed=missionClear(id,ec);
 const {record,improved}=makeDailyRecord(save.dailyRecords[day],stars,score,turn,passed);
 save.dailyRecords[day]=record;
 return '<div class="result-heading"><h2>'+(passed?d.passed:d.failed)+'</h2><p>'+dailyTitle(id)+'</p></div><div class="result-stars">'+("★".repeat(stars)+"☆".repeat(3-stars))+'</div><div class="result-score">'+score+' <small>'+t().score+'</small></div><div class="result-turns">'+turn+'/'+missionLimit(id)+' '+c.turns+'</div>'+(improved&&passed?'<div class="reward">✦ '+d.newBest+'</div>':'')+'<div class="daily-result-best"><b>'+d.best+'</b><span>★ '+record.stars+'/3 · '+record.best+' '+d.score+' · '+record.bestTurns+' '+c.turns+'</span></div><div class="result-goals">'+goals.map((g,i)=>'<div class="row"><span>'+(g.done?"✓ ":"○ ")+(i===0?c.main+' · ':'')+u.metrics[g.key][0]+'</span><b>'+g.value+(g.op==="max"?" ≤ ":"/")+g.target+'</b></div>').join("")+'</div>'+(!passed?'<p class="result-rule">'+c.require+'</p>':'')+'<div class="result-actions"><button id="retryBtn">'+d.replay+'</button><button id="againBtn" class="ghost">'+d.list+'</button><button id="endHomeBtn" class="ghost">'+t().home+'</button></div>';
}
function setupDailyControls(){
 $("btnDaily").onclick=()=>renderDailyPicker();
 $("dailyClose").onclick=()=>closeDailyPicker();
 $("dailyModal").addEventListener("click",e=>{if(e.target===$("dailyModal"))closeDailyPicker()});
 $("dailyModal").addEventListener("keydown",e=>{
  if(e.key==="Escape"){e.preventDefault();closeDailyPicker()}
  if(e.key==="Tab"){const buttons=[...$("dailyList").children,$("dailyClose")],i=buttons.indexOf(document.activeElement);e.preventDefault();buttons[(i+(e.shiftKey?-1:1)+buttons.length)%buttons.length].focus?.()}
 });
}
