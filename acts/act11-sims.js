/* Act 11 interactive drawings. Formulas match qa/act11_checks.py */
(()=>{
const N=NAGAR,f=N.fmt,g=9.81;
const T=(x,y,t,o="")=>`<text x="${x}" y="${y}" ${o} style="font-family:var(--mono);font-size:12px" fill="var(--ink2)">${t}</text>`;
const TR=(x,y,t,o="")=>`<text x="${x}" y="${y}" ${o} style="font-family:var(--mono);font-size:12px" fill="var(--red)">${t}</text>`;
const axes=(x0,x1,y0,y1,xl,yl)=>`<line x1="${x0}" x2="${x1}" y1="${y1}" y2="${y1}" stroke="var(--ink)"/><line x1="${x0}" x2="${x0}" y1="${y0}" y2="${y1}" stroke="var(--ink)"/>`+T(x1-60,y1+18,xl)+T(4,y0+10,yl);
/* 11.3 UH convolution */
N.sim("uhconv",el=>N.mkSim(el,{cap:"1-h UH: 0, 10, 30, 20, 10, 0 m³/s per cm of excess",
 ctl:[{id:"p1",l:"Excess, hour 1 (cm)",min:0,max:5,step:.5,v:2},{id:"p2",l:"Excess, hour 2 (cm)",min:0,max:5,step:.5,v:3},{id:"p3",l:"Excess, hour 3 (cm)",min:0,max:5,step:.5,v:0}],
 read:[{id:"pk",l:"Peak"},{id:"tp",l:"Time of peak"},{id:"vol",l:"Runoff volume check"}]}).run((s,W,H)=>{
 const U=[0,10,30,20,10,0],P=[s.V.p1,s.V.p2,s.V.p3],n=U.length+P.length-1,D=[];for(let i=0;i<n;i++){let q=0;P.forEach((p,j)=>{if(i-j>=0&&i-j<U.length)q+=p*U[i-j]});D.push(q)}
 const pk=Math.max(...D),tp=D.indexOf(pk);s.out("p1",s.V.p1);s.out("p2",s.V.p2);s.out("p3",s.V.p3);s.set("pk",f(pk,0)+" m³/s");s.set("tp",tp+" h");s.set("vol",f(D.reduce((a,b)=>a+b,0)*3600/1e6,3)+" Mm³ ("+f(P.reduce((a,b)=>a+b,0),1)+" cm × 0.252 Mm³)");
 s.mood(pk>150?"hurt":"calm",pk>150?"A big, fast flood: the lane goes under.":"Within the drain's capacity.");
 const x0=50,x1=W-20,y0=16,y1=H-30,X=t=>x0+t/8*(x1-x0),Y=q=>y1-q/250*(y1-y0),cols=["var(--water)","var(--ink3)","var(--ink2)"];let o=axes(x0,x1,y0,y1,"time (h)","Q");
 P.forEach((p,j)=>{if(!p)return;let d="";U.forEach((u,i)=>d+=(i?"L":"M")+X(i+j)+" "+Y(p*u));o+=`<path d="${d}" fill="none" stroke="${cols[j]}" stroke-dasharray="4 3"/>`});
 let d="";D.forEach((q,i)=>d+=(i?"L":"M")+X(i)+" "+Y(q));o+=`<path d="${d}" fill="none" stroke="var(--red)" stroke-width="2.5"/>`+TR(X(tp)+4,Y(pk)-6,f(pk,0));
 for(let t=0;t<=8;t+=2)o+=T(X(t)-4,y1+16,t);s.svg.innerHTML=o;}));
/* 11.4 Muskingum */
N.sim("muskingum",el=>N.mkSim(el,{cap:"Inflow: triangular flood 20 → 200 → 20 m³/s; Δt = 6 h",
 ctl:[{id:"K",l:"K (h)",min:3,max:30,step:1,v:12},{id:"x",l:"x",min:0,max:.5,step:.05,v:.2}],
 read:[{id:"c",l:"C0, C1, C2"},{id:"pk",l:"Outflow peak"},{id:"lag",l:"Peak delay"}]}).run((s,W,H)=>{
 const {K,x}=s.V,dt=6,D=K-K*x+0.5*dt,C0=(-K*x+0.5*dt)/D,C1=(K*x+0.5*dt)/D,C2=(K-K*x-0.5*dt)/D;
 const I=[];for(let i=0;i<=24;i++){const t=i*6;I.push(t<=24?20+180*t/24:t<=72?200-180*(t-24)/48:20)}const O=[20];for(let i=1;i<I.length;i++)O.push(C0*I[i]+C1*I[i-1]+C2*O[i-1]);
 const pk=Math.max(...O),ti=O.indexOf(pk);s.out("K",K);s.out("x",f(x,2));s.set("c",f(C0,3)+", "+f(C1,3)+", "+f(C2,3));s.set("pk",f(pk,0)+" m³/s (inflow 200)");s.set("lag",(ti*6-24)+" h");
 s.mood(C0<0?"tense":"calm",C0<0?"C0 is negative: Δt is shorter than 2Kx; results may oscillate.":"Storage in the reach lowers and delays the peak.");
 const x0=50,x1=W-20,y0=16,y1=H-30,X=t=>x0+t/144*(x1-x0),Y=q=>y1-q/220*(y1-y0);let o=axes(x0,x1,y0,y1,"time (h)","Q"),a="",b="";
 I.forEach((q,i)=>a+=(i?"L":"M")+X(i*6)+" "+Y(q));O.forEach((q,i)=>b+=(i?"L":"M")+X(i*6)+" "+Y(q));o+=`<path d="${a}" fill="none" stroke="var(--water)" stroke-width="2"/><path d="${b}" fill="none" stroke="var(--red)" stroke-width="2"/>`+T(X(24)+4,Y(200)+2,"inflow")+TR(X(ti*6)+4,Y(pk)-6,"outflow");
 for(let t=0;t<=144;t+=24)o+=T(X(t)-8,y1+16,t);s.svg.innerHTML=o;}));
/* 11.10 dam */
N.sim("dam",el=>N.mkSim(el,{cap:"Triangular dam, vertical upstream face, H = 60 m, reservoir full, no tailwater",
 ctl:[{id:"B",l:"Base width B (m)",min:30,max:80,step:.1,v:50.7},{id:"Sc",l:"Specific gravity of masonry",min:2.2,max:2.6,step:.05,v:2.4},{id:"c",l:"Uplift factor c (0 none, 1 full)",min:0,max:1,step:.05,v:1}],
 read:[{id:"x",l:"Resultant from toe"},{id:"m3",l:"Middle-third limit B/3"},{id:"sl",l:"Sliding μΣV/ΣH (μ 0.7)"}]}).run((s,W,H)=>{
 const {B,Sc,c}=s.V,Hh=60,Wt=0.5*B*Hh*Sc*g,P=0.5*g*Hh*Hh,U=0.5*c*g*Hh*B,x=((Wt-U)*2*B/3-P*Hh/3)/(Wt-U),sl=0.7*(Wt-U)/P;
 s.out("B",f(B,1));s.out("Sc",f(Sc,2));s.out("c",f(c,2));s.set("x",f(x,2)+" m");s.set("m3",f(B/3,2)+" m");s.set("sl",f(sl,2));
 s.mood(x<B/3-0.05?"hurt":sl<1?"tense":"calm",x<B/3-0.05?"The resultant leaves the middle third: tension at the heel.":sl<1?"No tension, but friction alone cannot resist sliding: needs shear key, bond or a wider base.":"No tension and safe in sliding.");
 const sc=Math.min((W-120)/80,(H-40)/62),x0=60,yb=H-20,toe=x0+B*sc;
 let o=`<rect x="10" y="${yb-Hh*sc}" width="${x0-10}" height="${Hh*sc}" fill="var(--water)" fill-opacity=".25"/><path d="M${x0} ${yb} L${x0} ${yb-Hh*sc} L${toe} ${yb} Z" fill="var(--paper)" stroke="var(--ink)" stroke-width="2"/>`;
 o+=`<line x1="${toe-B/3*sc}" x2="${toe-B/3*sc}" y1="${yb}" y2="${yb+8}" stroke="var(--ink)"/><line x1="${x0+B/3*sc}" x2="${x0+B/3*sc}" y1="${yb}" y2="${yb+8}" stroke="var(--ink)"/>`+T(x0+B/3*sc,yb+18,"middle third");
 o+=`<circle cx="${toe-x*sc}" cy="${yb}" r="6" fill="var(--red)"/>`+TR(toe-x*sc+8,yb-8,"R");s.svg.innerHTML=o;}));
})();
