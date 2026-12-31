/* Act 9: The skeleton in steel: chapters 9.1–9.4
   Numbers: _build/curriculum/qa/act9_checks.py; QA: _build/curriculum/qa/act9.md */
NAGAR.add(9,{
prologue:`<p>Some of Tripura's needs are too long or too heavy for concrete: the new market shed must span 24 m without a column, the workshop needs a crane, and the water tower's frame must be light. That is work for steel.</p>
<p>Steel is strong in tension and compression alike, and ductile; but it is thin, so it buckles, and it rusts, and it is only as good as its joints. Bhagavān Viśvakarmā walks Deivyanshuu through the town's steel failures: a snapped railing, a fallen canopy truss, a broken hanger, a buckled tower leg, a twisted beam, a crane girder, a roof lifted by the wind, and a workshop frame. "In concrete the material is the problem," He says. "In steel it is the joints and the buckling."</p>
<p class="small" style="margin-top:24px">ESE Paper I "Design of Steel Structures": properties and limit state principles, connections, tension and compression members, beams and beam–columns, plate and gantry girders, industrial roofs, plastic analysis. IS 800:2007 is quoted from page images; IS 875 Part 3:2015 from its text on disk; crane impact allowances from the PW class notes (labelled).</p>`
});

NAGAR.q(9,{
t:"Why did the railing snap instead of bending?",short:"Steel, limit states and section classes",
sub:"Structural steel grades and properties; IS 800 limit state design: partial safety factors; section classification (plastic, compact, semi-compact, slender); design strengths of a section; working stress method (IS 800 Section 11) for comparison",
builds:`4.8 Steel as a material, <a href="#act5-q1">5.1 Stress and strain</a>`,leads:`<a href="#act9-q2">9.2 Connections</a>`,
walk:{photo:"a9-schenectady",place:"The canal bridge railing",sk:"railing",why:["bad materials","corruption"],sees:"A steel railing post on the canal bridge has snapped clean at its base with almost no bending, the break grey and granular. It was rerolled scrap of unknown grade, bought cheap."},
talk:[
["n","The canal bridge. A railing post lies in the grass; its stump on the deck shows a crystalline grey face."],
["d","Steel is supposed to bend before it breaks."],
["v","Good structural steel does: it yields, stretches by twenty per cent, and warns. This was rerolled scrap: impure, of no known grade, and brittle. It broke like cast iron when a cart struck it."],
["d","So the grade matters as much as the size."],
["v","The grade fixes f<sub>y</sub> and f<sub>u</sub>, and the code's partial factors assume a tested material. Then the shape of the section decides whether it can reach its full plastic strength before a thin part buckles. Let's take both in turn."]],
feeling:`<p>Structural steel yields at a definite stress and then flows: that ductility lets connections share load, lets beams form hinges (9.8), and gives warning. The limit state method divides strengths by partial factors (1.10 for yielding and buckling, 1.25 for rupture) and multiplies loads by load factors. Thin plates in compression buckle locally before the steel yields; the section's classification tells you how much of its strength you can use.</p>`,
voice:{who:"The railing post speaks",text:`<p>I was melted from rusted scrap and rolled without a test. I looked like steel. When the cart struck me, I had no stretch to give. Buy steel with its certificate.</p>`},
theory:`<p>This part is for looking things up. The lesson above shows where the numbers come from.</p>
<h4>The steel</h4>
<p>E250 yields at f<sub>y</sub> = 250 and breaks at f<sub>u</sub> = 410 N/mm². For every grade E = 200 000 N/mm², it weighs 7850 kg/m³ and gets longer by 12 × 10⁻⁶ for each degree. For stronger steels, multiply all width limits by ε = √(250/f<sub>y</sub>).</p>
<h4>Safety factors (IS 800, Table 5)</h4>
<ul class="plain"><li>γ<sub>m0</sub> = 1.10 for yielding and buckling, γ<sub>m1</sub> = 1.25 for breaking.</li><li>Bolts 1.25. Welds 1.25 in the shop and 1.50 on site.</li><li>Loads: 1.5 for dead and imposed load, 1.2 if wind or an earthquake comes on top (Table 4).</li></ul>
<h4>Classes of sections (Table 2)</h4>
<ul class="plain"><li>Plastic: reaches the full moment and can turn there like a hinge.</li><li>Compact: reaches it, but can't turn far.</li><li>Semi-compact: only the outermost fibre yields.</li><li>Slender: a part buckles before that.</li></ul>
<p>The limits stand in the table of the lesson. [[classes]] shows how the four behave. The worst part of a section decides for all of it.</p>
<h4>Strength of a beam that can't roll over</h4>
<div class="eq">M<sub>d</sub> = β<sub>b</sub>Z<sub>p</sub>f<sub>y</sub>/γ<sub>m0</sub><br>V<sub>d</sub> = A<sub>v</sub>f<sub>yw</sub>/(√3 γ<sub>m0</sub>)</div>
<ul class="plain"><li>β<sub>b</sub> is 1 for plastic and compact sections and Z<sub>e</sub>/Z<sub>p</sub> for semi-compact ones. For a beam on two supports, M<sub>d</sub> may not be more than 1.2Z<sub>e</sub>f<sub>y</sub>/γ<sub>m0</sub>.</li><li>For a rolled I-beam A<sub>v</sub> = ht<sub>w</sub>, the depth times the thickness of the web.</li></ul>
<h4>The old method</h4>
<p>IS 800 still contains the working stress method in its section 11. There the stresses under the everyday load stay below allowed values.</p>
<p class="trap"><b>Where people slip in the exam.</b> The factor for yielding is 1.10 here and 1.15 for the bars in concrete. The section is as good as its worst part. And strong steel needs thicker plates to stay plastic, because ε gets smaller.</p>`,
solved:[
{t:"What can this I-section carry?",level:"main",given:"300 mm deep, flanges 140 × 12.4 mm, web 7.5 mm, E250. The roundings are left out.",req:"Its class, Z<sub>p</sub>, Z<sub>e</sub>, M<sub>d</sub> and V<sub>d</sub>.",assume:"It can't roll over, and the shear is small.",eq:"Z<sub>p</sub> = b<sub>f</sub>t<sub>f</sub>(h − t<sub>f</sub>) + t<sub>w</sub>d²/4<br>M<sub>d</sub> = Z<sub>p</sub>f<sub>y</sub>/γ<sub>m0</sub>",
rows:[["<b>Flange.</b> 70 mm stick out","(70 mm)/(12.4 mm)","5.6, less than 9.4: plastic"],["<b>Web.</b> Its depth is 300 − 2 × 12.4 = 275.2 mm","(275.2 mm)/(7.5 mm)","36.7, less than 84: plastic"],["<b>When all of it yields</b> ([[plastic]])","140 × 12.4 × 287.6 + 7.5 × 275.2²/4","Z<sub>p</sub> = 641 300 mm³"],["<b>Second moment of area</b>","(140 × 300³ − 132.5 × 275.2³)/12","84.9 × 10⁶ mm⁴"],["<b>When only the edge yields</b>","84.9 × 10⁶/150","Z<sub>e</sub> = 566 000 mm³"],["<b>Reserve</b>","641.3/566","1.13"],["<b>Moment</b>","641 300 × 250/1.10","145.7 kN·m"],["<b>Upper limit</b> for two supports","1.2 × 566 000 × 250/1.10","154 kN·m ✓"],["<b>Shear</b>","300 × 7.5 × 250/(√3 × 1.10)","295 kN"]],
answer:"A plastic section with M<sub>d</sub> = 145.7 kN·m and V<sub>d</sub> = 295 kN.",meaning:"You'll need these numbers again in chapter 9.5. There the same beam isn't held at its top flange and loses more than half.",mistakes:"People use Z<sub>e</sub> for a plastic section. Then 13 % of its strength are given away. Or they take 1.15 from the concrete code."}],
apply:`<div class="apply">
<p><span class="tag mand">Code requires</span>IS 800 gives the safety factors in Table 5, the limits of the classes in Table 2, the moment in cl. 8.2.1.2 and the shear in cl. 8.4. You find the wording under "The code says".</p>
<p><span class="tag rec">Good practice</span>Buy steel with a certificate from the mill, and compare the number on it with the one on the steel. Don't accept steel that was rolled again from scrap (Acts 4 and 14).</p>
<p><span class="tag acad">Academic simplification</span>We assume that steel stays at f<sub>y</sub> once it yields. In truth it gets stronger again later. That's a reserve that we don't count.</p></div>`,
code:[{cite:"IS 800:2007, Table 5 (page image, p. 30)",kind:"mandatory",text:`<p>γ<sub>m0</sub>: resistance governed by yielding 1.10; resistance of member to buckling 1.10. γ<sub>m1</sub>: resistance governed by ultimate stress 1.25. Connections (shop / field): bolts, friction type 1.25 / 1.25; bearing type 1.25 / 1.25; rivets 1.25 / 1.25; welds 1.25 / 1.50.</p>`},
{cite:"IS 800:2007, cl. 8.2.1.2 and 8.4.1 (page images, pp. 53, 59)",kind:"mandatory",text:`<p>8.2.1.2: "When the factored design shear force does not exceed 0.6 V<sub>d</sub> … the design bending strength, M<sub>d</sub> shall be taken as: M<sub>d</sub> = β<sub>b</sub> Z<sub>p</sub> f<sub>y</sub> / γ<sub>m0</sub>. To avoid irreversible deformation under serviceability loads, M<sub>d</sub> shall be less than 1.2 Z<sub>e</sub> f<sub>y</sub> / γ<sub>m0</sub> in case of simply supported and 1.5 Z<sub>e</sub> f<sub>y</sub> / γ<sub>m0</sub> in cantilever beams; where β<sub>b</sub> = 1.0 for plastic and compact sections; β<sub>b</sub> = Z<sub>e</sub>/Z<sub>p</sub> for semi-compact sections." 8.4.1: V<sub>p</sub> = A<sub>v</sub>f<sub>yw</sub>/√3; shear area for hot-rolled I sections in major-axis bending h t<sub>w</sub>.</p>`}],
stops:`Steel does not "give" or withhold stretch by will: brittleness comes from impurities, grain structure and temperature. Ductility is a tested property, which is why certificates matter.`,
practice:[
{level:"basic",q:"γ<sub>m0</sub> in IS 800:2007 is:",o:["1.00","1.10","1.15","1.25"],a:1,w:"Table 5.",src:"IS 800:2007 Table 5"},
{level:"basic",q:"Partial safety factor for field welds:",o:["1.10","1.25","1.50","1.15"],a:2,w:"Table 5.",src:"IS 800:2007 Table 5"},
{level:"pre",q:"A rolled I-section with flange outstand b/t<sub>f</sub> = 10 (E250) is:",o:["Plastic","Compact","Semi-compact","Slender"],a:1,w:"9.4 < 10 ≤ 10.5."},
{level:"pre",q:"ε for steel with f<sub>y</sub> = 350 N/mm² is:",o:["1.0","0.845","1.18","0.714"],a:1,w:"ε = √(250/f<sub>y</sub>) = √((250 N/mm²)/(350 N/mm²)) = 0.845."},
{level:"pre",q:"For a semi-compact section, β<sub>b</sub> equals:",o:["1.0","Z<sub>p</sub>/Z<sub>e</sub>","Z<sub>e</sub>/Z<sub>p</sub>","0.9"],a:2,w:"cl. 8.2.1.2."},
{level:"main",ar:true,q:"Assertion (A): Plastic analysis may be used only with plastic sections at hinge locations. Reason (R): Only plastic sections can sustain the rotation needed for moment redistribution.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"Class 1 definition."}],
remember:["E250: f_y = 250, f_u = 410 N/mm². E = 200 000 N/mm².", "Factors: 1.10 for yielding, 1.25 for breaking and for bolts, welds 1.25 in the shop and 1.50 on site.", "Flange that sticks out: 9.4, 10.5 and 15.7. Web: 84, 105 and 126. For other steels times ε = √(250/f_y).", "M_d = β_b Z_p f_y/γ_m0, on two supports at most 1.2 Z_e f_y/γ_m0.", "V_d = h t_w f_y/(√3 γ_m0)."],
formulas:[["Bending strength","M_d = β_b Z_p f_y/γ_m0"],["Shear strength","V_d = A_v f_yw/(√3 γ_m0)"],["ε","√(250/f_y)"],["Z_p of I","b_f t_f(h − t_f) + t_w d²/4"]],
sources:["IS 800:2007 Table 2, Table 5, cl. 8.2.1.2, 8.4 (page images)","PW; Steel; General Design Considerations (class notes)","Numbers in qa/act9_checks.py"]
});

NAGAR.q(9,{
t:"Why did the bus-stand canopy fall?",short:"Bolted and welded connections",
sub:"Bolts: ordinary and HSFG, bearing and friction joints; shear, bearing and tension capacity; spacing and edge distance; long joints; eccentric connections (in-plane); fillet and butt welds: throat and strength; eccentric welded joints",
builds:`<a href="#act5-q5">5.5 Shear</a>, <a href="#act5-q8">5.8 Torsion</a>, <a href="#act9-q1">9.1</a>`,leads:`<a href="#act9-q3">9.3 Tension members</a>`,
walk:{place:"The bus stand",sk:"truss",why:["corruption","poor engineering"],sees:"The bus-stand canopy truss lies on the platform. At its support gusset, two of the four bolt holes are empty; the remaining bolts are bent and their holes stretched into ovals."},
talk:[
["n","The bus stand. The canopy's truss lies across the benches; Deivyanshuu kneels at its end plate."],
["d","Four holes, two bolts. And these holes are not round any more."],
["v","Each bolt can fail by being cut across (shear) or by crushing the plate around it (bearing). With half the bolts missing, those two carried double. They sheared partly and tore the holes into ovals until the truss slid off."],
["d","A whole roof hanging on the strength of two little cylinders."],
["v","Every steel structure hangs on its joints. Design them for the force, count them on site."]],
feeling:`<p>A bolted joint passes force from plate to plate through the bolts in shear, or in friction-grip (HSFG) joints through the clamping friction itself. Each bolt's capacity is the lesser of its shear strength and the bearing strength of the thinnest plate around it. When the load is off-centre, the bolt group also twists, and the bolt farthest from the centroid carries the most. Welds join by fusion; a fillet weld is checked on its throat.</p>`,
voice:{who:"A bus-stand bolt speaks",text:`<p>We were meant to be four. Two of us held a roof meant for four, through every monsoon wind, until the plate around me stretched and I bent. Count us before you hang a roof on us.</p>`},
theory:`<p>This part is for looking things up. The lesson above explains each case with numbers.</p>
<h4>A bolt that's cut across, or crushes the plate (IS 800, cl. 10.3)</h4>
<div class="eq">V<sub>dsb</sub> = f<sub>ub</sub>(n<sub>n</sub>A<sub>nb</sub> + n<sub>s</sub>A<sub>sb</sub>)/(√3 γ<sub>mb</sub>)<br>V<sub>dpb</sub> = 2.5k<sub>b</sub>dtf<sub>u</sub>/γ<sub>mb</sub></div>
<ul class="plain"><li>f<sub>ub</sub> is the breaking stress of the bolt. n<sub>n</sub> and n<sub>s</sub> count the cuts through the thread and through the shank, A<sub>nb</sub> and A<sub>sb</sub> are the areas there. For a bolt of 20 mm they're 245 and 314 mm².</li>
<li>k<sub>b</sub> is the smallest of e/(3d₀), p/(3d₀) − 0.25, f<sub>ub</sub>/f<sub>u</sub> and 1. [[dist92]] shows e, p and d₀.</li>
<li>The smaller of the two strengths counts. It's called the bolt value.</li>
<li>Take less if the joint is longer than 15d, if the plates together are thicker than 5d, or if packing plates are thicker than 6 mm.</li>
<li>Pull along the bolt: 0.9f<sub>ub</sub>A<sub>nb</sub>/1.25, at most f<sub>yb</sub>A<sub>sb</sub>/1.10.</li>
<li>Bolts that grip: μnKF₀/1.25, with F₀ = 0.7f<sub>ub</sub>A<sub>nb</sub>. They don't slip, so they're good for loads that go back and forth.</li></ul>
<h4>A load beside the bolts</h4>
<p>Each bolt gets P/n. From the turning it also gets Mr/Σr², at a right angle to the line from the centre. Add the two as arrows. The bolt that's far from the centre, on the side of the load, gets the most ([[ecc]]).</p>
<h4>Welds (cl. 10.5)</h4>
<ul class="plain"><li>Fillet weld: throat 0.7 times the size, strength f<sub>u</sub>/(√3γ<sub>mw</sub>) on the throat.</li>
<li>Butt weld: like the plate itself, with the throat as its thickness.</li>
<li>If a weld is longer than 150 throats, multiply by 1.2 − 0.2 × length/(150 × throat).</li></ul>
<p class="trap"><b>Where people slip in the exam.</b> Look where the thread lies: with the thread in the cut, only the smaller area counts. In the weld formula use the smaller f<sub>u</sub> of weld and plate. And in a joint that's turned, add the forces as arrows and not as numbers.</p>`,
deriv:[{t:"Torsional force on a bolt",open:true,steps:["Assume the plate rotates rigidly about the group centroid by a small angle θ; bolt i deforms by r<sub>i</sub>θ, so its force F<sub>i</sub> = kr<sub>i</sub>θ, perpendicular to r<sub>i</sub>.","Moment equilibrium: M = ΣF<sub>i</sub>r<sub>i</sub> = kθΣr<sub>i</sub>².","So F<sub>i</sub> = Mr<sub>i</sub>/Σr²; components Fy/Σr² and Fx/Σr²."],res:"F = Mr/Σr²"}],
sim:{name:"boltgroup",title:"twist the bracket",cap:"Six-bolt bracket (two columns at 100 mm gauge, three rows at 75 mm pitch). Move the load and its eccentricity; the arrows show each bolt's resultant force."},
solved:[
{t:"The end joint of the canopy",level:"main",given:"Two plates of 12 mm lie on each other. Bolts of 20 mm, grade 4.6, with the thread in the cut. Hole 22 mm, end distance 40, pitch 60 mm. The pull is 300 kN with the factor.",req:"What one bolt can take, and how many you need.",assume:"f<sub>ub</sub> = 400, f<sub>u</sub> = 410 N/mm².",eq:"V<sub>dsb</sub> = f<sub>ub</sub>A<sub>nb</sub>/(√3γ<sub>mb</sub>)<br>V<sub>dpb</sub> = 2.5k<sub>b</sub>dtf<sub>u</sub>/γ<sub>mb</sub>",
rows:[["<b>Bolt cut across</b> ([[boltfail]])","400 × 245/(√3 × 1.25)","45.3 kN"],["<b>Factor k<sub>b</sub>:</b> the smallest of the four","40/66; 60/66 − 0.25; 400/410; 1","0.606"],["<b>Plate crushed</b>","2.5 × 0.606 × 20 × 12 × 410/1.25","119 kN"],["<b>The smaller one counts</b>","min(45.3, 119)","45.3 kN"],["<b>Number of bolts</b>","300/45.3","6.6, so 8 in two rows"]],
answer:"45.3 kN for each bolt, and 8 bolts.",meaning:"At the bus stand half of the bolts were missing. Each of the others got nearly twice what it could take.",mistakes:"People use the full area of 314 mm². The thread lies in the cut, so only 245 mm² are there."},
{t:"A bolt that's cut in two places",level:"pre",given:"A plate of 14 mm between two of 8 mm. Bolt of 18 mm, grade 4.6, both cuts through the full shank. k<sub>b</sub> = 0.5.",req:"What the bolt can take.",assume:"The thinner side decides: 14 mm against 8 + 8 = 16.",eq:"V<sub>dsb</sub> = 2f<sub>ub</sub>A<sub>sb</sub>/(√3γ<sub>mb</sub>)",
rows:[["<b>Area of the shank</b>","(π/4) × (18 mm)²","254.5 mm²"],["<b>Cut in two places</b>","(2 × 400 N/mm² × 254.5 mm²)/(√3 × 1.25) = 94 000 N","94.0 kN"],["<b>Inner plate crushed</b>","(2.5 × 0.5 × 18 mm × 14 mm × 410 N/mm²)/1.25 = 103 000 N","103 kN"],["<b>The smaller one counts</b>","94.0 kN is less than 103 kN","94.0 kN"]],
answer:"94.0 kN.",meaning:"With two cuts the bolt is twice as strong. Then the plate is nearly as weak as the bolt.",mistakes:"People take 16 mm for the plate. The inner one is thinner, so it's crushed first."},
{t:"A bracket with the load beside the bolts",level:"main",given:"Six bolts, 50 mm to the left and right of the centre and 0 or 75 mm up and down. 100 kN press down, 200 mm beside the centre.",req:"The force on the worst bolt.",assume:"All bolts are alike.",eq:"F = Per/Σr²",
rows:[["<b>Equal share,</b> straight down","(100 kN)/6","16.7 kN"],["<b>Sum of the squared distances</b>","6 × (50 mm)² + 4 × (75 mm)²","37 500 mm²"],["<b>From turning,</b> sideways at the corner","(100 kN × 200 mm × 75 mm)/(37 500 mm²)","40 kN"],["<b>From turning,</b> down at the corner","(100 kN × 200 mm × 50 mm)/(37 500 mm²)","26.7 kN"],["<b>Together</b> as arrows ([[ecc]])","√[40² + (16.7 + 26.7)²]","59 kN"]],
answer:"59 kN on the corner bolt on the side of the load.",meaning:"That's three and a half times the average. This bolt decides how large all of them must be.",mistakes:"People add 16.7 + 40 + 26.7 = 83 kN. Down and sideways are different directions, so they go under a root."},
{t:"A weld made in the shop",level:"pre",given:"A fillet weld of 6 mm, made in the shop, for a pull of 300 kN with the factor.",req:"How long it must be.",assume:"f<sub>u</sub> = 410 N/mm² for weld and plate.",eq:"strength for each mm = 0.7 × size × f<sub>u</sub>/(√3γ<sub>mw</sub>)",
rows:[["<b>Stress</b> that the weld can take","(410 N/mm²)/(√3 × 1.25)","189 N/mm²"],["<b>For each mm</b> of length","0.7 × 6 mm × 189.4 N/mm²","795 N/mm"],["<b>Length</b>","(300 000 N)/(795 N/mm)","377 mm"]],
answer:"380 mm, and the ends in addition.",meaning:"On site the factor is 1.5, and you'd need 453 mm.",mistakes:"People use the size of 6 mm instead of the throat of 4.2. The weld breaks where it's thinnest."}],
apply:`<div class="apply">
<p><span class="tag mand">Code requires</span>IS 800 gives the bolts in cl. 10.3.3 and 10.3.4 and the welds in cl. 10.5.7. You find the wording under "The code says".</p>
<p><span class="tag rec">Good practice</span>Mark every bolt when it's tight, and count them against the drawing. Where loads go back and forth, use bolts that grip.</p>
<p><span class="tag acad">Academic simplification</span>The way we share the turning among the bolts is on the safe side. A more exact method looks for the point about which the group really turns.</p></div>`,
code:[{cite:"IS 800:2007, cl. 10.3.3, 10.3.4 (page image, p. 75)",kind:"mandatory",text:`<p>10.3.3: "V<sub>dsb</sub> = V<sub>nsb</sub>/γ<sub>mb</sub> … V<sub>nsb</sub> = (f<sub>u</sub>/√3)(n<sub>n</sub>A<sub>nb</sub> + n<sub>s</sub>A<sub>sb</sub>)." 10.3.4: "V<sub>dpb</sub> = V<sub>npb</sub>/γ<sub>mb</sub> … V<sub>npb</sub> = nominal bearing strength of a bolt = 2.5 k<sub>b</sub> d t f<sub>u</sub>, where k<sub>b</sub> is smaller of e/3d<sub>0</sub>, p/3d<sub>0</sub> − 0.25, f<sub>ub</sub>/f<sub>u</sub>, 1.0."</p>`},
{cite:"IS 800:2007, cl. 10.5.7.1.1, 10.5.7.2 (page image, p. 79)",kind:"mandatory",text:`<p>"Design strength of a fillet weld, f<sub>wd</sub> shall be based on its throat area and shall be given by: f<sub>wd</sub> = f<sub>wn</sub>/γ<sub>mw</sub>, where f<sub>wn</sub> = f<sub>u</sub>/√3, f<sub>u</sub> = smaller of the ultimate stress of the weld or of the parent metal." 10.5.7.2: site welds "using a partial safety factor γ<sub>mw</sub> of 1.5."</p>`}],
stops:`Bolts do not "hold through every wind" by endurance. Each cycle above capacity yielded the plate around them a little more (bearing), until the deformation let the joint slip apart.`,
practice:[
{level:"basic",q:"The design shear strength of an M20 grade 4.6 bolt in single shear through the threads (A<sub>nb</sub> = 245 mm²) is about:",o:["45.3 kN","56.6 kN","72.9 kN","100.8 kN"],a:0,w:"V = f<sub>ub</sub> A<sub>nb</sub>/(√3 × 1.25) = (400 N/mm² × 245 mm²)/(√3 × 1.25) = 45 300 N = 45.3 kN."},
{level:"basic",q:"In the bearing formula, k<sub>b</sub> is the smaller of e/3d<sub>0</sub>, p/3d<sub>0</sub> − 0.25, f<sub>ub</sub>/f<sub>u</sub> and:",o:["0.5","0.8","1.0","2.5"],a:2,w:"cl. 10.3.4.",src:"IS 800:2007 cl. 10.3.4"},
{level:"pre",q:"Throat thickness of a 10 mm fillet weld with 90° fusion faces:",o:["5 mm","7 mm","10 mm","14 mm"],a:1,w:"Throat = 0.7 × size = 0.7 × 10 mm = 7 mm."},
{level:"pre",q:"In an eccentrically loaded bolt group, the torsional force on a bolt is proportional to:",o:["1/r","r","r²","Constant"],a:1,w:"F = Mr/Σr²."},
{level:"pre",q:"HSFG bolts in a friction-type joint are preferred where:",o:["Loads are static only","Loads reverse or cause fatigue","Bolts are cheap","Bearing governs"],a:1,w:"No slip."},
{level:"main",ar:true,q:"Assertion (A): The design strength of field welds is lower than that of shop welds. Reason (R): Field welding conditions are less controlled.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"γ<sub>mw</sub> 1.5 vs 1.25."}],
remember:["Bolt cut across: V_dsb = f_ub(n_n A_nb + n_s A_sb)/(√3 γ_mb). Plate crushed: V_dpb = 2.5 k_b d t f_u/γ_mb. The smaller one counts.", "k_b is the smallest of e/(3 d_0), p/(3 d_0) − 0.25, f_ub/f_u and 1.", "Load beside the bolts: P/n and M r/Σr², added as arrows.", "Fillet weld: throat 0.7 s, stress f_u/(√3 γ_mw), with 1.25 in the shop and 1.5 on site."],
formulas:[["Bolt shear","V_dsb = f_ub(n_n A_nb + n_s A_sb)/(√3 γ_mb)"],["Bolt bearing","V_dpb = 2.5k_b d t f_u/γ_mb"],["Eccentric group","F = Mr/Σr²"],["Fillet weld","f_wd = f_u/(√3 γ_mw)"]],
sources:["IS 800:2007 cl. 10.3, 10.5 (page images)","PW; Steel; Bolted Connection 01–04, Welded Connection 01–02 (class notes); Bolted DPP (45.26 kN option)","Numbers in qa/act9_checks.py"]
});

NAGAR.q(9,{
t:"Why did the walkway hanger break at its end?",short:"Tension members",
sub:"Yielding of the gross section; rupture of the net section; staggered holes; shear lag in angles; block shear; slenderness limits; lug angles",
builds:`<a href="#act9-q2">9.2 Connections</a>, <a href="#act1-q6">1.6 Trusses</a>`,leads:`<a href="#act9-q7">9.7 Roof trusses</a>`,
walk:{place:"The school's covered walkway",sk:"pole",why:["poor engineering"],sees:"An angle hanger of the school's covered walkway has torn at its bolted end, along a jagged line through the bolt holes and around them; away from the joint the angle is perfectly straight and sound."},
talk:[
["n","The covered walkway. A torn angle dangles from the roof beam."],
["d","The member is fine everywhere except at the bolts."],
["v","A tension member is only as strong as its weakest cross-section, and that is at the holes: less steel, and the stress crowds around them. If the bolts are close to the end and the edge, a whole block of steel can tear out around them."],
["d","Three ways to fail: stretch the whole length, tear across the holes, or pull out a block."],
["v","And the design strength is the least of the three. Let's check this angle."]],
feeling:`<p>A tension member can stretch (yield) along its whole length, which is ductile and gives warning; or rupture across the net section at the bolts, which is sudden. In an angle connected by one leg, the outstanding leg is not fully effective near the joint (shear lag). Block shear tears out a chunk of the end along a shear plane and a tension plane.</p>`,
voice:{who:"The torn hanger speaks",text:`<p>My length was strong enough, but my end was cut with holes too near my edge. I tore there, around the bolts, in a little block. Give my end room.</p>`},
theory:`<p>This part is for looking things up. The lesson above explains the three ways ([[tension3]]). The smallest one counts.</p>
<h4>1. The whole member stretches</h4>
<div class="eq">T<sub>dg</sub> = A<sub>g</sub>f<sub>y</sub>/γ<sub>m0</sub></div>
<h4>2. It tears across the holes</h4>
<div class="eq">plate: T<sub>dn</sub> = 0.9A<sub>n</sub>f<sub>u</sub>/γ<sub>m1</sub><br>A<sub>n</sub> = [b − nd<sub>h</sub> + Σp²/(4g)]t<br>angle: T<sub>dn</sub> = 0.9A<sub>nc</sub>f<sub>u</sub>/γ<sub>m1</sub> + βA<sub>go</sub>f<sub>y</sub>/γ<sub>m0</sub><br>β = 1.4 − 0.076(w/t)(f<sub>y</sub>/f<sub>u</sub>)(b<sub>s</sub>/L<sub>c</sub>)</div>
<ul class="plain"><li>n is the number of holes on the line, d<sub>h</sub> the hole, p the step along the pull and g the step across. Try every line ([[stag93]]).</li>
<li>In an angle, A<sub>nc</sub> is the bolted leg without its holes and A<sub>go</sub> the free leg. β is at least 0.7 and at most 1.30 for E250.</li>
<li>For a first guess: αA<sub>n</sub>f<sub>u</sub>/γ<sub>m1</sub>, with α = 0.6 for one or two bolts, 0.7 for three and 0.8 for four or more.</li></ul>
<h4>3. A block comes out</h4>
<div class="eq">T<sub>db</sub> = A<sub>vg</sub>f<sub>y</sub>/(√3γ<sub>m0</sub>) + 0.9A<sub>tn</sub>f<sub>u</sub>/γ<sub>m1</sub><br>or T<sub>db</sub> = 0.9A<sub>vn</sub>f<sub>u</sub>/(√3γ<sub>m1</sub>) + A<sub>tg</sub>f<sub>y</sub>/γ<sub>m0</sub></div>
<p>The smaller one counts. v is the surface that's cut, along the pull. t is the one that's torn, across it. g is with the holes, n without ([[block93]]).</p>
<h4>How slender may it be? (Table 3)</h4>
<p>Length divided by the radius of gyration: 400 for a tie, 350 if wind or an earthquake can press it, 180 if other loads can press it.</p>
<p class="trap"><b>Where people slip in the exam.</b> The hole is 2 mm larger than a bolt of 16 to 24 mm. A slanted line gives p²/(4g) back. And in short joints the block is often the weakest, so never leave it out.</p>`,
deriv:[{t:"Why p²/4g",open:true,steps:["A zig-zag failure path is longer than a straight one, and its inclined part carries combined shear and tension.","Cochrane's empirical rule credits each inclined segment with an extra area p²t/4g.","So A<sub>n</sub> = [b − nd<sub>h</sub> + Σp²/4g]t, checked over all possible paths; the least governs."],res:"A_n = (b − n d_h + Σp²/4g)t"}],
solved:[
{t:"A plate with staggered holes",level:"pre",given:"A plate of 200 × 10 mm, E250. Bolts of 20 mm, holes of 22. Step along the pull 50 mm, across 60 mm.",req:"The smallest net area and the strength.",assume:"Two ways to tear: straight through 2 holes, or in a zigzag through 3.",eq:"A<sub>n</sub> = [b − nd<sub>h</sub> + Σp²/(4g)]t",
rows:[["<b>Straight line</b>","(200 mm − 2 × 22 mm) × 10 mm","1560 mm²"],["<b>Zigzag</b> with two slanted parts ([[stag93]])","[200 − 3 × 22 + 2 × 50²/(4 × 60)] × 10","1548 mm²"],["<b>It tears</b> along the smaller one","0.9 × 1548 × 410/1.25","457 kN"],["<b>It stretches</b>","200 × 10 × 250/1.10","454.5 kN"]],
answer:"454.5 kN. It stretches just before it tears.",meaning:"That's how it should be. The member gets longer and warns you.",mistakes:"People check only the straight line. The steel tries them all."},
{t:"The angle of the walkway",level:"main",given:"An angle of 100 × 75 × 10 mm, bolted at its long leg with four bolts of 20 mm in a row, 60 mm apart, 40 mm to the end and 40 mm to the edge. E250. Its area is 1650 mm² without the rounding.",req:"The strength in all three ways.",assume:"Holes of 22 mm.",eq:"T<sub>d</sub> = min(T<sub>dg</sub>, T<sub>dn</sub>, T<sub>db</sub>)",
rows:[["<b>It stretches</b>","(1650 mm² × 250 N/mm²)/1.10 = 375 000 N","375 kN"],["<b>Bolted leg</b> without a hole, free leg","(100 mm − 5 mm − 22 mm) × 10 mm; (75 mm − 5 mm) × 10 mm","730 mm² and 700 mm²"],["<b>β.</b> b<sub>s</sub> = 75 + 60 − 10 = 125 and L<sub>c</sub> = 3 × 60 = 180 mm","1.4 − 0.076 × (75/10) × (250/410) × (125/180)","1.16"],["<b>It tears</b>","(0.9 × 730 mm² × 410 N/mm²)/1.25 = 215.5 kN; (1.159 × 700 mm² × 250 N/mm²)/1.10 = 184.4 kN; 215.5 kN + 184.4 kN","400 kN"],["<b>Block, cut surface.</b> 40 + 180 = 220 mm long, with 3.5 holes","220 mm × 10 mm; (220 mm − 3.5 × 22 mm) × 10 mm","2200 mm² and 1430 mm²"],["<b>Block, torn surface.</b> 40 mm to the edge, with half a hole","40 mm × 10 mm; (40 mm − 11 mm) × 10 mm","400 mm² and 290 mm²"],["<b>Block, first sum</b>","(2200 mm² × 250 N/mm²)/(√3 × 1.10) = 288.7 kN; (0.9 × 290 mm² × 410 N/mm²)/1.25 = 85.6 kN; 288.7 kN + 85.6 kN","374 kN"],["<b>Block, second sum</b>","(0.9 × 1430 mm² × 410 N/mm²)/(√3 × 1.25) = 243.7 kN; (400 mm² × 250 N/mm²)/1.10 = 90.9 kN; 243.7 kN + 90.9 kN","335 kN"]],
answer:"335 kN. The block comes out first.",meaning:"The bolts sit too close to the edge. A little more steel there, and the angle would have reached 375 kN.",mistakes:"People stop after the first two ways. Here the third one is the weakest, and that's how the walkway fell."}],
apply:`<div class="apply">
<p><span class="tag mand">Code requires</span>IS 800 gives the three ways in cl. 6.2, 6.3 and 6.4, and the largest slenderness in Table 3. You find the wording under "The code says".</p>
<p><span class="tag rec">Good practice</span>If a tie gets blows, drill its holes and don't punch them. Keep the holes at least as far from the edge as the code asks, better a little more.</p>
<p><span class="tag acad">Academic simplification</span>Here the angles are calculated without their rounded corners. For a real design take the areas from the steel table.</p></div>`,
code:[{cite:"IS 800:2007, cl. 6.2, 6.3.1, 6.3.3, 6.4.1 (page images, pp. 32–34)",kind:"mandatory",text:`<p>6.2: T<sub>dg</sub> = A<sub>g</sub>f<sub>y</sub>/γ<sub>m0</sub>. 6.3.1: T<sub>dn</sub> = 0.9A<sub>n</sub>f<sub>u</sub>/γ<sub>m1</sub>, A<sub>n</sub> = [b − nd<sub>h</sub> + Σp<sub>si</sub>²/4g<sub>i</sub>]t. 6.3.3: "T<sub>dn</sub> = 0.9 A<sub>nc</sub> f<sub>u</sub>/γ<sub>m1</sub> + β A<sub>go</sub> f<sub>y</sub>/γ<sub>m0</sub>, where β = 1.4 − 0.076 (w/t)(f<sub>y</sub>/f<sub>u</sub>)(b<sub>s</sub>/L<sub>c</sub>) ≤ (f<sub>u</sub>γ<sub>m0</sub>/f<sub>y</sub>γ<sub>m1</sub>) ≥ 0.7." Amendment 1 (January 2012) changes the upper limit to 0.9f<sub>u</sub>γ<sub>m0</sub>/(f<sub>y</sub>γ<sub>m1</sub>). 6.4.1: T<sub>db</sub> = [A<sub>vg</sub>f<sub>y</sub>/(√3γ<sub>m0</sub>) + 0.9A<sub>tn</sub>f<sub>u</sub>/γ<sub>m1</sub>] or [0.9A<sub>vn</sub>f<sub>u</sub>/(√3γ<sub>m1</sub>) + A<sub>tg</sub>f<sub>y</sub>/γ<sub>m0</sub>], the smaller.</p>`}],
stops:`An end is not "given room" by kindness; the block-shear area grows with end distance and bolt pitch, and that area is what tore.`,
practice:[
{level:"basic",q:"The design tensile strength of a member is:",o:["Yielding of gross section","Rupture of net section","Block shear","The least of the three"],a:3,w:"cl. 6.1."},
{level:"basic",q:"Maximum slenderness ratio for a member normally in tension (no reversal):",o:["180","250","350","400"],a:3,w:"IS 800 Table 3."},
{level:"pre",q:"In the staggered-hole formula, each inclined segment adds:",o:["p²t/4g","g²t/4p","pt/4g","p²t/2g"],a:0,w:"cl. 6.3.1."},
{level:"pre",q:"For preliminary sizing of an angle with 3 bolts, α in T<sub>dn</sub> = αA<sub>n</sub>f<sub>u</sub>/γ<sub>m1</sub> is:",o:["0.6","0.7","0.8","0.9"],a:1,w:"cl. 6.3.3.",src:"IS 800:2007 cl. 6.3.3"},
{level:"pre",q:"Design strength by gross-section yielding of an angle 100 × 75 × 10 (A<sub>g</sub> 1650 mm², E250):",o:["330 kN","375 kN","412 kN","450 kN"],a:1,w:"T = A<sub>g</sub> f<sub>y</sub>/1.10 = (1650 mm² × 250 N/mm²)/1.10 = 375 000 N = 375 kN."},
{level:"main",ar:true,q:"Assertion (A): Shear lag reduces the efficiency of an angle connected through one leg. Reason (R): The outstanding leg's stress is transferred into the connected leg over a length, not instantly at the bolts.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"Hence β in cl. 6.3.3."}],
remember:["Three ways: it stretches A_g f_y/γ_m0, it tears 0.9 A_n f_u/γ_m1, a block comes out. The smallest one counts.", "A_n = (b − n d_h + Σp²/(4g)) t. Try every line.", "Angle: 0.9 A_nc f_u/γ_m1 + β A_go f_y/γ_m0. First guess α = 0.6, 0.7 or 0.8.", "Slenderness at most 400 for a tie, 350 if wind can press it, 180 if other loads can."],
formulas:[["Gross yielding","T_dg = A_g f_y/γ_m0"],["Net rupture","T_dn = 0.9 A_n f_u/γ_m1"],["Block shear","min[A_vg f_y/(√3 γ_m0) + 0.9 A_tn f_u/γ_m1, 0.9 A_vn f_u/(√3 γ_m1) + A_tg f_y/γ_m0]"]],
sources:["IS 800:2007 cl. 6 (page images)","PW; Steel; Tension Member 01–02 (class notes); Tension DPP","Numbers in qa/act9_checks.py"]
});

NAGAR.q(9,{
t:"Why did the water-tower leg fold?",short:"Compression members, built-up columns, bases",
sub:"Buckling classes and imperfection factors; design compressive stress; effective length; built-up columns, lacing and battens; column bases",
builds:`<a href="#act5-q11">5.11 Euler buckling</a>`,leads:`<a href="#act9-q5">9.5 Beam–columns</a>, <a href="#act9-q7">9.7 Trusses</a>`,
walk:{photo:"a9-towers",place:"The old steel water tower",sk:"tanksway",why:["poor engineering"],sees:"One leg of the old steel water tower has bowed sideways between its bracing levels. A diagonal brace that should have held it at mid-height lies rusted through on the ground."},
talk:[
["n","The old water tower. One leg curves out like a drawn bow."],
["d","It isn't crushed. It has bent sideways."],
["v","Buckling. A long slender strut fails not by crushing but by bowing, at a load that falls with the square of its free length (5.11). When the brace rotted away, this leg's free length doubled, and its capacity fell to a fraction."],
["d","So the brace carried almost nothing, but without it the leg failed."],
["v","Bracing is cheap strength. Real columns are never perfectly straight, so the code uses buckling curves that include imperfections. Let's compute both lengths."]],
feeling:`<p>Real columns have initial crookedness, residual stresses from rolling and welding, and accidental eccentricity, so they begin to bend from the start and fail below the Euler load. IS 800 groups sections into buckling classes a to d according to how sensitive they are, each with an imperfection factor α, and gives the design stress as a smooth curve between squash (short columns) and Euler buckling (long ones).</p>`,
voice:{who:"The water-tower leg speaks",text:`<p>With my brace I was a short, stiff column. When it rusted away, I was twice as long and a quarter as strong. I bowed as gently as I could. Brace me again.</p>`},
theory:`<p>This part is for looking things up. The lesson above goes through the steps with numbers.</p>
<h4>How much stress can a column take? (IS 800, cl. 7.1.2)</h4>
<div class="eq">f<sub>cc</sub> = π²E/(KL/r)²<br>λ = √(f<sub>y</sub>/f<sub>cc</sub>)<br>φ = 0.5[1 + α(λ − 0.2) + λ²]<br>f<sub>cd</sub> = (f<sub>y</sub>/γ<sub>m0</sub>)/[φ + √(φ² − λ²)]</div>
<ul class="plain"><li>KL is the effective length and r the radius of gyration. Take the direction with the larger KL/r.</li>
<li>f<sub>cc</sub> is Euler's stress. α says how crooked the section is: 0.21 for curve a, 0.34 for b, 0.49 for c and 0.76 for d ([[buckcurves]]).</li>
<li>Which curve belongs to which section stands in the table of the lesson (Table 10 of the code). Angles, channels, T-sections and columns made of several parts belong to c.</li>
<li>K is 0.65 if both ends are held, 0.8 if one is held and one hinged, 1.0 with two hinges and 2.0 with a free top.</li>
<li>KL/r may be at most 180.</li></ul>
<h4>Columns made of two parts</h4>
<p>Two channels or I-beams are joined by slanted bars (lacing) or by plates across (battens), as in [[laced94]]. The bars are calculated for a sideways force of 2.5 % of the load. Between two joints, each part must not buckle on its own.</p>
<h4>The plate below the column (cl. 7.4.3)</h4>
<div class="eq">t<sub>s</sub> = √[2.5w(a² − 0.3b²)γ<sub>m0</sub>/f<sub>y</sub>]</div>
<p>w is the pressure from below, a the longer and b the shorter part that sticks out ([[base94]]). The plate is never thinner than the flange.</p>
<p class="trap"><b>Where people slip in the exam.</b> Calculate KL/r for both directions and take the larger one. The λ of IS 800 isn't KL/r but the root of two stresses. And an angle always belongs to curve c.</p>`,
sim:{name:"buckle",title:"brace the leg",cap:"IS 800 design compressive stress f<sub>cd</sub> against slenderness KL/r for buckling classes a–d (E250). Move the slenderness and switch the class; the Euler curve is shown for comparison."},
solved:[
{t:"The leg of the tower, with and without its brace",level:"main",given:"A rolled I-section, 5600 mm², r = 30 mm in its weak direction. The brace holds it every 3 m. Curve b, α = 0.34, E250.",req:"The load it can carry, and the load if the brace is missing.",assume:"Hinges at both ends, K = 1.",eq:"f<sub>cd</sub> = (f<sub>y</sub>/1.10)/[φ + √(φ² − λ²)]<br>P<sub>d</sub> = Af<sub>cd</sub>",
rows:[["<b>Slenderness</b>","(3000 mm)/(30 mm)","100"],["<b>Euler's stress</b>","(π² × 200 000 N/mm²)/100²","197 N/mm²"],["<b>λ</b>","√((250 N/mm²)/(197.4 N/mm²))","1.125"],["<b>φ</b>","0.5 × [1 + 0.34 × (1.125 − 0.2) + 1.125²]","1.290"],["<b>Stress</b> ([[buckcurves]])","(250/1.10)/[1.290 + √(1.290² − 1.125²)]","118 N/mm²"],["<b>Load</b>","5600 × 118.3","662 kN"],["<b>Without the brace:</b> slenderness and λ","6000/30 = 200; √(250/49.3)","2.25"],["<b>φ</b>","0.5 × [1 + 0.34 × 2.05 + 2.25²]","3.38"],["<b>Stress</b>","227.3/[3.38 + √(3.38² − 2.25²)]","38.5 N/mm²"],["<b>Load</b>","5600 × 38.5","216 kN"]],
answer:"662 kN with the brace, 216 without it.",meaning:"A thin bar that carries almost nothing is worth 446 kN. And a slenderness of 200 isn't allowed at all.",mistakes:"People take the radius of the strong direction. The leg bends out where it's weak."},
{t:"Another curve, another length",level:"pre",given:"(a) KL/r = 100 on curve c. (b) KL/r = 50 on curve b. E250.",req:"f<sub>cd</sub> for both.",assume:"α = 0.49 for c and 0.34 for b.",eq:"φ = 0.5[1 + α(λ − 0.2) + λ²]<br>f<sub>cd</sub> = (f<sub>y</sub>/1.10)/[φ + √(φ² − λ²)]",
rows:[["<b>(a) φ</b> with λ = 1.125","0.5 × [1 + 0.49 × 0.925 + 1.125²]","1.360"],["<b>(a) Stress</b>","(227.3 N/mm²)/[1.360 + √(1.360² − 1.125²)]","107 N/mm²"],["<b>(b) λ</b>","Euler: (π² × 200 000 N/mm²)/50² = 790 N/mm²; √((250 N/mm²)/(790 N/mm²))","0.563"],["<b>(b) φ</b>","0.5 × [1 + 0.34 × 0.363 + 0.563²]","0.720"],["<b>(b) Stress</b>","(227.3 N/mm²)/[0.720 + √(0.720² − 0.563²)]","194 N/mm²"]],
answer:"107 and 194 N/mm².",meaning:"From curve b to c you lose 10 %. Twice the slenderness costs 40 %.",mistakes:"People forget the − 0.2 in φ. It's there because very short columns don't buckle."},
{t:"Lacing and base plate",level:"pre",given:"A column of two channels carries 900 kN. Its base plate is 500 × 500 mm and sticks out by 100 mm on one side and 75 on the other.",req:"The sideways force for the lacing, and the thickness of the plate.",assume:"The pressure under the plate is even.",eq:"V = 0.025P<br>t = √[2.5w(a² − 0.3b²)γ<sub>m0</sub>/f<sub>y</sub>]",
rows:[["<b>Force for the lacing</b>","2.5 % of the load: 0.025 × 900 kN","22.5 kN"],["<b>Pressure from below</b>","(900 000 N)/(500 mm × 500 mm)","3.6 N/mm²"],["<b>Thickness</b>","a² − 0.3 b² = (100 mm)² − 0.3 × (75 mm)² = 8312 mm²; √[(2.5 × 3.6 N/mm² × 8312 mm² × 1.10)/(250 N/mm²)]","18.1 mm"]],
answer:"22.5 kN for the lacing, and a plate of 20 mm.",meaning:"22.5 kN aren't much, but without the lacing the two channels would buckle one by one.",mistakes:"People change a and b. a is the longer one, because it bends the plate more."}],
apply:`<div class="apply">
<p><span class="tag mand">Code requires</span>IS 800 gives the stress in cl. 7.1.2, α in Table 7, the curves in Table 10, the force for the lacing in cl. 7.6.6.1 and the base plate in cl. 7.4.3.1.</p>
<p><span class="tag rec">Good practice</span>Look at the braces every few years and paint them. They're thin, so they rust first, and nobody notices.</p>
<p><span class="tag acad">Academic simplification</span>The values of K are for ends that are quite held or quite free. Real ends are something in between.</p></div>`,
code:[{cite:"IS 800:2007, cl. 7.1.2.1, Table 7, Table 10 (page images, pp. 34–35, 44)",kind:"mandatory",text:`<p>7.1.2.1: "f<sub>cd</sub> = (f<sub>y</sub>/γ<sub>m0</sub>)/(φ + [φ² − λ²]<sup>0.5</sup>) = χf<sub>y</sub>/γ<sub>m0</sub> ≤ f<sub>y</sub>/γ<sub>m0</sub>, where φ = 0.5[1 + α(λ − 0.2) + λ²]; λ = non-dimensional effective slenderness ratio = √(f<sub>y</sub>/f<sub>cc</sub>)." Table 7: α = 0.21 (a), 0.34 (b), 0.49 (c), 0.76 (d). Table 10: rolled I-sections h/b<sub>f</sub> > 1.2, t<sub>f</sub> ≤ 40 mm: z-z a, y-y b; channel, angle, T and solid sections: c; built-up member: c.</p>`},
{cite:"IS 800:2007, cl. 7.6.6.1 (text on disk)",kind:"mandatory",text:`<p>"The lacing shall be proportioned to resist a total transverse shear, V<sub>t</sub>, at any point in the member, equal to at least 2.5 percent of the axial force in the member and shall be divided equally among all transverse lacing systems in parallel."</p>`}],
stops:`The leg did not "bow gently" by choice: post-buckling, an imperfect strut deflects progressively as load approaches its buckling capacity, which is what the bowed shape records.`,
practice:[
{level:"basic",q:"The imperfection factor α for buckling class c is:",o:["0.21","0.34","0.49","0.76"],a:2,w:"Table 7.",src:"IS 800:2007 Table 7"},
{level:"basic",q:"Buckling class of a single angle in compression:",o:["a","b","c","d"],a:2,w:"Table 10."},
{level:"pre",q:"Lacing is designed for a transverse shear of:",o:["1 % of P","2.5 % of P","5 % of P","10 % of P"],a:1,w:"cl. 7.6.6.1.",src:"IS 800:2007 cl. 7.6.6.1"},
{level:"pre",q:"For a rolled I-section with h/b<sub>f</sub> > 1.2 and t<sub>f</sub> ≤ 40 mm, buckling about the minor axis is class:",o:["a","b","c","d"],a:1,w:"Table 10."},
{level:"pre",q:"Doubling the effective length of a slender column reduces its Euler load to:",o:["1/2","1/4","1/8","Unchanged"],a:1,w:"P<sub>e</sub> ∝ 1/L²."},
{level:"main",ar:true,q:"Assertion (A): Hot-rolled hollow sections are assigned buckling class a. Reason (R): They have low residual stresses and high torsional stiffness, so imperfections affect them least.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"Table 10."}],
remember:["f_cc = π²E/(KL/r)², λ = √(f_y/f_cc), φ = 0.5[1 + α(λ − 0.2) + λ²], f_cd = (f_y/γ_m0)/[φ + √(φ² − λ²)].", "α: 0.21, 0.34, 0.49 and 0.76 for the curves a, b, c and d.", "Rolled I that's deeper than 1.2 times its width: a in the strong and b in the weak direction. Angles, channels and built-up columns: c.", "Lacing: 2.5 % of the load. KL/r at most 180.", "Base plate: t_s = √[2.5 w (a² − 0.3 b²) γ_m0/f_y], never thinner than the flange."],
formulas:[["Design compressive stress","f_cd = (f_y/γ_m0)/[φ + √(φ² − λ²)]"],["Non-dimensional slenderness","λ = √(f_y/f_cc), f_cc = π²E/(KL/r)²"],["Slab base","t_s = √[2.5w(a² − 0.3b²) γ_m0/f_y]"]],
sources:["IS 800:2007 cl. 7.1, 7.4.3.1, 7.6.6.1, Tables 7, 10 (page images and text)","PW; Steel; Compression Member 01–03 (class notes)","Numbers in qa/act9_checks.py"]
});
