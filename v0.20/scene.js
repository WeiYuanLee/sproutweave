"use strict";
/* Sproutweave v0.6. Original raster assets + cached Canvas 2D composition.
   The renderer never mutates the board or calculates scoring from scratch. */
const SCENE_W=760, SCENE_H=590;
const palettes=[
 {sea0:"#b0d8cb",sea1:"#419a93",sea2:"#267b7c",grass:["#a8be77","#88a66a","#c6ca8a"],sand:["#d9c395","#cfb686"],edge:"#7c9053",light:"#fff2c9",petal:"#efb5c1"},
 {sea0:"#d4e6bf",sea1:"#52a79d",sea2:"#267e7f",grass:["#88b56a","#6b9d60","#b1c783"],sand:["#dbc49a","#cdb990"],edge:"#658c50",light:"#fff0bf",petal:"#e7edaa"},
 {sea0:"#e7d8b1",sea1:"#7ca9a0",sea2:"#4d8583",grass:["#bca46a","#9d9259","#d4bf8c"],sand:["#e9c69d","#cfb185"],edge:"#945e42",light:"#ffe0a4",petal:"#d38a62"},
 {sea0:"#d5e5d7",sea1:"#89babd",sea2:"#5d8e9d",grass:["#dbe6d5","#c6d7ca","#f1f4e7"],sand:["#d2d8cb","#c0c9bd"],edge:"#98afa2",light:"#e8f6ec",petal:"#fffff0"}
];
const S=Object.create(null);
const assetNames=["tree","blossom","flower","house","rock","duck","deer","fox","lake","bulldoze"];
let assetEpoch=0;
for(const name of assetNames){const im=new Image();im.decoding="async";im.onload=()=>{assetEpoch++};im.src="assets/"+name+".webp";S[name]=im;}
const makeCanvas=()=>{const c=document.createElement("canvas");c.width=SCENE_W;c.height=SCENE_H;return c};
const baseCanvas=makeCanvas(),baseCtx=baseCanvas.getContext("2d",{alpha:false});
const menuCanvas=makeCanvas(),menuCtx=menuCanvas.getContext("2d",{alpha:false});
const worldCtx=document.getElementById("board").getContext("2d",{alpha:false});
const ecoCanvas=makeCanvas(),ecoCtx=ecoCanvas.getContext("2d",{alpha:true});let ecoOverlayKey="";
let sceneKey="",menuKey="",lastRAF=0,rafId=0,worldTime=0,frameCount=0,drawCost=0,quality="high",avgFrame=16.7,slowFrames=0;
let spawnFX=new Map(),expansionAt=-99999,creatures=[],wildRevision=-1,worldAmbient=[],lastDraw=0;
let pausedWorld=false,menuDrawAt=0;
let perfPanel=null,perfAt=0,perfFrames=0,perfLastCount=0;
if(typeof location!=="undefined"&&new URLSearchParams(location.search).get("debug")==="1"){
 perfPanel=document.createElement("div");perfPanel.id="performanceDiagnostic";
 perfPanel.setAttribute("aria-label","Performance diagnostics");
 perfPanel.style.cssText="position:fixed;bottom:8px;left:8px;z-index:30;pointer-events:none;padding:7px 10px;border-radius:10px;background:#153f35ee;color:#f4f8df;font:12px/1.5 monospace;box-shadow:0 2px 7px #0003";
 document.body.appendChild(perfPanel);
}
const reduceMotion=matchMedia("(prefers-reduced-motion: reduce)").matches;
const seed=(x,y)=>{const h=Math.sin(x*127.1+y*311.7)*43758.5453;return h-Math.floor(h)};
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const lerp=(a,b,p)=>a+(b-a)*p;
function iso(x,y,n){const tw=Math.min(115,684/n),th=tw*.59;return{cx:SCENE_W/2+(x-y)*tw/2,cy:113+(x+y)*th/2,tw,th}}
function path(c,pts){c.beginPath();pts.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath()}
function fillPoly(c,pts,fill,stroke,width=1){path(c,pts);c.fillStyle=fill;c.fill();if(stroke){c.strokeStyle=stroke;c.lineWidth=width;c.stroke()}}
function ellipse(c,x,y,rx,ry,fill){c.beginPath();c.ellipse(x,y,rx,ry,0,0,Math.PI*2);c.fillStyle=fill;c.fill()}
function diamondPath(c,x,y,w,h){path(c,[[x,y-h/2],[x+w/2,y],[x,y+h/2],[x-w/2,y]])}
function diamond(c,x,y,w,h,fill,stroke,width=1){diamondPath(c,x,y,w,h);if(fill){c.fillStyle=fill;c.fill()}if(stroke){c.strokeStyle=stroke;c.lineWidth=width;c.stroke()}}
function sparkle(c,x,y,s,fill,a=1){c.save();c.globalAlpha=a;c.fillStyle=fill;c.beginPath();c.moveTo(x,y-s);c.quadraticCurveTo(x+s*.24,y-s*.22,x+s,y);c.quadraticCurveTo(x+s*.22,y+s*.23,x,y+s);c.quadraticCurveTo(x-s*.22,y+s*.22,x-s,y);c.quadraticCurveTo(x-s*.22,y-s*.22,x,y-s);c.fill();c.restore()}
function drawBackground(c,p){
 const g=c.createLinearGradient(0,0,0,SCENE_H);g.addColorStop(0,p.sea0);g.addColorStop(.44,p.sea1);g.addColorStop(1,p.sea2);c.fillStyle=g;c.fillRect(0,0,SCENE_W,SCENE_H);
 const glow=c.createRadialGradient(145,85,12,145,85,460);glow.addColorStop(0,"#fff7d8bb");glow.addColorStop(1,"#fff7d800");c.fillStyle=glow;c.fillRect(0,0,760,590);
 // Broad patches of shallow water, wind traces and fine caustics: baked once.
 for(let i=0;i<480;i++){const x=seed(i,12)*760,y=seed(i,37)*590,w=12+seed(i,29)*44; c.strokeStyle=i%4===0?"#ffecc946":"#d8f3db22";c.lineWidth=.45+seed(i,6)*1.6;c.beginPath();c.moveTo(x-w/2,y);c.quadraticCurveTo(x,y-2,x+w/2,y+.4);c.stroke()}
 for(let i=0;i<7;i++){let x=seed(i,72)*760,y=26+seed(i,91)*92;ellipse(c,x,y,35+seed(i,15)*58,5+seed(i,67)*9,"#d9f0e51e")}
 // Distant tiny skerries give depth without busy scenery.
 for(const [x,y,s] of [[48,83,.58],[704,53,.42],[683,138,.72],[88,501,.45]]){
  ellipse(c,x,y+9,42*s,12*s,"#286c6d30");
  fillPoly(c,[[x-35*s,y],[x-15*s,y-18*s],[x+8*s,y-21*s],[x+35*s,y-6*s],[x+38*s,y+4*s],[x,y+15*s]],"#6d9782aa");
  fillPoly(c,[[x-35*s,y],[x-15*s,y-18*s],[x+8*s,y-21*s],[x+28*s,y-7*s],[x,y+5*s]],"#bac69b99");
 }
}
function grassBlade(c,x,y,s,col){c.strokeStyle=col;c.lineWidth=.9*s;c.lineCap="round";c.beginPath();c.moveTo(x,y+2*s);c.quadraticCurveTo(x-2*s,y-3*s,x-4*s,y-5*s);c.moveTo(x,y+2*s);c.quadraticCurveTo(x+1*s,y-5*s,x+3*s,y-7*s);c.stroke()}
// Geographical obstacles are baked into the already cached terrain canvas.
function drawLandTile(c,q,kind){
 const {cx,cy,tw,th}=q;
 if(kind==="~"){
  const g=c.createLinearGradient(cx,cy-th/2,cx,cy+th/2);g.addColorStop(0,"#b7e2cf");g.addColorStop(1,"#4c9fa7");
  diamond(c,cx,cy,tw,th,g,"#538c99",1.4);
  c.save();diamondPath(c,cx,cy,tw,th);c.clip();
  for(let i=0;i<3;i++){const yy=cy+(i-1)*th*.22;c.strokeStyle="#e0f5e0aa";c.lineWidth=2;c.beginPath();c.moveTo(cx-tw*.32,yy);c.quadraticCurveTo(cx-tw*.05,yy-5,cx+tw*.32,yy);c.stroke()}
  c.restore();
 }else{
  const g=c.createLinearGradient(cx,cy-th/2,cx,cy+th/2);g.addColorStop(0,"#a5ad9d");g.addColorStop(1,"#747e70");
  diamond(c,cx,cy,tw,th,g,"#66715f",1.4);
  ellipse(c,cx,cy+th*.09,tw*.38,th*.28,"#4e5e4960");
  // Existing original rock sprite forms a low ridge; cached together with ground.
  sprite(c,"rock",cx,cy+th*.16,tw*.86,tw*.68,1);
 }
}
function terrain(c,b,n,ss,stage,hero=false,eco=null,land=null){
 const p=palettes[ss];drawBackground(c,p);
 const T=iso(0,0,n),R=iso(n-1,0,n),B=iso(n-1,n-1,n),L=iso(0,n-1,n);
 const points=[[T.cx,T.cy-T.th/2],[R.cx+R.tw/2,R.cy],[B.cx,B.cy+B.th/2],[L.cx-L.tw/2,L.cy]];
 const center=[380,(points[0][1]+points[2][1])/2];const expand=(scale,dy)=>points.map(([x,y])=>[center[0]+(x-center[0])*scale,center[1]+(y-center[1])*scale+dy]);
 // Soft contact shadow and coastal shallows.
 const shaped=land?.some(r=>r.includes("o"));const depth=33;
 if(!shaped){
 for(let k=0;k<6;k++)fillPoly(c,expand(1.15-k*.017,30+k*2),["#2c89832a","#2b99922e","#99d1ba2e","#c0dfb36a","#e2dfb689","#e7d5a7b0"][k]);
 for(const [a,z,left] of [[points[2],points[3],true],[points[1],points[2],false]]){
  const gr=c.createLinearGradient(0,Math.min(a[1],z[1]),0,Math.max(a[1],z[1])+depth);
  gr.addColorStop(0,left?"#ac9a71":"#8b7956");gr.addColorStop(.7,left?"#8f7651":"#685c45");gr.addColorStop(1,"#837b5b");
  fillPoly(c,[a,z,[z[0],z[1]+depth],[a[0],a[1]+depth]],gr);
  c.save();path(c,[a,z,[z[0],z[1]+depth],[a[0],a[1]+depth]]);c.clip();
  for(let i=0;i<25;i++){const u=i/24,x=lerp(a[0],z[0],u),y=lerp(a[1],z[1],u);c.strokeStyle=i%3===0?"#d7c49b70":"#514d3740";c.lineWidth=1.5+seed(i,42)*3;c.beginPath();c.moveTo(x,y+5);c.lineTo(x+(seed(i,7)-.5)*14,y+depth);c.stroke()}
  for(let i=0;i<5;i++){c.strokeStyle=i%2?"#d8c09450":"#564e3738";c.lineWidth=3;c.beginPath();c.moveTo(a[0],a[1]+i*7+4);c.lineTo(z[0],z[1]+i*7+4);c.stroke()}
  c.restore();
 }
 // Warm natural coastline lip.
 fillPoly(c,expand(1.014,2),"#d6c69b");
 }
 for(let sum=0;sum<2*n-1;sum++)for(let x=0;x<n;x++){
  const y=sum-x;if(y<0||y>=n)continue;
  const q=iso(x,y,n),{cx,cy,tw,th}=q,type=b[y][x];
  const kind=land?.[y]?.[x];if(kind==="o")continue;
  if(shaped){const edges=[[x,y+1,[cx-tw/2,cy],[cx,cy+th/2],"#a08b60"],[x+1,y,[cx,cy+th/2],[cx+tw/2,cy],"#82734f"]];for(const [nx,ny,a,z,color] of edges){if(nx>=n||ny>=n||land[ny]?.[nx]==="o"){fillPoly(c,[a,z,[z[0],z[1]+depth],[a[0],a[1]+depth]],color);for(let j=1;j<=3;j++){c.strokeStyle="#d1c29a70";c.lineWidth=1;c.beginPath();c.moveTo(a[0],a[1]+j*8);c.lineTo(z[0],z[1]+j*8);c.stroke()}}}}
  if(kind==="#"||kind==="~"){drawLandTile(c,q,kind);continue}
  const nearby=neighbors(x,y,n).filter(([u,v])=>b[v][u]&&b[v][u]!=="rock"&&b[v][u]!=="house").length;
  const living=type||nearby>0||stage>0||hero;
  const base=living?p.grass[(x+y+Math.floor(seed(x+3,y+2)*3))%p.grass.length]:p.sand[(x+y)%2];
  const g=c.createLinearGradient(cx-tw/2,cy-th/2,cx+tw/2,cy+th/2);
  g.addColorStop(0,base);g.addColorStop(1,living?p.grass[seed(x,y)>.4?0:1]:p.sand[1]);
  diamond(c,cx,cy,tw+.6,th+.6,g);
  c.save();diamondPath(c,cx,cy,tw,th);c.clip();
  // Dappled meadow texture, stable per tile.
  for(let i=0;i<23;i++){const dx=(seed(i+x*31,y*5+22)-.5)*tw,dy=(seed(x*13+i,y*19)-.5)*th;
   ellipse(c,cx+dx,cy+dy,1+seed(i,x)*5,.5+seed(i,y)*2.8,i%3===0?"#f8efc42b":living?"#315d2721":"#a9936730");
  }
  if(type!=="lake"){for(let i=0;i<6;i++){const gx=cx+(seed(i+x*13,y+9)-.5)*tw*.78,gy=cy+(seed(x+9,i+y*17)-.5)*th*.8;grassBlade(c,gx,gy,tw/112,living?"#50754277":"#8c895554")}}
  c.restore();
  // Readable but deliberately understated tile seams.
  diamond(c,cx,cy,tw-.9,th-.9,null,living?"#42633a52":"#9a8d6275",1.25);
  c.strokeStyle="#fff8d350";c.lineWidth=1.3;c.beginPath();c.moveTo(cx-tw/2+1,cy);c.lineTo(cx,cy-th/2+1);c.lineTo(cx+tw/2-1,cy);c.stroke();
  if(eco?.flooded.has(x+","+y)){
   diamond(c,cx,cy,tw*.94,th*.92,"#5babb6b9","#9ed9db",1.5);
   for(let j=0;j<3;j++){c.strokeStyle="#e1f2df95";c.lineWidth=1.5;c.beginPath();c.moveTo(cx-tw*.23,cy+(j-1)*th*.2);c.quadraticCurveTo(cx,cy+(j-1)*th*.2-3,cx+tw*.23,cy+(j-1)*th*.2);c.stroke()}
  }
  if(type==="lake"){
   const wide=tw*.93,high=th*.91;
   if(eco?.dry.has(x+","+y)){
    diamond(c,cx,cy,wide,high,"#8a9361");
    diamond(c,cx,cy,wide*.91,high*.87,"#d9c395","#b7a16c",1.4);
    diamond(c,cx,cy+1,wide*.70,high*.66,"#ba9c6d");
    c.save();diamondPath(c,cx,cy,wide*.82,high*.76);c.clip();
    c.strokeStyle="#806b48aa";c.lineWidth=1.35;c.beginPath();
    for(const seg of [[[-.35,-.13],[-.12,-.03],[.02,-.27]],[[.02,-.27],[.1,-.08],[.32,.01]],[[.1,-.08],[-.03,.09],[-.17,.29]],[[-.03,.09],[.18,.27]],[[.32,.01],[.34,.27]]]){
     seg.forEach(([a,b],i)=>i?c.lineTo(cx+a*tw,cy+b*th):c.moveTo(cx+a*tw,cy+b*th))
    }c.stroke();c.restore();continue;
   }
   diamond(c,cx,cy,wide,high,"#608957");
   diamond(c,cx,cy+1,wide*.88,high*.84,eco?.pressure.has(x+","+y)?"#d7b576":"#b8c78a");
   const disturbed=eco?.pressure.has(x+","+y);
   const wg=c.createLinearGradient(cx,cy-th/2,cx,cy+th/2);wg.addColorStop(0,disturbed?"#b7b792":"#86c9b7");wg.addColorStop(.48,disturbed?"#8a9a76":"#439f99");wg.addColorStop(1,disturbed?"#637b68":"#227e85");
   diamond(c,cx,cy,wide*.8,high*.75,wg);
   for(const [u,v] of neighbors(x,y,n))if(b[v][u]==="lake"&&!eco?.dry.has(u+","+v)){
    const nq=iso(u,v,n),mx=(cx+nq.cx)/2,my=(cy+nq.cy)/2;
    fillPoly(c,[[cx-6,cy-4],[mx-7,my-5],[mx+7,my+3],[cx+6,cy+4]],disturbed||eco?.pressure.has(u+","+v)?"#8b9d7d":"#459e98");
   }
   const r=tw/115;for(let i=0;i<4;i++){let px=cx+(seed(i,x+61)-.5)*tw*.64,py=cy+(seed(i,y+21)-.5)*th*.54;ellipse(c,px,py,5*r,2.8*r,"#74ad62");if(i===0)ellipse(c,px-1,py-2,2*r,1.8*r,"#fff5ce")}
   for(let i=0;i<3;i++)grassBlade(c,cx-tw*.32+i*4,cy-2-i*3,r*1.5,"#326c45");
  }
 }
 if(eco){for(const id of eco.lotus){const [x,y]=id.split(",").map(Number);drawLotus(c,iso(x,y,n))}
  if(eco.matured)for(const id of eco.matured.water){if(!eco.lotus.has(id)){const [x,y]=id.split(",").map(Number);drawLotus(c,iso(x,y,n))}}
 }
 // Shoreline white water accents.
 if(!shaped){const coast=expand(1.07,depth+4);c.strokeStyle="#d4eee0b0";c.lineWidth=2.5;c.beginPath();c.moveTo(...coast[3]);c.quadraticCurveTo(coast[2][0]-90,coast[2][1]-36,coast[2][0],coast[2][1]);c.quadraticCurveTo(coast[2][0]+90,coast[2][1]-36,coast[1][0],coast[1][1]);c.stroke();}
}
// Hit regions follow the same painter order and sprite geometry as the artwork.
let worldHits=[],recordTile=null;
const alphaMasks=new WeakMap();
function spriteMask(im){
 if(alphaMasks.has(im))return alphaMasks.get(im);
 let mask=null;
 try{const cv=document.createElement("canvas");cv.width=cv.height=64;const c=cv.getContext("2d",{willReadFrequently:true});c.drawImage(im,0,0,64,64);mask=c.getImageData(0,0,64,64).data}catch(e){}
 alphaMasks.set(im,mask);return mask;
}
function addWorldHit(x,y,w,h,im=null,angle=0,center=false){
 if(recordTile)worldHits.push({tile:recordTile,x,y,w,h,im,angle,center});
}
function hitWorldTile(px,py){
 // The empty-tile locator's visible marker always takes precedence.
 if(locatedTile){const q=iso(...locatedTile,N);if(Math.abs(px-q.cx)/(q.tw*.44)+Math.abs(py-q.cy)/(q.th*.44)<=1)return locatedTile}
 if(mode==="challenge"&&selectedType()!=="bulldoze"){
  const empty=emptyTiles();if(empty.length<=8)for(const tile of empty){const q=iso(...tile,N);if(Math.hypot(px-q.cx,py-q.cy)<=11)return tile}
 }
 // Re-tapping an active preview's highlighted centre must confirm it.
 if(preview){const q=iso(preview.x,preview.y,N);if(Math.hypot(px-q.cx,py-q.cy)<=12)return [preview.x,preview.y]}
 for(let i=worldHits.length-1;i>=0;i--){
  const r=worldHits[i];const dx=px-r.x,dy=py-r.y,co=Math.cos(r.angle),si=Math.sin(r.angle);
  const u=(dx*co+dy*si)/r.w+.5,v=(-dx*si+dy*co)/r.h+(r.center?.5:1);
  if(u<0||u>=1||v<0||v>=1)continue;
  const mask=r.im?spriteMask(r.im):null;
  if(mask&&mask[(Math.floor(v*64)*64+Math.floor(u*64))*4+3]<80)continue;
  if(!mask&&r.center&&Math.pow((u-.5)*2,2)+Math.pow((v-.5)*2,2)>1)continue;
  return r.tile;
 }
 return null;
}
function lakeCovered(b,n,x,y){
 // Foreground neighbours have a higher painter depth and can cover this lake.
 for(let dy=-1;dy<=2;dy++)for(let dx=-1;dx<=2;dx++){
  if(dx+dy<=0||Math.abs(dx-dy)>1||Math.abs(dx)+Math.abs(dy)>3)continue;
  if(["tree","house","rock","lookout","orchard"].includes(b[y+dy]?.[x+dx]))return true;
 }
 return false;
}
function drawLakeMarkers(c,b,n,ec,record=false){
 for(let y=0;y<n;y++)for(let x=0;x<n;x++){
  if(b[y][x]!=="lake"||ec?.dry.has(x+","+y)||!lakeCovered(b,n,x,y))continue;
  const q=iso(x,y,n),r=q.tw*.14,h=q.tw*.095;
  c.save();ellipse(c,q.cx,q.cy,r+2,h+2,"#123e47");ellipse(c,q.cx,q.cy,r,h,"#c9f6ed");ellipse(c,q.cx,q.cy,r-2,h-2,"#348caa");
  c.strokeStyle="#d8fcf5";c.lineWidth=1.5;c.beginPath();c.moveTo(q.cx-r*.55,q.cy);c.quadraticCurveTo(q.cx,q.cy-h*.55,q.cx+r*.55,q.cy);c.stroke();c.restore();
  if(record){recordTile=[x,y];addWorldHit(q.cx,q.cy,(r+2)*2,(h+2)*2,null,0,true);recordTile=null}
 }
}
function sourceSprite(type,ss){return S[type==="tree"&&ss===0?"blossom":type]}
function sprite(c,type,x,y,w,h,ss,alpha=1,flip=1,angle=0){
 const im=sourceSprite(type,ss);
 c.save();c.globalAlpha=alpha;c.translate(x,y);c.scale(flip,1);if(angle)c.rotate(angle);
 if(im&&im.complete&&im.naturalWidth){const a=im.naturalWidth/im.naturalHeight;let ww=w,hh=ww/a;if(hh>h){hh=h;ww=hh*a}c.drawImage(im,-ww/2,-hh,ww,hh);addWorldHit(x,y,ww,hh,im,angle)}
 else if(type==="tree"){const g=c.createLinearGradient(-w/2,-h,w/2,0);g.addColorStop(0,"#b8cf78");g.addColorStop(1,"#437c49");c.fillStyle="#826344";c.fillRect(-w*.07,-h*.60,w*.14,h*.60);ellipse(c,0,-h*.62,w*.43,h*.34,g)}
 else if(type==="house"){fillPoly(c,[[-w*.42,0],[-w*.42,-h*.55],[w*.42,-h*.55],[w*.42,0]],"#e5c99a");fillPoly(c,[[-w*.48,-h*.53],[0,-h],[w*.48,-h*.53]],"#bc7851")}
 else ellipse(c,0,-h*.22,w*.42,h*.22,type==="rock"?"#969f82":type==="flower"?"#f8be92":"#f7eed5");
 if(!im||!im.complete||!im.naturalWidth)addWorldHit(x,y,w,h,null,angle);
 c.restore()
}
function drawObject(c,type,q,ss,age,ghost=false,phase=0,pop=1,evolved=false){
 const {cx,cy,tw,th}=q;
 if(type==="lake"){if(ghost){c.save();c.globalAlpha=.7;diamond(c,cx,cy,tw*.85,th*.84,"#469e9b","#c8f0c6");c.restore()}return}
 if(!type||type==="bulldoze")return;
 if(SPECIAL_TYPES.includes(type)){c.save();c.globalAlpha=ghost?.64:1;c.translate(cx,cy+th*.09);c.scale(tw/100*pop,tw/100*pop);drawSpecialObject(c,type);c.restore();addWorldHit(cx,cy+th*.09,tw*.75,tw*.65);return;}
 const scale=type==="tree"?clamp(.64+age*.12,.70,1)*(evolved?1.13:1):1;
 const size={tree:[.92,1.04],flower:[.67,.48],house:[.78,.86],rock:[.72,.61]}[type]||[.65,.65];
 if(!ghost)ellipse(c,cx+tw*.05,cy+th*.11,tw*.31*scale,th*.19*scale,"#24452b39");
 const sway=(type==="tree"||RELEASE>=18&&type==="flower")&&!reduceMotion?Math.sin(phase*.0009+cx*.019)*(type==="tree"?.012:.021):0;
 const ay=cy+th*.16-(1-pop)*16;
 if(evolved){ellipse(c,cx,cy+th*.08,tw*.38,th*.24,"#d5bd6138");c.strokeStyle="#f6dc9c";c.lineWidth=1.35;c.beginPath();c.ellipse(cx,cy+th*.08,tw*.36,th*.21,0,0,Math.PI*2);c.stroke()}
 sprite(c,type,cx,ay,tw*size[0]*scale*pop,tw*size[1]*scale*pop,ss,ghost?.64:1,1,sway);
 if(evolved){sparkle(c,cx-tw*.26,ay-tw*.65,tw*.045,"#fff0a2",.85);sparkle(c,cx+tw*.32,ay-tw*.51,tw*.033,"#fff1b0",.75)}

}
function markPlaced(x,y,type){spawnFX.set(x+","+y,{at:worldTime,type});if(spawnFX.size>16)spawnFX.delete(spawnFX.keys().next().value)}
function markExpansion(){expansionAt=worldTime;sceneKey="";wildRevision=-1}
function resetScene(){worldHits=[];recordTile=null;sceneKey="";wildRevision=-1;creatures=[];spawnFX.clear();worldAmbient=[];worldTime=0;expansionAt=-99999;menuDrawAt=0; if(typeof bannerQueue!=="undefined"){clearTimeout(bannerTimer);bannerQueue=[];bannerBusy=false;document.getElementById("banner").classList.remove("show")}}
function regions(b,n,type){const seen=new Set(),out=[];for(let y=0;y<n;y++)for(let x=0;x<n;x++){const k=x+","+y;if(b[y][x]!==type||seen.has(k))continue;let region=[],q=[[x,y]];seen.add(k);while(q.length){let [a,d]=q.pop();region.push([a,d]);for(const [u,v] of neighbors(a,d,n)){const k=u+","+v;if(b[v][u]===type&&!seen.has(k)){seen.add(k);q.push([u,v])}}}out.push(region)}return out}
function rebuildCreatures(){
 const prior=new Map(creatures.map(c=>[c.key,c]));const next=[],state=curScore(),has=state.has,ec=state.eco;
 function add(id,loc,allowed,idx,route=null){
  if(next.length>=14||!allowed.length)return;const k=id+":"+loc.join(",")+":"+idx;let c=prior.get(k);
  if(c){c.allowed=allowed;if(route&&JSON.stringify(c.route)!==JSON.stringify(route)){c.x=loc[0];c.y=loc[1];c.target=null;c.routeDir=1}c.route=route; if(!allowed.some(([x,y])=>x===Math.round(c.x)&&y===Math.round(c.y))){c.x=loc[0];c.y=loc[1];c.target=null}if(c.target&&!allowed.some(([x,y])=>x===c.target[0]&&y===c.target[1]))c.target=null;next.push(c);return}
  next.push({id,key:k,x:loc[0],y:loc[1],allowed,route,routeDir:1,target:null,dir:1,wait:worldTime+(route?350:300+idx*400),phase:seed(loc[0],loc[1]+idx)*6.28,spawn:worldTime});
 }
 const trees=(ec?ec.forestRegions:regions(board,N,"tree")).filter(r=>r.length>=3),lakes=ec?ec.lakeRegions:regions(board,N,"lake"),flowers=regions(board,N,"flower");
 const id=(x,y)=>x+","+y;
 // Prioritize a deer following each completed migration route; the existing
 // capped animal system animates it one adjacent tile at a time.
 const migrated=new Set();
 if(ec)ec.routes.forEach((r,i)=>{
  if(!r.migration)return;
  const path=r.path.map(k=>k.split(",").map(Number)),region=trees.find(group=>group.some(([x,y])=>id(x,y)===r.source));
  if(!region)return;
  const rare=region.some(([x,y])=>ec.rareDeer.has(id(x,y)))&&!migrated.has(region);
  const count=next.length;add(rare?"goldDeer":"deer",path[0],path,200+i,path);
  if(next.length>count)migrated.add(region);
 });
 // Rare variants replace a normal animal in the qualifying region; insert first
 // so a dense island cannot hide a discovery behind the creature cap.
 if(ec){for(const r of trees){const a=r.find(([x,y])=>ec.rareDeer.has(id(x,y)));if(a&&!migrated.has(r)){const front=[...r].sort((p,q)=>(q[0]+q[1])-(p[0]+p[1]));add("goldDeer",front[0],front.slice(0,Math.max(2,Math.ceil(r.length/2))),0)}}
  for(const r of lakes){const a=r.find(([x,y])=>ec.rareDuck.has(id(x,y)));if(a)add("goldDuck",a,r,0)}}
 // Young animals reuse the original sprites at a smaller scale, prioritised
 // within the same 14-animal budget. Their eligibility is not frame-driven.
 if(ec){
  for(const spot of ec.ducklings){const loc=spot.split(",").map(Number),region=lakes.find(r=>r.some(([x,y])=>id(x,y)===spot));if(region)add("duckling",loc,region,300+Number(loc[0])+Number(loc[1])*N)}
  for(const spot of ec.fawns){const lake=spot.split(",").map(Number),region=trees.find(r=>r.some(([x,y])=>Math.abs(x-lake[0])+Math.abs(y-lake[1])===1));if(region){const loc=region.find(([x,y])=>Math.abs(x-lake[0])+Math.abs(y-lake[1])===1);add("fawn",loc,region,400+lake[0]+lake[1]*N)}}
 }
 if(has.duck)lakes.forEach((r,i)=>{const spot=r.find(([x,y])=>ec?ec.duckSites.has(id(x,y)):neighbors(x,y,N).some(([a,b])=>["tree","flower"].includes(board[b][a])));if(spot){if(!ec||!r.some(([x,y])=>ec.rareDuck.has(id(x,y))))add("duck",spot,r,i);if(r.length>=3)add("duck",r[r.length-1],r,i+100)}});
 if(has.deer)trees.forEach((r,i)=>{const spot=r.find(([x,y])=>neighbors(x,y,N).some(([a,b])=>ec?ec.deerSites.has(id(a,b)):board[b][a]==="lake"));if(spot&&!migrated.has(r)&&(!ec||!r.some(([x,y])=>ec.rareDeer.has(id(x,y)))))add("deer",spot,r,i)});
 if(has.fox)trees.forEach((r,i)=>{const spot=r.find(([x,y])=>neighbors(x,y,N).some(([a,b])=>board[b][a]==="rock"));if(spot){let allowed=r.concat(neighbors(spot[0],spot[1],N).filter(([a,b])=>board[b][a]==="rock"));add("fox",spot,allowed,i)}});
 if(has.butterfly)flowers.forEach((r,i)=>{const allowed=ec?r.filter(([x,y])=>ec.pollinators.has(id(x,y))):r;
 const spot=allowed.find(([x,y])=>ec?ec.pollinators.has(id(x,y)):neighbors(x,y,N).some(([a,b])=>board[b][a]==="tree"));if(spot)add("butterfly",spot,allowed,i)});
 if(has.spirit&&flowers.length){const allowed=ec?[...ec.pollinators].map(k=>k.split(",").map(Number)):flowers[0];if(allowed.length)add("spirit",allowed[0],allowed,0)};
 creatures=next;wildRevision=boardRevision;
 worldAmbient=[];for(let y=0;y<N;y++)for(let x=0;x<N;x++)if(board[y][x]==="house"||board[y][x]==="lake"&&!ec?.dry.has(id(x,y)))worldAmbient.push({x,y,type:board[y][x],seed:seed(x,y)})
}
function updateCreature(c,dt){
 if(reduceMotion)return;
 if(c.target){
  let dx=c.target[0]-c.x,dy=c.target[1]-c.y,dist=Math.hypot(dx,dy),speed={duck:.46,duckling:.52,goldDuck:.46,deer:.85,fawn:.92,goldDeer:.75,fox:1.02,butterfly:1.14,spirit:.7}[c.id]*dt/1000;
  if(dist<=speed){c.x=c.target[0];c.y=c.target[1];c.target=null;c.wait=worldTime+900+Math.random()*1800}
  else{c.x+=dx/dist*speed;c.y+=dy/dist*speed;c.dir=dx-dy>=0?1:-1}
 }else if(worldTime>=c.wait){const ax=Math.round(c.x),ay=Math.round(c.y);
  if(c.route?.length>1){
   const i=c.route.findIndex(([x,y])=>x===ax&&y===ay);
   if(i<0){c.x=c.route[0][0];c.y=c.route[0][1];c.routeDir=1;return}
   if(i===0)c.routeDir=1;else if(i===c.route.length-1)c.routeDir=-1;
   c.target=c.route[i+c.routeDir];return;
  }
  const around=c.allowed.filter(([x,y])=>Math.abs(x-ax)+Math.abs(y-ay)===1);
  c.target=around.length?around[Math.floor(Math.random()*around.length)]:null;c.wait=worldTime+1300+Math.random()*1600}
}
function drawCreature(c,a,n,ss,clock){
 const q=iso(a.x,a.y,n),{cy,tw,th}=q,ph=clock*.004+a.phase,baby=a.id==="duckling"||a.id==="fawn",cx=q.cx+(a.id==="goldDeer"?tw*.22:baby?tw*.23:0);
 const alpha=clamp((clock-a.spawn)/600,0,1);
 const rare=a.id==="goldDeer"||a.id==="goldDuck",visual=a.id==="goldDeer"||a.id==="fawn"?"deer":a.id==="goldDuck"||a.id==="duckling"?"duck":a.id;
 const lift=a.id==="butterfly"?tw*.35+Math.sin(ph)*4:a.id==="spirit"?tw*.42+Math.sin(ph*.7)*4:0;
 let y=cy+(a.id==="fawn"?th*.29:th*.13)-lift-(a.target&&visual!=="duck"?Math.abs(Math.sin(ph*2))*2:Math.sin(ph)*1.3);
 if(a.id==="butterfly"){
  const f=tw*.1,flap=Math.max(.26,Math.abs(Math.cos(ph*2.5)));c.save();c.translate(cx,y);c.globalAlpha=alpha;
  ellipse(c,-f*.55*flap,-f*.2,f*.64*flap,f*.64,"#f0b995");ellipse(c,f*.55*flap,-f*.2,f*.64*flap,f*.64,"#f7d5a2");ellipse(c,0,0,f*.13,f*.7,"#574944");c.restore();return;
 }
 if(a.id==="spirit"){ellipse(c,cx,y,tw*.17,tw*.14,"#fff6a333");sparkle(c,cx,y,tw*.105,"#fffbe2",alpha);return}
 if(visual==="duck"){c.strokeStyle="#dff6db8b";c.lineWidth=1.4; c.beginPath();c.ellipse(cx,cy+2,tw*.18+Math.sin(ph)*3,tw*.071,0,0,6.283);c.stroke()}
 else ellipse(c,cx,cy+th*.13,tw*.13,tw*.038,"#2a403f36");
 const sz=(visual==="duck"?.38:visual==="deer"?.51:.48)*(baby?.62:1);
 if(rare){ellipse(c,cx,cy+th*.1,tw*.22,th*.14,"#f9cf654d");c.strokeStyle="#ffe6a2";c.lineWidth=1.6;c.beginPath();c.ellipse(cx,cy+th*.1,tw*.18,th*.09,0,0,6.283);c.stroke()}
 sprite(c,visual,cx,y,tw*sz*(rare?1.16:1),tw*(sz+(baby?.068:.11))*(rare?1.16:1),ss,alpha,a.dir,a.target?Math.sin(ph*2)*.025:0);
 if(rare){const yy=y-tw*(sz+.12)-3;sparkle(c,cx,yy,5,"#fff1a6",alpha);sparkle(c,cx+tw*.13,yy+5,2.7,"#fff0a5",alpha*.8)}

}
const demo=[
 ["tree","tree","flower","lake","lake","tree"],
 ["flower","tree","lake","lake","flower","tree"],
 ["house","flower","lake","tree","flower","rock"],
 ["flower","tree","tree","house","tree","flower"],
 ["tree","rock","flower","flower","house","tree"],
 ["flower","tree","house","lake","flower","rock"]
];
const demoWild=[{id:"deer",x:1.2,y:1.15,dir:1,phase:1,spawn:-10000},{id:"duck",x:3,y:.7,dir:-1,phase:2,spawn:-10000},{id:"fox",x:1.7,y:4,dir:1,phase:3,spawn:-10000},{id:"butterfly",x:4.1,y:4.8,dir:1,phase:4,spawn:-10000}];
function drawPreviewIsland(){
 const canvas=document.getElementById("preview"),ctx=canvas.getContext("2d",{alpha:false});
 const k="summer:"+assetEpoch;
 if(menuKey!==k){terrain(menuCtx,demo,6,1,3,true);menuKey=k}
 ctx.drawImage(menuCanvas,0,0);drawOceanGlints(ctx,worldTime,6);
 const drawList=[];
 for(let y=0;y<6;y++)for(let x=0;x<6;x++)if(demo[y][x]!=="lake")drawList.push({order:x+y,type:demo[y][x],q:iso(x,y,6),age:3});
 for(const a of demoWild)drawList.push({order:a.x+a.y+.14,animal:a});
 drawList.sort((a,b)=>a.order-b.order);
 for(const o of drawList)if(o.animal)drawCreature(ctx,o.animal,6,1,worldTime);else drawObject(ctx,o.type,o.q,1,o.age,false,worldTime);
 drawBreeze(ctx,worldTime,1,8);
}
function drawOceanGlints(c,clock,n){
 if(reduceMotion)return;
 const q=iso(0,0,n),mid=iso(n-1,n-1,n),halfW=n*q.tw/2,halfH=n*q.th/2;
 const cy=(q.cy+mid.cy)/2;
 for(let i=0;i<(quality==="high"?12:5);i++){
  let x=(seed(i,285)*760+clock*.009)%760,y=seed(i,171)*SCENE_H;
  if(Math.abs(x-380)/halfW+Math.abs(y-cy-16)/(halfH+32)<1.13)continue;
  const a=.10+.07*Math.sin(clock*.002+i),len=9+seed(i,53)*18;
  c.strokeStyle="rgba(225,245,217,"+a+")";c.lineWidth=1.5;c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+len*.5,y-2,x+len,y);c.stroke();
 }
}
function drawBreeze(c,clock,ss,count){
 if(reduceMotion)return;
 const p=palettes[ss]; for(let i=0;i<count;i++){
 const x=(seed(i,7)*760+clock*(.014+.008*seed(i,19)))%(780)-10;
 const y=(seed(i,13)*590+clock*(.012+.009*seed(i,27)))%(610)-10;
 c.save();c.translate(x,y);c.rotate(Math.sin(clock*.0015+i)*1.2+i);
 c.globalAlpha=.28+.25*seed(i,12);ellipse(c,0,0,2.5+seed(i,11)*2,1.7,p.petal);c.restore();
 }
}
function drawWater(c,clock){
 const limit=quality==="high"?worldAmbient.length:Math.min(worldAmbient.length,10);
 for(let i=0;i<limit;i++){const a=worldAmbient[i],q=iso(a.x,a.y,N),z=worldTime*.001+a.seed*6;
  if(a.type==="lake"){c.strokeStyle="#d5f6df88";c.lineWidth=1.4;c.beginPath();c.ellipse(q.cx+Math.sin(z)*q.tw*.13,q.cy+Math.cos(z)*q.th*.15,q.tw*.11+Math.sin(z*1.3)*3,q.th*.045,0,0,6.283);c.stroke()}
  else if(!reduceMotion){for(let j=0;j<2;j++){const f=(clock*.0003+j*.5+a.seed)%1;ellipse(c,q.cx+q.tw*.18+f*10,q.cy-q.tw*.63-f*24,2+f*4,2+f*4,"rgba(251,246,218,"+(.20*(1-f))+")")}}
 }
}
function drawFx(c,now){
 ripples=ripples.filter(r=>now-r.t0<1250).slice(-22);
 for(const r of ripples){const p=(now-r.t0-r.delay)/580;if(p<0||p>1)continue;const q=iso(r.x,r.y,N);diamond(c,q.cx,q.cy,q.tw*(.35+p*.65),q.th*(.35+p*.65),null,"rgba(255,224,150,"+(.85*(1-p))+")",2.5)}
 bursts=bursts.filter(b=>now-b.t0<1100).slice(-15);
 if(!reduceMotion)for(const b of bursts){const p=(now-b.t0-b.delay)/600;if(p<0||p>1)continue;for(let i=0;i<(quality==="high"?6:3);i++){const a=i*Math.PI/3+b.seed; const x=b.x+Math.cos(a)*p*36,y=b.y+Math.sin(a)*p*15-p*32;sparkle(c,x,y,3.4*(1-p)+.6,b.col,1-p)}}
 floaters=floaters.filter(f=>now-f.t0<1300).slice(-8);for(const f of floaters){const p=(now-f.t0)/1300;c.save();c.globalAlpha=Math.min(1,(1-p)*2.2);c.font="800 25px system-ui";c.textAlign="center";c.lineWidth=5;c.strokeStyle="#254c37";c.strokeText(f.text,f.x,f.y-32*p);c.fillStyle="#fff2ba";c.fillText(f.text,f.x,f.y-32*p);c.restore()}
 if(eventFx){const p=(now-eventFx.t0)/2200;if(p>=1)eventFx=null;else if(p>=0&&!reduceMotion){for(let i=0;i<8;i++){const x=(seed(i,11)*760+p*90)%760,y=seed(i,99)*200+p*80;sparkle(c,x,y,3+seed(i,71)*6,"#fff3b0",Math.sin(p*Math.PI)*.75)}}}
}
// Top-most markers deliberately render above trees, roofs and animals.
function drawTileFinder(c){
 if(mode!=="challenge"||over)return;
 const removing=selectedType()==="bulldoze",tiles=removing?[]:emptyTiles();
 const marked=locatedTile&&removing?[locatedTile]:tiles.length<=8?tiles:locatedTile?[locatedTile]:[];
 c.save();c.lineJoin="round";
 for(const [x,y] of marked){
  const q=iso(x,y,N),selected=preview&&preview.x===x&&preview.y===y;
  const focused=locatedTile&&locatedTile[0]===x&&locatedTile[1]===y;
  diamond(c,q.cx,q.cy,q.tw*.88,q.th*.88,"#f9d66a33","#173a2c",5);
  diamond(c,q.cx,q.cy,q.tw*.88,q.th*.88,null,"#ffe18b",2.6);
  const r=selected||focused?12:9;
  ellipse(c,q.cx,q.cy,r+2,r+2,"#123a30");
  ellipse(c,q.cx,q.cy,r,r,"#ffe18b");
  c.strokeStyle="#163d30";c.lineWidth=2.5;c.lineCap="round";c.beginPath();
  if(selected){c.moveTo(q.cx-5,q.cy);c.lineTo(q.cx-1,q.cy+4);c.lineTo(q.cx+6,q.cy-5)}
  else{c.moveTo(q.cx-4,q.cy);c.lineTo(q.cx+4,q.cy);c.moveTo(q.cx,q.cy-4);c.lineTo(q.cx,q.cy+4)}
  c.stroke();
 }
 c.restore();
}
// Draw state indicators after sprites, so roofs and tree crowns never hide the ecological changes.
function drawTerrainMarks(c,ec){
 const land=MISSIONS[missionId]?.land;if(!land)return;
 const rts=ec.routes,after=preview?.ecoAfter?.routes;
 // Thin, contrasted path; actual and forecast routes are distinguishable.
 function drawPath(path,col,dashed=false){
  if(path.length<2)return;
  c.save();c.lineJoin="round";c.lineCap="round";c.beginPath();
  path.forEach((k,i)=>{const q=iso(...k.split(",").map(Number),N);if(i)c.lineTo(q.cx,q.cy+q.th*.25);else c.moveTo(q.cx,q.cy+q.th*.25)});
  c.strokeStyle="#1b4c43aa";c.lineWidth=6;c.stroke();
  if(dashed)c.setLineDash([6,5]);c.strokeStyle=col;c.lineWidth=3.2;c.stroke();c.restore();
 }
 for(let i=0;i<rts.length;i++){
  const r=rts[i],a=after?.[i],lost=a&&r.path.length&&!a.path.length;
  drawPath(r.path,lost?"#ff9c76":r.migration?"#a7f8d1":"#ffe393");
  if(a?.path.length&&(a.path.join("|")!==r.path.join("|")||a.migration!==r.migration))drawPath(a.path,a.migration?"#b4fff2":"#fff1a2",true);
 }
 const anchors=new Map();
 rts.forEach((r,i)=>{for(const k of [r.source,r.dest])anchors.set(k,String(i+1))});
 for(let y=0;y<N;y++)for(let x=0;x<N;x++){
  const kind=land[y][x];if(kind===".")continue;
  const q=iso(x,y,N),id=x+","+y,protectedCell=kind==="P",yy=q.cy+q.th*.27;
  if(protectedCell)diamond(c,q.cx,q.cy,q.tw*.94,q.th*.91,null,"#f5c76b",3);
  const label=anchors.get(id)||(protectedCell?"◆":kind==="#"?"×":"≈");
  ellipse(c,q.cx,yy,11,11,"#173f3bdf");ellipse(c,q.cx,yy,9,9,protectedCell?"#f7dfa1":kind==="#"?"#dce0d6":"#bee9e6");
  c.font="800 13px system-ui";c.textAlign="center";c.textBaseline="middle";c.fillStyle=protectedCell?"#72501b":"#2a514d";c.fillText(label,q.cx,yy+.3);
 }
}
function drawEcoLayer(c,ec){
 c.save();c.lineJoin="round";
 function ring(id,color,fill=null,w=2){const [x,y]=id.split(",").map(Number),q=iso(x,y,N);diamond(c,q.cx,q.cy,q.tw*.88,q.th*.88,fill,"#24432c99",w+2);diamond(c,q.cx,q.cy,q.tw*.88,q.th*.88,null,color,w)}
 function badge(id,color,symbol){const [x,y]=id.split(",").map(Number),q=iso(x,y,N);ellipse(c,q.cx,q.cy-1,9,9,"#214638dd");ellipse(c,q.cx,q.cy-1,7.2,7.2,color);c.font="bold 11px system-ui";c.textAlign="center";c.textBaseline="middle";c.fillStyle="#1c392a";c.fillText(symbol,q.cx,q.cy-.5)}
 if(ecoView){
  // Keep outlines subtle; only actual disturbances get a persistent marker.
  for(const id of ec.quiet)ring(id,"#a0d7a38a",null,1.5);
  for(const id of ec.clean)ring(id,"#bcf1e0a0",null,1.5);
  for(const id of ec.greenHomes)ring(id,"#e4e3a3b0",null,1.5);
  for(const id of ec.pollinators)ring(id,"#e3d9b3b0",null,1.5);
  for(const id of ec.pressure){ring(id,"#efae65","#eaa25618",2);badge(id,"#ffd28a","!")}
  for(const id of new Set([...ec.ancient,...ec.lotus,...ec.rareDeer,...ec.rareDuck])){ring(id,"#f6d780",null,2);badge(id,"#ffe8a3","✦")}
 }
 // Weather-specific marks stay visible, including with ecology view disabled.
 for(const id of ec.dry){ring(id,"#e3a85a",null,2.5);badge(id,"#ffd6a0","!")}
 for(const id of ec.flooded){ring(id,"#7fd7e4",null,2.5);badge(id,"#c6f1fa","≈")}
 for(const id of new Set([...ec.ducklings,...ec.fawns]))badge(id,"#c7eaa5","♥");
 if(preview?.impact){
  for(const id of preview.impact.improved){if(!preview.impact.worsened.includes(id)){ring(id,"#b7f79f","#b7f79f20",2.6);badge(id,"#c3f7a8","+")}}
  for(const id of preview.impact.worsened){ring(id,"#ffab69","#e9734e44",3);badge(id,"#ffd09b","−")}
  ring(preview.x+","+preview.y,"#fff6b1",null,3);
 }else if(inspectedTile)ring(inspectedTile.join(","),"#fff6b1",null,3);
 drawTerrainMarks(c,ec);
 c.restore()
}
function drawEcology(c,ec){
 if(mode!=="challenge"||!ec||over)return;
 const k=[boardRevision,ecoView,preview?.x,preview?.y,preview?.type,inspectedTile?.join(",")].join(":");
 if(k!==ecoOverlayKey){ecoOverlayKey=k;ecoCtx.clearRect(0,0,SCENE_W,SCENE_H);drawEcoLayer(ecoCtx,ec)}
 c.drawImage(ecoCanvas,0,0);
}
function drawLotus(c,q){
 const {cx,cy,tw}=q;
 for(let i=0;i<3;i++){const x=cx+tw*(-.22+i*.18),y=cy+tw*(i%2?.08:-.07),r=tw*.075;
  ellipse(c,x,y,r,r*.55,"#78b88a");ellipse(c,x-r*.20,y-r*.10,r*.75,r*.37,"#cae5a9");
  for(let j=0;j<5;j++){const a=j*Math.PI*2/5;c.save();c.translate(x,y-r*.28);c.rotate(a);ellipse(c,0,-r*.32,r*.27,r*.47,j%2?"#f4cad5":"#fce3dd");c.restore()}
  ellipse(c,x,y-r*.25,r*.21,r*.16,"#f9d47f");
 }
}
function drawWorld(dt){
 const c=worldCtx,now=Date.now(),state=curScore(),stage=stageOf(state.score);
 const land=mode==="challenge"?MISSIONS[missionId]?.land:null;
 const k=[boardRevision,N,season,stage,land?assetEpoch:0].join(":");
 if(sceneKey!==k){terrain(baseCtx,board,N,season,stage,false,state.eco,land);sceneKey=k}
 if(wildRevision!==boardRevision)rebuildCreatures();
 c.drawImage(baseCanvas,0,0);drawOceanGlints(c,worldTime,N);
 drawWater(c,worldTime);
 // Score preview is a layer, not a re-render of the board.
 if(preview){const q=iso(preview.x,preview.y,N);diamond(c,q.cx,q.cy,q.tw-2,q.th-2,preview.type==="bulldoze"?"#ef876b44":"#f8e8a66b","#fff5c2",2.5);
  if(preview.trig.length)for(const [x,y] of neighbors(preview.x,preview.y,N))if(board[y][x]){const r=iso(x,y,N);diamond(c,r.cx,r.cy,r.tw-5,r.th-5,"#cdee8630","#dff2b28a",1.8)}}
 worldHits=[];recordTile=null;
 const list=[],young=[];
 for(let y=0;y<N;y++)for(let x=0;x<N;x++)if(board[y][x]&&board[y][x]!=="lake")list.push({d:x+y,x,y,type:board[y][x]});
 for(const a of creatures){updateCreature(a,dt);if(a.id==="fawn"||a.id==="duckling")young.push(a);else list.push({d:a.x+a.y+.08,a})}
 if(preview&&preview.type!=="bulldoze")list.push({d:preview.x+preview.y+.04,x:preview.x,y:preview.y,type:preview.type,ghost:true});
 list.sort((a,b)=>a.d-b.d);
 for(const o of list){
  if(o.a){recordTile=null;drawCreature(c,o.a,N,season,worldTime);continue}
  const fx=spawnFX.get(o.x+","+o.y),p=fx?clamp((worldTime-fx.at)/300,0,1):1;
  const pop=reduceMotion?1:p<1?.70+.30*(1-Math.pow(1-p,3))+.12*Math.sin(p*Math.PI):1;
  if(fx&&p>=1)spawnFX.delete(o.x+","+o.y);
  recordTile=[o.x,o.y];
  drawObject(c,o.type,iso(o.x,o.y,N),season,o.ghost?3:ages[o.y][o.x]||1,o.ghost,worldTime,pop,!o.ghost&&(!!state.eco?.ancient.has(o.x+","+o.y)||!!state.eco?.matured?.forest.has(o.x+","+o.y)||!!state.eco?.matured?.flowers.has(o.x+","+o.y)||!!state.eco?.matured?.homes.has(o.x+","+o.y)));
 }
 recordTile=null;
 // Small juveniles are drawn at their habitat feet after the larger sprites.
 for(const a of young)drawCreature(c,a,N,season,worldTime);
 if(preview&&preview.type==="bulldoze"){const q=iso(preview.x,preview.y,N);c.strokeStyle="#ee806b";c.lineWidth=5;c.lineCap="round";c.beginPath();c.moveTo(q.cx-10,q.cy-10);c.lineTo(q.cx+10,q.cy+10);c.moveTo(q.cx+10,q.cy-10);c.lineTo(q.cx-10,q.cy+10);c.stroke()}
 if(worldTime-expansionAt<600){c.save();c.globalAlpha=(1-(worldTime-expansionAt)/600)*.25;c.fillStyle="#fff4bd";c.fillRect(0,0,760,590);c.restore()}
 drawBreeze(c,worldTime,season,quality==="high"?16:7);
 // Lightweight atmospheric changes; state itself is rendered in cached tiles.
 if(RELEASE>=18&&quality==="high"&&!reduceMotion&&worldAmbient.length){for(let i=0;i<Math.min(5,worldAmbient.length);i++){const o=worldAmbient[i],q=iso(o.x,o.y,N),phase=(worldTime*.0005+i*.21)%1;if(o.type==="lake"){c.strokeStyle="rgba(225,250,231,"+(.32*(1-phase))+")";c.lineWidth=1;c.beginPath();c.ellipse(q.cx,q.cy,q.tw*.12+phase*q.tw*.22,q.th*.10+phase*q.th*.2,0,0,Math.PI*2);c.stroke()}else if(o.type==="house"&&Math.sin(worldTime/25000)>0.2){ellipse(c,q.cx+q.tw*.07,q.cy-q.tw*.15,q.tw*.042,q.tw*.035,"#f9d37e42")}}}
 if(state.eco?.weather==="rain"&&!reduceMotion){
  c.strokeStyle="#d7f3fd85";c.lineWidth=1.15;c.beginPath();
  for(let i=0;i<(quality==="high"?22:8);i++){const x=(seed(i,41)*780+worldTime*.04)%780-10,y=(seed(i,57)*610+worldTime*.29)%610-10;c.moveTo(x,y);c.lineTo(x-5,y+15)}
  c.stroke();
 }else if(state.eco?.weather==="drought"){c.fillStyle="#f7c07012";c.fillRect(0,0,760,590)}
 // Gradual dusk. Keep board legible, with warm window and firefly accents.
 const darkness=reduceMotion?0:Math.max(0,Math.sin(worldTime/150000*6.283-1.6))*.18;
 if(darkness>.01){c.fillStyle="rgba(26,50,75,"+darkness+")";c.fillRect(0,0,760,590);if(darkness>.09)for(let i=0;i<6;i++)sparkle(c,100+seed(i,5)*560,180+seed(i,2)*250,2.5,"#fff2a3",.3+.3*Math.sin(worldTime*.005+i))}
 drawFx(c,now);
 drawEcology(c,state.eco);
 drawLakeMarkers(c,board,N,state.eco,true);
 drawTileFinder(c);
 // A preview/inspection footprint remains visible even with ecology overlay off.
 const selected=preview?[preview.x,preview.y]:inspectedTile;
 if(selected){const q=iso(...selected,N);diamond(c,q.cx,q.cy,q.tw*.90,q.th*.90,null,"#264438",4);diamond(c,q.cx,q.cy,q.tw*.90,q.th*.90,null,"#ffe28b",2)}
}
function frame(ts){
 rafId=0;
 if(document.hidden||pausedWorld)return;
 const elapsed=lastRAF?ts-lastRAF:16.67;lastRAF=ts;
 avgFrame=avgFrame*.98+Math.min(100,elapsed)*.02;
 // Reduce optional particles if sustained frames are slow; gameplay hit targets never change.
 if(avgFrame>24)slowFrames++;else slowFrames=Math.max(0,slowFrames-2);
 if(slowFrames>45)quality="low";else if(slowFrames===0&&avgFrame<19)quality="high";
 const dt=Math.min(45,elapsed);worldTime+=dt;
 const menu=document.getElementById("menu").style.display!=="none";
 const activeModal=document.querySelector(".modal.show");
 const targetInterval=menu?32:(activeModal||reduceMotion)?66:quality==="low"?30:0;
 if(ts-lastDraw>=targetInterval){
  const start=performance.now();
  if(menu&&RELEASE>=19&&document.getElementById("missionModal").classList.contains("show")){/* map backdrop is static */}else if(menu)drawPreviewIsland();else drawWorld(Math.min(80,lastDraw?ts-lastDraw:dt));
  lastDraw=ts;frameCount++;drawCost=drawCost*.95+Math.min(100,performance.now()-start)*.05;
 }
 if(perfPanel){
  if(!perfAt){perfAt=ts;perfLastCount=frameCount}
  if(ts-perfAt>=750){const fps=(frameCount-perfLastCount)*1000/(ts-perfAt);
   perfPanel.textContent=Math.round(fps)+" draw FPS · "+Math.round(1000/avgFrame)+" rAF FPS · "+drawCost.toFixed(1)+" ms · "+quality;
   perfAt=ts;perfLastCount=frameCount}
 }
 rafId=requestAnimationFrame(frame);
}
function stopRender(){pausedWorld=true;cancelAnimationFrame(rafId);rafId=0;lastRAF=0;perfAt=0;}
function startRender(){pausedWorld=false;lastRAF=0;if(!rafId&&!document.hidden)rafId=requestAnimationFrame(frame)}
// Non-sensitive local diagnostics for QA (does not send any data).
window.sproutweaveDiagnostics=()=>({quality,frameMs:+avgFrame.toFixed(2),drawMs:+drawCost.toFixed(2),frames:frameCount,animals:creatures.length,boardRevision});

