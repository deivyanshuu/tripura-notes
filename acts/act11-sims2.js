/* 11.1 Thiessen polygons: drag the gauges, the areas and the averages follow. */
(()=>{
const N=NAGAR,f=N.fmt,E=[[70,150],[120,60],[250,24],[400,40],[510,110],[540,215],[455,300],[300,326],[150,280]];
const COL=["var(--mark)","var(--mark-b)","var(--mark-g)","var(--tint)","var(--water-t)","var(--paper)"];
const START=[[188,126,85],[268,244,92],[331,104,77],[437,188,105]];
const area=p=>Math.abs(p.reduce((s,a,i)=>{const b=p[(i+1)%p.length];return s+a[0]*b[1]-b[0]*a[1]},0))/2;
const clip=(p,a,b)=>{const g=q=>(q[0]-b[0])**2+(q[1]-b[1])**2-(q[0]-a[0])**2-(q[1]-a[1])**2,o=[];p.forEach((u,i)=>{const v=p[(i+1)%p.length],x=g(u),y=g(v);if(x>=0)o.push(u);if(x*y<0){const t=x/(x-y);o.push([u[0]+t*(v[0]-u[0]),u[1]+t*(v[1]-u[1])])}});return o};
const inside=(x,y)=>{let c=false;E.forEach((a,i)=>{const b=E[(i+1)%E.length];if((a[1]>y)!==(b[1]>y)&&x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0])c=!c});return c};
N.sim("thiessen",el=>{
 let G=START.map(g=>[...g]),on=-1;
 el.innerHTML=`<div class="fig thfig"><svg viewBox="40 8 530 334" role="group" aria-label="Catchment with rain gauges that can be moved"></svg></div><div class="ctl"><div class="tbl"><table><thead><tr><th>Gauge</th><th class="r">Rain</th><th class="r">Share</th><th class="r">Product</th></tr></thead><tbody></tbody></table></div><div class="readout"><div><small>Average by area</small><b data-r="w"></b></div><div><small>Plain average</small><b data-r="m"></b></div></div><p><button type="button" class="btn" data-b="add">Add a gauge</button> <button type="button" class="btn" data-b="reset">Start again</button></p><p class="mood" aria-live="polite"></p></div>`;
 const svg=el.querySelector("svg"),A0=area(E),pts=p=>p.map(q=>q[0].toFixed(1)+","+q[1].toFixed(1)).join(" ");
 const draw=()=>{
  const C=G.map((a,i)=>G.reduce((p,b,j)=>i===j||!p.length?p:clip(p,a,b),E)),S=C.map(c=>c.length?area(c)/A0:0),w=G.reduce((s,g,i)=>s+g[2]*S[i],0),m=G.reduce((s,g)=>s+g[2],0)/G.length;
  svg.innerHTML=C.map((c,i)=>c.length?`<polygon points="${pts(c)}" fill="${COL[i]}" stroke="var(--ink)" stroke-width="1.2"/>`:"").join("")+`<polygon points="${pts(E)}" fill="none" stroke="var(--ink)" stroke-width="2.4"/>`+G.map((g,i)=>`<g class="gd" data-i="${i}" tabindex="0" role="button" aria-label="Gauge ${"ABCDEF"[i]}, ${g[2]} mm. Use the arrow keys to move it."><circle cx="${g[0]}" cy="${g[1]}" r="20" fill="transparent"/><circle cx="${g[0]}" cy="${g[1]}" r="8" fill="var(--red)" stroke="var(--paper)" stroke-width="2"/><text x="${g[0]+13}" y="${g[1]+5}" style="font:600 15px var(--sans)" fill="var(--ink)">${"ABCDEF"[i]}: ${g[2]}</text></g>`).join("");
  el.querySelector("tbody").innerHTML=G.map((g,i)=>`<tr><td>${"ABCDEF"[i]}</td><td class="r">${g[2]} mm</td><td class="r">${f(S[i],2)}</td><td class="r">${f(S[i]*g[2],1)}</td></tr>`).join("");
  el.querySelector('[data-r="w"]').textContent=f(w,1)+" mm";el.querySelector('[data-r="m"]').textContent=f(m,1)+" mm";
  el.querySelector(".mood").textContent=Math.abs(w-m)<1?"The gauges are well spread, so both averages are nearly the same.":`The plain average is ${f(Math.abs(w-m),1)} mm too ${m>w?"high":"low"}, because some gauges stand for much more land than others.`;
  el.querySelector('[data-b="add"]').disabled=G.length>5;
 };
 const move=(i,x,y)=>{if(inside(x,y)&&!G.some((g,j)=>j!==i&&Math.hypot(g[0]-x,g[1]-y)<14)){G[i][0]=x;G[i][1]=y;draw()}};
 const at=e=>{const p=new DOMPoint(e.clientX,e.clientY).matrixTransform(svg.getScreenCTM().inverse());return[p.x,p.y]};
 svg.addEventListener("pointerdown",e=>{const g=e.target.closest(".gd");if(!g)return;e.preventDefault();on=+g.dataset.i;svg.setPointerCapture(e.pointerId)});
 svg.addEventListener("pointermove",e=>{if(on>=0)move(on,...at(e))});
 ["pointerup","pointercancel"].forEach(t=>svg.addEventListener(t,()=>on=-1));
 svg.addEventListener("keydown",e=>{const g=e.target.closest(".gd"),d={ArrowLeft:[-8,0],ArrowRight:[8,0],ArrowUp:[0,-8],ArrowDown:[0,8]}[e.key];if(!g||!d)return;e.preventDefault();const i=+g.dataset.i;move(i,G[i][0]+d[0],G[i][1]+d[1]);svg.querySelector(`[data-i="${i}"]`).focus()});
 el.addEventListener("click",e=>{const b=e.target.closest("[data-b]");if(!b)return;if(b.dataset.b==="reset")G=START.map(g=>[...g]);else{const spot=[[150,220],[430,90],[370,270],[240,70]].find(s=>!G.some(g=>Math.hypot(g[0]-s[0],g[1]-s[1])<30));if(spot)G.push([...spot,[98,120][G.length-4]])}draw()});
 draw();
});
})();
