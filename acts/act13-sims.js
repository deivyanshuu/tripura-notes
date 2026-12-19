/* Act 13 interactive drawings. Formulas match qa/act13_checks.py */
(()=>{
const N=NAGAR,f=N.fmt;
const T=(x,y,t,o="")=>`<text x="${x}" y="${y}" ${o} style="font-family:var(--mono);font-size:12px" fill="var(--ink2)">${t}</text>`;
const TR=(x,y,t,o="")=>`<text x="${x}" y="${y}" ${o} style="font-family:var(--mono);font-size:12px" fill="var(--red)">${t}</text>`;
const axes=(x0,x1,y0,y1,xl,yl)=>`<line x1="${x0}" x2="${x1}" y1="${y1}" y2="${y1}" stroke="var(--ink)"/><line x1="${x0}" x2="${x0}" y1="${y0}" y2="${y1}" stroke="var(--ink)"/>`+T(x1-70,y1+18,xl)+T(4,y0+10,yl);
/* 13.2 curve */
N.sim("curve",el=>N.mkSim(el,{cap:"IRC design steps as in PW notes: e = V²/225R limited to e_max; f ≤ 0.15",
 ctl:[{id:"V",l:"Design speed (km/h)",min:30,max:120,step:5,v:80},{id:"R",l:"Radius (m)",min:30,max:1000,step:10,v:200},{id:"em",l:"Maximum superelevation",min:.04,max:.10,step:.01,v:.07}],
 read:[{id:"e",l:"Superelevation used"},{id:"f",l:"Friction demand"},{id:"Va",l:"Allowable speed"}]}).run((s,W,H)=>{
 const {V,R,em}=s.V,e=Math.min(V*V/(225*R),em),fr=V*V/(127*R)-e,Va=fr>0.15?Math.sqrt(127*R*(em+0.15)):V;
 s.out("V",V);s.out("R",R);s.out("em",f(em,2));s.set("e",f(e,3));s.set("f",f(fr,3));s.set("Va",f(Va,1)+" km/h");
 s.mood(fr>0.15?"hurt":"calm",fr>0.15?"Friction demand exceeds 0.15: restrict the speed and post signs before the curve.":"Superelevation and friction suffice at the design speed.");
 const cx=W/2,cy=H*0.65,bw=W*0.6,ang=Math.atan(e)*6;let o=`<g transform="rotate(${-ang*57.3} ${cx} ${cy})"><rect x="${cx-bw/2}" y="${cy}" width="${bw}" height="12" fill="var(--ink)" fill-opacity=".4"/><rect x="${cx-40}" y="${cy-40}" width="80" height="40" rx="6" fill="var(--paper)" stroke="var(--ink)"/></g>`;
 o+=`<line x1="${cx}" y1="${cy-20}" x2="${cx-Math.min(120,fr*500)}" y2="${cy-20}" stroke="${fr>0.15?"var(--red)":"var(--water)"}" stroke-width="3"/>`+T(cx-140,cy-28,"friction needed")+T(cx+bw/2-40,cy+34,"outer edge")+TR(10,20,"e = "+f(e,3)+", f = "+f(fr,3));
 s.svg.innerHTML=o;}));
/* 13.6 Webster */
N.sim("webster",el=>N.mkSim(el,{cap:"Two-phase signal; C0 = (1.5L + 5)/(1 − Y)",
 ctl:[{id:"y1",l:"Critical flow ratio, phase 1",min:.05,max:.6,step:.01,v:.35},{id:"y2",l:"Critical flow ratio, phase 2",min:.05,max:.6,step:.01,v:.25},{id:"L",l:"Lost time per cycle (s)",min:4,max:20,step:1,v:8}],
 read:[{id:"C",l:"Optimum cycle"},{id:"g",l:"Effective greens"},{id:"Y",l:"Y"}]}).run((s,W,H)=>{
 const {y1,y2,L}=s.V,Y=y1+y2,C=Y<0.95?(1.5*L+5)/(1-Y):Infinity;s.out("y1",f(y1,2));s.out("y2",f(y2,2));s.out("L",L);s.set("Y",f(Y,2));
 s.set("C",isFinite(C)?f(C,1)+" s":"over capacity");s.set("g",isFinite(C)?f((C-L)*y1/Y,1)+" s, "+f((C-L)*y2/Y,1)+" s":"—");
 s.mood(Y>0.85?"hurt":Y>0.7?"tense":"calm",Y>0.85?"Demand near capacity: cycles explode; add lanes or grade separation.":Y>0.7?"Busy: long cycles and queues.":"Comfortable junction.");
 const x0=50,x1=W-20,t0=16,t1=H-30,X=y=>x0+y/0.95*(x1-x0),Yp=c=>t1-Math.min(c,240)/240*(t1-t0);let o=axes(x0,x1,t0,t1,"Y","C0 (s)"),p="";
 for(let yy=0.05;yy<0.95;yy+=0.01)p+=(yy>0.05?"L":"M")+X(yy).toFixed(1)+" "+Yp((1.5*L+5)/(1-yy)).toFixed(1);
 o+=`<path d="${p}" fill="none" stroke="var(--water)" stroke-width="2"/>`+(isFinite(C)?`<circle cx="${X(Y)}" cy="${Yp(C)}" r="6" fill="var(--red)"/>`:"");for(let t=0;t<=240;t+=60)o+=T(10,Yp(t)+4,t);s.svg.innerHTML=o;}));
/* 13.11 runway */
N.sim("runway",el=>N.mkSim(el,{cap:"ICAO corrections as in PW notes, applied in sequence",
 ctl:[{id:"L0",l:"Basic length (m)",min:1000,max:3500,step:50,v:2000},{id:"h",l:"Elevation (m)",min:0,max:2000,step:10,v:270},{id:"Ta",l:"Mean of daily mean, hottest month (°C)",min:10,max:40,step:.5,v:31},{id:"Tm",l:"Mean of daily maximum (°C)",min:15,max:50,step:.5,v:46},{id:"G",l:"Effective gradient (%)",min:0,max:1.5,step:.05,v:.25}],
 read:[{id:"L1",l:"After elevation"},{id:"L2",l:"After temperature"},{id:"chk",l:"Elevation + temperature"},{id:"L3",l:"Final length"}]}).run((s,W,H)=>{
 const {L0,h,Ta,Tm,G}=s.V,pe=7*h/300,L1=L0*(1+pe/100),ART=Ta+(Tm-Ta)/3,Ts=15-0.0065*h,pt=Math.max(0,ART-Ts),L2=L1*(1+pt/100),L3=L2*(1+0.2*G);
 s.out("L0",L0);s.out("h",h);s.out("Ta",f(Ta,1));s.out("Tm",f(Tm,1));s.out("G",f(G,2));s.set("L1",f(L1,0)+" m");s.set("L2",f(L2,0)+" m");s.set("chk",f(pe+pt,1)+" %");s.set("L3",f(L3,0)+" m");
 s.mood(pe+pt>35?"hurt":"calm",pe+pt>35?"Combined correction exceeds 35 %: a special study is needed.":"Within the 35 % check.");
 const x0=20,x1=W-20,sc=(x1-x0)/4000,yb=H/2;let o="",x=x0;[[L0,"var(--ink)","basic"],[L1-L0,"var(--water)","elevation"],[L2-L1,"var(--red)","temperature"],[L3-L2,"var(--ink3)","gradient"]].forEach(([d,c,lab],i)=>{o+=`<rect x="${x}" y="${yb-12}" width="${d*sc}" height="24" fill="${c}" fill-opacity=".45" stroke="var(--ink)"/>`+T(x+2,yb+(i%2?38:-18),lab);x+=d*sc});
 o+=TR(x+4,yb+4,f(L3,0)+" m");s.svg.innerHTML=o;}));
})();
