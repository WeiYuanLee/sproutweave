"use strict";
// Six complete locales for the geographical chapter. No new dependency or images.
const TERRAIN_COPY={
 zh:{titles:["山間通道","天然水岸","保護村莊","繞過海灣","狐狸丘陵","雙林廊道","舊村新生","雙蓮池","古木長廊","水岸連線","四方森林","共生保護區"],metrics:{corridor:["生態廊道","以相連的安靜樹連接相同編號的保護樹"],migration:["鹿的遷徙廊道","廊道連通至少 3 格安靜森林，且該森林鄰接潔淨湖"]},protected:"保護區 · 不可拆除",ridge:"山地 · 不可建造",shoal:"淺海 · 不可建造",protectedHelp:"原有物件受到保護，仍會依周邊環境影響生態。請調整相鄰格子。",ridgeHelp:"山地無法建造或拆除。請沿其他格子規劃棲地。",shoalHelp:"淺海是地形，不是潔淨湖泊，無法建造或計入湖群。",routes:"廊道",disconnected:"未連通",connected:"已連通 · 缺水",migration:"可遷徙",forecast:"預覽",guide:"金邊物件不可拆除，灰色山地與藍色淺海不可建造。使用上下左右相連、不受房屋干擾的樹，連接相同編號的保護樹。連通後若森林至少有 3 格且鄰接潔淨湖，鹿就能沿廊道活動。"},
 en:{titles:["Mountain Pass","Natural Shore","Protected Village","Around the Bay","Fox Hills","Twin Corridors","Village Renewal","Twin Lotus Ponds","Ancient Passage","Shoreline Links","Four Forests","Living Reserve"],metrics:{corridor:["Wildlife corridors","Connect identically numbered protected trees with quiet trees"],migration:["Deer migration routes","Connect at least 3 quiet trees with a clean lake beside their forest"]},protected:"Protected · cannot remove",ridge:"Ridge · no building",shoal:"Shoal · no building",protectedHelp:"This object is protected, but its ecology still changes with its surroundings.",ridgeHelp:"Ridges cannot be built on or removed. Plan around them.",shoalHelp:"Shoals are terrain, not clean lakes, and cannot be built on.",routes:"Routes",disconnected:"Disconnected",connected:"Linked · needs water",migration:"Migration ready",forecast:"Preview",guide:"Gold-bordered objects cannot be removed. Gray ridges and blue shoals cannot be built on. Connect matching numbered trees using orthogonally adjacent quiet trees. Deer can travel when that forest has at least 3 quiet trees and an adjacent clean lake."},
 ja:{titles:["山の通路","自然の水辺","保護された村","湾を回って","狐の丘","二つの回廊","村の再生","二つの蓮池","古木の回廊","水辺のつながり","四方の森","共生保護区"],metrics:{corridor:["生態回廊","同じ番号の保護樹木を静かな木で連結"],migration:["鹿の移動回廊","3マス以上の静かな森で連結し、きれいな湖に隣接"]},protected:"保護区・撤去不可",ridge:"山地・建築不可",shoal:"浅瀬・建築不可",protectedHelp:"保護された物件です。周囲の環境によって生態は変化します。",ridgeHelp:"山地は建築・撤去できません。迂回してください。",shoalHelp:"浅瀬は地形です。湖として数えず、建築もできません。",routes:"回廊",disconnected:"未連結",connected:"連結・水が必要",migration:"移動可能",forecast:"プレビュー",guide:"金色の枠は撤去不可。灰色の山と青い浅瀬は建築不可。同じ番号の樹木を上下左右に連結した静かな木でつなぎます。3マス以上の森にきれいな湖が隣接すると鹿が移動できます。"},
 ko:{titles:["산길","자연 물가","보호 마을","만을 돌아서","여우 언덕","두 생태 통로","마을 재생","두 연꽃 연못","고목 통로","물가 연결","네 방향 숲","공생 보호구역"],metrics:{corridor:["생태 통로","같은 번호의 보호 나무를 조용한 나무로 연결"],migration:["사슴 이동 통로","3칸 이상의 조용한 숲을 연결하고 깨끗한 호수와 인접"]},protected:"보호 구역 · 철거 불가",ridge:"산지 · 건설 불가",shoal:"얕은 바다 · 건설 불가",protectedHelp:"보호된 물체도 주변 환경에 따라 생태가 바뀝니다.",ridgeHelp:"산지는 건설하거나 제거할 수 없습니다. 우회하세요.",shoalHelp:"얕은 바다는 지형이며 호수로 계산되지 않습니다.",routes:"통로",disconnected:"연결 안 됨",connected:"연결 · 물 필요",migration:"이동 가능",forecast:"미리 보기",guide:"금색 테두리 물체는 철거할 수 없고 산지와 얕은 바다는 건설할 수 없습니다. 같은 번호의 보호 나무를 상하좌우 조용한 나무로 연결하세요. 숲 3칸 이상과 인접한 깨끗한 호수가 있으면 사슴이 이동합니다."},
 es:{titles:["Paso de montaña","Costa natural","Aldea protegida","Rodear la bahía","Colinas del zorro","Corredores gemelos","Renacer del pueblo","Estanques gemelos","Paso ancestral","Conexiones de ribera","Cuatro bosques","Reserva viva"],metrics:{corridor:["Corredores ecológicos","Une árboles protegidos del mismo número con árboles tranquilos"],migration:["Rutas de ciervos","Conecta 3 árboles tranquilos o más y un lago limpio junto al bosque"]},protected:"Protegido · no retirable",ridge:"Montaña · no edificable",shoal:"Bajío · no edificable",protectedHelp:"Este objeto está protegido, pero su ecología depende del entorno.",ridgeHelp:"No puedes construir ni retirar montañas. Rodéalas.",shoalHelp:"Los bajíos son terreno, no lagos limpios; no puedes construir.",routes:"Rutas",disconnected:"Sin conexión",connected:"Conectado · falta agua",migration:"Migración posible",forecast:"Vista previa",guide:"Los objetos con borde dorado no se retiran. Montañas y bajíos no son edificables. Une los árboles numerados iguales con árboles tranquilos adyacentes. Con al menos 3 árboles y un lago limpio vecino, los ciervos pueden desplazarse."},
 fr:{titles:["Col de montagne","Rivage naturel","Village protégé","Contourner la baie","Collines des renards","Doubles corridors","Village restauré","Étangs jumeaux","Passage ancestral","Liens du rivage","Quatre forêts","Réserve vivante"],metrics:{corridor:["Corridors écologiques","Reliez les arbres protégés du même numéro par des arbres calmes"],migration:["Routes des cerfs","Reliez au moins 3 arbres calmes avec un lac propre voisin"]},protected:"Protégé · non retirable",ridge:"Montagne · non constructible",shoal:"Haut-fond · non constructible",protectedHelp:"Cet objet est protégé, mais son écologie dépend de son voisinage.",ridgeHelp:"Les montagnes ne peuvent être bâties ni retirées. Contournez-les.",shoalHelp:"Les hauts-fonds sont du terrain, pas des lacs propres.",routes:"Routes",disconnected:"Non relié",connected:"Relié · eau requise",migration:"Migration possible",forecast:"Aperçu",guide:"Les objets bordés d'or ne peuvent être retirés. Montagnes et hauts-fonds sont non constructibles. Reliez les arbres de même numéro par des arbres calmes adjacents. Une forêt d'au moins 3 arbres et un lac propre voisin permettent le passage des cerfs."}
};
const terrainText=()=>TERRAIN_COPY[save.lang]||TERRAIN_COPY.en;
function terrainInfo(ec,after=null){
 const box=$("terrainPanel"),land=mode==="challenge"?MISSIONS[missionId]?.land:null;
 box.hidden=!land||!ec.routes.length;if(!land)return;
 const v=terrainText(),flat=land.join("");
 const legend=[["P","◆",v.protected,"protect"],["#","×",v.ridge,"ridge"],["~","≈",v.shoal,"shoal"]].filter(([code])=>flat.includes(code));
 const status=r=>r.migration?v.migration:r.path.length?v.connected:v.disconnected;
 const routes=ec.routes.map((r,i)=>{
  const next=after?.routes[i]||r,changed=status(r)!==status(next);
  return '<span class="route-chip '+(r.migration?"ready":r.path.length?"linked":"")+'"><b>'+ (i+1)+'</b> '+status(r)+(changed?' <span class="route-forecast">→ '+status(next)+'</span>':"")+'</span>'
 }).join("");
 box.innerHTML='<div class="terrain-legend">'+legend.map(([,icon,label,cls])=>'<span class="'+cls+'"><b aria-hidden="true">'+icon+'</b> '+label+'</span>').join("")+'</div>'+(routes?'<div class="route-status"><strong>'+v.routes+'</strong>'+routes+'</div>':"");
}
function inspectTerrainTile(x,y){
 const kind=terrainAt(missionId,x,y),v=terrainText();
 if(kind==="P"){
  inspectEcoTile(x,y);setBoardNotice("◆ "+v.protected);
  $("ecoNote").innerHTML+='<span class="terrain-warning">◆ '+v.protected+' · '+v.protectedHelp+'</span>';
  return;
 }
 const title=kind==="#"?v.ridge:v.shoal,desc=kind==="#"?v.ridgeHelp:v.shoalHelp;
 preview=null;locatedTile=null;inspectedTile=[x,y];$("previewBar").classList.remove("show");
 ecoGoals();setBoardNotice("⚠ "+title);
 $("ecoNote").hidden=false;$("ecoNote").innerHTML='<strong>'+title+'</strong><span class="terrain-warning">'+desc+'</span>';
}
