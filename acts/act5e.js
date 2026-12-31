/* Act 5: chapters 5.9–5.10. Numbers: _build/curriculum/qa/act5c_checks.py; QA: _build/curriculum/qa/act5.md */
NAGAR.q(5,{
t:"Why did the chimney crack on one side only?",short:"Combined stresses",
sub:"Direct and bending stress (eccentric loads); the kern and the no-tension condition; biaxial eccentricity; bending with torsion; equivalent moments",
builds:`<a href="#act5-q4">5.4 Bending stress</a>, <a href="#act5-q7">5.7 Theories of failure</a>, <a href="#act5-q8">5.8 Torsion</a>`,leads:`7.1 Retaining walls (middle third), 8.5 Columns with moment, 11.10 Gravity dams (no tension)`,
walk:{photo:"a5-chimney",place:"The brick kiln",sk:"column",why:["poor engineering","climate change"],sees:"The tall brick chimney of the old kiln has a line of open horizontal cracks on its windward face only. The leeward face is sound. The storms that strike it now are stronger than when it was built."},
talk:[
["n","The brick kiln at the edge of town. Deivyanshuu runs a hand along the chimney's cracked face; the cracks are open, horizontal, and only on the side the wind comes from."],
["d","Bhaiya, bricks can carry enormous weight. The chimney isn't even full height. Why did it crack?"],
["v","Its weight presses straight down, evenly. The wind leans on it from the side, and that adds a bending moment. Bending squeezes one face and pulls the other. Add the two: on the windward face the pull won."],
["d","And brickwork cannot be pulled."],
["v","Hardly at all. So the question for every wall, pier, chimney and dam is: where must the load act so that no face is ever pulled? There is a small region inside every section, its heart, where a load can sit and keep the whole section in compression."]],
feeling:`<p>A load placed exactly at the centre of a pillar presses every part of it equally. Move it towards one edge and that edge is pressed harder while the far edge is relieved. Move it far enough and the far edge is not just relieved but pulled apart. Masonry, plain concrete and soil cannot take that pull.</p>
<p>The <em>kern</em> is the safe heart of a section: keep the resultant inside it and every fibre stays in compression. For a rectangle it is the famous middle third.</p>`,
voice:{who:"The chimney speaks",text:`<p>My own weight I can carry forever; it presses me evenly and I am made for pressing. But the wind leans on my shoulder, and my windward face is pulled while my leeward face is squeezed. Bricks forgive squeezing. They do not forgive pulling. I kept standing, but I opened on the side that faced the storm.</p>`},
theory:`<p>This part is for looking things up. The lesson above shows where each formula comes from, and the derivations follow below.</p>
<h4>Load and bending together</h4>
<div class="eq">σ = P/A ± M/Z<br>σ = (P/A)(1 ± 6e/b) (rectangle)</div>
<ul class="plain"><li>A load P at the distance e from the middle is the same as P in the middle and the moment Pe. e is measured along the side b.</li>
<li>If it's off in both directions, add both: σ = P/A ± M<sub>x</sub>/Z<sub>x</sub> ± M<sub>y</sub>/Z<sub>y</sub>. The largest and the smallest value are at two opposite corners ([[corners59]]).</li>
<li>The far side has no stress if e = Z/A. Beyond that it's pulled.</li></ul>
<h4>The kern</h4>
<div class="tbl"><table><thead><tr><th>Section</th><th>Kern</th></tr></thead><tbody>
<tr><td>Rectangle b × d</td><td class="f">a rhombus with the diagonals b/3 and d/3; in one direction alone the load may be b/6 or d/6 off</td></tr>
<tr><td>Solid circle d</td><td class="f">a circle of the diameter d/4; the load may be d/8 off</td></tr>
<tr><td>Hollow circle D, d</td><td class="f">a circle of the radius (D² + d²)/(8D)</td></tr></tbody></table></div>
<p>As long as the load stays inside the kern, nothing is pulled ([[kern]]). You need this for retaining walls, dams, brick piers, footings and chimneys.</p>
<h4>Shafts that are bent and twisted</h4>
<div class="eq">M<sub>e</sub> = ½[M + √(M² + T²)]<br>T<sub>e</sub> = √(M² + T²)</div>
<p>M<sub>e</sub> goes with Rankine and is used like a moment, T<sub>e</sub> goes with Tresca and is used like a torque. With von Mises the moment is √(M² + 0.75T²).</p>
<p class="trap"><b>Where people slip in the exam.</b> The middle third is for one direction at a time. If the load is off both ways, the kern is a rhombus and not a rectangle. In a circle it's the middle quarter, with the diameter d/4. And Z must belong to the direction in which the load is off.</p>`,
deriv:[
{t:"Middle third for a rectangle",open:true,
 steps:["Compressive P at eccentricity e along the side b of a b × d section.","Extreme stresses: σ = P/(bd) ± Pe/(db²/6) = (P/A)(1 ± 6e/b).","No tension at the far face: 1 − 6e/b ≥ 0."],res:"e ≤ b/6: the load must lie in the middle third",check:"6e/b dimensionless."},
{t:"Kern of a solid circle",
 steps:["A = πd²/4, Z = πd³/32, so Z/A = d/8.","No tension: Pe/Z ≤ P/A ⇒ e ≤ Z/A = d/8."],res:"kern diameter = d/4"},
{t:"Equivalent bending and twisting moments",
 steps:["Surface stresses: σ = 32M/πd³, τ = 16T/πd³.","σ₁ = σ/2 + √(σ²/4 + τ²) = (16/πd³)[M + √(M² + T²)] = 32M<sub>e</sub>/πd³ with M<sub>e</sub> = ½[M + √(M² + T²)].","τ<sub>max</sub> = √(σ²/4 + τ²) = (16/πd³)√(M² + T²) = 16T<sub>e</sub>/πd³."],res:"Me = ½[M + √(M² + T²)]<br>Te = √(M² + T²)"}],
sim:{name:"kern",title:"move the load off-centre",cap:"A rectangular pier with a compressive load. Slide the eccentricity: the stress diagram across the section tilts, and once e passes b/6 the far face goes into tension (red)."},
solved:[
{t:"A load that's off in both directions",level:"pre",given:"A section of 300 × 400 mm carries 100 kN, 20 mm off along the 300 mm side and 50 mm off along the 400 mm side.",req:"The stress at the four corners.",assume:"Pressure counts as plus.",eq:"σ = (P/A)(1 ± 6e<sub>x</sub>/b ± 6e<sub>y</sub>/d)",
rows:[["<b>Even part</b>","(100 000 N)/(300 mm × 400 mm)","0.833 N/mm²"],["<b>Share from each direction</b>","(6 × 20 mm)/(300 mm); (6 × 50 mm)/(400 mm)","0.40 and 0.75"],["<b>Corner that the load leans to</b> both ways","0.833 N/mm² × (1 + 0.40 + 0.75)","1.79 N/mm²"],["<b>Next corner</b>","0.833 N/mm² × (1 − 0.40 + 0.75)","1.13 N/mm²"],["<b>Third corner</b>","0.833 N/mm² × (1 + 0.40 − 0.75)","0.54 N/mm²"],["<b>Opposite corner</b>","0.833 N/mm² × (1 − 0.40 − 0.75)","−0.12 N/mm², pulled"]],
answer:"1.79, 1.13 and 0.54 N/mm² pressed, 0.12 N/mm² pulled at the last corner.",meaning:"20 mm is less than 300/6 = 50, and 50 mm is less than 400/6 = 67. Still one corner is pulled, because both effects add up there.",mistakes:"People check each direction alone and say that nothing is pulled. The sum of the two shares must be less than 1: here it's 1.15."},
{t:"A square column with a hole",level:"pre",given:"75 × 75 mm with a round hole of 37.5 mm in the middle. The load is 10 mm off. The stress may be 80 N/mm².",req:"The load it may carry.",assume:"The load is off along one side only.",eq:"σ<sub>max</sub> = P/A + Pe/Z",
rows:[["<b>Area</b>","(75 mm)² − (π/4) × (37.5 mm)²","4520 mm²"],["<b>Second moment of area</b>","(75 mm)⁴/12 − (π × (37.5 mm)⁴)/64","2.54 × 10<sup>6</sup> mm⁴"],["<b>Section modulus:</b> the edge is 37.5 mm away","(2.54 × 10<sup>6</sup> mm⁴)/(37.5 mm)","67 730 mm³"],["<b>Load</b> for 80 N/mm²","1/A + e/Z = 1/(4520 mm²) + (10 mm)/(67 730 mm³) = 0.000369 per mm²; (80 N/mm²)/(0.000369 per mm²)","217 000 N"]],
answer:"217 kN.",meaning:"In the middle, the column could carry 80 × 4520 = 362 kN. 10 mm cost it 40 %.",mistakes:"People take the hole away from the area but not from I. It counts in both."},
{t:"The pier at the temple gate",level:"basic",given:"A brick pier, 600 × 600 mm, 200 kN at 80 mm from the middle.",req:"The largest and the smallest stress. What happens at 120 mm?",assume:"The weight of the pier is included in the 200 kN.",eq:"σ = (P/A)(1 ± 6e/b)",
rows:[["<b>Even part</b>","(200 000 N)/(600 mm × 600 mm)","0.556 N/mm²"],["<b>Share of the bending</b>","(6 × 80 mm)/(600 mm)","0.80"],["<b>Largest and smallest</b>","0.556 N/mm² × (1 + 0.80); 0.556 N/mm² × (1 − 0.80)","1.00 N/mm² and 0.11 N/mm²"],["<b>How far may the load go?</b>","(600 mm)/6","100 mm"],["<b>At 120 mm,</b> on the far side","0.556 N/mm² × (1 − (6 × 120 mm)/(600 mm))","−0.11 N/mm², pulled"]],
answer:"1.00 and 0.11 N/mm², both pressed. At 120 mm the far side would open.",meaning:"Move the load in [[lean]] and you see the same numbers. The hinge must stay within 100 mm of the middle.",mistakes:"People take the wrong side for b. The 6e/b needs the side along which the load is off. Here both sides are 600, so it doesn't show."},
{t:"A shaft that's bent and twisted",level:"main",given:"M = 700 and T = 400 N·m. f<sub>y</sub> = 550 N/mm², factor of safety 1.5. Use Tresca.",req:"The diameter.",assume:"A solid round shaft.",eq:"16T<sub>e</sub>/(πd³) = f<sub>y</sub>/(2 × 1.5)",
rows:[["<b>One torque with the same effect</b>","√((700 N·m)² + (400 N·m)²)","T<sub>e</sub> = 806 N·m"],["<b>Allowed shear.</b> With Tresca, it's half of the pull","(550 N/mm²)/(2 × 1.5)","183.3 N/mm²"],["<b>Diameter</b>","((16 × 806 000 N·mm)/(π × 183.3 N/mm²))<sup>1/3</sup>","28.2 mm"]],
answer:"28.2 mm.",meaning:"M and T together count as one torque. After that it's the same as in chapter 5.8.",mistakes:"People add M and T, 1100 N·m. A pull and a shear act in different directions, so they go under a root."}],
apply:`<div class="apply">
<p><span class="tag rec">Good practice</span>Brick piers, chimneys and dams get such a shape that the load stays inside the kern in every case, with wind and without. You'll check the same for retaining walls (Act 7) and dams (Act 11).</p>
<p><span class="tag rec">Good practice</span>Keep the load on a footing inside the middle third too. Otherwise one side lifts off the ground, and the pressure on the other side goes up quickly (Act 8).</p>
<p><span class="tag acad">Academic simplification</span>The formula is for elastic material and for short pieces. A slender column bends out, and then the load makes an extra moment (chapters 5.11 and 8.5).</p>
<p><span class="tag illus">Illustrative</span>The numbers of the temple pier belong to the story.</p></div>`,
code:[],
codeNote:`No single clause states σ = P/A ± M/Z: it is mechanics. Codes apply it through their own provisions: the no-tension and middle-third rules for retaining walls and dams (Acts 7 and 11) and the minimum eccentricity of columns, IS 456 cl. 25.4, quoted in 5.11.`,
stops:`A chimney is not brave; it is stiff and heavy. But the analogy of a "safe heart" is exact: the kern is a precise region, and outside it tension is certain, not likely. It is also an elastic idea: once a masonry joint cracks, the section that remains changes and the stresses redistribute.`,
practice:[
{level:"basic",q:"For no tension in a rectangular section, a compressive load must lie within:",o:["The middle half","The middle third","The middle quarter","The middle sixth"],a:1,w:"e ≤ b/6 on either side: a band b/3 wide."},
{level:"basic",q:"The kern of a solid circular section of diameter d is a circle of diameter:",o:["d/2","d/3","d/4","d/8"],a:2,w:"e ≤ Z/A = d/8, so the kern's diameter is d/4."},
{level:"pre",q:"For a hollow circular column, outer 400 mm and inner 240 mm, the diameter of the kern is:",o:["60 mm","100 mm","136 mm","68 mm"],a:2,w:"Radius = (D² + d²)/(8D) = ((400 mm)² + (240 mm)²)/(8 × 400 mm) = 68 mm, so the diameter is 136 mm.",src:"PW DPP, Torsion, Combined Stresses & Columns Q30 (key C)"},
{level:"pre",q:"For a 200 × 300 mm rectangle, the diagonal lengths of the kern are:",o:["33.3 and 50 mm","66.6 and 100 mm","33.3 and 100 mm","66.6 and 50 mm"],a:1,w:"b/3 and d/3.",src:"PW DPP, Torsion, Combined Stresses & Columns Q31 (key B)"},
{level:"pre",q:"A 50 mm shaft carries M = 3.5 kN·m; f<sub>y</sub> = 400 MPa. By the maximum shear stress theory (no factor of safety), the torque it can also carry is about:",o:["2.12 kN·m","3.44 kN·m","4.91 kN·m","6.13 kN·m"],a:1,w:"(16/πd³)√(M² + T²) = 200 MPa ⇒ √(M² + T²) = 4.909 kN·m ⇒ T = 3.44 kN·m.",src:"PW DPP, Torsion & Combined Stresses Q17 (key 3.44)"},
{level:"pre",q:"A shaft carries M = 6 kN·m and T = 8 kN·m. Which are correct? 1. M<sub>e</sub> = 8 kN·m. 2. T<sub>e</sub> = 8 kN·m. 3. M<sub>e</sub> = 10 kN·m. 4. T<sub>e</sub> = 10 kN·m.",o:["1 and 4","2 and 3","1 and 2","3 and 4"],a:0,w:"M<sub>e</sub> = ½(6 + 10) = 8 kN·m; T<sub>e</sub> = √(6² + 8²) = 10 kN·m.",src:"PW DPP, Torsion & Combined Stresses Q19 (key A, D)"},
{level:"main",ar:true,q:"Assertion (A): A load within the middle third of each axis separately can still cause tension at a corner. Reason (R): The kern of a rectangle is a rhombus, not a rectangle.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"No tension needs 6e<sub>x</sub>/b + 6e<sub>y</sub>/d ≤ 1, a rhombus; Example 1 shows a corner in tension with each e inside its own third."}],
remember:["Load and bending: σ = P/A ± M/Z. For a rectangle (P/A)(1 ± 6e/b).", "Rectangle: nothing is pulled as long as e is at most b/6. If the load is off both ways, 6e_x/b + 6e_y/d must not be more than 1.", "Circle: the kern has the diameter d/4. Hollow circle: the radius (D² + d²)/(8D).", "Bent and twisted shaft: M_e = ½[M + √(M² + T²)] by Rankine, T_e = √(M² + T²) by Tresca."],
formulas:[["Eccentric load","σ = (P/A)(1 ± 6e/b)"],["Biaxial","σ = P/A ± M_x/Z_x ± M_y/Z_y"],["Kern","rectangle b/6, d/6; circle d/8"],["Equivalent moment","M_e = ½[M + √(M² + T²)]"],["Equivalent torque","T_e = √(M² + T²)"]],
sources:["PW; Strength of Materials; Combined Stresses 01–02 (class notes); DPP 01 'Torsion, Combined Stresses and Columns' Q12, Q17–Q20, Q30, Q31 with typed key","Derivations above; numbers in qa/act5c_checks.py"]
});

NAGAR.q(5,{
t:"How far may a beam sag before it hurts what it carries?",short:"Deflection of beams",
sub:"Elastic curve EIy″ = M; double integration; Macaulay's method; moment-area theorems; conjugate beam; standard results; superposition; propped cantilever; IS 456 limits",
builds:`<a href="#act1-q8">1.8 Moment of inertia</a>, <a href="#act5-q4">5.4 Bending stress</a>`,leads:`6.3 Energy methods, 6.4 Force methods, 8.2 IS 456 span/depth, 9.5 IS 800 limits`,
walk:{place:"The panchayat hall",sk:"contbeam",why:["poor engineering","corruption"],sees:"On the long first-floor beam of the panchayat hall stands a brick partition wall. The wall has cracked in an arch shape over the beam's middle and its doors no longer close. The beam itself is not cracked: it sagged, and the brittle wall standing on it could not follow. The beam was made shallower than its drawing."},
talk:[
["n","The panchayat hall. A crack runs in a shallow arch across the brick partition that stands on the long floor beam; the door in it scrapes the floor."],
["d","Bhagavān, the beam isn't broken. It hasn't even cracked. But the wall standing on it has."],
["v","The beam is strong enough. It is not stiff enough. It sagged, perhaps three or four centimetres, and the wall standing on it was built to stay straight. A wall cannot bend; it cracks."],
["d","So a beam can pass every strength check and still hurt what it carries."],
["v","Strength decides whether it breaks. Stiffness decides whether it is fit to live under. Today we find the shape a beam bends into, and how far it moves."]],
feeling:`<p>A strong friend who wobbles is still a poor support. A beam's sag is not a failure of strength but of stiffness, and stiffness is what the people under it feel: cracked partitions, doors that jam, floors that bounce, water that ponds on a roof.</p>
<p>The bent shape of a beam is its <em>elastic curve</em>. Its curvature at every point is the bending moment there divided by EI, so a beam bends most where the moment is largest, and a stiffer section (larger EI) bends less everywhere.</p>`,
voice:{who:"The partition wall speaks",text:`<p>I was built straight and stiff, to stand on a beam that would not move. The beam above me sagged a little every year. It never broke, and it never told me. I cannot bend, so I cracked, in a curve that is the shape of its sag.</p>`},
theory:`<p>This part is for looking things up. The lesson above shows where each formula comes from, and the derivations follow below.</p>
<h4>The bent line</h4>
<div class="eq">EI d²y/dx² = M(x)<br>θ = dy/dx<br>EI d³y/dx³ = V<br>EI d⁴y/dx⁴ = −w</div>
<p>y counts upward, so a sag comes out negative. θ is the slope. All this holds for small slopes.</p>
<h4>Five ways to find the sag</h4>
<ul class="plain"><li><b>Integrating twice.</b> The two constants come from the supports: y is zero over a support, and θ is zero at a wall or in the middle of a symmetric beam.</li>
<li><b>Macaulay.</b> One equation for the whole beam. A bracket such as ⟨x − a⟩ counts only when it's positive, after you've passed the load at a.</li>
<li><b>Moment areas.</b> The slope changes by the area of the M/(EI) diagram. This area times the distance of its centre gives how far a point lies away from the tangent ([[area510]]).</li>
<li><b>Conjugate beam.</b> Load an imaginary beam with M/(EI). Its shear is the slope and its moment the sag ([[conj510]]). A wall becomes a free end and a free end a wall. A hinge becomes a support in between.</li>
<li><b>Adding up.</b> The sags from several loads can simply be added.</li></ul>
<h4>Results to know</h4>
<div class="tbl"><table><thead><tr><th>Beam and load</th><th>Largest sag</th><th>Slope at the end</th></tr></thead><tbody>
<tr><td>Cantilever, W at the tip</td><td class="f">WL³/3EI</td><td class="f">WL²/2EI</td></tr>
<tr><td>Cantilever, even load w</td><td class="f">wL⁴/8EI</td><td class="f">wL³/6EI</td></tr>
<tr><td>Cantilever, moment M at the tip</td><td class="f">ML²/2EI</td><td class="f">ML/EI</td></tr>
<tr><td>Two supports, W in the middle</td><td class="f">WL³/48EI</td><td class="f">WL²/16EI</td></tr>
<tr><td>Two supports, even load w</td><td class="f">5wL⁴/384EI</td><td class="f">wL³/24EI</td></tr>
<tr><td>Two supports, W at a from A and b from B, a being shorter</td><td class="f">Wa(L² − a²)<sup>3/2</sup>/(9√3 EIL) at √((L² − a²)/3) from B</td><td class="f">under the load: Wa²b²/3EIL</td></tr>
<tr><td>Fixed at both ends, even load w</td><td class="f">wL⁴/384EI</td><td class="f">0</td></tr>
<tr><td>Fixed at one end, prop at the other, even load w</td><td class="f">wL⁴/185EI (force in the prop 3wL/8)</td><td class="f">wL³/48EI at the prop</td></tr></tbody></table></div>
<p>The depth counts most. Twice the depth makes the sag eight times smaller.</p>
<p class="trap"><b>Where people slip in the exam.</b> If the load isn't in the middle, the largest sag isn't under the load. And the units: either kN, m and EI in kN·m², or N, mm and EI in N·mm². Don't mix them.</p>`,
deriv:[
{t:"Central point load on a simply supported beam",open:true,
 steps:["For 0 ≤ x ≤ L/2: M = Wx/2. EI y″ = Wx/2.","EI y′ = Wx²/4 + C₁; symmetry gives y′ = 0 at x = L/2 ⇒ C₁ = −WL²/16.","EI y = Wx³/12 − WL²x/16 + C₂; y(0) = 0 ⇒ C₂ = 0.","At x = L/2: EI y = WL³/96 − WL³/32 = −WL³/48."],res:"δ = WL³/48EI<br>end slope WL²/16EI",check:"N·mm³/(N/mm² × mm⁴) = mm."},
{t:"Cantilever with a UDL",
 steps:["From the free end, M(x) = −wx²/2 (hogging). Measure x from the free end; at the fixed end x = L, y = 0 and y′ = 0.","EI y′ = −wx³/6 + C₁; y′(L) = 0 ⇒ C₁ = wL³/6.","EI y = −wx⁴/24 + wL³x/6 + C₂; y(L) = 0 ⇒ C₂ = −wL⁴/8.","At the free end (x = 0): EI y = −wL⁴/8; slope EI y′ = wL³/6."],res:"δ = wL⁴/8EI<br>θ = wL³/6EI"},
{t:"Moment-area: cantilever with an end load",
 steps:["M/EI diagram: a triangle from −WL/EI at the root to 0 at the free end.","Slope change root → tip = area = WL²/2EI (root slope is zero).","Tip deflection = first moment of that area about the tip = (WL²/2EI) × (2L/3)."],res:"θ = WL²/2EI<br>δ = WL³/3EI"},
{t:"Propped cantilever by compatibility",
 steps:["Remove the prop: the cantilever tip falls wL⁴/8EI.","The prop force R alone lifts the tip RL³/3EI.","Compatibility: the propped tip does not move, so RL³/3EI = wL⁴/8EI."],res:"R = 3wL/8<br>fixed-end moment wL²/8"}],
sim:{name:"defl",title:"move the load, watch the sag",cap:"A simply supported beam with one point load. The elastic curve is drawn exaggerated; the red dot marks the maximum deflection, which stays near mid-span even when the load moves towards a support."},
solved:[
{t:"A load in the middle",level:"basic",given:"A beam of 6 m on two supports, 50 kN in the middle. E = 210 000 N/mm², I = 78 × 10⁶ mm⁴.",req:"The sag in the middle.",assume:"The beam's own weight is left out.",eq:"δ = WL³/(48EI)",
rows:[["<b>Sag,</b> all in N and mm","(50 000 N × (6000 mm)³)/(48 × 210 000 N/mm² × 78 × 10<sup>6</sup> mm⁴)","13.7 mm"]],
answer:"13.7 mm.",meaning:"That's the span divided by 437. The code allows span/250 = 24 mm.",mistakes:"People leave the span in metres and E in N/mm². Then the result is a thousand million times too small."},
{t:"A load that isn't in the middle, by Macaulay",level:"main",given:"A beam of 6 m from A to B, 40 kN at 2 m from A. EI = 20 000 kN·m².",req:"The sag under the load, the largest sag and its place.",assume:"The bracket ⟨x − 2⟩ counts only for x larger than 2.",eq:"EI d²y/dx² = R<sub>A</sub>x − W⟨x − 2⟩",
rows:[["<b>Reaction at A</b>","(40 kN × 4 m)/(6 m)","26.67 kN"],["<b>Integrate twice</b>","EI y = 26.67x³/6 − 40⟨x − 2⟩³/6 + C₁x","C₂ = 0, because y = 0 at A"],["<b>C₁,</b> because y is also zero at B, x = 6","−(26.67 × 6³/6 − 40 × 4³/6)/6","−88.9 kN·m²"],["<b>Under the load,</b> x = 2","(26.67 × 2³/6 − 88.9 × 2) × 1000/20 000","−7.11 mm"],["<b>Where is the slope zero?</b> Between the load and B, measured from B","√(((6 m)² − (2 m)²)/3)","3.27 m from B, 2.73 m from A"],["<b>Largest sag</b> ([[offcentre]])","40 × 2 × (6² − 2²)<sup>1.5</sup> × 1000/(9√3 × 20 000 × 6)","7.74 mm"]],
answer:"7.11 mm under the load. The largest is 7.74 mm, 2.73 m from A.",meaning:"The load stands 1 m from the middle, but the lowest point is only 27 cm away from it.",mistakes:"People keep the bracket for x smaller than 2, where it's negative. Before the load it counts as zero."},
{t:"The sunshade over the kitchen door",level:"basic",given:"A cantilever of 2 m with 10 kN on every metre. EI = 20 000 kN·m².",req:"Sag and slope at the tip.",assume:"It's fixed at the wall.",eq:"δ = wL⁴/(8EI)<br>θ = wL³/(6EI)",
rows:[["<b>Sag</b>","(10 kN/m × (2 m)⁴)/(8 × 20 000 kN·m²) = 0.001 m","1.0 mm"],["<b>Slope</b>","(10 kN/m × (2 m)³)/(6 × 20 000 kN·m²)","0.00067 radian"]],
answer:"1.0 mm and 0.00067 radian.",meaning:"Span/250 would be 8 mm, so this one is very stiff.",mistakes:"People use L³ for the sag and L⁴ for the slope. The sag always has one L more, because it's a slope times a length."},
{t:"A prop under the sagging beam",level:"pre",given:"The beam is fixed in one wall and gets a prop at the other end. 6 m long, 20 kN on every metre.",req:"The force in the prop, and force and moment at the wall.",assume:"The prop doesn't give way.",eq:"R = 3wL/8",
rows:[["<b>Prop.</b> It must push back the sag: RL³/(3EI) = wL⁴/(8EI)","(3 × 20 kN/m × 6 m)/8","45 kN"],["<b>Force at the wall:</b> the rest of the load","20 kN/m × 6 m − 45 kN","75 kN"],["<b>Moment at the wall</b>","45 kN × 6 m − (20 kN/m × (6 m)²)/2","−90 kN·m, top pulled"]],
answer:"45 kN in the prop, 75 kN and 90 kN·m at the wall.",meaning:"Here balance alone isn't enough. The missing equation says that the prop doesn't sink. Act 6 is built on this idea.",mistakes:"People give half of the load to the prop. But the wall holds the beam more firmly, so it takes more: 75 against 45."},
{t:"Is the kitchen beam stiff enough?",level:"pre",given:"A beam of 6 m on two supports, 20 kN on every metre, 230 × 450 mm, E = 25 000 N/mm², without cracks.",req:"The sag, and whether IS 456 allows it.",assume:"Right after loading, without cracks and creep.",eq:"δ = 5wL⁴/(384EI)",
rows:[["<b>Second moment of area</b>","(230 mm × (450 mm)³)/12","1.747 × 10<sup>9</sup> mm⁴"],["<b>Sag</b>","20 kN/m = 20 N/mm; (5 × 20 N/mm × (6000 mm)⁴)/(384 × 25 000 N/mm² × 1.747 × 10<sup>9</sup> mm⁴)","7.7 mm"],["<b>Limit in the end</b>","(6000 mm)/250","24 mm ✓"],["<b>Limit after the walls are built:</b> the smaller of this and 20 mm","(6000 mm)/350","17.1 mm ✓"],["<b>Quick check</b> of the code: span/depth at most 20","(6000 mm)/20","d of at least 300 mm, here 410 mm ✓"]],
answer:"7.7 mm. It's stiff enough.",meaning:"With cracks and creep the sag becomes two to three times as large in the years that follow (Act 8). Even then it stays below 24 mm.",mistakes:"People compare the first sag with the limit for the end and stop. The limit is meant for the sag after years."}],
apply:`<div class="apply">
<p><span class="tag rec">Code permits / recommends</span>IS 456, cl. 23.2: a beam should not sag more than span/250 in the end. After walls and finishes are in place it should not sag more than another span/350 or 20 mm, whichever is less. For spans up to 10 m you needn't calculate the sag if the span divided by the effective depth is at most 7 for a cantilever, 20 on two supports and 26 if the beam continues (cl. 23.2.1). These numbers are then corrected for the steel (chapter 8.4).</p>
<p><span class="tag rec">Good practice</span>The wall in the panchayat hall cracked because it's stiff and stood on a beam that gives way. Make the beam deeper, or leave a soft joint between beam and wall.</p>
<p><span class="tag acad">Academic simplification</span>The equation is for small slopes and elastic material, and it leaves out the sag from shear. For very deep beams and cracked concrete you need more (Acts 6 and 8).</p></div>`,
code:[{cite:"IS 456:2000, cl. 23.2.1 (read from the page image, p. 37)",kind:"advisory",text:`<p>"The vertical deflection limits may generally be assumed to be satisfied provided that the span to depth ratios are not greater than the values obtained as below: a) Basic values of span to effective depth ratios for spans up to 10 m: Cantilever 7; Simply supported 20; Continuous 26. b) For spans above 10 m, the values in (a) may be multiplied by 10/span in metres, except for cantilever in which case deflection calculations should be made."</p>`}],
stops:`A beam does not "fail to tell" anything; deflection is perfectly predictable, which is the point: an engineer can compute the sag before the wall is built. The elastic curve is also not the BMD: the BMD gives curvature, and the curve is its double integral.`,
practice:[
{level:"basic",q:"The maximum deflection of a cantilever with a UDL w over its length L is:",o:["wL⁴/3EI","wL⁴/8EI","5wL⁴/384EI","wL⁴/48EI"],a:1,w:"Standard result (derived above)."},
{level:"basic",q:"If the depth of a rectangular beam is doubled (same load and span), the deflection becomes:",o:["½","¼","⅛","1/16"],a:2,w:"δ ∝ 1/I ∝ 1/d³."},
{level:"pre",q:"A 6 m SS beam carries 50 kN at mid-span; E = 2.1 × 10⁵ N/mm², I = 78 × 10⁶ mm⁴. The central deflection is:",o:["9.68 mm","13.74 mm","15.12 mm","6.5 mm"],a:1,w:"WL³/48EI = 13.74 mm.",src:"PW DPP, Deflection of Beams Q1 (key B)"},
{level:"pre",q:"In the conjugate beam method, a fixed end of the real beam becomes:",o:["A fixed end","A free end","A hinge","A roller"],a:1,w:"Real fixed end: zero slope and deflection ⇒ conjugate shear and moment zero ⇒ free."},
{level:"pre",q:"The ratio of the maximum deflection of a SS beam with a central load W to that of the same beam with W spread uniformly is:",o:["1.0","1.6","0.625","2.0"],a:1,w:"(WL³/48)/(5WL³/384) = 384/240 = 1.6."},
{level:"pre",q:"A propped cantilever with a UDL w over span L has a prop reaction of:",o:["wL/2","3wL/8","5wL/8","wL/8"],a:1,w:"Compatibility at the prop (derived above)."},
{level:"pre",q:"As per IS 456:2000 cl. 23.2.1, the basic span to effective depth ratio for a continuous beam up to 10 m span is:",o:["7","20","26","35"],a:2,w:"7 cantilever, 20 simply supported, 26 continuous.",src:"IS 456:2000 cl. 23.2.1"},
{level:"main",ar:true,q:"Assertion (A): For a simply supported beam with a single off-centre point load, the maximum deflection occurs under the load. Reason (R): The slope of the elastic curve is zero where the deflection is maximum.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:3,w:"R is true; A is false: the zero-slope point lies between the load and mid-span (Example 2: 2.734 m, not 2 m)."}],
remember:["EI d²y/dx² = M. Integrate once for the slope, twice for the sag.", "Cantilever: WL³/(3EI) and wL⁴/(8EI). Slopes WL²/(2EI) and wL³/(6EI).", "Two supports: WL³/(48EI) and 5wL⁴/(384EI). Slopes WL²/(16EI) and wL³/(24EI).", "If the load is off the middle, the largest sag is still near the middle, at √((L² − a²)/3) from the far end.", "Moment areas: the area of M/(EI) is the change of slope. Area times distance is the distance from the tangent.", "Conjugate beam: a wall becomes a free end, a free end a wall.", "Prop at the tip under an even load: 3wL/8. Moment at the wall: wL²/8.", "IS 456: span/250 in the end, span/350 or 20 mm after the walls are built."],
formulas:[["Elastic curve","EI d²y/dx² = M"],["SS central load","δ = WL³/48EI"],["SS UDL","δ = 5wL⁴/384EI"],["Cantilever end load","δ = WL³/3EI, θ = WL²/2EI"],["Cantilever UDL","δ = wL⁴/8EI, θ = wL³/6EI"],["Propped cantilever","R = 3wL/8"]],
sources:["PW; Strength of Materials; Deflection of Beams 01–04 (class notes); DPP 01 'Deflection of Beams' Q1 (OCR of the typed sheet; other questions on that sheet are figure-dependent and were not used)","IS 456:2000 cl. 23.2 and 23.2.1 (page image, p. 37)","Derivations above; numbers in qa/act5c_checks.py"]
});
