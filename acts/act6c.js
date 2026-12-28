/* Act 6: chapters 6.6–6.9. Numbers: _build/curriculum/qa/act6b_checks.py; QA: _build/curriculum/qa/act6.md */
NAGAR.q(6,{
t:"The software says one thing and my hand calculation another. Who is right?",short:"Matrix methods and computer analysis",
sub:"Flexibility and stiffness matrices; beam and truss element stiffness; assembly and boundary conditions; how analysis software works; checking computer output by hand; CAD",
builds:`<a href="#act6-q4">6.4 Force method</a>, <a href="#act6-q5">6.5 Slope deflection</a>`,leads:`15.4 Linear algebra, 14.11 Drawing standards and CAD`,
walk:{place:"The hospital's design office",sk:"register",why:["poor engineering","corruption"],sees:"In the unfinished hospital's site office, the structural printout shows tiny beam moments. Deivyanshuu checks one beam by hand and gets five times more. The model had a support entered as fixed where the drawing shows a simple bearing, and nobody checked."},
talk:[
["n","The hospital site office. A thick printout lies on the table; Deivyanshuu's notebook lies open beside it."],
["d","Bhagavan, the computer says this beam carries 12 kN·m. My moment distribution says 60. The computer can't be wrong, can it?"],
["v","The computer solved exactly the structure it was told about. Look at what it was told. Here: this support was entered as fixed. On the drawing it is a bearing on a wall."],
["d","So it solved the wrong building perfectly."],
["v","Software is moment distribution done by matrices, a million times faster. It never makes arithmetic mistakes and never questions its input. That is your job: understand what it does, and check one beam by hand every time."]],
feeling:`<p>A matrix method is the slope-deflection idea written as a table: for every joint movement, how much force it costs (stiffness); or, for every force, how far it moves the joints (flexibility). Assemble the tables of all the members, fix the supports, solve, and every displacement and force falls out. Computers do this for frames of thousands of members, but they inherit every mistake in the model.</p>`,
voice:{who:"The printout speaks",text:`<p>I am exact to the sixth decimal. I am also exactly as wrong as the model you gave me. I cannot see the drawing; I only see your numbers. Check me.</p>`},
theory:`<h4>Flexibility and stiffness</h4>
<p><b>Flexibility</b> f<sub>ij</sub>: displacement at i due to a unit force at j (force method; unknowns are redundants). <b>Stiffness</b> k<sub>ij</sub>: force at i needed for a unit displacement at j with all other DOFs held (displacement method; unknowns are joint displacements). For the same coordinates, [k] = [f]⁻¹. Both are symmetric (Maxwell, 6.3); a stiffness matrix of a stable, supported structure is non-singular and positive definite.</p>
<h4>Element stiffness</h4>
<div class="eq">Truss bar (local): (AE/L)[1 −1; −1 1]<br>global, angle θ: (AE/L)[c² cs; cs s²] blocks</div>
<div class="eq">Beam (v₁, θ₁, v₂, θ₂): (EI/L³)[12 6L −12 6L; 6L 4L² −6L 2L²; −12 −6L 12 −6L; 6L 2L² −6L 4L²]</div>
<p>Rotations only (no sway): [4EI/L 2EI/L; 2EI/L 4EI/L]: exactly the slope-deflection coefficients.</p>
<h4>The direct stiffness method</h4>
<ol class="plain"><li>Number the DOFs; write each element's stiffness in global coordinates.</li><li>Assemble [K] by adding each element's terms at its DOFs.</li><li>Loads on members become equivalent joint loads (minus the fixed-end forces).</li><li>Apply boundary conditions (delete restrained DOFs).</li><li>Solve [K]{Δ} = {F}; then member end forces = fixed-end forces + element stiffness × displacements.</li></ol>
<p>Size: a plane frame has 3 DOFs per free joint (fewer if axial deformation is neglected); the reduced stiffness matrix is D<sub>k</sub> × D<sub>k</sub>.</p>
<h4>Checking software</h4>
<ul class="plain"><li>Check the model: supports, releases, member properties, units, load cases and combinations.</li><li>Check equilibrium: the sum of reactions equals the sum of loads for each case.</li><li>Check one member by hand (moment distribution, wL²/8 bounds), and the deflected shape for sense.</li></ul>
<h4>CAD</h4>
<p>Drafting software produces drawings to standard conventions (layers, scales, dimensioning, symbols; IS 962 for architectural and building drawings, Act 14). Analysis and drafting are separate steps; the drawing must match the model that was analysed.</p>
<p class="trap"><b>Exam traps.</b> Halving every stiffness doubles every displacement. A singular stiffness matrix means a mechanism (missing support). k<sub>22</sub> of a frame coordinate adds contributions from every member meeting there.</p>`,
deriv:[
{t:"Stiffness from flexibility: the cantilever",open:true,
 steps:["Cantilever of length L, coordinates at the tip: deflection 1 and rotation 2.","Flexibility: f₁₁ = L³/3EI, f₁₂ = f₂₁ = L²/2EI, f₂₂ = L/EI (5.10).","Determinant: L⁴/3 − L⁴/4 = L⁴/12 (× 1/EI²).","[k] = [f]⁻¹: k₁₁ = f₂₂/det = 12EI/L³, k₁₂ = −f₁₂/det = −6EI/L², k₂₂ = f₁₁/det = 4EI/L."],res:"k = EI [12/L³, −6/L²; −6/L², 4/L]",check:"units N/mm, N, N·mm."},
{t:"Truss element in global axes",
 steps:["Along its axis a bar of length L is a spring of stiffness AE/L.","An end displacement (u, v) in global axes stretches the bar by u cos θ + v sin θ.","Its axial force projects back onto x and y with the same cosines."],res:"k = (AE/L)[c² cs; cs s²] for each end, with sign changes between ends"}],
solved:[
{t:"The panchayat beam by the stiffness method",level:"main",given:"The beam of 6.5: A fixed, B and C on rollers; AB = 6 m with UDL 20 kN/m, BC = 4 m with 40 kN at its centre; EI constant.",req:"Joint rotations and member end moments, by matrices.",assume:"DOFs θ<sub>B</sub>, θ<sub>C</sub>; no sway.",eq:"[K]{θ} = −{ΣFEM}",
 rows:[["K₁₁","4EI/6 + 4EI/4","1.667EI"],["K₁₂ = K₂₁","2EI/4","0.5EI"],["K₂₂","4EI/4","1.0EI"],["Load vector","−(60 − 20), −(20)","−40, −20"],["Solve","1.667a + 0.5b = −40 and 0.5a + b = −20, with a = EIθ<sub>B</sub>, b = EIθ<sub>C</sub>: a = −30/1.4167, b = −20 − 0.5a","θ<sub>B</sub>, θ<sub>C</sub> = −21.18/EI, −9.41/EI"],["M<sub>AB</sub>","−60 + (2/6)(−21.18)","−67.06 kN·m"],["M<sub>BA</sub>","60 + (2/6)(2 × −21.18)","45.88 kN·m"],["M<sub>CB</sub>","20 + (2/4)(2 × −9.41 − 21.18)","0 ✓"]],
 answer:"Identical to moment distribution: −67.06, +45.88, −45.88 and 0 kN·m.",meaning:"The matrix method treats C's rotation as an unknown instead of releasing it by hand; the answer is the same, and a computer can do it for any size of frame.",mistakes:"Forgetting the minus sign on the fixed-end moments in the load vector."},
{t:"The king-post truss by matrices",level:"pre",given:"The two-bar truss of 6.3: members at 30° and 150° from the free apex to pinned supports, L = 3 m, A = 1000 mm², E = 200 GPa, load 100 kN down.",req:"Apex displacement.",assume:"Two DOFs at the apex.",eq:"K = Σ (AE/L)[c² cs; cs s²], c = cos θ, s = sin θ<br>K × displacement = load",rows:[["AE/L","1000 × 200 000/3000","66 667 N/mm"],["K₁₁","2 × 66 667 × cos²30°","100 000 N/mm"],["K₂₂","2 × 66 667 × sin²30°","33 333 N/mm"],["K₁₂","cs terms cancel by symmetry","0"],["v","100 000/33 333","3.0 mm down"]],answer:"3.0 mm, the same as the unit-load method.",meaning:"Two methods, one structure, one answer: that agreement is how you check your own work.",mistakes:"Using the member angle measured to the wrong axis."}],
apply:`<div class="apply">
<p><span class="tag rec">Good practice</span>Every computer analysis is checked: equilibrium of reactions, a hand check of at least one member, and a review of the model (supports, releases, properties, loads) against the drawings.</p>
<p><span class="tag acad">Academic simplification</span>Linear static analysis assumes small displacements and elastic members; second-order (P-Δ) and non-linear effects need further analysis.</p>
<p><span class="tag illus">Illustrative</span>The hospital printout is a story example of a modelling error.</p></div>`,
code:[],codeNote:`IS 962 (architectural and building drawings) is not on disk; it is named, not quoted.`,
stops:`A printout has no voice and no intent; its "exactness" is real, and so is its blindness. The right attitude to software is neither trust nor distrust, but verification.`,
practice:[
{level:"basic",q:"If every stiffness term of a linear elastic frame is halved, its deflections:",o:["Double","Halve","Are unchanged","Become indeterminate"],a:0,w:"{Δ} = [K]⁻¹{F}.",src:"PW DPP, Matrix Approach Q2 (key A)"},
{level:"pre",q:"Which are true of a stiffness matrix? 1. It is invertible. 2. It is non-singular. 3. It can be obtained from a flexibility matrix.",o:["1 and 2","2 and 3","1 and 3","1, 2 and 3"],a:3,w:"For a stable structure with the same coordinates, [k] = [f]⁻¹.",src:"PW DPP, Matrix Approach Q6 (key D)"},
{level:"pre",q:"The stiffness coefficient k₁₁ for the tip deflection of a cantilever (with tip rotation also a coordinate) is:",o:["3EI/L³","12EI/L³","6EI/L²","4EI/L"],a:1,w:"Inverse of the 2 × 2 flexibility matrix (derived above)."},
{level:"pre",q:"A singular global stiffness matrix after applying supports indicates:",o:["A redundant structure","A mechanism (unstable structure)","Large loads","Rigid joints"],a:1,w:"Some displacement costs no force: the structure can move freely."},
{level:"main",ar:true,q:"Assertion (A): The stiffness matrix of a linear elastic structure is symmetric. Reason (R): The work done by one set of forces through the displacements of a second equals the reverse (Betti).",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"Betti's theorem gives k<sub>ij</sub> = k<sub>ji</sub>."}],
remember:["Flexibility f_ij: displacement per unit force; stiffness k_ij: force per unit displacement; [k] = [f]⁻¹ (same coordinates).","Beam element: 12EI/L³, 6EI/L², 4EI/L, 2EI/L. Truss: (AE/L)[c² cs; cs s²].","Assemble, add equivalent joint loads (−FEM), apply supports, solve, recover member forces.","Check software: equilibrium, one member by hand, model vs drawing."],
formulas:[["Stiffness–flexibility","[k] = [f]⁻¹"],["Beam element","(EI/L³)[12, 6L, …; 6L, 4L², …]"],["Truss element","(AE/L)[c² cs; cs s²]"],["Equilibrium","[K]{Δ} = {F} − {Ffixed}"]],
sources:["PW; Structural Analysis; Introduction to Matrix Approach (class notes); DPP 01 Q2, Q6 with key (others depend on figures)","Numbers in qa/act6b_checks.py (stiffness solution re-derived independently and compared with 6.5)"]
});

