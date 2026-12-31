/* Act 13: chapters 13.7–13.11. Numbers: _build/curriculum/qa/act13_checks.py */
NAGAR.q(13,{
t:"Why did the new bypass sink within a year?",short:"Highway construction and maintenance",
sub:"Earthwork, embankments and cuts; granular layers (GSB, WMM, WBM); bituminous layers: prime, tack, BM, DBM, BC; concrete pavements; quality control; maintenance and evaluation",
builds:`<a href="#act7-q4">7.4 Embankments</a>, <a href="#act3-q3">3.3 Compaction</a>`,leads:`14 Equipment and quality`,
walk:{photo:"a13-subsid",place:"The new embankment section",sk:"slip",why:["corruption","poor engineering"],sees:"A section of the new bypass on a high embankment has sunk in a long dip, with longitudinal cracks along its shoulders. The fill was dumped in thick, uncompacted layers of whatever soil was nearest."},
talk:[
["n","A dip in a brand-new road, cracks along the edge."],
["d","It was only finished last year."],
["v","A road is only as good as the ground beneath it. The embankment was built in metre-thick lifts with no rolling and no moisture control. The first monsoon soaked it and it settled. The pavement above simply followed it down."],
["d","So compaction is invisible quality."],
["v","And testing is how we see it. Let's go layer by layer."]],
feeling:`<p>Construction turns a design into layers: the subgrade and embankment compacted in thin lifts at the right moisture (3.3), granular sub-base and base, then bituminous or concrete layers placed hot (or fresh), compacted and cured. Each layer is tested before the next covers it. Maintenance then keeps water out and the surface sealed; evaluation measures when strengthening is needed.</p>`,
voice:{who:"The sunken embankment speaks",text:`<p>They dumped me in thick heaps and drove over me once. The rain found every void in me, and I settled under the road. Build me in thin layers, rolled at the right moisture, and test me.</p>`},
theory:`<p>This part is for looking things up. The lesson above shows why a new bank sank.</p>
<h4>The bank</h4>
<p>Layers of 20 to 25 cm, with the right moisture, rolled to 95 to 97 % of the density from the laboratory. Each one is tested with the sand test ([[sandhole137]]), the core cutter or a nuclear gauge.</p>
<h4>The layers of the road ([[pavement]])</h4>
<ul class="plain"><li>GSB: coarse gravel that lets water out.</li>
<li>WMM: crushed stone mixed with water in a plant and rolled. WBM: the older way, stones rolled first and then filled with water and fine stuff.</li>
<li>Prime coat: thin bitumen that soaks into the stone layer. Tack coat: a sticky film between two black layers.</li>
<li>Black layers: bituminous macadam (BM) or dense macadam (DBM) below, bituminous concrete (BC) on top.</li></ul>
<h4>Keeping it alive</h4>
<p>Every day: holes, cracks, ditches. Every few years: a new thin top. The Benkelman beam measures how much the road springs back below a loaded lorry. For important roads you design for the average + 2σ. Also measured are the bumps and how slippery it is.</p>
<p class="trap"><b>Where people slip in the exam.</b> The prime coat goes on stones, the tack coat between black layers. And compare the dry density with the laboratory, not the wet one.</p>`,
solved:[
{t:"Is this layer rolled well enough?",level:"basic",given:"A hole in the bank gave 1.98 kg of earth with 10 % of water. 1.45 kg of sand filled it, the sand has 1450 kg/m³. In the laboratory the greatest dry density was 1850 kg/m³. 97 % are asked.",req:"The dry density, and whether it's enough.",assume:"The sand falls into the hole as loosely as in its own test.",eq:"V = M<sub>s</sub>/ρ<sub>s</sub><br>ρ = M/V<br>ρ<sub>d</sub> = ρ/(1 + w)",
rows:[["<b>Volume of the hole</b> ([[sandhole137]])","1.45/1450","0.0010 m³"],["<b>Density</b> with its water","1.98/0.0010","1980 kg/m³"],["<b>Dry density</b>","1980/(1 + 0.10)","1800 kg/m³"],["<b>Compared with the laboratory</b>","1800/1850","97.3 % ✓"]],
answer:"1800 kg/m³, 97 %. The next layer may come.",meaning:"The test has to be made for every layer. Later nobody can reach the lower ones any more.",mistakes:"People compare the 1980. The water makes it look better than it is."}],
apply:`<div class="apply">
<p><span class="tag rec">Good practice</span>Roll a test piece first, and see how often the roller must pass. And let somebody check who doesn't work for the builder.</p>
<p><span class="tag acad">Academic simplification</span>The laboratory tests one bag of earth. In the bank it changes from lorry to lorry, so test often.</p></div>`,
code:[],
stops:`The embankment did not "settle" from rain alone; its air voids, left by poor compaction, collapsed when wetted.`,
practice:[
{level:"basic",q:"A tack coat is applied:",o:["On a granular base","Between bituminous layers","On the subgrade","On concrete only"],a:1,w:"Bond between layers."},
{level:"basic",q:"The Benkelman beam measures:",o:["Roughness","Rebound deflection","Skid resistance","Density"],a:1,w:"For overlay design."},
{level:"pre",q:"WMM differs from WBM in that WMM is:",o:["Hand-placed stone with screenings","Plant-mixed graded aggregate with water","Bituminous","Concrete"],a:1,w:"Better quality control."},
{level:"pre",q:"Field density of compacted soil can be measured by:",o:["Marshall test","Sand replacement method","Penetration test","Los Angeles test"],a:1,w:"Or core cutter."},
{level:"pre",q:"A prime coat is applied on:",o:["Old bituminous surface","Porous granular base","Concrete slab","Subgrade only"],a:1,w:"Penetrates and seals."},
{level:"main",ar:true,q:"Assertion (A): Embankments are built in thin layers. Reason (R): Compaction equipment can densify only a limited depth effectively.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"Lift thickness."}],
remember:["Layers of 20 to 25 cm, right moisture, 95 to 97 % of the laboratory density.", "Sand test: volume = mass of sand/density of sand. Compare the dry density.", "From below: gravel, crushed stone, prime coat, black layer, tack coat, black layer.", "Prime coat on stones, tack coat between black layers.", "Benkelman beam: how much the road springs back, average + 2σ."],
formulas:[["Characteristic deflection","D = mean + 2σ"]],
sources:["PW; Highway; Highway Development and Construction (class notes); maintenance evaluation thin","Numbers in qa/act13_checks.py"]
});

NAGAR.q(13,{
t:"Why did the market siding's rails buckle?",short:"Railways",
sub:"Gauges; permanent way: rails, sleepers, ballast, fastenings; coning of wheels; resistances and hauling capacity; geometric design: gradients, curves, cant and its limits; points and crossings; stations and yards; signalling and interlocking; maintenance; modernisation",
builds:`<a href="#act5-q2">5.2 Thermal stress</a>, <a href="#act5-q11">5.11 Buckling</a>`,leads:`<a href="#act13-q9">13.9 Tunnels</a>`,
walk:{photo:"a13-rail-buckle",place:"The market siding",sk:"rail",why:["climate change","poor engineering"],sees:"On the market siding, the track has kinked sideways in the afternoon heat into a sharp S-bend. Its ballast shoulders were thin and its fastenings loose; the hottest days are hotter than when the track was laid."},
talk:[
["n","The siding at three in the afternoon. The rails curve away in a snake where they should run straight."],
["d","Steel bending sideways, with no train on it."],
["v","Heat. A long rail that cannot expand builds up compressive force, like a column (5.2, 5.11). If the ballast cannot hold it, it buckles sideways. Long welded rails are laid at a stress-free temperature chosen for the local climate and held by heavy ballast shoulders; this siding had neither."],
["d","So the track is a column lying down in the sun."],
["v","Exactly. And on curves it is also a guide that must tilt for the train's speed: cant. Let's design both."]],
feeling:`<p>A railway track is a ladder of rails, sleepers and ballast that spreads wheel loads to the formation and guides the wheels. Wheels are coned so that they centre themselves and ease round curves. On curves, the outer rail is raised (cant) so that the train's weight helps provide the centripetal force; trains faster or slower than the equilibrium speed feel cant deficiency or excess.</p>`,
voice:{who:"The buckled rail speaks",text:`<p>I was laid in cool weather, held by thin ballast. Each summer afternoon I wanted to grow longer, and could not. Today I could bear it no more and stepped sideways. Hold me with deep shoulders and lay me at the right temperature.</p>`},
theory:`<p>This part is for looking things up. The lesson above shows why the track bent.</p>
<h4>The track ([[track]])</h4>
<ul class="plain"><li>Gauges: broad 1676 mm, metre 1000 mm, narrow 762 or 610 mm, standard 1435 mm (metro, high speed).</li>
<li>Rails of 52 or 60 kg for a metre, welded together. They're fixed at a middle temperature.</li>
<li>Sleepers: M + x on one rail, M is its length in m. Mostly prestressed concrete.</li>
<li>Broken stone holds them. Its depth is half the free distance between two sleepers.</li>
<li>Wheels are cones, 1 in 20.</li></ul>
<h4>Bends ([[cant138]])</h4>
<div class="eq">e = GV²/(127R)<br>R = 1750/D</div>
<p>G is the distance between the middles of the rails, 1750 mm on broad gauge, and D the degree of the bend. The fast train may lack 75 mm, the slow one may have 75 mm too much. The greatest tilt is 165 mm.</p>
<h4>Pulling</h4>
<p>Pull = μ × weight on the driving wheels, μ about 0.2. Against it work rolling, air, slope and bend. On broad gauge a bend costs like a slope of 0.04 % for each degree.</p>
<h4>Turnouts ([[turnout138]])</h4>
<p>1 in N, N = cot α. Tongue rails lead the wheel, the crossing lets it through the other rail, check rails keep it away from the nose. Interlocking: the signal turns green only if the way is set.</p>
<p class="trap"><b>Where people slip in the exam.</b> For the tilt use 1750 mm, not the gauge 1676. Creep is a rail that wanders along, buckling one that bends to the side. And only the weight on the driving wheels pulls.</p>`,
solved:[
{t:"Tilt and speed on a bend",level:"main",given:"Broad gauge, R = 875 m, average speed 80 km/h, 75 mm may be missing.",req:"The degree of the bend, the tilt and the greatest speed.",assume:"G = 1750 mm.",eq:"e = GV²/(127R)<br>V = √[127R(e + 75)/G]",
rows:[["<b>Degree</b>","1750/875","2°"],["<b>Tilt</b> ([[cant138]])","1750 × 80²/(127 × 875)","101 mm"],["<b>Greatest speed</b>","√[127 × 875 × (100.8 + 75)/1750]","106 km/h"]],
answer:"2°, 101 mm, 106 km/h.",meaning:"A slow goods train has too much tilt here and wears the inner rail.",mistakes:"People put in the gauge, 1676. The train stands on the middles of the rails."},
{t:"Pull, angle and sleepers",level:"basic",given:"(a) An engine with 6 driving axles of 22 t, μ = 0.2. (b) A turnout 1 in 12. (c) Rails of 13 m, M + 7 sleepers.",req:"(a) The pull. (b) The angle. (c) Sleepers under one rail.",assume:"Dry rails.",eq:"T = μW<br>N = cot α",
rows:[["<b>(a)</b>","0.2 × 6 × 22 t","26.4 t"],["<b>(b)</b>","tan⁻¹(1/12)","4.8°"],["<b>(c)</b>","13 + 7","20 sleepers"]],
answer:"26.4 t, 4.8°, 20 sleepers.",meaning:"On wet or oily rails μ falls to a half. Then sand is blown under the wheels.",mistakes:"In (a) people take the whole engine. Wheels that only roll along don't pull."}],
apply:`<div class="apply">
<p><span class="tag rec">Good practice</span>Fix the rails at the right temperature. Keep enough stones at the sides, and spring clips on every sleeper. Let someone walk along the track on hot days.</p>
<p><span class="tag acad">Academic simplification</span>The formula is for a steady speed on a perfect track.</p></div>`,
code:[],
stops:`The rail did not "step aside"; the compressive force EαΔT·A exceeded the lateral resistance of ballast and fastenings, so the track buckled (5.11).`,
practice:[
{level:"basic",q:"Broad gauge in India:",o:["1000 mm","1435 mm","1676 mm","762 mm"],a:2,w:"Most of the network."},
{level:"basic",q:"Coning of wheels helps to:",o:["Reduce weight","Keep the wheelset centred and negotiate curves","Increase friction","Reduce noise"],a:1,w:"Self-centring."},
{level:"pre",q:"Equilibrium cant for BG (G 1750 mm), V 60 km/h, R 600 m:",o:["52 mm","83 mm","100 mm","120 mm"],a:1,w:"e = G V²/(127 R) = 1750 × 60²/(127 × 600) = 82.7 mm."},
{level:"pre",q:"Creep of rails is:",o:["Vertical wear","Longitudinal movement of rails","Lateral buckling","Corrosion"],a:1,w:"Anchors resist it."},
{level:"pre",q:"Interlocking ensures:",o:["Rails are welded","Signals and points cannot set conflicting routes","Sleepers are spaced","Trains are cleaned"],a:1,w:"Safety."},
{level:"main",ar:true,q:"Assertion (A): Long welded rails need adequate ballast shoulders. Reason (R): The ballast provides the lateral resistance against buckling under thermal compression.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"The siding."}],
remember:["Broad gauge 1676 mm, middles of the rails 1750 mm.", "Heat: σ = E α ΔT. The stones at the sides keep the rail from bending out.", "Tilt e = G V²/(127 R), R = 1750/D. 75 mm may be missing.", "Pull = 0.2 × weight on the driving wheels.", "Turnout 1 in N: N = cot α."],
formulas:[["Cant","e = GV²/(127R)"],["Maximum speed","V = √[127R(e + C_d)/G]"],["Degree of curve (BG)","D ≈ 1750/R"],["Hauling","T = μW"]],
sources:["PW; Non-Highway Transport; Railway Track, Points and Crossings (class notes, DPP); modernisation: no PW source, dated facts flagged","Photo: rail buckling (Wikimedia Commons; credit in the photo caption)","Numbers in qa/act13_checks.py"]
});

NAGAR.q(13,{
t:"How is a hill crossed from inside?",short:"Tunnels",
sub:"Types and shapes; alignment and levels underground; geological investigation; methods in soft ground and rock: drill and blast, NATM, TBM, cut and cover, shield; lining; muck disposal; drainage, lighting, ventilation",
builds:`2 Surveying, <a href="#act7-q1">7.1 Earth pressure</a>`,leads:`<a href="#act13-q10">13.10 Harbours</a>`,
walk:{photo:"a13-tunnel",place:"The old canal tunnel",sk:"cut",why:["poor engineering"],sees:"The old canal tunnel under the ridge has a collapsed section near its middle, where the rock changes to a shattered fault zone. It was driven without a geological survey and lined only in the portals."},
talk:[
["n","The tunnel's mouth, dark and dripping; deep inside, a heap of fallen rock blocks the way."],
["d","The rock was good at both ends."],
["v","And bad in the middle, where nobody looked. A tunnel's design is mostly geology: where the rock is sound it may stand unlined; where it is crushed it needs immediate support. The surveyors must also carry the line and level into the hill so that the two headings meet."],
["d","Then a tunnel is surveying, geology and support, together."],
["v","Exactly."]],
feeling:`<p>Tunnels carry roads, railways, water and services through hills and under cities. Their shape follows the ground pressure (circular or horseshoe in weak ground), their method follows the ground (drill and blast or TBM in rock, shields and cut-and-cover in soft ground), and their lining and support follow the geology encountered, observed as the tunnel advances (NATM).</p>`,
voice:{who:"The tunnel's fault zone speaks",text:`<p>I am the broken rock between two good ones. They came through me without asking, and left me unsupported. Ask the geologist, bolt and shotcrete me, and I will hold the hill over your boats.</p>`},
theory:`<p>This part is for looking things up. The lesson above goes through one tunnel that fell in.</p>
<h4>Before digging</h4>
<p>Walk over the hill with a geologist, drill, send sound through it. Cross a fault at a right angle. The rock is given marks (RMR, Q), and they tell you how much support it needs. From inside always drill 20 to 30 m ahead.</p>
<h4>Ways of digging</h4>
<ul class="plain"><li>Rock ([[faces139]]): full face, top first and then the rest, a small tunnel first. With explosives or with a boring machine.</li>
<li>Soft ground: rods driven in ahead, needle beams, steel plates, compressed air, shield. If it's not deep: open trench, build, cover.</li>
<li>NATM: the rock holds itself. Sprayed concrete, bolts, and measure how it moves.</li></ul>
<h4>Shape and equipment</h4>
<p>Circle in soft ground, horseshoe in soft rock, arch on straight walls in good rock, egg for sewers. A finished tunnel needs a lining, a slope with a channel, light, air and ways out.</p>
<p class="trap"><b>Where people slip in the exam.</b> In NATM the rock is allowed to move a little, and you measure it. And an open trench is only for shallow tunnels.</p>`,
solved:[
{t:"Do the two teams meet, and when?",level:"basic",given:"A tunnel of 1000 m is dug from both ends. Each round gives 3 m, two rounds a day at each end. One team is wrong by one minute.",req:"How far it misses the middle, and how many days it takes.",assume:"The rock is good all the way. x is the shift, δ the error of the angle, L the way.",eq:"x = L tan δ",
rows:[["<b>Way of each team</b>","(1000 m)/2","500 m"],["<b>Shift in the middle</b> ([[meet139]])","500 × tan(1/60°)","0.145 m"],["<b>Way in one day,</b> each end","2 × 3","6 m"],["<b>Days</b>","500/6","84 days"]],
answer:"14.5 cm, 84 days.",meaning:"With a boring machine it would be faster. But it needs months before it can start.",mistakes:"People take one minute for nothing. A minute is 29 cm in a kilometre."}],
apply:`<div class="apply">
<p><span class="tag rec">Good practice</span>Drill thin holes ahead. In weak rock put in the support at once. Measure how the walls move. And plan the air for the smoke of a fire, not only for exhaust.</p>
<p><span class="tag acad">Academic simplification</span>The drawing shows rock without cracks. Real rock breaks along its joints and faults.</p></div>`,
code:[],
stops:`The fault zone did not "ask"; its low strength and stand-up time meant it collapsed before any support was placed.`,
practice:[
{level:"basic",q:"The most suitable shape for tunnels in soft ground under high pressure:",o:["Rectangular","Circular","Triangular","D-shaped"],a:1,w:"Uniform pressure."},
{level:"basic",q:"NATM principally uses:",o:["Cast-iron lining","Shotcrete, rock bolts and monitoring","Compressed air","Cut and cover"],a:1,w:"New Austrian method."},
{level:"pre",q:"Forepoling is used in:",o:["Hard rock","Soft ground","Underwater only","Cut and cover"],a:1,w:"Advance support."},
{level:"pre",q:"Alignment is transferred underground through a shaft using:",o:["Benkelman beam","Plumb wires (or gyro-theodolite)","Rain gauges","Current meter"],a:1,w:"Act 2."},
{level:"pre",q:"Long road tunnels typically need:",o:["Natural ventilation only","Mechanical ventilation","No ventilation","Compressed air"],a:1,w:"Emissions and fire."},
{level:"main",ar:true,q:"Assertion (A): Geological investigation is essential before tunnelling. Reason (R): Rock conditions govern the method, support and cost of a tunnel.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"The canal tunnel."}],
remember:["The load goes around the tunnel. Only the loose rock must be held.", "Rock: explosives or a boring machine. Soft ground: shield, forepoling, open trench.", "NATM: sprayed concrete, bolts, and measure.", "One minute of error is 29 cm in a kilometre.", "Air: wind up to about 500 m, then fans."],
formulas:[],
sources:["PW; Non-Highway Transport; Tunnel Engineering (thin; one class file)"]
});

NAGAR.q(13,{
t:"Why can't boats reach the old jetty any more?",short:"Harbours",
sub:"Terminology; classification; site selection; layout: breakwaters, wharves, jetties, piers, quays, dolphins, fenders, docks; tides, waves and littoral drift; navigational aids; dredging",
builds:`<a href="#act11-q11">11.11 River sediment</a>, <a href="#act7-q3">7.3 Piles</a>`,leads:`<a href="#act13-q11">13.11 Airports</a>`,
walk:{place:"The river jetty at low water",sk:"siltline",why:["poor planning","climate change"],sees:"The old river jetty (7.3) now stands beside a mudbank: silt brought down by floods from the bare hills has filled the berth, and boats cannot come alongside except at high water."},
talk:[
["n","The jetty's end sits on dry mud at low water; a boat waits out in the channel."],
["d","The piles are repaired, and still no boats."],
["v","A harbour is a place where water is deep and calm enough for vessels. Rivers and seas move sediment; a berth placed where the current slows will silt. Harbours need sites with natural depth and shelter, structures that break waves and steer currents, and dredging."],
["d","Then the river's sediment from 11.11 ends here."],
["v","Everything connects."]],
feeling:`<p>A harbour gives vessels shelter from waves and enough depth to berth and turn. Breakwaters create calm water; wharves, quays and jetties let ships load; fenders and dolphins absorb berthing impact; docks hold water at a constant level or allow ships to be repaired dry. Coastal sediment moves along shores (littoral drift) and into channels, so dredging is a permanent part of port operation.</p>`,
voice:{who:"The silted berth speaks",text:`<p>Every flood laid a little of the hills in me. Now I am a mudbank where boats once tied up. Dredge me, and green the hills, or move me to where the current runs deep.</p>`},
theory:`<p>This part is for looking things up. The lesson above shows what ships need.</p>
<h4>Harbours</h4>
<p>Natural, half natural or built by people. For trade, fishing, the navy or shelter. A harbour is the calm water, a port also has everything for loading. Look for deep water, shelter, little sand, firm ground and a road.</p>
<h4>Structures ([[harbour1310]])</h4>
<ul class="plain"><li>Breakwater: heap of stones or tetrapods, upright wall, or a wall on a heap.</li>
<li>Along the shore: wharf or quay. Out into the water: pier or jetty. Standing alone, to tie ships to: dolphin. Rubber in front: fender.</li>
<li>Wet dock: its gate keeps the water high. Dry dock: pumped empty for repairs. Floating dock: a tub that lifts the ship.</li>
<li>Lighthouse, light ship, buoys and beacons show the way.</li></ul>
<h4>Water and sand</h4>
<p>Spring tides are the largest, neap tides the smallest. Waves grow with the wind and with the length of open water (fetch). The sand wanders along the coast: a wall collects it on one side, and the other side is eaten away ([[drift]]). Dredgers take mud out with a grab, with buckets or with a pump.</p>
<p class="trap"><b>Where people slip in the exam.</b> A pier sticks out, a quay lies along the shore. The depth is measured at the lowest water. And the sand collects on the side from which it comes.</p>`,
solved:[
{t:"How deep for the ship, and how hard does it land?",level:"basic",given:"A ship of 10 000 tonnes goes 9 m deep. 0.6 m for waves and 0.9 m to spare. It touches the wall at 0.2 m/s, and the fender gives by 0.25 m.",req:"The depth, the energy, and the push on the wall.",assume:"The push of the fender stays the same while it gives.",eq:"E = ½mv²<br>F = E/s",
rows:[["<b>Depth</b> at the lowest water ([[berth1310]])","9 + 0.6 + 0.9","10.5 m"],["<b>Energy</b>","½ × 10 000 000 × 0.2²","200 000 J"],["<b>Push</b>","200 000/0.25","800 000 N = 800 kN"]],
answer:"10.5 m, 200 kJ, 800 kN.",meaning:"A wall without rubber gives perhaps 1 cm. Then it would be 20 000 kN.",mistakes:"People measure the depth at the average water. Twice a day it's lower."}],
apply:`<div class="apply">
<p><span class="tag rec">Good practice</span>Try currents and sand in a model before you build. Keep money for dredging every year. And look after the hills where the mud comes from.</p>
<p><span class="tag acad">Academic simplification</span>Nobody can calculate exactly how much sand will come. So measure the depth again and again.</p></div>`,
code:[],
stops:`The berth did not "fill itself"; where the river slows near the bank, its sediment settles (Stokes, 10.7), and nothing removed it.`,
practice:[
{level:"basic",q:"A structure projecting from the shore into deep water for berthing:",o:["Quay","Pier or jetty","Breakwater","Dry dock"],a:1,w:"Projecting."},
{level:"basic",q:"Tetrapods are used in:",o:["Rubble-mound breakwaters","Dry docks","Fenders","Lighthouses"],a:0,w:"Armour units."},
{level:"pre",q:"Littoral drift is:",o:["Tidal rise","Movement of sediment along the shore","Wave height","Ship drift"],a:1,w:"Longshore transport."},
{level:"pre",q:"A wet dock is:",o:["A dock for ship repair","A basin with lock gates maintaining water level","A floating dock","A breakwater"],a:1,w:"Tidal harbours."},
{level:"pre",q:"Fenders are provided to:",o:["Guide ships at night","Absorb berthing impact","Break waves","Dredge silt"],a:1,w:"Energy absorption."},
{level:"main",ar:true,q:"Assertion (A): A groyne on a coast causes accretion on one side and erosion on the other. Reason (R): It interrupts littoral drift.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"Updrift and downdrift."}],
remember:["A harbour needs deep and calm water.", "Depth = draught + waves + something to spare, at the lowest water.", "Along the shore: quay. Out into the water: pier.", "A wall collects sand on one side and starves the other.", "Fender: energy ½ m v² = push × way."],
formulas:[],
sources:["PW; Non-Highway Transport; Port, Harbour and Docks (class notes)"]
});

NAGAR.q(13,{
t:"Can Tripura have an airstrip?",short:"Airports",
sub:"Planning and site selection; aircraft characteristics; runway orientation and wind rose; basic runway length and corrections for elevation, temperature and gradient; runway and taxiway geometry; terminal area, aprons, hangars; visual aids",
builds:`<a href="#act13-q2">13.2 Geometric design</a>`,leads:`14 Planning`,
walk:{photo:"a13-airstrip",place:"The old airstrip on the plateau",sk:"map",why:["poor planning"],sees:"On the plateau above the town, an old airstrip lies cracked and overgrown. It was laid across the prevailing wind and too short for the hot summers, so aircraft could use it only on cool, calm mornings."},
talk:[
["n","A long, weedy strip of concrete on the plateau, a windsock in tatters."],
["d","It's long and flat. Why couldn't planes use it?"],
["v","Aircraft take off into the wind; a runway across the wind is unusable much of the time. And thin hot air gives less lift: a runway that serves a cool, low airport is too short for a hot, high one. The length must be corrected for elevation, temperature and slope."],
["d","So the wind and the weather set the runway."],
["v","Let's compute its length for Tripura's summer."]],
feeling:`<p>An airport's layout begins with the wind: runways are aligned so that the crosswind component stays within limits for a high percentage of the time (wind rose). Its length begins with the aircraft's needs at sea level in standard conditions and grows with elevation, temperature and gradient. Taxiways, aprons and terminals follow the traffic.</p>`,
voice:{who:"The old airstrip speaks",text:`<p>I was laid across the wind and cut short. On summer afternoons the air was too thin for planes to leave me. Turn me into the wind and lengthen me for the heat.</p>`},
theory:`<p>This part is for looking things up. The lesson above goes through one runway that was too short.</p>
<h4>Which way? ([[windrose]])</h4>
<p>Against the wind that blows most often. The runway must be usable on 95 % of the days without too much wind from the side. Otherwise you need two.</p>
<h4>How long? ([[runway]])</h4>
<ul class="plain"><li>Height: 7 % more for each 300 m.</li>
<li>Heat: 1 % more for each °C that the planning temperature T<sub>a</sub> + (T<sub>m</sub> − T<sub>a</sub>)/3 lies above the normal one, 15 − 0.0065h. T<sub>a</sub> is the average of the hottest month, T<sub>m</sub> the average of its daily highest.</li>
<li>Height and heat together at most 35 %.</li>
<li>Slope: 20 % more for each per cent, (highest − lowest point)/length.</li></ul>
<h4>The rest</h4>
<p>Taxiways and quick exits at about 30°, places to stand, terminal (in a line, with piers, with satellites), hangars, lights and marks, tower. Look for flat land without hills, fog, birds and houses.</p>
<p class="trap"><b>Where people slip in the exam.</b> First the height, then the heat on the new length, then the slope. And take only a third of the difference between T<sub>m</sub> and T<sub>a</sub>.</p>`,
sim:{name:"runway",title:"lengthen for the heat",cap:"ICAO runway length corrections: basic length, elevation, monthly mean and maximum temperatures of the hottest month, and effective gradient."},
solved:[
{t:"How long must the runway on the plateau be?",level:"main",given:"2000 m under the best conditions. 270 m above the sea. Hottest month: average 31 °C, average of the daily highest 46 °C. Slope 0.25 %.",req:"The length.",assume:"One step after the other. T is the planning temperature, T₀ the normal one at the height h.",eq:"T = T<sub>a</sub> + (T<sub>m</sub> − T<sub>a</sub>)/3<br>T₀ = 15 − 0.0065h",
rows:[["<b>Height</b> ([[runway]])","2000 × (1 + 0.07 × 270/300)","2126 m"],["<b>Normal temperature</b> there","15 − 0.0065 × 270","13.2 °C"],["<b>Planning temperature</b>","31 + (46 − 31)/3","36 °C"],["<b>Heat</b>","2126 × (1 + (36 − 13.245)/100)","2610 m"],["<b>Check:</b> height and heat together","2610/2000 − 1","30.5 % < 35 % ✓"],["<b>Slope</b>","2610 × (1 + 0.20 × 0.25)","2740 m"]],
answer:"2740 m.",meaning:"The heat adds 480 m, the height only 126. On a cool morning a much shorter run is enough.",mistakes:"People take the 46 °C. In the hottest hour you can wait."}],
apply:`<div class="apply">
<p><span class="tag rec">Good practice</span>Keep the air around the runway free of towers, and rubbish dumps far away, because of the birds. And don't allow houses where it's loud.</p>
<p><span class="tag acad">Academic simplification</span>Each plane needs its own length. These rules are for planning, the pilot calculates again for every flight.</p></div>`,
code:[],
stops:`The strip was not "too short" by itself; thinner, hotter air reduces engine thrust and lift, so take-off distance grows, which the corrections capture.`,
practice:[
{level:"basic",q:"The ICAO elevation correction is:",o:["1 % per 100 m","7 % per 300 m","10 % per 300 m","20 % per 1 %"],a:1,w:"PW notes."},
{level:"basic",q:"Runways are oriented using:",o:["Mass curve","Wind rose","Rating curve","S-curve"],a:1,w:"Wind coverage."},
{level:"pre",q:"Airport reference temperature =",o:["T<sub>a</sub> + (T<sub>m</sub> − T<sub>a</sub>)/3","(T<sub>a</sub> + T<sub>m</sub>)/2","T<sub>m</sub>","T<sub>a</sub>"],a:0,w:"Hottest month."},
{level:"pre",q:"Standard temperature at 1000 m elevation:",o:["15 °C","8.5 °C","21.5 °C","0 °C"],a:1,w:"15 °C − 0.0065 °C/m × 1000 m = 8.5 °C."},
{level:"pre",q:"Gradient correction:",o:["7 % per 1 %","20 % per 1 % effective gradient","1 % per 1 %","35 %"],a:1,w:"Applied last."},
{level:"main",ar:true,q:"Assertion (A): Airports at high elevation need longer runways. Reason (R): Lower air density reduces lift and engine thrust.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"Elevation correction."}],
remember:["Height: 7 % for each 300 m. Heat: 1 % for each °C. Slope: 20 % for each per cent.", "Planning temperature T_a + (T_m − T_a)/3, normal one 15 − 0.0065h.", "Height and heat together at most 35 %.", "Against the wind, usable on 95 % of the days.", "Number on the runway: direction divided by ten."],
formulas:[["Standard temperature","T = 15 − 0.0065h"],["ART","T_a + (T_m − T_a)/3"],["Gradient correction","20 % per 1 %"]],
relief:"The link road stands on a raised bank with culverts; the sharp curve above the ghat is banked, signed and fenced; the quarry trucks cross a weighbridge; the bypass slabs are doweled and sealed; the junction's lights turn green on time; the siding is relaid and ballasted; the jetty's berth is dredged. On the first market day, without a word, a bus pulls into the stand and children step down with their satchels.",
blessing:"Pūṣan, guardian of paths and travellers: what is well made leads safely home.",
sources:["PW; Non-Highway Transport; Airport Runway and Taxiway Design DPP Q9 (typed key)","Numbers in qa/act13_checks.py"]
});
