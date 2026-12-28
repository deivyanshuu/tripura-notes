/* Act 2 · chapters 2.6–2.10. Numbers: _build/curriculum/qa/act2_checks.py */
NAGAR.q(2,{
t:"How do we draw Tripura's first honest map?",short:"Plane table surveying and map making",
sub:"Plane table and accessories · setting up and orientation · radiation, intersection, traversing, resection · two- and three-point problems · errors · maps, scales and toposheets",
builds:`<a href="#act2-q3">2.3</a>`,leads:`<a href="#act2-q7">2.7 Photogrammetry</a>`,
walk:{place:"The ghat, with a drawing board",sk:"map",why:["poor planning"],sees:"On the ghat, Deivyanshuu sets up a drawing board on a tripod. The town's three old maps disagree about where the lanes run; one even shows a pond that was filled thirty years ago."},
talk:[
["n","Early morning on the ghat. A board, a sheet of paper, a ruler with sights."],
["d","We draw the map right here, in the field?"],
["v","The plane table draws as you look: sight each object, draw the ray, and where rays from two stations cross, the object stands. No notebook of numbers to copy wrongly later. It is slow, but you see mistakes at once."],
["d","And to find where I am standing?"],
["v","Resection: sight three known points and let the board tell you."]],
feeling:`<p>Plane tabling makes the map in the field: the board is set level and oriented, and rays to objects are drawn with an alidade. Positions come from radiation (ray plus measured distance), intersection (rays from two stations), traversing, or resection (locating the table's own position from known points: the three-point problem).</p>`,
voice:{who:"The plane table speaks",text:`<p>I am a map that grows while you watch. Point me true, and every line I draw is the world in small. Turn me wrong, and every line lies the same way.</p>`},
theory:`<h4>Equipment and setting up</h4>
<p>Board, tripod, alidade (plain or telescopic), spirit level, trough compass, plumbing fork, drawing sheet. Setting up: levelling, centring (plumbing fork), orientation (by back-sighting along a drawn line, or by compass).</p>
<h4>Methods</h4>
<ul class="plain"><li>Radiation (from one station, distances measured); intersection (rays from two stations; good for inaccessible points); traversing; resection.</li>
<li>Three-point problem (locate the station from three known points): mechanical (tracing paper), graphical (Bessel's method), trial and error (Lehmann's rules; triangle of error). Two-point problem (two known points, an auxiliary station).</li></ul>
<h4>Errors and maps</h4>
<p>Instrumental, orientation, plotting and centring errors. Scales (RF, plain, diagonal, vernier); Survey of India toposheets (1:250 000, 1:50 000, 1:25 000), conventional signs.</p>
<p class="trap"><b>Exam traps.</b> Lehmann's rule: the true point is on the same side of all three rays; inside the triangle of error if the station is within the great triangle. Plane tabling is unsuitable in wet, windy weather and for high accuracy.</p>`,
solved:[],
apply:`<div class="apply">
<p><span class="tag rec">Good practice</span>Plane table for small-scale detail and quick maps; modern maps from total stations, GNSS and drones tied to control (2.7).</p>
<p><span class="tag acad">Academic simplification</span>Paper shrinkage and drawing accuracy limit plane-table maps.</p></div>`,
code:[],
stops:`The board does not "lie"; a misoriented table rotates every ray by the same angle, a systematic error found by checking a known line.`,
practice:[
{level:"basic",q:"The method of locating a point by rays from two stations is:",o:["Radiation","Intersection","Resection","Traversing"],a:1,w:"Rays cross."},
{level:"basic",q:"Locating the plane table's own position from three known points is the:",o:["Two-point problem","Three-point problem","Orientation","Radiation"],a:1,w:"Resection."},
{level:"pre",q:"Bessel's method solves:",o:["The two-point problem","The three-point problem graphically","Orientation by compass","Levelling"],a:1,w:"Graphical."},
{level:"pre",q:"The most accurate orientation is by:",o:["Trough compass","Back-sighting","Guess","Sun"],a:1,w:"Along a drawn line."},
{level:"pre",q:"Plane tabling is most suitable for:",o:["Large-scale precise surveys","Small-scale mapping of detail","Underground surveys","Hydrographic surveys"],a:1,w:"Fast detail."},
{level:"main",ar:true,q:"Assertion (A): Plane tabling reduces the chance of omitting details. Reason (R): The map is plotted in the field while the ground is in view.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"Advantage."}],
remember:["Level, centre, orient.","Radiation, intersection, traversing, resection.","Three-point: mechanical, Bessel, Lehmann.","Two-point problem.","Toposheets 1:250 000, 1:50 000, 1:25 000."],
formulas:[],
sources:["PW · Surveying · Plane Table (class notes, DPP)"]
});

NAGAR.q(2,{
t:"What does the town look like from the sky?",short:"Photogrammetry, remote sensing, GNSS and field astronomy",
sub:"Aerial and terrestrial photogrammetry · scale of a vertical photograph · relief displacement · flight planning and overlaps · stereoscopy and parallax · remote sensing: spectrum, platforms, resolution · GNSS: principles, segments, DGPS, RTK · field astronomy",
builds:`<a href="#act2-q6">2.6</a>`,leads:`11 Catchments · 13 Alignment`,
walk:{place:"The hill temple's roof",sk:"hospital",why:["poor planning"],sees:"From the hill temple's roof, the whole town lies below: the dry river channels, the encroached ponds, the bare hills. A satellite image of thirty years ago shows a green, wetter town."},
talk:[
["n","The temple roof at dawn, the town spread out below."],
["d","From here I see in a minute what took a week on the ground."],
["v","A camera in the sky sees more. A vertical photograph is a map with distortions: its scale changes with ground height, and tall things lean outward from the centre. Correct for them, and photographs become maps. Satellites see in colours your eyes cannot, and GNSS tells you where you stand within centimetres."],
["d","Then why learn the tape and the level?"],
["v","Because you must know what the instruments are doing, and check them."]],
feeling:`<p>Photogrammetry measures from photographs: a vertical air photo's scale is f/(H − h), varying with terrain height; objects above the datum are displaced radially outward (relief displacement), which, seen in stereo pairs, gives heights. Remote sensing records reflected and emitted radiation in many bands from aircraft and satellites. GNSS fixes position by ranging to satellites.</p>`,
voice:{who:"The satellite speaks",text:`<p>I passed over Tripura every few days for thirty years. I saw the ponds filled, the hills stripped, the river narrowed. Ask me, and I will show you what you did, and where to begin undoing it.</p>`},
theory:`<h4>Photogrammetry</h4>
<div class="eq">Scale S = f/(H − h)<br>relief displacement d = rh/H (r radial distance of the image from the principal point, h height of the object, H flying height above its base)</div>
<p>Flight planning: longitudinal overlap about 60 %, side overlap about 30 %; ground covered per photo L(1 − p<sub>l</sub>) × W(1 − p<sub>w</sub>); number of photographs ≈ area/net ground per photo. Stereoscopy and parallax bar: height differences from parallax differences. Tilted photographs; orthophotos.</p>
<h4>Remote sensing</h4>
<p>EM spectrum (visible, near and thermal infrared, microwave); passive (optical, thermal) and active (radar, LiDAR) sensors; resolutions: spatial, spectral, radiometric, temporal; platforms (aircraft, drones, satellites; Indian IRS, Cartosat, Resourcesat); applications: land use, floods, crops, urban growth; GIS for layering data.</p>
<h4>GNSS and astronomy</h4>
<p>GPS, GLONASS, Galileo, NavIC; space, control and user segments; pseudo-range positioning (four satellites for 3-D plus clock); errors (ionosphere, troposphere, multipath, geometry: DOP); DGPS and RTK for centimetre accuracy. Field astronomy: celestial sphere, coordinate systems, determination of azimuth and latitude by star or sun observations (thin PW coverage: standard concepts).</p>
<p class="trap"><b>Exam traps.</b> Relief displacement is radially outward for objects above the datum and zero at the principal point. Higher flying height gives a smaller scale.</p>`,
solved:[
{t:"Photo scale, relief and flight planning (PW sheet)",level:"main",given:"(a) Altitude 1500 m above MSL, f = 20 cm, terrain at 500 m. (b) Image of a hilltop 96 mm from the principal point; hill 500 m high; flying height 4000 m. (c) Exposures 20 s apart, 1000 m apart on the ground. (d) Scale 1 cm = 100 m, photo 23 × 23 cm, 150 km², overlaps 60 % and 30 %.",req:"(a) Scale; (b) relief displacement; (c) ground speed; (d) photographs.",assume:"Vertical photographs.",eq:"S = f/(H − h); d = rh/H",rows:[["(a)","0.2/1000","1 : 5000"],["(b)","96 × 500/4000","12 mm"],["(c)","1000/20 m/s","180 km/h"],["(d) ground per photo","2300 × 0.4 by 2300 × 0.7","920 m × 1610 m"],["(d) number","150 × 10⁶/(920 × 1610)","101"]],answer:"1:5000; 12 mm; 180 km/h; about 101 photographs (PW keys for a, c, d).",meaning:"The town's old and new photographs, rectified, are the first evidence for flood and planning maps.",mistakes:"(a) using height above MSL instead of above the terrain."}],
apply:`<div class="apply">
<p><span class="tag rec">Good practice</span>Drone surveys with ground control points; satellite images for change detection; RTK GNSS for control, checked against traditional traverses.</p>
<p><span class="tag acad">Academic simplification</span>Vertical photographs assumed; real ones are slightly tilted and need rectification.</p></div>`,
code:[],
stops:`The satellite does not "remember" as a witness would; it stores reflectance values in pixels that we interpret against ground truth.`,
practice:[
{level:"basic",q:"Scale of a vertical photograph:",o:["H/f","f/(H − h)","f × H","(H − h)/f"],a:1,w:"Varies with h."},
{level:"basic",q:"Relief displacement is zero at:",o:["The edges","The principal point","Highest points","Lowest points"],a:1,w:"r = 0."},
{level:"pre",q:"Usual longitudinal overlap in aerial photography:",o:["30 %","60 %","90 %","10 %"],a:1,w:"For stereo."},
{level:"pre",q:"Minimum number of satellites for a 3-D GNSS fix with clock correction:",o:["2","3","4","6"],a:2,w:"x, y, z, t."},
{level:"pre",q:"LiDAR is an example of:",o:["Passive remote sensing","Active remote sensing","Field astronomy","Plane tabling"],a:1,w:"Emits laser pulses."},
{level:"main",ar:true,q:"Assertion (A): Higher flying height reduces relief displacement for the same object. Reason (R): Relief displacement is inversely proportional to flying height.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"d = rh/H."}],
remember:["S = f/(H − h).","d = rh/H (radial, outward).","Overlaps ~60 % / 30 %.","Remote sensing: passive vs active; four resolutions.","GNSS: 4 satellites; DGPS, RTK."],
formulas:[["Photo scale","S = f/(H − h)"],["Relief displacement","d = rh/H"],["Photos","N ≈ A/[L(1 − pl) W(1 − pw)]"]],
sources:["PW · Surveying · Photogrammetry DPP Q5, Q8, Q13, Q16 (typed keys); remote sensing, GNSS and field astronomy thin in PW: standard concepts","Numbers in qa/act2_checks.py"]
});

NAGAR.q(2,{
t:"How do we peg the sharp curve so the road bends gently?",short:"Curves",
sub:"Simple circular curves: elements, degree of curve · setting out by offsets and by deflection angles (Rankine) · compound and reverse curves · transition curves: length, shift · vertical curves",
builds:`<a href="#act2-q3">2.3 Theodolite</a>`,leads:`<a href="#act13-q2">13.2 Geometric design</a> · <a href="#act13-q8">13.8 Railway curves</a>`,
walk:{place:"The sharp curve (13.2)",sk:"bend",why:["poor engineering"],sees:"The sharp curve where the bus left the road was pegged by eye years ago: its radius varies along the bend, tightening suddenly near the rock."},
talk:[
["n","The sharp curve again, now with a theodolite set at the point where the curve begins."],
["d","The road is being realigned on a true circle of 600 m. How do we put it on the ground?"],
["v","From the tangent point, turn deflection angles and measure chords: each peg falls exactly on the circle. A curve set by eye wanders; a curve set by Rankine's method does not."],
["d","And the transition before it?"],
["v","Shifts the circle inward and eases into it. Let's compute the pegs."]],
feeling:`<p>A simple circular curve joins two straights meeting at the point of intersection with deflection angle Δ. Its elements (tangent length, curve length, external distance, mid-ordinate, long chord) follow from R and Δ. It is set out by offsets from the tangents or chords, or by deflection angles from the tangent point (Rankine's method). Transitions and vertical curves are set out similarly.</p>`,
voice:{who:"The curve speaks",text:`<p>I was drawn by a hand and a guess. My radius shrinks where you least expect it. Set me with angles and chords, and I will bend the same all the way round.</p>`},
theory:`<h4>Simple curve elements</h4>
<div class="eq">T = R tan(Δ/2)<br>L = πRΔ/180<br>E = R[sec(Δ/2) − 1]<br>M = R[1 − cos(Δ/2)]<br>long chord = 2R sin(Δ/2)</div>
<p>Degree of curve: angle subtended by a 30 m (or 20 m) chord or arc; R ≈ 1719/D (30 m arc) or 1146/D (20 m). Chainages: PC = PI − T; PT = PC + L.</p>
<h4>Setting out</h4>
<p>Linear methods: offsets from the long chord, from tangents (radial or perpendicular), successive bisection, from chords produced. Angular: Rankine's deflection angles δ = 1718.9c/R minutes (c chord length), cumulative; two-theodolite method; total station coordinates.</p>
<h4>Compound, reverse, transition, vertical</h4>
<p>Compound (two radii, same direction), reverse (opposite directions; avoided on fast roads). Transition (clothoid/cubic spiral): length by rate of change of radial acceleration or superelevation (13.2); shift S = L²/(24R). Vertical curves: parabolic, length from rate of change of grade, RLs by the tangent-offset method.</p>
<p class="trap"><b>Exam traps.</b> Δ is the deflection angle, 180° minus the angle of intersection. Rankine's δ is in minutes. Shift = L²/24R.</p>`,
sim:{name:"curveset",title:"peg the curve",cap:"Simple circular curve set out by Rankine's deflection angles from the tangent point: change R, Δ and the chord, and see the pegs and the angles."},
solved:[
{t:"Setting out the new curve",level:"main",given:"Point of intersection at chainage 1585.60 m; angle of intersection 140° (so Δ = 40°); R = 600 m; 20 m chords; transition 100 m long.",req:"T, L, chainages of PC and PT, deflection angle for a full chord, shift.",assume:"Simple curve with transitions computed separately.",eq:"T = R tan(Δ/2); δ = 1718.9c/R",rows:[["T","600 tan 20°","218.38 m"],["L","600 × 40π/180","418.88 m"],["PC","1585.60 − 218.38","1367.22 m"],["PT","1367.22 + 418.88","1786.10 m"],["δ (20 m chord)","1718.9 × 20/600","57.3′"],["Shift","100²/(24 × 600)","0.69 m"]],answer:"Pegs every 20 m at cumulative deflections of 57.3′; the transition shifts the circle 0.69 m inward.",meaning:"A true 600 m circle lets buses keep 80 km/h with light banking: e + f = 80²/(127 × 600) = 0.084 (13.2).",mistakes:"Using 140° as Δ."},
{t:"Long chord and mid-ordinate (PW sheet)",level:"pre",given:"Two straights meet at 120° (deflection 60°); R = 600 m.",req:"Long chord and mid-ordinate.",assume:"Δ = 60°.",eq:"LC = 2R sin(Δ/2); M = R(1 − cos(Δ/2))",rows:[["LC","2 × 600 × sin 30°","600 m"],["M","600(1 − cos 30°)","80.4 m"]],answer:"600 m and 80.4 m (PW key).",meaning:"Quick checks on a set-out curve.",mistakes:"Mixing the two answers' order."}],
apply:`<div class="apply">
<p><span class="tag rec">Good practice</span>Set curves with theodolite or total station from computed coordinates; check by the external and mid-ordinates; peg transitions before circular arcs.</p>
<p><span class="tag acad">Academic simplification</span>Arc ≈ chord for short chords; for sharp curves use sub-chords.</p></div>`,
code:[],
stops:`The curve does not "shrink"; a curve pegged by eye has no single centre, so its radius varies, and drivers meet the smallest radius unexpectedly.`,
practice:[
{level:"basic",q:"Tangent length of a simple curve:",o:["R sin(Δ/2)","R tan(Δ/2)","R cos(Δ/2)","2R sin(Δ/2)"],a:1,w:"From the PI."},
{level:"basic",q:"Rankine's deflection angle for chord c (minutes):",o:["1718.9c/R","573c/R","c/R","180c/πR (degrees)"],a:0,w:"Half the central angle."},
{level:"pre",q:"Shift of a circular curve due to a transition of length L:",o:["L²/6R","L²/24R","L/24R","L³/6R"],a:1,w:"Cubic parabola."},
{level:"pre",q:"Angle of intersection 140°: deflection angle Δ:",o:["140°","40°","70°","220°"],a:1,w:"180° − 140°."},
{level:"pre",q:"A curve of two arcs of different radii bending the same way is:",o:["Reverse","Compound","Transition","Vertical"],a:1,w:"Same side."},
{level:"main",ar:true,q:"Assertion (A): Reverse curves are avoided on high-speed roads and railways. Reason (R): The sudden change of direction of centrifugal force makes superelevation impossible to provide properly at the reversal point.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"Need a straight between."}],
remember:["T = R tan(Δ/2); L = πRΔ/180; LC = 2R sin(Δ/2); M = R(1 − cos(Δ/2)); E = R(sec(Δ/2) − 1).","R ≈ 1719/D (30 m).","δ = 1718.9c/R minutes.","Shift = L²/24R.","Δ = 180° − angle of intersection."],
formulas:[["Tangent length","T = R tan(Δ/2)"],["Curve length","L = πRΔ/180"],["Deflection angle","δ = 1718.9c/R (min)"],["Shift","S = L²/(24R)"]],
sources:["PW · Surveying · Curve DPP Q9, Q10 (typed keys)","Numbers in qa/act2_checks.py"]
});

NAGAR.q(2,{
t:"Why was the new clinic built a metre off its plan?",short:"Setting out works",
sub:"Building layout: centre-line method, profiles, batter boards · culverts · canal and road centre-lines · bridge layout by triangulation · checking",
builds:`<a href="#act2-q3">2.3</a> · <a href="#act2-q4">2.4</a> · <a href="#act2-q8">2.8</a>`,leads:`14 Construction`,
walk:{place:"The new clinic site",sk:"school",why:["poor engineering"],sees:"The new clinic's foundations were dug a metre off the approved plan and slightly out of square: the mason measured from a crooked compound wall instead of from fixed reference pegs, and nobody checked the diagonals."},
talk:[
["n","A foundation trench, its corners not quite square, a metre from the pegs on the drawing."],
["d","It's only a metre."],
["v","Enough to cross the boundary and block the drain. Setting out puts the drawing on the ground: from fixed reference points, never from existing walls; with profiles and batter boards outside the digging so that lines survive the work; and with diagonals checked to make the rectangle square."],
["d","Measure twice, dig once."],
["v","And check again before the concrete."]],
feeling:`<p>Setting out is surveying in reverse: instead of measuring what exists, we mark what is to be built. Its rules: work from a baseline tied to permanent control; mark centre lines and offsets on profiles beyond the excavation; check every rectangle by diagonals (3-4-5 or computed) and every level from a bench mark.</p>`,
voice:{who:"The clinic's corner peg speaks",text:`<p>They measured me from a crooked wall, so I stood where the wall pointed, not where the drawing said. Tie me to your control and check my diagonals.</p>`},
theory:`<h4>Buildings</h4>
<p>Baseline and reference pillars; centre-line method (all walls by their centre lines) or face-line method; profiles (batter boards) at each corner and wall end, outside the excavation; checking: diagonals of rectangles equal; right angles by 3-4-5, optical square or theodolite; levels for plinth and floors from a temporary bench mark.</p>
<h4>Linear works</h4>
<p>Culverts: centre line, skew angle, invert levels from the drain's levels. Roads and canals: centre-line pegs at intervals, curves set out (2.8), slope stakes for cut and fill, gradient boards. Bridges: baseline on each bank, triangulation to fix pier centres across water; tunnels: alignment carried through shafts (13.9).</p>
<p class="trap"><b>Exam traps.</b> Never set out from existing buildings or walls without checking them against control. Profiles are placed clear of the excavation.</p>`,
solved:[],
apply:`<div class="apply">
<p><span class="tag rec">Good practice</span>Set-out checked and signed off by the engineer before excavation and before each pour (Act 14); total station coordinates from the approved drawing.</p>
<p><span class="tag acad">Academic simplification</span>No PW source covers setting out in depth; this chapter assembles the methods of 2.1–2.8.</p></div>`,
code:[],
stops:`The peg does not "follow" the wall; the mason did, and an error in the reference became an error in the building.`,
practice:[
{level:"basic",q:"Profiles (batter boards) are placed:",o:["Inside the excavation","Clear of the excavation","On the roof","Only at the centre"],a:1,w:"Survive digging."},
{level:"basic",q:"A rectangle is checked to be square by:",o:["Measuring one side","Equal diagonals","Levelling","Compass"],a:1,w:"Diagonals."},
{level:"pre",q:"The centre-line method of setting out marks:",o:["Only outer faces","Centre lines of all walls","Only corners","Only columns"],a:1,w:"Common for load-bearing walls."},
{level:"pre",q:"Pier centres of a bridge across a river are best fixed by:",o:["Chaining across water","Triangulation from baselines on the banks","Plane table","Compass"],a:1,w:"Inaccessible."},
{level:"pre",q:"A 3-4-5 triangle sets out:",o:["45°","60°","A right angle","30°"],a:2,w:"Pythagoras."},
{level:"main",ar:true,q:"Assertion (A): Setting out should start from permanent reference points, not existing walls. Reason (R): Existing walls may be out of line and would transfer their errors.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"The clinic."}],
remember:["Baseline and reference pillars.","Profiles clear of trenches.","Diagonals and 3-4-5 checks.","Levels from a TBM.","Bridges by triangulation."],
formulas:[],
sources:["No PW source; methods from 2.1–2.8"]
});

NAGAR.q(2,{
t:"What lies under the new tank site?",short:"Engineering geology",
sub:"Minerals and rocks: igneous, sedimentary, metamorphic · engineering properties · weathering · structures: folds, faults, joints · effects on dams, tunnels, foundations · groundwater geology · site investigation · earthquakes",
builds:`<a href="#act3-q1">3.1 Soil origin</a>`,leads:`<a href="#act7-q5">7.5 Foundations</a> · 11.10 Dams · 13.9 Tunnels`,
walk:{place:"The hill above the new tank site",sk:"tanksway",why:["poor planning"],sees:"On the hill where the new water tank will stand, a road cutting exposes rock in tilted layers, cut by open joints that dip towards the valley. The old tank nearby cracked when a block slid along one of these joints."},
talk:[
["n","A road cutting: grey rock in tilted slabs, cracks running through it."],
["d","Rock is the strongest ground. Why did the old tank crack?"],
["v","Strong in the block, weak along its joints. These joints dip towards the valley: a block can slide along them like a book off a tilted shelf. Geology tells you which way the rock will break, before any calculation."],
["d","So we read the rock's history."],
["v","Its layers, folds, faults and joints. Then we place the tank where the rock dips into the hill, not out of it."]],
feeling:`<p>Engineering geology connects the earth's materials and structures to construction. Igneous rocks (granite, basalt) are usually strong; sedimentary rocks (sandstone, shale, limestone) vary and may be layered or soluble; metamorphic rocks (marble, quartzite, slate, gneiss) may have foliation. Discontinuities (joints, faults, bedding planes) control strength, permeability and stability more than the intact rock does.</p>`,
voice:{who:"The tilted rock speaks",text:`<p>I was laid down flat under an old sea, pressed, folded and cracked. My cracks lean towards your valley. Build where my layers lean into the hill, and I will carry you.</p>`},
theory:`<h4>Minerals and rocks</h4>
<p>Minerals: quartz (hard, resistant), feldspars (weather to clay), micas, calcite (soluble); hardness (Mohs scale). Rocks: igneous (intrusive: granite; extrusive: basalt), sedimentary (clastic: sandstone, shale; chemical: limestone), metamorphic (marble, quartzite, slate, schist, gneiss). Engineering properties: strength, porosity, durability, weathering grade.</p>
<h4>Weathering and soils</h4>
<p>Physical and chemical weathering produce residual and transported soils (3.1); laterite, black cotton soil from basalt.</p>
<h4>Structures and their effects</h4>
<ul class="plain"><li>Folds (anticline, syncline), faults (normal, reverse, strike-slip), joints, bedding; dip and strike.</li>
<li>Dams: avoid faults and soluble rocks across the foundation; seepage through joints (grouting); beds dipping upstream preferred.</li>
<li>Tunnels: preferably driven across the strike (in Bieniawski's rock mass rating, strike perpendicular to the tunnel axis, driving with the dip, is the most favourable orientation, and strike parallel to the axis with a steep dip the least); along the strike only where the whole tunnel stays in one thick, competent bed; cross faults at right angles; water inflows in faults (13.9).</li>
<li>Slopes and foundations: discontinuities dipping out of the slope are dangerous (planar sliding, wedges).</li></ul>
<h4>Groundwater, investigation, earthquakes</h4>
<p>Aquifers in rock (fractured, karst). Site investigation: geological mapping, boreholes and cores (RQD), geophysical methods (seismic refraction, electrical resistivity); IS 1892 (on disk) for subsurface exploration. Earthquakes: faults, seismic waves (P, S, surface), magnitude and intensity, seismic zones (8.11).</p>
<p class="trap"><b>Exam traps.</b> Beds dipping into the slope (or upstream for dams) are favourable. Limestone may hide solution cavities. Shale softens when wet.</p>`,
solved:[],
apply:`<div class="apply">
<p><span class="tag rec">Good practice</span>Geological mapping and core drilling before siting dams, tunnels, tanks and hill roads; orient structures with respect to discontinuities; grout and drain jointed foundations.</p>
<p><span class="tag acad">Academic simplification</span>Rock masses are treated as uniform here; real design uses classification systems (RMR, Q).</p></div>`,
code:[],
stops:`The rock's "history" is recorded in its structure; its stability depends on the orientation and friction of its joints, which mapping measures.`,
practice:[
{level:"basic",q:"Granite is an example of:",o:["Sedimentary rock","Metamorphic rock","Intrusive igneous rock","Extrusive igneous rock"],a:2,w:"Coarse-grained."},
{level:"basic",q:"Marble is metamorphosed:",o:["Sandstone","Limestone","Shale","Granite"],a:1,w:"Calcite."},
{level:"pre",q:"For a dam, the most favourable dip of rock beds is:",o:["Downstream","Upstream","Vertical across the valley","Horizontal with clay seams"],a:1,w:"Resists sliding."},
{level:"pre",q:"RQD is determined from:",o:["Plate load test","Rock cores","Seismic waves only","Proctor test"],a:1,w:"Rock quality designation."},
{level:"pre",q:"Solution cavities are a hazard in:",o:["Granite","Basalt","Limestone","Quartzite"],a:2,w:"Karst."},
{level:"main",ar:true,q:"Assertion (A): Joints dipping out of a slope reduce its stability. Reason (R): Blocks can slide along such joints under gravity.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"The old tank."}],
remember:["Igneous, sedimentary, metamorphic.","Folds, faults, joints; dip and strike.","Dams: beds dipping upstream; avoid faults, karst.","Tunnels: cross faults at right angles.","Investigation: mapping, cores (RQD), geophysics; IS 1892."],
formulas:[],
relief:"The two walls are rebuilt on one surveyed line; the market block's traverse closes to 1 in 10 000; the colony's plinths are raised to levels carried from the ghat bench mark; the sharp curve is pegged on a true radius; the clinic is set out again from control; the new tank stands where the rock dips into the hill. At sunrise, without a word, a child traces the new town map pinned up at the ghat with a finger, from home to school.",
blessing:"Sūrya, who sees all and measures the day: what is truly measured stands true.",
sources:["PW · BMC (stones); Geotechnical · Origin of Soil; IS 1892 on disk (named); thin PW coverage otherwise"]
});
