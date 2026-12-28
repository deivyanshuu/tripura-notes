/* Tripura: the reader's own notes. Highlights, typed notes and a floating drawing pad.
   Everything stays in this browser: highlights and typed notes in localStorage, drawings in IndexedDB.
   app.js calls NAGAR.notes.page() after every route and NAGAR.notes.list() for #marks. */
(()=>{
const N=window.NAGAR,$=id=>document.getElementById(id);
const esc=t=>String(t).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const mk=(tag,props,html)=>{const e=Object.assign(document.createElement(tag),props||{});if(html!=null)e.innerHTML=html;return e};
const read=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}};
const write=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));return true}catch(e){return false}};
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7);
const HK="nagar-hl2",TK="nagar-notes",PK="nagar-pad",GEN="general";
const COLS=[["y","Yellow"],["g","Green"],["b","Blue"]];
const coarse=()=>matchMedia("(pointer:coarse)").matches;
let cur=GEN;
const title=k=>{if(k===GEN)return"General notes";const [a,q]=k.split("."),Q=N.acts[a]&&N.acts[a].qs[q-1];return(a==="16"?"Finale":`Act ${a}, Q${q}`)+(Q?": "+Q.t:"")};
const href=k=>{const [a,q]=k.split(".");return k===GEN?"#city":`#act${a}-q${q}`};
const byKey=(a,b)=>{if(a===GEN)return 1;if(b===GEN)return-1;const x=a.split(".").map(Number),y=b.split(".").map(Number);return x[0]-y[0]||x[1]-y[1]};

/* ---------- highlights: data ---------- */
/* {id,k,q: words shown in lists,t: raw page text,s: start offset,pre,post: context,c: colour,n: note,at}; old entries had only {k,t,at} */
function marks(){
 const m=read(HK,[]);let fix=false;
 m.forEach(x=>{if(!x.id){x.id=uid();x.q=x.q||x.t;x.c=x.c||"y";fix=true}});
 if(fix)write(HK,m);
 return m;
}

/* ---------- highlights: finding the words on the page ---------- */
const SKIP=".sim,.yt,svg,button,.part>h3,script,style";
function textMap(root){
 const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT),nodes=[];let n,flat="";
 while(n=w.nextNode()){if(n.parentElement.closest(SKIP))continue;nodes.push({n,s:flat.length});flat+=n.data}
 return{nodes,flat};
}
/* dots that used to stand between formulas are ignored, so older highlights are still found */
const squash=s=>s.replace(/[\s·]+/g,"");
function squeeze(flat){let s="";const at=[];for(let i=0;i<flat.length;i++)if(!/[\s·]/.test(flat[i])){s+=flat[i];at.push(i)}return{s,at}}
/* exact place first; if the page text has changed, the occurrence whose surroundings match best */
function locate(m,flat,sq){
 if(m.s!=null&&flat.startsWith(m.t,m.s))return[m.s,m.s+m.t.length];
 const t=squash(m.t);if(!t)return null;
 const same=(a,b)=>{let i=0;while(i<a.length&&i<b.length&&a[i]===b[i])i++;return i},rev=s=>[...s].reverse().join("");
 let best=null,score=-Infinity;
 for(let i=sq.s.indexOf(t);i>=0;i=sq.s.indexOf(t,i+1)){
  const c=(m.pre?same(rev(m.pre),rev(sq.s.slice(Math.max(0,i-30),i))):0)+(m.post?same(m.post,sq.s.slice(i+t.length,i+t.length+30)):0)-(m.s!=null?Math.abs(sq.at[i]-m.s)/1e6:0);
  if(c>score){score=c;best=i}
 }
 return best==null?null:[sq.at[best],sq.at[best+t.length-1]+1];
}
function offsets(root,range){
 const {nodes,flat}=textMap(root);let a=-1,b=-1;
 for(const {n,s} of nodes){
  if(!range.intersectsNode(n))continue;
  const x=n===range.startContainer?range.startOffset:0,y=n===range.endContainer?range.endOffset:n.length;
  if(y<=x)continue;if(a<0)a=s+x;b=s+y;
 }
 if(a<0)return null;
 while(a<b&&/\s/.test(flat[a]))a++;while(b>a&&/\s/.test(flat[b-1]))b--;
 return b>a?{a,b,flat}:null;
}
function unpaint(root){const ps=new Set();root.querySelectorAll("mark[data-h]").forEach(e=>{ps.add(e.parentNode);e.replaceWith(...e.childNodes)});ps.forEach(p=>p.normalize())}
function dress(e,m){e.dataset.c=m.c||"y";if(m.n){e.dataset.n="1";e.title=m.n}else{delete e.dataset.n;e.removeAttribute("title")}}
function paint(){
 const root=$("note");if(!root)return;unpaint(root);
 const ms=marks().filter(m=>m.k===root.dataset.k);if(!ms.length)return;
 const {flat}=textMap(root),sq=squeeze(flat);
 ms.map(m=>({m,r:locate(m,flat,sq)})).filter(x=>x.r).forEach(({m,r})=>{
  for(const {n,s} of textMap(root).nodes){
   const x=Math.max(r[0],s)-s,y=Math.min(r[1],s+n.length)-s;
   if(y<=x||!n.data.slice(x,y).trim())continue;
   const rg=document.createRange();rg.setStart(n,x);rg.setEnd(n,y);
   const e=mk("mark");e.dataset.h=m.id;dress(e,m);rg.surroundContents(e);
  }
 });
}

