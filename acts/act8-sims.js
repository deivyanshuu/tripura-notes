/* Act 8 interactive drawings. Formulas match qa/act8_checks.py */
(()=>{
const N=NAGAR,f=N.fmt;
const T=(x,y,t,o="")=>`<text x="${x}" y="${y}" ${o} style="font-family:var(--mono);font-size:12px" fill="var(--ink2)">${t}</text>`;
const TR=(x,y,t,o="")=>`<text x="${x}" y="${y}" ${o} style="font-family:var(--mono);font-size:12px" fill="var(--red)">${t}</text>`;
const Es=2e5;
/* IS 456 Fig. 23A design curve for HYSD steel */
const fsOf=(e,fy)=>{const fyd=fy/1.15,s=Math.sign(e),a=Math.abs(e);if(fy<=250)return s*Math.min(a*Es,fyd);
 const pts=[[.8,0],[.85,.0001],[.9,.0003],[.95,.0007],[.975,.001],[1,.002]].map(([r,ie])=>[r*fyd/Es+ie,r*fyd]);
 if(a<=pts[0][0])return s*a*Es;for(let i=1;i<pts.length;i++)if(a<=pts[i][0]){const[e1,s1]=pts[i-1],[e2,s2]=pts[i];return s*(s1+(s2-s1)*(a-e1)/(e2-e1))}return s*fyd};
/* 8.2 stress block */
N.sim("stressblock",el=>N.mkSim(el,{cap:"300 × 550 beam, d = 500 mm, M25, Fe500",
 ctl:[{id:"As",l:"Tension steel A<sub>st</sub> (mm²)",min:300,max:3000,step:5,v:1345}],
 read:[{id:"xu",l:"x<sub>u</sub> (x<sub>u,max</sub> = 228)"},{id:"es",l:"Steel strain"},{id:"Mu",l:"M<sub>u</sub>"},{id:"ty",l:"Section"}]}).run((s,W,H)=>{
 const As=s.V.As,b=300,d=500,D=550,fck=25,fy=500,xm=0.0035/(0.0055+0.87*fy/Es)*d;
 let xu=0.87*fy*As/(0.36*fck*b),over=false;
 if(xu>xm){over=true;let lo=0,hi=D;for(let i=0;i<60;i++){const x=(lo+hi)/2,es=0.0035*(d-x)/x,F=0.36*fck*b*x-As*fsOf(es,fy);if(F>0)hi=x;else lo=x}xu=(lo+hi)/2}
 const es=0.0035*(d-xu)/xu,fs=fsOf(es,fy),Mu=As*fs*(d-0.42*xu)/1e6;
 s.out("As",As);s.set("xu",f(xu,1)+" mm");s.set("es",f(es,5));s.set("Mu",f(Mu,1)+" kN·m");s.set("ty",over?"over-reinforced":xu>0.97*xm?"near balanced":"under-reinforced");
 if(over)s.mood("hurt","x<sub>u</sub> exceeds x<sub>u,max</sub>: the concrete would crush before the steel yields. IS 456 does not allow this; deepen the beam or add compression steel.".replace(/<\/?sub>/g,""));
 else if(As<255)s.mood("tense","Below the minimum steel 0.85bd/fy = 255 mm².");else s.mood("calm","The steel yields first: the beam will warn by cracking and sagging.");
 /* three pictures side by side at the same height: section, strain, stress; the two depths are labelled on the right */
 const y0=34,sc=(H-66)/D,L=(x,y,t,a="middle",c="var(--ink)",z=15,w=600)=>`<text x="${x}" y="${y}" text-anchor="${a}" style="font:${w} ${z}px var(--sans);fill:${c}">${t}</text>`;
 const X0=8,bw=W*.2,yn=y0+xu*sc,ym=y0+xm*sc,ys=y0+d*sc,ax=W*.46,cx=W*.66,cw=W*.12,R=W-6;
 let g=L(X0+bw/2,20,"section")+L(ax,20,"strain")+L(cx+cw/2,20,"stress");
 g+=`<rect x="${X0}" y="${y0}" width="${bw}" height="${D*sc}" fill="var(--tint)" stroke="var(--ink)" stroke-width="1.6"/><rect x="${X0}" y="${y0}" width="${bw}" height="${xu*sc}" fill="var(--mark-b)" stroke="var(--ink)"/>`;
 const nb=Math.max(2,Math.min(6,Math.round(As/314))),rb=Math.max(3.5,Math.min(8,Math.sqrt(As/nb/Math.PI)*.62));for(let i=0;i<nb;i++)g+=`<circle cx="${X0+bw*(i+.5)/nb}" cy="${ys}" r="${rb}" fill="var(--red)"/>`;
 const kc=W*.085/0.0035,sw=Math.min(es*kc*.9,W*.17);
 g+=`<path d="M${ax} ${yn}V${y0}H${ax+0.0035*kc}Z" fill="var(--mark-b)" stroke="var(--ink)" stroke-width="1.4"/><path d="M${ax} ${yn}V${ys}H${ax-sw}Z" fill="var(--mark)" stroke="var(--ink)" stroke-width="1.4"/>`+L(ax+0.0035*kc+4,y0+12,"0.0035","start","var(--ink)",13)+L(ax+6,ys+4,f(es,4),"start",over?"var(--red)":"var(--ink)",13);
 g+=`<path d="M${cx} ${y0}H${cx+cw}V${y0+xu*sc*3/7}Q${cx+cw} ${y0+xu*sc*.86} ${cx} ${yn}Z" fill="var(--mark-b)" stroke="var(--ink)" stroke-width="1.4"/><line x1="${cx}" x2="${cx}" y1="${y0}" y2="${ys}" stroke="var(--ink)"/><line x1="${cx}" x2="${cx+cw*fs/435}" y1="${ys}" y2="${ys}" stroke="var(--red)" stroke-width="6"/>`+L(cx,ys+22,f(fs,0)+" N/mm²","start","var(--red)",13);
 g+=`<line x1="${X0}" x2="${R}" y1="${ym}" y2="${ym}" stroke="var(--ink)" stroke-width="1.4" stroke-dasharray="2 4"/><line x1="${X0}" x2="${R}" y1="${yn}" y2="${yn}" stroke="var(--red)" stroke-width="2.2"/>`;
 const up=xu<=xm;g+=L(R,(up?yn-8:yn+20),"x_u = "+f(xu,0),"end","var(--red)",16,700)+L(R,(up?ym+20:ym-8),"x_u,max = 228","end","var(--ink)",14,600);
 s.svg.innerHTML=g;}));
/* 8.5 P-M interaction */
N.sim("pmcurve",el=>N.mkSim(el,{cap:"400 × 400 column, M25, Fe500, 8 bars of 20 mm in rows of 3, 2 and 3 (58 mm from the edge); strain compatibility with the IS 456 stress block",
 ctl:[{id:"P",l:"P<sub>u</sub> (kN)",min:0,max:3000,step:50,v:1200},{id:"M",l:"M<sub>u</sub> (kN·m)",min:0,max:350,step:5,v:100}],
 read:[{id:"cap",l:"Capacity M at this P"},{id:"Puz",l:"P<sub>uz</sub>"},{id:"bal",l:"Balanced point"}]}).run((s,W,H)=>{
 const b=400,D=400,fck=25,fy=500,A1=314.16,rows=[[58,3*A1],[200,2*A1],[342,3*A1]],As=8*A1,dl=342;
 const pt=xu=>{let C,yc;if(xu<=D){C=0.36*fck*b*xu;yc=0.42*xu}else{const k=xu/D,g=16/((7*k-3)**2);C=0.446*fck*b*D*(1-4*g/21);yc=(0.5-8*g/49)*D/(1-4*g/21)}
  const eps=y=>xu<=D?0.0035*(xu-y)/xu:0.002*(xu-y)/(xu-3*D/7);
  let P=C,M=C*(D/2-yc);for(const[y,Ar]of rows){const e=eps(y),fsv=fsOf(e,fy),fc=(e>0&&y<Math.min(xu,D))?(e>=0.002?0.446*fck:0.446*fck*(2*e/0.002-(e/0.002)**2)):0;const F=(fsv-fc)*Ar;P+=F;M+=F*(D/2-y)}return[P/1e3,M/1e6]};
 const curve=[];for(let i=1;i<=200;i++){curve.push(pt(D*0.05+i*D*4/200))}const Puz=(0.45*fck*(b*D-As)+0.75*fy*As)/1e3;curve.push([Puz,0]);
 const xb=0.0035/(0.0055+0.87*fy/Es)*dl,Pb=pt(xb);
 const {P,M}=s.V;let cap=0;for(let i=1;i<curve.length;i++){const[p1,m1]=curve[i-1],[p2,m2]=curve[i];if((p1-P)*(p2-P)<=0&&p1!==p2){cap=Math.max(cap,m1+(m2-m1)*(P-p1)/(p2-p1))}}
 s.out("P",P);s.out("M",M);s.set("cap",P>Puz?"none (P > P<sub>uz</sub>)":f(cap,0)+" kN·m");s.set("Puz",f(Puz,0)+" kN");s.set("bal","P "+f(Pb[0],0)+" kN, M "+f(Pb[1],0)+" kN·m");
 s.mood(M<=cap&&P<=Puz?"calm":"hurt",M<=cap&&P<=Puz?"Inside the curve: the column carries this combination.":"Outside the curve: the column fails under this combination.");
 const x0=50,x1=W-20,y0=16,y1=H-30,Pm=Math.max(Puz*1.05,3000),Mm=320,X=m=>x0+m/Mm*(x1-x0),Y=p=>y1-p/Pm*(y1-y0);
 let g=`<line x1="${x0}" x2="${x1}" y1="${y1}" y2="${y1}" stroke="var(--ink)"/><line x1="${x0}" x2="${x0}" y1="${y0}" y2="${y1}" stroke="var(--ink)"/>`+T(x1-70,y1+30,"M (kN·m)")+T(4,y0+10,"P");
 let p="M"+X(0)+" "+Y(0);curve.filter(c=>c[0]>=0).forEach(c=>{p+="L"+X(Math.max(c[1],0)).toFixed(1)+" "+Y(c[0]).toFixed(1)});p+="Z";g+=`<path d="${p}" fill="var(--water)" fill-opacity=".12" stroke="var(--water)" stroke-width="2"/>`;
 g+=`<circle cx="${X(Pb[1])}" cy="${Y(Pb[0])}" r="4" fill="var(--ink)"/>`+T(X(Pb[1])+6,Y(Pb[0]),"balanced");
 g+=`<circle cx="${X(M)}" cy="${Y(P)}" r="6" fill="var(--red)"/>`;for(let t=0;t<=300;t+=100)g+=T(X(t)-8,y1+16,t);
 s.svg.innerHTML=g;}));
/* 8.10 prestress */
N.sim("prestress",el=>N.mkSim(el,{cap:"300 × 600 girder, span 10 m, self-weight 4.5 kN/m; stresses at mid-span (compression positive)",
 ctl:[{id:"P",l:"Prestress P (kN)",min:200,max:1600,step:50,v:1000},{id:"e",l:"Eccentricity e (mm)",min:0,max:250,step:5,v:150},{id:"q",l:"Imposed load (kN/m)",min:0,max:25,step:.5,v:10},{id:"L",l:"Losses (%)",min:0,max:30,step:1,v:0}],
 read:[{id:"tt",l:"Transfer: top, bottom"},{id:"ss",l:"Service: top, bottom"},{id:"wb",l:"Balanced load 8Pe/L²"}]}).run((s,W,H)=>{
 const {P,e,q,L}=s.V,A=180000,Z=18e6,p1=P*1e3/A,p2=P*1e3*e/Z,ms=4.5*100/8*1e6/Z,mq=q*100/8*1e6/Z,eta=1-L/100;
 const tt=p1-p2+ms,tb=p1+p2-ms,st=eta*(p1-p2)+ms+mq,sb=eta*(p1+p2)-ms-mq;
 s.out("P",P);s.out("e",e);s.out("q",f(q,1));s.out("L",L);s.set("tt",f(tt,2)+", "+f(tb,2)+" MPa");s.set("ss",f(st,2)+", "+f(sb,2)+" MPa");s.set("wb",f(8*P*e/1000/100,1)+" kN/m");
 const minv=Math.min(tt,tb,st,sb);s.mood(minv<0?"hurt":minv<1?"tense":"calm",minv<0?"Tension appears: the section may crack.":minv<1?"Close to zero stress at one face.":"Compression throughout.");
 const draw=(cx,top,bot,lab)=>{const y0=30,y1=H-30,sc=8;let g=`<line x1="${cx}" x2="${cx}" y1="${y0}" y2="${y1}" stroke="var(--ink)"/>`+`<path d="M${cx} ${y0} L${cx+top*sc} ${y0} L${cx+bot*sc} ${y1} L${cx} ${y1} Z" fill="${Math.min(top,bot)<0?"var(--red)":"var(--water)"}" fill-opacity=".25" stroke="var(--ink)"/>`;
  return g+T(cx-20,y0-10,lab)+T(cx+top*sc+4,y0+12,f(top,2))+T(cx+bot*sc+4,y1-2,f(bot,2))};
 s.svg.innerHTML=draw(W*0.18,tt,tb,"transfer")+draw(W*0.6,st,sb,"service");}));
/* 8.11 storey forces */
N.sim("storey",el=>N.mkSim(el,{cap:"Regular RC moment frame, storey height 3.3 m, floors 3000 kN, roof 2500 kN; T_a = 0.075h^0.75",
 ctl:[{id:"n",l:"Storeys",min:1,max:10,step:1,v:4},{id:"z",l:"Zone (2–5)",min:2,max:5,step:1,v:3},{id:"I",l:"Importance I",min:1,max:1.5,step:.1,v:1.5},{id:"R",l:"R",min:3,max:5,step:1,v:5},{id:"soil",l:"Soil type (1 rock, 2 medium, 3 soft)",min:1,max:3,step:1,v:2}],
 read:[{id:"T",l:"T<sub>a</sub>"},{id:"Sa",l:"S<sub>a</sub>/g"},{id:"Ah",l:"A<sub>h</sub>"},{id:"VB",l:"V<sub>B</sub>"}]}).run((s,W,H)=>{
 const {n,z,I,R,soil}=s.V,Z=[0,0,.10,.16,.24,.36][z],h=3.3*n,Ta=0.075*h**0.75,[tp,c]=[[0.40,1.00],[0.55,1.36],[0.67,1.67]][soil-1],Sa=Ta<=tp?2.5:Ta<=4?c/Ta:c/4;
 const Ah=Z/2*I/R*Sa,Ws=[...Array(n)].map((_,i)=>i===n-1?2500:3000),Wt=Ws.reduce((a,b)=>a+b,0),rho=[0,0,.007,.011,.016,.024][z],VB=Math.max(Ah*Wt,rho*Wt);
 const den=Ws.reduce((a,w,i)=>a+w*(3.3*(i+1))**2,0),Q=Ws.map((w,i)=>VB*w*(3.3*(i+1))**2/den);
 s.out("n",n);s.out("z",z);s.out("I",f(I,1));s.out("R",R);s.out("soil",soil);s.set("T",f(Ta,3)+" s");s.set("Sa",f(Sa,2));s.set("Ah",f(Ah,4));s.set("VB",f(VB,0)+" kN ("+f(VB/Wt*100,2)+" % W)");
 s.mood(R<5?"tense":"calm",R<5?"Ordinary frame: higher design force, but less ductility.":"Special moment frame: lower force, only honest if IS 13920 detailing is built.");
 const x0=W*0.3,y1=H-20,sh=(H-40)/Math.max(n,4),Qm=Math.max(...Q);
 let g=`<line x1="${x0-40}" x2="${x0+60}" y1="${y1}" y2="${y1}" stroke="var(--ink)"/>`;
 for(let i=0;i<n;i++){const y=y1-(i+1)*sh;g+=`<line x1="${x0}" x2="${x0}" y1="${y+sh}" y2="${y}" stroke="var(--ink)"/><line x1="${x0+40}" x2="${x0+40}" y1="${y+sh}" y2="${y}" stroke="var(--ink)"/><line x1="${x0}" x2="${x0+40}" y1="${y}" y2="${y}" stroke="var(--ink)" stroke-width="2"/>`;
  const L=Q[i]/Qm*(W*0.45);g+=`<line x1="${x0+44}" x2="${x0+44+L}" y1="${y}" y2="${y}" stroke="var(--red)" stroke-width="3"/>`+TR(x0+50+L,y+4,f(Q[i],1)+" kN")}
 s.svg.innerHTML=g;}));
})();
