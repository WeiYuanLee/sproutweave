"use strict";
// Contextual guidance is on demand; the primary actionable rule remains visible.
const HINT_COPY={
 zh:{status:"生態詳情",hint:"提示",next:"下一步",primary:"主要",bonus:"額外",remaining:"剩餘 {n} 格",build:"點選格子預覽",remove:"點選物件預覽拆除",confirm:"確認後消耗 1 回合",freeConfirm:"確認放置或再點一次",control:"選擇下方物件 → 點格子預覽 → 再點一次或按確認。",keyboard:"鍵盤可使用方向鍵與 Enter。",details:"查看詳情",more:"＋{n} 項變化",fewMain:"剩 {n} 回合 · 優先達成主要目標",fewBonus:"剩 {n} 回合 · 還需一個額外目標",done:"已完成",goals:"達成條件",forecast:"天氣預報",selected:"目前選擇",change:"生態變化",season:"切換季節外觀",sound:"音效",guide:"生態圖鑑",home:"回主頁",emptyHelp:"定位可建造的空格",viewHelp:"顯示或隱藏生態標記",all:"全部完成",none:"無需處理"},
 en:{status:"Ecology details",hint:"Hint",next:"Next step",primary:"Main",bonus:"Bonus",remaining:"{n} empty",build:"Tap a tile to preview",remove:"Tap an object to preview removal",confirm:"Confirm to use 1 turn",freeConfirm:"Confirm or tap again",control:"Choose an item, tap a tile to preview, then tap again or confirm.",keyboard:"Keyboard: arrow keys and Enter.",details:"View details",more:"+{n} changes",fewMain:"{n} turns left · focus on the main goal",fewBonus:"{n} turns left · one more bonus goal",done:"Complete",goals:"How to achieve",forecast:"Weather forecast",selected:"Selected item",change:"Ecology changes",season:"Change seasonal appearance",sound:"Sound",guide:"Field guide",home:"Home",emptyHelp:"Locate a buildable tile",viewHelp:"Toggle habitat markers",all:"All complete",none:"No action needed"},
 ja:{status:"生態の詳細",hint:"ヒント",next:"次の一手",primary:"主目標",bonus:"追加",remaining:"残り {n} マス",build:"マスをタップして確認",remove:"物件をタップして撤去を確認",confirm:"確定で1ターン消費",freeConfirm:"確定または再タップ",control:"物件を選び、マスをタップして確認。再タップか確定で建築。",keyboard:"キーボード：矢印キーとEnter。",details:"詳細を表示",more:"ほか {n} 件",fewMain:"残り {n} ターン・主目標を優先",fewBonus:"残り {n} ターン・追加目標が必要",done:"達成",goals:"達成条件",forecast:"天気予報",selected:"選択中",change:"生態の変化",season:"季節の表示を変更",sound:"音",guide:"図鑑",home:"ホーム",emptyHelp:"建築可能なマスを探す",viewHelp:"生息地の印を切り替え",all:"すべて達成",none:"対応不要"},
 ko:{status:"생태 상세",hint:"힌트",next:"다음 행동",primary:"주 목표",bonus:"추가",remaining:"빈칸 {n}개",build:"칸을 눌러 미리 보기",remove:"물체를 눌러 철거 미리 보기",confirm:"확정 시 1턴 사용",freeConfirm:"확정 또는 다시 누르기",control:"물체 선택 → 칸을 눌러 미리 보기 → 다시 누르거나 확정.",keyboard:"키보드: 방향키와 Enter.",details:"자세히",more:"+{n}개 변화",fewMain:"{n}턴 남음 · 주 목표 우선",fewBonus:"{n}턴 남음 · 추가 목표 하나 필요",done:"완료",goals:"달성 조건",forecast:"날씨 예보",selected:"선택한 물체",change:"생태 변화",season:"계절 외관 변경",sound:"소리",guide:"도감",home:"홈",emptyHelp:"건설 가능한 칸 찾기",viewHelp:"서식지 표시 전환",all:"모두 완료",none:"조치 불필요"},
 es:{status:"Detalles ecológicos",hint:"Pista",next:"Siguiente paso",primary:"Principal",bonus:"Extra",remaining:"{n} vacías",build:"Toca una casilla",remove:"Toca un objeto para retirar",confirm:"Confirmar usa 1 turno",freeConfirm:"Confirma o toca otra vez",control:"Elige un objeto, toca una casilla para previsualizar y confirma o toca otra vez.",keyboard:"Teclado: flechas y Enter.",details:"Ver detalles",more:"+{n} cambios",fewMain:"{n} turnos · prioriza el objetivo principal",fewBonus:"{n} turnos · falta un objetivo extra",done:"Completo",goals:"Cómo lograrlo",forecast:"Pronóstico",selected:"Objeto seleccionado",change:"Cambios ecológicos",season:"Cambiar aspecto estacional",sound:"Sonido",guide:"Guía",home:"Inicio",emptyHelp:"Localizar casilla edificable",viewHelp:"Mostrar u ocultar hábitats",all:"Todo completo",none:"Sin acciones necesarias"},
 fr:{status:"Détails écologiques",hint:"Indice",next:"Prochaine étape",primary:"Principal",bonus:"Bonus",remaining:"{n} libres",build:"Touchez une case",remove:"Touchez un objet à retirer",confirm:"Confirmer utilise 1 tour",freeConfirm:"Confirmez ou touchez à nouveau",control:"Choisissez un objet, touchez une case pour prévisualiser, puis confirmez ou touchez à nouveau.",keyboard:"Clavier : flèches et Entrée.",details:"Voir les détails",more:"+{n} changements",fewMain:"{n} tours · priorité à l'objectif principal",fewBonus:"{n} tours · un bonus supplémentaire",done:"Terminé",goals:"Condition de réussite",forecast:"Prévisions",selected:"Objet sélectionné",change:"Changements écologiques",season:"Changer l'aspect saisonnier",sound:"Son",guide:"Guide",home:"Accueil",emptyHelp:"Trouver une case constructible",viewHelp:"Afficher ou masquer les habitats",all:"Tout est terminé",none:"Aucune action requise"}
};
const SETTINGS_COPY={
 zh:["設定","語言","季節外觀","僅改變島嶼的畫面，不影響生態或天氣事件。"],
 en:["Settings","Language","Seasonal appearance","Visual change only. It does not affect ecology or weather events."],
 ja:["設定","言語","季節の外観","島の見た目のみ変化し、生態や天気イベントには影響しません。"],
 ko:["설정","언어","계절 외관","섬의 외관만 바뀌며 생태나 날씨 이벤트에는 영향을 주지 않습니다."],
 es:["Ajustes","Idioma","Aspecto estacional","Solo cambia la imagen de la isla, no la ecología ni los eventos meteorológicos."],
 fr:["Paramètres","Langue","Aspect saisonnier","Seul l'aspect de l'île change, pas l'écologie ni les événements météo."]
};
const settingsText=()=>SETTINGS_COPY[save.lang]||SETTINGS_COPY.en;
let settingsOpen=false;
function renderSettings(){
 const [title,language,seasonTitle,desc]=settingsText();
 $("settingsBtn").title=title;$("settingsBtn").setAttribute("aria-label",title);
 $("settingsTitle").textContent=title;$("languageLabel").textContent=language;$("seasonLabel").textContent=seasonTitle;
 $("langSel").setAttribute("aria-label",language);$("seasonDescription").textContent=desc;
 $("seasonBtn").textContent=["🌸","☀️","🍂","❄️"][season]+" "+t().season[season]+" ›";
 $("settingsClose").textContent=t().close;$("settingsCloseX").setAttribute("aria-label",t().close);
}
function openSettings(){
 if(threeStarPromptOpen||hintOpen||settingsOpen||over)return;
 settingsOpen=true;renderSettings();$("game").inert=true;$("settingsModal").classList.add("show");$("settingsClose").focus?.();
}
function closeSettings(restore=true){
 if(!settingsOpen)return;
 settingsOpen=false;$("settingsModal").classList.remove("show");if(!threeStarPromptOpen&&!hintOpen)$("game").inert=false;
 if(restore)$("settingsBtn").focus?.();
}
const hintText=()=>HINT_COPY[save.lang]||HINT_COPY.en;
let hintOpen=false,hintReturn=null,hintKind=null,hintChanges=null;
function formatHint(text,n){return text.replace("{n}",String(n))}
function hintButton(label,extra=""){return '<button type="button" class="hint-button" data-hint="'+extra+'" aria-label="'+label+'" title="'+label+'">?</button>'}
function openHint(title,body,kind="general",atlas=false){
 if(threeStarPromptOpen||over||hintOpen||settingsOpen)return;
 hintOpen=true;hintKind=kind;hintReturn=document.activeElement||null;
 $("hintTitle").textContent=title;$("hintBody").innerHTML=body;$("hintClose").textContent=t().close;
 $("hintCloseX").setAttribute("aria-label",t().close);$("hintAtlas").hidden=!atlas;$("hintAtlas").textContent="✦ "+v8Text().atlas;
 $("game").inert=true;$("hintModal").classList.add("show");$("hintClose").focus?.();
}
function closeHint(restore=true){
 if(!hintOpen)return;
 hintOpen=false;hintKind=null;$("hintModal").classList.remove("show");if(!threeStarPromptOpen)$("game").inert=false;
 if(restore){if(hintReturn?.isConnected)hintReturn.focus?.();else $("board").focus?.()}hintReturn=null;
}
function openGoalHint(index){
 const ec=curScore().eco;if(!ec)return;
 const u=ecoText(),h=hintText(),g=missionProgress(missionId,ec)[index],next=preview?.ecoAfter?missionProgress(missionId,preview.ecoAfter)[index]:null;
 if(!g)return;
 const value=g.value+(next&&next.value!==g.value?" → "+next.value:"");
 openHint(u.metrics[g.key][0],'<div class="hint-progress"><span>'+ (index===0?campaignText().main:campaignText().bonus)+'</span><strong>'+value+' '+(g.op==="max"?"≤":"/")+' '+g.target+'</strong></div><p class="hint-rule">'+u.metrics[g.key][1]+'</p><small>'+u.rules+'</small>',"goal");
}
function openBuildHint(){
 const type=selectedType(),h=hintText(),u=ecoText();
 const tip=mode==="challenge"&&type?u.tips[type]||"":"";
 openHint(h.hint,'<p class="hint-rule">'+h.control+'</p>'+(type?'<div class="hint-section"><b>'+h.selected+' · '+ICON[type]+' '+t().types[type]+'</b>'+(tip?'<p>'+tip+'</p>':'')+'</div>':'')+'<p class="hint-muted">'+(mode==="challenge"?u.inspect+" · "+h.confirm:h.freeConfirm)+'</p><small>'+h.keyboard+'</small>',"build");
}
function weatherHintBody(){
 const ec=curScore().eco;if(!ec?.weather)return "";
 const u=eventText(),next=MISSIONS[missionId].weather.find(([at])=>at>turn),i=PHASES.indexOf(ec.weather);
 const phase=(p,rule)=>'<div class="hint-section"><b>'+phaseLabel(p)+'</b><p>'+rule+'</p></div>';
 return phase(ec.weather,u.rules[i])+(next?'<div class="hint-caption">'+u.next+' · '+formatHint(u.until,next[0]-turn)+'</div>'+phase(next[1],u.rules[PHASES.indexOf(next[1])]):"");
}
function openWeatherHint(){openHint(hintText().forecast,weatherHintBody(),"weather")}
function openStatusHint(){
 const ec=curScore().eco;if(!ec)return;const u=ecoText(),v=terrainText(),h=hintText(),m=ec.metrics;
 const stats=['forest','water','pressure'].map(k=>'<span class="hint-stat">'+u.metrics[k][0]+' <b>'+m[k]+'</b></span>').join("");
 const land=MISSIONS[missionId]?.land;
 const terrain=land?'<div class="hint-section"><b>'+v.routes+' / '+h.status+'</b><p>'+v.guide+'</p></div>':"";
 const evo=EVO_KEYS.filter(k=>ec.metrics[k]>0).map(k=>EVO_ICONS[k]+" "+u.metrics[k][0]+" ×"+ec.metrics[k]).join(" · ");
 openHint(h.status,'<div class="hint-stats">'+stats+'</div><p class="hint-muted">'+u.legend+'</p>'+terrain+weatherHintBody()+(evo?'<p>'+evo+'</p>':"")+'<small>'+u.rules+'</small>',"status",true);
}
function openImpactHint(){
 if(!hintChanges)return;
 openHint(hintChanges.title,'<div class="impact-chips hint-impact">'+hintChanges.chips.join("")+'</div>'+(hintChanges.tip?'<p class="hint-rule">'+hintChanges.tip+'</p>':''),"impact");
}
function setBoardNotice(message=""){const n=$("boardNotice");n.hidden=!message;n.textContent=message}
function closeFeedback(){hintChanges=null;$("ecoNote").hidden=true;$("ecoNote").innerHTML="";setBoardNotice()}
function setupHintControls(){
 $("settingsBtn").onclick=openSettings;$("settingsClose").onclick=()=>closeSettings();$("settingsCloseX").onclick=()=>closeSettings();
 $("settingsModal").addEventListener("click",e=>{if(e.target===$("settingsModal"))closeSettings()});
 $("settingsModal").addEventListener("keydown",e=>{if(e.key==="Escape"){e.preventDefault();closeSettings()}
  if(e.key==="Tab"){const buttons=[$("settingsCloseX"),$("langSel"),$("seasonBtn"),$("settingsClose")],i=buttons.indexOf(document.activeElement);e.preventDefault();buttons[(i+(e.shiftKey?-1:1)+buttons.length)%buttons.length].focus?.()}});
 $("goalGrid").addEventListener("click",e=>{const b=e.target.closest?.("[data-goal]");if(b)openGoalHint(Number(b.dataset.goal))});
 $("goalFocus").onclick=()=>{const idx=Number($("goalFocus").dataset?.goal);if(Number.isInteger(idx))openGoalHint(idx)};
 $("weatherPanel").addEventListener("click",e=>{if(e.target.closest?.("[data-hint]"))openWeatherHint()});
 $("statusBtn").onclick=openStatusHint;$("buildHelpBtn").onclick=openBuildHint;
 $("ecoNote").addEventListener("click",e=>{if(e.target.closest?.("[data-hint]"))openImpactHint()});
 $("hintClose").onclick=()=>closeHint();$("hintCloseX").onclick=()=>closeHint();
 $("hintAtlas").onclick=()=>{closeHint(false);showGuide()};
 $("hintModal").addEventListener("click",e=>{if(e.target===$("hintModal"))closeHint()});
 $("hintModal").addEventListener("keydown",e=>{
  if(e.key==="Escape"){e.preventDefault();closeHint()}
  if(e.key==="Tab"){const buttons=[$("hintCloseX"),...($("hintAtlas").hidden?[]:[$("hintAtlas")]),$("hintClose")],i=buttons.indexOf(document.activeElement);
   e.preventDefault();buttons[(i+(e.shiftKey?-1:1)+buttons.length)%buttons.length].focus?.()}
 });
}
