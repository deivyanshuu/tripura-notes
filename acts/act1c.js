/* Act 1: Engineering Mechanics, chapters 1.7–1.9. Numbers: _build/curriculum/qa/act1_checks.py */
NAGAR.q(1,{
t:"Where does a body keep its heart?",short:"Centroid and centre of gravity",
sub:"Centre of gravity, centre of mass, centroid; standard shapes; composite areas and holes; theorems of Pappus–Guldinus",
builds:`<a href="#act1-q2">1.2 Resultant of parallel forces</a>`,leads:`<a href="#act1-q8">1.8 Moment of inertia</a>, Act 8: T-beams`,
walk:{place:"The panchayat porch",sk:"boundary",why:["poor engineering"],sees:"The porch of the panchayat office rests on a T-shaped beam. Its designer took the neutral axis at mid-depth; the cracks in its web say otherwise."},
talk:[
["n","Evening at the temple. Bhagavān Viśvakarmā carries a full brass thali of prasād across the hall on one flat palm, without spilling a grain. Deivyanshuu tries; the halwa slides to the edge."],
["d","How? I held it exactly in the middle!"],
["v","Not the middle of the plate. The middle of the <em>food</em>. The halwa is heavy on one side. Support a body at its centre of gravity and it balances; anywhere else, it tips towards its heavy side."],
["d","Then the T-shaped beam under the panchayat porch: its centre isn't at mid-height either, is it?"],
["v","No. And whoever designed it thought it was. Find where it really is."]],
feeling:`<p>Every body has one point where, as far as gravity is concerned, the whole body lives. Hold it there and it is calm; hold it anywhere else and it leans, trying to bring that point below your hand. Strangely, that point needn't be <em>inside</em> the body: a bangle's centre is in empty air, and an angle section's centroid floats just outside its corner.</p>`,
voice:{who:"The centroid speaks",text:`<p>I'm not made of anything. Cut me out and nothing changes. I'm the place where every little piece of you, weighed by how far it is, agrees to meet. When you're lopsided I move towards your heavier side; when you have a hole, I move away from it.</p>`},
theory:`<p>This part is for looking things up. The lesson above shows how to find the point.</p>
<h4>Three names</h4>
<p>Centre of gravity: where the whole weight acts. Centre of mass: the same with the mass. Centroid: the middle of a line, an area or a volume. For a body of one material all three are the same point.</p>
<div class="eq">x̄ = ΣA<sub>i</sub>x<sub>i</sub>/ΣA<sub>i</sub><br>ȳ = ΣA<sub>i</sub>y<sub>i</sub>/ΣA<sub>i</sub></div>
<p>A hole counts as minus. If the shape has a line of symmetry, the point lies on it.</p>
<h4>Shapes to know</h4>
<div class="tbl"><table><thead><tr><th>Shape</th><th>Centroid</th></tr></thead><tbody>
<tr><td>Rectangle</td><td class="f">h/2 from the base</td></tr>
<tr><td>Triangle</td><td class="f">h/3 from the base (2h/3 from the apex)</td></tr>
<tr><td>Semicircular area, radius r</td><td class="f">4r/3π from the diameter</td></tr>
<tr><td>Quarter-circle area</td><td class="f">4r/3π from each straight edge</td></tr>
<tr><td>Semicircular arc (wire)</td><td class="f">2r/π from the diameter</td></tr>
<tr><td>Solid right cone, height h</td><td class="f">h/4 from the base</td></tr>
<tr><td>Hollow cone (lateral surface only)</td><td class="f">h/3 from the base</td></tr>
<tr><td>Solid hemisphere</td><td class="f">3r/8 from the flat face</td></tr>
<tr><td>Hollow hemisphere (thin shell)</td><td class="f">r/2 from the flat face</td></tr>
</tbody></table></div>
<h4>Pappus</h4>
<div class="eq">area of the surface: S = 2πȳL<br>volume: V = 2πȳA</div>
<p>L or A turns round a line, and ȳ is the distance of its centroid from this line. The shape must lie on one side of it.</p>
<p class="trap"><b>Where people slip in the exam.</b> Half circle: 4r/(3π) for the area, 2r/π for the wire. Half ball: 3r/8 solid, r/2 hollow. Cone: h/4 solid, h/3 hollow.</p>`,
deriv:[
{t:"Triangle: centroid at h/3 from the base",open:true,
 steps:["Strip at height y above the base, parallel to it, of width b(h − y)/h and thickness dy.","First moment about the base: ∫₀ʰ y b(h − y)/h dy = (b/h)(h³/2 − h³/3) = bh²/6.","Area = bh/2.","ȳ = (bh²/6)/(bh/2) = h/3."],res:"ȳ = h/3 from the base",check:"[length³]/[length²] = length ✓"},
{t:"Semicircular area: 4r/3π",
 steps:["Polar strip at angle θ: a thin triangle from the centre of area (r²/2) dθ, centroid at (2r/3) from the centre, height (2r/3) sin θ above the diameter.","First moment: ∫₀^π (2r/3) sin θ × (r²/2) dθ = (r³/3)[−cos θ]₀^π = 2r³/3.","Area = πr²/2.","ȳ = (2r³/3)/(πr²/2) = 4r/3π."],res:"ȳ = 4r/(3π) ≈ 0.424 r"}],
sim:{name:"tsection",title:"shape the T-beam",cap:"Change the flange and web. The red line is the centroidal axis; watch it climb towards the heavy flange. The readout also gives I, used in 1.8."},
solved:[
{t:"Two weights",level:"basic",given:"3 kg at 4 m and 5 kg at 8 m.",req:"The centre of mass.",assume:"Both lie on one line.",eq:"x̄ = Σmx/Σm",
rows:[["<b>Average, counted by weight</b>","(3 kg × 4 m + 5 kg × 8 m)/(3 kg + 5 kg)","6.5 m"]],
answer:"6.5 m.",meaning:"It lies nearer to the heavier one.",mistakes:"People take the plain middle, 6 m."},
{t:"The T-section",level:"basic",given:"Top 40 × 10 cm, web 20 × 40 cm, 50 cm deep in all.",req:"The height of the centroid.",assume:"One material.",eq:"ȳ = ΣAy/ΣA",
rows:[["<b>Top:</b> area, and its middle ([[tee]])","40 × 10 = 400; 40 + 10/2 = 45","400 cm² at 45 cm"],["<b>Web</b>","20 × 40 = 800; 40/2 = 20","800 cm² at 20 cm"],["<b>Average</b>","(400 × 45 + 800 × 20)/(400 + 800)","28.33 cm"]],
answer:"28.33 cm from the bottom.",meaning:"The wide top pulls it 3.3 cm above the middle.",mistakes:"People count the web as 50 cm deep and so count the corner twice."},
{t:"A steel angle, 100 × 100 × 10 mm",level:"pre",given:"Two legs of 100 mm, 10 mm thick.",req:"The centroid from the outer faces.",assume:"Sharp corners.",eq:"ȳ = ΣAy/ΣA",
rows:[["<b>Level leg</b> ([[holes17]])","100 × 10 = 1000; 10/2 = 5","1000 mm² at 5 mm"],["<b>Upright leg,</b> only the part above it","90 × 10 = 900; 10 + 90/2 = 55","900 mm² at 55 mm"],["<b>Average</b>","(1000 × 5 + 900 × 55)/(1000 + 900)","28.68 mm"]],
answer:"28.68 mm from both outer faces.",meaning:"It lies in the air beside the steel. So a bolt can never pull through it (Act 9).",mistakes:"People take 100 for both legs. Then the corner counts twice."},
{t:"A plate with a hole",level:"pre",given:"200 × 100 mm, a hole of 40 mm at 50 mm from the left, halfway up.",req:"The centroid.",assume:"The hole counts as minus.",eq:"x̄ = (A₁x₁ − A₂x₂)/(A₁ − A₂)",
rows:[["<b>Plate</b>","200 mm × 100 mm = 20 000 mm²; its middle is half of 200 mm away","20 000 mm² at 100 mm"],["<b>Hole</b> ([[holes17]])","π × 40²/4","1256.6 mm² at 50 mm"],["<b>Average</b>","(20 000 × 100 − 1256.6 × 50)/(20 000 − 1256.6)","103.35 mm"]],
answer:"103.35 mm from the left, 50 mm up.",meaning:"It moves away from the hole, by 3.35 mm.",mistakes:"People add the hole. Then the point moves towards it, and that can't be right."},
{t:"A ring for the well, after Pappus",level:"main",given:"Concrete ring: 0.60 m inner radius, 0.15 m thick, 1 m high, 25 kN/m³.",req:"Volume and weight.",assume:"The rectangle 0.15 × 1 m goes round the middle of the well.",eq:"V = 2πȳA",
rows:[["<b>Area of the section</b>","0.15 m × 1.0 m","0.15 m²"],["<b>Radius of its centroid</b>","0.60 m + (0.15 m)/2","0.675 m"],["<b>Volume</b>","2π × 0.675 m × 0.15 m²","0.636 m³"],["<b>Check:</b> outer less inner cylinder","π × ((0.75 m)² − (0.60 m)²) × 1 m","0.636 m³ ✓"],["<b>Weight</b>","0.636 m³ × 25 kN/m³","15.9 kN"]],
answer:"0.636 m³ and 15.9 kN.",meaning:"For a section with slanted or round edges this way is much shorter.",mistakes:"People take the inner radius. It's the way of the centroid that counts."}],
apply:`<div class="apply">
<p><span class="tag mand">Code requires</span>A slab that's cast with its beam works as a T. IS 456 (cl. 23.1.2) says how wide its top may be counted. Then you find the centroid as above.</p>
<p><span class="tag rec">Good practice</span>Put the load of a column over the centroid of its footing. If it stands beside it, the footing tilts (Act 7).</p>
<p><span class="tag acad">Where it is simplified</span>Concrete with steel isn't one material. Act 8 shows how to deal with that.</p></div>`,
code:[{cite:"IS 456:2000, cl. 23.1.2 Effective Width of Flange (from the code text on disk; the formulas are garbled in the extracted text and are written here in standard notation)",kind:"mandatory",text:`<p>In the absence of more accurate determination: a) for T-beams b<sub>f</sub> = l<sub>0</sub>/6 + b<sub>w</sub> + 6D<sub>f</sub>; b) for L-beams b<sub>f</sub> = l<sub>0</sub>/12 + b<sub>w</sub> + 3D<sub>f</sub>; but in no case greater than the breadth of the web plus half the sum of the clear distances to the adjacent beams on either side. l<sub>0</sub> is the distance between points of zero moments; "for continuous beams and frames, l<sub>0</sub> may be assumed as 0.7 times the effective span".</p>`}],
stops:`A heart is something a body can't live without; a centroid is bookkeeping: nothing is concentrated there. In very tall structures, gravity varies slightly with height and the CG and centre of mass separate by a negligible amount; in this course they are the same.`,
practice:[
{level:"basic",q:"Centre of mass of 3 kg at 4 m and 5 kg at 8 m on the x-axis:",o:["2 m","4 m","7 m","6.5 m"],a:3,w:"(3 kg × 4 m + 5 kg × 8 m)/(8 kg) = 6.5 m. (PW's options print cm; the inputs are metres.)",src:"PW DPP, CoM and MI Q4 (key d)"},
{level:"basic",q:"The centroid of a semicircular area of radius 30 mm from its diameter is:",o:["9.55 mm","12.73 mm","15 mm","19.1 mm"],a:1,w:"4r/3π = 12.73 mm. 19.1 mm (2r/π) is a semicircular wire."},
{level:"basic",q:"The CG of a solid right circular cone of height h from its base is:",o:["h/2","h/3","h/4","3h/8"],a:2,w:"Solid cone h/4; hollow cone surface h/3."},
{level:"basic",q:"The centroid of a solid hemisphere from its flat face is:",o:["r/2","3r/8","4r/3π","2r/5"],a:1,w:"3r/8 solid; r/2 thin shell."},
{level:"pre",q:"A semicircular arc of radius r is rotated about its diameter. Pappus gives the surface area:",o:["2πr²","πr²","4πr²","4πr²/3"],a:2,w:"S = 2π(2r/π)(πr) = 4πr², the area of a sphere."},
{level:"pre",q:"For a triangle of height h, the centroid from the apex is:",o:["h/3","h/2","2h/3","3h/4"],a:2,w:"h/3 from the base, so 2h/3 from the apex."},
{level:"main",ar:true,q:"Assertion (A): The centroid of an equal angle section lies outside the material. Reason (R): The centroid of a composite area is the area-weighted average of the centroids of its parts.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"For 100 × 100 × 10, x̄ = ȳ = 28.68 mm while the material at the corner is only 10 mm thick, so the weighted average lands in empty space."}],
remember:["x̄ = ΣAx/ΣA. A hole is minus. Look for symmetry first.", "Triangle h/3 from the base. Half circle: area 4r/(3π), wire 2r/π.", "Cone: solid h/4, hollow h/3. Half ball: solid 3r/8, hollow r/2.", "Pappus: S = 2πȳL, V = 2πȳA.", "IS 456, 23.1.2: T-beam b_f = l₀/6 + b_w + 6D_f, L-beam l₀/12 + b_w + 3D_f."],
formulas:[["Centroid","x̄ = ΣAx/ΣA, ȳ = ΣAy/ΣA"],["Triangle","h/3 from base"],["Semicircle area / arc","area 4r/(3π), wire 2r/π"],["Solid / hollow cone","solid h/4, hollow h/3 from the base"],["Solid hemisphere / shell","solid 3r/8, hollow r/2"],["Pappus","S = 2πȳL, V = 2πȳA"],["IS 456 T-beam flange","b_f = l_0/6 + b_w + 6 D_f"]],
sources:["PW; Engineering Mechanics; Center of Mass (class notes); DPP 01 'CoM and MI' Q2 (discussion pages 4–5 read), Q4 with key","IS 456:2000 cl. 19.2.1, 23.1.2 (text on disk)","Derivations above; numbers in qa/act1_checks.py"]
});

NAGAR.q(1,{
t:"Why do some shapes refuse to bend?",short:"Moment of inertia",
sub:"Second moment of area; parallel and perpendicular axis theorems; radius of gyration; section modulus; standard sections; mass moment of inertia",
builds:`<a href="#act1-q7">1.7 Centroid</a>`,leads:`Act 5: bending stress σ = My/I, deflection, buckling`,
walk:{place:"The cinema roof",sk:"contbeam",why:["poor engineering"],sees:"Between the trusses, one steel purlin sags visibly. It was bolted lying flat instead of on edge. Its neighbours, on edge, are straight."},
talk:[
["n","On the cinema roof. Deivyanshuu bridges two bricks with a bamboo slat lying flat and sets the water pot on it; it sags almost to the floor. Bhagavān Viśvakarmā turns the slat on its edge. It hardly sags at all."],
["d","Same slat! Same bamboo! Why?"],
["v","What matters isn't how much material you have; it's where you keep it. On its edge, most of the slat is far from the line it bends about, and far-away material resists bending enormously."],
["d","Like that purlin, bolted flat, sagging between its straight neighbours?"],
["v","Exactly. And that's why steel beams are shaped like an I: two plates far apart and a thin web between them. Let us measure what distance is worth."]],
feeling:`<p>Resistance to bending isn't about size; it's about how far your strength sits from the line you bend about, and distance counts <em>squared</em>: material twice as far away resists four times as much. The flanges far from the middle hold the beam straight; the web near the middle barely resists bending, and its real job is keeping the flanges apart and carrying shear.</p>`,
voice:{who:"The flange speaks",text:`<p>I live far from the neutral axis, at the edge of the beam. That's why I matter: every bit of me counts by the square of my distance. Bring me to the middle and I'm almost useless; keep me out here and I stop the whole beam from bending.</p>`},
theory:`<p>This part is for looking things up. The lesson above shows where bd³/12 comes from.</p>
<h4>How a shape resists bending</h4>
<div class="eq">I = Σ(area × distance²) = ∫y² dA<br>k = √(I/A)<br>Z = I/y<sub>max</sub></div>
<p>I in mm⁴, k in mm, Z in mm³. In Act 5 you'll use them: stress σ = M/Z, and the sag gets smaller as I gets larger.</p>
<h4>Moving to another line</h4>
<div class="eq">I = I<sub>G</sub> + Ah²<br>J = I<sub>x</sub> + I<sub>y</sub></div>
<p>I<sub>G</sub> must be about the centroid of the part, h is the distance between the two lines. The second line is for twisting.</p>
<h4>Shapes to know</h4>
<div class="tbl"><table><thead><tr><th>Section</th><th>About its centroidal axis</th><th>Other</th></tr></thead><tbody>
<tr><td>Rectangle b × d</td><td class="f">bd³/12</td><td class="f">bd³/3 about the base</td></tr>
<tr><td>Hollow rectangle (symmetric)</td><td class="f">(BD³ − bd³)/12</td><td class="f">same axis only</td></tr>
<tr><td>Triangle b × h</td><td class="f">bh³/36</td><td class="f">bh³/12 about the base, bh³/4 about the apex</td></tr>
<tr><td>Circle, diameter d</td><td class="f">πd⁴/64</td><td class="f">J = πd⁴/32 (polar)</td></tr>
<tr><td>Hollow circle</td><td class="f">π(D⁴ − d⁴)/64</td><td class="f">J = π(D⁴ − d⁴)/32</td></tr>
<tr><td>Semicircle, radius r</td><td class="f">≈ 0.110 r⁴ (= πr⁴/8 − 8r⁴/9π)</td><td class="f">πr⁴/8 about the diameter</td></tr>
<tr><td>Quarter circle</td><td class="f">≈ 0.055 r⁴</td><td class="f">πr⁴/16 about a straight edge</td></tr>
</tbody></table></div>
<p>The half circle: about its straight edge it has half of the full circle, πr⁴/8. Its centroid lies 4r/(3π) higher, so take away Ah²: πr⁴/8 − (πr²/2)(4r/(3π))² = 0.110r⁴. The quarter circle is half of that. Rectangle: k = d/√12. Circle: k = d/4.</p>
<h4>The other moment of inertia, with mass</h4>
<div class="tbl"><table><thead><tr><th>Body</th><th>Mass MI</th></tr></thead><tbody>
<tr><td>Thin rod, about the centre / an end</td><td class="f">mL²/12 / mL²/3</td></tr>
<tr><td>Thin ring about its axis</td><td class="f">mr²</td></tr>
<tr><td>Disc or solid cylinder about its axis</td><td class="f">mr²/2</td></tr>
<tr><td>Solid sphere / thin hollow sphere</td><td class="f">2mr²/5 / 2mr²/3</td></tr>
</tbody></table></div>
<p>It's in kg·m² and says how hard it is to make something spin.</p>
<p class="trap"><b>Where people slip in the exam.</b> The size that's taken to the third power is the one in the direction of the load. And start the move always at the centroid.</p>`,
deriv:[
{t:"Rectangle: I = bd³/12",open:true,
 steps:["Strip at distance y from the centroidal axis, width b, thickness dy: dA = b dy.","I = ∫ y² b dy from −d/2 to d/2 = b[y³/3] = b(d³/24 + d³/24).","= bd³/12."],res:"I_G = bd³/12",check:"[length][length³] = length⁴ ✓"},
{t:"Parallel-axis theorem",
 steps:["Let y' be measured from the centroidal axis and the new axis be at distance h: y = y' + h.","I = ∫(y' + h)² dA = ∫y'² dA + 2h∫y' dA + h²∫dA.","∫y' dA = 0, because the first moment about a centroidal axis is zero (1.7).","I = I_G + A h²."],res:"I = I_G + Ah²"}],
sim:{name:"tsection",title:"shape the section",cap:"Deepen the web and watch I climb with the cube of the depth; then move material into a wider flange."},
solved:[
{t:"A ruler, flat and on its edge",level:"basic",given:"30 mm wide, 3 mm thick.",req:"I in both positions.",assume:"It's bent downward.",eq:"I = bd³/12",
rows:[["<b>Flat</b> ([[slat]])","30 × 3³/12","67.5 mm⁴"],["<b>On its edge</b>","3 × 30³/12","6750 mm⁴"],["<b>Compared</b>","6750/67.5","100 times"]],
answer:"On its edge it's 100 times as stiff.",meaning:"The same rubber hangs down only a hundredth as far.",mistakes:"People take the third power of the width. It's the height that counts."},
{t:"Hollow sections",level:"basic",given:"(a) A box of 10 × 8 cm with a hole of 5 × 4 cm in the middle. (b) A tube, 8 cm outside, 6 cm inside.",req:"I about the middle line.",assume:"The hole has the same middle.",eq:"I = (BD³ − bd³)/12<br>I = π(D⁴ − d⁴)/64",
rows:[["<b>(a)</b> ([[cuts18]])","(10 × 8³ − 5 × 4³)/12","400 cm⁴"],["<b>(b)</b>","π × (8⁴ − 6⁴)/64","137.4 cm⁴"]],
answer:"400 cm⁴ and 137.4 cm⁴.",meaning:"A quarter less material, but only 6 % less stiffness in (a).",mistakes:"In (b) people take (8 − 6)⁴. Take the powers first, then subtract."},
{t:"A channel",level:"pre",given:"6 cm wide, 10 cm deep, all parts 2 cm thick. The axis lies halfway up.",req:"I about this axis.",assume:"Fill it up to a full rectangle and take the hole away.",eq:"I = BD³/12 − bd³/12",
rows:[["<b>Full rectangle</b> ([[cuts18]])","6 × 10³/12","500 cm⁴"],["<b>The hole:</b> 6 − 2 = 4 wide, 10 − 2 × 2 = 6 high","4 × 6³/12","72 cm⁴"],["<b>What's left</b>","500 − 72","428 cm⁴"]],
answer:"428 cm⁴.",meaning:"It works because both have their middle on the axis.",mistakes:"People go through three rectangles with Ah². That's right too, only longer."},
{t:"The T-section about its centroid",level:"pre",given:"Top 40 × 10, web 20 × 40 cm, centroid at 28.33 cm.",req:"I about the level line through it.",assume:"Each part has its own middle, so move each one.",eq:"I = Σ(I<sub>G</sub> + Ah²)",
rows:[["<b>Top, alone</b> ([[tee]])","40 × 10³/12","3333 cm⁴"],["<b>Top, moved</b>","400 × (45 − 28.33)²","111 111 cm⁴"],["<b>Web, alone</b>","20 × 40³/12","106 667 cm⁴"],["<b>Web, moved</b>","800 × (28.33 − 20)²","55 556 cm⁴"],["<b>Together</b>","3333 + 111 111 + 106 667 + 55 556","276 667 cm⁴"]],
answer:"276 667 cm⁴.",meaning:"More than half comes from the distances.",mistakes:"People measure h from the bottom. It goes from the middle of the part to the centroid of the whole."},
{t:"A shaft and a beam",level:"main",given:"(a) A round shaft of 50 mm. (b) A concrete beam, 230 × 450 mm.",req:"(a) J. (b) I and Z.",assume:"Full sections without cracks.",eq:"J = πd⁴/32<br>I = bd³/12<br>Z = bd²/6",
rows:[["<b>(a) J</b>","(π × (50 mm)⁴)/32","614 000 mm⁴"],["<b>(b) I</b>","(230 mm × (450 mm)³)/12","1.747 × 10⁹ mm⁴"],["<b>(b) Z</b>","(230 mm × (450 mm)²)/6","7.76 × 10⁶ mm³"]],
answer:"J = 614 000 mm⁴, I = 1.747 × 10⁹ mm⁴, Z = 7.76 × 10⁶ mm³.",meaning:"J is for twisting, I and Z for bending. When concrete cracks, less is left (Act 8).",mistakes:"People take πd⁴/64 for the shaft. That's for bending, twisting has twice as much."}],
apply:`<div class="apply">
<p><span class="tag mand">Code requires</span>How stiff a beam is depends on E × I. IS 456 gives E: 5000√f<sub>ck</sub> for concrete (cl. 6.2.3.1), 200 kN/mm² for steel (cl. 5.6.3).</p>
<p><span class="tag rec">Good practice</span>If a beam sags too much, make it deeper, not wider. Twice the depth is eight times as stiff.</p>
<p><span class="tag acad">Where it is simplified</span>All values here are for sections without cracks.</p></div>`,
code:[{cite:"IS 456:2000, cl. 6.2.3.1, 6.2.2 and 5.6.3 (each checked against the code text on disk)",kind:"advisory",text:`<p>cl. 6.2.3.1: short-term static modulus of elasticity of concrete E<sub>c</sub> = 5000√f<sub>ck</sub> N/mm².</p><p>cl. 6.2.2: "Flexural strength, f<sub>cr</sub> = 0.7√f<sub>ck</sub> N/mm², where f<sub>ck</sub> is the characteristic cube compressive strength of concrete in N/mm²."</p><p>cl. 5.6.3: "The modulus of elasticity of steel shall be taken as 200 kN/mm²."</p>`}],
codeNote:`For M25, E<sub>c</sub> = 5000√25 = 25 000 N/mm², one-eighth of steel's 200 000 N/mm².`,
stops:`"Distance counts squared" is exact; the analogy isn't. Area moment of inertia has nothing to do with mass or motion: it's pure geometry. Don't mix it up with mass moment of inertia, which governs spinning.`,
practice:[
{level:"basic",q:"I of a hollow rectangle, outer 10 × 8 cm, inner 5 × 4 cm, about its horizontal centroidal axis:",o:["400 cm⁴","600 cm⁴","800 cm⁴","450 cm⁴"],a:0,w:"I = (BD³ − bd³)/12 = (10 cm × (8 cm)³ − 5 cm × (4 cm)³)/12 = 400 cm⁴.",src:"PW DPP, CoM and MI Q5 (key a)"},
{level:"basic",q:"A hollow circular section, 8 cm outer and 6 cm inner diameter, has I about a diameter of:",o:["194.7 cm⁴","137.4 cm⁴","400 cm⁴","201.0 cm⁴"],a:1,w:"I = π(D⁴ − d⁴)/64 = (π × ((8 cm)⁴ − (6 cm)⁴))/64 = 137.4 cm⁴.",src:"PW DPP, CoM and MI Q6 (key b)"},
{level:"basic",q:"The ratio of a triangle's MI about its base to that about its parallel centroidal axis is:",o:["2","3","4","9"],a:1,w:"(bh³/12)/(bh³/36) = 3."},
{level:"pre",q:"The radius of gyration of a solid circle of diameter d about a diameter is:",o:["d/2","d/4","d/√8","d/√12"],a:1,w:"√((πd⁴/64)/(πd²/4)) = d/4."},
{level:"pre",q:"The polar MI of a solid 50 mm shaft is about:",o:["3.07 × 10⁵ mm⁴","6.14 × 10⁵ mm⁴","1.23 × 10⁶ mm⁴","2.45 × 10⁶ mm⁴"],a:1,w:"πd⁴/32 = 6.14 × 10⁵ mm⁴; 3.07 × 10⁵ is I about a diameter."},
{level:"pre",q:"If the depth of a rectangular beam is doubled at the same width, I becomes:",o:["2 times","4 times","6 times","8 times"],a:3,w:"I ∝ d³."},
{level:"main",ar:true,q:"Assertion (A): The MI of an area is least about its centroidal axis among all parallel axes. Reason (R): I = I_G + Ah², and Ah² ≥ 0.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"Any parallel axis adds the non-negative Ah²."}],
remember:["I = Σ area × distance². k = √(I/A), Z = I/y_max.", "Move: I = I_G + Ah², always from the centroid. Twisting: J = I_x + I_y.", "Rectangle bd³/12, about the base bd³/3. Triangle bh³/36, about the base bh³/12.", "Circle πd⁴/64, twisting πd⁴/32, k = d/4.", "With mass: rod mL²/12, disc mr²/2, ring mr², ball 2mr²/5.", "IS 456: E_c = 5000√f_ck, f_cr = 0.7√f_ck, E_s = 200 kN/mm²."],
formulas:[["Second moment","I = ∫y² dA"],["Parallel axis","I = I_G + Ah²"],["Perpendicular axis","J = I_xx + I_yy"],["Radius of gyration","k = √(I/A)"],["Rectangle","bd³/12; bd³/3 (base)"],["Triangle","bh³/36; bh³/12 (base)"],["Circle","πd⁴/64"],["Hollow circle","π(D⁴−d⁴)/64"],["Polar, solid shaft","J = πd⁴/32"],["Mass MI","rod mL²/12; disc mr²/2; sphere 2mr²/5"],["IS 456 moduli","E_c = 5000√f_ck; E_s = 200 kN/mm²"]],
sources:["PW; Engineering Mechanics; Moment of Inertia (class notes); DPP 01 'CoM and MI' Q3 (discussion p. 5 read), Q5, Q6 with key","IS 456:2000 cl. 5.6.3, 6.2.2, 6.2.3.1 (text on disk)","Derivations above; numbers in qa/act1_checks.py"]
});

NAGAR.q(1,{
t:"Why does a building tremble, and how does it calm down?",short:"Vibrations",
sub:"Free vibration of a single degree of freedom; natural frequency by Newton and by energy; springs; damping and logarithmic decrement; resonance; IS 1893 periods",
builds:`<a href="#act1-q3">1.3 Newton and D'Alembert</a>, <a href="#act1-q8">1.8 Stiffness from I</a>`,leads:`Act 6.9: forced vibration, MDOF, Act 8.11: earthquake design`,
walk:{photo:"a1-tank",place:"The ward water tank",sk:"tanksway",why:["poor engineering"],sees:"The old ward water tank on four thin legs rocks in the afternoon wind, about once a second. Its bracing was never fitted."},
talk:[
["n","Afternoon wind. The ward water tank on its four thin legs rocks, slowly, about once a second, then settles."],
["d","Bhagavān, it shook and then stopped by itself. Why did it stop? And why does it rock at that speed and not another?"],
["v","Every structure has a rhythm of its own, its natural period. Push it once and it sways at that rhythm, smaller each time, until the small frictions inside it have used up the energy."],
["d","And if something keeps pushing at exactly that rhythm?"],
["v","Then each push lands just as the last swing returns, and the swings grow. That is resonance, and it is why this tank needs its bracing. Let us find its rhythm first."]],
feeling:`<p>A structure is not a dead thing. Stiff, light structures have a fast, nervous rhythm; tall, heavy, flexible ones sway slowly, like deep breathing. Damping is how a structure calms down: internal frictions turn the sway into heat. Without damping, one push would make it sway forever.</p>`,
voice:{who:"The water tank speaks",text:`<p>I'm a heavy belly on thin legs, and I have my own rhythm. Push me once and I rock, slower and smaller, until I'm still. But if the wind or the ground pushes at my rhythm, push after push, I lose myself. Brace my legs and my rhythm quickens, out of reach of the wind.</p>`},
theory:`<p>This part is for looking things up. The lesson above goes through the tank on the hill.</p>
<h4>One swing</h4>
<div class="eq">ω<sub>n</sub> = √(k/m) = √(g/Δ)<br>f = ω<sub>n</sub>/(2π)<br>T = 2π√(m/k)<br>pendulum: T = 2π√(l/g)</div>
<p>k is the stiffness, m the mass, Δ how far it sinks under its own weight. The greatest speed is ω<sub>n</sub> × the size of the swing.</p>
<h4>How stiff is it?</h4>
<div class="tbl"><table><thead><tr><th>System</th><th>k</th></tr></thead><tbody>
<tr><td>Springs in series</td><td class="f">1/k = Σ 1/k<sub>i</sub></td></tr>
<tr><td>Springs in parallel (also a mass between two springs)</td><td class="f">k = Σ k<sub>i</sub></td></tr>
<tr><td>Cantilever, tip load</td><td class="f">3EI/L³</td></tr>
<tr><td>Simply supported, central load</td><td class="f">48EI/L³</td></tr>
<tr><td>Fixed–fixed, central load</td><td class="f">192EI/L³</td></tr>
<tr><td>Column fixed at both ends, sway without rotation</td><td class="f">12EI/h³</td></tr>
<tr><td>Axial bar</td><td class="f">AE/L</td></tr>
</tbody></table></div>
<h4>Damping ([[decay]])</h4>
<div class="eq">critical damping: c<sub>c</sub> = 2√(km) = 2mω<sub>n</sub><br>ξ = c/c<sub>c</sub><br>ω<sub>d</sub> = ω<sub>n</sub>√(1 − ξ²)<br>δ = ln(x<sub>1</sub>/x<sub>2</sub>) = 2πξ/√(1 − ξ²)</div>
<p>c is the damping that's there. With ξ below 1 it swings, with 1 it comes back fastest without a swing, above 1 it creeps back.</p>
<h4>Pushes in a rhythm ([[reson]])</h4>
<div class="eq">DMF = 1/√[(1 − r²)² + (2ξr)²]<br>at r = 1: DMF = 1/(2ξ)</div>
<p>r is the rhythm of the pushes divided by the own rhythm. The floor below a machine feels less only if r is above √2.</p>
<p class="trap"><b>Where people slip in the exam.</b> A mass between two springs has them side by side, not one after the other. ω is in radians a second, f in swings a second. And for a tank that sways, take the stiffness to the side.</p>`,
deriv:[
{t:"Natural frequency by Newton's law",open:true,
 steps:["FBD of the displaced mass: spring force −kx; D'Alembert inertia −mẍ.","m ẍ + k x = 0, i.e. ẍ + (k/m)x = 0.","Try x = X sin(ωt + φ): −ω²X sin + (k/m)X sin = 0 ⇒ ω² = k/m."],res:"ω_n = √(k/m)",check:"(N/m)/kg = 1/s² ✓"},
{t:"Natural frequency by energy (PW's energy method)",
 steps:["Total energy E = ½ m ẋ² + ½ k x² (kinetic + strain energy; PE = mean force × displacement = (kx/2)x).","No damping ⇒ E is constant ⇒ dE/dt = 0.","m ẋ ẍ + k x ẋ = 0 ⇒ ẋ(m ẍ + k x) = 0 ⇒ m ẍ + kx = 0, the same equation."],res:"ω_n = √(k/m)"},
{t:"Logarithmic decrement",
 steps:["Underdamped response: x = X e^(−ξω_n t) sin(ω_d t + φ).","Successive peaks are one damped period T_d = 2π/ω_d apart.","x_n/x_{n+1} = e^(ξω_n T_d) ⇒ δ = ξω_n (2π/ω_d) = 2πξ/√(1 − ξ²)."],res:"δ = 2πξ/√(1 − ξ²) ≈ 2πξ (small ξ)"}],
sim:{name:"sdof",title:"rock the water tank",cap:"Set the tank's mass, the tower's stiffness and the damping. Top: the sway after one push. Bottom: amplification of a steady shaking at different rhythms, with your ratio marked."},
solved:[
{t:"Three short ones",level:"basic",given:"(a) 10 swings a second, 1 mm to each side. (b) A machine sinks its springs by 25 mm, g = 10. (c) 20 kg between two springs of 1000 N/m.",req:"(a) The greatest speed. (b) The speed at which it shakes most. (c) The time for 5 swings.",assume:"No damping.",eq:"v = ωA<br>ω<sub>n</sub> = √(g/Δ)<br>ω<sub>n</sub> = √(k/m)",
rows:[["<b>(a)</b> ω = 2π × 10","2π × 10 per second × 1 mm","62.8 mm/s"],["<b>(b)</b> When it turns at its own rhythm","√((10 m/s²)/(0.025 m))","20 radians a second"],["<b>(c) Side by side,</b> k = 1000 + 1000 ([[springs19]])","√(2000/20)","10 radians a second"],["<b>(c) Five swings</b>","5 × 2π/10","3.14 s"]],
answer:"62.8 mm/s, 20 radians a second, 3.14 s.",meaning:"In (b) that's the critical speed: a machine that turns with it shakes itself loose.",mistakes:"In (c) people put the springs one after the other. But both move by the same distance."},
{t:"Stiffness from counting",level:"pre",given:"5 kg make 21 swings in 11 seconds.",req:"k.",assume:"Little damping.",eq:"k = m(2πf)²",
rows:[["<b>Swings a second</b>","(21 swings)/(11 s)","1.909 a second"],["<b>Stiffness</b>","5 kg × (2π × 1.909 per second)²","719 N/m"]],
answer:"719 N/m = 0.72 N/mm.",meaning:"In the same way you find out how stiff an old bridge is.",mistakes:"People take 11/21. That's the time of one swing."},
{t:"The water tank on the hill",level:"main",given:"20 tonnes, k = 2 × 10⁶ N/m to the side, damping 5 % of the critical one.",req:"The time of a swing, also after the old earthquake code IS 1893:1984; the damping; what's left after 5 swings; and how much it grows in resonance.",assume:"The whole mass sits at the top.",eq:"ω<sub>n</sub> = √(k/m)<br>T = 2π√(Δ/g)<br>c<sub>c</sub> = 2mω<sub>n</sub><br>δ = 2πξ/√(1 − ξ²)",
rows:[["<b>Own rhythm</b>","√((2 × 10<sup>6</sup> N/m)/(20 000 kg))","10 radians a second"],["<b>One swing</b>","2π/(10 rad/s)","0.628 s"],["<b>After the code:</b> how far its weight would push it sideways","(20 000 kg × 9.81 m/s²)/(2 × 10<sup>6</sup> N/m)","Δ = 0.0981 m"],["<b>One swing after the code</b>","2π × √((0.0981 m)/(9.81 m/s²))","0.628 s ✓"],["<b>Critical damping</b>","2 × 20 000 kg × 10 rad/s","4 × 10⁵ N·s/m"],["<b>Damping</b>","0.05 × 4 × 10<sup>5</sup> N·s/m","2 × 10⁴ N·s/m"],["<b>From swing to swing</b>","2π × 0.05/√(1 − 0.05²)","δ = 0.315"],["<b>After 5 swings</b> ([[decay]])","e<sup>−5 × 0.315</sup>","0.207, so 21 %"],["<b>In resonance</b> ([[reson]])","1/(2 × 0.05)","10 times"]],
answer:"0.628 s. 21 % are left after 5 swings. In resonance 10 times as much.",meaning:"Gusts every 0.63 s are the worst for this tank.",mistakes:"People take how far the legs are pressed down by the weight. The tank sways to the side."},
{t:"How fast does a house sway?",level:"pre",given:"A concrete frame of four storeys, 12 m high. (a) Without walls. (b) With brick walls in the frame, 15 m long in the direction of the shaking.",req:"The time of a swing.",assume:"The rules of IS 1893, Part 1, of 2016. They come from measured buildings.",eq:"T<sub>a</sub> = 0.075h<sup>0.75</sup><br>T<sub>a</sub> = 0.09h/√d",
rows:[["<b>(a)</b>","0.075 × 12<sup>0.75</sup>, with the height in metres","0.48 s"],["<b>(b)</b>","(0.09 × 12)/√15, with height and length in metres","0.28 s"]],
answer:"0.48 s and 0.28 s.",meaning:"Walls make it stiffer and faster. In an earthquake it then often feels more (Act 8).",mistakes:"People use (a) for a house with walls."}],
apply:`<div class="apply">
<p><span class="tag mand">Code requires</span>For earthquakes IS 1893 (Part 1) of 2016 counts today, with the two rules of the last example. The edition of 1984 is older, but its idea is easy to follow: a water tank is one mass on one spring, T = 2π√(Δ/g), with 2 % damping for steel and 5 % for concrete.</p>
<p><span class="tag rec">Good practice</span>Put machines on springs so soft that they run faster than √2 times the rhythm of the springs. Check floors beside pumps for resonance.</p>
<p><span class="tag acad">Where it is simplified</span>A real building can sway in several ways at once. One mass on one spring fits a tank or a shed. More comes in chapter 6.9.</p></div>`,
code:[
{cite:"IS 1893:1984, cl. 5.2 Elevated Tower-Supported Tanks (verbatim from the code text on disk; superseded edition)",kind:"mandatory",text:`<p>"5.2.1 For the purpose of this analysis, elevated tanks shall be regarded as systems with a single degree of freedom with their mass concentrated at their centres of gravity."</p><p>"5.2.2 The damping in the system may be assumed as 2 percent of the critical for steel structures and 5 percent of the critical for concrete (including masonry) structures."</p><p>5.2.3: T = 2π√(Δ/g), "where Δ = the static horizontal deflection at the top of the tank under a static horizontal force equal to a weight W acting at the centre of gravity of tank."</p>`},
{cite:"IS 1893 (Part 1):2016, approximate period, as summarised in the Building Code Companion",kind:"summary",text:`<p>"Approximate period T<sub>a</sub>: RC moment frame without infill 0.075 h<sup>0.75</sup>; RC–steel composite 0.080 h<sup>0.75</sup>; steel frame 0.085 h<sup>0.75</sup>; all other buildings, including frames with masonry infill, 0.09 h/√d (d = base dimension along the shaking)." (2016 code text not on disk.)</p>`}],
stops:`A mind pushed at its weak rhythm can learn and change. A structure can't: its natural period is fixed by its mass and stiffness until an engineer changes them. And real buildings have many natural frequencies, not one.`,
practice:[
{level:"basic",q:"When the amplitude reduces every cycle, the vibration is:",o:["Forced","Undamped","Free","Damped"],a:3,w:"Damping removes energy every cycle.",src:"PW DPP, Free Vibration Q6 (key d)"},
{level:"basic",q:"If a = −bx, the period is:",o:["2πb","2π/b","2π√b","2π/√b"],a:3,w:"ω² = b, T = 2π/√b.",src:"PW DPP, Free Vibration Q7"},
{level:"pre",q:"Two springs of 4000 N/m and 1600 N/m in parallel carry 1.4 kg. The natural frequency is closest to:",o:["8 Hz","12 Hz","10 Hz","14 Hz"],a:2,w:"k = 5600 N/m; f = ω/2π, with ω = √((5600 N/m)/(1.4 kg)) = 63.2 rad/s, so f = 10.07 Hz. (In series it would be 4.55 Hz.)",src:"PW DPP, Free Vibration Q2 (key c; figure shows the springs in parallel)"},
{level:"pre",q:"A simple pendulum 2.5 m long, g = 10 m/s². Its natural frequency is:",o:["π Hz","1/π Hz","1 Hz","2 Hz"],a:1,w:"ω = √(g/l) = √((10 m/s²)/(2.5 m)) = 2 rad/s, and f = ω/2π = 1/π Hz = 0.32 Hz.",src:"PW DPP, Free Vibration Q5 (key b)"},
{level:"pre",q:"Two identical springs k in series carry m. Compared with one spring, ω_n becomes:",o:["Twice","√2 times","1/√2 times","Half"],a:2,w:"k/2 ⇒ ω/√2."},
{level:"pre",q:"A machine settles 1 mm under its own weight. Its natural frequency is about:",o:["1.6 Hz","9.9 Hz","15.8 Hz","99 Hz"],a:2,w:"ω_n = √(g/Δ) = √((9.81 m/s²)/(0.001 m)) = 99 rad/s; f = ω/2π = 15.8 Hz."},
{level:"pre",q:"Successive amplitudes 10 mm and 8 mm. The damping ratio is about:",o:["0.020","0.036","0.223","0.050"],a:1,w:"δ = ln(1.25) = 0.223; ξ ≈ δ/2π = 0.0355."},
{level:"pre",q:"Approximate period of a 20 m bare RC moment frame (IS 1893:2016, as summarised):",o:["0.40 s","0.71 s","0.90 s","1.50 s"],a:1,w:"0.075 × 20^0.75 = 0.71 s."},
{level:"main",ar:true,q:"Assertion (A): Vibration isolation of a machine requires its operating frequency to exceed √2 times the natural frequency of its mounting. Reason (R): The dynamic magnification factor is greatest at resonance.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:1,w:"Both true, but the √2 limit comes from transmissibility falling below 1 for r > √2, not from where the DMF peaks."}],
remember:["ω_n = √(k/m) = √(g/Δ), T = 2π√(m/k).", "One after the other: 1/k = 1/k₁ + 1/k₂. Side by side: k = k₁ + k₂.", "Stiffness: 3EI/L³ balcony, 48EI/L³ on two supports, 192EI/L³ fixed at both ends.", "Damping: c_c = 2mω_n, ξ = c/c_c, δ ≈ 2πξ.", "Resonance: 1/(2ξ) times. Machines need r > √2.", "IS 1893 of 2016: T_a = 0.075h^0.75 for a bare concrete frame, 0.09h/√d with walls."],
formulas:[["Natural frequency","ωn = √(k/m) = √(g/δst)"],["Period","T = 2π√(m/k)"],["Springs","series 1/k = Σ1/ki; parallel k = Σki"],["Beam stiffness","3EI/L³, 48EI/L³, 192EI/L³"],["Critical damping","cc = 2√(km) = 2mωn"],["Damped frequency","ωd = ωn√(1 − ξ²)"],["Log decrement","δ = 2πξ/√(1−ξ²) ≈ 2πξ"],["DMF","1/√((1−r²)² + (2ξr)²); 1/2ξ at r = 1"],["IS 1893:1984 tank","T = 2π√(Δ/g)"],["IS 1893:2016 (Companion)","T_a = 0.075h^0.75; 0.09h/√d"]],
relief:"The linemen come back to restore power to the high plots; the cinema roof is made safe and its gate rehung. They are the first people Tripura has seen in two years.",blessing:"Vāstoṣpati, guardian of the dwelling: the high plot is ready for its first house.",
sources:["PW; Engineering Mechanics; Free Vibration of SDOF 01–02 (energy method p. 17, page image read); DPP 01 'Free Vibration' Q1–Q8 with key","IS 1893:1984 cl. 5.2 (text on disk); IS 1893 (Part 1):2016 via Building Code Companion (code not on disk)","Derivations above; numbers in qa/act1_checks.py"]
});
