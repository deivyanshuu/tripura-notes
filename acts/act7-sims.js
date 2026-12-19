/* Act 7 interactive drawings. Formulas match qa/act7_checks.py */
(()=>{
const N=NAGAR,f=N.fmt,rad=x=>x*Math.PI/180;
const T=(x,y,t,o="")=>`<text x="${x}" y="${y}" ${o} style="font-family:var(--mono);font-size:12px" fill="var(--ink2)">${t}</text>`;
const TR=(x,y,t,o="")=>`<text x="${x}" y="${y}" ${o} style="font-family:var(--mono);font-size:12px" fill="var(--red)">${t}</text>`;
/* 7.1 Rankine active pressure with a rising water table */
N.sim("rankine",el=>N.mkSim(el,{cap:"Active pressure on a 5 m smooth wall, sand φ = 30°, γ 18 dry / 20 saturated",
 ctl:[{id:"hw",l:"Water table above the base (m)",min:0,max:5,step:.25,v:0},{id:"phi",l:"Friction angle φ (°)",min:20,max:40,step:1,v:30},{id:"q",l:"Surcharge q (kPa)",min:0,max:30,step:1,v:0}],
 read:[{id:"Ka",l:"K<sub>a</sub>"},{id:"Ps",l:"Soil thrust"},{id:"Pw",l:"Water thrust"},{id:"P",l:"Total (× dry case)"}]}).run((s,W,H)=>{
 const {hw,phi,q}=s.V,Hh=5,gd=18,gs=20,gw=9.81,Ka=(1-Math.sin(rad(phi)))/(1+Math.sin(rad(phi))),d=Hh-hw;
 /* soil effective vertical stress at depth z */
 const sv=z=>z<=d?gd*z:gd*d+(gs-gw)*(z-d),pa=z=>Ka*(sv(z)+q),pw=z=>z<=d?0:gw*(z-d);
 let Ps=0,Pw=0;const n=200;for(let i=0;i<n;i++){const z=(i+.5)*Hh/n;Ps+=pa(z)*Hh/n;Pw+=pw(z)*Hh/n}
 const P0=0.5*Ka*gd*Hh*Hh+Ka*q*Hh;
 s.out("hw",f(hw,2));s.out("phi",phi);s.out("q",q);s.set("Ka",f(Ka,3));s.set("Ps",f(Ps,1)+" kN/m");s.set("Pw",f(Pw,1)+" kN/m");s.set("P",f(Ps+Pw,1)+" kN/m ("+f((Ps+Pw)/P0,2)+"×)");
 if(hw>2.5)s.mood("hurt","Undrained: the water now pushes harder than the soil. Weep holes and a filter would remove this part.");else if(hw>0)s.mood("tense","Water is building up behind the wall.");else s.mood("calm","Drained: only the soil pushes, with a third of its weight.");
 const x0=W*0.32,y0=24,y1=H-24,sc=(y1-y0)/Hh,pm=Math.max(pa(Hh)+pw(Hh),1),px=(W-x0-60)/pm;
 let g=`<rect x="${x0-26}" y="${y0}" width="26" height="${y1-y0}" fill="var(--ink)" fill-opacity=".25" stroke="var(--ink)"/>`;
 g+=`<rect x="30" y="${y0}" width="${x0-60}" height="${y1-y0}" fill="var(--paper)" stroke="none"/>`+T(34,y0+14,"wall");
 if(hw>0)g+=`<line x1="${x0}" x2="${W-10}" y1="${y0+d*sc}" y2="${y0+d*sc}" stroke="var(--water)" stroke-dasharray="5 3"/>`+T(W-120,y0+d*sc-6,"water table");
 let ps="M"+x0+" "+y0,pt="";for(let i=0;i<=60;i++){const z=Hh*i/60;ps+=" L"+(x0+pa(z)*px).toFixed(1)+" "+(y0+z*sc).toFixed(1)}
 ps+=` L${x0} ${y1} Z`;g+=`<path d="${ps}" fill="var(--ink)" fill-opacity=".12" stroke="var(--ink)"/>`;
 if(hw>0){pt=`M${x0+pa(d)*px} ${y0+d*sc}`;for(let i=0;i<=40;i++){const z=d+(Hh-d)*i/40;pt+=` L${(x0+(pa(z)+pw(z))*px).toFixed(1)} ${(y0+z*sc).toFixed(1)}`}pt+=` L${x0+pa(Hh)*px} ${y1} Z`;g+=`<path d="${pt}" fill="var(--water)" fill-opacity=".3" stroke="var(--water)"/>`}
 g+=TR(x0+(pa(Hh)+pw(Hh))*px+4,y1-4,f(pa(Hh)+pw(Hh),0)+" kPa")+T(x0+6,y1+16,"pressure at the base");
 s.svg.innerHTML=g;}));
/* 7.2 IS 6403 bearing capacity, square footing on sand */
N.sim("bearing",el=>N.mkSim(el,{cap:"Square footing on sand, IS 6403 general shear with Vesic-type factors (Nq = e^(π tan φ) tan²(45 + φ/2), Nγ = 2(Nq + 1) tan φ as in Table 1)",
 ctl:[{id:"B",l:"Width B (m)",min:1,max:4,step:.1,v:2},{id:"D",l:"Depth D<sub>f</sub> (m)",min:.5,max:3,step:.1,v:1.5},{id:"phi",l:"φ (°)",min:25,max:40,step:1,v:30},{id:"zw",l:"Water table below the base (m)",min:0,max:5,step:.1,v:5}],
 read:[{id:"N",l:"N<sub>q</sub>, N<sub>γ</sub>"},{id:"qd",l:"Net ultimate"},{id:"qs",l:"Net safe (FS 3)"},{id:"W",l:"W′"}]}).run((s,W,H)=>{
 const {B,D,phi,zw}=s.V,g=18,t=Math.tan(rad(phi)),Nphi=Math.tan(rad(45+phi/2))**2,Nq=Math.exp(Math.PI*t)*Nphi,Ng=2*(Nq+1)*t,dq=1+0.1*D/B*Math.sqrt(Nphi),Wp=Math.min(1,0.5+0.5*zw/B),q=g*D;
 const qd=q*(Nq-1)*1.2*dq+0.5*B*g*Ng*0.8*dq*Wp;
 s.out("B",f(B,1));s.out("D",f(D,1));s.out("phi",phi);s.out("zw",f(zw,1));s.set("N",f(Nq,2)+", "+f(Ng,2));s.set("qd",f(qd,0)+" kPa");s.set("qs",f(qd/3,0)+" kPa");s.set("W",f(Wp,2));
 s.mood(Wp<0.75?"tense":"calm",Wp<0.75?"The water table is within B of the base: the soil below weighs less and grips less.":"Water table deep enough not to matter (W′ = 1 at Df + B).");
 const gy=H*0.35,sc=Math.min((W-80)/8,(H-gy-20)/5),cx=W/2,bw=B*sc,dd=D*sc;
 let o=`<rect x="20" y="${gy}" width="${W-40}" height="${H-gy-10}" fill="url(#hatchp)" opacity=".5"/><line x1="20" x2="${W-20}" y1="${gy}" y2="${gy}" stroke="var(--ink)"/>`;
 o+=`<rect x="${cx-12}" y="${gy-30}" width="24" height="${dd+30-14}" fill="var(--paper)" stroke="var(--ink)"/><rect x="${cx-bw/2}" y="${gy+dd-14}" width="${bw}" height="14" fill="var(--paper)" stroke="var(--ink)" stroke-width="1.5"/>`;
 const r=bw*0.75;o+=`<path d="M${cx-bw/2} ${gy+dd} Q ${cx-bw/2-r*.3} ${gy+dd+r} ${cx-bw/2-r*1.2} ${gy}" fill="none" stroke="var(--red)" stroke-dasharray="4 3"/><path d="M${cx+bw/2} ${gy+dd} Q ${cx+bw/2+r*.3} ${gy+dd+r} ${cx+bw/2+r*1.2} ${gy}" fill="none" stroke="var(--red)" stroke-dasharray="4 3"/>`;
 const wy=gy+dd+zw*sc;if(wy<H-10)o+=`<line x1="20" x2="${W-20}" y1="${wy}" y2="${wy}" stroke="var(--water)" stroke-width="1.5" stroke-dasharray="6 3"/>`+T(24,wy-4,"water table");
 o+=T(cx+bw/2+6,gy+dd-2,"B = "+f(B,1)+" m")+TR(cx-40,gy-36,f(qd/3,0)+" kPa safe");
 s.svg.innerHTML=o;}));
/* 7.3 Converse–Labarre group efficiency */
N.sim("pilegroup",el=>N.mkSim(el,{cap:"Plan of an m × n pile group; efficiency by Converse–Labarre",
 ctl:[{id:"m",l:"Rows m",min:1,max:6,step:1,v:4},{id:"n",l:"Piles per row n",min:1,max:6,step:1,v:5},{id:"d",l:"Diameter d (m)",min:.3,max:.8,step:.05,v:.4},{id:"s",l:"Spacing s (m)",min:.8,max:3,step:.05,v:1}],
 read:[{id:"th",l:"θ = tan⁻¹(d/s)"},{id:"eta",l:"Efficiency η"},{id:"sd",l:"s/d"}]}).run((s,W,H)=>{
 const {m,n,d,sp}={...s.V,sp:s.V.s},th=Math.atan(d/sp)*180/Math.PI,eta=1-th/90*((n-1)*m+(m-1)*n)/(m*n);
 s.out("m",m);s.out("n",n);s.out("d",f(d,2));s.out("s",f(sp,2));s.set("th",f(th,2)+"°");s.set("eta",f(eta,3));s.set("sd",f(sp/d,2));
 if(sp/d<2.5)s.mood("hurt","Closer than about 2.5 diameters: the piles crowd each other and the group loses capacity.");else s.mood("calm","Spacing reasonable; the group keeps "+f(eta*100,0)+" % of the sum.");
 const L=Math.max(m,n)*sp+d,sc=Math.min((W-60)/((n-1)*sp+d+0.6),(H-40)/((m-1)*sp+d+0.6)),x0=W/2-((n-1)*sp)*sc/2,y0=H/2-((m-1)*sp)*sc/2;
 let o=`<rect x="${x0-(d/2+.3)*sc}" y="${y0-(d/2+.3)*sc}" width="${((n-1)*sp+d+.6)*sc}" height="${((m-1)*sp+d+.6)*sc}" fill="none" stroke="var(--ink3)" stroke-dasharray="4 3"/>`;
 for(let i=0;i<m;i++)for(let j=0;j<n;j++)o+=`<circle cx="${x0+j*sp*sc}" cy="${y0+i*sp*sc}" r="${d/2*sc}" fill="var(--ink)" fill-opacity=".3" stroke="var(--ink)"/>`;
 o+=TR(10,18,"η = "+f(eta,3));s.svg.innerHTML=o;}));
/* 7.4 infinite slope: F against β */
N.sim("slope",el=>N.mkSim(el,{cap:"Infinite sand slope: F = tan φ/tan β (dry) and (γ′/γsat) tan φ/tan β (seepage parallel to the face), γw = 10",
 ctl:[{id:"phi",l:"φ (°)",min:25,max:45,step:1,v:38},{id:"b",l:"Slope β (°)",min:5,max:45,step:1,v:30},{id:"gs",l:"γ<sub>sat</sub> (kN/m³)",min:17,max:22,step:.5,v:18}],
 read:[{id:"Fd",l:"F dry"},{id:"Fs",l:"F with seepage"},{id:"bs",l:"Steepest slope with seepage (F = 1)"}]}).run((s,W,H)=>{
 const {phi,b,gs}=s.V,k=(gs-10)/gs,Fd=Math.tan(rad(phi))/Math.tan(rad(b)),Fs=k*Fd,bs=Math.atan(k*Math.tan(rad(phi)))*180/Math.PI;
 s.out("phi",phi);s.out("b",b);s.out("gs",f(gs,1));s.set("Fd",f(Fd,3));s.set("Fs",f(Fs,3));s.set("bs",f(bs,1)+"°");
 s.mood(Fs<1?"hurt":Fs<1.5?"tense":"calm",Fs<1?"With seepage the bank slides: flatten it below "+f(bs,1)+"° or drain it.":Fs<1.5?"Standing, but with little margin once wet.":"Safe even with seepage.");
 const x0=40,x1=W-20,y0=20,y1=H-30,X=v=>x0+v/45*(x1-x0),Fm=3,Y=v=>y1-Math.min(v,Fm)/Fm*(y1-y0);
 let o=`<line x1="${x0}" x2="${x1}" y1="${y1}" y2="${y1}" stroke="var(--ink)"/><line x1="${x0}" x2="${x0}" y1="${y0}" y2="${y1}" stroke="var(--ink)"/>`+T(x1-70,y1+18,"β (°)")+T(4,y0+4,"F");
 o+=`<line x1="${x0}" x2="${x1}" y1="${Y(1)}" y2="${Y(1)}" stroke="var(--ink3)" stroke-dasharray="3 3"/>`+T(x0+4,Y(1)-4,"F = 1");
 for(const [kk,col] of [[1,"var(--ink)"],[k,"var(--water)"]]){let p="";for(let i=0;i<=90;i++){const bb=5+40*i/90,F=kk*Math.tan(rad(phi))/Math.tan(rad(bb));p+=(i?"L":"M")+X(bb).toFixed(1)+" "+Y(F).toFixed(1)}o+=`<path d="${p}" fill="none" stroke="${col}" stroke-width="2"/>`}
 o+=`<line x1="${X(b)}" x2="${X(b)}" y1="${y0}" y2="${y1}" stroke="var(--red)"/>`+TR(X(b)+4,y0+12,"β = "+b+"°");
 for(let t=10;t<=40;t+=10)o+=T(X(t)-6,y1+16,t);
 o+=T(X(8),Y(Math.min(Fd,2.8))-6,"dry")+`<text x="${X(8)}" y="${Y(Math.min(Fs,2.8))+14}" style="font-family:var(--mono);font-size:12px" fill="var(--water)">seepage</text>`;
 s.svg.innerHTML=o;}));
})();