/* ---------- highlights: the small bar ---------- */
const bar=mk("div",{id:"hl",hidden:true});bar.setAttribute("role","toolbar");bar.setAttribute("aria-label","Highlight");document.body.append(bar);
let pend=null,open=null,onBar=false,mouse=false;
const dots=c=>COLS.map(([v,l])=>`<button type="button" class="dot" data-c="${v}" aria-label="${l} highlight" title="${l}"${c?` aria-pressed="${c===v}"`:""}><i></i></button>`).join("");
function place(r){
 bar.hidden=false;bar.classList.toggle("dock",coarse());
 if(coarse()){bar.style.left=bar.style.top="";return}
 bar.style.left=Math.max(8,Math.min(r.left+scrollX,document.documentElement.clientWidth-bar.offsetWidth-8))+"px";
 const below=r.bottom+8+bar.offsetHeight<innerHeight;
 bar.style.top=(below?r.bottom+8:Math.max(70,r.top-bar.offsetHeight-8))+scrollY+"px";
}
function hide(){bar.hidden=true;bar.classList.remove("edit");pend=open=null}
function onSelect(){
 if(onBar||mouse||open)return;
 const s=getSelection(),root=$("note"),rg=s&&!s.isCollapsed&&s.rangeCount?s.getRangeAt(0):null;
 const o=root&&rg&&rg.intersectsNode(root)?offsets(root,rg):null;
 if(!o){if(pend)hide();return}
 pend={...o,k:root.dataset.k,q:s.toString().replace(/\s+/g," ").trim()||o.flat.slice(o.a,o.b)};
 bar.innerHTML=`<span class="lab">Highlight</span>${dots()}<button type="button" data-do="note">Add note</button>`;
 place(rg.getBoundingClientRect());
}
let st;const later=()=>{clearTimeout(st);st=setTimeout(onSelect,120)};
document.addEventListener("selectionchange",later);
document.addEventListener("pointerdown",e=>{onBar=bar.contains(e.target);if(onBar)return;mouse=e.pointerType==="mouse";if(open&&!e.target.closest("mark[data-h]"))hide()},true);
["pointerup","pointercancel"].forEach(t=>document.addEventListener(t,()=>{mouse=false;setTimeout(()=>onBar=false,300);later()},true));
bar.addEventListener("mousedown",e=>{if(e.target.tagName!=="TEXTAREA")e.preventDefault()});
function add(c){
 const p=pend;if(!p)return null;
 const sq=squeeze(p.flat),notes=[];let {a,b}=p;
 /* a new highlight that touches an older one joins it, so marks never nest */
 const keep=marks().filter(m=>{
  if(m.k!==p.k)return true;
  const r=locate(m,p.flat,sq);if(!r||r[1]<=p.a||r[0]>=p.b)return true;
  a=Math.min(a,r[0]);b=Math.max(b,r[1]);if(m.n)notes.push(m.n);return false;
 });
 const t=p.flat.slice(a,b),grown=a!==p.a||b!==p.b;
 const m={id:uid(),k:p.k,t,q:grown?t.replace(/\s+/g," "):p.q,s:a,pre:squash(p.flat.slice(Math.max(0,a-60),a)).slice(-30),post:squash(p.flat.slice(b,b+60)).slice(0,30),c,n:notes.join("\n"),at:Date.now()};
 keep.push(m);const ok=write(HK,keep);
 if(!ok){say("This browser is blocking storage, so the highlight could not be saved.");return null}
 getSelection().removeAllRanges();pend=null;paint();side();return m;
}
function edit(id,focus){
 const m=marks().find(x=>x.id===id),e=document.querySelector(`mark[data-h="${id}"]`);if(!m||!e)return;
 pend=null;open=id;
 bar.innerHTML=`<div class="r">${dots(m.c)}<button type="button" data-do="del">Remove</button><button type="button" data-do="done">Done</button></div><textarea id="hlnote" rows="3" aria-label="Note on this highlight" placeholder="Write a note about this…">${esc(m.n||"")}</textarea>`;
 bar.classList.add("edit");place(e.getBoundingClientRect());if(focus)$("hlnote").focus({preventScroll:true});
}
function change(id,f){
 const all=marks(),m=all.find(x=>x.id===id);if(!m)return;f(m);
 if(!write(HK,all))say("This browser could not save that change.");
 document.querySelectorAll(`mark[data-h="${id}"]`).forEach(e=>dress(e,m));side();
}
bar.addEventListener("click",e=>{
 const b=e.target.closest("button");if(!b)return;const c=b.dataset.c,d=b.dataset.do;
 if(open){
  const id=open;
  if(c){change(id,m=>m.c=c);bar.querySelectorAll(".dot").forEach(x=>x.setAttribute("aria-pressed",x===b));return}
  if(d==="del"){write(HK,marks().filter(x=>x.id!==id));paint();side()}
  hide();return;
 }
 if(c){add(c);hide()}else if(d==="note"){const m=add("y");if(m)edit(m.id,true)}
});
bar.addEventListener("input",e=>{if(e.target.id==="hlnote"&&open)change(open,m=>m.n=e.target.value)});
document.addEventListener("click",e=>{const m=e.target.closest&&e.target.closest("mark[data-h]");if(!m||e.target.closest("a")||!getSelection().isCollapsed)return;edit(m.dataset.h)});
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!bar.hidden)hide()});

