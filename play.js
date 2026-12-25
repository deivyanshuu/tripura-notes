/* Player for the moving drawings. N.play(name,{modes:[{n,dur,loop,at,say:[[t,text]…]}],ctl:[{id,l,min,max,step,v,show,modes}],read:S=>[[label,value]…],draw:S=>svg,h,label})
   S = {m: mode, t: 0…1 along the time slider, ph: seconds that the drawing has been moving, V: slider values, on}. The picture is 480 units wide; text is 14 units. */
(()=>{
const N=NAGAR,INK="var(--ink)",mix=(a,b,k)=>a+(b-a)*k,cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),n1=v=>+v.toFixed(1);
const P=N.P={mix,cl,
 seg:(t,a,b)=>cl((t-a)/(b-a)),
 sm:k=>{k=cl(k);return k*k*(3-2*k)},
 f:(v,d=0)=>v.toFixed(d).replace("-","−"),
 tx:(x,y,s,o={})=>`<text x="${n1(x)}" y="${n1(y)}" text-anchor="${o.a||"start"}" style="fill:${o.c||INK}${o.b?";font-weight:600":""}${o.z?`;font-size:${o.z}px`:""}">${s}</text>`,
 ln:(p,c=INK,w=1.5,d="")=>`<path d="M${p.map(q=>n1(q[0])+" "+n1(q[1])).join("L")}" fill="none" stroke="${c}" stroke-width="${w}"${d?` stroke-dasharray="${d}"`:""} stroke-linejoin="round" stroke-linecap="${d?"butt":"round"}"/>`,
 po:(p,f,s="none",w=1.5,op=1)=>`<path d="M${p.map(q=>n1(q[0])+" "+n1(q[1])).join("L")}Z" fill="${f}" stroke="${s}" stroke-width="${w}"${op<1?` opacity="${op}"`:""}/>`,
 rc:(x,y,w,h,f="none",s="none",sw=1.5,op=1)=>w>0&&h>0?`<rect x="${n1(x)}" y="${n1(y)}" width="${n1(w)}" height="${n1(h)}" fill="${f}" stroke="${s}" stroke-width="${sw}"${op<1?` opacity="${op}"`:""}/>`:"",
 ci:(x,y,r,f,s="none",sw=1,op=1)=>`<circle cx="${n1(x)}" cy="${n1(y)}" r="${n1(r)}" fill="${f}" stroke="${s}" stroke-width="${sw}"${op<1?` opacity="${n1(op*10)/10}"`:""}/>`,
 ar:(x,y,u,v,c=INK,w=2)=>{const L=Math.hypot(u-x,v-y)||1,a=(u-x)/L,b=(v-y)/L,h=5+w*1.6,k=h*.55;return P.ln([[x,y],[u-a*h*.8,v-b*h*.8]],c,w)+P.po([[u,v],[u-a*h-b*k,v-b*h+a*k],[u-a*h+b*k,v-b*h-a*k]],c)},
 /* the point at the share k of a line */
 at:(p,k)=>{let L=[0];for(let i=1;i<p.length;i++)L.push(L[i-1]+Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]));const d=cl(k)*L[L.length-1];let i=1;while(i<p.length-1&&L[i]<d)i++;const q=(d-L[i-1])/((L[i]-L[i-1])||1);return[mix(p[i-1][0],p[i][0],q),mix(p[i-1][1],p[i][1],q)]},
 /* drops that move along a line: n of them, speed v in lines per second */
 fl:(p,ph,o={})=>{const n=o.n||8,v=o.v||.2;let s="";for(let i=0;i<n;i++){const k=((i/n+ph*v)%1+1)%1,q=P.at(p,k);s+=P.ci(q[0],q[1],o.r||2.6,o.c||"var(--water)")}return s},
 /* body of water with a moving surface */
 wa:(x,u,y,b,ph,o={})=>{if(b-y<.5)return"";let p=[];const n=Math.max(4,Math.round((u-x)/10));for(let i=0;i<=n;i++){const X=mix(x,u,i/n);p.push([X,y+Math.sin(X/9+ph*2.2)*(o.a??1.3)])}return P.po([...p,[u,b],[x,b]],o.f||"var(--water-t)")+P.ln(p,o.c||"var(--water)",2)},
 ground:(p,b=400)=>P.po([...p,[p[p.length-1][0],b],[p[0][0],b]],"var(--tint)")+P.ln(p,"var(--ink2)",2),
 rnd:i=>{const s=Math.sin(i*127.1+11.7)*43758.5453;return s-Math.floor(s)},
 /* axes of a graph in the box x,y,w,h. o: x0 x1 y0 y1, xt yt = marks, xl yl = names, down = values grow downwards */
 gr:(x,y,w,h,o)=>{const X=v=>x+(v-o.x0)/(o.x1-o.x0)*w,Y=v=>o.down?y+(v-o.y0)/(o.y1-o.y0)*h:y+h-(v-o.y0)/(o.y1-o.y0)*h;let s="";(o.yt||[]).forEach(v=>s+=P.ln([[x,Y(v)],[x+w,Y(v)]],"var(--rule2)",.8)+P.tx(x-5,Y(v)+4,o.yf?o.yf(v):v,{a:"end",c:"var(--ink2)",z:12}));(o.xt||[]).forEach(v=>s+=P.ln([[X(v),y+h],[X(v),y+h+4]],"var(--ink2)",1)+P.tx(X(v),y+h+16,o.xf?o.xf(v):v,{a:"middle",c:"var(--ink2)",z:12}));s+=P.ln([[x,y],[x,y+h],[x+w,y+h]],INK,1.4)+(o.yl?P.tx(x-4,y-8,o.yl,{c:o.yc||"var(--ink2)",z:12}):"")+(o.xl?P.tx(x+w,y+h+31,o.xl,{a:"end",c:"var(--ink2)",z:12}):"");return{s,X,Y,cv:(f,a,b,c,sw=2.5,d="",n=60)=>{if(b<=a)return"";const p=[];for(let i=0;i<=n;i++){const v=mix(a,b,i/n);p.push([X(v),cl(Y(f(v)),y-3,y+h+3)])}return P.ln(p,c,sw,d)}}}
};
N.play=(name,c)=>N.sim(name,el=>{
 const S={m:0,t:0,ph:0,V:{},on:false};let last=0;(c.ctl||[]).forEach(q=>S.V[q.id]=q.v);
 el.classList.add("pl");
 el.innerHTML=(c.modes.length>1?`<div class="rcbar" role="group" aria-label="What to show">${c.modes.map((m,i)=>`<button type="button" class="btn" data-m="${i}">${m.n}</button>`).join("")}</div>`:"")+
 `<svg viewBox="0 0 480 ${c.h||320}" role="img" aria-label="${c.label}"></svg><p class="say" aria-live="polite"></p><div class="rcbar"><button type="button" class="btn go" data-play></button><label class="grow">Time <input type="range" data-t min="0" max="1000" step="1" aria-label="Time"></label></div>`+
 (c.ctl?`<div class="rcbar">${c.ctl.map(q=>`<label class="grow" data-w="${q.id}"><span>${q.l}: <b data-o="${q.id}"></b></span><input type="range" data-c="${q.id}" min="${q.min}" max="${q.max}" step="${q.step}" value="${q.v}" aria-label="${q.l}"></label>`).join("")}</div>`:"")+(c.read?`<div class="rcread"></div>`:"");
 const $=q=>el.querySelector(q),svg=$("svg"),say=$(".say"),rd=$(".rcread"),M=()=>c.modes[S.m],put=(e,v)=>{if(e&&e.textContent!==v)e.textContent=v};let rl="";
 const draw=()=>{
  svg.innerHTML=c.draw(S);let s="";for(const[t,x]of M().say)if(S.t>=t-1e-6)s=typeof x==="function"?x(S):x;if(say._s!==s){say._s=s;say.innerHTML=s}
  put($("[data-play]"),S.on?"Pause":S.t>=1?"Play again":"Play");$("[data-t]").value=Math.round(S.t*1000);
  el.querySelectorAll("[data-m]").forEach(b=>b.setAttribute("aria-pressed",+b.dataset.m===S.m));
  (c.ctl||[]).forEach(q=>{put($(`[data-o="${q.id}"]`),q.show?q.show(S.V[q.id]):String(S.V[q.id]));$(`[data-w="${q.id}"]`).hidden=!!q.modes&&!q.modes.includes(S.m)});
  const st=!!M().still;$("[data-play]").closest(".rcbar").hidden=st;/* still: only the sliders matter */
  if(rd){const r=c.read(S)||[],k=r.map(q=>q[0]).join("|")||"-";rd.hidden=!r.length;if(k!==rl){rl=k;rd.innerHTML=r.map(()=>`<div><small></small><b></b></div>`).join("");rd.style.setProperty("--n",r.length);rd.querySelectorAll("small").forEach((e,i)=>e.textContent=r[i][0])}rd.querySelectorAll("b").forEach((e,i)=>put(e,String(r[i][1])))}
 };
 const step=now=>{if(!S.on)return;if(!el.isConnected){S.on=false;return}const d=Math.min(.1,(now-last)/1000);last=now;S.ph+=d;S.t+=d/M().dur;if(S.t>=1){if(M().loop)S.t-=1;else{S.t=1;S.on=false}}draw();if(S.on)requestAnimationFrame(step)};
 const go=()=>{if(S.t>=1)S.t=0;S.on=true;last=performance.now();draw();requestAnimationFrame(step)};
 const mode=i=>{S.m=i;S.t=M().at??0;S.on=false;draw()};
 el.addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;if(b.dataset.m){mode(+b.dataset.m);if(M().still)return;S.t=0;go()}else if(S.on){S.on=false;draw()}else go()});
 el.addEventListener("input",e=>{const i=e.target;if(i.dataset.t!==undefined){S.on=false;S.t=i.value/1000}else if(i.dataset.c)S.V[i.dataset.c]=+i.value;draw()});
 /* stop when the drawing has left the screen */
 if("IntersectionObserver"in window)new IntersectionObserver(r=>{if(!r[0].isIntersecting&&S.on){S.on=false;draw()}}).observe(el);
 mode(0);
});
})();
