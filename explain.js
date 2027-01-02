/* Tripura: explains itself. Puts the meaning of every letter under its formula (data/symbols.js)
   and links technical words to a plain explanation (data/glossary.js). app.js calls NAGAR.explain(note,key). */
(()=>{
const N=window.NAGAR,esc=t=>String(t).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const SUB="₀₁₂₃₄₅₆₇₈₉";
const canon=s=>s.normalize("NFC").replace(/[₀-₉]/g,c=>SUB.indexOf(c)).replace(/ᵢ/g,"i").replace(/_/g,"");
/* ---------- symbols ---------- */
/* "## 10.6@some words of the box" holds meanings for the boxes with those words only; several places are parted by " @@ " */
const TAB={},NUM={},IGN={},BOX={},HIDE={};let at=null,ch="",order=0;
window.NAGAR_SYM.split("\n").forEach(l=>{
 l=l.trim();if(!l)return;if(l.startsWith("## ")){ch=l.slice(3);const w=ch.indexOf("@");if(w>0){at={};(BOX[ch.slice(0,w)]=BOX[ch.slice(0,w)]||[]).push({s:ch.slice(w+1).split(" @@ "),t:at,hide:HIDE[ch]=[]});return}at=TAB[ch]=TAB[ch]||{};return}
 if(l.startsWith("! ")&&HIDE[ch]){HIDE[ch].push(...l.slice(2).split(" "));return}
 if(l.startsWith("! ")){(IGN[ch]=IGN[ch]||new Set());l.slice(2).split(" ").forEach(x=>IGN[ch].add(x));return}
 if(l.startsWith("# ")){const i=l.indexOf(" = ");l.slice(2,i).split(" | ").forEach(k=>(NUM[ch]=NUM[ch]||{})[k]={k,m:l.slice(i+3)});return}
 const i=l.indexOf(" = ");l.slice(0,i).split(" | ").forEach(k=>at[canon(k.trim())]={k:k.trim(),m:l.slice(i+3),o:order++});
});
const pretty=k=>{const i=k.indexOf("_");return i<0||/[/(]/.test(k)?esc(k):esc(k.slice(0,i))+"<sub>"+esc(k.slice(i+1).replace(/[{}]/g,""))+"</sub>"};
const UNIT="(?:mL|mm|cm|km|m|kN|MN|N|kPa|MPa|GPa|Pa|kg|g|mg|ML|L|s|h|min|t|kW|MW|MWh|W|V|Hz|rad|dB|J|kJ|ha|lakh|bars?|days?|years?|weeks?)";
const MASK=new RegExp("((?:[\\d½⅓⅔¼¾%]|[\\d][⁰¹²³⁴⁵⁶⁷⁸⁹⁻]+)[ \u00a0]?)"+UNIT+"(?:[²³⁴]?[·/]"+UNIT+")*(?![\\p{L}₀-₉_])","gu");
/* "2 N n L" and "0.9 W μ" are products, not newtons and watts: one letter, then another letter or √ or a bracket */
const PRODUCT=/^[²³⁴]? ?(?:[\p{L}√∛](?![\p{L}])[^,.;:)]|[\p{L}][_₀-₉]|\((?=[^)]*[\p{L}√]))|^[²³⁴]?\/\(|^²\/\(/u;
/* units without a number before them, initials, short forms and code annexes are no symbols */
const PLAIN=[/(?<=\bin )(?:mm|cm|km|m|kN|MN|N|kPa|MPa|kg|g|mg|L|s|h|min|t|kW|W|V|J|ha)[²³⁴]?(?:[·/](?:mm|cm|km|m|kN|N|kg|g|L|s|h|J|day)[²³⁴]?)*(?![\p{L}₀-₉_·/²³⁴]| [=<>≤≥])/gu,/(?<=\bper )(?:mm|cm|km|m|kg|s|h)[²³]?(?!\p{L})/gu,/MJ\/m³/g,/i\.e\.|e\.g\./g,/(?<!\p{L})D['’](?=[A-Z])/gu,/[µμ]m(?!\p{L})/gu,/(?<![\p{L}\d])(?:mm|cm|km|kN|kg|mg|µS|µg|m[²³])[²³⁴]?[·/](?:mm|cm|km|kg|h|s|L|m|day)[²³⁴]?(?![\p{L}₀-₉_])/gu,/(?<=(?:million|thousand|cubic) )m[²³]?(?!\p{L})/gu,/°[CF](?:·h)?/g,/(?<=\p{L})['’](?:s|t|re|ll|d|m|ve)(?!\p{L})/gu,/o['’]clock/g,/(?<!\p{L})(?:[A-Z]\. )+(?=[A-Z][a-z])/gu,/Annex [A-Z]/g,/PM(?:2\.5|10)/g,/(?<![\p{L}\d])(?:m|meq|mol|t|g)\/[sLh²](?!\p{L})/gu,/U-tube|S-curve/g,/\bcl\. ?(?=\d)/g];
/* in the worked examples: (a), (b) …, answer letters, "class b", the article A, sections by shape */
const LABELS=[/\([a-h]\)|\([A-DT](?:, ?[A-D])*\)/g,/\b(?:keys?|option)(?: for)? [a-dA-D](?:(?:, ?|–)[a-dA-D])*\b/g,/\bclass [a-d]\b/g,/(?:^|(?<=[.\n:] ))A(?= (?:[\p{L}\d]{2,}|\d))/gu,/\b[TILV]-(?:section|beam|shaped|frame|notch)s?/g,/\d+V ?: ?\d+H/g,/veh\/h/g,/(?<=\^\([−-]?\d+\) )(?:N|kg|kN|m|mm)[²³⁴]?(?:\/(?:mm|cm|m)[²³]?)?(?!\p{L})/gu,/(?<=(?:kN·m|mm²|kN|°)\/)m(?!\p{L})/gu,/(?<=\d )A\/m(?!\p{L})/gu,/\bUp(?= to)/g,/\bDPP Q\d+/g];
const plain=t=>PLAIN.reduce((t,r)=>t.replace(r,m=>" ".repeat(m.length)),t);
const UP={"ⁿ":"n","ᵃ":"a","ᵇ":"b","ᶜ":"c","ᵏ":"k","ᵐ":"m","ˣ":"x","ᵗ":"t","ˢ":"s"};
const RUN=/(?![ⁿᵃᵇᶜᵏᵐˣᵗʰᴸˢ])[\p{L}](?:(?![ⁿᵃᵇᶜᵏᵐˣᵗʰᴸˢ])[\p{L}\p{M}′₀-₉0-9_])*(?:,(?:lim|max|min|safe)\b)?/gu;
const WORD=new Set("at of to in is up so by on or as no be an if and the for per sin cos tan log ln exp min max atan dx dy dz dA dV dM dt dp du dh dE dL dv it its he we me my he us am ESE PERT GATE It So If In At By No As Or To On An Of We Is St log₁₀".split(" "));
function lookup(T,r){return T[r]||TAB["*"][r]||null}
function split(T,run){/* "wL" → w, L: longest known pieces that cover the whole run */
 const c=canon(run);if(lookup(T,c))return[[0,run.length,lookup(T,c)]];
 if(WORD.has(run)||/^[a-z]{3,}$/.test(run)||/^[A-Z][a-z]{2,}/.test(run)||run.length>14)return null;
 const go=i=>{if(i>=run.length)return[];for(let j=run.length;j>i;j--){if(/[\p{M}′₀-₉0-9_]/u.test(run[j]||""))continue;if(run[j-1]==="_")continue;const s=run.slice(i,j)==="π"||lookup(T,canon(run.slice(i,j)));if(s===true){const rest=go(j);if(rest)return rest}else if(s){const rest=go(j);if(rest)return[[i,j,s],...rest]}}return null};
 return go(0);
}
/* in derivations: dx, dA, dθ */
const TINY={k:"d",m:"in front of another letter: a very small change or piece of it"};
/* the d of dC/dt, d²y/dx² and of an integral is no letter of its own */
const DIFF=/(?<!\p{L})d(?=[²³⁴]?[\p{L}][\p{L}\p{M}₀-₉′_]{0,3} ?\/ ?d[\p{L}][\p{M}₀-₉²³⁴]*(?!\p{L}))|(?<=\/ ?)d(?=[\p{L}][\p{M}₀-₉]?[²³⁴]?(?!\p{L}))|(?<=[∫∬∮][^∫]*[ )])d(?=[xyztsrθτφAVST](?![\p{L}₀-₉_]))/gu;
function find(k,text,whole){
 const dv=k.endsWith("~"),k0=k.replace(/[~^&%$]$/,""),own=(BOX[k]||[]).filter(b=>b.s.some(x=>(whole||text).includes(x))),T=k!==k0||own.length?Object.assign({},TAB[k0],...("&%$".includes(k.slice(-1))?[TAB[k0+"^"]]:[]),...("%$".includes(k.slice(-1))?[TAB[k0+"&"]]:[]),...(k.endsWith("$")?[TAB[k0+"%"]]:[]),TAB[k],...own.map(b=>b.t)):TAB[k]||{},label=new Set([...own.flatMap(b=>b.hide),...(k!==k0&&IGN[k]||[])]),skip=r=>label.has(r)||[IGN["*"],IGN[k0],IGN[k]].some(g=>g&&g.has(r)),hits=[],miss=[],used=[];
 Object.values({...TAB["*"],...T}).filter(s=>/[/({[⁺⁻]/.test(s.k)).forEach(s=>{let i=-1;while((i=text.indexOf(s.k,i+1))>=0){hits.push([i,i+s.k.length,s]);used.push([i,i+s.k.length])}});
 const ex=k.endsWith("$"),masked=plain(ex?LABELS.reduce((t,r)=>t.replace(r,m=>" ".repeat(m.length)),text):text).replace(MASK,(m,a,o,all)=>!(ex&&/ /.test(a)&&/[a-zN]/.test(m.at(-1)))&&m.length-a.length===1&&((k.endsWith("%")||ex&&/[A-Z]/.test(m.at(-1)))&&!/ /.test(a)||/^\^/.test(all.slice(o+m.length))||PRODUCT.test(all.slice(o+m.length))||/[NVWJ]/.test(m.at(-1))&&/^\)/.test(all.slice(o+m.length)))&&!/^[²³⁴]? a /.test(all.slice(o+m.length))?m:a+" ".repeat(m.length-a.length));
 const diff=new Set([...text.matchAll(DIFF)].map(m=>m.index)),tiny=T.d&&/very small/.test(T.d.m)?T.d:TINY;
 for(const m of masked.matchAll(RUN)){
  let a=m.index,r=m[0];if(label.has(r)||IGN["*"].has(r)&&!lookup(T,canon(r))||WORD.has(r)&&/^(?!d)[a-z]{2,}$|^(?:ESE|PERT|GATE)$/.test(r))continue;if(used.some(u=>a<u[1]&&a+r.length>u[0]))continue;
  if(diff.has(a)&&!(r!=="d"&&lookup(T,canon(r)))){hits.push([a,a+1,tiny]);if(r==="d")continue;a++;r=r.slice(1);const s=lookup(T,canon(r));if(s)hits.push([a,a+r.length,s]);else{const p=split(T,r);p?p.forEach(([i,j,s])=>hits.push([a+i,a+j,s])):/^[xyzt]$/.test(r)||skip(r)||miss.push(r)}continue}
 if(used.some(u=>a<u[1]&&a+r.length>u[0]))continue;
  if(r==="a"&&/^ (?:(?!(?:sin|cos|tan|and|for)\b)[a-z]{3}|\d|T\b|[A-Z][a-z]{2})/.test(masked.slice(a+1))||r==="A"&&/^ [a-z]{4}/.test(masked.slice(a+1)))continue;
  const p=split(T,r);if(p)p.forEach(([i,j,s])=>hits.push([a+i,a+j,s]));
  else if(!WORD.has(r)&&!/^[a-zA-Z]?[a-z]{2,}$/.test(r)&&!/^[π∞]$/.test(r)&&!skip(r)){const q=r[0]==="d"&&r.length>1&&split(T,r.slice(1));if(q){q.forEach(([i,j,s])=>hits.push([a+1+i,a+1+j,s]));hits.push([a,a+1,TINY])}else miss.push(r)}
  if(dv&&/^d[xyzAVMtpuhE]$/.test(r))hits.push([a,a+1,TINY]);
 }
 for(const m of masked.matchAll(/[ⁿᵃᵇᶜᵏᵐˣᵗˢ]/g)){if(used.some(u=>m.index<u[1]&&m.index>=u[0]))continue;const s=lookup(T,UP[m[0]]);s?hits.push([m.index,m.index+1,s]):miss.push(m[0])}
 return{hits:hits.sort((x,y)=>x[0]-y[0]),miss};
}
/* fixed numbers (127, 0.87 …) in the theory boxes and derivations */
function numbers(k,text){const T={...NUM["*"],...NUM[k.replace(/[~^&%$]$/,"")],...NUM[k]},o=[];for(const m of text.matchAll(/(?<![\d.₀-₉_\p{L}])\d[\d.]*(?: \d{3})*(?!\d)/gu)){const n=T[m[0].replace(/\.$/,"")];if(n&&!o.includes(n))o.push(n)}return o}
function where(list){const by=new Map();list.forEach(s=>by.has(s.m)?by.get(s.m).push(s):by.set(s.m,[s]));/* letters that share a meaning keep the order in which it names them */
 by.forEach((l,m)=>by.set(m,l.sort((a,b)=>(a.o||0)-(b.o||0)).map(s=>s.k)));return list.length?`<dl class="where">${[...by].map(([m,ks])=>({m,ks})).map(s=>`<div><dt>${s.ks.map(pretty).join(", ")}</dt><dd>${esc(s.m)}</dd></div>`).join("")}</dl>`:""}
/* the text of a box, with raised parts written as ^(…) so that they are not taken for subscripts */
const boxText=h=>{const e=document.createElement("div");e.innerHTML=h.replace(/<sup[^>]*>(.*?)<\/sup>/g,(m,a)=>a.replace(/<[^>]+>/g,"")==="−"?"⁻":"^("+a+")").replace(/<\/(div|span|p|li)>|<br\/?>/g,"\n");return e.textContent.replace(/\[\[[^\]]*\]\]/g,"…")};
const derivText=d=>[...d.querySelectorAll(":scope>p:not(.small),li,.eq")].map(e=>boxText(e.innerHTML)).join("\n");
const derivHits=(k,d)=>{const t=derivText(d);k+="~";return[...find(k,t).hits.map(h=>h[2]),...numbers(k,t)]};
function symbols(note,k){
 const block=(els,wrap)=>{const seen=new Map();els.forEach(el=>{
  const fresh=[],bl=wrap?[...el.querySelectorAll(".bl")]:[];
  const whole=wrap?el.textContent:"";
  (bl.length?bl:[el]).forEach(e=>{/* a box may have several lines */
   const text=wrap?e.textContent:boxText(e.innerHTML),{hits}=find(wrap?k:k+"^",text,whole);
   /* shown at its first use, and again when it means something else than before */
   hits.forEach(h=>{const c=canon(h[2].k);if(seen.get(c)!==h[2].m){seen.set(c,h[2].m);if(!fresh.includes(h[2]))fresh.push(h[2])}});
   if(wrap&&e.children.length===0){let out="",i=0;hits.forEach(([a,b,s])=>{if(a<i)return;const raw=text.slice(a,b),u=s.k.indexOf("_"),sub=u>0&&raw===s.k.replace("_","");out+=esc(text.slice(i,a))+`<span class="sy" title="${esc(s.m)}">${sub?pretty(s.k):esc(raw)}</span>`;i=b});e.innerHTML=(out+esc(text.slice(i))).replace(RAISE,"<sup>$1$2</sup>").replace(/\^(<span[^>]*>(?:[^<]|<sub>[^<]*<\/sub>)*<\/span>)/g,"<sup>$1</sup>")}
  });
  if(!wrap)numbers(k,boxText(el.innerHTML)).forEach(n=>{if(!seen.has("#"+n.k)){seen.set("#"+n.k,1);fresh.push(n)}});
  if(fresh.length){el.classList.add("haswhere");el.insertAdjacentHTML("afterend",where(fresh))}
 })};
 block(note.querySelectorAll(".lesson .board"),true);
 block([...note.querySelectorAll(".part .eq:not([data-own])")].filter(e=>!e.closest(".deriv")),false);
 const th=note.querySelector("[data-theory]");if(th){const h=textHits(k,th);if(h.length)th.insertAdjacentHTML("beforebegin",`<details class="symlist"><summary>What the letters in this part mean</summary>${where(h)}</details>`)}
 /* each derivation says first what its letters mean */
 note.querySelectorAll(".deriv").forEach(d=>{const l=d.querySelector("ol"),h=[...new Set(derivHits(k,d))];if(l&&h.length)l.insertAdjacentHTML("beforebegin",where(h))});
}
/* a typed formula such as cNcsc becomes c N(c) s(c) with real subscripts, using the chapter's own list of symbols */
const RAISE=/\^\(((?:[^()]|\([^()]*\))*)\)|\^([−-]?(?:\d+(?:\.\d+)?|\.\d+)(?:\/\d+)?|½|[\p{L}](?:_\w+|<sub>[^<]*<\/sub>)?)/gu;
N.nice=(k,t)=>{if(/<\/?[a-z]/.test(t))return t;
 const one=t=>{const {hits}=find(k,t);let out="",i=0,end=-1;
  hits.forEach(([a,b,s])=>{if(a<i||t[b-1]==="_"||t[b]==="_")return;if(a>i)out+=esc(t.slice(i,a));const c=t[a-1]||"";if(a===end||/[)\]]/.test(c)||/\d/.test(c)&&!/\^[\d./]*$/.test(t.slice(0,a)))out+="\u2009";out+=pretty(s.k);i=end=b});
  return(out+esc(t.slice(i))).replace(RAISE,"<sup>$1$2</sup>")};
 t=t.replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/&amp;/g,"&");
 const p=t.split(/; |, (?=[\p{L}Σ][^ ,=]{0,8} = )/u);return(p.length>1&&p.filter(x=>/[=≤≥≈]/.test(x)).length>1?p:[t]).map(one).join("<br>")};
N.niceMiss=()=>{const out={};for(const a in N.acts)N.acts[a].qs.forEach((q,i)=>{const k=a+"."+(i+1),m=new Set();[...(q.formulas||[]).map(f=>f[1]),...(q.remember||[])].filter(t=>!/</.test(t)).forEach(t=>find(k,t).miss.forEach(x=>m.add(x)));if(m.size)out[k]=[...m]});return out};
/* for checking: formulas whose letters nobody has explained */
const boxes=(k,q)=>{const d=document.createElement("div"),txt=boxText;d.innerHTML=q.theory||"";
 return[...(N.lessons[k]||[]).filter(l=>l[0]==="b").map(l=>["b",l[1]]),...[...d.querySelectorAll(".eq:not([data-own])")].map(e=>["eq",txt(e.innerHTML)]),...(q.deriv||[]).map(v=>["dv",txt([v.pre||"",...v.steps,v.res||""].join("\n"))])]};
/* formulas in the running text of the theory: list items, table cells and paragraphs */
const FORMULA=/[=∝≤≥≈<>]/;
const textRows=root=>[...root.querySelectorAll("li,td,p")].filter(e=>!e.querySelector("li")&&!e.closest(".where,.eq,.deriv,.fig,.symlist")).map(e=>boxText(e.innerHTML)).flatMap(t=>t.split(/(?<=[^A-Z][.;:]) |\n/)).filter(t=>FORMULA.test(t));
/* one fold-out list for the running text of the theory */
const textHits=(k,root)=>{const m=new Map();textRows(root).forEach(x=>find(k+"&",x).hits.forEach(h=>{if(h[2]!==TINY)m.set(canon(h[2].k),h[2])}));return[...m.values()]};
N.textMeanings=()=>{const out=[];for(const a in N.acts)N.acts[a].qs.forEach((q,i)=>{const k=a+"."+(i+1),d=document.createElement("div");d.innerHTML=q.theory||"";const h=textHits(k,d);if(h.length)out.push([k,h.map(s=>[s.k,s.m])])});return out};
/* the formula sheet and "Remember" share one list (suffix %), each worked example has its own (suffix $) */
const fold=h=>h.length?`<details class="symlist"><summary>What the letters mean</summary>${where(h)}</details>`:"";
const listOf=(k,texts,nums)=>{const skipFirst=k.endsWith("$")?1:0;const m=new Map(),miss=new Map(),whole=texts.join("\n");texts.slice(skipFirst).forEach(x=>{const f=find(k,x,whole);f.hits.forEach(h=>m.set(h[2]===TINY?"d…":canon(h[2].k),h[2]));f.miss.forEach(r=>miss.has(r)||miss.set(r,x))});if(nums)numbers(k,whole).forEach(n=>m.set("#"+n.k,n));return{hits:[...m.values()],miss:[...miss]}};
const sheetText=q=>[...(q.formulas||[]).map(f=>boxText(f[1])),...(q.remember||[]).map(boxText).filter(t=>FORMULA.test(t))];
const exText=s=>[s.t,s.given,s.req,s.assume,s.eq,...s.rows.flat(),s.answer].filter(Boolean).map(boxText);
/* formulas in the cells of the sheet's tables */
const CELL=/[=∝≤≥≈√²³]|[\p{L}₀-₉)] ?\/ ?[(\p{L}]/u;
const tabText=(k,q)=>(q.plan||[]).filter(x=>Array.isArray(x)).flatMap(x=>{const d=document.createElement("div");d.innerHTML=N.sheetTable(k,x);return[...d.querySelectorAll("td")].map(e=>boxText(e.innerHTML)).map(t=>t.replace(/(?:k?N|kg|veh)\/m?m[²³]|on each m²|\(von [^)]*\)/gu,"")).filter(t=>CELL.test(t))});
N.tabMiss=()=>every((k,q,o)=>{const l=listOf(k+"%",tabText(k,q));if(l.miss.length)o.push([k,l.miss])});
N.rowHits=(k,t)=>find(k+"%",boxText(t),boxText(t)).hits.map(h=>[h[2].k,h[2].m]);
N.sheetFold=(k,q)=>fold(listOf(k+"%",sheetText(q),1).hits);
N.exFold=(k,s)=>fold(listOf(k+"$",exText(s)).hits);
const every=f=>{const out=[];for(const a in N.acts)N.acts[a].qs.forEach((q,i)=>f(a+"."+(i+1),q,out));return out};
N.sheetMiss=()=>every((k,q,o)=>{const l=listOf(k+"%",sheetText(q));if(l.miss.length)o.push([k,l.miss])});
N.exMiss=()=>every((k,q,o)=>(q.solved||[]).forEach(s=>{const l=listOf(k+"$",exText(s));if(l.miss.length)o.push([k,s.t,l.miss])}));
N.sheetMeanings=()=>every((k,q,o)=>{const x=sheetText(q);if(x.length)o.push([k,x,listOf(k+"%",x,1).hits.map(s=>[s.k,s.m])])});
N.exMeanings=()=>every((k,q,o)=>(q.solved||[]).forEach(s=>o.push([k,s.t,exText(s),listOf(k+"$",exText(s)).hits.map(h=>[h.k,h.m])])));
N.textMiss=()=>{const out=[];for(const a in N.acts)N.acts[a].qs.forEach((q,i)=>{const k=a+"."+(i+1),d=document.createElement("div"),m=new Map();d.innerHTML=q.theory||"";textRows(d).forEach(x=>find(k+"&",x).miss.forEach(r=>{if(!m.has(r))m.set(r,x)}));if(m.size)out.push([k,[...m]])});return out};
N.unexplained=ctx=>{const out={};for(const a in N.acts)N.acts[a].qs.forEach((q,i)=>{const k=a+"."+(i+1),m=new Map();boxes(k,q).forEach(([w,x])=>find(k+({dv:"~",eq:"^"}[w]||""),x).miss.forEach(r=>{if(!m.has(r))m.set(r,w+": "+x)}));if(m.size)out[k]=ctx?Object.fromEntries(m):[...m.keys()]});return out};
/* places named in symbols.js that no lesson box has */
N.lostBoxes=()=>Object.entries(BOX).flatMap(([k,l])=>k.endsWith("$")?l.flatMap(b=>b.s.filter(x=>!(N.acts[k.split(".")[0]].qs[parseInt(k.split(".")[1])-1].solved||[]).some(e=>exText(e).join("\n").includes(x))).map(x=>k+"@"+x)):l.flatMap(b=>b.s.filter(x=>!(N.lessons[k]||[]).some(y=>y[0]==="b"&&boxText(y[1].split(" || ").join("\n")).includes(x))).map(x=>k+"@"+x)));
/* fixed numbers in the theory boxes and derivations that nobody has explained; and, for reading, what each box says about its letters */
N.unexplainedNumbers=()=>{const out={};for(const a in N.acts)N.acts[a].qs.forEach((q,i)=>{const k=a+"."+(i+1),m=new Map();boxes(k,q).filter(b=>b[0]!=="b").forEach(([w,x])=>{const have=numbers(k+({dv:"~",eq:"^"}[w]||""),x).map(n=>n.k);x=x.replace(/\((?:as in )?\d+\.\d+\)|Chapter \d+\.\d+|law, \d\.\d|\d+°/g,m=>" ".repeat(m.length));for(const r of x.matchAll(/(?<![\d.₀-₉_\p{L}–])\d[\d.]*(?: \d{3})*/gu)){const n=r[0].replace(/\.$/,"");if((/\./.test(n)||w!=="dv"&&+n.replace(/ /g,"")>12)&&!have.includes(n)&&!m.has(n))m.set(n,w+": "+x.slice(Math.max(0,r.index-45),r.index+35))}});if(m.size)out[k]=Object.fromEntries(m)});return out};
N.meanings=()=>{const out=[];for(const a in N.acts)N.acts[a].qs.forEach((q,i)=>{const k=a+"."+(i+1);boxes(k,q).forEach(([w,x])=>out.push([k,w,x,[...new Set([...find(k+({dv:"~",eq:"^"}[w]||""),x).hits.map(h=>h[2]),...(w==="b"?[]:numbers(k+({dv:"~",eq:"^"}[w]||""),x))])].map(s=>[s.k,s.m])]))});return out};

/* ---------- words ---------- */
const DEF={},forms=[];
window.NAGAR_GLOSS.split("\n").forEach(l=>{const i=l.indexOf(" = ");if(i<0)return;const names=l.slice(0,i).split(" | ").map(s=>s.trim()),d={t:names[0],m:l.slice(i+3).trim()};names.forEach(n=>{DEF[n.toLowerCase()]=d;forms.push(n)})});
const rx=s=>s.replace(/[.*+?^${}()|[\]\\]/g,"\\$&").replace(/\s+/g,"\\s+");
const TERM=new RegExp("(?<![\\p{L}\\p{N}-])("+forms.sort((a,b)=>b.length-a.length).map(rx).join("|")+")(?:es|s)?(?![\\p{L}\\p{N}])","giu");
/* words that mean something else outside their own subject are linked only in these acts */
const ONLY={};"cover:4,8 bond:4,8 float:14 head:3,10,11,12 heel:7,8,11 toe:7,8,11,3 web:5,6,8,9 flange:5,8,9 pile:7 raft:3,7,8 tender:14 creep:4,8 dip:2 overhang:1,5,6 strike:2,13 fault:2,13 cant:13 yield:5,8,9 groyne:11 bleeding:4,13 regime:11,12 sleeper:13 inversion:12 crashing:14 couple:1,5 apron:10,11 seasoning:4 shrinkage:4,8,13 hardness:12 ballast:13 camber:13 hydration:4 slump:4 tension:1,5,6,7,8,9 truss:1,6,9 spur:11 header:4 stretcher:4 crest:10,11".split(" ").forEach(x=>{const [t,a]=x.split(":");ONLY[t]=a.split(",")});ONLY["critical depth"]=["10","11"];
const odd=(t,s,i,act)=>(ONLY[t]&&!ONLY[t].includes(act))||/^ (?:of|up)\b/.test(s.slice(i))&&/^(?:pile|couple|yield)$/.test(t)||t==="cover"&&/covers$/i.test(s.slice(0,i))||t==="head"&&/^ discharge/.test(s.slice(i))||t==="ghat"&&/Western $/.test(s.slice(0,i-5));
const NO="a,button,h1,h2,h3,h4,svg,.sim,.yt,.quiz,.pqa,.pqh,.pqc,.board,.eq,.where,.f,.who,.dev,.srcs,.gl,figcaption b,.kicker,.sub,label,input";
function words(note,act){
 const areas=[...note.querySelectorAll(":scope > .walk,:scope > .part")],talk=[...note.querySelectorAll(":scope > .line")];
 const run=(roots)=>{const seen=new Set();roots.forEach(root=>{
  const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT),ns=[];let n;while(n=w.nextNode())if(n.data.trim()&&!n.parentElement.closest(NO))ns.push(n);
  ns.forEach(n=>{let last=0,f=null;const s=n.data;
   for(const m of s.matchAll(TERM)){const d=DEF[m[1].toLowerCase().replace(/\s+/g," ")];if(!d||seen.has(d.t)||odd(d.t,s,m.index+m[0].length,act)||(m[1]==="BOD"?false:/^(BOD|COD|CBR)$/i.test(m[1])&&m[1]!==m[1].toUpperCase()))continue;seen.add(d.t);f=f||document.createDocumentFragment();f.append(s.slice(last,m.index));const e=document.createElement("span");e.className="gl";e.tabIndex=0;e.setAttribute("role","button");e.dataset.t=d.t.toLowerCase();e.textContent=m[0];f.append(e);last=m.index+m[0].length}
   if(f){f.append(s.slice(last));n.replaceWith(f)}})})};
 if(talk.length)run(talk);areas.forEach(a=>run([a]));
}
/* "IS 456, cl. 31.6.3" opens a card with the name of the code and the clause; also in formula boxes and questions */
const CODE={};(window.NAGAR_CODES||"").split("\n").forEach(l=>{const m=l.match(/^(\d+) = (.+?) \| (.+?) \| (.+)$/);if(m)CODE[m[1]]={y:m[2],n:m[3],w:m[4]}});
const CITE=/IS (\d{3,5})(?!\d)(?::\d{4})?(?: \(?Part \d\)?)?(?:,? cl(?:auses?|\.) (\d+(?:\.\d+)*))?/g;
N.codes=root=>{if(!root)return;root.querySelectorAll(".sy").forEach(e=>{if(e.textContent==="IS"&&/^ \d{3}/.test(e.nextSibling&&e.nextSibling.data||"")){const p=e.parentNode;e.replaceWith("IS");p.normalize()}});const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT),ns=[];let n;while(n=w.nextNode()){CITE.lastIndex=0;if(CITE.test(n.data)&&!n.parentElement.closest("a,button,h1,h2,h3,h4,svg,.sim,.yt,.gl,label,input,select,summary"))ns.push(n)}
 ns.forEach(n=>{const s=n.data,f=document.createDocumentFragment();let last=0;for(const m of s.matchAll(CITE)){if(!CODE[m[1]])continue;const e=document.createElement("span");e.className="gl";e.tabIndex=0;e.setAttribute("role","button");e.dataset.is=m[1];if(m[2])e.dataset.cl=m[2];e.textContent=m[0];f.append(s.slice(last,m.index),e);last=m.index+m[0].length}
  if(last){f.append(s.slice(last));n.replaceWith(f)}})};
