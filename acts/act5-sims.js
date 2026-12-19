/* Act 5 interactive drawings. Same drafting style as Act 1. */
(()=>{
const N=NAGAR,f=N.fmt;
const T=(x,y,t,o="")=>`<text x="${x}" y="${y}" ${o} style="font-family:var(--mono);font-size:12px" fill="var(--ink2)">${t}</text>`;
const TR=(x,y,t,o="")=>`<text x="${x}" y="${y}" ${o} style="font-family:var(--mono);font-size:12px" fill="var(--red)">${t}</text>`;

/* 5.1 stress–strain curves. Shapes are representative, not from a particular test. */
const curves={
 ms:{n:"Mild steel (Fe 250)",E:200000,pts:e=>{const ey=250/200000;if(e<=ey)return 200000*e;if(e<=.02)return 250;if(e<=.2){const t=(e-.02)/.18;return 250+160*Math.sin(t*Math.PI/2)}if(e<=.25){const t=(e-.2)/.05;return 410-60*t*t}return null},fy:250,fu:410,ef:.25},
 hy:{n:"HYSD bar (Fe 500)",E:200000,pts:e=>{const ep=400/200000;if(e<=ep)return 200000*e;if(e<=.14){const t=(e-ep)/(.14-ep);return 400+180*(1-Math.pow(1-t,2.2))}if(e<=.16)return 580-25*((e-.14)/.02);return null},fu:580,ef:.16},
 cc:{n:"Concrete M25, compression",E:25000,pts:e=>{if(e>.0035)return null;if(e<=.002)return 25*(2*e/.002-Math.pow(e/.002,2));return 25-3*((e-.002)/.0015)},fu:25,ef:.0035}};
N.sim("ssc",el=>{
 const s=N.mkSim(el,{cap:"Stress–strain curves of mild steel, HYSD steel and concrete",
  ctl:[{id:"m",l:"Material (1 mild steel · 2 HYSD · 3 concrete)",min:1,max:3,step:1,v:1},{id:"p",l:"Strain applied, % of fracture strain",min:0,max:100,step:1,v:30}],
  read:[{id:"e",l:"Strain ε"},{id:"sg",l:"Stress σ"},{id:"st",l:"State"}]});
 s.run((a,W,H)=>{
  const key=["ms","hy","cc"][a.V.m-1],C=curves[key],e=C.ef*Math.min(a.V.p,99.9)/100,sg=C.pts(e)??0;
  a.out("m",C.n);a.out("p",a.V.p+"%");
  a.set("e",key==="cc"?f(e*1000,2)+" ‰":f(e*100,2)+" %");a.set("sg",f(sg,1)+" MPa");
  let st;
  if(key==="ms"){st=e<=250/200000?"elastic":e<=.02?"yielding (plateau)":e<=.2?"strain hardening":"necking"}
  else if(key==="hy"){st=e<=.002?"elastic":e<=.14?"past proof stress":"necking"}
  else{st=e<=.0008?"nearly linear":e<=.002?"micro-cracking, curve bends":"descending, crushing"}
  a.set("st",st);
  const moods={elastic:["calm","Elastic: let go now and the bar returns to exactly its old length."],"yielding (plateau)":["tense","Yielding: the strain grows with no extra stress. A permanent set has begun."],"strain hardening":["tense","Strain hardening: the steel grows stronger as it is deformed, but it will not forget."],necking:["hurt","Necking: the area shrinks in one place. Engineering stress falls; the true stress in the neck rises."]};
  if(moods[st])a.mood(...moods[st]);else if(key==="hy")a.mood(st==="elastic"?"calm":st==="necking"?"hurt":"tense",st==="elastic"?"Elastic. There is no yield plateau to come: f_y is the 0.2 % proof stress.":st==="necking"?"Necking: the end is near.":"Past the proof stress the bar hardens smoothly; no sudden yield warns you.");
  else a.mood(st==="nearly linear"?"calm":"hurt",st==="nearly linear"?"Concrete is nearly linear only at low stress.":st==="micro-cracking, curve bends"?"Micro-cracks spread; the curve bends over towards f_ck at ε = 0.002.":"Past the peak, concrete is crushing. It fails at about ε = 0.0035, with little warning.");
  const x0=46,x1=W-16,y0=H-30,y1=14,sx=(x1-x0)/C.ef,sy=(y0-y1)/(C.fu*1.1);
  let g=`<line x1="${x0}" x2="${x1}" y1="${y0}" y2="${y0}" stroke="var(--ink)"/><line x1="${x0}" x2="${x0}" y1="${y0}" y2="${y1}" stroke="var(--ink)"/>`+T(x1-50,y0+18,"strain ε")+T(4,y1+10,"σ MPa");
  for(const v of [C.fu,C.fy].filter(Boolean)){g+=`<line x1="${x0}" x2="${x1}" y1="${y0-v*sy}" y2="${y0-v*sy}" stroke="var(--rule2)" stroke-dasharray="2 4"/>`+T(8,y0-v*sy+4,v)}
  let d="",dd="";for(let i=0;i<=300;i++){const ee=C.ef*i/300,ss=C.pts(ee);if(ss==null)break;const pt=`${(x0+ee*sx).toFixed(1)} ${(y0-ss*sy).toFixed(1)}`;d+=(i?"L":"M")+pt;if(ee<=e)dd+=(i?"L":"M")+pt}
  g+=`<path d="${d}" fill="none" stroke="var(--ink3)" stroke-width="1.4"/><path d="${dd}" fill="none" stroke="var(--red)" stroke-width="2.4"/>`;
  if(key==="hy"){const o=.002,ln=`M${x0+o*sx} ${y0}L${x0+(o+400/200000)*sx} ${y0-400*sy}`;g+=`<path d="${ln}" stroke="var(--water)" stroke-dasharray="4 3"/>`+`<text x="${x0+(o+.003)*sx}" y="${y0-400*sy+16}" style="font-family:var(--mono);font-size:12px" fill="var(--water)">0.2 % offset</text>`}
  g+=`<circle cx="${x0+e*sx}" cy="${y0-sg*sy}" r="5" fill="var(--red)"/>`;
  a.svg.innerHTML=g;});
});

/* 5.2 restrained railing */
N.sim("rail",el=>N.mkSim(el,{cap:"A steel railing between two posts, with a gap at one end",
 ctl:[{id:"dT",l:"Temperature rise ΔT",min:0,max:60,step:1,v:35},{id:"gap",l:"Gap left at the post",min:0,max:3,step:.1,v:.5}],
 read:[{id:"fr",l:"Free growth αΔTL"},{id:"pr",l:"Prevented"},{id:"sg",l:"Stress"}]}).run((a,W,H)=>{
 const {dT,gap}=a.V,L=3000,al=12e-6,E=200000,fr=al*dT*L,pr=Math.max(0,fr-gap),sg=E*pr/L;
 a.out("dT",dT+" °C");a.out("gap",f(gap,1)+" mm");a.set("fr",f(fr,2)+" mm");a.set("pr",f(pr,2)+" mm");a.set("sg",pr?f(sg,1)+" MPa (C)":"0, free");
 if(!pr)a.mood("calm","The gap is still open: the railing grows freely and feels nothing.");else if(sg<60)a.mood("tense","The gap has closed. Every further degree adds 2.4 MPa of compression.");else a.mood("hurt","Strongly compressed: a slender railing would bow sideways (buckle) long before steel yields.");
 const x0=40,x1=W-40,y=H*.45,bw=(x1-x0-20),grow=Math.min(fr,gap)/3*14,bow=pr?Math.min(28,pr*14):0;
 let g=`<rect x="${x0-18}" y="${y-60}" width="18" height="120" fill="var(--paper)" stroke="var(--ink)"/><rect x="${x1}" y="${y-60}" width="18" height="120" fill="var(--paper)" stroke="var(--ink)"/>`;
 g+=`<path d="M${x0} ${y} Q${x0+(bw+grow)/2} ${y-bow*2} ${x0+bw+grow} ${y}" fill="none" stroke="${pr?"var(--red)":"var(--ink)"}" stroke-width="6" stroke-linecap="butt"/>`;
 g+=T(x0+4,y+80,`L = 3 m · α = 12 × 10⁻⁶ /°C · E = 200 GPa`)+T(x1-6,y-70,`gap left ${f(Math.max(0,gap-fr),2)} mm`,'text-anchor="end"');
 a.svg.innerHTML=g;}));

/* 5.3 beam with overhang: UDL over all, point load anywhere */
N.sim("beamb",el=>N.mkSim(el,{cap:"Beam with an overhang, its shear force and bending moment diagrams",
 ctl:[{id:"L",l:"Span AB",min:3,max:10,step:.5,v:6},{id:"a",l:"Overhang BC",min:0,max:4,step:.25,v:2},{id:"w",l:"UDL w (whole length)",min:0,max:40,step:1,v:20},{id:"P",l:"Point load P",min:0,max:100,step:5,v:0},{id:"xp",l:"P position, % of total length",min:0,max:100,step:1,v:50}],
 read:[{id:"R",l:"R<sub>A</sub>, R<sub>B</sub>"},{id:"Ms",l:"Largest sagging M"},{id:"Mh",l:"Largest hogging M"},{id:"cf",l:"Contraflexure"}]}).run((s,W,H)=>{
 const {L,a,w,P,xp}=s.V,Lt=L+a,x=xp/100*Lt;
 const RB=(w*Lt*Lt/2+P*x)/L,RA=w*Lt+P-RB;
 s.out("L",L+" m");s.out("a",a+" m");s.out("w",w+" kN/m");s.out("P",P+" kN");s.out("xp",f(x,2)+" m");
 const n=400,X=[],V=[],M=[],U=[...new Set([...Array(n+1).keys()].map(i=>+(Lt*i/n).toFixed(6)).concat([L,x],w>0?[RA/w,(RA-P)/w].filter(t=>t>0&&t<Lt):[]))].sort((p,q)=>p-q);
 for(const u of U){let v=RA-w*u-(u>x?P:0)+(u>L?RB:0),m=RA*u-w*u*u/2-(u>x?P*(u-x):0)+(u>L?RB*(u-L):0);X.push(u);V.push(v);M.push(m)}
 let mS=0,xS=0,mH=0,xH=0;M.forEach((m,i)=>{if(m>mS){mS=m;xS=X[i]}if(m<mH){mH=m;xH=X[i]}});
 const cf=[];for(let i=1;i<X.length;i++){if(Math.abs(M[i-1])>1e-6&&M[i-1]*M[i]<0&&X[i]>.01&&X[i]<Lt-.01)cf.push(X[i-1]+(X[i]-X[i-1])*M[i-1]/(M[i-1]-M[i]))}
 s.set("R",f(RA,2)+", "+f(RB,2)+" kN");s.set("Ms",mS>.005?f(mS,2)+" kN·m at "+f(xS,2)+" m":"none");s.set("Mh",mH<-.005?f(-mH,2)+" kN·m at "+f(xH,2)+" m":"none");s.set("cf",cf.length?cf.map(c=>f(c,2)+" m").join(", "):"none");
 if(RA<0)s.mood("hurt","R_A is negative: the far end wants to lift off its support. It must be held down.");else if(-mH>mS)s.mood("tense","The overhang dominates: the worst bending is hogging over B, so the main steel belongs on top there.");else if(cf.length)s.mood("tense","The beam sags in the span and hogs over the overhang; the hollow circle is where it changes its mind.");else s.mood("calm","The beam only sags: bottom fibres in tension throughout.");
 const x0=24,x1=W-24,sc=(x1-x0)/Lt,X2=u=>x0+u*sc,by=H*.13;
 let g=`<rect x="${x0}" y="${by-5}" width="${x1-x0}" height="10" fill="var(--paper)" stroke="var(--ink)" stroke-width="1.2"/>`;
 g+=`<path d="M${X2(0)} ${by+5} l-8 13 h16z" fill="var(--ink)"/><path d="M${X2(L)} ${by+5} l-8 13 h16z" fill="var(--paper)" stroke="var(--ink)"/>`;
 if(w>0){for(let u=0;u<=Lt+1e-9;u+=Lt/16)g+=`<line x1="${X2(u)}" x2="${X2(u)}" y1="${by-22}" y2="${by-7}" stroke="var(--ink3)"/>`;g+=`<line x1="${x0}" x2="${x1}" y1="${by-22}" y2="${by-22}" stroke="var(--ink3)"/>`}
 if(P>0)g+=`<line x1="${X2(x)}" x2="${X2(x)}" y1="${by-48}" y2="${by-8}" stroke="var(--red)" stroke-width="2"/><path d="M${X2(x)} ${by-6} l-5 -9 h10z" fill="var(--red)"/>`;
 g+=T(X2(0)-4,by+34,"A")+T(X2(L)-4,by+34,"B")+(a>0?T(X2(Lt)-8,by+34,"C"):"");
 const plot=(arr,yc,hh,lab,col)=>{const mx=Math.max(1e-6,...arr.map(Math.abs));let d=`M${X2(0)} ${yc}`;arr.forEach((v,i)=>d+=`L${X2(X[i]).toFixed(1)} ${(yc-v/mx*hh).toFixed(1)}`);d+=`L${X2(Lt)} ${yc}Z`;return T(x0,yc-hh-16,lab)+`<line x1="${x0}" x2="${x1}" y1="${yc}" y2="${yc}" stroke="var(--ink)"/><path d="${d}" fill="${col}" fill-opacity=".1" stroke="${col}" stroke-width="1.3"/>`;};
 const vy=H*.44,my=H*.78,hh=H*.11;
 g+=plot(V,vy,hh,"Shear force V","var(--ink)")+plot(M,my,hh*1.15,"Bending moment M (sagging up)","var(--red)");
 const mx=Math.max(1e-6,...M.map(Math.abs)),big=Math.abs(mH)>mS?[xH,mH]:[xS,mS];
 g+=`<circle cx="${X2(big[0])}" cy="${my-big[1]/mx*hh*1.15}" r="4.5" fill="var(--red)"/>`+TR(X2(big[0])>(x0+x1)/2?X2(big[0])-10:X2(big[0])+10,my-big[1]/mx*hh*1.15+(big[1]>0?16:-8),f(big[1],1)+" kN·m",X2(big[0])>(x0+x1)/2?'text-anchor="end"':"");
 cf.forEach(c=>g+=`<circle cx="${X2(c)}" cy="${my}" r="4.5" fill="var(--paper)" stroke="var(--red)" stroke-width="1.6"/>`);
 s.svg.innerHTML=g;}));

/* 5.4 the blueprint beam: UDL, mid-span stress block. 230 mm wide, uncracked, E = 25 000 MPa */
N.sim("flex",el=>N.mkSim(el,{cap:"Simply supported beam with a UDL, its bending moment, and the bending stress across the depth at mid-span",
 ctl:[{id:"L",l:"Span L",min:2,max:10,step:.5,v:6},{id:"w",l:"Load w",min:5,max:60,step:1,v:20},{id:"d",l:"Depth d",min:300,max:750,step:25,v:450}],
 read:[{id:"M",l:"M<sub>max</sub> = wL²/8"},{id:"S",l:"σ<sub>max</sub> = M/Z"},{id:"D",l:"Deflection 5wL⁴/384EI"}]}).run((s,W,H)=>{
 const {L,w,d}=s.V,b=230,E=25000,M=w*L*L/8,Z=b*d*d/6,I=b*d*d*d/12,sg=M*1e6/Z,del=5*w*Math.pow(L*1000,4)/(384*E*I),lim=L*1000/250;
 s.out("L",L+" m");s.out("w",w+" kN/m");s.out("d",d+" mm");
 s.set("M",f(M,1)+" kN·m");s.set("S",f(sg,1)+" MPa");s.set("D",f(del,1)+" mm"+(del>lim?" > span/250":" ≤ span/250"));
 if(sg<=3.5)s.mood("calm","The bottom fibre is pulled less than 0.7√25 = 3.5 MPa: plain M25 might survive without cracking.");else if(del<=lim)s.mood("tense","The bottom fibre is pulled past what plain M25 can take (3.5 MPa). It will crack: it needs steel.");else s.mood("hurt","Too flexible: the deflection is beyond span/250, and the bottom has long since cracked.");
 const sw=Math.min(150,W*.28),x0=20,x1=W-sw-40,by=H*.24,bh=Math.max(10,d/750*44);
 let g=`<rect x="${x0}" y="${by}" width="${x1-x0}" height="${bh}" fill="var(--paper)" stroke="var(--ink)" stroke-width="1.2"/>`;
 for(let i=0;i<=12;i++){const xx=x0+(x1-x0)*i/12;g+=`<line x1="${xx}" x2="${xx}" y1="${by-20}" y2="${by-3}" stroke="var(--ink3)"/>`}
 g+=`<line x1="${x0}" x2="${x1}" y1="${by-20}" y2="${by-20}" stroke="var(--ink3)"/>`+T(x0,by-26,`w = ${w} kN/m`);
 g+=`<path d="M${x0} ${by+bh} l-8 13 h16z" fill="var(--ink)"/><path d="M${x1} ${by+bh} l-8 13 h16z" fill="var(--paper)" stroke="var(--ink)"/>`;
 g+=`<line x1="${x0}" x2="${x1}" y1="${by+bh/2}" y2="${by+bh/2}" stroke="var(--ink3)" stroke-dasharray="3 4"/>`;
 const my=H*.6,mh=H*.3*Math.min(1,M/450*1.6+.15);let d2=`M${x0} ${my}`;for(let i=0;i<=40;i++){const t=i/40;d2+=`L${x0+(x1-x0)*t} ${my+4*t*(1-t)*mh}`}
 g+=T(x0,my-8,"Bending moment")+`<line x1="${x0}" x2="${x1}" y1="${my}" y2="${my}" stroke="var(--ink)"/><path d="${d2}Z" fill="var(--red)" fill-opacity=".1" stroke="var(--red)" stroke-width="1.4"/>`+TR((x0+x1)/2-30,my+mh+16,f(M,1)+" kN·m");
 const cx=W-sw/2-16,sy0=H*.16,sh=H*.62,sc=sw/2/Math.max(sg,20);
 g+=T(cx-sw/2,sy0-8,"σ at mid-span")+`<rect x="${cx-6}" y="${sy0}" width="12" height="${sh}" fill="var(--paper)" stroke="var(--ink)"/>`;
 g+=`<path d="M${cx} ${sy0} L${cx-sg*sc} ${sy0} L${cx+sg*sc} ${sy0+sh} L${cx} ${sy0+sh} Z" fill="var(--red)" fill-opacity=".12" stroke="var(--red)"/>`;
 g+=`<line x1="${cx-sw/2}" x2="${cx+sw/2}" y1="${sy0+sh/2}" y2="${sy0+sh/2}" stroke="var(--ink3)" stroke-dasharray="3 4"/>`;
 g+=T(cx-sg*sc-4,sy0+14,"C",'text-anchor="end"')+TR(cx,sy0+sh+16,"T "+f(sg,1)+" MPa",'text-anchor="middle"');
 if(sg>3.5){const yc=sy0+sh-Math.min(sh/2,sh/2*(sg-3.5)/sg)*1;g+=`<line x1="${cx-6}" x2="${cx+6}" y1="${yc}" y2="${yc}" stroke="var(--red)" stroke-width="2"/>`}
 s.svg.innerHTML=g;}));
})();
