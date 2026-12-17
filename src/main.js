import challenges from './challenges.json';
import {makeCostumes} from './costumes.js';
import topics from './topics.json';
import * as T from 'three';
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js';
const $=id=>document.getElementById(id),R=Math.random,pick=a=>a[Math.floor(R()*a.length)],sin=Math.sin,cos=Math.cos,pi=Math.PI,clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
const scene=new T.Scene(),camera=new T.OrthographicCamera(-1,1,1,-1,.1,100),renderer=new T.WebGLRenderer({canvas:document.querySelector('canvas'),alpha:true,antialias:true});
camera.position.z=30;
scene.add(new T.HemisphereLight(0xfffaff,0xffd7c6,1.63));
for(let [x,y,z,v] of [[-5,8,6,2.1],[4,5,-4,2.7]]){let l=new T.DirectionalLight(0xfff5dc,v);l.position.set(x,y,z);scene.add(l)}
const group=(p,x=0,y=0,z=0)=>{let o=new T.Group();p.add(o);o.position.set(x,y,z);return o};
let world=group(scene);world.rotation.x=.145;
let mats={},sphere=new T.SphereGeometry(1,20,14),boxGeo=new RoundedBoxGeometry(1,1,1,2,.105),cube=new T.BoxGeometry(),cylinder=new T.CylinderGeometry(1,1,1,20);
function m(p,geo,c,x,y,z,w,h,d,r=0){let a=new T.Mesh(geo,mats[c]??=new T.MeshStandardMaterial({color:c,roughness:.55}));p.add(a);a.position.set(x,y,z);a.scale.set(w,h,d);a.rotation.z=r;return a}
function ball(p,c,x,y,z,w,h=w,d=w,r){return m(p,sphere,c,x,y,z,w,h,d,r)}
function box(p,c,x,y,z,w,h,d,r){return m(p,boxGeo,c,x,y,z,w,h,d,r)}
function block(p,c,x,y,z,w,h,d,r){return m(p,cube,c,x,y,z,w,h,d,r)}
function tube(p,c,points,r){let g=new T.TubeGeometry(new T.CatmullRomCurve3(points.map(l=>new T.Vector3(...l))),22,r,8);return m(p,g,c,0,0,0,1,1,1)}
const batchMat=new T.MeshStandardMaterial({vertexColors:true,roughness:.75});
function bake(p){
 let all=[];p.updateWorldMatrix(true,true);let inv=p.matrixWorld.clone().invert();
 p.traverse(o=>{if(!o.isMesh)return;let geo=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone();geo.applyMatrix4(inv.clone().multiply(o.matrixWorld));let n=geo.attributes.position.count,colors=new Float32Array(3*n);for(let i=0;i<n;i++)o.material.color.toArray(colors,3*i);geo.setAttribute('color',new T.BufferAttribute(colors,3));all.push(geo)});
 let geo=mergeGeometries(all);p.clear();p.add(new T.Mesh(geo,batchMat));return p
}
const dark=0x391c28,orange=0xff8813,white=0xfff5ce,red=0xff3420,gold=0xffbd0a,teal=0x009d9a;
let hero=group(world),tiger=group(hero),head=group(tiger,0,1.16,0),legs=[],arms=[],eyes=[];
ball(tiger,orange,0,.61,0,.349,.412,.285);ball(tiger,white,0,.57,.113,.265,.316,.231);
ball(head,orange,0,0,0,.606,.54,.508);
for(let s of [-1,1]){
 ball(head,dark,.435*s,.365,-.1,.215);ball(head,0xffae5f,.435*s,.37,-.018,.16);
 ball(head,white,s*.204,-.029,.365,.209,.242,.112);
 let eye=group(head,s*.213,-.01,.44);eyes.push(eye);
 ball(eye,0x23152b,0,0,0,.115,.16,.069);ball(eye,0xffffff,-.034,.061,.055,.036);
 ball(head,white,.119*s,-.202,.434,.171,.135,.101);
 ball(head,0xff7850,.385*s,-.135,.338,.076,.044,.024);
 for(let i=0;i<2;i++)ball(head,dark,.512*s,.081-i*.19,.206,.056,.055,.181,-s*.19).rotation.y=-s*.51;
 let foot=group(tiger,s*.174,.395,0);legs.push(foot);
 ball(foot,orange,0,-.135,0,.141,.204,.149);box(foot,0x743421,0,-.264,.038,.297,.243,.417);box(foot,0xe89a45,0,-.347,.045,.31,.079,.423);
 let arm=group(tiger,s*.299,.775,0);arms.push(arm);ball(arm,orange,s*.072,-.157,0,.114,.231,.135,s*.31);ball(arm,white,s*.128,-.322,.023,.137);
}
for(let s of [-1,0,1])ball(head,dark,s*.138,.355,.336,.042,.149,.046,s*.18).rotation.x=-.69;
ball(head,dark,0,-.147,.527,.082,.054,.041);
tube(head,dark,[[-.093,-.263,.536],[0,-.306,.51],[.093,-.263,.536]],.012);
ball(tiger,teal,0,.863,0,.428,.121,.381);
let scarf=group(tiger,0,.86,-.24);ball(scarf,teal,0,0,-.32,.154,.063,.389);
box(tiger,0xb04716,0,.659,-.283,.548,.566,.294);box(tiger,0xf19a20,0,.762,-.345,.57,.196,.24);
let tail=group(tiger,0,.47,-.15);
tube(tail,orange,[[0,0,0],[0,-.145,-.482],[0,.12,-.79],[0,.242,-.993]],.079);ball(tail,dark,0,.241,-.97,.086,.084,.144);
let shadow=ball(world,0x302211,0,.011,0,.6,.019,.32);shadow.material=new T.MeshBasicMaterial({color:0x382009,transparent:true,opacity:.34});
let trail=Array.from({length:12},()=>ball(world,0xffe54c,0,0,0,.051));
let cape=ball(tiger,teal,0,.887,.031,.424,.081,.394);
let crown=group(head,0,.482,-.073);
m(crown,cylinder,gold,0,0,0,.311,.151,.311);
for(let i=0;i<6;i++){let x=.254*sin(i*pi/3),z=.254*cos(i*pi/3);box(crown,gold,x,.115,z,.091,.204,.085);ball(crown,i%2?red:teal,x,.235,z,.055)}
let path=new T.Shape();for(let i=0;i<10;i++){let r=i%2?.485:1;path[i?'lineTo':'moveTo'](sin(pi*i/5)*r,cos(pi*i/5)*r)}path.closePath();
let starGeo=new T.ExtrudeGeometry(path,{depth:.14,bevelSegments:2,bevelThickness:.044,bevelSize:.038});
let coin=group(scene);m(coin,cylinder,0xf68402,0,0,0,.285,.108,.285).rotation.x=pi/2;
for(let s of [-1,1]){m(coin,cylinder,0xffdd24,0,0,s*.058,.25,.02,.25).rotation.x=pi/2;m(coin,starGeo,0xff9100,0,0,s*.074,.192,.192,.06)}
bake(coin);scene.remove(coin);
const hat=group(head,0,.49,0),pet=group(world),bubble=ball(hero,0x33dfff,0,.85,0,1.08);
bubble.material=new T.MeshPhongMaterial({color:0x65ebff,transparent:true,opacity:.18,depthWrite:false,shininess:62});
ball(hat,0xffcb65,0,0,0,.69,.077,.59);
ball(hat,0xed9b36,0,.102,0,.403,.28,.39);
m(hat,cylinder,0x77412e,0,.138,0,.414,.11,.4);
ball(pet,red,0,0,0,.251,.31,.21);ball(pet,gold,.12,-.054,.103,.155,.202,.123);
ball(pet,red,.109,.233,0,.213);ball(pet,white,.194,.251,.156,.101);
ball(pet,dark,.228,.258,.222,.05);ball(pet,gold,.316,.172,0,.119,.081,.093);
let wing=ball(pet,0x11acdf,-.14,.013,.176,.243,.1,.093);
const rhino=group(world),hide=0x788cb2,belly=0xb2c5e1,hooves=[];
ball(rhino,hide,-.31,1,0,1.27,.808,.65);ball(rhino,belly,-.21,.69,0,.844,.42,.562);
ball(rhino,0x713720,-.33,1.68,0,.75,.19,.68);
box(rhino,0xc84123,-.33,1.55,0,.98,.46,1.32);
box(rhino,gold,-.33,1.39,.67,.41,.41,.074,.785);
let muzzle=group(rhino,.95,1.21,.017);
ball(muzzle,hide,0,0,0,.827,.675,.631);ball(muzzle,belly,.497,-.183,0,.653,.395,.549);
const cone=new T.ConeGeometry(1,1,18);
m(muzzle,cone,white,.849,.472,0,.211,.92,.208,-.22);
m(muzzle,cone,white,.45,.57,0,.141,.49,.147,-.16);
for(let d of [-1,1]){
 ball(muzzle,hide,-.419,.59,d*.289,.162,.32,.141,.43);
 ball(muzzle,0xdf97ac,-.388,.599,d*.362,.094,.191,.099,.43);
 ball(muzzle,white,.098,.155,d*.571,.167,.196,.1);
 ball(muzzle,dark,.15,.152,d*.63,.097,.128,.081);
 ball(muzzle,white,.18,.192,d*.704,.033);
 ball(muzzle,0x354763,.895,-.098,d*.38,.071,.047,.045);
 for(let j of [-1,1]){let leg=group(rhino,-.319+j*.737,.769,d*.34);hooves.push(leg);
 box(leg,hide,0,-.262,0,.484,.623,.414);box(leg,0x394467,.047,-.619,0,.571,.281,.432)}
}
tube(muzzle,dark,[[.25,-.28,.51],[.39,-.368,.494],[.76,-.382,.42]],.025);
tube(rhino,hide,[[-1.42,1.18,0],[-1.72,.967,0],[-1.76,.66,0]],.045);
ball(rhino,dark,-1.77,.638,0,.089,.147,.072);
let gemGeo=new T.OctahedronGeometry(.394),rockGeo=new T.DodecahedronGeometry(.742);
head.remove(crown,hat);
const panther=tiger.clone();
const fur=new Map([[orange,0x29214e],[0xffae5f,0xeb83c0],[teal,0xf62586],[0xff7850,0xec6ca0],[0x23152b,0x006f69],[0xb04716,0x6922aa],[0x743421,0x9b2371]]);
panther.traverse(o=>{
 if(!o.isMesh)return;
 const key=Number(Object.keys(mats).find(k=>mats[k]===o.material));
 if(key===dark&&o.parent.position.y===1.16&&o.position.z>.1&&o.position.z<.4)o.visible=false;
 if(fur.has(key)){o.material=o.material.clone();o.material.color.setHex(fur.get(key))}
 if(key===white&&o.parent.position.y===1.16&&o.position.y<-.15||key===white&&o.position.y===.57){
 o.material=o.material.clone();o.material.color.setHex(0x958bc6)}
});
hero.add(panther);
function twin(o){return panther.children[tiger.children.indexOf(o)]}
const catHead=twin(head),catEyes=eyes.map(o=>catHead.children[head.children.indexOf(o)]);
for(const s of [-1,1]){ball(catHead,0xff3999,-.41+.101*s,.385,.31,.149,.092,.082,s*.42)}
ball(catHead,gold,-.41,.385,.374,.072);
let stage,solids,events,coins,finish,tree,stash,top,token,theme;
const palettes=[[0x9fe323,0x459509,0x966134,0x643a2c,'none'],[0x5ef7ab,0x079b93,0x465785,0x383560,'hue-rotate(43deg) saturate(1.2)'],[0xffcf33,0xe76726,0x91453c,0x5f2a40,'sepia(.52) saturate(1.65) hue-rotate(-32deg)'],[0xe4fdff,0x35ccf5,0x267ac4,0x344989,'hue-rotate(24deg) saturate(.62)'],[0xf285fd,0x8744d6,0x4e4487,0x392659,'hue-rotate(85deg) brightness(.77)']];
function ground(a,b){
 let [grass,rim,cliff,base]=theme;let len=b-a,u=(a+b)/2;
 block(solids,base,u,-3.15,0,len,5.6,2.1);block(solids,rim,u,-.24,0,len,.38,2.35);block(solids,grass,u,-.065,0,len,.13,2.43);
 for(let x=a;x<b;){let w=Math.min(1+R()*1.25,b-x);
 block(solids,pick([cliff,cliff,base]),x+w/2,-1.03,1.09,w-.018,1.3,.28);
 block(solids,cliff,x+w/2,-2.36,1.04,w-.03,1.28,.25);
 block(solids,rim,x+w/2,-.37,1.19,w*.6,.19+R()*.38,.18);x+=w}
 for(let x=a+.35;x<b-.3;x+=.57+R()*.69){
 block(solids,rim,x,.016,R()*1.7-.85,.26,.009,.081);
 if(R()<.46){for(let j=-1;j<2;j++)block(solids,j?grass:rim,x+j*.118,.14,-.96,.138,.25+R()*.41,.12,-j*.63);
 if(R()<.5)block(solids,pick([red,white,gold]),x,.38,-.88,.18,.18,.18,.56)}
 }
}
function palm(x,y,s){
 let p=group(solids,x,y,-3);p.scale.setScalar(s);
 for(let j=0;j<8;j++)block(p,0x834326,-.38*sin(j*.36),j*.55,0,.437-j*.016,.62,.44,.216*cos(j*.36));
 for(let d of [-1,1])for(let i=0;i<3;i++){let leaf=group(p,0,4.14,0);leaf.rotation.z=d*(1.02+i*.37);leaf.rotation.y=i*.39;
 for(let j=0;j<4;j++)block(leaf,[0x238144,0x70bd22,0x086740][i],-d*j*j*.061,.31+j*.54,0,.36-j*.05,.66,1.13-j*.21,d*j*.195)}
}
function treasure(x){
 stash=group(stage,x,0,0);box(stash,0xab3816,0,.41,0,1.56,.81,.942);
 top=group(stash,0,.784,-.471);box(top,0xe45315,0,.23,.47,1.58,.51,.95);
 for(let s of [-1,1]){box(stash,gold,s*.555,.403,0,.17,.88,.997);box(top,gold,s*.555,.23,.47,.18,.55,.995)}
 box(stash,gold,0,.737,0,1.64,.12,1.04);box(stash,gold,0,.615,.512,.317,.346,.117);ball(stash,dark,0,.626,.587,.068);
 token=m(stash,starGeo,gold,0,.7,0,.59,.59,.5);token.visible=false
}
let state='menu',before='menu',resumeStamp=0,saved={level:1,coins:0};
try{saved=JSON.parse(localStorage.tigrun||'null')||saved}catch{}
let lv=saved.level,total=saved.coins,px=0,py=0,vy=0,jumps=0,speed=3.6,current=null,clock=0,stamp=0,miss=0,quizNo=0,wrong=0,answers=[],right=0,voice=0,combo=0;
let mode=clamp(saved.version===2?saved.mode??0:0,0,2),who=saved.who??1,owned=saved.owned??[],looks=saved.looks??[[],[]],selected=-1,from='menu',resetUntil=0;
let shield=false,slide=0,burst=0,cool=0,diamonds=[],tilt=0,rideT=0,grace=0,fly=0,rideDir=1,angle=0,travel=0,chain=0,held=0;
let stats=saved.stats||[0,0,0,0,0,0],deck=saved.version===2?saved.deck||{}:{},tab=0;
let crystals=saved.crystals||[0,0,0,0,0],medals=saved.medals||[],best=saved.best||0,region=0,page=0;
let startCoins,perfect,comboTop,bonus,clean,prizes,runRegion,roll=0,drag=null,spin=0;
const zone=()=> (lv-1)%5;
const hues=['#4affae','#53ceff','#ff9748','#d0f9ff','#dd94ff'];
const goods=['👑','🤠','🦜','🛡️','🚀','🍃','🎉','🎧','🪖','🧙','🔥','🦋','❄️','🧲','👟','🪙','🐉','🦸','🏴‍☠️','🤿','☀️','⛷️','🌙','🏴‍☠️','🤿','☀️','⛷️','🌙','✈️','🧚'];
const prices=[0,20,85,110,60,45,75,35,0,90,0,0,0,75,150,95,0,125,...Array(5).fill(3),...Array(5).fill(2),0,0];
const names=[88,89,119,91,127,128,129,137,138,139,140,141,142,143,144,145,158,159,296,297,298,299,300,301,302,303,304,305,411,412];
const tabs=[[4,5,6,17,1,7,9,2,3,13,14,15],[],[],[8,11,0,12,16,10]],needs=[3,5,10,10,5,5],symbols=['🦏','🌿','💎','🧠','⬇️','⚡'];
const heads=[0,1,7,8,9,23,24,25,26,27],outfits=[28,29,4,5,6,10,11,12,16,17,18,19,20,21,22],powers=[2,3,13,14,15];
if(!saved.version)for(let i=0;i<2;i++)if(!looks[i].some(x=>outfits.includes(x)))looks[i].push(i?28:29);
owned=[...new Set([28,29,...owned])];
const has=i=>looks[who].includes(i),gear=i=>heads.includes(i)?heads:outfits.includes(i)?outfits:[i];
function save(){
 saved={version:2,level:lv,coins:total,mode,who,owned,looks,stats,deck,crystals,medals,best};
 try{localStorage.tigrun=JSON.stringify(saved)}catch{}
}
function record(i){
 stats[i]++;
 if(stats[i]===needs[i]){prizes.push(tabs[3][i]);rain(18);win()}
}
function showItem(i){return state==='shop'&&selected>=0&&gear(selected).includes(i)?i===selected:has(i)}
const gearModels={0:crown,1:hat,7:group(head),8:group(head),9:group(head)};
for(let d of [-1,1]){
 ball(gearModels[7],0x742be5,.526*d,.091,0,.156,.232,.229);ball(gearModels[7],0x1afbf2,.568*d,.093,.132,.122,.125,.116);
 m(gearModels[8],cone,white,d*.42,.643,0,.115,.499,.125,-d*.55)
}
tube(gearModels[7],0x812dca,[[-.57,.14,0],[-.44,.444,0],[0,.58,0],[.44,.444,0],[.57,.14,0]],.056);
ball(gearModels[8],0x617b97,0,.413,0,.528,.265,.407);
ball(gearModels[8],gold,0,.37,0,.542,.072,.428);
ball(gearModels[9],0x6532c9,0,.468,0,.624,.064,.496);
m(gearModels[9],cone,0x5634de,.07,.828,0,.389,.842,.377,-.18);
m(gearModels[9],starGeo,gold,.04,.68,.283,.113,.113,.06);
for(const model of Object.values(gearModels))model.removeFromParent();
const kit=makeCostumes({T,group,m,box,ball,tube,bake,cone,cylinder,starGeo});
const actors=[[panther,catHead,arms.map(twin),legs.map(twin),twin(tail),twin(scarf)],[tiger,head,arms,legs,tail,scarf]];
const bags=actors.map(([a])=>a.children.filter(b=>b.isMesh&&b.position.z<-.21||b.isMesh&&b.position.y>.85));
const fittings=actors.map(([a,h,wrists,feet])=>({torso:group(a),head:group(h),back:group(a),hat:group(h),wrists:wrists.map(o=>group(o)),feet:feet.map(o=>group(o))}));
const outfitsCache=new Map();
function fit(person,outfit,cap,shoes){
 let slots=fittings[person];
 const fill=(parent,id,part,mirror=false)=>{
  if(parent.userData.item===id)return;
  parent.clear();parent.userData.item=id;
  if(id==null)return;
  const key=[id,part,mirror,person,parent.uuid].join('.');
  if(!outfitsCache.has(key)){
   const source=part==='hat'?gearModels[id]||kit(id).head:kit(id)[part];
   const item=source.clone();
   if(mirror)item.scale.x*=-1;
   outfitsCache.set(key,item)
  }
  parent.add(outfitsCache.get(key))
 };
 fill(slots.torso,outfit,'torso');fill(slots.back,outfit,'back');fill(slots.head,outfit,'head');fill(slots.hat,cap,'hat');
 slots.wrists.forEach((v,i)=>fill(v,outfit,'arm',!i));
 slots.feet.forEach((v,i)=>fill(v,shoes?10:outfit,'foot',!i));
 for(const b of bags[person])b.visible=outfit==null;
 actors[person][5].visible=outfit==null;
}
function equip(){
 actors.forEach(([a],i)=>{
  let enabled=i===who?showItem:id=>looks[i].includes(id);
  a.visible=who===i;fit(i,outfits.find(enabled),heads.find(enabled),enabled(14))
 });
 pet.visible=showItem(2);
 ;[...$('choose').children].forEach((b,i)=>b.classList.toggle('on',i===who));
 ;[...$('modes').children].forEach((b,i)=>b.classList.toggle('on',i===mode))
 $('shop').classList.toggle('notify',tabs[3].some((id,k)=>stats[k]>=needs[k]&&!owned.includes(id)));
}
const thumbs=new Map();
function thumbnail(id,person){
 if(powers.includes(id))return '';
 let key=id+'-'+person;
 if(thumbs.has(key))return thumbs.get(key);
 // Draw a transparent miniature with the same rig and outfit as the live fitting.
 const [actor,skull,wrists,feet]=actors[person];
 fit(person,outfits.includes(id)?id:undefined,heads.includes(id)?id:undefined,false);
 const clone=actor.clone(),isCap=heads.includes(id);
 clone.visible=true;clone.position.set(0,0,0);clone.rotation.set(.035,.34,0);clone.scale.setScalar(1);
 const copyOf=b=>clone.children[actor.children.indexOf(b)];
 copyOf(skull).rotation.set(0,-.17,0);
 for(const a of copyOf(skull).children)if(a.isGroup&&a.scale.y<1)a.scale.y=1;
 wrists.forEach((v,i)=>copyOf(v).rotation.set(0,0,i?.4:-.4));feet.forEach(v=>copyOf(v).rotation.set(0,0,0));
 const studio=new T.Scene();studio.add(clone,...scene.children.filter(o=>o.isLight).map(o=>o.clone()));
 let half=isCap?.937:1.276,mid=isCap?1.54:1.067;
 const cam=new T.OrthographicCamera(-half,half,mid+half,mid-half,.1,25);cam.position.z=10;
 const size=164,rt=new T.WebGLRenderTarget(size,size,{samples:2});
 rt.texture.colorSpace=T.SRGBColorSpace;
 const pixels=new Uint8Array(size*size*4),cn=document.createElement('canvas');
 cn.width=cn.height=size;
 const ctx=cn.getContext('2d'),image=ctx.createImageData(size,size);
 renderer.setRenderTarget(rt);renderer.render(studio,cam);renderer.readRenderTargetPixels(rt,0,0,size,size,pixels);renderer.setRenderTarget(null);rt.dispose();
 for(let i=0;i<size;i++)image.data.set(pixels.subarray(i*size*4,(i+1)*size*4),(size-i-1)*size*4);
 ctx.putImageData(image,0,0);
 const url=cn.toDataURL();thumbs.set(key,url);return url
}
const regionOf=i=>i>=18&&i<=27?(i-18)%5:-1;
function priceTag(i){
 const k=tabs[3].indexOf(i),r=regionOf(i);
 if(owned.includes(i))return has(i)?'✓':'🧥';
 if(k>=0)return stats[k]>=needs[k]?'🎁':symbols[k]+stats[k]+'/'+needs[k];
 return (r<0?'🪙':'💎')+' '+prices[i]
}
function available(i){
 let k=tabs[3].indexOf(i),r=regionOf(i);
 return i>=0&&(owned.includes(i)||(k>=0?stats[k]>=needs[k]:(r<0?total:crystals[r])>=prices[i]))
}
function storeUI(){
 const regionTab=tab===1;
 $('wallet').hidden=!regionTab;
 $('wallet').style.setProperty('--tone',hues[region]);
 $('wallet').innerHTML='💎 '+crystals[region];
 $('regions').hidden=!regionTab;
 ;[...$('regions').children].forEach((b,i)=>{b.style.setProperty('--tone',hues[i]);b.classList.toggle('chosen',i===region);b.classList.toggle('complete',medals.includes(i))});
 ;[...$('tabs').children].forEach((b,i)=>b.classList.toggle('chosen',tab===i));
 let items=tab===2?[...outfits,...heads,...powers].filter(i=>owned.includes(i)):regionTab?[18+region,23+region]:tabs[tab];
 const pages=Math.ceil(items.length/6);
 page=clamp(page,0,pages-1);
 $('pages').hidden=pages===1;
 $('pips').textContent=Array.from({length:pages},(_,i)=>page===i?'●':'○').join(' ');
 $('merch').replaceChildren();$('merch').classList.toggle('pair',regionTab);
 const shown=items.slice(page*6,page*6+6);
 if(!shown.includes(selected))selected=shown[0];
 for(const i of shown){
  const b=document.createElement('button');b.dataset.item=i;
  b.setAttribute('aria-label',titles[i]);
  let img=thumbnail(i,who);
  b.innerHTML=(img?'<img alt="" src="'+img+'">':'<span>'+goods[i]+'</span>')+'<small>'+priceTag(i)+'</small>';
  b.classList.toggle('chosen',selected===i);b.classList.toggle('worn',has(i));
  b.onclick=()=>{selected=i;spin=.92;storeUI();describe(i)};
  $('merch').append(b)
 }
 equip();
 const i=selected;
 $('buy').disabled=!available(i);
 $('buy').classList.toggle('takeoff',has(i));
 $('buy').innerHTML=owned.includes(i)?(has(i)?'−':'✓'):(available(i)?'':'🔒 ')+priceTag(i)+(available(i)?' ✓':'');
 $('showcase').textContent=titles[i];
 $('tabs').lastElementChild.classList.toggle('notify',tabs[3].some((id,k)=>stats[k]>=needs[k]&&!owned.includes(id)));
}
function describe(i){
 const k=tabs[3].indexOf(i);
 say(names[i],()=>{if(!owned.includes(i))say(k>=0?available(i)?152:146+k:available(i)?102:regionOf(i)>=0?308:92)})
}
;[...$('tabs').children].forEach((b,i)=>b.onclick=()=>{tab=i;selected=-1;page=0;storeUI();say([87,306,307,156][i])});
;[...$('regions').children].forEach((b,i)=>b.onclick=()=>{region=i;selected=-1;storeUI();describe(selected)});
for(let [id,d] of [['prev',-1],['next',1]])$(id).onclick=()=>{let n=Math.ceil((tab===2?owned:tabs[tab]).length/6);page=(page+d+n)%n;storeUI();describe(selected)};
let boughtAt=-500,lastItem=-1;
$('buy').onclick=()=>{
 let i=selected;if(!available(i)||(lastItem===i&&performance.now()-boughtAt<350))return;
 let fresh=!owned.includes(i),r=regionOf(i);
 if(fresh){if(r>=0)crystals[r]-=prices[i];else money(-prices[i]);owned.push(i)}
 if(has(i)){looks[who]=looks[who].filter(n=>n!==i);say(131)}
 else{
  looks[who]=looks[who].filter(n=>!gear(i).includes(n));looks[who].push(i);
  win();spin=1;if(fresh)rain(24);
  say(r>=0&&has(18+r)&&has(23+r)?309:fresh?93:130)
 }
 lastItem=i;boughtAt=performance.now();save();storeUI();
 // After removing a piece show the real outfit, not the fitting preview.
 if(!has(i)){selected=-1;equip();selected=i}
};
$('shop').onclick=()=>{unlock();from=state;region=from==='rest'?previousRun.region:zone();tab=tabs[3].some((i,k)=>stats[k]>=needs[k]&&!owned.includes(i))?3:0;selected=-1;page=0;set('shop');storeUI();say(413)};
$('exitShop').onclick=()=>{hush();drag=null;roll=spin=0;selected=-1;set(from);equip()};
$('turn').onpointerdown=e=>{drag={x:e.clientX,roll};$('turn').setPointerCapture(e.pointerId)};
$('turn').onpointermove=e=>{if(drag)roll=drag.roll+(e.clientX-drag.x)*.019};
$('turn').onlostpointercapture=()=>drag=null;
$('change').onclick=()=>{unlock();set('pick');say(120)};
[...$('choose').children].forEach((b,i)=>b.onclick=()=>{unlock();who=i;equip();save();say(121+i);set('menu')});
[...$('modes').children].forEach((b,i)=>b.onclick=()=>{unlock();mode=i;equip();save();say(293+i)});
$('fresh').onclick=()=>{unlock();if(clock<resetUntil){resetUntil=0;lv=1;save();build();set('pick');say(126)}else{resetUntil=clock+7;say(125)}};
const titles=['Корона','Следопыт','Попугай','Щит','Звёздный пилот','Лесной страж','Карнавал','Диджей','Викинг','Чародей','Феникс','Бабочка','Ледяная броня','Магнит','Ракетные ботинки','Двойная монета','Дракон','Супергерой','Капитан','Водолаз','Страж солнца','Полярник','Лунный воин','Треуголка','Водолазный шлем','Фараон','Ушанка','Лунный шлем','Авиатор','Фея'];
function gems(){[...$('loot').children].forEach((b,i)=>b.classList.toggle('lit',i<diamonds.filter(d=>!d.visible).length))}
function money(n){total+=n;$('amount').textContent=total}
let jumpStart=-4,landing=-2,flipStart=-4,impact=-3,flashTime=-4,airHeld=false,lastDust=0,exitLean=0;
let rings=0,claimed=0,previousRun=null,openedAt=null;
const windHoop=new T.TorusGeometry(1,.083,8,36),glider=group(world);
for(const s of [-1,1]){
 const winglet=group(glider);winglet.scale.x=s;
 for(let i=0;i<4;i++){
   let sail=box(winglet,[0x0085de,0x04e8ed,0xffdb29,0xf35629][i],.32+i*.53,.86-i*i*.033,.07,.577,.173,1.22-i*.122,-.102*i);
   sail.rotation.x=-.19
 }
 tube(winglet,0x184062,[[s*.127,0,.064],[.68,.321,0],[1.77,.68,0]],.045)
}
box(glider,0xf23929,0,.828,0,.68,.283,1.42);
m(glider,starGeo,white,0,.82,.723,.177,.177,.1);
function airCourse(e){
 groundBeforeFlight(e);
 e.targets=[];
 for(let i=0;i<6;i++){
  const entry=group(stage,e.x+speed*(1.73+i*(1.19-.11*mode)),i%2?1.27+R()*.43:3.58+R()*.54,0);
  entry.rotation.y=1.03;
  const r=1.12-.093*mode;
  m(entry,windHoop,gold,0,0,0,r,r,r);
  for(let j=0;j<8;j++)ball(entry,white,r*sin(j*.7854),r*cos(j*.7854),0,.072);
  m(entry,starGeo,gold,0,0,0,.365,.365,.151).rotation.y=-1.05;
  e.targets.push(entry)
 }
}
function groundBeforeFlight(e){
 const p=group(stage,e.x,0,0);
 for(let i=0;i<3;i++)box(p,[teal,0x14ccff,gold][i],-.72+i*.277,.068+i*.131,0,.38,.188,1.6,.454);
 for(let y of [1.32,1.87])for(let s of [-1,1])box(p,white,s*.21,y,0,.586,.139,.123,-s*.59)
}
function propel(on){airHeld=on;$('air').classList.toggle('active',on)}
function flyCourse(e,dt){
 const t=clock-stamp;
 px+=dt*speed;
 if(t<.51){py=1.33*sin(t*3.08);vy=.38}
 else {vy+=(airHeld?17.1:-15.8)*dt;vy=clamp(vy,-4.73,4.73);py=clamp(py+dt*vy,.17,3.54);if(py===.17||py===3.54)vy=0}
 for(let target of e.targets)if(!target.userData.passed&&px>=target.position.x){
  target.userData.passed=true;
  if(Math.abs(target.position.y-py-.91)<1.02-mode*.096){
    target.visible=false;rings++;money(2+mode);tone(584+rings*81,1330,.39);spray(px,py+1,gold,13);flash('◎ '+rings+' / 6');
  }else combo=0
 }
 if(px>=e.end){
   if(rings>=3){bonus++;money(10);win();say(318)}
   else e.broken=true;
   e.done=true;set('run');propel(false);py=Math.max(1,py);vy=2.7;jumps=1;
 }
}
function flash(value){
 $('tip').textContent=value;$('tip').hidden=false;flashTime=clock
}
function trick(e){
 if(!e||!e.done||e.scored||e.type==='quiz')return;
 e.scored=true;
 if(e.broken)return;
 combo++;comboTop=Math.max(comboTop,combo);
 if(combo%3===0){
   let add=(mode+1)*Math.min(combo,12);
   money(add);flash('🔥 ×'+combo+'  +'+add+' 🪙');tone(750,1400,.39)
 }
}
function settle(){
 if(claimed)return;
 claimed=1;
 let matched=[0,1,2,3,4].find(i=>has(18+i)&&has(23+i)&&!medals.includes(i));
 if(matched!==undefined){medals.push(matched);money(50)}
 let found=diamonds.filter(d=>!d.visible).length;
 let earned=found+bonus+(perfect===5?1:0);
 crystals[runRegion]+=earned;
 const stars=1+Number(perfect===5)+Number(clean&&rings>=3);
 money(10+5*mode+(perfect===5?10:0));
 best=Math.max(comboTop,best);lv++;
 previousRun={region:runRegion,stars,earned,perfect,comboTop,coins:total-startCoins,prizes:prizes.slice(),matched};
 save();
 $('report').innerHTML='<b>'+('★'.repeat(stars))+('☆'.repeat(3-stars))+'</b>  🪙 +'+previousRun.coins+'  💎 +'+earned+'  🧠 '+perfect+'/5'+(matched!==undefined?' 🏅':'');
 openedAt=null;$('chest').hidden=false;$('chest').classList.remove('opened');
 $('chest').innerHTML='<span>👇</span>';say(324)
}
function openChest(){
 if(state!=='reward'||openedAt!==null)return;
 openedAt=clock;
 const {matched,stars,perfect,prizes,earned}=previousRun;
 $('chest').classList.add('opened');
 $('chest').innerHTML='<b>'+('★'.repeat(stars))+('☆'.repeat(3-stars))+'</b><strong>'+
   (matched!==undefined?'🏅 +50':prizes.length?'🎁 '+prizes.map(id=>goods[id]).join(' '):'💎 +'+earned)+'</strong>';
 spray(finish,1.1,gold,37);win();rain(65);
 say(matched!==undefined?310:perfect===5?313:prizes.length?421:314)
}
$('chest').onclick=openChest;
const dustGeo=new T.IcosahedronGeometry(1,0),particles=Array.from({length:56},()=>{
 const o=m(world,dustGeo,gold,0,0,0,.1,.1,.1);o.visible=false;return o
});
let speck=0;
function spray(x,y,c,n=8){
 for(let i=0;i<n;i++){
 let v=particles[speck++%particles.length],rare=n>8;
 v.material=mats[c]??=new T.MeshStandardMaterial({color:c});v.visible=true;
 v.position.set(x,y,.4+R()*.59);
 v.userData={x:(R()-.63)*(rare?8:3.5),y:R()*(rare?7:2.6),t:clock,life:.2+R()*.28,size:(rare?.16:.083)*(.65+.85*R())}
 }
}
function moveParticles(dt){
 for(let p of particles){if(!p.visible)continue;
 let a=p.userData,f=1-(clock-a.t)/a.life;
 if(f<=0||state==='shop'){p.visible=false;continue}
 if(state==='pause')continue;
 a.y-=dt*15;p.position.y+=dt*a.y;p.position.x+=dt*a.x;p.rotation.z+=dt*6.4;p.scale.set(a.size*f,a.size*f*.8,a.size*f)
 }
}
// The palms meet the grip in world space even as the torso twists on the pendulum.
const forearm=new T.Vector3(),targetHand=new T.Vector3();
function holdBar(hand,k,yaw){
 const x=.61,z=-k*.343;
 targetHand.set(x*cos(yaw)-z*sin(yaw),1.288,x*sin(yaw)+z*cos(yaw)).sub(hand.position);
 const stretch=targetHand.length()/.328;
 hand.scale.y=stretch;
 forearm.set(.128*k,-.322*stretch,.023);
 hand.quaternion.setFromUnitVectors(forearm.normalize(),targetHand.normalize())
}
const dais=[-1,1].map(s=>{
 let d=group(world);
 for(let j=0;j<3;j++)m(d,cylinder,[0x154065,gold,0x32b5b4][j],0,-.27+j*.103,0,1.01-j*.048,.122,1.01-j*.048);
 return d
});
function animateCharacter({s,c,menu,run,riding,sliding,select,shop,scale,off,delta}){
 const flying=s==='flight',swing=s==='swing',inAir=py>0&&run,crash=s==='fall',rushNow=burst>0&&run;
 const mount=run?events.find(e=>e.type==='ride'&&!e.done):null;
 const boarding=mount?clamp(1-(mount.x-px)/(speed*.53),0,1):0;
 const departing=inAir&&fly>0?clamp((fly-.48)/.37,0,1)**2:0;
 const gait=steps*2.85,hop=clock-jumpStart,settling=clamp((c-landing)/.234,0,1),tuck=sin(pi*settling);
 const flip=clamp((c-flipStart)/.61,0,1),fold=sin(flip*pi);
 const grounded=run&&!inAir&&!sliding&&!rushNow&&!boarding;
 const pre=clamp(hop/.171,0,1),lift=sin(pre*pi);
 const weight=sliding?sin(Math.min(1,slide/.17)*pi*.5)*clamp((.88-slide)/.11,0,1):0;
 let squash=grounded?tuck*.257+Math.max(0,cos(gait*2))*.07:inAir?-.135*lift+.192*fold:menu?sin(c*3.62)*.017:0;
 if(crash)squash=.2;
 hero.scale.set(scale*(1+.34*squash),scale*(1-squash),scale);
 spin=Math.max(0,spin-delta*1.65);
 let yaw=shop?roll+.27+.16*sin(c)+Math.PI*2*(1-spin)**2:menu?.26*sin(c*1.32):s==='quiz'||s==='pass'?.15:1.13;
 if(grounded)yaw+=sin(gait)*.116;
 if(inAir)yaw-=.27*fold;
 const hang=sin(travel*2.35);
 if(swing)yaw=1.33+.102*hang;
 if(inAir&&departing)yaw+=departing*.23;
 if(s==='reward'){
   const celebration=openedAt===null?0:c-openedAt;
   yaw=celebration?.22+.28*sin(c*6):1.11;
   hero.position.y+=Math.abs(sin(celebration*5.7))*Math.max(0,1.2-celebration);
 }
 const tiltZ=sliding?1.19*weight:rushNow?-.86*clamp(burst*7,0,1)*clamp((.436-burst)*11,0,1):riding?-tilt*.66:swing?angle*.94+hang*.264:flying?vy*.053:boarding?-.27*sin(pi*boarding):inAir?-2*pi*flip+.207*vy/9+departing*exitLean:crash?-2.7*clamp(c-stamp,0,1):0;
 hero.rotation.z=tiltZ;
 // Keep the pivot on the hips for a somersault; pivot at the hands on the rope.
 const pivot=sliding?.83:swing?1.288:inAir?.83+.458*departing:rushNow?.76:0;
 hero.position.x+=pivot*sin(tiltZ);
 hero.position.y+=pivot*(1-cos(tiltZ));
 if(swing||departing){
   const reach=.61*(swing?1:departing);
   hero.position.x-=reach*cos(tiltZ);hero.position.y-=reach*sin(tiltZ)
 }
 if(boarding)hero.position.y=py*(1-boarding)+1.77*boarding+.99*sin(pi*boarding);
 if(sliding){hero.position.y-=.162*weight;hero.scale.multiplyScalar(1-.176*weight)}
 if(grounded)hero.position.y+=.078*(1-cos(2*gait))-.045;
 if(menu)hero.position.y+=select||shop&&innerWidth>innerHeight?.22*scale:-.048;
 if((riding||sliding||rushNow)&&state!=='pause'&&c-lastDust>.068){
   lastDust=c;spray(px-(riding?1.08:.41),rushNow?.59:.1,rushNow?0x63eaff:0xffdd94,rushNow?5:3)
 }
 for(let [i,[actor,skull,hands,feet,tongue,ribbon]] of actors.entries()){
  let phase=c+i*1.7;
  actor.rotation.y=select?(i?-1:1)*.34+.1*sin(phase):yaw;
  actor.rotation.x=grounded?.182+.048*cos(2*gait):inAir?.19+.246*fold:0;
  actor.rotation.z=menu?.043*sin(phase*1.9):0;
  skull.rotation.y=menu?.14*sin(phase*1.33):-.22-(grounded?.141*sin(gait):0);
  skull.rotation.x=grounded?-.118+.037*sin(2*gait):inAir?-.094*vy/8+fold*.35:menu?.052*sin(phase*3.7):riding?-.176:0;
  skull.rotation.z=menu?.075*sin(phase*2):riding?tilt*.24:sliding?-.63*weight:0;
  const blink=1-.939*Math.pow(Math.max(cos(phase*1.69),0),190);
  for(let side=0;side<2;side++){
   const k=side?1:-1,z=gait+pi*side,sweep=sin(z),hand=hands[side],foot=feet[side];
   (i===1?eyes:catEyes)[side].scale.y=blink;
   foot.position.y=.395;
   foot.position.z=0;
   if(grounded){
    // Backward stance then a bent, lifted recovery. The feet travel opposite the shoulders.
    const recoil=Math.max(0,-cos(z));
    foot.rotation.x=sweep*.897+.29*recoil;
    foot.position.y=.407+.156*recoil-.098*sweep*sweep;
    foot.position.z=-.102*sweep;
   }else foot.rotation.x=riding?-.88+.09*cos(gait):boarding?-.86-.38*sin(pi*boarding)*k:sliding?-1.15*k:inAir?-k*(.72+.16*vy/8)-.47*fold:swing?-.42+.456*hang+k*.325:flying?.34+.28*k:0;
   foot.rotation.z=riding||boarding?k*.5:inAir?k*.26:0;
   hand.rotation.y=0;hand.scale.y=1;
   hand.rotation.x=grounded?-sweep*1.14-.32:riding?-1.2+.11*sin(gait):boarding?-1.3:inAir?k*1.09-.38-.55*departing:flying?-.32:sliding?.95:rushNow?k*1.52:0;
   hand.rotation.z=flying?k*1.9:inAir?k*(1.45-.83*fold):menu&&side===(i?1:0)&&!shop?k*(1.74+.58*sin(phase*5)):s==='reward'&&openedAt!==null?k*(2.25+.41*sin(phase*7)):k*.14;
   if(swing)holdBar(hand,k,yaw)
  }
  tongue.rotation.x=.248*sin((run?gait:c*4)+i)+.17*fold;
  tongue.rotation.y=.27*sin(c*3+i);
  ribbon.rotation.x=.18*sin(c*11);
  const back=fittings[i].back.children[0];
  if(back&&[11,16,29,10,12].some(t=>looks[i].includes(t)||shop&&selected===t)){
    back.children.forEach((v,j)=>v.rotation.y=(j?1:-1)*(.46+.412*sin(c*(flying?14:run?10:4.7))));
  }
 }
 for(const [i,d] of dais.entries()){
  d.visible=select||shop&&i===who;
  d.position.set(hero.position.x+(i?off:-off)*scale,hero.position.y-.028,0);
  d.scale.setScalar(scale*(select?.91:1.04));
  d.children[2].material=mats[who===i?0x32b5b4:0x154065]
 }
 glider.visible=flying;glider.position.set(px,py+1.23,-.072);glider.rotation.z=tiltZ;
 moveParticles(delta);
}