const tip=document.createElement("div");tip.id="gltip";tip.hidden=true;tip.setAttribute("role","tooltip");document.body.append(tip);
let cur=null,tm;
function show(e){const c=CODE[e.dataset.is],d=c?{t:"IS "+e.dataset.is+(e.dataset.cl?", clause "+e.dataset.cl:""),m:`${c.n}. Edition: ${c.y}. ${c.w}`}:DEF[e.dataset.t];if(!d)return;clearTimeout(tm);cur=e;e.setAttribute("aria-describedby","gltip");const P=(window.NAGAR_PHOTOS||{})[(window.NAGAR_GLPIC||{})[d.t.toLowerCase()]];tip.classList.toggle("pic",!!P);tip.innerHTML=(P?`<img src="${P.src}" alt="${esc(P.shows)}">`:"")+`<b>${esc(d.t[0].toUpperCase()+d.t.slice(1))}</b>${esc(d.m)}`+(P?`<small>Photo: ${esc(P.author)}, ${esc(P.lic)}, Wikimedia Commons</small>`:"");tip.hidden=false;
 const r=e.getClientRects()[0],w=tip.offsetWidth,h=tip.offsetHeight;tip.style.left=Math.max(8,Math.min(r.left,document.documentElement.clientWidth-w-8))+"px";tip.style.top=(r.top-h-8>64?r.top-h-8:r.bottom+8)+"px"}
