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
theory:`<h4>Development and classification</h4>
<p>Plans: Jayakar Committee (1927), Nagpur Plan (1943), Bombay Plan (1961), Lucknow Plan (1981); programmes NHDP, PMGSY (rural roads), Bharatmala (current programme details change; check official sources). Classification: expressways, national highways, state highways, major and other district roads, village roads; urban: arterial, sub-arterial, collector, local. Patterns: rectangular, radial, hexagonal, star-and-grid.</p>
<h4>Alignment</h4>
<p>Requirements: short, easy, safe, economical. Controls: obligatory points (bridge sites, towns, passes; points to avoid), traffic, geometric design (gradients, curves), economics, terrain, drainage, stability (avoid landslide-prone slopes), monotony. Hill roads: ruling gradient, hairpin bends, avoiding unstable slopes. Surveys: map study, reconnaissance, preliminary (with alternatives), final location and detailed survey (Act 2).</p>
<h4>Drainage</h4>
<p>Surface: camber, side drains, catch-water drains on hill roads; cross-drainage: culverts and causeways sized for the design flood (11.3); subsurface: lowering the water table and intercepting seepage below the pavement (subgrade must stay dry).</p>
<p class="trap"><b>Exam traps.</b> Nagpur plan: star-and-grid pattern; Lucknow plan: 20-year targets. Obligatory points can be points to pass through or to avoid.</p>`,
solved:[
{t:"How long must a hill road be?",level:"basic",given:"The new road must climb 120 m to the ridge; ruling gradient for mountainous terrain 1 in 20 (5 %, IRC as given in the PW notes).",req:"Minimum length of climb.",assume:"Uniform ruling gradient.",eq:"L = rise × 20",rows:[["L","120 × 20","2.4 km"]],answer:"At least 2.4 km of climbing road, more with hairpins and grade compensation on curves.",meaning:"Gradient, not distance on the map, sets the length of hill roads.",mistakes:"Ignoring that curves need flatter gradients."}],
apply:`<div class="apply">
<p><span class="tag rec">Good practice</span>Keep the formation level above the high flood level with freeboard; provide culverts at every natural drainage line (11.3); IRC guidelines (not on disk) for drainage and alignment.</p>
<p><span class="tag acad">Academic simplification</span>Alignment choice is a multi-criteria decision; cost–benefit and environmental impact (12.11) are part of it.</p></div>`,
code:[],
stops:`The road was not "in the water's way" by bad luck; it blocked a drainage line whose flood flow could be computed, and its culvert was too small for it.`,
practice:[
{level:"basic",q:"The Nagpur Road Plan proposed which road pattern?",o:["Radial","Star and grid","Rectangular","Hexagonal"],a:1,w:"1943 plan."},
{level:"basic",q:"PMGSY is concerned with:",o:["Expressways","Rural roads","Railway sidings","Ports"],a:1,w:"All-weather rural connectivity."},
{level:"pre",q:"The final location survey fixes:",o:["Only the general route","The centreline and detailed data for design","Traffic volume","Land prices"],a:1,w:"Last stage."},
{level:"pre",q:"Catch-water drains are used on:",o:["Plain roads","Hill roads","Runways","Rail yards"],a:1,w:"Intercept hill-side runoff."},
{level:"pre",q:"An obligatory point to avoid would be:",o:["A bridge site","A religious place or unstable slope","A town to be served","A mountain pass"],a:1,w:"Negative control."},
{level:"main",ar:true,q:"Assertion (A): A road alignment should be kept above the highest flood level where possible. Reason (R): Saturated subgrades and overtopping cause rapid pavement failure.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"Drainage."}],
remember:["Plans: Jayakar 1927, Nagpur 1943, Bombay 1961, Lucknow 1981.","Short, easy, safe, economical.","Controls: obligatory points, traffic, geometrics, economics, terrain, drainage.","Surveys: map, reconnaissance, preliminary, final location.","Water: camber, side drains, culverts, subsurface drains."],
formulas:[["Hill road length","L ≥ rise × (1/ruling gradient)"]],
sources:["PW; Highway; Highway Development and Construction (class notes, DPP)","Numbers in qa/act13_checks.py"]
});

