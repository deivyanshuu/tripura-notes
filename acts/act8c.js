/* Act 8: chapters 8.9–8.11. Numbers: _build/curriculum/qa/act8_checks.py */
NAGAR.q(8,{
t:"Why do cracks climb above the doors?",short:"Lintels and load-bearing masonry",
sub:"Lintel loads: arching and the load triangle; lintel design; load-bearing masonry: slenderness, effective height, permissible stress and its reductions; cross walls and piers; earthquake bands",
builds:`4 Bricks and mortar, <a href="#act5-q11">5.11 Buckling</a>`,leads:`<a href="#act8-q11">8.11 Earthquakes</a>`,
walk:{place:"The row houses",sk:"lintelcrack",why:["poor engineering","bad materials"],sees:"In the old row houses, stepped cracks rise from the corners of doors and windows in a rough triangle. One timber lintel has rotted and sagged; above it the bricks have arched themselves, a few have fallen."},
talk:[
["n","The row houses, brick walls with their plaster gone. Above a doorway, the cracks form a little pointed roof."],
["d","The cracks make a triangle, Prabhu. As if the wall decided what weight to give the lintel."],
["v","That is arching. Bricks above an opening lean on each other and carry most of the wall's weight sideways to the jambs. Only the bricks inside a roughly 60° triangle press on the lintel. When the timber rotted, that triangle sagged, and you can see its outline."],
["d","Then the rest of the wall stands on itself."],
["v","Masonry is strong in compression and weak in everything else. It stands if it is thick enough for its height, well bonded, tied by cross walls, and banded against earthquakes."]],
feeling:`<p>A load-bearing brick wall is a wide, thin column. Its compressive strength depends on the bricks and the mortar together; its stability on its slenderness (height and length relative to thickness) and on the floors and cross walls that hold it laterally. Loads that arrive off-centre reduce its capacity further.</p>`,
voice:{who:"The doorway's brickwork speaks",text:`<p>When the timber beneath me rotted, my bricks leaned on each other and held most of the wall up by themselves. Only the little triangle above the door sank. Give me a concrete lintel, and I will not need to arch alone.</p>`},
theory:`<h4>Lintels</h4>
<ul class="plain"><li>Load: when there is enough masonry above (commonly, a height of wall above at least about 1.25 times the triangle's height) and enough wall either side to take the arch thrust, only the masonry inside an equilateral triangle on the span is carried; otherwise the full rectangle, plus any floor load that falls within it.</li>
<li>Triangular load W on span L: M = WL/6 (simply supported). Lintels are designed as beams (8.2–8.3); bearing on each side at least 90 mm or a tenth of the span, whichever is more (IS 1905 cl. 5.3.3); 150 mm is usual on site.</li></ul>
<h4>Load-bearing masonry (IS 1905:1987)</h4>
<ul class="plain"><li>Slenderness ratio SR = effective height/effective thickness (or effective length/effective thickness, whichever is less). Maximum SR (IS 1905 Table 7): 27 with cement or cement–lime mortar; with lime mortar 20 up to two storeys, 13 above.</li>
<li>Effective height (IS 1905 Table 4): 0.75H with full restraint top and bottom (e.g. an RCC floor bearing on the wall); 0.85H with full restraint at one end and lateral restraint at the other; 1.0H with lateral restraint only at both ends; 1.5H with full restraint at the bottom and none at the top (parapet, compound wall).</li>
<li>Permissible stress = basic compressive stress (Table 8, from unit strength and mortar) × stress reduction factor (slenderness and eccentricity) × area reduction factor (small sections) × shape modification factor.</li>
<li>Cross walls and piers stiffen long walls (effective length); openings must keep minimum piers between them.</li>
<li>Earthquake (IS 4326, companion): RC bands at plinth, lintel and roof levels; vertical steel at corners and jambs; limits on openings.</li></ul>
<p class="trap"><b>Exam traps.</b> Arching only works with enough wall above and beside the opening. Effective height uses H between centres of supports (RC slabs) or from the top of the footing. Parapets: 1.5H.</p>`,
solved:[
{t:"A new lintel for the doorway",level:"main",given:"Opening 1.5 m (effective span); wall 230 mm thick, brickwork 19 kN/m³; enough masonry above and beside it for arching.",req:"Load and moment on the lintel from the wall.",assume:"Equilateral load triangle.",eq:"W = ½L(L sin 60°)tγ<br>M = WL/6",rows:[["Triangle height","1.5 × sin 60°","1.30 m"],["W","½ × 1.5 × 1.30 × 0.23 × 19","4.26 kN"],["M","4.26 × 1.5/6","1.06 kN·m"]],answer:"About 4.3 kN, 1.1 kN·m (plus self-weight): a light lintel suffices.",meaning:"Without arching, the full wall above would load it many times more.",mistakes:"Using WL/8 (that is for a uniform load)."},
{t:"Is the row-house wall too slender?",level:"pre",given:"Wall 230 mm thick, storey height 3.2 m between RC slabs bearing on it; cement mortar.",req:"Slenderness ratio and check.",assume:"Effective height 0.75H (full restraint at both ends).",eq:"SR = h<sub>ef</sub>/t",rows:[["h<sub>ef</sub>","0.75 × 3.2","2.4 m"],["SR","2.4/0.23","10.4 ≤ 27 ✓"]],answer:"SR ≈ 10.4: well within the limit.",meaning:"With timber floors merely resting on it (1.0H) the ratio would be 13.9: still acceptable, but lower capacity.",mistakes:"Using H instead of the effective height."}],
apply:`<div class="apply">
<p><span class="tag mand">Code requires</span>IS 1905:1987 cl. 4.3 and 4.6 (effective height, slenderness) and cl. 5.3.3 (lintels). IS 4326:1993 cl. 8.4 adds lintel and roof bands in earthquake zones, and a plinth band where the soil is soft or uneven.</p>
<p><span class="tag rec">Good practice</span>Replace timber lintels with RC lintels or a continuous lintel band; prop and needle the wall during the work.</p>
<p><span class="tag acad">Academic simplification</span>The 60° triangle is a convention; real arching depends on bond, mortar and the wall beyond the opening.</p></div>`,
code:[],
stops:`Bricks do not "decide" to arch. Arching is the compressive load path that a bonded, confined wall offers when the support below gives way; it needs thrust resistance at the sides, which is why openings near corners crack worst.`,
practice:[
{level:"basic",q:"For a lintel with adequate masonry above, the load is commonly taken as the masonry within:",o:["A rectangle of height L","An equilateral triangle on the span","A semicircle","The full wall height"],a:1,w:"Arching."},
{level:"basic",q:"Bending moment for a triangular load W on a simply supported span L:",o:["WL/4","WL/6","WL/8","WL/12"],a:1,w:"Peak at mid-span."},
{level:"pre",q:"Effective height of a wall fully restrained at both ends by RC slabs (IS 1905):",o:["0.75H","0.85H","1.0H","1.5H"],a:0,w:"Table 4."},
{level:"pre",q:"Maximum slenderness ratio of a load-bearing wall in cement mortar (IS 1905):",o:["13","20","24","27"],a:3,w:"Table 7."},
{level:"pre",q:"Effective height of a parapet wall fully restrained at the bottom only:",o:["0.75H","1.0H","1.5H","2.0H"],a:2,w:"Table 4.",src:"PW Miscellaneous DPP Q12"},
{level:"main",ar:true,q:"Assertion (A): RC bands at lintel level improve the earthquake resistance of masonry buildings. Reason (R): Bands tie the walls together so that they act as a box.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"IS 4326."}],
remember:["Lintel: equilateral triangle load when arching works; M = WL/6.","SR = h_ef/t ≤ 27 (cement mortar); lime 20 (≤ 2 storeys), 13.","h_ef: 0.75H, 0.85H, 1.0H, 1.5H by restraint.","Permissible stress = basic × reduction factors.","Bands at plinth, lintel, roof."],
formulas:[["Lintel triangle","W = ½L·(L sin 60°)·t·γ"],["Moment","M = WL/6"],["Slenderness","SR = h_ef/t_ef"]],
sources:["Companion guide: IS 1905:1987 Tables 3, 7, 8 (summary)","PW; RCC; Miscellaneous 05–06 (lintels, masonry) (class notes); Miscellaneous DPP Q12","Numbers in qa/act8_checks.py"]
});

NAGAR.q(8,{
t:"How can a bridge girder be pre-squeezed?",short:"Prestressed concrete",
sub:"Principle; pre- and post-tensioning; high-tensile steel; stresses at transfer and service; cable profile and load balancing; kern; losses of prestress",
builds:`<a href="#act5-q9">5.9 Combined stresses, kern</a>, <a href="#act8-q2">8.2 Flexure</a>`,leads:`13 Bridges and roads`,
walk:{place:"The canal road bridge",sk:"footbridge",why:["climate change","poor engineering"],sees:"Under the canal-road bridge, rust stains bleed along the soffit of one precast girder. A strand has broken where water got into its duct; the girder has lost some of its camber."},
talk:[
["n","Under the canal bridge, in the cool shade. Deivyanshuu follows a rust line along the girder's belly."],
["d","This beam is thinner than the market beam, and longer. How?"],
["v","It was squeezed before it was loaded. Steel tendons stretched hard and anchored at the ends push the concrete together, more at the bottom than the top. When the traffic bends it, the bending only undoes the squeeze; the bottom never goes into tension, so it never cracks."],
["d","And if a tendon rusts?"],
["v","The squeeze goes with it. Prestressed concrete needs very strong steel, carefully protected. Mild steel would not do; its stretch is lost to the concrete's creep and shrinkage. Let's see why."]],
feeling:`<p>Concrete is strong in compression. Prestressing puts the whole section into compression in advance, eccentrically, so that service bending only reduces the compression. The member stays uncracked, stiff and durable, and can be shallower. The price: high-strength steel, anchors, and the losses that slowly steal part of the prestress.</p>`,
voice:{who:"The girder speaks",text:`<p>I was born squeezed, and I carried every lorry by letting it unsqueeze me a little. When water reached one of my strands, I lost part of my squeeze, and now I sag a little where I used to arch. Keep my tendons dry.</p>`},
theory:`<h4>Systems</h4>
<p>Pre-tensioning: tendons stretched between abutments, concrete cast, tendons released; force transferred by bond over a transmission length (factory precast elements). Post-tensioning: ducts cast in, tendons stressed after the concrete hardens and anchored at the ends (Freyssinet, Magnel, Gifford-Udall systems); ducts grouted.</p>
<h4>Stresses</h4>
<div class="eq">f = P/A ± Pe/Z ∓ M/Z</div>
<p>Check at transfer (prestress + self-weight; concrete young, P highest) and at service (after losses, full load). Load balancing: a parabolic cable of sag e over span L exerts an upward load w = 8Pe/L², balancing that much of the load. Pressure line: the line of thrust shifts by M/P; it must stay within the kern (5.9) for no tension.</p>
<h4>Losses</h4>
<ul class="plain"><li>Elastic shortening (pre-tensioning: m × f<sub>c</sub> at the steel level; post-tensioning: only for sequential stressing).</li>
<li>Shrinkage, creep (both systems; larger for pre-tensioning, stressed younger).</li>
<li>Relaxation of steel (both).</li>
<li>Friction (post-tensioning): P<sub>x</sub> = P<sub>0</sub>e<sup>−(μα + kx)</sup>, curvature and wobble.</li>
<li>Anchorage slip (post-tensioning): Δ × E<sub>s</sub>/L.</li></ul>
<p>Total losses are typically 15–25 % of the initial prestress, which is why only high-tensile steel (strain capacity several times the losses) can be used.</p>
<p class="trap"><b>Exam traps.</b> Elastic shortening and friction losses differ between pre- and post-tensioning. Load balancing needs a parabolic (not straight) cable. IS 1343 (prestressed concrete) is not on disk; its values are not quoted here.</p>`,
deriv:[{t:"Load balancing by a parabolic cable",open:true,steps:["A parabolic cable with mid-span sag e: y = 4ex(L − x)/L².","Its curvature d²y/dx² = −8e/L² is constant.","A cable under tension P presses on the concrete with w = P × curvature = 8Pe/L², uniformly upward."],res:"w = 8Pe/L²"}],
sim:{name:"prestress",title:"squeeze, then load",cap:"Stresses across a 300 × 600 mm girder (span 10 m): prestress P with eccentricity e, self-weight, and imposed load. Watch the bottom fibre approach zero."},
solved:[
{t:"Stresses in a canal-bridge girder",level:"main",given:"Rectangular 300 × 600 mm, span 10 m; P = 1000 kN at e = 150 mm below the centroid; self-weight 4.5 kN/m; imposed 10 kN/m.",req:"Stresses at mid-span top and bottom, at transfer and at service.",assume:"No losses (initial check); compression positive.",eq:"f = P/A ± Pe/Z ∓ M/Z",rows:[["P/A","10⁶/180 000","5.56 N/mm²"],["Pe/Z","10⁶ × 150/(18 × 10⁶) = 1.5 × 10⁸/(18 × 10⁶)","8.33 N/mm²"],["M<sub>sw</sub>, its stress","4.5 × 10²/8 = 56.25 kN·m; 56.25 × 10⁶/(18 × 10⁶)","3.13 N/mm²"],["Transfer: top, bottom","5.56 − 8.33 + 3.13; 5.56 + 8.33 − 3.13","0.35; 10.76 N/mm²"],["M<sub>q</sub>, its stress","10 × 10²/8 = 125 kN·m; 125 × 10⁶/(18 × 10⁶)","6.94 N/mm²"],["Service: top, bottom","0.35 + 6.94; 10.76 − 6.94","7.29; 3.82 N/mm²"]],answer:"No tension anywhere at transfer or service.",meaning:"The whole section stays in compression; with 20 % losses the bottom would still be in compression (about 0.8 × 13.89 − 3.13 − 6.94 ≈ 1.04 N/mm²).",mistakes:"Forgetting self-weight at transfer (it helps the top fibre)."},
{t:"How much load does the cable balance?",level:"pre",given:"Same girder, parabolic cable, sag 150 mm.",req:"Balanced load.",assume:"Parabola.",eq:"w = 8Pe/L²",rows:[["w","8 × 1000 × 0.15/10²","12 kN/m"]],answer:"12 kN/m: more than the self-weight plus most of the imposed load.",meaning:"Under 12 kN/m the girder carries pure axial compression: no bending, no camber change.",mistakes:"Using L instead of L²."},
{t:"Losses: elastic shortening, and why mild steel fails (PW practice sheet)",level:"pre",given:"(a) Pre-tensioned girder above; E<sub>s</sub> = 200, E<sub>c</sub> = 35 kN/mm². (b) Mild steel bar prestressed to 200 N/mm²; shrinkage + creep strain 0.0008.",req:"(a) Elastic shortening loss. (b) Stress left in the bar.",assume:"(a) f<sub>c</sub> at the cable level from prestress and self-weight.",eq:"Δf = m f<sub>c</sub><br>Δf = E<sub>s</sub>ε",rows:[["(a) f<sub>c</sub> at cable","P/A + Pe²/I − M<sub>sw</sub>e/I, I = 5.4 × 10⁹ mm⁴: 5.56 + 10⁶ × 150²/(5.4 × 10⁹) − 56.25 × 10⁶ × 150/(5.4 × 10⁹) = 5.56 + 4.17 − 1.56","8.16 N/mm²"],["(a) loss","m = 200/35 = 5.714; 5.714 × 8.16","46.6 N/mm²"],["(b) loss","200 000 × 0.0008","160 N/mm²"],["(b) left","200 − 160","40 N/mm² (PW key)"]],answer:"(a) About 47 N/mm². (b) Only 40 of 200 N/mm² remains.",meaning:"High-tensile steel stressed to 1000+ N/mm² loses the same 160 N/mm² but keeps most of its force.",mistakes:"Applying elastic-shortening loss to a single post-tensioned tendon."}],
apply:`<div class="apply">
<p><span class="tag rec">Code (not on disk)</span>IS 1343 (prestressed concrete) is not on disk; the methods above are the standard ones taught in the PW notes; no IS 1343 values are quoted.</p>
<p><span class="tag rec">Good practice</span>Grout ducts fully; seal anchorages; inspect for rust stains and loss of camber.</p>
<p><span class="tag acad">Academic simplification</span>Losses are computed separately; in reality creep, shrinkage and relaxation interact over time.</p></div>`,
code:[],
stops:`The girder does not "let the lorry unsqueeze" it; superposition of P/A ± Pe/Z and M/Z is exact for an uncracked linear section, which is why prestressed members can be checked fibre by fibre.`,
practice:[
{level:"basic",q:"Anchorage slip loss occurs in:",o:["Pre-tensioning only","Post-tensioning only","Both","Neither"],a:1,w:"Wedges seat at the anchor."},
{level:"basic",q:"The upward load from a parabolic cable of sag e and force P over span L is:",o:["4Pe/L²","8Pe/L²","Pe/L","8Pe/L"],a:1,w:"Load balancing."},
{level:"pre",q:"High-tensile steel is essential for prestressing because:",o:["It bonds better","Its prestrain is large compared with the strain lost to creep and shrinkage","It is cheaper","It does not relax"],a:1,w:"Example 3(b)."},
{level:"pre",q:"In a pre-tensioned member, the loss due to elastic shortening equals:",o:["m × stress in concrete at the steel level","E<sub>s</sub> × shrinkage strain","μα P","Zero"],a:0,w:"Concrete shortens as the tendon is released."},
{level:"pre",q:"Friction loss in post-tensioning depends on:",o:["Curvature and wobble","Shrinkage","Relaxation","Elastic modulus of concrete"],a:0,w:"P<sub>x</sub> = P<sub>0</sub>e<sup>−(μα + kx)</sup>."},
{level:"main",ar:true,q:"Assertion (A): For no tension under any load, the pressure line in a prestressed beam must remain within the kern. Reason (R): A compressive force within the kern produces stresses of one sign over the whole section.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"Middle third (5.9)."}],
remember:["f = P/A ± Pe/Z ∓ M/Z; check transfer and service.","Load balancing w = 8Pe/L².","Losses: elastic shortening (pre), shrinkage, creep, relaxation (both), friction and slip (post).","Friction P_x = P_0 e^(−(μα + kx)).","High-tensile steel only."],
formulas:[["Fibre stress","f = P/A ± Pe/Z ∓ M/Z"],["Load balancing","w = 8Pe/L²"],["Elastic shortening","Δf = m f_c"],["Friction","P_x = P_0 e^(−(μα + kx))"]],
sources:["PW; RCC; Prestressed Concrete 01–05 (class notes); Prestressed Concrete DPP Q10 (key 40 MPa)","Numbers in qa/act8_checks.py"]
});

NAGAR.q(8,{
t:"Why did the building with the parking floor collapse?",short:"Earthquake-resistant design",
sub:"Ground shaking and response spectrum; zone factor, importance, response reduction; approximate period; base shear and its distribution; irregularities: soft storey, torsion, short column; ductile detailing; masonry bands",
builds:`<a href="#act1-q9">1.9 Vibration</a>, <a href="#act6-q9">6.9 Structural dynamics</a>, <a href="#act8-q5">8.5 Columns</a>`,leads:`2 Seismology (Act 2), 14 Safety`,
walk:{photo:"a8-softstorey",place:"The bypass road",sk:"softstorey",why:["poor engineering","poor planning"],sees:"A four-storey apartment block on the bypass leans forward over its ground floor, which was left open for parking. In a moderate tremor some years ago, the slender ground-floor columns cracked and kinked; the brick-filled floors above barely cracked at all."},
talk:[
["n","The bypass. The upper floors of an apartment block sit almost intact, tilted, on a crushed ground storey."],
["d","The floors above are fine. Only the bottom gave way."],
["v","Because the bottom was different. The upper floors had brick walls inside the frames: stiff. The ground floor was open for cars: soft. In the shaking, the stiff block above swayed as one piece and all the movement concentrated in the soft storey, in those few slender columns."],
["d","A soft storey. Like a table on thin legs."],
["v","Earthquake forces come from the building's own mass, its stiffness, the soil and the zone. We cannot stop the ground shaking; we can decide where the building yields and make sure it is not the columns. Let's work out the forces, then the detailing."]],
feeling:`<p>An earthquake does not push a building; it moves the ground under it, and the building's inertia resists. The force depends on the building's mass and on how its natural period compares with the ground motion (the response spectrum, 1.9 and 6.9). Designing to remain elastic in a great earthquake is uneconomic; instead the code reduces the force by R and demands ductile detailing so that the building can yield safely, in beams, not in columns.</p>`,
voice:{who:"The open ground floor speaks",text:`<p>They gave the floors above me walls, and gave me only thin columns and cars. When the ground moved, the whole building leaned on me alone. Give me walls or stronger columns, and let the beams bend before I do.</p>`},
theory:`<h4>Equivalent static method (IS 1893 Part 1:2016, from the companion guide)</h4>
<div class="eq">A<sub>h</sub> = (Z/2)(I/R)(S<sub>a</sub>/g)<br>V<sub>B</sub> = A<sub>h</sub>W<br>Q<sub>i</sub> = V<sub>B</sub>W<sub>i</sub>h<sub>i</sub>²/ΣW<sub>j</sub>h<sub>j</sub>²</div>
<ul class="plain"><li>Z = 0.10, 0.16, 0.24, 0.36 for zones II–V (Z/2 converts the maximum considered earthquake to the design basis earthquake); minimum V<sub>B</sub>/W 0.7, 1.1, 1.6, 2.4 %.</li>
<li>I = 1.5 (hospitals, schools, emergency buildings), 1.2 (occupancy above 200), 1.0 others.</li>
<li>R = 3 (RC ordinary moment frame), 5 (special moment frame detailed to IS 13920), 4 (ductile RC walls).</li>
<li>T<sub>a</sub> = 0.075h<sup>0.75</sup> (RC frame without infill), 0.085h<sup>0.75</sup> (steel), 0.09h/√d (frames with masonry infill and others).</li>
<li>S<sub>a</sub>/g = 2.5 on the plateau to 0.40, 0.55, 0.67 s for soil types I, II, III, then 1.00/T, 1.36/T, 1.67/T.</li>
<li>Seismic weight: dead load + 25 % of imposed load up to 3 kN/m² (50 % above); roof imposed load excluded.</li>
<li>Storey drift ≤ 0.004 × storey height.</li></ul>
<h4>Irregularities and ductility</h4>
<p>Soft and weak storeys, torsional irregularity, re-entrant corners, mass and geometric irregularity, floating columns, short columns (Tables 5–6 of IS 1893). Ductile detailing (IS 13920): strong column–weak beam (ΣM<sub>c</sub> ≥ 1.4ΣM<sub>b</sub>), column minimum dimension 300 mm (2016), closed hoops with 135° hooks and 6φ (≥ 65 mm) extensions, confining reinforcement near joints, laps only in the middle half of columns.</p>
<p class="trap"><b>Exam traps.</b> R divides the force, I multiplies it. Q<sub>i</sub> uses h<sub>i</sub>², so the roof gets the largest share. IS 1893 text on disk is the old 1984 edition; the 2016 values above come from the companion guide.</p>`,
sim:{name:"storey",title:"shake the school",cap:"Base shear and its distribution over the floors of a regular RC frame building (IS 1893:2016 equivalent static method, values from the companion guide). Change the zone, importance, R, soil and number of storeys."},
solved:[
{t:"Earthquake forces on the rebuilt school",level:"main",given:"Four-storey RC special moment frame school, storey height 3.3 m (h = 13.2 m), no infill assumed for T<sub>a</sub>; zone III; medium soil; seismic weights 3000, 3000, 3000 kN (floors) and 2500 kN (roof).",req:"T<sub>a</sub>, A<sub>h</sub>, V<sub>B</sub>, storey forces.",assume:"I = 1.5 (school), R = 5.",eq:"A<sub>h</sub> = (Z/2)(I/R)(S<sub>a</sub>/g)<br>Q<sub>i</sub> = V<sub>B</sub>W<sub>i</sub>h<sub>i</sub>²/ΣW<sub>j</sub>h<sub>j</sub>²",rows:[["T<sub>a</sub>","0.075 × 13.2<sup>0.75</sup>","0.52 s (< 0.55: plateau)"],["S<sub>a</sub>/g","medium soil","2.5"],["A<sub>h</sub>","(0.16/2) × (1.5/5) × 2.5 = 0.08 × 0.3 × 2.5","0.06"],["V<sub>B</sub>","0.06 × 11 500","690 kN (> 1.1 % W = 126.5 ✓)"],["Q<sub>1</sub>, Q<sub>2</sub>","ΣWh² = 892 980: 690 × 3000 × 3.3²/892 980; 690 × 3000 × 6.6²/892 980","25.2, 101.0 kN"],["Q<sub>3</sub>, Q<sub>4</sub> (roof)","690 × 3000 × 9.9²/892 980; 690 × 2500 × 13.2²/892 980","227.2, 336.6 kN"],["Drift limit","0.004 × 3300","13.2 mm per storey"]],answer:"V<sub>B</sub> = 690 kN; the roof takes nearly half (49 %).",meaning:"6 % of the building's weight as a sideways force, designed with ductile detailing so that the real (larger) shaking is survived by controlled yielding.",mistakes:"Using h<sub>i</sub> instead of h<sub>i</sub>²; forgetting I for a school."}],
apply:`<div class="apply">
<p><span class="tag mand">Code requires</span>IS 1893 (Part 1):2016 and IS 13920:2016 (values from the companion guide, labelled). A new edition, IS 1893 (Part 1):2025, with a Zone VI along the Himalaya, came out in November 2025. It was withdrawn on 3 March 2026 and the 2016 edition applies again. Check the BIS website before an exam or a real design.</p>
<p><span class="tag rec">Good practice</span>Open ground floors: add shear walls or stronger, stiffer columns (IS 1893 requires special design of soft storeys); avoid short columns from partial-height walls; separate adjacent blocks to prevent pounding.</p>
<p><span class="tag acad">Academic simplification</span>The equivalent static method assumes a regular building dominated by its first mode; irregular or tall buildings need response spectrum analysis.</p></div>`,
code:[],
stops:`The ground floor did not "carry the building alone" by choice: storey shear is the same through a storey whatever its stiffness, but drift concentrates where stiffness is least, and the columns there reached their limits first.`,
practice:[
{level:"basic",q:"Zone factor Z for zone IV:",o:["0.10","0.16","0.24","0.36"],a:2,w:"IS 1893:2016."},
{level:"basic",q:"A soft storey is one whose lateral stiffness is:",o:["More than the storey above","Less than the storey above","Equal to the storey below","Zero"],a:1,w:"IS 1893 Table 6."},
{level:"pre",q:"Design horizontal acceleration coefficient for Z = 0.24, I = 1, R = 5, S<sub>a</sub>/g = 2.5:",o:["0.03","0.06","0.12","0.24"],a:1,w:"0.12 × 0.2 × 2.5."},
{level:"pre",q:"The approximate period of a 20 m tall RC moment frame without infill:",o:["0.5 s","0.71 s","1.0 s","1.8 s"],a:1,w:"0.075 × 20<sup>0.75</sup> = 0.709."},
{level:"pre",q:"Strong column–weak beam in IS 13920:2016 requires ΣM<sub>c</sub> ≥:",o:["1.0 ΣM<sub>b</sub>","1.2 ΣM<sub>b</sub>","1.4 ΣM<sub>b</sub>","2.0 ΣM<sub>b</sub>"],a:2,w:"Companion guide."},
{level:"main",ar:true,q:"Assertion (A): Buildings are designed for earthquake forces much smaller than the elastic forces of the design earthquake. Reason (R): Ductile structures can dissipate energy through inelastic deformation without collapse.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"The basis of R."}],
remember:["A_h = (Z/2)(I/R)(S_a/g); V_B = A_h W ≥ minimum.","Z 0.10/0.16/0.24/0.36; I 1.5/1.2/1.0; R 3/5.","T_a = 0.075h^0.75 (RC frame); 0.09h/√d (infilled).","Q_i ∝ W_i h_i².","Drift ≤ 0.004h.","Soft storey, short column, torsion: avoid.","IS 13920: strong column–weak beam 1.4; 135° hooks."],
formulas:[["Design coefficient","A_h = (Z/2)(I/R)(S_a/g)"],["Base shear","V_B = A_h W"],["Storey force","Q_i = V_BW_i h_i²/Σ W_j h_j²"],["Period","T_a = 0.075h^0.75"]],
relief:"The market hall's beam is plated and its columns jacketed with close ties; the cinema beam is stitched; the verandahs and the balcony are recast with steel where the tension is; the temple wall stands drained; the tank on the hill holds its water. On the first market morning, without a word, a woman sets out tomatoes under the mended roof, and the stalls fill around her.",
blessing:"Bhagavān Viśvakarmā, maker of all: what is built in right order stands.",
sources:["Companion guide: IS 1893 (Part 1):2016 summary (Tables 3, 5–10), IS 13920:2016 summary","PW; RCC; Miscellaneous 07 (earthquake design) (class notes)","Numbers in qa/act8_checks.py"]
});
