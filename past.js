/* Tripura: past exam questions. Data comes from data/pyq.js (built by tools/build_pyq.py).
   N.past(key) gives the section for a chapter; N.pastPage() is the page #past with filters. */
(()=>{
const N=window.NAGAR,P=window.NAGAR_PYQ||{},$=id=>document.getElementById(id);
const get=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}},set=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const KEY="nagar-past",AB="ABCD",ALL={},LIST=[];
const order=k=>{const [a,b]=k.split(".");return a*100+ +b};
Object.keys(P).sort((a,b)=>order(a)-order(b)).forEach(k=>P[k].forEach((q,i)=>{const id=q.r?q.e+" "+q.r:q.e+" "+k+"."+i;ALL[id]=q;LIST.push({id,q,k})}));
const eq=(a,b)=>a.length===b.length&&a.every((x,i)=>x===b[i]);
const right=(q,a)=>q.t==="nat"?q.k.some(([lo,hi])=>a>=lo-1e-9&&a<=hi+1e-9):q.k.some(s=>eq(s,[...a].sort()));
const keyText=q=>q.t==="nat"?q.k.map(([a,b])=>a===b?String(a):a+" to "+b).join(", or "):q.k.map(s=>s.map(i=>AB[i]).join(" and ")).join(", or ");
const ASK={mcq:"One answer",msq:"One or more answers",nat:"Type a number",open:"Write it out, then compare"};
const verdict=(q,r)=>r.ok?"Correct.":r.a==null?"":"Not correct.";
const fig=q=>q.f&&window.FIG&&FIG[q.f]?`<figure class="lfig">${FIG[q.f]}</figure>`:"";
const stat=r=>r&&r.ok?"right":r&&r.a!=null?"wrong":"new";
function card(it,link){const {id,q,k}=it,r=get(KEY,{})[id],done=!!r,a=r?r.a:null;
 const picked=i=>Array.isArray(a)&&a.includes(i),good=i=>done&&q.t!=="nat"&&q.k&&q.k.some(s=>s.includes(i));
 return `<div class="pq" data-id="${id}"><p class="pqh"><b>${q.e}</b>${q.r?`<span>${q.r}</span>`:""}${q.m?`<span>${q.m} mark${q.m>1?"s":""}</span>`:""}<span>${ASK[q.t]}</span>${link?`<a href="#act${k.replace(".","-q")}">Chapter ${k}</a>`:""}</p><p>${q.q}</p>${fig(q)}
${q.o?`<div class="opts${q.o.some(o=>o.length>60)?" long":""}" role="group" aria-label="Options">${q.o.map((o,i)=>`<button type="button" data-po="${i}" aria-pressed="${picked(i)}" class="${good(i)?"ok":done&&picked(i)?"no":""}"${done?" disabled":""}><span>${AB[i]}</span><i>${o}</i></button>`).join("")}</div>`:""}
${done?`<div class="pqa" data-s="${q.t==="open"?"right":stat(r)}"><p class="pqv"><b>${q.t==="open"?"A model answer":verdict(q,r)}</b>${q.k?` Official answer: ${keyText(q)}${q.t==="nat"&&typeof a==="number"?`. You wrote ${a}`:""}.`:""}</p><ol>${q.s.map(s=>`<li>${s}</li>`).join("")}</ol><button type="button" class="btn" data-pd="again">Try again</button></div>`
:`<div class="pqc">${q.t==="nat"?`<label>Your answer <input type="text" inputmode="text" autocomplete="off" size="10"></label>`:""}${q.t==="nat"||q.t==="msq"?`<button type="button" class="btn" data-pd="check">Check</button>`:""}<button type="button" class="${q.t==="open"?"btn":"pql"}" data-pd="show">${q.t==="open"?"Show a model answer":"Show the solution"}</button><span class="pqm small" role="status"></span></div>`}</div>`}
const find=id=>LIST.find(x=>x.id===id);
function save(id,r){const m=get(KEY,{});if(r)m[id]=r;else delete m[id];set(KEY,m)}
function redraw(box){const it=find(box.dataset.id),t=document.createElement("div");t.innerHTML=card(it,!!box.querySelector(".pqh a"));const n=t.firstElementChild;box.replaceWith(n);N.subs(n);const f=n.querySelector(".pqa .btn,.pqc input,.opts button");if(f)f.focus({preventScroll:true});count()}
document.addEventListener("click",e=>{const b=e.target.closest(".pq button");if(!b||b.disabled)return;const box=b.closest(".pq"),id=box.dataset.id,q=ALL[id],d=b.dataset;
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
N.past=k=>{const L=LIST.filter(x=>x.k===k);if(!L.length)return"";const g=L.some(x=>x.q.r),s=L.some(x=>!x.q.r);
 return `<p class="small">${g?"GATE questions come from the official papers, told in simpler words with the same numbers. Answers are checked against the official key. ":""}${s?"For ESE questions the year comes from a coaching question bank, and the answer is written for these notes. ":""}<a href="#past">See all past questions</a>.</p>${L.map(x=>card(x)).join("")}`};
/* ---------- the page ---------- */
let F={act:"",yr:"",st:""},lim=20;
const pick=()=>{const m=get(KEY,{});return LIST.filter(x=>(!F.act||x.k.split(".")[0]===F.act)&&(!F.yr||(F.yr==="ESE"?!x.q.r:x.q.e===F.yr))&&(!F.st||stat(m[x.id])===F.st))};
function count(){const c=$("pqn");if(!c)return;const m=get(KEY,{}),r=LIST.filter(x=>m[x.id]&&m[x.id].ok&&x.q.t!=="open").length,w=LIST.filter(x=>stat(m[x.id])==="wrong").length;c.textContent=`${n(LIST.length)} in all. You have ${r} right and ${w} wrong so far.`}
function list(){const L=pick();$("pqlist").innerHTML=(L.length?`<p class="small">${n(L.length)} match.</p>`:`<p>No questions match this choice. Change one of the boxes above.</p>`)+L.slice(0,lim).map(x=>card(x,true)).join("")+(L.length>lim?`<button type="button" class="btn" id="pqmore">Show ${Math.min(20,L.length-lim)} more</button>`:"");
 N.subs($("pqlist"));const b=$("pqmore");if(b)b.onclick=()=>{const y=scrollY;lim+=20;list();scrollTo(0,y)}}
N.pastPage=titles=>{lim=20;const acts=[...new Set(LIST.map(x=>x.k.split(".")[0]))],yrs=[...new Set(LIST.filter(x=>x.q.r).map(x=>x.q.e))].sort().reverse();
 const sel=(id,l,o)=>`<label>${l}<select id="${id}">${o.map(([v,t])=>`<option value="${v}"${F[id.slice(2)]===v?" selected":""}>${t}</option>`).join("")}</select></label>`;
 $("view").innerHTML=`<section style="border:0"><div class="shell row"><div class="margin"><h2>Past exam questions</h2><p class="small" style="margin-top:8px" id="pqn"></p></div><div class="main"><p>GATE questions come from the official papers of 2022 to 2026. They are told in simpler words with the same numbers, and the answers are checked against the official keys. ESE questions carry the year given in a coaching question bank.</p><div class="pqf">${sel("f-act","Act",[["","All acts"],...acts.map(a=>[a,a+". "+titles[a-1]])])}${sel("f-yr","Exam",[["","All"],...yrs.map(y=>[y,y]),...(LIST.some(x=>!x.q.r)?[["ESE","ESE"]]:[])])}${sel("f-st","Your answers",[["","All"],["new","Not tried yet"],["wrong","Wrong"],["right","Right"]])}</div><div id="pqlist"></div></div></div></section>`;
 ["act","yr","st"].forEach(k=>$("f-"+k).addEventListener("change",e=>{F[k]=e.target.value;lim=20;list()}));count();list();scrollTo(0,0)};
})();
