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
theory:`<h4>Three nearly identical ideas</h4>
<ul class="plain"><li><b>Centre of gravity (CG):</b> the point through which the resultant of all the elementary weights acts (1.2, resultant of parallel forces).</li><li><b>Centre of mass:</b> the same, weighted by mass. Identical to the CG in uniform gravity, which is assumed for all civil engineering structures.</li><li><b>Centroid:</b> the geometric centre of a line, area or volume. Identical to the CG for a homogeneous body.</li></ul>
<div class="eq"><div>x̄ = ∫x dA / ∫dA = Σ A<sub>i</sub>x<sub>i</sub> / Σ A<sub>i</sub><br>ȳ = Σ A<sub>i</sub>y<sub>i</sub> / Σ A<sub>i</sub></div><div>Point masses: x<sub>cm</sub> = Σ m<sub>i</sub>x<sub>i</sub> / Σ m<sub>i</sub></div></div>
<p>This is Varignon's theorem (1.2): the first moment of the whole area about an axis equals the sum of the first moments of its parts. The first moment of an area about an axis through its own centroid is zero, which is the defining property used again in 1.8 and Act 5.</p>
<h4>Standard shapes</h4>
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
<h4>Composite areas and holes</h4>
<p>Split the shape into simple pieces; tabulate A and the centroid of each; take the weighted average. A hole is a negative area. Use symmetry first: if the shape has an axis of symmetry, the centroid lies on it.</p>
<h4>Theorems of Pappus–Guldinus</h4>
<div class="eq"><div>Surface of revolution: S = 2π ȳ L <span>L = length of the generating curve<br>ȳ = distance of its centroid from the axis</span></div><div>Solid of revolution: V = 2π ȳ A <span>A = generating area</span></div></div>
<p>Valid when the generating curve or area lies wholly on one side of the axis.</p>
<p class="trap"><b>Exam pairs.</b> 4r/3π (area) vs 2r/π (wire); solid hemisphere 3r/8 vs shell r/2; solid cone h/4 vs hollow cone h/3.</p>`,
deriv:[
{t:"Triangle: centroid at h/3 from the base",open:true,
 steps:["Strip at height y above the base, parallel to it, of width b(h − y)/h and thickness dy.","First moment about the base: ∫₀ʰ y b(h − y)/h dy = (b/h)(h³/2 − h³/3) = bh²/6.","Area = bh/2.","ȳ = (bh²/6)/(bh/2) = h/3."],res:"ȳ = h/3 from the base",check:"[length³]/[length²] = length ✓"},
{t:"Semicircular area: 4r/3π",
 steps:["Polar strip at angle θ: a thin triangle from the centre of area (r²/2) dθ, centroid at (2r/3) from the centre, height (2r/3) sin θ above the diameter.","First moment: ∫₀^π (2r/3) sin θ × (r²/2) dθ = (r³/3)[−cos θ]₀^π = 2r³/3.","Area = πr²/2.","ȳ = (2r³/3)/(πr²/2) = 4r/3π."],res:"ȳ = 4r/(3π) ≈ 0.424 r"}],