const toast=mk("p",{id:"nsay",hidden:true});toast.setAttribute("role","status");document.body.append(toast);let tt;
function say(t){toast.textContent=t;toast.hidden=false;clearTimeout(tt);tt=setTimeout(()=>toast.hidden=true,5000)}

/* ---------- drawings: storage ---------- */
/* {k,pages:[{s:[stroke]}],bg,at}; stroke {h:1 for marker,c:ink 0-3,w:width,p:[x,y,pressure,…]} on a 1000 × 1300 sheet, whole units */
const PW=1000,PH=1300,FB="nagar-ink-",mem={};let dbp=null;
const db=()=>dbp||(dbp=new Promise((res,rej)=>{
 let r;try{r=indexedDB.open("tripura-ink",1)}catch(e){return rej(e)}
 r.onupgradeneeded=()=>r.result.createObjectStore("ink",{keyPath:"k"});
 r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error);r.onblocked=()=>rej(new Error("blocked"));
}));
const tx=(mode,f)=>db().then(d=>new Promise((res,rej)=>{const t=d.transaction("ink",mode),q=f(t.objectStore("ink"));t.oncomplete=()=>res(q&&q.result);t.onerror=t.onabort=()=>rej(t.error)}));
async function inkGet(k){if(mem[k])return mem[k];try{return await tx("readonly",s=>s.get(k))||read(FB+k,null)}catch(e){return read(FB+k,null)}}
async function inkPut(d){
 const blank=!d.pages.some(p=>p.s.length);let ok=true;
 try{await tx("readwrite",s=>blank?s.delete(d.k):s.put(d))}
 catch(e){if(blank){try{localStorage.removeItem(FB+d.k)}catch(_){}}else ok=write(FB+d.k,d)}
 if(ok)delete mem[d.k];else mem[d.k]=d;
 return ok;
}
async function inkAll(){
 let a=[];
 try{a=await tx("readonly",s=>s.getAll())||[]}
 catch(e){try{for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(k.startsWith(FB))a.push(read(k,null))}}catch(_){}}
 return a.filter(d=>d&&!mem[d.k]).concat(Object.values(mem));
}

/* ---------- the floating panel ---------- */
const INK=["Ink","Red","Blue","Green"],SIZES=[["Fine",3],["Medium",6],["Broad",12]],PAPERS=[["ruled","Ruled"],["grid","Squared"],["plain","Plain"]];
const pref=Object.assign({tab:"write",tool:"pen",ink:0,size:0,bg:"ruled",pen:false,pos:null},read(PK,{}));
const savePref=()=>write(PK,pref);
const dock=mk("div",{id:"nlaunch"},`<button type="button" data-tab="write">Notes</button><button type="button" data-tab="draw">Draw</button>`);
const pad=mk("section",{id:"pad",hidden:true},`
<header class="ph"><div role="tablist" aria-label="Notes"><button type="button" role="tab" id="t-write" data-tab="write" aria-controls="p-write">Write</button><button type="button" role="tab" id="t-draw" data-tab="draw" aria-controls="p-draw">Draw</button></div><span class="grip" aria-hidden="true"></span><button type="button" data-do="full" aria-pressed="false">Full screen</button><button type="button" data-do="close">Close</button></header>
<p class="pt"><span id="padfor"></span><span id="padst" role="status"></span></p>
<div id="p-write" role="tabpanel" aria-labelledby="t-write"><textarea id="typed" aria-label="Typed notes for this page" placeholder="Type your notes for this page. They save as you write."></textarea><div id="padhl"></div><p class="small"><a href="#marks" id="allnotes">See all my notes</a></p></div>
<div id="p-draw" role="tabpanel" aria-labelledby="t-draw" hidden>
<div class="tools" role="toolbar" aria-label="Drawing tools"><span class="g"><button type="button" data-tool="pen">Pen</button><button type="button" data-tool="marker">Marker</button><button type="button" data-tool="rub">Eraser</button></span>
<span class="g">${INK.map((n,i)=>`<button type="button" class="dot ink${i}" data-ink="${i}" aria-label="${n}" title="${n}"><i></i></button>`).join("")}</span>
<span class="g">${SIZES.map(([n],i)=>`<button type="button" class="dot sz${i}" data-size="${i}" aria-label="${n} line" title="${n}"><i></i></button>`).join("")}</span>
<span class="g"><button type="button" data-do="undo">Undo</button><button type="button" data-do="redo">Redo</button></span></div>
<div class="scroll"><div class="paper"><canvas id="ink" role="img" aria-label="Drawing area"></canvas><canvas id="live" aria-hidden="true"></canvas></div></div>
<div class="tools foot"><span class="g"><button type="button" data-do="prev" aria-label="Previous sheet">‹</button><span id="pgno"></span><button type="button" data-do="next" aria-label="Next sheet">›</button><button type="button" data-do="new">New sheet</button></span>
<span class="g"><select id="bg" aria-label="Paper">${PAPERS.map(([v,n])=>`<option value="${v}">${n}</option>`).join("")}</select><button type="button" data-do="fing" aria-pressed="false" title="When off, fingers and palms only scroll the sheet">Finger draws</button></span><span class="g"><button type="button" data-do="clear">Clear sheet</button><button type="button" data-do="png">Save picture</button></span></div></div>
<span class="rs" aria-hidden="true"></span>`);
pad.setAttribute("aria-label","My notes for this page");document.body.append(dock,pad);
const q=s=>pad.querySelector(s),typed=$("typed"),ink=$("ink"),live=$("live"),scr=q(".scroll"),sheet=q(".paper");
/* the claude.ai artifact host blocks downloads, so file buttons appear only where they work */
const files=/(^|\.)github\.io$|^localhost$|^127\.0\.0\.1$/.test(location.hostname);if(!files)q('[data-do="png"]').remove();
const status=t=>{$("padst").textContent=t};

