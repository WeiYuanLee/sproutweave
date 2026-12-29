"use strict";
// Titles describe the ecological lesson, not separate game modes.
const CAMPAIGN={
 zh:{
 titles:["第一片綠意","水鳥的家","蝴蝶花徑","狐狸的庇護所","綠意村莊","移除干擾源","古木初生","蓮花水境","友善聚落","森林與湖泊","濕地重生","金角鹿","金羽水鳥","自然村落","雙生古木","雙蓮濕地","稀有共生","村莊復甦","狐狸之森","繁花水岸","荒島新生","雙鹿秘境","雙湖奇蹟","萬物共生"],
 select:"選擇關卡",level:"第",suffix:"關",rule:"達成主要目標及任一額外目標（至少 2 星）即可過關。",locked:"完成前一關解鎖",main:"主要目標",bonus:"額外目標",cleared:"已過關",resume:"繼續本關",current:"下一關",next:"下一關",list:"關卡選擇",finish:"過關結算",passed:"挑戰成功！",failed:"挑戰未完成",unlocked:"已解鎖下一關",complete:"全部關卡完成！",abandon:"選擇其他關卡將放棄目前未結算的進度。",turns:"回合",stars:"總星數",bestTurns:"最少回合",continue:"繼續挑戰",hint:"看主要目標，選擇物件並預覽棲地變化。",require:"須完成主要目標且至少 2 星。"
 },
 en:{
 titles:["First Green Shoots","Home for Waterbirds","Butterfly Trail","Fox Shelter","Green Village","Remove Disturbance","Ancient Grove","Lotus Waters","Friendly Settlement","Forest and Lake","Wetland Renewal","Golden Deer","Golden Waterbird","Nature Village","Twin Ancient Groves","Twin Lotus Wetlands","Rare Coexistence","Village Recovery","Fox Woodland","Flowering Shore","Island Reborn","Twin Deer Havens","Twin Lake Wonders","Living Together"],
 select:"Choose a level",level:"Level ",suffix:"",rule:"Complete the main goal and at least one bonus goal (2 stars) to pass.",locked:"Clear the previous level",main:"Main goal",bonus:"Bonus goal",cleared:"Cleared",resume:"Resume level",current:"Next level",next:"Next level",list:"Level select",finish:"Finish level",passed:"Level cleared!",failed:"Level incomplete",unlocked:"Next level unlocked",complete:"All levels cleared!",abandon:"Choosing another level discards the current unfinished run.",turns:"turns",stars:"Total stars",bestTurns:"Fewest turns",continue:"Resume challenge",hint:"Focus on the main goal and preview habitat changes.",require:"Complete the main goal and earn at least 2 stars."
 },
 ja:{
 titles:["芽吹き","水鳥のすみか","蝶の花道","狐の隠れ家","緑の村","影響源を取り除く","古木の森","蓮の水辺","共生の集落","森と湖","湿地の再生","黄金の鹿","黄金の水鳥","自然の村","双子の古木","二つの蓮池","希少な共生","村の再生","狐の森","花咲く岸辺","島の再生","二頭の黄金鹿","双湖の奇跡","万物共生"],
 select:"ステージ選択",level:"ステージ ",suffix:"",rule:"主目標と追加目標1つ以上（2つ星）でクリア。",locked:"前のステージをクリア",main:"主目標",bonus:"追加目標",cleared:"クリア済み",resume:"再開",current:"次のステージ",next:"次へ",list:"ステージ選択",finish:"クリア判定",passed:"クリア！",failed:"未クリア",unlocked:"次のステージ解放",complete:"全ステージクリア！",abandon:"別のステージを選ぶと未完了の進行は失われます。",turns:"ターン",stars:"合計スター",bestTurns:"最少ターン",continue:"チャレンジ再開",hint:"主目標を確認し、生息地の変化をプレビュー。",require:"主目標と2つ星以上が必要です。"
 },
 ko:{
 titles:["첫 새싹","물새의 집","나비 꽃길","여우의 쉼터","초록 마을","방해 요소 제거","고목 숲","연꽃 물가","친환경 마을","숲과 호수","습지의 회복","황금 사슴","황금 물새","자연 마을","쌍둥이 고목 숲","두 연꽃 습지","희귀 공존","마을의 회복","여우 숲","꽃피는 물가","섬의 재탄생","두 사슴 서식지","쌍둥이 호수","만물 공존"],
 select:"레벨 선택",level:"레벨 ",suffix:"",rule:"주 목표와 추가 목표 1개 이상(별 2개)을 달성하세요.",locked:"이전 레벨 완료 필요",main:"주 목표",bonus:"추가 목표",cleared:"완료",resume:"이어서 하기",current:"다음 레벨",next:"다음 레벨",list:"레벨 선택",finish:"레벨 완료",passed:"레벨 클리어!",failed:"레벨 미완료",unlocked:"다음 레벨 해금",complete:"모든 레벨 완료!",abandon:"다른 레벨을 선택하면 현재 미완료 진행이 사라집니다.",turns:"턴",stars:"총 별",bestTurns:"최소 턴",continue:"도전 재개",hint:"주 목표를 확인하고 서식지 변화를 미리 보세요.",require:"주 목표와 별 2개 이상이 필요합니다."
 },
 es:{
 titles:["Primeros brotes","Hogar de aves","Sendero de mariposas","Refugio del zorro","Aldea verde","Eliminar molestias","Bosque ancestral","Aguas de loto","Pueblo amigable","Bosque y lago","Renacer del humedal","Ciervo dorado","Ave dorada","Aldea natural","Bosques gemelos","Lotos gemelos","Convivencia rara","Recuperar la aldea","Bosque de zorros","Orilla florida","Isla renacida","Dos refugios de ciervos","Lagos gemelos","Vida en armonía"],
 select:"Elige nivel",level:"Nivel ",suffix:"",rule:"Completa el objetivo principal y al menos un objetivo extra (2 estrellas).",locked:"Completa el nivel anterior",main:"Principal",bonus:"Extra",cleared:"Completado",resume:"Continuar",current:"Siguiente nivel",next:"Siguiente nivel",list:"Elegir nivel",finish:"Terminar nivel",passed:"¡Nivel superado!",failed:"Nivel incompleto",unlocked:"Siguiente nivel desbloqueado",complete:"¡Todos los niveles superados!",abandon:"Elegir otro nivel descarta la partida sin terminar.",turns:"turnos",stars:"Estrellas",bestTurns:"Menos turnos",continue:"Continuar desafío",hint:"Sigue el objetivo principal y previsualiza el hábitat.",require:"Completa el objetivo principal y consigue al menos 2 estrellas."
 },
 fr:{
 titles:["Premières pousses","Refuge des oiseaux","Sentier des papillons","Abri du renard","Village vert","Supprimer les nuisances","Forêt ancestrale","Eaux de lotus","Hameau accueillant","Forêt et lac","Renaissance du marais","Cerf doré","Oiseau doré","Village naturel","Forêts jumelles","Marais jumeaux","Coexistence rare","Renaissance du village","Bois des renards","Rive fleurie","Île renaissante","Deux refuges de cerfs","Lacs jumeaux","Vie en harmonie"],
 select:"Choisir un niveau",level:"Niveau ",suffix:"",rule:"Atteignez l’objectif principal et au moins un bonus (2 étoiles).",locked:"Terminez le niveau précédent",main:"Objectif principal",bonus:"Bonus",cleared:"Terminé",resume:"Reprendre",current:"Niveau suivant",next:"Niveau suivant",list:"Choix du niveau",finish:"Terminer le niveau",passed:"Niveau réussi !",failed:"Niveau incomplet",unlocked:"Niveau suivant débloqué",complete:"Tous les niveaux réussis !",abandon:"Choisir un autre niveau abandonne la partie inachevée.",turns:"tours",stars:"Étoiles",bestTurns:"Moins de tours",continue:"Reprendre le défi",hint:"Suivez l’objectif principal et prévisualisez l’habitat.",require:"Atteignez l’objectif principal et au moins 2 étoiles."
 }
};
// Prompt shown only for committed three-star states, never hypothetical previews.
const THREE_STAR_COPY={
 zh:{title:"三項任務全部達成！",body:"你已獲得三星。要繼續建造這座島，還是前往下一關？",keep:"繼續建造",next:"前往下一關",last:"你已獲得三星。要繼續建造這座島，還是完成挑戰？",finish:"完成挑戰"},
 en:{title:"All three goals complete!",body:"You've earned three stars. Keep building this island or go to the next level?",keep:"Keep building",next:"Next level",last:"You've earned three stars. Keep building or finish the challenge?",finish:"Finish challenge"},
 ja:{title:"3つの目標をすべて達成！",body:"星3つを獲得しました。建築を続けますか？ 次のステージに進みますか？",keep:"建築を続ける",next:"次のステージへ",last:"星3つを獲得しました。建築を続けるか、チャレンジを終了しますか？",finish:"チャレンジ終了"},
 ko:{title:"목표 3개 모두 달성!",body:"별 3개를 획득했습니다. 건설을 계속하거나 다음 레벨로 이동하세요.",keep:"계속 건설",next:"다음 레벨로",last:"별 3개를 획득했습니다. 건설을 계속하거나 도전을 완료하세요.",finish:"도전 완료"},
 es:{title:"¡Tres objetivos completados!",body:"Has conseguido tres estrellas. ¿Seguir construyendo o pasar al siguiente nivel?",keep:"Seguir construyendo",next:"Siguiente nivel",last:"Has conseguido tres estrellas. ¿Seguir construyendo o terminar el desafío?",finish:"Terminar desafío"},
 fr:{title:"Les trois objectifs sont atteints !",body:"Vous avez obtenu trois étoiles. Continuer à construire ou passer au niveau suivant ?",keep:"Continuer à construire",next:"Niveau suivant",last:"Vous avez obtenu trois étoiles. Continuer à construire ou terminer le défi ?",finish:"Terminer le défi"}
};
const threeStarText=()=>THREE_STAR_COPY[save.lang]||THREE_STAR_COPY.en;
function closeThreeStarPrompt(){
 if(!threeStarPromptOpen)return;
 threeStarPromptOpen=false;
 $("threeStarModal").classList.remove("show");
 $("game").inert=false;
}
function continueThreeStar(){
 if(!threeStarPromptOpen)return;
 threeStarPromptSeen=true;
 closeThreeStarPrompt();guardKeys();saveChallenge();$("board").focus?.();
}
function checkThreeStarPrompt(){
 if(mode!=="challenge"||over||threeStarPromptOpen||threeStarPromptSeen||missionStars(missionId,curScore().eco)!==3)return;
 const copy=threeStarText(),next=nextMission(missionId);
 $("threeStarTitle").textContent=copy.title;
 $("threeStarLevel").textContent=missionTitle(missionId);
 $("threeStarBody").textContent=next?copy.body:copy.last;
 $("threeStarKeep").textContent=copy.keep;
 $("threeStarNext").textContent=isDailyMission(missionId)?dailyText().finish:next?copy.next+" ›":copy.finish;
 threeStarPromptOpen=true;
 $("game").inert=true;
 $("threeStarModal").classList.add("show");
 $("threeStarKeys").textContent=patchText()[7];guardKeys();$("threeStarKeep").focus?.();
}
for(const [lang,copy] of Object.entries(TERRAIN_COPY))CAMPAIGN[lang].titles.push(...copy.titles);
for(const [lang,copy] of Object.entries(EVENT_COPY))CAMPAIGN[lang].titles.push(...copy.titles);
const campaignText=()=>CAMPAIGN[save.lang]||CAMPAIGN.en;
function levelNumber(id){const c=campaignText();return c.level+MISSIONS[id].number+c.suffix}
function levelName(id){return campaignText().titles[MISSIONS[id].number-1]||extraTitle(id)}
function missionUnlocked(id){
 if(isDailyMission(id))return !!MISSIONS[id]?.dailyDate;
 const i=LEVEL_IDS.indexOf(id);
 return i===0||i>0&&!!save.missionRecords[LEVEL_IDS[i-1]]?.cleared;
}
function campaignProgress(){
 const records=LEVEL_IDS.map(id=>save.missionRecords[id]);
 return {cleared:records.filter(r=>r?.cleared).length,stars:records.reduce((s,r)=>s+(r?.stars||0),0),next:LEVEL_IDS.find(id=>missionUnlocked(id)&&!save.missionRecords[id]?.cleared)||LEVEL_IDS.at(-1)};
}
function missionTitle(id){if(isDailyMission(id))return dailyTitle(id);return levelNumber(id)+" · "+levelName(id)}
function renderMissionPicker(page=null){
 const u=ecoText(),c=campaignText(),active=readChallenge(),p=campaignProgress(),pages=Math.ceil(LEVEL_IDS.length/6);
 const mapOverview=RELEASE>=19&&!Number.isInteger(page);
 const index=active?LEVEL_IDS.indexOf(active.missionId):LEVEL_IDS.indexOf(p.next);
 if(!Number.isInteger(page))page=Math.floor(index/6);
 page=Math.max(0,Math.min(page,pages-1));
 $("missionTitle").textContent=RELEASE>=17?extraText()[4]:c.select;$("missionModal").classList.toggle("archipelago",RELEASE>=17);$("missionIntro").textContent=c.rule;$("missionClose").textContent=t().close;
 $("campaignSummary").innerHTML='<span>'+c.cleared+' <b>'+p.cleared+'/'+LEVEL_IDS.length+'</b></span><span class="campaign-total">★ '+c.stars+' <b>'+p.stars+'/'+LEVEL_IDS.length*3+'</b></span>';
 $("campaignWarn").textContent=active?c.abandon:"";$("campaignWarn").hidden=!active;
 const tabs=$("campaignTabs");tabs.innerHTML="";
 if(RELEASE>=19){$("missionModal").classList.add("show");if(mapOverview){worldOpenMap();return}worldShowDetail(page)}
 if(RELEASE<19)for(let i=0;i<pages;i++){
  const b=document.createElement("button"),range=LEVEL_IDS.slice(i*6,i*6+6),done=range.filter(id=>save.missionRecords[id]?.cleared).length;
  b.className="campaign-tab"+(i===page?" active":"");b.setAttribute("aria-pressed",i===page?"true":"false");
  b.textContent=RELEASE>=17?extraText()[5+i]+" · "+done+"/"+range.length:(i*6+1)+"–"+Math.min((i+1)*6,LEVEL_IDS.length)+" · "+done+"/"+range.length;if(RELEASE>=17){b.classList.add("region-tab");b.dataset.region=String(i);}b.onclick=()=>renderMissionPicker(i);tabs.appendChild(b);
 }
 const list=$("missionList");list.innerHTML="";
 for(const id of LEVEL_IDS.slice(page*6,page*6+6)){
  const m=MISSIONS[id],r=save.missionRecords[id],locked=!missionUnlocked(id),isActive=active?.missionId===id,featured=p.next===id&&!locked,stars=r?.stars||0;
  const entry=document.createElement("button");entry.className="mission-choice campaign-level"+(locked?" is-locked":r?.cleared?" is-cleared":featured?" is-current":"")+(isActive?" is-resumed":"");
  entry.disabled=locked;entry.dataset&&(entry.dataset.level=id);
  const [goal,target,op]=m.goals[0],summary=u.metrics[goal][0]+" "+(op==="max"?"≤":"≥")+target;
  entry.innerHTML='<span class="level-number">'+String(m.number).padStart(2,"0")+'</span><span class="mission-choice-copy"><span class="level-name">'+levelName(id)+'</span><span class="level-objective">'+(locked?c.locked:summary+' · '+m.limit+' '+c.turns)+'</span><span class="level-footer"><span class="level-stars" aria-label="'+stars+'/3">'+"★".repeat(stars)+"☆".repeat(3-stars)+'</span><span class="level-state">'+(locked?uiIcon("lock"):isActive?c.resume:r?.cleared?"✓ "+c.cleared:featured?c.current:"")+'</span></span></span>';
  entry.onclick=()=>{if(locked)return;if(active&&!isActive)clearChallenge(active.missionId);$("missionModal").classList.remove("show");startGame("challenge",id)};
  list.appendChild(entry);
 }
 $("missionModal").classList.add("show");
}
function missionResults(id,ec,score){
 const u=ecoText(),c=campaignText(),goals=missionProgress(id,ec),stars=missionStars(id,ec),passed=missionClear(id,ec),prior=save.missionRecords[id]||{stars:0,best:0,runs:0,cleared:false};
 const firstClear=passed&&!prior.cleared,next=nextMission(id);
 const bestTurns=passed?Math.min(prior.bestTurns??Infinity,turn):prior.bestTurns;
 save.missionRecords[id]={stars:Math.max(stars,prior.stars||0),best:Math.max(score,prior.best||0),runs:(prior.runs||0)+1,cleared:passed||!!prior.cleared,...(Number.isFinite(bestTurns)?{bestTurns}:{})};
 const newlyUnlocked=firstClear&&next;
 return '<div class="result-heading"><h2>'+(passed?c.passed:c.failed)+'</h2><p>'+missionTitle(id)+'</p></div><div class="result-stars">'+"★".repeat(stars)+"☆".repeat(3-stars)+'</div><div class="result-score">'+score+' <small>'+t().score+'</small></div><div class="result-turns">'+turn+'/'+missionLimit(id)+' '+c.turns+(Number.isFinite(bestTurns)?' · '+c.bestTurns+' '+bestTurns:'')+'</div><div class="result-goals">'+goals.map((g,i)=>'<div class="row"><span>'+(g.done?"✓ ":"○ ")+(i===0?c.main+' · ':"")+u.metrics[g.key][0]+'</span><b>'+g.value+(g.op==="max"?" ≤ ":"/")+g.target+'</b></div>').join("")+'</div>'+(!passed?'<p class="result-rule">'+c.require+'</p>':newlyUnlocked?'<div class="reward">'+c.unlocked+' · '+levelNumber(next)+'</div>':!next?'<div class="reward">'+c.complete+'</div>':"")+'<div class="result-actions">'+(passed&&next?'<button id="nextBtn">'+c.next+' ›</button>':'')+'<button id="againBtn" class="'+(passed&&next?"ghost":"")+'">'+c.list+'</button><button id="retryBtn" class="ghost">'+u.retry+'</button><button class="ghost" id="endHomeBtn">'+t().home+'</button></div>';
}