function off(){clearTimeout(tm);if(cur)cur.removeAttribute("aria-describedby");cur=null;tip.hidden=true}
const gl=e=>e.target.closest&&e.target.closest(".gl");
document.addEventListener("pointerover",e=>{if(e.pointerType!=="mouse"||e.buttons)return;const g=gl(e);if(g){clearTimeout(tm);tm=setTimeout(()=>show(g),120)}else if(cur&&!tip.contains(e.target)){clearTimeout(tm);tm=setTimeout(off,200)}else if(tip.contains(e.target))clearTimeout(tm);else clearTimeout(tm)});
document.addEventListener("focusin",e=>{const g=gl(e);if(g&&g.matches(":focus-visible"))show(g)});document.addEventListener("focusout",e=>{if(gl(e))off()});
document.addEventListener("click",e=>{const g=gl(e);if(g&&getSelection().isCollapsed)show(g);else if(!tip.contains(e.target))off()});
document.addEventListener("keydown",e=>{if(e.key==="Escape")off();else if((e.key==="Enter"||e.key===" ")&&gl(e)){e.preventDefault();show(gl(e))}});
addEventListener("scroll",()=>{if(!tip.hidden)off()},{passive:true});
/* chapter numbers become links: all of them in "Builds on" and "Leads to", in the text only where they are named as chapters */
const isCh=t=>{const [a,b]=t.split(".");return !!(N.acts[a]&&N.acts[a].qs[b-1])},aTo=(t,x)=>`<a href="#act${t.replace(".","-q")}">${x||t}</a>`;
N.refs=(h,own)=>h.split(/(<a [^>]*>.*?<\/a>)/).map(p=>{const m=p.match(/^<a href="#act(\d+)-q(\d+)"/),late=c=>own&&+c.split(".")[0]+c.split(".")[1]/100>own?' <small>(comes later)</small>':"";if(m)return p+late(m[1]+"."+m[2]);return p.replace(/(?:Act )?(?<![\d.])(\d{1,2}\.\d{1,2})(?![\d.])((?: (?!\d|Act |·)[^,;:<(]+)?)/g,(x,c,w)=>isCh(c)?aTo(c,x)+late(c):x)}).join("");
const REF=/\b[Cc]hapters? (\d{1,2}\.\d{1,2})(?!\d)|\bAct (\d{1,2}\.\d{1,2})(?!\d)|\bAct (\d{1,2})(?![\d.]\d)|(?<=\b(?:in|of|from) )(1[2-5]\.\d{1,2})(?=[.,:;?)]| (?:and|where|we|you)\b|$)/g;
function links(note,k){const own=k;note.querySelectorAll(".line>span:last-child,.lesson td,[data-theory] p,[data-theory] li,.remember li").forEach(root=>{const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT),ns=[];let n;while(n=w.nextNode()){REF.lastIndex=0;if(REF.test(n.data)&&!n.parentElement.closest("a,button,.eq,svg,.sim"))ns.push(n)}
 ns.forEach(n=>{const s=n.data,f=document.createDocumentFragment();let last=0;REF.lastIndex=0;for(const m of s.matchAll(REF)){const c=m[1]||m[2]||m[4];if(c?!isCh(c)||c===own:!N.acts[m[3]]||m[3]===own.split(".")[0])continue;const a=document.createElement("a");a.className="ref";a.href=c?"#act"+c.replace(".","-q"):"#act"+m[3];a.textContent=m[0];f.append(s.slice(last,m.index),a);last=m.index+m[0].length}
  if(last){f.append(s.slice(last));n.replaceWith(f)}})})}
