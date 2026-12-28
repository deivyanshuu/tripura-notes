/* Act 1: Engineering Mechanics, chapters 1.4–1.6. Numbers: _build/curriculum/qa/act1_checks.py */
NAGAR.q(1,{
t:"Why does the ground hold my feet?",short:"Friction",
sub:"Laws of dry friction; angles of friction and repose; inclined plane; least force; ladder; wedge and screw; belt friction; kinds of friction",
builds:`<a href="#act1-q3">1.3 Equilibrium</a>`,leads:`Act 3: soil shear strength, Act 7: sliding of walls, Act 13: side friction on curves`,
walk:{place:"Behind the cinema hall",sk:"ladder",why:["poor engineering"],sees:"A bamboo ladder lies at the foot of the cinema wall; its feet scraped a long mark in the wet clay. It was leaned too flat, on wet ground."},
talk:[
["n","The first monsoon shower turns the lane behind the cinema to slush. Deivyanshuu, carrying a crate of tiles down the ramp, slips and only just stays upright."],
["d","Everyone calls friction wasted energy. But a second ago it was the only thing between me and the mud."],
["v","Friction does nothing until you ask, then gives you exactly what you ask for, up to a limit. Ask for more and it lets go all at once. Look at that ladder."],
["d","It isn't broken. Its feet just slid."],
["v","The wet clay lowered the limit, and the ladder was leaned too flat for it. Let us find the angle at which it would have stayed."]],
feeling:`<p>Push a heavy almirah gently and it pushes back exactly as hard, so nothing moves. Push harder and it still matches you, until you reach its limit, μN. Then it gives way and slides, resisting a little less than at the limit. The ramp was safe when dry because the dry limit was higher than what Deivyanshuu's foot asked for; the rain lowered the limit below it.</p>`,
voice:{who:"Friction speaks",text:`<p>Everyone blames me for slowing them down. But I'm why you can walk, why nails hold and knots stay tied. Push me gently and I push back just as much, never more. I only let go when you ask for more than I have, and the rain had taken some of what I had.</p>`},
theory:`<h4>Laws of dry (Coulomb) friction</h4>
<ul class="plain"><li>Friction acts tangentially at the contact, opposing relative motion or its tendency.</li><li><b>Static friction is self-adjusting:</b> F equals whatever is needed for equilibrium, up to F<sub>max</sub> = μ<sub>s</sub>N.</li><li>Limiting friction is proportional to the normal reaction N and, to a good approximation, independent of the apparent area of contact.</li><li>Once sliding, kinetic friction F<sub>k</sub> = μ<sub>k</sub>N with μ<sub>k</sub> &lt; μ<sub>s</sub>, roughly independent of speed at ordinary speeds.</li></ul>
<p>Kinds of friction: static, kinetic (sliding), rolling and fluid. For the same pair of bodies, <b>static &gt; kinetic &gt; rolling</b>, which is why wheels are used.</p>
<h4>Angle of friction, angle of repose, cone of friction</h4>
<p>At impending slip, the total reaction (N and F combined) leans away from the normal by the angle of friction φ, with tan φ = μ. A block on a plane tilted to α starts to slide when α = φ (derived below), so the <b>angle of repose equals the angle of friction</b>. While the block rests, the total reaction can lie anywhere inside a cone of half-angle φ about the normal.</p>
<h4>Block on an inclined plane (weight W, angle α)</h4>
<div class="tbl"><table><thead><tr><th>Situation</th><th>Force P needed</th></tr></thead><tbody>
<tr><td>Slides by itself if</td><td class="f">α &gt; φ (tan α &gt; μ)</td></tr>
<tr><td>Push up, P along the plane</td><td class="f">P = W(sin α + μ cos α)</td></tr>
<tr><td>Hold from sliding down, P along the plane</td><td class="f">P = W(sin α − μ cos α)</td></tr>
<tr><td>Push up, P horizontal</td><td class="f">P = W tan(α + φ)</td></tr>
<tr><td>Least force to drag on level ground</td><td class="f">P<sub>min</sub> = W sin φ, applied at φ above the horizontal</td></tr>
<tr><td>Least force up an incline</td><td class="f">P<sub>min</sub> = W sin(α + φ), at φ to the plane</td></tr>
</tbody></table></div>
<h4>Ladder, wedge and screw</h4>
<p>Ladder: FBD with N and F at the foot and the wall reaction at the top; equilibrium in x, y and moments about the foot. Uniform ladder, smooth wall, rough floor: slipping impends when tan θ = 1/(2μ) (derived below). Wedge: one FBD per block, friction opposing the relative slip at each face. Screw jack: an inclined plane wrapped round a cylinder, helix angle tan α = p/(π d<sub>m</sub>); effort at the mean radius P = W tan(α + φ); efficiency η = tan α/tan(α + φ); self-locking when φ &gt; α, in which case η &lt; 50 %.</p>
<h4>Belt and rope friction</h4>
<div class="eq">T₁/T₂ = e<sup>μθ</sup> <span>T₁ tight side, θ in radians (one turn = 2π)</span></div>
<p class="trap"><b>Exam traps.</b> On an incline N = W cos α, not W. A pull applied at an angle changes N too. The belt angle must be in radians.</p>`,
deriv:[
{t:"Angle of repose equals angle of friction",open:true,
 steps:["Block of weight W on a plane at α, no other force. Along the plane: F = W sin α. Normal: N = W cos α.","Slip impends when F = μN: W sin α = μ W cos α.","So tan α = μ = tan φ, i.e. α = φ."],res:"angle of repose = angle of friction",check:"ratio of forces, dimensionless."},
{t:"Least force to drag a block on level ground",
 steps:["Pull P at angle β above the horizontal. Vertical: N = W − P sin β. Horizontal at impending slip: P cos β = μN = μ(W − P sin β).","P = μW/(cos β + μ sin β). Write μ = tan φ: P = W sin φ/cos(β − φ).","P is least when cos(β − φ) = 1, i.e. β = φ."],res:"P_min = W sin φ, at β = φ"},
{t:"Ladder against a smooth wall",
 steps:["Uniform ladder, length L, weight W, angle θ with the floor. Floor: N (up) and F (towards the wall). Wall: R (horizontal, smooth).","ΣF_y: N = W. ΣF_x: F = R.","ΣM about the foot: R L sin θ = W (L/2) cos θ, so R = W/(2 tan θ).","Slip impends when F = μN: W/(2 tan θ) = μW."],res:"tan θ_min = 1/(2μ)",check:"L and W cancel, so the angle depends only on μ."},
{t:"Belt (capstan) equation",
 steps:["Element of rope subtending dθ: tensions T and T + dT; normal force dN ≈ T dθ; friction μ dN at impending slip.","Tangential balance: dT = μ T dθ.","Integrate from T₂ (θ = 0) to T₁ (θ): ln(T₁/T₂) = μθ."],res:"T₁/T₂ = e^(μθ)"}],
sim:{name:"incline",title:"tilt the ramp",cap:"Tilt the plane and change how wet it is. The block stays put while the tilt is below φ = tan⁻¹ μ."},
solved:[
{t:"Ice and a sledge (PW practice sheet)",level:"basic",given:"98 N just starts moving a 100 kg body on ice; g = 9.8 m/s².",req:"μ_s.",assume:"Horizontal pull; level surface, so N = mg.",eq:"F_max = μN",rows:[["N","100 × 9.8","980 N"],["μ","98/980","0.1"]],answer:"μ_s = 0.1 (PW key d).",meaning:"Ice is slippery: only a tenth of the weight is needed to start sliding.",mistakes:"Using the mass (100) instead of the weight (980 N)."},
{t:"The tile crate on the ramp",level:"basic",given:"Crate W = 1000 N on a ramp at 30°, μ = 0.3.",req:"Does it slide by itself? Force along the ramp to push it up; force to hold it.",assume:"Force parallel to the ramp; Coulomb friction.",eq:"φ = tan⁻¹ μ<br>P = W(sin α ± μ cos α)",
 rows:[["φ","tan⁻¹ 0.3","16.7°"],["Self-sliding?","α = 30° > φ = 16.7°","Yes"],["Push up","1000(0.5 + 0.3 × 0.866)","760 N"],["Hold","1000(0.5 − 0.3 × 0.866)","240 N"]],
 answer:"It slides by itself; 760 N pushes it up, 240 N holds it.",meaning:"Pushing up, friction works against you; holding, friction helps. That's why the two answers differ so much.",mistakes:"Using N = W instead of W cos α."},
{t:"A block pressed against a wall (PW practice sheet)",level:"pre",given:"2 kg block held against a vertical wall by a horizontal force F; μ = 0.2.",req:"Least F.",assume:"F is normal to the wall, so N = F; friction holds the weight.",eq:"μN ≥ mg",rows:[["Condition","0.2 F = 2 × 9.81","F = 98.1 N"],["With g = 10","0.2 F = 20","F = 100 N"]],answer:"98.1 N (PW's option 100 N uses g = 10 m/s²).",meaning:"Here friction is vertical and the normal force horizontal: friction doesn't care which way gravity points, only what the normal force is.",mistakes:"Writing F = μ mg, as if the block were on the floor."},
{t:"Painting the wall: the ladder",level:"pre",given:"Uniform 5 m ladder, 200 N, smooth wall, floor μ = 0.4.",req:"Least safe angle with the floor.",assume:"Smooth wall (no friction at the top).",eq:"tan θ = 1/(2μ)",rows:[["N","= W","200 N"],["R from moments","about the foot: R × 5 sin θ = 200 × 2.5 cos θ","R = 100/tan θ"],["Impending slip","R = μN: 100/tan θ = 0.4 × 200","tan θ = 1.25"],["θ_min","tan⁻¹ 1.25","51.3°"]],answer:"51.3°.",meaning:"Flatter and the foot slides out. A painter climbing raises the demand (add the person's weight and position to the moment equation).",mistakes:"Putting friction at the smooth wall, or taking moments about a point where two unknowns don't vanish."},
{t:"Lowering the tank with a rope round a post",level:"pre",given:"Rope wrapped 1.5 turns round a steel post, μ = 0.25; free end held with 50 N.",req:"Load that can be held.",assume:"Impending slip; capstan equation.",eq:"T₁ = T₂ e^(μθ)",rows:[["θ","1.5 × 2π","9.42 rad"],["e^(μθ)","e^(2.356)","10.55"],["T₁","50 × 10.55","527 N"]],answer:"About 527 N.",meaning:"One more turn (2.5 turns) raises the ratio to about 50.7. Small effort wrapped around patience holds ten times its size.",mistakes:"Using degrees: 540° in the exponent gives nonsense."},
{t:"Will the boundary wall slide? (IS 456 cl. 20.2)",level:"main",given:"Plain concrete boundary wall, 120 kN per metre run; wet earth pushes horizontally 30 kN/m; μ = 0.5 between wall and soil.",req:"Factor against sliding, checked against IS 456.",assume:"Characteristic loads; only dead load resists.",eq:"FS = μ(0.9 DL)/H ≥ 1.4",rows:[["Resisting friction","0.5 × 0.9 × 120","54 kN/m"],["Factor","54/30","1.8"],["IS 456 cl. 20.2","≥ 1.4","Safe ✓"]],answer:"Factor of safety 1.8 ≥ 1.4: safe against sliding.",meaning:"The code tells you to assume the wall is 10 % lighter than you think and still demand 40 % more resistance than the push.",mistakes:"Using the full dead load (gives 2.0) instead of 0.9 DL."}],
apply:`<div class="apply">
<p><span class="tag mand">Code requires</span>IS 456:2000 cl. 20.2: a factor against sliding of at least 1.4, counting only 0.9 × characteristic dead load (quoted below). It governs retaining walls, gravity dams and footings under horizontal load.</p>
<p><span class="tag rec">Good practice</span>Ramps on site are surfaced or matted in the monsoon; scaffold ladders are set at about 4 vertical to 1 horizontal (about 75°), well above the 51° in the example, because a climber's weight near the top raises the friction demand.</p>
<p><span class="tag acad">Academic simplification</span>Coulomb friction treats μ as a constant. Real μ varies with surface, moisture and speed; values in questions are given, not looked up.</p></div>`,
code:[{cite:"IS 456:2000, cl. 20.2 Sliding (verbatim from the code text on disk)",kind:"mandatory",text:`<p>"The structure shall have a factor against sliding of not less than 1.4 under the most adverse combination of the applied characteristic forces. In this case only 0.9 times the characteristic dead load shall be taken into account."</p>`}],
stops:`Patience usually wears down slowly. Static friction doesn't: it is steady right up to μN and then drops to μ<sub>k</sub>N. Coulomb's laws are approximate: for rubber, lubricated contacts or very smooth surfaces, friction does depend on area and speed. Act 3 meets friction again as the shear strength of soil, τ = c + σ′ tan φ′, where φ′ is the same idea in a new home.`,
practice:[
{level:"basic",q:"The angle of repose is equal to:",o:["The angle of friction","Twice the angle of friction","Half the angle of friction","90° minus the angle of friction"],a:0,w:"Slip begins when tan α = μ = tan φ."},
{level:"basic",q:"The maximum static frictional force is:",o:["Twice the area of contact","Independent of the area of contact","Equal to the area of contact","None of these"],a:1,w:"F_max = μN; area does not appear.",src:"PW DPP, Friction Q2 (key b)"},
{level:"basic",q:"For the wheel of a car on a road, which ordering is correct?",o:["Rolling > static > kinetic","Static > kinetic > rolling","Rolling > kinetic > static","None"],a:1,w:"Static friction exceeds kinetic, and rolling resistance is the smallest.",src:"PW DPP, Friction Q6 (key b)"},
{level:"pre",q:"A 100 N body rests on level ground with μ = 0.5. The least force that will just move it is:",o:["50 N horizontally","44.7 N at 26.6° above the horizontal","44.7 N horizontally","100 N at 45°"],a:1,w:"P_min = W sin φ with φ = tan⁻¹ 0.5 = 26.57°: 44.7 N at φ above the horizontal."},
{level:"pre",q:"Block A (10 kg) on a horizontal table (μ = 0.2) is tied over a frictionless pulley to a hanging block B. The least mass of B that starts motion is:",o:["2 kg","0.2 kg","5 kg","10 kg"],a:0,w:"m_B g = μ m_A g, so m_B = 0.2 × 10 = 2 kg.",src:"PW DPP, Friction Q4 (key a)"},
{level:"pre",q:"A rope passes half a turn round a fixed post, μ = 0.3. Tight-to-slack tension ratio:",o:["1.35","2.57","1.94","0.94"],a:1,w:"θ = π: e^(0.3π) = e^0.942 = 2.57."},
{level:"pre",q:"A block is about to slide down a plane inclined at 20°. μ is:",o:["0.342","0.364","0.940","2.75"],a:1,w:"μ = tan 20° = 0.364."},
{level:"main",ar:true,q:"Assertion (A): A self-locking screw jack has an efficiency below 50 %. Reason (R): A screw is self-locking when the friction angle exceeds the helix angle.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"η = tan α/tan(α + φ). With φ ≥ α, η ≤ tan α/tan 2α = (1 − tan²α)/2 < 0.5. So the self-locking condition (R) is exactly what forces η below 50 % (A)."},
{level:"pre",q:"As per IS 456, the factor of safety against sliding must be at least:",o:["1.2","1.4","1.5","2.0"],a:1,w:"IS 456:2000 cl. 20.2: 1.4, with only 0.9 × dead load resisting.",src:"IS 456:2000 cl. 20.2"}],
remember:["Static friction adjusts up to μ_sN; kinetic is μ_kN with μ_k < μ_s; rolling is smaller still.","tan φ = μ; angle of repose = angle of friction.","Up the incline W(sin α + μ cos α); holding W(sin α − μ cos α); horizontal push W tan(α + φ).","Least pull on level ground W sin φ at φ above the horizontal.","Ladder, smooth wall: tan θ = 1/(2μ). Belt: T₁/T₂ = e^(μθ), θ in radians.","Screw jack: η = tan α/tan(α + φ); self-locking ⇔ φ > α ⇒ η < 50 %.","IS 456 cl. 20.2: sliding factor ≥ 1.4 using 0.9 DL."],
formulas:[["Limiting friction","F = μN, μ = tan φ"],["Incline, push up (along)","P = W(sin α + μ cos α)"],["Incline, hold (along)","P = W(sin α − μ cos α)"],["Horizontal push up incline","P = W tan(α + φ)"],["Least force, level","P = W sin φ at φ"],["Ladder, smooth wall","tan θ = 1/(2μ)"],["Belt friction","T₁/T₂ = e^(μθ)"],["Screw jack","P = W tan(α + φ), η = tan α/tan(α + φ)"],["IS 456 cl. 20.2","μ(0.9 DL)/H ≥ 1.4"]],
sources:["PW; Engineering Mechanics; Friction 01–02, Numerical Session on Friction; DPP 01 'Friction' Q1–Q4, Q6 with key","IS 456:2000 cl. 20.2 (text on disk)","Derivations written out above; numbers recomputed in qa/act1_checks.py"]
});

NAGAR.q(1,{
t:"What does a beam feel inside?",short:"Internal forces, SFD, BMD",
sub:"Method of sections; axial force, shear force, bending moment; sign conventions; load–shear–moment relations; standard cases; internal hinges; overhangs",
builds:`<a href="#act1-q3">1.3 Equilibrium and supports</a>`,leads:`Act 5: SFD and BMD in depth, bending stress, Act 6: frames`,
walk:{photo:"a1-plank",place:"The market drain",sk:"lintelcrack",why:["poor engineering","bad materials"],sees:"A 3 m plank laid across the market drain as a footbridge; it bends and creaks under each step. Its underside is split near the middle."},
talk:[
["n","Deivyanshuu steps onto the plank across the market drain. It bends, creaks, and springs back."],
["d","Every time I step in the middle it creaks. Where would it break?"],
["v","Cut the plank anywhere in your mind. The two pieces would fall, so at that point the left piece and the right piece were holding each other up. That holding is what the plank feels inside."],
["d","So every point is holding on to the next?"],
["v","And at some points the grip is much tighter than at others. Finding where is half of structural engineering. The split underneath already tells you one answer."]],
feeling:`<p>Inside a loaded beam, every section is a quiet negotiation between the part on its left and the part on its right. They agree on three things: how hard to push or pull along the beam (axial force), how much to slide past each other (shear), and how much to bend (moment). Near the supports the load passes straight into the ground, so there is plenty of shear but little bending. In the middle nobody takes the load off its hands, and the bending builds up.</p>`,
voice:{who:"The plank speaks",text:`<p>At every point inside me, my left side and my right side hold on to each other. Near the ends it's easy: the banks take the weight. In the middle, where you stand, nobody helps. That's where I bend most, and I have already begun to split, from underneath. I have carried the market's feet for years anyway.</p>`},
theory:`<h4>Method of sections</h4>
<p>Cut the beam at section x, draw the FBD of either piece, and apply equilibrium (1.3). The internal actions needed to hold that piece in equilibrium are the axial force N, the shear force V and the bending moment M. The two pieces carry them equal and opposite (Newton's third law).</p>
<div class="tbl"><table><thead><tr><th>Quantity</th><th>Positive sign (these notes)</th></tr></thead><tbody>
<tr><td>Shear force V</td><td>Net upward force on the part to the <em>left</em> of the section (left side up, right side down)</td></tr>
<tr><td>Bending moment M</td><td>Sagging: concave upward; bottom fibres in tension. Hogging is negative</td></tr>
<tr><td>Axial force N</td><td>Tension positive</td></tr>
</tbody></table></div>
<p>Calculating from the left: V = Σ(upward forces to the left). M = Σ(clockwise moments of left-hand forces about the section). From the right, the signs reverse. The answer must be the same either way, which is a free check.</p>
<h4>Load, shear and moment</h4>
<div class="eq"><div>dV/dx = −w<br>dM/dx = V <span>w = downward load intensity</span></div><div>ΔV across a point load = −P<br>ΔM across an applied clockwise couple = +M₀</div></div>
<p>So M is extreme where V = 0 or changes sign, the change in M between two sections equals the area of the SFD between them, and the change in V equals minus the load between them.</p>
<div class="tbl"><table><thead><tr><th>Load on a stretch</th><th>SFD</th><th>BMD</th></tr></thead><tbody>
<tr><td>No load</td><td>Constant</td><td>Straight line</td></tr>
<tr><td>UDL</td><td>Straight sloping line</td><td>Parabola (2nd degree)</td></tr>
<tr><td>Uniformly varying load</td><td>Parabola</td><td>Cubic</td></tr>
<tr><td>Point load</td><td>Jump equal to the load</td><td>Kink (change of slope)</td></tr>
<tr><td>Applied couple</td><td>No change</td><td>Jump equal to the couple</td></tr>
</tbody></table></div>
<h4>Standard cases</h4>
<div class="tbl"><table><thead><tr><th>Beam and load</th><th>Max shear</th><th>Max moment</th></tr></thead><tbody>
<tr><td>Simply supported, central point load W</td><td class="f">W/2</td><td class="f">WL/4 at centre</td></tr>
<tr><td>Simply supported, point load W at a from A (b from B)</td><td class="f">Wb/L (if b &gt; a)</td><td class="f">Wab/L under the load</td></tr>
<tr><td>Simply supported, UDL w</td><td class="f">wL/2</td><td class="f">wL²/8 at centre</td></tr>
<tr><td>Simply supported, triangular load, 0 to w</td><td class="f">wL/3</td><td class="f">wL²/(9√3) at L/√3 from the zero end</td></tr>
<tr><td>Cantilever, point load W at the free end</td><td class="f">W</td><td class="f">WL (hogging) at the support</td></tr>
<tr><td>Cantilever, UDL w</td><td class="f">wL</td><td class="f">wL²/2 at the support</td></tr>
</tbody></table></div>
<h4>Internal hinge, overhang, contraflexure</h4>
<ul class="plain"><li>An internal hinge can't hold a moment: M = 0 there. That is an extra equation: split the beam at the hinge and solve the simpler piece first.</li><li>An overhang makes the beam hog over the support. Where M changes sign is the point of contraflexure; RCC bars are placed and cut off with it in mind (Act 8).</li></ul>`,
deriv:[
{t:"dV/dx = −w and dM/dx = V",open:true,
 pre:"Take a small element of length dx carrying a downward load w dx. On its left face act V and M; on its right face V + dV and M + dM.",
 steps:["Vertical equilibrium: V − w dx − (V + dV) = 0, so dV/dx = −w.","Moments about the right face: M + V dx − w dx (dx/2) − (M + dM) = 0.","Neglect the second-order term w dx²/2: dM/dx = V."],res:"dV/dx = −w<br>dM/dx = V",check:"V/x: kN/m = w ✓; M/x: kN·m/m = kN = V ✓."},
{t:"Simply supported UDL: M = wL²/8",
 steps:["Reactions wL/2 each (symmetry).","At x from A: M(x) = (wL/2)x − w x²/2.","dM/dx = wL/2 − wx = 0 at x = L/2.","M(L/2) = wL²/4 − wL²/8 = wL²/8."],res:"M_max = wL²/8 at midspan"}],
sim:{name:"beam",title:"walk across the plank",cap:"Move the load along the plank. The moment under the load is Wab/L, greatest when the load is in the middle."},
solved:[
{t:"Central point load",level:"basic",given:"Simply supported 4 m beam, 40 kN at midspan.",req:"Reactions and maximum moment.",assume:"Beam weight ignored.",eq:"R = W/2<br>M = WL/4",rows:[["Reactions","40/2","20 kN each"],["M_max","40 × 4/4","40 kN·m"]],answer:"20 kN each; 40 kN·m at midspan.",meaning:"",mistakes:"Using wL²/8 for a point load."},
{t:"Two loads on a simply supported beam",level:"pre",given:"10 m beam on supports A and C. 20 kN at 3 m from A; 10 kN at 8 m from A.",req:"Reactions; V and M at B (6 m from A); maximum moment.",assume:"Point loads; weight ignored.",eq:"ΣM = 0 about a support gives the reactions<br>V = sum of the forces on one side of the cut<br>M = sum of (force × distance) on one side of the cut",
 rows:[["ΣM_C = 0","R_A × 10 = 20 × 7 + 10 × 2","R_A = 16 kN"],["ΣF_y","R_C = 30 − 16","14 kN"],["V at B","16 − 20","−4 kN"],["M at B (left)","16 × 6 − 20 × 3","36 kN·m"],["M at B (right)","14 × 4 − 10 × 2","36 kN·m ✓"],["V changes sign","at the 20 kN load (+16 → −4)","x = 3 m"],["M_max","16 × 3","48 kN·m"]],
 answer:"R_A = 16 kN, R_C = 14 kN; V_B = −4 kN, M_B = 36 kN·m; M_max = 48 kN·m at 3 m.",meaning:"PW's DPP asks for V and M at B (key −4 kN, 36 kN·m); the maximum moment is the design number.",mistakes:"Taking the maximum moment at midspan by habit."},
{t:"An overhanging beam that never smiles",level:"pre",given:"Supports A and B, 5 m apart. Left overhang 3 m with 5 kN/m; right overhang 2 m with 10 kN/m; no load between the supports.",req:"Reactions and moments at the supports.",assume:"UDLs replaced by resultants for reactions.",eq:"ΣM_A = 0",
 rows:[["Load resultants","5 × 3 = 15 kN at 1.5 m left of A; 10 × 2 = 20 kN at 1 m right of B","—"],["ΣM_A","R_B × 5 = 20 × 6 − 15 × 1.5","R_B = 19.5 kN"],["ΣF_y","35 − 19.5","R_A = 15.5 kN"],["M_A","−15 × 1.5","−22.5 kN·m"],["M_B","−20 × 1","−20 kN·m"],["V between A and B","15.5 − 15","+0.5 kN"]],
 answer:"R_A = 15.5 kN, R_B = 19.5 kN; M_A = −22.5 kN·m, M_B = −20 kN·m.",meaning:"Between the supports M goes linearly from −22.5 to −20: hogging everywhere, no contraflexure. An RCC version needs its main steel at the top. (PW DPP Q8; key matches.)",mistakes:"Assuming every beam has a sagging region."},
{t:"A beam with an internal hinge",level:"main",given:"A fixed; internal hinge H 6 m from A; roller B 2 m beyond H; 20 kN/m on HB only.",req:"V and M at C, the midpoint of HB; moment at A.",assume:"Hinge transmits shear, not moment.",eq:"M_H = 0",
 rows:[["HB as simply supported","20 × 2/2","R<sub>H</sub> = R<sub>B</sub> = 20 kN"],["V at C","20 − 20 × 1","0"],["M at C","20 × 1 − 20 × 1 × 0.5","10 kN·m"],["AH: cantilever loaded by the hinge","−20 × 6","M<sub>A</sub> = −120 kN·m"]],
 answer:"V_C = 0, M_C = 10 kN·m, M_A = −120 kN·m.",meaning:"The hinge cuts one hard problem into two easy ones. PW's key (DPP Q3, Q7) places C at the hinge itself: there M = 0 and |V| = 20 kN, read from the same working.",mistakes:"Treating the hinge as able to carry moment."}],
apply:`<div class="apply">
<p><span class="tag mand">Code requires</span>The span used in these formulas is the effective span, defined by IS 456:2000 cl. 22.2 (quoted below). A lintel over a 3.0 m opening with d = 400 mm on 230 mm walls: clear span + d = 3.40 m; centre to centre = 3.23 m; use 3.23 m.</p>
<p><span class="tag rec">Good practice</span>Reinforcement follows the BMD: bottom bars where it sags, top bars where it hogs, and continuity across supports of continuous beams (Act 8).</p>
<p><span class="tag acad">Academic simplification</span>Loads are idealised as points and uniform intensities; real slabs pass load to beams in triangular and trapezoidal shapes (Act 8).</p></div>`,
code:[{cite:"IS 456:2000, cl. 22.2 Effective Span (verbatim from the code text on disk)",kind:"mandatory",text:`<p>"a) Simply Supported Beam or Slab: The effective span of a member that is not built integrally with its supports shall be taken as clear span plus the effective depth of slab or beam or centre to centre of supports, whichever is less."</p><p>"c) Cantilever: The effective length of a cantilever shall be taken as its length to the face of the support plus half the effective depth except where it forms the end of a continuous beam where the length to the centre of support shall be taken."</p>`}],
stops:`"Holding on" makes it sound as if the beam could choose to let go. It can't: the internal forces are whatever equilibrium demands. Whether the material survives them is a separate question, about stress and strength (Act 5). And a BMD is not the shape of the bent beam: the deflected shape comes from the moment, but it is a different curve (Act 5).`,
practice:[
{level:"pre",q:"A 9 m simply supported beam carries 10 kN/m over the 4 m from A. The shear force 4 m from A is:",o:["+8.89 kN","−8.89 kN","+31.11 kN","0"],a:1,w:"Load 40 kN at 2 m: R_B = 8.89 kN, R_A = 31.11 kN. At 4 m: 31.11 − 40 = −8.89 kN.",src:"PW DPP, Internal Forces Q2 (key −8.88 kN)"},
{level:"pre",q:"For the same beam, the bending moment 4 m from A is:",o:["31.1 kN·m","40 kN·m","44.4 kN·m","53.3 kN·m"],a:2,w:"From the right: R_B × 5 = 8.89 × 5 = 44.4 kN·m.",src:"PW DPP, Internal Forces Q6 (key 44.44 kN·m)"},
{level:"basic",q:"A 3 m cantilever carries 10 kN/m over its length. The moment at the fixed end is:",o:["15 kN·m","30 kN·m","45 kN·m","90 kN·m"],a:2,w:"wL²/2 = 10 × 9/2 = 45 kN·m (hogging)."},
{level:"basic",q:"In a beam, the bending moment is maximum where:",o:["The shear force is maximum","The shear force is zero or changes sign","The load is maximum","The deflection is zero"],a:1,w:"dM/dx = V."},
{level:"basic",q:"The bending moment at an internal hinge is:",o:["Maximum","Zero","Shear × span","The fixed-end moment"],a:1,w:"A hinge can't hold moment."},
{level:"basic",q:"Under a uniformly distributed load, the BMD is a:",o:["Rectangle","Straight line","Parabola","Cubic curve"],a:2,w:"V is linear, so M, its integral, is a parabola."},
{level:"main",ar:true,q:"Assertion (A): Between two point loads with no load in between, the BMD is a straight line. Reason (R): In an unloaded region dV/dx = 0, so V is constant.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"Constant V means dM/dx is constant, so M is linear."}],
remember:["Cut, draw the FBD of one piece, use equilibrium: N, V, M at the section.","dV/dx = −w, dM/dx = V. M is extreme where V = 0 or changes sign.","SS beam: WL/4, Wab/L, wL²/8. Cantilever: WL, wL²/2.","Internal hinge: M = 0. Overhang: hogging over the support; maybe a contraflexure point.","IS 456 cl. 22.2: effective span = lesser of clear span + d and centre to centre."],
formulas:[["Relations","dV/dx = −w, dM/dx = V"],["SS, central point load","M = WL/4, V = W/2"],["SS, point load at a","M = Wab/L"],["SS, UDL","M = wL²/8, V = wL/2"],["SS, triangular load","M = wL²/(9√3) at L/√3"],["Cantilever","M = WL (end load); wL²/2 (UDL)"],["IS 456 cl. 22.2","effective span = min(clear + d, c/c)"]],
sources:["PW; Engineering Mechanics; Internal Forces in Structures 01–03 (class notes); DPP 01 'Internal Forces' Q1–Q3, Q5–Q8 with key","IS 456:2000 cl. 22.2 (text on disk)","Derivations written out above; numbers recomputed in qa/act1_checks.py"]
});

NAGAR.q(1,{
t:"How do triangles share a burden?",short:"Trusses",
sub:"Assumptions; perfect, deficient and redundant frames; method of joints; method of sections; zero-force members",
builds:`<a href="#act1-q3">1.3 Two-force members</a>`,leads:`Act 6: truss deflection, indeterminate trusses, Act 9: roof truss design`,
walk:{photo:"a1-truss",place:"Inside the cinema hall",sk:"truss",why:["poor engineering","corruption"],sees:"Light comes through the cinema roof. In one steel truss a single diagonal is bent like a bow; every other member is straight. It was the thinnest angle in the yard."},
talk:[
["n","Inside the cinema. Bhagavān Viśvakarmā picks up four sticks and four pins from the floor and makes a square. He presses one corner; it folds into a rhombus."],
["d","It collapses! Are the pins loose?"],
["v","The pins are fine. A square can change shape without any stick changing length. Put one stick across the diagonal."],
["d","Now it won't move at all."],
["v","That is a triangle: the only shape that can't change shape unless a side changes length. This roof is triangles holding each other up. Now look up: one of them has failed. Find which member was pushed, and by how much."]],
feeling:`<p>A truss is a group of members who have agreed on one rule: we only push or pull along our own length. Each is stretched (tension) or squeezed (compression), and the load travels joint to joint to the supports. Some members, in some load cases, carry nothing at all, yet take one away and the frame wobbles, or a long compression member beside it buckles.</p>`,
voice:{who:"The bent diagonal speaks",text:`<p>I was pushed while the ties beside me were pulled, and pulling is easy. They gave me the thinnest angle in the yard and billed for a thicker one. I bowed, but I did not let the roof fall. Make my replacement stocky, and I will stand straight.</p>`},
theory:`<h4>Assumptions of an ideal truss</h4>
<ul class="plain"><li>Straight members joined at their ends by frictionless pins.</li><li>Loads and reactions act only at the joints.</li><li>Self-weight is neglected or lumped at the joints.</li></ul>
<p>So every member is a two-force member (1.3), carrying only axial force: tension pulls away from the joints, compression pushes towards them. PW's convention, followed here: assume every unknown member force is tensile; a negative answer means compression.</p>
<h4>Determinacy and stability</h4>
<div class="eq"><div>m = 2j − 3 <span>perfect (just rigid, internally determinate)</span></div><div>m &lt; 2j − 3 <span>deficient (a mechanism)</span><br>m &gt; 2j − 3 <span>redundant</span></div><div>With r reaction components: static indeterminacy = (m + r) − 2j</div></div>
<p>The count is necessary but not sufficient: members can be arranged badly (for example, all reactions parallel), so geometry must also be checked.</p>
<h4>Method of joints</h4>
<p>Each joint is a concurrent system with two equations. Start where at most two member forces are unknown (often a support) and proceed joint by joint.</p>
<h4>Method of sections</h4>
<p>To find one member deep inside, cut through it and at most three members with unknown forces (not all concurrent), and use the three equations on one side. Take moments about the point where two of the unknowns meet, and the third follows directly.</p>
<h4>Zero-force members</h4>
<ol class="plain"><li>At an unloaded joint with only two non-collinear members, both are zero.</li><li>At an unloaded joint with three members, two collinear, the third is zero.</li></ol>
<p class="trap"><b>Exam habit.</b> Cross out zero-force members first; many objective questions are only this.</p>`,
deriv:[
{t:"Why m = 2j − 3 for a simple plane truss",open:true,
 steps:["Each pinned joint gives 2 equations (ΣF_x = ΣF_y = 0): 2j equations in all.","Unknowns: m member forces + r reactions.","Determinate if m + r = 2j. With the minimum r = 3 for a stable plane body, m = 2j − 3.","Building by adding two members and one joint to a triangle keeps m = 2j − 3: a triangle has m = 3, j = 3; each step adds 2 members and 1 joint."],res:"m = 2j − 3 (r = 3)"}],
sim:{name:"truss",title:"load the roof truss",cap:"A three-panel truss, 3 m panels, 3 m deep. Members in compression in vermilion, tension in ink; a member near zero is dashed. Make the loads equal and watch the diagonal go quiet."},
solved:[
{t:"Counting",level:"basic",given:"(a) A plane truss with 6 joints. (b) A plane truss with 10 members, 6 joints and 3 reaction components.",req:"(a) Members for a perfect frame. (b) Degree of static indeterminacy.",assume:"Plane pin-jointed trusses.",eq:"perfect frame: m = 2j − 3<br>D<sub>s</sub> = (m + r) − 2j",rows:[["(a)","2 × 6 − 3","9 members"],["(b)","(10 + 3) − 12","1"]],answer:"(a) 9; (b) indeterminate to degree 1.",meaning:"",mistakes:"Using 2j + 3, or forgetting the reactions in (b)."},
{t:"The simplest truss",level:"basic",given:"Triangle ABC: A hinge, B roller, AB = 6 m, apex C 3 m above the midpoint; 20 kN at C.",req:"Member forces.",assume:"Ideal truss; tension positive.",eq:"Joint A: ΣF_y = 0, ΣF_x = 0",rows:[["Reactions","both alike: 20/2","10 kN each"],["Joint A, vertical","F_AC sin 45° + 10 = 0","F_AC = −14.14 kN (C)"],["Joint A, horizontal","F_AB + F_AC cos 45° = 0","F_AB = +10 kN (T)"]],answer:"Rafters 14.14 kN compression; tie 10 kN tension.",meaning:"Every pitched roof: rafters push outward and the tie stops the walls being pushed apart.",mistakes:"Forgetting the tie, i.e. letting the rafters thrust on the walls."},
{t:"Method of sections on a three-panel truss",level:"main",given:"Bottom joints L0–L3 at 3 m spacing; top joints U1 above L1, U2 above L2, 3 m high; diagonals L0U1, U1L2, U2L3. Loads: 40 kN at L1, 20 kN at L2.",req:"Forces in U1U2, U1L2, L1L2.",assume:"Ideal truss; tension positive; anticlockwise moments positive.",eq:"cut U1U2, U1L2 and L1L2<br>ΣM = 0 about the point where two of them meet gives the third<br>ΣF<sub>y</sub> = 0 gives the diagonal",
 rows:[["Check","m = 9, j = 6: 2j − 3 = 9","Perfect"],["Reactions","R_L0 × 9 = 40 × 6 + 20 × 3","R_L0 = 33.33, R_L3 = 26.67 kN"],["ΣM about L2 (left part)","33.33 × 6 − 40 × 3 + F_U1U2 × 3 = 0","F_U1U2 = −26.67 kN (C)"],["ΣM about U1","F_L1L2 × 3 = 33.33 × 3","F_L1L2 = +33.33 kN (T)"],["ΣF_y (left part)","33.33 − 40 − F_U1L2 sin 45° = 0","F_U1L2 = −9.43 kN (C)"],["Check ΣF_x","−26.67 − 9.43 cos 45° + 33.33","0 ✓"]],
 answer:"U1U2 = 26.67 kN (C); L1L2 = 33.33 kN (T); U1L2 = 9.43 kN (C).",meaning:"In general the diagonal carries √2(R_L0 − P₁): with equal loads it carries nothing. It only works when the burden is uneven.",mistakes:"Cutting four unknown members; or taking moments about a point where the unknown of interest passes."},
{t:"Reaction of a symmetric truss",level:"basic",given:"A 16 m truss of four 4 m panels; a single 20 kN load at the central bottom joint.",req:"Reaction at B.",assume:"Simple supports.",eq:"ΣM_A = 0",rows:[["R_B","20 × 8/16","10 kN"]],answer:"10 kN (PW key 10).",meaning:"",mistakes:""}],
apply:`<div class="apply">
<p><span class="tag mand">Code requires</span>Statics gives a member's force; IS 800:2007 then limits how slender the member may be (cl. 3.8, Table 3, quoted below), so it can carry that force without buckling or flapping.</p>
<p><span class="tag rec">Good practice</span>Zero-force members are never removed in design: they brace compression members, carry load in other load cases (wind reversal), and keep the truss stable during erection.</p>
<p><span class="tag acad">Academic simplification</span>Real joints are bolted or welded gussets, not pins, so members also bend a little (secondary stresses). The ideal-truss model is accurate when members are slender and loads act at the joints.</p></div>`,
code:[{cite:"IS 800:2007, cl. 3.8 and Table 3 'Maximum Values of Effective Slenderness Ratios' (from the code text on disk)",kind:"mandatory",text:`<p>"The maximum effective slenderness ratio, KL/r values of a beam, strut or tension member shall not exceed those given in Table 3."</p><ul class="plain"><li>A member carrying compressive loads resulting from dead loads and imposed loads: 180</li><li>A tension member in which a reversal of direct stress occurs due to loads other than wind or seismic forces: 180</li><li>A member subjected to compression forces resulting only from combination with wind/earthquake actions, provided the deformation of such member does not adversely affect the stress in any part of the structure: 250</li><li>Compression flange of a beam against lateral torsional buckling: 300</li><li>A member normally acting as a tie in a roof truss or a bracing system not considered effective when subject to possible reversal of stress into compression resulting from the action of wind or earthquake forces: 350</li><li>Members always under tension (other than pre-tensioned members): 400</li></ul><p class="small">Footnote: tension members such as bracings pre-tensioned to avoid sag need not satisfy these limits.</p>`}],
stops:`Real joints are not perfect pins and real members have weight between joints, so real members bend slightly. A "zero-force member" is zero only for that load case. And triangles don't "agree" to anything: their rigidity is geometry, because three lengths fix a triangle's angles.`,
practice:[
{level:"basic",q:"At an unloaded joint where only two non-collinear members meet, the member forces are:",o:["Equal and opposite","Both zero","Equal to the reactions","Indeterminate"],a:1,w:"Two non-collinear unknowns with nothing else at the joint must both vanish."},
{level:"basic",q:"At an unloaded top-chord joint D of a Pratt truss, chords BD and DF are collinear and a vertical DE runs down. The force in DE is:",o:["50 kN","30 kN","0","10 kN"],a:2,w:"Three members at an unloaded joint, two collinear: the third is zero.",src:"PW DPP, Trusses Q4 (key c)"},
{level:"basic",q:"Which combination is used for truss analysis by hand?",o:["Method of joints and unit load method","Method of joints and method of sections","Method of sections and strain energy","Unit load method and strain energy"],a:1,w:"Joints and sections give member forces; unit load and strain energy give deflections (Act 6).",src:"PW DPP, Trusses Q3 (key b)"},
{level:"pre",q:"In the method of sections, the most unknown member forces you may cut is:",o:["2","3","4","Any number"],a:1,w:"One side gives three equations."},
{level:"pre",q:"A plane truss has 10 members, 6 joints and 3 reaction components. Its degree of static indeterminacy is:",o:["0","1","2","3"],a:1,w:"(10 + 3) − 12 = 1."},
{level:"main",ar:true,q:"Assertion (A): A truss with m = 2j − 3 is always stable. Reason (R): The equation m = 2j − 3 balances the number of unknowns and equations.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is false, R is true","Both A and R are false"],a:2,w:"R is true but A is false: counting is necessary, not sufficient. A badly arranged truss (or parallel reactions) can satisfy the count and still be a mechanism."}],
remember:["Ideal truss members are two-force members: pure tension or compression.","m = 2j − 3 perfect; fewer = mechanism; more = redundant. With reactions: (m + r) − 2j. Counting is necessary, not sufficient.","Joints: 2 equations each; start where ≤ 2 unknowns.","Sections: cut ≤ 3 unknowns; moments about where two of them meet.","Zero-force rules: two non-collinear members at an unloaded joint; or three, two collinear.","IS 800 Table 3: KL/r ≤ 180 (compression from DL + IL), 250 (compression only from wind/EQ), 350 (tie with reversal from wind/EQ), 400 (always in tension)."],
formulas:[["Perfect frame","m = 2j − 3"],["Static indeterminacy (plane truss)","(m + r) − 2j"],["Joint equations","ΣFx = 0, ΣFy = 0"],["Sections","≤ 3 unknowns; moments about their intersection"],["IS 800:2007 Table 3","KL/r ≤ 180 / 250 / 300 / 350 / 400"]],
sources:["PW; Engineering Mechanics; Trusses 01–03 (sign convention: Trusses 02 p. 7, page image read); DPP 01 'Trusses' Q3–Q5 with key","IS 800:2007 cl. 3.8, Table 3 (text on disk)","Derivation and numbers: qa/act1_checks.py"]
});
