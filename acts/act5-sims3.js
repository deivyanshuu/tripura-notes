/* Act 5 interactive drawings, chapters 5.9–5.12. */
(()=>{
const N=NAGAR,f=N.fmt;
const T=(x,y,t,o="")=>`<text x="${x}" y="${y}" ${o} style="font-family:var(--mono);font-size:12px" fill="var(--ink2)">${t}</text>`;
const TR=(x,y,t,o="")=>`<text x="${x}" y="${y}" ${o} style="font-family:var(--mono);font-size:12px" fill="var(--red)">${t}</text>`;

/* 5.9 eccentric load on a rectangular pier: stress across the section */
N.sim("kern",el=>N.mkSim(el,{cap:"Rectangular pier under an eccentric compressive load, with the stress diagram across its width",
 ctl:[{id:"P",l:"Load P (kN)",min:50,max:400,step:10,v:200},{id:"b",l:"Width b (mm)",min:300,max:900,step:50,v:600},{id:"e",l:"Eccentricity e (mm)",min:0,max:250,step:5,v:80}],
 read:[{id:"mx",l:"σ<sub>max</sub> (compression)"},{id:"mn",l:"σ<sub>min</sub>"},{id:"k",l:"Kern limit b/6"}]}).run((s,W,H)=>{
 const {P,b,e}=s.V,A=b*b,s0=P*1e3/A,mx=s0*(1+6*e/b),mn=s0*(1-6*e/b);
 s.out("P",P);s.out("b",b);s.out("e",e);s.set("mx",f(mx,3)+" MPa");s.set("mn",(mn<0?"−"+f(-mn,3)+" MPa (tension)":f(mn,3)+" MPa"));s.set("k",f(b/6,0)+" mm");
 if(mn<-1e-9)s.mood("hurt","The load is outside the middle third: the far face is pulled. Masonry and soil would open here.");else if(e>b/6-10)s.mood("tense","Right at the edge of the kern: the far face is barely in compression.");else s.mood("calm","Inside the middle third: every fibre is in compression.");
 const x0=40,x1=W-40,sc=(x1-x0)/b,top=40,ph=H*.32;
 let g=`<rect x="${x0}" y="${top}" width="${x1-x0}" height="${ph}" fill="var(--paper)" stroke="var(--ink)" stroke-width="1.3"/>`;
 const kx0=x0+(b/2-b/6)*sc,kx1=x0+(b/2+b/6)*sc;g+=`<rect x="${kx0}" y="${top}" width="${kx1-kx0}" height="${ph}" fill="var(--water)" fill-opacity=".12" stroke="var(--water)" stroke-dasharray="4 3"/>`+`<text x="${(kx0+kx1)/2}" y="${top+ph-8}" text-anchor="middle" style="font-family:var(--mono);font-size:12px" fill="var(--water)">middle third</text>`;
 const lx=x0+(b/2+e)*sc;g+=`<line x1="${lx}" x2="${lx}" y1="${top-30}" y2="${top}" stroke="var(--red)" stroke-width="2.5"/><path d="M${lx} ${top} l-6 -10 h12z" fill="var(--red)"/>`+TR(lx+6,top-18,"P");
 const by=top+ph+40,bh=H-by-24,m=Math.max(Math.abs(mx),Math.abs(mn),1e-6),ky=bh/m*0.95,base=by;
 g+=`<line x1="${x0}" x2="${x1}" y1="${base}" y2="${base}" stroke="var(--ink)"/>`+T(x0,base-6,"stress across the width (compression down)");
 const yA=base+mn*ky*(mn>0?1:1),yB=base+mx*ky;
 g+=`<path d="M${x0} ${base} L${x0} ${base+mn*ky} L${x1} ${base+mx*ky} L${x1} ${base}Z" fill="${mn<0?"var(--red)":"var(--ink)"}" fill-opacity=".1" stroke="${mn<0?"var(--red)":"var(--ink)"}" stroke-width="1.3"/>`;
 g+=T(x1-4,Math.min(H-6,base+mx*ky+14),f(mx,2),'text-anchor="end"')+(mn<0?TR(x0+4,base+mn*ky-6,f(mn,2)):T(x0+4,base+mn*ky+14,f(mn,2)));
 s.svg.innerHTML=g;}));

/* 5.10 SS beam with a point load: elastic curve */
N.sim("defl",el=>N.mkSim(el,{cap:"Simply supported beam with a point load and its exaggerated elastic curve",
 ctl:[{id:"a",l:"Load position a (m from A), span 6 m",min:.5,max:5.5,step:.1,v:2},{id:"W",l:"Load W (kN)",min:5,max:100,step:5,v:40},{id:"EI",l:"EI (thousand kN·m²)",min:5,max:60,step:1,v:20}],
 read:[{id:"du",l:"Deflection under load"},{id:"dm",l:"Maximum deflection"},{id:"xm",l:"…at (from A)"}]}).run((s,W0,H)=>{
 const {a,W,EI}=s.V,L=6,b=L-a,EIk=EI*1000,RA=W*b/L,C1=-(RA*L**3/6-W*(L-a)**3/6)/L;
 const y=x=>(RA*x**3/6-(x>a?W*(x-a)**3/6:0)+C1*x)/EIk;let xm=0,ym=0;const pts=[];for(let i=0;i<=600;i++){const x=L*i/600,v=y(x);pts.push([x,v]);if(v<ym){ym=v;xm=x}}
 const du=-y(a);s.out("a",f(a,1));s.out("W",W);s.out("EI",EI);s.set("du",f(du*1000,2)+" mm");s.set("dm",f(-ym*1000,2)+" mm");s.set("xm",f(xm,2)+" m");
 s.mood(Math.abs(xm-3)<.35?"calm":"tense",Math.abs(a-3)<.05?"Load at mid-span: the maximum is under it.":"The load is at "+f(a,1)+" m, but the beam sags most at "+f(xm,2)+" m: the maximum stays near the middle.");
 const x0=30,x1=W0-30,sx=(x1-x0)/L,by=H*.35,amp=(H*.4)/Math.max(-ym,1e-9);
 let g=`<line x1="${x0}" x2="${x1}" y1="${by}" y2="${by}" stroke="var(--ink3)" stroke-dasharray="3 4"/>`;
 g+=`<path d="M${x0} ${by+8} l-8 14 h16z" fill="var(--ink)"/><path d="M${x1} ${by+8} l-8 14 h16z" fill="var(--paper)" stroke="var(--ink)"/>`;
 g+=`<path d="${pts.map(([x,v],i)=>(i?"L":"M")+(x0+x*sx).toFixed(1)+" "+(by-v*amp).toFixed(1)).join("")}" fill="none" stroke="var(--ink)" stroke-width="3"/>`;
 const px=x0+a*sx;g+=`<line x1="${px}" x2="${px}" y1="${by-60}" y2="${by-y(a)*amp-6}" stroke="var(--red)" stroke-width="2"/><path d="M${px} ${by-y(a)*amp-4} l-5 -9 h10z" fill="var(--red)"/>`+TR(px+6,by-48,"W");
 g+=`<circle cx="${x0+xm*sx}" cy="${by-ym*amp}" r="5" fill="var(--red)"/>`+TR(x0+xm*sx+8,by-ym*amp+16,"max "+f(-ym*1000,2)+" mm");
 g+=T(x0,H-8,"deflection drawn exaggerated (vertical scale)");
 s.svg.innerHTML=g;}));

/* 5.11 Euler, crushing and Rankine curves */
N.sim("euler",el=>N.mkSim(el,{cap:"Critical stress against slenderness ratio: Euler, crushing and Rankine",
 ctl:[{id:"lam",l:"Slenderness λ = Le/k",min:10,max:250,step:1,v:120},{id:"fc",l:"Crushing stress σc (MPa)",min:150,max:560,step:10,v:250}],
 read:[{id:"se",l:"Euler σ<sub>E</sub> = π²E/λ²"},{id:"sr",l:"Rankine σ<sub>R</sub>"},{id:"lim",l:"Euler valid above λ ="}]}).run((s,W,H)=>{
 const {lam,fc}=s.V,E=2e5,a=fc/(Math.PI**2*E),se=Math.PI**2*E/lam**2,sr=fc/(1+a*lam**2),ll=Math.PI*Math.sqrt(E/fc);
 s.out("lam",lam);s.out("fc",fc);s.set("se",f(se,1)+" MPa");s.set("sr",f(sr,1)+" MPa");s.set("lim",f(ll,0));
 if(lam<ll*.6)s.mood("calm","Short and stocky: it would crush long before it buckled. Euler's number here is meaningless.");else if(lam<ll*1.3)s.mood("tense","Intermediate: neither crushing nor pure buckling. Rankine's blend governs.");else s.mood("hurt","Long and slender: it buckles at a stress far below crushing. Stiffness rules.");
 const x0=50,x1=W-20,y0=H-30,y1=20,smax=fc*1.4,X=l=>x0+(l/250)*(x1-x0),Y=v=>y0-Math.min(v,smax)/smax*(y0-y1);
 let g=`<line x1="${x0}" x2="${x1}" y1="${y0}" y2="${y0}" stroke="var(--ink)"/><line x1="${x0}" x2="${x0}" y1="${y0}" y2="${y1}" stroke="var(--ink)"/>`+T(x1-40,y0+18,"λ")+T(6,y1+10,"σ MPa");
 g+=`<line x1="${x0}" x2="${x1}" y1="${Y(fc)}" y2="${Y(fc)}" stroke="var(--ink3)"/>`+T(x0+4,Y(fc)-6,"crushing σc = "+fc);
 let de="",dr="";for(let l=10;l<=250;l+=2){de+=(l>10?"L":"M")+X(l).toFixed(1)+" "+Y(Math.PI**2*E/l**2).toFixed(1);dr+=(l>10?"L":"M")+X(l).toFixed(1)+" "+Y(fc/(1+a*l*l)).toFixed(1)}
 g+=`<path d="${de}" fill="none" stroke="var(--ink)" stroke-dasharray="5 4"/><path d="${dr}" fill="none" stroke="var(--red)" stroke-width="2"/>`;
 g+=`<line x1="${X(ll)}" x2="${X(ll)}" y1="${y0}" y2="${Y(fc)}" stroke="var(--water)" stroke-dasharray="2 3"/>`+`<text x="${X(ll)+4}" y="${y0-6}" style="font-family:var(--mono);font-size:12px" fill="var(--water)">λ = ${f(ll,0)}</text>`;
 g+=`<circle cx="${X(lam)}" cy="${Y(sr)}" r="5" fill="var(--red)"/>`+TR(Math.min(X(lam)+8,x1-120),Y(sr)-8,"Rankine")+T(Math.min(X(lam)+8,x1-120),Math.max(Y(Math.min(se,smax))+14,y1+12),"Euler (dashed)");
 s.svg.innerHTML=g;}));

/* 5.12 Lamé versus thin theory */
N.sim("lame",el=>N.mkSim(el,{cap:"Hoop and radial stress through a cylinder wall by Lamé, compared with thin-wall theory",
 ctl:[{id:"t",l:"Wall thickness t (mm), inner radius 100 mm",min:2,max:100,step:1,v:50},{id:"p",l:"Internal pressure p (MPa)",min:1,max:40,step:1,v:20}],
 read:[{id:"in",l:"σ<sub>θ</sub> at the bore (Lamé)"},{id:"out",l:"σ<sub>θ</sub> outside (Lamé)"},{id:"th",l:"Thin theory pr/t (inner r)"},{id:"td",l:"t/d"}]}).run((s,W,H)=>{
 const {t,p}=s.V,r1=100,r2=r1+t,B=p/(1/r1**2-1/r2**2),A=B/r2**2,si=A+B/r1**2,so=A+B/r2**2,th=p*r1/t,td=t/200;
 s.out("t",t);s.out("p",p);s.set("in",f(si,1)+" MPa");s.set("out",f(so,1)+" MPa");s.set("th",f(th,1)+" MPa");s.set("td",f(td,3));
 const err=(si-th)/si*100;if(td<=0.05)s.mood("calm","Thin wall (t/d ≤ 1/20): thin theory is within "+f(Math.abs(err),1)+" % of Lamé's peak.");else s.mood(err>0?"hurt":"tense","t/d = "+f(td,2)+": thin theory "+(err>0?"under":"over")+"estimates the peak hoop stress by "+f(Math.abs(err),0)+" %.");
 const x0=60,x1=W-20,y0=H-34,y1=20,vmax=Math.max(si,th,p)*1.1,X=r=>x0+(r-r1)/t*(x1-x0),Y=v=>y0-(v+p)/(vmax+p)*(y0-y1);
 let g=`<line x1="${x0}" x2="${x1}" y1="${Y(0)}" y2="${Y(0)}" stroke="var(--ink)"/><line x1="${x0}" x2="${x0}" y1="${y0}" y2="${y1}" stroke="var(--ink)"/>`+T(x0,y0+18,"bore r = 100")+T(x1,y0+18,"outside r = "+r2,'text-anchor="end"')+T(6,y1+10,"σ MPa");
 let dt="",dr="";for(let i=0;i<=60;i++){const r=r1+t*i/60;dt+=(i?"L":"M")+X(r).toFixed(1)+" "+Y(A+B/r**2).toFixed(1);dr+=(i?"L":"M")+X(r).toFixed(1)+" "+Y(A-B/r**2).toFixed(1)}
 g+=`<path d="${dt}" fill="none" stroke="var(--red)" stroke-width="2.2"/><path d="${dr}" fill="none" stroke="var(--water)" stroke-width="1.6"/>`;
 g+=`<line x1="${x0}" x2="${x1}" y1="${Y(th)}" y2="${Y(th)}" stroke="var(--ink)" stroke-dasharray="5 4"/>`+T(x1-4,Y(th)-6,"thin pr/t",'text-anchor="end"');
 g+=TR(x0+6,Y(si)-6,"hoop σθ")+`<text x="${x1-4}" y="${Y(0)-8}" text-anchor="end" style="font-family:var(--mono);font-size:12px" fill="var(--water)">radial σr (−p at the bore, 0 outside)</text>`;
 s.svg.innerHTML=g;}));
})();