// Original hand-drawn isometric specialist objects, reused by toolbar and board.
// Each uses only a handful of fills, strokes and ellipses (no external image or font).
function drawSpecialObject(c,type){
 const poly=(pts,fill,edge)=>fillPoly(c,pts,fill,edge,1);
 const line=(x1,y1,x2,y2,color,width=2)=>{c.strokeStyle=color;c.lineWidth=width;c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);c.stroke()};
 const block=(x,y,w,h,top,left,right)=>{
  poly([[x-w,y],[x,y+w*.45],[x,y+w*.45-h],[x-w,y-h]],left,"#705e454a");
  poly([[x,y+w*.45],[x+w,y],[x+w,y-h],[x,y+w*.45-h]],right,"#705e454a");
  poly([[x-w,y-h],[x,y-h-w*.45],[x+w,y-h],[x,y-h+w*.45]],top,"#705e454a")
 };
 ellipse(c,2,5,34,13,"#203c2e38");
 if(type==="apiary"){for(const [x,y] of [[-13,0],[15,4]]){block(x,y,13,4,"#b4a080","#826138","#9d7744");for(let j=0;j<3;j++)block(x,y-5-j*8,12,8,j%2?"#f1d5a1":"#e6bd75","#c3924c","#b38447");block(x,y-30,15,4,"#e9dfbf","#977b51","#b29b6e");line(x+3,y-7,x+10,y-10,"#5e4931",2)}}
 if(type==="bridge"){poly([[-44,-3],[34,-29],[44,-17],[-30,19]],"#aa7a4b","#755336");poly([[-30,19],[44,-17],[44,-23],[-30,12]],"#835b36");for(let j=0;j<10;j++){const x=-39+j*8,y=-5-j*2.7;line(x,y,x+12,y+15,"#d3ac72",2)}for(const [x,y] of [[-40,-4],[-23,14],[34,-29],[44,-16]])line(x,y,x,y-15,"#765137",3);line(-40,-19,34,-44,"#b28c57",4);line(-23,-1,44,-31,"#b28c57",4)}
 if(type==="reeds"){ellipse(c,0,3,27,11,"#7ca85c");for(let i=0;i<13;i++){const x=(seed(i,3)-.5)*42,y=seed(i,4)*12-3,h=20+seed(i,5)*26;line(x,y,x+(seed(i,8)-.5)*12,y-h,"#527b46",2);line(x,y-h*.5,x-8,y-h*.7,"#93be69",2);ellipse(c,x,y-h,2.5,5,"#95784c")}}
 if(type==="reserve"){diamond(c,0,2,65,29,"#96c26c","#527844",1);for(const [x,y] of [[-22,1],[0,11],[22,1]]){line(x,y,x,y-23,"#815f3a",4);ellipse(c,x,y-24,3,2,"#e6c995")}line(-22,-13,0,-3,"#b99a62",3);line(0,-3,22,-13,"#b99a62",3);ellipse(c,0,-12,12,9,"#e3edd0");poly([[0,-21],[9,-17],[7,-9],[0,-3],[-7,-9],[-9,-17]],"#4d9560","#326c44")}
 if(type==="orchard"){for(const [x,y] of [[-15,-1],[15,5]]){line(x,y,x,y-30,"#78583c",5);ellipse(c,x,y-33,19,15,"#4a8550");ellipse(c,x-7,y-39,14,13,"#78a955");ellipse(c,x+7,y-40,13,12,"#a0be69");for(let i=0;i<5;i++)ellipse(c,x+(seed(i,9)-.5)*23,y-29-seed(i,6)*18,3,3,"#e7a24c")}}
 if(type==="lookout"){for(const [x,y] of [[-15,-5],[15,-5],[0,10]])line(x,y,x,y-40,"#835a3d",4);block(0,-36,19,5,"#d6ae72","#a17547","#89603a");for(const x of [-16,15])line(x,-37,x,-60,"#8c663e",3);poly([[-24,-60],[0,-81],[24,-60],[0,-49]],"#bf7250","#935039");poly([[0,-81],[24,-60],[0,-49]],"#a7583e");for(let j=0;j<5;j++)line(-9,-4-j*7,0,-1-j*7,"#b89462",2)}
}
function paintSpecialIcon(canvas,type){const c=canvas.getContext("2d");c.clearRect(0,0,100,76);c.save();c.translate(50,65);c.scale(.78,.78);drawSpecialObject(c,type);c.restore()}