function build(){
 startCoins=total;perfect=comboTop=bonus=0;clean=true;prizes=[];runRegion=zone();claimed=rings=0;flipStart=landing=jumpStart=-5;propel(false);

 if(stage){for(const section of solids.children)section.children[0].geometry.dispose();world.remove(stage)}
 stage=group(world);solids=group(stage);events=[];coins=[];theme=palettes[(lv-1)%5];$('sky').style.filter=theme[4];
 jumpBuffer=magnet=collected=0;boost=false;shield=has(3);diamonds=[];slide=burst=cool=chain=fly=tilt=held=0;equip();
 let col=[teal,0xc72861,0x7131cc,0xf13917,0x184ed0][(lv-1)%5];cape.material=scarf.children[0].material=mats[col]??=new T.MeshStandardMaterial({color:col});
 let last=-16;speed=[5.48,6.32,7.24][mode]+Math.min(.69,.065*(lv-1));px=py=vy=jumps=miss=combo=0;current=null;quizNo=0;
 function add(x,y){let c=coin.clone();c.position.set(x,y,0);stage.add(c);coins.push(c)}
 function event(type,x,linked=false){
 let e={x,type,end:x,done:false};events.push(e);
 if(type==='quiz'){for(let i=0;i<3;i++)add(x-4+i,.88);
 for(let d of [-1,1]){box(solids,0x59607c,x+d*1.76,1.18,-.89,.5,2.4,.51);box(solids,gold,x+d*1.76,2.4,-.89,.64,.24,.64);m(solids,starGeo,gold,x+d*1.76,2.89,-.88,.364,.364,.29)}
 return}
 if(type==='flight'){
 ground(last,x);last=e.end=x+speed*(1.73+5*(1.19-.11*mode)+.78);
 airCourse(e);return
 }
 if(type==='ride'){
  e.end=x+speed*1.35*(9.8+mode*.8);
  for(let u=x;u<e.end;u+=2.45){add(u,2.52);block(solids,0xffc44a,u,.033,.78,.712,.024,.185)}
  return
 }
 if(type==='gate'){
  box(solids,0x354261,x,2.15,-1,1.055,4.33,.55);
  for(let i=0;i<4;i++){box(solids,i%2?0x5d5481:0x435089,x,1.59+i*.827,0,1.17,.836,2.55)}
  box(solids,gold,x,1.18,0,1.33,.167,2.68);
  for(let j of [-1,1])box(solids,0x2aeeff,x+j*.165,1.974,1.325,.55,.16,.126,j*.648);
  for(let j=-1;j<2;j++)add(x+j*.8,.51);return
 }
 if(type==='wall'){
  e.wall=group(stage,x,0,0);
  for(let j=0;j<5;j++)box(e.wall,j%2?0x4ce4fb:0x6155ea,0,j*.9+.44,0,1.12,.916,1.49);
  for(let j of [-1,1])box(e.wall,gold,.079*j,1.634+j*.317,.866,.24,.822,.149,-.45);
  return
 }
 if(type==='rock'){
  e.rock=m(stage,rockGeo,0x725046,x,.73,0,1,1,1);
  for(let j=-1;j<=1;j++)add(x+j*.95,2.44-.38*j*j);
  return
 }
 if(type==='water'||type==='vine'){
 if(!linked)ground(last,x);
 last=e.end=x+(type==='water'?speed*(.415+mode*.059):5.2);
 if(type==='vine'){e.rope=group(stage,x+2.6,7.23,0);
 m(e.rope,cylinder,0x13623c,0,-2.61,0,.063,5.22,.063);
 for(let i=1;i<=5;i++)ball(e.rope,0x74c81d,i%2?.131:-.131,-i+.29,0,.114,.28,.089,i%2?-.76:.76);
 ball(e.rope,gold,0,-5.22,0,.142);
 m(e.rope,cylinder,0x713720,0,-5.22,0,.064,.91,.064).rotation.x=pi/2;
 for(let d of [-1,1])ball(e.rope,gold,0,-5.22,.452*d,.088);e.rope.rotation.z=-.52}
 }else if(type==='log'){
 m(solids,cylinder,0x803618,x,.46,0,.495,2.37,.495).rotation.x=pi/2;
 for(let i=0;i<4;i++)m(solids,cylinder,i%2?0xa44921:0xffc15e,x,.46,1.195+i*.011,.415-.1*i,.022,.415-.1*i).rotation.x=pi/2;
 for(let j of [-1,1])box(solids,0xffd827,x+j*.155,1.3,0,.453,.139,.118,-j*.62)
 }else if(type==='spring'){
 ball(solids,white,x,.334,0,.31,.375,.31);ball(solids,red,x,.629,0,.797,.366,.72);
 for(let j=-1;j<2;j++)ball(solids,white,x+j*.441,.743,.66-Math.abs(j)*.123,.122,.11,.061)
 }
 let n=type==='vine'?7:type==='spring'?6:4;
 for(let i=0;i<n;i++){let f=i/(n-1);add(x+(type==='vine'?5.2*f:type==='spring'?f*4.8:type==='water'?f*2.35:f*2.2-1.1),type==='vine'?2.66-.616*sin(pi*f):type==='spring'?1.9+2.26*sin(pi*f):1.66+.89*sin(pi*f))}
 }
 for(let j=0;j<4;j++)add(2+j*.979,.86);
 const routes=[
 ['log','ride','quiz','gate','vine','quiz','wall','water','quiz','spring','log','quiz','vine','quiz'],
 ['gate','wall','quiz','water','gate','quiz','ride','quiz','vine','gate','quiz','spring','log','quiz'],
 ['rock','log','quiz','ride','quiz','rock','wall','quiz','vine','rock','quiz','gate','water','quiz'],
 ['wall','spring','quiz','gate','wall','quiz','ride','quiz','wall','rock','quiz','vine','gate','quiz'],
 ['vine','gate','quiz','rock','wall','quiz','ride','quiz','vine','water','quiz','spring','vine','quiz']];
 let route=routes[(lv-1)%5].slice();
 for(let j=0;j<route.length;j++)if(['log','water','spring'].includes(route[j]))route[j]=pick(['water','spring','log','rock','gate','wall']);
 route.splice(route.lastIndexOf('quiz'),0,'flight');
 // Add combinations with a short approach to the second obstacle.
 for(let n=0;n<mode+1;n++){
  let idx=route.lastIndexOf('quiz',route.length-3-n*3);
  if(idx<0)idx=1;
  route.splice(idx,0,...pick([['log','gate'],['gate','rock'],['wall','log'],['water','wall']]))
 }
 let x=11;
 for(let [index,t] of route.entries()){
  event(t,x);
  let e=events.at(-1);
  if(t==='vine'){
   e.double=true;
   // Space the ropes by flight time so the transfer can be seen at every speed.
   let prior=e;
   for(let j=0;j<(mode===2?2:1);j++){
    event('vine',prior.end+speed*.417,true);
    prior.next=events.at(-1);prior=prior.next;prior.first=e
   }
  }
  if(['log','water','spring','rock','vine','gate','wall'].includes(t)&&diamonds.length<3){
   let g=m(stage,gemGeo,0x13edff,x+(t==='vine'?4.7:t==='spring'?2.19:t==='wall'||t==='gate'?-2.8:.35),t==='gate'||t==='wall'?1.07:t==='vine'?2.35:4.22,0,.91,1.18,.87);
   m(g,gemGeo,white,-.074,.136,.235,.198,.22,.21);diamonds.push(g)
  }
  const next=route[index+1],rapid=['water','log','wall','gate','rock'].includes(t)&&['water','log','wall','gate','rock'].includes(next);
  const gap=rapid&&mode>0?(mode===1?1.31:1.074):t==='quiz'?2.41:t==='vine'||t==='spring'?2.12:2.02-.16*mode;
  x=events.at(-1).end+speed*(gap+R()*.2)+.55
 }
 gems();
 finish=x;ground(last,x+17);treasure(x);
 for(let j=-6;j<x+12;j+=10+R()*11)palm(j,-.41,.7+R()*.73);
 for(let j=-4;j<x+12;j+=.55+R()*1.34){let h=.25+R()*.71;for(let i=-1;i<=1;i++)block(solids,i?0x0d8858:0x42a836,j+i*.19,h*.22,-1.7,.22,h*.87,.29,-i*.78)}
 // Cull scenery a short section at a time instead of drawing the entire island.
 const sections=new Map();
 for(const object of [...solids.children]){
  const key=Math.floor(object.position.x/14);
  if(!sections.has(key))sections.set(key,group(solids));
  sections.get(key).add(object)
 }
 for(const section of sections.values())bake(section);
 $('level').textContent=lv;money(0)
}
let audio,buf=[],src,seq=0;
function unlock(){if(!audio)audio=new(window.AudioContext||window.webkitAudioContext)();audio.resume()}
function hush(){seq++;if(src){src.onended=null;src.stop();src=null}}
async function say(id,done){
 voice=id;hush();if(!audio)return;let n=seq;
 try{let b=await(buf[id]??=audio.decodeAudioData(Uint8Array.from(atob(voices[id]),c=>c.charCodeAt(0)).buffer));if(n!==seq)return;
 src=audio.createBufferSource();src.buffer=b;src.connect(audio.destination);src.onended=()=>{src=null;if(n===seq)done?.()};src.start()}catch{done?.()}
}
function tone(f,end,d=.16,delay=0,vol=.065,type='sine'){
 if(!audio)return;let osc=audio.createOscillator(),g=audio.createGain(),t=audio.currentTime+delay;osc.type=type;osc.frequency.setValueAtTime(f,t);osc.frequency.exponentialRampToValueAtTime(end,t+d);g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.0001,t+d);osc.connect(g);g.connect(audio.destination);osc.start(t);osc.stop(t+d)
}
function win(){[523,659,784,1047,1319].forEach((f,i)=>tone(f,f,.52,i*.093))}
function rain(n){for(let j=0;j<n;j++){let i=document.createElement('i');i.style.cssText='top:-8%;left:'+R()*100+'%;background:'+pick(['#ffdb23','#41dcfc','#ff516c','#a0ff20'])+';--dx:'+(R()-.5)*32+'vw;animation-delay:'+R()*.53+'s';$('conf').append(i);setTimeout(()=>i.remove(),2400)}}
function set(s){
 state=s;stamp=clock;let playing=s==='run'||s==='swing',quiz=s==='quiz'||s==='pass',base=s==='rest'||s==='menu';
 $('go').hidden=!base&&s!=='pause'&&s!=='pick';$('again').hidden=!playing&&s!=='quiz'&&s!=='ride';
 $('jump').hidden=!playing;$('reset').hidden=s!=='pause';$('veil').hidden=!quiz&&s!=='pause';$('cards').hidden=$('question').hidden=!quiz;
 $('listen').hidden=['pass','swing','reward','shop','fall'].includes(s);$('listen').style.right=base||s==='pick'?'3%':'';
 $('jump').classList.remove('hint','release');
 $('duck').hidden=$('bolt').hidden=s!=='run';
 $('left').hidden=$('right').hidden=$('meter').hidden=s!=='ride';
 $('choose').hidden=s!=='pick';document.body.classList.toggle('selecting',s==='pick');
 $('modes').hidden=$('tools').hidden=$('change').hidden=$('fresh').hidden=!base;
 $('loot').hidden=!playing;$('market').hidden=s!=='shop';$('track').hidden=s==='shop';
 document.body.dataset.state=s;
 $('air').hidden=s!=='flight';
 if(s==='flight')$('again').hidden=false;
 if(s!=='flight')propel(false);

 $('turn').hidden=s!=='shop';$('brand').hidden=s!=='pick';
 $('report').hidden=s!=='rest';$('tip').hidden=true;$('streak').hidden=!playing;
 if(!base)resetUntil=0
}
const opts=[...$('cards').children],star='<svg viewBox="0 0 100 100"><path d="M50 4 64 34 97 38 73 62 79 95 50 79 21 95 27 62 3 38 36 34Z" fill="#ffce0b" stroke="#f78c00" stroke-width="5" stroke-linejoin="round"/></svg>';
let qid,sequence=[],subject=0;
function repeatQ(){
 if(state!=='quiz')return;
 let n=0;function next(){if(state==='quiz'&&n<sequence.length)say(sequence[n++],next)}next()
}
let translation;
function math(){
 const rand=(a,b)=>a+Math.floor(R()*(b-a+1)),num=x=>x<=20?161+x:304+x;
 const sets=[[[194,13],[195,13],[196,11],[202,3]],[[345,27],[346,7],[347,15]],[[348,7],[349,17],[350,24]]];
 let a,text='',x,y,z;
 const kind=(lv-1)%4;
 if(kind===3){let [id,ans]=pick(sets[mode]);sequence=[id];a=ans}
 else if(kind===1){
  let d=rand(2,mode===0?5:7);x=rand(1,(mode?36:20)-3*d);y=x+d;z=y+d;a=z+d;
  if(mode===2){z=y+d+1;a=z+d+2}
  else if(mode===0){[x,y,z,a]=[a,z,y,x]}
  else {x+=3*d;y=x-d;z=y-d;a=z-d}
  text=[x,y,z,'?'].join(' · ');sequence=[185,num(x),num(y),num(z)]
 }else if(kind===2){
  a=rand(4+mode*4,13+mode*5);y=rand(2,(mode?35:20)-a);text='? + '+y+' = '+(a+y);sequence=[186,198,182,num(y),187,num(a+y)]
  if(mode===2){z=rand(4,11);text='? + '+y+' − '+z+' = '+(a+y-z);sequence=[186,198,182,num(y),183,num(z),187,num(a+y-z)]}
 }else{
  x=rand(7+mode*6,14+mode*5);y=rand(4,(mode?32:20)-x);z=rand(3,x+y-2);a=x+y-z;text=x+' + '+y+' − '+z;sequence=[184,num(x),182,num(y),183,num(z)]
  if(mode===2){let d=rand(3,8);a+=d;text+=' + '+d;sequence.push(182,num(d))}
 }
 return [a,text,...[a-1,a+1,a-2,a+2].filter(v=>v>=0&&v<=40).sort(()=>R()-.5).slice(0,mode===2?3:2)]
}
function quiz(){
 wrong=0;subject=(quizNo++ + lv-1)%5;translation=null;
 let data,visual='';
 if(subject===0){let [a,txt,...other]=math();data=[a,...other];visual=txt}
 else{
  const k=subject+'-'+mode,pool=mode?challenges.filter(r=>r.subject===subject&&r.mode===mode):topics.filter(row=>row[0]===subject&&row[1]===2).map(row=>({voice:row[2],choices:row.slice(3),translation:subject===3?275+row[2]-239:null}));
  if(!deck[k]?.length)deck[k]=pool.map(r=>r.voice).sort(()=>R()-.5);
  let id=deck[k].pop(),row=pool.find(r=>r.voice===id);sequence=[id];data=row.choices;translation=row.translation;
 }
 qid=sequence[0];let correct=data[0];answers=data.slice();
 for(let i=answers.length-1;i>0;i--){let j=Math.floor(R()*(i+1));[answers[i],answers[j]]=[answers[j],answers[i]]}
 right=answers.indexOf(correct);
 $('question').textContent=['🧮','🇷🇺','🌍','🇬🇧','📚'][subject]+' '+visual;
 $('cards').classList.toggle('three',answers.length===3);
 $('cards').classList.toggle('four',answers.length===4);
 opts.forEach((b,i)=>{b.hidden=i>=answers.length;b.className='';b.textContent=answers[i]??''});
 set('quiz');repeatQ()
}
function answer(i){
 if(state!=='quiz'||i<0||i>=answers.length)return;
 if(i!==right){tone(255,182);wrong++;opts[i].className='bad';setTimeout(()=>opts[i].classList.remove('bad'),350);if(wrong>=4+mode)opts[right].className='glow';say(wrong>=4+mode?16:15,repeatQ);return}
 if(wrong===0)perfect++;record(3);set('pass');money(has(15)?10:5);opts[i].className='glow';win();say(subject===3?translation:pick([12,13]));rain(22)
}
opts.forEach((el,i)=>el.onclick=()=>answer(i));
let magnet=0,collected=0,beat=0,note=0;
let jumpBuffer=0,steps=0,boost=false;
function jump(){
 if(state==='swing'){
  if(travel<.19)return;
  if(!releaseWindow()){fail(current);return}
  let old=current;old.done=true;if(!old.counted){old.counted=true;record(1)}miss=0;set('run');vy=5.1;jumps=1;
  fly=.85;exitLean=angle*.94+sin(travel*2.35)*.264-.116;old.rope.rotation.z=angle;trick(old);tone(490,1044,.37);
  if(old.next){
   chain=1;old.next.warned=true;
   const dt=(old.next.x-px)/(speed*1.24);
   const targetY=7.23-5.22*cos(.521)-1.288;
   vy=(targetY-py)/dt+9.3*dt;
  }
  else {spray(px,py+1,gold,10);jumpStart=clock}
  return
 }
 if(state!=='run'||slide>0||chain)return;
 if(jumps>=(has(14)?3:2)){jumpBuffer=.14;return}
 jumpStart=clock;if(jumps){flipStart=clock;spray(px,py+.12,0xffcb24)}else spray(px,0,0xffddaa,5);vy=jumps?7.31:8.95;jumps++;tone(jumps===1?305:490,996,.31,0,.099,'triangle')
}
function duck(){if(state!=='run'||chain)return;flipStart=-5;slide=.87;vy=-15;py=0;jumps=0;boost=false;tone(444,115,.32)}
function rush(){if(state!=='run'||chain||cool>0)return;burst=.42;cool=.95;tone(128,1521,.33,0,.11,'triangle')}
function steer(d){if(state!=='ride')return;tilt=clamp(tilt+d*.48,-1.25,1.25);tone(325,555,.08)}
function releaseWindow(){return angle>[.226,.297,.362][mode]&&sin(travel*2.35)>-.08}
function launch(){
 unlock();
 if(state==='pick'){set('menu');say(121+who);return}
 if(state==='pause'){set(before);stamp=resumeStamp;if(before==='flight')say(415);else if(before==='quiz')repeatQ();else if(before==='swing')say(83);else if(before==='ride')say(109);else say(17);return}
 if(state==='menu'||state==='rest'){build();set('run');say(97+(lv-1)%5);combo=0;miss=0}
}
function pause(){
 if(state==='pause'){launch();return}
 if(!['run','quiz','swing','ride','flight'].includes(state))return;before=state;resumeStamp=stamp;hush();set('pause')
}
$('reset').onclick=()=>{hush();save();build();set('pick');say(120)};
$('again').onclick=pause;$('go').onclick=launch;
$('listen').onclick=()=>{unlock();if(state==='quiz')repeatQ();else say(state==='flight'?415:state==='pick'?422:state==='menu'?414:state==='ride'?109:state==='run'?(events.find(e=>!e.done)?.prompt??105):17)};
let origin;
addEventListener('pointerdown',e=>{
 let button=e.target.closest('button');if(state==='flight'&&!button){propel(true);return}
 if(button){if(button===$('jump'))jump();else if(button===$('duck'))duck();else if(button===$('bolt'))rush();else if(button===$('left'))steer(-1);else if(button===$('right'))steer(1);return}
 if(state==='ride')steer(e.clientX<innerWidth/2?-1:1);
 else if(state==='swing'||e.pointerType==='mouse')jump();
 else if(state==='run')origin=[e.clientX,e.clientY,e.pointerId]
});
addEventListener('pointerup',e=>{if(state==='flight')propel(false);if(origin&&e.pointerId===origin[2]){let dx=e.clientX-origin[0],dy=e.clientY-origin[1];origin=null;if(state==='run'){if(dy>29&&dy>dx)duck();else if(dx>32)rush();else jump()}}});
addEventListener('pointercancel',()=>{origin=null;propel(false)});
addEventListener('keyup',e=>{if(['Space','ArrowUp'].includes(e.code))propel(false)});
addEventListener('keydown',e=>{if(e.repeat)return;
 if(state==='reward'&&['Enter','Space'].includes(e.code)){e.preventDefault();openChest();return}
 if(state==='flight'&&['Space','ArrowUp'].includes(e.code)){e.preventDefault();propel(true);return}
 if(['Escape','KeyP'].includes(e.code))pause();
 else if(e.code==='ArrowDown'||e.code==='KeyS')duck();
 else if(e.code==='KeyD'||e.code==='ShiftLeft')rush();
 else if(['Space','ArrowUp','Enter'].includes(e.code)){e.preventDefault();if(!$('go').hidden)launch();else jump()}
 else if(e.code==='ArrowLeft'||e.code==='ArrowRight'){
 let d=e.code==='ArrowLeft'?-1:1;if(state==='ride')steer(d);else if(state==='run'&&d>0)rush();else answer(d<0?0:answers.length-1)
 }else if(['Digit1','Digit2','Digit3','Digit4'].includes(e.code))answer(Number(e.key)-1)
});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&state!=='pause')pause()});
function fail(e){
 clean=false;combo=0;impact=clock;flipStart=-5;e.broken=true;
 spray(px,py+.5,e.type==='water'||e.type==='vine'?0x2ad5ff:0xff8238,12);
 if(shield){
 shield=false;say(104);e.done=true;
 if(e.next){e.next.done=true;if(e.next.next)e.next.next.done=true}
 if(e.wall)e.wall.visible=false;if(e.rock)e.rock.visible=false;
 px=(e.next?.next||e.next||e).end+.6;py=1;vy=3;jumps=1;miss=0;set('run');return
 }
 current=e.first||e;miss++;combo=0;set('fall');tone(338,79,.54);say(96)
}
function advance(dt){
 if(['shop','pick','pause','menu','rest','quiz'].includes(state))return;
 let age=clock-stamp;
 if(state==='pass'){if(age>1.32&&(!src||subject!==3||age>4)){set('run');vy=7.5;jumps=1}return}
 if(state==='reward'){
 if(openedAt===null){
  stash.rotation.z=.036*sin(age*21);
  if(age>2.65)openChest();
  return
 }
 const elapsed=clock-openedAt;
 stash.rotation.z=0;
 top.rotation.x=-Math.min(1,elapsed*2.7)*1.72;token.visible=true;
 token.position.y=.79+Math.min(1,elapsed*1.6)*1.55+.47*sin(pi*clamp(elapsed*1.6,0,1));token.rotation.y=elapsed*3;
 if(elapsed>2.95){
  $('chest').hidden=true;build();set('rest');
  if(previousRun.prizes.length)say(323);else if((lv-1)%5===0)say(8)
 }
 return
 }
 let e=events.find(o=>!o.done),dist=e?e.x-px:999,kind=e?.type;
 if(state==='fall'){
 py-=dt*4;if(age>1.06){
 const prev=events[events.indexOf(current)-1];
 px=Math.max(current.x-speed*1.65,prev?prev.end+1:0);py=vy=jumps=slide=burst=cool=fly=chain=0;current.done=false;current.ducked=false;
 if(current.rope)current.rope.rotation.z=-.52;
 for(let next=current.next;next;next=next.next){next.done=false;next.rope.rotation.z=-.52}
 if(current.type==='ride')current.warned=false;
 set('run');current.warned=false;boost=false}return
 }
 if(state==='flight'){flyCourse(e,dt);return}
 if(state==='ride'){
 rideT+=dt;px+=dt*speed*1.35;steps+=dt*speed*1.35;
 let wave=sin(rideT*3.1),push=(.7+.117*mode)*rideDir;
 if(rideT>1.1){tilt+=dt*(push+(.19+.067*mode)*wave+.15*tilt);}
 if(rideT>grace){rideDir*=-1;grace+=1.36+R()*1.23}
 if(Math.abs(tilt)>1){held+=dt;if(held>.43-.053*mode){fail(e);return}}else held=0;
 if(px>=e.end){record(0);e.done=true;py=1.69;vy=4.72;jumps=1;miss=0;set('run');win();money(8);say(112)}
 return
 }
 if(state==='swing'){
 travel+=dt*(1.04+.095*mode);
 angle=-.521*cos(travel*2.35);
 current.rope.rotation.z=angle;px=current.x+2.6+5.22*sin(angle);
 py=7.23-5.22*cos(angle)-1.288;

 return
 }
 slide=Math.max(0,slide-dt);burst=Math.max(0,burst-dt);cool=Math.max(0,cool-dt);fly=Math.max(0,fly-dt);
 if(e&&dist<speed*2.22&&dist>0&&!e.warned&&kind!=='quiz'){
 e.warned=true;e.prompt=({log:3,water:4,spring:5,flight:419,vine:e.double?94:82,rock:95,gate:85,ride:108,wall:86})[kind];
 if((lv===1||miss>0)&&!src)say(e.prompt)
 }
 let step=dt;
 px+=step*speed*(burst>0?1.98:fly>0?1.24:1);steps+=step*speed;
 if(py>0||vy>0){vy-=step*18.6;py=Math.min(4.3,py+step*vy);if(py>=4.3)vy=0;
 if(py<=0){landing=clock;flipStart=-5;spray(px,.012,0xfde589,6);tone(132,49,.136,0,.052);py=vy=jumps=0;boost=false;if(jumpBuffer>0)jump()}}
 jumpBuffer-=dt;
 if(e){
 if(kind==='quiz'&&px>=e.x-.79){e.done=true;py=vy=jumps=slide=burst=0;quiz();return}
 if(kind==='flight'&&px>=e.x){current=e;set('flight');slide=burst=vy=py=0;say(315);return}
 if(kind==='ride'&&px>=e.x){current=e;set('ride');tilt=held=rideT=py=vy=slide=burst=0;grace=3.55;rideDir=pick([-1,1]);say(109);return}
 if(kind==='gate'&&px>=e.x-.74&&px<e.x+.69){if(slide<=0){fail(e);return}if(!e.ducked){e.ducked=true;slide=Math.max(slide,.54);record(4)}}
 if(kind==='wall'&&px>=e.x-.75){if(burst<=0){fail(e);return}cool=Math.min(.29,cool);e.wall.visible=false;spray(e.x,1.51,0x68dffc,25);impact=clock;e.done=true;miss=0;record(5);rain(9);tone(285,43,.43);money(2)}
 if(kind==='spring'&&px>=e.x-.55){e.done=true;vy=11.4;py=Math.max(.9,py);jumps=1;boost=true;tone(180,1200,.55)}
 if(kind==='log'&&px>=e.x-.5&&px<e.x+.54&&py<.74){fail(e);return}
 if(kind==='rock'){
 let dx=dist*1.58;e.rock.position.x=e.x+dist*.58;e.rock.rotation.z=-dx*1.3;
 if(Math.abs(dx)<.77&&py<1.24){fail(e);return}}
 if(kind==='vine'&&px>=e.x&&(py>.1||chain)){current=e;set('swing');
 if(!chain&&!e.taught){e.taught=true;if(!stats[1])say(83)}
 travel=chain=fly=slide=burst=0;flipStart=-5;angle=-.52;tone(390,980,.48);return}
 if((kind==='vine'||kind==='water')&&px>=e.x+.085&&px<=e.end-.07&&py<=0){fail(e);return}
 if(px>e.end+.55){e.done=true;miss=0}
 }
 if(px>=finish-1.42){set('reward');py=0;settle()}
}
function update(dt){
 const e=events.find(o=>!o.done);
 advance(dt);trick(e)
}
let W,H,view;
function resize(){
 let a=innerWidth/innerHeight;H=clamp(14.5/a,8.2,15);W=H*a;view=W;
 renderer.setPixelRatio(Math.min(1.7,devicePixelRatio,1600/Math.max(innerWidth,innerHeight)));renderer.setSize(innerWidth,innerHeight,false);
}
resize();addEventListener('resize',resize);
let now=0;
function frame(time){
 let delta=Math.min(.09,(time-now)/1000);now=time;
 if(state!=='pause')clock+=delta;
 if(clock-flashTime>1.1)$('tip').hidden=true;
 if(!$('streak').hidden){$('streak').textContent=combo>=2?'🔥 '+combo:'';$('streak').style.visibility=combo>=2?'visible':'hidden'}
 for(let dt=delta;dt>0;dt-=.012)update(Math.min(.012,dt));
 if((state==='run'||state==='swing')&&audio){
 magnet=Math.max(0,magnet-delta);
 if(clock>beat){beat=clock+.247;const melody=[0,7,12,16,14,12,7,4,5,12,17,16,9,7,4,7,9,12,16,19,16,12,9,4,5,9,12,14,7,4,2,7];let f=220*2**(melody[note%32]/12);let v=src?.009:.029;
 if(note%8!==5)tone(f,f,.48,0,v,'triangle');
 if(note%4===0)tone(126,46,.31,0,v*2);
 if(note%4===2)tone(507,353,.12,0,v*.65,'triangle');note++}
 }
 let s=state==='pause'?before:state,select=s==='pick',shop=s==='shop',menu=['menu','rest','pick','shop'].includes(s),run=s==='run',c=clock;
 let portrait=innerWidth<=innerHeight,h=menu?Math.min(7.7,W*1.5):H,w=h*innerWidth/innerHeight,shift=menu?0:w*(W<10?.27:.235);
 if(s==='reward'){
   const zoom=1-.33*(1-Math.exp(-4*(clock-stamp)));
   h*=zoom;w*=zoom;shift=w*(W<10?.27:.235)
 }
 camera.left=-w/2;camera.right=w/2;camera.top=h/2;camera.bottom=-h/2;
 let kick=menu?0:Math.max(0,1-(clock-impact)*4);
 camera.position.x=px+shift+kick*.1*sin(clock*61);
 camera.position.y=h*(menu?.173:W<10?.18:.228)+.18*Math.max(0,py-1.6)+kick*.082*cos(clock*47);camera.updateProjectionMatrix();
 if(s==='reward')$('chest').style.setProperty('--pos',(50+100*(finish-px-shift)/w)+'%');
 $('sky').style.backgroundPosition=(40+26*sin(px*.028))+'% center';
 // The wardrobe and selection scene keep their backgrounds clear of pickups.
 stage.visible=!shop;
 for(let i=0;i<4;i++)if(!coins[i].userData.collected)coins[i].visible=!menu;
 let riding=s==='ride',sliding=run&&slide>0;
 let dash=s==='pass'?sin(pi*clamp((c-stamp)/1.32,0,1)):0;
 let scale=select?Math.min(1.53,w*.195):shop?Math.min(portrait?.975:1.73,w*.274):menu?Math.min(1.75,w*.383):1;
 hero.scale.setScalar(scale);
 hero.position.set(px+dash*(shift+w*.03+(right-(answers.length-1)/2)*Math.min(.24*w,.26*h))+(shop&&!portrait?-w*.263:0),py+dash*h*.28+(menu?.017*sin(c*3)+.068:0)+(shop&&portrait?h*.279:0),0);
 if(select&&portrait)hero.position.y+=h*.018;
 let off=select?Math.min(w*.22,h*.285)/scale:0;
 tiger.position.x=off;panther.position.x=-off;
 tiger.visible=select||who===1;panther.visible=select||who===0;
 animateCharacter({s,c,menu,run,riding,sliding,select,shop,scale,off,delta});
 pet.position.set(hero.position.x-(menu?.93:1.04)*scale,hero.position.y+scale*(1.46+.15*sin(c*4)),.38);pet.scale.setScalar(scale);wing.rotation.z=.85*sin(c*16);
 bubble.visible=shop?showItem(3):!menu&&shield;
 if(shop&&selected===13||shop&&selected===15)$('score').style.filter='brightness(1.55)';else $('score').style.filter='';
 $('fresh').classList.toggle('confirm',clock<resetUntil);
 let rideEvent=events.find(o=>o.type==='ride');
 rhino.visible=!rideEvent.done&&!menu&&px>rideEvent.x-16;
 let bump=.13*Math.abs(sin(steps*2.7));
 rhino.position.set(riding?px+.31:rideEvent.x+.31,riding?bump:0,0);
 rhino.rotation.z=riding?.087*sin(steps*2.7):0;
 muzzle.rotation.z=.083*sin(c*4);
 hooves.forEach((v,i)=>v.rotation.z=riding?.61*sin(steps*2.7+(i===0||i===3?0:pi)):0);
 if(riding){
 hero.position.y=1.77+bump;hero.rotation.z+=rhino.rotation.z;hero.position.z=.2;
 $('needle').style.left=(50+clamp(tilt,-1,1)*47)+'%';
 }
 shadow.position.x=hero.position.x;shadow.scale.x=menu?1.24:.54;shadow.visible=!select&&!shop&&s!=='fall'&&s!=='swing'&&s!=='flight'&&py<1.6&&!events.some(e=>px>e.x&&px<e.end&&e.type!=='ride');
 for(let g of diamonds){if(!g.visible)continue;g.rotation.y=c*2.7;
  if(state!=='pause'&&(run||s==='swing')&&Math.abs(g.position.x-px)<.63&&Math.abs(g.position.y-py-.93)<1.17){
   g.visible=false;spray(g.position.x,g.position.y,0x1afafa,18);record(2);gems();win();money(3);
   if(diamonds.every(d=>!d.visible)){money(20);rain(27);if(!src)say(136)}
  }}
 trail.forEach((v,i)=>{v.visible=(magnet>0||py>.14)&&(run||s==='swing');if(!v.visible)return;
 let t=(c*1.67+i/12)%1;v.position.set(px-.23-t*1.62,py+.5+.31*sin(c*5+i*42),.19);
 v.scale.setScalar((1-t)*(magnet>0?.123:.063))});
 $('score').style.boxShadow=magnet>0?'0 0 25px 6px #ffda03':'';
 coins.forEach(o=>{if(!o.visible)return;
 let dx=o.position.x-px;o.rotation.y=.78*sin(c*4+o.position.x);
 if(state!=='pause'&&(magnet>0||has(2)&&Math.abs(dx)<1.24)&&(run||s==='swing')&&Math.abs(dx)<2.78){let k=Math.min(1,delta*8);o.position.y+=(py+.94-o.position.y)*k;o.position.x-=dx*k}
 if(state!=='pause'&&(run||riding||s==='swing')&&Math.abs(dx)<.594&&Math.abs(o.position.y-(py+(riding?2.5:.94)))<1.01){
 o.userData.collected=true;o.visible=false;spray(o.position.x,o.position.y,gold,4);money(1);if(++collected%10===0){magnet=has(13)?9:5;win()}tone(720+total%5*96,1318,.23,0,.05)
 }});
 $('bolt').classList.toggle('cooling',cool>.001);
 $('fill').style.width=Math.min(100,px/(finish-1.42)*100)+'%';
 renderer.render(scene,camera);requestAnimationFrame(frame)
}
build();set('pick');requestAnimationFrame(frame)
