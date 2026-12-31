/* Act 6: chapters 6.6–6.9. Numbers: _build/curriculum/qa/act6b_checks.py; QA: _build/curriculum/qa/act6.md */
NAGAR.q(6,{
t:"The software says one thing and my hand calculation another. Who is right?",short:"Matrix methods and computer analysis",
sub:"Flexibility and stiffness matrices; beam and truss element stiffness; assembly and boundary conditions; how analysis software works; checking computer output by hand; CAD",
builds:`<a href="#act6-q4">6.4 Force method</a>, <a href="#act6-q5">6.5 Slope deflection</a>`,leads:`15.4 Linear algebra, 14.11 Drawing standards and CAD`,
walk:{place:"The hospital's design office",sk:"register",why:["poor engineering","corruption"],sees:"In the unfinished hospital's site office, the structural printout shows tiny beam moments. Deivyanshuu checks one beam by hand and gets five times more. The model had a support entered as fixed where the drawing shows a simple bearing, and nobody checked."},
talk:[
["n","The hospital site office. A thick printout lies on the table; Deivyanshuu's notebook lies open beside it."],
["d","Bhagavān, the computer says this beam carries 12 kN·m. My moment distribution says 60. The computer can't be wrong, can it?"],
["v","The computer solved exactly the structure it was told about. Look at what it was told. Here: this support was entered as fixed. On the drawing it is a bearing on a wall."],
["d","So it solved the wrong building perfectly."],
["v","Software is moment distribution done by matrices, a million times faster. It never makes arithmetic mistakes and never questions its input. That is your job: understand what it does, and check one beam by hand every time."]],
feeling:`<p>A matrix method is the slope-deflection idea written as a table: for every joint movement, how much force it costs (stiffness); or, for every force, how far it moves the joints (flexibility). Assemble the tables of all the members, fix the supports, solve, and every displacement and force falls out. Computers do this for frames of thousands of members, but they inherit every mistake in the model.</p>`,
voice:{who:"The printout speaks",text:`<p>I am exact to the sixth decimal. I am also exactly as wrong as the model you gave me. I cannot see the drawing; I only see your numbers. Check me.</p>`},
theory:`<p>This part is for looking things up. The lesson above shows where the numbers come from, and the derivations follow below.</p>
<h4>Two matrices</h4>
<ul class="plain"><li>Flexibility f<sub>ij</sub>: the movement at i when a force of 1 acts at j. It belongs to the force method.</li>
<li>Stiffness k<sub>ij</sub>: the force at i that you need for a movement of 1 at j, while everything else is held. It belongs to the displacement method.</li>
<li>For the same directions, one is the inverse of the other. Both are symmetric, as Maxwell found (chapter 6.3).</li></ul>
<h4>Stiffness of one member</h4>
<p>A bar of a truss, along its own direction and turned by θ, with c = cos θ and s = sin θ:</p>
<div class="eq">k = (AE/L)[1 −1; −1 1]<br>k = (AE/L)[c² cs; cs s²]</div>
<p>A beam. The order is: movement and turning at the left end, then movement and turning at the right end.</p>
<div class="eq">k = (EI/L³)[12 6L −12 6L; 6L 4L² −6L 2L²; −12 −6L 12 −6L; 6L 2L² −6L 4L²]</div>
<p>If the ends can only turn, two rows are left, and you know their numbers from slope–deflection:</p>
<div class="eq">k = (EI/L)[4 2; 2 4]</div>
<h4>What the computer does</h4>
<ol class="plain"><li>It numbers all movements of the joints.</li><li>It writes the stiffness of each member and adds it to the big table in the rows of its joints ([[stiffmat]]).</li><li>It turns loads on members into forces at the joints. These are the fixed-end forces with the opposite sign.</li><li>It crosses out the movements that a support prevents.</li><li>It solves the equations, and then finds the forces in each member: fixed-end forces plus stiffness times movements.</li></ol>
<p>The table has as many rows as there are unknown movements, D<sub>k</sub>.</p>
<h4>How to check it</h4>
<ul class="plain"><li>The input: supports, hinges, sizes, units and loads.</li><li>The balance: all reactions together must be as large as all loads.</li><li>The shape: does it bend the way you expect?</li><li>One member by hand.</li></ul>
<h4>Drawing by computer</h4>
<p>Calculating and drawing are two separate steps. The drawing must show the same structure that was calculated. IS 962 has the rules for building drawings (Act 14).</p>
<p class="trap"><b>Where people slip in the exam.</b> Half the stiffness means twice the movement. If the matrix can't be inverted, the structure can move freely, and a support is missing. And k₂₂ of a joint gets a part from every member that ends there.</p>`,
deriv:[
{t:"Stiffness from flexibility: the cantilever",open:true,
 steps:["Cantilever of length L, coordinates at the tip: deflection 1 and rotation 2.","Flexibility: f₁₁ = L³/3EI, f₁₂ = f₂₁ = L²/2EI, f₂₂ = L/EI (5.10).","Determinant: L⁴/3 − L⁴/4 = L⁴/12 (× 1/EI²).","[k] = [f]⁻¹: k₁₁ = f₂₂/det = 12EI/L³, k₁₂ = −f₁₂/det = −6EI/L², k₂₂ = f₁₁/det = 4EI/L."],res:"k = EI [12/L³, −6/L²; −6/L², 4/L]",check:"units N/mm, N, N·mm."},
{t:"Truss element in global axes",
 steps:["Along its axis a bar of length L is a spring of stiffness AE/L.","An end displacement (u, v) in global axes stretches the bar by u cos θ + v sin θ.","Its axial force projects back onto x and y with the same cosines."],res:"k = (AE/L)[c² cs; cs s²] for each end, with sign changes between ends"}],
solved:[
{t:"The panchayat beam as the computer does it",level:"main",given:"The beam of chapter 6.5: A fixed, supports at B and C. AB = 6 m with 20 kN on every metre, BC = 4 m with 40 kN in the middle.",req:"How far B and C turn, and the moments at the ends.",assume:"Two unknowns, θ<sub>B</sub> and θ<sub>C</sub>.",eq:"stiffness × turning = −(sum of the fixed-end moments)",
rows:[["<b>First row, at B:</b> both beams meet there ([[stiffmat]])","4/6 + 4/4; 2/4","1.667 and 0.5, times EI"],["<b>Second row, at C</b>","2/4; 4/4","0.5 and 1.0, times EI"],["<b>Right side:</b> what's left over at B and C, with the sign turned","−(60 − 20); −20","−40 and −20"],["<b>Solve.</b> From the second row EIθ<sub>C</sub> = −20 − 0.5EIθ<sub>B</sub>. Put it into the first","(−40 + 10)/(1.667 − 0.25)","EIθ<sub>B</sub> = −21.18"],["<b>Then</b>","−20 + 0.5 × 21.18","EIθ<sub>C</sub> = −9.41"],["<b>Moment at A</b>","−60 + (2/6) × (−21.18)","−67.1 kN·m"],["<b>Moment at B</b>","60 + (4/6) × (−21.18)","45.9 kN·m"],["<b>Moment at C,</b> which must be zero","20 + (4/4) × (−9.41) + (2/4) × (−21.18)","0 ✓"]],
answer:"−67.1, 45.9 and 0 kN·m, the same as by hand.",meaning:"The computer isn't cleverer. It takes C as one more unknown and never gets tired.",mistakes:"People forget to turn the sign of the fixed-end moments. The joint must turn back against them."},
{t:"The two bars by matrix",level:"pre",given:"The two bars of chapter 6.3: at 30° to the ground, 3 m long, A = 1000 mm², E = 200 000 N/mm², 100 kN on the top.",req:"How far the top moves.",assume:"The top can move sideways and down, so there are two unknowns.",eq:"k = (AE/L)[c² cs; cs s²]",
rows:[["<b>Stiffness of a bar</b> along its own direction","(1000 mm² × 200 000 N/mm²)/(3000 mm)","66 667 N/mm"],["<b>Both bars, up and down</b>","2 × 66 667 N/mm × sin² 30°","33 333 N/mm"],["<b>Both bars, sideways</b>","2 × 66 667 N/mm × cos² 30°","100 000 N/mm"],["<b>Mixed numbers:</b> one bar leans left and one right, so they cancel","66 667 N/mm × (0.433 − 0.433)","0 N/mm"],["<b>Movement down</b>","(100 000 N)/(33 333 N/mm)","3.0 mm"]],
answer:"3.0 mm down, nothing sideways.",meaning:"It's the same 3.0 mm as in chapter 6.3. When two different ways give the same number, you can trust it.",mistakes:"People change sin and cos. Measure the angle from the direction you call the first one, here sideways."}],
apply:`<div class="apply">
<p><span class="tag rec">Good practice</span>Check everything that comes out of a computer. Do the reactions add up to the loads? Does one member agree with your own calculation? Is the model the same as the drawing?</p>
<p><span class="tag acad">Academic simplification</span>The usual program assumes small movements and elastic members. In a very slender building the loads make extra moments when it leans. Then you need a longer calculation.</p>
<p><span class="tag illus">Illustrative</span>The wrong printout of the hospital is an example from the story.</p></div>`,
code:[],codeNote:`IS 962 (architectural and building drawings) is not on disk; it is named, not quoted.`,
stops:`A printout has no voice and no intent; its "exactness" is real, and so is its blindness. The right attitude to software is neither trust nor distrust, but verification.`,
practice:[
{level:"basic",q:"If every stiffness term of a linear elastic frame is halved, its deflections:",o:["Double","Halve","Are unchanged","Become indeterminate"],a:0,w:"{Δ} = [K]⁻¹{F}.",src:"PW DPP, Matrix Approach Q2 (key A)"},
{level:"pre",q:"Which are true of a stiffness matrix? 1. It is invertible. 2. It is non-singular. 3. It can be obtained from a flexibility matrix.",o:["1 and 2","2 and 3","1 and 3","1, 2 and 3"],a:3,w:"For a stable structure with the same coordinates, [k] = [f]⁻¹.",src:"PW DPP, Matrix Approach Q6 (key D)"},
{level:"pre",q:"The stiffness coefficient k₁₁ for the tip deflection of a cantilever (with tip rotation also a coordinate) is:",o:["3EI/L³","12EI/L³","6EI/L²","4EI/L"],a:1,w:"Inverse of the 2 × 2 flexibility matrix (derived above)."},
{level:"pre",q:"A singular global stiffness matrix after applying supports indicates:",o:["A redundant structure","A mechanism (unstable structure)","Large loads","Rigid joints"],a:1,w:"Some displacement costs no force: the structure can move freely."},
{level:"main",ar:true,q:"Assertion (A): The stiffness matrix of a linear elastic structure is symmetric. Reason (R): The work done by one set of forces through the displacements of a second equals the reverse (Betti).",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"Betti's theorem gives k<sub>ij</sub> = k<sub>ji</sub>."}],
remember:["Flexibility: movement for a force of 1. Stiffness: force for a movement of 1 with all others held. One is the inverse of the other.", "Beam: 12EI/L³, 6EI/L², 4EI/L and 2EI/L. Bar of a truss: AE/L, turned by the angle θ.", "Each member adds its numbers in the rows of its joints. The loads on members go to the joints with the sign turned.", "If the matrix can't be inverted, something can move freely.", "Check: reactions equal loads, the bent shape, one member by hand."],
formulas:[["Stiffness–flexibility","[k] = [f]⁻¹"],["Beam element","k = (EI/L³)[12 6L; 6L 4L²], the part of one end"],["Truss element","k = (AE/L)[c² cs; cs s²], with c = cos θ and s = sin θ"],["Equilibrium","stiffness × movements = loads − fixed-end forces"]],
sources:["PW; Structural Analysis; Introduction to Matrix Approach (class notes); DPP 01 Q2, Q6 with key (others depend on figures)","Numbers in qa/act6b_checks.py (stiffness solution re-derived independently and compared with 6.5)"]
});

