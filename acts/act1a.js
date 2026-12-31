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
theory:`<p>This part is for looking things up. The lesson above shows where the formulas come from.</p>
<h4>What a force is</h4>
<p>Something that sets a body moving, stops it or bends it. 1 N gives 1 kg an acceleration of 1 m/s². 1 kg weighs 9.81 N. To describe a force you need its size, its direction and its point.</p>
<p>In Act 1 bodies are rigid, they don't change their shape. Then you may slide a force along its own line. That's called transmissibility. It's not true for what happens inside the body.</p>
<h4>How forces can lie</h4>
<div class="tbl"><table><thead><tr><th>System</th><th>Lines of action</th><th>Equations of equilibrium (plane)</th></tr></thead><tbody>
<tr><td>Collinear</td><td>One common line</td><td class="f">1: ΣF = 0</td></tr>
<tr><td>Concurrent</td><td>Meet at one point</td><td class="f">2: ΣFx = 0, ΣFy = 0</td></tr>
<tr><td>Parallel</td><td>Parallel lines</td><td class="f">2: ΣF = 0, ΣM = 0</td></tr>
<tr><td>General (non-concurrent, non-parallel)</td><td>Any</td><td class="f">3: ΣFx, ΣFy, ΣM</td></tr>
</tbody></table></div>
<h4>Two forces ([[para]])</h4>
<div class="eq">R² = P² + Q² + 2PQ cos θ<br>tan α = Q sin θ/(P + Q cos θ)</div>
<p>α is measured from P towards Q.</p>
<div class="tbl"><table><thead><tr><th>Case</th><th>Resultant</th><th>In words</th></tr></thead><tbody>
<tr><td>θ = 0°</td><td class="f">R = P + Q</td><td>They agree completely: the maximum</td></tr>
<tr><td>θ = 90°</td><td class="f">R = √(P² + Q²)</td><td>Neither helps nor hurts the other</td></tr>
<tr><td>θ = 180°</td><td class="f">R = |P − Q|</td><td>They fight: the minimum</td></tr>
<tr><td>P = Q</td><td class="f">R = 2P cos(θ/2), α = θ/2</td><td>Equal pulls: the resultant bisects the angle</td></tr>
<tr><td>P = Q, θ = 120°</td><td class="f">R = P</td><td>Three equal forces at 120° are in balance</td></tr>
</tbody></table></div>
<p>You can also draw them one after the other, tip to tail. The line from the first tail to the last tip is the resultant. If it ends where it began, the forces are in balance.</p>
<h4>Many forces</h4>
<div class="eq">F<sub>x</sub> = F cos θ<br>F<sub>y</sub> = F sin θ<br>R = √((ΣF<sub>x</sub>)² + (ΣF<sub>y</sub>)²)<br>tan θ<sub>R</sub> = ΣF<sub>y</sub>/ΣF<sub>x</sub></div>
<p>θ is measured from the x-axis, against the clock.</p>
<p class="trap"><b>Where people slip in the exam.</b> The calculator gives the same tangent for two opposite directions. Look at the signs of ΣF<sub>x</sub> and ΣF<sub>y</sub>, they tell you the quarter.</p>`,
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
{t:"Two ropes at a right angle",level:"basic",given:"Both pull with 100 N, 90° between them.",req:"The resultant and its direction.",assume:"Both pull at one point.",eq:"R = 2P cos(θ/2)",
rows:[["<b>Size</b>","2 × 100 N × cos 45°","141.4 N"],["<b>Direction:</b> in the middle","half of 90°","45° from each rope"]],
answer:"141.4 N, in the middle between them.",meaning:"Two people at a right angle pull only 1.4 times as hard as one.",mistakes:"People add them to 200 N. That's only right if both pull the same way."},
{t:"The two wires on the pole",level:"basic",given:"400 N and 300 N, 60° between them.",req:"The resultant and its angle from the first wire.",assume:"Both act at the top of the pole.",eq:"R² = P² + Q² + 2PQ cos θ<br>tan α = Q sin θ/(P + Q cos θ)",
rows:[["<b>Square of R</b>","(400 N)² + (300 N)² + 2 × 400 N × 300 N × 0.5","370 000 N²"],["<b>R</b> ([[para]])","√370 000","608.3 N"],["<b>Tangent of the angle</b>","300 × 0.866/(400 + 300 × 0.5)","0.4724"],["<b>Angle</b>","tan⁻¹ 0.4724","25.3°"]],
answer:"608.3 N, 25.3° from the 400 N wire.",meaning:"The missing wire must stand just opposite and pull with 608 N.",mistakes:"People measure α from the wrong wire. It's counted from P, the one that stands alone in the sum below the line."},
{t:"60 N and 40 N at 40°",level:"pre",given:"60 N level, 40 N at 40° to it.",req:"The resultant and its angle.",assume:"Both act at one point.",eq:"R² = P² + Q² + 2PQ cos θ<br>tan α = Q sin θ/(P + Q cos θ)",
rows:[["<b>R</b>","√((60 N)² + (40 N)² + 2 × 60 N × 40 N × cos 40°)","94.2 N"],["<b>Tangent</b>","(40 N × sin 40°)/(60 N + 40 N × cos 40°)","0.2837"],["<b>Angle</b>","tan⁻¹ 0.2837","15.8° = 15°50′"]],
answer:"94.2 N at 15°50′ to the 60 N.",meaning:"It leans to the larger force. The answer sheet of the class prints 15°15′, but the sum gives 15°50′.",mistakes:"People put in 40 for the angle and for the force and mix them up. Write the letters first."},
{t:"Five forces on a peg",level:"main",given:"25 N north, 10 N north-east, 15 N east, 20 N at 30° from south to east, 30 N at 60° from west to south.",req:"The resultant.",assume:"x points east, y north.",eq:"R<sub>x</sub> = ΣF cos θ<br>R<sub>y</sub> = ΣF sin θ<br>R = √(R<sub>x</sub>² + R<sub>y</sub>²)",
rows:[["<b>All the east parts</b> ([[five11]])","0 + 10 cos 45° + 15 + 20 sin 30° − 30 cos 60°","17.07 N"],["<b>All the north parts</b>","25 + 10 sin 45° + 0 − 20 cos 30° − 30 sin 60°","−11.23 N"],["<b>Size</b>","√(17.07² + 11.23²)","20.43 N"],["<b>Angle:</b> east is plus, north is minus","tan⁻¹(11.23/17.07)","33.3° south of east"]],
answer:"20.43 N, 33.3° south of east.",meaning:"100 N pull on the peg, and only 20 are left.",mistakes:"People turn the wrong way. \"60° from west to south\" is 180 + 60 = 240° from the east, not 210°."},
{t:"Three ropes on a peg",level:"pre",given:"50 N at 0°, 80 N at 60°, 60 N at 150°, all measured from the x-axis against the clock.",req:"The resultant.",assume:"All pull at one point.",eq:"R<sub>x</sub> = ΣF cos θ<br>R<sub>y</sub> = ΣF sin θ<br>R = √(R<sub>x</sub>² + R<sub>y</sub>²)",
rows:[["<b>x-parts</b>","50 N + 80 N × cos 60° + 60 N × cos 150°","38.04 N"],["<b>y-parts</b>","80 N × sin 60° + 60 N × sin 150°","99.28 N"],["<b>Size</b>","√((38.04 N)² + (99.28 N)²)","106.3 N"],["<b>Angle,</b> both are plus","tan⁻¹((99.28 N)/(38.04 N))","69°"]],
answer:"106.3 N at 69°.",meaning:"The third rope pulls back against the first, so little is left sideways.",mistakes:"People forget that cos 150° is negative. Then R<sub>x</sub> comes out as 142 N."}],
apply:`<div class="apply">
<p><span class="tag mand">Code requires</span>Every building starts with forces. IS 456 allows 25 kN/m³ for reinforced concrete and 24 for plain (cl. 19.2.1). So a slab of 150 mm presses with 0.15 × 25 = 3.75 kN on each square metre, straight down.</p>
<p><span class="tag rec">Good practice</span>Set out ropes, slings and stays so that you know their angles. The wider the legs of a sling spread, the harder they pull (chapter 1.3).</p>
<p><span class="tag acad">Where it is simplified</span>Here every force acts at one point. Real loads lie on an area or along a length. How to put them into one point comes in 1.2 and 1.7.</p></div>`,
code:[{cite:"IS 456:2000, cl. 19.2.1 (verbatim, checked against the code text on disk)",kind:"advisory",text:`<p>"…the dead loads may be calculated on the basis of unit weights of materials given in IS 875 (Part 1). Unless more accurate calculations are warranted, the unit weights of plain concrete and reinforced concrete made with sand and gravel or crushed natural stone aggregate may be taken as 24 kN/m³ and 25 kN/m³ respectively."</p>`},
{cite:"IS 875 (Part 1):1987, Table 1, item 22 'Cement Concrete, Reinforced' (read from the page image)",kind:"advisory",text:`<p>With sand and gravel or crushed natural stone aggregate: with 1 percent steel 22.75 to 24.20 kN/m³; with 2 percent steel 23.25 to 24.80 kN/m³; with 5 percent steel 24.80 to 26.50 kN/m³.</p>`}],
codeNote:`The two codes agree: IS 875 gives the range by steel content, and IS 456 permits the round 25 kN/m³ unless a more accurate calculation is warranted.`,
stops:`Forces have no intentions, and "agreement" here is only geometry: the cos θ term. The resultant replaces the forces exactly only for the motion of the body as a whole. Whether the body also <em>turns</em> depends on where the forces act (1.2). And transmissibility holds only for rigid bodies: inside a real beam, where a load sits changes everything (1.5, Act 5).`,
practice:[
{level:"basic",q:"Two equal forces P act at a point with angle θ between them. Their resultant is:",o:["2P sin(θ/2)","2P cos(θ/2)","2P cos θ","P√2"],a:1,w:"R² = 2P²(1 + cos θ) = 4P² cos²(θ/2), so R = 2P cos(θ/2)."},
{level:"basic",q:"The resultant of two equal forces is equal to either of them. The angle between them is:",o:["60°","90°","120°","150°"],a:2,w:"2P cos(θ/2) = P gives cos(θ/2) = ½, θ = 120°."},
{level:"pre",q:"The greatest and least resultants of two forces are 17 N and 7 N. At right angles, the resultant is:",o:["12 N","13 N","15 N","24 N"],a:1,w:"P + Q = 17 N and P − Q = 7 N, so P = 12 N and Q = 5 N. At right angles: √((12 N)² + (5 N)²) = 13 N."},
{level:"pre",q:"Forces P = 6 N and Q = 12 N act at a point, and the resultant is perpendicular to P. The angle between P and Q is:",o:["60°","90°","120°","150°"],a:2,w:"Component along P is zero: P + Q cos θ = 0, cos θ = −0.5, θ = 120°. Then R = Q sin θ = 10.39 N."},
{level:"pre",q:"Forces of 400 N and 300 N have a resultant of 600 N. The angle between them is closest to:",o:["41.4°","55.8°","62.7°","75.5°"],a:2,w:"cos θ = (R² − P² − Q²)/(2PQ) = ((600 N)² − (400 N)² − (300 N)²)/(2 × 400 N × 300 N) = 0.4583, so θ = 62.7°.",src:"PW DPP, Introduction… Equilibrium of Forces, Q6 (key 62.7°)"},
{level:"pre",q:"The resultant of P and a 30 N force is 40 N, inclined at 60° to the 30 N force. P and its direction from the 30 N force are:",o:["36.06 N at 106.1°","36.06 N at 73.9°","15.41 N at 60°","50 N at 90°"],a:0,w:"P = R − Q as vectors: R = (20, 34.64), so P = (−10, 34.64): |P| = 36.06 N at 106.1° (106°6′). PW's key prints 106°16′; the computed value is 106°6′.",src:"PW DPP, Introduction…, Q2"},
{level:"basic",ar:true,q:"Assertion (A): The principle of transmissibility can be used to find the support reactions of a beam. Reason (R): Sliding a force along its line of action does not change its external effect on a rigid body.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"Reactions are external effects, so transmissibility applies. (It would not apply to finding the internal forces.)"},
{level:"basic",q:"The principle of transmissibility holds for:",o:["Rigid bodies only","Deformable bodies only","All bodies","Fluids"],a:0,w:"Sliding a force along its line leaves the external effect unchanged for a rigid body, but changes internal forces and deformation in a real body."}],
remember:["A force has a size, a direction and a point.", "Two forces: R² = P² + Q² + 2PQ cos θ, tan α = Q sin θ/(P + Q cos θ), counted from P.", "Most at 0° (P + Q), least at 180° (the difference). Equal ones: 2P cos(θ/2).", "Many forces: add the x-parts, add the y-parts, put them together. The signs give the quarter.", "1 kg weighs 9.81 N. Concrete: 24 kN/m³ plain, 25 with steel (IS 456, 19.2.1)."],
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
theory:`<p>This part is for looking things up. The lesson above explains the ideas.</p>
<h4>Moment</h4>
<div class="eq">M = F × d<br>M = xF<sub>y</sub> − yF<sub>x</sub></div>
<p>d is measured at a right angle to the line of the force ([[gatearm]]). In the second line the force acts at the point (x, y), counted from the turning point. Against the clock is plus here. Unit N·m or kN·m, and 1 kN·m = 10⁶ N·mm.</p>
<p>Varignon: the moment of a force is the sum of the moments of its parts.</p>
<h4>Couple</h4>
<ul class="plain"><li>Two equal forces in opposite directions on two lines. Together they push nothing, but they turn with M = Fa.</li>
<li>Its moment is the same about every point.</li>
<li>Only another couple can balance it.</li></ul>
<h4>Moving a force to another line ([[bracket12]])</h4>
<p>The same force on a line at the distance d, and a couple Fd with it.</p>
<h4>Where does the resultant lie?</h4>
<p>Its moment about any point must be the sum of all moments. So its distance is d = ΣM/R, and it crosses the x-axis at x = ΣM/ΣF<sub>y</sub>.</p>
<p class="trap"><b>Where people slip in the exam.</b> The distance goes to the line of the force, not to the point where it acts. And don't mix the two directions of turning in one sum.</p>`,
deriv:[
{t:"Varignon's theorem (two forces through a point)",open:true,
 pre:"Let forces P and Q act at A = (x, y), with resultant R = P + Q.",
 steps:["Moment of P about the origin: x P_y − y P_x. Moment of Q: x Q_y − y Q_x.","Sum: x(P_y + Q_y) − y(P_x + Q_x).","But P_y + Q_y = R_y and P_x + Q_x = R_x, so the sum is x R_y − y R_x, which is the moment of R about the origin.","By induction it holds for any number of concurrent forces."],
 res:"M_O(R) = Σ M_O(F_i)",check:"both sides are force × length [N·m]."},
{t:"The moment of a couple is independent of the point",
 steps:["Let +F act at A and −F at B, with the arm a between their parallel lines.","About any point O at distance d from the line of −F (and d + a from +F): M = F(d + a) − F d.","= F a, whatever d is."],res:"M_couple = F a"}],
solved:[
{t:"The bag on two shoulders",level:"basic",given:"A pole of 3 m, one person at each end. 600 N hang 1 m from A.",req:"How much each one carries.",assume:"The pole weighs nothing.",eq:"ΣM<sub>A</sub> = 0<br>ΣF<sub>y</sub> = 0",
rows:[["<b>About A:</b> its own force drops out ([[pole]])","600 × 1/3","R<sub>B</sub> = 200 N"],["<b>Up and down</b>","600 − 200","R<sub>A</sub> = 400 N"],["<b>Check</b> about B","400 × 3 = 600 × 2","1200 = 1200 ✓"]],
answer:"400 N at A, 200 N at B.",meaning:"Twice as close means twice as much. Every beam on two walls works like this: R<sub>A</sub> = Wb/L.",mistakes:"People take the distance from the wrong end. Always say first about which point you turn."},
{t:"A ruler in balance",level:"basic",given:"A metre rule rests on its middle. 50 N hang 20 cm to one side. B hangs 40 cm to the other.",req:"How heavy B is.",assume:"The rule's own weight acts at the middle, so it doesn't turn it.",eq:"ΣM = 0",
rows:[["<b>Both sides turn equally</b>","(50 N × 20 cm)/(40 cm)","25 N"]],
answer:"25 N.",meaning:"Twice the distance, half the weight.",mistakes:"People add the weight of the rule. It has no arm here."},
{t:"A load beside the column",level:"pre",given:"10 kN on a bracket, 100 mm from the middle of the column.",req:"What the column feels in its middle.",assume:"The load hangs straight down.",eq:"M = Fd",
rows:[["<b>Push in the middle</b>","10 kN stays 10 kN","10 kN"],["<b>Couple</b> ([[bracket12]])","10 × 0.100","1 kN·m"]],
answer:"10 kN of push and 1 kN·m of bending.",meaning:"No load is perfectly in the middle. So IS 456 lets you design every column for a little bending (Act 8).",mistakes:"People design only for the 10 kN and forget the bending."},
{t:"Four forces around a square",level:"main",given:"A square of 2 m with A at (0, 0), B at (2, 0), C at (2, 2), D at (0, 2). 10 N from A to B, 20 N from B to C, 30 N from C to D, 40 N from D to A.",req:"The resultant, its distance from A, and where it crosses the line AB.",assume:"Against the clock is plus.",eq:"R = √[(ΣF<sub>x</sub>)² + (ΣF<sub>y</sub>)²]<br>M<sub>A</sub> = Σ(xF<sub>y</sub> − yF<sub>x</sub>)<br>d = M<sub>A</sub>/R<br>x = M<sub>A</sub>/ΣF<sub>y</sub>",
rows:[["<b>Sideways</b> ([[square12]])","10 − 30","−20 N"],["<b>Up and down</b>","20 − 40","−20 N"],["<b>Size,</b> to the left and down","√(20² + 20²)","28.3 N"],["<b>Moment about A:</b> only BC and CD have an arm","20 × 2 + 30 × 2","100 N·m"],["<b>Distance from A</b>","100/28.3","3.54 m"],["<b>Where it crosses AB</b>","100/(−20)","x = −5 m, left of A"]],
answer:"28.3 N to the left and down, on a line 3.54 m from A.",meaning:"The forces nearly cancel, but together they turn strongly.",mistakes:"People give CD a minus. It pulls to the left above A, and that turns against the clock."}],
apply:`<div class="apply">
<p><span class="tag mand">Code requires</span>A building may not tip over. IS 456 (cl. 20.1) asks that the holding moment is at least 1.2 times the tipping moment of the dead load plus 1.4 times that of the other loads. Where the dead load holds, only 0.9 of it counts. You'll need it for retaining walls in Act 7.</p>
<p><span class="tag rec">Good practice</span>Brackets, balconies and joints beside a beam bring a couple with them. Design for it, not only for the force.</p>
<p><span class="tag acad">Where it is simplified</span>Here everything lies in one drawing. In space the moment is an arrow too, M = r × F.</p></div>`,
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
remember:["Moment = force × distance to its line, at a right angle.", "With x and y: M = xF_y − yF_x, against the clock plus.", "A force may be split: the moments of the parts add up (Varignon).", "Couple: no push, only turning, the same about every point.", "Force beside the middle = the same force in the middle + a couple F d.", "IS 456, 20.1: holding at least 1.2 × dead + 1.4 × live, with only 0.9 of the dead load that holds."],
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
theory:`<p>This part is for looking things up. The lesson above goes through the bell.</p>
<h4>Balance</h4>
<div class="eq">ΣF<sub>x</sub> = 0<br>ΣF<sub>y</sub> = 0<br>ΣM = 0</div>
<p>So in a flat drawing you can find three unknowns. If all forces meet in one point, only the first two are left. If there are more unknowns, the structure is statically indeterminate (Act 6).</p>
<h4>Free body diagram</h4>
<p>Draw the body alone. Then draw everything that pushes or pulls it from outside: its weight, the loads, and one arrow for each support that you took away.</p>
<h4>Supports ([[supports]])</h4>
<div class="tbl"><table><thead><tr><th>Support (plane)</th><th>Reactions</th><th>Freedoms left</th></tr></thead><tbody>
<tr><td>Free end</td><td class="f">0</td><td class="f">3 (Δx, Δy, θ)</td></tr>
<tr><td>Roller (on a smooth surface)</td><td class="f">1: normal to the surface</td><td class="f">2 (slide, rotate)</td></tr>
<tr><td>Hinge or pin</td><td class="f">2: H, V</td><td class="f">1 (rotate)</td></tr>
<tr><td>Guided roller (shear release)</td><td class="f">2: V, M</td><td class="f">1 (slide)</td></tr>
<tr><td>Fixed</td><td class="f">3: H, V, M</td><td class="f">0</td></tr>
<tr><td>Cable or link</td><td class="f">1: along it, pulling</td><td class="f">—</td></tr>
</tbody></table></div>
<p>What a support gives and what it leaves free always make 3.</p>
<h4>Two or three forces</h4>
<ul class="plain"><li>Two forces in balance: equal, opposite, on one line.</li>
<li>Three forces in balance: they meet in one point or are parallel.</li>
<li>Lami: P/sin α = Q/sin β = R/sin γ. α is the angle between the two other forces.</li></ul>
<h4>When it moves</h4>
<p>F = ma. Add the force −ma, and you may use the rules of balance again (D'Alembert).</p>
<div class="eq">lift, speeding up: R = m(g + a)<br>lift, speeding down: R = m(g − a)<br>two weights over a pulley, m₂ the heavier: a = (m₂ − m₁)g/(m₁ + m₂)<br>pull in the rope: T = 2m₁m₂g/(m₁ + m₂)</div>
<p class="trap"><b>Where people slip in the exam.</b> In Lami's rule take the angle between the forces, not the angle to the ceiling. And draw only what acts on the body, not what the body does to others.</p>`,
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
{t:"The bell of the temple",level:"basic",given:"200 N. One rope at 30° to the ceiling, the other at 60°.",req:"The pull in both ropes.",assume:"The ropes weigh nothing.",eq:"T₁/sin 150° = T₂/sin 120° = W/sin 90°",
rows:[["<b>Angle between the ropes</b> ([[knot]])","180 − 30 − 60","90°"],["<b>Between the steep rope and the weight</b>","90 + 60","150°"],["<b>Between the flat rope and the weight</b>","90 + 30","120°"],["<b>Flat rope</b>","200 × sin 150°/sin 90°","100 N"],["<b>Steep rope</b>","200 × sin 120°/sin 90°","173.2 N"],["<b>Check</b> sideways","100 × cos 30° − 173.2 × cos 60°","0 ✓"]],
answer:"100 N and 173.2 N.",meaning:"The steep rope carries more. If both get flat, both get into trouble ([[ropeflat]]).",mistakes:"People put 30° and 60° into the rule. Those are the angles to the ceiling."},
{t:"A ring on a string",level:"pre",given:"A smooth ring of 5 N. A level force P holds it where the two parts of the string make 60° and 30° with the upright line.",req:"P and the pull T.",assume:"The ring is smooth, so the pull is the same on both sides.",eq:"ΣF<sub>y</sub> = 0<br>ΣF<sub>x</sub> = 0",
rows:[["<b>Up and down</b> ([[geom13]])","5/(cos 60° + cos 30°)","T = 3.66 N"],["<b>Sideways</b>","3.66 × (sin 60° − sin 30°)","P = 1.34 N"]],
answer:"P = 1.34 N, T = 3.66 N.",meaning:"A string that runs through a smooth ring has only one pull.",mistakes:"People give the two sides different pulls. Then there are three unknowns and only two equations."},
{t:"A ball against a wall",level:"pre",given:"A smooth ball of the weight W. The string is fixed to its surface and is as long as the radius r.",req:"The pull T and the push R of the wall.",assume:"Three forces, so all of them point to the centre.",eq:"ΣF<sub>y</sub> = 0<br>ΣF<sub>x</sub> = 0",
rows:[["<b>From the hook to the centre</b> ([[geom13]])","r + r = 2r","2r"],["<b>Angle of the string to the wall</b>","sin α = r/(2r) = 1/2","30°"],["<b>Up and down</b>","T = W/cos 30°","1.155 W"],["<b>Sideways</b>","R = 1.155 W × sin 30°","0.577 W"]],
answer:"T = 1.155 W, R = 0.577 W.",meaning:"The rule of the three forces gives the line of the string before you calculate anything.",mistakes:"People take r for the way from the hook to the centre. It's the string and the radius, 2r."},
{t:"A beam with a slanted load",level:"pre",given:"6 m, hinge at A, roller at B. 30 kN straight down at 2 m, 20 kN at 4 m, at 60° to the beam.",req:"The reactions.",assume:"The beam weighs nothing.",eq:"ΣM<sub>A</sub> = 0<br>ΣF<sub>y</sub> = 0<br>ΣF<sub>x</sub> = 0",
rows:[["<b>Upright part of the 20 kN</b> ([[slant13]])","20 × sin 60°","17.32 kN"],["<b>Level part</b>","20 × cos 60°","10 kN"],["<b>About A</b>","(30 × 2 + 17.32 × 4)/6","R<sub>B</sub> = 21.55 kN"],["<b>Up and down</b>","30 + 17.32 − 21.55","V<sub>A</sub> = 25.77 kN"],["<b>Sideways:</b> only the hinge can hold it","10","H<sub>A</sub> = 10 kN"],["<b>Together at A</b>","√(25.77² + 10²)","27.6 kN"]],
answer:"21.55 kN at B. At A 25.77 kN up and 10 kN sideways.",meaning:"That's why a bridge has one bearing that holds and one that slides.",mistakes:"People give the roller a part of the 10 kN. It would just roll away."},
{t:"Two buckets, and two carts",level:"basic",given:"(a) 5 kg and 3 kg over a pulley. (b) 7 kg and 2 kg on a string, 27 N pull the 7 kg.",req:"(a) Acceleration and pull. (b) Pull in the string.",assume:"No friction.",eq:"a = (m₂ − m₁)g/(m₁ + m₂)<br>T = m₁(g + a)",
rows:[["<b>(a) Acceleration</b>","((5 kg − 3 kg) × 9.81 m/s²)/(5 kg + 3 kg)","2.45 m/s²"],["<b>(a) Pull,</b> from the lighter one","3 kg × (9.81 m/s² + 2.45 m/s²)","36.8 N"],["<b>(b) Both together</b>","(27 N)/(7 kg + 2 kg)","3 m/s²"],["<b>(b) Pull</b> behind the first","2 kg × 3 m/s²","6 N"]],
answer:"(a) 2.45 m/s², 36.8 N. (b) 6 N.",meaning:"The pull in (a) lies between the two weights, 29 and 49 N. That's a good check.",mistakes:"People take the heavy weight for the pull. But it's falling, so the rope holds less than that."}],
apply:`<div class="apply">
<p><span class="tag mand">Code requires</span>A building is balance, repeated: the slab rests on the beams, the beams on the columns, the columns on the footings, and each one alone must be in balance. How much a floor carries stands in IS 875, Part 2.</p>
<p><span class="tag rec">Good practice</span>One bearing of a bridge or a long roof holds, the other slides. Then heat can't push the walls apart.</p>
<p><span class="tag acad">Where it is simplified</span>Pulleys without friction and ropes without weight exist only in problems. How a real rope rubs comes in 1.4.</p></div>`,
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
{level:"pre",q:"Three blocks of 1, 8 and 27 kg are pulled in a line on a smooth floor. The string pulling all three carries 36 N. The string pulling the first two (1 + 8 kg) carries:",o:["6 N","4 N","9 N","10 N"],a:2,w:"All three weigh 1 + 8 + 27 = 36 kg, so a = (36 N)/(36 kg) = 1 m/s². The first two weigh 9 kg: T₂ = 9 kg × 1 m/s² = 9 N.",src:"PW DPP, Introduction…, Q8 (key c)"},
{level:"main",ar:true,q:"Assertion (A): If three non-parallel forces hold a body in equilibrium, their lines meet at one point. Reason (R): Otherwise the third force would have a non-zero moment about the intersection of the other two.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"Take moments about the intersection of two lines: only the third force could have a moment, so it must pass through that point."}],
remember:["Balance: ΣF_x = 0, ΣF_y = 0, ΣM = 0.", "Lami: each force/sine of the angle between the two others.", "Roller 1, hinge 2, fixed 3. What it gives + what stays free = 3.", "Three forces in balance meet in one point or are parallel.", "Flat ropes pull hard: T = W/(2 sin θ).", "Lift: m(g ± a). Pulley: a = (m₂ − m₁)g/(m₁ + m₂)."],
formulas:[["Equilibrium","ΣFx = 0, ΣFy = 0, ΣM = 0"],["Lami","P/sin α = Q/sin β = R/sin γ"],["Symmetric hang","T = W/(2 sin θ), θ to horizontal"],["Supports (plane)","reactions + DOF = 3"],["Lift","R = m(g ± a)"],["Atwood","a = (m₁−m₂)g/(m₁+m₂), T = 2m₁m₂g/(m₁+m₂)"]],
sources:["PW; Engineering Mechanics; Equilibrium of Forces; Internal Forces in Structures 02 pp. 4–5 (supports and DOF, page images read); DPP 01 'Introduction…' Q4, Q5, Q7, Q8 with key","IS 875 (Part 2):1987 via Building Code Companion (Table 1 page on disk is blank)","Derivations written out above; numbers recomputed in qa/act1_checks.py"]
});
