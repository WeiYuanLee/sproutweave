"use strict";
// UI text for the new strategy mode; existing six languages use their original game strings.
const ECO_ZH={
 names:{forest:"森林秘境",wetland:"水鳥天堂",village:"自然村莊",spirit:"精靈之境"},
 desc:{forest:"保護連片森林，讓鹿與狐狸有家。",wetland:"串連潔淨水域，建立花香湖岸。",village:"讓居民生活與自然棲地共存。",spirit:"讓森林、水域與花田形成完整生態。"},
 metrics:{forest:["安靜森林","相連且不貼房屋的樹"],water:["潔淨湖群","相連且不貼房屋的湖"],deer:["鹿的飲水地","潔淨湖鄰接至少 3 格安靜森林"],fox:["狐狸棲地","岩石鄰接至少 3 格安靜森林"],duck:["水鳥棲地","潔淨湖鄰接安靜樹或花田"],shore:["湖岸花田","花田鄰接潔淨湖"],pollinator:["蝴蝶花田","花田鄰接安靜樹"],homes:["綠色住宅","房屋鄰接樹及花，且不貼湖"],pressure:["棲地干擾","房屋旁的樹或湖受干擾（每格 −12 分）"]},
 tips:{tree:"連接森林；遠離房屋才能維持安靜棲地。",lake:"湖泊相連形成濕地；與房屋留一格緩衝。",flower:"靠近安靜樹、潔淨湖，可以形成蝴蝶或湖岸棲地。",house:"鄰接樹和花可成為綠色住宅，但會干擾旁邊的樹及湖。",rock:"靠近至少 3 格安靜森林，成為狐狸棲地。"},
 newRun:"另開挑戰",abandon:"選擇新主題將放棄未完成的挑戰。",pick:"選擇生態挑戰",limit:"24 回合內達成 3 個生態目標；完成後可提前結算。",locked:"完成任一主題的 3 個目標解鎖",record:"最佳目標",inspect:"點擊已建造的格子可查看生態狀態。",view:"生態視圖",legend:"綠框：有效棲地　橙框：受干擾",preview:"建造後",committed:"本回合變化",finish:"完成結算",target:"目標",current:"目前",clear:"生態挑戰完成！",result:"挑戰結算",unlock:"✨ 已解鎖精靈之境！",earned:"取得生態徽章",newMission:"選擇下一個挑戰",retry:"再挑戰",all:"所有目標達成，可結算或繼續改善島嶼。",noChange:"此位置暫未改變目標數值。",arrive:"將出現",leave:"將離開",arrived:"已出現",left:"已離開",rules:"只計算上下左右相鄰，不包含斜角。房屋鄰接的樹/湖不再提供安靜森林或潔淨水域。",pressureReason:"相鄰房屋造成干擾",quietReason:"未受房屋干擾",houseGood:"已形成綠色住宅",houseNeed:"需要相鄰樹木和花田，並與湖泊隔開",flowerGood:"正在提供有效棲地",flowerNeed:"靠近安靜樹或潔淨湖可形成棲地",rockGood:"已形成狐狸棲地",rockNeed:"尚未鄰接成片安靜森林",species:"動物",recordCount:"已完成主題",again:"下一個挑戰",freeHint:"自由建造保留原本的規則與島嶼擴建。"
};
const ECO_EN={
 names:{forest:"Forest sanctuary",wetland:"Waterbird haven",village:"Green village",spirit:"Spirit realm"},
 desc:{forest:"Connect quiet woodland and shelter deer and foxes.",wetland:"Connect clean lakes and flower-lined shores.",village:"Balance homes with protected habitats.",spirit:"Create a thriving forest, wetland and flower network."},
 metrics:{forest:["Quiet forest","Connected trees away from houses"],water:["Clean lakes","Connected lakes away from houses"],deer:["Deer water sites","Clean lake next to a quiet forest of 3+ trees"],fox:["Fox habitat","Rock next to a quiet forest of 3+ trees"],duck:["Waterbird sites","Clean lake beside quiet trees or flowers"],shore:["Shore flowers","Flowers beside a clean lake"],pollinator:["Butterfly flowers","Flowers beside a quiet tree"],homes:["Green homes","House beside tree and flower, not lake"],pressure:["Disturbance","Trees or lakes next to a house (−12 pts each)"]},
 tips:{tree:"Connect woodland. Leave space from houses.",lake:"Connect lakes; leave a buffer from houses.",flower:"Place next to quiet trees or clean lakes.",house:"Needs trees and flowers; disturbs adjacent forest and lakes.",rock:"Place beside a quiet forest of 3+ trees for foxes."},
 newRun:"Start a new challenge",abandon:"Choosing a new theme abandons the current unfinished challenge.",pick:"Choose an ecological challenge",limit:"Complete 3 goals within 24 turns. Finish early when ready.",locked:"Clear all 3 goals in any theme to unlock",record:"Best goals",inspect:"Tap a built tile to inspect its ecology.",view:"Ecology view",legend:"Green: habitat · Orange: disturbance",preview:"After building",committed:"This turn",finish:"Finish island",target:"Goals",current:"Current",clear:"Ecology challenge complete!",result:"Challenge results",unlock:"✨ Spirit realm unlocked!",earned:"Ecology badge earned",newMission:"Choose next challenge",retry:"Try again",all:"All goals met. Finish or continue improving.",noChange:"This tile does not change a goal yet.",arrive:"Arrives",leave:"Leaves",arrived:"Arrived",left:"Left",rules:"Only orthogonal neighbours count. Houses disturb adjacent trees and lakes, so those tiles no longer count as quiet or clean.",pressureReason:"Disturbed by an adjacent house",quietReason:"No adjacent house",houseGood:"Green home established",houseNeed:"Needs adjacent trees and flowers, away from lakes",flowerGood:"Provides active habitat",flowerNeed:"Needs quiet trees or clean lakes nearby",rockGood:"Fox habitat established",rockNeed:"Needs a nearby connected quiet forest",species:"Animals",recordCount:"Themes cleared",again:"Next challenge",freeHint:"Free build keeps the original rules and expansion."
};
const EXTRA_ECO={
 ja:{
 names:{forest:"森の聖域",wetland:"水鳥の楽園",village:"緑の村",spirit:"精霊の地"},
 desc:{forest:"静かな森をつなぎ、シカとキツネのすみかを守る。",wetland:"澄んだ湖と花の岸辺をつなぐ。",village:"住居と自然のすみかを共存させる。",spirit:"森・湖・花の生態系を育てる。"},
 metrics:{forest:["静かな森","家に隣接しない連続した木"],water:["きれいな湖","家に隣接しない連続した湖"],deer:["シカの水場","静かな森3マス以上に隣接する湖"],fox:["キツネのすみか","静かな森3マス以上に隣接する岩"],duck:["水鳥のすみか","静かな木または花に隣接する湖"],shore:["岸辺の花","きれいな湖に隣接する花"],pollinator:["蝶の花畑","静かな木に隣接する花"],homes:["緑の住居","木と花に隣接し、湖から離れた家"],pressure:["環境への影響","家に隣接する木・湖（各−12点）"]},
 tips:{tree:"森をつなぎ、家から離そう。",lake:"湖をつなぎ、家との間に余裕を。",flower:"静かな木やきれいな湖のそばに。",house:"木と花が必要。隣の木・湖に影響する。",rock:"静かな森3マス以上のそばでキツネのすみかに。"},
 newRun:"新しい挑戦",abandon:"新しい挑戦を選ぶと進行中の挑戦は終了します。",pick:"生態チャレンジを選ぶ",limit:"24ターンで3つの目標。達成後は早期終了も可能。",locked:"いずれかのテーマで全目標を達成すると解放",record:"最高達成数",inspect:"配置済みのマスをタップして生態を確認。",view:"生態表示",legend:"緑：すみか　橙：影響あり",preview:"配置後",committed:"このターンの変化",finish:"島を完成",target:"目標",current:"現在",clear:"生態チャレンジ達成！",result:"チャレンジ結果",unlock:"✨ 精霊の地が解放されました！",earned:"生態バッジ獲得",newMission:"次のチャレンジを選ぶ",retry:"再挑戦",all:"全目標達成。終了または続行できます。",noChange:"まだ目標数値に変化はありません。",arrive:"出現予定",leave:"去る予定",arrived:"出現",left:"去った",rules:"上下左右の隣接だけを計算。家に隣接する木・湖は静かな森やきれいな湖に数えません。",pressureReason:"隣接する家の影響あり",quietReason:"隣に家がない",houseGood:"緑の住居が成立",houseNeed:"木と花に隣接し、湖から離れる必要あり",flowerGood:"すみかを形成中",flowerNeed:"静かな木やきれいな湖が必要",rockGood:"キツネのすみかが成立",rockNeed:"連続した静かな森が必要",species:"動物",recordCount:"クリアしたテーマ",again:"次の挑戦",freeHint:"自由建築では元のルールを使用。"
 },
 ko:{
 names:{forest:"숲의 안식처",wetland:"물새의 낙원",village:"녹색 마을",spirit:"정령의 영역"},
 desc:{forest:"고요한 숲을 이어 사슴과 여우의 터전을 보호하세요.",wetland:"맑은 호수와 꽃이 핀 물가를 연결하세요.",village:"주거지와 자연 서식지의 균형을 맞추세요.",spirit:"숲, 호수, 꽃밭의 생태계를 만드세요."},
 metrics:{forest:["고요한 숲","집과 인접하지 않은 연결된 나무"],water:["맑은 호수","집과 인접하지 않은 연결된 호수"],deer:["사슴 물터","고요한 숲 3칸 이상에 인접한 맑은 호수"],fox:["여우 서식지","고요한 숲 3칸 이상에 인접한 바위"],duck:["물새 서식지","고요한 나무 또는 꽃과 인접한 맑은 호수"],shore:["물가 꽃밭","맑은 호수에 인접한 꽃밭"],pollinator:["나비 꽃밭","고요한 나무에 인접한 꽃밭"],homes:["녹색 주택","나무와 꽃에 인접하고 호수와 떨어진 집"],pressure:["서식지 교란","집에 인접한 나무·호수 (칸당 −12점)"]},
 tips:{tree:"숲을 연결하고 집과 거리를 두세요.",lake:"호수를 연결하고 집과 거리를 두세요.",flower:"고요한 나무나 맑은 호수 옆에 배치하세요.",house:"나무와 꽃이 필요하며 인접한 나무·호수를 교란합니다.",rock:"고요한 숲 3칸 이상 옆에 배치하세요."},
 newRun:"새 도전",abandon:"새로운 주제를 선택하면 진행 중인 도전을 포기합니다.",pick:"생태 도전 선택",limit:"24턴 안에 목표 3개를 달성하세요. 조기 완료 가능.",locked:"아무 주제에서 목표 3개를 모두 달성하면 해제",record:"최고 달성 목표",inspect:"건설된 칸을 눌러 생태 상태를 확인하세요.",view:"생태 보기",legend:"녹색: 서식지 · 주황색: 교란",preview:"건설 후",committed:"이번 턴 변화",finish:"섬 완성",target:"목표",current:"현재",clear:"생태 도전 완료!",result:"도전 결과",unlock:"✨ 정령의 영역 해제!",earned:"생태 배지 획득",newMission:"다음 도전 선택",retry:"다시 도전",all:"모든 목표 달성. 완료하거나 계속하세요.",noChange:"이 칸은 아직 목표를 바꾸지 않습니다.",arrive:"등장 예정",leave:"떠날 예정",arrived:"등장",left:"떠남",rules:"상하좌우 인접만 계산합니다. 집에 인접한 나무와 호수는 고요한 숲·맑은 호수에서 제외됩니다.",pressureReason:"인접한 집으로 인한 교란",quietReason:"인접한 집 없음",houseGood:"녹색 주택 완성",houseNeed:"나무와 꽃에 인접하고 호수와 떨어져야 함",flowerGood:"유효한 서식지 제공",flowerNeed:"고요한 나무나 맑은 호수가 필요",rockGood:"여우 서식지 완성",rockNeed:"연결된 고요한 숲이 필요",species:"동물",recordCount:"완료한 주제",again:"다음 도전",freeHint:"자유 건설은 기존 규칙을 유지합니다."
 },
 es:{
 names:{forest:"Santuario forestal",wetland:"Refugio de aves",village:"Aldea verde",spirit:"Reino espiritual"},
 desc:{forest:"Conecta bosques tranquilos y protege ciervos y zorros.",wetland:"Conecta lagos limpios y orillas floridas.",village:"Equilibra las viviendas con los hábitats.",spirit:"Crea una red de bosques, lagos y flores."},
 metrics:{forest:["Bosque tranquilo","Árboles conectados lejos de casas"],water:["Lagos limpios","Lagos conectados lejos de casas"],deer:["Agua para ciervos","Lago limpio junto a bosque tranquilo de 3+ árboles"],fox:["Hábitat de zorros","Roca junto a bosque tranquilo de 3+ árboles"],duck:["Hábitat de aves","Lago limpio junto a árbol tranquilo o flores"],shore:["Flores de orilla","Flores junto a lago limpio"],pollinator:["Flores para mariposas","Flores junto a árbol tranquilo"],homes:["Casas verdes","Casa junto a árbol y flor, lejos del lago"],pressure:["Perturbación","Árboles o lagos junto a casas (−12 puntos cada uno)"]},
 tips:{tree:"Conecta el bosque y deja distancia de las casas.",lake:"Conecta los lagos y deja distancia de las casas.",flower:"Pon flores junto a árboles tranquilos o lagos limpios.",house:"Necesita árbol y flores; altera árboles y lagos vecinos.",rock:"Coloca junto a un bosque tranquilo de 3+ árboles."},
 newRun:"Nuevo desafío",abandon:"Elegir otro tema abandona el desafío actual.",pick:"Elige un desafío ecológico",limit:"Completa 3 metas en 24 turnos. Puedes terminar antes.",locked:"Completa las 3 metas de cualquier tema",record:"Mejores metas",inspect:"Toca una casilla construida para ver su ecología.",view:"Vista ecológica",legend:"Verde: hábitat · Naranja: perturbación",preview:"Tras construir",committed:"Cambios del turno",finish:"Terminar isla",target:"Metas",current:"Actual",clear:"¡Desafío ecológico completado!",result:"Resultados",unlock:"✨ ¡Reino espiritual desbloqueado!",earned:"Insignia ecológica ganada",newMission:"Elegir siguiente desafío",retry:"Reintentar",all:"Metas completas. Termina o sigue mejorando.",noChange:"Esta casilla aún no modifica una meta.",arrive:"Llegará",leave:"Se irá",arrived:"Llegó",left:"Se fue",rules:"Solo cuentan los vecinos ortogonales. Las casas alteran árboles y lagos adyacentes, que dejan de contar como tranquilos o limpios.",pressureReason:"Alterado por una casa adyacente",quietReason:"Sin casa adyacente",houseGood:"Casa verde establecida",houseNeed:"Necesita árboles y flores adyacentes, lejos del lago",flowerGood:"Proporciona hábitat",flowerNeed:"Necesita árbol tranquilo o lago limpio",rockGood:"Hábitat de zorros establecido",rockNeed:"Necesita bosque tranquilo conectado",species:"Animales",recordCount:"Temas completados",again:"Siguiente desafío",freeHint:"La construcción libre mantiene las reglas originales."
 },
 fr:{
 names:{forest:"Sanctuaire forestier",wetland:"Refuge des oiseaux",village:"Village vert",spirit:"Royaume des esprits"},
 desc:{forest:"Reliez les forêts calmes et protégez cerfs et renards.",wetland:"Reliez les lacs propres et les rives fleuries.",village:"Équilibrez maisons et habitats naturels.",spirit:"Créez un réseau de forêt, de lacs et de fleurs."},
 metrics:{forest:["Forêt calme","Arbres reliés loin des maisons"],water:["Lacs propres","Lacs reliés loin des maisons"],deer:["Eau pour les cerfs","Lac propre près d'une forêt calme de 3+ arbres"],fox:["Habitat des renards","Rocher près d'une forêt calme de 3+ arbres"],duck:["Habitat des oiseaux","Lac propre près d'un arbre calme ou de fleurs"],shore:["Fleurs des rives","Fleurs près d'un lac propre"],pollinator:["Fleurs à papillons","Fleurs près d'un arbre calme"],homes:["Maisons vertes","Maison près d'arbre et fleurs, loin du lac"],pressure:["Perturbation","Arbres ou lacs voisins d'une maison (−12 pts chacun)"]},
 tips:{tree:"Reliez la forêt et éloignez-la des maisons.",lake:"Reliez les lacs et éloignez-les des maisons.",flower:"Placez près d'un arbre calme ou d'un lac propre.",house:"Nécessite arbre et fleurs, perturbe arbres et lacs voisins.",rock:"Placez près d'une forêt calme de 3+ arbres."},
 newRun:"Nouveau défi",abandon:"Choisir un autre thème abandonne le défi en cours.",pick:"Choisissez un défi écologique",limit:"Atteignez 3 objectifs en 24 tours. Fin anticipée possible.",locked:"Atteignez les 3 objectifs d'un thème pour débloquer",record:"Meilleurs objectifs",inspect:"Touchez une case construite pour examiner son écologie.",view:"Vue écologique",legend:"Vert : habitat · Orange : perturbation",preview:"Après construction",committed:"Changements du tour",finish:"Terminer l'île",target:"Objectifs",current:"Actuel",clear:"Défi écologique réussi !",result:"Résultats du défi",unlock:"✨ Royaume des esprits débloqué !",earned:"Badge écologique obtenu",newMission:"Choisir le prochain défi",retry:"Réessayer",all:"Objectifs atteints. Terminez ou continuez.",noChange:"Cette case ne modifie pas encore d'objectif.",arrive:"Arrivera",leave:"Partira",arrived:"Arrivé",left:"Parti",rules:"Seuls les voisins orthogonaux comptent. Les maisons perturbent les arbres et lacs adjacents, qui ne comptent plus comme calmes ou propres.",pressureReason:"Perturbé par une maison adjacente",quietReason:"Pas de maison adjacente",houseGood:"Maison verte établie",houseNeed:"Arbre et fleurs adjacents, loin du lac",flowerGood:"Fournit un habitat",flowerNeed:"Nécessite un arbre calme ou un lac propre",rockGood:"Habitat de renards établi",rockNeed:"Nécessite une forêt calme reliée",species:"Animaux",recordCount:"Thèmes réussis",again:"Défi suivant",freeHint:"La construction libre conserve les règles d'origine."
 }
};
const EVO_KEYS=["ancient","lotus","rareDeer","rareDuck"];
const EVO_ICONS={ancient:"🌳",lotus:"🪷",rareDeer:"🦌",rareDuck:"🦆"};
// Each locale supplies the complete restoration and discovery text.
const V8={
 zh:{names:["森林復育","濕地復育"],descs:["拆除干擾源，讓金角鹿重返森林。","恢復潔淨湖群，讓金羽水鳥重返水域。"],evo:[["古木森林","6 格相連安靜樹＋1 格相鄰潔淨湖"],["蓮花濕地","4 格相連潔淨湖＋2 格相鄰花田"],["金角鹿","6 格相連安靜樹＋2 格相鄰潔淨湖"],["金羽水鳥","5 格相連潔淨湖＋3 格相鄰花田"]],restoration:"荒島復育",classic:"生態挑戰",limit:"依主題在 16–24 回合內完成目標；達標可提前結算。",turns:"回合",demolish:"拆除 · 1 回合",removeTip:"拆掉一個物件，耗費 1 回合。預覽可確認棲地是否恢復。",findPressure:"找干擾源",removeHint:"已定位造成干擾的房屋；確認即可拆除。",atlas:"生態進化圖鑑",active:"島上已形成",discovered:"已收藏",unseen:"待發現",noEvolution:"尚未進化",lost:"將消失",gone:"已消失",emerge:"將出現",appeared:"已出現",guide:"進化須維持棲地條件；環境退化會消失，但圖鑑永久保留。每個相連區域計一次。"},
 en:{names:["Woodland recovery","Wetland recovery"],descs:["Remove disturbances and bring the golden deer back.","Restore clean lakes and welcome golden waterbirds."],evo:[["Ancient grove","6 connected quiet trees + 1 adjacent clean lake"],["Lotus wetland","4 connected clean lakes + 2 adjacent flowers"],["Golden deer","6 connected quiet trees + 2 adjacent clean lakes"],["Golden waterbird","5 connected clean lakes + 3 adjacent flowers"]],restoration:"Island restoration",classic:"Ecology challenges",limit:"Meet the goals within 16–24 turns; finish early when ready.",turns:"turns",demolish:"Remove · 1 turn",removeTip:"Remove one object for 1 turn. Preview the habitat recovery.",findPressure:"Find disturbance",removeHint:"Disturbing house selected. Confirm to remove it.",atlas:"Evolution collection",active:"Active on island",discovered:"Discovered",unseen:"Undiscovered",noEvolution:"No evolutions yet",lost:"Will disappear",gone:"Disappeared",emerge:"Will emerge",appeared:"Appeared",guide:"Evolution lasts only while its habitat thrives; discoveries stay in your collection. Once per connected region."},
 ja:{names:["森林の再生","湿地の再生"],descs:["影響のある建物を撤去し、黄金のシカを呼び戻す。","湖を再生し、黄金の水鳥を呼び戻す。"],evo:[["古木の森","静かな木6マス＋隣接するきれいな湖1マス"],["蓮の湿地","連続する湖4マス＋隣接する花2マス"],["黄金のシカ","静かな木6マス＋隣接するきれいな湖2マス"],["黄金の水鳥","きれいな湖5マス＋隣接する花3マス"]],restoration:"島の再生",classic:"生態チャレンジ",limit:"16〜24ターン以内に目標を達成。早期終了も可能。",turns:"ターン",demolish:"撤去・1ターン",removeTip:"1ターンで撤去。環境の変化を確認できます。",findPressure:"影響源を探す",removeHint:"影響のある家を選択しました。",atlas:"進化図鑑",active:"島の進化",discovered:"発見済み",unseen:"未発見",noEvolution:"まだ進化なし",lost:"消失予定",gone:"消失",emerge:"出現予定",appeared:"出現",guide:"進化は生息条件を満たす間のみ有効。図鑑は永久保存。連続した区域ごとに1回。"},
 ko:{names:["숲 복원","습지 복원"],descs:["방해 요소를 없애 황금 사슴을 불러오세요.","호수를 복원해 황금 물새를 불러오세요."],evo:[["고목 숲","연결된 조용한 나무 6칸 + 인접한 깨끗한 호수 1칸"],["연꽃 습지","연결된 깨끗한 호수 4칸 + 인접 꽃 2칸"],["황금 사슴","연결된 조용한 나무 6칸 + 인접 호수 2칸"],["황금 물새","연결된 깨끗한 호수 5칸 + 인접 꽃 3칸"]],restoration:"섬 복원",classic:"생태 도전",limit:"16~24턴 안에 목표를 달성하세요. 조기 종료 가능.",turns:"턴",demolish:"제거 · 1턴",removeTip:"1턴을 사용해 제거합니다. 서식지 변화를 미리 확인하세요.",findPressure:"방해 요소 찾기",removeHint:"방해되는 집을 선택했습니다.",atlas:"진화 도감",active:"섬의 진화",discovered:"발견함",unseen:"미발견",noEvolution:"아직 진화 없음",lost:"사라질 예정",gone:"사라짐",emerge:"등장 예정",appeared:"등장",guide:"서식지가 유지되어야 진화가 지속됩니다. 도감은 영구 보존됩니다. 연결된 영역마다 한 번."},
 es:{names:["Recuperación forestal","Recuperación del humedal"],descs:["Elimina las molestias y atrae ciervos dorados.","Restaura lagos limpios y atrae aves doradas."],evo:[["Bosque ancestral","6 árboles tranquilos conectados + 1 lago limpio adyacente"],["Humedal de lotos","4 lagos limpios conectados + 2 flores adyacentes"],["Ciervo dorado","6 árboles tranquilos conectados + 2 lagos limpios adyacentes"],["Ave acuática dorada","5 lagos limpios conectados + 3 flores adyacentes"]],restoration:"Restauración insular",classic:"Desafíos ecológicos",limit:"Cumple los objetivos en 16–24 turnos; puedes terminar antes.",turns:"turnos",demolish:"Retirar · 1 turno",removeTip:"Retira un objeto por 1 turno. Previsualiza la recuperación.",findPressure:"Buscar molestias",removeHint:"Casa seleccionada; confirma para retirarla.",atlas:"Colección de evolución",active:"Activas",discovered:"Descubierto",unseen:"Sin descubrir",noEvolution:"Aún sin evoluciones",lost:"Desaparecerá",gone:"Desapareció",emerge:"Aparecerá",appeared:"Apareció",guide:"La evolución depende del hábitat. Los descubrimientos se conservan. Una por región conectada."},
 fr:{names:["Restauration forestière","Restauration du marais"],descs:["Éliminez les perturbations pour attirer le cerf doré.","Restaurez les lacs pour attirer les oiseaux dorés."],evo:[["Forêt ancestrale","6 arbres tranquilles reliés + 1 lac propre adjacent"],["Marais aux lotus","4 lacs propres reliés + 2 fleurs adjacentes"],["Cerf doré","6 arbres tranquilles reliés + 2 lacs propres adjacents"],["Oiseau aquatique doré","5 lacs propres reliés + 3 fleurs adjacentes"]],restoration:"Restauration de l’île",classic:"Défis écologiques",limit:"Atteignez les objectifs en 16–24 tours; fin anticipée possible.",turns:"tours",demolish:"Retirer · 1 tour",removeTip:"Retirez un objet en 1 tour. Prévisualisez la restauration.",findPressure:"Trouver les nuisances",removeHint:"Maison sélectionnée; confirmez pour la retirer.",atlas:"Collection d’évolution",active:"Actives sur l’île",discovered:"Découvert",unseen:"À découvrir",noEvolution:"Aucune évolution",lost:"Va disparaître",gone:"Disparu",emerge:"Va apparaître",appeared:"Apparu",guide:"L’évolution dépend de l’habitat, la découverte est conservée. Une par zone connectée."}
};
const v8Text=()=>V8[save.lang]||V8.en;
function ecoText(){
 const base=save.lang==="zh"?ECO_ZH:EXTRA_ECO[save.lang]||ECO_EN,v=v8Text();
 return {...base,names:{...base.names,restoreForest:v.names[0],restoreWetland:v.names[1]},desc:{...base.desc,restoreForest:v.descs[0],restoreWetland:v.descs[1]},metrics:{...base.metrics,...Object.fromEntries(EVO_KEYS.map((k,i)=>[k,v.evo[i]]))},tips:{...base.tips,bulldoze:v.removeTip},limit:v.limit};
}
function discoveryGuide(){
 const u=v8Text(),ec=mode==="challenge"?curScore().eco:null;
 return '<h3>✦ '+u.atlas+' '+save.discoveries.length+'/4</h3><p>'+u.guide+'</p>'+EVO_KEYS.map((k,i)=>'<div class="discovery-row"><span class="discovery-icon">'+EVO_ICONS[k]+'</span><div><b>'+u.evo[i][0]+'</b><small>'+u.evo[i][1]+' · +'+[40,30,90,70][i]+' pt</small></div><span class="discovery-status">'+(ec?.metrics[k]?'● '+ec.metrics[k]:save.discoveries.includes(k)?'✓ '+u.discovered:u.unseen)+'</span></div>').join("");
}


