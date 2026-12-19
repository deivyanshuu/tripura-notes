/* Act 2 interactive drawings. Formulas match qa/act2_checks.py */
(()=>{
const N=NAGAR,f=N.fmt,rad=x=>x*Math.PI/180;
const T=(x,y,t,o="")=>`<text x="${x}" y="${y}" ${o} style="font-family:var(--mono);font-size:12px" fill="var(--ink2)">${t}</text>`;
const TR=(x,y,t,o="")=>`<text x="${x}" y="${y}" ${o} style="font-family:var(--mono);font-size:12px" fill="var(--red)">${t}</text>`;
/* 2.3 traverse */
N.sim("traverse",el=>N.mkSim(el,{cap:"Four lines (WCB 0°, 90°, 180°, 270°) with small measurement errors; Bowditch correction",
 ctl:[{id:"e1",l:"Error in line 2 length (m)",min:-2,max:2,step:.1,v:.3},{id:"e2",l:"Error in line 3 bearing (minutes)",min:-30,max:30,step:1,v:-4}],
 read:[{id:"cl",l:"Closing error"},{id:"pr",l:"Precision"}]}).run((s,W,H)=>{
 const {e1,e2}=s.V,lines=[[250,0],[250+e1,90],[250,180+e2/60],[250,270]];let x=0,y=0;const P=[[0,0]];lines.forEach(([l,b])=>{x+=l*Math.sin(rad(b));y+=l*Math.cos(rad(b));P.push([x,y])});
 const SL=y,SD=x,per=lines.reduce((a,[l])=>a+l,0),e=Math.hypot(SL,SD);let cx=0,cy=0;const Q=[[0,0]];lines.forEach(([l,b])=>{cx+=l*Math.sin(rad(b))-SD*l/per;cy+=l*Math.cos(rad(b))-SL*l/per;Q.push([cx,cy])});
 s.out("e1",f(e1,1));s.out("e2",e2);s.set("cl",f(e,3)+" m");s.set("pr",e>0?"1 in "+f(per/e,0):"perfect");s.mood(per/e<2000?"hurt":per/e<5000?"tense":"calm",per/e<2000?"Too coarse even for rough work: re-measure.":per/e<5000?"Acceptable for small surveys, not for boundaries.":"Good closure.");
 const sc=(Math.min(W,H)-60)/300,ox=W/2-125*sc,oy=H-30,X=p=>ox+p[0]*sc,Y=p=>oy-p[1]*sc;
 let o=`<path d="M${P.map(p=>X(p)+" "+Y(p)).join(" L")}" fill="none" stroke="var(--red)" stroke-width="2" stroke-dasharray="5 3"/><path d="M${Q.map(p=>X(p)+" "+Y(p)).join(" L")}" fill="none" stroke="var(--ink)" stroke-width="2"/>`;
 o+=TR(X(P[4])+6,Y(P[4]),"misclosure")+T(10,16,"dashed: as measured · solid: Bowditch-adjusted");s.svg.innerHTML=o;}));
/* 2.4 field book */
N.sim("fieldbook",el=>N.mkSim(el,{cap:"HI method from BM (RL 100.000 m): BS on BM, FS to a change point, BS again, FS to the plinth",
 ctl:[{id:"b1",l:"BS on BM (m)",min:.5,max:3.5,step:.005,v:1.250},{id:"f1",l:"FS on CP (m)",min:.5,max:3.5,step:.005,v:2.640},{id:"b2",l:"BS on CP (m)",min:.5,max:3.5,step:.005,v:1.115},{id:"f2",l:"FS on plinth (m)",min:.2,max:3.5,step:.005,v:0.380}],
 read:[{id:"cp",l:"RL of CP"},{id:"pl",l:"RL of plinth"},{id:"ck",l:"Check ΣBS − ΣFS = last − first"}]}).run((s,W,H)=>{
 const {b1,f1,b2,f2}=s.V,hi1=100+b1,cp=hi1-f1,hi2=cp+b2,pl=hi2-f2,ck=(b1+b2)-(f1+f2);
 s.out("b1",f(b1,3));s.out("f1",f(f1,3));s.out("b2",f(b2,3));s.out("f2",f(f2,3));s.set("cp",f(cp,3)+" m");s.set("pl",f(pl,3)+" m");s.set("ck",f(ck,3)+" = "+f(pl-100,3)+" ✓");
 s.mood(pl<100.5?"hurt":"calm",pl<100.5?"Plinth below the 100.5 m flood mark (assumed): raise it.":"Plinth above the assumed flood mark of 100.5 m.");
 const x0=30,x1=W-20,yb=H-20,sc=(H-40)/3,Y=r=>yb-(r-98.5)*sc;let o=`<line x1="${x0}" x2="${x1}" y1="${Y(100.5)}" y2="${Y(100.5)}" stroke="var(--water)" stroke-dasharray="4 3"/>`+T(x1-90,Y(100.5)-4,"flood mark");
 [[x0+20,100,"BM"],[W/2,cp,"CP"],[x1-40,pl,"plinth"]].forEach(([x,r,l])=>{o+=`<rect x="${x-10}" y="${Y(r)}" width="20" height="${yb-Y(r)}" fill="var(--ink)" fill-opacity=".25"/>`+T(x-14,Y(r)-6,l+" "+f(r,3))});
 s.svg.innerHTML=o;}));
/* 2.8 curve set out */
N.sim("curveset",el=>N.mkSim(el,{cap:"Rankine's method: cumulative deflection angles for full chords from the tangent point",
 ctl:[{id:"R",l:"Radius (m)",min:100,max:1000,step:10,v:600},{id:"D",l:"Deflection angle Δ (°)",min:10,max:90,step:1,v:40},{id:"c",l:"Chord (m)",min:10,max:30,step:5,v:20}],
 read:[{id:"T",l:"Tangent length"},{id:"L",l:"Curve length"},{id:"d",l:"Deflection per chord"},{id:"n",l:"Pegs"}]}).run((s,W,H)=>{
 const {R,D,c}=s.V,Tl=R*Math.tan(rad(D/2)),L=R*rad(D),dl=1718.9*c/R,n=Math.floor(L/c);s.out("R",R);s.out("D",D);s.out("c",c);
 s.set("T",f(Tl,2)+" m");s.set("L",f(L,2)+" m");s.set("d",f(dl,1)+"′");s.set("n",n+" full chords + "+f(L-n*c,2)+" m");s.mood("calm","Each peg falls on the same circle.");
 const sc=Math.min((W-40)/(2*R*Math.sin(rad(D/2))+40),(H-40)/(R*(1-Math.cos(rad(D/2)))+80))*0.9,px=20,py=H-30;let o=`<line x1="${px}" y1="${py}" x2="${px+Tl*sc*Math.cos(0)+40}" y2="${py}" stroke="var(--ink3)"/>`;
 for(let i=0;i<=n;i++){const th=rad(i*c/R*180/Math.PI),x=px+R*Math.sin(th)*sc,y=py-R*(1-Math.cos(th))*sc;o+=`<circle cx="${x}" cy="${y}" r="3" fill="var(--red)"/><line x1="${px}" y1="${py}" x2="${x}" y2="${y}" stroke="var(--ink3)" stroke-opacity=".4"/>`}
 o+=T(px,py+16,"PC");s.svg.innerHTML=o;}));
})();
