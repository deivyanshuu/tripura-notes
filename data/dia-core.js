/* Walk diagrams: one specific drawing for each walk that has no real photograph.
   viewBox 0 0 320 200. Ink = currentColor; .r = vermilion (the cause or the failure); .w = water.
   Diagrams are schematic and not to scale unless a dimension is marked. */
window.DIA={};
window.DG=(()=>{
const a=c=>/\br\b/.test(c)?"url(#arr)":"url(#arw)";
const L=(x1,y1,x2,y2,c="k")=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="${c}"/>`;
const P=(d,c="k")=>`<path d="${d}" class="${c}"/>`;
const R=(x,y,w,h,c="k")=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" class="${c}"/>`;
const C=(x,y,r,c="k")=>`<circle cx="${x}" cy="${y}" r="${r}" class="${c}"/>`;
const T=(x,y,s,c="",an="start")=>`<text x="${x}" y="${y}" class="${c}" text-anchor="${an}">${s}</text>`;
const A=(x1,y1,x2,y2,c="k")=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="${c}" marker-end="${a(c)}"/>`;
const AP=(d,c="k")=>`<path d="${d}" class="${c}" marker-end="${a(c)}"/>`;
/* dimension line with end ticks and a label at mid-point */
const D=(x1,y1,x2,y2,s,c="k thin",dx=0,dy=-4,an="middle")=>{const ang=Math.atan2(y2-y1,x2-x1),nx=-Math.sin(ang)*4,ny=Math.cos(ang)*4;
 return L(x1,y1,x2,y2,c)+L(x1-nx,y1-ny,x1+nx,y1+ny,c)+L(x2-nx,y2-ny,x2+nx,y2+ny,c)+T((x1+x2)/2+dx,(y1+y2)/2+dy,s,/\br\b/.test(c)?"r":"",an)};
/* ground line with hatched earth below */
const G=(y=170,x0=0,x1=320)=>R(x0,y,x1-x0,200-y,"hatch")+L(x0,y,x1,y,"k");
/* water body and surface mark */
const W=(d)=>`<path d="${d}" class="w"/>`;
const WL=(x1,x2,y,lab="")=>L(x1,y,x2,y,"wl")+P(`M${x2-14} ${y-7}h8l-4 6z`,"wlm")+(lab?T(x2-18,y-4,lab,"",'end'):"");
const svg=s=>`<svg viewBox="0 0 320 200" role="img" aria-hidden="true">${s}</svg>`;
return {L,P,R,C,T,A,AP,D,G,W,WL,svg};
})();