NAGAR.q(6,{
t:"Why did one lorry break a culvert that had carried buses for years?",short:"Rolling loads and influence lines",
sub:"Influence lines for reactions, shear and moment; Müller-Breslau principle; point loads, UDLs longer and shorter than the span; series of loads; absolute maximum bending moment; trusses",
builds:`<a href="#act5-q3">5.3 SFD and BMD</a>, <a href="#act6-q3">6.3 Maxwell–Betti</a>`,leads:`13.x Bridge loading, 9.6 Gantry girders`,
walk:{place:"The village culvert",sk:"lorry",why:["corruption"],sees:"A culvert slab crushed in two wheel tracks. During the evacuation a sand lorry, three times over its permit weight, stopped with its heavy axle at exactly the worst place."},
talk:[
["n","The culvert on the village road. Two dented tracks run across its slab, and a crack runs between them."],
["d","Bhaiya, buses crossed this every day. One lorry and it broke?"],
["v","A bending moment diagram tells you what a beam feels for one position of the load. A moving load is in every position, one after another. Which position hurts most?"],
["d","I'd have to draw a new diagram for every position."],
["v","Or draw one diagram the other way round: fix the point you care about, and plot what it feels as a unit load walks across. That is an influence line. The culvert felt this lorry before it arrived, and most when its heavy axle stood over the place the influence line was tallest."]],
feeling:`<p>A bending moment diagram is a photograph: one load, one moment, everywhere. An influence line is a diary kept by one point: as a unit load travels across, how much does this point feel? Multiply the diary entry by the real load and you have the effect. For a crowd (a UDL), multiply by the area under the diary.</p>`,
voice:{who:"The culvert speaks",text:`<p>I felt every wheel from the moment it touched the far bank. I carried each one more heavily as it came to my middle. The lorry was heavier than anything I was built for, and it stopped where I felt most. I gave way there, in its tracks.</p>`},
theory:`<h4>Influence lines of a simply supported beam (span L, section C at a from A)</h4>
<div class="tbl"><table><thead><tr><th>Effect</th><th>Influence line</th></tr></thead><tbody>
<tr><td>R<sub>A</sub></td><td class="f">straight line, 1 at A to 0 at B</td></tr>
<tr><td>Shear at C</td><td class="f">−x/L left of C, (L − x)/L right of C; jump of 1 at C: −a/L to (L − a)/L</td></tr>
<tr><td>Moment at C</td><td class="f">triangle, peak a(L − a)/L under C</td></tr></tbody></table></div>
<p>Effect of a point load W at x: W × ordinate(x). Of a UDL w over a length: w × area of the ILD under it.</p>
<h4>Müller-Breslau principle</h4>
<p>The influence line for a force (reaction, shear, moment) is the deflected shape of the structure when that force's restraint is removed and a unit displacement is applied in its direction. For determinate structures the shapes are straight lines; for indeterminate structures, curves (useful for deciding which spans to load).</p>
<h4>Moving loads</h4>
<ul class="plain"><li><b>Single point load W</b>: maximum moment at C when W is at C: Wa(L − a)/L.</li>
<li><b>UDL longer than the span</b>: max moment at C with the whole span loaded (w × area = wa(L − a)/2); max positive shear at C with only the longer segment beyond C loaded.</li>
<li><b>UDL shorter than the span</b> (length d): max moment at C when C divides the load in the same ratio as it divides the span.</li>
<li><b>Series of point loads</b>: max moment at C when moving the train either way past C would reduce it: the average load on the left of C equals the average load on the whole span (the ratio test).</li>
<li><b>Absolute maximum moment</b>: occurs under one of the loads (usually the heaviest near the resultant) when that load and the resultant of all loads on the span are equidistant from mid-span.</li></ul>
<p class="trap"><b>Exam traps.</b> The absolute maximum is not at mid-span. The ILD for shear jumps by 1 at the section. Influence lines can be drawn for any structure (PW DPP Q6), not only determinate ones.</p>`,
deriv:[
{t:"Absolute maximum moment for a train of loads",open:true,
 steps:["Loads on the span with resultant R; consider the moment under load P<sub>k</sub>, at x from A. Let the resultant be e beyond P<sub>k</sub>.","R<sub>A</sub> = R(L − x − e)/L. Moment under P<sub>k</sub>: M = R<sub>A</sub>x − (moment of loads left of P<sub>k</sub> about it, a constant C).","dM/dx = R(L − 2x − e)/L = 0 ⇒ x = L/2 − e/2.","So P<sub>k</sub> is e/2 on one side of mid-span and the resultant e/2 on the other."],res:"load and resultant equidistant from mid-span"},
{t:"Müller-Breslau for R_A",
 steps:["Remove support A and lift it by a unit displacement; the beam rotates about B as a rigid body.","By Betti: R<sub>A</sub> × 1 = W × (deflection of the shape at W's position)."],res:"ILD of R_A = the displaced shape: 1 at A, 0 at B"}],
sim:{name:"ild",title:"drive the lorry across",cap:"A two-axle lorry crosses a 10 m span. The red line is the influence line for moment at the chosen section; the moment there is each axle × its ordinate, added. Find the worst position."},
solved:[
{t:"Influence lines for the culvert",level:"basic",given:"Simply supported span 10 m; section C at 4 m from A.",req:"ILD ordinates for R<sub>A</sub> at C, shear at C and moment at C; maximum moment at C under a UDL of 20 kN/m longer than the span; maximum positive shear at C under that UDL.",assume:"Linear influence lines (determinate beam).",eq:"peak of the line for M<sub>C</sub> = a(L − a)/L<br>effect of a spread load = w × area under the line",rows:[["R<sub>A</sub> at C","(10 − 4)/10","0.6"],["Shear at C","−0.4 to +0.6","jump 1"],["Moment at C","4 × 6/10","2.4 m"],["Max M<sub>C</sub>, whole span loaded","20 × ½ × 10 × 2.4","240 kN·m"],["Max +V<sub>C</sub>, load CB only","20 × ½ × 6 × 0.6","36 kN"]],answer:"0.6, −0.4/+0.6, 2.4 m; 240 kN·m; 36 kN.",meaning:"The maximum shear at C comes from loading only part of the span: loading the rest would reduce it.",mistakes:"Loading the whole span for maximum shear."},
{t:"Absolute maximum moment under the lorry",level:"main",given:"Two axles: 100 kN (front) and 60 kN, 2 m apart; span 10 m.",req:"Absolute maximum moment and where.",assume:"Maximum occurs under the 100 kN axle.",eq:"centre of the loads: x̄ = Σ(W x)/ΣW<br>the axle and this centre stand at equal distances from the middle<br>M = R<sub>A</sub> × distance − loads before it",rows:[["Resultant","160 kN at 60 × 2/160 behind the 100 kN axle","0.75 m"],["100 kN axle position","5 − 0.75/2","4.625 m from A"],["R<sub>A</sub>","160 × (10 − 5.375)/10","74 kN"],["M under the 100 kN axle","74 × 4.625","342.25 kN·m"],["Check: 100 kN at mid-span","R<sub>A</sub> = 160 × (10 − 5.75)/10 = 68 kN; 68 × 5","340 kN·m"],["Brute-force search over all positions","both axles moved in small steps, largest value kept","342.25 kN·m ✓"]],answer:"342.25 kN·m, under the heavy axle 4.625 m from A (0.375 m from mid-span).",meaning:"Only 0.7 % above the mid-span value here, but the location matters for detailing; with more axles the difference grows. The overloaded lorry multiplied every one of these numbers by three.",mistakes:"Putting the resultant at mid-span instead of halving the offset."}],
apply:`<div class="apply">
<p><span class="tag mand">Code requires</span>Road bridges and culverts are designed for the standard vehicles of IRC:6 placed in their most severe positions, using influence lines; the standard itself is not on disk and is quoted in Act 13 if obtained.</p>
<p><span class="tag rec">Good practice</span>Load limits are posted and enforced; an overweight vehicle on a structure designed for standard loading can exceed its capacity at the worst position.</p>
<p><span class="tag acad">Academic simplification</span>Static influence lines ignore impact (dynamic) effects, which codes add as an impact factor.</p></div>`,
code:[],codeNote:`IRC:6 (loads on road bridges) is not on disk; no clause is quoted.`,
stops:`A culvert does not feel anything coming; but the influence line is exactly a record of how a point responds to a load anywhere on the span, which is the useful truth in the image.`,
practice:[
{level:"basic",q:"The influence line for the bending moment at a section of a simply supported beam is:",o:["A rectangle","A triangle with its peak at the section","A parabola","A straight line"],a:1,w:"Peak a(L − a)/L under the section."},
{level:"basic",q:"Influence lines are drawn for:",o:["Structures of any type","Statically determinate structures only","Pin-jointed trusses only","None of these"],a:0,w:"Müller-Breslau applies to indeterminate structures too (curved lines).",src:"PW DPP, Influence Line Diagram Q6 (key A)"},
{level:"pre",q:"A single load W rolls over a simply supported span L. The maximum moment at a section x from one end is:",o:["WL(L − x)/L²","Wx(L − x)/L","Wx²(L − x)/L²","WL(L − x)/L"],a:1,w:"With W at the section.",src:"PW DPP, Influence Line Diagram Q9"},
{level:"pre",q:"For the maximum shear at the centre of a simply supported span under a live UDL longer than the span, load:",o:["The entire span","Half the span (from the centre to one support)","The middle half","A quarter span"],a:1,w:"Load only the part where the shear ILD has one sign.",src:"PW DPP, Influence Line Diagram Q5"},
{level:"pre",q:"Two loads 100 kN and 60 kN, 2 m apart, cross a 10 m span. The absolute maximum moment is about:",o:["340 kN·m","342 kN·m","400 kN·m","320 kN·m"],a:1,w:"342.25 kN·m (Example 2)."},
{level:"main",ar:true,q:"Assertion (A): The influence line for a reaction of a continuous beam is curved. Reason (R): By Müller-Breslau, it is the deflected shape of the beam when that reaction is displaced by a unit amount.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"An indeterminate beam must bend to take the unit displacement."}],
remember:["ILD: effect at a fixed point vs load position. Point load: W × ordinate; UDL: w × area.","SS beam: R_A line 1 → 0; M_C triangle peak a(L − a)/L; V_C jumps by 1 at C.","Max +V_C: load only the segment where the ILD is positive.","Train of loads: absolute max under a load when it and the resultant are equidistant from mid-span.","Müller-Breslau: ILD = deflected shape for a unit release."],
formulas:[["ILD moment peak","a(L − a)/L"],["Point load max M","Wa(L − a)/L"],["UDL effect","w × ILD area"],["Absolute max position","x = L/2 − e/2"]],
sources:["PW; Structural Analysis; Influence Line Diagram 01–03 (class notes); DPP 01 Q5, Q6, Q9 (discussion notes)","Numbers in qa/act6b_checks.py, including a brute-force search for the absolute maximum"]
});

NAGAR.q(6,{
t:"How did stones with no steel outlast the new concrete bridge?",short:"Arches and cables",
sub:"Three-hinged arches: thrust, normal thrust and radial shear; parabolic arch under UDL; two-hinged arches and temperature; cables under UDL and point loads; cable length and tension; suspension bridges",
builds:`<a href="#act6-q2">6.2 Three-hinged frames</a>`,leads:`13.x Bridges, 2.1 Tape sag`,
walk:{photo:"a6-arch",place:"The two bridges",sk:"arch",why:["poor engineering"],sees:"A hundred-year-old stone arch bridge stands untouched. Upstream, a new concrete slab bridge has lost a span: its deck was never tied down to its piers, and when flood debris jammed against it and the river heaped up behind, the span was pushed off its bearings. Across the river, the plan is a light suspension footbridge for the school."},
talk:[
["n","Upstream of the town, two bridges: one stone, curved and old; one concrete, flat, new and broken."],
["d","The arch has no steel at all. How does it carry anything?"],
["v","It never asks its stones to bend. It carries the load as a push along its own curve, down into its abutments. Stone loves to be pushed."],
["d","And a cable is the opposite?"],
["v","A cable can only pull. Hang a load on it and it takes the shape of the load. An arch is a cable turned upside down. The footbridge for the school will hang from two cables. Let's find what they must pull."]],
feeling:`<p>A beam carries load by bending: one face pulled, the other pushed. An arch takes a smarter path: it curves so that the load flows along it as pure compression, pushing outwards on its supports. A cable does the mirror image in pure tension. The right curve for a uniform load is a parabola; for a cable under its own weight, a catenary.</p>`,
voice:{who:"The old arch speaks",text:`<p>Every stone of mine is pressed, never pulled. I need no steel. I need only my abutments to hold their ground against my push. The flood came and went under me. I am a hundred years old, and I will carry the school's children for a hundred more.</p>`},
theory:`<h4>Three-hinged arch</h4>
<p>Determinate (6.2). Vertical reactions as for a simple beam; thrust H from M = 0 at the crown. Moment at any section: M = M<sub>0</sub> − Hy, with M<sub>0</sub> the simple-beam moment and y the arch ordinate.</p>
<div class="eq">Parabolic arch y = 4hx(L − x)/L²<br>under a full-span UDL: H = wL²/8h and M = 0 everywhere</div>
<p>At a section where the arch is inclined at θ: <b>normal thrust</b> N = H cos θ + V sin θ, <b>radial shear</b> Q = V cos θ − H sin θ (V = net vertical shear of the simple beam there).</p>
<p>A semicircular three-hinged arch with a point load W at the crown has H = W/2 whatever its radius.</p>
<h4>Two-hinged arch</h4>
<p>Indeterminate to one degree (H is the redundant). A temperature rise makes it try to lengthen; the abutments resist, changing H and inducing moments. A three-hinged arch takes temperature change without stress.</p>
<h4>Cables</h4>
<div class="eq">UDL w per horizontal metre, span L, sag d: H = wL²/8d<br>V = wL/2<br>T<sub>max</sub> = √(H² + V²)<br>length ≈ L(1 + 8d²/3L²)</div>
<p>Tension is least at the lowest point (= H) and greatest at the supports. For supports at different levels, measure the sag from the chord. Saddle and pulley supports change how the backstay shares the tension (a frictionless pulley keeps the same tension on both sides).</p>
<p class="trap"><b>Exam traps.</b> In a parabolic three-hinged arch under a full UDL the moment is zero everywhere, not just at the crown. Cable tension is minimum at the lowest point, where the cable is horizontal. Halving the sag doubles H.</p>`,
deriv:[
{t:"Parabolic arch carries a UDL without bending",open:true,
 steps:["M<sub>0</sub>(x) = wx(L − x)/2 for a simple beam.","Arch: y = 4hx(L − x)/L² and H = wL²/8h (from M = 0 at the crown).","Hy = (wL²/8h)(4hx(L − x)/L²) = wx(L − x)/2 = M<sub>0</sub>.","M = M<sub>0</sub> − Hy = 0 for every x."],res:"M ≡ 0: pure compression"},
{t:"Cable under a UDL",
 steps:["Take moments about the lowest point of the left half: H d = V(L/2) − w(L/2)(L/4) with V = wL/2.","Hd = wL²/4 − wL²/8 = wL²/8."],res:"H = wL²/8d"}],
solved:[
{t:"Bending in a three-hinged arch (PW practice sheet)",level:"pre",given:"Symmetric parabolic three-hinged arch, span 8 m, rise 4 m; 10 kN at P (2 m, 3 m) from the left hinge.",req:"Bending moment at P.",assume:"Hinges at springings and crown.",eq:"M<sub>P</sub> = V<sub>A</sub>x − Hy",rows:[["V<sub>A</sub>, V<sub>B</sub>","10 × 6/8, 10 × 2/8","7.5, 2.5 kN"],["H (right half about the crown)","2.5 × 4/4","2.5 kN"],["M<sub>P</sub>","7.5 × 2 − 2.5 × 3","7.5 kN·m"]],answer:"7.5 kN·m.",meaning:"A point load does bend an arch; only the load matching its shape (a UDL on a parabola) does not.",mistakes:"Using the full rise instead of P's ordinate."},
{t:"Where must the load be? (PW practice sheet)",level:"pre",given:"Symmetric three-hinged parabolic arch, span 20 m, rise 5 m; point load at x from the left; the left reaction rises at 2 vertical to 1 horizontal.",req:"x.",assume:"Right half unloaded.",eq:"V<sub>A</sub>/H = 2",rows:[["V<sub>A</sub>","P(20 − x)/20","—"],["H (right half)","V<sub>B</sub> × 10/5 = 2Px/20","Px/10"],["V<sub>A</sub>/H = 2","(20 − x)/(2x) = 2","x = 4 m"]],answer:"4 m.",meaning:"The unloaded half's reaction always passes through the crown hinge, which fixes H.",mistakes:"Using the left half for H when it carries the load."},
{t:"The school footbridge cables",level:"main",given:"Suspension footbridge, span 60 m, sag 6 m; total load (deck, people, cables) 8 kN per horizontal metre carried by the two cables together.",req:"H, maximum tension and the cable length.",assume:"Parabolic cable, supports level.",eq:"H = wL²/8d<br>T<sub>max</sub> = √(H² + V²)<br>length ≈ L(1 + 8d²/3L²)",rows:[["H","8 × 3600/48","600 kN"],["V","8 × 60/2","240 kN"],["T<sub>max</sub>","√(600² + 240²)","646 kN"],["Length (approx.)","60(1 + 8 × 36/(3 × 3600))","61.6 m"],["Length (exact integration)","a = H/w = 75 m: 30√(1 + 0.4²) + 75 ln(0.4 + √(1 + 0.4²)) = 32.31 + 29.25","61.56 m"]],answer:"H = 600 kN, T<sub>max</sub> = 646 kN (323 kN per cable), length about 61.6 m.",meaning:"Deeper sag means less tension but taller towers: designers usually choose sag ≈ L/10.",mistakes:"Taking T<sub>max</sub> = H."},
{t:"Minimum dip for a limited tension (PW practice sheet)",level:"pre",given:"Cable span 75 m (supports level), UDL 12.5 kN per horizontal metre, maximum tension 1000 kN.",req:"Minimum central dip.",assume:"Parabolic.",eq:"T<sub>max</sub>² = H² + V²",rows:[["V","12.5 × 75/2","468.75 kN"],["H","√(1000² − 468.75²)","883.3 kN"],["d","12.5 × 75²/(8 × 883.3)","9.95 m"]],answer:"About 10 m.",meaning:"A cable that sags less must pull harder: tension limits the flattest shape.",mistakes:"Using T<sub>max</sub> for H."}],
apply:`<div class="apply">
<p><span class="tag rec">Good practice</span>Masonry arches are assessed by checking that the line of thrust stays within the arch ring (the kern idea of 5.9); abutments must resist the thrust without sliding.</p>
<p><span class="tag rec">Good practice</span>Suspension footbridges need stiffening against wind and pedestrian-induced vibration (6.9), not just strength.</p>
<p><span class="tag illus">Illustrative</span>The footbridge loads are story values.</p></div>`,
code:[],codeNote:`No code clause is quoted; bridge loading standards (IRC) are not on disk.`,
stops:`Stones do not "love" compression, but the statement is physically exact: masonry has large compressive and almost no tensile strength, so a shape that keeps it in compression lets it last for centuries.`,
practice:[
{level:"basic",q:"A three-hinged parabolic arch carrying a UDL over its whole span has a bending moment at L/4 of:",o:["wL²/8","wL²/16","wL²/8h","Zero"],a:3,w:"M = 0 everywhere for this case.",src:"PW DPP, Arches and Cables Q5"},
{level:"basic",q:"Suspension bridges are suitable for:",o:["Movable spans","Long spans","Short spans only","Navigable channels only"],a:1,w:"Cables in pure tension make very long spans economical.",src:"PW DPP, Arches and Cables Q7"},
{level:"pre",q:"Three semicircular three-hinged arches of radii 5, 7.5 and 10 m each carry W at the crown. The ratio of their thrusts is:",o:["1 : 2 : 3","1 : 1.5 : 3","1 : 1 : 1","1 : 1.5 : 2"],a:2,w:"H = WL/4h = W(2R)/(4R) = W/2 for any R.",src:"PW DPP, Arches and Cables Q2"},
{level:"pre",q:"A symmetrical circular three-hinged arch of span 25 m and rise 5 m carries a point load between the left hinge and the crown. The tangent of the inclination of the right reaction to the horizontal is:",o:["2.5","1.0","0.4","Cannot be found"],a:2,w:"The unloaded half's reaction passes through the crown: 5/12.5.",src:"PW DPP, Arches and Cables Q4"},
{level:"pre",q:"A cable spans 75 m between supports at different levels and carries 5 kN per horizontal metre; its sag at mid-span, measured from the chord, is 7.5 m. The horizontal tension is:",o:["385.1 kN","468.75 kN","145.2 kN","528.6 kN"],a:1,w:"wL²/8d = 5 × 5625/60.",src:"PW DPP, Arches and Cables Q9"},
{level:"pre",q:"In a cable under a uniform load, the tension is least:",o:["At the higher support","At the lower support","At the lowest point of the cable","At mid-span always"],a:2,w:"There the cable is horizontal and T = H."},
{level:"main",ar:true,q:"Assertion (A): A three-hinged arch is free of temperature stresses. Reason (R): It is statically determinate.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"The crown hinge rises or falls freely."}],
remember:["Three-hinged arch: V as a simple beam; H from M = 0 at the crown; M = M₀ − Hy.","Parabolic arch + full UDL: H = wL²/8h, M = 0 everywhere.","N = H cos θ + V sin θ; Q = V cos θ − H sin θ.","Semicircular arch, crown load W: H = W/2.","Cable: H = wL²/8d, T_max = √(H² + V²), length ≈ L(1 + 8d²/3L²); T_min = H at the lowest point."],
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
theory:`<h4>Harmonic forcing of a single-degree system</h4>
<div class="eq">mẍ + cẋ + kx = F₀ sin ωt<br>steady state x = (F₀/k) × DMF<br>DMF = 1/√[(1 − r²)² + (2ζr)²], r = ω/ω<sub>n</sub></div>
<ul class="plain"><li>r ≪ 1: DMF ≈ 1 (static). r = 1: DMF = 1/2ζ (resonance; 10 for 5 % damping). r ≫ 1: DMF → 0.</li>
<li>Phase lag tan φ = 2ζr/(1 − r²): 90° at resonance.</li>
<li>Half-power bandwidth: ζ ≈ (f₂ − f₁)/(2f<sub>n</sub>).</li>
<li>The transient (free) part decays; the steady state remains.</li></ul>
<h4>Transmissibility and isolation</h4>
<div class="eq">TR = √[1 + (2ζr)²]/√[(1 − r²)² + (2ζr)²]</div>
<p>TR &lt; 1 only for r &gt; √2: isolators must make the system's natural frequency well below the forcing frequency (soft mounts). Damping helps near resonance but hurts isolation at high r.</p>
<h4>Support excitation (earthquakes)</h4>
<p>Ground acceleration ü<sub>g</sub> acts as an effective force −mü<sub>g</sub>. The peak response of SDOF systems of different periods to a given ground motion, plotted against period, is a <b>response spectrum</b>: the basis of the IS 1893 design spectrum (Act 8.11).</p>
<h4>Two-storey shear building</h4>
<p>Rigid floors, masses m₁, m₂, storey stiffnesses k₁, k₂. Free vibration: ([K] − ω²[M]){φ} = 0 with [K] = [k₁ + k₂, −k₂; −k₂, k₂]. Solving det = 0 gives two natural frequencies and two mode shapes (an eigenvalue problem). Modes are orthogonal with respect to [M] and [K]; any motion is a sum of modes (modal superposition).</p>
<p class="trap"><b>Exam traps.</b> Isolation needs r &gt; √2, and more damping then increases transmissibility. At resonance DMF = 1/2ζ, not infinity (with damping). The first mode has all floors moving in the same direction.</p>`,
deriv:[
{t:"Steady-state amplitude (DMF)",open:true,
 steps:["Try x = X sin(ωt − φ) in mẍ + cẋ + kx = F₀ sin ωt.","Collect sine and cosine terms: X(k − mω²) = F₀ cos φ and Xcω = F₀ sin φ.","Square and add: X² [(k − mω²)² + (cω)²] = F₀².","Divide by k²: with r = ω/ω<sub>n</sub> and c/c<sub>c</sub> = ζ, X = (F₀/k)/√[(1 − r²)² + (2ζr)²]."],res:"DMF = 1/√[(1 − r²)² + (2ζr)²]"},
{t:"Two equal storeys",
 steps:["m₁ = m₂ = m, k₁ = k₂ = k: det([2k − mω², −k; −k, k − mω²]) = 0.","(2k − mω²)(k − mω²) − k² = 0 ⇒ m²ω⁴ − 3kmω² + k² = 0.","ω² = (3 ∓ √5)k/2m ⇒ ω₁ = 0.618√(k/m), ω₂ = 1.618√(k/m).","Mode shapes from the first row: φ₂/φ₁ = (2k − mω²)/k = 1.618 (mode 1) and −0.618 (mode 2)."],res:"ω1 = 0.618√(k/m), ω2 = 1.618√(k/m)<br>modes {1, 1.618}, {1, −0.618}"}],
sim:{name:"twostorey",title:"shake the two-storey frame",cap:"A two-storey shear building with equal floors. Choose the mode and watch it sway; the readouts give both natural periods for the chosen mass and stiffness."},
solved:[
{t:"The mill floor and its isolators",level:"main",given:"Huller at 1200 rpm; floor natural frequency 22 Hz; damping 5 %.",req:"DMF at full speed; a mount stiffness for isolation.",assume:"SDOF floor; harmonic forcing at the shaft speed.",eq:"r = f/f<sub>n</sub><br>DMF = 1/√[(1 − r²)² + (2ζr)²]<br>TR = √[1 + (2ζr)²] × DMF, below 1 only if r > √2<br>k = m (2π f<sub>n</sub>)²",rows:[["Forcing frequency","1200/60","20 Hz"],["r","20/22","0.909"],["DMF","1/√[(1 − 0.826)² + (0.091)²]","5.1"],["Target for isolation","r = 3 ⇒ f<sub>n</sub> = 20/3","6.67 Hz"],["Static deflection of mounts","g/(2πf<sub>n</sub>)² = 9810/(2π × 6.67)²","5.6 mm"],["TR at r = 3, ζ = 0.05","√(1 + 0.3²)/√((1 − 9)² + 0.3²) = 1.044/8.006","0.13"]],answer:"At full speed the floor's motion is magnified about 5 times. Spring mounts that sag 5.6 mm under the huller's weight cut the transmitted force to about 13 %.",meaning:"The cure is not a stronger slab but a different rhythm: soft mounts put the machine far above its own natural frequency.",mistakes:"Stiffening the mounts, which moves towards resonance."},
{t:"The new school's two-storey frame",level:"pre",given:"Two equal floors, m = 20 t each; storey stiffness k = 8000 kN/m each.",req:"Natural frequencies, periods and mode shapes.",assume:"Shear building (rigid floors, massless columns).",eq:"ω = 0.618√(k/m), 1.618√(k/m)",rows:[["√(k/m)","√(8 × 10⁶/20 000)","20 rad/s"],["ω₁, T₁","0.618 × 20 = 12.36 rad/s; 2π/12.36","0.508 s"],["ω₂, T₂","1.618 × 20 = 32.36 rad/s; 2π/32.36","0.194 s"],["Mode 1","{1, 1.618}","both floors same way"],["Mode 2","{1, −0.618}","floors opposite"],["Orthogonality (equal masses)","1 × 1 + 1.618 × (−0.618)","0 ✓"]],answer:"T₁ = 0.51 s, T₂ = 0.19 s; modes {1, 1.618} and {1, −0.618}.",meaning:"Most of an earthquake's effect on a low building comes from the first mode; IS 1893's design spectrum is read at T₁ (Act 8.11).",mistakes:"Using one storey's stiffness for the whole building."}],
apply:`<div class="apply">
<p><span class="tag rec">Good practice</span>Machine foundations are designed to keep the operating frequency well away from the foundation's natural frequencies (commonly by more than about 20 %), or isolated on springs.</p>
<p><span class="tag rec">Good practice</span>Earthquake design uses the natural period and mode shapes of the building with the design spectrum (IS 1893, Act 8.11; the code on disk is the 1984 edition, so the 2016 provisions are quoted there only from verified text).</p>
<p><span class="tag acad">Academic simplification</span>The shear-building model assumes rigid floors and massless columns; real frames have flexible beams and distributed mass.</p>
<p><span class="tag illus">Illustrative</span>The mill and school numbers are story values.</p></div>`,
code:[],codeNote:`IS 2974 (machine foundations) is not on disk; IS 1893 is quoted in Act 8.11.`,
stops:`A floor does not "answer" a song; resonance is energy accumulating because the force and the motion stay in step. And unlike the swing, a building can be shaken at many notes at once, which is why earthquake design looks at several modes.`,
practice:[
{level:"basic",q:"At resonance, the dynamic magnification factor of a system with 5 % damping is:",o:["1","5","10","Infinite"],a:2,w:"1/(2ζ) = 10."},
{level:"basic",q:"Vibration isolation (transmissibility less than 1) requires the frequency ratio r to exceed:",o:["0.5","1","√2","2"],a:2,w:"TR = 1 at r = √2 for any damping."},
{level:"pre",q:"Above r = √2, increasing damping:",o:["Reduces transmissibility","Increases transmissibility","Has no effect","Makes TR infinite"],a:1,w:"The damper transmits force; soft, lightly damped mounts isolate best."},
{level:"pre",q:"For a two-storey shear building with equal masses m and equal storey stiffnesses k, the fundamental frequency is:",o:["√(k/m)","0.618√(k/m)","1.618√(k/m)","2√(k/m)"],a:1,w:"Derived above."},
{level:"pre",q:"In the first mode of a regular multi-storey frame:",o:["All floors move in the same direction","Alternate floors move oppositely","The top floor is stationary","Only the ground floor moves"],a:0,w:"The fundamental mode has no nodes above the base."},
{level:"main",ar:true,q:"Assertion (A): Natural modes of a structure are orthogonal with respect to its mass matrix. Reason (R): The mass and stiffness matrices are symmetric.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"Symmetry of [M] and [K] gives φ₁ᵀ[M]φ₂ = 0 for distinct frequencies."}],
remember:["DMF = 1/√[(1 − r²)² + (2ζr)²]; at r = 1, 1/2ζ.","TR < 1 only for r > √2; soft mounts isolate.","Half-power: ζ ≈ Δf/2 f_n.","2-DOF equal storeys: ω = 0.618 and 1.618 √(k/m); modes {1, 1.618}, {1, −0.618}.","Response spectrum: peak SDOF response vs period; basis of IS 1893."],
formulas:[["DMF","1/√[(1 − r²)² + (2ζr)²]"],["Transmissibility","√[1 + (2ζr)²]/√[(1 − r²)² + (2ζr)²]"],["2-DOF eigenproblem","det([K] − ω²[M]) = 0"],["Half-power damping","ζ = (f_2 − f_1)/2 f_n"]],
relief:"The footbridge, the canopy, the verandah and the mill floor are made sound. A family of carpenters returns: there is work again, and a safe way across the canal for their children.",
blessing:"Viṣṇu, who sustains: what is built is held up.",
sources:["Standard structural dynamics (derivations above; the PW source for this topic is thin: Engineering Mechanics free-vibration notes and the Structural Analysis sessions)","Numbers in qa/act6b_checks.py"]
});