N.explain=(note,k)=>{off();if(!note)return;symbols(note,k);links(note,k);words(note,k.split(".")[0])};
N.explainOff=off;
/* ---------- real subscripts ---------- */
/* x_u, x_{n+1}, h^0.75 and the usual short names (fck, xu, Ast) become proper sub- and superscripts, also inside drawings */
const SHORT="fck fcr fcd fsc fst fyw fy fu xu,max xu,lim xu Ast,lim Ast,min Ast Asc Asv Mu,lim Mu Mcr Vus Vu Puz Pu Tu wu Ec Es Df bf bw yf Ld Zp Ze Mp Tdg Tdn Tdb Nq Nc Nγ sc sq sγ dq dγ τc,max τc τv τbd γm γf σcbc σst σct σcc emin",
 PAT=new RegExp("(?<![\\p{L}_.])([\\p{L}Σ√]{1,3}′?)_(?!checks)(\\{[^{}]{1,8}\\}|[\\p{L}\\d]+(?:,(?:max|min|lim|safe))?)(?:\\^\\(([^()]{1,6})\\))?|(\\p{L})\\^(\\d+(?:\\.\\d+)?)|(?<![\\p{L}_])("+SHORT.split(" ").map(x=>x.replace(".","\\.")).join("|")+")(?![\\p{L}\\d_])","gu"),
 SKIP="sub,tspan,.where dt,script,style,textarea,input,select,[contenteditable],.gl,#gltip",SVGNS="http://www.w3.org/2000/svg";