NAGAR.q(13,{
t:"Why did the bus leave the hill road at that curve?",short:"Geometric design",
sub:"Cross-section elements; sight distances: SSD, OSD, ISD; horizontal curves: superelevation, friction, maximum speed; extra widening; transition curves; set-back; vertical curves: summit and valley",
builds:`<a href="#act1-q4">1.4 Friction</a>, 2 Curves`,leads:`<a href="#act13-q6">13.6 Traffic</a>`,
walk:{photo:"a13-hairpin",place:"The sharp curve above the ghat",sk:"bend",why:["poor engineering"],sees:"On the hill road above the ghat, a crushed railing marks where a bus left the road. The curve is sharp and flat (no superelevation), hidden behind a rock cutting, and comes after a long straight where drivers speed."},
talk:[
["n","The sharp curve, a broken railing and a drop to the trees below."],
["d","The driver went too fast. Isn't that his fault?"],
["v","Partly. But the road invited it: a long straight, then a sharp curve with no banking and a rock that hid it. A well-designed road tells the driver the truth about the curve ahead, banks it for the design speed, and gives enough sight distance to stop."],
["d","So geometry can forgive mistakes, or punish them."],
["v","Let's compute what this curve needed."]],
feeling:`<p>A vehicle on a curve needs a sideways force towards the centre; it comes from banking (superelevation) and tyre friction. Sight distance must be at least the distance to perceive, react and brake. Transitions ease the change from straight to curve; vertical curves smooth crests and sags so that drivers can see over them and feel no jolt.</p>`,
voice:{who:"The curve speaks",text:`<p>I am sharp, flat and hidden. Drivers meet me at the speed of the long straight behind me and find me too late. Bank me, warn of me, cut back the rock so they can see me.</p>`},
theory:`<h4>Sight distances (IRC values as in PW notes)</h4>
<ul class="plain"><li>SSD = vt + v²/[2g(f ± 0.01n)] (t = 2.5 s, f ≈ 0.35–0.40 depending on speed; n % gradient).</li>
<li>OSD (two-way) = d<sub>1</sub> + d<sub>2</sub> + d<sub>3</sub> = v<sub>b</sub>t + (v<sub>b</sub>T + 2s) + vT, s = 0.7v<sub>b</sub> + 6 m, T = √(4s/a).</li>
<li>ISD (intermediate) = 2 × SSD.</li></ul>
<h4>Horizontal curves</h4>
<div class="eq">e + f = v²/(gR) = V²/(127R)<br>design: e = V²/(225R) (75 % speed, no friction), limited to e<sub>max</sub> (7 % plain and rolling, 10 % hills as in PW notes), then check f ≤ 0.15<br>else restrict speed</div>
<ul class="plain"><li>Extra widening W<sub>e</sub> = nl²/(2R) + V/(9.5√R) (mechanical + psychological).</li>
<li>Transition length: L = v³/(CR), C = 80/(75 + V) (0.5–0.8 m/s³); also by rate of introducing superelevation and by IRC empirical formula; adopt the largest.</li>
<li>Set-back distance m = R − (R − d)cos(S/[2(R − d)]), the angle in radians (S < L<sub>c</sub>).</li></ul>
<h4>Vertical curves</h4>
<p>Summit (L &gt; S): L = NS²/[2(√H + √h)²] (= NS²/4.4 for SSD with H = 1.2 m, h = 0.15 m); valley: headlight sight distance L = NS²/(1.5 + 0.035S) (L &gt; S) and comfort L = 2√(Nv³/C); deviation angle N = algebraic difference of grades.</p>
<p class="trap"><b>Exam traps.</b> Use (f − 0.01n) for descending grades. e = V²/225R is a design step, not a law. Mechanical widening uses wheelbase l and number of lanes n.</p>`,
deriv:[{t:"Superelevation and friction",open:true,steps:["On a banked curve, resolve forces along the bank: centrifugal mv²/R cos θ balanced by W sin θ plus friction f(W cos θ + mv²/R sin θ).","For small θ, tan θ = e, and neglecting small products: v²/(gR) = (e + f)/(1 − ef) ≈ e + f.","In km/h: V²/(127R) = e + f."],res:"e + f = V²/(127R)"}],
sim:{name:"curve",title:"bank the curve",cap:"Superelevation and friction on a horizontal curve: design speed, radius and superelevation limit. See whether friction demand exceeds 0.15 and the speed that must be posted."},
solved:[
{t:"What the curve needed",level:"main",given:"Design speed 80 km/h; radius 200 m; e<sub>max</sub> 0.07; f ≤ 0.15; two-lane road, wheelbase 6 m.",req:"Superelevation, friction demand, safe speed, extra widening.",assume:"IRC design steps (PW notes).",eq:"e = V²/225R<br>f = V²/127R − e",rows:[["e (75 % speed)","80²/(225 × 200)","0.142 > 0.07 → use 0.07"],["f required","80²/(127 × 200) − 0.07","0.182 > 0.15 ✗"],["Allowable speed","√(127 × 200 × 0.22)","74.8 km/h: post 70–75 km/h"],["Extra widening","2 × 6²/(2 × 200) + 80/(9.5√200)","0.18 + 0.60 = 0.78 m"]],answer:"Bank at 7 %, widen by about 0.8 m, and limit speed to about 75 km/h with signs well before the curve.",meaning:"The flat, unsigned curve demanded friction no tyre could reliably give.",mistakes:"Using e = 0.142 beyond the maximum."},
{t:"PW sight-distance and transition numbers",level:"pre",given:"(a) 120 km/h, f 0.37, 5 % up gradient, t 2.5 s. (b) Vehicle stops in 3 s leaving 11.2 m of skid. (c) Spot speeds 60–70 (12), 70–80 (18), 80–90 (30), 90–100 (10); design for the mode, f 0.35, t 2.4 s. (d) Transition for 82 km/h, R 200 m (centrifugal criterion).",req:"(a) SSD; (b) f; (c) SSD; (d) length.",assume:"Uniform deceleration.",eq:"SSD = vt + v²/2g(f + 0.01n)",rows:[["(a)","33.33 × 2.5 + 33.33²/(2g × 0.42)","218.3 m"],["(b) v, f","2 × 11.2/3 = 7.47 m/s; (7.47/3)/g","0.254"],["(c) mode","80 + 12/32 × 10","83.75 km/h"],["(c) SSD","0.278 × 83.75 × 2.4 + 83.75²/(254 × 0.35)","134.7 m"],["(d) C, L","80/157 = 0.51; 22.78³/(0.51 × 200)","115.9 → 120 m"]],answer:"218.3 m; 0.254; 134.7 m; 120 m (PW keys).",meaning:"Upgrades help braking; downgrades hurt.",mistakes:"(b) taking v = s/t (that is the average speed)."},
{t:"A crest on the hill road (PW sheet)",level:"pre",given:"+3 % meets −2.5 %; VPI at chainage 1000 m, level 100 m; SSD 180 m.",req:"Length and the VPC and VPT.",assume:"L > S; IRC heights (NS²/4.4).",eq:"L = NS²/4.4",rows:[["N","0.03 + 0.025","0.055"],["L","0.055 × 180²/4.4","405 m (> 180 ✓)"],["VPC","1000 − 202.5; 100 − 0.03 × 202.5","(797.5 m, 93.925 m)"],["VPT","1000 + 202.5; 100 − 0.025 × 202.5","(1202.5 m, 94.94 m)"]],answer:"405 m; VPC (797.5, 93.925), VPT (1202.5, 94.94) (PW key).",meaning:"A short crest hides the road beyond from a driver's eye.",mistakes:"Using L < S formula without checking."}],
apply:`<div class="apply">
<p><span class="tag rec">Good practice</span>Consistency of design speed along a route (no sharp curve after a long straight); advance warning signs and chevrons; cut back slopes for set-back distance; crash barriers at drops.</p>
<p><span class="tag acad">Academic simplification</span>Point-mass vehicle; heavy vehicles can overturn before sliding if their centre of gravity is high.</p></div>`,
code:[],
stops:`The curve does not "punish"; it demands a lateral friction coefficient V²/127R − e, and when that exceeds what tyres can supply, the vehicle slides outward.`,
practice:[
{level:"basic",q:"Equilibrium on a curve: e + f =",o:["V/127R","V²/127R","V²/225R","127R/V²"],a:1,w:"V in km/h."},
{level:"basic",q:"ISD is taken as:",o:["SSD","2 × SSD","OSD","SSD + OSD"],a:1,w:"Intermediate."},
{level:"pre",q:"On a descending gradient, SSD is:",o:["Shorter","Longer","Unchanged","Zero"],a:1,w:"f − 0.01n."},
{level:"pre",q:"Psychological widening on a curve is:",o:["nl²/2R","V/(9.5√R)","l²/R","V²/R"],a:1,w:"Drivers keep a clearance."},
{level:"pre",q:"The length of a summit curve for SSD (L > S) with IRC heights:",o:["NS²/4.4","NS²/9.6","2√(Nv³/C)","NS/2"],a:0,w:"H 1.2 m, h 0.15 m."},
{level:"main",ar:true,q:"Assertion (A): Transition curves are provided between straights and circular curves. Reason (R): They introduce centrifugal force and superelevation gradually.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"Comfort and safety."}],
remember:["SSD = vt + v²/2g(f ± 0.01n); t 2.5 s.","OSD = v_b t + (v_b T + 2s) + vT; s = 0.7 v_b + 6; T = √(4s/a).","e + f = V²/127R; e = V²/225R ≤ e_max; f ≤ 0.15.","W_e = n l²/2R + V/9.5√R.","L_s = v³/(C R), C = 80/(75 + V); summit NS²/4.4."],
formulas:[["SSD","vt + v²/[2g(f ± 0.01n)]"],["Superelevation","e + f = V²/(127R)"],["Transition","L_s = v³/(CR)"],["Summit curve","L = NS²/4.4"]],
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
theory:`<h4>Subgrade and aggregates</h4>
<p>CBR = load at 2.5 mm (or 5 mm) penetration as % of the standard load (1370 kg at 2.5 mm, 2055 kg at 5 mm); plate bearing test (modulus of subgrade reaction k). Aggregate tests: crushing value, Los Angeles abrasion, aggregate impact value, flakiness and elongation indices, soundness, specific gravity and water absorption, stripping (bitumen adhesion).</p>
<h4>Binders</h4>
<p>Bitumen (penetration grades, viscosity grades VG-10 to VG-40), tar, cutback bitumen (RC, MC, SC by solvent), emulsions (RS, MS, SS by setting). Tests: penetration (hardness), ductility, softening point (ring and ball), flash and fire points, viscosity, specific gravity, loss on heating. Modified binders (polymer, crumb rubber); waste plastics in mixes; reclaimed asphalt pavement.</p>
<h4>Marshall mix design</h4>
<div class="eq">V<sub>a</sub> = (G<sub>mm</sub> − G<sub>mb</sub>)/G<sub>mm</sub> × 100<br>VMA = 100 − G<sub>mb</sub>P<sub>s</sub>/G<sub>sb</sub><br>VFB = (VMA − V<sub>a</sub>)/VMA × 100</div>
<p>Optimum binder content from stability, flow, density and air voids (typically about 4 % voids).</p>
<p class="trap"><b>Exam traps.</b> Penetration measures hardness (higher = softer). Ductility measures adhesion and elongation. Rapid-setting emulsions for surface dressing; slow-setting for mixes with fines.</p>`,
solved:[
{t:"The mix that bled",level:"main",given:"Marshall specimen: G<sub>mb</sub> 2.35, G<sub>mm</sub> 2.45; aggregate bulk specific gravity 2.65; binder 5.5 % by mix.",req:"Air voids, VMA, VFB.",assume:"P<sub>s</sub> = 94.5 % aggregate.",eq:"air voids = (G<sub>mm</sub> − G<sub>mb</sub>)/G<sub>mm</sub> × 100<br>VMA = 100 − G<sub>mb</sub> P<sub>s</sub>/G<sub>sb</sub><br>VFB = (VMA − air voids)/VMA × 100",rows:[["V<sub>a</sub>","(2.45 − 2.35)/2.45 × 100","4.1 %"],["VMA","100 − 2.35 × 94.5/2.65","16.2 %"],["VFB","(16.2 − 4.1)/16.2 × 100","74.8 %"]],answer:"Va 4.1 %, VMA 16.2 %, VFB 75 %: a sound mix. The bleeding road's mix, with more binder, had voids near zero and VFB near 100 %.",meaning:"Air voids are the mix's room to breathe in the heat.",mistakes:"Using G<sub>mm</sub> in the VMA formula."},
{t:"Subgrade strength (PW sheet)",level:"pre",given:"Loads 79 kg at 2.5 mm and 113 kg at 5 mm penetration.",req:"CBR.",assume:"Standard loads 1370 and 2055 kg.",eq:"CBR = test/standard × 100",rows:[["2.5 mm","79/1370","5.77 %"],["5 mm","113/2055","5.50 %"],["CBR","higher (2.5 mm value)","5.77 %"]],answer:"5.77 % (PW key).",meaning:"A weak subgrade: the pavement above must be thick (13.4).",mistakes:"Taking the 5 mm value without repeating the test."}],
apply:`<div class="apply">
<p><span class="tag rec">Good practice</span>Job-mix formula from Marshall design; plant calibration; binder content checked by extraction tests; viscosity-grade bitumen chosen for the climate (IS 73, not on disk).</p>
<p><span class="tag acad">Academic simplification</span>Marshall is empirical; performance-based (Superpave) methods test rutting and fatigue directly.</p></div>`,
code:[],
stops:`The road does not "melt" from sun alone; excess binder with no void space is pushed to the surface by thermal expansion and traffic, a volumetric fact.`,
practice:[
{level:"basic",q:"Penetration test on bitumen measures:",o:["Ductility","Hardness (consistency)","Softening point","Viscosity directly"],a:1,w:"Depth in 0.1 mm."},
{level:"basic",q:"Standard load at 2.5 mm penetration in the CBR test:",o:["1370 kg","2055 kg","1000 kg","500 kg"],a:0,w:"Crushed stone standard."},
{level:"pre",q:"Los Angeles test measures:",o:["Impact","Abrasion","Crushing","Shape"],a:1,w:"Rotating drum with balls."},
{level:"pre",q:"Bleeding of bituminous surfaces is caused mainly by:",o:["Too little binder","Excess binder or low voids","High aggregate strength","Cold weather"],a:1,w:"Voids filled."},
{level:"pre",q:"Emulsions for surface dressing should be:",o:["Slow setting","Medium setting","Rapid setting","Cutback"],a:2,w:"Break quickly on stone."},
{level:"main",ar:true,q:"Assertion (A): A bituminous mix is designed with a few per cent of air voids. Reason (R): Voids allow for further compaction by traffic and expansion of binder without bleeding.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"About 4 %."}],
remember:["CBR standards 1370 kg (2.5 mm), 2055 kg (5 mm).","Aggregate tests: crushing, LA abrasion, impact, shape, soundness, stripping.","Binder tests: penetration, ductility, softening point, flash/fire, viscosity.","V_a = (G_mm − G_mb)/G_mm; VMA = 100 − G_mb P_s/G_sb; VFB = (VMA − V_a)/VMA.","Optimum binder at ~4 % voids."],
formulas:[["Air voids","V_a = (G_mm − G_mb)/G_mm × 100"],["VMA","100 − G_mb P_s/G_sb"],["VFB","(VMA − V_a)/VMA × 100"],["CBR","test load/standard load × 100"]],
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
theory:`<h4>Layers and stresses</h4>
<p>Surface (bituminous), base (WMM, bituminous base), sub-base (GSB, drainage and filter), subgrade (compacted soil). Stresses spread with depth (Boussinesq, Burmister layered theory). ESWL for dual wheels: equals one wheel load at depth d/2, twice at 2S, log-linear between (Boyd and Foster).</p>
<h4>Design traffic</h4>
<div class="eq">N = 365A[(1 + r)<sup>n</sup> − 1]/r × D × F (standard axles)<br>EALF = (W/W<sub>s</sub>)⁴</div>
<p>A: commercial vehicles per day at the start of design life; r growth rate; n design life (years); D lane distribution factor (two-lane two-way: 0.5 as taught); F vehicle damage factor from axle load surveys (Σ fractions × (axle load/standard)⁴, standard single axle 80 kN; tandem and tridem standards larger).</p>
<h4>IRC 37 approach (as in PW notes; code not on disk)</h4>
<p>Mechanistic–empirical: limit horizontal tensile strain at the bottom of the bituminous layer (fatigue) and vertical compressive strain at the top of the subgrade (rutting) for the design msa; subgrade modulus from CBR; design charts and catalogues give layer thicknesses. Older CBR method: thickness from CBR and traffic curves.</p>
<p class="trap"><b>Exam traps.</b> The fourth-power law: 2 × load → 16 × damage. VDF is per commercial vehicle, from axle load surveys. Only commercial vehicles (above 3 t) are counted.</p>`,
solved:[
{t:"The quarry highway's design traffic",level:"main",given:"Axle spectrum (single axles): 20–60 kN 30 %, 60–100 kN 35 %, 100–140 kN 25 %, 140–180 kN 10 %; 2000 commercial vehicles/day at opening; growth 5 %; design life 15 years; two-lane two-way (D = 0.5).",req:"VDF; cumulative standard axles.",assume:"Mid-class loads; standard axle 80 kN; one axle per vehicle in the spectrum (as the PW question).",eq:"N = 365A[(1 + r)<sup>n</sup> − 1]/r × D × F",rows:[["VDF","0.3(40/80)⁴ + 0.35(80/80)⁴ + 0.25(120/80)⁴ + 0.1(160/80)⁴","3.23 (PW key)"],["Growth factor","(1.05¹⁵ − 1)/0.05","21.58"],["N","365 × 2000 × 21.58 × 0.5 × 3.23","25.4 msa"]],answer:"About 25 million standard axles.",meaning:"If trucks run at double legal load, each heavy axle counts as 16; the same pavement's life is consumed several times faster.",mistakes:"Counting all vehicles including cars."}],
apply:`<div class="apply">
<p><span class="tag rec">Good practice</span>Weigh-in-motion checks and enforcement of legal axle limits; design from axle load surveys; good drainage of sub-base; timely overlays (13.7).</p>
<p><span class="tag acad">Academic simplification</span>The fourth-power law is an empirical average from the AASHO road test.</p></div>`,
code:[],
stops:`The road was not "hurt" emotionally; fatigue damage accumulates per load repetition in proportion to (load)⁴ approximately, and when the sum reaches its capacity, cracks appear.`,
practice:[
{level:"basic",q:"The standard axle load in Indian pavement design is:",o:["40 kN","80 kN","120 kN","160 kN"],a:1,w:"8.16 t single axle."},
{level:"basic",q:"Doubling an axle load increases its damage roughly:",o:["2 ×","4 ×","8 ×","16 ×"],a:3,w:"Fourth power."},
{level:"pre",q:"The two critical strains in IRC 37 design are:",o:["Shear in base and surface","Horizontal tensile at bottom of bituminous layer and vertical compressive on subgrade","Temperature and moisture","Bearing and punching"],a:1,w:"Fatigue and rutting."},
{level:"pre",q:"VDF is obtained from:",o:["Traffic volume count","Axle load survey","CBR test","Benkelman beam"],a:1,w:"Weighing axles."},
{level:"pre",q:"ESWL for dual wheels at depth greater than 2S equals:",o:["One wheel load","Twice the wheel load","Half","Zero"],a:1,w:"Acts as one combined load."},
{level:"main",ar:true,q:"Assertion (A): Overloaded trucks greatly shorten pavement life. Reason (R): Pavement damage increases roughly with the fourth power of axle load.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"AASHO."}],
remember:["N = 365A[(1 + r)^n − 1]/r × D × F.","EALF = (W/80)⁴.","VDF from axle load survey; LDF two-lane 0.5.","IRC 37: fatigue (ε_t) and rutting (ε_v).","ESWL: P at d/2, 2P at 2S."],
formulas:[["Cumulative axles","N = 365A[(1 + r)^n − 1]D F/r"],["Equivalence","EALF = (W/Ws)⁴"]],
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
theory:`<h4>Stiffness</h4>
<div class="eq">l = [Eh³/(12(1 − μ²)k)]<sup>1/4</sup></div>
<p>k from the plate bearing test (75 cm plate; reading at 1.25 mm settlement).</p>
<h4>Load stresses (Westergaard)</h4>
<p>Corner: σ<sub>c</sub> = (3P/h²)[1 − (a√2/l)<sup>0.6</sup>] (modified by Kelley; edge and interior formulas give lower stresses for the same load). Equivalent radius of resisting section b for small a.</p>
<h4>Temperature and friction</h4>
<ul class="plain"><li>Warping: interior σ = (EαΔT/2)[(C<sub>x</sub> + μC<sub>y</sub>)/(1 − μ²)]; edge CEαΔT/2; corner (EαΔT/[3(1 − μ)])√(a/l) (Bradbury C from L/l).</li>
<li>Frictional (seasonal contraction): friction on half the slab, γhLf/2 for each metre of width, divided by the thickness h: σ = γLf/2 (at mid-slab, L slab length).</li>
<li>Critical combinations: summer midday (edge: load + warping − friction), winter (edge: load + warping + friction), night (corner: load + warping).</li></ul>
<h4>Joints</h4>
<p>Expansion (with dowels, filler), contraction (sawn, every 4.5 m or so), construction, longitudinal (tie bars), warping joints. Dowel bars transfer load in shear across transverse joints; tie bars hold longitudinal joints closed.</p>
<p class="trap"><b>Exam traps.</b> Corner warping uses √(a/l). Friction stress is maximum at mid-slab. Dowels at transverse joints, tie bars at longitudinal joints.</p>`,
solved:[
{t:"The bypass slab at night (PW sheet)",level:"main",given:"h = 30 cm; E = 3.5 × 10⁵ kg/cm²; μ = 0.15; α = 10⁻⁵/°C; k = 7.6 kg/cm³; loaded radius a = 16 cm; temperature differential 0.5 °C per cm (ΔT = 15 °C); wheel load 5100 kg.",req:"l; corner warping stress; corner load stress.",assume:"Westergaard corner formulas.",eq:"l = [Eh³/12(1 − μ²)k]<sup>1/4</sup>",rows:[["l","[3.5 × 10⁵ × 27 000/(12 × 0.9775 × 7.6)]<sup>1/4</sup>","101.5 cm"],["Corner warping","[3.5 × 10⁵ × 10⁻⁵ × 15/(3 × 0.85)]√(16/101.5)","8.2 kg/cm² (PW key)"],["Corner load","a√2 = 16 × 1.414 = 22.6: (3 × 5100/30²)[1 − (22.6/101.5)<sup>0.6</sup>]","10.1 kg/cm²"],["Night total","8.2 + 10.1","18.3 kg/cm²"]],answer:"About 18 kg/cm² at the corner at night, about 40–45 % of the flexural strength of ordinary paving concrete (about 40–45 kg/cm²): at that stress ratio repeated wheel loads begin to cause fatigue damage. With lost support, the stress is much higher.",meaning:"Dowels and sealed joints halve the corner's problem.",mistakes:"Using ΔT per cm instead of the total."},
{t:"Seasonal friction at mid-slab",level:"basic",given:"Slab length 5 m; concrete 2400 kg/m³ (0.0024 kg/cm³); coefficient of subgrade friction 1.5.",req:"Frictional stress.",assume:"σ = γ(L/2)f.",eq:"σ = γ(L/2)f",rows:[["σ","0.0024 × 250 × 1.5","0.9 kg/cm²"]],answer:"0.9 kg/cm² (small, but it sets contraction joint spacing for plain slabs).",meaning:"Longer slabs need steel or closer joints.",mistakes:"Using full length instead of half."}],
apply:`<div class="apply">
<p><span class="tag rec">Good practice</span>Dowel bars at transverse joints, tie bars at longitudinal joints; joint sealing; a dry lean concrete or granular base with drainage; IRC 58 (not on disk) for design.</p>
<p><span class="tag acad">Academic simplification</span>Westergaard assumes full contact on a dense liquid foundation; loss of support is not in the formula.</p></div>`,
code:[],
stops:`The corner is not "lonely"; its stress is high because support exists on only one quadrant, which the √(a/l) and corner formulas express.`,
practice:[
{level:"basic",q:"The critical load position for a slab with no load transfer at joints is often:",o:["Interior","Edge","Corner","Centre"],a:2,w:"Least support."},
{level:"basic",q:"Dowel bars are provided at:",o:["Longitudinal joints","Transverse joints","Both equally","Neither"],a:1,w:"Load transfer."},
{level:"pre",q:"Radius of relative stiffness increases with:",o:["Larger k","Thicker slab","Smaller E","Larger μ only"],a:1,w:"h<sup>3/4</sup>."},
{level:"pre",q:"Frictional stress in a concrete slab is maximum at:",o:["Slab ends","Mid-slab","Corners","Joints"],a:1,w:"Restrained length L/2."},
{level:"pre",q:"Night-time critical stress combination is at:",o:["Edge with friction","Corner with warping","Interior","Joint only"],a:1,w:"Curl down at corners."},
{level:"main",ar:true,q:"Assertion (A): Contraction joints are cut in plain concrete pavements. Reason (R): They control the location of shrinkage and thermal cracks.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"Planned weakness."}],
remember:["l = [Eh³/12(1 − μ²)k]^1/4.","Corner load: (3P/h²)[1 − (a√2/l)^0.6].","Corner warping: EαΔT√(a/l)/[3(1 − μ)].","Friction: γLf/2.","Dowels transverse; tie bars longitudinal."],
formulas:[["Relative stiffness","l = [Eh³/(12(1 − μ²)k)]^0.25"],["Corner load stress","σ_c = (3P/h²)[1 − (a√2/l)^0.6]"],["Corner warping","σ = EαΔT√(a/l)/[3(1 − μ)]"],["Friction","σ = γLf/2"]],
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
theory:`<h4>Traffic studies</h4>
<p>Volume counts (manual, automatic), PCU conversion; spot speeds (time-mean vs space-mean speed; 85th percentile for limits, 98th for design, 15th for minimum); journey time (moving-car method: q = (x + y)/(t<sub>a</sub> + t<sub>w</sub>)); O–D surveys; parking (accumulation, turnover); accident studies (collision and condition diagrams).</p>
<h4>Flow relations (Greenshields)</h4>
<div class="eq">v = v<sub>f</sub>(1 − k/k<sub>j</sub>)<br>q = kv<br>q<sub>max</sub> = v<sub>f</sub>k<sub>j</sub>/4 at k = k<sub>j</sub>/2, v = v<sub>f</sub>/2</div>
<p>Headways: Poisson arrivals P(n) = (λt)ⁿe<sup>−λt</sup>/n!; exponential headways P(h ≥ t) = e<sup>−λt</sup>. Capacity and level of service A–F.</p>
<h4>Intersections and signals</h4>
<p>Conflict points: a 4-arm, two-way junction has 32 (16 crossing, 8 merging, 8 diverging). Channelisation; rotaries (Wardrop's capacity formula; weaving sections). Webster optimum cycle C<sub>0</sub> = (1.5L + 5)/(1 − Y), Y = Σy<sub>i</sub> (critical flow ratios q/s), effective green split in proportion to y<sub>i</sub>. Pedestrian crossing time; warrants for signals. Road safety: 4 E's (engineering, enforcement, education, emergency care); signs (regulatory, warning, informatory) and markings; ITS.</p>
<p class="trap"><b>Exam traps.</b> Space-mean speed ≤ time-mean speed. q<sub>max</sub> at half the jam density. Webster's L is total lost time per cycle.</p>`,
deriv:[{t:"Maximum flow (Greenshields)",open:true,steps:["q = kv = v<sub>f</sub>(k − k²/k<sub>j</sub>).","dq/dk = v<sub>f</sub>(1 − 2k/k<sub>j</sub>) = 0 → k = k<sub>j</sub>/2.","q<sub>max</sub> = v<sub>f</sub>(k<sub>j</sub>/2)(1/2)."],res:"q_max = v_f k_j/4"}],
sim:{name:"webster",title:"time the junction",cap:"Webster's optimum cycle for a two-phase signal: change the critical flow ratios and the lost time. Watch the cycle explode as Y approaches 1."},
solved:[
{t:"Signals for the bus-stand junction",level:"main",given:"Two phases; critical flow ratios 0.35 (main road) and 0.25 (cross road); total lost time 8 s per cycle. Road's free speed 80 km/h, jam density 120 veh/km.",req:"Optimum cycle, green times; road capacity (Greenshields).",assume:"Webster; Greenshields.",eq:"C<sub>0</sub> = (1.5L + 5)/(1 − Y)",rows:[["Y","0.35 + 0.25","0.60"],["C<sub>0</sub>","(1.5 × 8 + 5)/0.4","42.5 s → 43 s"],["Effective green","42.5 − 8","34.5 s"],["g<sub>1</sub>, g<sub>2</sub>","34.5 × 0.35/0.6; × 0.25/0.6","20.1 s, 14.4 s"],["q<sub>max</sub>","80 × 120/4","2400 veh/h at 40 km/h"]],answer:"A 43 s cycle with about 20 s and 14 s of effective green; the approach roads carry up to 2400 veh/h each.",meaning:"As Y nears 1 (demand near capacity), the cycle grows without limit: then the junction needs more lanes or a flyover.",mistakes:"Using actual green instead of effective green."},
{t:"A gap for pedestrians",level:"basic",given:"Traffic 360 veh/h on a lane (random arrivals).",req:"Probability of a gap of at least 10 s.",assume:"Exponential headways.",eq:"P(h ≥ t) = e<sup>−λt</sup>",rows:[["λ","360/3600","0.1 per s"],["P","e<sup>−1</sup>","0.37"]],answer:"About 37 % of gaps are 10 s or longer.",meaning:"Children need marked, signalled crossings where gaps are rare.",mistakes:"Using a uniform headway."}],
apply:`<div class="apply">
<p><span class="tag rec">Good practice</span>Signal warrants and timing (IRC 93, not on disk); channelising islands and pedestrian refuges; maintenance of signal heads; enforcement.</p>
<p><span class="tag acad">Academic simplification</span>Greenshields' linear speed–density model; mixed Indian traffic needs PCU and lane-less models.</p></div>`,
code:[],
stops:`The junction does not "refuse"; conflicting movements occupying the same space need a rule (time or space separation), and without one, flow collapses toward zero.`,
practice:[
{level:"basic",q:"Fundamental relation of traffic flow:",o:["q = k/v","q = kv","q = v/k","q = k + v"],a:1,w:"Flow = density × speed."},
{level:"basic",q:"Number of conflict points at a 4-arm two-way unsignalised intersection:",o:["16","24","32","48"],a:2,w:"16 + 8 + 8."},
{level:"pre",q:"Greenshields: maximum flow occurs at a density of:",o:["k<sub>j</sub>","k<sub>j</sub>/2","k<sub>j</sub>/4","0"],a:1,w:"Derived above."},
{level:"pre",q:"Webster's optimum cycle for L = 10 s and Y = 0.5:",o:["20 s","40 s","50 s","60 s"],a:1,w:"(15 + 5)/0.5."},
{level:"pre",q:"Speed limits are usually set at the:",o:["15th percentile","50th percentile","85th percentile","98th percentile"],a:2,w:"Most drivers comply."},
{level:"main",ar:true,q:"Assertion (A): Space-mean speed is less than or equal to time-mean speed. Reason (R): Time-mean speed weights faster vehicles more, since more of them pass a point in a given time.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"vt = vs + σ²/vs."}],
remember:["q = k v; v = v_f(1 − k/k_j); q_max = v_f k_j/4.","Poisson arrivals; P(h ≥ t) = e^(−λ t).","32 conflict points (4-arm).","C_0 = (1.5L + 5)/(1 − Y); green ∝ y_i.","Speeds: 15th, 85th, 98th percentiles."],
formulas:[["Flow","q = k v"],["Greenshields capacity","q_max = v_f k_j/4"],["Webster","C_0 = (1.5L + 5)/(1 − Y)"],["Headway","P(h ≥ t) = e^(−λt)"]],
sources:["PW; Highway; Traffic Flow Characteristics, Traffic Signal Design and Traffic Engineering (class notes, DPP)","Numbers in qa/act13_checks.py"]
});
