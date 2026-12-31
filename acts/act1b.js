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
theory:`<p>This part is for looking things up. The lesson above shows where the formulas come from.</p>
<h4>Friction</h4>
<ul class="plain"><li>It's as large as it has to be, but at most μN ([[friction]]).</li>
<li>The size of the area doesn't matter.</li>
<li>Once it slides, friction is a little less: μ<sub>k</sub> is smaller than μ<sub>s</sub>. Rolling is least of all.</li>
<li>Angle of friction: tan φ = μ. It's also the angle of repose, at which things begin to slide.</li></ul>
<h4>On a slope α ([[ramp]])</h4>
<div class="tbl"><table><thead><tr><th>Situation</th><th>Force P needed</th></tr></thead><tbody>
<tr><td>Slides by itself if</td><td class="f">α &gt; φ (tan α &gt; μ)</td></tr>
<tr><td>Push up, P along the plane</td><td class="f">P = W(sin α + μ cos α)</td></tr>
<tr><td>Hold from sliding down, P along the plane</td><td class="f">P = W(sin α − μ cos α)</td></tr>
<tr><td>Push up, P horizontal</td><td class="f">P = W tan(α + φ)</td></tr>
<tr><td>Least force to drag on level ground</td><td class="f">P<sub>min</sub> = W sin φ, applied at φ above the horizontal</td></tr>
<tr><td>Least force up an incline</td><td class="f">P<sub>min</sub> = W sin(α + φ), at φ to the plane</td></tr>
</tbody></table></div>
<h4>Wedge, screw, ladder, rope</h4>
<ul class="plain"><li>Wedge: P = Q tan(α + φ) ([[wedge14]]).</li>
<li>Screw: tan α = p/(πd), P = W tan(α + φ), η = tan α/tan(α + φ). If φ is larger than α, it holds itself, and η is below 50 % ([[screw14]]).</li>
<li>Ladder on a smooth wall: it slips when tan θ = 1/(2μ).</li>
<li>Rope: T₁/T₂ = e<sup>μθ</sup>, θ in radians, one turn is 2π.</li></ul>
<p class="trap"><b>Where people slip in the exam.</b> On a slope N is W cos α, not W. If you pull at an angle, N changes too. And the angle of the rope must be in radians.</p>`,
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
{t:"Pulling a sledge over ice",level:"basic",given:"98 N just move 100 kg, g = 9.8 m/s².",req:"μ.",assume:"You pull level.",eq:"F = μN",
rows:[["<b>Weight</b>","100 kg × 9.8 m/s²","980 N"],["<b>μ</b>","(98 N)/(980 N)","0.1"]],
answer:"μ = 0.1.",meaning:"On ice a tenth of the weight is enough.",mistakes:"People divide by 100, the mass. Friction needs the weight."},
{t:"The crate of tiles on the ramp",level:"basic",given:"1000 N, 30°, μ = 0.3.",req:"Does it slide? How much holds it, how much pushes it up?",assume:"You push along the ramp.",eq:"P = W(sin α ± μ cos α)",
rows:[["<b>Angle at which it begins to slide</b>","tan⁻¹ 0.3","16.7° < 30°, so it slides"],["<b>Hold it</b> ([[ramp]])","1000 × (0.5 − 0.3 × 0.866)","240 N"],["<b>Push it up</b>","1000 × (0.5 + 0.3 × 0.866)","760 N"]],
answer:"It slides. 240 N hold it, 760 N push it up.",meaning:"Friction helps the one who holds and works against the one who pushes.",mistakes:"People take μ × 1000. The crate presses on the ramp only with W cos α."},
{t:"A block pressed against a wall",level:"pre",given:"2 kg, μ = 0.2. You press it against the wall with your hand.",req:"The least force F.",assume:"Friction carries the weight.",eq:"μF = mg",
rows:[["<b>Weight</b>","2 kg × 9.81 m/s²","19.6 N"],["<b>Push</b>","(19.6 N)/0.2","98.1 N"]],
answer:"98.1 N, about 100 N.",meaning:"Here the wall pushes sideways and friction acts upward.",mistakes:"People write F = μmg, as on the floor. That would be 4 N, and the block falls."},
{t:"The ladder of the painters",level:"pre",given:"5 m, 200 N, smooth wall, μ = 0.4 on the floor.",req:"The flattest angle that holds.",assume:"The wall is smooth, so it only pushes sideways.",eq:"R = W/(2 tan θ)<br>R = μN",
rows:[["<b>The floor carries the weight</b> ([[ladder14]])","N = 200","200 N"],["<b>Most friction at the foot</b>","0.4 × 200","80 N"],["<b>The wall pushes just as hard</b>","200/(2 × 80)","tan θ = 1.25"],["<b>Angle</b>","tan⁻¹ 1.25","51.3°"]],
answer:"51.3°.",meaning:"With a person at the top it must be steeper. On site you take 4 up to 1 out, 75°.",mistakes:"People draw friction at the smooth wall too. Then there are too many unknowns."},
{t:"Letting down the tank with a rope",level:"pre",given:"1½ turns round a steel post, μ = 0.25, 50 N in the hand.",req:"What it can hold.",assume:"The rope just begins to slip.",eq:"T₁ = T₂e<sup>μθ</sup>",
rows:[["<b>Angle</b>","1.5 × 2π","9.42 radians"],["<b>How many times stronger</b>","e<sup>0.25 × 9.42</sup>","10.5"],["<b>Load</b>","50 N × 10.5","527 N"]],
answer:"527 N.",meaning:"One more turn makes it 50 times, 2500 N.",mistakes:"People put in 540. The angle must be in radians."},
{t:"Does the wall slide?",level:"main",given:"A wall of plain concrete, 120 kN for each metre. Wet earth pushes with 30 kN. μ = 0.5.",req:"The safety against sliding, after IS 456, cl. 20.2.",assume:"Only 0.9 of the dead load counts.",eq:"μ(0.9W)/H ≥ 1.4",
rows:[["<b>Friction that holds</b>","0.5 × 0.9 × 120 kN","54 kN"],["<b>Compared with the push</b>","(54 kN)/(30 kN) = 1.8","1.8 ≥ 1.4 ✓"]],
answer:"1.8, so it's safe.",meaning:"The code lets you think that the wall is 10 % lighter, and still asks for 40 % more than the push.",mistakes:"People count the full 120 kN and get 2.0."}],
apply:`<div class="apply">
<p><span class="tag mand">Code requires</span>Against sliding IS 456 (cl. 20.2) asks for at least 1.4, with only 0.9 of the dead load. That's for retaining walls, dams and footings.</p>
<p><span class="tag rec">Good practice</span>Put mats on ramps in the rain. Set ladders 4 up and 1 out, about 75°.</p>
<p><span class="tag acad">Where it is simplified</span>μ isn't really a fixed number. It changes with water, dirt and speed.</p></div>`,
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
remember:["Friction is at most μN. When it slides, it's a little less.", "tan φ = μ. At this slope things begin to slide.", "Up a slope W(sin α + μ cos α), hold it W(sin α − μ cos α). A level push up: W tan(α + φ).", "Ladder on a smooth wall: tan θ = 1/(2μ). Rope: T₁/T₂ = e^(μθ), θ in radians.", "Screw: η = tan α/tan(α + φ). If φ > α it holds itself, η below 50 %.", "IS 456, 20.2: at least 1.4 with 0.9 of the dead load."],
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
theory:`<p>This part is for looking things up. The lesson above goes through one beam step by step.</p>
<h4>What counts as plus</h4>
<div class="tbl"><table><thead><tr><th>Quantity</th><th>Positive sign (these notes)</th></tr></thead><tbody>
<tr><td>Shear force V</td><td>Net upward force on the part to the <em>left</em> of the section (left side up, right side down)</td></tr>
<tr><td>Bending moment M</td><td>Sagging: concave upward; bottom fibres in tension. Hogging is negative</td></tr>
<tr><td>Axial force N</td><td>Tension positive</td></tr>
</tbody></table></div>
<p>From the left: V is the sum of all forces up, M the sum of their moments with the clock. From the right both turn round. Both ways must give the same.</p>
<h4>Load, V and M</h4>
<div class="eq">dV/dx = −w<br>dM/dx = V</div>
<ul class="plain"><li>M has its peak where V goes through zero.</li>
<li>From one place to the next, M changes by the area below V.</li></ul>
<div class="tbl"><table><thead><tr><th>Load on a stretch</th><th>SFD</th><th>BMD</th></tr></thead><tbody>
<tr><td>No load</td><td>Constant</td><td>Straight line</td></tr>
<tr><td>UDL</td><td>Straight sloping line</td><td>Parabola (2nd degree)</td></tr>
<tr><td>Uniformly varying load</td><td>Parabola</td><td>Cubic</td></tr>
<tr><td>Point load</td><td>Jump equal to the load</td><td>Kink (change of slope)</td></tr>
<tr><td>Applied couple</td><td>No change</td><td>Jump equal to the couple</td></tr>
</tbody></table></div>
<h4>To know by heart</h4>
<div class="tbl"><table><thead><tr><th>Beam and load</th><th>Max shear</th><th>Max moment</th></tr></thead><tbody>
<tr><td>Simply supported, central point load W</td><td class="f">W/2</td><td class="f">WL/4 at centre</td></tr>
<tr><td>Simply supported, point load W at a from A (b from B)</td><td class="f">Wb/L (if b &gt; a)</td><td class="f">Wab/L under the load</td></tr>
<tr><td>Simply supported, UDL w</td><td class="f">wL/2</td><td class="f">wL²/8 at centre</td></tr>
<tr><td>Simply supported, triangular load, 0 to w</td><td class="f">wL/3</td><td class="f">wL²/(9√3) at L/√3 from the zero end</td></tr>
<tr><td>Cantilever, point load W at the free end</td><td class="f">W</td><td class="f">WL (hogging) at the support</td></tr>
<tr><td>Cantilever, UDL w</td><td class="f">wL</td><td class="f">wL²/2 at the support</td></tr>
</tbody></table></div>
<p>Where the triangle gets its √3 from, you see in chapter 5.3.</p>
<h4>Pin and overhang</h4>
<p>At a pin M = 0. Split the beam there, and begin with the simpler piece ([[hinge15]]). Over a support with an overhang the beam bends upward. Where M changes its sign, it's straight: that's the point of contraflexure.</p>
<p class="trap"><b>Where people slip in the exam.</b> The largest moment isn't always in the middle. Look for V = 0. And with a load that's spread out, use half the length for its arm.</p>`,
deriv:[
{t:"dV/dx = −w and dM/dx = V",open:true,
 pre:"Take a small element of length dx carrying a downward load w dx. On its left face act V and M; on its right face V + dV and M + dM.",
 steps:["Vertical equilibrium: V − w dx − (V + dV) = 0, so dV/dx = −w.","Moments about the right face: M + V dx − w dx (dx/2) − (M + dM) = 0.","Neglect the second-order term w dx²/2: dM/dx = V."],res:"dV/dx = −w<br>dM/dx = V",check:"V/x: kN/m = w ✓; M/x: kN·m/m = kN = V ✓."},
{t:"Simply supported UDL: M = wL²/8",
 steps:["Reactions wL/2 each (symmetry).","At x from A: M(x) = (wL/2)x − w x²/2.","dM/dx = wL/2 − wx = 0 at x = L/2.","M(L/2) = wL²/4 − wL²/8 = wL²/8."],res:"M_max = wL²/8 at midspan"}],
