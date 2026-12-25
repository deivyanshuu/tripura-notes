/* 11.5 Recuperation test of an open well. s = drawdown in m, t in hours.
   A ds/dt = Qp − K s. Test: 60 m³/h until s = 2.5 m, then the pump stops and s = 2.5 e^(−Ct), C = K/A. */
(()=>{
const N=NAGAR,A=Math.PI*4,S1=2.5,QT=60,DEEP=4,SOIL=[["This well, tested",.955],["Coarse sand",1],["Fine sand",.5],["Clay",.25]];
const f=(v,d)=>v.toFixed(d).replace("-","−");
N.recup={A,level:(C,Q,s0,t)=>Q/(C*A)+(s0-Q/(C*A))*Math.exp(-C*t),down:C=>-Math.log(1-S1*C*A/QT)/C};
N.sim("recup",el=>{
 let mode=0,C=.955,Q=36,t=0,on=false,last=0,drops=0;
 el.innerHTML=`<div class="rcbar" role="group" aria-label="What to show"><button type="button" class="btn" data-m="0">The test</button><button type="button" class="btn" data-m="1">Daily use</button><label data-w="soil">Soil <select aria-label="Soil around the well">${SOIL.map((s,i)=>`<option value="${i}">${s[0]} (K/A = ${s[1]})</option>`).join("")}</select></label></div>
 <div class="rcfigs"><svg viewBox="0 0 340 320" role="img" aria-label="Section through the open well"></svg><svg viewBox="0 0 340 320" role="img" aria-label="Drawdown against time"></svg></div>
 <div class="rcbar"><button type="button" class="btn" data-play></button><label class="grow">Time <input type="range" data-t min="0" max="1000" step="1" aria-label="Time"></label><label class="grow" data-w="q" hidden><span>Pump: <b data-q></b></span><input type="range" data-qi min="10" max="60" step="1" value="36" aria-label="Pumping rate in cubic metres per hour"></label></div>
 <div class="rcread"><div><small data-l></small><b data-r="t"></b></div><div><small>Drawdown s</small><b data-r="s"></b></div><div><small>Flows in from the ground</small><b data-r="i"></b></div><div><small>Pumped out</small><b data-r="o"></b></div></div><p class="mood" aria-live="polite"></p>`;
 const $=q=>el.querySelector(q),[W,G]=el.querySelectorAll("svg"),L=N.recup.level,T0=()=>N.recup.down(C);
 const lo=()=>mode?0:-T0(),hi=()=>mode?5:4;
 const at=h=>mode?Math.min(DEEP,L(C,Q,0,h)):h<0?L(C,QT,0,h+T0()):L(C,0,S1,h);
 const set=(e,v)=>{if(e.textContent!==v)e.textContent=v};
 const tx=(x,y,s,a="start",c="var(--ink)",b=0)=>`<text x="${x}" y="${y}" text-anchor="${a}" style="fill:${c}${b?";font-weight:600":""}">${s}</text>`;
 const draw=()=>{
  const s=at(t),dry=mode&&s>=DEEP-1e-6,pump=(mode?t>0||on:t<0)&&!dry,inn=C*A*s,out=pump?(mode?Q:QT):0;
  const M=40,y0=95,y=y0+s*M,yb=y0+DEEP*M,xl=90,xr=250,w=Math.min(9,1.2+inn/7);
  const cone=`M0 ${y0+4}C45 ${y0+4+s*4} 72 ${y0+4+s*12} ${xl} ${y0+4+s*30}V${yb}H${xr}V${y0+4+s*30}C268 ${y0+4+s*12} 295 ${y0+4+s*4} 340 ${y0+4}V320H0Z`;
  let o=`<path d="M0 48H${xl}V${yb}H${xr}V48H340V320H0Z" fill="var(--tint)"/><path d="${cone}" fill="var(--water-t)"/><path d="M0 48H${xl}M${xr} 48H340" stroke="var(--ink2)" stroke-width="2"/>`;
  o+=`<rect x="${xl}" y="48" width="160" height="${yb-48}" fill="var(--paper)"/>`+(yb-y>.5?`<rect x="${xl}" y="${y}" width="160" height="${yb-y}" fill="var(--water)" opacity=".55"/><path d="M${xl} ${y}H${xr}" stroke="var(--water)" stroke-width="2.5"/>`:"");
  o+=`<path d="M${xl} 34V${yb}M${xr} 34V${yb}" stroke="var(--ink)" stroke-width="5" stroke-dasharray="16 4"/>`;
  /* water coming in through the sides and the bottom; the arrows are thicker when more flows */
  if(inn>.4){const p=(drops*22)%22;[[62,238,1,0],[278,238,-1,0],[135,290,0,-1],[205,290,0,-1]].forEach(([x,yy,dx,dy])=>{o+=`<path d="M${x-dx*24} ${yy-dy*24+(dy?0:0)}l${dx*36} ${dy*36}" stroke="var(--water)" stroke-width="${w.toFixed(1)}" stroke-dasharray="12 10" stroke-dashoffset="${(-p).toFixed(1)}"/><path d="M${x+dx*24} ${yy+dy*24}l${-dx*13-dy*8} ${-dy*13-dx*8}l${dy*16} ${dx*16}z" fill="var(--water)"/>`})}
  o+=`<path d="M0 ${y0}H340" stroke="var(--ink3)" stroke-width="1.3" stroke-dasharray="6 5"/>`+tx(4,y0-8,"normal");
  /* pump */
  o+=`<path d="M205 ${yb-14}V22H262" fill="none" stroke="var(--ink2)" stroke-width="7"/><rect x="190" y="8" width="30" height="24" fill="${pump?"var(--red)":"var(--ink3)"}"/>`+tx(182,25,dry?"pump runs dry":pump?"pump on":"pump off","end",pump||dry?"var(--red)":"var(--ink2)",1);
  if(pump)o+=`<path d="M262 22q14 0 16 20" fill="none" stroke="var(--water)" stroke-width="5" stroke-dasharray="7 4" stroke-dashoffset="${(-(drops*30)%11).toFixed(1)}"/>`+tx(286,28,`${out} m³/h`,"start","var(--water)",1).replace('x="286"','x="336"').replace('"start"','"end"').replace('y="28"','y="16"');
  if(s>.12){o+=`<path d="M112 ${y0}V${y}M106 ${y0}h12M106 ${y}h12" stroke="var(--red)" stroke-width="2"/>`;const m=s<.6?y0-8:Math.max((y0+y)/2+5,y0+17);o+=tx(121,m,`s = ${f(s,2)} m`,"start","var(--red)",1)}
  o+=`<path d="M${xl} ${yb+44}H${xr}M${xl} ${yb+38}v12M${xr} ${yb+38}v12" stroke="var(--ink3)" stroke-width="1.3"/>`+`<rect x="150" y="${yb+35}" width="40" height="18" fill="var(--water-t)"/>`+tx(170,yb+49,"4 m","middle");
  W.innerHTML=o;
  /* graph: drawdown downwards, as in the well */
  const a=lo(),b=hi(),gx=h=>48+(h-a)/(b-a)*278,gy=d=>44+d*56,P=[];for(let i=0;i<=160;i++){const h=a+(b-a)*i/160;P.push([h,at(h)])}
  if(!mode)P.push([0,S1]);P.sort((p,q)=>p[0]-q[0]);
  const path=q=>"M"+q.map(p=>gx(p[0]).toFixed(1)+" "+gy(p[1]).toFixed(1)).join("L"),done=[...P.filter(p=>p[0]<t),[t,s]];
  let g="";for(let d=0;d<=4;d++)g+=`<path d="M48 ${gy(d)}H326" stroke="var(--rule)" stroke-width="1"/>`+tx(40,gy(d)+5,d,"end","var(--ink2)");
  for(let h=0;h<=b;h++)g+=`<path d="M${gx(h)} ${gy(4)}v6" stroke="var(--ink2)"/>`+tx(gx(h),gy(4)+22,h,"middle","var(--ink2)");
  g+=tx(48,24,"drawdown s (m)","start","var(--ink2)")+tx(326,gy(4)+44,mode?"hours of pumping":"hours after the pump stops","end","var(--ink2)");
  g+=`<path d="M48 ${gy(0)}V${gy(4)}H326" fill="none" stroke="var(--ink)" stroke-width="1.5"/><path d="${path(P)}" fill="none" stroke="var(--ink3)" stroke-width="1.5" stroke-dasharray="4 4"/><path d="${path(done)}" fill="none" stroke="var(--water)" stroke-width="3.5"/>`;
  if(mode){const e=Q/(C*A);g+=`<path d="M48 ${gy(4)}H326" stroke="var(--red)" stroke-width="2.5"/>`+(e>=DEEP?tx(320,gy(4)-8,"bottom of the well","end","var(--red)"):tx(54,gy(4)-8,"bottom of the well","start","var(--red)"));if(e<3.6)g+=`<path d="M48 ${gy(e)}H326" stroke="var(--ok)" stroke-width="1.5" stroke-dasharray="7 4"/>`+tx(320,gy(e)+18,`settles at ${f(e,1)} m`,"end","var(--ok)",1)}
  else{const s2=at(4/3);g+=`<path d="M${gx(0)} ${gy(0)}V${gy(4)}" stroke="var(--ink3)" stroke-dasharray="3 4"/>`;
   if(t>=0)g+=`<circle cx="${gx(0)}" cy="${gy(S1)}" r="5" fill="var(--red)"/>`+tx(gx(0)+4,gy(S1)+22,"s₁ = 2.50","start","var(--red)",1);
   if(t>=4/3-1e-6)g+=`<path d="M${gx(4/3)} ${gy(s2)}V${gy(4)}" stroke="var(--red)" stroke-dasharray="3 4"/><circle cx="${gx(4/3)}" cy="${gy(s2)}" r="5" fill="var(--red)"/>`+tx(gx(4/3)+9,gy(s2)+20,`s₂ = ${f(s2,2)}`,"start","var(--red)",1)+tx(gx(4/3)+6,gy(4)-8,"80 min","start","var(--ink2)")}
  g+=`<circle cx="${gx(t)}" cy="${gy(s)}" r="6" fill="var(--water)" stroke="var(--paper)" stroke-width="2"/>`;G.innerHTML=g;
  const mi=Math.round(Math.abs(t)*60);
  set($("[data-l]"),mode?"Pumping for":t<0?"Pump stops in":"Since the pump stopped");set($('[data-r="t"]'),mi+" min");set($('[data-r="s"]'),f(s,2)+" m");set($('[data-r="i"]'),f(inn,1)+" m³/h");set($('[data-r="o"]'),dry?`${f(inn,0)} m³/h at most`:out+" m³/h");set($("[data-q]"),Q+" m³/h");
  set($("[data-play]"),on?"Pause":t>=b?"Play again":"Play");$("[data-t]").value=Math.round((t-a)/(b-a)*1000);
  $('[data-w="q"]').hidden=!mode;el.querySelectorAll("[data-m]").forEach(x=>x.setAttribute("aria-pressed",+x.dataset.m===mode));
  const e=Q/(C*A);set($(".mood"),mode?(dry?`The well is empty. Even now only ${f(inn,0)} m³ an hour flow in, but the pump wants ${Q}. So it sucks air.`:e>=DEEP?`More goes out than comes in, and the level keeps falling. It would settle only at ${f(e,1)} m, but the well has just 4 m of water.`:`The level falls until as much flows in as the pump takes out. That happens at a drawdown of ${Q}/${f(C*A,1)} = ${f(e,1)} m.`)
   :t<0?"First the pump takes out 60 m³ an hour, more than flows in. So the level falls.":t<4/3-1e-6?"The pump is off. The water comes back fast at first, because the drawdown is large.":`After 80 minutes, s₂ = ${f(at(4/3),2)} m is left. K/A = ln(2.50/${f(at(4/3),2)})/1.333 = ${f(C,3).replace(/0+$/,"").replace(/\.$/,"")} per hour. ${C<.6?"This soil lets less water through, so the well fills more slowly.":"The last part of the way takes the longest."}`);
  $(".mood").dataset.s=dry?"hurt":mode&&e>=DEEP?"tense":"";
 };
 const step=now=>{if(!on||!el.isConnected)return;const d=Math.min(.1,(now-last)/1000);last=now;drops+=d*2;t+=d*(hi()-lo())/14;if(t>=hi()){t=hi();on=false}draw();if(on)requestAnimationFrame(step)};
 const go=()=>{if(t>=hi()-1e-9)t=lo();on=true;last=performance.now();draw();requestAnimationFrame(step)};
 el.addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;if(b.dataset.m){mode=+b.dataset.m;on=false;t=mode?hi():4/3;draw()}else if(on){on=false;draw()}else go()});
 $("select").addEventListener("change",e=>{C=SOIL[+e.target.value][1];t=Math.max(t,lo());draw()});
 $("[data-t]").addEventListener("input",e=>{on=false;t=lo()+(hi()-lo())*e.target.value/1000;draw()});
 $("[data-qi]").addEventListener("input",e=>{Q=+e.target.value;draw()});
 t=4/3;draw();
});
})();
