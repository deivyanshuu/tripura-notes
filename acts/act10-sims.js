/* Act 10 interactive drawings. Formulas match qa/act10_checks.py */
(()=>{
const N=NAGAR,f=N.fmt,g=9.81;
const T=(x,y,t,o="")=>`<text x="${x}" y="${y}" ${o} style="font-family:var(--mono);font-size:12px" fill="var(--ink2)">${t}</text>`;
const TR=(x,y,t,o="")=>`<text x="${x}" y="${y}" ${o} style="font-family:var(--mono);font-size:12px" fill="var(--red)">${t}</text>`;
const axes=(x0,x1,y0,y1,xl,yl)=>`<line x1="${x0}" x2="${x1}" y1="${y1}" y2="${y1}" stroke="var(--ink)"/><line x1="${x0}" x2="${x0}" y1="${y0}" y2="${y1}" stroke="var(--ink)"/>`+T(x1-60,y1+18,xl)+T(4,y0+10,yl);
/* 10.2 gate */
N.sim("gate",el=>N.mkSim(el,{cap:"Gate 2 m wide, 3 m high; fresh water",
 ctl:[{id:"h0",l:"Water above the gate top (m)",min:0,max:6,step:.25,v:1}],
 read:[{id:"F",l:"Force"},{id:"hc",l:"Centre of pressure depth"},{id:"dd",l:"Below the gate's centre"}]}).run((s,W,H)=>{
 const {h0}=s.V,hb=h0+1.5,F=g*6*hb,hcp=hb+4.5/(6*hb);s.out("h0",f(h0,2));s.set("F",f(F,1)+" kN");s.set("hc",f(hcp,3)+" m");s.set("dd",f(hcp-hb,3)+" m");
 s.mood(h0>3?"hurt":"calm",h0>3?"The force has more than doubled from the original design head.":"Within the gate's original range.");
 const y0=16,sc=(H-30)/9,X=W*0.35,top=y0+h0*sc,bot=top+3*sc,p=d=>d*sc*0.5;
 let o=`<rect x="${X-30}" y="${y0}" width="30" height="${(h0+3)*sc}" fill="var(--water)" fill-opacity=".15"/><line x1="${X-40}" x2="${X}" y1="${y0}" y2="${y0}" stroke="var(--water)"/>`;
 o+=`<rect x="${X}" y="${top}" width="8" height="${3*sc}" fill="var(--ink)"/>`;
 o+=`<path d="M${X+8} ${top} L${X+8+p(h0)} ${top} L${X+8+p(h0+3)} ${bot} L${X+8} ${bot} Z" fill="var(--water)" fill-opacity=".3" stroke="var(--water)"/>`;
 const yc=y0+hcp*sc;o+=`<line x1="${X+8+p(h0+3)+40}" x2="${X+12}" y1="${yc}" y2="${yc}" stroke="var(--red)" stroke-width="2.5"/><path d="M${X+20} ${yc-5} L${X+12} ${yc} L${X+20} ${yc+5}" fill="none" stroke="var(--red)" stroke-width="2"/>`+TR(X+8+p(h0+3)+44,yc+4,f(F,0)+" kN");
 o+=`<line x1="${X}" x2="${X+50}" y1="${y0+hb*sc}" y2="${y0+hb*sc}" stroke="var(--ink3)" stroke-dasharray="3 3"/>`+T(X-110,y0+hb*sc+4,"centroid");s.svg.innerHTML=o;}));
/* 10.4 EGL/HGL */
N.sim("egl",el=>N.mkSim(el,{cap:"Main 3 km from tank (water level 60 m); ground profile with taps; f = 0.02",
 ctl:[{id:"Q",l:"Flow (L/s)",min:20,max:250,step:5,v:140},{id:"D",l:"Diameter (mm)",min:200,max:500,step:25,v:300}],
 read:[{id:"V",l:"Velocity"},{id:"hf",l:"Loss to the end"},{id:"dry",l:"Taps above the HGL"}]}).run((s,W,H)=>{
 const {Q,D}=s.V,q=Q/1000,d=D/1000,V=q/(Math.PI*d*d/4),L=3000,S=0.02*V*V/(2*g*d),hf=S*L;
 const ground=x=>x<1500?45-20*x/1500:25+30*(x-1500)/1500,taps=[300,900,1500,2100,2600,2950];
 const hgl=x=>60-S*x-V*V/(2*g),dry=taps.filter(x=>ground(x)>hgl(x)).length;
 s.out("Q",Q);s.out("D",D);s.set("V",f(V,2)+" m/s");s.set("hf",f(hf,1)+" m");s.set("dry",dry+" of "+taps.length);
 s.mood(dry?"hurt":"calm",dry?"Taps above the hydraulic grade line get no water: reduce demand, widen the main, or raise the tank.":"Every tap lies below the HGL.");
 const x0=40,x1=W-20,y0=16,y1=H-24,X=x=>x0+x/L*(x1-x0),Y=z=>y1-(z-15)/50*(y1-y0);
 let o=axes(x0,x1,y0,y1,"distance","level");let gp="";for(let x=0;x<=L;x+=50)gp+=(x?"L":"M")+X(x)+" "+Y(ground(x));o+=`<path d="${gp}" fill="none" stroke="var(--ink)" stroke-width="2"/>`;
 o+=`<line x1="${X(0)}" x2="${X(L)}" y1="${Y(60)}" y2="${Y(60-hf)}" stroke="var(--ink3)" stroke-dasharray="4 3"/>`+T(X(L)-40,Y(60-hf)-6,"EGL");
 o+=`<line x1="${X(0)}" x2="${X(L)}" y1="${Y(hgl(0))}" y2="${Y(hgl(L))}" stroke="var(--water)" stroke-width="2"/>`+T(X(L)-40,Y(hgl(L))+14,"HGL");
 taps.forEach(x=>{const ok=ground(x)<=hgl(x);o+=`<circle cx="${X(x)}" cy="${Y(ground(x))}" r="5" fill="${ok?"var(--water)":"var(--red)"}"/>`});
 o+=`<rect x="${X(0)-14}" y="${Y(60)}" width="14" height="${Y(45)-Y(60)}" fill="var(--water)" fill-opacity=".3" stroke="var(--ink)"/>`;s.svg.innerHTML=o;}));
/* 10.6 water hammer */
N.sim("hammer",el=>N.mkSim(el,{cap:"L = 2400 m, V = 1.5 m/s, c = 1200 m/s; gradual closure approx. Δp = ρLV/t (capped at ρcV)",
 ctl:[{id:"t",l:"Valve closure time (s)",min:0.5,max:60,step:.5,v:2}],
 read:[{id:"dp",l:"Pressure rise"},{id:"hd",l:"Head rise"},{id:"ty",l:"Closure"}]}).run((s,W,H)=>{
 const {t}=s.V,J=1000*1200*1.5,G=1000*2400*1.5/t,dp=Math.min(J,G),tc=4;
 s.out("t",f(t,1));s.set("dp",f(dp/1e6,2)+" MPa");s.set("hd",f(dp/(1000*g),1)+" m");s.set("ty",t<tc?"rapid (t < 2L/c = 4 s)":"slow");
 s.mood(dp/(1000*g)>60?"hurt":"calm",dp/(1000*g)>60?"The surge exceeds a typical 40–60 m main's rating.":"Surge kept within the pipe's rating.");
 const x0=50,x1=W-20,y0=16,y1=H-30,X=v=>x0+v/60*(x1-x0),Y=v=>y1-v/200*(y1-y0);
 let o=axes(x0,x1,y0,y1,"closure (s)","head rise (m)"),p="";for(let v=0.5;v<=60;v+=0.5)p+=(v>0.5?"L":"M")+X(v)+" "+Y(Math.min(J,1000*2400*1.5/v)/(1000*g));
 o+=`<path d="${p}" fill="none" stroke="var(--water)" stroke-width="2"/><line x1="${X(4)}" x2="${X(4)}" y1="${y0}" y2="${y1}" stroke="var(--ink3)" stroke-dasharray="3 3"/>`+T(X(4)+3,y0+12,"2L/c");
 o+=`<circle cx="${X(t)}" cy="${Y(dp/(1000*g))}" r="5" fill="var(--red)"/>`;for(let v=0;v<=60;v+=20)o+=T(X(v)-6,y1+16,v);s.svg.innerHTML=o;}));
/* 10.8 specific energy */
N.sim("spenergy",el=>N.mkSim(el,{cap:"Rectangular channel 4 m wide",
 ctl:[{id:"Q",l:"Discharge (m³/s)",min:1,max:20,step:.1,v:7.2},{id:"y",l:"Depth (m)",min:.2,max:3,step:.01,v:1.5}],
 read:[{id:"E",l:"Specific energy"},{id:"yc",l:"Critical depth y<sub>c</sub>"},{id:"Fr",l:"Froude number"},{id:"alt",l:"Alternate depth"}]}).run((s,W,H)=>{
 const {Q,y}=s.V,q=Q/4,E=y+q*q/(2*g*y*y),yc=Math.cbrt(q*q/g),Fr=q/y/Math.sqrt(g*y);
 let alt=null;const tgt=E;let lo,hi;if(y>yc){lo=0.01;hi=yc}else{lo=yc;hi=10}for(let i=0;i<80;i++){const m=(lo+hi)/2,e=m+q*q/(2*g*m*m);if(y>yc){if(e>tgt)lo=m;else hi=m}else{if(e>tgt)hi=m;else lo=m}}alt=(lo+hi)/2;
 s.out("Q",f(Q,1));s.out("y",f(y,2));s.set("E",f(E,3)+" m");s.set("yc",f(yc,3)+" m (E<sub>c</sub> "+f(1.5*yc,3)+")");s.set("Fr",f(Fr,3));s.set("alt",f(alt,3)+" m");
 s.mood(Fr>1?"tense":"calm",Fr>1?"Supercritical: fast and shallow; disturbances cannot travel upstream.":"Subcritical: deep and slow; controlled from downstream.");
 const x0=50,x1=W-20,y0=16,y1=H-30,Em=Math.max(4,1.6*E),X=e=>x0+e/Em*(x1-x0),Y=d=>y1-d/3.2*(y1-y0);
 let o=axes(x0,x1,y0,y1,"E (m)","y (m)"),p="",first=true;for(let d=0.12;d<=3.2;d+=0.01){const e=d+q*q/(2*g*d*d);if(e>Em)continue;p+=(first?"M":"L")+X(e).toFixed(1)+" "+Y(d).toFixed(1);first=false}
 o+=`<path d="${p}" fill="none" stroke="var(--water)" stroke-width="2"/><line x1="${X(0)}" x2="${X(3.2)}" y1="${Y(0)}" y2="${Y(3.2)}" stroke="var(--ink3)" stroke-dasharray="3 3"/>`;
 o+=`<circle cx="${X(1.5*yc)}" cy="${Y(yc)}" r="4" fill="var(--ink)"/>`+T(X(1.5*yc)+6,Y(yc)+4,"critical")+`<circle cx="${X(E)}" cy="${Y(y)}" r="6" fill="var(--red)"/><circle cx="${X(E)}" cy="${Y(alt)}" r="4" fill="none" stroke="var(--red)"/>`;
 s.svg.innerHTML=o;}));
/* 10.10 jump */
N.sim("jump",el=>N.mkSim(el,{cap:"Rectangular channel, horizontal apron; tailwater set separately",
 ctl:[{id:"q",l:"Discharge per metre q (m²/s)",min:1,max:15,step:.5,v:5},{id:"y1",l:"Incoming depth y<sub>1</sub> (m)",min:.2,max:1.5,step:.05,v:.5},{id:"tw",l:"Tailwater depth (m)",min:.5,max:6,step:.05,v:2.95}],
 read:[{id:"F",l:"Fr<sub>1</sub>"},{id:"y2",l:"Sequent depth y<sub>2</sub>"},{id:"EL",l:"Energy loss"},{id:"ty",l:"Type"}]}).run((s,W,H)=>{
 const {q,y1,tw}=s.V,F=q/y1/Math.sqrt(g*y1),y2=y1/2*(Math.sqrt(1+8*F*F)-1),EL=F>1?(y2-y1)**3/(4*y1*y2):0;
 const ty=F<=1?"no jump (subcritical)":F<1.7?"undular":F<2.5?"weak":F<4.5?"oscillating (avoid)":F<9?"steady":"strong";
 s.out("q",f(q,1));s.out("y1",f(y1,2));s.out("tw",f(tw,2));s.set("F",f(F,2));s.set("y2",f(y2,3)+" m");s.set("EL",f(EL,3)+" m ("+f(EL*g*q,0)+" kW/m)");s.set("ty",ty);
 const st=F<=1?"calm":tw<0.97*y2?"hurt":tw>1.1*y2?"tense":"calm";s.mood(st,F<=1?"No jump forms.":tw<0.97*y2?"Tailwater too low: the jump sweeps downstream off the apron.":tw>1.1*y2?"Tailwater high: the jump is drowned (submerged).":"The jump sits on the apron.");
 const x0=20,x1=W-20,yb=H-20,sc=(H-40)/6.5,xj=F>1?(tw<0.97*y2?W*0.75:tw>1.1*y2?W*0.3:W*0.5):W*0.5;
 let o=`<rect x="${x0}" y="${yb}" width="${x1-x0}" height="6" fill="var(--ink)" fill-opacity=".4"/><line x1="${W*0.35}" x2="${W*0.65}" y1="${yb+3}" y2="${yb+3}" stroke="var(--ink)" stroke-width="4"/>`+T(W*0.42,yb+18,"apron");
 o+=`<path d="M${x0} ${yb} L${x0} ${yb-y1*sc} L${xj-20} ${yb-y1*sc} Q ${xj} ${yb-y2*sc*1.1} ${xj+30} ${yb-tw*sc} L${x1} ${yb-tw*sc} L${x1} ${yb} Z" fill="var(--water)" fill-opacity=".3" stroke="var(--water)"/>`;
 o+=`<line x1="${x0}" x2="${x1}" y1="${yb-y2*sc}" y2="${yb-y2*sc}" stroke="var(--red)" stroke-dasharray="4 3"/>`+TR(x1-60,yb-y2*sc-4,"y₂ needed");s.svg.innerHTML=o;}));
/* 10.12 pump curve */
N.sim("pumpcurve",el=>N.mkSim(el,{cap:"Pump H = 40 − 2000Q²; system H = H<sub>s</sub> + kQ²",
 ctl:[{id:"Hs",l:"Static lift H<sub>s</sub> (m)",min:0,max:35,step:1,v:15},{id:"k",l:"Pipe resistance k",min:1000,max:20000,step:500,v:8000},{id:"n",l:"Pumps (1 single, 2 parallel, 3 series)",min:1,max:3,step:1,v:1}],
 read:[{id:"Q",l:"Operating Q"},{id:"H",l:"Operating H"}]}).run((s,W,H)=>{
 const {Hs,k,n}=s.V,pump=Q=>n===2?40-2000*(Q/2)**2:n===3?2*(40-2000*Q*Q):40-2000*Q*Q,sys=Q=>Hs+k*Q*Q;
 let lo=0,hi=0.3;for(let i=0;i<60;i++){const m=(lo+hi)/2;if(pump(m)>sys(m))lo=m;else hi=m}const Qo=(lo+hi)/2,ok=pump(0)>Hs;
 s.out("Hs",Hs);s.out("k",k);s.out("n",["","single","two in parallel","two in series"][n]);s.set("Q",ok?f(Qo*1000,1)+" L/s":"none");s.set("H",ok?f(sys(Qo),1)+" m":"shut-off head below lift");
 s.mood(ok?"calm":"hurt",ok?"The pump runs where its curve meets the system curve.":"The pump cannot even reach the static lift.");
 const x0=50,x1=W-20,y0=16,y1=H-30,X=Q=>x0+Q/0.2*(x1-x0),Y=h=>y1-h/90*(y1-y0);let o=axes(x0,x1,y0,y1,"Q (m³/s)","H (m)"),a="",b="";
 for(let Q=0;Q<=0.2;Q+=0.002){const hp=pump(Q);if(hp>=0)a+=(a?"L":"M")+X(Q)+" "+Y(hp);const hs=sys(Q);if(hs<=90)b+=(b?"L":"M")+X(Q)+" "+Y(hs)}
 o+=`<path d="${a}" fill="none" stroke="var(--water)" stroke-width="2"/><path d="${b}" fill="none" stroke="var(--ink)" stroke-width="2"/>`+(ok?`<circle cx="${X(Qo)}" cy="${Y(sys(Qo))}" r="6" fill="var(--red)"/>`:"");
 for(let Q=0;Q<=0.2;Q+=0.05)o+=T(X(Q)-10,y1+16,f(Q,2));s.svg.innerHTML=o;}));
})();
