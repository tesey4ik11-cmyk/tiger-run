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
function save(){try{localStorage.tigrun=JSON.stringify({level:lv,coins:total})}catch{}}
function money(n){total+=n;$('amount').textContent=total}
function build(){
 if(stage){solids.children[0].geometry.dispose();world.remove(stage)}
 stage=group(world);solids=group(stage);events=[];coins=[];theme=palettes[(lv-1)%5];$('sky').style.filter=theme[4];
 jumpBuffer=magnet=collected=0;boost=false;crown.visible=lv%5===0;
 let col=[teal,0xc72861,0x7131cc,0xf13917,0x184ed0][(lv-1)%5];cape.material=scarf.children[0].material=mats[col]??=new T.MeshStandardMaterial({color:col});
 let last=-16;speed=Math.min(5.15,3.54+.15*(lv-1));px=py=vy=jumps=miss=combo=0;current=null;quizNo=0;
 function add(x,y){let c=coin.clone();c.position.set(x,y,0);stage.add(c);coins.push(c)}
 function event(type,x){
 let e={x,type,end:x,done:false};events.push(e);
 if(type==='quiz'){for(let i=0;i<3;i++)add(x-4+i,.88);
 for(let d of [-1,1]){box(solids,0x59607c,x+d*1.76,1.18,-.89,.5,2.4,.51);box(solids,gold,x+d*1.76,2.4,-.89,.64,.24,.64);m(solids,starGeo,gold,x+d*1.76,2.89,-.88,.364,.364,.29)}
 return}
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
 let route=lv===1?['log','water','quiz','spring','vine','quiz','log']:['water','vine','log','spring','log','water'].sort(()=>R()-.5);
 if(lv>1){route.splice(2,0,'quiz');route.splice(6,0,'quiz');if(lv>3)route.push(pick(['vine','spring','log']),'quiz')}
 let x=12;for(let t of route){event(t,x);x=events.at(-1).end+speed*(2.45+R()*.7)+(t==='spring'?3:1.55)}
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
 state=s;stamp=clock;let playing=s==='run'||s==='swing',quiz=s==='quiz'||s==='pass';
 $('go').hidden=!['menu','pause','rest'].includes(s);$('again').hidden=!playing&&!quiz;
 $('jump').hidden=!playing;$('reset').hidden=s!=='pause';$('veil').hidden=!quiz&&s!=='pause';$('cards').hidden=$('question').hidden=!quiz;
 $('listen').hidden=s==='pass'||s==='swing'||s==='reward';$('listen').style.right=s==='menu'||s==='rest'?'3%':'';
 $('jump').classList.remove('hint')
}
const opts=[...$('cards').children],star='<svg viewBox="0 0 100 100"><path d="M50 4 64 34 97 38 73 62 79 95 50 79 21 95 27 62 3 38 36 34Z" fill="#ffce0b" stroke="#f78c00" stroke-width="5" stroke-linejoin="round"/></svg>';
let lastQ='',qid;
function quiz(){
 wrong=0;let a,b,id,visual='',kind=(lv*2-2+quizNo++)%7;
 if(lv>4)kind=Math.floor(R()*7);
 if(kind===0){a=2+Math.floor(R()*Math.min(7,lv+2));id=11;visual=star.repeat(a)}
 if(kind===1){let x=1+Math.floor(R()*5),y=x+1+Math.floor(R()*5);id=pick([9,10]);[a,b]=id===9?[y,x]:[x,y]}
 if(kind===2||kind===4||kind===5||kind===6){
 let list=tasks.filter(t=>t[2]===({2:1,4:2,5:0,6:3})[kind]&&t[0]!==lastQ&&!(kind===2&&lv<3&&t[1]>5));
 [id,a]=pick(list);
 if(kind===6)b=pick([...('АМОРСКУТЛБ')].filter(k=>k!==a))
 }
 if(kind===3){let shapes=['<path d="M50 5 96 90H4Z"/>','<rect x="8" y="8" width="84" height="84" rx="4"/>','<circle cx="50" cy="50" r="46"/>','<path d="M50 3 98 39 80 94H20L2 39Z"/>'].map(d=>'<svg viewBox="0 0 100 100" style="fill:#7444de">'+d+'</svg>');id=pick([22,23,24,25]);a=shapes[id-22];b=pick(shapes.filter(o=>o!==a))}
 if(b===undefined)b=pick([a-1,a+1,a+2].filter(v=>v>0&&v<=10));
 qid=lastQ=id;right=R()<.5?0:1;answers=right?[b,a]:[a,b];
 $('question').innerHTML=visual;opts.forEach((el,i)=>{el.innerHTML=answers[i];el.className=''});set('quiz');say(id)
}
function answer(i){
 if(state!=='quiz')return;
 if(i!==right){tone(255,182);wrong++;opts[i].className='bad';setTimeout(()=>opts[i].classList.remove('bad'),350);if(wrong>=2)opts[right].className='glow';say(wrong>=2?16:15,()=>say(qid));return}
 set('pass');money(5);opts[i].className='glow';win();say(pick([12,13]));rain(22)
}
opts.forEach((el,i)=>el.onclick=()=>answer(i));
let magnet=0,collected=0,beat=0,note=0;
let jumpBuffer=0,steps=0,boost=false;
function jump(){
 if(state!=='run'||miss>=2)return;
 if(jumps>=2){jumpBuffer=.14;return}
 vy=jumps?7.31:8.95;jumps++;tone(jumps===1?305:490,996,.31,0,.099,'triangle')
}
function launch(){
 unlock();if(state==='pause'){set(before);if(before==='quiz')say(qid);else say(17);return}
 if(state==='menu'||state==='rest'){set('run');say(lv===1?0:17);combo=0;miss=0}
}
function pause(){
 if(state==='pause'){launch();return}
 if(!['run','quiz','swing'].includes(state))return;before=state;hush();set('pause')
}
$('reset').onclick=()=>{hush();total=saved.coins;build();set('menu')};
$('again').onclick=pause;$('go').onclick=launch;
$('listen').onclick=()=>{unlock();say(state==='quiz'?qid:state==='menu'?18:state==='run'?(events.find(e=>!e.done)?.prompt??0):17)};
addEventListener('pointerdown',e=>{if(!e.target.closest('button')||e.target.closest('#jump')){if(!e.target.closest('#jump')&&state==='menu')launch();else jump()}});
addEventListener('keydown',e=>{if(e.repeat)return;if(['Escape','KeyP'].includes(e.code))pause();else if(['Space','ArrowUp','Enter'].includes(e.code)){e.preventDefault();if(!$('go').hidden)launch();else jump()}else if(e.code==='ArrowLeft'||e.code==='ArrowRight')answer(e.code==='ArrowLeft'?0:1)});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&state!=='pause')pause()});
function fail(e){
 current=e;miss++;combo=0;set('fall');tone(338,79,.54);say(6)
}
function update(dt){
 if(state==='pause'||state==='menu'||state==='rest'||state==='quiz')return;
 let age=clock-stamp;
 if(state==='pass'){if(age>1.32){set('run');vy=7.5;jumps=1}return}
 if(state==='reward'){
 top.rotation.x=-Math.min(1,age*2)*1.57;token.visible=true;token.position.y=.79+Math.min(1,age*1.1)*1.55;token.rotation.y=age*3;
 if(age>4.1){lv++;save();saved={level:lv,coins:total};build();if((lv-1)%5===0){set('rest');say(8)}else set('run')}return
 }
 let e=events.find(o=>!o.done),dist=e?e.x-px:999,kind=e?.type;
 if(state==='fall'){
 py-=dt*4;if(age>1.12){px=current.x-speed*1.58;py=vy=jumps=0;set('run');current.warned=false;boost=false}return
 }
 if(state==='swing'){
 let f=clamp((px-current.x)/5.2,0,1);px+=dt*speed*1.27;current.rope.rotation.z=Math.asin((px-current.x-2.6)/5.22);py=7.23-5.22*cos(current.rope.rotation.z)-1.5;
 if(f>=1){current.done=true;set('run');vy=3.8;jumps=1;miss=0}return
 }
 if(e&&dist<speed*2.03&&dist>0&&!e.warned&&kind!=='quiz'){
 e.warned=true;e.prompt=({log:3,water:4,spring:5,vine:2})[kind];
 if(miss===0&&(lv===1||kind==='vine')&&!src)say(e.prompt)
 }
 let near=dist>-.03&&dist<speed*.47&&kind!=='quiz'&&kind!=='spring'&&py<=.07;
 $('jump').classList.toggle('hint',near);
 if(near&&miss>=2&&dist<speed*.30){vy=8.95;jumps=1;tone(305,996,.31,0,.099,'triangle')}
 let step=dt*(near?(miss?.35:lv<3?.62:.87):1);
 px+=step*speed;steps+=step*speed;
 if(py>0||vy>0){vy-=step*18.6;py=Math.min(4.3,py+step*vy);if(py>=4.3)vy=0;
 if(py<=0){py=vy=jumps=0;boost=false;if(jumpBuffer>0)jump()}}
 jumpBuffer-=dt;
 if(e){
 if(kind==='quiz'&&px>=e.x-.79){e.done=true;py=vy=jumps=0;quiz();return}
 if(kind==='spring'&&px>=e.x-.55){e.done=true;vy=11.4;py=Math.max(.9,py);jumps=1;boost=true;tone(180,1200,.55)}
 if(kind==='log'&&px>=e.x-.5&&px<e.x+.54&&py<.74){fail(e);return}
 if(kind==='vine'&&px>=e.x&&py>.1){current=e;set('swing');tone(390,980,.48);return}
 if((kind==='vine'||kind==='water')&&px>=e.x+.085&&px<=e.end-.07&&py<=0){fail(e);return}
 if(px>e.end+.55){e.done=true;miss=0;combo++;if(lv===1&&combo===1&&!src)say(1)}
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
 let s=state==='pause'?before:state,menu=s==='menu'||s==='rest',run=s==='run',c=clock;
 let h=menu?Math.min(7.7,W*1.5):H,w=h*innerWidth/innerHeight,shift=menu?0:w*(W<10?.27:.235);
 camera.left=-w/2;camera.right=w/2;camera.top=h/2;camera.bottom=-h/2;
 camera.position.x=px+shift;camera.position.y=h*(menu?.173:W<10?.18:.228);camera.updateProjectionMatrix();
 $('sky').style.backgroundPosition=(40+26*sin(px*.028))+'% center';
 let dash=s==='pass'?sin(pi*clamp((c-stamp)/1.32,0,1)):0;
 hero.position.set(px+dash*(shift+w*.06+(right?1:-1)*Math.min(.185*w,.178*h)),py+dash*h*.28+(menu?.054*sin(c*3)+.06:run&&py===0?.092*Math.abs(sin(steps*3.35)):0),0);
 hero.scale.setScalar(menu?Math.min(1.93,w*.428):1);tiger.rotation.y=menu?.21*sin(c*1.32):s==='quiz'||s==='pass'?.17:1.04;
 tiger.rotation.x=boost&&run?-.32:run?.128:0;
 head.rotation.y=menu?.137*sin(c*1.4):-.22;head.rotation.z=.065*sin(3*c);
 for(let i=0;i<2;i++){
 let swing=(i?1:-1)*sin(steps*3.35);
 legs[i].rotation.x=run?(py>0?(i?.87:-.71):swing*1.07):s==='swing'?.743:0;
 arms[i].rotation.x=run?-swing*.98:0;arms[i].rotation.z=s==='swing'?(i?2.91:-2.91):menu&&i?2.33+.36*sin(c*5):(i?1:-1)*(py>0?1.24:.13);
 eyes[i].scale.y=1-.94*Math.pow(Math.max(cos(c*1.83+2),0),170)
 }
 scarf.rotation.x=.135*sin(c*11);tail.rotation.x=.26*sin(c*5);
 shadow.position.x=px;shadow.scale.x=menu?1.24:.54;shadow.visible=s!=='fall'&&s!=='swing'&&py<1.6&&!events.some(e=>px>e.x&&px<e.end);
 trail.forEach((v,i)=>{v.visible=(magnet>0||py>.14)&&(run||s==='swing');if(!v.visible)return;
 let t=(c*1.67+i/12)%1;v.position.set(px-.23-t*1.62,py+.5+.31*sin(c*5+i*42),.19);
 v.scale.setScalar((1-t)*(magnet>0?.123:.063))});
 $('score').style.boxShadow=magnet>0?'0 0 25px 6px #ffda03':'';
 coins.forEach(o=>{if(!o.visible)return;
 let dx=o.position.x-px;o.rotation.y=.78*sin(c*4+o.position.x);
 if(magnet>0&&(run||s==='swing')&&Math.abs(dx)<2.78){let k=Math.min(1,delta*8);o.position.y+=(py+.94-o.position.y)*k;o.position.x-=dx*k}
 if((run||s==='swing')&&Math.abs(dx)<.594&&Math.abs(o.position.y-(py+.94))<1.01){
 o.visible=false;money(1);if(++collected%10===0){magnet=5;win()}tone(720+total%5*96,1318,.23,0,.05)
 }});
 $('fill').style.width=Math.min(100,px/(finish-1.42)*100)+'%';
 renderer.render(scene,camera);requestAnimationFrame(frame)
}
build();set('menu');requestAnimationFrame(frame)
