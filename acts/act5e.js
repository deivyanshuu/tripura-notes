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
theory:`<h4>Direct load plus bending</h4>
<div class="eq">σ = P/A ± M/Z = (P/A)(1 ± 6e/b) <span>rectangle, e along the side b</span></div>
<ul class="plain"><li>An eccentric load P at e is the same as a central P plus a moment M = Pe.</li>
<li>Biaxial eccentricity: σ = P/A ± M<sub>x</sub>/Z<sub>x</sub> ± M<sub>y</sub>/Z<sub>y</sub>; the four corners give the extremes.</li>
<li>For a compressive P, the minimum stress is zero when M/Z = P/A, i.e. e = Z/A = k²/y<sub>max</sub>.</li></ul>
<h4>The kern (core) of a section</h4>
<div class="tbl"><table><thead><tr><th>Section</th><th>Kern</th></tr></thead><tbody>
<tr><td>Rectangle b × d</td><td class="f">rhombus with diagonals b/3 and d/3 (e ≤ b/6 each way: the middle third)</td></tr>
<tr><td>Solid circle d</td><td class="f">circle of diameter d/4 (e ≤ d/8)</td></tr>
<tr><td>Hollow circle D, d</td><td class="f">circle of radius (D² + d²)/(8D)</td></tr></tbody></table></div>
<p>Uses: retaining walls and gravity dams (resultant within the middle third, Acts 7 and 11), masonry piers, footings under moment (no uplift at the heel), chimneys under wind.</p>
<h4>Bending with torsion (shafts)</h4>
<p>A shaft with moment M and torque T has σ = 32M/πd³ and τ = 16T/πd³ at its surface. Combining them (5.6, 5.7):</p>
<div class="eq">M<sub>e</sub> = ½[M + √(M² + T²)] <span>(max principal stress)</span><br>T<sub>e</sub> = √(M² + T²) <span>(max shear stress)</span><br>√(M² + 0.75T²) <span>(von Mises, as an equivalent moment)</span></div>
<p class="trap"><b>Exam traps.</b> For a rectangle the kern is a rhombus, not a rectangle: its diagonals are b/3 and d/3. "Middle third" applies to one axis at a time. For a circle it is d/4 in diameter (middle quarter), not d/3. Z for the eccentricity direction must use the dimension in that direction.</p>`,
deriv:[
{t:"Middle third for a rectangle",open:true,
 steps:["Compressive P at eccentricity e along the side b of a b × d section.","Extreme stresses: σ = P/(bd) ± Pe/(db²/6) = (P/A)(1 ± 6e/b).","No tension at the far face: 1 − 6e/b ≥ 0."],res:"e ≤ b/6: the load must lie in the middle third",check:"6e/b dimensionless."},
{t:"Kern of a solid circle",
 steps:["A = πd²/4, Z = πd³/32, so Z/A = d/8.","No tension: Pe/Z ≤ P/A ⇒ e ≤ Z/A = d/8."],res:"kern diameter = d/4"},
{t:"Equivalent bending and twisting moments",
 steps:["Surface stresses: σ = 32M/πd³, τ = 16T/πd³.","σ₁ = σ/2 + √(σ²/4 + τ²) = (16/πd³)[M + √(M² + T²)] = 32M<sub>e</sub>/πd³ with M<sub>e</sub> = ½[M + √(M² + T²)].","τ<sub>max</sub> = √(σ²/4 + τ²) = (16/πd³)√(M² + T²) = 16T<sub>e</sub>/πd³."],res:"Me = ½[M + √(M² + T²)]<br>Te = √(M² + T²)"}],
