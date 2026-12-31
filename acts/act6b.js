/* Act 6: chapters 6.4–6.5. Numbers: _build/curriculum/qa/act6a_checks.py (includes an independent stiffness solver); QA: _build/curriculum/qa/act6.md */
NAGAR.q(6,{
t:"When a beam has more supports than it needs, who carries what?",short:"Force methods",
sub:"Consistent deformation; propped cantilevers, fixed and continuous beams; theorem of three moments; least work; fixed-end moments; support settlement",
builds:`<a href="#act5-q10">5.10 Propped cantilever</a>, <a href="#act6-q3">6.3 Energy methods</a>`,leads:`<a href="#act6-q5">6.5 Displacement methods</a>, 6.6 Matrix flexibility method, 8.4 Continuous slabs`,
walk:{place:"The school verandah",sk:"contbeam",why:["poor engineering","corruption"],sees:"The school verandah beam runs over three supports. The end column, on the soft clay, has sunk a few millimetres, and the beam has cracked on its top surface over the middle column. A beam on three supports cannot ignore a sinking one."},
talk:[
["n","The school verandah. The end column has sunk a little; over the middle column, the beam has a fine crack on its top."],
["d","Bhagavān, the beam has three supports. Statics gives me only two equations for vertical loads. How do I find three reactions?"],
["v","Ask the beam what it can't do. It can't break and it can't jump off its supports: at every support its deflection must match. That condition, compatibility, gives you the missing equation."],
["d","And when a support sinks?"],
["v","Then the beam must bend to follow it, and bending costs moment. A determinate beam would just tilt. A continuous beam feels the settlement as stress. Let's measure how much."]],
feeling:`<p>Three friends carry a long plank. Statics can share the load between two of them, but with three it cannot decide alone: it depends on how each one's shoulder gives. If the middle friend crouches a little, the other two suddenly carry more. That is an indeterminate structure: the sharing depends on stiffness and on movements, not just on balance.</p>
<p>The <em>force method</em> picks the extra forces (the redundants) as unknowns, removes them to get a determinate structure, and then puts back exactly as much force as needed to make the deflections fit.</p>`,
voice:{who:"The verandah beam speaks",text:`<p>I rest on three columns. When the end one sank into the soft clay, I could not simply tilt as a short beam would. The middle column now stood higher than the line of my ends, so I had to bend over it like a hump, and over that column my top was pulled open. I carried it, but you can see where.</p>`},
theory:`<p>This part is for looking things up. The lesson above shows where each formula comes from, and the derivations follow below.</p>
<h4>Take away, let it sink, push it back</h4>
<ol class="plain"><li>Choose as many forces as there are too many, D<sub>s</sub>, and take them away. What's left must be able to stand.</li>
<li>Calculate how far each of these places moves under the loads, Δ<sub>iL</sub>, and under a force of 1 at each of them, f<sub>ij</sub> (chapters 5.10 and 6.3).</li>
<li>The pieces must fit: Δ<sub>iL</sub> + Σf<sub>ij</sub>R<sub>j</sub> is the real movement there. That's zero, or as much as the support sinks.</li></ol>
<h4>The equation of three moments</h4>
<div class="eq">M<sub>A</sub>L₁ + 2M<sub>B</sub>(L₁ + L₂) + M<sub>C</sub>L₂ = −6A₁x̄₁/L₁ − 6A₂x̄₂/L₂ <span>(constant EI, no settlement)</span></div>
<p>It holds for two neighbouring spans L₁ and L₂ of the same EI. A is the area of the moment diagram that the span would have as a plain beam, and x̄ the distance of its centre from the outer support. For an even load, 6Ax̄/L is wL³/4.</p>
<h4>Least work</h4>
<p>For a force R that was too many, ∂U/∂R = 0. This says that its place doesn't move.</p>
<h4>Fixed-end moments</h4>
<p>In the tables of the next chapter a moment that turns the end of the beam with the clock is plus. So under a load from above the left one is minus.</p>
<div class="tbl"><table><thead><tr><th>Load on a span L, both ends held</th><th>Moment at the ends</th></tr></thead><tbody>
<tr><td>Even load w</td><td class="f">wL²/12 each</td></tr>
<tr><td>W in the middle</td><td class="f">WL/8 each</td></tr>
<tr><td>W at a from A and b from B</td><td class="f">Wab²/L² at A, Wa²b/L² at B</td></tr>
<tr><td>Triangle from 0 to w</td><td class="f">wL²/30 at the thin end, wL²/20 at the thick end</td></tr>
<tr><td>One end sinks by Δ</td><td class="f">6EIΔ/L² at both ends</td></tr>
<tr><td>The other end is a prop, and it sinks by Δ</td><td class="f">3EIΔ/L² at the held end</td></tr></tbody></table></div>
<p class="trap"><b>Where people slip in the exam.</b> A stiffer beam suffers more when a support sinks, because the moment has EI in it. If the middle support of two spans sinks, the moment over it gets smaller. If an end support sinks, it gets larger. And in the equation of three moments, a moment that pulls the top comes out with a minus.</p>`,
deriv:[
{t:"Two equal spans with a UDL",open:true,
 steps:["Three supports A, B, C, spans L each, UDL w. Release B: a simple beam of 2L.","Deflection at B from the load: 5w(2L)⁴/384EI = 80wL⁴/384EI. From a unit upward force at B: (2L)³/48EI = 8L³/48EI.","Compatibility: R<sub>B</sub> × 8L³/48EI = 80wL⁴/384EI ⇒ R<sub>B</sub> = 10wL/8 = 1.25wL.","End reactions by statics: R<sub>A</sub> = R<sub>C</sub> = (2wL − 1.25wL)/2 = 3wL/8.","M<sub>B</sub> = R<sub>A</sub>L − wL²/2 = −wL²/8."],res:"R_A = R_C = 3wL/8, R_B = 10wL/8, M_B = −wL²/8"},
{t:"Fixed-end moment for a UDL",
 steps:["Fixed–fixed span L, UDL w. By symmetry M<sub>A</sub> = M<sub>B</sub> = −M.","Slope at A must be zero: free-beam slope wL³/24EI minus the slope from the two end moments ML/2EI = 0.","M = wL²/12."],res:"FEM = wL²/12<br>mid-span moment wL²/8 − wL²/12 = wL²/24"},
{t:"Settlement of a fixed–fixed beam",
 steps:["One end drops Δ with no rotation at either end.","The beam bends into an antisymmetric S with equal and opposite end moments M and shears 2M/L.","Treat each half as a cantilever of length L/2 with tip load 2M/L: each half deflects (2M/L)(L/2)³/3EI = ML²/12EI; the two halves together give Δ = ML²/6EI."],res:"M = 6EIΔ/L²"}],
solved:[
{t:"The verandah beam on three columns",level:"basic",given:"Two spans of 4 m, 15 kN on every metre.",req:"The moment over the middle column and the three reactions.",assume:"EI is the same everywhere, and no column sinks.",eq:"2M<sub>B</sub>(L₁ + L₂) = −w₁L₁³/4 − w₂L₂³/4",
rows:[["<b>Moment over B</b> from the equation of three moments","each span: (15 kN/m × (4 m)³)/4 = 240 kN·m²; −(240 kN·m² + 240 kN·m²)/(2 × 8 m)","−30 kN·m, top pulled"],["<b>Outer columns.</b> Turn the left span about B: 4R<sub>A</sub> − 15 × 4²/2 = −30","(120 kN·m − 30 kN·m)/(4 m)","22.5 kN each"],["<b>Middle column:</b> the rest","15 kN/m × 8 m − 2 × 22.5 kN","75 kN"],["<b>Largest moment in the span,</b> where the shear is zero, at 22.5/15 = 1.5 m","(22.5 kN)²/(2 × 15 kN/m)","16.9 kN·m, bottom pulled"]],
answer:"M<sub>B</sub> = −30 kN·m. Reactions 22.5, 75 and 22.5 kN.",meaning:"The middle column carries 62.5 % of the load and not half. When you estimate the loads for a foundation, think of it.",mistakes:"People take two separate beams and get 30, 60 and 30 kN. The middle column would then be designed for 15 kN too little."},
{t:"Three fixed-end moments",level:"basic",given:"Both ends held firmly. (a) 6 m with 20 kN on every metre. (b) 4 m with 40 kN in the middle. (c) 6 m with 60 kN at 2 m from A.",req:"The moments at the ends.",assume:"EI is the same along the beam.",eq:"M = wL²/12<br>M = WL/8<br>M<sub>A</sub> = Wab²/L², M<sub>B</sub> = Wa²b/L²",
rows:[["<b>(a)</b>","(20 kN/m × (6 m)²)/12","60 kN·m at each end"],["<b>(b)</b>","(40 kN × 4 m)/8","20 kN·m at each end"],["<b>(c) at A,</b> with a = 2 and b = 4 m","(60 kN × 2 m × (4 m)²)/(6 m)²","53.3 kN·m"],["<b>(c) at B</b>","(60 kN × (2 m)² × 4 m)/(6 m)²","26.7 kN·m"]],
answer:"60, 20, and 53.3 with 26.7 kN·m.",meaning:"The end that's nearer to the load gets more.",mistakes:"People change a and b. If the end far from the load gets more, that's what happened."},
{t:"When a column sinks",level:"main",given:"A steel beam of 6 m, E = 200 000 N/mm², I = 300 × 10⁶ mm⁴. One end sinks by 5 mm. (a) Both ends are held firmly. (b) The end that sinks is a prop.",req:"The moments that this causes, and in (b) the change of the force in the prop.",assume:"The beam stays elastic.",eq:"M = 6EIΔ/L² (both held)<br>M = 3EIΔ/L² (prop)<br>R = 3EIΔ/L³",
rows:[["<b>(a)</b> at both ends","(6 × 200 000 N/mm² × 300 × 10<sup>6</sup> mm⁴ × 5 mm)/(6000 mm)²","50 × 10⁶ N·mm = 50 kN·m"],["<b>(b)</b> at the wall","(3 × 200 000 N/mm² × 300 × 10<sup>6</sup> mm⁴ × 5 mm)/(6000 mm)² = 25 × 10<sup>6</sup> N·mm","25 kN·m"],["<b>(b)</b> in the prop","(25 kN·m)/(6 m)","4.17 kN"]],
answer:"50 kN·m. With a prop 25 kN·m and 4.17 kN.",meaning:"5 mm are as thick as a pencil, but they cost as much as a real load. That's why you study the soil before you design the beams.",mistakes:"People mix the units. With Δ in mm, all other lengths must be in mm too."}],
apply:`<div class="apply">
<p><span class="tag rec">Good practice</span>Design continuous beams for the worst pattern of loads: people on every second span, or on the two spans beside a column (IS 456, cl. 22.4). And put steel at the top over the columns.</p>
<p><span class="tag rec">Good practice</span>If some columns may sink more than others, design for these moments, or use simple beams or hinges, which don't mind.</p>
<p><span class="tag acad">Academic simplification</span>We take the supports as firm, or as sinking by a known amount. Real soil gives way like a spring (Act 7).</p></div>`,
code:[],
codeNote:`The IS 456 provisions for continuous beams (cl. 22.4, 22.5 and Table 12) are quoted in Act 8, where they are used; they are not reproduced here before being read from the page image.`,
stops:`Three friends can talk and agree on how to share a load; a beam cannot. The sharing in an indeterminate structure is fixed exactly by stiffness and compatibility, and it changes the moment any support moves.`,
practice:[
{level:"basic",q:"For a fixed beam of span L with a UDL w, the fixed-end moment is:",o:["wL²/8","wL²/12","wL²/24","wL²/16"],a:1,w:"Derived above; the mid-span moment is then wL²/24."},
{level:"basic",q:"For a fixed beam with a central point load W, the fixed-end moment is:",o:["WL/4","WL/8","WL/12","WL/16"],a:1,w:"Standard result."},
{level:"pre",q:"A two-span continuous beam with equal spans L and a UDL w has an interior reaction of:",o:["wL","1.25wL","1.5wL","0.75wL"],a:1,w:"10wL/8."},
{level:"pre",q:"One end of a fixed–fixed beam settles by Δ. The moment induced at each end is:",o:["3EIΔ/L²","6EIΔ/L²","12EIΔ/L³","4EIΔ/L"],a:1,w:"Derived above."},
{level:"pre",q:"In the force method, the unknowns are:",o:["Joint displacements","Redundant forces","Member stiffnesses","Fixed-end moments"],a:1,w:"Force (flexibility) method: forces; displacement (stiffness) method: displacements."},
{level:"main",ar:true,q:"Assertion (A): Differential settlement causes bending moments in a continuous beam but not in a series of simply supported spans. Reason (R): Simply supported spans are statically determinate.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"Determinate spans follow the settlement as rigid bodies."}],
remember:["Take away the extra force, let the structure sink, and push it back: the movement from the loads plus f times R is the real movement there.", "Three moments: M_A L_1 + 2 M_B(L_1 + L_2) + M_C L_2 = −6 A_1 x̄_1/L_1 − 6 A_2 x̄_2/L_2. For an even load each term on the right is wL³/4.", "Two equal spans with an even load: 3wL/8, 10wL/8, 3wL/8, and −wL²/8 over the middle.", "Both ends held: wL²/12, WL/8, Wab²/L². One end sinks: 6EIΔ/L². With a prop 3EIΔ/L².", "Least work: ∂U/∂R = 0."],
formulas:[["Three-moment equation","M_A L_1 + 2 M_B(L_1 + L_2) + M_C L_2 = −6 A_1 x̄_1/L_1 − 6 A_2 x̄_2/L_2"],["FEM (UDL)","wL²/12"],["FEM (point)","Wab²/L²"],["Settlement (fixed–fixed)","M = 6EIΔ/L²"],["Least work","∂U/∂R = 0"]],
sources:["PW; Structural Analysis; Force Method 01–05 (class notes); DPP 01 'Force Method' (figure-based questions with answers; not used without their figures)","Numbers in qa/act6a_checks.py"]
});

NAGAR.q(6,{
t:"How does a joint pass its load to the members around it?",short:"Slope deflection and moment distribution",
sub:"Slope-deflection equations; continuous beams; frames without and with sway; moment distribution: stiffness, carry-over, distribution factors; symmetry",
builds:`<a href="#act6-q4">6.4 Fixed-end moments</a>`,leads:`6.6 Matrix stiffness method, 8.5 Frame analysis for RCC design`,
walk:{place:"The panchayat hall",sk:"contbeam",why:["poor engineering"],sees:"The panchayat hall's long roof beam is fixed into a thick wall at one end and runs over two columns. It cracked on its top over the middle column: its steel was placed only at the bottom, as if it were two separate beams."},
talk:[
["n","The panchayat hall. The roof beam's top surface is cracked over the middle column."],
["d","The same crack as the verandah. But this beam is fixed into the wall at one end and has a point load from the water tank on the second span. The three-moment equation is getting complicated."],
["v","Then stop asking for forces. Ask for the rotation of each joint instead. Once you know how much the joint over the column turns, every member end around it is known."],
["d","So the joint decides how the load is shared?"],
["v","The joint has an unbalanced moment from the loads. It turns until that moment is shared among the members meeting there, each in proportion to its stiffness. A stiff member takes more; a flexible one, less. Watch it happen, round by round."]],
feeling:`<p>Imagine a joint locked in place while the loads are applied: each member pushes on it with its fixed-end moment, and the pushes don't balance. Now unlock it. The joint turns, and the unbalanced moment is shared among the members in proportion to their stiffness, the stiffest taking the largest share. Each member passes half of what it received to its far end, if that end is fixed. Lock, unlock, share, pass on; a few rounds and the structure settles. That is moment distribution.</p>`,
voice:{who:"The joint over the column speaks",text:`<p>Every member that meets me pushes with its own moment, and they never agree. So I turn, just enough, and share the difference among them, more to the stiff ones, less to the slender. They pass half along to their far ends, and the far ends send some back. Round by round we settle. I hold no grudge; I only balance.</p>`},
theory:`<p>This part is for looking things up. The lesson above shows where each formula comes from, and the derivations follow below.</p>
<h4>Slope–deflection</h4>
<div class="eq">M<sub>AB</sub> = FEM<sub>AB</sub> + (2EI/L)(2θ<sub>A</sub> + θ<sub>B</sub> − 3ψ)<br>M<sub>BA</sub> = FEM<sub>BA</sub> + (2EI/L)(2θ<sub>B</sub> + θ<sub>A</sub> − 3ψ)</div>
<p>A moment that turns the end of the member with the clock is plus. θ is the turning of a joint, and ψ = Δ/L how much the whole member leans. FEM is the fixed-end moment. Write one equation for each joint: all moments there add up to zero. For each sway write one more: the shears in the legs hold the push from the side.</p>
<h4>Moment distribution (Hardy Cross)</h4>
<ul class="plain"><li>The stiffness k of a member is 4EI/L if its far end is fixed, 3EI/L if the far end is hinged, and 0 if it's free. For the middle span of a structure that's the same on both sides it's 2EI/L, or 6EI/L if the load is turned round on the other side.</li>
<li>The share of a member is DF = k/Σk. All shares at a joint add up to 1.</li>
<li>Half of what a member takes is carried over to its far end, if that end is fixed. A hinged end gets nothing.</li>
<li>The steps: write the fixed-end moments, let one joint go and share what's left over, carry over half, go to the next joint. Stop when the rest is small, and add up. [[mdist]] shows one step.</li>
<li>If the last support is a hinge, begin with its shorter form: 3WL/16 or wL²/8 at the other end, and the stiffness 3EI/L.</li></ul>
<h4>Frames that lean</h4>
<p>First hold the frame with a prop. Then shift it by hand without any load. Add the second result as many times as you need to make the force in the prop zero, as in [[lean65]]. A frame that's the same on both sides, with the same load on both sides, doesn't lean.</p>
<p class="trap"><b>Where people slip in the exam.</b> If the far end is a hinge, the share uses 3EI/L. Nothing is carried over to a hinge. And if everything is the same on both sides, the middle joint doesn't turn at all, so there's nothing to share.</p>`,
deriv:[
{t:"Slope-deflection equation",open:true,
 steps:["Member AB, fixed-end moments first (θ = 0). Then rotate A by θ<sub>A</sub> with B held: M<sub>AB</sub> = 4EIθ<sub>A</sub>/L and M<sub>BA</sub> = 2EIθ<sub>A</sub>/L (the far end gets half: the carry-over).","Similarly for θ<sub>B</sub>.","A relative sway Δ of the ends with no rotation: M<sub>AB</sub> = M<sub>BA</sub> = −6EIΔ/L² (6.4).","Superpose."],res:"M_AB = FEM_AB + (2EI/L)(2 θ_A + θ_B − 3Δ/L)",check:"each term in kN·m."},
{t:"Stiffness with the far end pinned",
 steps:["Rotate A by θ<sub>A</sub>; the pinned far end rotates freely so M<sub>BA</sub> = 0.","From the slope-deflection equations: 0 = (2EI/L)(2θ<sub>B</sub> + θ<sub>A</sub>) ⇒ θ<sub>B</sub> = −θ<sub>A</sub>/2.","M<sub>AB</sub> = (2EI/L)(2θ<sub>A</sub> − θ<sub>A</sub>/2) = 3EIθ<sub>A</sub>/L."],res:"k = 3EI/L, carry-over 0"}],
sim:{name:"mdist",title:"share the moment",cap:"A two-span beam: A fixed, B and C on rollers; span AB carries a UDL and span BC a central point load. Change the loads and spans. The table runs the moment distribution round by round; the result is checked against an exact solution."},
solved:[
{t:"The roof beam of the panchayat hall",level:"main",given:"A beam ABC, fixed at A, resting on B and C. AB = 6 m with 20 kN on every metre. BC = 4 m with 40 kN in the middle.",req:"The moments over the supports and the reactions.",assume:"EI is the same everywhere. C can turn, so BC has the stiffness 3EI/L.",eq:"DF = k/Σk<br>FEM = wL²/12 and 3WL/16",
rows:[["<b>Fixed-end moments of AB</b>","(20 kN/m × (6 m)²)/12","−60 kN·m at A, +60 kN·m at B"],["<b>Fixed-end moment of BC</b> at B, with a hinge at C","(3 × 40 kN × 4 m)/16","−30 kN·m"],["<b>Stiffness</b> of AB and BC, without EI","4/6; 3/4","0.667 and 0.750"],["<b>Shares</b>","0.667/1.417; 0.750/1.417","0.471 and 0.529"],["<b>Let B go.</b> 60 − 30 = 30 is left over ([[mdist]])","−30 × 0.471; −30 × 0.529","−14.1 and −15.9"],["<b>Carry over</b> half to A","−14.1/2","−7.1"],["<b>Moment at A</b>","−60 − 7.1","−67.1 kN·m"],["<b>Moment at B,</b> the same from both sides","60 − 14.1; 30 + 15.9","45.9 kN·m ✓"],["<b>Reaction at A.</b> Turn AB about B","60 + (67.1 − 45.9)/6","63.5 kN"],["<b>Reaction at C.</b> Turn BC about B","(40 × 2 − 45.9)/4","8.5 kN"],["<b>Reaction at B:</b> the rest","160 − 63.5 − 8.5","87.9 kN"]],
answer:"67.1 kN·m at A and 45.9 kN·m over B, both with the top pulled. Reactions 63.5, 87.9 and 8.5 kN.",meaning:"The beam cracked from above over B, because no steel lay there. One round was enough, because only one joint can turn.",mistakes:"People use 4EI/L for BC and carry something over to C. But C can turn, so it takes no moment."},
{t:"Three members at one joint",level:"pre",given:"Three equal members meet at O, and a moment of 70 kN·m turns the joint. The far end of OA is hinged, that of OB is free, and that of OC is fixed.",req:"The moment in each member at O, and the one at C.",assume:"The joint only turns.",eq:"M = 70 × k/Σk",
rows:[["<b>Stiffness,</b> without EI/L","3; 0; 4","sum 7"],["<b>OA</b>","70 kN·m × 3/7","30 kN·m"],["<b>OB.</b> Its end is free, so it just turns along","70 kN·m × 0/7","0 kN·m"],["<b>OC</b>","70 kN·m × 4/7","40 kN·m"],["<b>Carried over to C</b>","(40 kN·m)/2","20 kN·m"]],
answer:"30, 0 and 40 kN·m. 20 kN·m arrive at C.",meaning:"A member whose other end hangs free can't hold a joint at all.",mistakes:"People give OB a third. Ask yourself: who holds its other end? Nobody."},
{t:"The same on both sides",level:"basic",given:"Two spans of 5 m, both outer ends fixed, 12 kN on every metre.",req:"How far the middle joint turns, and the moments.",assume:"EI is the same.",eq:"FEM = wL²/12",
rows:[["<b>Fixed-end moments</b>","(12 kN/m × (5 m)²)/12","25 kN·m"],["<b>Left over</b> at the middle joint","25 kN·m − 25 kN·m","0 kN·m, so it doesn't turn"]],
answer:"It doesn't turn. 25 kN·m over all three supports, with the top pulled.",meaning:"If the structure and the load are the same on both sides, calculate only one half.",mistakes:"People begin to share anyway. There's nothing to share if both sides pull equally."}],
apply:`<div class="apply">
<p><span class="tag rec">Good practice</span>This is still the quickest way to check by hand what a computer says about a beam or a small frame (chapter 6.6).</p>
<p><span class="tag rec">Good practice</span>Put steel at the top over every inner support and at every fixed end. The beam of the panchayat hall had none, and it cracked there. Act 8 shows how much you need.</p>
<p><span class="tag acad">Academic simplification</span>We take each member as equally thick and each joint as stiff. A concrete beam cracks and gets softer there, so a part of the moment moves elsewhere. IS 456, cl. 37.1.1, allows you to count on that within limits.</p></div>`,
code:[],
codeNote:`Moment redistribution limits in IS 456 (cl. 37.1.1) are quoted in Act 8 from the code text.`,
stops:`A joint does not choose; it rotates by exactly the amount that makes ΣM = 0. The rounds of moment distribution are only a way of finding that rotation by successive approximation; the structure itself settles instantly.`,
practice:[
{level:"basic",q:"The carry-over factor for a prismatic member whose far end is fixed is:",o:["0","½","1","¾"],a:1,w:"M<sub>BA</sub> = 2EIθ/L = ½ × 4EIθ/L."},
{level:"basic",q:"The stiffness of a prismatic member whose far end is pinned is:",o:["4EI/L","3EI/L","2EI/L","EI/L"],a:1,w:"Derived above."},
{level:"basic",q:"A uniform rise in temperature on a whole frame causes:",o:["No sway","Sway depending on the temperature","Sway depending on member properties and temperature","None of these"],a:0,w:"A uniform expansion is symmetric about the frame's own geometry.",src:"PW DPP, Displacement Method Q1 (key A)"},
{level:"pre",q:"A uniform simply supported beam carries a clockwise moment M at its left end. The moment needed at the right end so that the right end does not rotate is:",o:["2M","M","M/2","M/3"],a:2,w:"Carry-over: the far-end moment that holds it is half.",src:"PW DPP, Displacement Method Q9 (key C)"},
{level:"pre",q:"Members OA (far end pinned) and OC (far end fixed), equal EI/L, meet at O. The distribution factors at O are:",o:["0.5, 0.5","0.43, 0.57","0.57, 0.43","0.75, 0.25"],a:1,w:"3 : 4 ⇒ 3/7 and 4/7."},
{level:"pre",q:"In the slope-deflection method, the unknowns are:",o:["Redundant reactions","Joint rotations and sways","Member forces","Fixed-end moments"],a:1,w:"It is a displacement method."},
{level:"main",ar:true,q:"Assertion (A): A symmetric portal frame under a symmetric vertical load does not sway. Reason (R): Sway would make the structure's response unsymmetric under a symmetric cause.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"Symmetry of structure and load ⇒ symmetric response ⇒ no sideways movement."}],
remember:["M_AB = FEM_AB + (2EI/L)(2 θ_A + θ_B − 3Δ/L), and the same for the other end.", "Stiffness: 4EI/L if the far end is fixed, 3EI/L if it's hinged, 0 if it's free. Half is carried over to a fixed end, nothing to a hinge.", "Share DF = k/Σk. With a hinge at the end begin with 3WL/16 or wL²/8.", "Same structure and same load on both sides: the middle joint doesn't turn, and the frame doesn't lean.", "Leaning frame: hold it, shift it, and add both so that nothing is left to hold."],
formulas:[["Slope deflection","M_AB = FEM_AB + (2EI/L)(2 θ_A + θ_B − 3ψ)"],["Stiffness","4EI/L (far fixed), 3EI/L (far pinned)"],["Carry-over","½ (far fixed), 0 (far pinned)"],["Distribution factor","DF = k/Σk"]],
sources:["PW; Structural Analysis; Displacement Method 01–10 (class notes); DPP 01 'Displacement Method' Q1, Q9 with typed key (other questions depend on figures)","Numbers checked in qa/act6a_checks.py against an independent stiffness-method solver"]
});
