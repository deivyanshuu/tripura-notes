/* Tripura: past exam questions. Data comes from data/pyq.js (built by tools/build_pyq.py).
   N.past(key) gives the section for a chapter; N.pastPage() is the page #past with filters.
   Class questions, DPPs and practice sheets come from data/cls-ACT.js (tools/build_cls.py), loaded when needed;
   N.cls(key) is the link in a chapter, N.clsPage() the page #class and N.clsPage(key) the page #class12-q1. */
(()=>{
const N=window.NAGAR,P=window.NAGAR_PYQ||{},$=id=>document.getElementById(id);
const get=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}},set=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const KEY="nagar-past",AB="ABCDEF",LIST=[],IT={};
const order=k=>{const [a,b]=k.split(".");return a*100+ +b};
Object.keys(P).sort((a,b)=>order(a)-order(b)).forEach(k=>P[k].forEach((q,i)=>{const id=q.r?q.e+" "+q.r:q.e+" "+k+"."+i;LIST.push(IT[id]={id,q,k})}));
/* real ESE Prelims questions (tools/build_ese.py): they take the place of the "Prelims level" practice questions of a chapter, the rest stand here */
const ESE=window.NAGAR_ESE||{};Object.keys(ESE).sort((a,b)=>order(a)-order(b)).forEach(k=>ESE[k].forEach(x=>{const id="ESE Prelims "+x.y+" Q"+x.n;LIST.push(IT[id]={id,k,q:{e:"ESE Prelims "+x.y,r:"Q"+x.n,t:"mcq",q:x.q,o:x.o,k:[[x.a]],s:x.s,n:x.t,f:x.f,own:!x.u}})}));
const FIRST={"7.1":"A rise of the water table"};
const swap=(k,L)=>{const E=ESE[k]||[],P=[];(L||[]).forEach((x,i)=>{if(x.level==="pre")FIRST[k]&&x.q.startsWith(FIRST[k])?P.unshift(i):P.push(i)});return{E,P:P.slice(0,E.length)}};
N.prac=(k,L)=>{if(!L)return L;const {E,P}=swap(k,L);return L.map((x,i)=>{const j=P.indexOf(i);if(j<0)return x;const e=E[j];return{id:"ese"+e.y+"-"+e.n,yr:"ESE Prelims "+e.y+", Q"+e.n,q:e.q,o:e.o,a:e.a,f:e.f,w:`<span class="small">${e.u?"Answer from UPSC's key.":"Answer worked out, not from UPSC."}</span><br>${e.s.join("<br>")}${e.t?`<br><b>Note.</b> ${e.t}`:""}`}})};
const eq=(a,b)=>a.length===b.length&&a.every((x,i)=>x===b[i]);
const right=(q,a)=>q.t==="nat"?q.k.some(([lo,hi])=>a>=lo-1e-9&&a<=hi+1e-9):q.k.some(s=>eq(s,[...a].sort()));
const SRC={C:"Class slides",D:"DPP",P:"Practice sheet",T:"Theory question bank"};
const keyText=q=>q.a!=null?String(q.a):q.t==="nat"?q.k.map(([a,b])=>a===b?String(a):a+" to "+b).join(", or "):q.k.map(s=>s.map(i=>AB[i]).join(" and ")).join(", or ");
const ASK={mcq:"One answer",msq:"One or more answers",nat:"Type a number",open:"Write it out, then compare"};
const verdict=(q,r)=>r.ok?"Correct.":r.a==null?"":"Not correct.";
const fig=q=>q.f&&window.FIG&&FIG[q.f]?`<figure class="lfig${/^q15/.test(q.f)?" fit":""}">${FIG[q.f]}</figure>`:"";
const stat=r=>r&&r.ok?"right":r&&r.a!=null?"wrong":"new";
function card(it,link){const {id,q,k}=it,r=get(KEY,{})[id],done=!!r,a=r?r.a:null;
 const picked=i=>Array.isArray(a)&&a.includes(i),good=i=>done&&q.t!=="nat"&&q.k&&q.k.some(s=>s.includes(i));
 return `<div class="pq" data-id="${id}"><p class="pqh"><b>${q.e||[...q.r].map(x=>SRC[x]).join(", ")}</b>${q.e&&q.r?`<span>${q.r}</span>`:""}${q.m?`<span>${q.m} mark${q.m>1?"s":""}</span>`:""}<span>${ASK[q.t]}</span>${link?`<a href="#act${k.replace(".","-q")}">Chapter ${k}</a>`:""}</p><p>${q.q}</p>${fig(q)}
${q.o?`<div class="opts${q.o.some(o=>o.length>60)?" long":""}" role="group" aria-label="Options">${q.o.map((o,i)=>`<button type="button" data-po="${i}" aria-pressed="${picked(i)}" class="${good(i)?"ok":done&&picked(i)?"no":""}"${done?" disabled":""}><span>${AB[i]}</span><i>${o===AB[i]?"":o}</i></button>`).join("")}</div>`:""}
${done?`<div class="pqa" data-s="${q.t==="open"?"right":stat(r)}"><p class="pqv"><b>${q.t==="open"?"A model answer":verdict(q,r)}</b>${q.k?` ${q.own?"Answer worked out, not from UPSC":q.e?"Official answer":"Answer"}: ${keyText(q)}${q.t==="nat"&&typeof a==="number"?`. You wrote ${a}`:""}.`:""}</p><ol>${q.s.map(s=>`<li>${s}</li>`).join("")}</ol>${q.n?`<p class="pqnote"><b>Note.</b> ${q.n}</p>`:""}<button type="button" class="btn" data-pd="again">Try again</button></div>`
:`<div class="pqc">${q.t==="nat"?`<label>Your answer <input type="text" inputmode="text" autocomplete="off" size="10"></label>`:""}${q.t==="nat"||q.t==="msq"?`<button type="button" class="btn" data-pd="check">Check</button>`:""}<button type="button" class="btn${q.t==="open"?"":" alt"}" data-pd="show">${q.t==="open"?"Show a model answer":"I don't know, show the solution"}</button><span class="pqm small" role="status"></span></div>`}</div>`}
const find=id=>IT[id];
function save(id,r){const m=get(KEY,{});if(r)m[id]=r;else delete m[id];set(KEY,m)}
function redraw(box){const it=find(box.dataset.id),t=document.createElement("div");t.innerHTML=card(it,!!box.querySelector(".pqh a"));const n=t.firstElementChild;box.replaceWith(n);N.subs(n);N.stack(n);N.codes(n);const f=n.querySelector(".pqa .btn,.pqc input,.opts button");if(f)f.focus({preventScroll:true});count()}
document.addEventListener("click",e=>{const b=e.target.closest(".pq button");if(!b||b.disabled)return;const box=b.closest(".pq"),id=box.dataset.id,q=IT[id].q,d=b.dataset;
 if(d.po!=null){if(q.t==="mcq"){const a=[+d.po];save(id,{a,ok:right(q,a)});redraw(box)}else b.setAttribute("aria-pressed",b.getAttribute("aria-pressed")!=="true");return}
 if(d.pd==="again"){save(id,null);redraw(box)}
 else if(d.pd==="show"){save(id,{a:null,ok:q.t==="open"});redraw(box)}
 else if(d.pd==="check"){const m=box.querySelector(".pqm");let a;
  if(q.t==="nat"){const s=box.querySelector("input").value.replace(/[\s,]/g,"").replace(/[−–]/g,"-");a=Number(s);if(!s||!isFinite(a)){m.textContent="Type a number first.";return}}
  else{a=[...box.querySelectorAll('[aria-pressed="true"]')].map(x=>+x.dataset.po);if(!a.length){m.textContent="Choose at least one option.";return}}
  save(id,{a,ok:right(q,a)});redraw(box)}
});
document.addEventListener("keydown",e=>{if(e.key==="Enter"&&e.target.matches(".pqc input")){e.preventDefault();e.target.closest(".pq").querySelector('[data-pd="check"]').click()}});
const n=x=>`${x} question${x===1?"":"s"}`;
N.past=k=>{const [a,b]=k.split("."),n0=swap(k,N.acts[a].qs[b-1].practice).P.length,up=(ESE[k]||[]).slice(0,n0).map(x=>"ESE Prelims "+x.y+" Q"+x.n),L=LIST.filter(x=>x.k===k&&!up.includes(x.id));if(!L.length)return"";const g=L.some(x=>/^GATE/.test(x.q.e)),p=L.some(x=>x.q.r&&/^ESE/.test(x.q.e)),s=L.some(x=>!x.q.r);
 return `<p class="small">${g?"GATE questions come from the official papers, told in simpler words with the same numbers. Answers are checked against the official key. ":""}${p?"ESE Prelims questions come from UPSC's papers, told in simpler words with the same numbers. UPSC gives out a key only for the newest paper. Where I worked out the answer, it says so. ":""}${s?"For ESE questions the year comes from a coaching question bank, and the answer is written for these notes. ":""}<a href="#past">See all past questions</a>.</p>${L.map(x=>card(x)).join("")}`};
