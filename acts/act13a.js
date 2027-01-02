/* Act 13: Roads, rails, ports and runways: chapters 13.1–13.6
   Numbers: _build/curriculum/qa/act13_checks.py; QA: _build/curriculum/qa/act13.md */
NAGAR.add(13,{
prologue:`<p>A town lives by its connections. Tripura's link road washed out every monsoon; the hill road took a bus over its edge; the highway's trucks broke the pavement into potholes; the junction jammed; the market siding's rails buckled in the heat. People stopped coming, and goods stopped leaving.</p>
<p>Bhagavān Viśvakarmā walks Deivyanshuu along the roads, the rails and down to the river jetty. "A road is a promise that a stranger can travel safely at speed," He says. "Every curve, every slope, every layer under the wheels keeps that promise or breaks it."</p>
<p class="small" style="margin-top:24px">ESE Paper II "Transportation Engineering": highway planning, geometric design, materials, flexible and rigid pavements, traffic, construction, railways, tunnels, harbours and airports. IRC codes, Indian Railways manuals and ICAO documents are not on disk; their values are labelled as given in the PW notes.</p>`
});

NAGAR.q(13,{
t:"Why did the link road wash out every monsoon?",short:"Highway planning and alignment",
sub:"Road development in India; classification and patterns; planning surveys; alignment: requirements and controls; engineering surveys; highway drainage",
builds:`2 Surveying, <a href="#act11-q3">11.3 Runoff</a>`,leads:`<a href="#act13-q2">13.2 Geometric design</a>`,
walk:{photo:"a13-washout",place:"The low stretch of the link road",sk:"map",why:["poor planning","climate change"],sees:"Where the link road to the highway crosses the low fields, its surface has been washed away again, leaving a gravel scar. It was aligned straight across the flood plain to save length, with one small pipe culvert under it."},
talk:[
["n","The link road, broken where it dips across the fields."],
["d","It is the shortest line to the highway. Why does it fail?"],
["v","Shortest is not best. A good alignment is short, but also easy in gradient, safe, economical to build and maintain, and above the floods. This one crossed the flood plain on a low bank with almost no culverts, so every monsoon the water went over it."],
["d","So alignment is a balance of many things."],
["v","And the first decision of every road. Let's see what controls it."]],
feeling:`<p>Road planning starts with the network: what places to connect, by what class of road. Then each road's alignment is chosen through surveys: map study, reconnaissance, preliminary and final location surveys. The obligatory points, the terrain, the gradients, the floods and the cost decide the line. Drainage is not an afterthought: water is a road's worst enemy.</p>`,
voice:{who:"The washed-out road speaks",text:`<p>I took the shortest path and lay low across the fields. The water had always crossed here; I stood in its way with one small pipe. Raise me, give me culverts, and I will stay.</p>`},
theory:`<p>This part is for looking things up. The lesson above shows why the road was in the wrong place.</p>
<h4>A good line</h4>
<ul class="plain"><li>Short, easy to drive, safe and cheap to build and to keep.</li>
<li>Obligatory points: places it must pass (bridge, pass, town) and places it must avoid (swamp, sliding slope, graves).</li>
<li>In the hills the slope decides the length: length = height × (1/slope). In a bend make the slope gentler by (30 + R)/R %, at most 75/R %, but never below 4 %.</li>
<li>Surveys: map, a walk (reconnaissance), measuring the best lines (preliminary), pegging out the final one. Only this last, detailed survey gives the sections along and across the road, the earthwork and the check of the geometry.</li></ul>
<h4>Choosing the best plan</h4>
<ul class="plain"><li>Saturation system, also called maximum utility system: points for people and goods, divided by the length of the roads. The plan with the most for each km has the optimum road length.</li>
<li>Four studies come before it: economic (people, income), financial (cost, money), traffic (vehicles), engineering (land, soil, line of the road).</li></ul>
<h4>Keep it dry</h4>
<p>Camber on top, ditches at the side, a ditch above the road on a hillside, and the road high above the ground water or on a layer of coarse sand. Bridges and pipes for the flood from chapter 11.3.</p>
<h4>Plans and classes</h4>
<p>Jayakar Committee 1927, Nagpur plan 1943, Bombay plan 1961, Lucknow plan 1981, later NHDP and PMGSY for the villages. The pattern of the Nagpur plan is star and grid. Classes: expressway, national highway, state highway, major and other district roads, village roads. In a town: arterial, sub-arterial, collector and local streets. Paved: at least water-bound macadam. Surfaced: bitumen or concrete on top. A frontage road gives access to the houses beside a road that you can't enter.</p>
<p class="trap"><b>Where people slip in the exam.</b> The Nagpur plan has the pattern of a star with a grid. And an obligatory point can also be one that the road must avoid.</p>`,
solved:[
{t:"How long must the road to the temple be?",level:"basic",given:"The ridge is 120 m above the plain. A lorry can climb 1 in 20.",req:"The shortest possible road.",assume:"The same slope all the way.",eq:"L = h × 20",
rows:[["<b>Length</b> ([[climb131]])","120 × 20","2400 m"]],
answer:"At least 2.4 km.",meaning:"With bends it gets longer still, because the slope must be gentler there.",mistakes:"People measure the way on the map, 600 m. The height decides, not the map."}],
apply:`<div class="apply">
<p><span class="tag rec">Good practice</span>Build the road higher than the highest flood, and put a pipe or a small bridge wherever water runs in the rains.</p>
<p><span class="tag acad">Academic simplification</span>Here only length and slope count. In reality you also weigh cost, forest, houses and fields.</p></div>`,
code:[],
stops:`The road was not "in the water's way" by bad luck; it blocked a drainage line whose flood flow could be computed, and its culvert was too small for it.`,
practice:[
{level:"basic",q:"The Nagpur Road Plan proposed which road pattern?",o:["Radial","Star and grid","Rectangular","Hexagonal"],a:1,w:"1943 plan."},
{level:"basic",q:"PMGSY is concerned with:",o:["Expressways","Rural roads","Railway sidings","Ports"],a:1,w:"All-weather rural connectivity."},
{level:"pre",q:"The final location survey fixes:",o:["Only the general route","The centreline and detailed data for design","Traffic volume","Land prices"],a:1,w:"Last stage."},
{level:"pre",q:"Catch-water drains are used on:",o:["Plain roads","Hill roads","Runways","Rail yards"],a:1,w:"Intercept hill-side runoff."},
{level:"pre",q:"An obligatory point to avoid would be:",o:["A bridge site","A religious place or unstable slope","A town to be served","A mountain pass"],a:1,w:"Negative control."},
{level:"main",ar:true,q:"Assertion (A): A road alignment should be kept above the highest flood level where possible. Reason (R): Saturated subgrades and overtopping cause rapid pavement failure.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"Drainage."}],
remember:["Short, easy, safe, cheap. First mark where it must pass and where it must not.", "Length in the hills = height × (1/slope).", "Map, walk, measure, peg out.", "Keep water away: camber, ditches, openings, a road that lies high.", "Most use for each km: saturation system, also called maximum utility system.", "Detailed survey: sections, earthwork, check of the geometry.", "Paved = at least water-bound macadam. Surfaced = bitumen or concrete on top.", "Frontage road = access beside a road that you can't enter.", "1927 Jayakar Committee. Plans: 1943 Nagpur, 1961 Bombay, 1981 Lucknow."],
sources:["PW; Highway; Highway Development and Construction (class notes, DPP)","Numbers in qa/act13_checks.py"]
});

NAGAR.q(13,{
t:"Why did the bus leave the hill road at that curve?",short:"Geometric design",
sub:"Cross-section elements; sight distances: SSD, OSD, ISD; horizontal curves: superelevation, friction, maximum speed; extra widening; transition curves; set-back; vertical curves: summit and valley",
builds:`<a href="#act1-q4">1.4 Friction</a>, 2 Curves`,leads:`<a href="#act13-q6">13.6 Traffic</a>`,
walk:{photo:"a13-hairpin",place:"The sharp curve above the ghat",sk:"bend",why:["poor engineering"],sees:"On the hill road above the ghat, a crushed railing marks where a bus left the road. The curve is sharp and flat (no superelevation), hidden by a wall of rock that stands beside the road on the inner side of the bend, and comes after a long straight where drivers speed."},
talk:[
["n","The sharp curve, a broken railing and a drop to the trees below."],
["d","The driver went too fast. Isn't that his fault?"],
["v","Partly. But the road invited it: a long straight, then a sharp curve with no banking and a rock that hid it. A well-designed road tells the driver the truth about the curve ahead, banks it for the design speed, and gives enough sight distance to stop."],
["d","So geometry can forgive mistakes, or punish them."],
["v","Let's compute what this curve needed."]],
feeling:`<p>A vehicle on a curve needs a sideways force towards the centre; it comes from banking (superelevation) and tyre friction. Sight distance must be at least the distance to perceive, react and brake. Transitions ease the change from straight to curve; vertical curves smooth crests and sags so that drivers can see over them and feel no jolt.</p>`,
voice:{who:"The curve speaks",text:`<p>I am sharp, flat and hidden. Drivers meet me at the speed of the long straight behind me and find me too late. Bank me, warn of me, cut back the rock so they can see me.</p>`},
theory:`<p>This part is for looking things up. The lesson above goes through one dangerous bend.</p>
<h4>How far one must see</h4>
<ul class="plain"><li>To stop: SSD = vt + v²/[2g(f ± 0.01n)], t = 2.5 s, f about 0.35 to 0.40, n the slope in %, plus uphill. On one lane for both directions twice as much.</li>
<li>To overtake: OSD = v<sub>b</sub>t + (v<sub>b</sub>T + 2s) + vT, s = 0.7v<sub>b</sub> + 6 m, T = √(4s/a). v<sub>b</sub> is the slow vehicle.</li>
<li>In between: 2 × SSD.</li></ul>
<h4>Bends</h4>
<div class="eq">e + f = V²/(127R)<br>for mixed traffic: e = V²/(225R)</div>
<ul class="plain"><li>e at most 7 % on the plain and 10 % in the hills. Then check that f isn't more than 0.15. If it is, lower the speed.</li>
<li>Wider by W<sub>e</sub> = nl²/(2R) + V/(9.5√R).</li>
<li>Transition: L = v³/(CR) with C = 80/(75 + V), or from the tilt ([[tilt132]]), or 2.7V²/R. The largest counts.</li>
<li>Free of rock: m = R − (R − d)cos(S/[2(R − d)]), the angle in radians.</li></ul>
<h4>Hilltops and dips</h4>
<p>N is the change of the slope. Hilltop, L longer than S: L = NS²/4.4. Dip: L = NS²/(1.5 + 0.035S), and for comfort L = 2√(Nv³/C).</p>
<p class="trap"><b>Where people slip in the exam.</b> v is in m/s and V in km/h. Downhill take f − 0.01n. And if L comes out shorter than S, use the other formula.</p>`,
deriv:[{t:"Superelevation and friction",open:true,steps:["On a banked curve, resolve forces along the bank: centrifugal mv²/R cos θ balanced by W sin θ plus friction f(W cos θ + mv²/R sin θ).","For small θ, tan θ = e, and neglecting small products: v²/(gR) = (e + f)/(1 − ef) ≈ e + f.","In km/h: V²/(127R) = e + f."],res:"e + f = V²/(127R)"}],
sim:{name:"curve",title:"bank the curve",cap:"Superelevation and friction on a horizontal curve: design speed, radius and superelevation limit. See whether friction demand exceeds 0.15 and the speed that must be posted."},
solved:[
{t:"What the bend above the ghat needed",level:"main",given:"80 km/h, R = 200 m, two lanes, 6 m between the axles. At most e = 0.07 and f = 0.15.",req:"The tilt, the friction, the safe speed and the extra width.",assume:"The steps of the Indian road code.",eq:"e = V²/(225R)<br>f = V²/(127R) − e<br>V = √[127R(e + f)]<br>W<sub>e</sub> = nl²/(2R) + V/(9.5√R)",
rows:[["<b>Tilt</b> for 75 % of the speed","80²/(225 × 200)","0.142, more than 0.07, so take 0.07"],["<b>Friction</b> that's needed ([[bank]])","80²/(127 × 200) − 0.07","0.182 > 0.15 ✗"],["<b>Safe speed</b>","√[127 × 200 × (0.07 + 0.15)]","75 km/h"],["<b>Extra width</b>","2 × 6²/(2 × 200) + 80/(9.5 × √200)","0.78 m"]],
answer:"Tilt it by 7 %, make it 0.8 m wider, and allow at most 75 km/h.",meaning:"It was flat and had no sign. So it asked for more friction than any wet tyre has.",mistakes:"People build in the 0.142. Then a slow cart slides to the inside."},
{t:"Four short ones",level:"pre",given:"(a) 120 km/h, f = 0.37, 5 % uphill, t = 2.5 s. (b) A car stops within 3 s and leaves marks of 11.2 m. (c) Speeds of 60–70: 12 cars, 70–80: 18, 80–90: 30, 90–100: 10. Design for the mode, f = 0.35, t = 2.4 s. (d) 82 km/h, R = 200 m.",req:"(a) SSD. (b) f. (c) SSD. (d) Length of the transition.",assume:"The cars brake evenly.",eq:"SSD = vt + v²/[2g(f + 0.01n)]<br>L = v³/(CR)",
rows:[["<b>(a)</b> 120 km/h = 33.3 m/s ([[stopping]])","33.33 × 2.5 + 33.33²/(2 × 9.81 × (0.37 + 0.05))","218 m"],["<b>(b) Speed at the start:</b> twice the average","2 × 11.2/3","7.47 m/s"],["<b>(b) Friction</b>","7.47/(3 × 9.81)","0.254"],["<b>(c) Mode</b>","80 + 10 × (30 − 18)/[(30 − 18) + (30 − 10)]","83.75 km/h"],["<b>(c) SSD</b>","83.75/3.6 × 2.4 + 83.75²/(254 × 0.35)","134.7 m"],["<b>(d) C</b>","80/(75 + 82)","0.51"],["<b>(d) Length,</b> 82 km/h = 22.8 m/s","22.78³/(0.51 × 200)","116 m, say 120 m"]],
answer:"218 m, 0.254, 135 m, 120 m.",meaning:"Uphill the slope helps to brake, downhill it works against you.",mistakes:"In (b) people take 11.2/3 as the speed. That's the average, at the start it was twice as fast."},
{t:"A hilltop on the hill road",level:"pre",given:"3 % up meets 2.5 % down at 1000 m, 100 m high. SSD = 180 m.",req:"The length of the curve, its start and its end.",assume:"Eye 1.2 m, obstacle 0.15 m high.",eq:"L = NS²/4.4",
rows:[["<b>Change of the slope</b>","3 % + 2.5 % = 0.03 + 0.025","0.055"],["<b>Length</b> ([[vert132]])","0.055 × 180²/4.4","405 m, longer than 180 ✓"],["<b>Start:</b> half of it before the corner","1000 − 405/2; 100 − 0.03 × 202.5","at 797.5 m, 93.93 m high"],["<b>End</b>","1000 + 405/2; 100 − 0.025 × 202.5","at 1202.5 m, 94.94 m high"]],
answer:"405 m, from 797.5 to 1202.5 m.",meaning:"A shorter one would hide a stopped car behind the top.",mistakes:"People take 0.03 − 0.025. One goes up and one goes down, so the change is the sum."}],
apply:`<div class="apply">
<p><span class="tag rec">Good practice</span>Don't put a sharp bend after a long straight. Warn in time, with signs and arrows. Cut back the rock, and put a barrier where it goes down.</p>
<p><span class="tag acad">Academic simplification</span>We took the car as one point. A tall loaded lorry can tip over before it slides.</p></div>`,
code:[],
stops:`The curve does not "punish"; it demands a lateral friction coefficient V²/127R − e, and when that exceeds what tyres can supply, the vehicle slides outward.`,
practice:[
{level:"basic",q:"Equilibrium on a curve: e + f =",o:["V/127R","V²/127R","V²/225R","127R/V²"],a:1,w:"V in km/h."},
{level:"basic",q:"ISD is taken as:",o:["SSD","2 × SSD","OSD","SSD + OSD"],a:1,w:"Intermediate."},
{level:"pre",q:"On a descending gradient, SSD is:",o:["Shorter","Longer","Unchanged","Zero"],a:1,w:"f − 0.01n."},
{level:"pre",q:"Psychological widening on a curve is:",o:["nl²/2R","V/(9.5√R)","l²/R","V²/R"],a:1,w:"Drivers keep more distance in a bend. V is in km/h. The first answer is the mechanical part. For the whole extra width, add both."},
{level:"pre",q:"The length of a summit curve for SSD (L > S) with IRC heights:",o:["NS²/4.4","NS²/9.6","2√(Nv³/C)","NS/2"],a:0,w:"H 1.2 m, h 0.15 m."},
{level:"main",ar:true,q:"Assertion (A): Transition curves are provided between straights and circular curves. Reason (R): They introduce centrifugal force and superelevation gradually.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"Comfort and safety."}],
remember:["Stop: SSD = v t + v²/[2 g (f ± 0.01 n)], t = 2.5 s.", "Overtake: v_b t + (v_b T + 2 s) + v T, s = 0.7 v_b + 6, T = √(4 s/a).", "Bend: e + f = V²/(127 R). Tilt for mixed traffic V²/(225 R), at most 7 or 10 %, f at most 0.15.", "Wider: n l²/(2 R) + V/(9.5 √R). Transition: v³/(C R), C = 80/(75 + V).", "Hilltop: N S²/4.4. Dip: N S²/(1.5 + 0.035 S)."],
sources:["PW; Highway; Sight Distance DPP Q12, Q15, Q26(i); Horizontal and Vertical Curves DPP Q9, Q24 (typed keys); IRC values as given in PW","Numbers in qa/act13_checks.py"]
});

NAGAR.q(13,{
t:"Why does the highway surface bleed black in summer?",short:"Highway materials",
sub:"Subgrade soil and CBR; aggregates and their tests; bitumen, tar, emulsions, cutbacks and their tests; bituminous mix design (Marshall); modified binders and waste materials",
builds:`<a href="#act3-q3">3.3 Compaction</a>, 4 Aggregates`,leads:`<a href="#act13-q4">13.4 Flexible pavements</a>`,
walk:{place:"The highway in May",sk:"dip",why:["bad materials","corruption"],sees:"On the highway in May, the wheel paths shine black and sticky; tyres leave tracks. The bituminous mix was made with too much soft binder and too little stone, and nobody checked it."},
talk:[
["n","The highway at noon, black ribbons in the wheel paths, the smell of tar."],
["d","The road is melting."],
["v","Bleeding. The mix had more bitumen than its voids could hold. In summer the binder expands and rises to the surface; then the road is slippery when it rains and ruts under trucks."],
["d","So too much glue is as bad as too little."],
["v","Exactly. The Marshall method balances strength, voids and binder. And the tests on aggregate and bitumen decide which materials qualify at all."]],
feeling:`<p>Pavement materials are tested for the job each does: the subgrade must not deform (CBR), aggregates must resist crushing, impact, abrasion and weather; bitumen must be stiff enough in summer, flexible enough in winter, and stick to stone. A bituminous mix needs just enough binder to coat and bind the aggregate while leaving a few per cent of air voids for expansion.</p>`,
voice:{who:"The bleeding road speaks",text:`<p>They gave me more binder than my stones could hold, to save on stone. In the heat it rose to my skin and made me slippery, and the trucks pushed me into ruts. Give me the right mix and test it.</p>`},
theory:`<p>This part is for looking things up. The lesson above goes through one mix.</p>
<h4>Soil and stones</h4>
<ul class="plain"><li>CBR = load on the soil/load on crushed stone. The standard is 1370 kg at 2.5 mm and 2055 kg at 5 mm.</li>
<li>Stones: crushing value (strength), Los Angeles (hardness), impact (toughness), flaky and long ones (shape), soundness (weather), stripping (does bitumen stick?).</li></ul>
<h4>Bitumen</h4>
<ul class="plain"><li>Tests: penetration (hardness), softening point (heat), ductility (how far it stretches), viscosity, flash and fire point.</li>
<li>Grades by viscosity: VG 10 to VG 40. The hotter the place, the higher the grade.</li>
<li>Thinned with petrol or diesel (cutback): rapid, medium, slow curing. Mixed with water (emulsion): rapid, medium, slow setting.</li></ul>
<h4>The mix after Marshall ([[marshall]])</h4>
<div class="eq">V<sub>a</sub> = (G<sub>mm</sub> − G<sub>mb</sub>)/G<sub>mm</sub> × 100<br>VMA = 100 − G<sub>mb</sub>P<sub>s</sub>/G<sub>sb</sub><br>VFB = (VMA − V<sub>a</sub>)/VMA × 100</div>
<p>V<sub>a</sub> is the air, VMA the room between the stones, VFB how much of it is filled. G<sub>mm</sub> is the density without air, G<sub>mb</sub> the one of the sample, P<sub>s</sub> the share of stones in %, G<sub>sb</sub> the density of the stones. The best amount is the average of three: greatest strength, greatest density, 4 % air.</p>
<p class="trap"><b>Where people slip in the exam.</b> A larger penetration means softer bitumen. The room between the stones is calculated with G<sub>mb</sub>, not with G<sub>mm</sub>. And if the CBR at 5 mm is larger, repeat the test first.</p>`,
solved:[
{t:"Is this mix good?",level:"main",given:"G<sub>mb</sub> = 2.35, G<sub>mm</sub> = 2.45, stones with 2.65, 5.5 % bitumen.",req:"Air, room between the stones, and how much of it is filled.",assume:"So 94.5 % are stones.",eq:"V<sub>a</sub> = (G<sub>mm</sub> − G<sub>mb</sub>)/G<sub>mm</sub> × 100<br>VMA = 100 − G<sub>mb</sub>P<sub>s</sub>/G<sub>sb</sub><br>VFB = (VMA − V<sub>a</sub>)/VMA × 100",
rows:[["<b>Air</b>","(2.45 − 2.35)/2.45 × 100","4.1 %"],["<b>Room between the stones</b>","100 − 2.35 × 94.5/2.65","16.2 %"],["<b>Filled</b>","(16.2 − 4.1)/16.2 × 100","75 %"]],
answer:"4.1 % of air, 16.2 % of room, 75 % filled.",meaning:"That's a good mix ([[marshall]]). The road that bled had almost no air left.",mistakes:"People use 2.45 for the room. The sample weighs 2.35, with its air."},
{t:"How strong is the soil below?",level:"pre",given:"The piston needs 79 kg for 2.5 mm and 113 kg for 5 mm.",req:"CBR.",assume:"P is the load on this soil, P<sub>s</sub> the one on crushed stone: 1370 and 2055 kg.",eq:"CBR = P/P<sub>s</sub> × 100",
rows:[["<b>At 2.5 mm</b>","(79 kg)/(1370 kg) × 100","5.77 %"],["<b>At 5 mm</b>","(113 kg)/(2055 kg) × 100","5.50 %"]],
answer:"The larger one, 5.8 %.",meaning:"That's weak. The road above it must be thick (chapter 13.4).",mistakes:"People take the average. The larger value counts."}],
apply:`<div class="apply">
<p><span class="tag rec">Good practice</span>Find the mix in the laboratory, and then check at the plant that it's really made like that. Dissolve the bitumen out of a sample and weigh it. Choose the grade for the heat of the place.</p>
<p><span class="tag acad">Academic simplification</span>Marshall's test comes from experience. Newer ones, like Superpave, roll a wheel over the sample.</p></div>`,
code:[],
stops:`The road does not "melt" from sun alone; excess binder with no void space is pushed to the surface by thermal expansion and traffic, a volumetric fact.`,
practice:[
{level:"basic",q:"Penetration test on bitumen measures:",o:["Ductility","Hardness (consistency)","Softening point","Viscosity directly"],a:1,w:"Depth in 0.1 mm."},
{level:"basic",q:"Standard load at 2.5 mm penetration in the CBR test:",o:["1370 kg","2055 kg","1000 kg","500 kg"],a:0,w:"Crushed stone standard."},
{level:"pre",q:"Los Angeles test measures:",o:["Impact","Abrasion","Crushing","Shape"],a:1,w:"Rotating drum with balls."},
{level:"pre",q:"Bleeding of bituminous surfaces is caused mainly by:",o:["Too little binder","Excess binder or low voids","High aggregate strength","Cold weather"],a:1,w:"Voids filled."},
{level:"pre",q:"Emulsions for surface dressing should be:",o:["Slow setting","Medium setting","Rapid setting","Cutback"],a:2,w:"Break quickly on stone."},
{level:"main",ar:true,q:"Assertion (A): A bituminous mix is designed with a few per cent of air voids. Reason (R): Voids allow for further compaction by traffic and expansion of binder without bleeding.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"About 4 %."}],
remember:["CBR: 1370 kg at 2.5 mm, 2055 kg at 5 mm. The larger value counts.", "Stones: crushing, Los Angeles, impact, shape, soundness, stripping.", "Bitumen: penetration, softening point, ductility, viscosity, flash point.", "V_a = (G_mm − G_mb)/G_mm, VMA = 100 − G_mb P_s/G_sb, VFB = (VMA − V_a)/VMA.", "About 4 % of air must stay."],
sources:["PW; Highway; Highway Materials (class notes, DPP); Pavement DPP Q7 (typed key)","Numbers in qa/act13_checks.py"]
});

NAGAR.q(13,{
t:"Why did the trucks break the highway into potholes?",short:"Flexible pavement design",
sub:"Layers and functions; stresses and ESWL; design traffic: axle load surveys, VDF, LDF, cumulative standard axles; the fourth-power law; IRC 37 approach: CBR, fatigue and rutting criteria",
builds:`<a href="#act13-q3">13.3 Materials</a>, <a href="#act3-q6">3.6 Stress distribution</a>`,leads:`<a href="#act13-q5">13.5 Rigid pavements</a>`,
walk:{photo:"a13-pothole",place:"The highway past the quarry",sk:"pothole",why:["corruption","poor engineering"],sees:"Past the stone quarry, the highway is a field of potholes and deep ruts in the wheel paths. Overloaded trucks carry nearly double the legal axle load; the pavement was designed for normal trucks and a fraction of today's traffic."},
talk:[
["n","The quarry road, trucks lurching through water-filled potholes."],
["d","A truck twice as heavy does twice the damage?"],
["v","Far more. Pavement damage grows roughly with the fourth power of the axle load: double the load, sixteen times the damage. These overloaded trucks used up the road's design life in a few years."],
["d","So pavements are designed in standard axles."],
["v","Millions of them. Let's count."]],
feeling:`<p>A flexible pavement spreads wheel loads through layers of decreasing stiffness down to the subgrade. It fails by fatigue cracking at the bottom of the bituminous layer and by rutting (permanent deformation) in the subgrade. Design converts all the traffic over the design life into equivalent standard axles (80 kN) and chooses layer thicknesses that keep strains within limits.</p>`,
voice:{who:"The quarry road speaks",text:`<p>I was built to carry millions of ordinary axles over fifteen years. They sent me trucks loaded twice over, and every one hurt me sixteen times. I broke in three years. Weigh the trucks.</p>`},
theory:`<p>This part is for looking things up. The lesson above shows how the traffic is counted.</p>
<h4>The layers ([[layers]])</h4>
<p>Black top layer, base of well-mixed crushed stone, sub-base of gravel that lets water out, and the rolled soil. Each spreads the load for the next one. Two wheels side by side press like one: P down to the depth d/2, 2P from 2S on (Boyd and Foster).</p>
<h4>The traffic</h4>
<div class="eq">N = 365A[(1 + r)<sup>n</sup> − 1]/r × D × F (standard axles)<br>EALF = (W/W<sub>s</sub>)⁴</div>
<p>N is the number of standard axles in the whole life. A: lorries a day at the start, r: growth, n: years, D: share on the busiest lane, F: vehicle damage factor of one lorry. W is the load of an axle and W<sub>s</sub> the standard one, 80 kN for a single axle with two wheels on each side.</p>
<h4>The thickness, IRC 37</h4>
<p>Two strains must stay small: the stretch at the bottom of the black layer, so that it doesn't crack, and the squeeze on top of the soil, so that there are no ruts. With the CBR and the number of axles you read the layers from charts.</p>
<p class="trap"><b>Where people slip in the exam.</b> Twice the load does 16 times the damage. Only lorries count, more than 3 tonnes. And F belongs to one lorry, not to one axle.</p>`,
solved:[
{t:"How many axles for the quarry road?",level:"main",given:"Axles of 40 kN: 30 %, 80 kN: 35 %, 120 kN: 25 %, 160 kN: 10 %. 2000 lorries a day at the start, 5 % more each year, 15 years, two lanes (D = 0.5).",req:"The damage factor and the number of standard axles.",assume:"One axle for each lorry, as in the question. p is the share of the axles, W their load in kN.",eq:"F = Σp(W/80)⁴<br>N = 365A[(1 + r)<sup>n</sup> − 1]/r × D × F",
rows:[["<b>Damage factor</b> ([[share134]])","0.3 × (40/80)⁴ + 0.35 × (80/80)⁴ + 0.25 × (120/80)⁴ + 0.1 × (160/80)⁴","3.23"],["<b>All 15 years,</b> as a multiple of the first","(1.05<sup>15</sup> − 1)/0.05","21.58"],["<b>Standard axles</b>","365 × 2000 × 21.58 × 0.5 × 3.23","25.4 million"]],
answer:"25 million standard axles.",meaning:"If the 160 kN axles stay away, F falls to 1.6 and the road lasts almost twice as long.",mistakes:"People count the cars too. Ten thousand of them do as much as one axle."}],
apply:`<div class="apply">
<p><span class="tag rec">Good practice</span>Weigh the lorries and stop the overloaded ones. Design from axles that were really weighed. Let the water out below, and lay a new top in time.</p>
<p><span class="tag acad">Academic simplification</span>The fourth power is an average from one large test in America, not a law of nature.</p></div>`,
code:[],
stops:`The road was not "hurt" emotionally; fatigue damage accumulates per load repetition in proportion to (load)⁴ approximately, and when the sum reaches its capacity, cracks appear.`,
practice:[
{level:"basic",q:"The standard axle load in Indian pavement design is:",o:["40 kN","80 kN","120 kN","160 kN"],a:1,w:"8.16 t single axle."},
{level:"basic",q:"Doubling an axle load increases its damage roughly:",o:["2 ×","4 ×","8 ×","16 ×"],a:3,w:"Fourth power."},
{level:"pre",q:"The two critical strains in IRC 37 design are:",o:["Shear in base and surface","Horizontal tensile at bottom of bituminous layer and vertical compressive on subgrade","Temperature and moisture","Bearing and punching"],a:1,w:"Fatigue and rutting."},
{level:"pre",q:"VDF is obtained from:",o:["Traffic volume count","Axle load survey","CBR test","Benkelman beam"],a:1,w:"Weighing axles."},
{level:"pre",q:"ESWL for dual wheels at depth greater than 2S equals:",o:["One wheel load","Twice the wheel load","Half","Zero"],a:1,w:"Acts as one combined load."},
{level:"main",ar:true,q:"Assertion (A): Overloaded trucks greatly shorten pavement life. Reason (R): Pavement damage increases roughly with the fourth power of axle load.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"AASHO."}],
remember:["Damage = (load/standard load)⁴. Twice the load, 16 times the damage.", "N = 365 A [(1 + r)^n − 1]/r × D × F.", "F from weighed axles, D = 0.5 for a road with two lanes.", "IRC 37: no cracks at the bottom of the black layer, no ruts in the soil.", "Two wheels: P down to d/2, 2P from 2S on."],
sources:["PW; Highway; Flexible Pavement (class notes); Pavement DPP Q6 (typed key); IRC 37 as given in PW","Numbers in qa/act13_checks.py"]
});

NAGAR.q(13,{
t:"Why did the concrete road crack at its corners?",short:"Rigid pavement design",
sub:"Modulus of subgrade reaction; radius of relative stiffness; Westergaard load stresses (corner, edge, interior); warping stresses; frictional stresses; critical combinations; joints, dowel and tie bars",
builds:`<a href="#act5-q2">5.2 Thermal stress</a>, <a href="#act13-q4">13.4</a>`,leads:`<a href="#act13-q7">13.7 Construction</a>`,
walk:{photo:"a13-slabs",place:"The concrete bypass",sk:"slab",why:["poor engineering","climate change"],sees:"On the concrete bypass, many slabs have cracked diagonally across their corners, and some joints step down where one slab has sunk. The slabs had no dowel bars; the subgrade beneath the joints was washed out by water entering through unsealed joints."},
talk:[
["n","The concrete bypass, its grid of slabs broken at the corners like biscuits."],
["d","Why the corners, every time?"],
["v","A wheel at a corner is the worst case: the slab is supported on only one quadrant, like a cantilever. If water has washed the soil from under the joint, the corner hangs in the air. And the slab warps with the day: on hot afternoons its top is warmer and it bows up in the middle; at night its top is cooler, and the corners curl up off the base, adding warping stress just when they have least support."],
["d","Load, temperature and lost support together."],
["v","Westergaard gave us the load stresses; let's add the warping."]],
feeling:`<p>A concrete pavement acts as a stiff plate on an elastic foundation (Winkler springs of modulus k). Its stresses depend on where the wheel is (interior, edge, corner) and on the radius of relative stiffness l, which compares the slab's stiffness to the soil's. Daily temperature gradients curl the slab and add warping stresses; seasonal changes and friction with the base add more. Joints control cracking; dowel bars transfer load across them.</p>`,
voice:{who:"The cracked corner speaks",text:`<p>I am the loneliest part of the slab, held only on one side. When the rain washed the soil from beneath my joint and the night curled me up, the wheels found me hanging. Dowel me to my neighbour and seal my joint.</p>`},
theory:`<p>This part is for looking things up. The lesson above goes through one cracked slab.</p>
<h4>How far the slab spreads the load</h4>
<div class="eq">l = [Eh³/(12(1 − μ²)k)]<sup>1/4</sup></div>
<p>E and h belong to the concrete, k is the spring of the soil from the plate test (plate of 75 cm, pressed in by 1.25 mm).</p>
<h4>The three stresses</h4>
<ul class="plain"><li>Wheel at the corner: σ = (3P/h²)[1 − (a√2/l)<sup>0.6</sup>] ([[slab135]]). For the edge and the middle there are other formulas, see the lesson.</li>
<li>Heat (Bradbury): middle (EαΔT/2)(C<sub>x</sub> + μC<sub>y</sub>)/(1 − μ²), edge CEαΔT/2, corner [EαΔT/(3(1 − μ))]√(a/l).</li>
<li>Friction in winter: σ = γLf/2, largest in the middle of the slab.</li></ul>
<p>Add for summer noon at the edge: wheel + heat − friction. For winter noon at the edge: wheel + heat + friction. For midnight at the corner: wheel + heat.</p>
<h4>Joints ([[joints135]])</h4>
<p>Contraction joint: a cut about every 4.5 m. Expansion joint: a gap with something soft. Dowel bars go across the road's joints and carry load. Tie bars go across the joint between two lanes and hold them together.</p>
<p class="trap"><b>Where people slip in the exam.</b> In the wheel formula stands a√2/l to the power 0.6, in the heat formula √(a/l). For the friction use half the length. And dowels are smooth, tie bars are ribbed.</p>`,
solved:[
{t:"The slab of the bypass at night",level:"main",given:"h = 30 cm, E = 3.5 × 10⁵ kg/cm², μ = 0.15, α = 10⁻⁵ for 1 °C, k = 7.6 kg/cm³, a = 16 cm, 5100 kg of wheel, 0.5 °C for each cm of thickness.",req:"l, and the stress in the corner from heat and wheel.",assume:"The slab lies on the ground everywhere.",eq:"l = [Eh³/(12(1 − μ²)k)]<sup>1/4</sup><br>heat: σ = [EαΔT/(3(1 − μ))]√(a/l)<br>wheel: σ = (3P/h²)[1 − (a√2/l)<sup>0.6</sup>]",
rows:[["<b>l</b>","[3.5 × 10⁵ × 30³/(12 × 0.9775 × 7.6)]<sup>1/4</sup>","101.5 cm"],["<b>Top colder than the bottom by</b>","0.5 °C/cm × 30 cm","15 °C"],["<b>Heat</b> ([[curl]])","[3.5 × 10⁵ × 10⁻⁵ × 15/(3 × 0.85)] × √(16/101.5)","8.2 kg/cm²"],["<b>Wheel</b> ([[slab135]])","(3 × 5100/30²) × [1 − (16 × √2/101.5)<sup>0.6</sup>]","10.1 kg/cm²"],["<b>Together</b>","8.2 + 10.1","18.3 kg/cm²"]],
answer:"18.3 kg/cm² in the corner.",meaning:"The concrete breaks at about 42. But with water below, the corner hangs in the air, and the formula isn't true any more.",mistakes:"People take the wheel alone. At night the heat adds almost as much."},
{t:"Friction in winter",level:"basic",given:"A slab of 5 m, 2400 kg/m³, friction f = 1.5.",req:"The stress in the middle.",assume:"The slab gets shorter from both ends.",eq:"σ = γLf/2",
rows:[["<b>Stress,</b> 2400 kg/m³ = 0.0024 kg/cm³","(0.0024 kg/cm³ × 500 cm × 1.5)/2","0.9 kg/cm²"]],
answer:"0.9 kg/cm².",meaning:"It's little here. But for a slab of 40 m it would be eight times as much, and it would crack.",mistakes:"People take the whole length. Each half is pulled only by its own friction."}],
apply:`<div class="apply">
<p><span class="tag rec">Good practice</span>Put in the dowels, and check them before the concrete comes. Keep the joints sealed. And lay the slab on lean concrete or gravel that lets water out.</p>
<p><span class="tag acad">Academic simplification</span>Westergaard's slab lies on the ground everywhere. When the ground is washed out, the stress is much larger.</p></div>`,
code:[],
stops:`The corner is not "lonely"; its stress is high because support exists on only one quadrant, which the √(a/l) and corner formulas express.`,
practice:[
{level:"basic",q:"The critical load position for a slab with no load transfer at joints is often:",o:["Interior","Edge","Corner","Centre"],a:2,w:"Least support."},
{level:"basic",q:"Dowel bars are provided at:",o:["Longitudinal joints","Transverse joints","Both equally","Neither"],a:1,w:"Load transfer."},
{level:"pre",q:"Radius of relative stiffness increases with:",o:["Larger k","Thicker slab","Smaller E","Larger μ only"],a:1,w:"h<sup>3/4</sup>."},
{level:"pre",q:"Frictional stress in a concrete slab is maximum at:",o:["Slab ends","Mid-slab","Corners","Joints"],a:1,w:"Restrained length L/2."},
{level:"pre",q:"Night-time critical stress combination is at:",o:["Edge with friction","Corner with warping","Interior","Joint only"],a:1,w:"Curl down at corners."},
{level:"main",ar:true,q:"Assertion (A): Contraction joints are cut in plain concrete pavements. Reason (R): They control the location of shrinkage and thermal cracks.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"Planned weakness."}],
remember:["l = [E h³/(12 (1 − μ²) k)]^(1/4).", "Wheel at the corner: (3 P/h²)[1 − (a√2/l)^0.6].", "Heat at the corner: [E α ΔT/(3 (1 − μ))] √(a/l).", "Friction: γ L f/2.", "Dowels carry load across the road's joints, tie bars hold the lanes together."],
sources:["PW; Highway; Rigid Pavement (class notes); Pavement DPP Q12 (typed key)","Numbers in qa/act13_checks.py"]
});

NAGAR.q(13,{
t:"Why does the junction jam every evening?",short:"Traffic surveys, flow and control",
sub:"Road user and vehicle characteristics; surveys: volume, speed, O–D, parking, accidents; speed–flow–density; capacity, LOS, PCU; arrivals and headways; intersections: conflicts, channelisation, rotaries; signals (Webster); road safety; ITS",
builds:`15.4 Probability`,leads:`<a href="#act13-q7">13.7 Construction</a>, 14 Planning`,
walk:{photo:"a13-traffic",place:"The bus-stand junction",sk:"lorry",why:["poor planning"],sees:"At the bus-stand junction, buses, trucks, rickshaws and pedestrians lock together every evening. A policeman waves his arms; the signal heads above him have been dark for years."},
talk:[
["n","Evening at the junction. Horns, dust, a policeman in the middle of it all."],
["d","There are not that many vehicles. Why do they jam?"],
["v","Because they all want the same space at the same time from four directions, with no rule for whose turn it is. A signal divides time; channelisation divides space. And a road's flow peaks at a particular density: pack it beyond that, and flow falls."],
["d","More cars, fewer passing."],
["v","Greenshields' model shows why. Then Webster tells us how long the signal cycle should be."]],
feeling:`<p>Traffic flow q, density k and speed v are linked by q = kv. As density rises, speed falls; flow first rises, peaks at capacity, then falls into congestion. Intersections are where conflicts concentrate; signals separate conflicting movements in time, and their cycle length trades delay against lost time.</p>`,
voice:{who:"The junction speaks",text:`<p>Four roads pour into me and none will wait. My lights went dark and nobody repaired them. Give me a cycle of turns and islands to guide each stream, and I will pass them all.</p>`},
theory:`<p>This part is for looking things up. The lesson above goes through one crowded junction.</p>
<h4>Flow, density, speed ([[green]])</h4>
<div class="eq">v = v<sub>f</sub>(1 − k/k<sub>j</sub>)<br>q = kv<br>q<sub>max</sub> = v<sub>f</sub>k<sub>j</sub>/4 at k = k<sub>j</sub>/2, v = v<sub>f</sub>/2</div>
<p>v is the speed, k the vehicles on one kilometre, q the vehicles in an hour. v<sub>f</sub> is the speed on the empty road and k<sub>j</sub> the density in a jam.</p>
<h4>Counting and measuring</h4>
<ul class="plain"><li>All kinds are changed into cars (PCU).</li>
<li>Speeds: average at one place, or average over a stretch, which is never larger. The 98th percentile is for the design, the 85th the upper and the 15th the lower limit.</li>
<li>From a moving car: q = (x + y)/(t<sub>a</sub> + t<sub>w</sub>). x is the number you meet, y the number that passes you less those you pass, t<sub>a</sub> and t<sub>w</sub> the times against and with the stream.</li>
<li>Gaps by chance: P(n) = (λt)<sup>n</sup>e<sup>−λt</sup>/n!, a gap of at least t: e<sup>−λt</sup>.</li></ul>
<h4>Junctions</h4>
<ul class="plain"><li>Two roads: 32 places, 16 where paths cross, 8 where they join, 8 where they part ([[conflict136]]).</li>
<li>Webster: C₀ = (1.5L + 5)/(1 − Y). L is the time lost in one round, Y the sum of coming/possible flow. Share the green in the same way.</li>
<li>Safety: engineering, enforcement, education, emergency care.</li></ul>
<p class="trap"><b>Where people slip in the exam.</b> Most cars pass at half the density of the jam, not at the greatest speed. L is lost in the whole round, not in one phase. And λ and t must have the same unit of time.</p>`,
deriv:[{t:"Maximum flow (Greenshields)",open:true,steps:["q = kv = v<sub>f</sub>(k − k²/k<sub>j</sub>).","dq/dk = v<sub>f</sub>(1 − 2k/k<sub>j</sub>) = 0 → k = k<sub>j</sub>/2.","q<sub>max</sub> = v<sub>f</sub>(k<sub>j</sub>/2)(1/2)."],res:"q_max = v_f k_j/4"}],
sim:{name:"webster",title:"time the junction",cap:"Webster's optimum cycle for a two-phase signal: change the critical flow ratios and the lost time. Watch the cycle explode as Y approaches 1."},
solved:[
{t:"The light at the bus stand",level:"main",given:"Main road 0.35, side road 0.25 of what could pass. 8 s are lost in one round. Empty road 80 km/h, jam 120 vehicles on a km.",req:"The length of a round, the green times, and the most the road can carry.",assume:"Webster, Greenshields.",eq:"C₀ = (1.5L + 5)/(1 − Y)<br>q<sub>max</sub> = v<sub>f</sub>k<sub>j</sub>/4",
rows:[["<b>How full?</b>","0.35 + 0.25","Y = 0.60"],["<b>One round</b>","(1.5 × 8 + 5)/(1 − 0.60)","42.5 s"],["<b>Green to share out</b>","42.5 s − 8 s","34.5 s"],["<b>Main road</b>","34.5 s × 0.35/0.60","20 s"],["<b>Side road</b>","34.5 s × 0.25/0.60","14 s"],["<b>Most cars</b> ([[green]])","80 × 120/4","2400 an hour, at 40 km/h"]],
answer:"43 s, with 20 and 14 s of green. The road carries at most 2400 an hour.",meaning:"If Y gets close to 1, no light helps any more. Then the junction needs more lanes.",mistakes:"People share out all 42.5 s. 8 of them are lost when the light changes."},
{t:"A gap for the old woman",level:"basic",given:"360 vehicles an hour. She needs 10 s.",req:"How often a gap is long enough.",assume:"The vehicles come by chance.",eq:"P(h ≥ t) = e<sup>−λt</sup>",
rows:[["<b>Vehicles in a second</b>","360/(3600 s)","λ = 0.1 per second"],["<b>Gaps of at least 10 s</b>","λt = 0.1 per second × 10 s = 1; e<sup>−1</sup>","0.37"]],
answer:"37 % of the gaps.",meaning:"With four times as many cars it's only 2 %. Then she needs a light.",mistakes:"People say that one comes every 10 s, so every gap is long enough. Most gaps are shorter than the average."}],
apply:`<div class="apply">
<p><span class="tag rec">Good practice</span>Count before you build a light. Put islands in the middle for people on foot. And repair the lights that are there.</p>
<p><span class="tag acad">Academic simplification</span>Greenshields took a straight line and only cars. Where carts, scooters and buses mix without lanes, it's only a rough picture.</p></div>`,
code:[],
stops:`The junction does not "refuse"; conflicting movements occupying the same space need a rule (time or space separation), and without one, flow collapses toward zero.`,
practice:[
{level:"basic",q:"Fundamental relation of traffic flow:",o:["q = k/v","q = kv","q = v/k","q = k + v"],a:1,w:"Flow = density × speed."},
{level:"basic",q:"Number of conflict points at a 4-arm two-way unsignalised intersection:",o:["16","24","32","48"],a:2,w:"16 crossings + 8 joinings + 8 partings = 32."},
{level:"pre",q:"Greenshields: maximum flow occurs at a density of:",o:["k<sub>j</sub>","k<sub>j</sub>/2","k<sub>j</sub>/4","0"],a:1,w:"Derived above."},
{level:"pre",q:"Webster's optimum cycle for L = 10 s and Y = 0.5:",o:["20 s","40 s","50 s","60 s"],a:1,w:"C = (1.5 L + 5)/(1 − Y) = (1.5 × 10 + 5)/(1 − 0.5) = 40 s."},
{level:"pre",q:"Speed limits are usually set at the:",o:["15th percentile","50th percentile","85th percentile","98th percentile"],a:2,w:"Most drivers comply."},
{level:"main",ar:true,q:"Assertion (A): Space-mean speed is less than or equal to time-mean speed. Reason (R): Time-mean speed weights faster vehicles more, since more of them pass a point in a given time.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"vt = vs + σ²/vs."}],
remember:["q = k v, v = v_f (1 − k/k_j), most: v_f k_j/4 at half the density.", "A gap of at least t: e^(−λ t).", "Two roads: 32 places, 16 of them real crossings.", "Webster: C_0 = (1.5 L + 5)/(1 − Y), green in the same shares.", "98th percentile for the design, 85th and 15th for the limits."],
sources:["PW; Highway; Traffic Flow Characteristics, Traffic Signal Design and Traffic Engineering (class notes, DPP)","Numbers in qa/act13_checks.py"]
});
