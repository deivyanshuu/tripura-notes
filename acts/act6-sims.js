/* Act 6 interactive drawings, chapters 6.1–6.5. */
(()=>{
const N=NAGAR,f=N.fmt;
const T=(x,y,t,o="")=>`<text x="${x}" y="${y}" ${o} style="font-family:var(--mono);font-size:12px" fill="var(--ink2)">${t}</text>`;
const TR=(x,y,t,o="")=>`<text x="${x}" y="${y}" ${o} style="font-family:var(--mono);font-size:12px" fill="var(--red)">${t}</text>`;

/* 6.1 counting a plane rigid frame */
N.sim("dcount",el=>N.mkSim(el,{cap:"Static indeterminacy of a plane rigid frame from its counts",
 ctl:[{id:"m",l:"Members m",min:1,max:20,step:1,v:3},{id:"j",l:"Joints j (supports included)",min:2,max:16,step:1,v:4},{id:"r",l:"Support reactions r",min:2,max:12,step:1,v:6},{id:"rr",l:"Releases r<sub>r</sub>",min:0,max:6,step:1,v:0}],
 read:[{id:"ds",l:"D<sub>s</sub> = 3m + r − 3j − r<sub>r</sub>"},{id:"st",l:"Verdict"}]}).run((s,W,H)=>{
 const {m,j,r,rr}=s.V,ds=3*m+r-3*j-rr;["m","j","r","rr"].forEach(k=>s.out(k,s.V[k]));
 s.set("ds",ds);s.set("st",ds<0?"mechanism (unstable)":ds===0?"determinate":"indeterminate, degree "+ds);
 if(ds<0)s.mood("hurt","Fewer unknowns than equations: it moves. A footbridge in this state folds.");else if(ds===0)s.mood("tense","Exactly enough: every member is essential. Lose one and it becomes a mechanism.");else s.mood("calm",ds+" spare path"+(ds>1?"s":"")+" for the load: if one member fails, others can take its share.");
 const bars=[["3m",3*m,"var(--ink)"],["r",r,"var(--ink)"],["3j",3*j,"var(--water)"],["r_r",rr,"var(--water)"]];
 const x0=60,x1=W-20,mx=Math.max(3*m+r,3*j+rr,1),sc=(x1-x0)/mx,y=40;
 let g=T(x0,y-14,"unknowns")+`<rect x="${x0}" y="${y}" width="${3*m*sc}" height="18" fill="var(--ink)" fill-opacity=".25"/><rect x="${x0+3*m*sc}" y="${y}" width="${r*sc}" height="18" fill="var(--ink)" fill-opacity=".5"/>`+T(x0+4,y+13,"3m + r = "+(3*m+r));
 g+=T(x0,y+56,"equations")+`<rect x="${x0}" y="${y+70}" width="${3*j*sc}" height="18" fill="var(--water)" fill-opacity=".25"/><rect x="${x0+3*j*sc}" y="${y+70}" width="${rr*sc}" height="18" fill="var(--water)" fill-opacity=".5"/>`+T(x0+4,y+83,"3j + rr = "+(3*j+rr));
 g+=(ds>=0?T(x0,y+130,"spare unknowns: "+ds):TR(x0,y+130,"missing "+(-ds)+": a mechanism"));
 s.svg.innerHTML=g;}));

/* 6.2 three-hinged portal frame with UDL on the beam */
N.sim("hinge3",el=>N.mkSim(el,{cap:"Three-hinged portal frame under a UDL, with its thrust and bending moment (drawn on the tension side)",
 ctl:[{id:"L",l:"Span L (m)",min:3,max:12,step:.5,v:6},{id:"h",l:"Column height h (m)",min:1,max:8,step:.5,v:4},{id:"w",l:"UDL w (kN/m)",min:2,max:30,step:1,v:10}],
 read:[{id:"V",l:"V = wL/2"},{id:"H",l:"H = wL²/8h"},{id:"M",l:"Knee moment Hh"}]}).run((s,W,Hh)=>{
 const {L,h,w}=s.V,V=w*L/2,H=w*L*L/(8*h),Mk=H*h;s.out("L",L);s.out("h",h);s.out("w",w);
 s.set("V",f(V,2)+" kN");s.set("H",f(H,2)+" kN");s.set("M",f(Mk,2)+" kN·m");
 s.mood(H>V?"tense":"calm",H>V?"A low, wide frame: it pushes outward harder than it presses down. The footings must resist that thrust.":"The thrust is moderate; the knees carry wL²/8, the crown nothing.");
 const sc=Math.min((W-80)/L,(Hh-90)/h),x0=(W-L*sc)/2,yb=Hh-40,yt=yb-h*sc,xr=x0+L*sc,xc=(x0+xr)/2;
 let g=`<path d="M${x0} ${yb} V${yt} H${xr} V${yb}" fill="none" stroke="var(--ink)" stroke-width="2.5"/>`;
 [[x0,yb],[xr,yb],[xc,yt]].forEach(([x,y])=>g+=`<circle cx="${x}" cy="${y}" r="5" fill="var(--paper)" stroke="var(--ink)" stroke-width="1.6"/>`);
 for(let i=0;i<=10;i++){const x=x0+(xr-x0)*i/10;g+=`<line x1="${x}" x2="${x}" y1="${yt-22}" y2="${yt-6}" stroke="var(--ink3)"/>`}
 g+=`<line x1="${x0}" x2="${xr}" y1="${yt-22}" y2="${yt-22}" stroke="var(--ink3)"/>`;
 const ms=Math.min(40,sc*h*0.4)/Math.max(Mk,1e-9);let d=`M${x0} ${yt}`;for(let i=0;i<=40;i++){const x=L*i/40,M=V*x-w*x*x/2-H*h;d+=`L${x0+x*sc} ${yt+M*ms}`}
 g+=`<path d="${d}L${xr} ${yt}" fill="var(--red)" fill-opacity=".12" stroke="var(--red)"/>`;
 g+=`<path d="M${x0} ${yb} L${x0-Mk*ms} ${yt} L${x0} ${yt}" fill="var(--red)" fill-opacity=".12" stroke="var(--red)"/><path d="M${xr} ${yb} L${xr+Mk*ms} ${yt} L${xr} ${yt}" fill="var(--red)" fill-opacity=".12" stroke="var(--red)"/>`;
 g+=`<line x1="${x0-34}" x2="${x0-8}" y1="${yb}" y2="${yb}" stroke="var(--water)" stroke-width="2"/><path d="M${x0-8} ${yb} l-8 -4 v8z" fill="var(--water)"/>`+`<text x="${x0-36}" y="${yb-6}" text-anchor="end" style="font-family:var(--mono);font-size:12px" fill="var(--water)">H</text>`;
 g+=`<line x1="${xr+34}" x2="${xr+8}" y1="${yb}" y2="${yb}" stroke="var(--water)" stroke-width="2"/><path d="M${xr+8} ${yb} l8 -4 v8z" fill="var(--water)"/>`;
 g+=TR(Math.max(40,x0-Mk*ms-4),yt+14,f(Mk,1),'text-anchor="end"')+T(xc,yt-28,"crown hinge: M = 0",'text-anchor="middle"');
 s.svg.innerHTML=g;}));

/* 6.5 moment distribution, two spans: A fixed, B roller, C roller (pinned) */
N.sim("mdist",el=>{
 el.innerHTML=`<div class="fig" style="min-height:200px"><svg role="img" aria-label="Two-span beam and its bending moment diagram"></svg></div><div class="ctl">${[["L1","Span AB (m)",3,10,.5,6],["w","UDL on AB (kN/m)",0,40,1,20],["L2","Span BC (m)",2,8,.5,4],["P","Central load on BC (kN)",0,100,5,40]].map(([id,l,mn,mx,st,v])=>`<label><span>${l}</span><output data-o="${id}"></output><input type="range" data-i="${id}" min="${mn}" max="${mx}" step="${st}" value="${v}"></label>`).join("")}<div class="tbl" style="margin-top:8px"><table><thead><tr><th>Round</th><th class="r">M<sub>AB</sub></th><th class="r">M<sub>BA</sub></th><th class="r">M<sub>BC</sub></th></tr></thead><tbody data-t></tbody></table></div><p class="mood" aria-live="polite"></p></div>`;
 const svg=el.querySelector("svg"),V={};
 const go=()=>{el.querySelectorAll("[data-i]").forEach(i=>{V[i.dataset.i]=+i.value;el.querySelector(`[data-o="${i.dataset.i}"]`).textContent=i.value});
  const {L1,w,L2,P}=V,fab=-w*L1*L1/12,fba=w*L1*L1/12,fbc=-3*P*L2/16,k1=4/L1,k2=3/L2,d1=k1/(k1+k2),d2=k2/(k1+k2);
  const un=fba+fbc,dba=-un*d1,dbc=-un*d2,co=dba/2,MAB=fab+co,MBA=fba+dba,MBC=fbc+dbc;
  // exact check by slope deflection: θB from k: (4/L1 + 3/L2)θB = -(fba + fbc)
  const th=-(fba+fbc)/(4/L1+3/L2),eAB=fab+(2/L1)*th,eBA=fba+(4/L1)*th;
  const rows=[["FEM (C released)",fab,fba,fbc],["Balance B",0,dba,dbc],["Carry-over",co,0,0],["Final",MAB,MBA,MBC]];
  el.querySelector("[data-t]").innerHTML=rows.map(r=>`<tr${r[0]==="Final"?' style="font-weight:600"':""}><td>${r[0]}</td>${r.slice(1).map(v=>`<td class="r">${f(v,2)}</td>`).join("")}</tr>`).join("")+`<tr><td>Exact (slope deflection)</td><td class="r">${f(eAB,2)}</td><td class="r">${f(eBA,2)}</td><td class="r">${f(-eBA,2)}</td></tr>`;
  const m=el.querySelector(".mood");m.dataset.s=Math.abs(MBA)>5?"tense":"calm";m.textContent=`DF at B: ${f(d1,3)} to BA, ${f(d2,3)} to BC. Unbalanced ${f(un,2)} kN·m shared in one round; ${f(Math.abs(co),2)} carried to A.`;
  if(svg.clientWidth<40)return;const Wd=svg.clientWidth,Hd=svg.clientHeight||200,x0=20,x1=Wd-20,sc=(x1-x0)/(L1+L2),y=40,my=Hd*0.62;
  const RA=w*L1/2-(MAB+MBA)/L1,RBl=w*L1-RA,RBr=P/2-(MBC)/L2;
  const M=x=>{if(x<=L1)return -MAB*0+(RA*x-w*x*x/2+MAB);const u=x-L1;return (-MBA)+RBr*u-(u>L2/2?P*(u-L2/2):0)};
  let mm=1;for(let i=0;i<=200;i++)mm=Math.max(mm,Math.abs(M((L1+L2)*i/200)));const ms=(Hd*0.32)/mm;
  let g=`<rect x="${x0}" y="${y-4}" width="${x1-x0}" height="8" fill="var(--paper)" stroke="var(--ink)"/>`+`<rect x="${x0-8}" y="${y-18}" width="8" height="36" fill="url(#hatchp)" stroke="var(--ink)"/>`;
  [L1,L1+L2].forEach(xx=>g+=`<path d="M${x0+xx*sc} ${y+4} l-7 12 h14z" fill="var(--paper)" stroke="var(--ink)"/>`);
  let d=`M${x0} ${my}`;for(let i=0;i<=200;i++){const x=(L1+L2)*i/200;d+=`L${(x0+x*sc).toFixed(1)} ${(my-M(x)*ms).toFixed(1)}`}
  g+=`<line x1="${x0}" x2="${x1}" y1="${my}" y2="${my}" stroke="var(--ink)"/><path d="${d}L${x1} ${my}Z" fill="var(--red)" fill-opacity=".1" stroke="var(--red)" stroke-width="1.4"/>`+T(x0,my-mm*ms-6>12?my-mm*ms-6:14,"BMD (sagging up)");
  g+=TR(x0+L1*sc+6,my+MBA*ms+14,"M_B = "+f(-MBA,1));
  svg.innerHTML=g;};
 el.querySelectorAll("[data-i]").forEach(i=>i.addEventListener("input",go));new ResizeObserver(go).observe(svg);setTimeout(go,50);
});
})();
