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
theory:`<h4>Consistent deformation (the flexibility method)</h4>
<ol class="plain"><li>Choose the redundants (D<sub>s</sub> of them) and release them: the primary structure is determinate.</li>
<li>Find the displacement at each released point due to the loads (Δ<sub>iL</sub>) and due to a unit value of each redundant (flexibility coefficients f<sub>ij</sub>, by 5.10 or 6.3).</li>
<li>Compatibility: Δ<sub>iL</sub> + Σ f<sub>ij</sub>R<sub>j</sub> = actual displacement there (zero, or the settlement).</li></ol>
<h4>Theorem of three moments (Clapeyron)</h4>
<div class="eq">M<sub>A</sub>L₁ + 2M<sub>B</sub>(L₁ + L₂) + M<sub>C</sub>L₂ = −6A₁x̄₁/L₁ − 6A₂x̄₂/L₂ <span>(constant EI, no settlement)</span></div>
<p>A, x̄: area of each span's free (simply supported) BMD and its centroid's distance from the outer support. For UDLs, 6Ax̄/L = wL³/4. With settlements, add 6EI(δ terms) on the right.</p>
<h4>Least work</h4>
<p>For redundants, ∂U/∂R = 0 (Castigliano applied to a point that does not move).</p>
<h4>Fixed-end moments (FEM). Clockwise is positive, so the one at the left end is negative</h4>
<div class="tbl"><table><thead><tr><th>Load on a fixed–fixed span L</th><th>FEM at each end</th></tr></thead><tbody>
<tr><td>UDL w</td><td class="f">wL²/12 each</td></tr>
<tr><td>Central point load W</td><td class="f">WL/8 each</td></tr>
<tr><td>Point load W at a from A, b from B</td><td class="f">Wab²/L² at A, Wa²b/L² at B</td></tr>
<tr><td>Triangular 0 → w</td><td class="f">wL²/30 at the zero end, wL²/20 at the heavy end</td></tr>
<tr><td>Settlement Δ of one end</td><td class="f">6EIΔ/L² at both ends</td></tr>
<tr><td>Propped cantilever (far end pinned), settlement Δ</td><td class="f">3EIΔ/L² at the fixed end</td></tr></tbody></table></div>
<p class="trap"><b>Exam traps.</b> Settlement moments depend on EI: a stiffer beam suffers more from the same settlement. Watch the direction: in a two-span beam, a sinking middle support adds sagging over it (reducing the hogging there), while a sinking end support leaves the middle relatively high and adds hogging over it. In the three-moment equation, the area terms carry the sign of the free BMD (sagging positive) and the support moments come out negative (hogging).</p>`,
deriv:[
{t:"Two equal spans with a UDL",open:true,
 steps:["Three supports A, B, C, spans L each, UDL w. Release B: a simple beam of 2L.","Deflection at B from the load: 5w(2L)⁴/384EI = 80wL⁴/384EI. From a unit upward force at B: (2L)³/48EI = 8L³/48EI.","Compatibility: R<sub>B</sub> × 8L³/48EI = 80wL⁴/384EI ⇒ R<sub>B</sub> = 10wL/8 = 1.25wL.","End reactions by statics: R<sub>A</sub> = R<sub>C</sub> = (2wL − 1.25wL)/2 = 3wL/8.","M<sub>B</sub> = R<sub>A</sub>L − wL²/2 = −wL²/8."],res:"R_A = R_C = 3wL/8, R_B = 10wL/8, M_B = −wL²/8"},
{t:"Fixed-end moment for a UDL",
 steps:["Fixed–fixed span L, UDL w. By symmetry M<sub>A</sub> = M<sub>B</sub> = −M.","Slope at A must be zero: free-beam slope wL³/24EI minus the slope from the two end moments ML/2EI = 0.","M = wL²/12."],res:"FEM = wL²/12<br>mid-span moment wL²/8 − wL²/12 = wL²/24"},
{t:"Settlement of a fixed–fixed beam",
 steps:["One end drops Δ with no rotation at either end.","The beam bends into an antisymmetric S with equal and opposite end moments M and shears 2M/L.","Treat each half as a cantilever of length L/2 with tip load 2M/L: each half deflects (2M/L)(L/2)³/3EI = ML²/12EI; the two halves together give Δ = ML²/6EI."],res:"M = 6EIΔ/L²"}],