/* ---------- the page ---------- */
let F={act:"",yr:"",st:""},lim=20;
const pick=()=>{const m=get(KEY,{});return LIST.filter(x=>(!F.act||x.k.split(".")[0]===F.act)&&(!F.yr||(F.yr==="ESE"?!x.q.r:x.q.e===F.yr))&&(!F.st||stat(m[x.id])===F.st))};
function count(){const c=$("pqn");if(!c)return;const m=get(KEY,{}),r=LIST.filter(x=>m[x.id]&&m[x.id].ok&&x.q.t!=="open").length,w=LIST.filter(x=>stat(m[x.id])==="wrong").length;c.textContent=`${n(LIST.length)} in all. You have ${r} right and ${w} wrong so far.`}
function list(){const L=pick();$("pqlist").innerHTML=(L.length?`<p class="small">${n(L.length)} match.</p>`:`<p>No questions match this choice. Change one of the boxes above.</p>`)+L.slice(0,lim).map(x=>card(x,true)).join("")+(L.length>lim?`<button type="button" class="btn" id="pqmore">Show ${Math.min(20,L.length-lim)} more</button>`:"");
 N.subs($("pqlist"));N.stack($("pqlist"));N.codes($("pqlist"));const b=$("pqmore");if(b)b.onclick=()=>{const y=scrollY;lim+=20;list();scrollTo(0,y)}}