N.subs=root=>{if(!root)return;const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT),ns=[];let n;while(n=w.nextNode()){PAT.lastIndex=0;if(PAT.test(n.data)&&!n.parentElement.closest(SKIP))ns.push(n)}
 PAT.lastIndex=0;ns.forEach(n=>{const s=n.data,svg=n.parentElement.namespaceURI===SVGNS,f=document.createDocumentFragment();let last=0;
  const small=(t,up)=>{if(!svg){const e=document.createElement(up?"sup":"sub");e.textContent=t;f.append(e);return}
   const a=document.createElementNS(SVGNS,"tspan"),b=document.createElementNS(SVGNS,"tspan");a.setAttribute("dy",up?"-.45em":".3em");a.setAttribute("font-size",".8em");a.textContent=t;b.setAttribute("dy",up?".36em":"-.24em");b.textContent="\u200b";f.append(a,b)};
  for(const m of s.matchAll(PAT)){f.append(s.slice(last,m.index));last=m.index+m[0].length;
   if(m[1]){f.append(m[1]);small(m[2].replace(/[{}]/g,""));if(m[3])small(m[3],true)}else if(m[4]){f.append(m[4]);small(m[5],true)}else{const h=m[6][0];f.append(h);small(m[6].slice(1))}}
  f.append(s.slice(last));n.replaceWith(f)})};
/* the letter x is set as a curved italic letter, so that nobody takes it for the sign × */
const EX=/(?<![\p{L}])(?:x[\p{L}]?|(?![eoa]x)[\p{L}]x|ΣFx|ΣAx|γAx|Mux|Pbx|Ixx|Cxy|τxy|γxy|kxkz|αwlx)(?![\p{L}])/gu,XSKIP=".vx,script,style,textarea,input,select,[contenteditable],#gltip";
N.vars=root=>{const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT),ns=[];let n;while(n=w.nextNode()){EX.lastIndex=0;if(EX.test(n.data)&&!n.parentElement.closest(XSKIP))ns.push(n)}
 EX.lastIndex=0;ns.forEach(n=>{const s=n.data,svg=n.parentElement.namespaceURI===SVGNS,f=document.createDocumentFragment();let last=0;
  for(const m of s.matchAll(EX))for(let i=m.index;i<m.index+m[0].length;i++){if(s[i]!=="x")continue;let j=i+1;while(/\p{M}/u.test(s[j]||""))j++;
   const e=svg?document.createElementNS(SVGNS,"tspan"):document.createElement("i");e.setAttribute("class","vx");e.textContent=s.slice(i,j);f.append(s.slice(last,i),e);last=j}
  f.append(s.slice(last));n.replaceWith(f)})};
