/* Act 9 interactive drawings. Formulas match qa/act9_checks.py */
(()=>{
const N=NAGAR,f=N.fmt;
const T=(x,y,t,o="")=>`<text x="${x}" y="${y}" ${o} style="font-family:var(--mono);font-size:12px" fill="var(--ink2)">${t}</text>`;
const TR=(x,y,t,o="")=>`<text x="${x}" y="${y}" ${o} style="font-family:var(--mono);font-size:12px" fill="var(--red)">${t}</text>`;
/* 9.2 eccentric bolt group */
N.sim("boltgroup",el=>N.mkSim(el,{cap:"Elastic method: direct share P/6 plus torsional share Mr/Σr²",
 ctl:[{id:"P",l:"Load P (kN)",min:10,max:200,step:5,v:100},{id:"e",l:"Eccentricity e (mm)",min:0,max:400,step:10,v:200}],
 read:[{id:"r2",l:"Σr²"},{id:"Fc",l:"Critical bolt force"},{id:"val",l:"vs M20 4.6 bolt value 45.26 kN"}]}).run((s,W,H)=>{
 const {P,e}=s.V,B=[];for(const x of[-50,50])for(const y of[-75,0,75])B.push([x,y]);const r2=B.reduce((a,[x,y])=>a+x*x+y*y,0),M=P*e;
 const G=B.map(([x,y])=>[M*y/r2, -P/6 - M*x/r2]);const mags=G.map(([a,b])=>Math.hypot(a,b)),Fc=Math.max(...mags);
 s.out("P",P);s.out("e",e);s.set("r2",f(r2,0)+" mm²");s.set("Fc",f(Fc,2)+" kN");s.set("val",Fc>45.26?"exceeds: use more or bigger bolts":"within capacity");
 s.mood(Fc>45.26?"hurt":"calm",Fc>45.26?"The corner bolt is overloaded: the farther the load, the more the group twists.":"Every bolt within its capacity.");
 const cx=W*0.32,cy=H/2,sc=1.0;let g=`<rect x="${cx-90}" y="${cy-120}" width="${180+Math.min(e,400)*0.5}" height="240" fill="var(--paper)" stroke="var(--ink3)"/>`;
 const lx=cx+Math.min(e,400)*0.5;g+=`<line x1="${lx}" x2="${lx}" y1="${cy-110}" y2="${cy-60}" stroke="var(--red)" stroke-width="2.5" marker-end=""/><path d="M${lx-6} ${cy-66} L${lx} ${cy-56} L${lx+6} ${cy-66}" fill="none" stroke="var(--red)" stroke-width="2"/>`+TR(lx+6,cy-90,"P = "+P+" kN");
 B.forEach(([x,y],i)=>{const bx=cx+x*sc,by=cy-y*sc,[fx,fy]=G[i],k=1.2;g+=`<circle cx="${bx}" cy="${by}" r="9" fill="var(--ink)" fill-opacity=".3" stroke="var(--ink)"/>`+`<line x1="${bx}" y1="${by}" x2="${bx+fx*k}" y2="${by-fy*k}" stroke="${mags[i]===Fc?"var(--red)":"var(--water)"}" stroke-width="2"/>`});
 g+=T(cx-88,cy+136,"e = "+e+" mm");s.svg.innerHTML=g;}));
/* 9.4 buckling curves */
N.sim("buckle",el=>N.mkSim(el,{cap:"E250, γm0 = 1.10",
 ctl:[{id:"kl",l:"Slenderness KL/r",min:10,max:250,step:5,v:100},{id:"c",l:"Buckling class (1 a, 2 b, 3 c, 4 d)",min:1,max:4,step:1,v:2}],
 read:[{id:"lam",l:"λ"},{id:"fcd",l:"f<sub>cd</sub>"},{id:"chi",l:"χ"}]}).run((s,W,H)=>{
 const {kl,c}=s.V,al=[0,.21,.34,.49,.76],fy=250,E=2e5,g0=1.1,fcd=(k,a)=>{const fcc=Math.PI**2*E/k/k,l=Math.sqrt(fy/fcc),p=0.5*(1+a*(l-0.2)+l*l);return[Math.min(fy/g0,(fy/g0)/(p+Math.sqrt(p*p-l*l))),l]};
 const [v,l]=fcd(kl,al[c]);s.out("kl",kl);s.out("c","abcd"[c-1]);s.set("lam",f(l,3));s.set("fcd",f(v,1)+" N/mm²");s.set("chi",f(v/(fy/g0),3));
 s.mood(kl>180?"hurt":kl>60?"tense":"calm",kl>180?"Beyond the slenderness limit of 180 for compression members.":kl>60?"Buckling governs: the member carries "+f(v/(fy/g0)*100,0)+" % of its squash strength.":"Stocky: close to the squash strength.");
 const x0=50,x1=W-20,y0=16,y1=H-30,X=k=>x0+k/250*(x1-x0),Y=q=>y1-q/250*(y1-y0);
 let g=`<line x1="${x0}" x2="${x1}" y1="${y1}" y2="${y1}" stroke="var(--ink)"/><line x1="${x0}" x2="${x0}" y1="${y0}" y2="${y1}" stroke="var(--ink)"/>`+T(x1-50,y1+18,"KL/r")+T(4,y0+10,"fcd");
 let pe="";for(let k=40;k<=250;k+=2)pe+=(k>40?"L":"M")+X(k).toFixed(1)+" "+Y(Math.min(250,Math.PI**2*E/k/k/g0)).toFixed(1);g+=`<path d="${pe}" fill="none" stroke="var(--ink3)" stroke-dasharray="3 3"/>`+T(X(120),Y(Math.PI**2*E/120/120/g0)-8,"Euler/γm0");
 for(let cl=1;cl<=4;cl++){let p="";for(let k=10;k<=250;k+=2)p+=(k>10?"L":"M")+X(k).toFixed(1)+" "+Y(fcd(k,al[cl])[0]).toFixed(1);g+=`<path d="${p}" fill="none" stroke="${cl===c?"var(--red)":"var(--water)"}" stroke-width="${cl===c?2.5:1}"/>`}
 g+=`<circle cx="${X(kl)}" cy="${Y(v)}" r="5" fill="var(--red)"/>`+`<line x1="${X(180)}" x2="${X(180)}" y1="${y0}" y2="${y1}" stroke="var(--ink3)"/>`+T(X(180)+3,y0+12,"180");
 for(let k=50;k<=250;k+=50)g+=T(X(k)-8,y1+16,k);s.svg.innerHTML=g;}));
/* 9.8 portal mechanisms */
N.sim("portal",el=>N.mkSim(el,{cap:"Fixed-base portal: span 6 m, height 4 m, Mp = 150 kN·m",
 ctl:[{id:"V",l:"Vertical load V at mid-beam (kN)",min:0,max:200,step:5,v:100},{id:"Hh",l:"Horizontal load H at top (kN)",min:0,max:150,step:5,v:50}],
 read:[{id:"b",l:"Beam mechanism λ"},{id:"sw",l:"Sway mechanism λ"},{id:"cm",l:"Combined mechanism λ"}]}).run((s,W,H)=>{
 const {V,Hh}=s.V,Mp=150,lb=V>0?4*Mp/(V*3):Infinity,ls=Hh>0?4*Mp/(Hh*4):Infinity,lc=(V*3+Hh*4)>0?6*Mp/(V*3+Hh*4):Infinity,lm=Math.min(lb,ls,lc),which=lm===lc?"combined":lm===lb?"beam":"sway";
 s.out("V",V);s.out("Hh",Hh);s.set("b",isFinite(lb)?f(lb,2):"—");s.set("sw",isFinite(ls)?f(ls,2):"—");s.set("cm",isFinite(lc)?f(lc,2):"—");
 s.mood(lm<1.5?"hurt":"calm",`Collapse by the ${which} mechanism at λ = ${f(lm,2)}${lm<1.5?": below the usual load factor of about 1.5–1.7.":"."}`);
 const sc=Math.min((W-80)/6,(H-50)/4)*0.9,x0=W/2-3*sc,yb=H-20,yt=yb-4*sc,d=0.35*sc;
 const pts={A:[x0,yb],B:[x0,yt],C:[x0+3*sc,yt],D:[x0+6*sc,yt],E:[x0+6*sc,yb]};let q={...pts};
 if(which==="beam")q={...pts,C:[x0+3*sc,yt+d]};else if(which==="sway")q={A:pts.A,B:[x0+d,yt],C:[x0+3*sc+d,yt],D:[x0+6*sc+d,yt],E:pts.E};else q={A:pts.A,B:[x0+d,yt],C:[x0+3*sc+d,yt+d],D:[x0+6*sc+d,yt],E:pts.E};
 const path=o=>`M${o.A} L${o.B} L${o.C} L${o.D} L${o.E}`;
 let g=`<path d="${path(pts)}" fill="none" stroke="var(--ink3)" stroke-dasharray="4 3"/><path d="${path(q)}" fill="none" stroke="var(--ink)" stroke-width="2.5"/>`;
 const hinges=which==="beam"?["B","C","D"]:which==="sway"?["A","B","D","E"]:["A","C","D","E"];hinges.forEach(k=>g+=`<circle cx="${q[k][0]}" cy="${q[k][1]}" r="5" fill="var(--paper)" stroke="var(--red)" stroke-width="2"/>`);
 g+=`<line x1="${x0+3*sc}" x2="${x0+3*sc}" y1="${yt-40}" y2="${yt-6}" stroke="var(--red)" stroke-width="2"/>`+TR(x0+3*sc+4,yt-28,"V")+`<line x1="${x0-50}" x2="${x0-6}" y1="${yt}" y2="${yt}" stroke="var(--red)" stroke-width="2"/>`+TR(x0-48,yt-6,"H");
 s.svg.innerHTML=g;}));
})();
