/* Act 12 interactive drawings. Formulas match qa/act12_checks.py */
(()=>{
const N=NAGAR,f=N.fmt,g=9.81;
const T=(x,y,t,o="")=>`<text x="${x}" y="${y}" ${o} style="font-family:var(--mono);font-size:12px" fill="var(--ink2)">${t}</text>`;
const TR=(x,y,t,o="")=>`<text x="${x}" y="${y}" ${o} style="font-family:var(--mono);font-size:12px" fill="var(--red)">${t}</text>`;
const axes=(x0,x1,y0,y1,xl,yl)=>`<line x1="${x0}" x2="${x1}" y1="${y1}" y2="${y1}" stroke="var(--ink)"/><line x1="${x0}" x2="${x0}" y1="${y0}" y2="${y1}" stroke="var(--ink)"/>`+T(x1-70,y1+18,xl)+T(4,y0+10,yl);
/* 12.1 four forecasts */
N.sim("popfore",el=>N.mkSim(el,{cap:"Three census counts ten years apart and four ways to continue them",
 ctl:[{id:"a",l:"First count (thousand)",min:10,max:100,step:1,v:40},{id:"b",l:"Second count",min:12,max:120,step:1,v:52},{id:"c",l:"Last count",min:15,max:140,step:1,v:62},{id:"n",l:"Years ahead",min:10,max:50,step:5,v:30}],
 read:[{id:"g",l:"Geometric"},{id:"r",l:"Arithmetic"},{id:"i",l:"Incremental"},{id:"s",l:"Logistic: town full at"}]}).run((s,W,H)=>{
 const {a,b,c}=s.V,n=s.V.n/10,x=(c-a)/2,y=c-2*b+a,q=Math.sqrt(c/a),G=t=>c*q**t,R=t=>c+t*x,I=t=>c+t*x+t*(t+1)/2*y,den=a*c-b*b,Ps=den<0?(2*a*b*c-b*b*(a+c))/den:0,ok=Ps>c,m=(Ps-a)/a,k=ok?Math.log(a*(Ps-b)/(b*(Ps-a))):0,L=t=>Ps/(1+m*Math.exp(k*(t+2)));
 for(const i of ["a","b","c","n"])s.out(i,s.V[i]);const sh=v=>v>0?f(v,1)+" thousand":"none";
 s.set("g",sh(G(n)));s.set("r",sh(R(n)));s.set("i",sh(I(n)));s.set("s",ok?f(Ps,1)+" thousand":"no limit found");
 s.mood(y>0?"tense":"calm",c<b||b<a?"The town is shrinking. These methods are made for growing towns.":y>0?"The increase is growing: a young town. The incremental result is above the arithmetic one.":y<0?"The increase is falling: the town is getting full. The geometric result is too high here.":"The increase is the same in both decades, so the arithmetic and the incremental method agree.");
 const x0=48,x1=W-20,y0=16,y1=H-34,mx=Math.max(c,G(n),R(n),I(n))*1.08,X=t=>x0+(t+2)/(n+2)*(x1-x0),Y=v=>y1-Math.max(0,v)/mx*(y1-y0);let o=axes(x0,x1,y0,y1,"","");
 const st=[10,20,25,50,100,200,500].find(z=>mx/z<=6)||1000;for(let v=st;v<mx;v+=st)o+=`<line x1="${x0}" x2="${x1}" y1="${Y(v)}" y2="${Y(v)}" stroke="var(--rule2)" stroke-width=".7"/>`+T(x0-6,Y(v)+4,v,'text-anchor="end"');
 for(let t=-2;t<=n;t++)o+=T(X(t),y1+18,t?(t>0?"+":"\u2212")+Math.abs(t*10):"last",'text-anchor="middle"');
 const cv=(F,col)=>{let p="";for(let i=0;i<=40;i++){const t=n*i/40;p+=(i?"L":"M")+X(t).toFixed(1)+" "+Y(F(t)).toFixed(1)}o+=`<path d="${p}" fill="none" stroke="${col}" stroke-width="2.5"/>`};
 cv(G,"var(--red)");cv(R,"var(--ink)");cv(I,"var(--water)");if(ok)cv(L,"var(--ink3)");o+=`<path d="M${X(-2)} ${Y(a)}L${X(-1)} ${Y(b)}L${X(0)} ${Y(c)}" fill="none" stroke="var(--ink)" stroke-width="3.5"/>`;[a,b,c].forEach((v,i)=>o+=`<circle cx="${X(i-2)}" cy="${Y(v)}" r="5" fill="var(--ink)"/>`);
 o+=TR(x0+10,y0+10,"geometric")+`<text x="${x0+10}" y="${y0+26}" style="font-family:var(--mono);font-size:12px" fill="var(--ink)">arithmetic</text>`+`<text x="${x0+10}" y="${y0+42}" style="font-family:var(--mono);font-size:12px" fill="var(--water)">incremental</text>`+`<text x="${x0+10}" y="${y0+58}" style="font-family:var(--mono);font-size:12px" fill="var(--ink3)">logistic</text>`;s.svg.innerHTML=o;}));
/* 12.3 ideal settling tank */
N.sim("settle",el=>N.mkSim(el,{cap:"Silt G = 2.65, water at 20 °C (ν = 10⁻⁶ m²/s); tank depth 3 m",
 ctl:[{id:"Q",l:"Flow (ML/day)",min:5,max:90,step:.4,v:28.8},{id:"A",l:"Plan area (m²)",min:200,max:1500,step:10,v:960},{id:"d",l:"Particle size (mm)",min:.005,max:.05,step:.001,v:.01}],
 read:[{id:"sor",l:"Overflow rate"},{id:"vs",l:"Settling velocity"},{id:"rem",l:"Removal"},{id:"td",l:"Detention"}]}).run((s,W,H)=>{
 const {Q,A,d}=s.V,sor=Q*1000/A,vs=g*1.65*(d/1000)**2/(18e-6)*86400,rem=Math.min(1,vs/sor),td=A*3/(Q*1000/24);
 s.out("Q",f(Q,1));s.out("A",A);s.out("d",f(d,3));s.set("sor",f(sor,1)+" m/day");s.set("vs",f(vs,1)+" m/day");s.set("rem",f(rem*100,0)+" %");s.set("td",f(td,2)+" h");
 s.mood(rem<0.5?"hurt":rem<1?"tense":"calm",rem<0.5?"Most of these particles are carried over the weir: add coagulation or area.":rem<1?"Partly removed (Vs/SOR).":"All of this size settle.");
 const x0=40,x1=W-40,y0=30,y1=H-30,L=x1-x0,dep=y1-y0;let o=`<rect x="${x0}" y="${y0}" width="${L}" height="${dep}" fill="var(--water)" fill-opacity=".12" stroke="var(--ink)"/>`;
 for(let k=0;k<6;k++){const h0=y0+dep*k/5,slope=dep/L*(vs/sor);const yEnd=h0+slope*L;const xs=yEnd>y1?x0+(y1-h0)/slope:x1;o+=`<line x1="${x0}" y1="${h0}" x2="${xs}" y2="${Math.min(y1,yEnd)}" stroke="${yEnd>y1?"var(--ink2)":"var(--red)"}" stroke-dasharray="3 3"/>`}
 o+=T(x0,y0-8,"inlet")+T(x1-50,y0-8,"weir")+T(x0+4,y1+16,"sludge zone");s.svg.innerHTML=o;}));
/* 12.7 oxygen sag */
N.sim("sag",el=>N.mkSim(el,{cap:"River 2.6 m³/s with 7.2 mg/L of oxygen and L₀ 2.9; k_d 0.33 and k_r 0.35 per day; water can hold 7.7 mg/L",
 ctl:[{id:"L",l:"Ultimate BOD of the drain (mg/L)",min:10,max:1200,step:5,v:1025},{id:"q",l:"Flow of the drain (m³ per day)",min:500,max:15000,step:20,v:3520}],
 read:[{id:"L0",l:"BOD after mixing"},{id:"tc",l:"Lowest point after"},{id:"mn",l:"Lowest oxygen"}]}).run((s,W,H)=>{
 const kd=0.23*Math.pow(1.047,8),kr=0.35,q=s.V.q/86400,Q=2.6+q,L0=(2.6*2.9+q*s.V.L)/Q,D0=7.7-2.6*7.2/Q,Dt=t=>kd*L0/(kr-kd)*(Math.exp(-kd*t)-Math.exp(-kr*t))+D0*Math.exp(-kr*t);
 const arg=kr/kd*(1-D0*(kr-kd)/(kd*L0)),tc=arg>1?Math.log(arg)/(kr-kd):0,mn=Math.max(0,7.7-Dt(tc));
 s.out("L",s.V.L);s.out("q",s.V.q);s.set("L0",f(L0,1)+" mg/L");s.set("tc",f(tc,1)+" days");s.set("mn",f(mn,1)+" mg/L");
 s.mood(mn<4?"hurt":mn<5?"tense":"calm",mn<=0?"No oxygen left: the river stinks, and nothing larger than bacteria lives here.":mn<4?"Below 4 mg/L the fish suffer or die.":mn<5?"Just enough for most fish.":"Enough oxygen for fish everywhere.");
 const x0=50,x1=W-20,y0=16,y1=H-30,X=t=>x0+t/10*(x1-x0),Y=c=>y1-c/9*(y1-y0);let o=axes(x0,x1,y0,y1,"days","mg/L"),p="";
 for(let t=0;t<=10;t+=0.05)p+=(t?"L":"M")+X(t).toFixed(1)+" "+Y(Math.max(0,7.7-Dt(t))).toFixed(1);
 o+=`<line x1="${x0}" x2="${x1}" y1="${Y(7.7)}" y2="${Y(7.7)}" stroke="var(--ink3)" stroke-dasharray="3 3"/>`+T(x1-160,Y(7.7)-5,"most it can hold")+`<line x1="${x0}" x2="${x1}" y1="${Y(4)}" y2="${Y(4)}" stroke="var(--red)" stroke-dasharray="3 3"/>`+TR(x1-130,Y(4)-5,"needed by fish");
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
