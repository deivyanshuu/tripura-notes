/* Act 12 interactive drawings. Formulas match qa/act12_checks.py */
(()=>{
const N=NAGAR,f=N.fmt,g=9.81;
const T=(x,y,t,o="")=>`<text x="${x}" y="${y}" ${o} style="font-family:var(--mono);font-size:12px" fill="var(--ink2)">${t}</text>`;
const TR=(x,y,t,o="")=>`<text x="${x}" y="${y}" ${o} style="font-family:var(--mono);font-size:12px" fill="var(--red)">${t}</text>`;
const axes=(x0,x1,y0,y1,xl,yl)=>`<line x1="${x0}" x2="${x1}" y1="${y1}" y2="${y1}" stroke="var(--ink)"/><line x1="${x0}" x2="${x0}" y1="${y0}" y2="${y1}" stroke="var(--ink)"/>`+T(x1-70,y1+18,xl)+T(4,y0+10,yl);
/* 12.3 ideal settling tank */
N.sim("settle",el=>N.mkSim(el,{cap:"Silt G = 2.65, water at 20 °C (ν = 10⁻⁶ m²/s); tank depth 3 m",
 ctl:[{id:"Q",l:"Flow (ML/day)",min:5,max:50,step:.5,v:23},{id:"A",l:"Plan area (m²)",min:200,max:1500,step:10,v:770},{id:"d",l:"Particle size (mm)",min:.005,max:.05,step:.001,v:.01}],
 read:[{id:"sor",l:"Overflow rate"},{id:"vs",l:"Settling velocity"},{id:"rem",l:"Removal"},{id:"td",l:"Detention"}]}).run((s,W,H)=>{
 const {Q,A,d}=s.V,sor=Q*1000/A,vs=g*1.65*(d/1000)**2/(18e-6)*86400,rem=Math.min(1,vs/sor),td=A*3/(Q*1000/24);
 s.out("Q",f(Q,1));s.out("A",A);s.out("d",f(d,3));s.set("sor",f(sor,1)+" m/day");s.set("vs",f(vs,1)+" m/day");s.set("rem",f(rem*100,0)+" %");s.set("td",f(td,2)+" h");
 s.mood(rem<0.5?"hurt":rem<1?"tense":"calm",rem<0.5?"Most of these particles are carried over the weir: add coagulation or area.":rem<1?"Partly removed (Vs/SOR).":"All of this size settle.");
 const x0=40,x1=W-40,y0=30,y1=H-30,L=x1-x0,dep=y1-y0;let o=`<rect x="${x0}" y="${y0}" width="${L}" height="${dep}" fill="var(--water)" fill-opacity=".12" stroke="var(--ink)"/>`;
 for(let k=0;k<6;k++){const h0=y0+dep*k/5,slope=dep/L*(vs/sor);const yEnd=h0+slope*L;const xs=yEnd>y1?x0+(y1-h0)/slope:x1;o+=`<line x1="${x0}" y1="${h0}" x2="${xs}" y2="${Math.min(y1,yEnd)}" stroke="${yEnd>y1?"var(--ink2)":"var(--red)"}" stroke-dasharray="3 3"/>`}
 o+=T(x0,y0-8,"inlet")+T(x1-50,y0-8,"weir")+T(x0+4,y1+16,"sludge zone");s.svg.innerHTML=o;}));
/* 12.7 oxygen sag */
N.sim("sag",el=>N.mkSim(el,{cap:"River 9 m³/s (DO 8, BOD 2); effluent 1 m³/s (DO 1); kd 0.2, kr 0.4 per day; saturation 9.1 mg/L",
 ctl:[{id:"L",l:"Effluent ultimate BOD (mg/L)",min:10,max:400,step:5,v:200}],
 read:[{id:"L0",l:"Mixed L0"},{id:"tc",l:"Critical time"},{id:"mn",l:"Minimum DO"}]}).run((s,W,H)=>{
 const kd=0.2,kr=0.4,L0=(18+s.V.L)/10,D0=1.8,Dt=t=>kd*L0/(kr-kd)*(Math.exp(-kd*t)-Math.exp(-kr*t))+D0*Math.exp(-kr*t);
 const arg=kr/kd*(1-D0*(kr-kd)/(kd*L0)),tc=arg>1?Math.log(arg)/(kr-kd):0,Dc=Dt(tc),mn=9.1-Dc;
 s.out("L",s.V.L);s.set("L0",f(L0,1)+" mg/L");s.set("tc",f(tc,2)+" days");s.set("mn",f(mn,2)+" mg/L");
 s.mood(mn<4?"hurt":mn<5?"tense":"calm",mn<4?"Below about 4 mg/L: fish die downstream.":mn<5?"Marginal for fish.":"The river breathes.");
 const x0=50,x1=W-20,y0=16,y1=H-30,X=t=>x0+t/10*(x1-x0),Y=c=>y1-c/10*(y1-y0);let o=axes(x0,x1,y0,y1,"days","DO"),p="";
 for(let t=0;t<=10;t+=0.05)p+=(t?"L":"M")+X(t).toFixed(1)+" "+Y(Math.max(0,9.1-Dt(t))).toFixed(1);
 o+=`<line x1="${x0}" x2="${x1}" y1="${Y(9.1)}" y2="${Y(9.1)}" stroke="var(--ink3)" stroke-dasharray="3 3"/>`+T(x1-90,Y(9.1)-4,"saturation")+`<line x1="${x0}" x2="${x1}" y1="${Y(4)}" y2="${Y(4)}" stroke="var(--red)" stroke-dasharray="3 3"/>`+TR(x1-60,Y(4)-4,"4 mg/L");
 o+=`<path d="${p}" fill="none" stroke="var(--water)" stroke-width="2.5"/><circle cx="${X(tc)}" cy="${Y(mn)}" r="5" fill="var(--red)"/>`;for(let t=0;t<=10;t+=2)o+=T(X(t)-4,y1+16,t);s.svg.innerHTML=o;}));
/* 12.10 plume shapes */
N.sim("plume",el=>N.mkSim(el,{cap:"Dry adiabatic lapse rate 9.8 °C/km. Positive ELR = temperature falls with height; negative = inversion",
 ctl:[{id:"elr",l:"ELR near the ground (°C/km)",min:-10,max:20,step:.5,v:12},{id:"up",l:"ELR above the stack (°C/km)",min:-10,max:20,step:.5,v:-4}],
 read:[{id:"st",l:"Below the stack"},{id:"sh",l:"Plume shape"}]}).run((s,W,H)=>{
 const {elr,up}=s.V,cls=e=>e>9.8?"unstable":e>0?"stable (subadiabatic)":"inversion";const lo=cls(elr),hi=cls(up);
 let sh;if(lo==="unstable"&&hi==="unstable")sh="looping";else if(lo==="unstable"&&hi==="inversion")sh="fumigation";else if(lo==="inversion"&&hi!=="inversion")sh="lofting";else if(lo==="inversion")sh="fanning";else sh="coning";
 s.out("elr",f(elr,1));s.out("up",f(up,1));s.set("st",lo);s.set("sh",sh);
 s.mood(sh==="fumigation"||sh==="looping"?"hurt":sh==="lofting"?"calm":"tense",{looping:"Strong mixing brings the plume down in puffs near the stack.",fumigation:"Worst case: an inversion above traps the plume and unstable air below brings it all to the ground.",lofting:"Best case: the inversion below keeps the plume off the ground.",fanning:"The plume spreads sideways in a thin layer; it reaches the ground far away or when the inversion breaks.",coning:"A cone of moderate spread."}[sh]);
 const sx=W*0.15,gy=H-20,top=gy-H*0.55;let o=`<line x1="0" x2="${W}" y1="${gy}" y2="${gy}" stroke="var(--ink)"/><rect x="${sx-6}" y="${top}" width="12" height="${gy-top}" fill="var(--ink)"/>`;
 let p;const x2=W-20;
 if(sh==="looping")p=`M${sx} ${top} C ${sx+80} ${top-50}, ${sx+120} ${gy-10}, ${sx+200} ${top} S ${sx+330} ${gy-20}, ${x2} ${top+10}`;
 else if(sh==="coning")p=`M${sx} ${top} L${x2} ${top-50} M${sx} ${top} L${x2} ${top+50}`;
 else if(sh==="fanning")p=`M${sx} ${top} L${x2} ${top-6} M${sx} ${top} L${x2} ${top+6}`;
 else if(sh==="lofting")p=`M${sx} ${top} L${x2} ${top-70} M${sx} ${top} L${x2} ${top+4}`;
 else p=`M${sx} ${top} L${x2} ${top-4} M${sx} ${top+4} L${x2} ${gy}`;
 o+=`<path d="${p}" fill="none" stroke="var(--ink3)" stroke-width="10" stroke-opacity=".35" stroke-linecap="round"/>`+TR(W/2,20,sh,'text-anchor="middle"');s.svg.innerHTML=o;}));
})();