/* typed notes */
const texts=()=>read(TK,{});let wt=null;
function saveTyped(){
 if(!wt)return;clearTimeout(wt);wt=null;
 const t=texts();if(typed.value.trim())t[cur]={t:typed.value,at:Date.now()};else delete t[cur];
 status(write(TK,t)?"Saved":"Not saved: this browser is blocking storage");badge();
}
typed.addEventListener("input",()=>{status("Saving…");clearTimeout(wt);wt=setTimeout(saveTyped,400)});
const item=(m,btn)=>`<li><div><mark data-c="${esc(m.c||"y")}">${esc(m.q||m.t)}</mark>${m.n?`<p class="nn">${esc(m.n)}</p>`:""}</div>${btn}</li>`;
function side(){
 const ms=marks().filter(m=>m.k===cur);
 $("padhl").innerHTML=cur===GEN?`<p class="small">Open a question to highlight its text.</p>`:ms.length?`<h4>Highlights on this page</h4><ul>${ms.map(m=>item(m,`<button type="button" data-go="${esc(m.id)}">Show</button>`)).join("")}</ul>`:`<p class="small">Select any words on the page to highlight them or add a note. They are listed here.</p>`;
 badge();
}
$("padhl").addEventListener("click",e=>{
 const b=e.target.closest("[data-go]");if(!b)return;
 const m=document.querySelector(`mark[data-h="${b.dataset.go}"]`);if(!m)return say("Those words are no longer on this page, but your highlight is kept.");
 for(let d=m.closest("details");d;d=d.parentElement.closest("details"))d.open=true;
 if(innerWidth<=700||pad.classList.contains("full")){full(false);show(false)}
 m.scrollIntoView({block:"center"});edit(b.dataset.go);
});
$("allnotes").addEventListener("click",()=>{full(false);show(false)});
function badge(){const n=marks().filter(m=>m.k===cur).length+(texts()[cur]?1:0);dock.firstElementChild.textContent=n?`Notes (${n})`:"Notes"}