sim:{name:"kern",title:"move the load off-centre",cap:"A rectangular pier with a compressive load. Slide the eccentricity: the stress diagram across the section tilts, and once e passes b/6 the far face goes into tension (red)."},
solved:[
{t:"Load off both axes (PW practice sheet)",level:"pre",given:"Rectangular section 300 × 400 mm; P = 100 kN at e<sub>x</sub> = 20 mm and e<sub>y</sub> = 50 mm.",req:"Stress at the four corners.",assume:"Elastic; compression positive; e<sub>x</sub> along the 300 mm side, e<sub>y</sub> along the 400 mm side.",eq:"σ = (P/A)(1 ± 6e<sub>x</sub>/b ± 6e<sub>y</sub>/d)",
 rows:[["P/A","100 000/120 000","0.833 MPa"],["6e<sub>x</sub>/b, 6e<sub>y</sub>/d","120/300, 300/400","0.40, 0.75"],["Corner (+, +)","0.833 × 2.15","1.79 MPa (C)"],["Corner (−, +)","0.833 × 1.35","1.13 MPa (C)"],["Corner (+, −)","0.833 × 0.65","0.54 MPa (C)"],["Corner (−, −)","0.833 × (−0.15)","0.12 MPa (T)"]],
 answer:"1.79, 1.13 and 0.54 MPa compression, and 0.12 MPa tension at one corner (PW key).",meaning:"e<sub>y</sub> = 50 mm is within d/6 = 66.7 mm and e<sub>x</sub> = 20 mm within b/6 = 50 mm, yet one corner is in tension: the kern is a rhombus, so the two eccentricities together take the load outside it.",mistakes:"Checking each eccentricity against its own middle third and concluding there is no tension."},
{t:"A hollow square column (PW practice sheet)",level:"pre",given:"Column 75 × 75 mm with a central circular hole of 37.5 mm; load at e = 10 mm about x–x; maximum compressive stress 80 MPa.",req:"Safe load.",assume:"Elastic; the hole is concentric.",eq:"σ<sub>max</sub> = P/A + Pe/Z",rows:[["A","75² − π × 37.5²/4","4520.5 mm²"],["I","75⁴/12 − π × 37.5⁴/64","2.540 × 10⁶ mm⁴"],["Z","2.540 × 10⁶/37.5","67 724 mm³"],["P","80/(1/4520.5 + 10/67 724)","217 kN"]],answer:"About 217 kN (PW key A).",meaning:"A 10 mm eccentricity costs 40 % of the capacity: concentric, P = 80 × 4520.5 = 362 kN.",mistakes:"Forgetting to subtract the hole from both A and I."},
{t:"The temple gate pier",level:"basic",given:"Masonry pier 600 × 600 mm; P = 200 kN from the gate and arch, at e = 80 mm from the centre along one side.",req:"Extreme stresses; is there tension? What if e = 120 mm?",assume:"Elastic, uniform section; self-weight included in P.",eq:"σ = (P/A)(1 ± 6e/b)",rows:[["P/A","200 000/360 000","0.556 MPa"],["6e/b","480/600","0.80"],["σ<sub>max</sub>, σ<sub>min</sub>","0.556 × 1.8, 0.556 × 0.2","1.00, 0.11 MPa (C)"],["Kern limit","b/6","100 mm"],["e = 120 mm: σ<sub>min</sub>","0.556 × (1 − 1.2)","−0.11 MPa (T)"]],answer:"1.0 and 0.11 MPa, both compression; at e = 120 mm the far face would be in tension.",meaning:"The gate's hinge side should not overhang: keep the resultant within 100 mm of the centre.",mistakes:"Using Z = b²d/6 with the wrong dimension squared."},
{t:"Shaft in bending and torsion (PW practice sheet)",level:"main",given:"Shaft material f<sub>y</sub> = 550 MPa; M = 700 kN·mm, T = 400 kN·mm; FoS 1.5; Tresca.",req:"Diameter.",assume:"Solid circular shaft.",eq:"16T<sub>e</sub>/πd³ = f<sub>y</sub>/(2 × FoS)",rows:[["T<sub>e</sub>","√(0.7² + 0.4²) kN·m","0.806 kN·m"],["Allowable τ","550/(2 × 1.5)","183.3 MPa"],["d","(16 × 0.806 × 10⁶/(π × 183.3))^(1/3)","28.2 mm"]],answer:"28.2 mm (PW key B).",meaning:"The equivalent torque packs bending and twisting into one number for the shaft-sizing formula of 5.8.",mistakes:"Adding M and T directly."}],
apply:`<div class="apply">
<p><span class="tag rec">Good practice</span>Masonry piers, chimneys and gravity structures are proportioned so the resultant stays within the kern under every load case (self-weight alone, and with wind or earth pressure). The same check reappears for retaining walls (Act 7) and gravity dams (Act 11), where the codes require no tension at the heel.</p>
<p><span class="tag rec">Good practice</span>Footings under moment: keep the resultant within the middle third so the whole base stays in contact; otherwise the base partly lifts and the bearing pressure under the toe rises sharply (Act 8).</p>
<p><span class="tag acad">Academic simplification</span>σ = P/A ± M/Z assumes linear elastic material and small deflection. Slender members also gain extra moment P·δ from their own deflection (5.11, IS 456 cl. 39.7).</p>
<p><span class="tag illus">Illustrative</span>The temple pier numbers are a story example.</p></div>`,
code:[],
codeNote:`No single clause states σ = P/A ± M/Z: it is mechanics. Codes apply it through their own provisions: the no-tension and middle-third rules for retaining walls and dams (Acts 7 and 11) and the minimum eccentricity of columns, IS 456 cl. 25.4, quoted in 5.11.`,
stops:`A chimney is not brave; it is stiff and heavy. But the analogy of a "safe heart" is exact: the kern is a precise region, and outside it tension is certain, not likely. It is also an elastic idea: once a masonry joint cracks, the section that remains changes and the stresses redistribute.`,
practice:[
{level:"basic",q:"For no tension in a rectangular section, a compressive load must lie within:",o:["The middle half","The middle third","The middle quarter","The middle sixth"],a:1,w:"e ≤ b/6 on either side: a band b/3 wide."},
{level:"basic",q:"The kern of a solid circular section of diameter d is a circle of diameter:",o:["d/2","d/3","d/4","d/8"],a:2,w:"e ≤ Z/A = d/8, so the kern's diameter is d/4."},
{level:"pre",q:"For a hollow circular column, outer 400 mm and inner 240 mm, the diameter of the kern is:",o:["60 mm","100 mm","136 mm","68 mm"],a:2,w:"Radius (D² + d²)/(8D) = 217 600/3200 = 68 mm; diameter 136 mm.",src:"PW DPP, Torsion, Combined Stresses & Columns Q30 (key C)"},
{level:"pre",q:"For a 200 × 300 mm rectangle, the diagonal lengths of the kern are:",o:["33.3 and 50 mm","66.6 and 100 mm","33.3 and 100 mm","66.6 and 50 mm"],a:1,w:"b/3 and d/3.",src:"PW DPP, Torsion, Combined Stresses & Columns Q31 (key B)"},
{level:"pre",q:"A 50 mm shaft carries M = 3.5 kN·m; f<sub>y</sub> = 400 MPa. By the maximum shear stress theory (no factor of safety), the torque it can also carry is about:",o:["2.12 kN·m","3.44 kN·m","4.91 kN·m","6.13 kN·m"],a:1,w:"(16/πd³)√(M² + T²) = 200 MPa ⇒ √(M² + T²) = 4.909 kN·m ⇒ T = 3.44 kN·m.",src:"PW DPP, Torsion & Combined Stresses Q17 (key 3.44)"},
{level:"pre",q:"A shaft carries M = 6 kN·m and T = 8 kN·m. Which are correct? 1. M<sub>e</sub> = 8 kN·m. 2. T<sub>e</sub> = 8 kN·m. 3. M<sub>e</sub> = 10 kN·m. 4. T<sub>e</sub> = 10 kN·m.",o:["1 and 4","2 and 3","1 and 2","3 and 4"],a:0,w:"M<sub>e</sub> = ½(6 + 10) = 8; T<sub>e</sub> = 10.",src:"PW DPP, Torsion & Combined Stresses Q19 (key A, D)"},
{level:"main",ar:true,q:"Assertion (A): A load within the middle third of each axis separately can still cause tension at a corner. Reason (R): The kern of a rectangle is a rhombus, not a rectangle.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"No tension needs 6e<sub>x</sub>/b + 6e<sub>y</sub>/d ≤ 1, a rhombus; Example 1 shows a corner in tension with each e inside its own third."}],
remember:["σ = P/A ± M/Z; eccentric P = central P + moment Pe.","Rectangle: no tension for e ≤ b/6 (middle third); kern = rhombus b/3 × d/3; biaxial: 6 e_x/b + 6 e_y/d ≤ 1.","Circle: kern diameter d/4; hollow circle kern radius (D² + d²)/8D.","M_e = ½[M + √(M² + T²)]; T_e = √(M² + T²); von Mises √(M² + 0.75T²)."],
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
["d","Bhagavan, the beam isn't broken. It hasn't even cracked. But the wall standing on it has."],
["v","The beam is strong enough. It is not stiff enough. It sagged, perhaps three or four centimetres, and the wall standing on it was built to stay straight. A wall cannot bend; it cracks."],
["d","So a beam can pass every strength check and still hurt what it carries."],
["v","Strength decides whether it breaks. Stiffness decides whether it is fit to live under. Today we find the shape a beam bends into, and how far it moves."]],
feeling:`<p>A strong friend who wobbles is still a poor support. A beam's sag is not a failure of strength but of stiffness, and stiffness is what the people under it feel: cracked partitions, doors that jam, floors that bounce, water that ponds on a roof.</p>
<p>The bent shape of a beam is its <em>elastic curve</em>. Its curvature at every point is the bending moment there divided by EI, so a beam bends most where the moment is largest, and a stiffer section (larger EI) bends less everywhere.</p>`,
voice:{who:"The partition wall speaks",text:`<p>I was built straight and stiff, to stand on a beam that would not move. The beam above me sagged a little every year. It never broke, and it never told me. I cannot bend, so I cracked, in a curve that is the shape of its sag.</p>`},
theory:`<h4>The elastic curve</h4>
<div class="eq">EI d²y/dx² = M(x)<br>slope θ = dy/dx<br>EI d³y/dx³ = V, EI d⁴y/dx⁴ = −w</div>
<p>Sign convention as in 5.3 (sagging M positive, y upward); deflections downward come out negative. Small slopes are assumed (dy/dx)² ≪ 1.</p>
<h4>Methods</h4>
<ul class="plain"><li><b>Double integration:</b> integrate M/EI twice; two constants from the boundary conditions (y = 0 at supports; θ = 0 at a fixed end or at a point of symmetry).</li>
<li><b>Macaulay's method:</b> one moment expression for the whole beam with bracket terms ⟨x − a⟩ that are zero when negative; still only two constants.</li>
<li><b>Moment-area theorems:</b> (1) the change in slope between two points = area of the M/EI diagram between them; (2) the tangential deviation of B from the tangent at A = first moment of that M/EI area about B.</li>
<li><b>Conjugate beam:</b> load a fictitious beam with M/EI; its shear is the real slope and its moment the real deflection. Supports change: fixed ↔ free, simple stays simple, internal hinge ↔ internal support.</li>
<li><b>Superposition:</b> deflections from separate loads add (linear elastic, small deflections).</li></ul>
<h4>Standard results</h4>
<div class="tbl"><table><thead><tr><th>Beam and load</th><th>Max deflection</th><th>End slope</th></tr></thead><tbody>
<tr><td>Cantilever, end load W</td><td class="f">WL³/3EI</td><td class="f">WL²/2EI</td></tr>
<tr><td>Cantilever, UDL w</td><td class="f">wL⁴/8EI</td><td class="f">wL³/6EI</td></tr>
<tr><td>Cantilever, end moment M</td><td class="f">ML²/2EI</td><td class="f">ML/EI</td></tr>
<tr><td>SS, central load W</td><td class="f">WL³/48EI</td><td class="f">WL²/16EI</td></tr>
<tr><td>SS, UDL w</td><td class="f">5wL⁴/384EI</td><td class="f">wL³/24EI</td></tr>
<tr><td>SS, load W at a from A, b from B (a ≤ b)</td><td class="f">Wa(L² − a²)<sup>3/2</sup>/(9√3 EIL) at √((L² − a²)/3) from B</td><td class="f">under the load: Wa²b²/3EIL</td></tr>
<tr><td>Fixed–fixed, UDL</td><td class="f">wL⁴/384EI</td><td class="f">0</td></tr>
<tr><td>Propped cantilever, UDL</td><td class="f">wL⁴/185EI (prop reaction 3wL/8)</td><td>—</td></tr></tbody></table></div>
<p>Depth matters most: I ∝ d³, so doubling the depth cuts deflection to one-eighth (5.4).</p>
<p class="trap"><b>Exam traps.</b> For a load off-centre the maximum deflection is not under the load; it is nearer mid-span. On a conjugate beam, a real fixed end becomes free. Use consistent units: kN with m and kN·m² for EI, or N with mm and N·mm².</p>`,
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
{t:"Central load (PW practice sheet)",level:"basic",given:"SS beam 6 m; central point load 50 kN; E = 2.1 × 10⁵ N/mm²; I = 78 × 10⁶ mm⁴.",req:"Central deflection.",assume:"Elastic; self-weight neglected.",eq:"δ = WL³/48EI",rows:[["δ","50 000 × 6000³/(48 × 2.1 × 10⁵ × 78 × 10⁶)","13.74 mm"]],answer:"13.74 mm (PW key B).",meaning:"span/437: within span/250, close to span/350.",mistakes:"Using L in m with E in N/mm²."},
{t:"An off-centre load by Macaulay",level:"main",given:"SS beam AB, L = 6 m, W = 40 kN at 2 m from A; EI = 20 000 kN·m².",req:"Deflection under the load; maximum deflection and where.",assume:"Elastic; Macaulay brackets.",eq:"EI y″ = R<sub>A</sub>x − W⟨x − 2⟩",
 rows:[["R<sub>A</sub>","40 × 4/6","26.67 kN"],["EI y","R<sub>A</sub>x³/6 − W⟨x − 2⟩³/6 + C₁x","—"],["C₁ from y(6) = 0","−(26.67 × 216/6 − 40 × 64/6)/6","−88.89 kN·m²"],["Under the load (x = 2)","Wa²b²/(3EIL) = 40 × 4 × 16/(3 × 20 000 × 6)","7.11 mm"],["Max deflection","Wa(L² − a²)<sup>3/2</sup>/(9√3 EIL), a = 2 m","7.74 mm"],["Where","√((36 − 4)/3) = 3.266 m from B","2.734 m from A"]],
 answer:"7.11 mm under the load; maximum 7.74 mm at 2.734 m from A.",meaning:"Though the load is at 2 m, the beam sags most only 0.27 m from mid-span: the maximum stays near the middle.",mistakes:"Assuming the maximum is under the load; dropping the bracket term for x < a."},
{t:"The chhajja over the kitchen door",level:"basic",given:"Cantilever 2 m, UDL 10 kN/m, EI = 20 000 kN·m².",req:"Tip deflection and slope.",assume:"Fixed at the wall.",eq:"δ = wL⁴/8EI<br>θ = wL³/6EI",rows:[["δ","10 × 2⁴/(8 × 20 000)","1.0 mm"],["θ","10 × 2³/(6 × 20 000)","6.67 × 10⁻⁴ rad"]],answer:"1.0 mm; 0.00067 rad.",meaning:"Cantilevers are judged against span/250 too (here 8 mm): this one is very stiff.",mistakes:"Using L³ in the deflection."},
{t:"Propping the sagging beam",level:"pre",given:"The panchayat beam is fixed at one wall and simply supported (propped) at the other; L = 6 m; w = 20 kN/m.",req:"Prop reaction and fixed-end moment.",assume:"Propped cantilever, rigid prop.",eq:"R = 3wL/8",rows:[["Prop reaction","3 × 20 × 6/8","45 kN"],["Fixed-end reaction","20 × 6 − 45 = 120 − 45","75 kN"],["Fixed-end moment","wL²/8 = 20 × 6²/8","90 kN·m"]],answer:"45 kN at the prop; 75 kN and 90 kN·m at the fixed end.",meaning:"This is the first statically indeterminate beam: compatibility (no deflection at the prop) gives the missing equation. Act 6 generalises it.",mistakes:"Taking the prop reaction as wL/2."},
{t:"Is the kitchen beam stiff enough?",level:"pre",given:"Kitchen beam (5.4): SS, L = 6 m, w = 20 kN/m, 230 × 450 mm, E = 25 000 N/mm², uncracked.",req:"Deflection; IS 456 cl. 23.2 limits; cl. 23.2.1 basic span/depth.",assume:"Short-term, uncracked gross section (Act 8 adds cracking and creep).",eq:"δ = 5wL⁴/384EI",rows:[["δ","5 × 20 × 6000⁴/(384 × 25 000 × 1.747 × 10⁹)","7.7 mm"],["span/250","6000/250","24 mm"],["span/350","6000/350","17.1 mm"],["Basic span/d (SS)","20 ⇒ d ≥ 6000/20","300 mm"]],answer:"7.7 mm, well inside both limits; d ≈ 410 mm exceeds the basic 300 mm.",meaning:"The real long-term deflection with cracking and creep is two to three times larger (Act 8), which is why the code's span/depth ratios include modification factors.",mistakes:"Comparing an uncracked short-term deflection with the final-deflection limit and stopping there."}],
apply:`<div class="apply">
<p><span class="tag rec">Code permits / recommends</span>IS 456:2000 cl. 23.2: final deflection "should not normally exceed span/250"; after partitions and finishes, "span/350 or 20 mm whichever is less" (quoted in 5.4). cl. 23.2.1: deflection limits "may generally be assumed to be satisfied" if span/effective depth does not exceed 7 (cantilever), 20 (simply supported) or 26 (continuous) for spans up to 10 m, modified for longer spans and for steel area and stress.</p>
<p><span class="tag rec">Good practice</span>The panchayat partition cracked because a brittle wall was built under a flexible beam: either stiffen the beam (depth), or leave a soft joint between beam and wall.</p>
<p><span class="tag acad">Academic simplification</span>EIy″ = M assumes small slopes, linear elasticity and negligible shear deformation. Deep beams and cracked concrete need more (Acts 6 and 8).</p></div>`,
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
remember:["EI y″ = M; slope = ∫M/EI; deflection = ∫∫M/EI.","Cantilever: WL³/3EI, wL⁴/8EI; slopes WL²/2EI, wL³/6EI.","SS: WL³/48EI, 5wL⁴/384EI; slopes WL²/16EI, wL³/24EI.","Off-centre load: max deflection near mid-span, at √((L² − a²)/3) from the far end.","Moment-area: Δθ = area of M/EI; deviation = first moment of that area.","Conjugate beam: fixed ↔ free; hinge stays hinge.","Propped cantilever (UDL): prop 3wL/8; fixed-end moment wL²/8.","IS 456: span/250; span/350 or 20 mm; basic L/d 7, 20, 26."],
formulas:[["Elastic curve","EI d²y/dx² = M"],["SS central load","δ = WL³/48EI"],["SS UDL","δ = 5wL⁴/384EI"],["Cantilever end load","δ = WL³/3EI, θ = WL²/2EI"],["Cantilever UDL","δ = wL⁴/8EI, θ = wL³/6EI"],["Propped cantilever","R = 3wL/8"]],
sources:["PW; Strength of Materials; Deflection of Beams 01–04 (class notes); DPP 01 'Deflection of Beams' Q1 (OCR of the typed sheet; other questions on that sheet are figure-dependent and were not used)","IS 456:2000 cl. 23.2 and 23.2.1 (page image, p. 37)","Derivations above; numbers in qa/act5c_checks.py"]
});
