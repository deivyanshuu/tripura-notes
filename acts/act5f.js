/* Act 5: chapters 5.11–5.12. Numbers: _build/curriculum/qa/act5c_checks.py; QA: _build/curriculum/qa/act5.md */
NAGAR.q(5,{
t:"Why does a strong column suddenly bow and give way?",short:"Columns",
sub:"Short and long columns; Euler buckling; effective length and end conditions; slenderness ratio; Rankine–Gordon; eccentric and initially bent columns; IS 456 column rules",
builds:`<a href="#act1-q8">1.8 Radius of gyration</a>, <a href="#act5-q10">5.10 Elastic curve</a>`,leads:`8.5 RCC columns and slenderness, 9.4 Steel compression members (IS 800 buckling curves)`,
walk:{place:"The bus shelter",sk:"column",why:["poor engineering","corruption"],sees:"One thin steel column of the bus shelter has bowed outward at mid-height; the roof sits crooked. The column is not crushed anywhere: it simply bent sideways. It is far more slender than the drawing's section."},
talk:[
["n","The bus shelter. Deivyanshuu sets a long, thin bamboo prop under the crooked roof to hold it while they work. Bhagavān Viśvakarmā leans gently on the prop's top; it suddenly bows sideways and springs out."],
["d","Bhaiya, you barely pushed! That bamboo could carry a sack of rice end-on."],
["v","End-on and short, yes. Long and thin, it doesn't crush: it bows. Below one particular load it stays straight; at that load, the slightest nudge sends it sideways, and it gives up all at once."],
["d","So the shelter column wasn't too weak. It was too thin for its length."],
["v","Strength is not the question for a slender member. Stiffness and length are. Let us find the load at which straightness stops being stable."]],
feeling:`<p>A short, stocky column fails honestly: it is crushed when the stress reaches what the material can take. A long, slender one fails by losing its nerve: below a critical load it stands straight and steady; at that load, straight and slightly bent are equally possible, and the slightest imperfection decides. Then it bows, and the bow grows on its own.</p>
<p>That critical load depends on stiffness (EI) and on length squared, not on the material's strength. Halve the effective length and the column carries four times as much.</p>`,
voice:{who:"The bowed column speaks",text:`<p>I was never crushed. I was strong enough everywhere. But I was too long for my thinness. I held straight up to a certain load, and then, at a breath of wind, I could no longer choose to be straight. I gave up all at once. Brace me at my middle and I will hold four times as much.</p>`},
theory:`<p>This part is for looking things up. The lesson above shows where each formula comes from, and the derivations follow below.</p>
<h4>Short and long columns</h4>
<p>A short column is crushed, at P<sub>c</sub> = σ<sub>c</sub>A. A long one bends out much earlier. The slenderness ratio λ = L<sub>e</sub>/k tells you which. The radius of gyration k is √(I/A), with the smaller I. A column always bends out in its weaker direction, unless something holds it there.</p>
<h4>Euler's load</h4>
<div class="eq">P<sub>E</sub> = π²EI<sub>min</sub>/L<sub>e</sub>²<br>σ<sub>E</sub> = π²E/λ²</div>
<div class="tbl"><table><thead><tr><th>End conditions</th><th>L<sub>e</sub> in theory</th><th>L<sub>e</sub> in IS 456, Table 28</th></tr></thead><tbody>
<tr><td>Both ends hinged</td><td class="f">L</td><td class="f">1.00 L</td></tr>
<tr><td>Both ends fixed</td><td class="f">0.5 L</td><td class="f">0.65 L</td></tr>
<tr><td>One fixed, one hinged</td><td class="f">L/√2 ≈ 0.707 L</td><td class="f">0.80 L</td></tr>
<tr><td>One fixed, other free</td><td class="f">2 L</td><td class="f">2.00 L</td></tr>
<tr><td>Neither end can turn, but the top can move sideways</td><td class="f">L</td><td class="f">1.20 L</td></tr></tbody></table></div>
<p>The code's values are larger than the theory's, because no real end is held perfectly. [[euler]] shows the shapes.</p>
<p>Euler's formula is only true as long as the steel stays elastic. For mild steel that's above λ = 89. Below that it promises more than the column can carry ([[slender]]).</p>
<h4>Rankine's formula, for all lengths</h4>
<div class="eq">1/P<sub>R</sub> = 1/P<sub>c</sub> + 1/P<sub>E</sub><br>P<sub>R</sub> = σ<sub>c</sub>A/[1 + αλ²]<br>α = σ<sub>c</sub>/(π²E)</div>
<p>For a short column it gives the crushing load, for a very long one nearly Euler's load. In practice α comes from tests: about 1/7500 for mild steel, 1/1600 for cast iron and 1/750 for timber.</p>
<h4>Real columns</h4>
<p>No column is perfectly straight, and no load is exactly in the middle. So a real column bends a little from the start, and the load makes this larger. The curves of IS 800 (Act 9) take care of it for steel, and the extra moments of IS 456 for concrete (chapter 8.5).</p>
<p class="trap"><b>Where people slip in the exam.</b> Always take the smaller I. Stronger steel doesn't raise Euler's load, because only E counts. For a round column the load goes with the fourth power of the diameter: 20 % less thickness costs 59 % of the load. And look whether the question wants the effective length of theory or of the code.</p>`,
deriv:[
{t:"Euler load for a pin-ended column",open:true,
 steps:["A straight pin-ended column of length L under P is given a small lateral deflection y(x). The bending moment is M = −Py.","EI y″ = −Py ⇒ y″ + (P/EI)y = 0. Let k² = P/EI.","General solution y = A sin kx + B cos kx. y(0) = 0 ⇒ B = 0.","y(L) = 0 ⇒ A sin kL = 0. For a bent shape (A ≠ 0), kL = nπ.","The smallest non-zero load: n = 1, k = π/L."],res:"P_E = π²EI/L²",check:"N/mm² × mm⁴/mm² = N."},
{t:"Other end conditions",
 steps:["The buckled shape of each case contains a pin-ended half-sine wave of some length L<sub>e</sub>.","Fixed–free: the column is half of a pin-ended wave ⇒ L<sub>e</sub> = 2L.","Fixed–fixed: the middle half between inflection points is a pin-ended wave ⇒ L<sub>e</sub> = L/2.","Fixed–hinged: solving tan kL = kL gives kL = 4.493 ⇒ L<sub>e</sub> = π/4.493 × L = 0.699L ≈ L/√2."],res:"P = π²EI/L_e², with L_e = 2L, L/2, 0.7L, L"},
{t:"Rankine–Gordon",
 steps:["Require P<sub>R</sub> → P<sub>c</sub> for short columns and → P<sub>E</sub> for long ones. The combination 1/P<sub>R</sub> = 1/P<sub>c</sub> + 1/P<sub>E</sub> does both.","Substitute P<sub>c</sub> = σ<sub>c</sub>A and P<sub>E</sub> = π²EAk²/L<sub>e</sub>²."],res:"P_R = σ_c A / [1 + (σ_c/π²E)(L_e/k)²]"}],
sim:{name:"euler",title:"lengthen the column",cap:"Safe load per unit area against slenderness: Euler's curve (dashed), the crushing limit (flat) and Rankine's smooth blend. Move the slenderness and watch which governs."},
solved:[
{t:"A column that's fixed at both ends",level:"basic",given:"4 m long, both ends fixed, E = 200 000 N/mm². I is 720 cm⁴ in one direction and 80 cm⁴ in the other.",req:"Euler's load.",assume:"L<sub>e</sub> = 0.5L from theory.",eq:"P<sub>E</sub> = π²EI<sub>min</sub>/L<sub>e</sub>²",
rows:[["<b>Effective length</b>","0.5 × 4000","2000 mm"],["<b>Smaller I</b> in mm⁴","80 × 10⁴","800 000 mm⁴"],["<b>Load</b>","π² × 200 000 × 800 000/2000²","394 800 N"]],
answer:"395 kN.",meaning:"With the larger I you'd get nine times as much. But the column bends out where it's weak.",mistakes:"People take the larger I because it stands first in the table. The weaker direction always wins."},
{t:"A thin strut, by Euler and by Rankine",level:"main",given:"A round bar of 50 mm, 1.5 m long, fixed at the bottom and free at the top. E = 120 000 N/mm², σ<sub>c</sub> = 560 N/mm², α = 1/1600, factor of safety 3.",req:"The safe load by both formulas.",assume:"L<sub>e</sub> = 2L. For a round bar k = d/4.",eq:"P<sub>E</sub> = π²EI/L<sub>e</sub>²<br>P<sub>R</sub> = σ<sub>c</sub>A/[1 + αλ²]",
rows:[["<b>Slenderness ratio</b>","2 × 1500/(50/4)","240"],["<b>Second moment and area</b>","π × 50⁴/64; π × 50²/4","306 800 mm⁴; 1963 mm²"],["<b>Euler</b>","π² × 120 000 × 306 800/3000²","40.4 kN"],["<b>Euler with safety</b>","40.4/3","13.5 kN"],["<b>Rankine</b>","560 × 1963/(1 + 240²/1600)","29.7 kN"],["<b>Rankine with safety</b>","29.7/3","9.9 kN"]],
answer:"9.9 kN by Rankine, 13.5 kN by Euler.",meaning:"The strut is very slender, but Rankine is still a quarter lower. Its α comes from tests with real bars that weren't quite straight.",mistakes:"People take L<sub>e</sub> = L or L/2. A strut that's free at the top bends like half of a column twice as long, so L<sub>e</sub> = 3000 mm."},
{t:"Which column is the strongest?",level:"pre",given:"Four columns of the same length and material, all b wide. Depth 0.6b with both ends fixed. Depth 0.8b, one end fixed and one hinged. Depth b, both ends hinged. Depth 2.6b, one end fixed and one free.",req:"The one with the highest load.",assume:"L<sub>e</sub> from theory: 0.5L, 0.707L, L, 2L.",eq:"P = π²EI<sub>min</sub>/L<sub>e</sub>²",
rows:[["<b>First column</b>","0.6³/0.5²","0.864"],["<b>Second column</b>","0.8³/0.707²","1.024"],["<b>Third column</b>","1/1²","1.000"],["<b>Fourth column.</b> Its weak direction is the width b","2.6/2²","0.650"]],
answer:"The second one, just ahead of the third.",meaning:"Held ends can replace material: the second column is thinner than the third and still carries more.",mistakes:"People take 2.6³ for the last column. It's 2.6b deep, but it bends out over its width b, so I is 2.6b × b³/12."},
{t:"A column of the community kitchen, by IS 456",level:"pre",given:"Concrete, 300 × 300 mm, 3 m free length, both ends held by beams and footing.",req:"Is it short? How far off the middle does the load count? How long may it be at most?",assume:"L<sub>e</sub> = 0.65L from Table 28.",eq:"L<sub>e</sub>/D < 12 means short<br>e<sub>min</sub> = L/500 + D/30",
rows:[["<b>Effective length</b>","0.65 × 3000","1950 mm"],["<b>Short or slender?</b>","1950/300","6.5, less than 12: short"],["<b>Offset</b> from the formula","3000/500 + 300/30","16 mm"],["<b>Offset that counts,</b> at least 20 mm","max(16, 20)","20 mm"],["<b>Largest free length</b>","60 × 300","18 000 mm"]],
answer:"A short column. The load counts 20 mm off the middle.",meaning:"Even a short column is designed for a little bending, because no load is exactly in the middle.",mistakes:"People use 0.5L from theory. In a design by the code it's 0.65L."}],
apply:`<div class="apply">
<p><span class="tag mand">Code requires</span>IS 456, cl. 25.4: design every column for a load that's L/500 + D/30 off the middle, but at least 20 mm.</p>
<p><span class="tag mand">Code requires</span>A column may be at most 60 times as long as it is thick (cl. 25.3.1). It's short if l<sub>ex</sub>/D and l<sub>ey</sub>/b are both less than 12 (cl. 25.1.2). l<sub>ex</sub> and l<sub>ey</sub> are its effective lengths in the two directions.</p>
<p><span class="tag rec">Code permits / recommends</span>Table 28 in Annex E gives the effective lengths of the code, if you don't calculate them more exactly.</p>
<p><span class="tag rec">Good practice</span>Hold the other columns of the shelter at half their height, or replace them by tubes. Check the props on a building site for buckling too. That's how most of them fail.</p>
<p><span class="tag acad">Academic simplification</span>Euler's column is perfectly straight, with the load exactly in the middle. Real steel columns are designed with the curves of IS 800, which come from real ones (Act 9).</p></div>`,
code:[{cite:"IS 456:2000, cl. 25.4 Minimum eccentricity (read from the page image, p. 42)",kind:"mandatory",text:`<p>"All columns shall be designed for minimum eccentricity, equal to the unsupported length of column/500 plus lateral dimensions/30, subject to a minimum of 20 mm. Where bi-axial bending is considered, it is sufficient to ensure that eccentricity exceeds the minimum about one axis at a time."</p>`},
{cite:"IS 456:2000, cl. 25.3.1 Slenderness limits (page image, p. 42)",kind:"mandatory",text:`<p>"The unsupported length between end restraints shall not exceed 60 times the least lateral dimension of a column."</p>`},
{cite:"IS 456:2000, Annex E, Table 28 Effective length of compression members (page image, p. 94)",kind:"advisory",text:`<p>Theoretical / recommended effective length: held in position and restrained in rotation at both ends 0.50 l / 0.65 l; held in position at both ends, restrained in rotation at one end 0.70 l / 0.80 l; held in position at both ends, not restrained in rotation 1.00 l / 1.00 l; restrained in rotation at both ends but one end not held in position 1.00 l / 1.20 l; one end held and restrained, the other free 2.00 l / 2.00 l. "NOTE — l is the unsupported length of compression member."</p>`}],
stops:`A column does not "lose its nerve": buckling is a bifurcation of equilibrium, exact and predictable for an ideal column. But real columns do give little warning near their buckling load, and that part of the feeling is true: slender failures are sudden.`,
practice:[
{level:"basic",q:"The Euler buckling load of a column is proportional to:",o:["L","1/L","1/L²","L²"],a:2,w:"P = π²EI/L<sub>e</sub>²."},
{level:"basic",q:"For a column fixed at one end and free at the other, the theoretical effective length is:",o:["0.5L","0.7L","L","2L"],a:3,w:"Half of a pin-ended wave."},
{level:"pre",q:"For a circular column with both ends hinged and a slenderness ratio of 90, the length-to-diameter ratio is:",o:["22.5","43","37.8","59.1"],a:0,w:"k = d/4 ⇒ L/d = 90/4 = 22.5.",src:"PW DPP, Columns Q13 (key A)"},
{level:"pre",q:"A slender column clamped at both ends buckles at 4000 N. One end comes free (fixed–free). The percentage change in the buckling load is:",o:["75 %","87.5 %","93.75 %","50 %"],a:2,w:"L<sub>e</sub> goes from 0.5L to 2L: load × 1/16 = 250 N; change 93.75 %.",src:"PW DPP, Columns Q16 (key 93.8)"},
{level:"pre",q:"If the diameter of a long column is reduced by 20 %, the Euler load falls by about:",o:["4 %","36 %","40 %","60 %"],a:3,w:"P ∝ d⁴: 0.8⁴ = 0.41, a 59 % reduction.",src:"PW DPP, Columns Q28 (key D)"},
{level:"pre",q:"Columns C₁ (both ends hinged) and C₂ (one hinged, one fixed) have the same material and length. The ratio of the critical load of C₁ to C₂ is:",o:["2","1/2","4","1/√2"],a:1,w:"L<sub>e</sub> = L and L/√2: ratio (L/√2)²/L² = 1/2.",src:"PW DPP, Columns Q15 (key B)"},
{level:"pre",q:"As per IS 456:2000, the minimum eccentricity for a column of unsupported length 3 m and lateral dimension 300 mm is:",o:["16 mm","20 mm","10 mm","6 mm"],a:1,w:"l/500 + D/30 = 16 mm, subject to a minimum of 20 mm.",src:"IS 456:2000 cl. 25.4"},
{level:"main",ar:true,q:"Assertion (A): Euler's formula overestimates the strength of short columns. Reason (R): Euler's formula ignores the crushing strength of the material.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"As λ → 0, π²E/λ² → ∞, far above σ<sub>c</sub>: Euler alone cannot predict crushing."}],
remember:["Short columns are crushed: P = σ_c A. Long ones bend out: P_E = π²EI/L_e², with the smaller I.", "L_e in theory: 2L with a free top, L with two hinges, 0.7L with one end fixed, 0.5L with both. IS 456 uses 2.0, 1.0, 0.8 and 0.65.", "λ = L_e/k and σ_E = π²E/λ². For mild steel Euler counts above λ = 89.", "Rankine: P_R = σ_c A/(1 + αλ²), for all lengths.", "IS 456: short if L_e/D is less than 12. Offset L/500 + D/30, at least 20 mm. At most 60 times as long as thick."],
formulas:[["Euler","P_E = π²EI_min/L_e²"],["Slenderness","λ = L_e/k_min, k = √(I/A)"],["Rankine","P_R = σ_c A/[1 + α(L_e/k)²]"],["Euler limit","λ = π√(E/σ_c)"],["IS 456 min eccentricity","l/500 + D/30 ≥ 20 mm"]],
sources:["PW; Strength of Materials; Columns 01–02 (class notes); DPP 01 'Torsion, Combined Stresses and Columns' Q13–Q16, Q28, Q29, Q35 with typed key","IS 456:2000 cl. 25.1.2, 25.3.1, 25.4, Annex E Table 28 (page images, pp. 41–42, 94)","Derivations above; numbers in qa/act5c_checks.py"]
});

NAGAR.q(5,{
t:"Why did the old water main split along its length?",short:"Thin and thick cylinders",
sub:"Thin cylinders: hoop and longitudinal stress; spheres; change in volume; thin-wall limits; thick cylinders (Lamé); compound cylinders and shrink fit",
builds:`<a href="#act5-q1">5.1 Stress, strain</a>, <a href="#act5-q6">5.6 Principal stresses</a>`,leads:`8.8 Water tanks (hoop tension), 10.6 Pipe wall for water hammer, 12.4 Distribution pipes`,
walk:{photo:"a5-burst-main",place:"Under the main road",sk:"pipeburst",why:["corruption","bad materials"],sees:"Where the road has caved in, the old cast-iron water main lies split along its length, not across it. Its wall is thinner than the specification; corrosion has eaten the rest."},
talk:[
["n","The main road has caved in over the old water main. Deivyanshuu climbs into the pit: the pipe is split in a long, straight line along its length."],
["d","Bhagavān, if pressure pushes equally in every direction, why didn't it break across? A cut across would be shorter."],
["v","The pressure pushes equally, but the pipe's wall is not asked to resist it equally. Cut the pipe along its length, and the pressure tries to open it like a book: that is the hoop. Cut it across, and the pressure only tries to push the end off."],
["d","And the hoop is working harder?"],
["v","Exactly twice as hard. So it split where it was asked the most. Let us see why it is twice, and how thick a pipe must be."]],
feeling:`<p>Blow up a long balloon until it bursts: the tear runs along its length. Inside any closed tube under pressure, the wall around the circumference (the hoop) works twice as hard as the wall along its length. A sphere shares the load equally in every direction, which is why gas holders and the ends of boilers are spherical.</p>`,
voice:{who:"The water main speaks",text:`<p>For forty years I carried the town's water at sixty metres of head. My hoop worked twice as hard as my length, every day. They thinned my wall to save iron, and the soil ate a little more of me each monsoon. When the surge came, I opened along my length, where I had always been asked the most.</p>`},
theory:`<p>This part is for looking things up. The lesson above shows where each formula comes from, and the derivations follow below.</p>
<h4>Thin walls, t at most about d/20</h4>
<div class="eq">around: σ<sub>h</sub> = pd/(2t)<br>along: σ<sub>l</sub> = pd/(4t)<br>ball: σ = pd/(4t)</div>
<ul class="plain"><li>p is the pressure, d the inner diameter and t the thickness. The stress is taken as the same through the whole wall. [[pipe]] shows the two cuts.</li>
<li>Along the pipe there's only a stress if the ends are closed.</li>
<li>Divide by the strength of the seam. The seam along the pipe belongs to σ<sub>h</sub>, the one around it to σ<sub>l</sub>.</li>
<li>Strains: around (pd/(4tE))(2 − μ), along (pd/(4tE))(1 − 2μ).</li>
<li>Change of volume: (pd/(4tE))(5 − 4μ) for a pipe and (3pd/(4tE))(1 − μ) for a ball.</li>
<li>Largest shear: within the wall pd/(8t). Across the wall it's pd/(4t), because the stress through the wall is nearly zero.</li></ul>
<h4>Thick walls, by Lamé</h4>
<div class="eq">σ<sub>r</sub> = A − B/r²<br>σ<sub>θ</sub> = A + B/r²</div>
<p>σ<sub>r</sub> acts through the wall and σ<sub>θ</sub> around it, at the radius r. You find A and B from the two edges: σ<sub>r</sub> is minus the pressure there. With pressure only inside, σ<sub>θ</sub> is largest at the inner edge: p(r₂² + r₁²)/(r₂² − r₁²), with the radii r₁ inside and r₂ outside. [[lame]] shows how it falls.</p>
<h4>One tube over another</h4>
<p>A hot outer tube is slipped over the inner one. When it cools, it presses the inner tube. The pressure must first take this away. So two tubes carry more than one thick wall of the same steel.</p>
<p class="trap"><b>Where people slip in the exam.</b> First check t/d. If it's more than 1/20, the thin formula is on the unsafe side. σ<sub>h</sub> uses the inner diameter. And an open pipe has no stress along its length.</p>`,
deriv:[
{t:"Hoop and longitudinal stress",open:true,
 steps:["Hoop: cut a length L of cylinder along a diameter. Pressure force on the half = p × (projected area dL).","It is resisted by two wall strips, each tL × σ<sub>h</sub>: 2tLσ<sub>h</sub> = pdL.","Longitudinal: cut across. Pressure on the end = p × πd²/4; resisted by the ring of wall ≈ πd t σ<sub>l</sub>.","πdtσ<sub>l</sub> = pπd²/4."],res:"σh = pd/2t<br>σl = pd/4t = σh/2",check:"N/mm² × mm/mm = N/mm²."},
{t:"Volumetric strain of a thin cylinder",
 steps:["V = (πd²/4)L ⇒ ε<sub>v</sub> = 2ε<sub>d</sub> + ε<sub>L</sub>, with ε<sub>d</sub> = ε<sub>h</sub>.","ε<sub>h</sub> = (σ<sub>h</sub> − μσ<sub>l</sub>)/E = (pd/4tE)(2 − μ); ε<sub>l</sub> = (σ<sub>l</sub> − μσ<sub>h</sub>)/E = (pd/4tE)(1 − 2μ).","Add: 2(2 − μ) + (1 − 2μ) = 5 − 4μ."],res:"δV/V = (pd/4tE)(5 − 4μ)"},
{t:"Lamé's equations",
 steps:["Ring element at radius r, thickness dr: radial equilibrium gives σ<sub>θ</sub> − σ<sub>r</sub> = r dσ<sub>r</sub>/dr.","Plane sections (ε<sub>l</sub> constant) give σ<sub>θ</sub> + σ<sub>r</sub> = constant = 2A.","Eliminate σ<sub>θ</sub>: r dσ<sub>r</sub>/dr + 2σ<sub>r</sub> = 2A ⇒ σ<sub>r</sub> = A − B/r²."],res:"σr = A − B/r²<br>σθ = A + B/r²"}],
sim:{name:"lame",title:"thicken the wall",cap:"Hoop stress through the wall by Lamé (curve) against thin-wall theory (flat line), for 20 MPa internal pressure and a 100 mm inner radius. As the wall thickens, the two part company."},
solved:[
{t:"The pressure from two strain gauges",level:"main",given:"A closed steel tank, 600 mm wide inside, wall 18 mm. The gauge around it shows 255, the one along it 60 millionths. G = 77 000 N/mm².",req:"The pressure inside.",assume:"The wall is thin.",eq:"ε<sub>h</sub>/ε<sub>l</sub> = (2 − μ)/(1 − 2μ)<br>σ<sub>l</sub> = pd/(4t)",
rows:[["<b>Ratio of the strains.</b> p, d, t and E drop out","255/60","4.25"],["<b>Poisson's ratio</b> from 2 − μ = 4.25(1 − 2μ), so 7.5μ = 2.25","2.25/7.5","μ = 0.3"],["<b>E</b> from G","2 × 77 000 × (1 + 0.3)","200 200 N/mm²"],["<b>Stress along the tank</b>","60 × 10⁻⁶ × 200 200/(1 − 2 × 0.3)","30.0 N/mm²"],["<b>Pressure</b>","4 × 18 × 30.0/600","3.6 N/mm²"]],
answer:"3.6 N/mm², that's 36 bar.",meaning:"Two small gauges on the outside tell you what happens inside.",mistakes:"People take the strain around the tank times E for the stress. The pull along the tank makes it smaller around, so you need both."},
{t:"The largest shear in a boiler",level:"pre",given:"1250 mm wide inside, wall 12 mm, pressure 1.5 N/mm².",req:"The largest shear stress.",assume:"The wall is thin, so the stress through it is nearly zero.",eq:"σ<sub>h</sub> = pd/(2t)<br>τ<sub>max</sub> = σ<sub>h</sub>/2",
rows:[["<b>Around</b>","1.5 × 1250/(2 × 12)","78.1 N/mm²"],["<b>Along</b>","78.1/2","39.1 N/mm²"],["<b>Shear within the wall</b>","(78.1 − 39.1)/2","19.5 N/mm²"],["<b>Shear across the wall</b>","(78.1 − 0)/2","39.1 N/mm²"]],
answer:"39.1 N/mm².",meaning:"There are three principal stresses: 78.1, 39.1 and nearly zero. The largest shear is half of the largest difference.",mistakes:"People stop at 19.5 N/mm². It's usually one of the answers offered. Don't forget the third direction."},
{t:"Is the wall still thin?",level:"main",given:"A gas bottle, 250 mm wide inside, 15 N/mm². The steel breaks at 340 N/mm², factor of safety 5.",req:"The thickness by the thin formula, and a check with Lamé.",assume:"Allowed: 340/5 = 68 N/mm².",eq:"t = pd/(2σ)<br>σ<sub>θ</sub> = p(r₂² + r₁²)/(r₂² − r₁²)",
rows:[["<b>Thin formula</b>","15 × 250/(2 × 68)","27.6 mm"],["<b>Is it thin?</b>","27.6/250","0.11, more than 1/20 ✗"],["<b>Outer radius by Lamé,</b> solved for r₂","125 × √((68 + 15)/(68 − 15))","156.4 mm"],["<b>Thickness by Lamé</b>","156.4 − 125","31.4 mm"],["<b>What would 27.6 mm mean?</b> The stress at the inner edge","15 × (152.6² + 125²)/(152.6² − 125²)","76 N/mm², 12 % too much"]],
answer:"31.4 mm. The thin formula gives only 27.6 mm.",meaning:"The answer key of this question says 30 mm, the nearest one offered. Even that would be a little too thin.",mistakes:"People check t/d at the end or not at all. Check it first."},
{t:"The new water main",level:"basic",given:"300 mm wide inside. The water in the hill tank stands 60 m higher. Allowed 40 N/mm², a number for this story.",req:"The thickness, first for quiet water, then if a closing valve doubles the pressure.",assume:"The wall is thin.",eq:"p = γ<sub>w</sub>h<br>t = pd/(2σ)",
rows:[["<b>Pressure</b>","9.81 × 60/1000","0.589 N/mm²"],["<b>Thickness</b>","0.589 × 300/(2 × 40)","2.2 mm"],["<b>With twice the pressure</b>","2 × 0.589 × 300/(2 × 40)","4.4 mm"]],
answer:"2.2 mm, or 4.4 mm with a closing valve.",meaning:"Real pipes are thicker, for the soil above them, for the way to the site and for the rust of fifty years.",mistakes:"People forget the closing valve. The old pipe held the quiet pressure until its last day."},
{t:"A thick pipe, by Lamé",level:"pre",given:"Radius 100 mm inside and 150 mm outside, pressure 20 N/mm² inside.",req:"The hoop stress at both edges, compared with the thin formula.",assume:"There's no pressure outside.",eq:"σ<sub>r</sub> = A − B/r²<br>σ<sub>θ</sub> = A + B/r²",
rows:[["<b>Two edges:</b> −20 = A − B/100² and 0 = A − B/150². Subtract them","20/(1/100² − 1/150²)","B = 360 000 N"],["<b>A</b> from the outer edge","360 000/150²","16 N/mm²"],["<b>Inner edge</b>","16 + 360 000/100²","52 N/mm²"],["<b>Outer edge</b>","16 + 360 000/150²","32 N/mm²"],["<b>Thin formula</b>","20 × 200/(2 × 50)","40 N/mm²"]],
answer:"52 N/mm² inside and 32 outside.",meaning:"The thin formula gives 40 N/mm² for the whole wall. The inner edge, where the pipe begins to fail, has a third more. You see it in [[lame]].",mistakes:"People write σ<sub>r</sub> = +20 at the inner edge. The water presses on the wall, so it's −20."}],
apply:`<div class="apply">
<p><span class="tag rec">Good practice</span>Pipes are sold in pressure classes. These already contain the hoop stress, something for rust and the closing valve (Act 10). The wall of a round water tank is also pulled like a hoop (chapter 8.8).</p>
<p><span class="tag rec">Good practice</span>Check t/d before you use the thin formula. Above 1/20, use Lamé.</p>
<p><span class="tag acad">Academic simplification</span>The thin formula leaves out the stress through the wall and takes the hoop stress as even. In thick walls and beside openings that isn't good enough.</p>
<p><span class="tag illus">Illustrative</span>The 40 N/mm² for the water main is a number for the story and doesn't come from a pipe standard.</p></div>`,
code:[],
codeNote:`The pipe and pressure-vessel standards (IS 1536, IS 8329 for ductile-iron pipes; IS 3370 for water tanks) are not on disk, so no clause is quoted here; the mechanics above is what they apply. Act 8 quotes IS 3370 if it can be obtained.`,
stops:`A balloon tears along its length for the same reason a pipe does; but a pipe also fails at its joints, at corrosion pits and under traffic loads from above, none of which this theory sees. And "asked the most" is exact: σ<sub>h</sub> = 2σ<sub>l</sub> is equilibrium, not opinion.`,
practice:[
{level:"basic",q:"In a thin cylinder under internal pressure, the hoop stress is ___ the longitudinal stress.",o:["Equal to","Twice","Half","Four times"],a:1,w:"pd/2t against pd/4t."},
{level:"basic",q:"The volumetric strain of a thin cylinder under internal pressure equals:",o:["εc + εl","εc + 2εl","2εc + εl","2εc + 2εl"],a:2,w:"V = (π/4)d²L.",src:"PW DPP, Thin and Thick Shells Q14 (key C)"},
{level:"pre",q:"In an internally pressurised thick cylinder: 1. the hoop stress is constant and the radial stress varies parabolically; 2. the hoop stress varies parabolically and the radial stress is constant. Which is correct?",o:["1 only","2 only","Both","Neither"],a:3,w:"Both vary as A ± B/r² (hyperbolic in r); neither is constant.",src:"PW DPP, Thin and Thick Shells Q15 (key D)"},
{level:"pre",q:"A boiler has hoop stress 100 MPa and longitudinal stress 50 MPa; E = 200 GPa, μ = 0.3. The hoop strain is:",o:["0.425 × 10⁻³","0.5 × 10⁻³","0.585 × 10⁻³","0.75 × 10⁻³"],a:0,w:"(100 − 0.3 × 50)/200 000 = 0.425 × 10⁻³.",src:"PW DPP, Thin and Thick Shells Q18 (key A; the sheet's E is read as 200 GN/m²)"},
{level:"pre",q:"The ratio of longitudinal to hoop strain in a thin cylinder, with Poisson's ratio 1/m, is:",o:["(m − 2)/(2m + 1)","(m − 2)/(2m − 1)","(2m − 1)/(m − 2)","(2m + 1)/(m − 1)"],a:1,w:"(1 − 2μ)/(2 − μ) with μ = 1/m.",src:"PW DPP, Thin and Thick Shells Q17 (key B)"},
{level:"pre",q:"A thin spherical shell and a thin cylinder of the same diameter, thickness and material are under the same pressure. The ratio of the sphere's stress to the cylinder's hoop stress is:",o:["1","½","2","¼"],a:1,w:"pd/4t against pd/2t."},
{level:"main",ar:true,q:"Assertion (A): For a thick cylinder under internal pressure, the maximum hoop stress is at the inner surface. Reason (R): σ<sub>θ</sub> = A + B/r² with B > 0.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"B/r² is largest at the smallest r."}],
remember:["Thin pipe: pd/(2t) around, pd/(4t) along. Ball: pd/(4t).", "Strains: (pd/(4tE))(2 − μ) around and (pd/(4tE))(1 − 2μ) along. Volume: (pd/(4tE))(5 − 4μ).", "Largest shear: pd/(4t), because the stress through the wall is nearly zero.", "Thick pipe: σ_r = A − B/r² and σ_θ = A + B/r². Largest at the inner edge: p(r_2² + r_1²)/(r_2² − r_1²).", "First check whether t is at most d/20."],
formulas:[["Hoop","σ_h = pd/2t"],["Longitudinal","σ_l = pd/4t"],["Sphere","σ = pd/4t"],["Volumetric strain (cyl.)","(pd/4tE)(5 − 4μ)"],["Lamé","σ_r = A − B/r², σ_θ = A + B/r²"]],
relief:"The road over the broken main is filled and reopened. A bullock cart from the relief colony comes through, loaded with a family's belongings: the first household to return.",blessing:"Vāyu: strength returns to the town's frames.",
sources:["PW; Strength of Materials; Thin and Thick Shells 01–02 (class notes); DPP 01 'Springs & Shear Centre and Thin and Thick Shells' Q12–Q18 with typed key","Derivations above; numbers in qa/act5c_checks.py"]
});