/* drawing */
let doc={k:GEN,pages:[{s:[]}],bg:pref.bg},pg=0,hist=[],redo=[],dirty=false,it=null,loadN=0;
let stroke=null,before=null,pid=null,pan=null,scale=1,dpr=1,cols=[],raf=0;
const page=()=>doc.pages[pg];
function colours(){cols=INK.map((_,i)=>getComputedStyle(q(".ink"+i+" i")).backgroundColor);const s=getComputedStyle(sheet);cols.rule=s.borderTopColor;cols.paper=s.backgroundColor}
function trace(c,s){
 const p=s.p,n=p.length/3;c.strokeStyle=c.fillStyle=cols[s.c];c.lineCap=c.lineJoin="round";
 if(s.h){
  c.globalAlpha=.3;c.lineWidth=s.w;c.beginPath();c.moveTo(p[0],p[1]);if(n<2)c.lineTo(p[0]+.1,p[1]);
  for(let i=1;i<n;i++){const x=p[i*3-3],y=p[i*3-2];c.quadraticCurveTo(x,y,(x+p[i*3])/2,(y+p[i*3+1])/2)}
  c.lineTo(p[n*3-3],p[n*3-2]);c.stroke();c.globalAlpha=1;return;
 }
 const W=i=>s.w*(.45+1.1*p[i*3+2]/100);
 if(n<2){c.beginPath();c.arc(p[0],p[1],W(0)/2,0,7);c.fill();return}
 let x0=p[0],y0=p[1];
 for(let i=1;i<n;i++){
  const x1=p[i*3-3],y1=p[i*3-2],end=i===n-1,x=end?p[i*3]:(x1+p[i*3])/2,y=end?p[i*3+1]:(y1+p[i*3+1])/2;
  c.lineWidth=(W(i-1)+W(i))/2;c.beginPath();c.moveTo(x0,y0);c.quadraticCurveTo(x1,y1,x,y);c.stroke();x0=x;y0=y;
 }
}
function ruling(c,bg){
 if(bg==="plain")return;c.strokeStyle=cols.rule;c.lineWidth=1.2;c.beginPath();
 for(let y=50;y<PH;y+=50){c.moveTo(0,y);c.lineTo(PW,y)}
 if(bg==="grid")for(let x=50;x<PW;x+=50){c.moveTo(x,0);c.lineTo(x,PH)}
 c.stroke();
}
function ctx(cv,clear){const c=cv.getContext("2d");if(clear){c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,cv.width,cv.height)}c.setTransform(scale*dpr,0,0,scale*dpr,0,0);return c}
function redraw(){const c=ctx(ink,true);ruling(c,doc.bg);page().s.forEach(s=>trace(c,s));bits()}
function drawLive(){raf=0;const c=ctx(live,true);if(stroke)trace(c,stroke)}
function fit(){
 if(pad.hidden||pref.tab!=="draw")return;const w=sheet.clientWidth;if(w<50)return;
 const h=Math.round(w*PH/PW);scale=w/PW;dpr=Math.min(devicePixelRatio||1,2.5,Math.sqrt(12e6/(w*h)));
 [ink,live].forEach(c=>{c.width=Math.round(w*dpr);c.height=Math.round(h*dpr);c.style.height=h+"px"});
 colours();redraw();drawLive();
}
new ResizeObserver(fit).observe(sheet);
const recolour=()=>requestAnimationFrame(()=>{if(!pad.hidden&&pref.tab==="draw"){colours();redraw()}});
new MutationObserver(recolour).observe(document.documentElement,{attributes:true,attributeFilter:["data-theme","class"]});
matchMedia("(prefers-color-scheme:dark)").addEventListener("change",recolour);
function bits(){
 $("pgno").textContent=`Sheet ${pg+1} of ${doc.pages.length}`;
 const off=(d,v)=>{const b=q(`[data-do="${d}"]`);if(b)b.disabled=v};
 off("prev",!pg);off("next",pg>=doc.pages.length-1);off("undo",!hist.length);off("redo",!redo.length);off("clear",!page().s.length);off("png",!page().s.length);
 const on=(a,v)=>pad.querySelectorAll(`[data-${a}]`).forEach(b=>b.setAttribute("aria-pressed",b.dataset[a]===String(v)));
 on("tool",pref.tool);on("ink",pref.ink);on("size",pref.size);
 q('[data-do="fing"]').setAttribute("aria-pressed",!pref.pen);$("bg").value=doc.bg;
}
function touched(){dirty=true;status("Saving…");clearTimeout(it);it=setTimeout(saveInk,500)}
async function saveInk(){clearTimeout(it);if(!dirty)return;dirty=false;const d=doc;d.at=Date.now();const ok=await inkPut(d);if(d===doc&&!dirty)status(ok?"Saved":"Not saved: this browser is blocking storage")}
async function loadInk(k){
 const n=++loadN;await saveInk();const d=await inkGet(k);if(n!==loadN)return false;
 doc=d&&d.pages&&d.pages.length?d:{k,pages:[{s:[]}],bg:pref.bg};pg=0;hist=[];redo=[];stroke=before=pid=pan=null;
 fit();bits();return true;
}
function step(prev){hist.push({pg,s:prev});if(hist.length>80)hist.shift();redo=[];touched();bits()}
function swap(from,to){const h=from.pop();if(!h)return;pg=h.pg;to.push({pg,s:page().s});page().s=h.s;redraw();touched()}
const at=e=>{const r=live.getBoundingClientRect();return[Math.round((e.clientX-r.left)/scale),Math.round((e.clientY-r.top)/scale),Math.round((e.pointerType==="mouse"||!e.pressure?.5:e.pressure)*100)]};
/* the eraser lifts whole strokes */
function rub(x,y){
 const R=16+pref.size*10,hit=s=>{
  const p=s.p,d=(R+s.w/2)**2;
  for(let i=0;i<p.length;i+=3){
   const ax=p[i],ay=p[i+1],more=i+3<p.length,bx=more?p[i+3]:ax,by=more?p[i+4]:ay,l=(bx-ax)**2+(by-ay)**2;
   const t=l?Math.max(0,Math.min(1,((x-ax)*(bx-ax)+(y-ay)*(by-ay))/l)):0;
   if((ax+t*(bx-ax)-x)**2+(ay+t*(by-ay)-y)**2<d)return true;
  }
  return false;
 };
 const keep=page().s.filter(s=>!hit(s));if(keep.length!==page().s.length){page().s=keep;redraw()}
}
function drop(){stroke=null;if(before){page().s=before;before=null;redraw()}pid=null;drawLive()}
/* once a stylus has been used, fingers and a resting palm only scroll the sheet */
live.addEventListener("pointerdown",e=>{
 if(e.pointerType==="mouse"&&e.button!==0)return;e.preventDefault();
 const finger=e.pointerType==="touch",grab={id:e.pointerId,x:e.clientX,y:e.clientY};
 if(e.pointerType==="pen"){
  if(!pref.pen){pref.pen=true;savePref();bits();say("Pen found. Fingers now scroll the sheet. Turn on “Finger draws” to change that.")}
  if(pid!==null)drop();pan=null;
 }else if(finger&&pref.pen){if(pid===null&&!pan)pan=grab}
 else if(finger&&pid!==null){drop();pan=grab}
 if(pan||pid!==null||(finger&&pref.pen)){if(pan)try{live.setPointerCapture(pan.id)}catch(_){}return}
 pid=e.pointerId;try{live.setPointerCapture(pid)}catch(_){}
 const [x,y,p]=at(e);
 if(pref.tool==="rub"||e.buttons&32){before=page().s;rub(x,y);return}
 const h=pref.tool==="marker"?1:0;stroke={h,c:pref.ink,w:h?18+pref.size*14:SIZES[pref.size][1],p:[x,y,p]};drawLive();
});
live.addEventListener("pointermove",e=>{
 if(pan&&pan.id===e.pointerId){scr.scrollTop-=e.clientY-pan.y;scr.scrollLeft-=e.clientX-pan.x;pan.x=e.clientX;pan.y=e.clientY;return}
 if(e.pointerId!==pid)return;
 const many=e.getCoalescedEvents?e.getCoalescedEvents():[];
 for(const v of many.length?many:[e]){
  const [x,y,p]=at(v);if(before){rub(x,y);continue}if(!stroke)continue;
  const a=stroke.p,n=a.length;if(Math.abs(a[n-3]-x)+Math.abs(a[n-2]-y)>=2)a.push(x,y,p);
 }
 if(stroke&&!raf)raf=requestAnimationFrame(drawLive);
});
function lift(e){
 if(pan&&pan.id===e.pointerId){pan=null;return}if(e.pointerId!==pid)return;pid=null;
 if(before){const b=before;before=null;if(b.length!==page().s.length)step(b);return}
 if(!stroke)return;const s=stroke,prev=page().s;stroke=null;page().s=prev.concat(s);trace(ctx(ink),s);drawLive();step(prev);
}
["pointerup","pointercancel"].forEach(t=>live.addEventListener(t,lift));
["touchstart","touchmove"].forEach(t=>live.addEventListener(t,e=>e.preventDefault(),{passive:false}));
live.addEventListener("contextmenu",e=>e.preventDefault());
function picture(d,i,w){const c=mk("canvas");c.width=w;c.height=w*PH/PW;const g=c.getContext("2d");g.scale(w/PW,w/PW);g.fillStyle=cols.paper;g.fillRect(0,0,PW,PH);ruling(g,d.bg);d.pages[i].s.forEach(s=>trace(g,s));return c}
function save(blob,name){const a=mk("a",{href:URL.createObjectURL(blob),download:name});document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),5000)}