NAGAR.q(6,{
t:"Why did one lorry break a culvert that had carried buses for years?",short:"Rolling loads and influence lines",
sub:"Influence lines for reactions, shear and moment; Müller-Breslau principle; point loads, UDLs longer and shorter than the span; series of loads; absolute maximum bending moment; trusses",
builds:`<a href="#act5-q3">5.3 SFD and BMD</a>, <a href="#act6-q3">6.3 Maxwell–Betti</a>`,leads:`9.6 Gantry girders`,
walk:{place:"The village culvert",sk:"lorry",why:["corruption"],sees:"A culvert slab crushed in two wheel tracks. During the evacuation a sand lorry, three times over its permit weight, stopped with its heavy axle at exactly the worst place."},
talk:[
["n","The culvert on the village road. Two dented tracks run across its slab, and a crack runs between them."],
["d","Bhaiya, buses crossed this every day. One lorry and it broke?"],
["v","A bending moment diagram tells you what a beam feels for one position of the load. A moving load is in every position, one after another. Which position hurts most?"],
["d","I'd have to draw a new diagram for every position."],
["v","Or draw one diagram the other way round: fix the point you care about, and plot what it feels as a unit load walks across. That is an influence line. The culvert felt this lorry before it arrived, and most when its heavy axle stood over the place the influence line was tallest."]],
feeling:`<p>A bending moment diagram is a photograph: one load, one moment, everywhere. An influence line is a diary kept by one point: as a unit load travels across, how much does this point feel? Multiply the diary entry by the real load and you have the effect. For a crowd (a UDL), multiply by the area under the diary.</p>`,
voice:{who:"The culvert speaks",text:`<p>I felt every wheel from the moment it touched the far bank. I carried each one more heavily as it came to my middle. The lorry was heavier than anything I was built for, and it stopped where I felt most. I gave way there, in its tracks.</p>`},
theory:`<p>This part is for looking things up. The lesson above shows where each formula comes from, and the derivations follow below.</p>
<h4>Beam on two supports, span L, the place C at a from A</h4>
<div class="tbl"><table><thead><tr><th>Effect</th><th>Influence line</th></tr></thead><tbody>
<tr><td>R<sub>A</sub></td><td class="f">straight line, 1 at A to 0 at B</td></tr>
<tr><td>Shear at C</td><td class="f">−x/L left of C, (L − x)/L right of C; jump of 1 at C: −a/L to (L − a)/L</td></tr>
<tr><td>Moment at C</td><td class="f">triangle, peak a(L − a)/L under C</td></tr></tbody></table></div>
<p>[[infl]] and [[inflv]] show the last two. One load W at x has the effect W times the height of the line at x. An even load w has the effect w times the area under the line, as far as the load reaches.</p>
<h4>The trick of Müller-Breslau</h4>
<p>Take away what you want to know (a support, the shear or the moment at a place) and give the structure a movement of 1 there. The shape it takes is the influence line. If balance alone is enough to solve the structure, the line is straight. Otherwise it's curved.</p>
<h4>Where to put the loads</h4>
<ul class="plain"><li>One load: on C. The moment is Wa(L − a)/L.</li>
<li>An even load that's longer than the span: for the moment at C cover the whole span, waL(1 − a/L)/2. For the largest shear cover only the longer part beside C.</li>
<li>An even load that's shorter than the span: C must divide the load in the same ratio as the span.</li>
<li>Several loads: move them until the average load on the left of C is as large as the one on the right. Then one load stands on C.</li>
<li>The worst place of the whole beam: it's under one of the loads. Put this load and the centre of all loads at equal distances from the middle ([[lorry]]).</li></ul>
<p class="trap"><b>Where people slip in the exam.</b> The largest moment of a lorry isn't exactly in the middle. For the shear a half-full bridge is worse than a full one. And influence lines exist for every structure, also for those that you can't solve by balance alone.</p>`,
deriv:[
{t:"Absolute maximum moment for a train of loads",open:true,
 steps:["Loads on the span with resultant R; consider the moment under load P<sub>k</sub>, at x from A. Let the resultant be e beyond P<sub>k</sub>.","R<sub>A</sub> = R(L − x − e)/L. Moment under P<sub>k</sub>: M = R<sub>A</sub>x − (moment of loads left of P<sub>k</sub> about it, a constant C).","dM/dx = R(L − 2x − e)/L = 0 ⇒ x = L/2 − e/2.","So P<sub>k</sub> is e/2 on one side of mid-span and the resultant e/2 on the other."],res:"load and resultant equidistant from mid-span"},
{t:"Müller-Breslau for R_A",
 steps:["Remove support A and lift it by a unit displacement; the beam rotates about B as a rigid body.","By Betti: R<sub>A</sub> × 1 = W × (deflection of the shape at W's position)."],res:"ILD of R_A = the displaced shape: 1 at A, 0 at B"}],
sim:{name:"ild",title:"drive the lorry across",cap:"A two-axle lorry crosses a 10 m span. The red line is the influence line for moment at the chosen section; the moment there is each axle × its ordinate, added. Find the worst position."},
solved:[
{t:"Influence lines for the culvert",level:"basic",given:"A span of 10 m, C at 4 m from A. An even load of 20 kN/m that's longer than the span.",req:"The heights of the lines at C, the largest moment and the largest shear at C.",assume:"The beam lies on two supports.",eq:"height for M = a(L − a)/L<br>effect of w = w × area",
rows:[["<b>Line for R<sub>A</sub></b> at C","(10 m − 4 m)/(10 m)","0.6"],["<b>Line for the shear</b> at C, left and right of it","−(4 m)/(10 m); (6 m)/(10 m)","−0.4 and +0.6"],["<b>Line for the moment</b> at C ([[infl]])","4 × 6/10","2.4 m"],["<b>Largest moment:</b> the whole span is full","20 × ½ × 10 × 2.4","240 kN·m"],["<b>Largest shear:</b> only the 6 m from C to B are full ([[inflv]])","20 × ½ × 6 × 0.6","36 kN"]],
answer:"0.6, −0.4 and +0.6, 2.4 m. 240 kN·m and 36 kN.",meaning:"If the left part were full as well, the shear would be only 20 kN. So a half-full bridge can be the worst case.",mistakes:"People load the whole span for the shear too. The part left of C works against it."},
{t:"The worst place for the lorry",level:"main",given:"Two axles, 100 and 60 kN, 2 m apart, on a span of 10 m.",req:"The largest moment on the whole bridge, and where.",assume:"It's under the heavy axle.",eq:"x = L/2 − e/2, with e from the heavy axle to the centre of the loads<br>M = R<sub>A</sub>x",
rows:[["<b>Centre of the loads,</b> from the heavy axle","(60 kN × 2 m)/(160 kN)","0.75 m"],["<b>Place of the heavy axle</b> ([[lorry]])","5 − 0.75/2","4.625 m from A"],["<b>Reaction at A.</b> The centre is then at 5.375 m","160 × (10 − 5.375)/10","74 kN"],["<b>Moment under the heavy axle.</b> No load stands before it","74 × 4.625","342.25 kN·m"],["<b>Compare</b> with the heavy axle in the middle","160 × (10 − 5.75)/10 × 5","340 kN·m"]],
answer:"342 kN·m, 4.625 m from A.",meaning:"The middle gives nearly the same. For a quick check that's good enough.",mistakes:"People put the centre of the loads in the middle. It's the axle and the centre together that stand evenly on both sides of it."}],
apply:`<div class="apply">
<p><span class="tag mand">Code requires</span>Road bridges are designed for the standard vehicles of the code IRC:6. You put them at the worst place with the help of influence lines.</p>
<p><span class="tag rec">Good practice</span>Put up a sign with the largest load and see that people keep to it. A lorry that's too heavy may cross ten times and break the bridge at the eleventh, when it stops at the worst place.</p>
<p><span class="tag acad">Academic simplification</span>The lines are for loads that move slowly. A fast lorry jumps and presses harder. Codes add a factor for that.</p></div>`,
code:[],codeNote:`IRC:6 (loads on road bridges) is not on disk; no clause is quoted.`,
stops:`A culvert does not feel anything coming; but the influence line is exactly a record of how a point responds to a load anywhere on the span, which is the useful truth in the image.`,
practice:[
{level:"basic",q:"The influence line for the bending moment at a section of a simply supported beam is:",o:["A rectangle","A triangle with its peak at the section","A parabola","A straight line"],a:1,w:"Peak a(L − a)/L under the section."},
{level:"basic",q:"Influence lines are drawn for:",o:["Structures of any type","Statically determinate structures only","Pin-jointed trusses only","None of these"],a:0,w:"Müller-Breslau applies to indeterminate structures too (curved lines).",src:"PW DPP, Influence Line Diagram Q6 (key A)"},
{level:"pre",q:"A single load W rolls over a simply supported span L. The maximum moment at a section x from one end is:",o:["WL(L − x)/L²","Wx(L − x)/L","Wx²(L − x)/L²","WL(L − x)/L"],a:1,w:"With W at the section.",src:"PW DPP, Influence Line Diagram Q9"},
{level:"pre",q:"For the maximum shear at the centre of a simply supported span under a live UDL longer than the span, load:",o:["The entire span","Half the span (from the centre to one support)","The middle half","A quarter span"],a:1,w:"Load only the part where the shear ILD has one sign.",src:"PW DPP, Influence Line Diagram Q5"},
{level:"pre",q:"Two loads 100 kN and 60 kN, 2 m apart, cross a 10 m span. The absolute maximum moment is about:",o:["340 kN·m","342 kN·m","400 kN·m","320 kN·m"],a:1,w:"342.25 kN·m (Example 2)."},
{level:"main",ar:true,q:"Assertion (A): The influence line for a reaction of a continuous beam is curved. Reason (R): By Müller-Breslau, it is the deflected shape of the beam when that reaction is displaced by a unit amount.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"An indeterminate beam must bend to take the unit displacement."}],
remember:["An influence line shows one place of the beam for all places of the load. One load: W times the height. Even load: w times the area.", "Two supports: R_A goes from 1 to 0, the moment at C is a triangle a(L − a)/L high, the shear jumps by 1 at C.", "For the largest shear load only the part where the line is positive.", "Several loads: the worst moment is under one load, when it and the centre of all loads are equally far from the middle.", "Müller-Breslau: take the thing away, move it by 1, and the shape is the influence line."],
formulas:[["ILD moment peak","a(L − a)/L"],["Point load max M","Wa(L − a)/L"],["UDL effect","w × ILD area"],["Absolute max position","x = L/2 − e/2"]],
sources:["PW; Structural Analysis; Influence Line Diagram 01–03 (class notes); DPP 01 Q5, Q6, Q9 (discussion notes)","Numbers in qa/act6b_checks.py, including a brute-force search for the absolute maximum"]
});

NAGAR.q(6,{
t:"How did stones with no steel outlast the new concrete bridge?",short:"Arches and cables",
sub:"Three-hinged arches: thrust, normal thrust and radial shear; parabolic arch under UDL; two-hinged arches and temperature; cables under UDL and point loads; cable length and tension; suspension bridges",
builds:`<a href="#act6-q2">6.2 Three-hinged frames</a>`,leads:`2.1 Tape sag`,
walk:{photo:"a6-arch",place:"The two bridges",sk:"arch",why:["poor engineering"],sees:"A hundred-year-old stone arch bridge stands untouched. Upstream, a new concrete slab bridge has lost a span: its deck was never tied down to its piers, and when flood debris jammed against it and the river heaped up behind, the span was pushed off its bearings. Across the river, the plan is a light suspension footbridge for the school."},
talk:[
["n","Upstream of the town, two bridges: one stone, curved and old; one concrete, flat, new and broken."],
["d","The arch has no steel at all. How does it carry anything?"],
["v","It never asks its stones to bend. It carries the load as a push along its own curve, down into its abutments. Stone loves to be pushed."],
["d","And a cable is the opposite?"],
["v","A cable can only pull. Hang a load on it and it takes the shape of the load. An arch is a cable turned upside down. The footbridge for the school will hang from two cables. Let's find what they must pull."]],
feeling:`<p>A beam carries load by bending: one face pulled, the other pushed. An arch takes a smarter path: it curves so that the load flows along it as pure compression, pushing outwards on its supports. A cable does the mirror image in pure tension. The right curve for a uniform load is a parabola; for a cable under its own weight, a catenary.</p>`,
voice:{who:"The old arch speaks",text:`<p>Every stone of mine is pressed, never pulled. I need no steel. I need only my abutments to hold their ground against my push. The flood came and went under me. I am a hundred years old, and I will carry the school's children for a hundred more.</p>`},
theory:`<p>This part is for looking things up. The lesson above shows where each formula comes from, and the derivations follow below.</p>
<h4>Arch with three hinges</h4>
<p>The upright reactions are those of a plain beam. The push H follows from M = 0 at the top hinge. At any place M = M₀ − Hy, where M₀ is the moment of a plain beam and y the height of the arch there.</p>
<div class="eq">y = 4hx(L − x)/L²<br>H = wL²/(8h)</div>
<p>The first line is a parabola with the span L and the rise h. The second is its push under an even load on the whole span. Then M is zero everywhere.</p>
<p>Where the arch slopes at θ, the push along it is N = H cos θ + V sin θ and the shear across it S = V cos θ − H sin θ ([[slope68]]). V is the shear that a plain beam would have there.</p>
<p>A half circle with three hinges and a load W on its top has H = W/2, whatever its radius.</p>
<h4>Arch with two hinges</h4>
<p>One equation is missing, and H is the unknown. When it gets warm, the arch wants to get longer and pushes harder. With three hinges the top just rises.</p>
<h4>Cables</h4>
<div class="eq">H = wL²/(8d)<br>V = wL/2<br>T<sub>max</sub> = √(H² + V²)<br>length = L[1 + 8d²/(3L²)]</div>
<p>w is the load on each level metre and d the sag. The pull is smallest at the lowest point, where it's H, and largest at the towers ([[cable]]). The length is an approximation that's good for small sags. If the cable runs over a pulley at the tower, it has the same pull on both sides.</p>
<p class="trap"><b>Where people slip in the exam.</b> In a parabola under an even load the moment is zero everywhere, not only at the hinges. Half the sag means twice the pull H. And H isn't the largest pull. For that you need V too.</p>`,
deriv:[
{t:"Parabolic arch carries a UDL without bending",open:true,
 steps:["M<sub>0</sub>(x) = wx(L − x)/2 for a simple beam.","Arch: y = 4hx(L − x)/L² and H = wL²/8h (from M = 0 at the crown).","Hy = (wL²/8h)(4hx(L − x)/L²) = wx(L − x)/2 = M<sub>0</sub>.","M = M<sub>0</sub> − Hy = 0 for every x."],res:"M ≡ 0: pure compression"},
{t:"Cable under a UDL",
 steps:["Take moments about the lowest point of the left half: H d = V(L/2) − w(L/2)(L/4) with V = wL/2.","Hd = wL²/4 − wL²/8 = wL²/8."],res:"H = wL²/8d"}],
solved:[
{t:"A load on an arch with three hinges",level:"pre",given:"A parabola, 8 m wide and 4 m high. 10 kN at 2 m from the left foot, where the arch is 3 m high.",req:"The moment under the load.",assume:"Hinges at both feet and at the top.",eq:"M = V<sub>A</sub>x − Hy",
rows:[["<b>Upright reactions</b>","(10 kN × 6 m)/(8 m); (10 kN × 2 m)/(8 m)","7.5 kN and 2.5 kN"],["<b>Push H.</b> Turn the empty right half about the top hinge","(2.5 kN × 4 m)/(4 m)","2.5 kN"],["<b>Moment</b> under the load","7.5 kN × 2 m − 2.5 kN × 3 m","7.5 kN·m"]],
answer:"7.5 kN·m.",meaning:"A plain beam would have 15. The push takes away half.",mistakes:"People use the full 4 m for y. At the load the arch is only 3 m high."},
{t:"Where does the load stand?",level:"pre",given:"A parabola with three hinges, 20 m wide and 5 m high, with one load P at x from the left. At the left foot the upright reaction is twice the push.",req:"x.",assume:"The load is on the left half.",eq:"V<sub>A</sub>/H = 2",
rows:[["<b>Left reaction</b>","P(20 − x)/20","V<sub>A</sub>"],["<b>Push.</b> Turn the empty right half about the top: V<sub>B</sub> = Px/20","(Px/20) × 10/5","H = Px/10"],["<b>Set the ratio</b> to 2 and drop P","(20 − x)/(2x) = 2","x = 4 m"]],
answer:"4 m from the left.",meaning:"The empty half has only two forces, one at its foot and one at the top hinge. So its reaction points exactly through the top, as in [[half68]].",mistakes:"People turn the loaded half to find H. That works too, but then the load itself must be in the sum."},
{t:"The cables of the school bridge",level:"main",given:"60 m between the towers, sag 6 m. Deck, people and cables weigh 8 kN on each metre. Two cables share it.",req:"H, the largest pull and the length of a cable.",assume:"Both towers are equally high.",eq:"H = wL²/(8d)<br>T<sub>max</sub> = √(H² + V²)<br>length = L[1 + 8d²/(3L²)]",
rows:[["<b>Pull at the lowest point</b>","(8 kN/m × (60 m)²)/(8 × 6 m)","600 kN"],["<b>Upright force</b> at each tower","(8 kN/m × 60 m)/2","240 kN"],["<b>Largest pull,</b> at the towers","√((600 kN)² + (240 kN)²)","646 kN"],["<b>For one cable</b>","(646 kN)/2","323 kN"],["<b>Length</b>","60 m × [1 + (8 × (6 m)²)/(3 × (60 m)²)]","61.6 m"]],
answer:"600 kN at the lowest point, 646 kN at the towers, 323 for each cable. 61.6 m long.",meaning:"A sag of a tenth of the span is a good choice. With less, the pull grows quickly.",mistakes:"People take H for the largest pull. At the towers the cable also carries the weight."},
{t:"The smallest sag",level:"pre",given:"75 m between two equally high towers, 12.5 kN on each metre. The cable may be pulled with 1000 kN.",req:"The smallest sag.",assume:"The largest pull is at the towers.",eq:"T<sub>max</sub>² = H² + V²",
rows:[["<b>Upright force</b>","(12.5 kN/m × 75 m)/2","468.75 kN"],["<b>What's left for H</b>","√((1000 kN)² − (468.75 kN)²)","883.3 kN"],["<b>Sag</b>","(12.5 kN/m × (75 m)²)/(8 × 883.3 kN)","9.95 m"]],
answer:"About 10 m.",meaning:"If it sags less, H gets larger and the cable breaks.",mistakes:"People put 1000 kN in for H and get 8.8 m. Then the pull at the towers would be 1104 kN."}],
apply:`<div class="apply">
<p><span class="tag rec">Good practice</span>In a stone arch, check that the line of the push stays inside the stones (chapter 5.9). The ground at its feet must hold the push without giving way.</p>
<p><span class="tag rec">Good practice</span>A footbridge on cables must also be stiff enough against the wind and the steps of people. Otherwise it swings (chapter 6.9).</p>
<p><span class="tag illus">Illustrative</span>The loads of the footbridge are numbers for the story.</p></div>`,
code:[],codeNote:`No code clause is quoted; bridge loading standards (IRC) are not on disk.`,
stops:`Stones do not "love" compression, but the statement is physically exact: masonry has large compressive and almost no tensile strength, so a shape that keeps it in compression lets it last for centuries.`,
practice:[
{level:"basic",q:"A three-hinged parabolic arch carrying a UDL over its whole span has a bending moment at L/4 of:",o:["wL²/8","wL²/16","wL²/8h","Zero"],a:3,w:"M = 0 everywhere for this case.",src:"PW DPP, Arches and Cables Q5"},
{level:"basic",q:"Suspension bridges are suitable for:",o:["Movable spans","Long spans","Short spans only","Navigable channels only"],a:1,w:"Cables in pure tension make very long spans economical.",src:"PW DPP, Arches and Cables Q7"},
{level:"pre",q:"Three semicircular three-hinged arches of radii 5, 7.5 and 10 m each carry W at the crown. The ratio of their thrusts is:",o:["1 : 2 : 3","1 : 1.5 : 3","1 : 1 : 1","1 : 1.5 : 2"],a:2,w:"H = WL/4h = W(2R)/(4R) = W/2 for any R.",src:"PW DPP, Arches and Cables Q2"},
{level:"pre",q:"A symmetrical circular three-hinged arch of span 25 m and rise 5 m carries a point load between the left hinge and the crown. The tangent of the inclination of the right reaction to the horizontal is:",o:["2.5","1.0","0.4","Cannot be found"],a:2,w:"The empty half has no load of its own, so its reaction passes through the hinge at the top. From the right foot, that's 12.5 m sideways and 5 m up: tan = (5 m)/(12.5 m) = 0.4.",src:"PW DPP, Arches and Cables Q4"},
{level:"pre",q:"A cable spans 75 m between supports at different levels and carries 5 kN per horizontal metre; its sag at mid-span, measured from the chord, is 7.5 m. The horizontal tension is:",o:["385.1 kN","468.75 kN","145.2 kN","528.6 kN"],a:1,w:"H = wL²/(8d) = (5 kN/m × (75 m)²)/(8 × 7.5 m) = 468.75 kN.",src:"PW DPP, Arches and Cables Q9"},
{level:"pre",q:"In a cable under a uniform load, the tension is least:",o:["At the higher support","At the lower support","At the lowest point of the cable","At mid-span always"],a:2,w:"There the cable is horizontal and T = H."},
{level:"main",ar:true,q:"Assertion (A): A three-hinged arch is free of temperature stresses. Reason (R): It is statically determinate.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"The crown hinge rises or falls freely."}],
remember:["Three hinges: H from M = 0 at the top, then M = M₀ − Hy.", "Parabola with an even load: H = wL²/(8h), and no bending anywhere.", "N = H cos θ + V sin θ along the arch, S = V cos θ − H sin θ across it.", "Half circle with W on its top: H = W/2.", "Cable: H = wL²/(8d) at the lowest point, T_max = √(H² + V²) at the towers, length L[1 + 8d²/(3L²)]."],
formulas:[["Arch moment","M = M₀ − Hy"],["Parabolic arch thrust","H = wL²/8h"],["Cable","H = wL²/8d; T_max = √(H² + (wL/2)²)"],["Cable length","L(1 + 8d²/3L²)"]],
sources:["PW; Structural Analysis; Arches, Cables (class notes); DPP 01 'Arches and Cables' Q1–Q5, Q7, Q9, Q10 (discussion notes; each recomputed)","Numbers in qa/act6b_checks.py, including exact cable length by integration"]
});

NAGAR.q(6,{
t:"Why does the mill floor shake only when the huller runs at full speed?",short:"Forced vibration and multi-storey frames",
sub:"Harmonic forcing, steady state, DMF and phase; resonance and damping; transmissibility and isolation; support excitation; two-storey shear building: frequencies and mode shapes; response spectrum idea",
builds:`<a href="#act1-q9">1.9 Free vibration</a>`,leads:`8.11 Earthquake-resistant design, 15.4 Eigenvalues`,
walk:{place:"The rice mill",sk:"roof",why:["poor engineering"],sees:"On the rice mill's first floor the huller was bolted straight to a slab whose natural frequency is close to the machine's speed. The slab has cracked around the machine's feet, and the plaster below has fallen."},
talk:[
["n","The rice mill. Deivyanshuu starts the old huller for a moment; at full speed the whole floor hums and the window glass rattles. At half speed it is almost still."],
["d","Same machine, same floor. Why does it shake only at full speed?"],
["v","Remember the tank on the hill (1.9): every structure has its own rhythm. This floor's rhythm is about 22 beats a second. At full speed the huller pushes 20 times a second: almost the floor's own rhythm. Each push arrives just as the last swing returns."],
["d","So the floor isn't weak. It's in tune."],
["v","In tune with the wrong instrument. Change the rhythm of one of them, or put something soft between them, and the floor goes quiet."]],
feeling:`<p>Push a child on a swing in time with its swing and a small push makes a big arc; push out of time and nothing builds. A structure under a repeating force behaves the same way. The ratio of the forcing frequency to the natural frequency decides everything: far below it the structure just follows the force; near it the motion is magnified; far above it the structure barely moves at all.</p>
<p>A building of several storeys has several natural frequencies, one for each way it can sway: the whole building swaying together, then the floors swaying against each other, and so on. Earthquakes excite them all.</p>`,
voice:{who:"The mill floor speaks",text:`<p>I was built to carry the huller's weight, and I do. Nobody asked about its rhythm. When it runs at full speed it sings at almost my own note, and I cannot help answering. Give it soft feet, and I will be still.</p>`},
theory:`<p>This part is for looking things up. The lesson above explains the ideas, and the derivations follow below.</p>
<h4>A mass that's pushed again and again</h4>
<div class="eq">mẍ + cẋ + kx = F₀ sin ωt<br>r = ω/ω<sub>n</sub><br>DMF = 1/√[(1 − r²)² + (2ζr)²]</div>
<ul class="plain"><li>m is the mass, c the damping, k the stiffness, F₀ the push and ω its rhythm. ω<sub>n</sub> is the mass's own rhythm, and ζ the share of damping.</li>
<li>The largest movement is F₀/k times the DMF. If the push is slow, the DMF is 1. If r = 1, it's 1/(2ζ), which is 10 for 5 % of damping. If the push is very fast, it goes to zero.</li>
<li>The movement comes a little later than the push. The delay follows from tan φ = 2ζr/(1 − r²). At r = 1 it's a quarter of a turn.</li>
<li>You can measure the damping from the curve. Take the two rhythms f₁ and f₂ at which the movement is 0.707 of the peak. Then ζ is about (f₂ − f₁)/(2f<sub>n</sub>).</li></ul>
<h4>How much gets through?</h4>
<div class="eq">TR = √[1 + (2ζr)²]/√[(1 − r²)² + (2ζr)²]</div>
<p>Springs only help if r is more than √2 ([[iso]]). So they must be soft. Damping helps while the machine passes r = 1, but at full speed it lets more through.</p>
<h4>When the ground shakes</h4>
<p>Seen from the moving ground, the building feels the force mass times acceleration of the ground. If you draw the largest answer for buildings of every period, you get the response spectrum. The code IS 1893 uses such a curve (chapter 8.11).</p>
<h4>A building with two floors</h4>
<div class="eq">k = [k₁ + k₂, −k₂; −k₂, k₂]<br>det(k − ω²m) = 0</div>
<p>k₁ and k₂ are the stiffnesses of the two storeys, m the masses of the floors. The equation has two solutions for ω, and to each belongs one shape, as in [[modes]]. Every movement is a mixture of these shapes. If you multiply the two shapes floor by floor with the masses and add, you get zero.</p>
<p class="trap"><b>Where people slip in the exam.</b> Below r = √2 the springs make it worse. With damping, the movement at r = 1 isn't endless but 1/(2ζ) times as large. And in the slow shape all floors move to the same side.</p>`,
deriv:[
{t:"Steady-state amplitude (DMF)",open:true,
 steps:["Try x = X sin(ωt − φ) in mẍ + cẋ + kx = F₀ sin ωt.","Collect sine and cosine terms: X(k − mω²) = F₀ cos φ and Xcω = F₀ sin φ.","Square and add: X² [(k − mω²)² + (cω)²] = F₀².","Divide by k²: with r = ω/ω<sub>n</sub> and c/c<sub>c</sub> = ζ, X = (F₀/k)/√[(1 − r²)² + (2ζr)²]."],res:"DMF = 1/√[(1 − r²)² + (2ζr)²]"},
{t:"Two equal storeys",
 steps:["m₁ = m₂ = m, k₁ = k₂ = k: det([2k − mω², −k; −k, k − mω²]) = 0.","(2k − mω²)(k − mω²) − k² = 0 ⇒ m²ω⁴ − 3kmω² + k² = 0.","ω² = (3 ∓ √5)k/2m ⇒ ω₁ = 0.618√(k/m), ω₂ = 1.618√(k/m).","Mode shapes from the first row: φ₂/φ₁ = (2k − mω²)/k = 1.618 (mode 1) and −0.618 (mode 2)."],res:"ω1 = 0.618√(k/m), ω2 = 1.618√(k/m)<br>modes {1, 1.618}, {1, −0.618}"}],
sim:{name:"twostorey",title:"shake the two-storey frame",cap:"A two-storey shear building with equal floors. Choose the mode and watch it sway; the readouts give both natural periods for the chosen mass and stiffness."},
solved:[
{t:"The mill floor and its springs",level:"main",given:"The huller turns 1200 times a minute. The floor's own rhythm is 22 a second, the damping 5 %.",req:"How much the movement grows, and how soft the springs must be.",assume:"The floor behaves like one mass on a spring.",eq:"r = f/f<sub>n</sub><br>DMF = 1/√[(1 − r²)² + (2ζr)²]<br>TR = √[1 + (2ζr)²] × DMF",
rows:[["<b>Rhythm of the machine</b>","1200 turns a minute, and a minute has 60 seconds","20 a second"],["<b>Ratio</b>","(20 per second)/(22 per second)","r = 0.909"],["<b>How much larger is the movement?</b>","1/√[(1 − 0.826)² + 0.091²]","5.1 times"],["<b>With springs</b> we want r = 3","(20 per second)/3","6.67 a second"],["<b>How far must they sink</b> under the machine?","(9810 mm/s²)/(2π × 6.67 per second)²","5.6 mm"],["<b>What gets through?</b> ([[iso]])","√(1 + 0.3²)/√[(1 − 3²)² + 0.3²]","0.13"]],
answer:"5.1 times. With springs that sink by 5.6 mm, only 13 % of the shaking reaches the floor.",meaning:"A stiffer floor would have a faster rhythm but also more weight. Soft springs are the sure way.",mistakes:"People make the springs stiff, because that feels safe. Then r is below √2, and the floor shakes even more."},
{t:"The two rhythms of the new school",level:"pre",given:"Two equal floors of 20 t each. Each storey has the stiffness 8000 kN/m.",req:"The two periods and the shapes.",assume:"The floors are stiff, the columns have no mass.",eq:"ω = 0.618√(k/m) and 1.618√(k/m)",
rows:[["<b>√(k/m),</b> with N and kg","√((8 000 000 N/m)/(20 000 kg))","20 a second"],["<b>Slow rhythm</b>","2π/(0.618 × 20 per second)","T₁ = 0.51 s"],["<b>Fast rhythm</b>","2π/(1.618 × 20 per second)","T₂ = 0.19 s"],["<b>Slow shape,</b> lower and upper floor ([[modes]])","1 : 1.618","the same way"],["<b>Fast shape</b>","1 : −0.618","against each other"],["<b>Check:</b> floor by floor the two shapes give zero","1 × 1 − 1.618 × 0.618","0 ✓"]],
answer:"0.51 s and 0.19 s.",meaning:"In an earthquake a low building mostly swings in its slow shape. In Act 8 you read the force at T₁.",mistakes:"People take √(k/m) = 20 as the rhythm of the building. The lower storey carries both floors, so the slow rhythm is slower than that."}],
apply:`<div class="apply">
<p><span class="tag rec">Good practice</span>Keep the rhythm of a machine at least 20 % away from the floor's own rhythm, or put it on springs.</p>
<p><span class="tag rec">Good practice</span>For earthquakes you need the periods and shapes of the building, and the curve of IS 1893 (chapter 8.11).</p>
<p><span class="tag acad">Academic simplification</span>We take the floors as stiff and the columns as weightless. In real buildings the beams bend too, and every part has some weight.</p>
<p><span class="tag illus">Illustrative</span>The numbers of the mill and the school belong to the story.</p></div>`,
code:[],codeNote:`IS 2974 (machine foundations) is not on disk; IS 1893 is quoted in Act 8.11.`,
stops:`A floor does not "answer" a song; resonance is energy accumulating because the force and the motion stay in step. And unlike the swing, a building can be shaken at many notes at once, which is why earthquake design looks at several modes.`,
practice:[
{level:"basic",q:"At resonance, the dynamic magnification factor of a system with 5 % damping is:",o:["1","5","10","Infinite"],a:2,w:"DMF = 1/(2ζ) = 1/(2 × 0.05) = 10."},
{level:"basic",q:"Vibration isolation (transmissibility less than 1) requires the frequency ratio r to exceed:",o:["0.5","1","√2","2"],a:2,w:"TR = 1 at r = √2 for any damping."},
{level:"pre",q:"Above r = √2, increasing damping:",o:["Reduces transmissibility","Increases transmissibility","Has no effect","Makes TR infinite"],a:1,w:"The damper transmits force; soft, lightly damped mounts isolate best."},
{level:"pre",q:"For a two-storey shear building with equal masses m and equal storey stiffnesses k, the fundamental frequency is:",o:["√(k/m)","0.618√(k/m)","1.618√(k/m)","2√(k/m)"],a:1,w:"Derived above."},
{level:"pre",q:"In the first mode of a regular multi-storey frame:",o:["All floors move in the same direction","Alternate floors move oppositely","The top floor is stationary","Only the ground floor moves"],a:0,w:"The fundamental mode has no nodes above the base."},
{level:"main",ar:true,q:"Assertion (A): Natural modes of a structure are orthogonal with respect to its mass matrix. Reason (R): The mass and stiffness matrices are symmetric.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"Symmetry of [M] and [K] gives φ₁ᵀ[M]φ₂ = 0 for distinct frequencies."}],
remember:["DMF = 1/√[(1 − r²)² + (2ζr)²]. At r = 1 it's 1/(2ζ).", "Springs help only if r is more than √2. So they must be soft.", "Damping from the curve: ζ = (f_2 − f_1)/(2 f_n).", "Two equal floors: ω = 0.618 and 1.618 times √(k/m). In the slow shape both floors move the same way.", "The response spectrum shows the largest answer for buildings of every period. IS 1893 uses it."],
formulas:[["DMF","1/√[(1 − r²)² + (2ζr)²]"],["Transmissibility","√[1 + (2ζr)²]/√[(1 − r²)² + (2ζr)²]"],["2-DOF eigenproblem","det([K] − ω²[M]) = 0"],["Half-power damping","ζ = (f_2 − f_1)/2 f_n"]],
relief:"The footbridge, the canopy, the verandah and the mill floor are made sound. A family of carpenters returns: there is work again, and a safe way across the canal for their children.",
blessing:"Viṣṇu, who sustains: what is built is held up.",
sources:["Standard structural dynamics (derivations above; the PW source for this topic is thin: Engineering Mechanics free-vibration notes and the Structural Analysis sessions)","Numbers in qa/act6b_checks.py"]
});
