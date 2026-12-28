/* Act 9 · The skeleton in steel · chapters 9.1–9.4
   Numbers: _build/curriculum/qa/act9_checks.py; QA: _build/curriculum/qa/act9.md */
NAGAR.add(9,{
prologue:`<p>Some of Tripura's needs are too long or too heavy for concrete: the new market shed must span 24 m without a column, the workshop needs a crane, and the water tower's frame must be light. That is work for steel.</p>
<p>Steel is strong in tension and compression alike, and ductile; but it is thin, so it buckles, and it rusts, and it is only as good as its joints. Bhagavān Viśvakarmā walks Deivyanshuu through the town's steel failures: a snapped railing, a fallen canopy truss, a broken hanger, a buckled tower leg, a twisted beam, a crane girder, a roof lifted by the wind, and a workshop frame. "In concrete the material is the problem," He says. "In steel it is the joints and the buckling."</p>
<p class="small" style="margin-top:24px">ESE Paper I "Design of Steel Structures": properties and limit state principles, connections, tension and compression members, beams and beam–columns, plate and gantry girders, industrial roofs, plastic analysis. IS 800:2007 is quoted from page images; IS 875 Part 3:2015 from its text on disk; crane impact allowances from the PW class notes (labelled).</p>`
});

NAGAR.q(9,{
t:"Why did the railing snap instead of bending?",short:"Steel, limit states and section classes",
sub:"Structural steel grades and properties · IS 800 limit state design: partial safety factors · section classification (plastic, compact, semi-compact, slender) · design strengths of a section · working stress method (IS 800 Section 11) for comparison",
builds:`4.8 Steel as a material · <a href="#act5-q1">5.1 Stress and strain</a>`,leads:`<a href="#act9-q2">9.2 Connections</a>`,
walk:{photo:"a9-schenectady",place:"The canal bridge railing",sk:"railing",why:["bad materials","corruption"],sees:"A steel railing post on the canal bridge has snapped clean at its base with almost no bending, the break grey and granular. It was rerolled scrap of unknown grade, bought cheap."},
talk:[
["n","The canal bridge. A railing post lies in the grass; its stump on the deck shows a crystalline grey face."],
["d","Steel is supposed to bend before it breaks."],
["v","Good structural steel does: it yields, stretches by twenty per cent, and warns. This was rerolled scrap: impure, of no known grade, and brittle. It broke like cast iron when a cart struck it."],
["d","So the grade matters as much as the size."],
["v","The grade fixes f<sub>y</sub> and f<sub>u</sub>, and the code's partial factors assume a tested material. Then the shape of the section decides whether it can reach its full plastic strength before a thin part buckles. Let's take both in turn."]],
feeling:`<p>Structural steel yields at a definite stress and then flows: that ductility lets connections share load, lets beams form hinges (9.8), and gives warning. The limit state method divides strengths by partial factors (1.10 for yielding and buckling, 1.25 for rupture) and multiplies loads by load factors. Thin plates in compression buckle locally before the steel yields; the section's classification tells you how much of its strength you can use.</p>`,
voice:{who:"The railing post speaks",text:`<p>I was melted from rusted scrap and rolled without a test. I looked like steel. When the cart struck me, I had no stretch to give. Buy steel with its certificate.</p>`},
theory:`<h4>Steel grades and properties</h4>
<p>E250 (f<sub>y</sub> 250, f<sub>u</sub> 410 N/mm²), E350, E410 etc. (IS 2062). E = 2 × 10⁵ N/mm², G ≈ 0.769 × 10⁵ N/mm², ν = 0.3, density 7850 kg/m³, α = 12 × 10⁻⁶/°C. ε = √(250/f<sub>y</sub>).</p>
<h4>Partial safety factors (IS 800 Table 5)</h4>
<p>γ<sub>m0</sub> = 1.10 (yielding, buckling); γ<sub>m1</sub> = 1.25 (ultimate stress); bolts γ<sub>mb</sub> 1.25; welds γ<sub>mw</sub> 1.25 shop, 1.50 field. Load factors from IS 800 Table 4 (1.5 for DL + LL; 1.2 with wind or earthquake).</p>
<h4>Section classification (Table 2)</h4>
<ul class="plain"><li>Plastic (class 1): can form a plastic hinge and rotate. Compact (2): reaches M<sub>p</sub> but limited rotation. Semi-compact (3): reaches first yield (M<sub>y</sub>) only. Slender (4): buckles locally before yield.</li>
<li>Rolled flange outstand b/t<sub>f</sub>: 9.4ε, 10.5ε, 15.7ε. Web with NA at mid-depth d/t<sub>w</sub>: 84ε, 105ε, 126ε.</li></ul>
<h4>Section strengths</h4>
<ul class="plain"><li>Bending (laterally supported, low shear): M<sub>d</sub> = β<sub>b</sub>Z<sub>p</sub>f<sub>y</sub>/γ<sub>m0</sub>, β<sub>b</sub> = 1 (plastic, compact) or Z<sub>e</sub>/Z<sub>p</sub> (semi-compact); also ≤ 1.2Z<sub>e</sub>f<sub>y</sub>/γ<sub>m0</sub> (simply supported).</li>
<li>Shear: V<sub>d</sub> = A<sub>v</sub>f<sub>yw</sub>/(√3γ<sub>m0</sub>), A<sub>v</sub> = ht<sub>w</sub> for a rolled I bent about its major axis.</li></ul>
<h4>Working stress method</h4>
<p>IS 800:2007 Section 11 keeps working stress design (permissible stresses at service loads) for comparison; LSM is the main method.</p>
<p class="trap"><b>Exam traps.</b> γ<sub>m0</sub> for yielding is 1.10, not 1.15 (that is IS 456 steel). Classification is governed by the worst element. ε falls as f<sub>y</sub> rises: high-strength steel needs stockier plates to stay plastic.</p>`,
solved:[
{t:"Classify and size a rolled I-section",level:"main",given:"I-section h = 300, b<sub>f</sub> = 140, t<sub>f</sub> = 12.4, t<sub>w</sub> = 7.5 mm (root fillets ignored); E250.",req:"Class, Z<sub>p</sub>, Z<sub>e</sub>, shape factor, M<sub>d</sub>, V<sub>d</sub>.",assume:"Plate model; laterally supported; low shear.",eq:"Z<sub>p</sub> = b<sub>f</sub>t<sub>f</sub>(h − t<sub>f</sub>) + t<sub>w</sub>d²/4",rows:[["Flange b/t<sub>f</sub>","70/12.4","5.65 < 9.4: plastic"],["Web d/t<sub>w</sub>","275.2/7.5","36.7 < 84: plastic"],["Z<sub>p</sub>","140 × 12.4 × 287.6 + 7.5 × 275.2²/4","641.3 × 10³ mm³"],["I<sub>z</sub>, Z<sub>e</sub>","[140 × 300³ − 132.5 × 275.2³]/12","84.9 × 10⁶ mm⁴; 565.8 × 10³ mm³"],["Shape factor","Z<sub>p</sub>/Z<sub>e</sub>","1.13"],["M<sub>d</sub>","641.3 × 10³ × 250/1.10","145.7 kN·m (≤ 1.2Z<sub>e</sub>f<sub>y</sub>/γ<sub>m0</sub> = 154.3 ✓)"],["V<sub>d</sub>","300 × 7.5 × 250/(√3 × 1.10)","295.2 kN"]],answer:"Plastic section; M<sub>d</sub> = 145.7 kN·m, V<sub>d</sub> = 295 kN.",meaning:"Handbook values for a real section differ slightly (root fillets add area); use the tables in design.",mistakes:"Using γ<sub>m1</sub> = 1.25 for bending."}],
apply:`<div class="apply">
<p><span class="tag mand">Code requires</span>IS 800 Table 5 partial factors; Table 2 limits; cl. 8.2.1.2 and 8.4 strengths (quoted below).</p>
<p><span class="tag rec">Good practice</span>Buy steel with mill test certificates; check grade marking; reject rerolled scrap for structural use (Act 4, Act 14).</p>
<p><span class="tag acad">Academic simplification</span>Elastic–perfectly plastic behaviour ignores strain hardening, a hidden reserve.</p></div>`,
code:[{cite:"IS 800:2007 · Table 5 (page image, p. 30)",kind:"mandatory",text:`<p>γ<sub>m0</sub>: resistance governed by yielding 1.10; resistance of member to buckling 1.10. γ<sub>m1</sub>: resistance governed by ultimate stress 1.25. Connections (shop / field): bolts, friction type 1.25 / 1.25; bearing type 1.25 / 1.25; rivets 1.25 / 1.25; welds 1.25 / 1.50.</p>`},
{cite:"IS 800:2007 · cl. 8.2.1.2 and 8.4.1 (page images, pp. 53, 59)",kind:"mandatory",text:`<p>8.2.1.2: "When the factored design shear force does not exceed 0.6 V<sub>d</sub> … the design bending strength, M<sub>d</sub> shall be taken as: M<sub>d</sub> = β<sub>b</sub> Z<sub>p</sub> f<sub>y</sub> / γ<sub>m0</sub>. To avoid irreversible deformation under serviceability loads, M<sub>d</sub> shall be less than 1.2 Z<sub>e</sub> f<sub>y</sub> / γ<sub>m0</sub> in case of simply supported and 1.5 Z<sub>e</sub> f<sub>y</sub> / γ<sub>m0</sub> in cantilever beams; where β<sub>b</sub> = 1.0 for plastic and compact sections; β<sub>b</sub> = Z<sub>e</sub>/Z<sub>p</sub> for semi-compact sections." 8.4.1: V<sub>p</sub> = A<sub>v</sub>f<sub>yw</sub>/√3; shear area for hot-rolled I sections in major-axis bending h t<sub>w</sub>.</p>`}],
stops:`Steel does not "give" or withhold stretch by will: brittleness comes from impurities, grain structure and temperature. Ductility is a tested property, which is why certificates matter.`,
practice:[
{level:"basic",q:"γ<sub>m0</sub> in IS 800:2007 is:",o:["1.00","1.10","1.15","1.25"],a:1,w:"Table 5.",src:"IS 800:2007 Table 5"},
{level:"basic",q:"Partial safety factor for field welds:",o:["1.10","1.25","1.50","1.15"],a:2,w:"Table 5.",src:"IS 800:2007 Table 5"},
{level:"pre",q:"A rolled I-section with flange outstand b/t<sub>f</sub> = 10 (E250) is:",o:["Plastic","Compact","Semi-compact","Slender"],a:1,w:"9.4 < 10 ≤ 10.5."},
{level:"pre",q:"ε for steel with f<sub>y</sub> = 350 N/mm² is:",o:["1.0","0.845","1.18","0.714"],a:1,w:"√(250/350)."},
{level:"pre",q:"For a semi-compact section, β<sub>b</sub> equals:",o:["1.0","Z<sub>p</sub>/Z<sub>e</sub>","Z<sub>e</sub>/Z<sub>p</sub>","0.9"],a:2,w:"cl. 8.2.1.2."},
{level:"main",ar:true,q:"Assertion (A): Plastic analysis may be used only with plastic sections at hinge locations. Reason (R): Only plastic sections can sustain the rotation needed for moment redistribution.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"Class 1 definition."}],
remember:["E250: fy 250, fu 410; E 2 × 10⁵.","γm0 1.10, γm1 1.25, bolts 1.25, welds 1.25/1.50.","ε = √(250/fy).","Flange outstand 9.4ε/10.5ε/15.7ε; web 84ε/105ε/126ε.","Md = βbZpfy/γm0 ≤ 1.2Zefy/γm0; Vd = htwfy/(√3γm0)."],
formulas:[["Bending strength","Md = βbZpfy/γm0"],["Shear strength","Vd = Avfyw/(√3γm0)"],["ε","√(250/fy)"],["Zp of I","bftf(h − tf) + twd²/4"]],
sources:["IS 800:2007 Table 2, Table 5, cl. 8.2.1.2, 8.4 (page images)","PW · Steel · General Design Considerations (class notes)","Numbers in qa/act9_checks.py"]
});

NAGAR.q(9,{
t:"Why did the bus-stand canopy fall?",short:"Bolted and welded connections",
sub:"Bolts: ordinary and HSFG, bearing and friction joints · shear, bearing and tension capacity · spacing and edge distance · long joints · eccentric connections (in-plane) · fillet and butt welds: throat and strength · eccentric welded joints",
builds:`<a href="#act5-q5">5.5 Shear</a> · <a href="#act5-q8">5.8 Torsion</a> · <a href="#act9-q1">9.1</a>`,leads:`<a href="#act9-q3">9.3 Tension members</a>`,
walk:{place:"The bus stand",sk:"truss",why:["corruption","poor engineering"],sees:"The bus-stand canopy truss lies on the platform. At its support gusset, two of the four bolt holes are empty; the remaining bolts are bent and their holes stretched into ovals."},
talk:[
["n","The bus stand. The canopy's truss lies across the benches; Deivyanshuu kneels at its end plate."],
["d","Four holes, two bolts. And these holes are not round any more."],
["v","Each bolt can fail by being cut across (shear) or by crushing the plate around it (bearing). With half the bolts missing, those two carried double. They sheared partly and tore the holes into ovals until the truss slid off."],
["d","A whole roof hanging on the strength of two little cylinders."],
["v","Every steel structure hangs on its joints. Design them for the force, count them on site."]],
feeling:`<p>A bolted joint passes force from plate to plate through the bolts in shear, or in friction-grip (HSFG) joints through the clamping friction itself. Each bolt's capacity is the lesser of its shear strength and the bearing strength of the thinnest plate around it. When the load is off-centre, the bolt group also twists, and the bolt farthest from the centroid carries the most. Welds join by fusion; a fillet weld is checked on its throat.</p>`,
voice:{who:"A bus-stand bolt speaks",text:`<p>We were meant to be four. Two of us held a roof meant for four, through every monsoon wind, until the plate around me stretched and I bent. Count us before you hang a roof on us.</p>`},
theory:`<h4>Bolts in shear (IS 800 cl. 10.3)</h4>
<div class="eq">V<sub>dsb</sub> = f<sub>ub</sub>(n<sub>n</sub>A<sub>nb</sub> + n<sub>s</sub>A<sub>sb</sub>)/(√3 γ<sub>mb</sub>)<br>V<sub>dpb</sub> = 2.5k<sub>b</sub>dtf<sub>u</sub>/γ<sub>mb</sub></div>
<ul class="plain"><li>n<sub>n</sub>, n<sub>s</sub>: shear planes through threads / shank. A<sub>nb</sub> ≈ tensile stress area (e.g. 245 mm² for M20).</li>
<li>k<sub>b</sub> = smaller of e/3d<sub>0</sub>, p/3d<sub>0</sub> − 0.25, f<sub>ub</sub>/f<sub>u</sub>, 1.0.</li>
<li>Reductions: long joints (l<sub>j</sub> &gt; 15d: β<sub>lj</sub> = 1.075 − l<sub>j</sub>/200d), large grip (β<sub>lg</sub>), packing over 6 mm (β<sub>pk</sub>).</li>
<li>Tension: T<sub>db</sub> = 0.9f<sub>ub</sub>A<sub>n</sub>/γ<sub>mb</sub> (≤ f<sub>yb</sub>A<sub>sb</sub>γ<sub>mb</sub>/γ<sub>m0</sub>); combined shear and tension by an interaction.</li>
<li>HSFG (friction) bolts: slip resistance μ<sub>f</sub>n<sub>e</sub>K<sub>h</sub>F<sub>0</sub>/γ<sub>mf</sub>; no slip, good under reversal and fatigue.</li>
<li>Spacing: minimum pitch 2.5d; edge and end distances not less than about 1.5d<sub>0</sub> (sheared edge 1.7d<sub>0</sub>).</li></ul>
<h4>Eccentric (in-plane) bolt groups</h4>
<p>Direct share P/n plus torsional share F = Mr/Σr² perpendicular to r; resolve and add vectorially on the farthest bolt.</p>
<h4>Welds (cl. 10.5)</h4>
<ul class="plain"><li>Fillet weld: throat t<sub>t</sub> = K × size (0.7 for 90° faces); f<sub>wd</sub> = f<sub>u</sub>/(√3γ<sub>mw</sub>); capacity per unit length t<sub>t</sub>f<sub>wd</sub>.</li>
<li>Butt welds: treated as parent metal with thickness equal to the throat.</li>
<li>Long welded joints (l<sub>j</sub> &gt; 150t<sub>t</sub>): β<sub>lw</sub> = 1.2 − 0.2l<sub>j</sub>/(150t<sub>t</sub>) ≤ 1.0.</li></ul>
<p class="trap"><b>Exam traps.</b> f<sub>u</sub> in the weld formula is the smaller of the weld and parent metal. Bolt value = min(shear, bearing). In an eccentric group, the critical bolt is the one where the direct and torsional components add.</p>`,
deriv:[{t:"Torsional force on a bolt",open:true,steps:["Assume the plate rotates rigidly about the group centroid by a small angle θ; bolt i deforms by r<sub>i</sub>θ, so its force F<sub>i</sub> = kr<sub>i</sub>θ, perpendicular to r<sub>i</sub>.","Moment equilibrium: M = ΣF<sub>i</sub>r<sub>i</sub> = kθΣr<sub>i</sub>².","So F<sub>i</sub> = Mr<sub>i</sub>/Σr²; components Fy/Σr² and Fx/Σr²."],res:"F = Mr/Σr²"}],
sim:{name:"boltgroup",title:"twist the bracket",cap:"Six-bolt bracket (two columns at 100 mm gauge, three rows at 75 mm pitch). Move the load and its eccentricity; the arrows show each bolt's resultant force."},
solved:[
{t:"Bolt value and the canopy's end joint",level:"main",given:"Lap joint, two 12 mm plates Fe410 (f<sub>u</sub> 410); M20 bolts grade 4.6 (f<sub>ub</sub> 400), single shear with threads in the shear plane (A<sub>nb</sub> = 245 mm²); d<sub>0</sub> = 22, e = 40, p = 60 mm; factored force 300 kN.",req:"Bolt value and number of bolts.",assume:"Bearing-type joint.",eq:"V<sub>dsb</sub> = f<sub>ub</sub>A<sub>nb</sub>/(√3γ<sub>mb</sub>); V<sub>dpb</sub> = 2.5k<sub>b</sub>dtf<sub>u</sub>/γ<sub>mb</sub>",rows:[["V<sub>dsb</sub>","400 × 245/(√3 × 1.25)","45.26 kN"],["k<sub>b</sub>","min(40/66, 60/66 − 0.25, 400/410, 1)","0.606"],["V<sub>dpb</sub>","2.5 × 0.606 × 20 × 12 × 410/1.25","119.3 kN"],["Bolt value","min","45.26 kN"],["n","300/45.26","6.6 → 8 bolts (two rows of 4)"]],answer:"Bolt value 45.3 kN; 8 bolts.",meaning:"Remove half and each remaining bolt sees nearly twice its capacity: the canopy's joint.",mistakes:"Using the shank area when threads cross the shear plane."},
{t:"Bolt in double shear (a PW-style case)",level:"pre",given:"14 mm plate between two 8 mm cover plates; M18 bolt grade 4.6; both shear planes through the shank; k<sub>b</sub> = 0.5.",req:"Bolt value.",assume:"Bearing on the 14 mm plate (less than 8 + 8).",eq:"V<sub>dsb</sub> = f<sub>ub</sub>(2A<sub>sb</sub>)/(√3γ<sub>mb</sub>)",rows:[["V<sub>dsb</sub>","400 × 2 × 254.5/(√3 × 1.25)","94.0 kN"],["V<sub>dpb</sub>","2.5 × 0.5 × 18 × 14 × 410/1.25","103.3 kN"],["Bolt value","min","94.0 kN"]],answer:"94.0 kN.",meaning:"Double shear doubles the shear capacity; bearing is then often close.",mistakes:"Taking bearing on 8 + 8 = 16 mm instead of 14 mm."},
{t:"The eccentric bracket",level:"main",given:"Six bolts: x = ±50 mm, y = 0, ±75 mm; vertical load 100 kN at 200 mm from the group centroid.",req:"Force on the critical bolt.",assume:"Elastic method.",eq:"F = P/n ⊕ Mr/Σr²",rows:[["Direct","100/6","16.67 kN (down)"],["Σr²","6 × 50² + 4 × 75²","37 500 mm²"],["Torsional at (50, 75)","20 000 × 75/37 500; 20 000 × 50/37 500","40 (horiz.), 26.67 (vert.)"],["Resultant","√[40² + (16.67 + 26.67)²]","58.97 kN"]],answer:"About 59 kN on the corner bolt nearest the load side: more than three times the average.",meaning:"Each bolt must be checked for the critical, not average, force.",mistakes:"Adding the magnitudes arithmetically."},
{t:"A shop fillet weld",level:"pre",given:"6 mm fillet weld, Fe410 parent metal and electrode, shop weld; factored force 300 kN.",req:"Weld length.",assume:"Throat 0.7s.",eq:"f<sub>wd</sub> = f<sub>u</sub>/(√3γ<sub>mw</sub>)",rows:[["f<sub>wd</sub>","410/(√3 × 1.25)","189.4 N/mm² (site: 157.8)"],["Per mm","0.7 × 6 × 189.4","795 N/mm"],["Length","300 000/795","377 mm (plus end returns)"]],answer:"About 380 mm of 6 mm fillet weld.",meaning:"Field welding would need 20 % more.",mistakes:"Using the leg size instead of the throat."}],
apply:`<div class="apply">
<p><span class="tag mand">Code requires</span>IS 800 cl. 10.3.3, 10.3.4 (bolts) and 10.5.7 (welds), quoted below.</p>
<p><span class="tag rec">Good practice</span>Tighten and mark every bolt; check counts against the drawing at handover; use HSFG bolts where loads reverse.</p>
<p><span class="tag acad">Academic simplification</span>The elastic method for eccentric bolt groups is conservative compared with the instantaneous-centre method.</p></div>`,
code:[{cite:"IS 800:2007 · cl. 10.3.3, 10.3.4 (page image, p. 75)",kind:"mandatory",text:`<p>10.3.3: "V<sub>dsb</sub> = V<sub>nsb</sub>/γ<sub>mb</sub> … V<sub>nsb</sub> = (f<sub>u</sub>/√3)(n<sub>n</sub>A<sub>nb</sub> + n<sub>s</sub>A<sub>sb</sub>)." 10.3.4: "V<sub>dpb</sub> = V<sub>npb</sub>/γ<sub>mb</sub> … V<sub>npb</sub> = nominal bearing strength of a bolt = 2.5 k<sub>b</sub> d t f<sub>u</sub>, where k<sub>b</sub> is smaller of e/3d<sub>0</sub>, p/3d<sub>0</sub> − 0.25, f<sub>ub</sub>/f<sub>u</sub>, 1.0."</p>`},
{cite:"IS 800:2007 · cl. 10.5.7.1.1, 10.5.7.2 (page image, p. 79)",kind:"mandatory",text:`<p>"Design strength of a fillet weld, f<sub>wd</sub> shall be based on its throat area and shall be given by: f<sub>wd</sub> = f<sub>wn</sub>/γ<sub>mw</sub>, where f<sub>wn</sub> = f<sub>u</sub>/√3, f<sub>u</sub> = smaller of the ultimate stress of the weld or of the parent metal." 10.5.7.2: site welds "using a partial safety factor γ<sub>mw</sub> of 1.5."</p>`}],
stops:`Bolts do not "hold through every wind" by endurance. Each cycle above capacity yielded the plate around them a little more (bearing), until the deformation let the joint slip apart.`,
practice:[
{level:"basic",q:"The design shear strength of an M20 grade 4.6 bolt in single shear through the threads (A<sub>nb</sub> = 245 mm²) is about:",o:["45.3 kN","56.6 kN","72.9 kN","100.8 kN"],a:0,w:"400 × 245/(√3 × 1.25)."},
{level:"basic",q:"In the bearing formula, k<sub>b</sub> is the smaller of e/3d<sub>0</sub>, p/3d<sub>0</sub> − 0.25, f<sub>ub</sub>/f<sub>u</sub> and:",o:["0.5","0.8","1.0","2.5"],a:2,w:"cl. 10.3.4.",src:"IS 800:2007 cl. 10.3.4"},
{level:"pre",q:"Throat thickness of a 10 mm fillet weld with 90° fusion faces:",o:["5 mm","7 mm","10 mm","14 mm"],a:1,w:"0.7 × 10."},
{level:"pre",q:"In an eccentrically loaded bolt group, the torsional force on a bolt is proportional to:",o:["1/r","r","r²","Constant"],a:1,w:"F = Mr/Σr²."},
{level:"pre",q:"HSFG bolts in a friction-type joint are preferred where:",o:["Loads are static only","Loads reverse or cause fatigue","Bolts are cheap","Bearing governs"],a:1,w:"No slip."},
{level:"main",ar:true,q:"Assertion (A): The design strength of field welds is lower than that of shop welds. Reason (R): Field welding conditions are less controlled.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"γ<sub>mw</sub> 1.5 vs 1.25."}],
remember:["Vdsb = fub(nnAnb + nsAsb)/(√3γmb); Vdpb = 2.5kbdtfu/γmb.","kb = min(e/3d0, p/3d0 − 0.25, fub/fu, 1).","Bolt value = min(shear, bearing).","Eccentric: P/n ⊕ Mr/Σr².","Fillet: tt = 0.7s; fwd = fu/(√3γmw); γmw 1.25 shop, 1.5 site."],
formulas:[["Bolt shear","Vdsb = fub(nnAnb + nsAsb)/(√3γmb)"],["Bolt bearing","Vdpb = 2.5kbdtfu/γmb"],["Eccentric group","F = Mr/Σr²"],["Fillet weld","fwd = fu/(√3γmw)"]],
sources:["IS 800:2007 cl. 10.3, 10.5 (page images)","PW · Steel · Bolted Connection 01–04, Welded Connection 01–02 (class notes); Bolted DPP (45.26 kN option)","Numbers in qa/act9_checks.py"]
});

NAGAR.q(9,{
t:"Why did the walkway hanger break at its end?",short:"Tension members",
sub:"Yielding of the gross section · rupture of the net section · staggered holes · shear lag in angles · block shear · slenderness limits · lug angles",
builds:`<a href="#act9-q2">9.2 Connections</a> · <a href="#act1-q6">1.6 Trusses</a>`,leads:`<a href="#act9-q7">9.7 Roof trusses</a>`,
walk:{place:"The school's covered walkway",sk:"pole",why:["poor engineering"],sees:"An angle hanger of the school's covered walkway has torn at its bolted end, along a jagged line through the bolt holes and around them; away from the joint the angle is perfectly straight and sound."},
talk:[
["n","The covered walkway. A torn angle dangles from the roof beam."],
["d","The member is fine everywhere except at the bolts."],
["v","A tension member is only as strong as its weakest cross-section, and that is at the holes: less steel, and the stress crowds around them. If the bolts are close to the end and the edge, a whole block of steel can tear out around them."],
["d","Three ways to fail: stretch the whole length, tear across the holes, or pull out a block."],
["v","And the design strength is the least of the three. Let's check this angle."]],
feeling:`<p>A tension member can stretch (yield) along its whole length, which is ductile and gives warning; or rupture across the net section at the bolts, which is sudden. In an angle connected by one leg, the outstanding leg is not fully effective near the joint (shear lag). Block shear tears out a chunk of the end along a shear plane and a tension plane.</p>`,
voice:{who:"The torn hanger speaks",text:`<p>My length was strong enough, but my end was cut with holes too near my edge. I tore there, around the bolts, in a little block. Give my end room.</p>`},
theory:`<h4>Design tension strength (IS 800 cl. 6): the least of</h4>
<ul class="plain"><li>Yielding of gross section: T<sub>dg</sub> = A<sub>g</sub>f<sub>y</sub>/γ<sub>m0</sub>.</li>
<li>Rupture of net section: plates T<sub>dn</sub> = 0.9A<sub>n</sub>f<sub>u</sub>/γ<sub>m1</sub>, A<sub>n</sub> = [b − nd<sub>h</sub> + Σp<sub>s</sub>²/4g]t. Single angles: T<sub>dn</sub> = 0.9A<sub>nc</sub>f<sub>u</sub>/γ<sub>m1</sub> + βA<sub>go</sub>f<sub>y</sub>/γ<sub>m0</sub>, β = 1.4 − 0.076(w/t)(f<sub>y</sub>/f<sub>u</sub>)(b<sub>s</sub>/L<sub>c</sub>) ≤ 0.9f<sub>u</sub>γ<sub>m0</sub>/(f<sub>y</sub>γ<sub>m1</sub>), ≥ 0.7 (the 0.9 was added by Amendment 1, 2012; for E250 the limit is 1.30). Preliminary: αA<sub>n</sub>f<sub>u</sub>/γ<sub>m1</sub>, α = 0.6 (1–2 bolts), 0.7 (3), 0.8 (≥ 4).</li>
<li>Block shear: T<sub>db</sub> = smaller of [A<sub>vg</sub>f<sub>y</sub>/(√3γ<sub>m0</sub>) + 0.9A<sub>tn</sub>f<sub>u</sub>/γ<sub>m1</sub>] and [0.9A<sub>vn</sub>f<sub>u</sub>/(√3γ<sub>m1</sub>) + A<sub>tg</sub>f<sub>y</sub>/γ<sub>m0</sub>].</li></ul>
<p>Slenderness limits (Table 3, quoted in 1.6): members normally in tension 400; reversal by loads other than wind or earthquake 180; tension members with possible reversal due to wind or earthquake 350. Lug angles shorten end connections (more bolts beside the member).</p>
<p class="trap"><b>Exam traps.</b> Hole diameter d<sub>h</sub> = bolt + 2 mm for standard clearance (more for punched holes as the clause notes). The staggered path p²/4g adds back area. Block shear often governs short end connections.</p>`,
deriv:[{t:"Why p²/4g",open:true,steps:["A zig-zag failure path is longer than a straight one, and its inclined part carries combined shear and tension.","Cochrane's empirical rule credits each inclined segment with an extra area p²t/4g.","So A<sub>n</sub> = [b − nd<sub>h</sub> + Σp²/4g]t, checked over all possible paths; the least governs."],res:"An = (b − ndh + Σp²/4g)t"}],
solved:[
{t:"A plate with staggered holes",level:"pre",given:"Plate 200 × 10 mm, E250 (f<sub>u</sub> 410); 20 mm bolts (d<sub>h</sub> 22); staggered pitch 50, gauge 60.",req:"Critical net area and T<sub>d</sub>.",assume:"Two paths: straight (2 holes) and zig-zag (3 holes, 2 inclined segments).",eq:"A<sub>n</sub> = [b − nd<sub>h</sub> + Σp²/4g]t",rows:[["Straight","(200 − 44) × 10","1560 mm²"],["Zig-zag","(200 − 66 + 2 × 2500/240) × 10","1548 mm² (governs)"],["T<sub>dg</sub>","2000 × 250/1.10","454.5 kN"],["T<sub>dn</sub>","0.9 × 1548 × 410/1.25","457.0 kN"]],answer:"T<sub>d</sub> = 454.5 kN (yielding, narrowly).",meaning:"A ductile design: yielding governs over rupture.",mistakes:"Checking only the straight path."},
{t:"The walkway hanger angle",level:"main",given:"Angle 100 × 75 × 10 (A<sub>g</sub> ≈ 1650 mm² ignoring fillets), long leg connected by 4 bolts of 20 mm in a line (d<sub>h</sub> 22), pitch 60, end distance 40, gauge from back 60 (edge 40 to the toe), E250.",req:"T<sub>dg</sub>, T<sub>dn</sub>, T<sub>db</sub>.",assume:"cl. 6.2, 6.3.3, 6.4.1.",eq:"See theory",rows:[["T<sub>dg</sub>","1650 × 250/1.10","375.0 kN"],["A<sub>nc</sub>, A<sub>go</sub>","(100 − 5 − 22) × 10; (75 − 5) × 10","730; 700 mm²"],["β","1.4 − 0.076 × 7.5 × 0.610 × 125/180","1.159"],["T<sub>dn</sub>","0.9 × 730 × 410/1.25 + 1.159 × 700 × 250/1.10","399.8 kN"],["A<sub>vg</sub>, A<sub>vn</sub>, A<sub>tg</sub>, A<sub>tn</sub>","220 × 10; (220 − 3.5 × 22) × 10; 40 × 10; 29 × 10","2200, 1430, 400, 290 mm²"],["T<sub>db1</sub>","2200 × 250/(√3 × 1.1) + 0.9 × 290 × 410/1.25","374.3 kN"],["T<sub>db2</sub>","0.9 × 1430 × 410/(√3 × 1.25) + 400 × 250/1.1","334.6 kN"]],answer:"T<sub>d</sub> = 334.6 kN: block shear governs.",meaning:"Exactly how the hanger failed. A longer end distance or a second line of bolts would raise it.",mistakes:"Stopping at yielding and net rupture."}],
apply:`<div class="apply">
<p><span class="tag mand">Code requires</span>IS 800 cl. 6.2, 6.3, 6.4 (quoted below); Table 3 slenderness limits.</p>
<p><span class="tag rec">Good practice</span>Drilled (not punched) holes in tension members subject to impact; edge distances at least the code minimum.</p>
<p><span class="tag acad">Academic simplification</span>Areas of rolled angles are taken without root fillets here; use handbook values in design.</p></div>`,
code:[{cite:"IS 800:2007 · cl. 6.2, 6.3.1, 6.3.3, 6.4.1 (page images, pp. 32–34)",kind:"mandatory",text:`<p>6.2: T<sub>dg</sub> = A<sub>g</sub>f<sub>y</sub>/γ<sub>m0</sub>. 6.3.1: T<sub>dn</sub> = 0.9A<sub>n</sub>f<sub>u</sub>/γ<sub>m1</sub>, A<sub>n</sub> = [b − nd<sub>h</sub> + Σp<sub>si</sub>²/4g<sub>i</sub>]t. 6.3.3: "T<sub>dn</sub> = 0.9 A<sub>nc</sub> f<sub>u</sub>/γ<sub>m1</sub> + β A<sub>go</sub> f<sub>y</sub>/γ<sub>m0</sub>, where β = 1.4 − 0.076 (w/t)(f<sub>y</sub>/f<sub>u</sub>)(b<sub>s</sub>/L<sub>c</sub>) ≤ (f<sub>u</sub>γ<sub>m0</sub>/f<sub>y</sub>γ<sub>m1</sub>) ≥ 0.7." Amendment 1 (January 2012) changes the upper limit to 0.9f<sub>u</sub>γ<sub>m0</sub>/(f<sub>y</sub>γ<sub>m1</sub>). 6.4.1: T<sub>db</sub> = [A<sub>vg</sub>f<sub>y</sub>/(√3γ<sub>m0</sub>) + 0.9A<sub>tn</sub>f<sub>u</sub>/γ<sub>m1</sub>] or [0.9A<sub>vn</sub>f<sub>u</sub>/(√3γ<sub>m1</sub>) + A<sub>tg</sub>f<sub>y</sub>/γ<sub>m0</sub>], the smaller.</p>`}],
stops:`An end is not "given room" by kindness; the block-shear area grows with end distance and bolt pitch, and that area is what tore.`,
practice:[
{level:"basic",q:"The design tensile strength of a member is:",o:["Yielding of gross section","Rupture of net section","Block shear","The least of the three"],a:3,w:"cl. 6.1."},
{level:"basic",q:"Maximum slenderness ratio for a member normally in tension (no reversal):",o:["180","250","350","400"],a:3,w:"IS 800 Table 3."},
{level:"pre",q:"In the staggered-hole formula, each inclined segment adds:",o:["p²t/4g","g²t/4p","pt/4g","p²t/2g"],a:0,w:"cl. 6.3.1."},
{level:"pre",q:"For preliminary sizing of an angle with 3 bolts, α in T<sub>dn</sub> = αA<sub>n</sub>f<sub>u</sub>/γ<sub>m1</sub> is:",o:["0.6","0.7","0.8","0.9"],a:1,w:"cl. 6.3.3.",src:"IS 800:2007 cl. 6.3.3"},
{level:"pre",q:"Design strength by gross-section yielding of an angle 100 × 75 × 10 (A<sub>g</sub> 1650 mm², E250):",o:["330 kN","375 kN","412 kN","450 kN"],a:1,w:"1650 × 250/1.1."},
{level:"main",ar:true,q:"Assertion (A): Shear lag reduces the efficiency of an angle connected through one leg. Reason (R): The outstanding leg's stress is transferred into the connected leg over a length, not instantly at the bolts.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"Hence β in cl. 6.3.3."}],
remember:["Tdg = Agfy/γm0; Tdn = 0.9Anfu/γm1; Tdb = min of two forms.","An = (b − ndh + Σp²/4g)t.","Angles: 0.9Ancfu/γm1 + βAgofy/γm0.","α = 0.6/0.7/0.8 for 1–2/3/≥4 bolts.","Slenderness 400 / 350 / 180."],
formulas:[["Gross yielding","Tdg = Agfy/γm0"],["Net rupture","Tdn = 0.9Anfu/γm1"],["Block shear","min[Avgfy/(√3γm0) + 0.9Atnfu/γm1, 0.9Avnfu/(√3γm1) + Atgfy/γm0]"]],
sources:["IS 800:2007 cl. 6 (page images)","PW · Steel · Tension Member 01–02 (class notes); Tension DPP","Numbers in qa/act9_checks.py"]
});

NAGAR.q(9,{
t:"Why did the water-tower leg fold?",short:"Compression members, built-up columns, bases",
sub:"Buckling classes and imperfection factors · design compressive stress · effective length · built-up columns, lacing and battens · column bases",
builds:`<a href="#act5-q11">5.11 Euler buckling</a>`,leads:`<a href="#act9-q5">9.5 Beam–columns</a> · <a href="#act9-q7">9.7 Trusses</a>`,
walk:{photo:"a9-towers",place:"The old steel water tower",sk:"tanksway",why:["poor engineering"],sees:"One leg of the old steel water tower has bowed sideways between its bracing levels. A diagonal brace that should have held it at mid-height lies rusted through on the ground."},
talk:[
["n","The old water tower. One leg curves out like a drawn bow."],
["d","It isn't crushed. It has bent sideways."],
["v","Buckling. A long slender strut fails not by crushing but by bowing, at a load that falls with the square of its free length (5.11). When the brace rotted away, this leg's free length doubled, and its capacity fell to a fraction."],
["d","So the brace carried almost nothing, but without it the leg failed."],
["v","Bracing is cheap strength. Real columns are never perfectly straight, so the code uses buckling curves that include imperfections. Let's compute both lengths."]],
feeling:`<p>Real columns have initial crookedness, residual stresses from rolling and welding, and accidental eccentricity, so they begin to bend from the start and fail below the Euler load. IS 800 groups sections into buckling classes a to d according to how sensitive they are, each with an imperfection factor α, and gives the design stress as a smooth curve between squash (short columns) and Euler buckling (long ones).</p>`,
voice:{who:"The water-tower leg speaks",text:`<p>With my brace I was a short, stiff column. When it rusted away, I was twice as long and a quarter as strong. I bowed as gently as I could. Brace me again.</p>`},
theory:`<h4>Design compressive stress (IS 800 cl. 7.1.2)</h4>
<div class="eq">f<sub>cd</sub> = (f<sub>y</sub>/γ<sub>m0</sub>)/[φ + √(φ² − λ²)] ≤ f<sub>y</sub>/γ<sub>m0</sub><br>φ = 0.5[1 + α(λ − 0.2) + λ²]<br>λ = √(f<sub>y</sub>/f<sub>cc</sub>), f<sub>cc</sub> = π²E/(KL/r)²</div>
<ul class="plain"><li>α (Table 7): a 0.21, b 0.34, c 0.49, d 0.76.</li>
<li>Buckling class (Table 10): rolled I with h/b<sub>f</sub> &gt; 1.2, t<sub>f</sub> ≤ 40: z-z a, y-y b; h/b<sub>f</sub> ≤ 1.2: z-z b, y-y c; welded I (t<sub>f</sub> ≤ 40): b, c; hot-rolled hollow a; channels, angles, T, solid and built-up members c.</li>
<li>Effective length from end conditions (0.65L, 0.8L, 1.0L, 1.2L, 2.0L for idealised cases); slenderness limit 180 for members carrying dead and imposed compression.</li></ul>
<h4>Built-up columns</h4>
<p>Two channels or I-sections joined by lacing (single or double, about 40°–70° to the axis) or battens. Lacing is designed for a transverse shear of 2.5 % of the axial force (cl. 7.6.6.1). Built-up members are buckling class c; the components between lacing points must not buckle first.</p>
<h4>Column bases</h4>
<p>Slab base: plate thickness t<sub>s</sub> = √[2.5w(a² − 0.3b²)γ<sub>m0</sub>/f<sub>y</sub>] ≥ t<sub>f</sub> (cl. 7.4.3.1), w the bearing pressure, a and b the larger and smaller projections beyond the column. Gusseted bases for heavy loads or moments.</p>
<p class="trap"><b>Exam traps.</b> Use the larger of the two KL/r values (usually about the minor axis). Class c applies to angles, channels and built-up sections. f<sub>cd</sub> uses γ<sub>m0</sub> = 1.10.</p>`,
sim:{name:"buckle",title:"brace the leg",cap:"IS 800 design compressive stress f<sub>cd</sub> against slenderness KL/r for buckling classes a–d (E250). Move the slenderness and switch the class; the Euler curve is shown for comparison."},
solved:[
{t:"The tower leg, braced and unbraced",level:"main",given:"Rolled I leg, A = 5600 mm², r<sub>y</sub> = 30 mm; braced at 3 m (KL/r = 100); buckling about y-y: class b (α 0.34); E250.",req:"f<sub>cd</sub>, P<sub>d</sub>; then with the brace missing.",assume:"K = 1.",eq:"See theory",rows:[["f<sub>cc</sub>","π² × 2 × 10⁵/100²","197.4 N/mm²"],["λ","√(250/197.4)","1.125"],["φ","0.5[1 + 0.34 × 0.925 + 1.266]","1.290"],["f<sub>cd</sub>","227.3/(1.290 + √(1.664 − 1.266))","118.3 N/mm²"],["P<sub>d</sub>","5600 × 118.3","662 kN"],["Brace missing: KL/r","6000/30","200 > 180: not permitted; f<sub>cd</sub> falls to about a third"]],answer:"662 kN with the brace; without it the leg exceeds the slenderness limit and its capacity collapses.",meaning:"A cheap brace made the leg about three times stronger.",mistakes:"Using r about the strong axis."},
{t:"Same slenderness, other classes and lengths",level:"pre",given:"KL/r = 100 class c; KL/r = 50 class b.",req:"f<sub>cd</sub>.",assume:"E250.",eq:"cl. 7.1.2.1",rows:[["KL/r 100, class c","α = 0.49","107.0 N/mm²"],["KL/r 50, class b","λ = 0.563","194.4 N/mm²"]],answer:"107.0 and 194.4 N/mm².",meaning:"Class matters less than slenderness.",mistakes:"Forgetting λ − 0.2 in φ."},
{t:"Lacing force and a slab base",level:"pre",given:"Built-up column carrying 900 kN on a 500 × 500 mm slab base; projections a = 100, b = 75 mm.",req:"Lacing shear; base plate thickness.",assume:"Uniform bearing pressure.",eq:"V<sub>t</sub> = 0.025P; t<sub>s</sub> = √[2.5w(a² − 0.3b²)γ<sub>m0</sub>/f<sub>y</sub>]",rows:[["V<sub>t</sub>","0.025 × 900","22.5 kN"],["w","900 000/500²","3.6 N/mm²"],["t<sub>s</sub>","√[2.5 × 3.6 × (10 000 − 1688) × 1.1/250]","18.1 mm → 20 mm (≥ t<sub>f</sub>)"]],answer:"Lacing for 22.5 kN shear; base plate 20 mm.",meaning:"Small forces, but without them the column cannot act as one.",mistakes:"Forgetting the 0.3b² term."}],
apply:`<div class="apply">
<p><span class="tag mand">Code requires</span>IS 800 cl. 7.1.2, Tables 7 and 10 (quoted below); cl. 7.6.6.1 lacing shear; cl. 7.4.3.1 slab base.</p>
<p><span class="tag rec">Good practice</span>Inspect and paint bracing; it is usually the first thing to rust and the last to be noticed.</p>
<p><span class="tag acad">Academic simplification</span>Effective length factors assume idealised end restraint; real joints are partly rigid.</p></div>`,
code:[{cite:"IS 800:2007 · cl. 7.1.2.1, Table 7, Table 10 (page images, pp. 34–35, 44)",kind:"mandatory",text:`<p>7.1.2.1: "f<sub>cd</sub> = (f<sub>y</sub>/γ<sub>m0</sub>)/(φ + [φ² − λ²]<sup>0.5</sup>) = χf<sub>y</sub>/γ<sub>m0</sub> ≤ f<sub>y</sub>/γ<sub>m0</sub>, where φ = 0.5[1 + α(λ − 0.2) + λ²]; λ = non-dimensional effective slenderness ratio = √(f<sub>y</sub>/f<sub>cc</sub>)." Table 7: α = 0.21 (a), 0.34 (b), 0.49 (c), 0.76 (d). Table 10: rolled I-sections h/b<sub>f</sub> > 1.2, t<sub>f</sub> ≤ 40 mm: z-z a, y-y b; channel, angle, T and solid sections: c; built-up member: c.</p>`},
{cite:"IS 800:2007 · cl. 7.6.6.1 (text on disk)",kind:"mandatory",text:`<p>"The lacing shall be proportioned to resist a total transverse shear, V<sub>t</sub>, at any point in the member, equal to at least 2.5 percent of the axial force in the member and shall be divided equally among all transverse lacing systems in parallel."</p>`}],
stops:`The leg did not "bow gently" by choice: post-buckling, an imperfect strut deflects progressively as load approaches its buckling capacity, which is what the bowed shape records.`,
practice:[
{level:"basic",q:"The imperfection factor α for buckling class c is:",o:["0.21","0.34","0.49","0.76"],a:2,w:"Table 7.",src:"IS 800:2007 Table 7"},
{level:"basic",q:"Buckling class of a single angle in compression:",o:["a","b","c","d"],a:2,w:"Table 10."},
{level:"pre",q:"Lacing is designed for a transverse shear of:",o:["1 % of P","2.5 % of P","5 % of P","10 % of P"],a:1,w:"cl. 7.6.6.1.",src:"IS 800:2007 cl. 7.6.6.1"},
{level:"pre",q:"For a rolled I-section with h/b<sub>f</sub> > 1.2 and t<sub>f</sub> ≤ 40 mm, buckling about the minor axis is class:",o:["a","b","c","d"],a:1,w:"Table 10."},
{level:"pre",q:"Doubling the effective length of a slender column reduces its Euler load to:",o:["1/2","1/4","1/8","Unchanged"],a:1,w:"P<sub>e</sub> ∝ 1/L²."},
{level:"main",ar:true,q:"Assertion (A): Hot-rolled hollow sections are assigned buckling class a. Reason (R): They have low residual stresses and high torsional stiffness, so imperfections affect them least.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"Table 10."}],
remember:["fcd = (fy/γm0)/[φ + √(φ² − λ²)]; φ = 0.5[1 + α(λ − 0.2) + λ²].","α 0.21/0.34/0.49/0.76 (a–d).","Rolled I (h/b > 1.2): z-z a, y-y b; angles, channels, built-up c.","Lacing 2.5 % of P.","Slab base ts = √[2.5w(a² − 0.3b²)γm0/fy]."],
formulas:[["Design compressive stress","fcd = (fy/γm0)/[φ + √(φ² − λ²)]"],["Non-dimensional slenderness","λ = √(fy/fcc), fcc = π²E/(KL/r)²"],["Slab base","ts = √[2.5w(a² − 0.3b²)γm0/fy]"]],
sources:["IS 800:2007 cl. 7.1, 7.4.3.1, 7.6.6.1, Tables 7, 10 (page images and text)","PW · Steel · Compression Member 01–03 (class notes)","Numbers in qa/act9_checks.py"]
});
