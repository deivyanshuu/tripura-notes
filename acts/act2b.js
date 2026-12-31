/* Act 2: chapters 2.6–2.10. Numbers: _build/curriculum/qa/act2_checks.py */
NAGAR.q(2,{
t:"How do we draw Tripura's first honest map?",short:"Plane table surveying and map making",
sub:"Plane table and accessories; setting up and orientation; radiation, intersection, traversing, resection; two- and three-point problems; errors; maps, scales and toposheets",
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
theory:`<p>This part is for looking things up. The lesson above shows how to draw.</p>
<h4>Setting up</h4>
<p>Level the board, put the point on the paper over the point on the ground (plumbing fork), and turn the board to fit the ground (look back along a drawn line, or use a compass).</p>
<h4>Four ways of drawing</h4>
<ul class="plain"><li>Radiation: one station, draw and measure.</li>
<li>Intersection: two stations, only draw ([[ptable]]). For places you can't reach.</li>
<li>Traversing: from station to station.</li>
<li>Resection: find your own place. From three known places by tracing paper, Bessel ([[bessel26]]) or Lehmann ([[threept]]). From two with a second station.</li></ul>
<h4>Maps</h4>
<p>The sheets of the Survey of India have the scales 1 : 250 000, 1 : 50 000 and 1 : 25 000. A scale can be written as 1 : n or drawn as a line, and a diagonal scale or a vernier reads it finer.</p>
<p class="trap"><b>Where people slip in the exam.</b> Lehmann: inside the great triangle, inside the small one. Outside, always on the same side of all three lines. And on the circle through the three places there's no answer.</p>`,
solved:[
{t:"How exact is a map from the table?",level:"basic",given:"Scale 1 : 1000. A pencil line can be placed to 0.25 mm. The table stands 5 cm beside the point.",req:"How much both are on the ground, and on the paper.",assume:"Nothing else is wrong. L is the length on the ground, l the one on paper, 1 : n the scale.",eq:"L = l × n",
rows:[["<b>The pencil,</b> on the ground","0.25 mm × 1000 = 250 mm","0.25 m"],["<b>The table beside the point,</b> on the paper","(50 mm)/1000","0.05 mm"]],
answer:"The pencil is wrong by 25 cm. The table 5 cm off the point can't be seen on paper.",meaning:"So don't spend ten minutes on the plumbing fork at this scale. At 1 : 100 it would be 0.5 mm, and that you see.",mistakes:"People work equally hard on everything. Ask first what the pencil can show."}],
apply:`<div class="apply">
<p><span class="tag rec">Good practice</span>Take the table for quick maps with many details. For exact maps today there are total stations, satellites and drones (chapter 2.7).</p>
<p><span class="tag acad">Academic simplification</span>Paper shrinks and swells. So a map from the table is never better than its paper.</p></div>`,
code:[],
stops:`The board does not "lie"; a misoriented table rotates every ray by the same angle, a systematic error found by checking a known line.`,
practice:[
{level:"basic",q:"The method of locating a point by rays from two stations is:",o:["Radiation","Intersection","Resection","Traversing"],a:1,w:"Rays cross."},
{level:"basic",q:"Locating the plane table's own position from three known points is the:",o:["Two-point problem","Three-point problem","Orientation","Radiation"],a:1,w:"Resection."},
{level:"pre",q:"Bessel's method solves:",o:["The two-point problem","The three-point problem graphically","Orientation by compass","Levelling"],a:1,w:"Graphical."},
{level:"pre",q:"The most accurate orientation is by:",o:["Trough compass","Back-sighting","Guess","Sun"],a:1,w:"Along a drawn line."},
{level:"pre",q:"Plane tabling is most suitable for:",o:["Large-scale precise surveys","Small-scale mapping of detail","Underground surveys","Hydrographic surveys"],a:1,w:"Fast detail."},
{level:"main",ar:true,q:"Assertion (A): Plane tabling reduces the chance of omitting details. Reason (R): The map is plotted in the field while the ground is in view.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"Advantage."}],
remember:["Level it, put it over the point, turn it right.", "Radiation, intersection, traversing, resection.", "Three known places: tracing paper, Bessel, Lehmann.", "Inside the great triangle means inside the triangle of error.", "Survey of India: 1 : 250 000, 1 : 50 000, 1 : 25 000."],
formulas:[],
sources:["PW; Surveying; Plane Table (class notes, DPP)"]
});

NAGAR.q(2,{
t:"What does the town look like from the sky?",short:"Photogrammetry, remote sensing, GNSS and field astronomy",
sub:"Aerial and terrestrial photogrammetry; scale of a vertical photograph; relief displacement; flight planning and overlaps; stereoscopy and parallax; remote sensing: spectrum, platforms, resolution; GNSS: principles, segments, DGPS, RTK; field astronomy",
builds:`<a href="#act2-q6">2.6</a>`,leads:`11 Catchments, 13 Alignment`,
walk:{place:"The hill temple's roof",sk:"hospital",why:["poor planning"],sees:"From the hill temple's roof, the whole town lies below: the dry river channels, the encroached ponds, the bare hills. A satellite image of thirty years ago shows a green, wetter town."},
talk:[
["n","The temple roof at dawn, the town spread out below."],
["d","From here I see in a minute what took a week on the ground."],
["v","A camera in the sky sees more. A vertical photograph is a map with distortions: its scale changes with ground height, and tall things lean outward from the centre. Correct for them, and photographs become maps. Satellites see in colours your eyes cannot, and GNSS tells you where you stand within centimetres."],
["d","Then why learn the tape and the level?"],
["v","Because you must know what the instruments are doing, and check them."]],
feeling:`<p>Photogrammetry measures from photographs: a vertical air photo's scale is f/(H − h), varying with terrain height; objects above the datum are displaced radially outward (relief displacement), which, seen in stereo pairs, gives heights. Remote sensing records reflected and emitted radiation in many bands from aircraft and satellites. GNSS fixes position by ranging to satellites.</p>`,
voice:{who:"The satellite speaks",text:`<p>I passed over Tripura every few days for thirty years. I saw the ponds filled, the hills stripped, the river narrowed. Ask me, and I will show you what you did, and where to begin undoing it.</p>`},
theory:`<p>This part is for looking things up. The lesson above explains each formula with a drawing.</p>
<h4>Photographs from the air ([[airphoto]])</h4>
<div class="eq">scale: S = f/(H − h)<br>tall things lean: d = rh/H<br>height from two photographs: h = HΔp/(b + Δp)</div>
<p>In the first line h is the height of the ground above the sea, in the second the height of the thing itself, and H the height of the camera above its foot. The photographs overlap by about 60 % along the flight and 30 % between strips. Number = area/new ground in each one.</p>
<h4>Satellites that look</h4>
<p>Passive ones see sunlight or heat, active ones send their own waves (radar, laser). Four kinds of resolution: how small, how many colours, how fine the steps, how often. India has Cartosat and Resourcesat. A GIS lays many maps over each other.</p>
<h4>Satellites that tell you where you are</h4>
<p>GPS, GLONASS, Galileo and NavIC. Four satellites, because your clock is wrong too. Errors come from the air and from echoes on walls. With a second receiver on a known point (DGPS, RTK) it's good to a few centimetres.</p>
<h4>Stars ([[pole27]])</h4>
<p>Latitude = height of the Pole Star. Longitude from the time, 15° for an hour.</p>
<p class="trap"><b>Where people slip in the exam.</b> For the scale take the height above the ground, not above the sea. Things lean outward from the centre, and in the centre not at all. Higher flight means a smaller scale.</p>`,
solved:[
{t:"Four numbers from the air",level:"main",given:"(a) 1500 m above the sea, ground at 500 m, f = 20 cm. (b) The top of a hill of 500 m lies 96 mm from the centre, H = 4000 m. (c) A photograph every 20 s, 1000 m apart. (d) 1 cm = 100 m, 23 × 23 cm, 150 km², overlap 60 % and 30 %.",req:"(a) Scale. (b) How far the top leans. (c) Speed. (d) Number of photographs.",assume:"The camera looks straight down. A is the whole area, A₁ the new ground in one photograph.",eq:"S = f/(H − h)<br>d = rh/H<br>n = A/A₁",
rows:[["<b>(a)</b> ([[airphoto]])","0.2/(1500 − 500)","1/5000"],["<b>(b)</b> ([[relief27]])","96 × 500/4000","12 mm"],["<b>(c)</b>","1000/20 × 3.6","180 km/h"],["<b>(d) New ground in each one</b>","(0.4 × 2.3) × (0.7 × 2.3)","1.48 km²"],["<b>(d) Number</b>","150/1.48","101, and a few for the edges"]],
answer:"1 : 5000, 12 mm, 180 km/h, 101.",meaning:"Two old photographs of the same place show how the river has moved.",mistakes:"In (a) people take 1500. The camera flies 1000 m above the ground."}],
apply:`<div class="apply">
<p><span class="tag rec">Good practice</span>Before a drone flies, put marks on the ground whose places you know. Check satellites with an old-fashioned traverse.</p>
<p><span class="tag acad">Academic simplification</span>Real photographs are always a little tilted. They must be straightened first.</p></div>`,
code:[],
stops:`The satellite does not "remember" as a witness would; it stores reflectance values in pixels that we interpret against ground truth.`,
practice:[
{level:"basic",q:"Scale of a vertical photograph:",o:["H/f","f/(H − h)","f × H","(H − h)/f"],a:1,w:"Varies with h."},
{level:"basic",q:"Relief displacement is zero at:",o:["The edges","The principal point","Highest points","Lowest points"],a:1,w:"r = 0."},
{level:"pre",q:"Usual longitudinal overlap in aerial photography:",o:["30 %","60 %","90 %","10 %"],a:1,w:"For stereo."},
{level:"pre",q:"Minimum number of satellites for a 3-D GNSS fix with clock correction:",o:["2","3","4","6"],a:2,w:"x, y, z, t."},
{level:"pre",q:"LiDAR is an example of:",o:["Passive remote sensing","Active remote sensing","Field astronomy","Plane tabling"],a:1,w:"Emits laser pulses."},
{level:"main",ar:true,q:"Assertion (A): Higher flying height reduces relief displacement for the same object. Reason (R): Relief displacement is inversely proportional to flying height.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"d = rh/H."}],
remember:["Scale f/(H − h), with the height above the ground.", "Leaning d = r h/H, outward from the centre.", "Overlap 60 % along, 30 % across.", "Four kinds of resolution: spatial, spectral, radiometric, temporal.", "Four satellites: three for the place, one for the clock.", "Pole Star: its height is your latitude."],
formulas:[["Photo scale","S = f/(H − h)"],["Relief displacement","d = rh/H"],["Photos","N ≈ A/[L(1 − p_l) W(1 − p_w)]"]],
sources:["PW; Surveying; Photogrammetry DPP Q5, Q8, Q13, Q16 (typed keys); remote sensing, GNSS and field astronomy thin in PW: standard concepts","Numbers in qa/act2_checks.py"]
});

NAGAR.q(2,{
t:"How do we peg the sharp curve so the road bends gently?",short:"Curves",
sub:"Simple circular curves: elements, degree of curve; setting out by offsets and by deflection angles (Rankine); compound and reverse curves; transition curves: length, shift; vertical curves",
builds:`<a href="#act2-q3">2.3 Theodolite</a>`,leads:`<a href="#act13-q2">13.2 Geometric design</a>, <a href="#act13-q8">13.8 Railway curves</a>`,
walk:{place:"The sharp curve (13.2)",sk:"bend",why:["poor engineering"],sees:"The sharp curve where the bus left the road was pegged by eye years ago: its radius varies along the bend, tightening suddenly near the rock."},
talk:[
["n","The sharp curve again, now with a theodolite set at the point where the curve begins."],
["d","The road is being realigned on a true circle of 600 m. How do we put it on the ground?"],
["v","From the tangent point, turn deflection angles and measure chords: each peg falls exactly on the circle. A curve set by eye wanders; a curve set by Rankine's method does not."],
["d","And the transition before it?"],
["v","Shifts the circle inward and eases into it. Let's compute the pegs."]],
feeling:`<p>A simple circular curve joins two straights meeting at the point of intersection with deflection angle Δ. Its elements (tangent length, curve length, external distance, mid-ordinate, long chord) follow from R and Δ. It is set out by offsets from the tangents or chords, or by deflection angles from the tangent point (Rankine's method). Transitions and vertical curves are set out similarly.</p>`,
voice:{who:"The curve speaks",text:`<p>I was drawn by a hand and a guess. My radius shrinks where you least expect it. Set me with angles and chords, and I will bend the same all the way round.</p>`},
theory:`<p>This part is for looking things up. The lesson above goes through one curve.</p>
<h4>The parts of a curve ([[curve]])</h4>
<div class="eq">T = R tan(Δ/2)<br>L = πRΔ/180<br>E = R[sec(Δ/2) − 1]<br>M = R[1 − cos(Δ/2)]<br>long chord = 2R sin(Δ/2)</div>
<p>Δ is the angle by which the road turns, T the tangent, L the length of the curve, E from the corner to the curve, M from the chord to the curve. Start = corner − T, end = start + L. Degree of a curve: D = 1719/R for 30 m, 1146/R for 20 m.</p>
<h4>Putting in the pegs</h4>
<ul class="plain"><li>With a tape: offsets from the tangent or from the long chord, or halving the arc again and again.</li>
<li>With a theodolite: Rankine, δ = 1718.9c/R in minutes for each chord c. Or with two theodolites, without a tape.</li></ul>
<h4>Other curves</h4>
<ul class="plain"><li>Compound: two radii, the same way. Reverse: an S, not for fast roads.</li>
<li>Transition: gets tighter little by little. Shift L²/(24R), whole tangent (R + shift) tan(Δ/2) + L/2. Its length: chapter 13.2.</li>
<li>Upright curves over hills and dips are parabolas.</li></ul>
<p class="trap"><b>Where people slip in the exam.</b> Δ = 180° less the angle at the corner. The end is start + L, not corner + T. And 1718.9c/R comes out in minutes.</p>`,
sim:{name:"curveset",title:"peg the curve",cap:"Simple circular curve set out by Rankine's deflection angles from the tangent point: change R, Δ and the chord, and see the pegs and the angles."},
solved:[
{t:"Pegging out the new curve",level:"main",given:"Corner at 1585.60 m, angle there 140°, R = 600 m, chords of 20 m, transition 100 m.",req:"T, L, start and end, the angle for one chord, the shift.",assume:"First the plain circle, then the transition.",eq:"T = R tan(Δ/2)<br>L = πRΔ/180<br>δ = 1718.9c/R<br>shift = L<sub>s</sub>²/(24R)",
rows:[["<b>By how much the road turns</b> ([[curve]])","180 − 140","40°"],["<b>Tangent</b>","600 × tan 20°","218.4 m"],["<b>Length</b>","π × 600 × 40/180","418.9 m"],["<b>Start</b>","1585.60 − 218.38","1367.22 m"],["<b>End</b>","1367.22 + 418.88","1786.10 m"],["<b>Angle for 20 m</b>","1718.9 × 20/600","57.3′"],["<b>Shift</b>","100²/(24 × 600)","0.69 m"]],
answer:"From 1367.22 to 1786.10 m. A peg every 57.3′. The circle moves inward by 0.69 m.",meaning:"The last peg must come out at 20°. That's the check.",mistakes:"People put in 140° for Δ. Then T is 1649 m."},
{t:"Chord and middle of a curve",level:"pre",given:"Two straights meet at 120°, R = 600 m.",req:"The long chord, and how far the middle of the curve lies from it.",assume:"A plain circle.",eq:"C = 2R sin(Δ/2)<br>M = R[1 − cos(Δ/2)]",
rows:[["<b>By how much it turns</b>","180° − 120°","60°"],["<b>Chord</b>","2 × 600 m × sin 30°","600 m"],["<b>Middle</b>","600 m × (1 − cos 30°)","80.4 m"]],
answer:"600 m and 80.4 m.",meaning:"With these two you can check a finished curve with a tape.",mistakes:"People take 120° again. Always make a small drawing first."}],
apply:`<div class="apply">
<p><span class="tag rec">Good practice</span>Calculate the coordinates and set them out with a total station. Check with the long chord and its middle.</p>
<p><span class="tag acad">Academic simplification</span>For short chords the arc counts as long as the chord. In a tight curve take shorter ones.</p></div>`,
code:[],
stops:`The curve does not "shrink"; a curve pegged by eye has no single centre, so its radius varies, and drivers meet the smallest radius unexpectedly.`,
practice:[
{level:"basic",q:"Tangent length of a simple curve:",o:["R sin(Δ/2)","R tan(Δ/2)","R cos(Δ/2)","2R sin(Δ/2)"],a:1,w:"From the PI."},
{level:"basic",q:"Rankine's deflection angle for chord c (minutes):",o:["1718.9c/R","573c/R","c/R","180c/πR (degrees)"],a:0,w:"Half the central angle."},
{level:"pre",q:"Shift of a circular curve due to a transition of length L:",o:["L²/6R","L²/24R","L/24R","L³/6R"],a:1,w:"Cubic parabola."},
{level:"pre",q:"Angle of intersection 140°: deflection angle Δ:",o:["140°","40°","70°","220°"],a:1,w:"180° − 140°."},
{level:"pre",q:"A curve of two arcs of different radii bending the same way is:",o:["Reverse","Compound","Transition","Vertical"],a:1,w:"Same side."},
{level:"main",ar:true,q:"Assertion (A): Reverse curves are avoided on high-speed roads and railways. Reason (R): The sudden change of direction of centrifugal force makes superelevation impossible to provide properly at the reversal point.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"Need a straight between."}],
remember:["Δ = 180° − angle at the corner.", "T = R tan(Δ/2), L = πRΔ/180, chord 2R sin(Δ/2), M = R(1 − cos(Δ/2)), E = R(sec(Δ/2) − 1).", "Start = corner − T, end = start + L.", "Pegs: δ = 1718.9 c/R minutes. The last one must be Δ/2.", "Transition: shift L²/(24R)."],
formulas:[["Tangent length","T = R tan(Δ/2)"],["Curve length","L = πRΔ/180"],["Deflection angle","δ = 1718.9c/R (min)"],["Shift","S = L²/(24R)"]],
sources:["PW; Surveying; Curve DPP Q9, Q10 (typed keys)","Numbers in qa/act2_checks.py"]
});

NAGAR.q(2,{
t:"Why was the new clinic built a metre off its plan?",short:"Setting out works",
sub:"Building layout: centre-line method, profiles, batter boards; culverts; canal and road centre-lines; bridge layout by triangulation; checking",
builds:`<a href="#act2-q3">2.3</a>, <a href="#act2-q4">2.4</a>, <a href="#act2-q8">2.8</a>`,leads:`14 Construction`,
walk:{place:"The new clinic site",sk:"school",why:["poor engineering"],sees:"The new clinic's foundations were dug a metre off the approved plan and slightly out of square: the mason measured from a crooked compound wall instead of from fixed reference pegs, and nobody checked the diagonals."},
talk:[
["n","A foundation trench, its corners not quite square, a metre from the pegs on the drawing."],
["d","It's only a metre."],
["v","Enough to cross the boundary and block the drain. Setting out puts the drawing on the ground: from fixed reference points, never from existing walls; with profiles and batter boards outside the digging so that lines survive the work; and with diagonals checked to make the rectangle square."],
["d","Measure twice, dig once."],
["v","And check again before the concrete."]],
feeling:`<p>Setting out is surveying in reverse: instead of measuring what exists, we mark what is to be built. Its rules: work from a baseline tied to permanent control; mark centre lines and offsets on profiles beyond the excavation; check every rectangle by diagonals (3-4-5 or computed) and every level from a bench mark.</p>`,
voice:{who:"The clinic's corner peg speaks",text:`<p>They measured me from a crooked wall, so I stood where the wall pointed, not where the drawing said. Tie me to your control and check my diagonals.</p>`},
theory:`<p>This part is for looking things up. The lesson above shows why the clinic was crooked.</p>
<h4>Houses</h4>
<ul class="plain"><li>Fixed points in concrete, away from the digging. Measure everything from them.</li>
<li>Right angles: 3-4-5, optical square, theodolite. Check: both diagonals are equal ([[square]]).</li>
<li>Boards outside the trenches carry the lines and the heights ([[boards]]).</li>
<li>Heights from a temporary bench mark on the site.</li></ul>
<h4>Long works</h4>
<ul class="plain"><li>Roads and canals: a peg in the middle every 20 or 30 m, curves as in 2.8, more pegs where the slope of cut or bank begins.</li>
<li>Pipes: sight rails and a boning rod (chapter 2.4).</li>
<li>Bridges: a base line on the bank and angles ([[pier29]]). Tunnels: chapter 13.9.</li></ul>
<p class="trap"><b>Where people slip in the exam.</b> Never start from an old wall. Equal sides aren't enough, measure the diagonals. And the boards stand outside the trench.</p>`,
solved:[
{t:"Is the rectangle right?",level:"basic",given:"A house of 15 × 20 m. The sides are right. The diagonals are 25.31 and 24.68 m.",req:"What they should be, and how far the corner must move.",assume:"Only the upper side is pushed along by x. a is the side of 20 m, d₁ and d₂ are the diagonals.",eq:"d = √(a² + b²)<br>d₁² − d₂² = 4ax",
rows:[["<b>Both should be</b> ([[square]])","√(15² + 20²)","25.00 m"],["<b>Difference of the squares</b>","25.31² − 24.68²","31.5 m²"],["<b>Push of the upper side,</b> 20 m long","31.5/(4 × 20)","0.39 m"]],
answer:"25.00 m. The upper side must go back by 39 cm.",meaning:"Two minutes with a tape. In a month it would have cost the building.",mistakes:"People measure only the four sides. They were all right."},
{t:"Setting out the pier",level:"main",given:"Base line AB = 200 m on the bank. At A the pier is seen at 60° to AB, at B at 70°.",req:"The way from A to the pier, and how far it stands from the bank.",assume:"The three angles make 180°.",eq:"AP/sin B = AB/sin P",
rows:[["<b>Angle at the pier</b> ([[pier29]])","180 − 60 − 70","50°"],["<b>From A to the pier</b>","200 × sin 70°/sin 50°","245.3 m"],["<b>From the bank</b>","245.3 × sin 60°","212.5 m"]],
answer:"245.3 m from A, 212.5 m from the bank.",meaning:"Do it from the other bank too. Only if both agree, pour the concrete.",mistakes:"People choose a short base line. Then the angle at the pier is small, and every error grows."}],
apply:`<div class="apply">
<p><span class="tag rec">Good practice</span>Let somebody else check the lines before you dig and before each concrete (Act 14). Today the coordinates come straight from the drawing into the total station.</p>
<p><span class="tag acad">Academic simplification</span>No class covers this in depth. The methods come from the chapters before.</p></div>`,
code:[],
stops:`The peg does not "follow" the wall; the mason did, and an error in the reference became an error in the building.`,
practice:[
{level:"basic",q:"Profiles (batter boards) are placed:",o:["Inside the excavation","Clear of the excavation","On the roof","Only at the centre"],a:1,w:"Survive digging."},
{level:"basic",q:"A rectangle is checked to be square by:",o:["Measuring one side","Equal diagonals","Levelling","Compass"],a:1,w:"Diagonals."},
{level:"pre",q:"The centre-line method of setting out marks:",o:["Only outer faces","Centre lines of all walls","Only corners","Only columns"],a:1,w:"Common for load-bearing walls."},
{level:"pre",q:"Pier centres of a bridge across a river are best fixed by:",o:["Chaining across water","Triangulation from baselines on the banks","Plane table","Compass"],a:1,w:"Inaccessible."},
{level:"pre",q:"A 3-4-5 triangle sets out:",o:["45°","60°","A right angle","30°"],a:2,w:"Pythagoras."},
{level:"main",ar:true,q:"Assertion (A): Setting out should start from permanent reference points, not existing walls. Reason (R): Existing walls may be out of line and would transfer their errors.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"The clinic."}],
remember:["Fixed points first, never an old wall.", "Right angle: 3-4-5, better 6-8-10.", "Rectangle: both diagonals equal.", "Boards outside the trench keep lines and heights.", "Bridge: base line on the bank, angles from both ends."],
formulas:[],
sources:["No PW source; methods from 2.1–2.8"]
});

NAGAR.q(2,{
t:"What lies under the new tank site?",short:"Engineering geology",
sub:"Minerals and rocks: igneous, sedimentary, metamorphic; engineering properties; weathering; structures: folds, faults, joints; effects on dams, tunnels, foundations; groundwater geology; site investigation; earthquakes",
builds:`<a href="#act3-q1">3.1 Soil origin</a>`,leads:`<a href="#act7-q5">7.5 Foundations</a>, 11.10 Dams, 13.9 Tunnels`,
walk:{place:"The hill above the new tank site",sk:"tanksway",why:["poor planning"],sees:"On the hill where the new water tank will stand, a road cutting exposes rock in tilted layers, cut by open joints that dip towards the valley. The old tank nearby cracked when a block slid along one of these joints."},
talk:[
["n","A road cutting: grey rock in tilted slabs, cracks running through it."],
["d","Rock is the strongest ground. Why did the old tank crack?"],
["v","Strong in the block, weak along its joints. These joints dip towards the valley: a block can slide along them like a book off a tilted shelf. Geology tells you which way the rock will break, before any calculation."],
["d","So we read the rock's history."],
["v","Its layers, folds, faults and joints. Then we place the tank where the rock dips into the hill, not out of it."]],
feeling:`<p>Engineering geology connects the earth's materials and structures to construction. Igneous rocks (granite, basalt) are usually strong; sedimentary rocks (sandstone, shale, limestone) vary and may be layered or soluble; metamorphic rocks (marble, quartzite, slate, gneiss) may have foliation. Discontinuities (joints, faults, bedding planes) control strength, permeability and stability more than the intact rock does.</p>`,
voice:{who:"The tilted rock speaks",text:`<p>I was laid down flat under an old sea, pressed, folded and cracked. My cracks lean towards your valley. Build where my layers lean into the hill, and I will carry you.</p>`},
theory:`<p>This part is for looking things up. The lesson above shows why the old tank slid.</p>
<h4>Rocks</h4>
<ul class="plain"><li>From melted rock: granite (deep, slow), basalt (volcano, quick).</li>
<li>From sand, mud and shells: sandstone, shale, limestone.</li>
<li>Changed by heat and pressure: marble, quartzite, slate, schist, gneiss.</li>
<li>Minerals: quartz is hard, feldspar turns to clay, mica splits, calcite dissolves. Mohs' scale of hardness goes from 1 (talc) to 10 (diamond).</li></ul>
<h4>Layers and breaks ([[dipstrike]])</h4>
<ul class="plain"><li>Fold: anticline up, syncline down. Fault: broken and moved. Joint: a crack without movement.</li>
<li>Slope: dangerous if the layers lean out of it ([[dipslope]]).</li>
<li>Dam: tight rock, layers that lean upstream, no fault, no limestone caves.</li>
<li>Tunnel: best across the layers, and across a fault at a right angle.</li></ul>
<h4>Looking inside</h4>
<p>Map the surface, drill cores (RQD, [[core210]]), send sound through the hill, measure how well it carries electricity. IS 1892 says how. Earthquakes: chapter 8.11.</p>
<p class="trap"><b>Where people slip in the exam.</b> Layers that lean into the hill are good, out of it bad. For a dam upstream is good. And for the RQD only pieces longer than 10 cm count.</p>`,
solved:[
{t:"How broken is the rock?",level:"basic",given:"1 m of core with pieces of 25, 18, 12, 8, 14 and 5 cm.",req:"The RQD.",assume:"The rest was ground to dust.",eq:"RQD = Σ(pieces over 10 cm)/length × 100",
rows:[["<b>Which ones count?</b> 8 and 5 don't ([[core210]])","25 + 18 + 12 + 14","69 cm"],["<b>Share</b>","69/100 × 100","69 %"]],
answer:"69 %, that's fair.",meaning:"Between 50 and 75 % rock can carry a tank, if the cracks are grouted.",mistakes:"People add all pieces, 82 cm. Then the rock looks better than it is."}],
apply:`<div class="apply">
<p><span class="tag rec">Good practice</span>Map the rock and drill before you choose the place for a dam, a tunnel, a tank or a hill road. Fill cracks with grout and let the water out.</p>
<p><span class="tag acad">Academic simplification</span>We spoke of rock as if it were the same everywhere. For real design each stretch gets marks (RMR, Q).</p></div>`,
code:[],
stops:`The rock's "history" is recorded in its structure; its stability depends on the orientation and friction of its joints, which mapping measures.`,
practice:[
{level:"basic",q:"Granite is an example of:",o:["Sedimentary rock","Metamorphic rock","Intrusive igneous rock","Extrusive igneous rock"],a:2,w:"Coarse-grained."},
{level:"basic",q:"Marble is metamorphosed:",o:["Sandstone","Limestone","Shale","Granite"],a:1,w:"Calcite."},
{level:"pre",q:"For a dam, the most favourable dip of rock beds is:",o:["Downstream","Upstream","Vertical across the valley","Horizontal with clay seams"],a:1,w:"Resists sliding."},
{level:"pre",q:"RQD is determined from:",o:["Plate load test","Rock cores","Seismic waves only","Proctor test"],a:1,w:"Rock quality designation."},
{level:"pre",q:"Solution cavities are a hazard in:",o:["Granite","Basalt","Limestone","Quartzite"],a:2,w:"Karst."},
{level:"main",ar:true,q:"Assertion (A): Joints dipping out of a slope reduce its stability. Reason (R): Blocks can slide along such joints under gravity.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"The old tank."}],
remember:["Rock from fire, from mud, or changed by pressure.", "Strike: the level line on the layer. Dip: how steeply it goes down.", "Leaning out of the slope: it slides. Dam: leaning upstream is good.", "Cross a fault at a right angle, or not at all.", "RQD: pieces over 10 cm/length drilled."],
formulas:[],
relief:"The two walls are rebuilt on one surveyed line; the market block's traverse closes to 1 in 10 000; the colony's plinths are raised to levels carried from the ghat bench mark; the sharp curve is pegged on a true radius; the clinic is set out again from control; the new tank stands where the rock dips into the hill. At sunrise, without a word, a child traces the new town map pinned up at the ghat with a finger, from home to school.",
blessing:"Sūrya, who sees all and measures the day: what is truly measured stands true.",
sources:["PW; BMC (stones); Geotechnical; Origin of Soil; IS 1892 on disk (named); thin PW coverage otherwise"]
});
