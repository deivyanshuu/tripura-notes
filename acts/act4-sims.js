/* Act 4 interactive drawing. Formula matches qa/act4_checks.py */
(()=>{
const N=NAGAR,f=N.fmt;
const T=(x,y,t,o="")=>`<text x="${x}" y="${y}" ${o} style="font-family:var(--mono);font-size:12px" fill="var(--ink2)">${t}</text>`;
const TR=(x,y,t,o="")=>`<text x="${x}" y="${y}" ${o} style="font-family:var(--mono);font-size:12px" fill="var(--red)">${t}</text>`;
const Phi=z=>{const t=1/(1+0.2316419*Math.abs(z)),d=0.3989423*Math.exp(-z*z/2),p=d*t*(0.3193815+t*(-0.3565638+t*(1.781478+t*(-1.821256+t*1.330274))));return z>0?1-p:p};
N.sim("mixdesign",el=>N.mkSim(el,{cap:"Cube strengths ~ normal(mean, s); characteristic strength fck",
 ctl:[{id:"fck",l:"f<sub>ck</sub> (N/mm²)",min:15,max:50,step:5,v:25},{id:"mu",l:"Mix mean strength (N/mm²)",min:15,max:60,step:.1,v:31.6},{id:"s",l:"Standard deviation s",min:2,max:8,step:.5,v:4}],
 read:[{id:"t",l:"Target mean fck + 1.65s"},{id:"p",l:"Cubes below fck"}]}).run((s,W,H)=>{
 const {fck,mu,s:sd}={...s.V},p=Phi((fck-mu)/sd);s.out("fck",fck);s.out("mu",f(mu,1));s.out("s",f(sd,1));s.set("t",f(fck+1.65*sd,1)+" N/mm²");s.set("p",f(p*100,1)+" %");
 s.mood(p>0.06?"hurt":"calm",p>0.06?"Too many cubes will fail: raise the mean or tighten site control (smaller s).":"About 5 % or fewer below fck: as IS 456 intends.");
 const x0=30,x1=W-20,yb=H-30,lo=mu-4*sd,hi=mu+4*sd,X=v=>x0+(v-lo)/(hi-lo)*(x1-x0),pk=1/(sd*Math.sqrt(2*Math.PI)),Y=v=>yb-v/pk*(H-60);
 let path="",tail="";for(let v=lo;v<=hi;v+=(hi-lo)/200){const y=Math.exp(-(((v-mu)/sd)**2)/2)/(sd*Math.sqrt(2*Math.PI));path+=(path?"L":"M")+X(v).toFixed(1)+" "+Y(y).toFixed(1);if(v<=fck)tail+=(tail?"L":"M")+X(v).toFixed(1)+" "+Y(y).toFixed(1)}
 let o=`<line x1="${x0}" x2="${x1}" y1="${yb}" y2="${yb}" stroke="var(--ink)"/><path d="${path}" fill="none" stroke="var(--water)" stroke-width="2"/>`;
 if(tail&&fck>lo)o+=`<path d="${tail} L${X(Math.min(fck,hi))} ${yb} L${X(lo)} ${yb} Z" fill="var(--red)" fill-opacity=".35"/>`;
 o+=`<line x1="${X(fck)}" x2="${X(fck)}" y1="${yb}" y2="20" stroke="var(--red)"/>`+TR(X(fck)+4,30,"fck")+`<line x1="${X(mu)}" x2="${X(mu)}" y1="${yb}" y2="20" stroke="var(--ink3)" stroke-dasharray="3 3"/>`+T(X(mu)+4,44,"mean");
 s.svg.innerHTML=o;}));
})();
