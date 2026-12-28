/* Act 1: The empty plot: Engineering Mechanics, chapters 1.1–1.3
   Every number here is recomputed in _build/curriculum/qa/act1_checks.py; QA record: _build/curriculum/qa/act1.md */
NAGAR.add(1,{
prologue:`<p>Tripura is empty. Twenty years of diluted cement, unchecked drawings, houses on the floodplain and summers hotter than the town was built for wore it down, and the last great flood finished it. The people left for relief colonies. The streets are silt and silence.</p>
<p>The town carries an old name. In the Purāṇas, Maya, the great architect of the asuras, built three cities of gold, silver and iron, together called Tripura; when their people turned to wrongdoing, Śiva destroyed all three with a single arrow. This Tripura was not struck from the sky. It was brought down, slowly, by what its own people did.</p>
<p>Deivyanshuu M Singh, a young monk who serves wherever people are suffering, walks in on foot with a water pot and a notebook. On the cracked steps of the river ghat, Deivyanshuu sits in tapasya: <em>let me understand why this town broke, so that I can help it stand again.</em></p>
<p>On the eleventh dawn a young man is sitting on the step below, a measuring cord over one shoulder and a carpenter's square on His knee. He looks no older than Deivyanshuu, and His eyes are older than the river. It is Bhagavān Viśvakarmā, whom the Ṛgveda calls the maker and disposer of the worlds. "You asked to understand, not for a miracle," He says. "That prayer I can answer. Walk with me." From that day He is Deivyanshuu's teacher, guide and friend, as Kṛṣṇa was to Arjuna.</p>
<p>He teaches as an engineer must: by measurement, calculation and test. Nothing in Tripura will stand because it was blessed. It will stand because its loads, ground and materials were understood and checked, and He accepts nothing less.</p>
<p>The first thing they meet on the main road is a poor wall, one brick thick, laid in weak sandy mortar. Every house around it has fallen. It still stands, its line unbroken, the flood's silt mark at shoulder height. Deivyanshuu puts both palms on it and bows. "You were braver than the people who built you." The wall says nothing; it was never asked to carry what the houses carried. "That," says Bhagavān Viśvakarmā, "is where we begin: what each thing is asked to carry."</p>
<p class="small" style="margin-top:24px">Act 1 is about one idea: every part of a structure is being pushed and pulled all the time, and it stands only because every push is answered. Engineering Mechanics is not a syllabus heading of its own in ESE; its content is examined under Structural Analysis ("basics of strength of materials… trusses… free and forced vibrations") and Solid Mechanics, so this act is the foundation for both.</p>`
});