/* panel behaviour */
function tab(t){pref.tab=t;savePref();["write","draw"].forEach(x=>{const on=x===t;$("t-"+x).setAttribute("aria-selected",on);$("t-"+x).tabIndex=on?0:-1;$("p-"+x).hidden=!on});status("");if(t==="draw")fit()}
function settle(){
 const o=pref.pos;
 if(innerWidth<=700||pad.classList.contains("full")||!o){["left","top","width","height"].forEach(p=>pad.style[p]="");return}
 const w=Math.min(Math.max(o.w,340),innerWidth-16),h=Math.min(Math.max(o.h,320),innerHeight-16);
 Object.assign(pad.style,{width:w+"px",height:h+"px",left:Math.max(8,Math.min(o.x,innerWidth-w-8))+"px",top:Math.max(8,Math.min(o.y,innerHeight-h-8))+"px"});
}
function show(on){if(!on){saveTyped();if(pid!==null)drop();saveInk()}pad.hidden=!on;dock.hidden=on;if(on){settle();fit()}}
function full(on){pad.classList.toggle("full",on);const b=q('[data-do="full"]');b.setAttribute("aria-pressed",on);b.textContent=on?"Smaller":"Full screen";settle()}
function close(){full(false);show(false);dock.firstElementChild.focus({preventScroll:true})}
addEventListener("resize",()=>{if(!pad.hidden)settle()});
dock.addEventListener("click",e=>{const b=e.target.closest("[data-tab]");if(!b)return;const t=b.dataset.tab;tab(t);show(true);(t==="write"&&!coarse()?typed:$("t-"+t)).focus({preventScroll:true})});
pad.addEventListener("click",e=>{
 const b=e.target.closest("button");if(!b)return;const d=b.dataset;
 if(d.tab)return tab(d.tab);
 if(d.tool||d.ink||d.size){if(d.tool)pref.tool=d.tool;if(d.ink){pref.ink=+d.ink;if(pref.tool==="rub")pref.tool="pen"}if(d.size)pref.size=+d.size;savePref();return bits()}
 const turn=n=>{pg=n;scr.scrollTop=0;redraw()};
 switch(d.do){
  case"close":return close();
  case"full":return full(!pad.classList.contains("full"));
  case"undo":return swap(hist,redo);
  case"redo":return swap(redo,hist);
  case"prev":return turn(pg-1);
  case"next":return turn(pg+1);
  case"new":doc.pages.splice(pg+1,0,{s:[]});hist=[];redo=[];turn(pg+1);return touched();
  case"clear":{const s=page().s;page().s=[];step(s);redraw();return say("Sheet cleared. Undo brings it back.")}
  case"fing":pref.pen=!pref.pen;savePref();return bits();
  case"png":picture(doc,pg,1600).toBlob(x=>x&&save(x,`tripura-${cur}-sheet-${pg+1}.png`));
 }
});
q('[role="tablist"]').addEventListener("keydown",e=>{if(e.key!=="ArrowLeft"&&e.key!=="ArrowRight")return;const t=pref.tab==="write"?"draw":"write";tab(t);$("t-"+t).focus()});
$("bg").addEventListener("change",e=>{doc.bg=pref.bg=e.target.value;savePref();redraw();touched()});
pad.addEventListener("keydown",e=>{
 if(e.key==="Escape")close();
 else if(pref.tab==="draw"&&(e.ctrlKey||e.metaKey)&&/^[zy]$/i.test(e.key)){e.preventDefault();e.shiftKey||/y/i.test(e.key)?swap(redo,hist):swap(hist,redo)}
});
function drag(el,f){el.addEventListener("pointerdown",e=>{
 if(e.target.closest("button")||innerWidth<=700||pad.classList.contains("full"))return;e.preventDefault();
 const r=pad.getBoundingClientRect(),x=e.clientX,y=e.clientY,id=e.pointerId,ends=["pointerup","pointercancel"];try{el.setPointerCapture(id)}catch(_){}
 const mv=v=>{if(v.pointerId===id){pref.pos=f(r,v.clientX-x,v.clientY-y);settle()}};
 const up=v=>{if(v.pointerId!==id)return;el.removeEventListener("pointermove",mv);ends.forEach(t=>el.removeEventListener(t,up));savePref()};
 el.addEventListener("pointermove",mv);ends.forEach(t=>el.addEventListener(t,up));
})}
drag(q(".ph"),(r,x,y)=>({x:r.left+x,y:r.top+y,w:r.width,h:r.height}));
drag(q(".rs"),(r,x,y)=>({x:r.left,y:r.top,w:r.width+x,h:r.height+y}));
const flush=()=>{saveTyped();saveInk()};addEventListener("pagehide",flush);document.addEventListener("visibilitychange",()=>{if(document.hidden)flush()});

