/* Act 14 interactive drawing. Logic matches qa/act14_checks.py */
(()=>{
const N=NAGAR,f=N.fmt;
const T=(x,y,t,o="")=>`<text x="${x}" y="${y}" ${o} style="font-family:var(--mono);font-size:12px" fill="var(--ink2)">${t}</text>`;
N.sim("network",el=>N.mkSim(el,{cap:"A → B, C; B, C → D; C → E; D, E → F (durations in weeks)",
 ctl:["A","B","C","D","E","F"].map((k,i)=>({id:k,l:"Duration "+k,min:1,max:12,step:1,v:[4,6,3,5,2,3][i]})),
 read:[{id:"T",l:"Project duration"},{id:"cp",l:"Critical path"},{id:"fl",l:"Total floats C, E"}]}).run((s,W,H)=>{
 const d=s.V,pre={A:[],B:["A"],C:["A"],D:["B","C"],E:["C"],F:["D","E"]},ord="ABCDEF".split(""),ES={},EF={},LS={},LF={};
 ord.forEach(a=>{ES[a]=Math.max(0,...pre[a].map(p=>EF[p]));EF[a]=ES[a]+d[a]});const Tt=Math.max(...ord.map(a=>EF[a]));
 [...ord].reverse().forEach(a=>{const su=ord.filter(b=>pre[b].includes(a));LF[a]=su.length?Math.min(...su.map(b=>LS[b])):Tt;LS[a]=LF[a]-d[a]});
 ord.forEach(k=>s.out(k,d[k]));const crit=ord.filter(a=>LS[a]===ES[a]);s.set("T",Tt+" weeks");s.set("cp",crit.join("–"));s.set("fl",(LS.C-ES.C)+", "+(LS.E-ES.E)+" weeks");
 s.mood("calm","Delay any activity on "+crit.join("–")+" and the hall finishes late.");
 const pos={A:[0.1,0.5],B:[0.35,0.25],C:[0.35,0.75],D:[0.62,0.25],E:[0.62,0.75],F:[0.88,0.5]},X=k=>pos[k][0]*W,Y=k=>pos[k][1]*H;let o="";
 ord.forEach(b=>pre[b].forEach(a=>{const c=crit.includes(a)&&crit.includes(b)&&EF[a]===ES[b];o+=`<line x1="${X(a)}" y1="${Y(a)}" x2="${X(b)}" y2="${Y(b)}" stroke="${c?"var(--red)":"var(--ink3)"}" stroke-width="${c?3:1.5}"/>`}));
 ord.forEach(k=>{const c=crit.includes(k);o+=`<circle cx="${X(k)}" cy="${Y(k)}" r="22" fill="var(--paper)" stroke="${c?"var(--red)":"var(--ink)"}" stroke-width="2"/>`+T(X(k)-14,Y(k)+4,k+" "+d[k])+T(X(k)-24,Y(k)+38,ES[k]+"/"+LS[k])});
 s.svg.innerHTML=o;}));
})();