/* a^(…) and a^2.5 are raised wherever they stand in the text */
const raise=root=>{const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT),ns=[];let n;while(n=w.nextNode()){RAISE.lastIndex=0;if(RAISE.test(n.data)&&n.parentElement.namespaceURI!==SVGNS&&!n.parentElement.closest(SKIP+",sup"))ns.push(n)}
 ns.forEach(n=>{const f=document.createDocumentFragment(),s=n.data;let last=0;for(const m of s.matchAll(RAISE)){f.append(s.slice(last,m.index));last=m.index+m[0].length;const e=document.createElement("sup");e.textContent=m[1]??m[2];f.append(e)}f.append(s.slice(last));n.replaceWith(f)})};
const subsOnly=N.subs;N.subs=root=>{if(!root)return;raise(root);subsOnly(root);N.vars(root)};
N.subsLive=root=>{N.subs(root);root.querySelectorAll(".sim").forEach(el=>new MutationObserver(()=>N.subs(el)).observe(el,{childList:true,subtree:true}))};
})();
/* Tripura: formulas with real fractions, roots and tall brackets, drawn after the letters are explained.
   Only wraps what stands on the page. The slash and brackets that are no longer needed stay in the text, unseen,
   so highlights, copying and the checks work as before. app.js calls NAGAR.stack(root). */
