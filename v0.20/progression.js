"use strict";
const SPECIAL_TYPES=["apiary","bridge","reeds","reserve","orchard","lookout"];
const STAGE_DATA=[
 // v0.14: mature only after a suitable habitat survives consecutive committed turns.
 ["森林年輪","Forest rings","森の年輪","숲의 나이","Anillos del bosque","Cernes de forêt",14,[".TT...","..T...","......","......","......","......"],["lake","flower","rock"],[["matureForest",3],["deer",1],["pollinator",1]],[[2,2,"lake"],[0,0,"flower"],[3,4,"rock"]]],
 ["水岸萌芽","Living shore","芽吹く水辺","물가의 싹","Orilla viva","Rive vivante",14,["......",".LL...","......","......","......","......"],["flower","tree","rock"],[["matureWater",2],["shore",1],["duck",1]],[[1,2,"flower"],[3,1,"tree"],[4,4,"rock"]]],
 ["花園歲月","Garden seasons","花園の季節","정원의 계절","Estaciones del jardín","Saisons du jardin",14,["......",".TF...","......","......","......","......"],["flower","tree","rock"],[["matureFlowers",2],["pollinator",2],["forest",3]],[[1,2,"flower"],[0,1,"tree"],[0,0,"tree"],[4,4,"rock"]]],
 ["水鳥定居","Waterbirds settle","水鳥の定住","물새 정착","Aves residentes","Oiseaux résidents",14,["......",".LF...","......","......","......","......"],["lake","flower","rock"],[["residentDucks",1],["water",2],["shore",1]],[[1,2,"lake"],[2,2,"flower"],[4,4,"rock"]]],
 ["鹿群安家","Deer settlement","シカの定住","사슴 정착","Hogar de ciervos","Foyer des cerfs",14,["......",".TTT..","..L...","......","......","......"],["flower","lake","rock"],[["residentDeer",1],["deer",2],["forest",3]],[[1,2,"lake"],[4,4,"flower"],[4,5,"rock"]]],
 ["共生聚落","Living hamlet","共生の集落","공생 마을","Aldea viva","Hameau vivant",14,["......",".TFH..","......","......","......","......"],["tree","house","flower","rock"],[["matureHomes",1],["homes",1],["pollinator",1]],[[3,0,"tree"],[2,2,"tree"],[0,4,"rock"],[5,4,"flower"]]],
 // v0.15: o is actual sea, not a lake or a blocked land tile.
 ["月牙海岸","Crescent coast","三日月の海岸","초승달 해안","Costa creciente","Côte en croissant",15,["......",".TT...","......","......","......","......"],["tree","lake","flower","rock"],[["forest",3],["deer",1],["pollinator",1]],[[2,2,"tree"],[1,2,"lake"],[3,2,"flower"]],["ooo...","o.....","......","......","o.....","ooo..."]],
 ["雙子島","Twin islands","双子島","쌍둥이 섬","Islas gemelas","Îles jumelles",15,["......",".TT...","......","......","......","......"],["tree","lake","flower"],[["forest",3],["deer",1],["pollinator",1]],[[2,2,"tree"],[1,2,"lake"],[3,2,"flower"]],["..oo..","......","......","..oo..","..oo..","..oo.."]],
 ["環礁","Atoll","環礁","환초","Atolón","Atoll",15,["......",".TT...","......","......","......","......"],["tree","lake","flower","rock"],[["forest",3],["deer",1],["pollinator",1]],[[0,1,"tree"],[1,0,"lake"],[3,1,"flower"]],["......","......","..oo..","..oo..","......","......"]],
 ["河谷","River valley","川の谷","강 계곡","Valle fluvial","Vallée fluviale",15,["......",".LL...","......","......","......","......"],["lake","flower","tree"],[["water",3],["shore",2],["duck",2]],[[2,2,"lake"],[1,2,"flower"],[3,1,"flower"]],["....o.","....o.","....o.","....o.","....o.","....o."]],
 ["山谷秘境","Mountain haven","山の聖域","산골 안식처","Refugio de montaña","Refuge montagnard",15,["......",".TT...","......","......","......","......"],["tree","rock","lake"],[["forest",3],["fox",1],["deer",1]],[[2,2,"tree"],[3,2,"rock"],[1,2,"lake"]],["oo..##","o...##",".....#","......","...ooo","..oooo"]],
 ["狹長海島","Longshore island","細長い海島","긴 해안 섬","Isla litoral","Île littorale",15,["......",".LL...","......","......","......","......"],["lake","flower","tree"],[["water",3],["shore",2],["duck",2]],[[2,2,"lake"],[1,2,"flower"],[3,1,"flower"]],["oooooo","......","......","......","oooooo","oooooo"]],
 // v0.16: each specialist is introduced by a deterministic offer deck.
 ["蜂巢花園","Apiary garden","養蜂の庭","양봉 정원","Jardín de abejas","Jardin des abeilles",16,["......",".F.F..","......","......","......","......"],["apiary","tree","flower"],[["beeGarden",2],["pollinator",2],["matureFlowers",2]],[[2,1,"apiary"],[4,4,"tree"],[4,5,"flower"]]],
 ["生態之橋","Habitat bridge","生態の橋","생태 다리","Puente ecológico","Pont écologique",16,["......",".T.T..","......","......","......","......"],["bridge","tree","lake"],[["bridgeLinks",1],["corridor",1],["forest",3]],[[2,1,"bridge"],[1,2,"tree"],[0,1,"tree"]],["......",".P.P..","......","......","......","......"],[["1,1","3,1"]]],
 ["蘆葦水岸","Reed shore","葦の水辺","갈대 물가","Orilla de juncos","Rive de roseaux",16,["......",".LL...","......","......","......","......"],["reeds","flower","tree"],[["reedHabitat",1],["duck",1],["shore",1]],[[1,2,"reeds"],[2,2,"flower"],[4,4,"tree"]]],
 ["保育緩衝帶","Conservation buffer","保全緩衝帯","보전 완충지","Zona de conservación","Zone de protection",16,["......",".HT...","..T...","......","......","......"],["reserve","tree","lake","flower"],[["protectedHabitat",1],["forest",3],["deer",1]],[[2,0,"reserve"],[3,2,"tree"],[3,3,"lake"]]],
 ["果樹走廊","Orchard corridor","果樹の道","과일나무 길","Corredor de frutales","Corridor de vergers",16,["......",".T.F..","......","......","......","......"],["orchard","flower","tree"],[["orchardFood",1],["pollinator",1],["matureFlowers",1]],[[2,1,"orchard"],[4,4,"flower"],[4,5,"tree"]]],
 ["觀景之島","Island outlook","展望の島","전망의 섬","Isla mirador","Île belvédère",16,["......",".T.L..","......","......","......","......"],["lookout","tree","flower"],[["lookoutSite",1],["duck",1],["pollinator",1]],[[2,1,"lookout"],[3,2,"flower"],[2,2,"tree"]]]
];
const NEXT_PLANS={};
for(const [i,d] of STAGE_DATA.entries()){
 if(d[6]>RELEASE)continue;
 const id="level"+String(43+i),[,,,,,,version,seed,deck,goals,plan,land,corridors]=d;
 MISSIONS[id]={number:43+i,limit:Math.max(7,plan.length+4),goals,seed,removal:false,deck:plan.map(s=>s[2]),focus:[...new Set(deck)],growth:true,version,...(land?{land}:{}),...(corridors?{corridors}:{}),...(version>=16?{special:true}: {})};
 LEVEL_IDS.push(id);NEXT_PLANS[id]=plan;
}
const EXTRA_KEYS=["matureForest","matureWater","matureFlowers","residentDucks","residentDeer","matureHomes","beeGarden","bridgeLinks","reedHabitat","protectedHabitat","orchardFood","lookoutSite"];
const EXTRA_COPY={
 zh:[["成熟森林","3 格以上安靜森林維持 3 回合"],["成熟濕地","2 格以上潔淨湖群鄰接花田，維持 3 回合"],["成熟花園","授粉花田維持 3 回合"],["定居水鳥","水鳥棲地維持 2 回合"],["定居鹿群","鹿的飲水地維持 2 回合"],["成熟聚落","綠色住宅維持 3 回合"],["蜂群授粉","蜂箱鄰接的未淹水花田"],["生態橋","木橋連接兩側相對的安靜樹"],["蘆葦棲地","蘆葦鄰接潔淨湖，可吸引水鳥"],["保育棲地","保育區鄰接原受房屋干擾的樹或湖"],["果樹食源","果樹鄰接安靜樹或花田，並協助授粉"],["觀景棲地","觀景台同時鄰接安靜樹和潔淨湖"]],
 en:[["Mature forest","Quiet forest of 3+ trees maintained for 3 turns"],["Mature wetland","Clean lake group of 2+ beside flowers, maintained for 3 turns"],["Mature garden","Pollinator flowers maintained for 3 turns"],["Resident waterbirds","Waterbird habitat maintained for 2 turns"],["Resident deer","Deer water site maintained for 2 turns"],["Mature village","Green home maintained for 3 turns"],["Bee garden","Unflooded flowers beside an apiary"],["Habitat bridge","Bridge with opposing quiet trees"],["Reed habitat","Reeds beside a clean lake attract waterbirds"],["Protected habitat","Reserve beside a tree or lake otherwise disturbed by a home"],["Orchard food","Orchard beside quiet tree or flower supports pollination"],["Lookout habitat","Lookout beside both quiet tree and clean lake"]],
 ja:[["成熟した森","静かな木3マス以上の森を3ターン維持"],["成熟した湿地","花に隣接する清潔な湖2マス以上を3ターン維持"],["成熟した花園","受粉できる花を3ターン維持"],["定住する水鳥","水鳥の生息地を2ターン維持"],["定住するシカ","シカの水場を2ターン維持"],["成熟した集落","緑の住宅を3ターン維持"],["蜂の庭","養蜂箱に隣接する浸水していない花"],["生態の橋","向かい合う静かな木を橋でつなぐ"],["葦の生息地","清潔な湖に隣接する葦"],["保護された生息地","住宅の影響を受ける木・湖を保護区で守る"],["果樹の食料","静かな木か花に隣接する果樹"],["展望地","静かな木と清潔な湖の両方に隣接"]],
 ko:[["성숙한 숲","조용한 나무 3칸 이상 숲을 3턴 유지"],["성숙한 습지","꽃 옆 깨끗한 호수 2칸 이상을 3턴 유지"],["성숙한 정원","수분 꽃밭을 3턴 유지"],["정착 물새","물새 서식지를 2턴 유지"],["정착 사슴","사슴 물터를 2턴 유지"],["성숙한 마을","녹색 주택을 3턴 유지"],["벌 정원","벌통 옆 침수되지 않은 꽃"],["생태 다리","마주 보는 조용한 나무를 연결"],["갈대 서식지","깨끗한 호수 옆 갈대"],["보전 서식지","집으로 방해받는 나무 또는 호수 옆 보전지"],["과일 먹이","조용한 나무 또는 꽃 옆 과일나무"],["전망 서식지","조용한 나무와 깨끗한 호수 모두 인접"]],
 es:[["Bosque maduro","Bosque tranquilo de 3+ árboles durante 3 turnos"],["Humedal maduro","2+ lagos limpios junto a flores durante 3 turnos"],["Jardín maduro","Flores polinizadoras durante 3 turnos"],["Aves residentes","Hábitat de aves durante 2 turnos"],["Ciervos residentes","Agua para ciervos durante 2 turnos"],["Aldea madura","Casa verde durante 3 turnos"],["Jardín de abejas","Flores no inundadas junto a colmena"],["Puente ecológico","Puente entre árboles tranquilos opuestos"],["Juncos","Juncos junto a lago limpio"],["Hábitat protegido","Reserva junto a árbol o lago afectado por casa"],["Frutales","Frutal junto a árbol tranquilo o flor"],["Mirador","Junto a árbol tranquilo y lago limpio"]],
 fr:[["Forêt mature","Forêt calme de 3+ arbres durant 3 tours"],["Marais mature","2+ lacs propres près de fleurs durant 3 tours"],["Jardin mature","Fleurs pollinisées durant 3 tours"],["Oiseaux résidents","Habitat des oiseaux durant 2 tours"],["Cerfs résidents","Point d’eau du cerf durant 2 tours"],["Village mature","Maison verte durant 3 tours"],["Jardin des abeilles","Fleurs non inondées près d’une ruche"],["Pont écologique","Pont entre deux arbres calmes opposés"],["Roseaux","Roseaux près d’un lac propre"],["Habitat protégé","Réserve près d’un arbre ou lac perturbé par maison"],["Verger nourricier","Fruitier près d’un arbre calme ou de fleurs"],["Belvédère","Près d’un arbre calme et d’un lac propre"]]
};
const SPECIAL_NAMES={zh:["蜂箱","生態橋","蘆葦","保育區","果樹","觀景台"],en:["Apiary","Habitat bridge","Reeds","Reserve","Orchard","Lookout"],ja:["養蜂箱","生態の橋","葦","保護区","果樹","展望台"],ko:["벌통","생태 다리","갈대","보전지","과일나무","전망대"],es:["Colmena","Puente","Juncos","Reserva","Frutal","Mirador"],fr:["Ruche","Pont","Roseaux","Réserve","Fruitier","Belvédère"]};
const EXTRA_UI={
 zh:["生態成熟","維持棲地以累積回合，環境失衡將重新計算。","海水","海水不可建造，也不計入生態水域。","群島探索","初生群島","翡翠森林","靜水群島","共生群島","山脈群島","廊道群島","季風群島","時光群島","海岸群島","生命群島","島嶼成果"],
 en:["Habitat maturity","Maintain habitats over turns; disruption resets growth.","Open sea","Sea is not buildable and is not ecological water.","Archipelago","First islands","Emerald forest","Still waters","Living villages","Mountain islands","Migration routes","Monsoon islands","Islands of time","Coastal islands","Islands of life","Island outcome"],
 ja:["生息地の成熟","生息地を維持すると成長し、失うとリセットされます。","海","海には建築できず、生態の湖には含まれません。","群島探索","始まりの島","翠の森","静かな水域","共生の村","山の島","渡りの道","季節風の島","時の島","海岸の島","生命の島","島の成果"],
 ko:["서식지 성숙","서식지를 유지하면 성장하며 잃으면 초기화됩니다.","바다","바다에는 건설할 수 없고 생태 호수로 계산되지 않습니다.","군도 탐험","첫 섬","에메랄드 숲","고요한 물","공생 마을","산의 섬","이동 길","계절풍 섬","시간의 섬","해안 섬","생명의 섬","섬의 성과"],
 es:["Madurez del hábitat","Mantén el hábitat por turnos; perderlo reinicia el crecimiento.","Mar abierto","No se construye en el mar ni cuenta como lago.","Archipiélago","Primeras islas","Bosque esmeralda","Aguas tranquilas","Aldeas vivas","Montañas","Rutas migratorias","Islas monzónicas","Islas del tiempo","Islas costeras","Islas de vida","Resultado de la isla"],
 fr:["Maturité de l’habitat","Maintenez l’habitat plusieurs tours; sa perte réinitialise la croissance.","Mer","La mer est non constructible et ne compte pas comme lac.","Archipel","Premières îles","Forêt émeraude","Eaux calmes","Villages vivants","Montagnes","Routes migratoires","Îles de mousson","Îles du temps","Îles côtières","Îles de vie","Résultat de l’île"]
};
const extraText=()=>EXTRA_UI[save.lang]||EXTRA_UI.en;
function extraMetrics(){return Object.fromEntries(EXTRA_KEYS.map((k,i)=>[k,(EXTRA_COPY[save.lang]||EXTRA_COPY.en)[i]]))}
function extraTips(){return Object.fromEntries(SPECIAL_TYPES.map((k,i)=>[k,(EXTRA_COPY[save.lang]||EXTRA_COPY.en)[6+i][1]]))}
function extraTitle(id){const d=STAGE_DATA[MISSIONS[id]?.number-43];return d?.[Math.max(0,["zh","en","ja","ko","es","fr"].indexOf(save.lang))]}
function growthHistory(value){const out={};for(const [k,v] of Object.entries(value&&typeof value==="object"?value:{}))if(/^(forest|water|flowers|ducks|deer|homes):[0-7],[0-7]$/.test(k)&&Number.isInteger(v)&&v>0&&v<=3)out[k]=v;return out}
function enhanceEcology(ec,b,n,id,turn,past){
 if(!MISSIONS[id]?.growth)return ec;
 const ticks={},qualified={forest:new Set(ec.forestRegions.filter(r=>r.length>=3).flat().map(p=>p.join(","))),water:new Set(),flowers:ec.pollinators,ducks:ec.duckSites,deer:ec.deerSites,homes:ec.greenHomes};
 for(const group of ec.lakeRegions)if(group.length>=2&&group.some(([x,y])=>neighbors(x,y,n).some(p=>ec.shoreFlowers.has(p.join(",")))))for(const p of group)qualified.water.add(p.join(","));
 const matured={};
 for(const [kind,sites] of Object.entries(qualified)){
  matured[kind]=new Set();
  for(const spot of sites){const k=kind+":"+spot,count=turn===0?0:Math.min(3,(past.growth?.[k]||0)+1);if(count)ticks[k]=count;if(count>=(kind==="ducks"||kind==="deer"?2:3))matured[kind].add(spot)}
 }
 const mapping={matureForest:"forest",matureWater:"water",matureFlowers:"flowers",residentDucks:"ducks",residentDeer:"deer",matureHomes:"homes"};
 for(const [metric,kind] of Object.entries(mapping))ec.metrics[metric]=matured[kind].size;
 ec.growthTicks=ticks;ec.matured=matured;
 return ec;
}
function specialEcology(b,n,id,quiet,clean,pressure,pollinators,duckSites,flooded){
 const special=!!MISSIONS[id]?.special,sets={beeGarden:new Set(),bridgeLinks:new Set(),reedHabitat:new Set(),protectedHabitat:new Set(),orchardFood:new Set(),lookoutSite:new Set()};
 if(!special)return sets;
 for(let y=0;y<n;y++)for(let x=0;x<n;x++){
 const v=b[y][x],spot=x+","+y,adj=neighbors(x,y,n),q=adj.some(p=>quiet.has(p.join(","))),w=adj.some(p=>clean.has(p.join(",")));
 if(v==="apiary"){for(const [a,d] of adj)if(b[d][a]==="flower"&&!flooded.has(a+","+d)){sets.beeGarden.add(a+","+d);pollinators.add(a+","+d)}}
 if(v==="bridge"&&((quiet.has((x-1)+","+y)&&quiet.has((x+1)+","+y))||(quiet.has(x+","+(y-1))&&quiet.has(x+","+(y+1)))))sets.bridgeLinks.add(spot);
 if(v==="reeds"&&w){sets.reedHabitat.add(spot);for(const p of adj)if(clean.has(p.join(",")))duckSites.add(p.join(","))}
 if(v==="reserve")for(const [a,d] of adj)if((quiet.has(a+","+d)||clean.has(a+","+d))&&neighbors(a,d,n).some(([u,z])=>b[z][u]==="house"))sets.protectedHabitat.add(a+","+d);
 if(v==="orchard"&&(q||adj.some(([a,d])=>b[d][a]==="flower"))){sets.orchardFood.add(spot);for(const [a,d] of adj)if(b[d][a]==="flower"&&!flooded.has(a+","+d))pollinators.add(a+","+d)}
 if(v==="lookout"&&q&&w)sets.lookoutSite.add(spot);
 }return sets;
}