NAGAR.q(1,{
t:"What is a force, and how do two pulls become one?",short:"Force and resultant",
sub:"Force as a vector; parallelogram, triangle and polygon laws; resolution into components; resultant of concurrent forces",
leads:`<a href="#act1-q2">1.2 Moments</a>, <a href="#act1-q3">1.3 Equilibrium</a>`,
walk:{photo:"a1-pole",place:"The empty plot on high ground",sk:"pole",why:["corruption"],sees:"An electricity pole leans over the plot. The drawing shows three stay wires. The contractor fitted two and billed for three. The two pull its head in different directions, and with no third wire to answer them, the pole has leaned."},
talk:[
["n","Morning, the first walk. The leaning pole hums faintly in the wind. Its two stay wires are drum-tight."],
["d","Bhaiya, one wire pulls with about 400 newtons and the other with 300. That should be 700 newtons holding it. So why is it leaning, and leaning sideways?"],
["v","Because the wires don't point the same way. The pole's head doesn't feel two wires. It feels one pull, somewhere between them, and it leans where that one pull says."],
["d","So which wire wins?"],
["v","Neither. Something new wins: the <em>resultant</em>. Let us find how big it is, and where it points. Then you will know which way this pole is falling, and how to stop it."]],
feeling:`<p>Two people tugging a rope in nearly the same direction add almost all their strength; tugging in opposite directions, they cancel and nothing moves. In between, they partly agree, and the load goes somewhere between them, closer to whoever pulls harder.</p>
<p>A force is that kind of pull. It has a size (how much) and a direction (towards what), and that pair is what makes it a <em>vector</em>. Two forces combine by size <em>and</em> direction together, never by size alone.</p>`,
voice:{who:"The pole speaks",text:`<p>Three wires were promised to me; two were fitted. I don't feel 700 newtons from the two that are left. When they spread apart, their sideways parts cancel, and only what remains holds my head. I am leaning, but I have not fallen. Give me my third wire and set it against their pull.</p>`},
theory:`<p><b>Force</b> is an action that changes, or tends to change, the state of rest or uniform motion of a body (Newton's first law), or that deforms it. Unit: the newton, N = kg·m/s², the force that gives 1 kg an acceleration of 1 m/s². A mass of 1 kg weighs 1 kgf = 9.81 N at standard gravity. A force is fully specified by its <b>magnitude, direction, sense and point of application</b> (equivalently, its line of action and a point on it).</p>
<p><b>Rigid-body idealisation.</b> In Act 1 a body is treated as rigid: the distances between its points do not change. This is an assumption: real bodies deform (Act 5), but the deformations of a well-designed structure are small enough that equilibrium can be written on the undeformed shape.</p>
<p><b>Principle of transmissibility.</b> For a rigid body, a force may be slid along its own line of action without changing its external effect (the motion or the support reactions). It does <em>not</em> hold for internal effects: pushing a beam at its left end or pulling at its right end along the same line gives the same reactions but compresses or stretches the beam (Act 5).</p>
<h4>Classification of force systems</h4>
<div class="tbl"><table><thead><tr><th>System</th><th>Lines of action</th><th>Equations of equilibrium (plane)</th></tr></thead><tbody>
<tr><td>Collinear</td><td>One common line</td><td class="f">1: ΣF = 0</td></tr>
<tr><td>Concurrent</td><td>Meet at one point</td><td class="f">2: ΣFx = 0, ΣFy = 0</td></tr>
<tr><td>Parallel</td><td>Parallel lines</td><td class="f">2: ΣF = 0, ΣM = 0</td></tr>
<tr><td>General (non-concurrent, non-parallel)</td><td>Any</td><td class="f">3: ΣFx, ΣFy, ΣM</td></tr>
</tbody></table></div>
<h4>Parallelogram law</h4>
<p>Two forces P and Q acting at a point with angle θ between them are equivalent to the single force R given by the diagonal of the parallelogram they form (derivation below):</p>
<div class="eq"><div>R² = P² + Q² + 2PQ cos θ</div><div>tan α = Q sin θ / (P + Q cos θ) <span>α measured from P, towards Q</span></div></div>
<div class="tbl"><table><thead><tr><th>Case</th><th>Resultant</th><th>In words</th></tr></thead><tbody>
<tr><td>θ = 0°</td><td class="f">R = P + Q</td><td>They agree completely: the maximum</td></tr>
<tr><td>θ = 90°</td><td class="f">R = √(P² + Q²)</td><td>Neither helps nor hurts the other</td></tr>
<tr><td>θ = 180°</td><td class="f">R = |P − Q|</td><td>They fight: the minimum</td></tr>
<tr><td>P = Q</td><td class="f">R = 2P cos(θ/2), α = θ/2</td><td>Equal pulls: the resultant bisects the angle</td></tr>
<tr><td>P = Q, θ = 120°</td><td class="f">R = P</td><td>Three equal forces at 120° are in balance</td></tr>
</tbody></table></div>
<h4>Triangle and polygon laws</h4>
<p>Placing forces tip to tail gives the same result: the closing side, from the first tail to the last tip, is the resultant. If the polygon closes by itself, the resultant is zero and the forces are in equilibrium (1.3). For three forces this closing triangle is the basis of Lami's theorem.</p>
<h4>Resolution into components</h4>
<div class="eq"><div>Fx = F cos θ<br>Fy = F sin θ <span>θ measured anticlockwise from the +x axis</span></div><div>R = √((ΣFx)² + (ΣFy)²)<br>direction: θR = atan2(ΣFy, ΣFx)</div></div>
<p>Components need not be at right angles: a force can be split along any two non-parallel lines with the sine rule. But rectangular components are the ones that add simply, which is why they are used for many forces.</p>
<p class="trap"><b>Exam trap.</b> Take the quadrant of the resultant from the <em>signs</em> of ΣFx and ΣFy, not from tan⁻¹ on a calculator: tan⁻¹ of a negative number returns a fourth-quadrant angle even when the force points into the second.</p>`,
deriv:[
{t:"Parallelogram law: magnitude and direction of the resultant",open:true,
 pre:"Let P lie along the x-axis and Q make angle θ with P. Resolve both into x and y components and add.",
 steps:["P = (P, 0); Q = (Q cos θ, Q sin θ).","R = P + Q = (P + Q cos θ, Q sin θ).","R² = (P + Q cos θ)² + (Q sin θ)² = P² + 2PQ cos θ + Q²(cos²θ + sin²θ).","Since cos²θ + sin²θ = 1: R² = P² + Q² + 2PQ cos θ.","The direction from P: tan α = (y-component)/(x-component) = Q sin θ / (P + Q cos θ)."],
 res:"R² = P² + Q² + 2PQ cos θ<br>tan α = Q sin θ/(P + Q cos θ)",
 check:"every term in R² is a force squared [N²]; tan α is a ratio of forces [–]."},
{t:"Equal forces: R = 2P cos(θ/2)",
 steps:["Put Q = P: R² = 2P² + 2P² cos θ = 2P²(1 + cos θ).","Use 1 + cos θ = 2 cos²(θ/2): R² = 4P² cos²(θ/2).","R = 2P cos(θ/2); and tan α = sin θ/(1 + cos θ) = tan(θ/2), so α = θ/2."],
 res:"R = 2P cos(θ/2), α = θ/2"}],
sim:{name:"resultant",title:"pull the cart",cap:"Move the two pulls and the angle between them. The red diagonal is what the cart actually feels."},
solved:[
{t:"Two equal ropes at right angles",level:"basic",given:"P = Q = 100 N, θ = 90°.",req:"Magnitude and direction of the resultant.",assume:"Concurrent forces at one point; rigid body.",eq:"R = 2P cos(θ/2)<br>α = θ/2",
 rows:[["Magnitude","2 × 100 × cos 45°","141.4 N"],["Direction","θ/2","45° from either rope"]],
 answer:"R = 141.4 N, bisecting the two ropes.",meaning:"Two people at right angles deliver √2 ≈ 1.41 times one person's pull, not twice.",mistakes:"Adding magnitudes (200 N) ignores direction."},
{t:"The two stay wires on the pole",level:"basic",given:"P = 400 N (wire A), Q = 300 N (wire B), angle between the wires θ = 60°.",req:"Resultant and its direction from wire A.",assume:"Both wires act at one point of the pole head (concurrent); rigid body.",eq:"R² = P² + Q² + 2PQ cos θ<br>tan α = Q sin θ/(P + Q cos θ)",
 rows:[["R²","400² + 300² + 2(400)(300)(0.5)","370 000 N²"],["R","√370 000","608.3 N"],["tan α","300 × 0.8660 / (400 + 300 × 0.5) = 259.8/550","0.4724"],["α","tan⁻¹ 0.4724","25.3°"]],
 answer:"R = 608.3 N at 25.3° from wire A, towards wire B.",meaning:"About 92 N of the two pulls is lost to pulling apart. The pole head is drawn along the resultant, so it leans towards wire B's side; the third stay must be set opposite the resultant to answer it.",mistakes:"Measuring α from the wrong force; forgetting that α is from P, the force placed on the x-axis."},
{t:"PW practice sheet: 40 N and 60 N at 40°",level:"pre",given:"60 N horizontal; 40 N at 40° to it.",req:"Magnitude and direction of the resultant.",assume:"Concurrent forces.",eq:"Parallelogram law with P = 60 N on the x-axis",
 rows:[["R","√(60² + 40² + 2 × 60 × 40 cos 40°)","94.22 N"],["tan α","40 sin 40°/(60 + 40 cos 40°) = 25.71/90.64","0.2837"],["α","tan⁻¹ 0.2837","15.84° = 15°50′"]],
 answer:"R = 94.22 N at 15°50′ to the 60 N force.",meaning:"The resultant leans towards the larger force.",mistakes:"PW's printed option gives 15°15′; the computed angle is 15°50′ (15.84°). The magnitude matches option (a). Logged in the errata.",},
{t:"Five forces on a survey peg (polygon by components)",level:"main",given:"All pulls at one point: 25 N due North; 10 N North-East; 15 N due East; 20 N at 30° East of South; 30 N at 60° South of West.",req:"Resultant force (magnitude and direction).",assume:"x = East, y = North; angles anticlockwise from East: 90°, 45°, 0°, −60°, 240°.",eq:"ΣFx = ΣF cos θ, ΣFy = ΣF sin θ",
 rows:[["ΣFx","25 × 0 + 10 cos 45° + 15 + 20 sin 30° − 30 cos 60° = 0 + 7.07 + 15 + 10 − 15","17.07 N"],["ΣFy","25 + 10 sin 45° + 0 − 20 cos 30° − 30 sin 60° = 25 + 7.07 − 17.32 − 25.98","−11.23 N"],["R","√(17.07² + 11.23²)","20.43 N"],["Direction","atan2(−11.23, 17.07)","33.3° south of east"]],
 answer:"R = 20.43 N, pointing 33.3° south of east.",meaning:"Matches the PW key (20.43 N). The direction is fixed by the signs: x positive, y negative, so the fourth quadrant.",mistakes:"'60° south of west' is measured from west towards south, i.e. 240° from east, not 210°."},
{t:"Three ropes on a peg",level:"pre",given:"50 N at 0°, 80 N at 60°, 60 N at 150°, anticlockwise from +x.",req:"Resultant.",assume:"Concurrent.",eq:"R<sub>x</sub> = ΣF cos θ, R<sub>y</sub> = ΣF sin θ<br>R = √(R<sub>x</sub>² + R<sub>y</sub>²)",
 rows:[["ΣFx","50 + 80 cos 60° + 60 cos 150° = 50 + 40 − 51.96","38.04 N"],["ΣFy","80 sin 60° + 60 sin 150° = 69.28 + 30","99.28 N"],["R","√(38.04² + 99.28²)","106.3 N"],["θR","tan⁻¹(99.28/38.04), both positive","69.0°"]],
 answer:"R = 106.3 N at 69.0° from +x.",meaning:"",mistakes:"cos 150° is negative; dropping the sign gives ΣFx = 141.96 N and a wrong answer."}],
apply:`<div class="apply">
<p><span class="tag mand">Code requires</span>Every design load in India starts from a force calculation. IS 456:2000 cl. 19.2.1 allows dead loads to be taken from IS 875 (Part 1) unit weights, or as 24 kN/m³ for plain and 25 kN/m³ for reinforced concrete (quoted below). A 150 mm RCC slab therefore presses down with 0.15 × 25 = 3.75 kN on every square metre: a vector pointing at the centre of the earth.</p>
<p><span class="tag rec">Good practice</span>On site, guy ropes, crane slings and tie-backs are set out so their angles are known. A sling's tension grows as its legs spread (1.3), so riggers limit the included angle between sling legs.</p>
<p><span class="tag acad">Academic simplification</span>All forces in this chapter are treated as acting at a point. Real loads are spread over areas (pressures, kN/m²) and along lengths (kN/m); the resultant of a distributed load is found in 1.2 and 1.7.</p>
<p><span class="tag illus">Illustration</span>The cart, the ropes and the peg are illustrations; the numbers are chosen to be easy to check.</p></div>`,
code:[{cite:"IS 456:2000, cl. 19.2.1 (verbatim, checked against the code text on disk)",kind:"advisory",text:`<p>"…the dead loads may be calculated on the basis of unit weights of materials given in IS 875 (Part 1). Unless more accurate calculations are warranted, the unit weights of plain concrete and reinforced concrete made with sand and gravel or crushed natural stone aggregate may be taken as 24 kN/m³ and 25 kN/m³ respectively."</p>`},
{cite:"IS 875 (Part 1):1987, Table 1, item 22 'Cement Concrete, Reinforced' (read from the page image)",kind:"advisory",text:`<p>With sand and gravel or crushed natural stone aggregate: with 1 percent steel 22.75 to 24.20 kN/m³; with 2 percent steel 23.25 to 24.80 kN/m³; with 5 percent steel 24.80 to 26.50 kN/m³.</p>`}],
codeNote:`The two codes agree: IS 875 gives the range by steel content, and IS 456 permits the round 25 kN/m³ unless a more accurate calculation is warranted.`,
stops:`Forces have no intentions, and "agreement" here is only geometry: the cos θ term. The resultant replaces the forces exactly only for the motion of the body as a whole. Whether the body also <em>turns</em> depends on where the forces act (1.2). And transmissibility holds only for rigid bodies: inside a real beam, where a load sits changes everything (1.5, Act 5).`,
practice:[
{level:"basic",q:"Two equal forces P act at a point with angle θ between them. Their resultant is:",o:["2P sin(θ/2)","2P cos(θ/2)","2P cos θ","P√2"],a:1,w:"R² = 2P²(1 + cos θ) = 4P² cos²(θ/2), so R = 2P cos(θ/2)."},
{level:"basic",q:"The resultant of two equal forces is equal to either of them. The angle between them is:",o:["60°","90°","120°","150°"],a:2,w:"2P cos(θ/2) = P gives cos(θ/2) = ½, θ = 120°."},
{level:"pre",q:"The greatest and least resultants of two forces are 17 N and 7 N. At right angles, the resultant is:",o:["12 N","13 N","15 N","24 N"],a:1,w:"P + Q = 17, P − Q = 7, so P = 12, Q = 5; √(144 + 25) = 13 N."},
{level:"pre",q:"Forces P = 6 N and Q = 12 N act at a point, and the resultant is perpendicular to P. The angle between P and Q is:",o:["60°","90°","120°","150°"],a:2,w:"Component along P is zero: P + Q cos θ = 0, cos θ = −0.5, θ = 120°. Then R = Q sin θ = 10.39 N."},
{level:"pre",q:"Forces of 400 N and 300 N have a resultant of 600 N. The angle between them is closest to:",o:["41.4°","55.8°","62.7°","75.5°"],a:2,w:"cos θ = (600² − 400² − 300²)/(2 × 400 × 300) = 0.4583, θ = 62.7°.",src:"PW DPP, Introduction… Equilibrium of Forces, Q6 (key 62.7°)"},
{level:"pre",q:"The resultant of P and a 30 N force is 40 N, inclined at 60° to the 30 N force. P and its direction from the 30 N force are:",o:["36.06 N at 106.1°","36.06 N at 73.9°","15.41 N at 60°","50 N at 90°"],a:0,w:"P = R − Q as vectors: R = (20, 34.64), so P = (−10, 34.64): |P| = 36.06 N at 106.1° (106°6′). PW's key prints 106°16′; the computed value is 106°6′.",src:"PW DPP, Introduction…, Q2"},
{level:"basic",ar:true,q:"Assertion (A): The principle of transmissibility can be used to find the support reactions of a beam. Reason (R): Sliding a force along its line of action does not change its external effect on a rigid body.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"Reactions are external effects, so transmissibility applies. (It would not apply to finding the internal forces.)"},
{level:"basic",q:"The principle of transmissibility holds for:",o:["Rigid bodies only","Deformable bodies only","All bodies","Fluids"],a:0,w:"Sliding a force along its line leaves the external effect unchanged for a rigid body, but changes internal forces and deformation in a real body."}],
remember:["A force is a vector: magnitude, direction, sense and point of application.","R² = P² + Q² + 2PQ cos θ; tan α = Q sin θ/(P + Q cos θ), measured from P.","R is largest at θ = 0° (P + Q), smallest at 180° (|P − Q|). Equal forces: R = 2P cos(θ/2).","Many forces: resolve, add ΣFx and ΣFy, recombine; fix the quadrant from the signs.","1 kgf = 9.81 N. IS 456 cl. 19.2.1: concrete 24 kN/m³ plain, 25 kN/m³ reinforced."],
formulas:[["Resultant of two forces","R² = P² + Q² + 2PQ cos θ"],["Direction from P","tan α = Q sin θ / (P + Q cos θ)"],["Equal forces","R = 2P cos(θ/2), α = θ/2"],["Components","Fx = F cos θ, Fy = F sin θ"],["Many forces","R = √(ΣFx² + ΣFy²), θ_R = atan2(ΣFy, ΣFx)"],["Unit weights (IS 456 cl. 19.2.1)","PCC 24 kN/m³, RCC 25 kN/m³"]],
sources:["PW; Engineering Mechanics; Forces and Vectors (class notes); DPP 01 'Introduction… Equilibrium of Forces' Q1, Q2, Q3, Q6 with key","IS 456:2000 cl. 19.2.1 (text on disk); IS 875 (Part 1):1987 Table 1 item 22 (page image)","Derivations: standard vector algebra, written out above; numbers recomputed in qa/act1_checks.py"]
});

NAGAR.q(1,{
t:"Why does a push far from the hinge matter more?",short:"Moment, couple, Varignon",
sub:"Moment of a force; Varignon's theorem; couples; force–couple systems; resultant of non-concurrent and parallel forces",
builds:`<a href="#act1-q1">1.1 Force and resultant</a>`,leads:`<a href="#act1-q3">1.3 Equilibrium</a>, <a href="#act1-q7">1.7 Centroid</a>`,
walk:{photo:"a1-gate",place:"The cinema hall gate",sk:"truss",why:["poor engineering"],sees:"The cinema's iron gate hangs from one rusted hinge, sagging at its far edge. Nobody can open it by pushing near the hinge."},
talk:[
["n","The gate of the cinema hall. Deivyanshuu pushes hard near the hinge; it barely moves. Bhagavān Viśvakarmā touches its far edge with one finger and it swings."],
["d","I pushed ten times harder than you did."],
["v","And ten times closer to the hinge. A force doesn't only push. It tries to <em>turn</em> things, and how hard it turns depends on how far from the turning point it acts. Now help me carry this bag of cement to the shed."],
["n","They lift a bamboo pole between their shoulders with a 600 N bag hung from it. Bhagavān Viśvakarmā lets the bag slide towards Deivyanshuu."],
["d","It's heavier on my side now!"],
["v","The bag is 1 m from you and 2 m from me. Weight near you is yours to carry. Tell me exactly how much each of us is holding."]],
feeling:`<p>A moment is the turning effect of a force. Close to the hinge, a big push hardly matters; far away, a small one swings the whole gate. On a shared pole, the person nearer the load carries more of it, in exact proportion to the other's distance from it.</p>`,
voice:{who:"The gate speaks",text:`<p>My hinge is rusted and my far edge droops, because my whole weight hangs a long way from the one hinge left. Push me near the hinge and I barely notice. Push at my far edge and I swing for a finger. It isn't how hard you push; it's how far from my hinge you stand.</p>`},
theory:`<h4>Moment of a force</h4>
<p>The moment of a force F about a point O (strictly, about the axis through O perpendicular to the plane) is the product of the force and the <b>perpendicular</b> distance d from O to its line of action. Unit: N·m (kN·m in structures; 1 kN·m = 10⁶ N·mm). Sign convention in these notes: anticlockwise positive. Any consistent convention works; mixing conventions within one equation is the commonest source of error.</p>
<div class="eq"><div>M_O = F × d <span>d ⟂ line of action</span></div><div>M_O = x F_y − y F_x <span>force applied at (x, y) relative to O</span></div></div>
<p>The second form needs no perpendicular distance and is the safer one for slanted forces.</p>
<h4>Varignon's theorem</h4>
<p>The moment of the resultant of concurrent forces about any point equals the algebraic sum of the moments of the individual forces about that point. It lets a slanted force be split into components whose moments are easy to find, and it is the basis of locating centroids (1.7) and resultants of distributed loads.</p>
<h4>Couple</h4>
<p>Two forces equal in magnitude, opposite in sense and parallel but not collinear form a couple. Their resultant force is zero, so the body does not translate, but it turns. The moment of a couple is M = F a, where a is the perpendicular distance between the lines (the arm).</p>
<ul class="plain"><li>The moment of a couple is the same about every point in the plane: it is a free vector.</li><li>A couple can be balanced only by another couple, never by a single force.</li><li>Couples of equal moment and sense are equivalent whatever their F and a.</li></ul>
<h4>Force–couple system</h4>
<p>A force F acting at A is equivalent to the same force F acting at another point B together with a couple of moment F d, where d is the perpendicular distance from B to the original line of action. This is how an eccentric load on a column becomes an axial force plus a bending moment.</p>
<h4>Resultant of non-concurrent and parallel forces</h4>
<p>Magnitude and direction from ΣFx and ΣFy (as in 1.1). Position: the resultant's moment about any point must equal ΣM about that point, so its perpendicular distance from O is d = ΣM_O/R, and its intercept on the x-axis is x = ΣM_O/ΣF_y. For a system of parallel forces the same rule gives the line of the resultant; for a distributed load it gives the centroid of the load diagram.</p>`,
deriv:[
{t:"Varignon's theorem (two forces through a point)",open:true,
 pre:"Let forces P and Q act at A = (x, y), with resultant R = P + Q.",
 steps:["Moment of P about the origin: x P_y − y P_x. Moment of Q: x Q_y − y Q_x.","Sum: x(P_y + Q_y) − y(P_x + Q_x).","But P_y + Q_y = R_y and P_x + Q_x = R_x, so the sum is x R_y − y R_x, which is the moment of R about the origin.","By induction it holds for any number of concurrent forces."],
 res:"M_O(R) = Σ M_O(F_i)",check:"both sides are force × length [N·m]."},
{t:"The moment of a couple is independent of the point",
 steps:["Let +F act at A and −F at B, with the arm a between their parallel lines.","About any point O at distance d from the line of −F (and d + a from +F): M = F(d + a) − F d.","= F a, whatever d is."],res:"M_couple = F a"}],
solved:[
{t:"The cement bag on two shoulders",level:"basic",given:"Pole AB = 3 m, one labourer at A, another at B; 600 N bag hung 1 m from A.",req:"The load on each shoulder.",assume:"Pole weightless and rigid; supports act vertically.",eq:"ΣM_A = 0<br>ΣF_y = 0",
 rows:[["Moments about A","R_B × 3 = 600 × 1","R_B = 200 N"],["Vertical balance","R_A = 600 − 200","400 N"],["Check about B","R_A × 3 = 600 × 2","400 N ✓"]],
 answer:"The labourer at A carries 400 N and the one at B carries 200 N.",meaning:"Each support's share is inversely proportional to its distance from the load. This is the reaction formula for every simply supported beam: R_A = W b/L.",mistakes:"Taking moments with the load's distance from the wrong end."},
{t:"Balancing a metre rule",level:"basic",given:"A metre rule pivoted at its centre; A = 50 N at 20 cm on one side, B at 40 cm on the other.",req:"Weight of B for balance.",assume:"Rule weight acts at the pivot, so it has no moment.",eq:"ΣM_pivot = 0",
 rows:[["Balance","50 × 20 = W_B × 40","W_B = 25 N"]],answer:"W_B = 25 N.",meaning:"The PW key gives (c) 25 N.",mistakes:"Forgetting to say why the rule's own weight drops out."},
{t:"Eccentric column load as a force–couple system",level:"pre",given:"A 10 kN load from a bracket acts 100 mm from the centroidal axis of a column.",req:"The equivalent system at the column axis.",assume:"Load vertical; the column is the rigid body considered.",eq:"force F at A = force F at B + a couple M = F d",
 rows:[["Force at axis","Same force","10 kN"],["Couple","10 kN × 0.100 m","1 kN·m"]],answer:"10 kN axial compression plus a 1 kN·m bending moment.",meaning:"This is why IS 456 asks every column to be designed for a minimum eccentricity (Act 8): no real load is perfectly central.",mistakes:"Forgetting the couple, i.e. designing for axial load only."},
{t:"Four forces around a square",level:"main",given:"Square ABCD of side 2 m: A (0, 0), B (2, 0), C (2, 2), D (0, 2). Forces 10 N along AB, 20 N along BC, 30 N along CD, 40 N along DA.",req:"Resultant, its perpendicular distance from A, and where it cuts line AB.",assume:"Forces act along the sides in the order of the letters; anticlockwise moments positive.",eq:"R = √[(ΣF<sub>x</sub>)² + (ΣF<sub>y</sub>)²]<br>M<sub>A</sub> = Σ(x F<sub>y</sub> − y F<sub>x</sub>)<br>distance from A = M<sub>A</sub>/R<br>cuts line AB at x = M<sub>A</sub>/ΣF<sub>y</sub>",
 rows:[["ΣF_x","+10 − 30","−20 N"],["ΣF_y","+20 − 40","−20 N"],["R","√(20² + 20²)","28.28 N, down-left"],["M_A","AB, DA through A: 0; BC: 2 × 20 = +40; CD: −(2)(−30) = +60","+100 N·m"],["Distance from A","100/28.28","3.54 m"],["Cuts line AB at","x(−20) = 100","x = −5 m"]],
 answer:"R = 28.28 N acting down and to the left, along a line 3.54 m from A that crosses AB extended 5 m to the left of A.",meaning:"Forces round a closed shape can add to a small force with a large moment.",mistakes:"Sign of the CD moment: with F_x = −30 at y = 2, x F_y − y F_x = −2 × (−30) = +60."}],
apply:`<div class="apply">
<p><span class="tag mand">Code requires</span>IS 456:2000 cl. 20.1 requires the restoring moment against overturning to be at least 1.2 × (overturning moment from characteristic dead load) + 1.4 × (overturning moment from characteristic imposed load), counting only 0.9 × dead load where it restores. Moments are how that rule is checked for retaining walls (Act 7) and tall, slender buildings.</p>
<p><span class="tag rec">Good practice</span>Brackets, cantilever chhajjas and eccentric beam connections are detailed for the couple they introduce, not just the force.</p>
<p><span class="tag acad">Academic simplification</span>Moments here are about axes perpendicular to one plane; in 3-D a moment is a vector M = r × F (used in Act 9 for bolt groups).</p></div>`,
code:[{cite:"IS 456:2000, cl. 20.1 Overturning (verbatim from the code text on disk)",kind:"mandatory",text:`<p>"The stability of a structure as a whole against overturning shall be ensured so that the restoring moment shall be not less than the sum of 1.2 times the maximum overturning moment due to the characteristic dead load and 1.4 times the maximum overturning moment due to the characteristic imposed loads. In cases where dead load provides the restoring moment, only 0.9 times the characteristic dead load shall be considered. Restoring moment due to imposed loads shall be ignored."</p>`},
{cite:"IS 1893 (Part 1):2016, vertical distribution of base shear, as summarised in the Building Code Companion",kind:"summary",text:`<p>"Vertical distribution: Q<sub>i</sub> = V<sub>B</sub> W<sub>i</sub>h<sub>i</sub>² / Σ W<sub>j</sub>h<sub>j</sub>²." (The 2016 code text is not on disk; the 1984 edition on disk is not the current one.)</p>`}],
codeNote:`Earthquake force at floor i grows with h<sub>i</sub>², and each floor force also has the longest lever arm about the base, so the overturning moment Σ(Q<sub>i</sub> h<sub>i</sub>) is dominated by the top floors (Act 8).`,
stops:`A worry grows heavier the closer it is to you; a moment grows <em>lighter</em> as the force comes closer to the point. The analogy is only about sensitivity to distance. And a moment always belongs to a particular point: the same force has different moments about different points. Only a couple has the same moment everywhere.`,
practice:[
{level:"basic",q:"A couple can be balanced by:",o:["A single force","A force and a couple","A couple only","It cannot be balanced"],a:2,w:"A couple has zero resultant force, so any single force would leave a net force. Only an equal and opposite couple balances it."},
{level:"basic",q:"Varignon's theorem states that the moment of a resultant about a point equals:",o:["The product of the forces","The algebraic sum of the moments of its components about that point","The moment of the largest component","Zero"],a:1,w:"Moment is linear in force, so moments add like the forces do."},
{level:"basic",q:"A 50 N force acts at the end of a 2 m spanner, at 30° to the spanner. The moment about the nut is:",o:["25 N·m","50 N·m","86.6 N·m","100 N·m"],a:1,w:"Only the perpendicular component turns it: 50 sin 30° × 2 = 50 N·m."},
{level:"pre",q:"A force F at A is moved to a parallel line through B, a perpendicular distance d away. To keep the effect the same you must add:",o:["Nothing","A force F at A","A couple of moment F·d","A couple of moment F/d"],a:2,w:"Force–couple system: F at B plus a couple F·d."},
{level:"pre",q:"A 2 m pole carries 300 N at 0.5 m from end A. The reaction at A is:",o:["75 N","150 N","225 N","300 N"],a:2,w:"Moments about B: R_A × 2 = 300 × 1.5, so R_A = 225 N."},
{level:"pre",ar:true,q:"Assertion (A): A couple produces the same moment about every point in its plane. Reason (R): The resultant force of a couple is zero.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"Because the resultant force is zero, moving the reference point by r changes the moment by r × (ΣF) = 0. So R explains A."}],
remember:["Moment = force × perpendicular distance; in coordinates M_O = xF_y − yF_x. Anticlockwise + (keep one convention).","Varignon: moment of the resultant = sum of the moments of the components.","Couple: zero net force, moment F·a, the same about every point; balanced only by a couple.","Force at A ≡ the same force at B + a couple F·d.","Line of the resultant: d = ΣM_O/R; x-intercept = ΣM_O/ΣF_y.","IS 456 cl. 20.1: restoring ≥ 1.2 M_DL + 1.4 M_IL (overturning), with only 0.9 DL if it restores."],
formulas:[["Moment","M = F·d (d perpendicular)"],["Moment from coordinates","M_O = x·Fy − y·Fx"],["Couple","M = F·a, free vector"],["Shift a force","F at A ≡ F at B + couple F·d"],["Position of resultant","d = ΣM_O/R; x = ΣM_O/ΣFy"],["IS 456 cl. 20.1","Restoring ≥ 1.2 M_DL + 1.4 M_IL; 0.9 DL if restoring"]],
sources:["PW; Engineering Mechanics; System of Forces (class notes); DPP 01 'Introduction… Equilibrium of Forces' Q10 with key","IS 456:2000 cl. 20.1 (text on disk); IS 1893 (Part 1):2016 via Building Code Companion (code text not on disk)","Derivations written out above; numbers recomputed in qa/act1_checks.py"]
});

NAGAR.q(1,{
t:"When is something at peace?",short:"Equilibrium",
sub:"Equilibrium equations; free-body diagram; supports, reactions and degrees of freedom; Lami's theorem; two- and three-force members; Newton, D'Alembert, connected bodies",
builds:`<a href="#act1-q1">1.1 Resultant</a>, <a href="#act1-q2">1.2 Moment</a>`,leads:`<a href="#act1-q4">1.4 Friction</a>, <a href="#act1-q5">1.5 Inside a beam</a>, Act 6 indeterminacy`,
walk:{place:"The empty temple",sk:"tanksway",why:["bad materials"],sees:"The temple bell lies on the floor; one of its two ropes rotted through. Deivyanshuu rehangs it from two ceiling beams with new ropes, one steep and one shallow."},
talk:[
["n","The temple below the hill. Deivyanshuu ties two new ropes to the ceiling beams and knots them to the bell's hook."],
["d","The bell weighs 200 N. One rope is steep and one is shallow. Which one is working harder?"],
["v","Look at the knot. Three things pull on it, two ropes and the bell, and it doesn't move. That is what peace means for a body: not that nothing pulls it, but that every pull is answered."],
["d","So the old rope rotted because it was taking more than its share?"],
["v","Find its share and you'll know. Then hang the bell so that neither rope is asked for more than it can give."]],
feeling:`<p>Being at peace is not having nothing pulling at you; it is having every pull answered. A building is pulled down by gravity, sideways by wind and up by the ground, and it stands. Flatten the ropes and both must pull harder: a rope that pulls mostly sideways holds little of the weight up, so it needs a large tension to do its share. In an uneven hang, though, it is the steeper rope, nearer the vertical, that carries the larger share (the solved example below).</p>`,
voice:{who:"The knot speaks",text:`<p>Three ropes pull me three ways and I don't move. Not because nobody pulls, but because every pull is answered. Hang me as flat as you like, but know this: the flatter you pull, the harder you must pull.</p>`},
theory:`<h4>Conditions of equilibrium</h4>
<p>A rigid body is in equilibrium when the resultant force and the resultant moment are both zero. In a plane this gives three independent equations: ΣF<sub>x</sub> = 0, ΣF<sub>y</sub> = 0, ΣM = 0 about any point. Two moment equations and one force equation also work, provided the line joining the two moment points is not perpendicular to the force direction; three moment equations work if the three points are not collinear.</p>
<p>A plane body can therefore be solved by statics alone if it has at most three unknown reaction components (and they are not all concurrent or all parallel). With more, it is <b>statically indeterminate</b> (Act 6).</p>
<h4>Free-body diagram (FBD)</h4>
<p>Isolate the body from everything that touches it. Draw every external force on it: its weight at the centre of gravity, applied loads, and the reaction of every support or contact you removed. Choose axes and a sign convention. Most wrong answers come from a missing or extra force on the FBD, not from algebra.</p>
<h4>Supports: reactions and degrees of freedom</h4>
<div class="tbl"><table><thead><tr><th>Support (plane)</th><th>Reactions</th><th>Freedoms left</th></tr></thead><tbody>
<tr><td>Free end</td><td class="f">0</td><td class="f">3 (Δx, Δy, θ)</td></tr>
<tr><td>Roller (on a smooth surface)</td><td class="f">1: normal to the surface</td><td class="f">2 (slide, rotate)</td></tr>
<tr><td>Hinge or pin</td><td class="f">2: H, V</td><td class="f">1 (rotate)</td></tr>
<tr><td>Guided roller (shear release)</td><td class="f">2: V, M</td><td class="f">1 (slide)</td></tr>
<tr><td>Fixed</td><td class="f">3: H, V, M</td><td class="f">0</td></tr>
<tr><td>Cable or link</td><td class="f">1: along it, pulling</td><td class="f">—</td></tr>
</tbody></table></div>
<p>In a plane, for each support, <b>reactions + degrees of freedom = 3</b> (PW, Internal Forces in Structures). Every restrained movement creates a reaction.</p>
<h4>Two-force and three-force members</h4>
<ul class="plain"><li>A body loaded at only two points is in equilibrium only if the two forces are equal, opposite and <b>collinear</b> (along the line joining the points). Every ideal truss member is one (1.6).</li><li>If three non-parallel forces keep a body in equilibrium, they must be <b>concurrent</b>; otherwise the third force would have a moment about the intersection of the other two.</li></ul>
<h4>Lami's theorem</h4>
<p>If three concurrent coplanar forces are in equilibrium, each is proportional to the sine of the angle between the other two (derivation below): P/sin α = Q/sin β = R/sin γ.</p>
<h4>When things move: Newton and D'Alembert</h4>
<p>Newton's second law: ΣF = m a. D'Alembert's principle: adding the inertia force −m a to the FBD turns the dynamics problem into an equilibrium problem, ΣF − m a = 0, so the same tools apply.</p>
<div class="eq"><div>Lift accelerating upward at a: R = m(g + a)<br>downward: R = m(g − a)<br>free fall: R = 0</div><div>Atwood machine (masses m₁ > m₂ over a light frictionless pulley): a = (m₁ − m₂)g/(m₁ + m₂)<br>T = 2m₁m₂g/(m₁ + m₂)</div></div>`,
deriv:[
{t:"Lami's theorem from the triangle of forces",open:true,
 pre:"Three concurrent forces P, Q, R in equilibrium; α is the angle between Q and R, β between R and P, γ between P and Q.",
 steps:["Equilibrium means the three forces, drawn tip to tail, close into a triangle (polygon law, 1.1).","The interior angle of that triangle opposite side P is 180° − α (the angle between the other two forces, turned through the triangle). Likewise 180° − β opposite Q and 180° − γ opposite R.","Sine rule: P/sin(180° − α) = Q/sin(180° − β) = R/sin(180° − γ).","sin(180° − x) = sin x."],
 res:"P/sin α = Q/sin β = R/sin γ",check:"forces divided by dimensionless sines [N] on every side."},
{t:"Atwood machine",
 steps:["FBD of m₁ (moving down): m₁g − T = m₁a. FBD of m₂ (moving up): T − m₂g = m₂a (light, frictionless pulley: same T both sides).","Add: (m₁ − m₂)g = (m₁ + m₂)a, so a = (m₁ − m₂)g/(m₁ + m₂).","Back-substitute: T = m₂(g + a) = 2m₁m₂g/(m₁ + m₂)."],
 res:"a = (m₁ − m₂)g/(m₁ + m₂)<br>T = 2m₁m₂g/(m₁ + m₂)",check:"a: [kg][m/s²]/[kg] = m/s²; T: [kg²][m/s²]/[kg] = N."}],
sim:{name:"lami",title:"hang the bell",cap:"Change how steep each rope is. Watch the shallow rope's tension climb as it flattens."},
solved:[
{t:"The temple bell",level:"basic",given:"Weight W = 200 N; rope 1 at 30° to the ceiling, rope 2 at 60°.",req:"Tensions T₁ and T₂.",assume:"Weightless ropes; knot is a point; ceiling horizontal.",eq:"Lami: T₁/sin(∠ between T₂ and W) = T₂/sin(∠ between T₁ and W) = W/sin(∠ between T₁ and T₂)",
 rows:[["Angle between ropes","180° − 30° − 60°","90°"],["Angle between T₂ and W","90° + 60°","150°"],["Angle between T₁ and W","90° + 30°","120°"],["T₁","200 sin 150°/sin 90°","100 N"],["T₂","200 sin 120°/sin 90°","173.2 N"],["Check ΣF_x","100 cos 30° − 173.2 cos 60°","0 ✓"]],
 answer:"T₁ = 100 N (shallow rope), T₂ = 173.2 N (steep rope).",meaning:"Here the steep rope carries more because it is nearer vertical. Now flatten both ropes to 10°: each carries W/(2 sin 10°) = 576 N, nearly three times the bell's weight. Washing lines sag for this reason.",mistakes:"Using the rope's angle to the ceiling directly in Lami instead of the angle between forces."},
{t:"A ring on a string (PW practice sheet)",level:"pre",given:"A smooth 5 N ring slides on a string tied to two points at the same level; a horizontal force P holds it where the two portions make 60° and 30° with the vertical.",req:"P and the tension.",assume:"Smooth ring: the tension is the same in both portions.",eq:"ΣF_y = 0<br>ΣF_x = 0",
 rows:[["Vertical","T cos 60° + T cos 30° = 5","T = 3.66 N"],["Horizontal","P = T sin 60° − T sin 30°","1.34 N"]],
 answer:"P = 1.34 N, T = 3.66 N (PW option a: 1.34 N and 3.7 N).",meaning:"A smooth ring cannot hold different tensions on its two sides; that one fact makes the problem solvable.",mistakes:"Giving the two portions different tensions."},
{t:"Sphere against a wall",level:"pre",given:"A smooth sphere of weight W hangs against a smooth vertical wall by a string, attached to its surface, whose length equals the radius r.",req:"Tension T and wall reaction R.",assume:"The string's line passes through the centre (three-force body: W, T, R concurrent at the centre).",eq:"Geometry: sin α = r/2r<br>ΣF = 0",
 rows:[["String angle with the wall","sin α = r/(2r)","α = 30°"],["Vertical","T cos 30° = W","T = 2W/√3"],["Horizontal","R = T sin 30° = W tan 30°","R = W/√3"]],
 answer:"T = 2W/√3 ≈ 1.155 W; R = W/√3 ≈ 0.577 W.",meaning:"The three-force rule (concurrency) fixes the string's line before any calculation.",mistakes:"Taking the string length (r) as the distance from the wall point to the centre; that distance is 2r."},
{t:"Beam with an inclined load",level:"pre",given:"AB = 6 m, hinge at A, roller at B. 30 kN vertical at 2 m from A; 20 kN at 4 m from A, inclined at 60° to the beam.",req:"Reactions.",assume:"Roller reaction vertical; beam weight ignored.",eq:"ΣM_A = 0<br>ΣF_y = 0<br>ΣF_x = 0",
 rows:[["Components of 20 kN","V = 20 sin 60°; H = 20 cos 60°","17.32 kN; 10 kN"],["ΣM_A = 0","R_B × 6 = 30 × 2 + 17.32 × 4","R_B = 21.55 kN"],["ΣF_y = 0","V_A = 30 + 17.32 − 21.55","25.77 kN"],["ΣF_x = 0","only the hinge resists","H_A = 10 kN"],["Resultant at A","√(25.77² + 10²)","27.64 kN"]],
 answer:"R_B = 21.55 kN ↑; at A: 25.77 kN ↑ and 10 kN horizontal (27.64 kN resultant).",meaning:"A roller can't take horizontal force, so all of it goes to the hinge. That is why a bridge has one fixed bearing and one sliding bearing.",mistakes:"Putting part of the horizontal component on the roller."},
{t:"Two buckets over a pulley, and connected blocks",level:"basic",given:"(a) 5 kg and 3 kg over a light frictionless pulley, g = 9.81 m/s². (b) 7 kg and 2 kg blocks joined by a string on a smooth floor, 27 N pulling the 7 kg block.",req:"(a) acceleration and tension; (b) string force on the 2 kg block.",assume:"Light inextensible strings; no friction.",eq:"two weights over a pulley: a = (m₂ − m₁) g/(m₁ + m₂), T = m₁ (g + a)<br>connected blocks: F = (m₁ + m₂) a, string = m × a of the block it pulls",
 rows:[["(a) a","(5 − 3) × 9.81/8","2.45 m/s²"],["(a) T","2 × 5 × 3 × 9.81/8","36.8 N"],["(a) sense check","3g = 29.4 N < T < 5g = 49.1 N","✓"],["(b) a","27/(7 + 2)","3 m/s²"],["(b) T","2 × 3","6 N"]],
 answer:"(a) 2.45 m/s², 36.8 N. (b) 6 N (PW key b).",meaning:"The string force is just what the trailing block needs to accelerate.",mistakes:"Taking T = m₁g in (a): the heavier mass is accelerating, so the string carries less than its weight."}],
apply:`<div class="apply">
<p><span class="tag mand">Code requires</span>Load take-down is equilibrium repeated: each slab is in equilibrium under its dead load and imposed load, beams answer slabs, columns answer beams, and footings answer columns. IS 875 (Part 2) sets the imposed floor loads; the residential value is summarised below.</p>
<p><span class="tag rec">Good practice</span>Bearings for bridges and long-span roofs are arranged as one fixed (hinge) and one free (roller) so that temperature movement doesn't create forces. That is the beam-with-inclined-load example on a grand scale.</p>
<p><span class="tag acad">Academic simplification</span>Pulleys are frictionless and ropes weightless here. Real slings have angles limited by riggers, and real pulleys have bearing friction (1.4).</p></div>`,
code:[{cite:"IS 875 (Part 2):1987, imposed floor loads, as summarised in the Building Code Companion",kind:"summary",text:`<p>"Imposed load on home floors is 2.0 kN/m²; it may be reduced by up to 50 % for columns and foundations carrying many floors."</p><p class="small">Limitation: the Table 1 page of the IS 875 (Part 2) PDF on disk renders blank below its heading, so this value could not be checked against the code text here.</p>`}],
codeNote:`The reduction exists because it is unlikely that every floor is fully loaded at the same time.`,
stops:`A person can be at peace and still carry a great deal inside. A body in equilibrium can be under large internal stress (Act 5): equilibrium says it doesn't move, not that it is comfortable. And "every pull is answered" is exact. ΣF = 0 to the last newton; equilibrium allows no "mostly".`,
practice:[
{level:"basic",q:"Lami's theorem applies to:",o:["Any number of forces in equilibrium","Three concurrent coplanar forces in equilibrium","Two forces in equilibrium","Parallel forces"],a:1,w:"It comes from the sine rule on the closed triangle of three forces."},
{level:"basic",q:"The number of reaction components at a fixed support in a plane structure is:",o:["1","2","3","4"],a:2,w:"It prevents horizontal and vertical movement and rotation: H, V and M."},
{level:"basic",q:"A guided roller (shear release) support provides:",o:["H only","V and M","H and V","H, V and M"],a:1,w:"It slides freely in one direction (1 freedom), so it has 3 − 1 = 2 reactions: V and M."},
{level:"basic",q:"A 100 N weight hangs from two strings, each at 30° to the horizontal. The tension in each string is:",o:["50 N","57.7 N","86.6 N","100 N"],a:3,w:"2T sin 30° = 100, so T = 100 N. Each string carries the full weight because they are so flat."},
{level:"pre",q:"A 60 kg man stands in a lift accelerating upward at 2 m/s² (g = 9.81). The floor pushes on him with:",o:["468.6 N","588.6 N","708.6 N","120 N"],a:2,w:"R − mg = ma, R = 60(9.81 + 2) = 708.6 N."},
{level:"pre",q:"6 kg and 4 kg masses hang over a smooth pulley. The acceleration is:",o:["0.981 m/s²","1.962 m/s²","2.45 m/s²","4.9 m/s²"],a:1,w:"a = (6 − 4)g/10 = 1.962 m/s²."},
{level:"pre",q:"Three blocks of 1, 8 and 27 kg are pulled in a line on a smooth floor. The string pulling all three carries 36 N. The string pulling the first two (1 + 8 kg) carries:",o:["6 N","4 N","9 N","10 N"],a:2,w:"a = 36/36 = 1 m/s²; T₂ = 9 × 1 = 9 N.",src:"PW DPP, Introduction…, Q8 (key c)"},
{level:"main",ar:true,q:"Assertion (A): If three non-parallel forces hold a body in equilibrium, their lines meet at one point. Reason (R): Otherwise the third force would have a non-zero moment about the intersection of the other two.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"Take moments about the intersection of two lines: only the third force could have a moment, so it must pass through that point."}],
remember:["Equilibrium: ΣF_x = 0, ΣF_y = 0, ΣM = 0. Concurrent forces need only the first two.","Lami: each force ∝ sine of the angle between the other two.","Supports: roller 1, hinge 2, guided roller 2 (V, M), fixed 3. Reactions + freedoms = 3 per support in a plane.","Two-force member: equal, opposite, collinear. Three-force body: concurrent or parallel.","A flatter rope pulls harder: T = W/(2 sin θ) for a symmetric hang.","Lift: R = m(g ± a). Atwood: a = (m₁ − m₂)g/(m₁ + m₂), T = 2m₁m₂g/(m₁ + m₂)."],
formulas:[["Equilibrium","ΣFx = 0, ΣFy = 0, ΣM = 0"],["Lami","P/sin α = Q/sin β = R/sin γ"],["Symmetric hang","T = W/(2 sin θ), θ to horizontal"],["Supports (plane)","reactions + DOF = 3"],["Lift","R = m(g ± a)"],["Atwood","a = (m₁−m₂)g/(m₁+m₂), T = 2m₁m₂g/(m₁+m₂)"]],
sources:["PW; Engineering Mechanics; Equilibrium of Forces; Internal Forces in Structures 02 pp. 4–5 (supports and DOF, page images read); DPP 01 'Introduction…' Q4, Q5, Q7, Q8 with key","IS 875 (Part 2):1987 via Building Code Companion (Table 1 page on disk is blank)","Derivations written out above; numbers recomputed in qa/act1_checks.py"]
});