/* ---------- My notes page (#marks) ---------- */
let want=null;
async function list(){
 saveTyped();const view=$("view"),ms=marks(),t=texts();await saveInk();const inks=await inkAll();if(location.hash!=="#marks")return;
 const keys=[...new Set([...ms.map(m=>m.k),...Object.keys(t),...inks.map(d=>d.k)])].sort(byKey),sheets=inks.reduce((n,d)=>n+d.pages.filter(p=>p.s.length).length,0),typedN=Object.keys(t).length,pl=(n,w)=>`${n} ${w}${n===1?"":"s"}`;
 const btn=(d,l)=>`<button type="button" class="btn" data-do="${d}">${l}</button>`;
 view.innerHTML=`<section style="border:0"><div class="shell row"><div class="margin"><h2>My notes</h2><p class="small" style="margin-top:8px">${pl(ms.length,"highlight")} · ${pl(typedN,"typed note")} · ${pl(sheets,"drawing")}<br>Saved in this browser only.</p><p class="acts">${ms.length||typedN?btn("copy","Copy as text"):""}${files?(keys.length?btn("backup","Save a backup"):"")+`<label class="btn">Open a backup<input type="file" accept=".json,application/json" class="sr"></label>`:""}</p></div><div class="main mine">${keys.length?keys.map(k=>{
  const d=inks.find(x=>x.k===k);
  return`<h3><a href="${href(k)}">${title(k)}</a></h3>${t[k]?`<p class="typed">${esc(t[k].t)}</p>`:""}<ul>${ms.filter(m=>m.k===k).map(m=>item(m,`<button type="button" data-del="${esc(m.id)}">Remove</button>`)).join("")}</ul><div class="thumbs" data-k="${esc(k)}">${d?d.pages.map((p,i)=>p.s.length?`<a href="${href(k)}" data-open="${i}" aria-label="Open sheet ${i+1}"></a>`:"").join(""):""}</div>`}).join(""):`<p>Nothing here yet. In any question, select some words to highlight them, or use Notes and Draw at the corner of the screen.</p>`}</div></div></section>`;
 colours();view.querySelectorAll("[data-open]").forEach(a=>a.append(picture(inks.find(x=>x.k===a.parentElement.dataset.k),+a.dataset.open,400)));
 view.querySelector("section").addEventListener("click",async e=>{
  const b=e.target.closest("[data-del],[data-do],[data-open]");if(!b)return;
  if(b.dataset.del){write(HK,marks().filter(x=>x.id!==b.dataset.del));return list()}
  if(b.dataset.open!=null){want={k:b.parentElement.dataset.k,i:+b.dataset.open};return}
  if(b.dataset.do==="backup")return save(new Blob([JSON.stringify({app:"tripura-notes",v:1,marks:ms,notes:t,ink:inks})],{type:"application/json"}),`tripura-notes-backup-${new Date().toISOString().slice(0,10)}.json`);
  const out=keys.filter(k=>t[k]||ms.some(m=>m.k===k)).map(k=>title(k).replace(/<[^>]+>/g,"")+"\n"+(t[k]?t[k].t+"\n":"")+ms.filter(m=>m.k===k).map(m=>"• "+(m.q||m.t)+(m.n?"\n  Note: "+m.n:"")).join("\n")).join("\n\n");
  try{await navigator.clipboard.writeText(out);say("Copied. Drawings are not part of the text.")}catch(_){say("This browser did not allow copying.")}
 });
 const f=view.querySelector("input[type=file]");
 if(f)f.addEventListener("change",async()=>{if(!f.files[0])return;try{await restore(JSON.parse(await f.files[0].text()));list()}catch(_){say("That file is not a Tripura notes backup. Nothing was changed.")}});
}
/* a backup only adds: nothing already in this browser is overwritten or removed */
async function restore(b){
 const okKey=k=>k===GEN||/^\d{1,2}\.\d{1,2}$/.test(k),str=x=>typeof x==="string";
 if(!b||b.app!=="tripura-notes"||!Array.isArray(b.marks)||!Array.isArray(b.ink)||!b.notes||typeof b.notes!=="object")throw new Error("not a backup");
 const line=s=>s&&Array.isArray(s.p)&&s.p.length>2&&s.p.length%3===0&&s.p.every(Number.isFinite);
 const good=b.ink.filter(d=>d&&okKey(d.k)&&Array.isArray(d.pages)).map(d=>({k:d.k,at:+d.at||0,bg:PAPERS.some(p=>p[0]===d.bg)?d.bg:"ruled",pages:d.pages.filter(p=>p&&Array.isArray(p.s)).map(p=>({s:p.s.filter(line).map(s=>({h:s.h?1:0,c:INK[s.c]?+s.c:0,w:Math.min(60,Math.max(1,+s.w||3)),p:s.p}))})).filter(p=>p.s.length)})).filter(d=>d.pages.length);
 const ms=marks(),have=new Set(ms.map(m=>m.id));
 const more=b.marks.filter(m=>m&&okKey(m.k)&&str(m.t)&&/^[a-z0-9]{4,24}$/.test(m.id)&&!have.has(m.id)).map(m=>({id:m.id,k:m.k,t:m.t,q:str(m.q)?m.q:m.t,s:Number.isFinite(m.s)?m.s:null,pre:str(m.pre)?m.pre:"",post:str(m.post)?m.post:"",c:COLS.some(c=>c[0]===m.c)?m.c:"y",n:str(m.n)?m.n:"",at:+m.at||0}));
 const t=texts();
 for(const k in b.notes){const n=b.notes[k];if(!okKey(k)||!n||!str(n.t))continue;if(!t[k])t[k]={t:n.t,at:+n.at||0};else if(!t[k].t.includes(n.t))t[k].t+="\n\n"+n.t}
 let ok=write(HK,ms.concat(more))&&write(TK,t);
 for(const d of good){
  const h=await inkGet(d.k);let put=d;
  if(h){const seen=new Set(h.pages.map(p=>JSON.stringify(p.s)));h.pages=h.pages.filter(p=>p.s.length).concat(d.pages.filter(p=>!seen.has(JSON.stringify(p.s))));put=h}
  ok=await inkPut(put)&&ok;
 }
 fill();await loadInk(cur);say(ok?"Backup added to the notes in this browser.":"Some of the backup could not be saved in this browser.");
}

/* ---------- called by the router ---------- */
function fill(){const t=texts()[cur];typed.value=t?t.t:"";side()}
async function pageChange(){
 saveTyped();hide();const n=$("note");cur=n?n.dataset.k:GEN;$("padfor").innerHTML=title(cur);status("");paint();fill();
 const w=want;want=null;if(!await loadInk(cur)||!w||w.k!==cur)return;
 pg=Math.min(w.i,doc.pages.length-1);tab("draw");show(true);redraw();
}
N.notes={page:pageChange,list};tab(pref.tab);bits();
})();
