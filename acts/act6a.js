/* Act 6: Sharing the load: Structural Analysis, chapters 6.1–6.3
   Numbers: _build/curriculum/qa/act6a_checks.py; QA: _build/curriculum/qa/act6.md */
NAGAR.add(6,{
prologue:`<p>Act 5 asked how much one member hurts. Act 6 asks how the members of a structure share what they carry, and what happens when one of them can no longer do its part.</p>
<p>Bhagavān Viśvakarmā takes Deivyanshuu along the canal. The little steel footbridge that children crossed to school has folded in the middle: one pin, eaten thin by rust, sheared, and with no spare member to take its share the whole span came down. Upstream, a hundred-year-old stone arch stands untouched beside a new slab bridge that has lost a span. In the panchayat hall, a long beam over three supports has cracked on its top surface. "Some structures share their load with spares to call on," He says, "and some have exactly as many members as they need, not one more. Before you trust a structure, count."</p>
<p class="small" style="margin-top:24px">This act is ESE Paper I "Structural Analysis": indeterminacy, energy methods, force and displacement methods, matrix methods, influence lines, arches and cables, and vibration. Chapters 6.1–6.5 are written; 6.6–6.9 follow.</p>`
});

NAGAR.q(6,{
t:"Why did one rusted pin bring down the whole footbridge?",short:"Determinacy and stability",
sub:"Static indeterminacy of beams, frames and trusses; internal releases; kinematic indeterminacy; geometric and static stability",
builds:`<a href="#act1-q3">1.3 Equilibrium</a>, <a href="#act1-q6">1.6 Trusses</a>`,leads:`<a href="#act6-q4">6.4 Force methods</a>, <a href="#act6-q5">6.5 Displacement methods</a>`,
walk:{photo:"a6-footbridge",place:"The canal footbridge",sk:"footbridge",why:["poor engineering","poor planning"],sees:"The little steel truss footbridge over the canal has folded in the middle. One pin, eaten thin by rust, sheared through. The truss had exactly as many members as it needed: when one failed, nothing could take its share."},
talk:[
["n","The canal. The footbridge lies folded into the water like a broken wing."],
["d","Bhaiya, one pin rusted. One. And the whole bridge came down?"],
["v","Count its members and joints, and count the equations that hold each joint still. This bridge had exactly as many members as the equations needed. Not one spare."],
["d","So when one member went, the equations couldn't be satisfied any more."],
["v","And a structure whose equations can't be satisfied moves. The old arch upstream has spare ways to carry its load; this bridge had none. Today you learn to count, before you trust."]],
feeling:`<p>A structure is a set of promises: each joint promises to stay still, and each member promises to carry what the joints ask of it. If there are exactly as many members as promises, the structure is <em>determinate</em>: statics alone tells you every force, and nothing is spare. If there are more, it is <em>indeterminate</em>: it has redundancy, extra paths for the load, and when one member fails the others can often take its share. If there are fewer, it is a <em>mechanism</em>: it moves.</p>`,
voice:{who:"The last pin speaks",text:`<p>We were exactly as many as needed, not one more. When rust ate through my brother, its member let go, and none of us could take its share: the span folded at once. A bridge with a spare member might still be standing. Count us next time.</p>`},
theory:`<h4>Static indeterminacy D<sub>s</sub></h4>
<p>D<sub>s</sub> = (unknown forces) − (independent equilibrium equations). D<sub>s</sub> = 0: determinate; D<sub>s</sub> &gt; 0: indeterminate to that degree; D<sub>s</sub> &lt; 0: unstable (a mechanism).</p>
<div class="tbl"><table><thead><tr><th>Structure</th><th>D<sub>s</sub></th></tr></thead><tbody>
<tr><td>Beam (no internal releases)</td><td class="f">r − 3 (r − 2 if only vertical loads are considered)</td></tr>
<tr><td>Plane rigid frame</td><td class="f">3m + r − 3j − r<sub>r</sub>, or 3C − r<sub>r</sub> (C = closed loops)</td></tr>
<tr><td>Plane pin-jointed truss</td><td class="f">m + r − 2j</td></tr>
<tr><td>Space frame</td><td class="f">6m + r − 6j − r<sub>r</sub></td></tr>
<tr><td>Space truss</td><td class="f">m + r − 3j</td></tr></tbody></table></div>
<p>m = members, j = joints, r = support reactions, r<sub>r</sub> = releases (an internal hinge joining n members releases n − 1 moments; a roller in a frame member releases one force).</p>
<p><b>External</b> indeterminacy = r − 3 (plane); <b>internal</b> = the rest (closed loops in frames, extra members in trusses).</p>
<h4>Kinematic indeterminacy D<sub>k</sub></h4>
<p>The number of independent joint displacements not prevented by supports. In a plane frame each free joint has 3 (two translations and a rotation). If axial deformation is neglected (inextensible members), each member removes one, and only rotations plus sway remain. A fixed support adds 0, a pin adds 1 (rotation), a roller adds 2.</p>
<h4>Stability</h4>
<ul class="plain"><li><b>Static (external) instability</b>: fewer than 3 independent reactions.</li>
<li><b>Geometric instability</b>: enough reactions but badly arranged: all <b>parallel</b> (cannot resist a force across them) or all <b>concurrent</b> (cannot resist a moment about their meeting point).</li>
<li><b>Internal instability</b>: a part of the structure can move as a mechanism (a truss panel without a diagonal, three hinges in a line).</li></ul>
<p>D<sub>s</sub> ≥ 0 is necessary for stability but not sufficient: always check the arrangement too.</p>
<p class="trap"><b>Exam traps.</b> Count joints at supports too. An internal hinge where three members meet releases two moments, not one. A determinate count with all reactions parallel is still unstable. D<sub>k</sub> depends on whether axial deformation is neglected: say which.</p>`,
deriv:[
{t:"Why D_s = 3m + r − 3j for a plane frame",open:true,
 steps:["Cut every member at one point: each cut exposes 3 internal forces (N, V, M), so 3m unknowns, plus r reactions.","Each joint, taken as a free body, gives 3 equilibrium equations: 3j equations.","Each release (hinge, roller) adds one known condition (a zero force or moment): subtract r<sub>r</sub>."],res:"D_s = 3m + r − 3j − r_r"},
{t:"Truss: D_s = m + r − 2j",
 steps:["Each member of a pin-jointed truss carries one unknown, its axial force: m unknowns, plus r reactions.","Each pin joint gives two equations (ΣF<sub>x</sub>, ΣF<sub>y</sub>); moments vanish identically at a pin: 2j equations."],res:"D_s = m + r − 2j"}],
sim:{name:"dcount",title:"count a frame",cap:"Set the members, reactions, joints and releases of a plane rigid frame and see whether it is determinate, indeterminate or a mechanism. (Arrangement still has to be checked separately for geometric instability.)"},
solved:[
{t:"Counting the frames on the street",level:"basic",given:"Single-bay portal frames: (a) both bases fixed, (b) one base fixed and one pinned, (c) both bases pinned. And (d) a two-bay, two-storey frame with fixed bases.",req:"D<sub>s</sub> for each.",assume:"Rigid joints; no internal releases.",eq:"D<sub>s</sub> = 3m + r − 3j",rows:[["(a) m = 3, j = 4, r = 6","9 + 6 − 12","3"],["(b) r = 5","9 + 5 − 12","2"],["(c) r = 4","9 + 4 − 12","1"],["(d) m = 10, j = 9, r = 9","30 + 9 − 27","12"],["(d) by closed loops","3 × 4 loops","12 ✓"]],answer:"3, 2, 1 and 12.",meaning:"Each fixed base adds redundancy; each pin takes one away. A multi-storey frame is highly redundant, which is why one failed column doesn't always bring it down.",mistakes:"Forgetting the ground loops when counting closed loops."},
{t:"The footbridge truss",level:"basic",given:"A Warren truss footbridge: 11 members, 7 joints, pinned at one end and on a roller at the other (r = 3).",req:"D<sub>s</sub> before and after one member is lost; and with both ends pinned.",assume:"Pin-jointed; stable arrangement.",eq:"D<sub>s</sub> = m + r − 2j",rows:[["As built","11 + 3 − 14","0 (determinate)"],["One member lost","10 + 3 − 14","−1 (mechanism)"],["Both ends pinned","11 + 4 − 14","1 (one redundant)"]],answer:"0 as built; −1 after one member fails (it collapses); 1 if both bearings had been pinned.",meaning:"The bridge had no spare: losing one member made it a mechanism. A second pin at the bearings would have given one redundancy, though not against every member's loss; a truly redundant bridge needs extra members.",mistakes:"Counting the support pins as members."},
{t:"Kinematic indeterminacy of a portal (PW practice sheet)",level:"pre",given:"Single-bay portal frame fixed at both bases.",req:"D<sub>k</sub> with and without axial deformation.",assume:"Rigid joints.",eq:"D<sub>k</sub> = unknown joint displacements",rows:[["Extensible","2 free joints × 3","6"],["Inextensible","2 rotations + 1 sway","3"]],answer:"3 with axial deformation neglected (PW key B); 6 otherwise.",meaning:"Neglecting axial deformation of the columns removes the two vertical movements, and the beam ties the two horizontal ones into one sway.",mistakes:"Counting rotations at fixed bases."}],
apply:`<div class="apply">
<p><span class="tag rec">Good practice</span>Redundancy is a safety property: footbridges, transmission towers and frames are designed so that the loss of one member does not cause collapse of the whole (structural robustness).</p>
<p><span class="tag rec">Good practice</span>Determinate structures are not wrong: they are insensitive to settlement and temperature (no locked-in stresses). They need inspection of every member, because every member is critical.</p>
<p><span class="tag acad">Academic simplification</span>Real joints are neither perfect pins nor perfectly rigid; counting assumes the idealised joint type.</p></div>`,
code:[],
codeNote:`No IS clause states the counting formulas; they are mechanics. Robustness against disproportionate collapse is a design principle applied through the codes' detailing rules (Acts 8 and 9).`,
stops:`Members do not "promise" anything; a determinate structure is simply one whose equations have exactly one solution. And redundancy is not always kinder: indeterminate structures pick up stresses from settlement and temperature that determinate ones ignore (6.4).`,
practice:[
{level:"basic",q:"A statically determinate structure:",o:["Cannot be analysed without knowing E","Must have a roller at one end","Requires only the equations of statics","Has zero deflection at its ends"],a:2,w:"Determinate ⇔ statics alone suffices.",src:"PW DPP, Indeterminacy Q1 (key C)"},
{level:"basic",q:"A statically indeterminate structure can be analysed using:",o:["Nothing","Statics only","Statics and compatibility","Compatibility only"],a:2,w:"The extra unknowns come from compatibility of deformation.",src:"PW DPP, Indeterminacy Q2 (key C)"},
{level:"pre",q:"Neglecting axial deformation, the kinematic indeterminacy of a single-bay portal frame fixed at both bases is:",o:["2","3","4","6"],a:1,w:"Two joint rotations and one sway.",src:"PW DPP, Indeterminacy Q11 (key B)"},
{level:"pre",q:"The static indeterminacy of a plane truss with 15 members, 8 joints and 4 reactions is:",o:["0","1","2","3"],a:3,w:"m + r − 2j = 15 + 4 − 16 = 3."},
{level:"pre",q:"A beam is supported on three rollers only (all reactions vertical). It is:",o:["Determinate and stable","Indeterminate and stable","Geometrically unstable","Determinate but unstable only under moments"],a:2,w:"All reactions parallel: nothing resists a horizontal force."},
{level:"main",ar:true,q:"Assertion (A): A determinate structure develops no stresses from a small settlement of a support. Reason (R): In a determinate structure the reactions follow from statics alone, independent of the deformations.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"Statics fixes the forces; a settlement only moves the structure as a rigid body."}],
remember:["Frame D_s = 3m + r − 3j − r_r = 3C − r_r; truss D_s = m + r − 2j; beam r − 3.","D_s < 0 mechanism; = 0 determinate; > 0 indeterminate. Also check the arrangement (parallel or concurrent reactions).","Dk: 3 per free joint; inextensible members leave rotations + sways.","A hinge joining n members releases n − 1 moments.","Determinate: no settlement or temperature stresses, but no spare paths."],
formulas:[["Frame indeterminacy","D_s = 3m + r − 3j − r_r"],["Truss indeterminacy","D_s = m + r − 2j"],["Closed loops","D_s = 3C − r_r"],["Space truss","D_s = m + r − 3j"]],
sources:["PW; Structural Analysis; Indeterminacy of Structures 01–03, Introduction to Structural Analysis (class notes); DPP 01 'Introduction to Structural Analysis and Indeterminacy' Q1, Q2, Q11 with typed key (other questions depend on figures)","Numbers in qa/act6a_checks.py"]
});

NAGAR.q(6,{
t:"How does a hinge in the middle of a beam change who carries what?",short:"Determinate structures",
sub:"Compound beams with internal hinges; plane frames: axial, shear and moment diagrams; three-hinged frames and arches; trusses revisited",
builds:`<a href="#act5-q3">5.3 SFD and BMD</a>, <a href="#act6-q1">6.1 Determinacy</a>`,leads:`<a href="#act6-q3">6.3 Deflection by energy</a>, 6.8 Arches`,
walk:{place:"The bazaar canopy",sk:"contbeam",why:["poor engineering"],sees:"The long canopy over the bazaar is a beam fixed into the wall at one end, carried on a post at the other, with a hinge in between. The hinge pin has seized with rust, and the beam has cracked just beside it, where it was never meant to carry a bending moment."},
talk:[
["n","The bazaar canopy. Beside its middle joint, the beam has a crack."],
["d","Why put a hinge in a beam at all? Isn't a hinge a weak point?"],
["v","A hinge is a promise: here, no bending. It lets the two parts move freely, so a settlement or a hot afternoon causes no stress. And it makes the beam determinate, so you can find every force by statics alone."],
["d","But this hinge rusted solid."],
["v","Then it broke its promise. It started carrying moment it was never designed for, and the beam beside it cracked. Let's see how the load really travels through a hinged beam and a hinged frame."]],
feeling:`<p>An internal hinge is a polite handshake: the two parts pass a force across, but neither twists the other. That single fact (M = 0 at the hinge) is one extra equation, which is exactly what makes a compound beam or a three-hinged frame solvable by statics.</p>
<p>A three-hinged frame or arch carries a vertical load partly by pushing outwards on its supports: the horizontal thrust. The thrust reduces the bending in the frame, which is why arches can be so slender.</p>`,
voice:{who:"The seized hinge speaks",text:`<p>I was meant to let go of bending and pass only the push across. The rain locked me. Now I hold on where I was meant to let go, and the beam beside me cracks carrying a moment no one designed it for.</p>`},
theory:`<h4>Compound beams (Gerber beams)</h4>
<p>Split at the hinge. Solve the part that is supported on its own (the "suspended" span) first; its hinge reaction becomes a load on the part that holds it. M = 0 at the hinge gives the extra equation.</p>
<h4>Plane frames</h4>
<ul class="plain"><li>Draw the free body of each member; carry N, V and M around the corners (at a rigid corner the moment is continuous; shear in the column becomes axial force in the beam and vice versa).</li>
<li>Draw the BMD on the tension side (the usual frame convention), so the sense of bending is visible without a sign.</li></ul>
<h4>Three-hinged frames and arches</h4>
<p>Two supports (4 reactions) plus a crown hinge (M = 0) give 4 equations: determinate. For a symmetric three-hinged frame with a UDL w over span L and rise h (hinge at mid-span):</p>
<div class="eq">V = wL/2<br>H = wL²/(8h)</div>
<p>The moment at any section is the simply supported moment minus H × (height of the section): M = M<sub>0</sub> − Hy. A parabolic three-hinged arch under a UDL has M = 0 everywhere (6.8).</p>
<h4>Trusses</h4>
<p>Determinate trusses by joints and sections (1.6); their deflection by the unit-load method (6.3).</p>
<p class="trap"><b>Exam traps.</b> At an internal hinge the moment is zero but the shear is not. In frames, a column's shear is the beam's axial force at the corner. The thrust H depends on the rise: a flat three-hinged frame pushes its supports apart much harder.</p>`,
deriv:[
{t:"Thrust of a symmetric three-hinged frame under a UDL",open:true,
 steps:["By symmetry V<sub>A</sub> = V<sub>B</sub> = wL/2.","Free body of the left half, moments about the crown hinge C (at height h, mid-span): V<sub>A</sub>(L/2) − w(L/2)(L/4) − Hh = 0.","wL²/4 − wL²/8 = Hh."],res:"H = wL²/(8h)",check:"(kN/m × m²)/m = kN."},
{t:"Moment in the frame",
 steps:["At a section of the beam at x from the left knee, height h above the supports: M = V x − wx²/2 − Hh.","The first two terms are the simply supported moment M<sub>0</sub>; the thrust subtracts Hh.","At the crown (x = L/2): M<sub>0</sub> = wL²/8 and Hh = wL²/8, so M = 0, as the hinge requires."],res:"M = M₀ − Hy"}],
sim:{name:"hinge3",title:"raise the crown",cap:"A three-hinged portal frame with a UDL on its beam. Change the span, height and load; the thrust H and the knee moment Hh update. Lower frames push harder on their supports."},
solved:[
{t:"The bazaar canopy",level:"basic",given:"Beam ABC: fixed at A, internal hinge at B, roller at C. AB = 3 m, BC = 4 m; UDL 10 kN/m on BC only.",req:"Hinge force, reactions and moments.",assume:"Hinge at B carries shear, not moment.",eq:"first BC, simply supported between hinge and roller: R = w L/2<br>then AB as a cantilever: M<sub>A</sub> = R × L<sub>AB</sub> + own load",rows:[["BC reactions","10 × 4/2 each","20 kN at B and C"],["Max moment in BC","wL²/8 = 10 × 4²/8","20 kN·m (sagging)"],["Load on AB","hinge force at its tip, 10 × 4/2","20 kN"],["V<sub>A</sub>","no other load on AB: 20 + 0","20 kN"],["M<sub>A</sub>","−20 × 3","−60 kN·m (hogging)"]],answer:"Hinge force 20 kN; R<sub>C</sub> = 20 kN; at A: 20 kN and 60 kN·m hogging.",meaning:"The fixed end carries three times the moment of the loaded span. With the hinge seized, BC would act as continuous with AB and the moment beside B would no longer be zero, which is what cracked the canopy.",mistakes:"Solving AB first, before knowing the hinge force."},
{t:"The new market shed: a three-hinged frame",level:"pre",given:"Symmetric three-hinged portal: span 6 m, column height 4 m, crown hinge at mid-span of the beam; UDL 10 kN/m on the beam.",req:"Reactions, thrust and the largest moment.",assume:"Hinges at both bases and the crown.",eq:"V = wL/2<br>H = wL²/(8h)<br>M = M<sub>0</sub> − Hy",rows:[["V","10 × 6/2","30 kN"],["H","10 × 36/(8 × 4)","11.25 kN"],["Knee moment","H × h = 11.25 × 4","45 kN·m"],["Crown","wL²/8 − Hh = 10 × 6²/8 − 45 = 45 − 45","0 ✓"],["Largest moment","at the knees","45 kN·m (outside tension at the knee)"]],answer:"V = 30 kN, H = 11.25 kN; the knees carry 45 kN·m, the crown none.",meaning:"Compare a simple beam of the same span: 45 kN·m at mid-span. The frame moves the worst moment to the knees, where the columns can take it.",mistakes:"Forgetting that H acts at the base, so its moment arm at the knee is the full column height."}],
apply:`<div class="apply">
<p><span class="tag rec">Good practice</span>Hinges and bearings must be kept free (inspected, greased, protected from rust): a seized hinge changes a determinate structure into an indeterminate one with stresses it was not designed for.</p>
<p><span class="tag rec">Good practice</span>Three-hinged portal frames are common for sheds: determinate, insensitive to settlement, but they need foundations that resist the horizontal thrust (or a tie).</p>
<p><span class="tag acad">Academic simplification</span>Hinges are idealised as frictionless; real pins have some friction and some moment.</p></div>`,
code:[],
codeNote:`No code clause is specific to this chapter; it is statics applied to idealised joints.`,
stops:`A hinge does not "promise" anything, but the engineering point is exact: its whole value lies in being free. Once it seizes, the structure is a different structure.`,
practice:[
{level:"basic",q:"At an internal hinge of a beam:",o:["Shear force is zero","Bending moment is zero","Both are zero","Deflection is zero"],a:1,w:"A hinge transmits force but not moment."},
{level:"pre",q:"A symmetric three-hinged portal frame of span L and height h carries a UDL w on its beam. The horizontal thrust is:",o:["wL²/8h","wL²/4h","wL/2","wL²/16h"],a:0,w:"Derived above."},
{level:"pre",q:"If the height of the frame in the previous question is doubled, the thrust:",o:["Doubles","Halves","Is unchanged","Becomes a quarter"],a:1,w:"H ∝ 1/h."},
{level:"pre",q:"A three-hinged arch is:",o:["Statically indeterminate to one degree","Statically determinate","A mechanism","Indeterminate to three degrees"],a:1,w:"4 reactions; 3 equilibrium equations + M = 0 at the crown."},
{level:"main",ar:true,q:"Assertion (A): A three-hinged arch develops no stresses from a small settlement of its supports. Reason (R): A three-hinged arch is statically determinate.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"Determinate structures accommodate settlement by rigid-body movement about the hinges."}],
remember:["Hinge: M = 0, V ≠ 0. Solve the suspended span first.","Frames: carry N, V, M round corners; draw BMD on the tension side.","Three-hinged frame/arch: V = wL/2, H = wL²/8h; M = M₀ − Hy.","Three-hinged structures are determinate: no settlement or temperature stresses."],
formulas:[["Three-hinged thrust (UDL)","H = wL²/8h"],["Moment with thrust","M = M₀ − Hy"]],
sources:["PW; Structural Analysis; Internal Loading in Determinate Structures 01–03, Arches (class notes)","Numbers in qa/act6a_checks.py"]
});

NAGAR.q(6,{
t:"How far will the new footbridge sag when the whole school crosses it?",short:"Deflection by energy methods",
sub:"Strain energy; Castigliano's theorems; unit-load (virtual work) method for trusses, beams and frames; Maxwell–Betti reciprocal theorem",
builds:`<a href="#act5-q10">5.10 Deflection of beams</a>, <a href="#act6-q2">6.2 Determinate structures</a>`,leads:`<a href="#act6-q4">6.4 Force methods</a>, 6.7 Influence lines (Müller-Breslau)`,
walk:{place:"The new footbridge",sk:"truss",why:[],sees:"New build: the replacement footbridge is being designed with one spare member. Before it is built, Deivyanshuu must say how far its middle joint will move when the whole school walks across."},
talk:[
["n","On the bank, Deivyanshuu sketches the new footbridge in the notebook."],
["d","In Act 5 I found deflections by integrating the elastic curve. But a truss has no elastic curve; it's straight bars and pins."],
["v","Then use the one thing every structure shares: energy. Every load does work as it moves, and the structure stores that work as strain energy in its members. Ask the energy how far the joint moved."],
["d","How can energy tell me a distance?"],
["v","Put an imaginary load of one newton at the joint, in the direction you want to know. The work it would do equals the movement you seek. That one idea finds the deflection of any truss, beam or frame."]],
feeling:`<p>Every structure is a careful accountant. The work done by the loads as they push the structure into its deflected shape is stored, joule for joule, as strain energy in the stretched and bent members. The unit-load method is a way of asking that account a single question: how far did this joint move?</p>`,
voice:{who:"The diagonal speaks",text:`<p>When the children cross, I stretch by a fraction of a millimetre. My neighbour shortens by a little. Each of us remembers exactly how much, and together our small changes add up to how far the middle sinks. Ask each of us, and you will know the whole bridge.</p>`},
theory:`<h4>Strain energy</h4>
<div class="tbl"><table><thead><tr><th>Action</th><th>U</th></tr></thead><tbody>
<tr><td>Axial</td><td class="f">∫N²dx/2AE (bar: N²L/2AE)</td></tr>
<tr><td>Bending</td><td class="f">∫M²dx/2EI</td></tr>
<tr><td>Shear</td><td class="f">∫k V²dx/2GA</td></tr>
<tr><td>Torsion</td><td class="f">∫T²dx/2GJ</td></tr></tbody></table></div>
<h4>Castigliano's theorems</h4>
<p><b>Second theorem</b> (the one used for deflections): δ<sub>i</sub> = ∂U/∂P<sub>i</sub> and θ<sub>i</sub> = ∂U/∂M<sub>i</sub>, where U is written in terms of the loads. <b>First theorem</b>: P<sub>i</sub> = ∂U/∂δ<sub>i</sub>, with U written in terms of displacements. Where there is no load at the point, add a dummy load and set it to zero after differentiating. For redundants, ∂U/∂R = 0 (the least-work principle, 6.4).</p>
<h4>Unit-load method (virtual work)</h4>
<div class="eq">δ = Σ N n L/AE <span>(trusses)</span><br>δ = ∫ M m dx/EI <span>(beams, frames)</span></div>
<p>N, M: forces from the real loads; n, m: forces from a unit load at the point, in the direction of the required displacement (a unit couple for a rotation). Tabulate member by member.</p>
<h4>Maxwell–Betti reciprocal theorem</h4>
<p>The work done by load system A through the displacements caused by system B equals the work of B through the displacements of A. Maxwell's special case: δ<sub>ij</sub> = δ<sub>ji</sub>: the deflection at i due to a unit load at j equals the deflection at j due to a unit load at i. This is why flexibility matrices are symmetric and why influence lines can be drawn as deflected shapes (Müller-Breslau, 6.7).</p>
<p class="trap"><b>Exam traps.</b> Use the same sign convention for N and n (tension positive). For a rotation use a unit couple. Shear deformation is usually neglected for slender members; state it.</p>`,
deriv:[
{t:"Unit-load method from virtual work",open:true,
 steps:["Apply a unit load at the point, in the required direction, first. It causes internal forces n (or m) and stays in place.","Now apply the real loads. The structure deflects; the unit load moves through δ and does external work 1 × δ.","The internal forces n do work through the real deformations: for a bar, n × (NL/AE); for a beam element, m × (M dx/EI).","External virtual work = internal virtual work."],res:"δ = Σ nNL/AE + ∫ mM dx/EI"},
{t:"Castigliano for a cantilever with an end load",
 steps:["M = −Px from the free end; U = ∫₀ᴸ P²x²dx/2EI = P²L³/6EI.","δ = ∂U/∂P = PL³/3EI."],res:"δ = PL³/3EI (as in 5.10)"}],
solved:[
{t:"The king-post truss",level:"basic",given:"Two equal members, each 3 m long at 30° to the horizontal, meeting at an apex with P = 100 kN; A = 1000 mm², E = 200 GPa; supports pinned.",req:"Vertical deflection of the apex.",assume:"Pin-jointed; unit load vertical at the apex.",eq:"δ = ΣNnL/AE",rows:[["N in each member","P/(2 sin 30°)","100 kN (C)"],["n in each member","1/(2 sin 30°)","1.0 (C)"],["δ","2 × 100 000 × 1.0 × 3000/(1000 × 200 000)","3.0 mm"]],answer:"3.0 mm downward.",meaning:"Both members shorten by 1.5 mm each; the geometry (the factor 1/sin 30°) turns those shortenings into 3 mm of vertical movement at the apex.",mistakes:"Using the member shortening directly as the joint deflection."},
{t:"The bent signboard bracket (an L-frame)",level:"main",given:"L-shaped bracket: a vertical post of height h = 3 m fixed at its base, a horizontal arm a = 2 m at its top, load P = 10 kN at the arm's tip; EI = 20 000 kN·m² throughout.",req:"Vertical and horizontal deflection of the tip.",assume:"Bending only; rigid corner.",eq:"δ = ∫Mm dx/EI",rows:[["Arm: M, m (vertical)","Px, x (0 to a)","∫ = Pa³/3"],["Post: M, m (vertical)","Pa, a (0 to h)","∫ = Pa²h"],["δ<sub>v</sub>","(10 × 8/3 + 10 × 4 × 3)/20 000","7.33 mm"],["Post, horizontal unit load: m","y (0 to h); arm m = 0","∫ Pa·y dy = Pah²/2"],["δ<sub>h</sub>","10 × 2 × 9/2/20 000","4.5 mm"]],answer:"7.33 mm down and 4.5 mm sideways.",meaning:"The post contributes most of the vertical deflection: rotating at its top swings the whole arm down. A frame deflects in directions the load never pushed.",mistakes:"Forgetting the post's contribution, or the horizontal movement."},
{t:"Maxwell–Betti on the canal beam",level:"pre",given:"Simply supported beam, 6 m, EI = 20 000 kN·m². Case 1: 10 kN at 4 m from A, deflection measured at 2 m. Case 2: 10 kN at 2 m, deflection measured at 4 m.",req:"Show the two deflections are equal.",assume:"Linear elastic.",eq:"δ(x) = Pbx(L² − b² − x²)/(6EIL) for x ≤ a",rows:[["Case 1, at x = 2 (b = 2)","10 × 2 × 2 × (36 − 4 − 4)/(6 × 20 000 × 6)","1.556 mm"],["Case 2, at x = 4","same expression by symmetry","1.556 mm"]],answer:"Both 1.556 mm.",meaning:"You may measure where it is convenient and load where you need: the answer is the same.",mistakes:"Expecting the deflection under the load to equal the deflection at the other point (it does not)."}],
apply:`<div class="apply">
<p><span class="tag rec">Good practice</span>Truss deflections are checked at the design stage against the code limits for the type of structure (IS 800 Table 6 for steel; Act 9). Camber is often built in to offset the dead-load deflection.</p>
<p><span class="tag acad">Academic simplification</span>Virtual work as used here assumes small displacements and linear elastic members; it ignores joint slip in bolted trusses, which can be larger than the elastic deflection.</p></div>`,
code:[],
codeNote:`The deflection limits for steel trusses and beams are in IS 800:2007 Table 6; they are quoted in Act 9 after reading the page.`,
stops:`Members do not "remember"; strain energy is a precise quantity, and the unit-load method is exact within linear elasticity. The analogy of an accountant is apt: every joule is accounted for, none is lost (in the elastic range).`,
practice:[
{level:"basic",q:"The ratio of the maximum deflection of a cantilever with an end load W to that with a UDL of total W is:",o:["3/8","8/3","5/8","8/5"],a:1,w:"(WL³/3EI)/(WL³/8EI) = 8/3.",src:"PW DPP, Slope and Deflection Q1 (key B)"},
{level:"basic",q:"If the depth of a rectangular cantilever is doubled and its width halved, the end deflection becomes:",o:["½","¼","⅛","1/16"],a:1,w:"I ∝ bd³: ½ × 8 = 4 times stiffer.",src:"PW DPP, Slope and Deflection Q2 (key B)"},
{level:"pre",q:"A cantilever of span L carries W at mid-span. The deflection at the free end is:",o:["WL³/3EI","WL³/4EI","WL³/16EI","None of these"],a:3,w:"W(L/2)³/3EI + W(L/2)²/2EI × L/2 = 5WL³/48EI.",src:"PW DPP, Slope and Deflection Q3 (key D)"},
{level:"pre",q:"A 3 m cantilever carries 10 kN at its free end. The end moment needed to make the end deflection zero is:",o:["20 kN·m","30 kN·m","60 kN·m","80 kN·m"],a:0,w:"PL³/3EI = ML²/2EI ⇒ M = 2PL/3 = 20 kN·m.",src:"PW DPP, Slope and Deflection Q10 (key A)"},
{level:"pre",q:"A simply supported beam carries a moment M at end A. The moment needed at end B to make the slope at B zero is:",o:["M/2","M","2M","4M"],a:0,w:"Slope at B from M at A: ML/6EI; from M<sub>B</sub> at B: M<sub>B</sub>L/3EI.",src:"PW DPP, Slope and Deflection Q11 (key A)"},
{level:"pre",q:"In the previous beam, the moment at B that makes the slope at A zero is:",o:["M","3M","2M","4M"],a:2,w:"ML/3EI = M<sub>B</sub>L/6EI.",src:"PW DPP, Slope and Deflection Q12 (key C)"},
{level:"pre",q:"EI d⁴y/dx⁴ represents:",o:["Slope","Deflection","Shear force","Rate of loading"],a:3,w:"EIy″ = M, EIy‴ = V, EIy⁗ = −w.",src:"PW DPP, Slope and Deflection Q4 (key D)"},
{level:"main",ar:true,q:"Assertion (A): The flexibility matrix of a linear elastic structure is symmetric. Reason (R): Maxwell's reciprocal theorem states δ<sub>ij</sub> = δ<sub>ji</sub>.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"The flexibility coefficients are exactly the δ<sub>ij</sub>."}],
remember:["U: N²L/2AE; ∫M²/2EI; ∫T²/2GJ.","Castigliano: δ = ∂U/∂P (dummy load if needed).","Unit load: δ = ΣNnL/AE (trusses); ∫Mm dx/EI (beams, frames); unit couple for rotation.","Maxwell: δ_ij = δ_ji; Betti: work reciprocity.","Cantilever with load at mid-span: tip δ = 5WL³/48EI."],
formulas:[["Truss deflection","δ = ΣNnL/AE"],["Beam/frame deflection","δ = ∫Mm dx/EI"],["Castigliano","δ = ∂U/∂P"],["Maxwell","δ_ij = δ_ji"]],
sources:["PW; Structural Analysis; Slope and Deflection in Determinate Structures 01–08 (class notes); DPP 01 'Slope and Deflection in Determinate Structures' Q1–Q4, Q10–Q12 with typed key","Numbers in qa/act6a_checks.py"]
});
