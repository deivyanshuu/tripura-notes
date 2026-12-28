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
theory:`<h4>Earthwork</h4>
<p>Embankment in layers (about 200–250 mm loose), compacted to specified dry density at near OMC; cuts with stable slopes and drains; mass-haul diagram for balancing cut and fill (Act 2).</p>
<h4>Pavement layers</h4>
<ul class="plain"><li>GSB (granular sub-base, drainage and filter), WMM (wet mix macadam, plant-mixed graded aggregate), WBM (water bound macadam, traditional).</li>
<li>Prime coat (low-viscosity binder on granular base), tack coat (thin binder between bituminous layers).</li>
<li>Bituminous macadam (BM), dense bituminous macadam (DBM), bituminous concrete (BC), semi-dense BC (SDBC), surface dressing, mastic asphalt.</li>
<li>Concrete pavements: slip-form or fixed-form paving, curing, joint sawing and sealing (13.5).</li></ul>
<h4>Quality and maintenance</h4>
<p>Field density (sand replacement, core cutter, nuclear gauge), layer thickness, surface regularity (straight edge), binder content, temperature of mix. Maintenance: routine (patching, crack sealing, drains), periodic (renewal coats), special. Evaluation: Benkelman beam rebound deflection for overlay design (characteristic deflection = mean + 2σ for important roads), roughness (bump integrator, IRI), skid resistance.</p>
<p class="trap"><b>Exam traps.</b> Prime coat on porous granular surfaces; tack coat between bituminous layers. Benkelman beam measures rebound deflection under a standard axle.</p>`,
solved:[],
apply:`<div class="apply">
<p><span class="tag rec">Good practice</span>MoRTH specifications (not on disk) for layer thickness and compaction; test strips; third-party quality audits (Act 14).</p>
<p><span class="tag acad">Academic simplification</span>Laboratory compaction targets assume uniform borrow soil; field variability is controlled by frequent testing.</p></div>`,
code:[],
stops:`The embankment did not "settle" from rain alone; its air voids, left by poor compaction, collapsed when wetted.`,
practice:[
{level:"basic",q:"A tack coat is applied:",o:["On a granular base","Between bituminous layers","On the subgrade","On concrete only"],a:1,w:"Bond between layers."},
{level:"basic",q:"The Benkelman beam measures:",o:["Roughness","Rebound deflection","Skid resistance","Density"],a:1,w:"For overlay design."},
{level:"pre",q:"WMM differs from WBM in that WMM is:",o:["Hand-placed stone with screenings","Plant-mixed graded aggregate with water","Bituminous","Concrete"],a:1,w:"Better quality control."},
{level:"pre",q:"Field density of compacted soil can be measured by:",o:["Marshall test","Sand replacement method","Penetration test","Los Angeles test"],a:1,w:"Or core cutter."},
{level:"pre",q:"A prime coat is applied on:",o:["Old bituminous surface","Porous granular base","Concrete slab","Subgrade only"],a:1,w:"Penetrates and seals."},
{level:"main",ar:true,q:"Assertion (A): Embankments are built in thin layers. Reason (R): Compaction equipment can densify only a limited depth effectively.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"Lift thickness."}],
remember:["Thin lifts at OMC; test density.","GSB, WMM/WBM, prime, BM/DBM, tack, BC.","Prime on granular; tack between bituminous.","Benkelman: mean + 2σ deflection.","Roughness IRI; skid resistance."],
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
theory:`<h4>Track</h4>
<ul class="plain"><li>Gauges (Indian Railways): broad 1676 mm, metre 1000 mm, narrow 762/610 mm; standard 1435 mm (metro and high-speed).</li>
<li>Rails: flat-footed sections (52 kg, 60 kg), wear, creep (longitudinal movement; anchors), welding (flash-butt, thermit); short welded, long welded and continuous welded rails (LWR/CWR) with stress-free temperature and switch expansion joints.</li>
<li>Sleepers: wooden, steel, cast iron, concrete (PSC, most common now); sleeper density M + x (M rail length in m).</li>
<li>Ballast: broken stone, depth and shoulder width per standard; fastenings: elastic rail clips, liners, pads.</li>
<li>Coning of wheels (1 in 20) and tilting of rails.</li></ul>
<h4>Resistance and haulage</h4>
<p>Train resistance: rolling, journal, wind (speed-dependent), gradient (W × slope), curve. Hauling capacity = μ × weight on driving axles (μ about 0.2 dry). Grade compensation on curves (BG 0.04 % per degree, as in PW notes).</p>
<h4>Curves and cant</h4>
<div class="eq">Equilibrium cant e = GV²/(127R) (G centre-to-centre of rails, mm; V km/h; R m)<br>degree of curve D ≈ 1750/R (BG, 30.5 m chord)</div>
<p>Cant deficiency (higher speed) and cant excess (lower speed) limits as in PW notes (BG: deficiency 75 mm generally; maximum cant 165–185 mm by route). Maximum permissible speed from cant + allowed deficiency; transition curves (cubic parabola) and negative cant on turnouts from curves.</p>
<h4>Points, crossings, stations, signals</h4>
<p>Turnout: switches (tongue and stock rails), crossing (nose, wing rails), check rails, lead; crossing number N (1 in N; angle by right-angle method tan α = 1/N). Crossovers, diamonds, scissors. Stations and yards (marshalling yards: flat, gravity, hump). Signalling and interlocking (prevent conflicting routes). Maintenance (mechanised tamping, track recording). Modernisation: LWR/CWR, concrete sleepers, high-speed corridors, dedicated freight corridors, Kavach (dated facts: check official sources; no PW source).</p>
<p class="trap"><b>Exam traps.</b> Cant uses gauge G between rail centres (≈ 1750 mm for BG). Creep and buckling are different: creep is longitudinal movement; buckling is lateral instability under compression.</p>`,
solved:[
{t:"Cant and speed on the siding's curve",level:"main",given:"BG (G ≈ 1750 mm); radius 875 m; equilibrium speed 80 km/h; cant deficiency limit 75 mm.",req:"Degree of curve, equilibrium cant, maximum speed.",assume:"Formulas as in PW notes.",eq:"e = GV²/127R<br>V<sub>max</sub> = √[127R(e + C<sub>d</sub>)/G]",rows:[["D","1750/875","2°"],["e","1750 × 80²/(127 × 875)","100.8 mm"],["V<sub>max</sub>","√[127 × 875 × 175.8/1750]","105.7 km/h"]],answer:"2° curve, 101 mm cant, maximum speed about 105 km/h.",meaning:"Slow goods trains on this curve run with cant excess, wearing the inner rail.",mistakes:"Using the gauge 1676 mm instead of the rail-centre distance."},
{t:"Hauling, turnouts and sleepers",level:"basic",given:"(a) Locomotive with 6 driving axles of 22 t, μ = 0.2. (b) Crossing number 12. (c) 13 m rails, sleeper density M + 7.",req:"(a) Tractive effort; (b) crossing angle; (c) sleepers per rail.",assume:"Right-angle method in (b).",eq:"T = μW<br>tan α = 1/N",rows:[["(a)","0.2 × 6 × 22 = 0.2 × 132","26.4 t"],["(b)","tan⁻¹(1/12)","4.76°"],["(c)","13 + 7","20 sleepers per rail length"]],answer:"26.4 t; 4.76°; 20.",meaning:"Adhesion limits what a locomotive can pull up a gradient.",mistakes:"Using total locomotive weight instead of driving-axle weight."}],
apply:`<div class="apply">
<p><span class="tag rec">Good practice</span>Indian Railways permanent way and LWR manuals (not on disk): stress-free (destressing) temperature, ballast shoulders, hot-weather patrolling; elastic fastenings; regular tamping.</p>
<p><span class="tag acad">Academic simplification</span>Cant formulas assume steady speed and ignore track irregularities.</p></div>`,
code:[],
stops:`The rail did not "step aside"; the compressive force EαΔT·A exceeded the lateral resistance of ballast and fastenings, so the track buckled (5.11).`,
practice:[
{level:"basic",q:"Broad gauge in India:",o:["1000 mm","1435 mm","1676 mm","762 mm"],a:2,w:"Most of the network."},
{level:"basic",q:"Coning of wheels helps to:",o:["Reduce weight","Keep the wheelset centred and negotiate curves","Increase friction","Reduce noise"],a:1,w:"Self-centring."},
{level:"pre",q:"Equilibrium cant for BG (G 1750 mm), V 60 km/h, R 600 m:",o:["52 mm","83 mm","100 mm","120 mm"],a:1,w:"1750 × 3600/(127 × 600) = 82.7."},
{level:"pre",q:"Creep of rails is:",o:["Vertical wear","Longitudinal movement of rails","Lateral buckling","Corrosion"],a:1,w:"Anchors resist it."},
{level:"pre",q:"Interlocking ensures:",o:["Rails are welded","Signals and points cannot set conflicting routes","Sleepers are spaced","Trains are cleaned"],a:1,w:"Safety."},
{level:"main",ar:true,q:"Assertion (A): Long welded rails need adequate ballast shoulders. Reason (R): The ballast provides the lateral resistance against buckling under thermal compression.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"The siding."}],
remember:["Gauges: BG 1676, MG 1000, NG 762/610, SG 1435 mm.","Sleeper density M + x.","Cant e = GV²/127R; D ≈ 1750/R (BG).","Tractive effort = μ × driving-axle weight.","Crossing: tan α = 1/N (right-angle)."],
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
theory:`<h4>Types and shapes</h4>
<p>By purpose (traffic, conveyance, services), by ground (rock, soft ground), by shape (circular, horseshoe, D-shaped, egg-shaped, rectangular for cut and cover).</p>
<h4>Surveying and geology</h4>
<p>Surface survey, transfer of alignment and levels underground through shafts (plumb wires, gyro-theodolites) and portals; geological investigation (Act 2.10): rock type, joints, faults, water; rock mass classification (RMR, Q system) guides support.</p>
<h4>Methods</h4>
<ul class="plain"><li>Rock: full-face, heading and bench, drift methods; drill and blast; tunnel boring machines.</li>
<li>Soft ground: needle beams, forepoling, liner plates, shields, compressed air, TBMs with pressure balance; cut and cover for shallow urban tunnels.</li>
<li>NATM: use the ground as part of the support, with shotcrete, rock bolts and monitoring of convergence.</li></ul>
<h4>Services</h4>
<p>Lining (concrete, precast segments), drainage, mucking (rail, conveyor, trucks), lighting, ventilation (natural for short tunnels; mechanical longitudinal or transverse for long ones), dust control and safety.</p>
<p class="trap"><b>Exam traps.</b> NATM relies on controlled deformation and monitoring. Cut and cover is for shallow tunnels only.</p>`,
solved:[],
apply:`<div class="apply">
<p><span class="tag rec">Good practice</span>Probe holes ahead of the face; support installed immediately in weak zones; convergence monitoring; ventilation design for vehicle emissions and fire.</p>
<p><span class="tag acad">Academic simplification</span>Rock is idealised as continuous; real behaviour is governed by joints and faults.</p></div>`,
code:[],
stops:`The fault zone did not "ask"; its low strength and stand-up time meant it collapsed before any support was placed.`,
practice:[
{level:"basic",q:"The most suitable shape for tunnels in soft ground under high pressure:",o:["Rectangular","Circular","Triangular","D-shaped"],a:1,w:"Uniform pressure."},
{level:"basic",q:"NATM principally uses:",o:["Cast-iron lining","Shotcrete, rock bolts and monitoring","Compressed air","Cut and cover"],a:1,w:"New Austrian method."},
{level:"pre",q:"Forepoling is used in:",o:["Hard rock","Soft ground","Underwater only","Cut and cover"],a:1,w:"Advance support."},
{level:"pre",q:"Alignment is transferred underground through a shaft using:",o:["Benkelman beam","Plumb wires (or gyro-theodolite)","Rain gauges","Current meter"],a:1,w:"Act 2."},
{level:"pre",q:"Long road tunnels typically need:",o:["Natural ventilation only","Mechanical ventilation","No ventilation","Compressed air"],a:1,w:"Emissions and fire."},
{level:"main",ar:true,q:"Assertion (A): Geological investigation is essential before tunnelling. Reason (R): Rock conditions govern the method, support and cost of a tunnel.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"The canal tunnel."}],
remember:["Shapes: circular, horseshoe, D, egg, rectangular.","Rock: drill & blast, TBM; soft: shield, forepoling, cut & cover.","NATM: shotcrete + bolts + monitoring.","Transfer alignment via shafts.","Ventilation: natural (short), mechanical (long)."],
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
theory:`<h4>Classification and site</h4>
<p>Natural, semi-natural, artificial; harbours of refuge, commercial, fishing, military; ports (harbour plus terminal facilities). Site: depth, shelter, sediment regime, connections to land transport, foundation conditions, room to expand.</p>
<h4>Structures</h4>
<ul class="plain"><li>Breakwaters: rubble mound (stone, armour units such as tetrapods), vertical wall, composite.</li>
<li>Berthing: wharves and quays (parallel to shore), piers and jetties (projecting), dolphins (isolated mooring structures), fenders (energy absorption).</li>
<li>Docks: wet docks (impounded water at constant level, lock entrances), dry docks (for repair), floating docks.</li>
<li>Transit sheds and warehouses; navigational aids: lighthouses, light vessels, buoys, beacons.</li></ul>
<h4>Coastal processes and dredging</h4>
<p>Tides (spring and neap), waves (height, period, fetch), littoral drift; groynes and breakwaters change drift patterns (accretion updrift, erosion downdrift). Dredgers: grab, bucket, suction, cutter-suction, trailing suction hopper; capital and maintenance dredging.</p>
<p class="trap"><b>Exam traps.</b> A pier projects into the water; a quay lies along the shore. Wet docks maintain water level with lock gates.</p>`,
solved:[],
apply:`<div class="apply">
<p><span class="tag rec">Good practice</span>Model studies (10.5) of currents and sediment for new berths; maintenance dredging budgets; catchment treatment upstream (11.6).</p>
<p><span class="tag acad">Academic simplification</span>Sediment transport is highly variable; field monitoring guides dredging.</p></div>`,
code:[],
stops:`The berth did not "fill itself"; where the river slows near the bank, its sediment settles (Stokes, 10.7), and nothing removed it.`,
practice:[
{level:"basic",q:"A structure projecting from the shore into deep water for berthing:",o:["Quay","Pier or jetty","Breakwater","Dry dock"],a:1,w:"Projecting."},
{level:"basic",q:"Tetrapods are used in:",o:["Rubble-mound breakwaters","Dry docks","Fenders","Lighthouses"],a:0,w:"Armour units."},
{level:"pre",q:"Littoral drift is:",o:["Tidal rise","Movement of sediment along the shore","Wave height","Ship drift"],a:1,w:"Longshore transport."},
{level:"pre",q:"A wet dock is:",o:["A dock for ship repair","A basin with lock gates maintaining water level","A floating dock","A breakwater"],a:1,w:"Tidal harbours."},
{level:"pre",q:"Fenders are provided to:",o:["Guide ships at night","Absorb berthing impact","Break waves","Dredge silt"],a:1,w:"Energy absorption."},
{level:"main",ar:true,q:"Assertion (A): A groyne on a coast causes accretion on one side and erosion on the other. Reason (R): It interrupts littoral drift.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"Updrift and downdrift."}],
remember:["Natural, semi-natural, artificial harbours.","Breakwaters: rubble mound, vertical, composite.","Quay/wharf along shore; pier/jetty projecting; dolphins; fenders.","Wet, dry, floating docks.","Dredging: capital and maintenance."],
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
theory:`<h4>Planning and orientation</h4>
<p>Site: flat land, good approaches free of obstructions, soil, drainage, weather (fog), access, noise, expansion room. Wind rose (type I direction–duration, type II, type III with speeds): choose orientation giving the highest wind coverage within the allowable crosswind (ICAO coverage of 95 %).</p>
<h4>Runway length corrections (ICAO, as in PW notes)</h4>
<ul class="plain"><li>Elevation: +7 % per 300 m above MSL.</li>
<li>Temperature: +1 % per 1 °C that the airport reference temperature (ART = T<sub>a</sub> + (T<sub>m</sub> − T<sub>a</sub>)/3, monthly mean of daily mean and of daily maximum for the hottest month) exceeds the standard temperature at that elevation (15 °C − 6.5 °C per 1000 m).</li>
<li>Check: combined elevation and temperature correction should not exceed 35 % (else special study).</li>
<li>Gradient: +20 % per 1 % effective gradient (applied after the others).</li></ul>
<h4>Geometry and facilities</h4>
<p>Runway width, shoulders, strips, transverse and longitudinal gradients, sight distance; taxiways and high-speed exit taxiways (turn-off angles around 30°); aprons, terminal concepts (linear, pier, satellite, transporter), hangars; visual aids (approach and runway lighting, markings, PAPI); air traffic control.</p>
<p class="trap"><b>Exam traps.</b> Apply corrections in order: elevation, then temperature on the corrected length, then gradient. ART uses one-third of the difference.</p>`,
sim:{name:"runway",title:"lengthen for the heat",cap:"ICAO runway length corrections: basic length, elevation, monthly mean and maximum temperatures of the hottest month, and effective gradient."},
solved:[
{t:"Runway for the plateau (PW sheet)",level:"main",given:"Basic runway length 2000 m; elevation 270 m; hottest month: mean of daily mean 31 °C, mean of daily maximum 46 °C; effective gradient 0.25 %.",req:"Corrected runway length.",assume:"ICAO corrections in sequence.",eq:"height: + 7 % for each 300 m<br>ART = T<sub>a</sub> + (T<sub>m</sub> − T<sub>a</sub>)/3<br>standard temperature = 15 − 0.0065 × height<br>heat: + 1 % for each °C above it<br>slope: + 20 % for each 1 % of effective gradient",rows:[["Elevation","7 % × 270/300 = 6.3 %","2000 → 2126 m"],["Standard temperature","15 − 0.0065 × 270","13.245 °C"],["ART","31 + (46 − 31)/3","36 °C"],["Temperature correction","(36 − 13.245) % of 2126","+483.8 m → 2609.8 m"],["Combined check","6.3 + 22.76","29.1 % < 35 % ✓"],["Gradient","20 % × 0.25 = 5 % of 2609.8","+130.5 m → 2740.3 m"]],answer:"About 2740 m (PW key 2740.27 m).",meaning:"Summer heat added more length than the plateau's height.",mistakes:"Applying all percentages to the basic length."}],
apply:`<div class="apply">
<p><span class="tag rec">Good practice</span>ICAO Annex 14 and DGCA requirements (not on disk); obstacle limitation surfaces; wildlife hazard control; noise contours in land-use planning.</p>
<p><span class="tag acad">Academic simplification</span>Basic length is aircraft-specific; corrections are for planning, not for operational performance.</p></div>`,
code:[],
stops:`The strip was not "too short" by itself; thinner, hotter air reduces engine thrust and lift, so take-off distance grows, which the corrections capture.`,
practice:[
{level:"basic",q:"The ICAO elevation correction is:",o:["1 % per 100 m","7 % per 300 m","10 % per 300 m","20 % per 1 %"],a:1,w:"PW notes."},
{level:"basic",q:"Runways are oriented using:",o:["Mass curve","Wind rose","Rating curve","S-curve"],a:1,w:"Wind coverage."},
{level:"pre",q:"Airport reference temperature =",o:["T<sub>a</sub> + (T<sub>m</sub> − T<sub>a</sub>)/3","(T<sub>a</sub> + T<sub>m</sub>)/2","T<sub>m</sub>","T<sub>a</sub>"],a:0,w:"Hottest month."},
{level:"pre",q:"Standard temperature at 1000 m elevation:",o:["15 °C","8.5 °C","21.5 °C","0 °C"],a:1,w:"15 − 6.5."},
{level:"pre",q:"Gradient correction:",o:["7 % per 1 %","20 % per 1 % effective gradient","1 % per 1 %","35 %"],a:1,w:"Applied last."},
{level:"main",ar:true,q:"Assertion (A): Airports at high elevation need longer runways. Reason (R): Lower air density reduces lift and engine thrust.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"Elevation correction."}],
remember:["Elevation +7 %/300 m; temperature +1 %/°C over standard; gradient +20 %/1 %.","Standard T = 15 − 0.0065h.","ART = T_a + (T_m − T_a)/3.","Elevation + temperature ≤ 35 %.","Wind coverage 95 %."],
formulas:[["Standard temperature","T = 15 − 0.0065h"],["ART","T_a + (T_m − T_a)/3"],["Gradient correction","20 % per 1 %"]],
relief:"The link road stands on a raised bank with culverts; the sharp curve above the ghat is banked, signed and fenced; the quarry trucks cross a weighbridge; the bypass slabs are doweled and sealed; the junction's lights turn green on time; the siding is relaid and ballasted; the jetty's berth is dredged. On the first market day, without a word, a bus pulls into the stand and children step down with their satchels.",
blessing:"Pūṣan, guardian of paths and travellers: what is well made leads safely home.",
sources:["PW; Non-Highway Transport; Airport Runway and Taxiway Design DPP Q9 (typed key)","Numbers in qa/act13_checks.py"]
});
