/* Tripura: router, rendering, progress, formula sheet. Content lives in acts/*.js */
(()=>{
const $=id=>document.getElementById(id);
const esc=t=>String(t).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const LS={get(k,d){try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const WHO={d:"Deivyanshuu",v:"Bhagavān Viśvakarmā"};
const WHYL={"corruption":"corruption","poor engineering":"poor engineering","poor planning":"poor planning","bad materials":"bad materials","climate change":"climate change"};

/* the approved acts (curriculum/blueprint.md §1); planned chapter titles come from data/plan.js */
const ACTS=[
{t:"The empty plot",q:"Where do I even begin?",s:[["Engineering Mechanics","d"]],f:"Balance. A body is at peace when every pull on it is answered: ΣF = 0, ΣM = 0."},
{t:"Reading the land",q:"Where exactly is my land, and what lies under it?",s:[["Surveying","d"],["Engineering geology","d"]],f:"Knowing your place. Every measurement carries a small error; good surveying is knowing how big, and closing the loop."},
{t:"Listening to the ground",q:"Can this soil carry my home?",s:[["Geotechnical Engineering","d"]],f:"Patience. Saturated clay under load is curd hanging in muslin: the water leaves slowly, and only then does it firm up."},
{t:"What to build with",q:"What should my house be made of?",s:[["Building Materials","d"],["Material Science (GS)","d"]],f:"Nurture. Cement is like atta: too much water and the roti tears, too little and it won't bind. Concrete needs curing the way dough needs rest."},
{t:"How a body carries pain",q:"Why do some things break and others bend?",s:[["Strength of Materials","d"]],f:"Stress and resilience. Stress is load shared over area; elastic means you bounce back; past yield a mark stays."},
{t:"Sharing the load",q:"How do the parts of a building share what they carry?",s:[["Structural Analysis","d"]],f:"Support systems. Extra supports are friends you didn't strictly need until the day you did."},
{t:"What holds the city up",q:"What should the house stand on?",s:[["Foundation Engineering","d"]],f:"Trust. A foundation is the promise the building makes to the ground, and the ground has to agree."},
{t:"The skeleton in concrete and stone",q:"How do I make it strong enough, and not wastefully so?",s:[["RCC and Prestressed Concrete","d"],["Masonry","d"]],f:"Partnership. Concrete is brave under compression and cracks under tension; steel takes the tension."},
{t:"The skeleton in steel",q:"When is steel the better choice?",s:[["Steel Structures","d"]],f:"Joints. A steel frame is only as honest as its connections."},
{t:"Water that moves",q:"How do I bring water up the hill and down to every home?",s:[["Fluid Mechanics","d"],["Open Channel Flow","d"],["Hydraulic Machines","d"]],f:"A restless mind. Turbulence is a stream that can't settle; a hydraulic jump is an outburst that leaves the flow calm and deep."},
{t:"The river and the rain",q:"Will the river come back, and can it feed the fields instead?",s:[["Hydrology","d"],["Irrigation and Water Resources","d"]],f:"Memory. A river remembers its old path; good engineering listens before it trains."},
{t:"Clean water, clean city",q:"How do I keep the city healthy?",s:[["Environmental Engineering","d"],["Energy and Environment (GS)","d"]],f:"The city's kitchen and stomach. Treatment is washing vegetables before cooking; BOD is the hunger of microbes."},
{t:"Roads, rails, ports and runways",q:"How do people reach each other safely?",s:[["Highway","d"],["Railways, Airports, Harbours, Tunnels","d"]],f:"Seeing danger in time. Sight distance is the room a driver needs to notice, react and stop."},
{t:"Making it happen",q:"How do I finish all this, on time and honestly?",s:[["Construction Planning and Management","d"],["Project Management, Standards and Quality, Design-Drawing-Safety (GS)","d"]],f:"Cooking a wedding feast. The critical path is what can't wait; float is breathing room."},
{t:"The engineer as a citizen",q:"What kind of engineer should I be?",s:[["Ethics, ICT, Current Issues, Mathematics, Aptitude (GS)","d"]],f:"Conscience. Every number in this city was someone's safety."},
{t:"The river rises again",q:"Will Tripura hold?",s:[["Finale: every act at once","d"]],f:"Holding. A town is safe not because nothing goes wrong, but because each part was built for its loads and its people own their mistakes."}];
const PLAN=n=>(window.NAGAR_PLAN&&window.NAGAR_PLAN[n])||[];
ACTS.forEach((a,i)=>a.qs=PLAN(i+1));

const N=window.NAGAR={acts:{},sims:{},
 add(a,meta){N.acts[a]=Object.assign(N.acts[a]||{qs:[]},meta)},
 q(a,obj){(N.acts[a]||(N.acts[a]={qs:[]})).qs.push(obj)},
 sim(name,fn){N.sims[name]=fn},
 lessons:{},lesson(a,q,lines){N.lessons[a+"."+q]=lines},
 sheet(a,q,l,plan){const c=N.acts[a]&&N.acts[a].qs[q-1];if(!c)return;const n=(c.formulas||[]).length;c.formulas=[...(c.formulas||[]),...l];c.plan=plan.map(x=>typeof x==="number"?x+n:x)} /* plan: a text is a group heading, a number a formula, [n] the n-th table of the lesson, [html] a table of its own */, /* the rest of the formula sheet, from text/sheet.txt */
 /* story text kept beside the lessons; it replaces the same parts of the chapter */
 scene(a,q,o){const c=N.acts[a]&&N.acts[a].qs[q-1];if(!c)return;const {why,mistakes,...r}=o;Object.assign(c,r);
  (why||[]).forEach((t,i)=>{if(t!=="-"&&c.practice[i])c.practice[i].w=t});(mistakes||[]).forEach((t,i)=>{if(t!=="-"&&c.solved[i])c.solved[i].mistakes=t})}};

/* ---------- shared bits ---------- */
const view=()=>$("view");
const doneMap=()=>LS.get("nagar-done",{});
const qkey=(a,i)=>a+"."+(i+1);
const fmt=(v,n=1)=>Number(v).toLocaleString("en-IN",{maximumFractionDigits:n,minimumFractionDigits:n});
N.fmt=fmt;
const setNav=r=>document.querySelectorAll(".mast nav a").forEach(a=>{const on=a.dataset.r===r;a.toggleAttribute("aria-current",on);if(on){const n=a.parentNode;n.scrollLeft=a.offsetLeft-n.offsetLeft-(n.clientWidth-a.offsetWidth)/2}});

/* ---------- home ---------- */
const CALL=[[1,"Forces and balance"],[2,"Reading the land"],[3,"The ground"],[4,"Materials"],[5,"Stress and pain"],[6,"Load sharing"],[7,"Foundations"],[8,"Concrete and stone"],[9,"Steel"],[10,"Water that moves"],[11,"River and rain"],[12,"Clean water, clean air"],[13,"Roads, rails, ports"],[14,"Making it happen"],[15,"People and conscience"]];
function home(){
 setNav("home");
 const d=doneMap(),total=Object.values(N.acts).reduce((s,a)=>s+a.qs.length,0),dn=Object.keys(d).filter(k=>d[k]).length;
 const last=LS.get("nagar-last",null);
 view().innerHTML=`<div class="shell open"><div class="row"><div class="margin">Notes for ESE and GATE Civil</div><div class="main"><div>
<h1>Civil engineering, told as the story of one city</h1>
<p class="lede">Tripura is empty, worn down by corruption, careless engineering, poor planning, bad materials and a changing climate. Deivyanshuu M Singh, a young monk who serves wherever people suffer, sits in tapasya on its river ghat, and Bhagavān Viśvakarmā, the maker of the worlds, comes as teacher, guide and friend. Together they walk the town. Every broken wall, beam, pipe and road tells its story; every question opens a chapter with the exact theory, the IS code, worked numericals and practice; and every repair brings someone back.</p>
${last?`<a class="go" href="#act${last.a}-q${last.q}">Continue: Act ${last.a}, question ${last.q}</a>`:`<a class="go" href="#act1">Begin with Act 1</a>`}
</div>
<dl class="tblock" aria-label="Title block"><div><dt>Project</dt><dd>Tripura notes</dd></div><div><dt>Written</dt><dd>${total} questions</dd></div><div><dt>Understood</dt><dd>${dn} of ${total}</dd></div><div><dt>Scope</dt><dd>15 acts and a finale, 154 chapters</dd></div><div><dt>Sheets</dt><dd><a href="#sheet">Formulas</a>, <a href="#marks">Highlights</a></dd></div></dl>
</div></div></div>
${devAt("Home:",{note:DEV_NOTE})}
<div class="shell drawing"><div class="stage"><div class="fig"><svg id="citysvg" role="img" aria-label="Section drawing through the city, from the rock below to the people above. Each numbered callout opens the act that explains it."></svg></div><ol class="key" id="key" aria-label="Key to the drawing"></ol></div>
<div class="figcap"><p class="small">Section through Tripura, from the rock up to the people. Each callout is one act of the story; select one to open it. By the last act you will have built the whole city in your head.</p><p class="small num">Section A–A, not to scale</p></div></div>
<section id="acts"><div class="shell"><div class="row"><div class="margin"><h2>Fifteen acts, from an empty plot to a living city</h2></div><div class="main"><p class="intro">The acts follow the real order of building: know the land, know the ground, choose materials, understand load and pain, design the frame, then bring in water, health, roads and the people who keep it running.</p>
<div class="legend small"><span><i class="st d"></i>Written, open to read</span><span><i class="st w"></i>Being written</span></div></div></div>
${ACTS.map((a,i)=>{const n=i+1,ready=N.acts[n]&&N.acts[n].qs.length,[w1,...rest]=a.f.split(". ");
 return `<article class="act row${ready?" ready":""}"><div class="margin"><span class="n">${n}</span><span class="small">${n===16?"Finale":"Act "+n}</span></div><div class="main"><div><h3>${ready?`<a href="#act${n}">${a.t}</a>`:a.t}</h3><p class="asks">“${a.q}”</p><p class="feel"><b>${w1}.</b> ${rest.join(". ")}</p>${ready?`<a class="go" href="#act${n}">Open Act ${n}</a>`:""}</div><div><ol class="qs">${(ready?N.acts[n].qs.map(q=>q.t):a.qs).map(q=>`<li>${q}</li>`).join("")}</ol><ul class="subj" aria-label="Subjects">${a.s.map(s=>`<li><i class="st ${s[1]}" aria-hidden="true"></i>${s[0]}<span class="sr">, ${s[1]==="d"?"written":"being written"}</span></li>`).join("")}</ul></div></div></article>`}).join("")}
</div></section>`;
 $("key").innerHTML=[...CALL].sort((a,b)=>a[0]-b[0]).map(([n,t])=>`<li><a href="#act${n}" data-k="${n}"><span class="num">${n}</span>${t}</a></li>`).join("");
 cityEvents();
}
let roCity;
function drawCity(){const cs=$("citysvg");if(!cs)return;const W=cs.clientWidth,H=cs.clientHeight;if(!W||!H)return;
const narrow=W<600,D=W,g=H*.58,X=f=>f*D,Y=f=>f*H;
let s=`<defs><pattern id="pt" width="9" height="9" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r=".9" fill="var(--ink3)"/><circle cx="6.5" cy="6" r=".7" fill="var(--ink3)"/></pattern><pattern id="pc" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="8" stroke="var(--ink3)" stroke-width=".8"/></pattern><pattern id="pr" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0V10M0 0H10" stroke="var(--ink3)" stroke-width=".8"/></pattern><marker id="ar" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 1L10 5L0 9z" fill="var(--red)"/></marker></defs>`;
const t1=g+Y(.13),t2=g+Y(.27);
s+=`<rect x="0" y="${g}" width="${D}" height="${t1-g}" fill="url(#pt)" opacity=".7"/><rect x="0" y="${t1}" width="${D}" height="${t2-t1}" fill="url(#pc)" opacity=".7"/><rect x="0" y="${t2}" width="${D}" height="${H-t2}" fill="url(#pr)" opacity=".55"/><line x1="0" x2="${D}" y1="${t1}" y2="${t1}" stroke="var(--rule2)" stroke-dasharray="2 4"/><line x1="0" x2="${D}" y1="${t2}" y2="${t2}" stroke="var(--rule2)" stroke-dasharray="2 4"/>`;
const r1=X(.17),rd=Y(.1);
s+=`<path d="M0 ${g} H${r1} Q${r1/2+r1*.25} ${g+rd*1.4} 0 ${g+rd}Z" fill="var(--water-t)"/><path d="M${r1} ${g} Q${r1/2+r1*.25} ${g+rd*1.4} 0 ${g+rd}" fill="none" stroke="var(--ink)" stroke-width="1.2"/>`;
for(let i=0;i<3;i++)s+=`<path d="M${r1*.08} ${g+5+i*9} q8 -4 16 0 t16 0 t16 0" fill="none" stroke="var(--water)" stroke-width="1" opacity="${1-i*.25}"/>`;
s+=`<line x1="${r1}" x2="${D}" y1="${g}" y2="${g}" stroke="var(--ink)" stroke-width="1.6"/><path d="M${r1*.7} ${g+Y(.03)} H${X(.9)}" stroke="var(--water)" stroke-width="2" fill="none"/><path d="M${X(.2)} ${g+Y(.07)} H${X(.95)}" stroke="var(--ink2)" stroke-width="1.4" stroke-dasharray="7 4" fill="none"/>`;
const tx=X(.195),th=Y(.075);
s+=`<path d="M${tx} ${g-th} L${tx-th*.35} ${g} M${tx} ${g-th} L${tx+th*.35} ${g} M${tx} ${g-th} L${tx} ${g}" stroke="var(--ink)" stroke-width="1.1" fill="none"/><rect x="${tx-6}" y="${g-th-7}" width="12" height="6" fill="var(--paper)" stroke="var(--ink)"/>`;
const sh=Y(.052),B=narrow?[[.25,.37,3],[.42,.58,8],[.63,.76,5]]:[[.25,.35,3],[.40,.53,8],[.57,.69,5]];
const frame=(x0,x1,fl,walls)=>{const a=X(x0),b=X(x1),top=g-fl*sh;let o="";
if(walls)o+=`<rect x="${a}" y="${top}" width="${b-a}" height="${g-top}" fill="var(--paper)" stroke="var(--ink)" stroke-width="1.2"/>`;
for(let c=0;c<3;c++){const cx=a+(b-a)*(c+.5)/3;o+=`<line x1="${cx}" x2="${cx}" y1="${top}" y2="${g}" stroke="var(--ink)" stroke-width="${walls?.5:1.4}" ${walls?'stroke-dasharray="3 3"':''}/>`;}
for(let f=0;f<=fl;f++)o+=`<line x1="${a-(walls?0:3)}" x2="${b+(walls?0:3)}" y1="${top+f*sh}" y2="${top+f*sh}" stroke="var(--ink)" stroke-width="${f===0||!walls?2:1.4}"/>`;
if(walls)for(let f=0;f<fl;f++)for(let c=0;c<3;c++){const cx=a+(b-a)*(c+.5)/3,w=(b-a)/3*.32;o+=`<rect x="${cx-w/2+(b-a)/3*.25}" y="${top+f*sh+sh*.28}" width="${w}" height="${sh*.42}" fill="none" stroke="var(--ink3)" stroke-width=".8"/>`;}
return o;};
B.forEach(([a,b,fl])=>{s+=frame(a,b,fl,true);});
const [fA,fB,fC]=B;
[[fA,.05],[fC,.06]].forEach(([b,dp])=>{const a=X(b[0]),c=X(b[1]);for(let k=0;k<2;k++){const cx=k?c-12:a+12;s+=`<line x1="${cx}" x2="${cx}" y1="${g}" y2="${g+Y(dp)}" stroke="var(--ink)" stroke-width="1.6"/><rect x="${cx-12}" y="${g+Y(dp)}" width="24" height="6" fill="var(--paper)" stroke="var(--ink)"/>`;}});
const pa=X(fB[0]),pb=X(fB[1]);s+=`<rect x="${pa-4}" y="${g}" width="${pb-pa+8}" height="8" fill="var(--paper)" stroke="var(--ink)"/>`;
for(let k=0;k<4;k++){const px=pa+(pb-pa)*(k+.5)/4;s+=`<line x1="${px}" x2="${px}" y1="${g+8}" y2="${t2+Y(.06)}" stroke="var(--ink)" stroke-width="2"/>`;}
const uc=narrow?[.80,.9]:[.73,.82];s+=frame(uc[0],uc[1],3,false);
const mx=X(uc[1])+X(.03),mt=g-Y(.5);
s+=`<path d="M${mx-4} ${g} V${mt} M${mx+4} ${g} V${mt}" stroke="var(--red)" stroke-width="1.2"/>`;
for(let y=g;y>mt+8;y-=14)s+=`<path d="M${mx-4} ${y} L${mx+4} ${y-14}" stroke="var(--red)" stroke-width=".8"/>`;
const jl=X(uc[0])-X(.04);s+=`<path d="M${jl} ${mt} H${mx+X(.05)} M${mx} ${mt-16} L${jl+20} ${mt} M${mx} ${mt-16} L${mx+X(.05)} ${mt}" stroke="var(--red)" stroke-width="1.2" fill="none"/><line x1="${jl+30}" x2="${jl+30}" y1="${mt}" y2="${g-3*sh-24}" stroke="var(--red)" stroke-width=".8"/><rect x="${jl+24}" y="${g-3*sh-24}" width="12" height="8" fill="var(--red)"/>`;
const bx=X(uc[0])-28;for(let r=0;r<3;r++)for(let c=0;c<3-r;c++)s+=`<rect x="${bx+c*8+r*4}" y="${g-6-r*6}" width="8" height="6" fill="var(--paper)" stroke="var(--ink)" stroke-width=".8"/>`;
const ca=X(fC[0]),cb=X(fC[1]),ctop=g-fC[2]*sh;for(let k=0;k<4;k++){const ax=ca+(cb-ca)*(k+.5)/4;s+=`<line x1="${ax}" x2="${ax}" y1="${ctop-26}" y2="${ctop-3}" stroke="var(--red)" stroke-width="1.2" marker-end="url(#ar)"/>`;}
const ra=narrow?X(.93):X(.88);s+=`<rect x="${ra}" y="${g-4}" width="${D-ra}" height="4" fill="var(--ink)"/><rect x="${ra}" y="${g}" width="${D-ra}" height="7" fill="url(#pt)" stroke="var(--ink)" stroke-width=".6"/><rect x="${ra}" y="${g+7}" width="${D-ra}" height="9" fill="url(#pc)" stroke="var(--ink)" stroke-width=".6"/>`;
const ppl=[X(narrow?.385:.37),X(narrow?.6:.555),X(narrow?.605:.563)];ppl.forEach((px,k)=>{const h=k===2?13:18;s+=`<circle cx="${px}" cy="${g-h-3}" r="3" fill="var(--ink)"/><path d="M${px} ${g-h} V${g-h*.45} M${px} ${g-h*.45} L${px-3} ${g} M${px} ${g-h*.45} L${px+3} ${g} M${px-4} ${g-h*.75} H${px+4}" stroke="var(--ink)" stroke-width="1.2" fill="none"/>`;});
const ax0=X(.52),ay=Y(.1);s+=`<path d="M${ax0} ${ay} q12 -8 24 0 t24 0 t24 0 M${ax0+14} ${ay+12} q12 -8 24 0 t24 0" stroke="var(--ink3)" stroke-width="1" fill="none"/>`;
const T={1:[(ca+cb)/2,ctop-14],2:[tx,g-th],3:[X(.3),t1+Y(.06)],4:[bx+10,g-12],5:[X((fA[0]+fA[1])/2),g-1.6*sh],6:[X((fB[0]+fB[1])/2),g-5.5*sh],7:[X((fB[0]+fB[1])/2),t1+Y(.02)],8:[X((uc[0]+uc[1])/2),g-2*sh],9:[mx,mt+30],10:[X(.62),g+Y(.03)],11:[r1*.45,g+rd*.5],12:[ax0+36,ay],13:[(ra+D)/2,g+6],14:[jl+30,g-3*sh-34],15:[ppl[0],g-12]};
CALL.map(([n,t])=>({n,t,x:T[n][0],y:T[n][1]})).sort((a,b)=>a.y-b.y).forEach(p=>{s+=`<g class="callout" data-k="${p.n}" tabindex="0" role="link" aria-label="Act ${p.n}: ${p.t}"><circle cx="${p.x}" cy="${p.y}" r="10" fill="var(--paper)" stroke="var(--red)" stroke-width="1.2"/><text x="${p.x}" y="${p.y+4}" text-anchor="middle" fill="var(--red)" style="font-size:12px">${p.n}</text></g>`;});
cs.innerHTML=s;}
function cityEvents(){const cs=$("citysvg"),key=$("key");
 if(roCity)roCity.disconnect();roCity=new ResizeObserver(drawCity);roCity.observe(cs);
 const hot=(k,on)=>document.querySelectorAll(`[data-k="${k}"]`).forEach(e=>e.classList.toggle("hot",on));
 [key,cs].forEach(el=>{el.addEventListener("mouseover",e=>{const t=e.target.closest("[data-k]");if(t)hot(t.dataset.k,true)});el.addEventListener("mouseout",e=>{const t=e.target.closest("[data-k]");if(t)hot(t.dataset.k,false)})});
 cs.addEventListener("click",e=>{const l=e.target.closest(".callout");if(l)location.hash="#act"+l.dataset.k});
 cs.addEventListener("keydown",e=>{const l=e.target.closest(".callout");if(l&&(e.key==="Enter"||e.key===" ")){e.preventDefault();location.hash="#act"+l.dataset.k}});
}

/* ---------- devotional verses (data: data/devotional.js, built from _build/devotional) ---------- */
const TRS=t=>/Rigveda/.test(t)?"tr. Griffith (1896)":/Atharvaveda/.test(t)?"tr. Griffith (1895–96)":/Müller/.test(t)?"tr. Max Müller (1884)":/made for Tripura/.test(t)?"literal translation made for Tripura":"";
const ARCH=`<svg class="arch" viewBox="0 0 160 28" aria-hidden="true"><path d="M8 27V17 Q8 9 18 9 Q24 9 26 4 Q28 9 34 9 Q44 9 50 5 Q62 -1 80 1 Q98 -1 110 5 Q116 9 126 9 Q132 9 134 4 Q136 9 142 9 Q152 9 152 17V27" fill="none" stroke="currentColor" stroke-width="1"/><path d="M0 27H160" stroke="currentColor" stroke-width="1"/></svg>`;
function verse(id,minor){const D=window.NAGAR_DEV,v=D&&D.items[id];if(!v)return"";const br=s=>esc(s).replace(/\n/g,"<br>");
 return `<figure class="dev-v${minor?" minor":""}"><p class="sa" lang="sa"><span class="acc">${br(v.sa)}</span><span class="pl">${br(v.sa_plain)}</span></p><p class="ia" lang="sa-Latn">${br(v.iast)}</p><p class="en">${br(v.en)}</p>
<figcaption>${esc(v.ref)}, ${esc(v.deity)}, ${TRS(v.translator)}<details><summary>About this verse</summary><p>${esc(v.cls)}. Sanskrit: <a href="${encodeURI(v.src_sa)}">Wikisource</a>. Translation: ${esc(v.translator)}${v.src_en?` (<a href="${v.src_en}">online copy</a>)`:""}.${v.notes?" "+esc(v.notes):""}</p></details></figcaption></figure>`;}
function devAt(prefix,{note,minorFrom=1}={}){const D=window.NAGAR_DEV;if(!D)return"";const keys=Object.keys(D.place).filter(k=>k.startsWith(prefix));if(!keys.length)return"";
 const ids=keys.flatMap(k=>D.place[k]);
 return `<aside class="dev" aria-label="Verse">${ARCH}${ids.map((id,i)=>verse(id,i>=minorFrom)).join("")}${note?`<p class="dev-note">${note}</p>`:""}<button class="dev-acc" type="button" aria-pressed="false">Hide Vedic accent marks</button></aside>`;}
document.addEventListener("click",e=>{const b=e.target.closest(".dev-acc");if(!b)return;const on=document.documentElement.classList.toggle("noacc");document.querySelectorAll(".dev-acc").forEach(x=>{x.setAttribute("aria-pressed",on);x.textContent=on?"Show Vedic accent marks":"Hide Vedic accent marks"});LS.set("nagar-noacc",on)});
const DEV_NOTE="These verses express reverence for knowledge, craft and the people a structure will shelter. They do not check a design. A building stands because its loads, materials, soil and details were understood and verified; the prayer asks that we do that work well.";

/* ---------- act page ---------- */
const actName=m=>m===16?"Finale":"Act "+m;
function actPager(n){const p=ACTS[n-2],x=ACTS[n];return `<nav class="pager" aria-label="Acts">${p?`<a href="#act${n-1}"><small>Previous: ${actName(n-1)}</small><span>${p.t}</span></a>`:""}${x?`<a class="nx" href="#act${n+1}"><small>Next: ${actName(n+1)}</small><span>${x.t}</span></a>`:""}</nav>`}
function actStrip(n){return `<nav class="actstrip" aria-label="All acts">${ACTS.map((a,i)=>`<a href="#act${i+1}"${i+1===n?' aria-current="page"':""} title="${actName(i+1)}: ${a.t}">${i===15?"F":i+1}</a>`).join("")}</nav>`}
/* the end of an act: each chapter in a few words, and a test with questions from all of them */
const plainText=h=>{const e=document.createElement("div");e.innerHTML=h||"";return e.textContent.replace(/\s+/g," ").trim()};
const firstWords=h=>{const s=plainText(h).split(/(?<=[a-z\d)][.!?]) (?=[A-Z])/);let t=s[0]||"";for(let i=1;i<s.length&&(t+" "+s[i]).length<230;i++)t+=" "+s[i];return t};
const pool=(data,n)=>data.qs.flatMap((q,i)=>(N.prac(n+"."+(i+1),q.practice)||[]).map((x,j)=>({...x,ch:i+1,j})));
function recap(n,data){const P=pool(data,n);return `<section><div class="shell row"><div class="margin"><h2>The act in short</h2></div><div class="main"><dl class="recap">${data.qs.map((q,i)=>`<div><dt><a href="#act${n}-q${i+1}">${n}.${i+1} ${q.short||q.t}</a></dt><dd>${esc(firstWords(q.feeling))}</dd></div>`).join("")}</dl></div></div></section>
${P.length>5?`<section><div class="shell row"><div class="margin"><h2>Mixed test</h2><p class="small" style="margin-top:8px">Questions from all chapters of this act, in a new order each time.</p></div><div class="main"><button class="btn" type="button" id="mixbtn">Start with ${Math.min(10,P.length)} questions</button><p class="score" aria-live="polite"></p><div class="quiz mixed" id="mixed"></div></div></div></section>`:""}`}
function mixed(n){const P=pool(N.acts[n],n);for(let i=P.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[P[i],P[j]]=[P[j],P[i]]}
 const L=P.slice(0,10).map(x=>({...x,id:qkey(n,x.ch-1)+"."+x.j,src:`<a href="#act${n}-q${x.ch}">${n}.${x.ch}</a>`}));
 $("mixed").innerHTML=quizHTML(L,"",true);N.subs($("mixed"));$("mixbtn").textContent="New questions";document.querySelector(".score").textContent=""}
new MutationObserver(()=>{const m=$("mixed");if(!m||!m.children.length)return;const q=[...m.children],d=q.filter(x=>x.classList.contains("done")),r=d.filter(x=>x.querySelector("button.ok")&&!x.querySelector("button.no")&&!/^Answer:/.test(x.querySelector(".why").textContent)).length,t=d.length?`${r} right out of ${d.length} answered`+(d.length===q.length?". That was all.":""):"";const s=document.querySelector(".score");if(s&&s.textContent!==t)s.textContent=t}).observe(document.getElementById("view"),{subtree:true,attributes:true,attributeFilter:["class"]});

/* ---------- search ---------- */
const norm=t=>t.normalize("NFD").replace(/[\u0300-\u036f_]/g,"").normalize("NFKC").toLowerCase();
let IDX=null;
function index(){if(IDX)return IDX;IDX=[];const strip=h=>h.replace(PLACE,"$4").replace(/\[\[([\w-]+)\]\]/g,(m,x)=>figs()[x]?figs()[x].n:"").replace(/<\/(?:p|li|td|th|tr|h\d|div|caption)>|<br>/g,"\n").replace(/<su[bp]>|<\/su[bp]>/g,"").replace(/<[^>]+>/g," ").replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/&amp;/g,"&");
 for(const a in N.acts)N.acts[a].qs.forEach((q,i)=>{const k=a+"."+(i+1),E=[],add=(w,h)=>strip(h||"").split("\n").forEach(t=>{t=t.replace(/\s+/g," ").trim();if(t.length>1)E.push([w,t,norm(t)])});
  add(100,q.t);add(60,q.short);add(30,q.sub);(N.lessons[k]||[]).forEach(([w,t,c])=>{if(w==="h")add(40,t);else if(w==="g")add(12,c);else if("svdnbt".includes(w))add(w==="b"?10:6,w==="s"?c:t)});(q.formulas||[]).forEach(f=>add(14,f[0]+": "+f[1]));add(5,q.theory);(q.solved||[]).forEach(s=>add(8,s.t));IDX.push({k,a:+a,q:i+1,t:q.t,s:q.short||"",E})});return IDX}
function find(v){const W=norm(v).split(/\s+/).filter(Boolean);if(!W.length||norm(v).trim().length<2)return null;
 const edge=(t,w)=>{let b=0,i=-1;while((i=t.indexOf(w,i+1))>=0){const l=i===0||!/[\p{L}\d]/u.test(t[i-1]),r=!/^(?:s|es)?[\p{L}\d]/u.test(t.slice(i+w.length))||/^(?:s|es)(?![\p{L}\d])/u.test(t.slice(i+w.length));b=Math.max(b,l&&r?1:l?.4:.2)}return b};
 const R=[];index().forEach(c=>{const H=[];c.E.forEach(([w,t,n])=>{let s=w;for(const x of W){const e=edge(n,x);if(!e){s=0;break}s*=e}if(s>.8)H.push([s,t])});if(c.k===v.trim())H.push([500,c.t]);if(H.length){H.sort((x,y)=>y[0]-x[0]);R.push({c,H,s:H[0][0]*3+H.slice(0,12).reduce((x,y)=>x+y[0],0)})}});
 return R.sort((x,y)=>y.s-x.s)}
const hit=(t,v)=>{const W=norm(v).split(/\s+/).filter(Boolean),n=[...t].map(c=>norm(c)).join("").length===t.length?norm(t):t.toLowerCase();let p=Math.max(0,Math.min(...W.map(w=>{const i=n.indexOf(w);return i<0?0:i}))-60);if(p)p=t.indexOf(" ",p)+1;const cut=t.slice(p,p+190),m=norm(cut);let o="",i=0;if(m.length!==cut.length)return(p?"… ":"")+esc(cut)+(p+190<t.length?" …":"");
 const M=[];W.forEach(w=>{let j=-1;while((j=m.indexOf(w,j+1))>=0)M.push([j,j+w.length])});M.sort((x,y)=>x[0]-y[0]);M.forEach(([a,b])=>{if(a<i)return;o+=esc(cut.slice(i,a))+"<mark>"+esc(cut.slice(a,b))+"</mark>";i=b});return(p?"… ":"")+o+esc(cut.slice(i))+(p+190<t.length?" …":"")};
function searchPage(){setNav("search");let v="";try{v=sessionStorage.getItem("nagar-search")||""}catch(e){}
 view().innerHTML=`<section style="border:0"><div class="shell row"><div class="margin"><h2>Search</h2><p class="small" style="margin-top:8px">Looks through titles, lessons, theory and formulas of all chapters.</p></div><div class="main"><label class="sbox"><span class="small">Word, topic or chapter number</span><input id="sq" type="search" autocomplete="off" value="${esc(v)}"></label><p class="small" id="sn" aria-live="polite"></p><div id="sr"></div></div></div></section>`;
 const I=$("sq"),go=()=>{const v=I.value;try{sessionStorage.setItem("nagar-search",v)}catch(e){}const R=find(v);if(!R){$("sn").textContent="";$("sr").innerHTML="";return}
  $("sn").textContent=R.length?`${R.length} ${R.length===1?"chapter":"chapters"}${R.length>25?", the best 25 are shown":""}`:"Nothing found. Try a shorter word.";
  $("sr").innerHTML=R.slice(0,25).map(r=>`<div class="sres"><h3><a href="#act${r.c.a}-q${r.c.q}">${r.c.k} ${esc(plainText(r.c.t))}</a></h3><ul>${r.H.filter(h=>h[1]!==r.c.t).slice(0,3).map(h=>`<li><a href="#act${r.c.a}-q${r.c.q}" data-find="${esc(h[1])}">${hit(h[1],v)}</a></li>`).join("")}</ul></div>`).join("")};
 let t;I.oninput=()=>{clearTimeout(t);t=setTimeout(go,150)};go();scrollTo(0,0);I.focus({preventScroll:true})}
let goal="";document.addEventListener("click",e=>{const a=e.target.closest("[data-find]");if(a)goal=a.dataset.find});
function toGoal(){if(!goal)return;const sq=t=>norm(t).replace(/[^\p{L}\d]/gu,""),g=sq(goal).slice(0,70);goal="";if(!g)return;
 const e=[...view().querySelectorAll("#note h1,#note h4,#note .line>span:last-child,#note .bl,#note .board,#note figcaption,#note caption,#note td,#note li,#note p")].find(x=>sq(x.textContent).includes(g));if(!e)return;
 const d=e.closest("details");if(d)d.open=true;e.scrollIntoView({block:"center"});e.classList.add("found");setTimeout(()=>e.classList.remove("found"),2600)}
{const nav=document.querySelector(".mast nav"),m=nav&&nav.querySelector('[data-r="marks"]');if(m&&!nav.querySelector('[data-r="search"]')){const a=document.createElement("a");a.href="#search";a.dataset.r="search";a.textContent="Search";m.before(a)}}

function actPage(n){
 setNav("act");
 const A=ACTS[n-1],data=N.acts[n];if(!A){return home()}
 const d=doneMap();
 const ready=data&&data.qs.length;
 const toc=ready?data.qs.map((q,i)=>`<li><a href="#act${n}-q${i+1}"><span><b>${q.t}</b><small>${q.sub}</small></span><span class="tick${d[qkey(n,i)]?" on":""}">${d[qkey(n,i)]?"Understood":""}</span></a></li>`).join("")+(data.soon||[]).map(t=>`<li class="soon"><a tabindex="-1" aria-disabled="true"><span><b>${t}</b><small>Being written</small></span><span class="tick"></span></a></li>`).join("")
  :A.qs.map(t=>`<li class="soon"><a tabindex="-1" aria-disabled="true"><span><b>${t}</b><small>Being written</small></span><span class="tick"></span></a></li>`).join("");
 view().innerHTML=`<div class="shell acthead"><div class="row"><div class="margin"><span class="n">${n}</span><p class="small">${n===16?"Finale":"Act "+n+" of 15"}<br>${A.s.map(s=>s[0]).join(", ")}</p></div><div class="main">${actStrip(n)}<h1>${A.t}</h1><p class="lede">“${A.q}”</p></div></div></div>
${devAt(`Act ${n} opener`)}
<section><div class="shell row"><div class="margin"><h2>${ready?"Before the first question":"This act is being written"}</h2></div><div class="main"><div class="prologue">${ready&&data.prologue?data.prologue:`<p>${A.f}</p>`}</div></div></div></section>
${n===1?devAt("Prologue"):""}
<section><div class="shell row"><div class="margin"><h2>Questions in this act</h2><p class="small" style="margin-top:8px">${ready?`${data.qs.filter((q,i)=>d[qkey(n,i)]).length} of ${data.qs.length} understood`:""}</p></div><div class="main"><ol class="toc">${toc}</ol>${ready?`<a class="go" href="#act${n}-q1">Start with question 1</a>`:""}</div></div></section>
${ready?recap(n,data):""}
<div class="shell row"><div class="margin"></div><div class="main">${actPager(n)}</div></div>`;
 const mb=$("mixbtn");if(mb)mb.onclick=()=>mixed(n);
 scrollTo(0,0);
}

/* ---------- question page ---------- */
const credit=P=>`Photo: <a href="${P.page}">${P.title}</a>, ${P.author}, ${P.licUrl?`<a href="${P.licUrl}">${P.lic}</a>`:P.lic}, via Wikimedia Commons.`;
const photo=(k,cap,lb,key)=>{const P=window.NAGAR_PHOTOS&&NAGAR_PHOTOS[k];return P?`<figure class="lfig lpic" data-key="${key||""}"><img src="${P.src}" alt="${esc(P.shows)}" loading="lazy"><figcaption>${lb||""}${cap||P.shows} <span class="cr">${credit(P)}</span></figcaption></figure>`:""};
const part=(h,body)=>body?`<div class="part"><h3>${h}</h3>${body}</div>`:"";
const LVL={basic:"Basic",pre:"Prelims level",main:"Mains level",hard:"Prelims level, harder"};
const lvl=l=>l?`<span class="lvl lvl-${l}">${LVL[l]||l}</span>`:"";
function quizHTML(list,k,fresh){const res=fresh?{}:LS.get("nagar-quiz",{});
 return list.map((x,i)=>{const id=x.id||k+"."+i,r=res[id];return `<div class="q${r!=null?" done":""}" data-id="${id}" data-a="${x.a}"><p><span class="num">Q${i+1}</span>${x.yr?`<span class="lvl lvl-yr">${x.yr}</span>`:lvl(x.level==="main"?"hard":x.level)}${x.ar?`<span class="lvl">Assertion–reason</span>`:""}${x.q}${x.src?`<span class="src">${x.src}</span>`:""}</p>${x.f&&window.FIG&&FIG[x.f]?`<figure class="lfig fit">${FIG[x.f]}</figure>`:""}<div class="opts${x.o.some(o=>o.length>60)?" long":""}">${x.o.map((o,j)=>`<button type="button" data-o="${j}" class="${r!=null&&j===x.a?"ok":""}${r!=null&&r===j&&j!==x.a?"no":""}"><span>${"abcd"[j]}</span><i>${o}</i></button>`).join("")}</div>${r==null?`<p class="qs"><button type="button" class="btn alt" data-show>I don't know, show the solution</button></p>`:""}<p class="why">${r===-1?`<b>Answer: ${"abcd"[x.a]}.</b> `:""}<span class="wx">${x.w}</span></p></div>`}).join("")}
/* worked examples: new structured form (req present) or the older rows form */
function solvedHTML(list,k){return list.map((s,i)=>{
 const head=`<h4>${list.length>1?`Example ${i+1}. `:""}${s.t}${lvl(s.level)}</h4>`;
 const nl=x=>x.replace(/(?<!&\w{2,4}); (?![^(\[]*[)\]])/g,"<br>");
 const table=`<div class="tbl steps"><table><thead><tr><th>Step</th><th>Working</th><th class="r">Result</th></tr></thead><tbody>${s.rows.map(r=>`<tr><td>${r[0]}</td><td class="f">${nl(r[1])}</td><td class="r">${nl(r[2])}</td></tr>`).join("")}</tbody></table></div>`;
 if(!s.req)return head+(s.given?`<p class="given">${s.given}</p>`:"")+N.exFold(k,s)+table+(s.after?`<p>${s.after}</p>`:"");
 return `<div class="ex">${head}<dl class="exmeta"><div><dt>Given</dt><dd>${s.given}</dd></div><div><dt>Required</dt><dd>${s.req}</dd></div>${s.assume?`<div><dt>Assumptions</dt><dd>${s.assume}</dd></div>`:""}${s.eq?`<div><dt>Governing equations</dt><dd class="f">${s.eq}</dd></div>`:""}</dl>${N.exFold(k,s)}${table}
<p class="ans"><b>Answer.</b> <span class="wx">${s.answer}</span></p>${s.meaning?`<p><b>What it means.</b> <span class="wx">${s.meaning}</span></p>`:""}${s.mistakes?`<p class="trap"><b>Common mistakes.</b> <span class="wx">${s.mistakes}</span></p>`:""}</div>`;}).join("")}
function derivHTML(list){return list.map(d=>`<details class="deriv"${d.open?" open":""}><summary>${N.nice("",d.t)}</summary>${d.pre?`<p>${d.pre}</p>`:""}<ol>${d.steps.map(x=>`<li>${x}</li>`).join("")}</ol>${d.res?`<div class="eq">${N.nice("",d.res)}</div>`:""}${d.check?`<p class="small">Dimensional check: ${d.check}</p>`:""}</details>`).join("")}
const KIND={mandatory:"Code requires",advisory:"Code permits / recommends",summary:"Companion summary, not code text",unavailable:"Code text not available on disk"};
/* Drawings, interactives and videos have numbers. In the texts [[key]] becomes a link such as "Figure 8.6.2" */
const REFS=true;
let FREG=null;
function figs(){if(FREG)return FREG;FREG={};const key=new Map(Object.entries(window.FIG||{}).map(([k,v])=>[v,k]));
 for(const k in N.lessons){const c={};N.lessons[k].forEach(([w,t])=>{const T={g:"Figure",p:"Figure",s:"Interactive",y:"Video"}[w];if(!T)return;c[T]=(c[T]||0)+1;const id=w==="g"?key.get(t):t;if(id&&!FREG[id])FREG[id]={k,n:`${T} ${k}.${c[T]}`}})}return FREG}
/* [[12.4#heading|words]] is a link that opens that chapter at this heading */
const PLACE=/\[\[(\d+)\.(\d+)#([^|\]]+)\|([^\]]+)\]\]/g;
const figRefs=(h,here)=>h.replace(PLACE,(m,a,c,head,w)=>`<a class="fref" href="#act${a}-q${c}" data-fig="h:${esc(head)}">${w}</a>`).replace(/\[\[([\w-]+)\]\]/g,(m,id)=>{const f=figs()[id];if(!f){console.error("no drawing",id);return ""}return `<a class="fref" href="#act${f.k.replace(".","-q")}" data-fig="${id}">${f.n}</a>`});
N.figMiss=()=>{const o=[],all=JSON.stringify([N.lessons,N.acts]);for(const m of all.matchAll(/\[\[([\w-]+)\]\]/g))if(!figs()[m[1]])o.push(m[1]);return o};
let goFig="",backY=null;
function toFig(id){const e=id.startsWith("h:")?[...view().querySelectorAll(".lesson h4")].find(x=>x.textContent.trim()===id.slice(2)):view().querySelector(`[data-key="${id}"]`);if(!e)return;const d=e.closest("details");if(d)d.open=true;e.scrollIntoView({block:"start"});scrollBy(0,-90);e.classList.add("found");setTimeout(()=>e.classList.remove("found"),2200)}
document.addEventListener("click",e=>{const a=e.target.closest(".fref");if(!a)return;if(a.getAttribute("href")!==location.hash){goFig=a.dataset.fig;return}e.preventDefault();backY=scrollY;toFig(a.dataset.fig);let b=$("figback");if(!b){b=document.createElement("button");b.id="figback";b.type="button";b.className="btn";b.textContent="Back to the text";document.body.append(b);b.onclick=()=>{if(backY!=null)scrollTo(0,backY);b.hidden=true}}b.hidden=false});
function qPage(n,qi){
 const data=N.acts[n];if(!data||!data.qs[qi-1])return actPage(n);
 setNav("act");
 const Q=data.qs[qi-1],k=qkey(n,qi-1),d=doneMap(),A=ACTS[n-1];
 LS.set("nagar-last",{a:n,q:qi});
 const PH=Q.walk&&Q.walk.photo&&window.NAGAR_PHOTOS?NAGAR_PHOTOS[Q.walk.photo]:null;
 const PL=!PH&&Q.walk&&Q.walk.plain,DD=!PH&&!PL&&window.DIA?DIA[`${n}.${qi}`]:null;
 const walk=Q.walk?`<figure class="walk${PH?" hasphoto":PL?" plain":DD?" hasdia":""}">${PL?"":`<div class="wfig">`}${PH?`<img src="${PH.src}" alt="${esc(PH.shows)}" loading="lazy">`:DD?DG.svg(DD.svg):PL?"":(window.SKETCH?SKETCH(Q.walk.sk):"")}${PL?"":"</div>"}<figcaption><span class="wk">On the walk: ${Q.walk.place}</span><span>${Q.walk.sees}</span>${Q.walk.why&&Q.walk.why.length?`<span class="whyt">Why it failed: ${Q.walk.why.map(w=>`<b>${WHYL[w]||w}</b>`).join(" ")}</span>`:""}${PH?`<span class="pnote"><b>Real example:</b> ${PH.shows} ${credit(PH)}</span>`:DD?`<span class="pnote"><b>Diagram:</b> ${DD.cap}</span>`:PL?"":`<span class="pnote">Drawing for now; a photograph of a real failure of this kind will replace it.</span>`}</figcaption></figure>`:"";
 const ending=(Q.relief||Q.blessing)?`<div class="ending">${Q.relief?`<p><span class="tag rel">Relief</span>${Q.relief}</p>`:""}${Q.blessing?`<p><span class="tag bless">Blessing</span>${Q.blessing}</p>`:""}</div>`:"";
 /* a YouTube video is loaded only after a click; inside claude.ai, where players are blocked, there is only the link */
 const video=(id,cap,key)=>`<figure class="yt" data-yt="${id}" data-key="${key||""}"><div class="ytbox">${/claude|anthropic/.test(location.hostname+document.referrer)&&!/github\.io$/.test(location.hostname)?"":`<button type="button" class="btn">Play the video here</button>`}<a href="https://www.youtube.com/watch?v=${id}" target="_blank" rel="noopener">Open it on YouTube</a></div>${cap?`<figcaption>${cap}</figcaption>`:""}</figure>`;
 /* n narration, d and v speakers, b formula, h heading, g figure; a speaker's name is not repeated while they keep talking */
 const cnt={},label=(w,t)=>{const T={g:"Figure",p:"Figure",s:"Interactive",y:"Video"}[w];if(!REFS||!N.inLesson)return["",""];cnt[T]=(cnt[T]||0)+1;return[`<b class="fnum">${T} ${n}.${qi}.${cnt[T]}</b> `,w==="g"?(Object.keys(window.FIG).find(k=>FIG[k]===t)||""):t]};
 const script=list=>{let last="";return list.map(([w,t,cap])=>{if(w==="b")return `<div class="board">${t.includes("\n")?t.split("\n").map(x=>`<span class="bl">${x}</span>`).join("\n"):t}</div>`;if(w==="t"){last="";return `<div class="tbl ltab">${t}</div>`}const [lb,key]="gpsy".includes(w)?label(w,t):["",""],cp=cap?lb+cap:lb;if(w==="g")return `<figure class="lfig" data-key="${key}">${t}${cp?`<figcaption>${cp}</figcaption>`:""}</figure>`;if(w==="p")return photo(t,cap,lb,key);if(w==="s")return `<div data-key="${key}"><div class="sim wide" data-sim="${t}"></div>${cp?`<p class="small simnote">${cp}</p>`:""}</div>`;if(w==="y")return video(t,cp,key);if(w==="h"||w==="n"){last="";return w==="h"?`<h4>${t}</h4>`:`<p class="line n">${t}</p>`}
  const same=last===w;last=w;return `<p class="line"><span class="who${w==="v"?" k":""}"${w==="v"?' title="Bhagavān Viśvakarmā"':""}>${same?"":WHO[w]}</span><span>${t}</span></p>`}).join("")};
 const talk=script(Q.talk);
 const LL=N.lessons[n+"."+qi];
 N.inLesson=true;const lesson=LL?`<div class="lesson">${script(LL)}</div>`:"";N.inLesson=false;
 const voice=Q.voice?`<figure class="voice"><figcaption>${Q.voice.who}</figcaption><blockquote>${Q.voice.text}</blockquote></figure>`:"";
 const code=Q.code&&Q.code.length?Q.code.map(c=>`<div class="clause"><cite>${c.cite}${c.kind?` (<span class="kind">${KIND[c.kind]||c.kind}</span>)`:""}</cite>${c.text}</div>`).join("")+(Q.codeNote?`<p>${Q.codeNote}</p>`:""):"";
 const sim=Q.sim?`<div class="sim" data-sim="${Q.sim.name}"></div>${Q.sim.cap?`<p class="small">${Q.sim.cap}</p>`:""}`:"";
 const prev=qi>1?data.qs[qi-2]:null,next=data.qs[qi]||null;
 view().innerHTML=figRefs(`<div class="shell qpage"><div class="row"><div class="margin"><dl class="meta">
<div><dt>${n===16?"Finale":"Act "+n}: ${A.t}</dt><dd>Question ${qi} of ${data.qs.length}</dd></div>
${Q.builds?`<div><dt>Builds on</dt><dd>${N.refs(Q.builds,n+qi/100)}</dd></div>`:""}
${Q.leads?`<div><dt>Leads to</dt><dd>${N.refs(Q.leads)}</dd></div>`:""}
<div class="onpage"><dt>On this page</dt><dd><details><summary>Show the headings</summary><ul></ul></details></dd></div>
<div class="tocwrap"><dt>In this act</dt><dd><ol>${data.qs.map((q,i)=>`<li><a href="#act${n}-q${i+1}"${i===qi-1?' aria-current="page"':""} class="${d[qkey(n,i)]?"on":""}"><span class="num">${String(i+1).padStart(2,"0")}</span>${q.short||q.t}</a></li>`).join("")}</ol></dd></div>
</dl></div>
<article class="qart" id="note" data-k="${k}">
<p class="kicker">${n===16?"Finale":"Act "+n+", question "+qi}</p>
<h1>${Q.t}</h1><p class="sub">${Q.sub}</p>
${walk}
${talk}
${part("Bhagavān Śrī Viśvakarmā teaches",lesson)}
${part("In short",(Q.feeling||"")+voice)}
${part("The theory",Q.theory&&`<div data-theory>${Q.theory}</div>`)}
${part("Derivations",Q.deriv&&derivHTML(Q.deriv))}
${part(Q.sim?("Try it: "+Q.sim.title):"",sim)}
${part("Worked examples",Q.solved&&solvedHTML(Q.solved,n+"."+qi))}
${part("In Tripura: engineering practice",Q.apply)}
${part("The code says",code)}
${part("What is really happening",Q.stops&&`<p class="aside">${Q.stops}</p>`)}
${part("Practice",Q.practice&&`<p class="small">Levels: Basic, Prelims level, Mains level. A question with "ESE Prelims" and a year is a real one from UPSC's paper, told in simpler words with the same numbers. The others are written for practice.</p><div class="quiz">${quizHTML(N.prac(k,Q.practice),k)}</div>`)}
${part("Class questions and DPPs",N.cls&&N.cls(k))}
${part("Past exam questions",N.past&&N.past(k))}
${part("Remember",Q.remember&&`<ul class="remember">${Q.remember.map(r=>`<li>${N.nice(n+"."+qi,r)}</li>`).join("")}</ul>${N.sheetFold(n+"."+qi,Q)}`)}
${part("In the town",ending+devAt(`Act ${n}.${qi}:`))}
${part("Sources",Q.sources&&`<ul class="srcs">${Q.sources.map(r=>`<li>${r}</li>`).join("")}</ul>`)}
<div class="done-row"><button class="btn" type="button" id="donebtn" aria-pressed="${!!d[k]}">${d[k]?"Understood ✓":"Mark as understood"}</button><span class="small">Select any words to highlight them or add a note. Everything you save is on <a href="#marks">My notes</a>.</span></div>
<nav class="pager" aria-label="Questions">${prev?`<a href="#act${n}-q${qi-1}"><small>Previous</small><span>${prev.t}</span></a>`:""}${next?`<a class="nx" href="#act${n}-q${qi+1}"><small>Next</small><span>${next.t}</span></a>`:ACTS[n]?`<a class="nx" href="#act${n+1}"><small>Next: ${actName(n+1)}</small><span>${ACTS[n].t}</span></a>`:`<a class="nx" href="#act${n}"><small>End of the notes</small><span>Back to the ${actName(n)}</span></a>`}</nav>
</article></div></div>`);
 view().querySelectorAll("[data-sim]").forEach(el=>{const f=N.sims[el.dataset.sim];if(f)f(el)});
 /* the headings of this page */
 {const u=view().querySelector(".onpage ul"),art=$("note");[...art.querySelectorAll(":scope>.part>h3,.lesson h4")].forEach(h=>{const li=document.createElement("li"),b=document.createElement("button");b.type="button";b.textContent=h.textContent;if(h.tagName==="H4")li.className="sub";b.onclick=()=>{h.scrollIntoView({block:"start"});scrollBy(0,-80);h.tabIndex=-1;h.focus({preventScroll:true})};li.append(b);u.append(li)})}
 {const m=document.querySelector(".meta"),c=m&&m.querySelector("a[aria-current]");if(c&&m.scrollHeight>m.clientHeight)m.scrollTop=c.getBoundingClientRect().top-m.getBoundingClientRect().top-m.clientHeight/2}
 $("donebtn").addEventListener("click",e=>{const m=doneMap();m[k]=!m[k];LS.set("nagar-done",m);e.currentTarget.setAttribute("aria-pressed",m[k]);e.currentTarget.textContent=m[k]?"Understood ✓":"Mark as understood";const a=document.querySelector(`.meta ol a[aria-current]`);if(a)a.classList.toggle("on",m[k])});
 scrollTo(0,0);
}
document.addEventListener("click",e=>{const b=e.target.closest(".q [data-show]");if(!b)return;const box=b.closest(".q"),a=+box.dataset.a,w=box.querySelector(".why");
 box.querySelectorAll(".opts button").forEach(x=>x.classList.toggle("ok",+x.dataset.o===a));w.insertAdjacentHTML("afterbegin",`<b>Answer: ${"abcd"[a]}.</b> `);box.classList.add("done");w.tabIndex=-1;w.focus({preventScroll:true});
 const r=LS.get("nagar-quiz",{});r[box.dataset.id]=-1;LS.set("nagar-quiz",r);});
document.addEventListener("click",e=>{const b=e.target.closest(".q .opts button");if(!b)return;const box=b.closest(".q"),a=+box.dataset.a,j=+b.dataset.o;
 box.querySelectorAll("button").forEach(x=>{x.classList.remove("ok","no");if(+x.dataset.o===a)x.classList.add("ok")});if(j!==a)b.classList.add("no");box.classList.add("done");
 const r=LS.get("nagar-quiz",{});r[box.dataset.id]=j;LS.set("nagar-quiz",r);});

document.addEventListener("click",e=>{const b=e.target.closest(".yt button");if(!b)return;const f=b.closest(".yt"),i=document.createElement("iframe");i.src=`https://www.youtube-nocookie.com/embed/${f.dataset.yt}?autoplay=1&rel=0`;i.title="YouTube video";i.allow="autoplay; encrypted-media; picture-in-picture; fullscreen";i.allowFullscreen=true;i.referrerPolicy="strict-origin-when-cross-origin";b.replaceWith(i);f.classList.add("on")});

/* ---------- sim helper: builds controls from a spec ---------- */
N.mkSim=(el,{ctl,read,cap})=>{
 el.innerHTML=`<div class="fig"><svg role="img" aria-label="${esc(cap||"Interactive diagram")}"></svg></div><div class="ctl">${ctl.map(c=>`<label><span>${c.l}</span><output data-o="${c.id}"></output><input type="range" data-i="${c.id}" min="${c.min}" max="${c.max}" step="${c.step}" value="${c.v}"></label>`).join("")}<div class="readout">${read.map(r=>`<div><small>${r.l}</small><b data-r="${r.id}"></b></div>`).join("")}</div><p class="mood" aria-live="polite"></p></div>`;
 const svg=el.querySelector("svg"),V={};
 const api={svg,V,out:(id,t)=>{el.querySelector(`[data-o="${id}"]`).textContent=t},set:(id,t)=>{el.querySelector(`[data-r="${id}"]`).innerHTML=t},mood:(s,t)=>{const m=el.querySelector(".mood");m.dataset.s=s;m.textContent=t}};
 return {api,run(draw){const go=()=>{el.querySelectorAll("[data-i]").forEach(i=>V[i.dataset.i]=+i.value);if(svg.clientWidth<40||svg.clientHeight<40)return;draw(api,svg.clientWidth,svg.clientHeight)};el.querySelectorAll("[data-i]").forEach(i=>i.addEventListener("input",go));new ResizeObserver(go).observe(svg);setTimeout(go,50);}};
};

/* ---------- my notes: highlights, typed notes and drawings live in notes.js ---------- */
function marksPage(){setNav("marks");view().innerHTML="";N.notes.list();scrollTo(0,0)}

/* ---------- formula sheet ---------- */
const CONST=[["g","9.81 m/s²"],["Unit weight of water γw","9.81 kN/m³ (often 10 kN/m³ in quick work)"],["Unit weight of RCC and PCC","25 and 24 kN/m³ (IS 875 Part 1)"],["Unit weight of brickwork and steel","19 to 20 and 78.5 kN/m³"],["1 kgf","9.81 N"],["1 tonne-force","9.81 kN"],["1 MPa","1 N/mm² = 1000 kN/m²"],["1 kN·m","10⁶ N·mm"],["1 bar","10⁵ Pa = 100 kPa"],["1 atm","101.325 kPa = 10.33 m of water = 760 mm Hg"],["1 hectare","10⁴ m² = 2.471 acres"],["1 cumec","1 m³/s = 86.4 ML/day"],["1 HP (metric)","735.5 W; 1 HP (British) = 746 W"],["1 radian","57.296°; 1° = 0.01745 rad"],["E of steel","2 × 10⁵ N/mm²"],["E of concrete","5000√fck in N/mm² (IS 456 cl. 6.2.3.1)"]];
N.sheetTable=(k,x)=>typeof x[0]==="string"?x[0]:((N.lessons[k]||[]).filter(l=>l[0]==="t")[x[0]]||["",""])[1];
function sheetPart(a,i,Q){if(!(Q.formulas||[]).length)return "";const k=a+"."+(i+1);let out="",rows="";
 const end=()=>{if(rows)out+=`<div class="tbl"><table><tbody>${rows}</tbody></table></div>`;rows=""};
 (Q.plan||Q.formulas.map((f,n)=>n)).forEach(x=>{if(typeof x==="number"){const f=Q.formulas[x];rows+=`<tr><td>${f[0]}</td><td class="f">${N.nice(k,f[1])}${f[2]?`<br><span class="un">${f[2]}</span>`:""}</td></tr>`}
  else{end();out+=typeof x==="string"?`<h4>${x}</h4>`:`<div class="tbl ltab">${N.sheetTable(k,x)}</div>`}});end();
 return `<h3 data-act="${a}"><a href="#act${a}-q${i+1}">Act ${k}: ${Q.t}</a></h3>${out}${N.sheetFold(k,Q)}`}
function sheetPage(){setNav("sheet");
 const acts=Object.keys(N.acts).map(Number).sort((a,b)=>a-b);
 view().innerHTML=`<section style="border:0"><div class="shell row"><div class="margin"><h2>Formula sheet</h2><p class="small" style="margin-top:8px">Every formula links back to the question where it is explained. Print this page for the night before.</p></div><div class="main sheet">
<p class="sheetnav">${acts.filter(a=>N.acts[a].qs.some(Q=>(Q.formulas||[]).length)).map(a=>`<button type="button" data-act="${a}">Act ${a}</button>`).join("")}<button type="button" data-act="c">Constants</button></p>
${acts.map(a=>N.acts[a].qs.map((Q,i)=>sheetPart(a,i,Q)).join("")).join("")}
<h3 id="constants">Constants and conversions</h3><div class="tbl"><table><tbody>${CONST.map(c=>`<tr><td>${c[0]}</td><td class="f">${c[1]}</td></tr>`).join("")}</tbody></table></div>
</div></div></section>`;
 view().querySelectorAll(".sheetnav button").forEach(b=>b.onclick=()=>{const e=b.dataset.act==="c"?document.getElementById("constants"):view().querySelector(`h3[data-act="${b.dataset.act}"]`);if(e)e.scrollIntoView()});scrollTo(0,0);}

/* ---------- router ---------- */
function route(){const h=location.hash.slice(1),m=/^act(\d+)(?:-q(\d+))?$/.exec(h),c=/^class(?:(\d+)-q(\d+))?$/.exec(h);
 if(m&&m[2])qPage(+m[1],+m[2]);else if(m)actPage(+m[1]||1);else if(h==="sheet")sheetPage();else if(h==="search")searchPage();else if(c||h==="past"){setNav(c?"class":"past");const f=c?N.clsPage:N.pastPage;if(f)f(ACTS.map(a=>a.t),c&&c[1]&&c[1]+"."+c[2]);else view().innerHTML=`<div class="shell" style="padding-block:var(--s7)"><p>A part of the notes did not load. Reload the page to see the questions.</p></div>`}else if(h==="marks")marksPage();else home();
 const t=view().querySelector("h1");document.title=(t&&h&&h!=="city"?t.textContent+" | ":"")+"Tripura notes";const nt=$("note");N.explain(nt,nt&&nt.dataset.k);N.subsLive(view());if(REFS)N.stack(view());N.codes(view());N.notes.page();toGoal();if(goFig){const g=goFig;goFig="";toFig(g)}}
N.boot=()=>{if(LS.get("nagar-noacc",false))document.documentElement.classList.add("noacc");addEventListener("hashchange",route);route();
 const tb=$("theme");const th=LS.get("nagar-theme",null);if(th)document.documentElement.dataset.theme=th;
 tb.addEventListener("click",()=>{const cur=document.documentElement.dataset.theme||(matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"),nx=cur==="dark"?"light":"dark";document.documentElement.dataset.theme=nx;LS.set("nagar-theme",nx)});};
})();
