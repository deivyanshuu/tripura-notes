/* Act 3 interactive drawings. */
(()=>{
const N=NAGAR,f=N.fmt;
const T=(x,y,t,o="")=>`<text x="${x}" y="${y}" ${o} style="font-family:var(--mono);font-size:12px" fill="var(--ink2)">${t}</text>`;
const TR=(x,y,t,o="")=>`<text x="${x}" y="${y}" ${o} style="font-family:var(--mono);font-size:12px" fill="var(--red)">${t}</text>`;
const gw=9.81;
/* 3.1 phase diagram */
N.sim("phase",el=>N.mkSim(el,{cap:"Three-phase diagram of a soil (solids volume taken as 1)",
 ctl:[{id:"G",l:"Specific gravity G",min:2.5,max:2.9,step:.01,v:2.7},{id:"e",l:"Void ratio e",min:.3,max:2,step:.01,v:.8},{id:"w",l:"Water content w (%)",min:0,max:80,step:.5,v:26.7}],
 read:[{id:"S",l:"Degree of saturation S"},{id:"g",l:"γ (bulk)"},{id:"gd",l:"γ<sub>d</sub>"},{id:"n",l:"Porosity n"}]}).run((s,W,H)=>{
 const {G,e,w}=s.V,Sv=w/100*G/e,ok=Sv<=1.0001,S=Math.min(Sv,1),g=(G+S*e)*gw/(1+e),gd=G*gw/(1+e);
 s.out("G",f(G,2));s.out("e",f(e,2));s.out("w",f(w,1));s.set("S",ok?f(S*100,1)+" %":"impossible");s.set("g",f(g,2)+" kN/m³");s.set("gd",f(gd,2)+" kN/m³");s.set("n",f(e/(1+e),3));
 if(!ok)s.mood("hurt","That much water needs more space than the voids have (wG > e). Raise e or lower w.");else if(S>0.95)s.mood("tense","Nearly saturated: this soil can only compress by squeezing water out (3.7).");else s.mood("calm","Air still in the voids: compaction could squeeze it out quickly (3.3).");
 const x0=W/2-70,bw=140,top=20,ht=H-50,tot=1+e,sc=ht/tot,ys=top+e*sc,yw=ys-S*e*sc;
 let g2=`<rect x="${x0}" y="${ys}" width="${bw}" height="${sc}" fill="var(--ink)" fill-opacity=".35" stroke="var(--ink)"/>`+`<rect x="${x0}" y="${yw}" width="${bw}" height="${ys-yw}" fill="var(--water)" fill-opacity=".35" stroke="var(--ink)"/>`+`<rect x="${x0}" y="${top}" width="${bw}" height="${yw-top}" fill="var(--paper)" stroke="var(--ink)"/>`;
 g2+=T(x0+bw+10,(ys+top+ht)/2+4,"solids 1")+T(x0+bw+10,(yw+ys)/2+4,"water "+f(S*e,2))+T(x0+bw+10,(top+yw)/2+4,"air "+f((1-S)*e,2));
 g2+=T(x0-10,top+ht+16,"volumes (Vs = 1)")+TR(x0-10,(top+ys)/2,"e = "+f(e,2),'text-anchor="end"');
 s.svg.innerHTML=g2;}));
/* 3.5 weir floor with downstream cut-off: Khosla exit gradient */
N.sim("flownet",el=>N.mkSim(el,{cap:"Weir floor of length b with a downstream sheet-pile cut-off of depth d, head H: Khosla's exit gradient and Bligh's creep length",
 ctl:[{id:"H",l:"Head difference H (m)",min:1,max:8,step:.5,v:6},{id:"b",l:"Floor length b (m)",min:5,max:60,step:1,v:20},{id:"d",l:"Cut-off depth d (m)",min:.5,max:8,step:.25,v:2}],
 read:[{id:"ge",l:"Exit gradient G<sub>E</sub> (Khosla)"},{id:"fs",l:"FS vs i<sub>c</sub> = 1"},{id:"cr",l:"Bligh creep length b + 2d"}]}).run((s,W,Hh)=>{
 const {H,b,d}=s.V,al=b/d,lam=(1+Math.sqrt(1+al*al))/2,ge=H/(d*Math.PI*Math.sqrt(lam)),fs=1/ge;
 s.out("H",H);s.out("b",b);s.out("d",d);s.set("ge",f(ge,3));s.set("fs",f(fs,2));s.set("cr",f(b+2*d,1)+" m");
 if(fs<4)s.mood("hurt","Exit gradient too high: below the usual factor of safety of 4–5. The sand at the toe could start to pipe.");else s.mood("calm","Exit gradient acceptable: the water arrives at the toe slowly.");
 const x0=30,x1=W-30,sc=(x1-x0)/Math.max(b+20,40),gy=Hh*.4,fx0=x0+10*sc,fx1=fx0+b*sc;
 let g=`<rect x="${x0}" y="${gy}" width="${x1-x0}" height="${Hh-gy-10}" fill="url(#hatchp)" opacity=".6"/><line x1="${x0}" x2="${x1}" y1="${gy}" y2="${gy}" stroke="var(--ink)"/>`;
 g+=`<rect x="${fx0}" y="${gy-10}" width="${fx1-fx0}" height="10" fill="var(--paper)" stroke="var(--ink)" stroke-width="1.5"/><line x1="${fx1}" x2="${fx1}" y1="${gy}" y2="${gy+d*sc}" stroke="var(--ink)" stroke-width="3"/>`;
 g+=`<rect x="${x0}" y="${gy-10-H*sc*1.5}" width="${fx0-x0}" height="${H*sc*1.5}" fill="var(--water)" fill-opacity=".2"/>`+T(x0+2,gy-14-H*sc*1.5,"H = "+H+" m");
 for(let k=1;k<=4;k++){const r=k/4.5,depth=(d+b*0.25)*r*sc;g+=`<path d="M${fx0-10*r*sc} ${gy} Q ${(fx0+fx1)/2} ${gy+depth*1.6} ${fx1+8*r*sc} ${gy}" fill="none" stroke="var(--water)" stroke-dasharray="4 3"/>`}
 g+=TR(fx1+6,gy-6,"exit");
 s.svg.innerHTML=g;}));
/* 3.7 consolidation settlement against time */
N.sim("consol",el=>N.mkSim(el,{cap:"Settlement of a 4 m clay layer against time (Terzaghi), final settlement 190 mm",
 ctl:[{id:"cv",l:"c<sub>v</sub> (m²/year)",min:.2,max:6,step:.1,v:1.5},{id:"dr",l:"Drained faces (1 or 2)",min:1,max:2,step:1,v:1}],
 read:[{id:"t50",l:"t<sub>50</sub>"},{id:"t90",l:"t<sub>90</sub>"},{id:"s5",l:"Settlement after 5 years"}]}).run((s,W,H)=>{
 const {cv,dr}=s.V,d=dr===2?2:4,Sf=190,U=Tv=>{let u=1;for(let m=0;m<60;m++){const M=Math.PI*(2*m+1)/2;u-=2/(M*M)*Math.exp(-M*M*Tv)}return Math.max(0,Math.min(1,u))};
 s.out("cv",f(cv,1));s.out("dr",dr);const t50=0.197*d*d/cv,t90=0.848*d*d/cv;s.set("t50",f(t50,2)+" years");s.set("t90",f(t90,2)+" years");s.set("s5",f(Sf*U(cv*5/(d*d)),0)+" mm");
 s.mood(t90>5?"tense":"calm",t90>5?"The clay will still be settling years after the building opens.":"Most of the settlement happens during construction or soon after.");
 const x0=50,x1=W-20,y0=30,y1=H-30,tm=15,X=t=>x0+t/tm*(x1-x0),Y=v=>y0+v/Sf*(y1-y0);
 let g=`<line x1="${x0}" x2="${x1}" y1="${y0}" y2="${y0}" stroke="var(--ink)"/><line x1="${x0}" x2="${x0}" y1="${y0}" y2="${y1}" stroke="var(--ink)"/>`+T(x1-80,y0-8,"time (years)")+T(4,y1,"190 mm");
 for(let t=0;t<=15;t+=5)g+=T(X(t)-4,y0-8,t);
 let p="";for(let i=0;i<=150;i++){const t=tm*i/150;p+=(i?"L":"M")+X(t).toFixed(1)+" "+Y(Sf*U(cv*t/(d*d))).toFixed(1)}
 g+=`<path d="${p}" fill="none" stroke="var(--red)" stroke-width="2"/><line x1="${x0}" x2="${x1}" y1="${Y(Sf)}" y2="${Y(Sf)}" stroke="var(--ink3)" stroke-dasharray="3 3"/>`;
 if(t90<=tm)g+=`<circle cx="${X(t90)}" cy="${Y(0.9*Sf)}" r="4" fill="var(--red)"/>`+TR(X(t90)+6,Y(0.9*Sf)-6,"90 %");
 s.svg.innerHTML=g;}));
/* 3.8 Mohr–Coulomb triaxial */
N.sim("mcoul",el=>N.mkSim(el,{cap:"Triaxial test: Mohr circle growing to the Mohr–Coulomb failure line",
 ctl:[{id:"s3",l:"Cell pressure σ′₃ (kPa)",min:0,max:300,step:10,v:100},{id:"c",l:"Cohesion c′ (kPa)",min:0,max:50,step:1,v:0},{id:"phi",l:"Friction angle φ′ (°)",min:0,max:45,step:1,v:30},{id:"q",l:"Deviator applied (% of failure)",min:10,max:100,step:1,v:80}],
 read:[{id:"df",l:"Deviator at failure"},{id:"s1",l:"σ′₁ at failure"},{id:"pl",l:"Failure plane to major principal plane"}]}).run((s,W,H)=>{
 const {s3,c,phi,q}=s.V,r=phi*Math.PI/180,Kp=Math.tan(Math.PI/4+r/2)**2,s1f=s3*Kp+2*c*Math.sqrt(Kp),df=s1f-s3,dev=df*q/100,s1=s3+dev;
 s.out("s3",s3);s.out("c",c);s.out("phi",phi);s.out("q",q);s.set("df",f(df,1)+" kPa");s.set("s1",f(s1f,1)+" kPa");s.set("pl",f(45+phi/2,1)+"°");
 s.mood(q>=100?"hurt":"calm",q>=100?"The circle touches the line: the sample fails along a plane at 45° + φ/2.":"The circle is inside the envelope: the sample stands.");
 const x0=40,x1=W-20,yb=H-30,mx=Math.max(s1f*1.1,50),sc=(x1-x0)/mx,X=v=>x0+v*sc,Y=v=>yb-v*sc;
 let g=`<line x1="${x0}" x2="${x1}" y1="${yb}" y2="${yb}" stroke="var(--ink)"/><line x1="${x0}" x2="${x0}" y1="${yb}" y2="20" stroke="var(--ink)"/>`+T(x1-20,yb+16,"σ′")+T(x0+4,26,"τ");
 g+=`<line x1="${X(0)}" y1="${Y(c)}" x2="${X(mx)}" y2="${Y(c+mx*Math.tan(r))}" stroke="var(--red)" stroke-width="1.6"/>`+TR(X(mx*0.6),Y(c+mx*0.6*Math.tan(r))-8,"τ = c′ + σ′ tan φ′");
 const cx=(s3+s1)/2,rr=(s1-s3)/2;g+=`<path d="M${X(cx-rr)} ${yb} A ${rr*sc} ${rr*sc} 0 0 1 ${X(cx+rr)} ${yb}" fill="var(--water)" fill-opacity=".1" stroke="var(--water)" stroke-width="1.6"/>`;
 s.svg.innerHTML=g;}));
})();
