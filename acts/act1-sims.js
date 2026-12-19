/* Act 1 interactive drawings. Drafting style: ink lines, vermilion for what matters. */
(()=>{
const N=NAGAR,f=N.fmt,R=Math.PI/180;
const defs=`<defs><marker id="ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 1L10 5L0 9z" fill="context-stroke"/></marker><pattern id="hp" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="7" stroke="var(--ink3)" stroke-width=".8"/></pattern></defs>`;
const T=(x,y,t,o="")=>`<text x="${x}" y="${y}" ${o} style="font-family:var(--mono);font-size:12px" fill="var(--ink2)">${t}</text>`;
const arrow=(x1,y1,x2,y2,c="var(--ink)",w=1.6,dash="")=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${w}" marker-end="url(#ah)" ${dash?`stroke-dasharray="${dash}"`:""}/>`;
const ground=(x,y,w)=>`<rect x="${x}" y="${y}" width="${w}" height="10" fill="url(#hp)"/><line x1="${x}" x2="${x+w}" y1="${y}" y2="${y}" stroke="var(--ink)" stroke-width="1.4"/>`;

/* Q1 resultant */
N.sim("resultant",el=>N.mkSim(el,{cap:"Two forces and their resultant by the parallelogram law",
 ctl:[{id:"P",l:"Wire A pull P",min:50,max:600,step:10,v:400},{id:"Q",l:"Wire B pull Q",min:50,max:600,step:10,v:300},{id:"t",l:"Angle between θ",min:0,max:180,step:1,v:60}],
 read:[{id:"R",l:"Resultant R"},{id:"a",l:"Angle from P, α"},{id:"lost",l:"Lost to disagreement"}]}).run((s,W,H)=>{
 const {P,Q,t}=s.V;s.out("P",P+" N");s.out("Q",Q+" N");s.out("t",t+"°");
 const th=t*R,Rr=Math.sqrt(P*P+Q*Q+2*P*Q*Math.cos(th)),al=Math.atan2(Q*Math.sin(th),P+Q*Math.cos(th));
 s.set("R",f(Rr)+" N");s.set("a",f(al/R)+"°");s.set("lost",f(P+Q-Rr,0)+" N");
 if(t<45)s.mood("calm","They mostly agree, so almost all of the effort reaches the cart.");else if(t<120)s.mood("tense","They're pulling apart: "+Math.round((P+Q-Rr)/(P+Q)*100)+"% of their effort is cancelled out.");else s.mood("hurt","They're fighting each other. The cart barely feels them.");
 const sc=Math.min(W*.42,H*.8)/600,ox=W*.18,oy=H*.78,px=ox+P*sc,py=oy,qx=ox+Q*sc*Math.cos(th),qy=oy-Q*sc*Math.sin(th),rx=ox+(P*sc+Q*sc*Math.cos(th)),ry=oy-Q*sc*Math.sin(th);
 let g=defs+`<rect x="${ox-30}" y="${oy-12}" width="30" height="24" fill="var(--paper)" stroke="var(--ink)"/>`+T(ox-34,oy+30,"cart");
 g+=`<path d="M${px} ${py} L${rx} ${ry} L${qx} ${qy}" fill="none" stroke="var(--ink3)" stroke-dasharray="4 4"/>`;
 g+=arrow(ox,oy,px,py)+arrow(ox,oy,qx,qy)+arrow(ox,oy,rx,ry,"var(--red)",2.4);
 g+=T(px-10,py+18,"P")+T(qx+6,qy-4,"Q")+`<text x="${rx+6}" y="${ry-6}" fill="var(--red)" style="font-family:var(--mono);font-size:12px">R = ${f(Rr,0)} N</text>`;
 const ar=40;g+=`<path d="M${ox+ar} ${oy} A${ar} ${ar} 0 0 0 ${ox+ar*Math.cos(th)} ${oy-ar*Math.sin(th)}" fill="none" stroke="var(--ink3)"/>`+T(ox+ar+4,oy-ar*.35,"θ");
 s.svg.innerHTML=g;}));

/* Q3 Lami */
N.sim("lami",el=>N.mkSim(el,{cap:"A weight hung from two ropes; tensions by Lami's theorem",
 ctl:[{id:"a",l:"Rope 1 angle to ceiling",min:5,max:85,step:1,v:30},{id:"b",l:"Rope 2 angle to ceiling",min:5,max:85,step:1,v:60},{id:"W",l:"Weight W",min:50,max:500,step:10,v:200}],
 read:[{id:"T1",l:"Tension T₁"},{id:"T2",l:"Tension T₂"},{id:"ratio",l:"Bigger tension ÷ W"}]}).run((s,W0,H)=>{
 const {a,b,W}=s.V;s.out("a",a+"°");s.out("b",b+"°");s.out("W",W+" N");
 const A=a*R,B=b*R,den=Math.sin(A+B),T1=W*Math.cos(B)/den,T2=W*Math.cos(A)/den,mx=Math.max(T1,T2)/W;
 s.set("T1",f(T1)+" N");s.set("T2",f(T2)+" N");s.set("ratio",f(mx,2)+" ×");
 if(mx<1)s.mood("calm","Both ropes are steep enough that neither carries more than the bell itself.");else if(mx<2)s.mood("tense","A rope is carrying more than the bell weighs. Flat ropes work hard.");else s.mood("hurt","A rope is carrying "+f(mx,1)+" times the bell's weight. It's quietly taking the strain for everyone.");
 const top=H*.12,W2=W0,kx=W2*.5;const L=Math.min(H*.5,W2*.35);
 const ky=top+Math.min(L*Math.sin(A),L*Math.sin(B))*.9+20;
 const x1=kx-(ky-top)/Math.tan(A),x2=kx+(ky-top)/Math.tan(B);
 let g=defs+`<rect x="${Math.min(x1,20)-10}" y="${top-10}" width="${Math.max(x2,W2-20)-Math.min(x1,20)+20}" height="10" fill="url(#hp)"/><line x1="${Math.min(x1,20)-10}" x2="${Math.max(x2,W2-20)+10}" y1="${top}" y2="${top}" stroke="var(--ink)" stroke-width="1.4"/>`;
 const c1=T1/W>1.5?"var(--red)":"var(--ink)",c2=T2/W>1.5?"var(--red)":"var(--ink)";
 g+=`<line x1="${kx}" y1="${ky}" x2="${x1}" y2="${top}" stroke="${c1}" stroke-width="${1+Math.min(4,T1/W*1.4)}"/><line x1="${kx}" y1="${ky}" x2="${x2}" y2="${top}" stroke="${c2}" stroke-width="${1+Math.min(4,T2/W*1.4)}"/>`;
 g+=`<circle cx="${kx}" cy="${ky}" r="4" fill="var(--ink)"/><line x1="${kx}" y1="${ky}" x2="${kx}" y2="${ky+40}" stroke="var(--ink)"/><path d="M${kx-16} ${ky+66} Q${kx-16} ${ky+40} ${kx} ${ky+40} Q${kx+16} ${ky+40} ${kx+16} ${ky+66} Z" fill="var(--paper)" stroke="var(--ink)"/>`;
 g+=T(kx-14,ky+84,"W")+T((kx+x1)/2-60,(ky+top)/2,"T₁ "+f(T1,0))+T((kx+x2)/2+10,(ky+top)/2,"T₂ "+f(T2,0));
 s.svg.innerHTML=g;}));

/* Q4 incline */
N.sim("incline",el=>N.mkSim(el,{cap:"A block on an inclined plane with friction",
 ctl:[{id:"al",l:"Tilt α",min:0,max:60,step:1,v:20},{id:"mu",l:"Friction μ",min:.05,max:1,step:.01,v:.3},{id:"W",l:"Weight W",min:100,max:2000,step:50,v:1000}],
 read:[{id:"phi",l:"Angle of friction φ"},{id:"need",l:"Friction needed, W sin α"},{id:"have",l:"Friction available, μW cos α"},{id:"up",l:"Push up the plane"}]}).run((s,W0,H)=>{
 const {al,mu,W}=s.V;s.out("al",al+"°");s.out("mu",f(mu,2));s.out("W",W+" N");
 const a=al*R,phi=Math.atan(mu)/R,need=W*Math.sin(a),have=mu*W*Math.cos(a),up=W*(Math.sin(a)+mu*Math.cos(a));
 s.set("phi",f(phi)+"°");s.set("need",f(need,0)+" N");s.set("have",f(have,0)+" N");s.set("up",f(up,0)+" N");
 const slip=need>have;
 if(!slip&&need<.6*have)s.mood("calm","At rest. Friction is giving only "+Math.round(need/have*100)+"% of what it could.");else if(!slip)s.mood("tense","Still holding, but friction is at "+Math.round(need/have*100)+"% of its limit.");else s.mood("hurt","Sliding. The tilt (α = "+al+"°) is steeper than φ = "+f(phi)+"°.");
 const x0=W0*.08,y0=H*.85,Lp=W0*.8,x1=x0+Lp*Math.cos(a),y1=y0-Lp*Math.sin(a);
 let g=defs+`<path d="M${x0} ${y0} L${x1} ${y1} L${x1} ${y0} Z" fill="url(#hp)" stroke="var(--ink)" stroke-width="1.2"/>`;
 const bx=x0+Lp*.5*Math.cos(a),by=y0-Lp*.5*Math.sin(a),bw=60,bh=40,ca=Math.cos(a),sa=Math.sin(a);
 const cx=bx-sa*bh/2,cy=by-ca*bh/2;
 g+=`<g transform="translate(${bx} ${by}) rotate(${-al})"><rect x="${-bw/2}" y="${-bh}" width="${bw}" height="${bh}" fill="var(--paper)" stroke="var(--ink)" stroke-width="1.4"/></g>`;
 g+=arrow(cx,cy,cx,cy+70)+T(cx+6,cy+70,"W");
 const fl=Math.min(80,need/W*90+10);g+=arrow(bx,by,bx+(slip?-1:1)*0+fl*ca*(slip?1:1),by-fl*sa,slip?"var(--red)":"var(--ink)",1.6);
 g+=T(bx+fl*ca+6,by-fl*sa-4,slip?"F = μN, not enough":"F");
 g+=`<path d="M${x0+50} ${y0} A50 50 0 0 0 ${x0+50*ca} ${y0-50*sa}" fill="none" stroke="var(--ink3)"/>`+T(x0+56,y0-8,"α");
 s.svg.innerHTML=g;}));

/* Q5 beam with moving point load */
N.sim("beam",el=>N.mkSim(el,{cap:"Simply supported beam with a point load; shear force and bending moment diagrams",
 ctl:[{id:"L",l:"Span L",min:2,max:10,step:.5,v:3},{id:"Wt",l:"Load W",min:.2,max:5,step:.1,v:.4},{id:"x",l:"Load position a / L",min:.05,max:.95,step:.01,v:.5}],
 read:[{id:"RA",l:"R<sub>A</sub> = Wb/L"},{id:"RB",l:"R<sub>B</sub> = Wa/L"},{id:"M",l:"M under load = Wab/L"}]}).run((s,W0,H)=>{
 const {L,Wt,x}=s.V,a=x*L,b=L-a,RA=Wt*b/L,RB=Wt*a/L,M=Wt*a*b/L,Mc=Wt*L/4;s.out("L",L+" m");s.out("Wt",f(Wt)+" kN");s.out("x",f(a,2)+" m");
 s.set("RA",f(RA,2)+" kN");s.set("RB",f(RB,2)+" kN");s.set("M",f(M,2)+" kN·m");
 const r=M/Mc;if(r<.7)s.mood("calm","Near a support the load goes almost straight into the wall: "+Math.round(r*100)+"% of the worst case.");else if(r<.95)s.mood("tense","Moving towards the middle, the plank feels "+Math.round(r*100)+"% of its worst bending.");else s.mood("hurt","Dead centre: the most bending the plank can feel, WL/4.");
 const x0=24,x1=W0-24,bl=x1-x0,by=H*.2,px=x0+bl*x;
 let g=defs+`<rect x="${x0}" y="${by-5}" width="${bl}" height="10" fill="var(--paper)" stroke="var(--ink)" stroke-width="1.2"/>`;
 g+=`<path d="M${x0} ${by+5} l-8 13 h16z" fill="var(--ink)"/><path d="M${x1} ${by+5} l-8 13 h16z" fill="var(--paper)" stroke="var(--ink)"/><line x1="${x1-10}" x2="${x1+10}" y1="${by+21}" y2="${by+21}" stroke="var(--ink)"/>`;
 g+=arrow(px,by-50,px,by-7,"var(--red)",2)+`<text x="${px+6}" y="${by-38}" fill="var(--red)" style="font-family:var(--mono);font-size:12px">W</text>`;
 const sy=H*.5,sh=H*.11,Vm=Math.max(RA,RB);
 g+=T(x0,sy-sh-8,"Shear force")+`<line x1="${x0}" x2="${x1}" y1="${sy}" y2="${sy}" stroke="var(--ink)"/>`;
 g+=`<path d="M${x0} ${sy} V${sy-RA/Vm*sh} H${px} V${sy+RB/Vm*sh} H${x1} V${sy}" fill="var(--ink)" fill-opacity=".07" stroke="var(--ink)" stroke-width="1.2"/>`;
 const my=H*.72,mh=H*.2;
 g+=T(x0,my-8,"Bending moment")+`<line x1="${x0}" x2="${x1}" y1="${my}" y2="${my}" stroke="var(--ink)"/>`;
 g+=`<path d="M${x0} ${my} L${x0+bl/2} ${my+mh}" stroke="var(--ink3)" stroke-dasharray="3 4"/><path d="M${x0+bl/2} ${my+mh} L${x1} ${my}" stroke="var(--ink3)" stroke-dasharray="3 4"/>`;
 g+=`<path d="M${x0} ${my} L${px} ${my+mh*r} L${x1} ${my}Z" fill="var(--red)" fill-opacity=".1" stroke="var(--red)" stroke-width="1.4"/>`+`<text x="${px}" y="${my+mh*r+16}" text-anchor="middle" fill="var(--red)" style="font-family:var(--mono);font-size:12px">${f(M,2)} kN·m</text>`;
 s.svg.innerHTML=g;}));

/* Q6 truss */
N.sim("truss",el=>N.mkSim(el,{cap:"Three-panel truss with member forces",
 ctl:[{id:"P1",l:"Load at L1, P₁",min:0,max:60,step:1,v:40},{id:"P2",l:"Load at L2, P₂",min:0,max:60,step:1,v:20}],
 read:[{id:"R0",l:"R<sub>L0</sub>"},{id:"top",l:"Top chord U1U2"},{id:"bot",l:"Bottom chord L1L2"},{id:"dg",l:"Diagonal U1L2"}]}).run((s,W0,H)=>{
 const {P1,P2}=s.V;s.out("P1",P1+" kN");s.out("P2",P2+" kN");
 const R0=(2*P1+P2)/3,R3=(P1+2*P2)/3,r2=Math.SQRT2;
 const F={"L0U1":-r2*R0,"L0L1":R0,"U1L1":P1,"L1L2":R0,"U1L2":r2*(R0-P1),"U1U2":-R3,"U2L2":R3,"U2L3":-r2*R3,"L2L3":R3};
 s.set("R0",f(R0,2)+" kN");s.set("top",f(Math.abs(F.U1U2),2)+(F.U1U2<-.01?" C":""));s.set("bot",f(F.L1L2,2)+" T");s.set("dg",Math.abs(F.U1L2)<.01?"0, resting":f(Math.abs(F.U1L2),2)+(F.U1L2<0?" C":" T"));
 if(Math.abs(F.U1L2)<.01)s.mood("calm","The loads are balanced, so the diagonal carries nothing. It stays in place, ready.");else s.mood("tense","Unequal loads: the diagonal is working ("+f(Math.abs(F.U1L2),1)+" kN) to carry the difference across.");
 const pad=40,u=Math.min((W0-2*pad)/9,(H-90)/3.6),ox=(W0-9*u)/2,oy=H*.78;
 const P={L0:[0,0],L1:[3,0],L2:[6,0],L3:[9,0],U1:[3,3],U2:[6,3]},X=p=>ox+P[p][0]*u,Y=p=>oy-P[p][1]*u;
 let g=defs;
 for(const k in F){const a=k.slice(0,2),b=k.slice(2),v=F[k],z=Math.abs(v)<.01;const c=z?"var(--ink3)":v<0?"var(--red)":"var(--ink)";
  g+=`<line x1="${X(a)}" y1="${Y(a)}" x2="${X(b)}" y2="${Y(b)}" stroke="${c}" stroke-width="${z?1:1.2+Math.min(3.5,Math.abs(v)/20)}" ${z?'stroke-dasharray="4 4"':""}/>`;
  const mx=(X(a)+X(b))/2,my=(Y(a)+Y(b))/2;g+=`<rect x="${mx-18}" y="${my-8}" width="36" height="16" fill="var(--paper)"/><text x="${mx}" y="${my+4}" text-anchor="middle" fill="${c}" style="font-family:var(--mono);font-size:12px">${z?"0":f(Math.abs(v),1)}</text>`;}
 for(const p in P)g+=`<circle cx="${X(p)}" cy="${Y(p)}" r="3.5" fill="var(--paper)" stroke="var(--ink)" stroke-width="1.4"/>`+T(X(p)+(p==="L0"?-26:p==="L3"?10:p[0]==="U"?-8:-6),Y(p)+(p[0]==="U"?-10:p==="L0"||p==="L3"?-6:22),p);
 g+=`<path d="M${X("L0")} ${oy+4} l-9 14 h18z" fill="var(--ink)"/><path d="M${X("L3")} ${oy+4} l-9 14 h18z" fill="var(--paper)" stroke="var(--ink)"/>`;
 [["L1",P1],["L2",P2]].forEach(([p,v])=>{if(v>0)g+=arrow(X(p)+14,oy+8,X(p)+14,oy+8+Math.min(40,10+v*.6),"var(--ink)",1.4)+T(X(p)+18,oy+40,v+" kN");});
 g+=T(ox,24,"Compression")+`<line x1="${ox+90}" x2="${ox+120}" y1="20" y2="20" stroke="var(--red)" stroke-width="2.5"/>`+T(ox+136,24,"Tension")+`<line x1="${ox+196}" x2="${ox+226}" y1="20" y2="20" stroke="var(--ink)" stroke-width="2.5"/>`;
 s.svg.innerHTML=g;}));

/* Q7–Q8 T-section */
N.sim("tsection",el=>N.mkSim(el,{cap:"T-section with its centroidal axis",
 ctl:[{id:"bf",l:"Flange width b<sub>f</sub>",min:10,max:80,step:1,v:40},{id:"tf",l:"Flange thickness t<sub>f</sub>",min:4,max:20,step:1,v:10},{id:"bw",l:"Web width b<sub>w</sub>",min:5,max:40,step:1,v:20},{id:"hw",l:"Web depth h<sub>w</sub>",min:10,max:80,step:1,v:40}],
 read:[{id:"y",l:"ȳ from bottom"},{id:"I",l:"I<sub>xx</sub>"},{id:"k",l:"Radius of gyration"},{id:"Z",l:"Z<sub>bottom</sub> / Z<sub>top</sub>"}]}).run((s,W0,H)=>{
 const {bf,tf,bw,hw}=s.V;["bf","tf","bw","hw"].forEach(k=>s.out(k,s.V[k]+" cm"));
 const Af=bf*tf,Aw=bw*hw,A=Af+Aw,yf=hw+tf/2,yw=hw/2,yb=(Af*yf+Aw*yw)/A,D=hw+tf;
 const I=bf*tf**3/12+Af*(yf-yb)**2+bw*hw**3/12+Aw*(yb-yw)**2;
 s.set("y",f(yb,2)+" cm");s.set("I",Math.round(I).toLocaleString("en-IN")+" cm⁴");s.set("k",f(Math.sqrt(I/A),2)+" cm");s.set("Z",Math.round(I/yb).toLocaleString("en-IN")+" / "+Math.round(I/(D-yb)).toLocaleString("en-IN")+" cm³");
 const share=(Af*(yf-yb)**2+Aw*(yb-yw)**2)/I;s.mood(share>.5?"calm":"tense",Math.round(share*100)+"% of I comes from the parts being away from the axis (the Ah² terms), not from their own shapes.");
 const sc=Math.min((W0-80)/80,(H-50)/100),cx=W0/2,base=H-24;
 let g=defs;const fx=cx-bf*sc/2,fy=base-D*sc,wx=cx-bw*sc/2,wy=base-hw*sc;
 g+=`<path d="M${fx} ${fy} H${fx+bf*sc} V${fy+tf*sc} H${wx+bw*sc} V${base} H${wx} V${fy+tf*sc} H${fx} Z" fill="url(#hp)" stroke="var(--ink)" stroke-width="1.4"/>`;
 const ny=base-yb*sc;g+=`<line x1="${fx-30}" x2="${fx+bf*sc+30}" y1="${ny}" y2="${ny}" stroke="var(--red)" stroke-width="1.2" stroke-dasharray="10 4 2 4"/><text x="${fx+bf*sc+34}" y="${ny+4}" fill="var(--red)" style="font-family:var(--mono);font-size:12px">x–x</text>`;
 g+=`<line x1="${cx}" x2="${cx}" y1="${fy-14}" y2="${base+10}" stroke="var(--ink3)" stroke-dasharray="10 4 2 4"/>`;
 const dx=wx+bw*sc+26;g+=`<path d="M${dx} ${base} V${ny} M${dx-4} ${base} H${dx+4} M${dx-4} ${ny} H${dx+4}" stroke="var(--ink3)"/>`+T(dx+6,(base+ny)/2+4,"ȳ = "+f(yb,1));
 s.svg.innerHTML=g;}));

/* Q9 SDOF */
N.sim("sdof",el=>N.mkSim(el,{cap:"Free vibration of a damped single-degree system and its resonance curve",
 ctl:[{id:"m",l:"Tank mass m",min:5,max:60,step:1,v:20},{id:"k",l:"Tower stiffness k",min:.5,max:10,step:.1,v:2},{id:"z",l:"Damping ξ",min:0,max:20,step:.5,v:5},{id:"r",l:"Shaking rhythm r = ω/ωn",min:0,max:3,step:.05,v:.5}],
 read:[{id:"T",l:"Natural period T"},{id:"f",l:"Frequency f<sub>n</sub>"},{id:"d",l:"Log decrement δ"},{id:"dmf",l:"Magnification at your rhythm"}]}).run((s,W0,H)=>{
 const {m,k,z,r}=s.V;s.out("m",m+" t");s.out("k",f(k)+" MN/m");s.out("z",z+" %");s.out("r",f(r,2));
 const wn=Math.sqrt(k*1e6/(m*1e3)),Tn=2*Math.PI/wn,xi=z/100,wd=wn*Math.sqrt(Math.max(1e-6,1-xi*xi)),dl=xi<1?2*Math.PI*xi/Math.sqrt(1-xi*xi):Infinity,dmf=1/Math.sqrt((1-r*r)**2+(2*xi*r)**2);
 s.set("T",f(Tn,3)+" s");s.set("f",f(wn/2/Math.PI,2)+" Hz");s.set("d",f(dl,3));s.set("dmf",isFinite(dmf)&&dmf<1e4?f(dmf,2)+" ×":"unbounded");
 if(dmf<0.8)s.mood("calm","Calm. The shaking is too fast for it to follow: it moves only "+Math.round(dmf*100)+"% as much as under a slow push.");else if(dmf<1.5)s.mood("calm","Calm. At this rhythm the tank moves about as much as a slow push would make it.");else if(dmf<5)s.mood("tense","Uneasy: the shaking is "+f(dmf,1)+" times bigger than a slow push would cause.");else s.mood("hurt","Close to its own heartbeat, it's losing itself: "+(isFinite(dmf)&&dmf<1e4?f(dmf,1)+" times":"without limit")+(xi>0?"":", with nothing to calm it."));
 const x0=30,x1=W0-16,top=H*.06,h1=H*.42,mid=top+h1/2,span=Math.max(3*Tn,1);
 let g=defs+T(x0,top+10,"Free sway after one push")+`<line x1="${x0}" x2="${x1}" y1="${mid}" y2="${mid}" stroke="var(--rule2)"/>`;
 let p="",env="",env2="";for(let i=0;i<=240;i++){const t=i/240*span,X=x0+(x1-x0)*i/240,e=Math.exp(-xi*wn*t);p+=(i?"L":"M")+X+" "+(mid-e*Math.cos(wd*t)*h1*.42);env+=(i?"L":"M")+X+" "+(mid-e*h1*.42);env2+=(i?"L":"M")+X+" "+(mid+e*h1*.42);}
 g+=`<path d="${env}M${env2.slice(1)}" fill="none" stroke="var(--ink3)" stroke-dasharray="3 4"/><path d="${p}" fill="none" stroke="var(--water)" stroke-width="1.6"/>`;
 g+=T(x1-120,top+h1-2,"3 periods = "+f(3*Tn,2)+" s");
 const b0=H*.96,bh=H*.36,cap=8;let q="";for(let i=0;i<=200;i++){const rr=i/200*3,d=Math.min(cap,1/Math.sqrt((1-rr*rr)**2+(2*xi*rr)**2));q+=(i?"L":"M")+(x0+(x1-x0)*rr/3)+" "+(b0-d/cap*bh);}
 g+=T(x0,b0-bh-6,"Magnification vs rhythm ω/ωn (capped at 8)")+`<line x1="${x0}" x2="${x1}" y1="${b0}" y2="${b0}" stroke="var(--ink)"/><line x1="${x0+(x1-x0)/3}" x2="${x0+(x1-x0)/3}" y1="${b0}" y2="${b0-bh}" stroke="var(--rule2)" stroke-dasharray="2 3"/>`+T(x0+(x1-x0)/3+4,b0-4,"1");
 g+=`<path d="${q}" fill="none" stroke="var(--ink)" stroke-width="1.4"/>`;
 const mxp=x0+(x1-x0)*r/3,myp=b0-Math.min(cap,dmf)/cap*bh;g+=`<circle cx="${mxp}" cy="${myp}" r="5" fill="var(--red)"/>`;
 s.svg.innerHTML=g;}));
})();
