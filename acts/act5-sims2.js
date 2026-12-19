/* Act 5 interactive drawings, chapters 5.5–5.8. */
(()=>{
const N=NAGAR,f=N.fmt;
const T=(x,y,t,o="")=>`<text x="${x}" y="${y}" ${o} style="font-family:var(--mono);font-size:12px" fill="var(--ink2)">${t}</text>`;
const TR=(x,y,t,o="")=>`<text x="${x}" y="${y}" ${o} style="font-family:var(--mono);font-size:12px" fill="var(--red)">${t}</text>`;

/* 5.5 shear stress across depth, computed numerically from the width function b(y), y from the bottom */
const SH=[
 {n:"Rectangle",H:1,b:y=>1},
 {n:"Circle",H:1,b:y=>2*Math.sqrt(Math.max(0,.25-(y-.5)**2))},
 {n:"Triangle (apex up)",H:1,b:y=>1-y},
 {n:"Square on its diagonal",H:1,b:y=>1-2*Math.abs(y-.5)},
 {n:"I-section",H:1,b:y=>(y<.0667||y>.9333)?.5:.0333}];
N.sim("shear",el=>N.mkSim(el,{cap:"Shear stress distribution over the depth of a section",
 ctl:[{id:"s",l:"Section (1 rectangle · 2 circle · 3 triangle · 4 diamond · 5 I)",min:1,max:5,step:1,v:1}],
 read:[{id:"mx",l:"τ<sub>max</sub>/τ<sub>avg</sub>"},{id:"at",l:"Maximum at (from bottom)"},{id:"na",l:"Neutral axis (from bottom)"}]}).run((a,W,H)=>{
 const S=SH[a.V.s-1],n=600,dy=1/n,ys=[],bs=[];a.out("s",S.n);
 for(let i=0;i<n;i++){const y=(i+.5)*dy;ys.push(y);bs.push(S.b(y))}
 const A=bs.reduce((p,b)=>p+b*dy,0),yb=bs.reduce((p,b,i)=>p+b*ys[i]*dy,0)/A,I=bs.reduce((p,b,i)=>p+b*(ys[i]-yb)**2*dy,0);
 const tau=[];let Q=0;for(let i=n-1;i>=0;i--){Q+=bs[i]*(ys[i]-yb)*dy;tau[i]=bs[i]>1e-4?Q/(I*bs[i])*A:0}
 let mx=0,im=0;tau.forEach((t,i)=>{if(t>mx){mx=t;im=i}});
 a.set("mx",f(mx,3));a.set("at",f(ys[im],3)+" h");a.set("na",f(yb,3)+" h");
 const atNA=Math.abs(ys[im]-yb)<.01;
 a.mood(atNA?"calm":"tense",atNA?"The peak is on the neutral axis, where the most area lies beyond it.":"The peak is off the neutral axis: the section narrows faster than Q falls.");
 const top=20,bot=H-24,hh=bot-top,sw=Math.min(160,W*.35),x0=20,sc=sw/Math.max(...bs);
 const Y=y=>bot-y*hh;let p=`M${x0+sw/2} ${Y(0)}`;
 let L="",R="";for(let i=0;i<n;i+=3){L+=`L${x0+sw/2-bs[i]*sc/2} ${Y(ys[i])}`;R=`L${x0+sw/2+bs[i]*sc/2} ${Y(ys[i])}`+R}
 let g=`<path d="M${x0+sw/2} ${Y(0)}${L}L${x0+sw/2} ${Y(1)}${R}Z" fill="var(--ink)" fill-opacity=".08" stroke="var(--ink)" stroke-width="1.2"/>`;
 g+=`<line x1="${x0-6}" x2="${W-16}" y1="${Y(yb)}" y2="${Y(yb)}" stroke="var(--ink3)" stroke-dasharray="3 4"/>`+T(x0,Y(yb)-5,"NA");
 const px=x0+sw+40,pw=W-px-20,ts=pw/Math.max(mx,1.6);let d=`M${px} ${Y(1)}`;
 for(let i=n-1;i>=0;i-=2)d+=`L${px+tau[i]*ts} ${Y(ys[i])}`;d+=`L${px} ${Y(0)}Z`;
 g+=`<line x1="${px}" x2="${px}" y1="${Y(1)}" y2="${Y(0)}" stroke="var(--ink)"/><path d="${d}" fill="var(--red)" fill-opacity=".12" stroke="var(--red)" stroke-width="1.4"/>`;
 g+=`<line x1="${px+ts}" x2="${px+ts}" y1="${Y(1)}" y2="${Y(0)}" stroke="var(--ink3)" stroke-dasharray="2 4"/>`+T(px+ts+3,Y(1)+12,"τavg");
 g+=`<circle cx="${px+mx*ts}" cy="${Y(ys[im])}" r="4" fill="var(--red)"/>`+TR(Math.min(px+mx*ts+8,W-60),Y(ys[im])-6,f(mx,2)+"×");
 a.svg.innerHTML=g;}));

/* 5.6 Mohr's circle */
N.sim("mohr",el=>N.mkSim(el,{cap:"Mohr's circle for plane stress with the rotated element",
 ctl:[{id:"sx",l:"σx (MPa)",min:-100,max:100,step:5,v:60},{id:"sy",l:"σy (MPa)",min:-100,max:100,step:5,v:-20},{id:"t",l:"τxy (MPa)",min:-60,max:60,step:5,v:30},{id:"th",l:"Plane angle θ",min:0,max:180,step:1,v:30}],
 read:[{id:"p",l:"σ₁, σ₂"},{id:"tp",l:"θ<sub>p</sub> (σ₁)"},{id:"tm",l:"τ<sub>max</sub> in-plane"},{id:"on",l:"On plane θ: σ, τ"}]}).run((a,W,H)=>{
 const {sx,sy,t,th}=a.V,C=(sx+sy)/2,ah=(sx-sy)/2,R=Math.hypot(ah,t),r2=th*Math.PI/90;
 const sn=C+ah*Math.cos(r2)+t*Math.sin(r2),tn=-ah*Math.sin(r2)+t*Math.cos(r2),tp=Math.atan2(2*t,sx-sy)*90/Math.PI;
 ["sx","sy","t"].forEach(k=>a.out(k,a.V[k]));a.out("th",th+"°");
 a.set("p",f(C+R,1)+", "+f(C-R,1));a.set("tp",f((tp+180)%180,1)+"°");a.set("tm",f(R,1));a.set("on",f(sn,1)+", "+f(tn,1));
 if(R<1)a.mood("calm","The circle has shrunk to a point: every plane feels the same, and none feels shear.");else if(Math.abs(tn)<.5)a.mood("calm","You are on a principal plane: no shear, the normal stress is at an extreme.");else if(Math.abs(Math.abs(tn)-R)<.5)a.mood("tense","Maximum shear: 45° from the principal planes.");else a.mood("tense","Turn the plane by θ and the point travels 2θ round the circle.");
 const cw=Math.min(W*.62,W-150),cx0=cw/2+10,cy0=H/2,sc=Math.min(cw/2-14,H/2-20)/Math.max(110,Math.abs(C)+R+5);
 const X=s=>cx0+s*sc,Y=v=>cy0-v*sc;
 let g=`<line x1="10" x2="${cw+10}" y1="${cy0}" y2="${cy0}" stroke="var(--ink)"/><line x1="${X(0)}" x2="${X(0)}" y1="14" y2="${H-14}" stroke="var(--ink)"/>`+T(cw-4,cy0-6,"σ",'text-anchor="end"')+T(X(0)+5,24,"τ");
 g+=`<circle cx="${X(C)}" cy="${cy0}" r="${R*sc}" fill="var(--red)" fill-opacity=".06" stroke="var(--red)" stroke-width="1.4"/>`;
 g+=`<line x1="${X(sx)}" y1="${Y(t)}" x2="${X(sy)}" y2="${Y(-t)}" stroke="var(--ink3)" stroke-dasharray="3 3"/>`;
 g+=`<circle cx="${X(sx)}" cy="${Y(t)}" r="3.5" fill="var(--ink)"/>`+T(X(sx)+6,Y(t)-6,"X")+`<circle cx="${X(sy)}" cy="${Y(-t)}" r="3.5" fill="var(--ink)"/>`+T(X(sy)+6,Y(-t)+14,"Y");
 g+=`<circle cx="${X(C+R)}" cy="${cy0}" r="3" fill="var(--red)"/>`+TR(X(C+R)+4,cy0+14,"σ₁")+`<circle cx="${X(C-R)}" cy="${cy0}" r="3" fill="var(--red)"/>`+TR(X(C-R)-18,cy0+14,"σ₂");
 g+=`<line x1="${X(C)}" y1="${cy0}" x2="${X(sn)}" y2="${Y(tn)}" stroke="var(--water)" stroke-width="1.4"/><circle cx="${X(sn)}" cy="${Y(tn)}" r="5" fill="var(--water)"/>`;
 const ex=cw+10+(W-cw-10)/2,ey=H/2,s=Math.min(36,(W-cw)/4),ang=-th;
 g+=`<g transform="translate(${ex} ${ey}) rotate(${ang})"><rect x="${-s}" y="${-s}" width="${2*s}" height="${2*s}" fill="var(--paper)" stroke="var(--ink)" stroke-width="1.2"/><line x1="${s}" x2="${s+22}" y1="0" y2="0" stroke="var(--water)" stroke-width="2"/><path d="M${s+22} -4 l7 4 l-7 4z" fill="var(--water)"/></g>`;
 g+=T(ex-38,ey+s+34,"θ = "+th+"°");
 a.svg.innerHTML=g;}));

/* 5.7 failure envelopes in σ1/fy – σ2/fy */
N.sim("fail",el=>N.mkSim(el,{cap:"Safe zones of the failure theories in plane stress, with the current stress state",
 ctl:[{id:"a",l:"σ₁/f<sub>y</sub>",min:-1.2,max:1.2,step:.05,v:.6},{id:"b",l:"σ₂/f<sub>y</sub>",min:-1.2,max:1.2,step:.05,v:-.3},{id:"mu",l:"Poisson's ratio μ",min:.1,max:.5,step:.05,v:.3}],
 read:[{id:"R",l:"FoS Rankine"},{id:"Tr",l:"FoS Tresca"},{id:"V",l:"FoS von Mises"},{id:"S",l:"FoS St Venant"}]}).run((s,W,H)=>{
 const {a,b,mu}=s.V;["a","b"].forEach(k=>s.out(k,f(s.V[k],2)));s.out("mu",f(mu,2));
 const p=[a,b,0],mx=Math.max(...p),mn=Math.min(...p);
 const fr=Math.max(Math.abs(a),Math.abs(b)),ft=mx-mn,fv=Math.sqrt(a*a-a*b+b*b),fs=Math.max(...[[a,b],[b,a]].map(([x,y])=>Math.abs(x-mu*y)));
 const F=v=>v<1e-9?"∞":f(1/v,2);s.set("R",F(fr));s.set("Tr",F(ft));s.set("V",F(fv));s.set("S",F(fs));
 const worst=Math.min(1/Math.max(ft,1e-9),1/Math.max(fv,1e-9));
 if(worst<1)s.mood("hurt","Outside the ductile envelopes: a steel part would yield here.");else if(1/Math.max(fr,1e-9)>1.15/Math.max(fv,1e-9)&&a*b<0)s.mood("tense","Unlike signs: Rankine is far too optimistic here. Trust von Mises for steel.");else s.mood("calm","Inside all the envelopes.");
 const sz=Math.min(W-20,H-20),cx=W/2,cy=H/2,k=sz/2/1.35,X=v=>cx+v*k,Y=v=>cy-v*k;
 let g=`<line x1="${X(-1.35)}" x2="${X(1.35)}" y1="${cy}" y2="${cy}" stroke="var(--ink3)"/><line x1="${cx}" x2="${cx}" y1="${Y(1.35)}" y2="${Y(-1.35)}" stroke="var(--ink3)"/>`+T(X(1.35)-24,cy-6,"σ₁")+T(cx+5,Y(1.35)+12,"σ₂");
 g+=`<rect x="${X(-1)}" y="${Y(1)}" width="${2*k}" height="${2*k}" fill="none" stroke="var(--ink3)" stroke-dasharray="4 3"/>`;
 g+=`<path d="M${X(1)} ${Y(0)}L${X(1)} ${Y(1)}L${X(0)} ${Y(1)}L${X(-1)} ${Y(0)}L${X(-1)} ${Y(-1)}L${X(0)} ${Y(-1)}Z" fill="none" stroke="var(--ink)" stroke-width="1.3"/>`;
 let e="";for(let i=0;i<=120;i++){const t=i/120*2*Math.PI,u=Math.cos(t)*Math.SQRT2,v=Math.sin(t)*Math.sqrt(2/3),x=(u-v)/Math.SQRT2,y=(u+v)/Math.SQRT2;e+=(i?"L":"M")+X(x)+" "+Y(y)}
 g+=`<path d="${e}Z" fill="var(--red)" fill-opacity=".05" stroke="var(--red)" stroke-width="1.4"/>`;
 const sv=1/(1-mu),sd=1/(1+mu);g+=`<path d="M${X(sv)} ${Y(sv)}L${X(sd)} ${Y(-sd)}L${X(-sv)} ${Y(-sv)}L${X(-sd)} ${Y(sd)}Z" fill="none" stroke="var(--water)" stroke-dasharray="2 3"/>`;
 g+=`<circle cx="${X(a)}" cy="${Y(b)}" r="5.5" fill="var(--red)"/>`;
 g+=T(X(-1.3),Y(1.25),"dashed: Rankine")+`<text x="${X(-1.3)}" y="${Y(1.12)}" style="font-family:var(--mono);font-size:12px" fill="var(--ink)">hexagon: Tresca</text>`+TR(X(-1.3),Y(.99),"ellipse: von Mises")+`<text x="${X(.25)}" y="${Y(-1.2)}" style="font-family:var(--mono);font-size:12px" fill="var(--water)">rhombus: St Venant</text>`;
 s.svg.innerHTML=g;}));

/* 5.8 shaft in torsion */
N.sim("shaft",el=>N.mkSim(el,{cap:"Shear stress across a hollow or solid shaft, and comparison with a solid shaft of equal weight",
 ctl:[{id:"T",l:"Torque T (kN·m)",min:1,max:40,step:1,v:15},{id:"D",l:"Outer diameter D (mm)",min:60,max:200,step:5,v:120},{id:"k",l:"Bore ratio d/D",min:0,max:.9,step:.05,v:.5}],
 read:[{id:"tau",l:"τ<sub>max</sub>"},{id:"th",l:"Twist per metre (G = 80 GPa)"},{id:"eq",l:"Solid shaft of equal weight: τ<sub>max</sub>"}]}).run((s,W,H)=>{
 const {T:Tq,D,k}=s.V,J=Math.PI*(D**4)*(1-k**4)/32,tau=Tq*1e6*(D/2)/J,th=Tq*1e6/(80000*J)*1000*180/Math.PI,ds=D*Math.sqrt(1-k*k),ts=16*Tq*1e6/(Math.PI*ds**3);
 s.out("T",Tq);s.out("D",D);s.out("k",f(k,2));s.set("tau",f(tau,1)+" MPa");s.set("th",f(th,2)+"°");s.set("eq",f(ts,1)+" MPa ("+f(ts/tau,2)+"×)");
 if(tau>250)s.mood("hurt","Above the yield stress of ordinary structural steel (250 MPa): this shaft would twist permanently, as the pump shaft did.");else if(k===0)s.mood("calm","Solid shaft: the core works least. Try boring it out.");else if(ts/tau>1.2)s.mood("calm","Same weight, "+f((ts/tau-1)*100,0)+" % less stress than solid. The bore removed idle material.");else s.mood("tense","A small bore saves little; a large one saves more weight than it costs strength.");
 const cx=Math.min(W*.3,H*.45)+14,cy=H/2,Rr=Math.min(W*.27,H*.42),ri=Rr*k;
 let g=`<circle cx="${cx}" cy="${cy}" r="${Rr}" fill="var(--ink)" fill-opacity=".08" stroke="var(--ink)" stroke-width="1.3"/>`;
 if(k>0)g+=`<circle cx="${cx}" cy="${cy}" r="${ri}" fill="var(--paper)" stroke="var(--ink)"/>`;
 for(let i=0;i<12;i++){const a=i*Math.PI/6,r=Rr*.85,x=cx+r*Math.cos(a),y=cy+r*Math.sin(a),dx=-Math.sin(a)*10,dy=Math.cos(a)*10;g+=`<line x1="${x}" y1="${y}" x2="${x+dx}" y2="${y+dy}" stroke="var(--red)" stroke-width="1.4"/>`}
 const px=cx+Rr+40,pw=W-px-20,py=cy;
 g+=`<line x1="${px}" x2="${px+pw}" y1="${py}" y2="${py}" stroke="var(--ink)"/>`+T(px,py+18,"0 (axis)")+T(px+pw,py+18,"r = D/2",'text-anchor="end"');
 const x1=px+pw*k,hh=Math.min(H*.38,pw*.8);g+=`<path d="M${x1} ${py} L${x1} ${py-hh*k} L${px+pw} ${py-hh} L${px+pw} ${py}Z" fill="var(--red)" fill-opacity=".12" stroke="var(--red)" stroke-width="1.4"/>`;
 if(k>0)g+=`<line x1="${px}" y1="${py}" x2="${x1}" y2="${py-hh*k}" stroke="var(--ink3)" stroke-dasharray="3 3"/>`;
 g+=TR(px+pw,py-hh-6,"τmax "+f(tau,1),'text-anchor="end"');
 s.svg.innerHTML=g;}));
})();
