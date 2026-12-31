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
theory:`<p>This part is for looking things up. The lesson above shows where each formula comes from, and the derivations follow below.</p>
<h4>How many forces too many? D<sub>s</sub></h4>
<p>D<sub>s</sub> is the number of unknown forces minus the number of equations of balance. Zero means that balance is enough. More than zero means that so many forces are extra. Less than zero means that the structure moves.</p>
<div class="tbl"><table><thead><tr><th>Structure</th><th>D<sub>s</sub></th></tr></thead><tbody>
<tr><td>Beam without hinges</td><td class="f">r − 3, or r − 2 if all loads are upright</td></tr>
<tr><td>Frame, flat</td><td class="f">3m + r − 3j − r<sub>r</sub>, or 3C − r<sub>r</sub></td></tr>
<tr><td>Truss, flat</td><td class="f">m + r − 2j</td></tr>
<tr><td>Frame in space</td><td class="f">6m + r − 6j − r<sub>r</sub></td></tr>
<tr><td>Truss in space</td><td class="f">m + r − 3j</td></tr></tbody></table></div>
<p>m is the number of members, j the number of joints with the supports included, r the number of reactions and C the number of closed loops, with the ground as one side. r<sub>r</sub> counts what's set free inside: a hinge where n members meet counts n − 1, a roller inside a member counts 1.</p>
<p>From outside, a flat structure has r − 3 forces too many. The rest is inside, in closed loops or extra members.</p>
<h4>How many movements? D<sub>k</sub></h4>
<p>Count every movement of the joints that no support prevents. In a flat frame a free joint has three. A fixed foot adds none, a hinged foot one and a roller two. If the members keep their length, each takes one movement away. Then only the turning of the joints and the sway are left.</p>
<h4>Can it still move?</h4>
<ul class="plain"><li>With fewer than three reactions a flat structure always moves.</li>
<li>With three it still moves if they're all parallel or all point through one point.</li>
<li>Inside, it moves if one panel of a truss has no diagonal, or if three hinges lie on one line.</li></ul>
<p>So a count of zero or more isn't enough. Always look at the arrangement too, as in [[loose61]].</p>
<p class="trap"><b>Where people slip in the exam.</b> The joints at the supports count as well. A hinge where three members meet sets two moments free, not one. And for D<sub>k</sub> read whether the members may change their length. The two answers are different.</p>`,
deriv:[
{t:"Why D_s = 3m + r − 3j for a plane frame",open:true,
 steps:["Cut every member at one point: each cut exposes 3 internal forces (N, V, M), so 3m unknowns, plus r reactions.","Each joint, taken as a free body, gives 3 equilibrium equations: 3j equations.","Each release (hinge, roller) adds one known condition (a zero force or moment): subtract r<sub>r</sub>."],res:"D_s = 3m + r − 3j − r_r"},
{t:"Truss: D_s = m + r − 2j",
 steps:["Each member of a pin-jointed truss carries one unknown, its axial force: m unknowns, plus r reactions.","Each pin joint gives two equations (ΣF<sub>x</sub>, ΣF<sub>y</sub>); moments vanish identically at a pin: 2j equations."],res:"D_s = m + r − 2j"}],