sim:{name:"tsection",title:"shape the T-beam",cap:"Change the flange and web. The red line is the centroidal axis; watch it climb towards the heavy flange. The readout also gives I, used in 1.8."},
solved:[
{t:"Two point masses (PW practice sheet)",level:"basic",given:"3 kg at x = 4 m and 5 kg at x = 8 m.",req:"Centre of mass.",assume:"Point masses on the x-axis.",eq:"x_cm = Σm x/Σm",rows:[["x_cm","(3 × 4 + 5 × 8)/8","6.5 m"]],answer:"6.5 m from the origin.",meaning:"PW's options are printed in cm, but the inputs are in metres; the answer is 6.5 m (key d).",mistakes:"Taking the simple average (6 m)."},
{t:"Deivyanshuu's T-section",level:"basic",given:"Flange 40 × 10 cm over a web 20 cm wide × 40 cm deep (total depth 50 cm).",req:"Centroid from the bottom.",assume:"Homogeneous section.",eq:"ȳ = ΣA y/ΣA",rows:[["Flange","A = 400 cm², y = 45 cm","—"],["Web","A = 800 cm², y = 20 cm","—"],["ȳ","(400 × 45 + 800 × 20)/1200","28.33 cm"]],answer:"28.33 cm from the bottom (21.67 cm below the top).",meaning:"The wide flange pulls the centroid 3.33 cm above mid-depth.",mistakes:"Adapted from PW DPP Q2, whose figure is ambiguous. PW's discussion reads the web as 50 cm deep, giving ȳ = 33.57 cm, and its printed key (71.31) matches neither reading. Check the dimension before computing."},
{t:"An equal angle 100 × 100 × 10 mm",level:"pre",given:"Two legs 100 mm long, 10 mm thick.",req:"Centroid from the outer faces.",assume:"Square corner, no root radius.",eq:"split it into a 100 × 10 leg and a 90 × 10 leg<br>x̄ = Σ(A x)/ΣA",rows:[["Horizontal leg","A = 1000 mm², ȳ = 5 mm","—"],["Vertical leg (above it)","A = 900 mm², ȳ = 10 + 45 = 55 mm","—"],["ȳ","(1000 × 5 + 900 × 55)/1900","28.68 mm"],["x̄","by symmetry","28.68 mm"]],answer:"28.68 mm from each outer face.",meaning:"The centroid lies just outside the 10 mm thick corner material, in empty air, which is why bolts in an angle are eccentric to its centroid (Act 9).",mistakes:"Double-counting the 10 × 10 corner square."},
{t:"A plate with a hole",level:"pre",given:"200 × 100 mm plate; 40 mm diameter hole centred at (50, 50) mm.",req:"Centroid.",assume:"Hole is a negative area.",eq:"x̄ = (A₁x₁ − A₂x₂)/(A₁ − A₂)",rows:[["Plate","A₁ = 20 000 mm², x₁ = 100 mm","—"],["Hole","A₂ = π × 20² = 1256.6 mm², x₂ = 50 mm","—"],["x̄","(2 000 000 − 62 832)/18 743","103.35 mm"],["ȳ","symmetry about y = 50","50 mm"]],answer:"(103.35, 50) mm.",meaning:"The hole pushes the centroid 3.35 mm away from itself.",mistakes:"Adding the hole's area instead of subtracting it."},
{t:"Deivyanshuu's ring well by Pappus",level:"main",given:"Concrete ring: inner radius 0.60 m, wall 0.15 m, height 1 m; RCC 25 kN/m³ (IS 456 cl. 19.2.1).",req:"Volume and weight.",assume:"Rectangle 0.15 × 1.0 m revolved about the well axis.",eq:"V = 2π ȳ A",rows:[["A","0.15 × 1.0","0.15 m²"],["ȳ","0.60 + 0.075","0.675 m"],["V","2π × 0.675 × 0.15","0.636 m³"],["Check","π(0.75² − 0.60²) × 1","0.636 m³ ✓"],["Weight","0.636 × 25","15.9 kN"]],answer:"0.636 m³, 15.9 kN per ring.",meaning:"Pappus gives volumes where subtraction would be ugly (tapered or curved sections).",mistakes:"Using the inner or outer radius instead of the centroid radius."}],
apply:`<div class="apply">
<p><span class="tag mand">Code requires</span>When a slab is cast with a beam, IS 456:2000 cl. 23.1.2 fixes how wide the flange of the resulting T-beam may be taken (quoted below); the centroid and neutral axis then follow as above.</p>
<p><span class="tag rec">Good practice</span>Loads are placed through, or checked against, the centroid of a foundation: a footing loaded off its centroid tilts and settles unevenly (Act 7).</p>
<p><span class="tag acad">Academic simplification</span>CG = centroid assumes a homogeneous body. A reinforced concrete section is not homogeneous; Act 8 handles it with a transformed section.</p></div>`,
code:[{cite:"IS 456:2000, cl. 23.1.2 Effective Width of Flange (from the code text on disk; the formulas are garbled in the extracted text and are written here in standard notation)",kind:"mandatory",text:`<p>In the absence of more accurate determination: a) for T-beams b<sub>f</sub> = l<sub>0</sub>/6 + b<sub>w</sub> + 6D<sub>f</sub>; b) for L-beams b<sub>f</sub> = l<sub>0</sub>/12 + b<sub>w</sub> + 3D<sub>f</sub>; but in no case greater than the breadth of the web plus half the sum of the clear distances to the adjacent beams on either side. l<sub>0</sub> is the distance between points of zero moments; "for continuous beams and frames, l<sub>0</sub> may be assumed as 0.7 times the effective span".</p>`}],
stops:`A heart is something a body can't live without; a centroid is bookkeeping: nothing is concentrated there. In very tall structures, gravity varies slightly with height and the CG and centre of mass separate by a negligible amount; in this course they are the same.`,
practice:[
{level:"basic",q:"Centre of mass of 3 kg at 4 m and 5 kg at 8 m on the x-axis:",o:["2 m","4 m","7 m","6.5 m"],a:3,w:"(3 × 4 + 5 × 8)/8 = 6.5 m. (PW's options print cm; the inputs are metres.)",src:"PW DPP, CoM and MI Q4 (key d)"},
{level:"basic",q:"The centroid of a semicircular area of radius 30 mm from its diameter is:",o:["9.55 mm","12.73 mm","15 mm","19.1 mm"],a:1,w:"4r/3π = 12.73 mm. 19.1 mm (2r/π) is a semicircular wire."},
{level:"basic",q:"The CG of a solid right circular cone of height h from its base is:",o:["h/2","h/3","h/4","3h/8"],a:2,w:"Solid cone h/4; hollow cone surface h/3."},
{level:"basic",q:"The centroid of a solid hemisphere from its flat face is:",o:["r/2","3r/8","4r/3π","2r/5"],a:1,w:"3r/8 solid; r/2 thin shell."},
{level:"pre",q:"A semicircular arc of radius r is rotated about its diameter. Pappus gives the surface area:",o:["2πr²","πr²","4πr²","4πr²/3"],a:2,w:"S = 2π(2r/π)(πr) = 4πr², the area of a sphere."},
{level:"pre",q:"For a triangle of height h, the centroid from the apex is:",o:["h/3","h/2","2h/3","3h/4"],a:2,w:"h/3 from the base, so 2h/3 from the apex."},
{level:"main",ar:true,q:"Assertion (A): The centroid of an equal angle section lies outside the material. Reason (R): The centroid of a composite area is the area-weighted average of the centroids of its parts.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"For 100 × 100 × 10, x̄ = ȳ = 28.68 mm while the material at the corner is only 10 mm thick, so the weighted average lands in empty space."}],
remember:["x̄ = ΣAx/ΣA; holes are negative areas; use symmetry first.","Triangle h/3 from the base. Semicircle area 4r/3π; arc 2r/π.","Solid cone h/4, hollow cone h/3; solid hemisphere 3r/8, shell r/2.","Pappus: S = 2πȳL, V = 2πȳA (curve or area on one side of the axis).","IS 456 cl. 23.1.2: T-beam b_f = l₀/6 + b_w + 6D_f; L-beam l₀/12 + b_w + 3D_f."],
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
theory:`<h4>Second moment of area</h4>
<div class="eq"><div>I<sub>xx</sub> = ∫ y² dA<br>I<sub>yy</sub> = ∫ x² dA <span>units mm⁴, cm⁴, m⁴</span></div><div>Radius of gyration k = √(I/A)<br>Section modulus Z = I/y<sub>max</sub> (mm³)</div></div>
<p>Called "moment of inertia" by analogy, the area quantity measures <b>resistance to bending</b>: bending stress σ = My/I and deflection ∝ 1/(EI) both come from it (Act 5); buckling load ∝ I (Act 5, 5.11).</p>
<h4>Two theorems</h4>
<div class="eq"><div>Parallel axis: I = I<sub>G</sub> + A h² <span>h = distance between the axis and the parallel centroidal axis</span></div><div>Perpendicular axis (plane areas): I<sub>zz</sub> = J = I<sub>xx</sub> + I<sub>yy</sub></div></div>
<p>The parallel-axis theorem works only <em>from the centroidal axis</em>. To move between two non-centroidal axes, go through the centroid. I<sub>G</sub> is the least I among parallel axes.</p>
<h4>Standard sections</h4>
<div class="tbl"><table><thead><tr><th>Section</th><th>About its centroidal axis</th><th>Other</th></tr></thead><tbody>
<tr><td>Rectangle b × d</td><td class="f">bd³/12</td><td class="f">bd³/3 about the base</td></tr>
<tr><td>Hollow rectangle (symmetric)</td><td class="f">(BD³ − bd³)/12</td><td class="f">same axis only</td></tr>
<tr><td>Triangle b × h</td><td class="f">bh³/36</td><td class="f">bh³/12 about the base, bh³/4 about the apex</td></tr>
<tr><td>Circle, diameter d</td><td class="f">πd⁴/64</td><td class="f">J = πd⁴/32 (polar)</td></tr>
<tr><td>Hollow circle</td><td class="f">π(D⁴ − d⁴)/64</td><td class="f">J = π(D⁴ − d⁴)/32</td></tr>
<tr><td>Semicircle, radius r</td><td class="f">≈ 0.110 r⁴ (= πr⁴/8 − 8r⁴/9π)</td><td class="f">πr⁴/8 about the diameter</td></tr>
<tr><td>Quarter circle</td><td class="f">≈ 0.055 r⁴</td><td class="f">πr⁴/16 about a straight edge</td></tr>
</tbody></table></div>
<p>Radii of gyration to remember: rectangle k = d/√12 = 0.289 d; solid circle k = d/4.</p>
<h4>Mass moment of inertia</h4>
<div class="tbl"><table><thead><tr><th>Body</th><th>Mass MI</th></tr></thead><tbody>
<tr><td>Thin rod, about the centre / an end</td><td class="f">mL²/12 / mL²/3</td></tr>
<tr><td>Thin ring about its axis</td><td class="f">mr²</td></tr>
<tr><td>Disc or solid cylinder about its axis</td><td class="f">mr²/2</td></tr>
<tr><td>Solid sphere / thin hollow sphere</td><td class="f">2mr²/5 / 2mr²/3</td></tr>
</tbody></table></div>
<p>Mass MI (kg·m²) governs rotational dynamics; area MI (m⁴) governs bending. Same mathematics, different physics.</p>`,
deriv:[
{t:"Rectangle: I = bd³/12",open:true,
 steps:["Strip at distance y from the centroidal axis, width b, thickness dy: dA = b dy.","I = ∫ y² b dy from −d/2 to d/2 = b[y³/3] = b(d³/24 + d³/24).","= bd³/12."],res:"I_G = bd³/12",check:"[length][length³] = length⁴ ✓"},
{t:"Parallel-axis theorem",
 steps:["Let y' be measured from the centroidal axis and the new axis be at distance h: y = y' + h.","I = ∫(y' + h)² dA = ∫y'² dA + 2h∫y' dA + h²∫dA.","∫y' dA = 0, because the first moment about a centroidal axis is zero (1.7).","I = I_G + A h²."],res:"I = I_G + Ah²"}],
sim:{name:"tsection",title:"shape the section",cap:"Deepen the web and watch I climb with the cube of the depth; then move material into a wider flange."},
solved:[
{t:"The ruler, flat and on edge",level:"basic",given:"Plastic ruler 30 mm wide, 3 mm thick.",req:"I about the bending axis in each orientation.",assume:"Rectangular section; bending about the horizontal centroidal axis.",eq:"I = bd³/12",rows:[["Flat","30 × 3³/12","67.5 mm⁴"],["On edge","3 × 30³/12","6 750 mm⁴"],["Ratio","6 750/67.5","100"]],answer:"100 times stiffer on edge.",meaning:"Deflection ∝ 1/I, so the eraser sags a hundred times less.",mistakes:"Cubing the width instead of the depth (the dimension perpendicular to the bending axis)."},
{t:"Hollow sections (PW practice sheet)",level:"basic",given:"(a) Rectangle 10 × 8 cm with a central 5 × 4 cm hole. (b) Tube, 8 cm outer, 6 cm inner diameter.",req:"I about the centroidal axis.",assume:"Symmetric holes, so centroids coincide.",eq:"I = I of the outer shape − I of the hole<br>rectangle: b d³/12, circle: π d⁴/64",rows:[["(a)","(10 × 8³ − 5 × 4³)/12","400 cm⁴"],["(b)","π(8⁴ − 6⁴)/64","137.4 cm⁴"]],answer:"(a) 400 cm⁴ (key a). (b) 137.4 cm⁴ (PW's 137.375 uses π = 3.14; key b).",meaning:"",mistakes:"Subtracting areas, or subtracting diameters before raising to the fourth power."},
{t:"A channel-like section (PW practice sheet)",level:"pre",given:"Overall 6 cm wide and 10 cm deep; flanges 2 cm thick; web 2 cm thick; x-axis at mid-depth.",req:"I_xx.",assume:"The 4 × 6 cm notch is removed from the 6 × 10 rectangle; both share the x-axis.",eq:"I = BD³/12 − bd³/12",rows:[["Outer","6 × 10³/12","500 cm⁴"],["Notch","4 × 6³/12","72 cm⁴"],["I_xx","500 − 72","428 cm⁴"]],answer:"428 cm⁴ (key 428).",meaning:"Subtraction works directly because the notch is symmetric about the same axis.",mistakes:"Using the parallel-axis theorem when it isn't needed (correct, but slower)."},
{t:"Deivyanshuu's T-section about its centroid",level:"pre",given:"Same T as 1.7: flange 40 × 10, web 20 × 40 cm; ȳ = 28.33 cm.",req:"I about the horizontal centroidal axis.",assume:"Parallel-axis theorem for each part.",eq:"I = Σ(I_G + A h²)",rows:[["Flange, own","40 × 10³/12","3 333 cm⁴"],["Flange, shift","400 × (45 − 28.33)²","111 111 cm⁴"],["Web, own","20 × 40³/12","106 667 cm⁴"],["Web, shift","800 × (28.33 − 20)²","55 556 cm⁴"],["I_xx","3333 + 111 111 + 106 667 + 55 556","276 667 cm⁴"]],answer:"276 667 cm⁴ ≈ 2.77 × 10⁵ cm⁴.",meaning:"The shift terms are 60 % of the total: most of the stiffness comes from where the parts sit. PW's discussion reads the web as 50 cm and gets 468 810 cm⁴ by the same method.",mistakes:"Applying Ah² with h measured from the bottom instead of from the composite centroid."},
{t:"A shaft and a beam",level:"main",given:"(a) Solid shaft d = 50 mm. (b) RCC beam 230 × 450 mm (gross section).",req:"(a) Polar MI. (b) I and Z about the horizontal centroidal axis.",assume:"Homogeneous gross sections.",eq:"J = πd⁴/32<br>I = bd³/12<br>Z = bd²/6",rows:[["(a) J","π × 50⁴/32","6.14 × 10⁵ mm⁴"],["(b) I","230 × 450³/12","1.747 × 10⁹ mm⁴"],["(b) Z","230 × 450²/6","7.76 × 10⁶ mm³"]],answer:"(a) 6.14 × 10⁵ mm⁴. (b) I = 1.747 × 10⁹ mm⁴, Z = 7.76 × 10⁶ mm³.",meaning:"J governs twisting of the shaft (Act 5, 5.8); I and Z govern the beam's deflection and stress. The gross concrete section overstates a cracked RCC beam's stiffness (Act 8).",mistakes:"Using πd⁴/64 (bending) for torsion."}],
apply:`<div class="apply">
<p><span class="tag mand">Code requires</span>IS 456:2000 gives the material constants that combine with I to make stiffness EI: E<sub>c</sub> (cl. 6.2.3.1) and E<sub>s</sub> (cl. 5.6.3), quoted below.</p>
<p><span class="tag rec">Good practice</span>Deepening a beam is the cheapest way to cut deflection: I grows with d³. Steel I-sections put about 80–90 % of their bending resistance in the flanges.</p>
<p><span class="tag acad">Academic simplification</span>All I values here are for gross, uncracked, homogeneous sections. RCC uses a cracked transformed section (Act 8).</p></div>`,
code:[{cite:"IS 456:2000, cl. 6.2.3.1, 6.2.2 and 5.6.3 (each checked against the code text on disk)",kind:"advisory",text:`<p>cl. 6.2.3.1: short-term static modulus of elasticity of concrete E<sub>c</sub> = 5000√f<sub>ck</sub> N/mm².</p><p>cl. 6.2.2: "Flexural strength, f<sub>cr</sub> = 0.7√f<sub>ck</sub> N/mm², where f<sub>ck</sub> is the characteristic cube compressive strength of concrete in N/mm²."</p><p>cl. 5.6.3: "The modulus of elasticity of steel shall be taken as 200 kN/mm²."</p>`}],
codeNote:`For M25, E<sub>c</sub> = 5000√25 = 25 000 N/mm², one-eighth of steel's 200 000 N/mm².`,
stops:`"Distance counts squared" is exact; the analogy isn't. Area moment of inertia has nothing to do with mass or motion: it's pure geometry. Don't mix it up with mass moment of inertia, which governs spinning.`,
practice:[
{level:"basic",q:"I of a hollow rectangle, outer 10 × 8 cm, inner 5 × 4 cm, about its horizontal centroidal axis:",o:["400 cm⁴","600 cm⁴","800 cm⁴","450 cm⁴"],a:0,w:"(10 × 512 − 5 × 64)/12 = 400 cm⁴.",src:"PW DPP, CoM and MI Q5 (key a)"},
{level:"basic",q:"A hollow circular section, 8 cm outer and 6 cm inner diameter, has I about a diameter of:",o:["194.7 cm⁴","137.4 cm⁴","400 cm⁴","201.0 cm⁴"],a:1,w:"π(4096 − 1296)/64 = 137.4 cm⁴.",src:"PW DPP, CoM and MI Q6 (key b)"},
{level:"basic",q:"The ratio of a triangle's MI about its base to that about its parallel centroidal axis is:",o:["2","3","4","9"],a:1,w:"(bh³/12)/(bh³/36) = 3."},
{level:"pre",q:"The radius of gyration of a solid circle of diameter d about a diameter is:",o:["d/2","d/4","d/√8","d/√12"],a:1,w:"√((πd⁴/64)/(πd²/4)) = d/4."},
{level:"pre",q:"The polar MI of a solid 50 mm shaft is about:",o:["3.07 × 10⁵ mm⁴","6.14 × 10⁵ mm⁴","1.23 × 10⁶ mm⁴","2.45 × 10⁶ mm⁴"],a:1,w:"πd⁴/32 = 6.14 × 10⁵ mm⁴; 3.07 × 10⁵ is I about a diameter."},
{level:"pre",q:"If the depth of a rectangular beam is doubled at the same width, I becomes:",o:["2 times","4 times","6 times","8 times"],a:3,w:"I ∝ d³."},
{level:"main",ar:true,q:"Assertion (A): The MI of an area is least about its centroidal axis among all parallel axes. Reason (R): I = I_G + Ah², and Ah² ≥ 0.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"Any parallel axis adds the non-negative Ah²."}],
remember:["I = ∫y²dA: distance counts squared. k = √(I/A); Z = I/y_max.","Parallel axis I = I_G + Ah², always from the centroid; perpendicular axis J = I_xx + I_yy for plane areas.","Rectangle bd³/12 (centroid), bd³/3 (base). Triangle bh³/36, bh³/12 (base).","Circle πd⁴/64, polar πd⁴/32; circle k = d/4; rectangle k = 0.289 d.","Mass MI: rod mL²/12 (centre), mL²/3 (end); disc mr²/2; ring mr²; sphere 2mr²/5.","IS 456: E_c = 5000√f_ck (cl. 6.2.3.1); f_cr = 0.7√f_ck (cl. 6.2.2); E_s = 200 kN/mm² (cl. 5.6.3)."],
formulas:[["Second moment","I = ∫y² dA"],["Parallel axis","I = I_G + Ah²"],["Perpendicular axis","J = I_xx + I_yy"],["Radius of gyration","k = √(I/A)"],["Rectangle","bd³/12; bd³/3 (base)"],["Triangle","bh³/36; bh³/12 (base)"],["Circle / hollow","πd⁴/64 / π(D⁴−d⁴)/64"],["Polar, solid shaft","J = πd⁴/32"],["Mass MI","rod mL²/12; disc mr²/2; sphere 2mr²/5"],["IS 456 moduli","E_c = 5000√f_ck; E_s = 200 kN/mm²"]],
sources:["PW; Engineering Mechanics; Moment of Inertia (class notes); DPP 01 'CoM and MI' Q3 (discussion p. 5 read), Q5, Q6 with key","IS 456:2000 cl. 5.6.3, 6.2.2, 6.2.3.1 (text on disk)","Derivations above; numbers in qa/act1_checks.py"]
});

NAGAR.q(1,{
t:"Why does a building tremble, and how does it calm down?",short:"Vibrations",
sub:"Free vibration of a single degree of freedom; natural frequency by Newton and by energy; springs; damping and logarithmic decrement; resonance; IS 1893 periods",
builds:`<a href="#act1-q3">1.3 Newton and D'Alembert</a>, <a href="#act1-q8">1.8 Stiffness from I</a>`,leads:`Act 6.9: forced vibration, MDOF, Act 8.11: earthquake design`,
walk:{photo:"a1-tank",place:"The ward water tank",sk:"tanksway",why:["poor engineering"],sees:"The old ward water tank on four thin legs rocks in the afternoon wind, about once a second. Its bracing was never fitted."},
talk:[
["n","Afternoon wind. The ward water tank on its four thin legs rocks, slowly, about once a second, then settles."],
["d","Bhagavan, it shook and then stopped by itself. Why did it stop? And why does it rock at that speed and not another?"],
["v","Every structure has a rhythm of its own, its natural period. Push it once and it sways at that rhythm, smaller each time, until the small frictions inside it have used up the energy."],
["d","And if something keeps pushing at exactly that rhythm?"],
["v","Then each push lands just as the last swing returns, and the swings grow. That is resonance, and it is why this tank needs its bracing. Let us find its rhythm first."]],
feeling:`<p>A structure is not a dead thing. Stiff, light structures have a fast, nervous rhythm; tall, heavy, flexible ones sway slowly, like deep breathing. Damping is how a structure calms down: internal frictions turn the sway into heat. Without damping, one push would make it sway forever.</p>`,
voice:{who:"The water tank speaks",text:`<p>I'm a heavy belly on thin legs, and I have my own rhythm. Push me once and I rock, slower and smaller, until I'm still. But if the wind or the ground pushes at my rhythm, push after push, I lose myself. Brace my legs and my rhythm quickens, out of reach of the wind.</p>`},
theory:`<h4>Single degree of freedom (SDOF), free and undamped</h4>
<p>A mass m on a spring of stiffness k, displaced and released, obeys m ẍ + k x = 0 (Newton, or D'Alembert, 1.3). The motion is simple harmonic: x = X sin(ω<sub>n</sub>t + φ), with velocity amplitude ω<sub>n</sub>X and acceleration amplitude ω<sub>n</sub>²X.</p>
<div class="eq"><div>ω<sub>n</sub> = √(k/m) rad/s<br>f<sub>n</sub> = ω<sub>n</sub>/2π Hz<br>T = 2π√(m/k) s</div><div>Static deflection δ<sub>st</sub> = mg/k ⇒ ω<sub>n</sub> = √(g/δ<sub>st</sub>), f<sub>n</sub> ≈ 0.4985/√δ<sub>st</sub> (δ in m)</div><div>Simple pendulum: T = 2π√(L/g)<br>a = −b x ⇒ T = 2π/√b</div></div>
<h4>Stiffness</h4>
<div class="tbl"><table><thead><tr><th>System</th><th>k</th></tr></thead><tbody>
<tr><td>Springs in series</td><td class="f">1/k = Σ 1/k<sub>i</sub></td></tr>
<tr><td>Springs in parallel (also a mass between two springs)</td><td class="f">k = Σ k<sub>i</sub></td></tr>
<tr><td>Cantilever, tip load</td><td class="f">3EI/L³</td></tr>
<tr><td>Simply supported, central load</td><td class="f">48EI/L³</td></tr>
<tr><td>Fixed–fixed, central load</td><td class="f">192EI/L³</td></tr>
<tr><td>Column fixed at both ends, sway without rotation</td><td class="f">12EI/h³</td></tr>
<tr><td>Axial bar</td><td class="f">AE/L</td></tr>
</tbody></table></div>
<h4>Viscous damping</h4>
<div class="eq"><div>m ẍ + c ẋ + k x = 0<br>c<sub>c</sub> = 2√(km) = 2mω<sub>n</sub><br>ξ = c/c<sub>c</sub></div><div>ξ &lt; 1 underdamped (oscillates)<br>ξ = 1 critical (fastest return without oscillation)<br>ξ &gt; 1 overdamped</div><div>ω<sub>d</sub> = ω<sub>n</sub>√(1 − ξ²)<br>δ = ln(x<sub>n</sub>/x<sub>n+1</sub>) = 2πξ/√(1 − ξ²) ≈ 2πξ<br>over N cycles δ = (1/N) ln(x₀/x<sub>N</sub>)</div></div>
<h4>Forced vibration and resonance (preview of 6.9)</h4>
<p>Under F₀ sin ωt, with r = ω/ω<sub>n</sub>, the steady amplitude = (F₀/k) × DMF:</p>
<div class="eq">DMF = 1/√((1 − r²)² + (2ξr)²)<br>at r = 1: DMF = 1/(2ξ)</div>
<p>r ≪ 1: the structure follows the load (DMF ≈ 1). r ≫ 1: it can't keep up and barely moves. Near r = 1 only damping limits the response. Transmissibility falls below 1 only for r &gt; √2, the basis of machine isolation.</p>`,
deriv:[
{t:"Natural frequency by Newton's law",open:true,
 steps:["FBD of the displaced mass: spring force −kx; D'Alembert inertia −mẍ.","m ẍ + k x = 0, i.e. ẍ + (k/m)x = 0.","Try x = X sin(ωt + φ): −ω²X sin + (k/m)X sin = 0 ⇒ ω² = k/m."],res:"ω_n = √(k/m)",check:"(N/m)/kg = 1/s² ✓"},
{t:"Natural frequency by energy (PW's energy method)",
 steps:["Total energy E = ½ m ẋ² + ½ k x² (kinetic + strain energy; PE = mean force × displacement = (kx/2)x).","No damping ⇒ E is constant ⇒ dE/dt = 0.","m ẋ ẍ + k x ẋ = 0 ⇒ ẋ(m ẍ + k x) = 0 ⇒ m ẍ + kx = 0, the same equation."],res:"ω_n = √(k/m)"},
{t:"Logarithmic decrement",
 steps:["Underdamped response: x = X e^(−ξω_n t) sin(ω_d t + φ).","Successive peaks are one damped period T_d = 2π/ω_d apart.","x_n/x_{n+1} = e^(ξω_n T_d) ⇒ δ = ξω_n (2π/ω_d) = 2πξ/√(1 − ξ²)."],res:"δ = 2πξ/√(1 − ξ²) ≈ 2πξ (small ξ)"}],
sim:{name:"sdof",title:"rock the water tank",cap:"Set the tank's mass, the tower's stiffness and the damping. Top: the sway after one push. Bottom: amplification of a steady shaking at different rhythms, with your ratio marked."},
solved:[
{t:"Quick SDOF facts (PW practice sheet)",level:"basic",given:"(a) Undamped, f = 10 Hz, amplitude 1 mm. (b) Static deflection 25 mm, g = 10. (c) 20 kg between two 1000 N/m springs on a smooth floor.",req:"(a) v_max. (b) critical speed (ω_n). (c) time for 5 cycles.",assume:"Undamped linear SDOF.",eq:"v_max = ωX<br>ω_n = √(g/δ)<br>a mass between two springs: k = k₁ + k₂",rows:[["(a)","2π × 10 × 1","62.8 mm/s"],["(b)","√(10/0.025)","20 rad/s"],["(c) ω_n","√(2000/20)","10 rad/s"],["(c) 5 cycles","5 × 2π/10","π s ≈ 3.14 s"]],answer:"(a) 62.8 mm/s (key 62.8). (b) 20 rad/s (key d). (c) π s (key a).",meaning:"A mass between two springs is a parallel arrangement: both springs resist the same displacement.",mistakes:"(c) treating the two springs as series."},
{t:"Stiffness from a measured frequency (PW practice sheet)",level:"pre",given:"A 5 kg mass makes 21 oscillations in 11 s.",req:"Spring stiffness.",assume:"Light damping (ω_d ≈ ω_n).",eq:"k = m(2πf)²",rows:[["f","21/11","1.909 Hz"],["v","5 × (2π × 1.909)²","719 N/m"]],answer:"0.72 N/mm (key a).",meaning:"Measuring frequency is how stiffness of real structures is found in tests.",mistakes:"Using f = 11/21 (that's the period)."},
{t:"The water tank on the hill",level:"main",given:"Elevated RC tank, mass 20 t; tower lateral stiffness k = 2 × 10⁶ N/m; damping 5 % of critical.",req:"Natural period (by formula and by IS 1893:1984 cl. 5.2.3); damping constant; log decrement; amplitude after 5 cycles; DMF at resonance.",assume:"SDOF with mass at the tank's CG (IS 1893:1984 cl. 5.2.1).",eq:"ω_n = √(k/m)<br>T = 2π√(Δ/g)<br>δ = 2πξ/√(1 − ξ²)",
 rows:[["ω_n","√(2 × 10⁶/20 000)","10 rad/s"],["f_n, T","10/2π; 2π/10","1.59 Hz; 0.628 s"],["Code Δ","W/k = 20 000 × 9.81/(2 × 10⁶)","0.0981 m"],["Code T","2π√(0.0981/9.81)","0.628 s ✓"],["c_c","2mω<sub>n</sub> = 2 × 20 000 × 10","4 × 10⁵ N·s/m"],["c (5 %)","0.05 × 4 × 10⁵","2 × 10⁴ N·s/m"],["δ","2π(0.05)/√(1 − 0.0025)","0.315"],["After 5 cycles","e^(−5 × 0.315)","20.7 %"],["DMF at resonance","1/(2 × 0.05)","10"]],
 answer:"T = 0.628 s by both routes; c = 2 × 10⁴ N·s/m; δ = 0.315; amplitude falls to 20.7 % in 5 cycles; resonant amplification 10.",meaning:"The code's T = 2π√(Δ/g) is ω_n = √(g/δ_st) with the static deflection taken sideways.",mistakes:"Using the vertical static deflection for a lateral mode."},
{t:"How fast does a 4-storey frame sway?",level:"pre",given:"RC moment frame, height 12 m. (a) Bare frame. (b) With brick infill, base 15 m in the shaking direction.",req:"Approximate period T_a.",assume:"IS 1893 (Part 1):2016 empirical formulas as summarised in the Building Code Companion.",eq:"T_a = 0.075h^0.75<br>T_a = 0.09h/√d",rows:[["(a)","0.075 × 12^0.75 = 0.075 × 6.45","0.48 s"],["(b)","0.09 × 12/√15","0.28 s"]],answer:"(a) 0.48 s; (b) 0.28 s.",meaning:"Infill stiffens the building and shortens the period; a shorter period often sits on the spectrum's plateau and attracts more force (Act 8).",mistakes:"Using the bare-frame formula for an infilled building."}],
apply:`<div class="apply">
<p><span class="tag mand">Code requires</span>IS 1893:1984 cl. 5.2 treats elevated tanks as SDOF systems with 2 % (steel) or 5 % (concrete) damping and T = 2π√(Δ/g) (verbatim below). Note: the 1984 edition is the one on disk; current earthquake design follows IS 1893 (Part 1):2016, whose period formulas are quoted from the Companion summary.</p>
<p><span class="tag rec">Good practice</span>Machines are mounted so their operating speed is well above √2 × the mount's natural frequency; floors near pumps and generators are checked for resonance.</p>
<p><span class="tag acad">Academic simplification</span>Real buildings have many modes; the SDOF model suits a tank or a one-storey shed. Act 6.9 adds forced and two-degree systems.</p></div>`,
code:[
{cite:"IS 1893:1984, cl. 5.2 Elevated Tower-Supported Tanks (verbatim from the code text on disk; superseded edition)",kind:"mandatory",text:`<p>"5.2.1 For the purpose of this analysis, elevated tanks shall be regarded as systems with a single degree of freedom with their mass concentrated at their centres of gravity."</p><p>"5.2.2 The damping in the system may be assumed as 2 percent of the critical for steel structures and 5 percent of the critical for concrete (including masonry) structures."</p><p>5.2.3: T = 2π√(Δ/g), "where Δ = the static horizontal deflection at the top of the tank under a static horizontal force equal to a weight W acting at the centre of gravity of tank."</p>`},
{cite:"IS 1893 (Part 1):2016, approximate period, as summarised in the Building Code Companion",kind:"summary",text:`<p>"Approximate period T<sub>a</sub>: RC moment frame without infill 0.075 h<sup>0.75</sup>; RC–steel composite 0.080 h<sup>0.75</sup>; steel frame 0.085 h<sup>0.75</sup>; all other buildings, including frames with masonry infill, 0.09 h/√d (d = base dimension along the shaking)." (2016 code text not on disk.)</p>`}],
stops:`A mind pushed at its weak rhythm can learn and change. A structure can't: its natural period is fixed by its mass and stiffness until an engineer changes them. And real buildings have many natural frequencies, not one.`,
practice:[
{level:"basic",q:"When the amplitude reduces every cycle, the vibration is:",o:["Forced","Undamped","Free","Damped"],a:3,w:"Damping removes energy every cycle.",src:"PW DPP, Free Vibration Q6 (key d)"},
{level:"basic",q:"If a = −bx, the period is:",o:["2πb","2π/b","2π√b","2π/√b"],a:3,w:"ω² = b, T = 2π/√b.",src:"PW DPP, Free Vibration Q7"},
{level:"pre",q:"Two springs of 4000 N/m and 1600 N/m in parallel carry 1.4 kg. The natural frequency is closest to:",o:["8 Hz","12 Hz","10 Hz","14 Hz"],a:2,w:"k = 5600 N/m; f = √(5600/1.4)/2π = 10.07 Hz. (In series it would be 4.55 Hz.)",src:"PW DPP, Free Vibration Q2 (key c; figure shows the springs in parallel)"},
{level:"pre",q:"A simple pendulum 2.5 m long, g = 10 m/s². Its natural frequency is:",o:["π Hz","1/π Hz","1 Hz","2 Hz"],a:1,w:"f = (1/2π)√(10/2.5) = 2/2π = 1/π Hz.",src:"PW DPP, Free Vibration Q5 (key b)"},
{level:"pre",q:"Two identical springs k in series carry m. Compared with one spring, ω_n becomes:",o:["Twice","√2 times","1/√2 times","Half"],a:2,w:"k/2 ⇒ ω/√2."},
{level:"pre",q:"A machine settles 1 mm under its own weight. Its natural frequency is about:",o:["1.6 Hz","9.9 Hz","15.8 Hz","99 Hz"],a:2,w:"ω_n = √(9.81/0.001) = 99 rad/s; f = 15.8 Hz."},
{level:"pre",q:"Successive amplitudes 10 mm and 8 mm. The damping ratio is about:",o:["0.020","0.036","0.223","0.050"],a:1,w:"δ = ln(1.25) = 0.223; ξ ≈ δ/2π = 0.0355."},
{level:"pre",q:"Approximate period of a 20 m bare RC moment frame (IS 1893:2016, as summarised):",o:["0.40 s","0.71 s","0.90 s","1.50 s"],a:1,w:"0.075 × 20^0.75 = 0.71 s."},
{level:"main",ar:true,q:"Assertion (A): Vibration isolation of a machine requires its operating frequency to exceed √2 times the natural frequency of its mounting. Reason (R): The dynamic magnification factor is greatest at resonance.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:1,w:"Both true, but the √2 limit comes from transmissibility falling below 1 for r > √2, not from where the DMF peaks."}],
remember:["ω_n = √(k/m) = √(g/δ_st); f = ω/2π; T = 2π√(m/k); v_max = ωX.","Series 1/k = Σ1/k_i; parallel (and a mass between two springs) k = Σk_i. Cantilever 3EI/L³, SS 48EI/L³, fixed–fixed 192EI/L³.","c_c = 2√(km) = 2mω_n; ξ = c/c_c; ω_d = ω_n√(1 − ξ²); δ ≈ 2πξ.","Resonance r = 1, DMF = 1/(2ξ); isolation needs r > √2.","IS 1893:1984 cl. 5.2: tank as SDOF; damping 2 % steel, 5 % concrete; T = 2π√(Δ/g).","IS 1893:2016 (Companion): T_a = 0.075h^0.75 bare RC frame; 0.09h/√d with infill."],
formulas:[["Natural frequency","ωn = √(k/m) = √(g/δst)"],["Period","T = 2π√(m/k)"],["Springs","series 1/k = Σ1/ki; parallel k = Σki"],["Beam stiffness","3EI/L³, 48EI/L³, 192EI/L³"],["Critical damping","cc = 2√(km) = 2mωn"],["Damped frequency","ωd = ωn√(1 − ξ²)"],["Log decrement","δ = 2πξ/√(1−ξ²) ≈ 2πξ"],["DMF","1/√((1−r²)² + (2ξr)²); 1/2ξ at r = 1"],["IS 1893:1984 tank","T = 2π√(Δ/g)"],["IS 1893:2016 (Companion)","T_a = 0.075h^0.75; 0.09h/√d"]],
relief:"The linemen come back to restore power to the high plots; the cinema roof is made safe and its gate rehung. They are the first people Tripura has seen in two years.",blessing:"Vāstoṣpati, guardian of the dwelling: the high plot is ready for its first house.",
sources:["PW; Engineering Mechanics; Free Vibration of SDOF 01–02 (energy method p. 17, page image read); DPP 01 'Free Vibration' Q1–Q8 with key","IS 1893:1984 cl. 5.2 (text on disk); IS 1893 (Part 1):2016 via Building Code Companion (code not on disk)","Derivations above; numbers in qa/act1_checks.py"]
});