N.pastPage=titles=>{lim=20;const acts=[...new Set(LIST.map(x=>x.k.split(".")[0]))],yrs=[...new Set(LIST.filter(x=>x.q.r).map(x=>x.q.e))].sort().reverse();
 const sel=(id,l,o)=>`<label>${l}<select id="${id}">${o.map(([v,t])=>`<option value="${v}"${F[id.slice(2)]===v?" selected":""}>${t}</option>`).join("")}</select></label>`;
 $("view").innerHTML=`<section style="border:0"><div class="shell row"><div class="margin"><h2>Past exam questions</h2><p class="small" style="margin-top:8px" id="pqn"></p></div><div class="main"><p>GATE questions come from the official papers of 2019, 2020 and 2022 to 2026. They are told in simpler words with the same numbers, and the answers are checked against the official keys. ESE Prelims questions come from UPSC's own papers. Only the newest one has an official key. Where the answer was worked out here, it says so. Older ESE questions without a number carry the year given in a coaching question bank.</p><div class="pqf">${sel("f-act","Act",[["","All acts"],...acts.map(a=>[a,a+". "+titles[a-1]])])}${sel("f-yr","Exam",[["","All"],...yrs.map(y=>[y,y]),...(LIST.some(x=>!x.q.r)?[["ESE","ESE, from a question bank"]]:[])])}${sel("f-st","Your answers",[["","All"],["new","Not tried yet"],["wrong","Wrong"],["right","Right"]])}</div><div id="pqlist"></div></div></div></section>`;
 ["act","yr","st"].forEach(k=>$("f-"+k).addEventListener("change",e=>{F[k]=e.target.value;lim=20;list()}));count();list();scrollTo(0,0)};
/* ---------- class questions ---------- */
const CN=window.NAGAR_CLSN||{},wait={};
const load=a=>wait[a]||(wait[a]=new Promise((ok,no)=>{const s=document.createElement("script");s.src=`data/cls-${a}.js`;s.onload=()=>{Object.entries(window.NAGAR_CLS||{}).forEach(([k,L])=>{if(k.split(".")[0]===String(a))L.forEach(q=>{IT[q.i]={id:q.i,q,k}})});ok()};s.onerror=()=>{delete wait[a];s.remove();no()};document.head.append(s)}));
const tried=k=>{const m=get(KEY,{});return Object.keys(m).filter(id=>id.startsWith(k+":")).length},hash=k=>k.replace(".","-q");
N.cls=k=>CN[k]?`<p>${n(CN[k])} from the class slides, the DPPs, the practice sheets and the theory bank belong to this chapter. Each has its full solution. They are on their own page, so this one stays short.</p><p><a class="btn" href="#class${hash(k)}">Open the ${n(CN[k])}</a></p>`:"";
const plain=h=>h.replace(/^\d+\.\d+ /,"");
function clsIndex(acts){const ks=Object.keys(CN).sort((a,b)=>order(a)-order(b)),as=[...new Set(ks.map(k=>k.split(".")[0]))],all=ks.reduce((s,k)=>s+CN[k],0);
 $("view").innerHTML=`<section style="border:0"><div class="shell row"><div class="margin"><h2>Class questions</h2><p class="small" style="margin-top:8px">${n(all)} so far.</p></div><div class="main"><p>Questions from the class slides, the DPPs, the practice sheets and the theory question bank, told in simpler words with the same numbers. Every one has a full solution. Where a printed key is wrong, a note says so and shows why.</p>${as.map(a=>`<h3 class="clsa">Act ${a}. ${acts[a-1]}</h3><ol class="clsl">${ks.filter(k=>k.split(".")[0]===a).map(k=>{const Q=N.acts[a].qs[k.split(".")[1]-1],t=tried(k);return `<li><a href="#class${hash(k)}"><span class="num">${k}</span><span>${Q.t}</span></a><span class="small">${CN[k]}${t?`, ${t} opened`:""}</span></li>`}).join("")}</ol>`).join("")}<p class="small">The other acts follow. For real exam questions see <a href="#past">Past questions</a>.</p></div></div></section>`;scrollTo(0,0)}