sim:{name:"beam",title:"walk across the plank",cap:"Move the load along the plank. The moment under the load is Wab/L, greatest when the load is in the middle."},
solved:[
{t:"One load in the middle",level:"basic",given:"4 m on two supports, 40 kN in the middle.",req:"The reactions and the largest moment.",assume:"The beam weighs nothing.",eq:"R = W/2<br>M = WL/4",
rows:[["<b>Each support</b>","(40 kN)/2","20 kN"],["<b>Moment in the middle</b>","(40 kN × 4 m)/4","40 kN·m"]],
answer:"20 kN each, 40 kN·m.",meaning:"Check: 20 kN × 2 m of arm = 40 ✓.",mistakes:"People take wL²/8. That's for a load spread over the whole beam."},
{t:"Two loads on a beam",level:"pre",given:"10 m from A to C. 20 kN at 3 m, 10 kN at 8 m.",req:"The reactions, V and M at 6 m, and the largest M.",assume:"The beam weighs nothing.",eq:"ΣM = 0<br>V = ΣF<br>M = Σ(F × x)",
rows:[["<b>About C</b>","(20 kN × 7 m + 10 kN × 2 m)/(10 m)","R<sub>A</sub> = 16 kN"],["<b>Up and down</b>","20 kN + 10 kN − 16 kN","R<sub>C</sub> = 14 kN"],["<b>V at 6 m</b> ([[sfdbmd]])","16 − 20","−4 kN"],["<b>M at 6 m,</b> from the left","16 × 6 − 20 × 3","36 kN·m"],["<b>From the right</b>","14 × 4 − 10 × 2","36 kN·m ✓"],["<b>Largest M:</b> where V changes its sign, at 3 m","16 × 3","48 kN·m"]],
answer:"16 and 14 kN. At 6 m −4 kN and 36 kN·m. Largest M = 48 kN·m at 3 m.",meaning:"Design the beam for the 48, not for the middle.",mistakes:"People look for the largest moment in the middle, out of habit."},
{t:"A beam that bends upward everywhere",level:"pre",given:"Supports 5 m apart. 3 m stick out on the left with 5 kN/m, 2 m on the right with 10 kN/m. Nothing between the supports.",req:"The reactions and the moments over the supports.",assume:"Put each load in its middle.",eq:"ΣM<sub>A</sub> = 0<br>ΣF<sub>y</sub> = 0",
rows:[["<b>Left load,</b> 1.5 m left of A ([[over15]])","5 × 3","15 kN"],["<b>Right load,</b> 1 m right of B","10 × 2","20 kN"],["<b>About A</b>","(20 × 6 − 15 × 1.5)/5","R<sub>B</sub> = 19.5 kN"],["<b>Up and down</b>","15 + 20 − 19.5","R<sub>A</sub> = 15.5 kN"],["<b>Moment over A</b>","−15 × 1.5","−22.5 kN·m"],["<b>Moment over B</b>","−20 × 1","−20 kN·m"]],
answer:"15.5 and 19.5 kN. −22.5 and −20 kN·m.",meaning:"From A to B the moment goes straight from −22.5 to −20. It's pulled at the top all the way.",mistakes:"People put the steel at the bottom by habit. Here it belongs to the top."},
{t:"A beam with a pin",level:"main",given:"Fixed at A, a pin H at 6 m, a roller B at 8 m. 20 kN/m only from H to B.",req:"V and M in the middle of HB, and the moment at A.",assume:"The pin passes on forces but no turning.",eq:"M<sub>H</sub> = 0",
rows:[["<b>Take HB alone:</b> a beam on two supports ([[hinge15]])","20 × 2/2","20 kN at H and at B"],["<b>V in its middle</b>","20 − 20 × 1","0"],["<b>M in its middle</b>","20 × 1 − 20 × 1 × 0.5","10 kN·m"],["<b>Now AH:</b> a balcony with 20 kN at its end","−20 × 6","M<sub>A</sub> = −120 kN·m"]],
answer:"V = 0, M = 10 kN·m, M<sub>A</sub> = −120 kN·m.",meaning:"The pin makes two easy beams out of one difficult one.",mistakes:"People forget that H presses down on the long piece with the same 20 kN."}],
apply:`<div class="apply">
<p><span class="tag mand">Code requires</span>For L take the effective span of IS 456 (cl. 22.2): the smaller of clear span + depth and the distance between the middles of the walls. A lintel over 3.0 m, 400 mm deep, on walls of 230 mm: 3.40 or 3.23 m, so 3.23.</p>
<p><span class="tag rec">Good practice</span>Steel follows the diagram: at the bottom where the beam sags, at the top where it bends upward (Act 8).</p>
<p><span class="tag acad">Where it is simplified</span>Loads here are points or evenly spread. A real slab gives its load to the beams in triangles and trapeziums (Act 8).</p></div>`,
code:[{cite:"IS 456:2000, cl. 22.2 Effective Span (verbatim from the code text on disk)",kind:"mandatory",text:`<p>"a) Simply Supported Beam or Slab: The effective span of a member that is not built integrally with its supports shall be taken as clear span plus the effective depth of slab or beam or centre to centre of supports, whichever is less."</p><p>"c) Cantilever: The effective length of a cantilever shall be taken as its length to the face of the support plus half the effective depth except where it forms the end of a continuous beam where the length to the centre of support shall be taken."</p>`}],
stops:`"Holding on" makes it sound as if the beam could choose to let go. It can't: the internal forces are whatever equilibrium demands. Whether the material survives them is a separate question, about stress and strength (Act 5). And a BMD is not the shape of the bent beam: the deflected shape comes from the moment, but it is a different curve (Act 5).`,
practice:[
{level:"pre",q:"A 9 m simply supported beam carries 10 kN/m over the 4 m from A. The shear force 4 m from A is:",o:["+8.89 kN","−8.89 kN","+31.11 kN","0"],a:1,w:"Load 40 kN at 2 m: R_B = 8.89 kN, R_A = 31.11 kN. At 4 m all of the load is on the left: 31.11 kN − 40 kN = −8.89 kN.",src:"PW DPP, Internal Forces Q2 (key −8.88 kN)"},
{level:"pre",q:"For the same beam, the bending moment 4 m from A is:",o:["31.1 kN·m","40 kN·m","44.4 kN·m","53.3 kN·m"],a:2,w:"From the right: R_B × 5 = 8.89 × 5 = 44.4 kN·m.",src:"PW DPP, Internal Forces Q6 (key 44.44 kN·m)"},
{level:"basic",q:"A 3 m cantilever carries 10 kN/m over its length. The moment at the fixed end is:",o:["15 kN·m","30 kN·m","45 kN·m","90 kN·m"],a:2,w:"wL²/2 = 10 × 9/2 = 45 kN·m (hogging)."},
{level:"basic",q:"In a beam, the bending moment is maximum where:",o:["The shear force is maximum","The shear force is zero or changes sign","The load is maximum","The deflection is zero"],a:1,w:"dM/dx = V."},
{level:"basic",q:"The bending moment at an internal hinge is:",o:["Maximum","Zero","Shear × span","The fixed-end moment"],a:1,w:"A hinge can't hold moment."},
{level:"basic",q:"Under a uniformly distributed load, the BMD is a:",o:["Rectangle","Straight line","Parabola","Cubic curve"],a:2,w:"V is linear, so M, its integral, is a parabola."},
{level:"main",ar:true,q:"Assertion (A): Between two point loads with no load in between, the BMD is a straight line. Reason (R): In an unloaded region dV/dx = 0, so V is constant.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"Constant V means dM/dx is constant, so M is linear."}],
remember:["Cut, keep one piece, find N, V and M at the cut.", "dV/dx = −w, dM/dx = V. M is largest where V goes through zero.", "On two supports: WL/4, Wab/L, wL²/8. Balcony: WL, wL²/2.", "At a pin M = 0. Over a support with an overhang it bends upward.", "IS 456, 22.2: the smaller of clear span + depth and middle to middle."],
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
theory:`<p>This part is for looking things up. The lesson above goes through two trusses.</p>
<h4>The perfect truss</h4>
<p>Straight members, pins without friction, loads only at the joints. Then each member is only pulled or pushed. Draw every unknown force as a pull. A minus means push.</p>
<h4>Counting</h4>
<div class="eq">m = 2j − 3<br>degree = (m + r) − 2j</div>
<p>m members, j joints, r reactions. Fewer members than 2j − 3: it folds. More: some are extra. But a right count alone isn't enough, look at the shape too.</p>
<h4>Finding the forces</h4>
<ul class="plain"><li>Joints ([[roof3]]): two equations at each. Begin where at most two are unknown.</li>
<li>Sections ([[trusscut]]): cut at most three members. Turn about the point where two of them meet, and only the third is left.</li></ul>
<h4>Members without force</h4>
<ul class="plain"><li>Two members meet at a joint without a load: both zero.</li>
<li>Three meet, two of them in one line, no load: the third is zero.</li></ul>
<p class="trap"><b>Where people slip in the exam.</b> Cross out the members without force first. And give the reactions before you cut.</p>`,
deriv:[
{t:"Why m = 2j − 3 for a simple plane truss",open:true,
 steps:["Each pinned joint gives 2 equations (ΣF_x = ΣF_y = 0): 2j equations in all.","Unknowns: m member forces + r reactions.","Determinate if m + r = 2j. With the minimum r = 3 for a stable plane body, m = 2j − 3.","Building by adding two members and one joint to a triangle keeps m = 2j − 3: a triangle has m = 3, j = 3; each step adds 2 members and 1 joint."],res:"m = 2j − 3 (r = 3)"}],
sim:{name:"truss",title:"load the roof truss",cap:"A three-panel truss, 3 m panels, 3 m deep. Members in compression in vermilion, tension in ink; a member near zero is dashed. Make the loads equal and watch the diagonal go quiet."},
solved:[
{t:"Counting",level:"basic",given:"(a) A flat truss with 6 joints. (b) 10 members, 6 joints, 3 reactions.",req:"(a) How many members it needs. (b) How many are too many.",assume:"All joints are pins.",eq:"m = 2j − 3<br>D<sub>s</sub> = (m + r) − 2j",
rows:[["<b>(a)</b>","2 × 6 − 3","9 members"],["<b>(b)</b>","(10 + 3) − 2 × 6","1"]],
answer:"(a) 9. (b) One too many.",meaning:"With one extra member you can't find the forces by balance alone (Act 6).",mistakes:"In (b) people forget the reactions."},
{t:"The simplest roof",level:"basic",given:"6 m wide, 3 m high, 20 kN at the top.",req:"The forces in the rafters and in the tie.",assume:"Pull is plus.",eq:"ΣF<sub>y</sub> = 0<br>ΣF<sub>x</sub> = 0",
rows:[["<b>Each wall</b>","(20 kN)/2","10 kN"],["<b>Joint A, up and down</b> ([[roof3]])","−10/sin 45°","F<sub>AC</sub> = −14.14 kN"],["<b>Joint A, sideways</b>","14.14 × cos 45°","F<sub>AB</sub> = +10 kN"]],
answer:"Rafters: 14.14 kN of push. Tie: 10 kN of pull.",meaning:"Without the tie these 10 kN would push the walls apart.",mistakes:"People see a minus and look for a mistake. It only says that the rafter is pushed."},
{t:"Three members of a longer truss",level:"main",given:"Four joints below, L₀ to L₃, 3 m apart. U₁ and U₂ above L₁ and L₂, 3 m high. Diagonals L₀U₁, U₁L₂, U₂L₃. 40 kN at L₁, 20 kN at L₂.",req:"The forces in U₁U₂, L₁L₂ and U₁L₂.",assume:"Pull is plus.",eq:"ΣM = 0<br>ΣF<sub>y</sub> = 0",
rows:[["<b>Reactions,</b> about L₃","(40 kN × 6 m + 20 kN × 3 m)/(9 m)","33.33 kN at L₀"],["<b>Cut through the three</b> ([[trusscut]]), <b>about L₂</b>","(40 × 3 − 33.33 × 6)/3","U₁U₂ = −26.67 kN"],["<b>About U₁</b>","33.33 × 3/3","L₁L₂ = +33.33 kN"],["<b>Up and down</b>","(33.33 − 40)/sin 45°","U₁L₂ = −9.43 kN"],["<b>Check</b> sideways","−26.67 + 33.33 − 9.43 × cos 45°","0 ✓"]],
answer:"U₁U₂: 26.67 kN push. L₁L₂: 33.33 kN pull. U₁L₂: 9.43 kN push.",meaning:"The diagonal carries little. But a thin member that's pushed bends out, so it still has to be thick enough.",mistakes:"People cut four members. Then one unknown is too many."},
{t:"Half of the load",level:"basic",given:"A truss of 16 m with four panels, 20 kN at the joint in the middle.",req:"The reaction at B.",assume:"On two supports.",eq:"ΣM<sub>A</sub> = 0",
rows:[["<b>About A</b>","(20 kN × 8 m)/(16 m)","10 kN"]],
answer:"10 kN.",meaning:"For the reactions a truss is just a beam.",mistakes:"People begin with the members. You need the reactions first."}],
apply:`<div class="apply">
<p><span class="tag mand">Code requires</span>IS 800 (cl. 3.8, Table 3) limits how slender a member may be, so that it doesn't bend out or flutter. A member that's pushed by dead and live load: KL/r at most 180.</p>
<p><span class="tag rec">Good practice</span>Never leave out the members without force. They hold the long ones in place, and with wind they may carry something.</p>
<p><span class="tag acad">Where it is simplified</span>Real joints are plates with bolts or welds, not pins. So the members bend a little too.</p></div>`,
code:[{cite:"IS 800:2007, cl. 3.8 and Table 3 'Maximum Values of Effective Slenderness Ratios' (from the code text on disk)",kind:"mandatory",text:`<p>"The maximum effective slenderness ratio, KL/r values of a beam, strut or tension member shall not exceed those given in Table 3."</p><ul class="plain"><li>A member carrying compressive loads resulting from dead loads and imposed loads: 180</li><li>A tension member in which a reversal of direct stress occurs due to loads other than wind or seismic forces: 180</li><li>A member subjected to compression forces resulting only from combination with wind/earthquake actions, provided the deformation of such member does not adversely affect the stress in any part of the structure: 250</li><li>Compression flange of a beam against lateral torsional buckling: 300</li><li>A member normally acting as a tie in a roof truss or a bracing system not considered effective when subject to possible reversal of stress into compression resulting from the action of wind or earthquake forces: 350</li><li>Members always under tension (other than pre-tensioned members): 400</li></ul><p class="small">Footnote: tension members such as bracings pre-tensioned to avoid sag need not satisfy these limits.</p>`}],
stops:`Real joints are not perfect pins and real members have weight between joints, so real members bend slightly. A "zero-force member" is zero only for that load case. And triangles don't "agree" to anything: their rigidity is geometry, because three lengths fix a triangle's angles.`,
practice:[
{level:"basic",q:"At an unloaded joint where only two non-collinear members meet, the member forces are:",o:["Equal and opposite","Both zero","Equal to the reactions","Indeterminate"],a:1,w:"Two non-collinear unknowns with nothing else at the joint must both vanish."},
{level:"basic",q:"At an unloaded top-chord joint D of a Pratt truss, chords BD and DF are collinear and a vertical DE runs down. The force in DE is:",o:["50 kN","30 kN","0","10 kN"],a:2,w:"Three members at an unloaded joint, two collinear: the third is zero.",src:"PW DPP, Trusses Q4 (key c)"},
{level:"basic",q:"Which combination is used for truss analysis by hand?",o:["Method of joints and unit load method","Method of joints and method of sections","Method of sections and strain energy","Unit load method and strain energy"],a:1,w:"Joints and sections give member forces; unit load and strain energy give deflections (Act 6).",src:"PW DPP, Trusses Q3 (key b)"},
{level:"pre",q:"In the method of sections, the most unknown member forces you may cut is:",o:["2","3","4","Any number"],a:1,w:"One side gives three equations."},
{level:"pre",q:"A plane truss has 10 members, 6 joints and 3 reaction components. Its degree of static indeterminacy is:",o:["0","1","2","3"],a:1,w:"(10 + 3) − 12 = 1."},
{level:"main",ar:true,q:"Assertion (A): A truss with m = 2j − 3 is always stable. Reason (R): The equation m = 2j − 3 balances the number of unknowns and equations.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is false, R is true","Both A and R are false"],a:2,w:"R is true but A is false: counting is necessary, not sufficient. A badly arranged truss (or parallel reactions) can satisfy the count and still be a mechanism."}],
remember:["Members of a truss are only pulled or pushed.", "m = 2j − 3. Fewer: it folds. More: some are extra.", "Joints: begin where at most two are unknown. Sections: cut at most three.", "No load, two members: both zero. Three, two of them in line: the third is zero.", "IS 800, Table 3: KL/r at most 180 pushed, 250 pushed only by wind, 350 pulled but sometimes pushed by wind, 400 always pulled."],
formulas:[["Perfect frame","m = 2j − 3"],["Static indeterminacy (plane truss)","(m + r) − 2j"],["Joint equations","ΣFx = 0, ΣFy = 0"],["Sections","≤ 3 unknowns; moments about their intersection"],["IS 800:2007 Table 3","KL/r ≤ 180 / 250 / 300 / 350 / 400"]],
sources:["PW; Engineering Mechanics; Trusses 01–03 (sign convention: Trusses 02 p. 7, page image read); DPP 01 'Trusses' Q3–Q5 with key","IS 800:2007 cl. 3.8, Table 3 (text on disk)","Derivation and numbers: qa/act1_checks.py"]
});