solved:[
{t:"The verandah beam on three columns",level:"basic",given:"Continuous beam ABC, two equal spans of 4 m, simply supported at A, B and C; UDL 15 kN/m.",req:"Support moment at B and the reactions.",assume:"EI constant; no settlement.",eq:"Three-moment equation with M<sub>A</sub> = M<sub>C</sub> = 0",rows:[["Equation","2M<sub>B</sub>(8) = −(wL³/4 + wL³/4)","M<sub>B</sub> = −wL²/8"],["M<sub>B</sub>","−15 × 16/8","−30 kN·m"],["R<sub>A</sub> = R<sub>C</sub>","3wL/8 = 3 × 15 × 4/8","22.5 kN"],["R<sub>B</sub>","10wL/8 = 10 × 15 × 4/8","75 kN"],["Check","22.5 + 75 + 22.5","120 kN = 15 × 8 ✓"],["Largest span moment","at 3L/8: 22.5²/(2 × 15)","16.9 kN·m"]],answer:"M<sub>B</sub> = 30 kN·m hogging; reactions 22.5, 75, 22.5 kN.",meaning:"The middle column carries 62.5 % of the load, not 50 %: continuity draws load towards interior supports. That is also why its sinking matters so much.",mistakes:"Sharing the load as if the beam were two separate spans (30, 60, 30 kN)."},
{t:"Fixed-end moments for the kitchen beam",level:"basic",given:"Fixed–fixed spans: (a) 6 m with UDL 20 kN/m; (b) 4 m with 40 kN at mid-span; (c) 6 m with 60 kN at 2 m from A.",req:"Fixed-end moments.",assume:"EI constant.",eq:"load on every metre: M = w L²/12<br>load in the middle: M = W L/8<br>load at a and b: M<sub>A</sub> = W a b²/L², M<sub>B</sub> = W a² b/L²",rows:[["(a)","20 × 36/12","60 kN·m each end"],["(b)","40 × 4/8","20 kN·m each end"],["(c) at A","60 × 2 × 16/36","53.3 kN·m"],["(c) at B","60 × 4 × 4/36","26.7 kN·m"]],answer:"60, 20, and 53.3/26.7 kN·m.",meaning:"An off-centre load pushes more of the fixing moment to the nearer end.",mistakes:"Swapping a and b."},
{t:"When a column sinks",level:"main",given:"A fixed–fixed beam, L = 6 m, E = 200 GPa, I = 300 × 10⁶ mm⁴; one end settles 5 mm. Also a propped cantilever of the same span and settlement at the prop.",req:"Settlement moments; change in the prop reaction.",assume:"Linear elastic; no rotation at fixed ends.",eq:"both ends fixed: M = 6EIΔ/L²<br>one end hinged: M = 3EIΔ/L²<br>prop of a cantilever: change of R = 3EIΔ/L³",rows:[["Fixed–fixed","6 × 200 000 × 300 × 10⁶ × 5/6000²","50 kN·m at each end"],["Propped cantilever, fixed end","3EIΔ/L² = 3 × 200 000 × 300 × 10⁶ × 5/6000²","25 kN·m"],["Change in prop reaction","3EIΔ/L³ = 3 × 200 000 × 300 × 10⁶ × 5/6000³","4.17 kN"]],answer:"50 kN·m (fixed–fixed); 25 kN·m and 4.17 kN for the propped cantilever.",meaning:"Five millimetres of settlement in a stiff steel beam causes a moment comparable to a real load. Soil investigation (Act 3) is part of structural design.",mistakes:"Forgetting to convert Δ and L into the same units as E and I."}],
apply:`<div class="apply">
<p><span class="tag rec">Good practice</span>Continuous beams and slabs are designed for the worst pattern of live load on alternate spans and for the hogging over interior supports (IS 456 cl. 22.4 and the moment coefficients of Table 12; Act 8).</p>
<p><span class="tag rec">Good practice</span>Where differential settlement is likely, either design for its moments or make the structure determinate (simple spans, hinges) so that it can tolerate them.</p>
<p><span class="tag acad">Academic simplification</span>Supports are taken as rigid or as given settlements; in reality the soil is a spring (Act 7).</p></div>`,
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
remember:["Force method: release redundants, then compatibility: ΔL + ΣfR = actual displacement.","Three moments: M_A L_1 + 2 M_B(L_1 + L_2) + M_C L_2 = −6 A_1 x̄_1/L_1 − 6 A_2 x̄_2/L_2 (UDL term wL³/4).","Two equal spans, UDL: 3wL/8, 10wL/8, 3wL/8; M_B = −wL²/8.","FEM: wL²/12, WL/8, Wab²/L²; settlement 6EIΔ/L² (fixed–fixed), 3EIΔ/L² (propped).","Least work: ∂U/∂R = 0."],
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
theory:`<h4>Slope-deflection equations (clockwise positive)</h4>
<div class="eq">M<sub>AB</sub> = FEM<sub>AB</sub> + (2EI/L)(2θ<sub>A</sub> + θ<sub>B</sub> − 3ψ)<br>M<sub>BA</sub> = FEM<sub>BA</sub> + (2EI/L)(2θ<sub>B</sub> + θ<sub>A</sub> − 3ψ)</div>
<p>ψ = Δ/L, the chord rotation (sway or settlement). Unknowns: joint rotations (and sway). Equations: moment equilibrium at each joint (and a shear equation for each sway).</p>
<h4>Moment distribution (Hardy Cross)</h4>
<ul class="plain"><li><b>Stiffness</b> of a member at its near end: 4EI/L if the far end is fixed; 3EI/L if the far end is pinned (no carry-over to it); 2EI/L for the central member of a symmetric structure under symmetric load (the far end rotates equally and oppositely); 6EI/L under antisymmetric load (equal rotations).</li>
<li><b>Distribution factor</b> DF = k/Σk at a joint (sum 1; 0 at a fixed support, 1 at a pinned end).</li>
<li><b>Carry-over factor</b> +½ to a fixed far end, 0 to a pinned far end.</li>
<li>Procedure: FEMs → balance each joint (distribute −unbalanced × DF) → carry over → repeat until small → sum.</li>
<li>A pinned end can be released at the start with a modified FEM (e.g. 3WL/16 for a central load, wL²/8 for a UDL, at the fixed end) and stiffness 3EI/L.</li></ul>
<h4>Frames with sway</h4>
<p>Unsymmetric loading or geometry makes a frame sway. Solve twice: once with sway prevented (a fictitious prop), once with an arbitrary sway; combine so that the prop force vanishes. Symmetric frames under symmetric loads do not sway. A uniform temperature rise on a whole frame causes no sway (PW DPP Q1).</p>
<p class="trap"><b>Exam traps.</b> DF uses the modified stiffness 3EI/L for a member whose far end is pinned. Carry-over is to the far end only. In a symmetric structure with a symmetric load, the central joint does not rotate.</p>`,
deriv:[
{t:"Slope-deflection equation",open:true,
 steps:["Member AB, fixed-end moments first (θ = 0). Then rotate A by θ<sub>A</sub> with B held: M<sub>AB</sub> = 4EIθ<sub>A</sub>/L and M<sub>BA</sub> = 2EIθ<sub>A</sub>/L (the far end gets half: the carry-over).","Similarly for θ<sub>B</sub>.","A relative sway Δ of the ends with no rotation: M<sub>AB</sub> = M<sub>BA</sub> = −6EIΔ/L² (6.4).","Superpose."],res:"M_AB = FEM_AB + (2EI/L)(2 θ_A + θ_B − 3Δ/L)",check:"each term in kN·m."},
{t:"Stiffness with the far end pinned",
 steps:["Rotate A by θ<sub>A</sub>; the pinned far end rotates freely so M<sub>BA</sub> = 0.","From the slope-deflection equations: 0 = (2EI/L)(2θ<sub>B</sub> + θ<sub>A</sub>) ⇒ θ<sub>B</sub> = −θ<sub>A</sub>/2.","M<sub>AB</sub> = (2EI/L)(2θ<sub>A</sub> − θ<sub>A</sub>/2) = 3EIθ<sub>A</sub>/L."],res:"k = 3EI/L, carry-over 0"}],