const sig=n=>n>0?"+"+n:String(n);
function missionUnlocked(id){return id!=="spirit"||Object.keys(MISSIONS).some(k=>k!=="spirit"&&(save.missionRecords?.[k]?.stars||0)>=3);}
function missionTitle(id){return MISSIONS[id].icon+" "+ecoText().names[id]}
function renderMissionPicker(replaceExisting=false,category=null){
 const u=ecoText();
 $("missionTitle").textContent=u.pick;$("missionIntro").textContent=replaceExisting?u.abandon:u.limit;$("missionClose").textContent=t().close;
 const list=$("missionList");list.innerHTML="";
 for(const id of Object.keys(MISSIONS)){
  if(category!==null&&isRestoration(id)!==(category==="restore"))continue;
  if(id==="forest"||id==="restoreForest"){const h=document.createElement("h3");h.className="mission-section";h.textContent=id==="forest"?v8Text().classic:v8Text().restoration;list.appendChild(h);}
  const entry=document.createElement("button"),locked=!missionUnlocked(id),r=save.missionRecords?.[id];
  entry.className="mission-choice theme-"+id;entry.disabled=locked;
  entry.innerHTML='<span class="mission-icon">'+MISSIONS[id].icon+'</span><span class="mission-choice-copy"><strong>'+u.names[id]+' <span class="mission-turns">· '+missionLimit(id)+' '+v8Text().turns+'</span></strong><small>'+u.desc[id]+'</small><span class="mission-requirements">'+MISSIONS[id].goals.map(([key,n,op])=>u.metrics[key][0]+" "+(op==="max"?"≤":"")+n).join(" · ")+'</span><span class="mission-record">'+(locked?"🔒 "+u.locked:r?("★".repeat(r.stars)+"☆".repeat(3-r.stars)+" · "+t().best+" "+r.best):"☆☆☆")+'</span></span>';
  entry.onclick=()=>{if(locked)return;if(replaceExisting)clearChallenge();$("missionModal").classList.remove("show");startGame("challenge",id)};
  list.appendChild(entry);
 }
 $("missionModal").classList.add("show");
}
function ecoGoals(after=null){
 const panel=$("missionPanel");panel.hidden=mode!=="challenge";
 $("ecoToggle").hidden=mode!=="challenge";$("finishBtn").hidden=true;
 if(mode!=="challenge"){$("ecoLegend").hidden=true;return}
 const u=ecoText(),now=curScore().eco,progress=missionProgress(missionId,now),shown=after?missionProgress(missionId,after):progress,stars=missionStars(missionId,now);
 $("missionName").textContent=missionTitle(missionId);$("missionCount").textContent=u.target+" "+stars+"/3";
 $("goalGrid").innerHTML=progress.map((g,i)=>{
  const next=shown[i],diff=next.value-g.value,good=g.op==="max"?diff<0:diff>0,cls=next.done?" done":diff?(good?" improve":" regress"):"";
  return '<div class="goal'+cls+'"><span class="goal-label">'+u.metrics[g.key][0]+'</span><strong>'+g.value+(diff?' <span class="goal-change '+(good?"positive":"negative")+'">→ '+next.value+'</span>':"")+'<small> '+(g.op==="max"?"≤":"/")+' '+g.target+'</small></strong><span class="goal-track"><i style="width:'+(g.op==="max"?(g.done?100:0):Math.min(100,g.value/g.target*100))+'%;"></i></span><small class="goal-rule">'+u.metrics[g.key][1]+'</small></div>'
 }).join("");
 $("ecoSummary").innerHTML='<span>🟢 '+u.metrics.forest[0]+' '+now.metrics.forest+'</span><span>💧 '+u.metrics.water[0]+' '+now.metrics.water+'</span><span class="'+(now.metrics.pressure?"warn":"")+'">⚠ '+u.metrics.pressure[0]+' '+now.metrics.pressure+'</span>';
 const v=v8Text(),active=EVO_KEYS.filter(k=>now.metrics[k]>0);
 $("evolutionStatus").innerHTML='<span class="evolution-badges">'+(active.length?active.map(k=>'<span>'+EVO_ICONS[k]+' '+u.metrics[k][0]+' ×'+now.metrics[k]+'</span>').join(""):v.noEvolution)+'</span><button id="openAtlas" type="button">✦ '+v.atlas+' '+save.discoveries.length+'/4</button>';
 $("openAtlas").onclick=showGuide;
 $("finishBtn").hidden=over||stars<3;$("finishBtn").textContent=u.finish;
 $("ecoToggle").textContent=(ecoView?"● ":"○ ")+u.view;$("ecoToggle").setAttribute("aria-pressed",String(ecoView));
 $("ecoLegend").hidden=!ecoView;$("ecoLegend").textContent=u.legend;
}
function resetEcoFeedback(){
 const note=$("ecoNote");note.hidden=mode!=="challenge";
 if(mode==="challenge"){
  const type=selectedType(),u=ecoText();
  note.innerHTML=type?'<strong>'+ICON[type]+' '+t().types[type]+'</strong><small>'+u.tips[type]+'</small><small>'+u.inspect+'</small>':u.inspect;
 }else note.textContent="";
 if(mode==="challenge")ecoGoals();
}
function inspectEcoTile(x,y){
 const ec=curScore().eco,u=ecoText(),type=board[y][x],id=x+","+y;
 if(!type)return;
 inspectedTile=[x,y];preview=null;locatedTile=null;$("previewBar").classList.remove("show");ecoGoals();
 let status="";
 if(type==="tree"||type==="lake"){
  status=ec.pressure.has(id)?"⚠ "+u.pressureReason:"✓ "+u.quietReason;
  const reg=(type==="tree"?ec.forestRegions:ec.lakeRegions).find(r=>r.some(([a,b])=>a===x&&b===y));
  if(reg)status+=" · "+u.metrics[type==="tree"?"forest":"water"][0]+" "+reg.length;
 }else if(type==="house")status=ec.greenHomes.has(id)?"✓ "+u.houseGood:u.houseNeed;
 else if(type==="flower")status=(ec.pollinators.has(id)||ec.shoreFlowers.has(id))?"✓ "+u.flowerGood:u.flowerNeed;
 else if(type==="rock")status=ec.foxSites.has(id)?"✓ "+u.rockGood:u.rockNeed;
 const evol=EVO_KEYS.filter(k=>ec[k].has(id));
 if(evol.length)status+=" · ✦ "+evol.map(k=>u.metrics[k][0]).join(" · ");
 $("ecoNote").hidden=false;$("ecoNote").innerHTML="<strong>"+ICON[type]+" "+t().types[type]+"</strong><span>"+status+"</span><small>"+u.tips[type]+"</small>";
}
function renderEcoPreview(type,before,after,impact,committed=false){
 if(mode!=="challenge")return;
 const u=ecoText(),keys=Object.keys(impact.delta).filter(k=>impact.delta[k]!==0),visible=keys.map(k=>{
  const d=impact.delta[k],good=k==="pressure"?d<0:d>0;
  return '<span class="impact-chip '+(good?"positive":"negative")+'">'+u.metrics[k][0]+' '+sig(d)+'</span>';
 }).join("");
 const evoChange=EVO_KEYS.filter(k=>impact.delta[k]).map(k=>'<span class="impact-chip '+(impact.delta[k]>0?"positive":"negative")+'">'+(impact.delta[k]>0?(committed?v8Text().appeared:v8Text().emerge):(committed?v8Text().gone:v8Text().lost))+' '+u.metrics[k][0]+'</span>').join("");
 const animalChange=[...impact.gained.filter(k=>COMBOS.some(c=>c.id===k&&c.animal)).map(k=>'<span class="impact-chip positive">'+(committed?u.arrived:u.arrive)+' '+t().combo[k]+'</span>'),...impact.lost.filter(k=>COMBOS.some(c=>c.id===k&&c.animal)).map(k=>'<span class="impact-chip negative">'+(committed?u.left:u.leave)+' '+t().combo[k]+'</span>')].join("");
 $("ecoNote").hidden=false;$("ecoNote").innerHTML='<strong>'+(committed?u.committed:type==="bulldoze"?({zh:"拆除後",en:"After removal",ja:"撤去後",ko:"철거 후",es:"Después de retirar",fr:"Après le retrait"}[save.lang]||"After removal"):u.preview)+'</strong><div class="impact-chips">'+(visible+animalChange+evoChange||'<span>'+u.noChange+'</span>')+'</div><small>'+u.tips[type]+'</small>';
 ecoGoals(committed?null:after);
}
function missionResults(id,ec,score){
 const u=ecoText(),stars=missionStars(id,ec),beforeUnlocked=missionUnlocked("spirit"),prior=save.missionRecords[id]||{stars:0,best:0,runs:0};
 const firstClear=stars===3&&prior.stars<3;
 save.missionRecords[id]={stars:Math.max(stars,prior.stars),best:Math.max(score,prior.best),runs:prior.runs+1};
 const newlyUnlocked=!beforeUnlocked&&missionUnlocked("spirit");
 const goals=missionProgress(id,ec);
 return '<div class="result-heading"><h2>'+ (stars===3?u.clear:u.result)+'</h2><p>'+missionTitle(id)+'</p></div><div class="result-stars">'+"★".repeat(stars)+"☆".repeat(3-stars)+'</div><div class="result-score">'+score+' <small>'+t().score+'</small></div><div class="result-goals">'+goals.map(g=>'<div class="row"><span>'+(g.done?"✓ ":"○ ")+u.metrics[g.key][0]+'</span><b>'+g.value+(g.op==="max"?" ≤ ":"/")+g.target+'</b></div>').join("")+'</div>'+(firstClear?'<div class="reward">'+MISSIONS[id].icon+' '+u.earned+'</div>':"")+(newlyUnlocked?'<div class="reward">'+u.unlock+'</div>':"")+'<div class="result-actions"><button id="againBtn">'+u.newMission+'</button><button id="retryBtn" class="ghost">'+u.retry+'</button><button class="ghost" id="endHomeBtn">'+t().home+'</button></div>';
}
