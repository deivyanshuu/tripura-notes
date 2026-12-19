/* Act 6 interactive drawings, chapters 6.7 and 6.9. */
(()=>{
const N=NAGAR,f=N.fmt;
const T=(x,y,t,o="")=>`<text x="${x}" y="${y}" ${o} style="font-family:var(--mono);font-size:12px" fill="var(--ink2)">${t}</text>`;
const TR=(x,y,t,o="")=>`<text x="${x}" y="${y}" ${o} style="font-family:var(--mono);font-size:12px" fill="var(--red)">${t}</text>`;
/* 6.7 two-axle lorry on a 10 m span; ILD for moment at section a */
N.sim("ild",el=>N.mkSim(el,{cap:"Influence line for moment at a section, with a two-axle lorry",
 ctl:[{id:"x",l:"Front axle position (m from A)",min:0,max:12,step:.05,v:5},{id:"a",l:"Section C (m from A)",min:1,max:9,step:.5,v:5}],
 read:[{id:"mc",l:"Moment at C"},{id:"ma",l:"Absolute maximum (any section)"}]}).run((s,W,H)=>{
 const L=10,P1=100,P2=60,sp=2,{x,a}=s.V;s.out("x",f(x,2));s.out("a",f(a,1));
 const ord=u=>u<0||u>L?0:(u<=a?u*(L-a)/L:a*(L-u)/L),mc=P1*ord(x)+P2*ord(x-sp);
 s.set("mc",f(mc,1)+" kN·m");s.set("ma","342.25 kN·m (100 kN axle at 4.625 m)");
 const best=Math.max(...[...Array(201)].map((_,i)=>{const xx=i*(L+sp)/200;return P1*ord(xx)+P2*ord(xx-sp)}));
 s.mood(mc>=best-0.5?"hurt":"tense",mc>=best-0.5?"This is the worst position for section C: the heavy axle stands on the peak of the influence line.":"Move the lorry: the moment at C is each axle times the height of the red line beneath it.");
 const x0=30,x1=W-20,sc=(x1-x0)/L,by=H*.36,iy=H*.84,ih=H*.32/2.5;
 let g=`<rect x="${x0}" y="${by}" width="${x1-x0}" height="8" fill="var(--paper)" stroke="var(--ink)"/><path d="M${x0} ${by+8} l-7 12 h14z" fill="var(--ink)"/><path d="M${x1} ${by+8} l-7 12 h14z" fill="var(--paper)" stroke="var(--ink)"/>`;
 [[x,P1],[x-sp,P2]].forEach(([u,P])=>{if(u<0||u>L)return;const px=x0+u*sc;g+=`<line x1="${px}" x2="${px}" y1="${by-44}" y2="${by-4}" stroke="var(--red)" stroke-width="${P>80?3:2}"/><path d="M${px} ${by-2} l-5 -9 h10z" fill="var(--red)"/>`+TR(px-10,by-48,P)});
 const lx0=x0+Math.max(0,x-sp)*sc,lx1=x0+Math.min(L,x)*sc;if(x>=0&&x-sp<=L)g+=`<rect x="${Math.min(lx0,lx1)-16}" y="${by-34}" width="${Math.abs(lx1-lx0)+32}" height="16" fill="var(--ink)" fill-opacity=".08" stroke="var(--ink3)"/>`;
 g+=`<line x1="${x0+a*sc}" x2="${x0+a*sc}" y1="${by+10}" y2="${iy}" stroke="var(--ink3)" stroke-dasharray="3 3"/>`+T(x0+a*sc+4,by+26,"C");
 g+=`<line x1="${x0}" x2="${x1}" y1="${iy}" y2="${iy}" stroke="var(--ink)"/><path d="M${x0} ${iy} L${x0+a*sc} ${iy-ord(a)*ih} L${x1} ${iy}" fill="var(--red)" fill-opacity=".08" stroke="var(--red)" stroke-width="1.5"/>`+T(x0,iy-ord(a)*ih-6,"ILD for M at C (peak "+f(ord(a),2)+")");
 s.svg.innerHTML=g;}));
/* 6.9 two-storey shear building modes */
N.sim("twostorey",el=>{const s=N.mkSim(el,{cap:"Two-storey shear building with equal floors, swaying in one of its two modes",
 ctl:[{id:"m",l:"Floor mass m (t)",min:5,max:60,step:1,v:20},{id:"k",l:"Storey stiffness k (MN/m)",min:1,max:30,step:.5,v:8},{id:"mode",l:"Mode (1 or 2)",min:1,max:2,step:1,v:1}],
 read:[{id:"t1",l:"T₁"},{id:"t2",l:"T₂"},{id:"sh",l:"Mode shape (floor 1 : floor 2)"}]});let t0=performance.now(),raf;
 s.run((a,W,H)=>{const {m,k,mode}=a.V,w0=Math.sqrt(k*1e6/(m*1e3)),w1=0.618034*w0,w2=1.618034*w0,phi=mode===1?[1,1.618]:[1,-0.618];
  a.out("m",m);a.out("k",k);a.out("mode",mode);a.set("t1",f(2*Math.PI/w1,3)+" s");a.set("t2",f(2*Math.PI/w2,3)+" s");a.set("sh","1 : "+phi[1]);
  a.mood(mode===1?"calm":"tense",mode===1?"Mode 1: both floors sway the same way, the top one more. Most of an earthquake's effect on a low building is here.":"Mode 2: the floors sway against each other, faster. Smaller, but it bends the upper columns hard.");
  cancelAnimationFrame(raf);const draw=()=>{const tt=(performance.now()-t0)/1000,amp=Math.min(W,H)*0.08*Math.sin(2*Math.PI*0.6*tt),cx=W/2,gy=H-30,hs=(H-70)/2,bw=Math.min(160,W*.4);
   const u1=amp*phi[0]/1.618,u2=amp*phi[1]/1.618;
   let g=`<line x1="${cx-bw}" x2="${cx+bw}" y1="${gy}" y2="${gy}" stroke="var(--ink)" stroke-width="2"/><rect x="${cx-bw}" y="${gy}" width="${2*bw}" height="10" fill="url(#hatchp)"/>`;
   const f1=gy-hs,f2=gy-2*hs;
   g+=`<path d="M${cx-bw/2} ${gy} C${cx-bw/2} ${gy-hs/2} ${cx-bw/2+u1} ${f1+hs/2} ${cx-bw/2+u1} ${f1} M${cx+bw/2} ${gy} C${cx+bw/2} ${gy-hs/2} ${cx+bw/2+u1} ${f1+hs/2} ${cx+bw/2+u1} ${f1}" fill="none" stroke="var(--ink)" stroke-width="2"/>`;
   g+=`<path d="M${cx-bw/2+u1} ${f1} C${cx-bw/2+u1} ${f1-hs/2} ${cx-bw/2+u2} ${f2+hs/2} ${cx-bw/2+u2} ${f2} M${cx+bw/2+u1} ${f1} C${cx+bw/2+u1} ${f1-hs/2} ${cx+bw/2+u2} ${f2+hs/2} ${cx+bw/2+u2} ${f2}" fill="none" stroke="var(--ink)" stroke-width="2"/>`;
   g+=`<rect x="${cx-bw/2-10+u1}" y="${f1-6}" width="${bw+20}" height="12" fill="var(--red)" fill-opacity=".25" stroke="var(--red)"/><rect x="${cx-bw/2-10+u2}" y="${f2-6}" width="${bw+20}" height="12" fill="var(--red)" fill-opacity=".25" stroke="var(--red)"/>`;
   g+=T(cx+bw/2+20,f1+4,"floor 1")+T(cx+bw/2+20,f2+4,"floor 2");a.svg.innerHTML=g;
   if(!matchMedia("(prefers-reduced-motion: reduce)").matches&&document.body.contains(a.svg))raf=requestAnimationFrame(draw)};draw();});
});
})();