sim:{name:"dcount",title:"count a frame",cap:"Set the members, reactions, joints and releases of a plane rigid frame and see whether it is determinate, indeterminate or a mechanism. (Arrangement still has to be checked separately for geometric instability.)"},
solved:[
{t:"Counting the frames on the street",level:"basic",given:"A frame with one bay and (a) both feet fixed, (b) one fixed and one hinged, (c) both hinged. (d) A frame with two bays and two floors, all feet fixed.",req:"D<sub>s</sub> of each.",assume:"All joints are stiff.",eq:"D<sub>s</sub> = 3m + r − 3j",
rows:[["<b>(a)</b> 3 members, 4 joints, 6 reactions","3 × 3 + 6 − 3 × 4","3"],["<b>(b)</b> One reaction less","3 × 3 + 5 − 3 × 4","2"],["<b>(c)</b> One more is gone","3 × 3 + 4 − 3 × 4","1"],["<b>(d)</b> 10 members, 9 joints, 9 reactions","3 × 10 + 9 − 3 × 9","12"],["<b>Check (d)</b> with the closed loops: 2 bays times 2 floors","3 × 4","12 ✓"]],
answer:"3, 2, 1 and 12.",meaning:"A house frame has many forces to spare. That's why it often still stands when one column is gone.",mistakes:"People don't count the loop that's closed by the ground. In (a) the two posts, the beam and the ground form one loop, so 3."},
{t:"The footbridge",level:"basic",given:"11 members, 7 joints, a hinge at one end and a roller at the other.",req:"D<sub>s</sub> as it was built, after one member broke, and with hinges at both ends.",assume:"It's a truss.",eq:"D<sub>s</sub> = m + r − 2j",
rows:[["<b>As it was built</b>","11 + 3 − 2 × 7","0"],["<b>One member broken</b>","10 + 3 − 2 × 7","−1, so it moves"],["<b>Two hinges</b>","11 + 4 − 2 × 7","1"]],
answer:"0, −1 and 1.",meaning:"The bridge had nothing to spare, as in the upper part of [[redund]]. A second hinge would have given one force too many, but it wouldn't have helped for every member.",mistakes:"People think that 1 means safe. The spare force must also be in the right place."},
{t:"The movements of a frame",level:"pre",given:"A frame with one bay, both feet fixed.",req:"D<sub>k</sub> if the members can change their length, and if they can't.",assume:"Stiff joints.",eq:"D<sub>k</sub> = movements that no support prevents",
rows:[["<b>Members can change their length:</b> two free corners with three movements each","2 × 3","6"],["<b>Members keep their length:</b> each of the three members takes one away","6 − 3","3: two corners turn, and the frame sways"]],
answer:"6 or 3.",meaning:"The posts keep both corners at their height, and the beam makes them move sideways together. You see it in the third part of [[spare]].",mistakes:"People also count the turning of the feet. A fixed foot can't turn."}],
apply:`<div class="apply">
<p><span class="tag rec">Good practice</span>Extra forces are a safety. Footbridges, towers and house frames should be built in such a way that they don't fall when one member is lost.</p>
<p><span class="tag rec">Good practice</span>A structure without extra forces isn't wrong. It doesn't mind when the ground sinks or the sun shines. But every member is needed, so every member must be inspected.</p>
<p><span class="tag acad">Academic simplification</span>Real joints are never quite hinged and never quite stiff. For the count we decide for one of the two.</p></div>`,
code:[],
codeNote:`No IS clause states the counting formulas; they are mechanics. Robustness against disproportionate collapse is a design principle applied through the codes' detailing rules (Acts 8 and 9).`,
stops:`Members do not "promise" anything; a determinate structure is simply one whose equations have exactly one solution. And redundancy is not always kinder: indeterminate structures pick up stresses from settlement and temperature that determinate ones ignore (6.4).`,
practice:[
{level:"basic",q:"A statically determinate structure:",o:["Cannot be analysed without knowing E","Must have a roller at one end","Requires only the equations of statics","Has zero deflection at its ends"],a:2,w:"Determinate ⇔ statics alone suffices.",src:"PW DPP, Indeterminacy Q1 (key C)"},
{level:"basic",q:"A statically indeterminate structure can be analysed using:",o:["Nothing","Statics only","Statics and compatibility","Compatibility only"],a:2,w:"The extra unknowns come from compatibility of deformation.",src:"PW DPP, Indeterminacy Q2 (key C)"},
{level:"pre",q:"Neglecting axial deformation, the kinematic indeterminacy of a single-bay portal frame fixed at both bases is:",o:["2","3","4","6"],a:1,w:"Two joint rotations and one sway.",src:"PW DPP, Indeterminacy Q11 (key B)"},
{level:"pre",q:"The static indeterminacy of a plane truss with 15 members, 8 joints and 4 reactions is:",o:["0","1","2","3"],a:3,w:"D<sub>s</sub> = m + r − 2j = 15 members + 4 reactions − 2 × 8 joints = 3."},
{level:"pre",q:"A beam is supported on three rollers only (all reactions vertical). It is:",o:["Determinate and stable","Indeterminate and stable","Geometrically unstable","Determinate but unstable only under moments"],a:2,w:"All reactions parallel: nothing resists a horizontal force."},
{level:"main",ar:true,q:"Assertion (A): A determinate structure develops no stresses from a small settlement of a support. Reason (R): In a determinate structure the reactions follow from statics alone, independent of the deformations.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"Statics fixes the forces; a settlement only moves the structure as a rigid body."}],
remember:["Frame: D_s = 3m + r − 3j − r_r, or 3 for each closed loop. Truss: D_s = m + r − 2j. Beam: r − 3.", "Less than zero: it moves. Zero: balance is enough. More than zero: you also need the stiffness.", "Also look at the arrangement. Reactions that are all parallel or meet in one point don't hold a structure.", "D_k counts movements, 3 for each free joint of a flat frame. If the members keep their length, only turning and sway are left.", "A hinge where n members meet sets n − 1 moments free."],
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
theory:`<p>This part is for looking things up. The lesson above shows where each formula comes from, and the derivations follow below.</p>
<h4>Beams with hinges</h4>
<p>Take the beam apart at the hinge, as in [[hingebeam]]. Begin with the part that rests on the other one. Its force at the hinge then becomes a load on the part that holds it. The moment at the hinge is zero, and that's your extra equation.</p>
<h4>Frames</h4>
<ul class="plain"><li>Find the reactions, then draw each member on its own with the forces at its ends.</li>
<li>At a stiff corner the moment goes on without a jump. The shear in the post becomes the force along the beam, and the other way round.</li>
<li>Draw the moments on the side that's pulled ([[corner62]]).</li></ul>
<h4>Frames and arches with three hinges</h4>
<p>Two hinged feet give four reactions. The third hinge gives the fourth equation. If the frame is the same on both sides, with the load w on every metre of the span L and the height h:</p>
<div class="eq">V = wL/2<br>H = wL²/(8h)</div>
<p>At any place the moment is M = M₀ − Hy. M₀ is the moment of a plain beam, and y is the height above the feet. In an arch with the shape of a parabola this is zero everywhere under an even load (chapter 6.8).</p>
<h4>Trusses</h4>
<p>You find their forces with joints and cuts (chapter 1.6), and how much they sink with a small load of 1 (chapter 6.3).</p>
<p class="trap"><b>Where people slip in the exam.</b> At a hinge the moment is zero, but the shear isn't. And H depends on the height: a low, wide frame pushes its feet apart much harder than a tall one.</p>`,
deriv:[
{t:"Thrust of a symmetric three-hinged frame under a UDL",open:true,
 steps:["By symmetry V<sub>A</sub> = V<sub>B</sub> = wL/2.","Free body of the left half, moments about the crown hinge C (at height h, mid-span): V<sub>A</sub>(L/2) − w(L/2)(L/4) − Hh = 0.","wL²/4 − wL²/8 = Hh."],res:"H = wL²/(8h)",check:"(kN/m × m²)/m = kN."},
{t:"Moment in the frame",
 steps:["At a section of the beam at x from the left knee, height h above the supports: M = V x − wx²/2 − Hh.","The first two terms are the simply supported moment M<sub>0</sub>; the thrust subtracts Hh.","At the crown (x = L/2): M<sub>0</sub> = wL²/8 and Hh = wL²/8, so M = 0, as the hinge requires."],res:"M = M₀ − Hy"}],
sim:{name:"hinge3",title:"raise the crown",cap:"A three-hinged portal frame with a UDL on its beam. Change the span, height and load; the thrust H and the knee moment Hh update. Lower frames push harder on their supports."},
solved:[
{t:"The canopy in the bazaar",level:"basic",given:"A beam ABC. It's fixed at A, has a hinge at B and a roller at C. AB = 3 m, BC = 4 m. 10 kN on every metre of BC.",req:"The force in the hinge, the reactions and the moments.",assume:"The hinge passes on a force but no moment.",eq:"BC: R = wL/2<br>AB: M<sub>A</sub> = −R × 3",
rows:[["<b>Begin with BC.</b> It rests on the hinge and on C","(10 kN/m × 4 m)/2","20 kN at B and at C"],["<b>Largest moment in BC</b>","(10 kN/m × (4 m)²)/8","20 kN·m, bottom pulled"],["<b>Now AB.</b> The 20 kN hang at its tip ([[hingebeam]])","20 + 0","V<sub>A</sub> = 20 kN"],["<b>Moment at the wall</b>","−20 × 3","−60 kN·m, top pulled"]],
answer:"20 kN in the hinge and at C. 20 kN and 60 kN·m at the wall.",meaning:"The part without a load has the largest moment. When the hinge rusted and couldn't turn any more, the beam was bent beside B, where nobody had put steel.",mistakes:"People begin with AB. But they don't know yet what hangs on its tip."},
{t:"The market shed with three hinges",level:"pre",given:"6 m wide, 4 m high, hinges at both feet and in the middle of the beam. 10 kN on every metre of the beam.",req:"The reactions and the largest moment.",assume:"Both halves are the same.",eq:"V = wL/2<br>H = wL²/(8h)<br>M = M₀ − Hy",
rows:[["<b>Upright reaction:</b> half of the load each","(10 kN/m × 6 m)/2","30 kN"],["<b>Push at the feet</b>","(10 kN/m × (6 m)²)/(8 × 4 m)","11.25 kN"],["<b>Moment at the corners</b> ([[frame3]])","11.25 × 4","45 kN·m, outside pulled"],["<b>Check</b> at the middle hinge","10 × 6²/8 − 11.25 × 4","0 ✓"]],
answer:"V = 30 kN, H = 11.25 kN, 45 kN·m at the corners.",meaning:"A plain beam would have the same 45 kN·m in its middle. The frame moves it to the corners, where the posts help.",mistakes:"People take the lever of H only up to half the height. H acts at the foot, so at the corner its lever is the full 4 m."}],
apply:`<div class="apply">
<p><span class="tag rec">Good practice</span>Look after hinges and bearings. Keep them clean, greased and dry. A hinge that has rusted tight makes the structure bend where it wasn't made for it.</p>
<p><span class="tag rec">Good practice</span>Many sheds are built with three hinges. They don't mind if a foot sinks a little. But the foundations must hold the push H, or a tie must do it.</p>
<p><span class="tag acad">Academic simplification</span>We assume that a hinge turns without any friction. A real one always holds back a small moment.</p></div>`,
code:[],
codeNote:`No code clause is specific to this chapter; it is statics applied to idealised joints.`,
stops:`A hinge does not "promise" anything, but the engineering point is exact: its whole value lies in being free. Once it seizes, the structure is a different structure.`,
practice:[
{level:"basic",q:"At an internal hinge of a beam:",o:["Shear force is zero","Bending moment is zero","Both are zero","Deflection is zero"],a:1,w:"A hinge transmits force but not moment."},
{level:"pre",q:"A symmetric three-hinged portal frame of span L and height h carries a UDL w on its beam. The horizontal thrust is:",o:["wL²/8h","wL²/4h","wL/2","wL²/16h"],a:0,w:"Derived above."},
{level:"pre",q:"If the height of the frame in the previous question is doubled, the thrust:",o:["Doubles","Halves","Is unchanged","Becomes a quarter"],a:1,w:"H ∝ 1/h."},
{level:"pre",q:"A three-hinged arch is:",o:["Statically indeterminate to one degree","Statically determinate","A mechanism","Indeterminate to three degrees"],a:1,w:"4 reactions; 3 equilibrium equations + M = 0 at the crown."},
{level:"main",ar:true,q:"Assertion (A): A three-hinged arch develops no stresses from a small settlement of its supports. Reason (R): A three-hinged arch is statically determinate.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"Determinate structures accommodate settlement by rigid-body movement about the hinges."}],
remember:["At a hinge M = 0, but the shear isn't zero. Begin with the part that rests on the other one.", "At a stiff corner the moment goes on without a jump. Draw it on the side that's pulled.", "Three hinges, even load: V = wL/2, H = wL²/(8h), and M = M₀ − Hy.", "With three hinges, heat and a sinking foot cause no stress."],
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
theory:`<p>This part is for looking things up. The lesson above shows where each formula comes from, and the derivations follow below.</p>
<h4>Energy in a member</h4>
<div class="tbl"><table><thead><tr><th>Force</th><th>Energy U</th></tr></thead><tbody>
<tr><td>Pull or push N</td><td class="f">∫N²dx/2AE, for a straight bar N²L/2AE</td></tr>
<tr><td>Bending M</td><td class="f">∫M²dx/2EI</td></tr>
<tr><td>Shear V, with k for the shape of the section</td><td class="f">∫k V²dx/2GA</td></tr>
<tr><td>Twist T</td><td class="f">∫T²dx/2GJ</td></tr></tbody></table></div>
<h4>Castigliano</h4>
<ul class="plain"><li>Write the energy U with the loads. Its derivative by a force is the movement at this force, in its direction: δ = ∂U/∂P. The derivative by a moment is the angle: θ = ∂U/∂M.</li>
<li>If there's no load at the place, put one there, take the derivative, and then set it to zero.</li>
<li>If you write U with the movements, the derivative by a movement gives the force: P = ∂U/∂δ. This is called his first theorem.</li></ul>
<h4>The load of 1</h4>
<div class="eq">δ = Σ N n L/AE <span>(trusses)</span><br>δ = ∫ M m dx/EI <span>(beams, frames)</span></div>
<p>N and M come from the real loads. n and m come from a force of 1 at the place and in the direction that you want to know. If you want an angle, use a moment of 1. For a truss, make a table with one line for each member.</p>
<h4>Maxwell and Betti</h4>
<p>The work of the loads A along the movements that B causes is equal to the work of B along the movements that A causes. For two loads of 1 that means δ<sub>ij</sub> = δ<sub>ji</sub>: the movement at i from 1 at j is the same as the movement at j from 1 at i.</p>
<p class="trap"><b>Where people slip in the exam.</b> Use the same sign for N and n: pull is plus. For an angle you need a moment of 1, not a force. The shear in a beam is usually left out. Say so in your answer.</p>`,
deriv:[
{t:"Unit-load method from virtual work",open:true,
 steps:["Apply a unit load at the point, in the required direction, first. It causes internal forces n (or m) and stays in place.","Now apply the real loads. The structure deflects; the unit load moves through δ and does external work 1 × δ.","The internal forces n do work through the real deformations: for a bar, n × (NL/AE); for a beam element, m × (M dx/EI).","External virtual work = internal virtual work."],res:"δ = Σ nNL/AE + ∫ mM dx/EI"},
{t:"Castigliano for a cantilever with an end load",
 steps:["M = −Px from the free end; U = ∫₀ᴸ P²x²dx/2EI = P²L³/6EI.","δ = ∂U/∂P = PL³/3EI."],res:"δ = PL³/3EI (as in 5.10)"}],
solved:[
{t:"Two bars with a load at the top",level:"basic",given:"Two bars of 3 m rise at 30° and meet at the top, with 100 kN on it. A = 1000 mm², E = 200 000 N/mm².",req:"How far the top sinks.",assume:"Hinges at all ends.",eq:"δ = Σ(NnL)/(AE)",
rows:[["<b>Force in each bar</b> from the load","(100 kN)/(2 sin 30°)","N = 100 kN, pushed"],["<b>Force in each bar</b> from a load of 1 at the top","1/(2 sin 30°)","n = 1, pushed"],["<b>Sum</b> over the two bars","(2 × 100 000 N × 1 × 3000 mm)/(1000 mm² × 200 000 N/mm²)","3.0 mm"]],
answer:"3.0 mm.",meaning:"Each bar gets only 1.5 mm shorter. The flat slope doubles it ([[kingpost]]).",mistakes:"People give the 1.5 mm of the bar as the answer. The top sinks by the shortening divided by sin 30°."},
{t:"The arm of the sign board",level:"main",given:"A post of 3 m, fixed at the ground, with an arm of 2 m at its top. 10 kN at the tip. EI = 20 000 kN·m².",req:"How far the tip moves down and sideways.",assume:"Only bending counts, and the corner is stiff.",eq:"δ = ∫ M m dx/(EI)",
rows:[["<b>Arm, down.</b> M = Px and m = x, from the tip","(10 kN × (2 m)³)/3","26.7 kN·m³"],["<b>Post, down.</b> M = P × 2 and m = 2, the same at every height","10 kN × 2 m × 2 m × 3 m","120 kN·m³"],["<b>Down,</b> in mm","(26.7 kN·m³ + 120 kN·m³)/(20 000 kN·m²) = 0.00733 m","7.33 mm"],["<b>Sideways.</b> Now the 1 pushes sideways: m is zero in the arm and y in the post, from the top","(10 kN × 2 m × (3 m)²)/2","90 kN·m³"],["<b>Sideways,</b> in mm","(90 kN·m³)/(20 000 kN·m²) = 0.0045 m","4.5 mm"]],
answer:"7.33 mm down and 4.5 mm sideways.",meaning:"Most of the sinking comes from the post. It bends, its top turns, and the whole arm swings down ([[bracket]]).",mistakes:"People calculate only the arm, 1.3 mm, and forget the post."},
{t:"Change the places of load and gauge",level:"pre",given:"A beam of 6 m on two supports, EI = 20 000 kN·m². First 10 kN at 4 m, measured at 2 m. Then 10 kN at 2 m, measured at 4 m.",req:"Both movements.",assume:"The beam stays elastic.",eq:"δ = Pbx(L² − b² − x²)/(6LEI)",
rows:[["<b>First case.</b> b = 2 m from the load to the near end, x = 2 m","(10 kN × 2 m × 2 m × (36 − 4 − 4) m²)/(6 × 6 m × 20 000 kN·m²) = 0.001556 m","1.556 mm"],["<b>Second case.</b> Count from the other end: again b = 2 and x = 2","(10 kN × 2 m × 2 m × (36 − 4 − 4) m²)/(6 × 6 m × 20 000 kN·m²) = 0.001556 m","1.556 mm"]],
answer:"1.556 mm both times.",meaning:"Put the load where it's easy, and measure where you can reach. The answer is the same. Try it in the second part of [[rides]].",mistakes:"People expect the same movement under the load as at the gauge. That's not what the law says. It compares the two gauges."}],
apply:`<div class="apply">
<p><span class="tag rec">Good practice</span>Check how far a truss sinks before you build it. IS 800, Table 6, gives the limits (Act 9). Trusses are often built a little curved upward, so that they're level under their own weight.</p>
<p><span class="tag acad">Academic simplification</span>All this is for small movements and elastic members. In a truss with bolts the joints also slip a little. That can be more than the elastic part.</p></div>`,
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
remember:["Energy: N²L/(2AE) in a bar, ∫M²dx/(2EI) in a beam, ∫T²dx/(2GJ) in a shaft.", "Castigliano: δ = ∂U/∂P and θ = ∂U/∂M.", "Load of 1: δ = Σ NnL/(AE) for trusses, δ = ∫Mm dx/(EI) for beams and frames. For an angle use a moment of 1.", "Maxwell: δ_ij = δ_ji. Betti: the work of one loading along the movements of the other is the same both ways."],
formulas:[["Truss deflection","δ = ΣNnL/AE"],["Beam/frame deflection","δ = ∫Mm dx/EI"],["Castigliano","δ = ∂U/∂P"],["Maxwell","δ_ij = δ_ji"]],
sources:["PW; Structural Analysis; Slope and Deflection in Determinate Structures 01–08 (class notes); DPP 01 'Slope and Deflection in Determinate Structures' Q1–Q4, Q10–Q12 with typed key","Numbers in qa/act6a_checks.py"]
});
