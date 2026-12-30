/* Act 12 moving drawings, part 1: 12.1 to 12.5. Player and drawing helpers: play.js */
(()=>{
const N=NAGAR,P=N.P,{mix,seg,sm,cl,f,tx,ln,po,rc,ci,ar,fl,wa,rnd}=P,W="var(--water)",R="var(--red)",K="var(--ink)",K2="var(--ink2)",PA="var(--paper)",TI="var(--tint)",MUD="#a5804e",GR="#5d9a48";
/* ---- 12.1 intakes ---- */
const PY=[130,180,230],pick=y=>y<112?0:y<162?1:2;
const gate=(x,y,open,w=8)=>rc(x-1,y-9,w+2,18,"var(--water-t)")+rc(x+w/2-2.5,open?y-28:y-10,5,20,R);
const bars=(x,y)=>ln([[x,y-9],[x,y+9]],K,2.5,"2.5 2.5");
const house=(x,w,y)=>rc(x,y-26,w,26,PA,K,1.6)+rc(x+w/2-6,y-18,12,18,TI,K,1.2);
const bank=(x0,x1,b,top)=>P.ground([[0,b],[x0,b],[x1,top],[480,top]]);
const tower=(S,dry)=>{const t=S.t,shut=t>.82,y=mix(98,192,sm(seg(t,.22,.62))),g=pick(y),b=284,x=120,op=i=>!shut&&i===g;let o=wa(0,400,y,b,S.ph)+bank(300,390,b,56);
 o+=ln([[232,50],[396,50]],K,4)+ln([[290,50],[290,56]],K,2)+tx(262,40,"footbridge",{c:K2});
 o+=rc(x,50,110,b-50,PA)+(dry?"":rc(x,y,110,b-y,"var(--water-t)")+ln([[x,y],[x+110,y]],W,2));
 const q=shut?0:1;
 /* pipe under the bank */
 o+=rc(166,262,314,16,PA,K,1.6)+(q?rc(167,263,313,14,"var(--water-t)"):"");
 if(dry){o+=rc(166,118,18,160,PA,K,1.6)+(q?rc(167,PY[g],16,277-PY[g],"var(--water-t)"):"");PY.forEach((p,i)=>{o+=rc(128,p-7,39,14,op(i)?"var(--water-t)":PA,K,1.4)+gate(143,p,op(i))})}
 else{o+=rc(166,62,18,216,PA,K,1.6)+rc(167,shut?258:y+4,16,277-(shut?258:y+4),"var(--water-t)");PY.forEach((p,i)=>{o+=gate(162,p,op(i))})}
 o+=rc(x,50,9,b-50,K2)+rc(x+101,50,9,b-50,K2)+rc(x,b-7,110,9,K2);if(!shut||dry)o+=rc(166,263,20,14,q?"var(--water-t)":PA);
 PY.forEach(p=>{o+=rc(x-1,p-9,11,18,p>y?"var(--water-t)":PA)+bars(x+3,p);if(!dry)o+=rc(x+100,p-9,11,18,p>y?"var(--water-t)":PA)+bars(x+106,p)});
 o+=house(112,126,50);
 if(q)o+=fl([[6,PY[g]+8],[90,PY[g]],[175,PY[g]],[175,270],[478,270]],S.ph,{n:15,v:.13});
 if(shut&&dry){const h=26+6*Math.sin(S.ph*3);[140,175,210].forEach(X=>o+=ar(X,320,X,320-h,R,3))}
 o+=tx(10,y-8,"reservoir",{c:W,b:1})+tx(472,254,"to the works",{a:"end",b:1});
 if(dry)o+=tx(175,92,shut?"empty":"dry inside",{a:"middle",b:1});
 if(shut&&dry)o+=tx(232,316,"the water pushes the tower up",{c:R,b:1});
 if(!dry)o+=ln([[240,y+24],[214,y+24]],K2,1)+tx(243,y+29,"same level",{z:13});
 else if(!shut)o+=ln([[243,214],[186,214]],K2,1)+tx(246,219,"pipe",{z:13});
 return o};
const river=S=>{const y=mix(196,96,sm(seg(S.t,.2,.55))),fl0=seg(S.t,.3,.55),b=270,g=pick(y);let o=wa(0,300,y,b,S.ph,{a:1.3+fl0*2});
 for(let i=0;i<Math.round(8+50*fl0);i++){const d=rnd(i)**2.2*(b-y-10),X=(rnd(i+99)*300+S.ph*28*(1+fl0))%262;o+=ci(X,b-4-d,1.7,MUD)}
 for(let i=0;i<Math.round(1+4*fl0);i++){const X=(i*61+S.ph*(20+20*fl0))%250;o+=ln([[X,y-2],[X+16,y-5]],"#7b5a32",4)}
 o+=P.ground([[0,b],[262,b],[262,70],[480,70]]);
 o+=rc(262,70,74,214,PA)+rc(270,y+3,58,276-y-3,"var(--water-t)")+ln([[270,y+3],[328,y+3]],W,2)+rc(262,70,8,212,K2)+rc(328,70,8,212,K2)+rc(262,276,74,8,K2);
 PY.forEach((p,i)=>{o+=gate(262,p,i===g)+bars(258,p)});
 o+=house(250,98,70)+rc(291,52,16,14,R)+rc(296,66,6,196,K2)+rc(292,254,14,10,K2)+rc(300,56,180,6,K2)+ln([[384,59],[384,59]],K);
 o+=fl([[20,PY[g]+4],[250,PY[g]],[284,PY[g]],[299,258],[299,59],[478,59]],S.ph,{n:16,v:.13});
 return o+tx(8,y-10,"river",{c:W,b:1})+tx(299,38,"pump",{a:"middle",c:R,b:1})+tx(472,48,"to the works",{a:"end",b:1})+tx(346,160,"intake well",{b:1})+tx(346,178,"2 to 6 m wide",{z:13})+tx(12,b+22,"sand moves along the bed",{z:13})};
const subm=S=>{const y=92+3*Math.sin(S.ph*.6),b=236,X=mix(-90,330,S.t);let o=wa(0,360,y,b,S.ph)+P.ground([[0,b],[290,b],[345,64],[480,64]]);
 o+=po([[X,y-14],[X+84,y-14],[X+72,y+10],[X+12,y+10]],K2)+rc(X+44,y-32,24,18,PA,K,1.5);
 o+=po([[62,b+26],[62,b-34],[142,b-34],[142,b+26]],TI,K,2)+po([[84,b-38],[120,b-38],[111,b-18],[111,b+14],[93,b+14],[93,b-18]],"var(--water-t)",K,1.5)+ln([[82,b-39],[122,b-39]],K,5,"3 3");
 o+=rc(93,b+6,296,14,"var(--water-t)",K,1.5)+rc(376,64,60,200,PA)+rc(382,y+6,48,256-y-6,"var(--water-t)")+rc(376,64,6,196,K2)+rc(430,64,6,196,K2)+rc(376,256,60,7,K2)+rc(374,b+7,10,12,"var(--water-t)");
 o+=house(366,80,64)+rc(398,46,16,14,R)+rc(403,60,6,176,K2)+rc(406,49,74,6,K2);
 o+=fl([[40,150],[102,b-40],[102,b+13],[400,b+13],[406,228],[406,52],[478,52]],S.ph,{n:15,v:.13});
 return o+tx(12,b-52,"mouth with a strainer",{b:1,z:13})+tx(406,30,"pump",{a:"middle",c:R,b:1})+tx(152,b-10,"concrete block",{z:13})+tx(220,b+42,"pipe under the bed",{a:"middle",z:13})+tx(442,180,"sump",{b:1,z:13})+tx(442,196,"well",{b:1,z:13})};
const weir=S=>{const k=sm(seg(S.t,.28,.6)),built=sm(seg(S.t,.15,.3)),b=262,y=mix(236,186,k),run=sm(seg(S.t,.48,.75)),h=mix(0,72,built);
 /* seen from downstream: the wall across the river, the higher water behind it */
 let o=wa(0,300,y,b,S.ph)+(built>0?rc(0,b-h,300,h,K2,K,1.5,.8):"")+(built>.9?[40,95,150].map(x=>ln([[x,b-h],[x,238]],K,.8)).join(""):"");
 if(k>.96)for(let i=0;i<30;i++){const X=6+i*8.6,q=(rnd(i)+S.ph*.9)%1;o+=ln([[X,mix(188,226,q)],[X,mix(188,226,q)+10]],W,2)}
 if(built>0)o+=wa(0,300,238,b,S.ph,{a:1});
 o+=P.ground([[0,b],[258,b],[290,90],[480,90]]);
 o+=rc(266,198,86,18,run>0?"var(--water-t)":PA,K,1.6)+[0,1,2,3].map(i=>ln([[268+i*4,198],[268+i*4,216]],K,1.3)).join("");
 o+=rc(350,90,62,190,PA)+rc(356,mix(272,190,run),50,272-mix(272,190,run),"var(--water-t)")+rc(350,90,6,190,K2)+rc(406,90,6,190,K2)+rc(350,272,62,8,K2)+rc(345,199,12,16,run>0?"var(--water-t)":PA);
 o+=house(338,86,90)+rc(373,72,16,14,R)+rc(378,86,6,170,K2)+rc(381,76,99,6,K2);
 if(run>.3)o+=fl([[200,196],[262,207],[352,207],[381,240],[381,79],[478,79]],S.ph,{n:14,v:.13});
 return o+tx(8,y-10,"river",{c:W,b:1})+(built>.9?tx(110,222,"weir",{a:"middle",b:1,c:PA}):"")+tx(308,190,"channel",{a:"middle",z:13})+tx(420,170,"sump",{b:1,z:13})+tx(420,186,"well",{b:1,z:13})+tx(381,56,"pump",{a:"middle",c:R,b:1})+tx(420,108,"to the",{z:13})+tx(420,123,"works",{z:13})+(S.t<.15?tx(130,190,"too shallow: the opening is dry",{a:"middle",c:R,b:1,z:13}):"")+tx(8,b+24,"seen from downstream",{c:K2,z:13})};
const pont=S=>{const y=mix(112,214,.5-.5*Math.cos(S.t*Math.PI*2)),b=276;let o=wa(0,380,y,b,S.ph)+P.ground([[0,b],[250,b],[372,72],[480,72]]);
 const mx=(250+342)/2-10,my=Math.min(y+26,200);
 const pipe=[];for(let i=0;i<=14;i++){const k=i/14,u=1-k;pipe.push([u*u*186+2*u*k*(mx)+k*k*384,u*u*(y-26)+2*u*k*(y+6)+k*k*66])}
 o+=ln(pipe,K,9)+ln(pipe,"var(--water-t)",5)+rc(384,60,96,12,"var(--water-t)",K,1.6)+rc(376,56,16,20,K2);
 o+=rc(96,y-10,110,20,K2,K,1.5)+rc(120,y-34,46,24,PA,K,1.6)+rc(134,y-28,18,14,R)+rc(140,y-12,6,46,K2)+po([[128,y+46],[158,y+46],[148,y+32],[138,y+32]],"var(--water-t)",K,1.6)+ln([[126,y+47],[160,y+47]],K,4,"3 3")+ln([[166,y-26],[190,y-26]],K,7);
 o+=ln([[100,y+10],[60,b]],K2,1.4,"4 4")+rc(52,b-6,16,8,K2);
 o+=fl([[60,Math.min(y+70,b-9)],[143,y+48],[143,y-22],[186,y-26],...pipe.slice(1),[478,66]],S.ph,{n:16,v:.13});
 return o+tx(8,y-10,"river",{c:W,b:1})+tx(143,y-42,"pump on a pontoon",{a:"middle",b:1})+tx(472,48,"to the works",{a:"end",b:1})+tx(384,122,"flexible pipe",{z:13})+tx(72,b-8,"anchor",{z:13})};
const canal=S=>{const off=sm(seg(S.t,.6,.72)),y=mix(128,238,off),b=240;let o=wa(60,300,y,b,S.ph)+P.ground([[0,100],[40,100],[110,b],[210,b],[280,100],[480,100]]);
 o+=rc(296,100,60,178,PA)+rc(302,mix(134,240,off),48,272-mix(134,240,off),"var(--water-t)")+rc(296,100,6,176,K2)+rc(350,100,6,176,K2)+rc(296,272,60,7,K2);
 o+=rc(216,205,84,13,off>.6?PA:"var(--water-t)",K,1.6)+po([[204,196],[218,204],[218,219],[204,228]],off>.6?PA:"var(--water-t)",K,1.6)+ln([[203,194],[203,230]],K,4,"3 3")+rc(294,206,10,11,off>.6?PA:"var(--water-t)");
 o+=rc(322,212,30,0)+gate(316,212,off<.5)+rc(319,62,5,130,K2)+ln([[308,62],[335,62]],K,4)+rc(328,252,152,13,"var(--water-t)",K,1.6)+rc(326,253,12,11,"var(--water-t)");
 if(off<.5)o+=fl([[130,170],[205,211],[306,211],[334,256],[478,258]],S.ph,{n:14,v:.15});
 for(let i=0;i<3&&off<.5;i++)o+=ci(150+i*26,170+i*10,6,"none",W,1.6)+ci(150+i*26,170+i*10,1.8,W);
 return o+(off<.08?tx(160,y-10,"canal",{a:"middle",c:W,b:1}):"")+tx(344,58,"valve",{z:13})+tx(364,150,"intake well",{b:1})+tx(472,246,"to the works",{a:"end",b:1})+tx(196,262,"mouth with a fine screen",{a:"middle",z:13})+(off<.4?tx(160,152,"flows towards you",{a:"middle",z:12,c:K2}):tx(160,190,"closed for repair",{a:"middle",c:R,b:1}))};
N.play("intakes",{label:"Section through seven kinds of intake",h:330,draw:S=>[()=>tower(S,0),()=>tower(S,1),()=>river(S),()=>subm(S),()=>weir(S),()=>pont(S),()=>canal(S)][S.m](),modes:[
 {n:"Wet tower",dur:18,at:.1,say:[[0,"The reservoir is full. Water stands in the tower as high as outside. The gates sit on the inner shaft. The top one is open, because the best water is a little below the surface."],[.3,"In summer the level falls. Before the top opening comes too close to the floating rubbish, the operator closes it and opens the next one."],[.58,"The level is low, and only the lowest gate can still be used."],[.82,"All gates are closed for a repair of the pipe. The shaft is empty, but the tower itself stays full of water. So the water inside presses it down, and it can be built lighter."]]},
 {n:"Dry tower",dur:18,at:.1,say:[[0,"The water goes from the opening straight into the pipe. The rest of the tower is dry, so people can climb down to repair the gates."],[.3,"The level falls, and the operator opens the gate at the right height. Water can be taken from any depth."],[.58,"The level is low, and the lowest gate is open."],[.82,"All gates are closed. Now there's no water in the tower at all, but the reservoir still pushes it up from below. So a dry tower must be built heavier than a wet one."]]},
 {n:"River well",dur:16,at:.05,say:[[0,"The dry months. The river is low, and the lowest gate is open."],[.24,"The flood comes. It carries much more sand, most of it near the bed, and branches on the surface."],[.5,"Now the top gate is open. The water there has less sand than the water below, and the bars keep the branches out."]]},
 {n:"Submerged",dur:14,at:.3,say:[[0,"The mouth lies in a concrete block on the bed. A pipe under the bed takes the water to a sump well on the bank, and a pump lifts it."],[.35,"A boat can pass over it, because nothing stands in the river. It's also cheap."],[.75,"But if the strainer is blocked, a diver has to clean it. So it's used for small supplies."]]},
 {n:"Weir",dur:14,at:.9,say:[[0,"This river is wide but shallow. In the dry months the water doesn't reach the opening."],[.15,"A low wall, the weir, is built across the river. You see it from the downstream side."],[.3,"The water rises behind it until it flows over the top. Now the opening is under water."],[.6,"The water runs through a channel into the sump well, and the pump lifts it. The rest of the river flows on over the weir."]]},
 {n:"Floating",dur:14,loop:1,at:.02,say:[[0,"The pump stands on a pontoon, which is a floating platform. The mouth hangs a little below the surface."],[.25,"When the river falls, the pontoon goes down with it. The mouth stays at the same depth below the surface."],[.55,"When the river rises, it goes up again. The flexible pipe follows. This suits wide rivers whose level changes a lot."]]},
 {n:"Canal",dur:14,at:.2,say:[[0,"A canal is kept at a nearly constant level, so one opening is enough. The mouth has a fine screen, and the valve stands in a well in the bank."],[.6,"But canals are closed from time to time for repairs. For these days the town needs a storage tank with enough water."]]}]});
/* ---- 12.2 titration of the laundry water: 100 mL, OH 50, CO3 100 mg/L as CaCO3; 1 mL acid takes away 0.2 meq/L ---- */
const K1=10**-6.35,Ka2=10**-10.33,pH=v=>{const alk=(3-.2*v)/1000,C=.001;let a=2,b=13;for(let i=0;i<50;i++){const m=(a+b)/2,h=10**-m,D=h*h+K1*h+K1*Ka2,q=C*(K1*h+2*K1*Ka2)/D+1e-14/h-h;q>alk?b=m:a=m}return a};N.pHlaundry=pH;
N.play("titrate",{label:"Titration of laundry water with acid, and the pH curve",h:300,read:S=>{const v=S.t*16;return[["Acid added",f(v,1)+" mL"],["pH",f(pH(v),1)],["P, as CaCO₃",v>=10?"100 mg/L":"not yet"],["T, as CaCO₃",v>=15?"150 mg/L":"not yet"]]},modes:[{n:"",dur:20,at:.3,say:[[0,"Phenolphthalein makes the water pink. The first drops of acid use up the hydroxide: OH⁻ + H⁺ → H₂O."],[.32,"Now the acid turns carbonate into bicarbonate. The pink gets paler."],[.625,"10 mL, pH 8.3: the pink is gone. P = 10 mL × 1 mg in 0.1 L = 100 mg/L. Methyl orange is added, and the water turns yellow."],[.66,"The acid now turns the bicarbonate into carbonic acid. The pH falls slowly."],[.9375,"15 mL, pH about 4.5: yellow turns to orange-red. T = 150 mg/L."]]}],draw:S=>{
 const v=S.t*16,p=pH(v),mo=v>=10,c=mo?(p>4.6?"#f0c53a":"#e2592b"):"#e0459b",op=mo?.75:cl((p-8.3)/2.2)*.7+.04;let o=rc(96,6,14,128,PA,K,1.6)+rc(97.5,8+v*7,11,125-v*7,"var(--water-t)")+rc(100,134,6,12,K2)+ln([[92,140],[114,140]],K,3);
 for(let i=0;i<=16;i+=5)o+=ln([[110,8+i*7],[117,8+i*7]],K,1.2)+tx(121,12+i*7,i,{z:12});
 if(S.on)o+=ci(103,150+(S.ph*2.2%1)*50,3,W);
 o+=`<path d="M92 166H114V200L150 268Q152 278 142 278H64Q54 278 56 268L92 200Z" fill="${PA}" stroke="${K}" stroke-width="2"/><path d="M83.500 216H122.500L149 268Q150 276.500 142 276.500H64Q56 276.500 57 268Z" fill="${c}" opacity="${op.toFixed(2)}"/>`;
 o+=tx(103,295,mo?"methyl orange":"phenolphthalein",{a:"middle",b:1,c:mo?"var(--warn)":R})+tx(90,60,"acid",{a:"end"});
 const G=P.gr(214,30,246,204,{x0:0,x1:16,y0:2,y1:12,xt:[0,5,10,15],yt:[2,4,6,8,10,12],yl:"pH",xl:"mL of acid added"});
 o+=G.s+G.cv(pH,0,16,"var(--ink3)",1.4,"4 4",120)+G.cv(pH,0,v,R,3,"",120);[[10,"8.3: pink disappears"],[15,"4.5: orange-red"]].forEach(([a,s])=>{if(v>=a)o+=ln([[G.X(a),G.Y(pH(a))],[G.X(a),234]],"var(--ink3)",1.2,"3 3")+ci(G.X(a),G.Y(pH(a)),4.5,R)});
 if(v>=10)o+=tx(G.X(10)+8,G.Y(8.3)-6,"8.3",{b:1,c:R});if(v>=15)o+=tx(G.X(15)-9,G.Y(4.5)+4,"4.5",{a:"end",b:1,c:R});
 return o+ci(G.X(v),G.Y(p),5.5,W,PA,2)}});
/* ---- 12.3 alum: stirring twice, then settling ---- */
N.play("floc",{label:"Clay particles that join to flakes and sink",h:290,read:S=>{const t=S.t;return t<.2?[["Tank","flash mixer"],["Time",f(t/.2*60)+" s"],["G","800 per second"]]:t<.7?[["Tank","flocculator"],["Time",f((t-.2)/.5*30)+" min"],["G","40 per second"]]:[["Tank","settling tank"],["Time",f((t-.7)/.3*2.5,1)+" h"],["G","nearly 0"]]},modes:[{n:"",dur:22,at:.62,say:[[0,"Flash mixer. The wheel turns fast, and the alum is spread through all the water in less than a minute."],[.2,"Flocculator. The paddles turn slowly. The particles have lost their charge, so they stick together when they meet."],[.45,"Small flakes join to larger ones. If you stirred as fast as before, they would be torn apart."],[.7,"Settling tank. Nobody stirs. The large flakes are heavy enough to sink, and clear water stays above."]]}],draw:S=>{
 const t=S.t,fa=t<.2,sl=t>=.2&&t<.7,x=70,w=340,y=46,b=262,g=seg(t,.22,.7);let o=rc(x,y+14,w,b-y-14,"var(--water-t)")+(t<.7?rc(x,y+14,w,b-y-14,MUD,"none",0,.14*(1-g*.7)):"");
 const a=S.ph*(fa?11:sl?1.5:0),nn=64;
 if(!fa&&!sl)o+="";else o+=rc(238,20,4,fa?200:178,K2)+[-1,1].map(s=>po(fa?[[240,206],[240+s*42*Math.cos(a),200],[240+s*42*Math.cos(a),216],[240,212]]:[[240+s*62*Math.cos(a),92],[240+s*92*Math.cos(a),92],[240+s*92*Math.cos(a),196],[240+s*62*Math.cos(a),196]],K2,K,1,fa?1:.3)).join("")+(fa?"":ln([[240-92*Math.cos(a),110],[240+92*Math.cos(a),110]],K2,2.5)+ln([[240-92*Math.cos(a),178],[240+92*Math.cos(a),178]],K2,2.5));
 for(let i=0;i<nn;i++){const pos=(q,lv)=>{return[x+26+rnd(q*17.37+lv*53.71+2)*(w-52),y+34+rnd(q*9.13+lv*31.3+5)*(b-y-60)]};const lv=g*3.2;let p=[0,0],L=Math.floor(lv),q=sm(lv-L);const A=pos(i>>L,L),B=pos(i>>(L+1),L+1);p=[mix(A[0],B[0],q),mix(A[1],B[1],q)];
  const sp=fa?9:sl?5:0,cyc=S.ph*(fa?5:.8);const id=i>>Math.round(lv);p[0]+=Math.sin(cyc+rnd(id)*9)*sp*2;p[1]+=Math.cos(cyc*1.1+rnd(id+40)*9)*sp;
  const n=1<<Math.min(3,Math.round(lv)),k=i%n,an=k*2.4,rr=n>1?2.6*Math.sqrt(k):0;p[0]+=Math.cos(an)*rr*1.6;p[1]+=Math.sin(an)*rr*1.6;
  if(t>=.7){const d=seg(t,.7+rnd(id)*.05,.93);p[1]=mix(p[1],b-6-rnd(i)*12,d)}
  o+=ci(cl(p[0],x+5,x+w-5),cl(p[1],y+20,b-4),3.1,MUD)}
 o+=ln([[x,y],[x,b],[x+w,b],[x+w,y]],K,3)+ln([[x,y+14],[x+w,y+14]],W,2);if(t<.12)o+=ar(130,14,150,56,R,2.5)+tx(122,14,"alum",{a:"end",c:R,b:1});
 return o+tx(240,284,fa?"strong stirring, 30 to 60 seconds":sl?"gentle stirring, 20 to 40 minutes":"no stirring, 2 to 4 hours",{a:"middle",b:1})}});
/* ---- 12.3 rapid sand filter ---- */
const HL=h=>.25+2.25*(h/48)**1.6,TB=h=>.75*Math.exp(-h/2)+.25+.0009*Math.exp(Math.max(0,h-8)/6.2);
N.play("rsf",{label:"Rapid sand filter while filtering and while being washed",h:328,read:S=>{if(!S.m){const h=S.t*48;return[["Since the last washing",f(h)+" h"],["Head loss",f(HL(h),2)+" m"],["Turbidity after the filter",f(TB(h),1)+" NTU"]]}const m=S.t*14,e=m<1?.7+.35*sm(m):m<11?1.05:1.05-.35*sm((m-11)/1.5);return[["Washing",f(Math.min(m,11))+" min"],["Depth of the sand",f(e*100)+" cm"],["Upward speed",m<11.2?"0.6 m a minute":"0"]]},modes:[
 {n:"Filtering",dur:18,at:.4,say:[[0,"A clean bed. The water runs down through 70 cm of sand. The head loss is only 0.25 m."],[.25,"The flakes stick to the grains, most of them near the top. The gaps get narrower, and the water needs more pressure."],[.7,"The upper sand is nearly full. The head loss grows faster and faster."],[.97,"After 48 hours the head loss is 2.5 m. The filter has to be washed."]]},
 {n:"Washing",dur:18,at:.4,say:[[0,"The inlet is closed. Clean water comes from below."],[.08,"The sand floats and grows from 70 to 105 cm. The grains rub against each other, and the dirt comes off."],[.4,"The dirty water flows over the edge of the channels and away. It gets clearer from minute to minute."],[.79,"After 10 minutes the water is stopped. The sand sinks back, and the filter can work again. The first water still runs to waste."]]}],draw:S=>{
 const wsh=S.m,h=S.t*48,m=S.t*14,e=wsh?(m<1?sm(m):m<11?1:1-sm((m-11)/1.5)):0,x=60,w=wsh?300:210,bs=246,hs=mix(84,126,e),ys=bs-hs,yw=wsh?74:52,dirt=wsh?Math.max(0,1-m/9):0;let o="";
 o+=rc(x,yw,w,ys-yw+4,"var(--water-t)")+rc(x,bs,w,26,TI)+rc(x,ys,w,hs,"#e7cf96","none",0,wsh?.35:.55);
 const cols=wsh?22:15,rows=9;for(let r=0;r<rows;r++)for(let c=0;c<cols;c++){const dx=wsh&&e>.2?Math.sin(S.ph*7+r*3+c*5)*3*e:0,dy=wsh&&e>.2?Math.cos(S.ph*6+r*5+c*2)*3*e:0,X=x+8+(c+(r%2)*.5)*((w-16)/cols),Y=ys+6+r*((hs-10)/(rows-1));o+=ci(X+dx,Y+dy,3.7,"#d3ab58","#8d6a2c",.8)}
 if(!wsh){for(let r=0;r<rows;r++){const lo=cl(seg(S.t,0,1)*2.2-r*.24);for(let c=0;c<cols;c++)if(lo>rnd(r*31+c)*1.02)o+=ci(x+15+(c+(r%2)*.5)*((w-16)/cols),ys+6+r*((hs-10)/(rows-1)),2.6,"#6d4a26")}for(let i=0;i<16;i++){const Y=yw+6+((rnd(i)+S.ph*.13)%1)*(ys-yw-6);o+=ci(x+12+rnd(i+9)*(w-24),Y,2,"#6d4a26")}}
 for(let i=0;i<30;i++)o+=ci(x+8+(i%15)*((w-16)/14),bs+7+Math.floor(i/15)*11,5,PA,K2,1);
 if(wsh){o+=rc(x,yw,w,ys-yw,MUD,"none",0,.55*dirt);[96,216,300].slice(0,2).forEach(q=>{const X=x+q-26;o+=po([[X,86],[X,112],[X+44,112],[X+44,86]],PA,K,2)+(m<11.2?rc(X+2,94,40,17,"var(--water-t)")+rc(X+2,94,40,17,MUD,"none",0,.7*dirt)+ar(X-14,82,X+7,98,W,2)+ar(X+58,82,X+37,98,W,2):"")})}
 o+=ln([[x,40],[x,272],[x+w,272],[x+w,40]],K,3)+ln([[x,yw],[x+w,yw]],W,2);
 if(!wsh){const v=.2*(1-.6*S.t);o+=rc(20,58,40,10,"var(--water-t)",K,1.4)+rc(x+w/2-6,272,12,22,"var(--water-t)",K,1.4)+rc(x+w/2-6,292,150,12,"var(--water-t)",K,1.4)+[.25,.5,.75].map(k=>fl([[x+w*k,yw+8],[x+w*k,262],[x+w/2,268],[x+w/2,298],[x+w/2+142,298]],S.ph,{n:7,v:.16})).join("")+tx(x+w/2+4,318,"clean water",{z:13})+tx(16,50,"in",{b:1});
  const G=P.gr(324,56,136,180,{x0:0,x1:60,y0:0,y1:3,xt:[0,24,48],yt:[0,1,2,3],yl:"head loss (m)",yc:R,xl:"hours"});o+=G.s+ln([[324,G.Y(2.5)],[460,G.Y(2.5)]],R,1.3,"5 4")+tx(456,G.Y(2.5)-5,"wash at 2.5",{a:"end",c:R,z:12})+G.cv(HL,0,48,"var(--ink3)",1.3,"4 4")+G.cv(HL,0,h,R,3)+ci(G.X(h),G.Y(HL(h)),5,R,PA,2);o+=tx(x+w+8,ys+46,"sand",{b:1})+tx(x+w+8,bs+17,"gravel",{z:13})}
 else{if(m<11.2)o+=rc(x+w/2-6,272,12,26,"var(--water-t)",K,1.4)+fl([[x+w/2,316],[x+w/2,262]],S.ph,{n:4,v:.7})+[.12,.3,.5,.7,.88].map(k=>fl([[x+w*k,262],[x+w*k,120]],S.ph,{n:6,v:.35})).join("")+tx(x+w/2+14,300,"clean water from below",{z:13});
  o+=ln([[x+w+14,ys],[x+w+14,bs]],R,2)+ln([[x+w+8,ys],[x+w+20,ys]],R,2)+ln([[x+w+8,bs],[x+w+20,bs]],R,2)+tx(x+w+24,(ys+bs)/2+5,f(70+35*e)+" cm",{c:R,b:1})+tx(x+w+10,104,"channels",{b:1})+tx(x+w+10,120,"for dirty water",{z:12})}
 return o}});
/* ---- 12.4 service reservoir over the hottest day ---- */
const HR=[.4,.4,.4,.5,.7,1.1,1.5,1.5,1.4,1.3,1.2,1,1,1,1,1,1.1,1.3,1.4,1.3,1.1,1,.8,.6],use=h=>{let s=0;const i=Math.min(23,Math.floor(h));for(let k=0;k<i;k++)s+=HR[k];return 1200*(s+HR[i]*(h-i))},SR=720,sto=h=>SR+1200*h-use(h);N.reservoir={use,sto};
N.play("reservoir",{label:"The service reservoir fills at night and empties by day",h:310,read:S=>{const h=S.t*24,i=Math.min(23,Math.floor(h));return[["Time",String(i).padStart(2,"0")+":"+String(Math.floor(h%1*60+1e-6)).padStart(2,"0")],["Comes in","1200 m³/h"],["Goes out",f(1200*HR[i])+" m³/h"],["Balancing water",f(sto(h))+" m³"]]},modes:[{n:"",dur:20,at:.21,say:[[0,"Midnight. The town sleeps and uses less than half of what comes in. The reservoir fills."],[5/24,"Five in the morning. 3120 m³ more have come in than were used, so the reservoir is full. From now on the town uses more."],[7/24,"Between six and eight, 1800 m³ an hour go out and only 1200 come in. The level falls."],[11/24,"In the middle of the day as much goes out as comes in. The level stays."],[16/24,"In the evening the town uses more again."],[21/24,"Nine in the evening. The balancing water is used up. The largest level minus the lowest is 3120 + 720 = 3840 m³. That's the balancing storage."]]}],draw:S=>{
 const h=S.t*24,i=Math.min(23,Math.floor(h)),q=1200*HR[i],s=sto(h),y0=206,H=100,y=y0-s/3840*H;let o=P.ground([[0,280],[480,280]]);
 o+=[78,112,146,180].map(x=>rc(x-4,226,8,54,K2)).join("")+rc(60,94,138,134,PA,K,3)+rc(62,y,134,y0-y,"var(--water)","none",0,.5)+rc(62,y0,134,20,W,"none",0,.85)+ln([[62,y],[196,y]],W,2.5)+po([[52,94],[206,94],[180,78],[78,78]],K2);
 o+=tx(129,220,"fire and reserve",{a:"middle",z:12,c:PA})+(y0-y>24?tx(129,(y+y0)/2+5,f(s)+" m³",{a:"middle",b:1}):tx(129,y-8,f(s)+" m³",{a:"middle",b:1}));
 o+=ln([[14,278],[14,66],[70,66],[70,92]],K,9)+ln([[14,278],[14,66],[70,66],[70,92]],"var(--water-t)",5)+fl([[14,278],[14,66],[70,66],[70,100]],S.ph,{n:9,v:.35});
 const wd=2+q/1800*8;o+=ln([[186,226],[186,262],[246,262]],K,wd+4)+ln([[186,226],[186,262],[246,262]],"var(--water-t)",wd)+fl([[186,226],[186,262],[246,262]],S.ph*(q/1200),{n:6,v:.45,r:Math.min(3.4,1.6+q/1000)})+tx(24,58,"in: 1200",{b:1,c:W})+tx(204,247,"out: "+q,{b:1,c:R});
 const G=P.gr(286,40,180,190,{x0:0,x1:24,y0:0,y1:28800,xt:[0,6,12,18,24],yt:[0,10000,20000],yf:v=>v/1000,yl:"thousand m³ since midnight",xl:"hour"});o+=G.s+G.cv(v=>1200*v,0,24,W,1.2,"4 4")+G.cv(use,0,24,R,1.2,"4 4",96)+G.cv(v=>1200*v,0,h,W,3)+G.cv(use,0,h,R,3,"",96);
 if(h>.5)o+=ln([[G.X(h),G.Y(1200*h)],[G.X(h),G.Y(use(h))]],K,2.5);
 return o+tx(G.X(9.5),G.Y(20500),"come in",{a:"end",c:W,b:1})+tx(G.X(15),G.Y(10500),"used",{c:R,b:1})}});
/* ---- 12.5 sewer through a day. Manning, n = 0.013, partly full ---- */
const geo=(D,k)=>{const a=2*Math.acos(1-2*k);return{A:D*D/8*(a-Math.sin(a)),R:D/4*(1-Math.sin(a)/a)}},man=(D,s,k)=>{const g=geo(D,k),V=g.R**(2/3)*Math.sqrt(s)/.013;return{V,Q:V*g.A}},dep=(D,s,Q)=>{let a=.01,b=.93;for(let i=0;i<40;i++){const m=(a+b)/2;man(D,s,m).Q<Q?a=m:b=m}return a},SF=[.4,1/3,1/3,.36,.6,1.2,1.9,2.25,2,1.6,1.3,1.1,1,1,.9,.9,1,1.3,1.5,1.4,1.2,.9,.7,.5],fac=h=>{const i=Math.floor(h)%24,k=h-Math.floor(h);return mix(SF[i],SF[(i+1)%24],sm(k))};
const SW=[{D:.45,s:1/2000,Q:.041/2.25},{D:.7,s:1/600,Q:.126}];N.sewer={man,dep,SW,fac};
N.play("sewer",{label:"Sand in a flat and in a steep sewer during a day",h:290,read:S=>{const q=SW[S.m],Q=q.Q*fac(S.t*24),k=dep(q.D,q.s,Q),r=man(q.D,q.s,k);return[["Hour",String(Math.floor(S.t*24)%24).padStart(2,"0")+":00"],["Flow",f(Q*1000)+" L/s"],["Depth",f(k*100)+" % of D"],["Speed",f(r.V,2)+" m/s"]]},modes:[
 {n:"Old sewer, 1 in 2000",dur:18,at:.31,say:[[0,"Night. Little water flows, and it's slow. The sand from the streets settles."],[.24,"Morning. Even now the water stays far below 0.6 m/s. The sand isn't washed away."],[.5,"Every day a little more sand stays. After years the pipe is half full of it."]]},
 {n:"New sewer, 1 in 600",dur:18,at:.31,say:[[0,"Night. Only a little water flows, but the pipe is steeper. So it still moves at more than 0.6 m/s, and the sand goes with it."],[.21,"Morning. The water rises and reaches about 1 m/s. Nothing stays on the bed. A sewer needs at least 0.6 m/s once a day, and this is called the self-cleansing velocity."],[.5,"The pipe stays clean."]]}],draw:S=>{
 const q=SW[S.m],h=S.t*24,Q=q.Q*fac(h),k=dep(q.D,q.s,Q),V=man(q.D,q.s,k).V,x=16,w=286,top=66,D=q.D*170,b=top+D,y=b-k*D;let sand=0;const nS=S.m?0:60;
 let o=rc(x,top,w,D,PA)+wa(x,x+w,y,b,S.ph,{a:1});
 /* sand left on the bed: grows while the speed is below 0.6 m/s, is carried off above it */
 const N0=300;for(let j=0;j<=N0;j++){const u=h*j/N0,v=man(q.D,q.s,dep(q.D,q.s,q.Q*fac(u))).V;sand=cl(sand+(v<.6?.09*(S.m?1.6:1):-1.4)*h/N0,0,1.6)}
 const hs=sand*12;const mv=V>.6;if(hs>.3){const p=[];for(let i=0;i<=28;i++)p.push([x+w*i/28,b-hs*(.8+.35*Math.sin(i*.9))]);o+=po([...p,[x+w,b],[x,b]],"#cda45a","#8d6a2c",1)}
 for(let i=0;i<34;i++){const s=(rnd(i)*w+S.ph*V*90*(mv?.8:.3))%w,Y=mv?b-3-rnd(i+7)*Math.max(4,(b-y)*.45)*(.6+.4*Math.sin(S.ph*4+i)):b-hs-2-rnd(i+3)*3;o+=ci(x+s,Y,2.2,"#8d6a2c")}
 for(let i=0;i<9;i++){const X=x+(i/9*w+S.ph*V*90)%w,Y=y+5+rnd(i)*Math.max(2,(b-y)*.5);o+=ln([[X,Y],[Math.min(x+w,X+6+V*14),Y]],W,1.6)}
 o+=rc(x,top-5,w,5,K2)+rc(x,b,w,5,K2)+tx(x,top-14,(S.m?"700":"450")+" mm pipe, side view",{b:1})+ar(x+20,b+26,x+20+V*110,b+26,W,3)+tx(x+30+V*110,b+31,f(V,2)+" m/s",{b:1,c:W});
 const G=P.gr(340,60,126,150,{x0:0,x1:24,y0:0,y1:1.2,xt:[0,12,24],yt:[0,.3,.6,.9,1.2],yl:"speed (m/s)",xl:"hour"}),sp=u=>man(q.D,q.s,dep(q.D,q.s,q.Q*fac(u))).V;o+=G.s+ln([[340,G.Y(.6)],[466,G.Y(.6)]],R,1.6,"6 4")+tx(466,G.Y(.6)+14,"0.6",{a:"end",c:R,b:1,z:12})+G.cv(sp,0,24,"var(--ink3)",1.3,"4 4")+G.cv(sp,0,h,W,3)+ci(G.X(h),G.Y(V),5,W,PA,2);return o}});
/* ---- 12.5 trap and vent ---- */
N.play("trap",{label:"Water rushing down a pipe pulls the water out of a trap",h:320,modes:[
 {n:"Without a vent",dur:11,at:.02,say:[[0,"In the bend of the trap stands water. It closes the way for the sewer gas."],[.18,"Upstairs somebody flushes. The water rushes down and fills the pipe like a piston. Above it the air gets thinner."],[.42,"The air in the bathroom has normal pressure. It pushes the water of the trap into the pipe."],[.68,"The water seal is gone. Now sewer gas comes into the bathroom."]]},
 {n:"With a vent",dur:11,at:.02,say:[[0,"The same pipe, but the trap is also joined to a vent pipe that ends above the roof."],[.18,"Upstairs somebody flushes again."],[.32,"Air comes in through the vent, so the pressure behind the trap stays normal."],[.68,"The water seal is still there, 50 mm deep. The gas leaves above the roof."]]}],draw:S=>{
 const v=S.m,t=S.t,fy=mix(10,330,seg(t,.2,.62)),suck=v?.12*Math.sin(cl((t-.3)/.3)*Math.PI):sm(seg(t,.36,.6)),gas=!v&&t>.68,X=330;let o=rc(X,0,36,320,PA)+rc(0,150,X,6,K2)+tx(14,142,"bathroom",{b:1});
 /* branch: sink, trap, pipe to the stack */
 const c=[[110,84],[110,214],[122,236],[146,240],[168,232],[176,212],[176,196],[186,184],[X+2,192]];
 o+=ln(c,K,24)+ln(c,PA,19);if(v)o+=ln([[236,186],[236,40],[X-30,40],[X-30,0]],K,14)+ln([[236,190],[236,40],[X-30,40],[X-30,0]],PA,10)+tx(228,60,"vent",{a:"end",b:1});
 o+=`<path d="M62 62H158Q156 90 118 92H102Q64 90 62 62Z" fill="${PA}" stroke="${K}" stroke-width="2.5"/>`;
 const L=mix(196,250,suck);if(suck<.97){const lv=mix(194,238,suck);o+=`<clipPath id="tr${v}"><rect x="90" y="${n(lv)}" width="100" height="70"/></clipPath><g clip-path="url(#tr${v})">${ln([[110,150],[110,214],[122,236],[146,240],[168,232],[176,212],[176,190]],W,19)}</g>`}
 if(suck>.05&&!v&&t<.64)o+=fl([[176,200],[186,184],[X,192],[X+8,240],[X+8,318]],S.ph,{n:9,v:.7,r:4});
 o+=rc(X,0,3,320,K)+rc(X+33,0,3,320,K)+rc(X-1,183,5,18,PA);
 if(t>.2&&t<.63)o+=rc(X+3,fy-70,30,70,W)+[0,1,2,3].map(i=>ci(X+8+i*7,fy-76-rnd(i)*14,3,W)).join("");
 if(t>.3&&t<.63){if(v)o+=fl([[X-30,2],[X-30,40],[236,40],[236,180],[X+10,190],[X+18,Math.max(200,fy-90)]],S.ph,{n:12,v:.6,c:"var(--ok)",r:3})+tx(250,120,"air",{c:"var(--ok)",b:1});else o+=ar(110,104,110,166,R,3)+tx(124,130,"air pushes",{c:R,b:1})+tx(X+44,150,"low",{c:R,b:1})+tx(X+44,167,"pressure",{c:R,b:1})}
 if(gas){o+=fl([[X+18,310],[X+18,196],[186,186],[172,214],[146,226],[112,206],[110,60],[100,10]],S.ph,{n:14,v:.2,c:GR,r:4.5})+tx(170,40,"sewer gas",{c:GR,b:1})}
 else if(t<.2||t>.66)o+=fl([[X+18,318],[X+18,4]],S.ph,{n:5,v:.12,c:GR,r:4});
 if(t<.18||(v&&t>.68))o+=tx(200,232,"water seal, 50 mm",{b:1,c:W});
 return o+tx(X+44,40,"soil pipe",{b:1})+tx(X+44,310,"to the sewer",{z:13})}});
function n(v){return v.toFixed(1)}
})();