let G={src:"",st:""};
N.clsPage=(titles,k)=>{if(!k||!CN[k])return clsIndex(titles);const [a,b]=k.split("."),Q=N.acts[a].qs[b-1],ks=Object.keys(CN).sort((x,y)=>order(x)-order(y)),nx=ks[ks.indexOf(k)+1],pv=ks[ks.indexOf(k)-1];
 const here=()=>location.hash===`#class${hash(k)}`;
 $("view").innerHTML=`<section style="border:0"><div class="shell row"><div class="margin"><h2>Class questions, chapter ${k}</h2><p class="small" style="margin:8px 0"><a href="#act${hash(k)}">Read the chapter</a><br><a href="#class">All class questions</a></p><p class="small" id="clsn"></p></div><div class="main"><h1 class="clst">${Q.t}</h1><div id="clsbody"><p>Loading the questions.</p></div></div></div></section>`;scrollTo(0,0);
 load(a).then(()=>{if(!here())return;const L=NAGAR_CLS[k].map(q=>IT[q.i]),gs=[...new Set(L.map(x=>x.q.g).filter(Boolean))],used=[..."CDPT"].filter(c=>L.some(x=>x.q.r.includes(c)));
  const sel=(id,l,o)=>`<label>${l}<select id="${id}">${o.map(([v,t])=>`<option value="${v}"${G[id.slice(2)]===v?" selected":""}>${t}</option>`).join("")}</select></label>`;
  if(!used.includes(G.src))G.src="";
  $("clsbody").innerHTML=`${gs.length>1?`<ul class="clsg">${gs.map((g,i)=>`<li><button type="button" class="pql" data-g="${i}">${plain(g)}</button></li>`).join("")}</ul>`:""}<div class="pqf">${sel("g-src","From",[["","Everywhere"],...used.map(c=>[c,SRC[c]])])}${sel("g-st","Your answers",[["","All"],["new","Not tried yet"],["wrong","Wrong"],["right","Right"]])}</div><div id="pqlist"></div><nav class="pager" aria-label="Chapters">${pv?`<a href="#class${hash(pv)}"><small>Previous</small><span>${pv} ${N.acts[pv.split(".")[0]].qs[pv.split(".")[1]-1].t}</span></a>`:""}${nx?`<a class="nx" href="#class${hash(nx)}"><small>Next</small><span>${nx} ${N.acts[nx.split(".")[0]].qs[nx.split(".")[1]-1].t}</span></a>`:""}</nav>`;
  const draw=()=>{const m=get(KEY,{}),S=L.filter(x=>(!G.src||x.q.r.includes(G.src))&&(!G.st||stat(m[x.id])===G.st));let g=null;$("clsn").textContent=S.length===L.length?`${n(L.length)}.`:`${S.length} of ${n(L.length)}.`;
   $("pqlist").innerHTML=S.length?S.map(x=>{const h=x.q.g&&x.q.g!==g?`<h3 class="clsh" id="clsg-${gs.indexOf(x.q.g)}">${plain(g=x.q.g)}</h3>`:"";return h+card(x)}).join(""):`<p>No questions match this choice. Change one of the boxes above.</p>`;N.subs($("pqlist"));N.stack($("pqlist"));N.codes($("pqlist"))};
  draw();["src","st"].forEach(f=>$("g-"+f).addEventListener("change",e=>{G[f]=e.target.value;draw()}));
  $("clsbody").querySelectorAll("[data-g]").forEach(b=>b.addEventListener("click",()=>{const h=$("clsg-"+b.dataset.g);if(h)h.scrollIntoView()}));
 }).catch(()=>{if(here())$("clsbody").innerHTML=`<p>The questions could not be loaded. Check the connection, then <a href="#class">go back</a> and open the chapter again.</p>`})};
})();
