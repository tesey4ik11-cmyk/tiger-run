const {sin,cos}=Math;
// Costumes are anchored to the moving skull, wrists, boots and spine.
// All geometry is made here; the same fittings are used for both heroes.
export function makeCostumes({T,group,m,box,ball,tube,bake,cone,cylinder,starGeo}){
 const gold=0xffac0a, brass=0xb65919, snow=0xfff5dc, sky=0x32e6fc, ruby=0xf12a33, coal=0x201c39,navy=0x103068,pink=0xff2376,violet=0x7432d8,leaf=0x04a966;
 const both=[-1,1],shape=new T.OctahedronGeometry(1),circle=new T.TorusGeometry(1,.112,8,36),thick=new T.TorusGeometry(1,.24,8,28);
 const ring=(p,c,x,y,z,r,wide=false)=>m(p,wide?thick:circle,c,x,y,z,r,r,r);
 const band=(p,c,y,r,h,z=0)=>m(p,cylinder,c,0,y,z,r,h,r*.87);
 const spike=(p,c,x,y,z,w,h,ang=0)=>m(p,cone,c,x,y,z,w,h,w,ang);
 const jewel=(p,c,x,y,z,r)=>m(p,shape,c,x,y,z,r,r*1.35,r);
 function plate(p,c,points,depth=.055){
  const poly=new T.Shape(points.map(([x,y])=>new T.Vector2(x,y)));
  const geo=new T.ExtrudeGeometry(poly,{depth,bevelSegments:2,bevelThickness:.012,bevelSize:.014});
  return m(p,geo,c,0,0,0,1,1,1)
 }
 function goggles(p,c,lens=sky){
  for(const s of both){
   let eye=group(p,s*.201,.043,.461);eye.rotation.y=.23*s;
   ring(eye,c,0,0,.048,.224);
   ball(eye,lens,-.091,.139,.076,.044,.022,.021,.5);
   box(p,c,s*.512,.063,.247,.233,.122,.103).rotation.y=-s*.9
  }
  box(p,c,0,.105,.515,.095,.075,.043)
 }
 function plumes(p,c,d){
  for(let i=0;i<4;i++){let feather=group(p,d*(.46+.085*i),.43-.063*i,-.202);
   feather.rotation.z=-d*(.27+i*.32);ball(feather,i%2?c:gold,0,.188,0,.092,.315,.061)}
 }
 function wings(p,kind){
  const main=kind===11?0x23dbed:kind===16?0x09ce72:kind===10?0xff431d:kind===12?0x91f6ff:snow;
  for(const s of both){
   let w=group(p,s*.24,.766,-.261);w.scale.x=s;w.rotation.y=s*.37;
   if(kind===11){
    for(let i=0;i<2;i++){
     let f=group(w,.442,i?-.195:.213,0);f.rotation.z=i?-1.954:-.877;
     ball(f,0x401da1,0,0,0,i?.299:.331,i?.512:.745,.088);
     ball(f,i?pink:main,0,0,.034,i?.264:.29,i?.457:.668,.082);
     ball(f,0x552697,.016,.155,.091,.175,.213,.041);
     ball(f,i?gold:pink,.016,.155,.127,.106,.133,.037);
     for(const d of both)ball(f,snow,d*.123,i?.311:.49,.096,.043)
    }
   }else if(kind===16){
    plate(w,0x047164,[[0,0],[.48,.65],[1.08,.91],[.974,.35],[1.17,.113],[.83,.106],[.65,-.13],[.37,-.087],[.187,-.366]]);
    for(let pts of [[[.134,.05],[.859,.746],[.837,.32]],[[.14,.026],[.876,.254],[.994,.17],[.774,.14],[.647,-.045]]])plate(w,main,pts).position.z=.065;
    tube(w,0x092e47,[[.01,0,.08],[.48,.65,.08],[1.08,.91,.08]],.052);
    spike(w,gold,1.128,1.014,.06,.081,.29,-.45);
   }else for(let j=0;j<5;j++){
    const f=group(w,.14+.113*j,.144-.115*j,0);f.rotation.z=-.42-.26*j;
    if(kind===12){jewel(f,j%2?0x25a3fa:main,0,.265,0,.173+.03*j).scale.y=.5}
    else {ball(f,main,0,.253,0,.142,.54,.088);ball(f,kind===10?gold:0x9a83ff,0,.174,.059,.077,.32,.067)}
   }
  }
 }
 const colors={
  4:[0xf6fbff,0x0767cf],5:[0x158044,0xb36114],6:[0xff2475,0xffdb51],10:[0xff4107,0xffc715],
  11:[0xa524dd,0x37edff],12:[0x318bd4,0xc0fcff],16:[0x0d7357,0x94ed3d],17:[0x184ff2,ruby],
  18:[0x7d1439,gold],19:[0x086975,0xff9726],20:[0x0645bd,gold],21:[0x954225,snow],22:[0x27185d,0xe74146],
  28:[0x007e89,0xff9421],29:[0x4c208b,pink]};
 function craft(id){
  const root=new T.Group(),torso=group(root),head=group(root),back=group(root),arm=group(root),foot=group(root);
  let [c,t]=colors[id]||[gold,coal];
  if(colors[id]){
   ball(torso,c,0,.59,0,.394,.337,.353);
   band(torso,coal,.444,.37,.113);box(torso,t,0,.459,.339,.167,.112,.048);
   ball(arm,c,.052,-.139,0,.154,.195,.161,.28);
   box(arm,t,.089,-.224,0,.28,.107,.301,.23);
   box(foot,c,0,-.238,.057,.331,.256,.43);box(foot,t,0,-.347,.051,.341,.092,.453);
   ball(torso,t,0,.867,.017,.452,.114,.394)
  }
  if(id===4||id===28){
   // Rocket pack and swept fins, or leather aviator gear.
   if(id===4){
    for(const s of both){
     const pack=group(back,s*.458,.765,-.369);pack.rotation.z=-s*.22;
     m(pack,cylinder,snow,0,0,0,.177,.684,.177);
     spike(pack,ruby,0,.48,0,.178,.317);band(pack,navy,-.285,.188,.19);
     spike(pack,gold,0,-.553,0,.133,.442,Math.PI);
     box(pack,0x22bbff,s*.184,-.066,0,.122,.34,.14,s*.47)
    }
    box(torso,navy,0,.67,.343,.412,.23,.09);
    for(let j=-1;j<2;j++)ball(torso,[sky,leaf,ruby][j+1],.104*j,.68,.402,.043);
    goggles(head,navy);box(arm,ruby,.121,-.086,0,.132,.095,.333)
   }else{
    for(const s of both){
     ball(head,0x5e2b1d,s*.55,.083,-.003,.117,.226,.173);ball(head,gold,s*.56,.097,.092,.078,.152,.127);
     box(torso,0x80391f,s*.192,.674,.293,.109,.385,.066,-.22*s);
     ball(back,0xff6017,-.023,.848,-.456,.117,.084,.524).rotation.x=.29;
     box(back,0xffac15,s*.093,.723,-.664,.193,.085,.48).rotation.x=.276;
    }
    ball(head,0x713015,0,.402,-.067,.541,.226,.456);
    for(const s of both){ball(head,gold,s*.195,.378,.348,.198,.155,.098);ball(head,navy,s*.195,.388,.387,.16,.122,.083);ball(head,sky,s*.194-.044,.422,.463,.069,.028,.018,.4)}
    ring(torso,gold,0,.625,.36,.106,true);ball(torso,snow,0,.629,.359,.099,.098,.03);
    jewel(torso,ruby,0,.629,.394,.041)
   }
  }
  if(id===5){
   for(const s of both){plumes(head,leaf,s);
    box(torso,0x82421a,s*.172,.624,.325,.186,.166,.084);
    box(torso,0xffbc41,s*.172,.67,.371,.181,.06,.049);
    ball(arm,0x7db816,.109,-.053,0,.19,.082,.201)}
   for(let j=-2;j<=2;j++)ball(torso,0x96dc31,j*.127,.818,.345-.018*j*j,.099,.174,.048,-j*.33);
   box(back,0x694222,0,.645,-.308,.45,.582,.266);
   m(back,cylinder,0x76ba2d,0,.921,-.377,.148,.87,.148,1.57);
   band(head,0x306730,.291,.535,.115);jewel(head,leaf,0,.323,.492,.114)
  }
  if(id===6){
   m(torso,new T.CylinderGeometry(.276,.534,.303,16),pink,0,.469,0,1,1,1);
   for(let j=0;j<12;j++){let a=j*.524;ball(torso,j%2?snow:t,.446*sin(a),.325,.446*cos(a),.127,.074,.117)}
   for(let s of both){ball(torso,pink,s*.135,.763,.402,.164,.107,.06,s*.3);plumes(head,pink,s)}
   jewel(torso,snow,0,.773,.466,.09);
   for(let j=-2;j<=2;j++)m(head,starGeo,gold,.17*j,.403-.021*j*j,.359,.122,.122,.124)
  }
  if([10,11,12,16,29].includes(id)){
   wings(back,id);
   for(let s of both){
    if(id===11||id===29){
     tube(head,coal,[[s*.21,.422,0],[s*.243,.672,0],[s*.426,.754,.01]],.027);
     ball(head,t,s*.426,.754,.01,.081)
    }else{
     let horn=group(head,s*.353,.418,0);horn.rotation.z=-.416*s;
     spike(horn,id===16?gold:t,0,.196,0,.128,.541);
     if(id===12)spike(horn,sky,.144*s,.112,0,.077,.367,-.28*s);
     spike(arm,t,.176,.059,.042,.098,.225,-.85)
    }
   }
   for(let j=-1;j<=1;j++){
    if(id!==11&&id!==29)jewel(head,j?c:t,.133*j,.48-.075*j*j,.31,.149-.035*j*j);
    box(torso,t,0,.657+j*.101,.358,.296-.051*j,.053,.04,.12*j)
   }
   if(id===29){
    for(let j=-1;j<=1;j++)m(head,starGeo,j?snow:gold,.146*j,.39-.074*j*j,.392,.113,.113,.131);
    for(let j=0;j<8;j++){let a=j*.785;ball(torso,j%2?0x8341de:0xff60bb,.311*sin(a),.446,.311*cos(a),.141,.212,.133)}
   }
   if(id===16)for(let j=0;j<5;j++)spike(back,j%2?t:c,0,.974-.13*j,-.49-.09*j,.116,.3)
  }
  if(id===17){
   for(let s of both){
    let side=group(back);side.scale.x=s;
    plate(side,ruby,[[0,.864],[.312,.84],[.623,.004],[.179,.116],[0,.057]]).rotation.x=.65;
    side.position.z=-.77;
    ball(head,navy,s*.451,.056,.285,.184,.146,.119);
    spike(head,navy,s*.536,.172,.251,.1,.326,-s*.59)
   }
   goggles(head,0x0d234b);
   plate(torso,gold,[[-.033,.812],[.18,.812],[.034,.671],[.133,.671],[-.103,.484],[-.044,.622],[-.169,.622]]).position.z=.359
  }
  if(id===18){
   box(torso,snow,0,.661,.326,.288,.301,.068);
   for(let s of both){
    box(torso,gold,s*.185,.679,.325,.044,.35,.091,-.26*s);
    ball(arm,gold,.089,-.02,0,.205,.087,.19);
    for(let i=-1;i<=1;i++)ball(arm,brass,.162,-.103,i*.103,.037,.119,.039)
   }
   box(torso,coal,0,.604,.384,.569,.092,.043,-.486);
   box(head,coal,0,.095,.546,.921,.046,.039,-.235);
   ball(head,coal,-.194,.047,.57,.167,.15,.051);ball(head,gold,-.191,.046,.621,.049)
  }
  if(id===19){
   for(let s of both){
    m(back,cylinder,t,s*.318,.745,-.36,.145,.816,.145);
    tube(torso,coal,[[s*.248,.557,.294],[s*.515,.615,.253],[s*.641,1.092,.075]],.047);
    box(foot,t,0,-.333,.263,.352,.098,.452)
   }
   ring(torso,t,0,.649,.351,.127,true);ball(torso,snow,0,.649,.346,.12,.12,.043);
   box(torso,ruby,.018,.675,.408,.021,.108,.018,-.63)
  }
  if(id===20){
   for(let j=0;j<11;j++){let a=(j-5)*.274;box(torso,j%2?gold:sky,.382*sin(a),.821-.23*cos(a),.349*cos(a),.092,.208,.088,a)}
   for(let j=0;j<5;j++){let f=group(back,0,.522,-.27);f.rotation.z=(j-2)*.446;box(f,gold,0,.757,0,.181,.881,.121);jewel(f,sky,0,1.169,0,.117)}
   jewel(torso,ruby,0,.609,.407,.106)
  }
  if(id===21){
   for(let j=0;j<14;j++){let a=j*.45;ball(torso,snow,.387*sin(a),.864,.351*cos(a),.126)}
   for(let j=-1;j<2;j++)ball(torso,coal,0,.598+.096*j,.364,.038);
   for(let s of both)box(back,0x128cbc,s*.35,.908,-.419,.106,1.89,.12,-s*.541);
   ball(arm,snow,.113,-.23,0,.165,.087,.162);
   for(let s of both)ball(head,0x0383c9,s*.55,.091,0,.158,.213,.177);
  }
  if(id===22){
   for(let j=0;j<4;j++){box(arm,j%2?coal:ruby,.121,.011-j*.087,.006,.292,.105,.401);
    box(torso,j%2?c:coal,0,.742-j*.089,.328,.6-j*.063,.091,.124)}
   for(let d of both)box(back,coal,d*.09,.736,-.43,.123,1.76,.123,-.8*d);
   ring(torso,gold,0,.648,.408,.121,true);
   ball(head,navy,0,-.269,.349,.471,.152,.165)
  }
  if(id===23){
   ball(head,coal,0,.523,0,.583,.306,.435);
   plate(head,coal,[[-.747,.625],[-.342,.589],[0,.904],[.342,.589],[.747,.625],[.553,.307],[-.553,.307]]).position.z=.364;
   tube(head,gold,[[-.729,.625, .44],[-.362,.65,.44],[0,.906,.44],[.362,.65,.44],[.729,.625,.44]],.038);
   ring(head,gold,0,.588,.457,.104,true);jewel(head,ruby,0,.585,.488,.067)
  }
  if(id===24){
   ball(head,brass,0,.047,-.134,.727,.675,.491);
   ring(head,gold,0,.023,.174,.609);
   for(let j=0;j<10;j++){let a=j*.628;ball(head,snow,.649*sin(a),.023+.649*cos(a),.21,.04)}
   box(head,brass,0,.739,0,.32,.203,.322);ball(head,sky,0,.761,.175,.125,.129,.075)
  }
  if(id===25){
   for(let s of both)for(let i=0;i<7;i++)box(head,i%2?gold:navy,s*(.555+.029*i),.412-.125*i,-.042,.388,.143,.386,s*.204);
   ball(head,navy,0,.431,0,.657,.387,.428);band(head,gold,.347,.603,.131);
   jewel(head,gold,0,.582,.419,.173);jewel(head,sky,0,.567,.483,.124)
  }
  if(id===26){
   ball(head,0x1486da,0,.499,0,.545,.301,.46);
   ball(head,snow,0,.83,0,.169);
   for(let j=0;j<16;j++)ball(head,snow,.475*sin(j*.393),.379,.42*cos(j*.393),.121);
   for(let d of both)ball(head,snow,d*.537,.07,-.061,.144,.364,.251)
  }
  if(id===27){
   ball(head,0x2b134c,0,.421,-.024,.679,.364,.472);
   band(head,ruby,.326,.612,.127);
   for(let s of both){
    tube(head,gold,[[.02*s,.402,.466],[.323*s,.532,.464],[.579*s,.846,.301]],.066);
    for(let i=0;i<4;i++)box(head,i%2?navy:ruby,s*(.561+i*.037),.28-i*.116,-.053,.221,.128,.372)
   }
   jewel(head,ruby,0,.441,.498,.144)
  }
  for(const part of [torso,head,arm,foot])if(part.children.length)bake(part);
  return {torso,head,arm,foot,back}
 }
 const cache=new Map();
 return id=>{
  if(!cache.has(id))cache.set(id,craft(id));
  return cache.get(id)
 }
}