(()=>{
const N=window.NAGAR;
const BLOCK=/^(DIV|P|OL|UL|LI|DL|DD|DT|TABLE|TBODY|THEAD|TR|TD|TH|BR|FIGURE|DETAILS|SUMMARY)$/;
const OPEN="([{",CLOSE=")]}",POST=/^[*²³⁴⁵⁶⁷⁸⁹⁰¹⁻⁺ⁿᵃᵇᶜᵏᵐˣᵗˢ′″]$/,WORDCH=/[\p{L}\p{M}\p{N}.₀-₉_%°½¼¾⅓⅔∞!]/u,OPER=/^[=+−×÷±<>≤≥≈≠,;:→·∝✓|–-]$/;
const FN=/^Δ?(?:sin|cos|tan|cot|sec|log|ln|exp|sinh|cosh|tanh|max|min|log₁₀|arctan|det|Σ)[²³]?$/;
/* slashes that belong to a unit (kN/m²) or a year (2024/25) */
const U2="(?:mm|cm|m|km|kN|kg|g|mg|µg|μg|L|mL|s|h|hr|min|day|days|d|year|yr|month|week|ha|J|kWh|kW|veh|person|head|lane|t|K|°C|N|mol|bag|piece|unit|hour|trip|truck|capita|storey|worker|point|side)";
const UNITS=[
 new RegExp("(?<![\\p{L}\\d])(?:mm|cm|km|kN(?:·m)?|MN|N·m|N·s|kg|mg|µg|μg|meq|mol|mL|ML|MLD|kJ|MJ|kW|MW|kWh|veh|rad|Rs|dB|kV|mW|Gt|equivalents?|µmol|mmol|litres?|l|GN|GPa|Wb|atoms|electrons|µm|μm|µS|μS|mS|persons?|people|vehicles?|lorries|trucks|pcu|PCU|kPa|MPa|ha|lakh|million|cal|bar)[²³⁴]?\\^?/(?="+U2+"(?![\\p{L}₀-₉_]))","gu"),
 new RegExp("(?<=[\\d½¼¾)⁰¹²³⁴⁵⁶⁷⁸⁹] ?|\\bin |\\bper |^|\\(|\\[|= )(?:m/(?=s)|(?<!= )m[²³⁴]?/(?=(?:s|h|min|day|m|km|year|kg|g|ha|t|kN|month|week|person|N)(?![\\p{L}₀-₉_]))|N/(?=(?:mm|m|cm)(?![\\p{L}₀-₉_]))|(?<!\\()[gLJt]/(?=(?:s|h|m|cm|L|mol|day|kg|min|year|g|ha|km|person|head|mL|K)(?![\\p{L}₀-₉_]))|[VWA]/(?=m(?![\\p{L}₀-₉_]))|°/(?=(?:m|min|s|h)(?!\\p{L})))","gu"),
 /\b(?:and|he)\/(?=or|she)/g,/\bN\/(?=A\b)/g,/(?<!\p{L})[²³m]*m[²³]\/(?=(?:s|h|day|year)(?!\p{L}))/gu,/(?<!\p{L})N\/(?=(?:mm|cm)[²³]?(?!\p{L}))/gu,/%\/(?=°|\d)/g,/(?<=\bN|θ E|Face L|\bE\s?S|\bL\s?S)\/(?=(?:S|W|R|EF|LF)\b)/g,/(?<=[ ≤]\d\s?d)\/(?=(?:300|450)\b)/g,/(?<=\/(?:kg|m|L|day|person|head)[²³]?)\/(?=\p{L})/gu];
const el=(c,...k)=>{const e=document.createElement("span");e.className=c;e.append(...k);return e};
function run(nodes){/* one line of a formula: the inline nodes between two breaks */
 const flat0=nodes.map(n=>n.textContent).join("");if(!/[/√∛]|\[[^\]]+;/.test(flat0))return false;
 const A=[];nodes.forEach(n=>{if(n.nodeType===3)for(const c of n.data)A.push({c,n:null});else if(n.nodeType===1)A.push({c:"",n,t:n.textContent,post:/^SU[BP]$/.test(n.tagName),sym:n.matches(".sy,.vx,i")})});
 A.forEach(a=>{if(a.n&&!a.post&&/[/√∛]/.test(a.t)&&!a.n.matches("svg,button,a"))run([...a.n.childNodes])});
 let flat="";A.forEach(a=>{a.p=flat.length;flat+=a.n?(a.n.tagName==="SUP"?(/^[23]$/.test(a.t)?"²":"^"+a.t):a.t):a.c});
 const unit=new Set();for(const m of flat.matchAll(/(?<!\d)(?:19|20)(\d\d)\/(\d\d)(?!\d)/g))if((+m[1]+1)%100===+m[2])unit.add(m.index+4);UNITS.forEach(r=>{for(const m of flat.matchAll(r))unit.add(m.index+m[0].lastIndexOf("/"))});for(const m of flat.matchAll(UNITS.at(-1)))unit.add(m.index);
 A.forEach(a=>{if(a.c==="/"&&unit.has(a.p))a.unit=true});
 /* brackets */
 let i=0;const tree=stop=>{const L=[];while(i<A.length){const a=A[i];if(a.c&&OPEN.includes(a.c)){const s=i++,k=tree(CLOSE[OPEN.indexOf(a.c)]);if(i<A.length&&A[i].c===CLOSE[OPEN.indexOf(a.c)]){L.push({br:1,o:a.c,e:A[i].c,k});i++}else{L.push(a,...k)}continue}if(a.c&&a.c===stop)return L;L.push(a);i++}return L};
 const L=tree(null);if(i<A.length)return false;
 const at=nodes[0].parentNode,mark=document.createComment("");at.insertBefore(mark,nodes[0]);const out=draw(L,true);nodes.forEach(n=>{if(n.parentNode===at)n.remove()});mark.replaceWith(out);return true;
}
const isPost=x=>x&&(x.post||x.c&&POST.test(x.c)||x.n&&POST.test(x.t)),isCh=x=>x&&!x.br&&!x.rt&&!x.fr&&!isPost(x)&&(x.n?(x.sym||WORDCH.test(x.t)):WORDCH.test(x.c)||x.c==="\u2009"||x.c==="/"&&x.unit),txt=l=>l.map(x=>x.fr?txt(x.num)+"/"+txt(x.den):x.rt?"√"+txt(x.k):x.br?x.o+txt(x.k)+x.e:x.n?x.t:x.c).join("");
const word=(L,a,b)=>{const t=L.slice(a,b);if(t.some(x=>x.n&&x.n.matches(".gl")&&x.t.length>2))return true;if(t.some(x=>x.br||x.n&&!x.n.matches(".gl")||x.rt||x.fr))return false;const s=txt(t);return !FN.test(s)&&((/^[a-z’'-]{3,}$/.test(s)||STOPW.test(s)&&s!=="a")||/^(?!Wab)[A-Z][a-z]{2,}$/.test(s))};
const STOPW=/^(?:is|and|so|if|gives|always|about|then|by|as|or|belongs|goes|here|now|not|than|are|was|times|put|both|after|vs|EQ|seismic|to|of|in|at|on|the|a|for|from|its|per)$/,SMALL=/^(?:to|with|it|of|in|at|on|the|a|for|from|its|per)$/;
function back(L,j){/* start of the factor that ends at j */
 const e=j;if(L[j].c==="|"){let k=j-1;while(k>=0&&L[k].c!=="|")k--;if(k<0)return e+1;k--;while(k>=0&&(isCh(L[k])||isPost(L[k])))k--;return k+1}
 while(j>=0&&isPost(L[j]))j--;if(j<0)return e+1;
 if(L[j].br||L[j].rt){j--;while(j>=0&&(isCh(L[j])||isPost(L[j])))j--;if(j>=0&&/[√∛]/.test(L[j].c||""))j--;return j+1}
 if(L[j].fr)return j;
 if(!isCh(L[j]))return e+1;
 while(j>=0&&(isCh(L[j])||isPost(L[j])))j--;
 while(j>0&&L[j].c===" "&&/^\d{3}(?!\d)/.test(txt(L.slice(j+1,j+5)))&&/\d/.test(L[j-1].c||"")&&!/\./.test(txt(L.slice(Math.max(0,j-4),j)))){j--;while(j>=0&&/[\d.]/.test(L[j].c||""))j--}
 if(j>=0&&/[√∛Δ∂]/.test(L[j].c||""))j--;return j+1}
function fwd(L,j){/* end of the factor that starts at j */
 const s=j;if(L[j]&&/[−-]/.test(L[j].c||"")&&!L[j].n)j++;while(L[j]&&/[√∛Δ∂Σ]/.test(L[j].c||""))j++;if(!L[j])return s;
 const b=j;while(L[j]&&(isCh(L[j])||isPost(L[j])))j++;
 while(L[j]&&L[j].c===" "&&/^\d{3}(?![\d.])/.test(txt(L.slice(j+1,j+5)))&&/^\d{1,3}(?: \d{3})*$/.test(txt(L.slice(b,j)))){j+=4}
 const num=/^[\d.]+$/.test(txt(L.slice(b,j)));
 while(L[j-1]&&L[j-1].c==="."&&j-1>b&&!(L[j]&&isCh(L[j])))j--;
 if(L[j]&&(L[j].rt||L[j].br&&(j===b||L[j].o!=="["||FN.test(txt(L.slice(b,j)))))){const lone=j===b&&L[j].br;j++;while(L[j]&&(isPost(L[j])||!lone&&(isCh(L[j])||L[j].br&&L[j].o==="(")))j++}
 else if(L[j]&&/[√]/.test(L[j].c||"")&&j>b)j=fwd(L,j);
 else if(FN.test(txt(L.slice(s,j)).trim())&&L[j]&&L[j].c===" ")j=fwd(L,j+1);
 if(L[j]&&L[j].c==="|"){let k=j+1;while(L[k]&&L[k].c!=="|"&&k<j+8)k++;if(L[k]&&L[k].c==="|")j=k+1}
 while(j-1>s&&L[j-1].c==="."&&!(L[j]&&isCh(L[j])))j--;return j>b||j>s&&!/[−-]$/.test(txt(L.slice(s,j)))?j:s}
function fractions(L){
 for(let i=0;i<L.length;i++){if(L[i].br&&!L[i].done){L[i].k.sub=1;L[i].k=fractions(L[i].k);L[i].done=1}}
 /* roots first */
 for(let i=0;i<L.length;i++)if(/^[√∛]$/.test(L[i].c||"")&&L[i+1]){if(L[i+1].br)L.splice(i,2,{rt:L[i].c,k:L[i+1].k,o:L[i+1].o,e:L[i+1].e});else{let j=i+1;if(/[0-9.]/.test(L[j].c||"")){while(L[j]&&/[\d.]/.test(L[j].c||""))j++;while(L[j]&&L[j].c===" "&&/^\d{3}(?![\d.])/.test(txt(L.slice(j+1,j+5))))j+=4;if(/^\s?g/.test(txt(L.slice(j,j+2))))while(isCh(L[j])||isPost(L[j]))j++;else if(L[j-1].c===".")j--}else{while(isCh(L[j])||isPost(L[j]))j++;while(j>i+1&&/[.\u2009]/.test(L[j-1].c||""))j--}if(j>i+1)L.splice(i,j-i,{rt:L[i].c,k:L.slice(i+1,j),o:"",e:""})}}
 for(let i=1;i<L.length;i++){if(L[i].c!=="/"||L[i].unit||!L[i+1]||L[i+1].c===" "||L[i-1].c===" ")continue;
  if(L[i+1].c==="∫"){let s=i-1,e=i+1;while(s>=0&&L[s].c!=="∫")s--;while(e<L.length&&!/[=,;]/.test(L[e].c||""))e++;while(L[e-1].c===" "||L[e-1].c===".")e--;if(s>=0){L.splice(s,e-s,{fr:1,num:L.slice(s,i),den:L.slice(i+1,e)});i=s}continue}
  let a=back(L,i-1),b;if(a>=i)continue;
  /* words: whole/part, only when both sides are short and stand alone */
  const wb=fwd(L,i+1);if(wb<=i+1)continue;b=wb;
  if(a>0&&L[a-1].c==="/"&&!L[a-1].unit)continue;/* 1.2/1.4/1.5 is a list */
  if(word(L,a,i)||word(L,i+1,b)){
   const dt=txt(L.slice(i+1,b)),dn=/^[\d.]+$/.test(dt)||!word(L,i+1,b)&&!/^Σ ?[a-z]{3,}$/.test(dt)&&!/^ of /.test(txt(L.slice(b,b+4)));
   let s=i-1;while(s>=0&&!(L[s].c&&(/[=+−×÷±<>≤≥≈,;:→?]/.test(L[s].c)||L[s].c==="."&&L[s+1].c===" "))&&!L[s].fr)s--;s++;while(L[s].c===" ")s++;
   let e=b;if(!dn){e=i+1;while(e<L.length&&!(L[e].c&&(/[=+−×÷±<>≤≥≈,;:→/]/.test(L[e].c)||L[e].c==="."&&!isCh(L[e+1])))&&!(L[e].c===" "&&L[e+1]&&L[e+1].br))e++;while(L[e-1].c===" ")e--}
   const n=txt(L.slice(s,i)),d=txt(L.slice(i+1,e)),W=(n+" "+d).replace(/\([^)]*\)/g,"").split(/\s+/),pre=txt(L.slice(0,s)).trim().slice(-1),aft=txt(L.slice(e,e+3)).trim()[0]||"";
   const math=/[=×+−≈≤≥÷]/.test(pre)||!pre&&(L.sub||!aft)||/[=+×−<>≤≥]/.test(aft)||pre===":"&&!aft;
   if(!n||!d||!math||/^[/]/.test(aft)||W.some(w=>STOPW.test(w)&&!SMALL.test(w))||n.split(" ").length>10||d.split(" ").length>15)continue;a=s;b=e}
  else{
   for(;;){/* the product to the left */
    if(a>1&&L[a-1].c===" "){const p=L[a-2];if(p.c==="."||p.br&&p.o==="("&&/^[a-g]$/.test(txt(p.k)))break;if(isCh(p)||isPost(p)||p.br||p.rt){const q=back(L,a-2);if(q>a-2||word(L,q,a-1)||q>0&&(L[q-1].c==="/"&&!L[q-1].unit||/['’∫]/.test(L[q-1].c||"")&&/^(?:['’]|∫$)/.test((L[q-1].c||"")+(L[q-1].c==="∫"&&!/^[₀-₉ʰᴸ]/.test(txt([L[q]]))?"x":"")))||/^(?:∂|d)[²³⁴]?\p{L}/u.test(txt(L.slice(a,i)))&&/^(?:∂|d)\p{L}/u.test(txt(L.slice(i+1,b)))||q>0&&L[q-1].c==="|")break;if(/^\d[\d.]*$/.test(txt(L.slice(q,a-1)))&&/^[\d]/.test(txt(L.slice(a,i))))break;if(/^(?:a|A|I)$/.test(txt(L.slice(q,a-1)))&&!L[q].n&&/^[a-z]{3}/.test(txt(L.slice(a,i))))break;a=q;continue}
     if(p.c==="×"&&!(L[a].br&&/\p{L}{4}/u.test(txt([L[a]])))&&a>3&&L[a-3].c===" "&&txt(L.slice(a,i))!=="1"){const q=back(L,a-4);if(q>a-4||L[q].fr||word(L,q,a-3)||q>0&&/[/|^]/.test(L[q-1].c||"")&&!L[q-1].unit||q>1&&L[q-1].c===" "&&/[/]/.test(txt(L.slice(Math.max(0,q-9),q-1)))&&!/[=+−×]/.test(txt(L.slice(Math.max(0,q-9),q-1))))break;if(txt(L.slice(q,i)).length>44)break;a=q;continue}}
    else if(a>0&&(L[a-1].br||L[a-1].rt)){a=back(L,a-1);continue}
    break}
   const d=txt(L.slice(i+1,b));
   {let k=a-1;if(k>0&&L[k].c===" ")k--;if(k>=0&&L[k].c==="Σ"&&(/^Σ/.test(d)||k===a-1&&!/^\s?1$/.test(txt(L.slice(a,i)))&&!/ᵢ|i(?![\p{L}])/u.test(txt(L.slice(a,b))))){a=k;if(L[a-1]&&(isCh(L[a-1])))a=back(L,a-1)}}
   if(/^\d+$/.test(d)&&/^ E I(?![\p{L}₀-₉_])/u.test(txt(L.slice(b,b+5))))b+=4;/* L³/3 E I */
   if(/^Σ/.test(d))while(L[b]&&L[b].c===" "&&L[b+1]&&(isCh(L[b+1])||L[b+1].br)){const q=fwd(L,b+1);if(q<=b+1||word(L,b+1,q)||L[b+1].br&&/\p{L}{4}/u.test(txt([L[b+1]])))break;b=q}
   const u=txt(L.slice(b,b+9)).match(/^ (mm|cm|m|km|kN|kg|h|s|days?|hours?|minutes|years?)[²³]?(?![\p{L}₀-₉_·/])/u);if(u&&/\d$/.test(d)&&/\d /.test(txt(L.slice(a,i))+" ")&&/ (?:mm|cm|m|km|kN|kg|h|s|m³|L|days?|hours?)[²³]?$/.test(txt(L.slice(a,i))))b+=u[0].length}
  if(L[b]&&L[b].c==="/"&&!L[b].unit)continue;/* a/b/c stays */
  L.splice(a,b-a,{fr:1,num:L.slice(a,i),den:L.slice(i+1,b)});i=a}
 return L}
const tall=l=>l.some(x=>x.fr||x.rt||x.br&&tall(x.k));
const glue=(f,e)=>{/* ln[ … ] stays together at the end of a line */const w=el("nb");let t="";const l=f.lastChild;if(l&&l.nodeType===3){const m=l.data.match(/[\p{L}₀-₉]+$/u);if(m){t=m[0];l.data=l.data.slice(0,-t.length)}}if(!t)return f.append(e);w.append(t,e);f.append(w)};
/* [a b; c d] is a matrix: rows end with ; and cells with , or a space */
const matrix=k=>{const cut=(l,c)=>{const o=[[]];l.forEach(x=>x.c===c?o.push([]):o.at(-1).push(x));return o};
 const trim=l=>{let a=0,b=l.length;while(a<b&&l[a].c===" ")a++;while(b>a&&l[b-1].c===" ")b--;return l.slice(a,b)};
 const rows=cut(k,";").map(trim);if(rows.length<2)return null;const comma=rows.every(r=>r.some(x=>x.c===","));
 const cells=rows.map(r=>cut(r,comma?",":" ").map(trim).filter(c=>c.length));const n=cells[0].length;
 return n>1&&cells.every(r=>r.length===n)?{cells,n,sep:comma?", ":" "}:null};
function drawMatrix(m,x){const g=el("mxg");g.style.gridTemplateColumns=`repeat(${m.n},auto)`;
 m.cells.forEach((r,i)=>r.forEach((c,j)=>{const e=el("mxc",draw(c));if(j<m.n-1)e.append(el("hp",m.sep));else if(i<m.cells.length-1)e.append(el("hp","; "));g.append(e)}));
 return el("tb mx",el("hp",x.o),el("bi bsl"),el("in",g),el("bi bsr"),el("hp",x.e))}
function draw(L,top){
 if(top)L=fractions(L);
 const f=document.createDocumentFragment();let t="";const put=()=>{if(t){f.append(t);t=""}};
 const bare=l=>{const e=document.createDocumentFragment();if(l.length===1&&l[0].br)e.append(el("hp",l[0].o),draw(l[0].k),el("hp",l[0].e));else e.append(draw(l));return e};
 for(let i=0;i<L.length;i++){const x=L[i];
  if(x.fr){put();f.append(el("fr",el("nu",bare(x.num)),el("hp","/"),el("de",bare(x.den))))}
  else if(x.rt){put();const r=el("rt"+(x.rt==="∛"?" cu":""),el("hp",x.rt+x.o),el("ov",draw(x.k)));if(x.e)r.append(el("hp",x.e));f.append(r)}
  else if(x.br&&x.o==="["&&x.k.some(y=>y.c===";")&&matrix(x.k)){put();f.append(drawMatrix(matrix(x.k),x))}
  else if(x.br){const p=L[i-1],q=L[i+1];
   if(!tall(x.k)){t+=x.o;put();f.append(draw(x.k));t+=x.e;continue}
   put();if(x.k.length===1&&x.k[0].fr&&!isPost(q)&&!(p&&(isCh(p)||isPost(p)||p.br&&!p.lone))){x.lone=1;f.append(el("hp",x.o),draw(x.k),el("hp",x.e));continue}
   const w=el("tb",el("hp",x.o),el("bi b"+"rsc"["([{".indexOf(x.o)]+"l"),el("in",draw(x.k)),el("bi b"+"rsc"["([{".indexOf(x.o)]+"r"),el("hp",x.e));
   if(isPost(q)){const s=el("up");while(isPost(L[i+1])){i++;s.append(L[i].n||L[i].c)}w.append(s)}glue(f,w)}
  else if(x.n){put();f.append(x.n)}else t+=x.c}
 put();return f}
function lines(e){/* inline runs between blocks and breaks; each step of a chain a = b = c on its own line */
 let r=[],any=false;const go=()=>{if(r.length&&run(r))any=true;r=[]};
 [...e.childNodes].forEach(n=>{if(n.nodeType===1&&(BLOCK.test(n.tagName)||n.matches(".bl,.bk,.fig,.sim,svg,.where"))){go();if(!n.matches("br,.bk,.fig,.sim,svg,.where,.eq,.fr"))lines(n)}else r.push(n)});go();if(any)e.classList.add("hasfr")}
function chain(e){
 if(!e.querySelector(".fr"))return;const N=[...e.childNodes],cut=[];let since="",n=0;
 N.forEach((x,i)=>{if(x.nodeType===3){let s=x.data,o=0;for(const m of s.matchAll(/ (?==)/g)){const b=since+s.slice(o,m.index);if(n>0&&b.replace(/\s/g,"").length>11&&!/[,;:]|\p{L}{4,}/u.test(b))cut.push([x,m.index+1]);n++;since="";o=m.index+2}const c=s.slice(o);if(/[,;:]/.test(c)){n=0}since+=c}else since+=x.textContent});
 cut.reverse().forEach(([x,i])=>{const b=x.splitText(i),w=el("fstep");let k=b;while(k){const nx=k.nextSibling;if(k.classList&&k.classList.contains("fstep"))break;w.append(k);k=nx}x.after(w)})}
const WHERE=".lesson .board,.part .eq:not([data-own]),.deriv li,.deriv>p,td.f,dd.f,.remember li,.pqa li,.pqnote,.opts i,.pq>p:not(.pqh),.wx";
N.stackWhere=WHERE;N.stack=root=>{if(!root)return;root.querySelectorAll(WHERE).forEach(e=>{if(e.dataset.fr)return;e.dataset.fr=1;const before=e.textContent;lines(e);(e.matches(".board")&&e.querySelector(".bl")?[...e.querySelectorAll(".bl")]:e.matches(".board,.eq,td.f,dd.f")?[e,...e.querySelectorAll(":scope>div")]:[]).forEach(chain);if(e.textContent.replace(/\s/g,"")!==before.replace(/\s/g,""))console.error("fraction.js changed the text:",before,"→",e.textContent)})};
})();
