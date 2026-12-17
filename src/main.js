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
let tunic=group(hero),fabric=ball(tunic,teal,0,.62,.034,.377,.284,.319);
m(tunic,starGeo,white,0,.675,.365,.127,.127,.15);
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
let state='menu',before='menu',saved={level:1,coins:0};
try{saved=JSON.parse(localStorage.tigrun||'null')||saved}catch{}
let lv=saved.level,total=saved.coins,px=0,py=0,vy=0,jumps=0,speed=3.6,current=null,clock=0,stamp=0,miss=0,quizNo=0,wrong=0,answers=[],right=0,voice=0,active=false,auto=false,combo=0;
let mode=saved.mode??1,who=saved.who??1,owned=saved.owned??[],looks=saved.looks??[[],[]],selected=-1,from='menu',resetUntil=0;
let shield=false,slide=0,burst=0,cool=0,diamonds=[],tilt=0,rideT=0,grace=0,releaseTime=0,fly=0,rideDir=1,angle=0,attempt=0,travel=0,chain=0,held=0;
function save(){
 saved={level:lv,coins:total,mode,who,owned,looks,stats,deck};
 try{localStorage.tigrun=JSON.stringify(saved)}catch{}
}
let stats=saved.stats||[0,0,0,0,0,0],deck=saved.deck||{},tab=0;
const goods=['👑','🤠','🦜','🛡️','🚀','🍃','🎉','🎧','🪖','🧙','🔥','🦋','❄️','🧲','👟','🪙','🐉','🦸'];
const prices=[0,20,85,110,60,45,75,35,0,90,0,0,0,75,150,95,0,125];
const names=[88,89,119,91,127,128,129,137,138,139,140,141,142,143,144,145,158,159];
const tabs=[[1,7,9],[4,5,6,17],[2,3,13,14,15],[8,11,0,12,16,10]],needs=[3,5,10,10,5,5],symbols=['🦏','🌿','💎','🧠','⬇️','⚡'];
let heads=[0,1,7,8,9],outfits=[4,5,6,10,11,12,16,17];
const has=i=>looks[who].includes(i),gear=i=>heads.includes(i)?heads:outfits.includes(i)?outfits:[i];
function record(i){stats[i]++;if(stats[i]===needs[i]){rain(18);win()}}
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
const wings=group(hero),cloak=group(hero),boots=group(hero);
for(let s of [-1,1]){
 ball(wings,0x12ddea,.525*s,.821,-.263,.245,.532,.136,-s*.815);
 ball(wings,0x6656ff,.493*s,.44,-.202,.22,.33,.145,-s*1.94);
 ball(boots,0xff4040,s*.188,.142,.094,.184,.128,.249)
}
box(cloak,red,0,.53,-.421,.704,.834,.11).rotation.x=.45;
function equip(){
 let cat=who===0;tiger.visible=!cat;panther.visible=cat;
 let skull=cat?catHead:head;
 for(let [i,o] of Object.entries(gearModels)){skull.add(o);o.visible=showItem(+i)}
 pet.visible=showItem(2);
 let style=outfits.find(showItem);
 tunic.visible=style!==undefined;
 wings.visible=style===11||style===16;cloak.visible=style===17;
 if(tunic.visible){
 let color=[0x147bf4,0x22b251,0xec1d61,0xff4900,0xa544df,0x21deff,0x1d743a,0x1c48b1][outfits.indexOf(style)];
 fabric.material=mats[color]??=new T.MeshStandardMaterial({color});
 wings.children.forEach((v,j)=>v.material=style===16?mats[0x1d743a]:mats[j%2?0x6656ff:0x12ddea])}
 ;[...$('choose').children].forEach((b,i)=>b.classList.toggle('on',i===who));
 ;[...$('modes').children].forEach((b,i)=>b.classList.toggle('on',i===mode))
}
function storeUI(){
 equip();$('merch').replaceChildren();[...$('tabs').children].forEach((b,i)=>b.classList.toggle('chosen',tab===i));
 for(let i of tabs[tab]){
 const b=document.createElement('button'),k=tabs[3].indexOf(i),locked=k>=0&&stats[k]<needs[k];
 b.innerHTML=goods[i]+'<small>'+(has(i)?'✓':owned.includes(i)?'★':locked?symbols[k]+Math.min(stats[k],needs[k])+'/'+needs[k]:k>=0?'🎁':'🪙 '+prices[i])+'</small>';
 b.classList.toggle('chosen',selected===i);
 b.onclick=()=>{selected=i;storeUI();say(names[i],()=>{if(!owned.includes(i))say(locked?146+k:k>=0?152:total>=prices[i]?102:92)})};
 $('merch').append(b)
 }
 const k=tabs[3].indexOf(selected),locked=k>=0&&stats[k]<needs[k];
 $('buy').disabled=selected<0||locked||(!owned.includes(selected)&&total<prices[selected]);
 $('buy').style.opacity=$('buy').disabled?.47:1;
 $('buy').textContent=locked?'🔒':has(selected)?'−':selected>=0&&!owned.includes(selected)&&k<0?'🪙 '+prices[selected]+' ✓':'✓'
}
;[...$('tabs').children].forEach((b,i)=>b.onclick=()=>{tab=i;selected=-1;storeUI();say(153+i)});
$('buy').onclick=()=>{
 let i=selected;if(i<0)return;
 let fresh=!owned.includes(i);
 if(fresh){if(total<prices[i]){say(92);return}money(-prices[i]);owned.push(i)}
 if(has(i)){looks[who]=looks[who].filter(n=>n!==i);say(131)}
 else{looks[who]=looks[who].filter(n=>!gear(i).includes(n));
 looks[who].push(i);win();say(fresh?93:130)}
 selected=-1;equip();save();storeUI();
};
$('shop').onclick=()=>{unlock();from=state;selected=-1;set('shop');storeUI();say(87)};
$('exitShop').onclick=()=>{hush();selected=-1;set(from);equip()};
$('change').onclick=()=>{unlock();set('pick');say(120)};
[...$('choose').children].forEach((b,i)=>b.onclick=()=>{unlock();who=i;equip();save();say(121+i);set('menu')});
[...$('modes').children].forEach((b,i)=>b.onclick=()=>{unlock();mode=i;equip();save();say(79+i)});
$('fresh').onclick=()=>{unlock();if(clock<resetUntil){resetUntil=0;lv=1;save();build();set('pick');say(126)}else{resetUntil=clock+7;say(125)}};
function gems(){[...$('loot').children].forEach((b,i)=>b.classList.toggle('lit',i<diamonds.filter(d=>!d.visible).length))}
function money(n){total+=n;$('amount').textContent=total}
function build(){
 if(stage){solids.children[0].geometry.dispose();world.remove(stage)}
 stage=group(world);solids=group(stage);events=[];coins=[];theme=palettes[(lv-1)%5];$('sky').style.filter=theme[4];
 jumpBuffer=magnet=collected=0;boost=false;shield=has(3);diamonds=[];slide=burst=cool=chain=fly=tilt=held=0;equip();
 let col=[teal,0xc72861,0x7131cc,0xf13917,0x184ed0][(lv-1)%5];cape.material=scarf.children[0].material=mats[col]??=new T.MeshStandardMaterial({color:col});
 let last=-16;speed=[3.55,4.35,5.48][mode]+Math.min(.69,.065*(lv-1));px=py=vy=jumps=miss=combo=0;current=null;quizNo=0;
 function add(x,y){let c=coin.clone();c.position.set(x,y,0);stage.add(c);coins.push(c)}
 function event(type,x){
 let e={x,type,end:x,done:false};events.push(e);
 if(type==='quiz'){for(let i=0;i<3;i++)add(x-4+i,.88);
 for(let d of [-1,1]){box(solids,0x59607c,x+d*1.76,1.18,-.89,.5,2.4,.51);box(solids,gold,x+d*1.76,2.4,-.89,.64,.24,.64);m(solids,starGeo,gold,x+d*1.76,2.89,-.88,.364,.364,.29)}
 return}
 if(type==='ride'){
  e.end=x+speed*1.35*(7+mode*1.4);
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
 ground(last,x);last=e.end=x+(type==='water'?speed*.415:5.2);
 if(type==='vine'){e.rope=group(stage,x+2.6,7.23,0);
 m(e.rope,cylinder,0x13623c,0,-2.61,0,.063,5.22,.063);
 for(let i=1;i<=5;i++)ball(e.rope,0x74c81d,i%2?.131:-.131,-i+.29,0,.114,.28,.089,i%2?-.76:.76);
 ball(e.rope,gold,0,-5.22,0,.184);e.rope.rotation.z=-.52}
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
 if(lv>5||mode===2)for(let i=0;i<route.length;i++)if(['log','water','spring'].includes(route[i]))route[i]=pick(['water','spring','log','rock','gate','wall']);
 let x=11;
 for(let t of route){
  event(t,x);
  let e=events.at(-1);
  if(t==='vine'&&(mode===2||lv%5===0||lv%5===2&&mode>0)){
   e.double=true;event('vine',e.end);e.next=events.at(-1);e.next.first=e
  }
  if(['log','water','spring','rock','vine','gate','wall'].includes(t)&&diamonds.length<3){
   let g=m(stage,gemGeo,0x13edff,x+(t==='vine'?4.7:t==='spring'?2.19:t==='wall'||t==='gate'?-2.8:.35),t==='gate'||t==='wall'?1.07:t==='vine'?2.35:4.22,0,.91,1.18,.87);
   m(g,gemGeo,white,-.074,.136,.235,.198,.22,.21);diamonds.push(g)
  }
  x=events.at(-1).end+speed*((t==='quiz'?2.92:t==='spring'?2.7:t==='vine'?2.65:2.33)-mode*.28+R()*.36)+1.08
 }
 gems();
 finish=x;ground(last,x+17);treasure(x);
 for(let j=-6;j<x+12;j+=10+R()*11)palm(j,-.41,.7+R()*.73);
 for(let j=-4;j<x+12;j+=.55+R()*1.34){let h=.25+R()*.71;for(let i=-1;i<=1;i++)block(solids,i?0x0d8858:0x42a836,j+i*.19,h*.22,-1.7,.22,h*.87,.29,-i*.78)}
 bake(solids);$('level').textContent=lv;money(0)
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
 if(!base)resetUntil=0
}
const opts=[...$('cards').children],star='<svg viewBox="0 0 100 100"><path d="M50 4 64 34 97 38 73 62 79 95 50 79 21 95 27 62 3 38 36 34Z" fill="#ffce0b" stroke="#f78c00" stroke-width="5" stroke-linejoin="round"/></svg>';
let qid,sequence=[],subject=0;
function repeatQ(){
 if(state!=='quiz')return;
 let n=0;function next(){if(state==='quiz'&&n<sequence.length)say(sequence[n++],next)}next()
}
function math(){
 const rand=(a,b)=>a+Math.floor(R()*(b-a+1)),num=x=>161+x;
 const sets=[[[189,3],[190,7],[200,4]],[[191,8],[192,11],[193,12],[201,6]],[[194,13],[195,13],[196,11],[202,3]]];
 let a,text='',x,y,z;
 const kind=(lv-1)%4;
 if(kind===3){let [id,ans]=pick(sets[mode]);sequence=[id];a=ans}
 else if(kind===1&&mode>0){
  let d=rand(2,mode===1?4:5);x=rand(1,20-3*d);y=x+d;z=y+d;a=z+d;
  if(mode===2){[x,y,z,a]=[a,z,y,x]}
  text=[x,y,z,'?'].join(' · ');sequence=[185,num(x),num(y),num(z)]
 }else if(mode===2&&kind===2){
  a=rand(4,13);y=rand(2,20-a);text='? + '+y+' = '+(a+y);sequence=[186,198,182,num(y),187,num(a+y)]
 }else if(mode===2){
  x=rand(7,14);y=rand(4,20-x);z=rand(3,x+y-2);a=x+y-z;text=x+' + '+y+' − '+z;sequence=[184,num(x),182,num(y),183,num(z)]
 }else{
  let max=mode?20:10;x=rand(mode?11:6,max);y=rand(2,x-2);let plus=R()<.5;a=plus?x:x-y;
  text=plus?(x-y)+' + '+y:x+' − '+y;sequence=[184,num(plus?x-y:x),plus?182:183,num(y)]
 }
 return [a,text,...[a-1,a+1,a-2,a+2].filter(v=>v>=0&&v<=20).sort(()=>R()-.5).slice(0,2)]
}
function quiz(){
 wrong=0;subject=(quizNo++ + lv-1)%5;
 let data,visual='';
 if(subject===0){let [a,txt,b,c]=math();data=[a,b,c];visual=txt}
 else{
  let k=subject+'-'+mode,pool=topics.filter(row=>row[0]===subject&&row[1]===mode);
  if(!deck[k]?.length)deck[k]=pool.map(r=>r[2]).sort(()=>R()-.5);
  let id=deck[k].pop(),row=pool.find(r=>r[2]===id);sequence=[id];data=row.slice(3)
 }
 qid=sequence[0];let correct=data[0];answers=data.slice(0,mode===0&&subject===0?2:3);
 for(let i=answers.length-1;i>0;i--){let j=Math.floor(R()*(i+1));[answers[i],answers[j]]=[answers[j],answers[i]]}
 right=answers.indexOf(correct);
 $('question').textContent=['🧮','🇷🇺','🌍','🇬🇧','📚'][subject]+' '+visual;
 $('cards').classList.toggle('three',answers.length===3);
 opts.forEach((b,i)=>{b.hidden=i>=answers.length;b.className='';b.textContent=answers[i]??''});
 set('quiz');repeatQ()
}
function answer(i){
 if(state!=='quiz'||i<0||i>=answers.length)return;
 if(i!==right){tone(255,182);wrong++;opts[i].className='bad';setTimeout(()=>opts[i].classList.remove('bad'),350);if(wrong>=2+mode)opts[right].className='glow';say(wrong>=2+mode?16:15,repeatQ);return}
 record(3);set('pass');money(has(15)?10:5);opts[i].className='glow';win();say(subject===3?275+qid-239:pick([12,13]));rain(22)
}
opts.forEach((el,i)=>el.onclick=()=>answer(i));
let magnet=0,collected=0,beat=0,note=0;
let jumpBuffer=0,steps=0,boost=false;
function jump(){
 if(state==='swing'){
  if(travel<.19)return;
  if(!releaseWindow()){fail(current);return}
  let old=current;old.done=true;record(1);miss=0;set('run');vy=5.1;jumps=1;
  fly=.85;old.rope.rotation.z=angle;tone(490,1044,.37);
  if(old.next){chain=1;old.next.warned=true}
  return
 }
 if(state!=='run'||assist()||slide>0)return;
 if(jumps>=(has(14)?3:2)){jumpBuffer=.14;return}
 vy=jumps?7.31:8.95;jumps++;tone(jumps===1?305:490,996,.31,0,.099,'triangle')
}
function assist(){return mode===0&&miss>=2}
function duck(){if(state!=='run')return;slide=.87;vy=-15;py=0;jumps=0;boost=false;tone(444,115,.32)}
function rush(){if(state!=='run'||cool>0)return;burst=.42;cool=.95;tone(128,1521,.33,0,.11,'triangle')}
function steer(d){if(state!=='ride')return;tilt=clamp(tilt+d*.48,-1.25,1.25);tone(325,555,.08)}
function releaseWindow(){return angle>[-.04,.105,.226][mode]&&sin(travel*2.35)>-.08}
function launch(){
 unlock();
 if(state==='pick'){set('menu');say(121+who);return}
 if(state==='pause'){set(before);if(before==='quiz')repeatQ();else if(before==='swing')say(83);else if(before==='ride')say(109);else say(17);return}
 if(state==='menu'||state==='rest'){build();set('run');say(97+(lv-1)%5);combo=0;miss=0}
}
function pause(){
 if(state==='pause'){launch();return}
 if(!['run','quiz','swing','ride'].includes(state))return;before=state;hush();set('pause')
}
$('reset').onclick=()=>{hush();save();build();set('pick');say(120)};
$('again').onclick=pause;$('go').onclick=launch;
$('listen').onclick=()=>{unlock();if(state==='quiz')repeatQ();else say(state==='pick'?120:state==='menu'?103:state==='ride'?109:state==='run'?(events.find(e=>!e.done)?.prompt??105):17)};
let origin;
addEventListener('pointerdown',e=>{
 let button=e.target.closest('button');
 if(button){if(button===$('jump'))jump();else if(button===$('duck'))duck();else if(button===$('bolt'))rush();else if(button===$('left'))steer(-1);else if(button===$('right'))steer(1);return}
 if(state==='ride')steer(e.clientX<innerWidth/2?-1:1);
 else if(state==='swing'||e.pointerType==='mouse')jump();
 else if(state==='run')origin=[e.clientX,e.clientY,e.pointerId]
});
addEventListener('pointerup',e=>{if(origin&&e.pointerId===origin[2]){let dx=e.clientX-origin[0],dy=e.clientY-origin[1];origin=null;if(state==='run'){if(dy>29&&dy>dx)duck();else if(dx>32)rush();else jump()}}});
addEventListener('pointercancel',()=>origin=null);
addEventListener('keydown',e=>{if(e.repeat)return;
 if(['Escape','KeyP'].includes(e.code))pause();
 else if(e.code==='ArrowDown'||e.code==='KeyS')duck();
 else if(e.code==='KeyD'||e.code==='ShiftLeft')rush();
 else if(['Space','ArrowUp','Enter'].includes(e.code)){e.preventDefault();if(!$('go').hidden)launch();else jump()}
 else if(e.code==='ArrowLeft'||e.code==='ArrowRight'){
 let d=e.code==='ArrowLeft'?-1:1;if(state==='ride')steer(d);else if(state==='run'&&d>0)rush();else answer(d<0?0:answers.length-1)
 }else if(['Digit1','Digit2','Digit3'].includes(e.code))answer(Number(e.key)-1)
});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&state!=='pause')pause()});
function fail(e){
 if(shield){
 shield=false;say(104);e.done=true;
 if(e.next)e.next.done=true;
 if(e.wall)e.wall.visible=false;if(e.rock)e.rock.visible=false;
 px=(e.next||e).end+.6;py=1;vy=3;jumps=1;miss=0;set('run');return
 }
 current=e.first||e;miss++;combo=0;set('fall');tone(338,79,.54);say(96)
}
function update(dt){
 if(['shop','pick','pause','menu','rest','quiz'].includes(state))return;
 let age=clock-stamp;
 if(state==='pass'){if(age>1.32&&(!src||subject!==3||age>4)){set('run');vy=7.5;jumps=1}return}
 if(state==='reward'){
 top.rotation.x=-Math.min(1,age*2)*1.57;token.visible=true;token.position.y=.79+Math.min(1,age*1.1)*1.55;token.rotation.y=age*3;
 if(age>3.9){lv++;save();build();set('rest');say((lv-1)%5===0?8:124)}return
 }
 let e=events.find(o=>!o.done),dist=e?e.x-px:999,kind=e?.type;
 if(state==='fall'){
 py-=dt*4;if(age>1.06){
 px=current.x-speed*1.65;py=vy=jumps=slide=burst=cool=fly=chain=0;current.done=false;current.ducked=false;
 if(current.rope)current.rope.rotation.z=-.52;
 if(current.next){current.next.done=false;current.next.rope.rotation.z=-.52}
 set('run');current.warned=false;boost=false}return
 }
 if(state==='ride'){
 rideT+=dt;px+=dt*speed*1.35;steps+=dt*speed*1.35;
 let wave=sin(rideT*3.1),push=(.38+.16*mode)*rideDir;
 if(rideT>1.1){tilt+=dt*(push+.19*wave+.15*tilt);if(assist())tilt*=.94;if(mode===0&&Math.abs(tilt)>.44&&!src)say(tilt>0?110:111)}
 if(rideT>grace){rideDir*=-1;grace+=1.36+R()*1.23}
 if(Math.abs(tilt)>1){held+=dt;if(held>.43){fail(e);return}}else held=0;
 if(px>=e.end){record(0);e.done=true;py=1.69;vy=4.72;jumps=1;miss=0;set('run');win();money(8);say(112)}
 return
 }
 if(state==='swing'){
 travel+=dt*(.83+.105*mode);
 angle=-.521*cos(travel*2.35);
 current.rope.rotation.z=angle;px=current.x+2.6+5.22*sin(angle);
 py=7.23-5.22*cos(angle)-1.51;
 $('jump').classList.toggle('release',releaseWindow()&&mode!==2);
 $('jump').classList.toggle('hint',releaseWindow()&&mode!==2);
 if(releaseWindow()&&angle>.3&&(assist()||mode===0&&travel>3.2))jump();
 return
 }
 slide=Math.max(0,slide-dt);burst=Math.max(0,burst-dt);cool=Math.max(0,cool-dt);fly=Math.max(0,fly-dt);
 if(e&&dist<speed*2.22&&dist>0&&!e.warned&&kind!=='quiz'){
 e.warned=true;e.prompt=({log:3,water:4,spring:5,vine:e.double?94:82,rock:95,gate:85,ride:108,wall:86})[kind];
 if((mode<2||lv===1)&&!src)say(e.prompt)
 }
 let near=dist>-.05&&dist<speed*(kind==='gate'?.59:.49)&&!['quiz','spring','ride'].includes(kind)&&py<=.07;
 for(let id of ['duck','bolt','jump'])$(id).classList.toggle('hint',mode<2&&near&&id===(kind==='wall'?'bolt':kind==='gate'?'duck':'jump'));
 if(near&&assist()&&dist<speed*.32){
 if(kind==='gate')duck();else if(kind==='wall')rush();else{vy=8.95;jumps=1;tone(305,996,.31)}
 }
 let step=dt*(near&&mode===0?.55:near&&mode===1?.85:1);
 px+=step*speed*(burst>0?1.98:fly>0?1.24:1);steps+=step*speed;
 if(py>0||vy>0){vy-=step*18.6;py=Math.min(4.3,py+step*vy);if(py>=4.3)vy=0;
 if(py<=0){py=vy=jumps=0;boost=false;if(jumpBuffer>0)jump()}}
 jumpBuffer-=dt;
 if(e){
 if(kind==='quiz'&&px>=e.x-.79){e.done=true;py=vy=jumps=slide=burst=0;quiz();return}
 if(kind==='ride'&&px>=e.x){current=e;set('ride');tilt=held=rideT=py=vy=slide=burst=0;grace=3.55;rideDir=pick([-1,1]);say(109);return}
 if(kind==='gate'&&px>=e.x-.74&&px<e.x+.69){if(slide<=0){fail(e);return}if(!e.ducked){e.ducked=true;slide=Math.max(slide,.54);record(4)}}
 if(kind==='wall'&&px>=e.x-.75){if(burst<=0){fail(e);return}e.wall.visible=false;e.done=true;miss=0;record(5);rain(9);tone(285,43,.43);money(2)}
 if(kind==='spring'&&px>=e.x-.55){e.done=true;vy=11.4;py=Math.max(.9,py);jumps=1;boost=true;tone(180,1200,.55)}
 if(kind==='log'&&px>=e.x-.5&&px<e.x+.54&&py<.74){fail(e);return}
 if(kind==='rock'){
 let dx=dist*1.58;e.rock.position.x=e.x+dist*.58;e.rock.rotation.z=-dx*1.3;
 if(Math.abs(dx)<.77&&py<1.24){fail(e);return}}
 if(kind==='vine'&&px>=e.x&&(py>.1||chain)){current=e;set('swing');travel=chain=fly=0;angle=-.52;tone(390,980,.48);if(mode!==2)say(83);return}
 if((kind==='vine'||kind==='water')&&px>=e.x+.085&&px<=e.end-.07&&py<=0){fail(e);return}
 if(px>e.end+.55){e.done=true;miss=0;combo++}
 }
 if(px>=finish-1.42){set('reward');py=0;money(10);win();rain(92);say(7)}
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
 camera.left=-w/2;camera.right=w/2;camera.top=h/2;camera.bottom=-h/2;
 camera.position.x=px+shift;camera.position.y=h*(menu?.173:W<10?.18:.228);camera.updateProjectionMatrix();
 $('sky').style.backgroundPosition=(40+26*sin(px*.028))+'% center';
 let riding=s==='ride',sliding=run&&slide>0;
 let dash=s==='pass'?sin(pi*clamp((c-stamp)/1.32,0,1)):0;
 let scale=select?Math.min(1.7,w*.202):shop?Math.min(portrait?1.08:1.68,w*.29):menu?Math.min(1.83,w*.404):1;
 hero.scale.setScalar(scale);
 hero.position.set(px+dash*(shift+w*.03+(right-(answers.length-1)/2)*Math.min(.24*w,.26*h))+(shop&&!portrait?-w*.263:0),py+dash*h*.28+(menu?.054*sin(c*3)+.06:run&&py===0?.092*Math.abs(sin(steps*3.35)):0)+(shop&&portrait?h*.263:0),0);
 if(select&&portrait)hero.position.y+=h*.018;
 let off=select?Math.min(w*.22,h*.285)/scale:0;
 tiger.position.x=off;panther.position.x=-off;
 tiger.visible=select||who===1;panther.visible=select||who===0;
 tiger.rotation.y=menu?.21*sin(c*1.32):s==='quiz'||s==='pass'?.17:1.04;
 tiger.rotation.x=boost&&run?-.32:run?.128:0;
 head.rotation.y=menu?.137*sin(c*1.4):-.22;head.rotation.z=.065*sin(3*c);
 for(let i=0;i<2;i++){
 let swing=(i?1:-1)*sin(steps*3.35);
 legs[i].rotation.x=riding?-.82:run?(py>0?(i?.87:-.71):swing*1.07):s==='swing'?.743:0;
 arms[i].rotation.x=riding?-1.26:run?-swing*.98:0;arms[i].rotation.z=s==='swing'?(i?2.91:-2.91):menu&&i?2.33+.36*sin(c*5):(i?1:-1)*(py>0?1.24:.13);
 eyes[i].scale.y=1-.94*Math.pow(Math.max(cos(c*1.83+2),0),170);
 twin(legs[i]).rotation.copy(legs[i].rotation);twin(arms[i]).rotation.copy(arms[i].rotation);catEyes[i].scale.y=eyes[i].scale.y;
 }
 scarf.rotation.x=.135*sin(c*11);tail.rotation.x=.26*sin(c*5);
 twin(tail).rotation.copy(tail.rotation);twin(scarf).rotation.copy(scarf.rotation);catHead.rotation.copy(head.rotation);
 panther.rotation.copy(tiger.rotation);
 if(select){panther.rotation.y=.27;tiger.rotation.y=-.27}
 hero.rotation.z=sliding?1.21:run&&burst>0?-.57:riding?-tilt*.69:s==='swing'?angle*.62:0;
 if(sliding){hero.position.x+=.68;hero.position.y=.36;hero.scale.setScalar(.81)}
 if(run&&burst>0)hero.position.y+=.21;
 tunic.rotation.copy(tiger.rotation);wings.rotation.copy(tiger.rotation);cloak.rotation.copy(tiger.rotation);
 for(let item of [tunic,wings,cloak])item.position.x=who?off:-off;
 boots.visible=shop&&showItem(14);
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
 $('left').classList.toggle('hint',mode<2&&tilt>.37);$('right').classList.toggle('hint',mode<2&&tilt<-.37)
 }
 shadow.position.x=hero.position.x;shadow.scale.x=menu?1.24:.54;shadow.visible=!select&&!(shop&&portrait)&&s!=='fall'&&s!=='swing'&&py<1.6&&!events.some(e=>px>e.x&&px<e.end&&e.type!=='ride');
 for(let g of diamonds){if(!g.visible)continue;g.rotation.y=c*2.7;
  if((run||s==='swing')&&Math.abs(g.position.x-px)<.63&&Math.abs(g.position.y-py-.93)<1.17){
   g.visible=false;record(2);gems();win();money(3);
   if(diamonds.every(d=>!d.visible)){money(20);rain(27);if(!src)say(136)}
  }}
 trail.forEach((v,i)=>{v.visible=(magnet>0||py>.14)&&(run||s==='swing');if(!v.visible)return;
 let t=(c*1.67+i/12)%1;v.position.set(px-.23-t*1.62,py+.5+.31*sin(c*5+i*42),.19);
 v.scale.setScalar((1-t)*(magnet>0?.123:.063))});
 $('score').style.boxShadow=magnet>0?'0 0 25px 6px #ffda03':'';
 coins.forEach(o=>{if(!o.visible)return;
 let dx=o.position.x-px;o.rotation.y=.78*sin(c*4+o.position.x);
 if((magnet>0||has(2)&&Math.abs(dx)<1.24)&&(run||s==='swing')&&Math.abs(dx)<2.78){let k=Math.min(1,delta*8);o.position.y+=(py+.94-o.position.y)*k;o.position.x-=dx*k}
 if((run||riding||s==='swing')&&Math.abs(dx)<.594&&Math.abs(o.position.y-(py+(riding?2.5:.94)))<1.01){
 o.visible=false;money(1);if(++collected%10===0){magnet=has(13)?9:5;win()}tone(720+total%5*96,1318,.23,0,.05)
 }});
 $('fill').style.width=Math.min(100,px/(finish-1.42)*100)+'%';
 renderer.render(scene,camera);requestAnimationFrame(frame)
}
build();set('pick');requestAnimationFrame(frame)