sim:{name:"mdist",title:"share the moment",cap:"A two-span beam: A fixed, B and C on rollers; span AB carries a UDL and span BC a central point load. Change the loads and spans. The table runs the moment distribution round by round; the result is checked against an exact solution."},
solved:[
{t:"The panchayat roof beam by moment distribution",level:"main",given:"Beam ABC: A fixed, B and C simply supported. AB = 6 m with UDL 20 kN/m; BC = 4 m with 40 kN at its centre. EI constant.",req:"Support moments and reactions.",assume:"C pinned: use 3EI/L for BC and its modified FEM.",eq:"share of a member: DF = k/Σk, k = 4EI/L or 3EI/L<br>fixed-end moments: w L²/12, 3 W L/16<br>the far fixed end gets half",
 rows:[["FEM AB","∓20 × 36/12","−60, +60 kN·m"],["Modified FEM at B for BC (C pinned)","−3WL/16 = −3 × 40 × 4/16","−30 kN·m"],["k<sub>BA</sub>, k<sub>BC</sub>","4EI/6, 3EI/4","0.667, 0.750 (× EI)"],["DF<sub>BA</sub>, DF<sub>BC</sub>","0.667/1.417, 0.750/1.417","0.4706, 0.5294"],["Unbalanced at B","+60 − 30","+30"],["Distribute","−30 × 0.4706, −30 × 0.5294","−14.12, −15.88"],["Carry-over to A","½ × −14.12","−7.06"],["Final M<sub>AB</sub>","−60 − 7.06","−67.06 kN·m"],["Final M<sub>BA</sub> = −M<sub>BC</sub>","60 − 14.12","45.88 kN·m"],["R<sub>A</sub>","60 − (−67.06 + 45.88)/6","63.53 kN"],["R<sub>C</sub>","(40 × 2 − 45.88)/4","8.53 kN"],["R<sub>B</sub>","160 − 63.53 − 8.53","87.94 kN"]],
 answer:"M<sub>A</sub> = 67.06 kN·m and M<sub>B</sub> = 45.88 kN·m, both hogging; reactions 63.53, 87.94 and 8.53 kN.",meaning:"Only one round was needed because the only free joint is B and C was released at the start. The hogging of 45.88 kN·m over the column is what cracked the beam's unreinforced top.",mistakes:"Using 4EI/L for BC although C is pinned; carrying over to the pinned end."},
{t:"Three members at one joint",level:"pre",given:"Three members of equal EI and length meet at a rigid joint O carrying an applied moment of 70 kN·m. The far end of OA is pinned, OB's far end is free (a cantilever end), and OC's far end is fixed.",req:"Moment in each member at O, and at C.",assume:"No sway.",eq:"Share ∝ k: 3EI/L, 0, 4EI/L",rows:[["Stiffness ratio","3 : 0 : 4","Σ = 7"],["M<sub>OA</sub>","70 × 3/7","30 kN·m"],["M<sub>OB</sub>","free far end: no stiffness","0"],["M<sub>OC</sub>","70 × 4/7","40 kN·m"],["Carried over to C","½ × 40","20 kN·m"]],answer:"30, 0 and 40 kN·m; 20 kN·m reaches the fixed end C.",meaning:"A member with a free far end offers no rotational stiffness at all.",mistakes:"Giving the free-ended member a share."},
{t:"Symmetry saves work",level:"basic",given:"Two equal spans of 5 m, both outer ends fixed, UDL 12 kN/m on both spans.",req:"Rotation of the middle joint and the end moments.",assume:"EI constant.",eq:"FEM = wL²/12",rows:[["FEM each end","12 × 25/12","25 kN·m"],["Unbalanced at B","+25 − 25","0"],["θ<sub>B</sub>","no unbalanced moment","0"],["Final moments","= FEMs","25 kN·m hogging at A, B and C"]],answer:"The middle joint does not rotate; every support moment is 25 kN·m.",meaning:"A symmetric structure under a symmetric load behaves as if its centre were fixed: half the structure is enough.",mistakes:"Distributing a moment that is already balanced."}],
apply:`<div class="apply">
<p><span class="tag rec">Good practice</span>Moment distribution is still the quickest hand check on a computer analysis of a continuous beam or a simple frame (6.6).</p>
<p><span class="tag rec">Good practice</span>Put top steel over every interior support and at fixed ends; the panchayat beam failed for lack of it (Act 8 sizes it).</p>
<p><span class="tag acad">Academic simplification</span>Members are taken as prismatic and joints as rigid; cracking in RCC reduces stiffness and redistributes moments (IS 456 cl. 37.1.1 allows limited redistribution; Act 8).</p></div>`,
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
remember:["M_AB = FEM_AB + (2EI/L)(2 θ_A + θ_B − 3Δ/L).","Stiffness 4EI/L (far fixed), 3EI/L (far pinned); carry-over ½ and 0.","DF = k/Σk; release pinned ends first with modified FEM (3WL/16, wL²/8).","Symmetric structure + symmetric load: no rotation at the centre, no sway.","Sway frames: no-sway + sway solutions combined so the prop force vanishes."],
formulas:[["Slope deflection","M_AB = FEM_AB + (2EI/L)(2 θ_A + θ_B − 3ψ)"],["Stiffness","4EI/L (far fixed), 3EI/L (far pinned)"],["Carry-over","½ (far fixed), 0 (far pinned)"],["Distribution factor","DF = k/Σk"]],
sources:["PW; Structural Analysis; Displacement Method 01–10 (class notes); DPP 01 'Displacement Method' Q1, Q9 with typed key (other questions depend on figures)","Numbers checked in qa/act6a_checks.py against an independent stiffness-method solver"]
});
