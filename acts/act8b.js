/* Act 8: chapters 8.5–8.8. Numbers: _build/curriculum/qa/act8_checks.py */
NAGAR.q(8,{
t:"Why did the market column burst?",short:"Columns",
sub:"Short and slender columns; effective length; minimum eccentricity; axially loaded short columns; helical reinforcement; uniaxial and biaxial bending, interaction; slender columns: additional moments; longitudinal and lateral ties",
builds:`<a href="#act5-q11">5.11 Buckling</a>, <a href="#act5-q9">5.9 Combined stresses</a>`,leads:`<a href="#act8-q6">8.6 Footings</a>, <a href="#act8-q11">8.11 Earthquakes</a>`,
walk:{photo:"a8-column",place:"The vegetable market",sk:"column",why:["corruption","poor engineering"],sees:"A ground-floor column of the market has burst at mid-height: the concrete has spalled away and the vertical bars have bowed outward like a cage pulled open. The ties are thin and nearly a foot and a half apart."},
talk:[
["n","The market's ground floor. Deivyanshuu stands beside a column whose bars bulge out of it."],
["d","The bars are bent outward, Bhaiya. They should have been straight."],
["v","Each vertical bar in a column is a slender strut. Alone, it buckles at a small load. The ties are what hold it in line, at short intervals. Here they were too far apart and too thin: the bars buckled outward, pushed off the cover, and the core lost its confinement."],
["d","So a column fails at its ties as much as at its bars."],
["v","Exactly. Columns carry everything above them; when one goes, the floors go. Let's design one properly: this is where the town's new hall will rise."]],
feeling:`<p>A short column fails by crushing; a slender one bends sideways first and fails at a lower load (Act 5.11). Real columns always carry some bending, from the beams framing in and from construction errors, so the code demands a minimum eccentricity. Ties hold the bars from buckling and, closely spaced, confine the concrete core so that it can squeeze without bursting.</p>`,
voice:{who:"The market column speaks",text:`<p>Two floors stood on me. My bars wanted to stand straight, but nothing held them at their waists. When they bowed, my skin fell away. Tie my bars close, and I will carry your hall.</p>`},
theory:`<h4>Classification (cl. 25.1.2) and effective length</h4>
<p>Short if both l<sub>ex</sub>/D and l<sub>ey</sub>/b &lt; 12; otherwise slender. Effective length from end restraint (Annex E: 0.65l fixed–fixed, 0.80l fixed–hinged, 1.0l hinged–hinged, 2.0l cantilever, with practical values).</p>
<h4>Minimum eccentricity (cl. 25.4)</h4>
<div class="eq">e<sub>min</sub> = l/500 + D/30 ≥ 20 mm</div>
<h4>Axially loaded short columns (cl. 39.3)</h4>
<div class="eq">P<sub>u</sub> = 0.4f<sub>ck</sub>A<sub>c</sub> + 0.67f<sub>y</sub>A<sub>sc</sub> (when e<sub>min</sub> ≤ 0.05D)</div>
<p>The coefficients 0.4 and 0.67 allow for the minimum eccentricity (0.446 and 0.75 reduced by about 10 %). Helical reinforcement satisfying cl. 39.4.1 raises the strength by 5 %: volume ratio ≥ 0.36(A<sub>g</sub>/A<sub>k</sub> − 1)f<sub>ck</sub>/f<sub>y</sub>.</p>
<h4>Bending: interaction</h4>
<ul class="plain"><li>Uniaxial: P–M interaction diagram (SP 16 charts): pure axial at the top, balanced point where steel yields as concrete crushes, pure bending at the bottom.</li>
<li>Biaxial (cl. 39.6): (M<sub>ux</sub>/M<sub>ux1</sub>)<sup>α<sub>n</sub></sup> + (M<sub>uy</sub>/M<sub>uy1</sub>)<sup>α<sub>n</sub></sup> ≤ 1; P<sub>uz</sub> = 0.45f<sub>ck</sub>A<sub>c</sub> + 0.75f<sub>y</sub>A<sub>sc</sub>; α<sub>n</sub> = 1 for P<sub>u</sub>/P<sub>uz</sub> ≤ 0.2, 2 for ≥ 0.8, linear between.</li>
<li>Slender columns (cl. 39.7.1): additional moment M<sub>a</sub> = (P<sub>u</sub>D/2000)(l<sub>ex</sub>/D)², reducible by k = (P<sub>uz</sub> − P<sub>u</sub>)/(P<sub>uz</sub> − P<sub>b</sub>).</li></ul>
<h4>Detailing (cl. 26.5.3)</h4>
<ul class="plain"><li>Longitudinal steel 0.8 % to 6 % (4 % practical) of the gross area; at least 4 bars (rectangular), 6 (circular); bars ≥ 12 mm; spacing along the periphery ≤ 300 mm.</li>
<li>Ties: pitch ≤ least of the least lateral dimension, 16 × smallest longitudinal bar, and 300 mm; diameter ≥ ¼ of the largest longitudinal bar and at least 6 mm.</li></ul>
<p class="trap"><b>Exam traps.</b> 0.4f<sub>ck</sub> and 0.67f<sub>y</sub> are for P<sub>u</sub>; P<sub>uz</sub> uses 0.45 and 0.75. Helical columns get 1.05 ×, not more. Minimum eccentricity applies about one axis at a time.</p>`,
deriv:[{t:"Where 0.4 and 0.67 come from",open:true,steps:["Pure axial strength with design strengths: 0.67f<sub>ck</sub>/1.5 = 0.446f<sub>ck</sub> on the concrete and f<sub>y</sub>/1.15 = 0.87f<sub>y</sub> on the steel; but at a strain of 0.002 Fe415 has reached only about 0.75f<sub>y</sub>. So P<sub>uz</sub> ≈ 0.45f<sub>ck</sub>A<sub>c</sub> + 0.75f<sub>y</sub>A<sub>sc</sub>.","The minimum eccentricity of 0.05D reduces the capacity by roughly 10 %.","0.9 × 0.45 ≈ 0.4; 0.9 × 0.75 ≈ 0.67."],res:"P_u = 0.4 f_ck A_c + 0.67 f_y A_sc"}],
sim:{name:"pmcurve",title:"the column's limits",cap:"P–M interaction curve of a 400 × 400 mm column (M25, Fe500, eight bars of 20 mm in rows of 3, 2 and 3), computed by strain compatibility with the IS 456 stress block. Move the load point and see if it lies inside."},
solved:[
{t:"A column for the new hall",level:"main",given:"400 × 400 mm, unsupported length 3.2 m, braced (l<sub>ex</sub> = 3.2 m); M25, Fe500; 8 bars of 20 mm.",req:"Classification, e<sub>min</sub>, P<sub>u</sub>, steel percentage.",assume:"Axially loaded short column.",eq:"P<sub>u</sub> = 0.4f<sub>ck</sub>A<sub>c</sub> + 0.67f<sub>y</sub>A<sub>sc</sub>",rows:[["l<sub>ex</sub>/D","3200/400","8 < 12: short"],["e<sub>min</sub>","3200/500 + 400/30","19.7 → 20 mm = 0.05D ✓"],["A<sub>sc</sub>","8 × π × 20²/4","2513 mm² (1.57 %)"],["A<sub>c</sub>","160 000 − 2513","157 487 mm²"],["P<sub>u</sub>","0.4 × 25 × 157 487 + 0.67 × 500 × 2513","2417 kN"]],answer:"P<sub>u</sub> ≈ 2417 kN.",meaning:"With load factor 1.5, about 1600 kN of service load: two to three floors of the hall.",mistakes:"Using gross area for the concrete term."},
{t:"The ties the market column should have had",level:"pre",given:"Market column 400 × 400 with 16 mm longitudinal bars.",req:"Maximum tie pitch and minimum diameter.",assume:"cl. 26.5.3.2(c).",eq:"pitch ≤ min(least dimension, 16φ, 300)",rows:[["Pitch","min(400, 16 × 16, 300)","256 mm → 250 mm"],["Tie diameter","max(16/4, 6)","6 mm (8 mm used in practice)"]],answer:"Ties at 250 mm or closer; the market's 450 mm violated all three limits. In seismic zones, IS 13920 asks for much closer hoops near the joints (8.11).",meaning:"Tie spacing is a buckling length for each bar.",mistakes:"Using the largest bar for the 16φ rule (the code says the smallest)."},
{t:"Biaxial bending at a corner column",level:"main",given:"Same column; P<sub>u</sub> = 1200 kN, M<sub>ux</sub> = 80, M<sub>uy</sub> = 60 kN·m; uniaxial capacities at this load, read from the interaction diagram: M<sub>ux1</sub> = M<sub>uy1</sub> = 168 kN·m (the eight bars look the same from both sides).",req:"Check cl. 39.6.",assume:"α<sub>n</sub> by linear interpolation.",eq:"(M<sub>ux</sub>/M<sub>ux1</sub>)<sup>α<sub>n</sub></sup> + (M<sub>uy</sub>/M<sub>uy1</sub>)<sup>α<sub>n</sub></sup> ≤ 1",rows:[["P<sub>uz</sub>","0.45 × 25 × 157 487 + 0.75 × 500 × 2513","2714 kN"],["P<sub>u</sub>/P<sub>uz</sub>","1200/2714","0.442"],["α<sub>n</sub>","1 + (0.442 − 0.2)/0.6","1.40"],["Sum","0.476<sup>1.40</sup> + 0.357<sup>1.40</sup>","0.59 ≤ 1 ✓"]],answer:"Safe (0.59).",meaning:"Corner columns see bending in both directions from beams on two sides.",mistakes:"Adding the ratios linearly (α<sub>n</sub> = 1) when the load is high: that is conservative but wasteful."},
{t:"If the column were slender",level:"pre",given:"P<sub>u</sub> = 1200 kN, D = 400 mm, l<sub>ex</sub> = 6 m.",req:"Additional moment.",assume:"cl. 39.7.1, k = 1 (conservative).",eq:"M<sub>a</sub> = (P<sub>u</sub>D/2000)(l<sub>ex</sub>/D)²",rows:[["l<sub>ex</sub>/D","6000/400","15 > 12: slender"],["M<sub>a</sub>","1200 × 0.4/2000 × 15²","54 kN·m"]],answer:"Add 54 kN·m to the design moment.",meaning:"Slenderness turns axial load into bending.",mistakes:"Forgetting that M<sub>a</sub> is added to the primary moment."}],
apply:`<div class="apply">
<p><span class="tag mand">Code requires</span>IS 456 cl. 25.4 (minimum eccentricity), 39.3 (short columns), 26.5.3.1–2 (steel limits, ties), quoted below.</p>
<p><span class="tag rec">Good practice</span>Laps in the middle half of the column height, staggered; ties continued through beam–column joints.</p>
<p><span class="tag acad">Academic simplification</span>SP 16 interaction charts and the α<sub>n</sub> rule approximate the full strain-compatibility analysis.</p></div>`,
code:[{cite:"IS 456:2000, cl. 25.4 and 39.3 (text on disk)",kind:"mandatory",text:`<p>25.4: "All columns shall be designed for minimum eccentricity, equal to the unsupported length of column/500 plus lateral dimensions/30, subject to a minimum of 20 mm." 39.3: "When the minimum eccentricity as per 25.4 does not exceed 0.05 times the lateral dimension, the members may be designed by the following equation: P<sub>u</sub> = 0.4 f<sub>ck</sub>.A<sub>c</sub> + 0.67 f<sub>y</sub>.A<sub>sc</sub>."</p>`},
{cite:"IS 456:2000, cl. 26.5.3.1 (page image, p. 48)",kind:"mandatory",text:`<p>"a) The cross-sectional area of longitudinal reinforcement, shall be not less than 0.8 percent nor more than 6 percent of the gross cross-sectional area of the column … c) The minimum number of longitudinal bars provided in a column shall be four in rectangular columns and six in circular columns. d) The bars shall not be less than 12 mm in diameter."</p>`}],
stops:`Bars do not "want" to stand straight. Each bar is an Euler strut between ties (5.11); its buckling load falls with the square of the tie spacing.`,
practice:[
{level:"basic",q:"A column is short when both slenderness ratios l<sub>e</sub>/D are less than:",o:["8","12","15","20"],a:1,w:"cl. 25.1.2.",src:"IS 456:2000 cl. 25.1.2"},
{level:"basic",q:"Minimum longitudinal steel in a column:",o:["0.4 %","0.8 %","1.0 %","2 %"],a:1,w:"cl. 26.5.3.1(a).",src:"IS 456:2000 cl. 26.5.3.1"},
{level:"pre",q:"Minimum eccentricity for a 300 mm column 3 m long:",o:["16 mm","20 mm","25 mm","10 mm"],a:1,w:"6 + 10 = 16 → minimum 20 mm."},
{level:"pre",q:"The strength of a helically reinforced column (cl. 39.4) is taken as:",o:["Same as tied","1.05 × tied","1.10 × tied","1.25 × tied"],a:1,w:"cl. 39.4."},
{level:"pre",q:"In biaxial bending, α<sub>n</sub> = 2 when P<sub>u</sub>/P<sub>uz</sub> is:",o:["≤ 0.2","0.5","≥ 0.8","1.0 only"],a:2,w:"cl. 39.6."},
{level:"main",ar:true,q:"Assertion (A): Lateral ties improve the ductility of RC columns. Reason (R): Closely spaced ties confine the core concrete and prevent buckling of longitudinal bars.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"Basis of IS 13920 confinement."}],
remember:["Short if l_e/D < 12.","e_min = l/500 + D/30 ≥ 20 mm.","P_u = 0.4 f_ck A_c + 0.67 f_y A_sc; P_uz = 0.45 f_ck A_c + 0.75 f_y A_sc.","Helical: 1.05 ×.","Biaxial α_n 1 → 2 for P_u/P_uz 0.2 → 0.8.","M_a = (P_u D/2000)(l_e/D)².","Steel 0.8–6 %; ≥ 4 bars, ≥ 12 mm; ties ≤ min(b, 16φ, 300), ≥ φ/4, 6 mm."],
formulas:[["Axial strength","P_u = 0.4 f_ck A_c + 0.67 f_y A_sc"],["Squash load","P_uz = 0.45 f_ck A_c + 0.75 f_y A_sc"],["Biaxial","(M_ux/M_ux1)^α_n + (M_uy/M_uy1)^α_n ≤ 1"],["Additional moment","M_a = (P_u D/2000)(l_e/D)²"]],
sources:["IS 456:2000 cl. 25, 26.5.3, 39 (text and page images)","PW; RCC; Design of Columns 01–05 (class notes)","Numbers in qa/act8_checks.py"]
});

NAGAR.q(8,{
t:"How does a column hand its load to the ground?",short:"Footings",
sub:"Area from bearing pressure; bending at the column face; one-way and two-way (punching) shear; development length; transfer of load at the base; combined footings, rafts and pile caps",
builds:`<a href="#act7-q2">7.2 Bearing capacity</a>, <a href="#act7-q5">7.5 Choosing a foundation</a>`,leads:`<a href="#act8-q7">8.7 Retaining walls</a>`,
walk:{place:"The new hall's site",sk:"dip",why:["poor planning"],sees:"At the new hall's site, an old footing dug up from the previous building lies cracked through, a cone of concrete pushed out of its centre where the column punched down through it."},
talk:[
["n","A pit on the hall site. The old footing, lifted out, has a hole where its column stood and a cracked ring around it."],
["d","The column went straight through, like a thumb through a biscuit."],
["v","Punching shear. The soil pushed up everywhere under the footing; the column pushed down at one spot. A thin footing cracks around the column in a cone and lets it through. Thickness is what stops that."],
["d","Then a footing is a thick slab upside down."],
["v","A cantilever slab, loaded by the soil, in two directions. Let's design the new one on the 250 kPa we measured on this rise."]],
feeling:`<p>A footing spreads a column's concentrated load over enough soil that the soil can carry it (Act 7). The soil pressure pushes the footing up; the column holds it down in the middle. So the footing bends like an upturned cantilever (tension at the bottom), and must be thick enough not to shear along a line at d from the column (wide-beam action) or punch through around it (two-way action).</p>`,
voice:{who:"The old footing speaks",text:`<p>I was wide enough for the soil but too thin for my column. The ring of me around the column sheared away, and it sank through me. Make me thick where the load gathers.</p>`},
theory:`<p>This part is for looking things up. The lesson above shows where each formula comes from.</p>
<h4>Which load for which question</h4>
<ul class="plain"><li>Size of the footing: the working load P plus about 10 % for the footing and the soil on it, because the allowed pressure of the ground already contains the safety. See [[footloads]].</li>
<li>Everything inside the concrete: the net pressure q<sub>u</sub> = P<sub>u</sub>/A from the factored load. The weight of the footing isn't in it, because it bends nothing.</li></ul>
<h4>The three checks (IS 456, cl. 34.2)</h4>
<ul class="plain"><li><b>Bending</b> at the face of the column. The part that sticks out is a cantilever, as in [[footbend]]: M<sub>u</sub> = q<sub>u</sub>Bc²/2.</li>
<li><b>Punching</b>, also called two-way shear, on the ring at the distance d/2 from the column, as in [[footpunch]]. The stress may be at most k<sub>s</sub> × 0.25√f<sub>ck</sub>. For a square column k<sub>s</sub> is 1. For a long, narrow column it's 0.5 + short side/long side, but never above 1.</li>
<li><b>Shear across the width</b>, also called one-way shear, at the distance d from the column, as in [[footshear]]. The stress may be at most τ<sub>c</sub> from Table 19, which grows with the steel.</li></ul>
<h4>Bars</h4>
<ul class="plain"><li>In a square footing they're spread evenly in both directions, as in [[footbars]].</li>
<li>In a long footing the short bars are placed closer together under the column. The middle strip is as wide as the short side and gets the share 2/(β + 1) of them. β is the long side divided by the short side.</li>
<li>From the face of the column to the end, each bar needs its development length.</li></ul>
<h4>From the column into the footing (cl. 34.4)</h4>
<p>The pressure under the column may be at most 0.45f<sub>ck</sub>√(A<sub>1</sub>/A<sub>2</sub>), and the root counts as 2 at most. A<sub>2</sub> is the area of the column. A<sub>1</sub> is the area over which the load has spread inside the footing. If the pressure is higher, bars must carry the rest.</p>
<h4>A load that isn't in the middle</h4>
<p>If the column also brings a moment M, the pressure is P/A + M/Z on one side and P/A − M/Z on the other, as in [[footmoment]]. The larger one must stay below the allowed pressure. If the smaller one is negative, a part of the footing lifts off the ground.</p>
<h4>Least sizes</h4>
<p>The edge is at least 150 mm thick on soil (cl. 34.1.2), and the cover is 50 mm.</p>
<h4>Other foundations</h4>
<ul class="plain"><li>A combined footing carries two columns (chapter 7.5). It bends along its length like a beam turned upside down.</li>
<li>A raft is a floor slab turned upside down.</li>
<li>In a pile cap the piles press from below at a few points. You calculate it as a beam or as a small truss inside the concrete.</li></ul>`,
solved:[
{t:"The footing of the new hall, written as in the exam",level:"main",given:"A square column of 400 mm brings a working load of 1000 kN. The ground may take 250 kN/m². Concrete M25, steel Fe500. Take 500 mm as the thickness and d = 440 mm.",req:"The size of the footing, its steel, and all checks.",assume:"The footing is square, and 10 % of the load is added for its own weight.",eq:"A = 1.1P/q<sub>a</sub><br>M<sub>u</sub> = q<sub>u</sub>Bc²/2",rows:[["<b>Size.</b> The ground is checked with the working load ([[footloads]]).","1.1 × 1000/250","4.4 m²; 2.1 m × 2.1 m"],["<b>Overhang c</b> beyond the column ([[footplan]])","(2.1 − 0.4)/2","0.85 m"],["<b>Net pressure q<sub>u</sub>.</b> From here on, the factored load counts.","1.5 × 1000/2.1²","340 kN/m²"],["<b>Moment</b> at the face of the column, a cantilever of 0.85 m ([[footbend]])","340 × 2.1 × 0.85²/2","258 kN·m"],["<b>Depth for the bending,</b> with 0.133 for Fe500 from 8.2","√(258 × 10⁶/(0.133 × 25 × 2100))","192 mm, less than 440 ✓"],["<b>Punching force.</b> The ground inside the ring of 840 mm carries its share directly ([[footpunch]]).","1500 − 340 × 0.84²","1260 kN"],["<b>Punching stress</b> on the four sides of the ring","1 260 000/(4 × 840 × 440)","0.85 N/mm², less than 0.25√25 = 1.25 ✓"],["<b>Shear across the width.</b> Only the strip outside the cut pushes ([[footshear]]).","340 × 2.1 × (0.85 − 0.44)","293 kN"],["<b>Its stress</b>","293 000/(2100 × 440)","0.317 N/mm²"],["<b>Steel for the bending</b>","0.5(25/500)[1 − √(1 − 4.6 × 258 × 10⁶/(25 × 2100 × 440²))] × 2100 × 440","1390 mm², that's 0.15 %"],["<b>Is that enough for the shear?</b> Table 19 for M25 and 0.15 %","0.29 N/mm²","less than 0.317, so more steel is needed"],["<b>Steel for the shear,</b> between 0.29 at 0.15 % and 0.36 at 0.25 %","0.15 + 0.10 × (0.317 − 0.29)/(0.36 − 0.29)","0.19 %; 1756 mm²"],["<b>Bars</b> ([[footbars]])","12 × 154 mm²","1847 mm²: 12 bars of 14 mm each way"],["<b>Length of the bars</b> from the face of the column","14 × 0.87 × 500/(4 × 2.24)","680 mm, and there are 800 ✓"],["<b>Pressure under the column</b>","1 500 000/400²","9.4 N/mm², less than 0.45 × 25 × 2 = 22.5 ✓"]],answer:"2.1 m × 2.1 m, 500 mm thick, 12 bars of 14 mm in each direction.",meaning:"The bending needs only 192 mm. The shear decides the thickness and even the steel. You could also make the footing a little thicker and keep the 0.15 %.",mistakes:"Checking punching at d instead of d/2."},
{t:"The same column when the wind bends it",level:"main",given:"The column again brings 1000 kN, and now also a moment of 100 kN·m, both as working loads. The ground may take 250 kN/m².",req:"A square footing on which the ground isn't overloaded anywhere, and on which nothing lifts off.",assume:"10 % more load for the footing itself. The moment acts in one direction only.",eq:"p = P/A ± M/Z<br>Z = B³/6",rows:[["<b>Try the old size,</b> 2.1 m. First the even part","1100/2.1²","249 kN/m²"],["<b>The part from the moment</b>","100/(2.1³/6)","65 kN/m²"],["<b>At the edge</b> both add up","249 + 65","314 kN/m², too much"],["<b>Try 2.4 m</b> ([[footmoment]])","1100/2.4² = 191; 100/(2.4³/6) = 43","191 and 43 kN/m²"],["<b>At the pressed edge</b>","191 + 43","234 kN/m², less than 250 ✓"],["<b>At the other edge</b>","191 − 43","148 kN/m², still pressed ✓"],["<b>Middle third.</b> How far from the middle does the load act?","100/1100","0.09 m, less than 2.4/6 = 0.40 ✓"],["<b>Now the concrete again,</b> with 1.5 times the loads. Pressure at the edge","1500/2.4² + 150/2.304","325 kN/m²"],["<b>Overhang</b>","(2.4 − 0.4)/2","1.0 m"],["<b>Shear across the width</b> at d = 440 mm. To be safe, take the pressure of the edge everywhere ([[footshear]]).","325 × 2.4 × (1.0 − 0.44)","437 kN"],["<b>Its stress</b>","437 000/(2400 × 440)","0.41 N/mm², more than 0.32"],["<b>Steel for this,</b> between 0.36 at 0.25 % and 0.49 at 0.50 %","0.25 + 0.25 × (0.41 − 0.36)/(0.49 − 0.36)","0.35 %; or make the footing thicker"]],answer:"2.4 m × 2.4 m. The old depth is enough only with 0.35 % of steel, so a thicker footing is the better choice. Bending and punching must be checked again with the new depth.",meaning:"A moment that looks small makes the footing 30 % larger in area, because the pressure at one edge decides.",mistakes:"Using only P/A."}],
apply:`<div class="apply">
<p><span class="tag mand">Code requires</span>Both shear checks (IS 456, cl. 34.2.4.1), the limit for punching (cl. 31.6.3.1), the pressure under the column (cl. 34.4) and 50 mm of cover (cl. 26.4.2.2). You find the wording of the first three under "The code says".</p>
<p><span class="tag rec">Good practice</span>Put 75 mm of lean concrete under every footing. Tie the starter bars of the column in place before the footing is poured.</p>
<p><span class="tag acad">Academic simplification</span>We assume that the ground presses evenly. In truth the pressure is higher at the edges on clay, and higher in the middle on sand (chapter 7.5).</p></div>`,
code:[{cite:"IS 456:2000, cl. 34.2.4.1 (page image, p. 65)",kind:"mandatory",text:`<p>"The shear strength of footings is governed by the more severe of the following two conditions: a) The footing acting essentially as a wide beam, with a potential diagonal crack extending in a plane across the entire width; the critical section for this condition shall be assumed as a vertical section located from the face of the column, pedestal or wall at a distance equal to the effective depth of footing for footings on piles. b) Two-way action of the footing, with potential diagonal cracking along the surface of truncated cone or pyramid around the concentrated load; in this case, the footing shall be designed for shear in accordance with appropriate provisions specified in 31.6." <i>(Printed text as on disk. In practice the wide-beam section is taken at d from the column face for footings on soil as well.)</i></p>`},
{cite:"IS 456:2000, cl. 31.6.3.1 and 34.4 (page images, pp. 58–59, 65–66)",kind:"mandatory",text:`<p>31.6.3.1: the shear stress at the critical section "shall not exceed k<sub>s</sub>τ<sub>c</sub>", where "k<sub>s</sub> = (0.5 + β<sub>c</sub>) but not greater than 1 … τ<sub>c</sub> = 0.25 √f<sub>ck</sub> in limit state method of design." 34.4: bearing on the loaded area "shall not exceed the permissible bearing stress in direct compression multiplied by a value equal to √(A<sub>1</sub>/A<sub>2</sub>) but not greater than 2 … for limit state method of design the permissible bearing stress shall be 0.45 f<sub>ck</sub>."</p>`}],
stops:`The old footing did not fail because it was "thin where the load gathers" by neglect alone: punching shear capacity is proportional to the perimeter times d, and d was simply too small for 1000-odd kN.`,
practice:[
{level:"basic",q:"The critical section for punching shear in a footing is at:",o:["The column face","d/2 from the column face","d from the column face","2d from the column face"],a:1,w:"cl. 31.6.1 and Fig. 13."},
{level:"basic",q:"Minimum nominal cover for footings:",o:["40 mm","50 mm","75 mm","25 mm"],a:1,w:"cl. 26.4.2.2.",src:"IS 456:2000 cl. 26.4.2.2"},
{level:"pre",q:"Punching shear strength for M30 (k<sub>s</sub> = 1) is about:",o:["1.25","1.37","1.50","0.88"],a:1,w:"0.25√30 = 1.37."},
{level:"pre",q:"In a rectangular footing 3 m × 2 m, the fraction of short-direction steel placed in the central 2 m band is:",o:["1/2","0.8","2/3","1"],a:1,w:"2/(β + 1) = 2/2.5."},
{level:"pre",q:"Permissible bearing stress at a column base in LSM, when A<sub>1</sub>/A<sub>2</sub> = 9, is:",o:["0.45f<sub>ck</sub>","0.9f<sub>ck</sub>","1.35f<sub>ck</sub>","0.67f<sub>ck</sub>"],a:1,w:"√9 = 3 is capped at 2."},
{level:"main",ar:true,q:"Assertion (A): The depth of an isolated footing is usually governed by shear rather than bending. Reason (R): The soil reaction near the column is concentrated over a small perimeter.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"Shear demand is high and the perimeter small."}],
remember:["The size comes from the working load: A = 1.1P/q_a. Everything in the concrete comes from the factored load: q_u = P_u/A.","Bending is checked at the face of the column.","Punching is checked at d/2 from the column. The stress may be at most k_s × 0.25√f_ck.","Shear across the width is checked at d from the column. The stress may be at most τ_c, which grows with the steel.","The pressure under the column may be at most 0.45 f_ck√(A_1/A_2). The root counts as 2 at most.","The cover is 50 mm, and the edge is at least 150 mm thick.","In a long footing, the middle strip gets the share 2/(β + 1) of the short bars."],
formulas:[["Footing moment","M_u = q_u B_c²/2"],["Punching","τ_v = V_u/(perimeter at d/2 × d)"],["Central band","2/(β + 1)"],["Bearing","0.45 f_ck√(A_1/A_2) ≤ 0.9 f_ck"]],
sources:["IS 456:2000 cl. 31.6, 34 (page images)","PW; RCC; Design of Slabs and Footings 01–03 (class notes)","Numbers in qa/act8_checks.py"]
});

NAGAR.q(8,{
t:"How do we rebuild the temple wall?",short:"RCC retaining walls",
sub:"Cantilever and counterfort walls; proportioning; stability (sliding, overturning, bearing); design of stem, heel and toe; shear key; drainage",
builds:`<a href="#act7-q1">7.1 Earth pressure</a>, <a href="#act8-q2">8.2 Flexure</a>`,leads:`11.10 Dams`,
walk:{place:"Below the temple, again",sk:"retwall",why:["poor engineering","climate change"],sees:"The leaning masonry wall of 7.1 has been taken down. A trench is open for its replacement: a reinforced concrete cantilever wall, with a filter, weep holes and a drain this time."},
talk:[
["n","The temple wall's trench, the old stones stacked aside. Deivyanshuu has drawn the earth-pressure triangle of 7.1 on a board."],
["d","Masonry held the hill with its weight. What does concrete do?"],
["v","It holds with its shape. The stem is a cantilever from the base; the heel slab is pressed down by the soil above it, so the soil itself becomes part of the wall's weight. The toe takes the bearing pressure."],
["d","And the water this time?"],
["v","Gets a filter and a way out: weep holes and a drain pipe. Then the wall only fights the soil, as it was meant to."]],
feeling:`<p>A cantilever retaining wall is an inverted T: the stem bends like a cantilever under the soil's pressure, with tension on the soil face; the heel slab bends downwards under the soil it carries (tension at the top); the toe bends upwards under the bearing pressure (tension at the bottom). For tall walls (over about 6–7 m), counterforts tie stem and heel together and turn them into continuous slabs.</p>`,
voice:{who:"The new wall speaks",text:`<p>My heel stands under the hill, and the hill's own weight holds me down. My back carries steel against the push. The water runs out through me. I will not lean.</p>`},
theory:`<h4>Proportioning (common first trials)</h4>
<ul class="plain"><li>Base width 0.5H to 0.7H; toe about a third of the base; base slab and stem thickness at the base about H/12 to H/10; stem top at least 200 mm.</li>
<li>Counterfort walls above about 6–7 m; counterfort spacing about H/3 to H/2.</li></ul>
<h4>Stability (7.1)</h4>
<p>Sliding and overturning: IS 456 cl. 20 (0.9 × dead load restoring; factors 1.4 and 1.2/1.4) or IS 1904 cl. 17.1 (1.75 and 2 plain). Bearing: maximum toe pressure below the allowable; resultant within the middle third. A shear key under the base adds passive resistance when sliding is short.</p>
<h4>Structural design</h4>
<ul class="plain"><li>Stem: cantilever, M = K<sub>a</sub>γh³/6 at the base (plus surcharge K<sub>a</sub>qh²/2), steel on the soil face, curtailed upward as the moment falls with h³.</li>
<li>Heel: downward soil and self-weight minus upward bearing; steel at the top.</li>
<li>Toe: upward bearing minus self-weight; steel at the bottom.</li>
<li>Distribution and temperature steel on the exposed face.</li></ul>
<p class="trap"><b>Exam traps.</b> Stem moment grows with h³: halving the height cuts the moment to an eighth. Heel steel is on top; toe steel at the bottom.</p>`,
solved:[
{t:"The stem of the temple wall",level:"main",given:"Stem height 4.5 m above the base slab; backfill γ = 18 kN/m³, φ = 30° (K<sub>a</sub> = ⅓), drained; M20, Fe415.",req:"Design moment, depth and steel at the base of the stem.",assume:"γ<sub>f</sub> = 1.5 on earth pressure; no surcharge; d = 250 mm (stem 300 mm at base).",eq:"M<sub>u</sub> = 1.5K<sub>a</sub>γh³/6",rows:[["M<sub>u</sub>","1.5 × ⅓ × 18 × 4.5³/6","136.7 kN·m/m"],["d needed","√(136.7 × 10⁶/(0.138 × 20 × 1000))","223 mm → d = 250 ✓"],["A<sub>st</sub>","0.5(20/415)[1 − √(1 − 4.6 × 136.7 × 10⁶/(20 × 1000 × 250²))] × 1000 × 250","1776 mm²/m"],["Provide","16 mm at 110 mm on the soil face","1828 mm²/m"],["Curtail","half the bars where M falls to half","h = 4.5/∛2 = 3.57 m below the top"]],answer:"300 mm stem at the base, 16 mm bars at 110 mm on the back face, half curtailed about 0.9 m above the base (plus L<sub>d</sub>).",meaning:"With drainage, the wall is designed for 75 kN/m of soil thrust, not 165 kN/m of soil and water (7.1).",mistakes:"Placing the stem steel on the exposed (front) face."}],
apply:`<div class="apply">
<p><span class="tag mand">Code requires</span>Stability per IS 456 cl. 20 / IS 1904 cl. 17.1 (7.1); member design per IS 456.</p>
<p><span class="tag rec">Good practice</span>Weep holes about 75–100 mm at 1.5–2 m spacing, a graded filter behind them, a perforated drain at the heel; expansion joints along long walls. IS 14458 (retaining walls in hill areas) is named in the companion guide; its text is not on disk.</p>
<p><span class="tag acad">Academic simplification</span>Rankine thrust on a vertical virtual back through the heel is the usual design assumption.</p></div>`,
code:[],
stops:`A wall does not "fight" anything. It carries the soil thrust by bending (stem) and by the dead weight of the soil on its heel, which shifts the resultant back into the middle third.`,
practice:[
{level:"basic",q:"In a cantilever retaining wall, main steel in the heel slab is placed:",o:["At the bottom","At the top","At mid-depth","Not needed"],a:1,w:"Net downward load: hogging."},
{level:"basic",q:"Counterfort retaining walls are economical for heights above about:",o:["2 m","4 m","6–7 m","15 m"],a:2,w:"Stem moments become too large for a cantilever."},
{level:"pre",q:"The bending moment at the base of a cantilever stem of height h with cohesionless backfill varies as:",o:["h","h²","h³","h⁴"],a:2,w:"Kaγh²/2 × h/3."},
{level:"pre",q:"A shear key below a retaining wall base improves:",o:["Overturning","Sliding resistance","Bearing","Drainage"],a:1,w:"Mobilises passive resistance."},
{level:"pre",q:"In a counterfort wall, the stem slab spans:",o:["Vertically as a cantilever","Horizontally between counterforts","Diagonally","It does not bend"],a:1,w:"Continuous slab between counterforts."},
{level:"main",ar:true,q:"Assertion (A): The soil above the heel slab helps the stability of a cantilever retaining wall. Reason (R): Its weight adds to the restoring moment about the toe.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"Hence long heels."}],
remember:["Base 0.5–0.7H; toe ≈ B/3; stem base ≈ H/12–H/10.","Stem M = K_a γ h³/6 (+ K_a q h²/2); steel on the soil face.","Heel steel top; toe steel bottom.","Counterforts above ~6–7 m.","Drain every wall."],
formulas:[["Stem moment","M = K_a γ h³/6"],["Surcharge moment","K_a q h²/2"],["Curtailment height","h′ = h/∛2 for half moment"]],
sources:["PW; RCC; Miscellaneous (retaining walls) (class notes)","IS 456:2000 cl. 20; IS 1904:2021 cl. 17.1","Numbers in qa/act8_checks.py"]
});

NAGAR.q(8,{
t:"Why does the tank on the hill weep?",short:"Water tanks",
sub:"Classification; design for crack control (IS 3370); circular tanks with flexible and rigid bases; hoop tension; permissible stresses; rectangular and Intze tanks; staging",
builds:`<a href="#act5-q12">5.12 Thin cylinders</a>, <a href="#act1-q9">1.9 Vibration</a>`,leads:`12 Water supply`,
walk:{photo:"a8-tankleak",place:"The water tank on the hill",sk:"tankleak",why:["poor engineering","bad materials"],sees:"The ground-level circular tank on the hill has damp streaks running down its outer face, with white salt deposits along fine vertical cracks. The water inside has been leaking out for years."},
talk:[
["n","The tank on the hill. Deivyanshuu touches the wet streaks on its wall; they taste of lime."],
["d","It hasn't broken. It's weeping."],
["v","A tank's wall is a ring stretched by the water, like the pipe in 5.12. Ordinary buildings are allowed to crack; the steel takes the tension. A tank may not crack enough to leak. So its concrete must carry the tension without opening, and its steel must be kept at low stress."],
["d","So we design it more gently."],
["v","Lower steel stresses, denser concrete, a minimum thickness. The water will tell you if you were careless."]],
feeling:`<p>Water pushes outward on a circular wall with a pressure that grows with depth; the wall resists as a ring in tension (hoop tension). Where the wall is fixed to the base slab, the bottom cannot expand freely, so it also bends vertically. Liquid-retaining design keeps cracks small: low steel stresses, minimum steel, dense M30 concrete, and a check that the concrete's own tensile stress stays within limits.</p>`,
voice:{who:"The tank on the hill speaks",text:`<p>I held the town's water for thirty years. My concrete was thin and porous, and my steel was worked hard; every crack let a little of the water through. Make me thicker and kinder to my steel, and I will keep every drop.</p>`},
theory:`<h4>Classification</h4>
<p>By position (resting on ground, underground, elevated) and shape (circular, rectangular, Intze). Base joints: flexible (wall free to slide: pure hoop tension), rigid (wall fixed: hoop tension plus vertical bending near the base).</p>
<h4>Circular tank, flexible base</h4>
<div class="eq">Hoop tension at depth H: T = γ<sub>w</sub>HD/2 per unit height<br>A<sub>st</sub> = T/σ<sub>st</sub><br>concrete check: T/[1000t + (m − 1)A<sub>st</sub>] ≤ σ<sub>ct</sub></div>
<h4>Design values (IS 3370:2009)</h4>
<p>Part 1, Table 1: reinforced concrete tanks need minimum M30, cement ≥ 320 kg/m³, w/c ≤ 0.45. Part 2, Tables 1 and 4 (working stress method): steel stress in HYSD bars 130 N/mm² (mild steel 115); concrete direct tension M25 1.3 and M30 1.5 N/mm², bending tension 1.8 and 2.0 N/mm². Minimum steel (cl. 8.1.1): 0.35 % of each surface zone with deformed bars, or 0.24 % if no dimension is over 15 m. Limit state design is also allowed, with cracks no wider than 0.2 mm (cl. 4.4.1.2).</p>
<h4>Rectangular and Intze tanks; staging</h4>
<p>Rectangular walls bend as plates fixed at the edges (moment coefficients). The Intze tank's conical bottom balances the outward thrust of the bottom dome, reducing the ring beam's force. Elevated tanks on frame or shaft staging are designed for wind and earthquake with the tank full and empty (8.11; 1.9).</p>
<p class="trap"><b>Exam traps.</b> Hoop tension is resisted by steel alone in design; the concrete is checked for cracking. Rigid-base walls need vertical bending steel near the base. Tanks are checked both full and empty.</p>`,
solved:[
{t:"The new tank on the hill",level:"main",given:"Circular tank, diameter 10 m, water depth 4 m, flexible base; M30 (m = 280/30 = 9.33); HYSD bars.",req:"Hoop steel at the base and a minimum wall thickness for crack control.",assume:"γ<sub>w</sub> = 9.81 kN/m³; σ<sub>st</sub> = 130 N/mm², σ<sub>ct</sub> = 1.5 N/mm² (IS 3370 Part 2:2009, Tables 1 and 4).",eq:"T = γ<sub>w</sub>HD/2",rows:[["T at the base","9.81 × 4 × 10/2","196.2 kN/m"],["A<sub>st</sub>","196 200/130","1509 mm²/m"],["Provide","12 mm at 140 mm, each face","1616 mm²/m"],["t from σ<sub>ct</sub>","(196 200/1.5 − 8.33 × 1616)/1000","117 mm"],["Adopt","practical minimum, room for two layers and cover","150–200 mm"]],answer:"Hoop steel 12 mm at 140 mm on each face near the base (reducing upward with depth); wall at least 150 mm.",meaning:"The steel is held to 130 N/mm², about a third of its design strength, so that cracks stay hairline.",mistakes:"Designing hoop steel at 0.87f<sub>y</sub> as in a building."}],
apply:`<div class="apply">
<p><span class="tag mand">Code requires</span>IS 3370 Parts 1 and 2:2009, values above.</p>
<p><span class="tag rec">Good practice</span>Fill slowly the first time and check for leaks; cure for an extended period; waterstops at all joints.</p>
<p><span class="tag acad">Academic simplification</span>Flexible-base walls are idealised as pure rings; real bases are partly restrained.</p></div>`,
code:[],
stops:`The tank does not "keep every drop" by care alone: leakage is governed by crack width, which depends on the steel stress and bar spacing the designer chooses.`,
practice:[
{level:"basic",q:"Hoop tension in a circular tank wall at depth H is:",o:["γ<sub>w</sub>H²/2","γ<sub>w</sub>HD/2","γ<sub>w</sub>HD","γ<sub>w</sub>H/D"],a:1,w:"Thin cylinder (5.12)."},
{level:"basic",q:"By IS 3370 (Part 2):2009, the permissible stress in HYSD bars for liquid-retaining structures is:",o:["115","130","150","230"],a:1,w:"Low stress for crack control.",src:"PW Miscellaneous DPP Q8 (key 130 N/mm²)"},
{level:"pre",q:"Minimum grade of concrete for RCC water-retaining structures as per IS 3370 Part 1:2009:",o:["M20","M25","M30","M35"],a:2,w:"Companion guide, Table 1."},
{level:"pre",q:"In a circular tank with a rigid (fixed) base, the wall near the base resists:",o:["Hoop tension only","Bending only","Hoop tension and vertical bending","Shear only"],a:2,w:"The base restrains radial movement."},
{level:"pre",q:"The conical bottom of an Intze tank is provided mainly to:",o:["Increase capacity","Balance the horizontal thrust of the bottom dome on the ring beam","Reduce leakage","Improve appearance"],a:1,w:"Classic Intze proportioning."},
{level:"main",ar:true,q:"Assertion (A): Liquid-retaining structures are designed with low permissible steel stresses. Reason (R): Crack widths increase with steel stress.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"Serviceability governs."}],
remember:["T = γ_w H D/2; A_st = T/σ_st.","Crack check: T/[1000t + (m − 1) A_st] ≤ σ_ct.","IS 3370:2009: M30 min, σ_st 130 (HYSD), σ_ct 1.5 (M30).","Rigid base: hoop + vertical bending.","Check full and empty."],
formulas:[["Hoop tension","T = γ_w H D/2"],["Concrete tension check","σ = T/[1000t + (m − 1) A_st]"]],
sources:["Companion guide: IS 3370 (Part 1):2009 Table 1","PW; RCC; Miscellaneous 03–04 (class notes); Miscellaneous DPP Q6, Q8","Numbers in qa/act8_checks.py"]
});
