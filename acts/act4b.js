/* Act 4: chapters 4.6–4.9. Numbers: _build/curriculum/qa/act4_checks.py */
NAGAR.q(4,{
t:"Why do the wall's joints wash out?",short:"Mortars and masonry bonds",
sub:"Lime, cement and composite mortars; proportions and uses; tests; brick masonry bonds: English, Flemish and others; defects and their prevention",
builds:`<a href="#act4-q1">4.1 Bricks</a>, <a href="#act4-q2">4.2 Cement</a>`,leads:`<a href="#act8-q9">8.9 Masonry design</a>`,
walk:{place:"The boundary wall by the school",sk:"boundary",why:["bad materials","poor engineering"],sees:"The school's boundary wall has joints that rake out with a finger; one stretch has a long vertical crack running straight up through the courses. The mortar was mostly dirty sand with too little cement, and the bricks were laid with their vertical joints in line."},
talk:[
["n","A boundary wall, its joints sandy and hollow, a crack running straight up."],
["d","The crack goes up like a staircase made of one step."],
["v","Because the vertical joints are in line: the wall is a stack of columns, not a bonded wall. A bond staggers the joints so that every brick rests on two below it, spreading load and stopping cracks. And mortar too lean in cement simply washes out."],
["d","So the pattern of laying matters as much as the brick."],
["v","English bond, Flemish bond. Let's see why."]],
feeling:`<p>Mortar beds bricks evenly, bonds them, seals joints and distributes load. Its strength comes from the binder (lime or cement); sand gives bulk and reduces shrinkage. Bonding arranges bricks so that vertical joints are staggered (no continuous vertical joints), tying the wall into one mass.</p>`,
voice:{who:"The unbonded wall speaks",text:`<p>My bricks stand in columns, one on another, never across. My mortar is sand pretending to be cement. A crack found my straight joint and climbed me in a day. Bond me.</p>`},
theory:`<p>This part is for looking things up. The lesson above shows why walls crack.</p>
<h4>Mortar</h4>
<ul class="plain"><li>It gives each brick a bed, holds the bricks together and keeps rain out.</li>
<li>Walls 1 : 4 to 1 : 6, plaster 1 : 4, joints 1 : 3. With some lime it's softer to work with and cracks less.</li>
<li>Fat lime hardens in air, hydraulic lime under water too.</li></ul>
<h4>Bonds ([[bonds]])</h4>
<ul class="plain"><li>Stretcher: walls of half a brick. Header: curved walls.</li>
<li>English: one course long, one course ends. Strongest.</li>
<li>Flemish: long and end in every course. Looks best.</li>
<li>No joint above another, lap at least a quarter of a brick. The queen closer comes after the first header.</li></ul>
<h4>Stone, cavities, joints</h4>
<p>Random rubble, coursed rubble, ashlar. Through stones tie the two faces. A cavity of 50 mm keeps rain and heat out ([[cavity46]]). Height or length/thickness at most 27.</p>
<p class="trap"><b>Where people slip in the exam.</b> English is stronger, Flemish is prettier. The queen closer is a brick cut along, not across. And a mortar that's too strong lets the bricks crack.</p>`,
solved:[
{t:"Bricks, cement and sand for a wall",level:"pre",given:"A wall 5 m long, 3 m high and 0.2 m thick, mortar 1 : 6.",req:"Bricks, bags of cement and sand.",assume:"V is the wall, v one brick, D the dry mortar. A fifth is mortar, dry powder 1.33 times as much, bricks 0.19 × 0.09 × 0.09 m, a bag has 0.035 m³.",eq:"N = 0.8V/v<br>D = 0.2V × 1.33",
rows:[["<b>Wall</b>","5 m × 3 m × 0.2 m","3.0 m³"],["<b>Bricks</b>","a fifth is mortar: 0.8 × 3.0 m³ = 2.4 m³ of brick; (2.4 m³)/(0.19 m × 0.09 m × 0.09 m)","1559 bricks, say 1600"],["<b>Dry mortar</b>","0.2 × 3.0 m³ × 1.33","0.80 m³"],["<b>Cement:</b> 1 part of 7","(0.80 m³)/7 = 0.114 m³; a bag has 0.035 m³: (0.114 m³)/(0.035 m³)","3.3 bags"],["<b>Sand</b>","0.80 m³ × 6/7","0.69 m³"]],
answer:"1600 bricks, 4 bags, 0.7 m³ of sand.",meaning:"For 1 : 3 you'd need 6 bags, and the wall would crack through its bricks.",mistakes:"People divide by 6. 1 : 6 are seven parts."}],
apply:`<div class="apply">
<p><span class="tag rec">Good practice</span>Measure cement and sand in the same box. Use the mortar before it stiffens. Soak the bricks, fill every joint, and keep the wall wet for seven days.</p>
<p><span class="tag acad">Academic simplification</span>How strong a wall is depends on the brick and on the mortar together. The table stands in chapter 8.9.</p></div>`,
code:[],
stops:`The crack did not "find" the joint by cunning; aligned vertical joints form a continuous plane of weakness with no brick bridging it.`,
practice:[
{level:"basic",q:"In English bond, the queen closer is placed:",o:["At the end of every stretcher course","After the quoin header in header courses","Nowhere","In the middle of the wall"],a:1,w:"To break joints."},
{level:"basic",q:"Which bond has alternate headers and stretchers in every course?",o:["English","Flemish","Stretcher","Header"],a:1,w:"Each course."},
{level:"pre",q:"Header bond is preferred for:",o:["Half-brick partitions","Curved walls and footings","Garden walls","Brick-on-edge floors"],a:1,w:"Short units turn curves."},
{level:"pre",q:"Fat lime hardens by:",o:["Hydration","Carbonation (absorbing CO₂)","Evaporation only","Freezing"],a:1,w:"Slow."},
{level:"pre",q:"The main purpose of bonding in brickwork is to:",o:["Improve appearance only","Avoid continuous vertical joints and distribute load","Reduce mortar","Speed construction"],a:1,w:"Monolithic action."},
{level:"main",ar:true,q:"Assertion (A): English bond is stronger than Flemish bond for the same wall thickness. Reason (R): English bond has no continuous vertical joints inside the wall.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"Flemish has some internal straight joints."}],
remember:["No joint above another. Lap at least a quarter of a brick.", "English: strongest. Flemish: prettiest. Queen closer after the first header.", "Mortar a little weaker than the brick: 1 : 4 to 1 : 6.", "1 m³ of wall: 520 bricks and 0.2 m³ of mortar.", "At most 1.5 m in a day, soaked bricks, wet for a week.", "2 × rise + tread = 600 mm."],
formulas:[],
sources:["PW; BMC; Brick Masonry & Mortar (class notes, DPP)"]
});

NAGAR.q(4,{
t:"What ate the temple doors from inside?",short:"Timber",
sub:"Structure of a tree; classification; properties; defects; seasoning; decay and preservation; fire resistance; wood-based products",
builds:`<a href="#act4-q1">4.1</a>`,leads:`<a href="#act4-q8">4.8 Other materials</a>`,
walk:{photo:"a4-termite",place:"The temple doors",sk:"termite",why:["bad materials","poor engineering"],sees:"The temple's carved doors look whole, but a knock sounds hollow: termites have eaten the sapwood from inside, leaving a paper-thin shell. The timber was unseasoned, untreated sapwood, set straight on a damp floor."},
talk:[
["n","The temple doors, carved with lotuses. A knock: a dull, hollow sound."],
["d","Beautiful outside, hollow inside."],
["v","Sapwood, the young outer wood of the tree, is soft and full of sugars that insects and fungi love. Unseasoned, it shrinks and splits; untreated, it rots and is eaten. Heartwood, seasoned and treated, lasts centuries."],
["d","So timber needs drying and protecting before it is a material."],
["v","Exactly. Let's see how much water this timber held."]],
feeling:`<p>Wood is a natural composite of cellulose fibres in lignin, strong along the grain and weak across it, varying with species, moisture and defects. Fresh-cut timber holds much water; seasoning dries it to about the moisture of its surroundings so that it stops shrinking and resists decay. Preservatives protect it from fungi and insects.</p>`,
voice:{who:"The temple door speaks",text:`<p>I was cut from the soft outer wood and hung wet. The termites came up from the damp floor and ate me from within while my carvings stayed. Season my successor and treat it, and it will outlast us both.</p>`},
theory:`<p>This part is for looking things up. The lesson above shows why the doors rotted.</p>
<h4>The trunk ([[trunk]])</h4>
<p>From the middle: pith, dark heartwood that lasts, pale sapwood that's eaten, cambium that grows, bark. Hard wood: teak, sal, shisham. Soft wood: deodar, chir, kail. Bamboo and palm grow from inside.</p>
<h4>Water in wood ([[woodmc]])</h4>
<div class="eq">MC = (W − W<sub>d</sub>)/W<sub>d</sub> × 100</div>
<p>W is the wet and W<sub>d</sub> the dry weight. Below 25 to 30 % it shrinks and gets stronger. Season it to 10 to 12 % for a dry room.</p>
<h4>Protecting it</h4>
<ul class="plain"><li>Seasoning: in air, in water, in a kiln, by current.</li>
<li>Against termites and rot: creosote, salts of copper, chromium and arsenic, pressed in and not only painted on.</li>
<li>Against fire: thick beams, because charcoal protects them.</li></ul>
<h4>Boards</h4>
<p>Plywood (odd number of sheets, crossed), block board, particle board, fibre board, glued beams.</p>
<p class="trap"><b>Where people slip in the exam.</b> The water is compared with the dry weight, so it can be more than 100 %. Always wet or always dry wood doesn't rot, but wood that's sometimes wet does.</p>`,
solved:[
{t:"How wet is the wood?",level:"basic",given:"120 g as it came, 100 g after the oven.",req:"Its moisture, and whether it's ready.",assume:"Compared with the dry weight.",eq:"MC = (W − W<sub>d</sub>)/W<sub>d</sub> × 100",
rows:[["<b>Water</b>","120 g − 100 g","20 g"],["<b>Compared with the dry wood</b> ([[woodmc]])","20/100 × 100","20 %"]],
answer:"20 %. Too wet for a door, it needs 10 to 12 %.",meaning:"A door of 1 m, that shrinks by 2.5 % when it dries, gets a gap of 25 mm.",mistakes:"People divide by 120."}],
apply:`<div class="apply">
<p><span class="tag rec">Good practice</span>Ask for seasoned and treated heartwood. Keep it off wet floors. Treat the soil below the house against termites, and let air in.</p>
<p><span class="tag acad">Academic simplification</span>Each kind of tree is different. The numbers here are averages.</p></div>`,
code:[],
stops:`The door was not "eaten while its carvings stayed" by malice; termites consume cellulose from inside and avoid light, leaving the surface.`,
practice:[
{level:"basic",q:"The most durable part of a tree trunk:",o:["Sapwood","Heartwood","Bark","Cambium"],a:1,w:"Extractives."},
{level:"basic",q:"Teak is a:",o:["Softwood","Hardwood","Endogenous tree","Bamboo"],a:1,w:"Exogenous, broad-leaved."},
{level:"pre",q:"Moisture content of timber is expressed on the basis of:",o:["Wet weight","Oven-dry weight","Volume","Density"],a:1,w:"Dry basis."},
{level:"pre",q:"Plywood is made with an odd number of veneers to:",o:["Save glue","Balance stresses and avoid warping","Reduce weight","Increase thickness only"],a:1,w:"Symmetry."},
{level:"pre",q:"A crack running from the pith outward is a:",o:["Cup shake","Heart shake","Ring shake","Knot"],a:1,w:"Radial from centre."},
{level:"main",ar:true,q:"Assertion (A): Seasoning increases the strength and durability of timber. Reason (R): Removing water below the fibre saturation point stiffens the fibres and deprives fungi of moisture.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"Why season."}],
remember:["Heartwood lasts, sapwood is eaten.", "Moisture = (wet − dry)/dry. It shrinks only below 25 to 30 %.", "Across the rings it shrinks half as much as around them.", "Season to 10 to 12 % for inside.", "Plywood: odd number of sheets, crossed.", "A thick beam chars about 40 mm in an hour."],
formulas:[["Moisture content","(W − W_d)/W_d × 100"]],
sources:["PW; BMC; Timber 01–03 (class notes, DPP)","Numbers in qa/act4_checks.py"]
});

NAGAR.q(4,{
t:"Why had the steel rusted before it was laid?",short:"Steel, aluminium, glass, plastics, FRP and paints",
sub:"Iron and steel making; structural steel and reinforcing bars; alloying elements; aluminium; glass; polymers; fibre-reinforced polymers; paints, varnishes and distempers",
builds:`<a href="#act4-q1">4.1</a>`,leads:`<a href="#act9-q1">9.1 Steel design</a>, <a href="#act4-q9">4.9 Material science</a>`,
walk:{photo:"a4-rebar",place:"The steel yard behind the market",sk:"rail",why:["bad materials","poor planning"],sees:"Behind the market, bundles of reinforcing bars lie on bare earth in the rain, scaled with flaking rust; some carry no grade markings at all. Their mill certificates are missing."},
talk:[
["n","Rust-red bundles in the mud, flakes falling when lifted."],
["d","These were bought for the new school."],
["v","And left in the rain on bare soil, so they rusted before they ever met concrete. A thin film of rust does no harm; flaking scale reduces the section and the bond. And bars without marks or certificates may not be the grade they claim (9.1)."],
["d","So steel needs care before it is a skeleton."],
["v","As do glass, plastics and paints, each with its own nature."]],
feeling:`<p>Steel is iron with a little carbon and other elements that give strength and toughness; reinforcing bars are ribbed for bond and made by thermo-mechanical treatment (TMT) for strength with ductility. Aluminium is light and corrosion-resistant; glass is brittle and transparent; polymers are light and durable but weak and creep; FRPs combine strong fibres with polymer matrices. Paints protect surfaces from moisture and corrosion.</p>`,
voice:{who:"The rusted bar speaks",text:`<p>I lay in the mud through the monsoon with no cover and no name tag. My skin flaked away and with it some of my strength. Stack me on timber, under a roof, with my certificate.</p>`},
theory:`<p>This part is for looking things up. The lesson above has a table for each material.</p>
<h4>Iron and steel ([[steelgrades]])</h4>
<ul class="plain"><li>Cast iron 2 to 4.5 % of carbon, brittle. Wrought iron nearly none. Steel for buildings 0.15 to 0.3 %.</li>
<li>Chromium and nickel: stainless. Manganese: tough. Sulphur and phosphorus: bad.</li>
<li>Bars: Fe415, Fe500, Fe550, D for ductile (IS 1786). Plates and beams: E250 and higher (chapter 9.1).</li>
<li>1 m of a bar weighs d²/162 kg, d in mm.</li></ul>
<h4>Aluminium, plastics, fibres, glass</h4>
<ul class="plain"><li>Aluminium: a third of the weight and a third of the stiffness of steel, no rust.</li>
<li>Thermoplastics get soft in heat again (PVC, polythene), thermosets never (epoxy, bakelite).</li>
<li>Fibres in resin: E = E<sub>f</sub>V<sub>f</sub> + E<sub>m</sub>V<sub>m</sub> along them. f means fibre, m matrix, V the share of each.</li>
<li>Glass: toughened breaks into small blunt pieces, laminated holds together.</li></ul>
<h4>Paint</h4>
<p>Base covers, vehicle carries (linseed oil), pigment colours, thinner spreads (turpentine), drier hardens, extender fills. The primer stops the rust.</p>
<p class="trap"><b>Where people slip in the exam.</b> Thermo<em>plastics</em> can be melted again, thermo<em>sets</em> can't. Linseed oil is the vehicle, turpentine only the thinner. And toughened glass can't be cut any more.</p>`,
solved:[
{t:"Can the rusty bars be used?",level:"basic",given:"A bar of 12 mm. 1 m of it, brushed clean, weighs 0.84 kg.",req:"What it should weigh, and how much is gone.",assume:"Steel 7850 kg/m³. About 5 % less is still allowed for this size.",eq:"m = d²/162",
rows:[["<b>It should weigh</b>","12²/162, with the thickness in mm","0.889 kg for each metre"],["<b>Missing</b>","(0.889 kg − 0.84 kg)/(0.889 kg) × 100","5.5 %"]],
answer:"5.5 % is missing, a little too much. Send some to be tested.",meaning:"The bars at the bottom of the heap, in the water, are worse. Weigh those first.",mistakes:"People judge by the colour. Brown skin alone does no harm, missing steel does."},
{t:"A bar of glass fibre",level:"pre",given:"60 % of glass (70 000 N/mm²) in resin (3500 N/mm²).",req:"Its stiffness along and across the fibres.",assume:"The fibres all run one way.",eq:"along: E = E<sub>f</sub>V<sub>f</sub> + E<sub>m</sub>V<sub>m</sub><br>across: 1/E = V<sub>f</sub>/E<sub>f</sub> + V<sub>m</sub>/E<sub>m</sub>",
rows:[["<b>Along</b>","70 000 N/mm² × 0.60 + 3500 N/mm² × 0.40","43 400 N/mm²"],["<b>Across</b>","1/(0.60/70 000 + 0.40/3500)","8140 N/mm²"]],
answer:"43 400 along, 8140 across.",meaning:"Along it has a fifth of the stiffness of steel. So a beam with such bars bends more, though they're stronger.",mistakes:"People use the first formula in both directions. Across, the soft resin decides."}],
apply:`<div class="apply">
<p><span class="tag rec">Good practice</span>Keep steel on blocks and under a roof, sorted by size. Read the marks on the bars and ask for the certificate. Brush off loose rust.</p>
<p><span class="tag acad">Academic simplification</span>The numbers are usual values. For real work take those of the maker.</p></div>`,
code:[],
stops:`The bar did not "lose its name"; unmarked steel is untraceable, which is why traceability by marks and certificates is part of quality control (Act 14).`,
practice:[
{level:"basic",q:"The vehicle in an oil paint is usually:",o:["Turpentine","Linseed oil","White lead","Litharge"],a:1,w:"Binder carrier."},
{level:"basic",q:"Stainless steel owes its corrosion resistance mainly to:",o:["Carbon","Chromium","Manganese","Silicon"],a:1,w:"Passive oxide film."},
{level:"pre",q:"Thermoplastics differ from thermosets in that they:",o:["Cannot be remoulded","Soften on heating and can be remoulded","Are always brittle","Contain fibres"],a:1,w:"Reversible."},
{level:"pre",q:"TMT bars combine:",o:["High strength with ductility","Low strength with brittleness","High carbon with brittleness","No ribs"],a:0,w:"Quenched surface, ductile core."},
{level:"pre",q:"Laminated glass is used where:",o:["Cost must be lowest","Safety against shattering is needed","Heat resistance is needed only","Colour is needed"],a:1,w:"Interlayer holds fragments."},
{level:"main",ar:true,q:"Assertion (A): Reinforcement with loose, flaky rust should be cleaned before use. Reason (R): Loose scale reduces bond with concrete.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"Tight thin rust is acceptable."}],
remember:["More carbon: harder, more brittle. Cast iron 2 to 4.5 %, steel for buildings about 0.2 %.", "Fe500D: yields at 500 N/mm², D = ductile. TMT: hard skin, tough core.", "1 m of bar = d²/162 kg.", "Aluminium: a third as heavy, a third as stiff.", "Thermoplastics melt again, thermosets don't.", "Primer stops rust, colour protects the primer."],
formulas:[],
sources:["PW; BMC; Steel and Aluminium, Glass & FRP, Plastics, Paints and Varnishes (class notes, DPP)"]
});

NAGAR.q(4,{
t:"Why does one steel bend and another shatter?",short:"Material science",
sub:"Atomic structure and bonding; crystal structures, packing, Miller indices; defects; phase diagrams and the iron–carbon system; heat treatment; mechanical properties and testing; corrosion; electrical and magnetic materials; composites, ceramics, polymers, nanomaterials",
builds:`<a href="#act5-q1">5.1 Stress–strain</a>, <a href="#act4-q8">4.8</a>`,leads:`<a href="#act9-q1">9.1</a>`,
walk:{place:"The broken railing (9.1) again",sk:"railing",why:["bad materials"],sees:"Back at the canal bridge, the snapped railing post (9.1) lies beside a good steel post that was bent by the same cart but held. Under a lens, the broken face is granular and bright; the bent post's metal is stretched and smooth."},
talk:[
["n","Two posts side by side: one snapped, one bent."],
["d","Same cart, same blow. One bent, one broke."],
["v","Look inside the metal. Atoms in a crystal lattice slip past each other along planes when there are dislocations to carry the slip: that is ductility. Impurities, coarse grains, too much carbon or the wrong heat treatment pin the dislocations or make brittle phases, and the metal cracks instead of flowing."],
["d","So material science explains what the tests measure."],
["v","From atoms to beams."]],
feeling:`<p>A material's properties follow from its atoms, their bonds and their arrangement. Metals have crystal lattices whose defects (vacancies, dislocations, grain boundaries) govern strength and ductility; phase diagrams show which phases form at each composition and temperature; heat treatment changes the microstructure and hence the properties. The same ideas explain corrosion, conductivity and magnetism.</p>`,
voice:{who:"The snapped post speaks",text:`<p>My crystals were coarse and full of impurities, and my slip planes were locked. When the cart struck, I had no way to give, so I cracked along my grains. My neighbour flowed and survived.</p>`},
theory:`<p>This part is for looking things up. The lesson above explains why the post snapped.</p>
<h4>Atoms and crystals ([[crystals]])</h4>
<ul class="plain"><li>Bonds: ionic, covalent, metallic, and the weak ones between molecules.</li>
<li>Filled: simple cubic 52 %, BCC 68 % (iron), FCC 74 % (aluminium, copper), hexagonal 74 % (zinc).</li>
<li>Faults: points, lines (dislocations), surfaces (grain borders).</li>
<li>Planes: 1/where they cut the edges (Miller).</li></ul>
<h4>Making metal stronger</h4>
<p>Smaller grains (Hall and Petch: σ<sub>y</sub> = σ₀ + k/√d), foreign atoms, bending it cold, tiny hard particles.</p>
<h4>Steel and heat ([[ironcarbon]])</h4>
<ul class="plain"><li>Ferrite is soft, cementite hard, pearlite both in layers, austenite only when hot, martensite when quenched.</li>
<li>0.8 % at 727 °C is the eutectoid, 4.3 % at 1147 °C the eutectic.</li>
<li>Annealing: soft. Normalising: fine grains. Quenching: hard and brittle. Tempering: tough again.</li></ul>
<h4>Breaking and rusting</h4>
<p>Charpy finds the temperature at which steel gets brittle ([[charpy]]). Fatigue comes from many loads, creep from heat and time. Rust needs water, air and two places with different voltage. Against it: coats, zinc, a counter-current.</p>
<p class="trap"><b>Where people slip in the exam.</b> BCC steel gets brittle in the cold, FCC metals don't. A corner belongs to eight cells, a face to two. Quenching makes hard, tempering makes tough.</p>`,
solved:[
{t:"How full is a crystal?",level:"basic",given:"Balls of the radius r. FCC: 4 in a cube of a = 2√2 r. BCC: 2 in a cube of a = 4r/√3.",req:"Which share of the room is filled.",assume:"The balls touch. APF is the share that's filled, n the number of atoms in a cube.",eq:"APF = n × (4/3)πr³/a³",
rows:[["<b>FCC</b> ([[crystals]]), r/a = 1/(2√2)","4 × (4/3) × π × (1/(2√2))³","0.74"],["<b>BCC,</b> r/a = √3/4","2 × (4/3) × π × (√3/4)³","0.68"]],
answer:"74 % and 68 %.",meaning:"That's why iron shrinks when it changes from BCC to FCC in the heat.",mistakes:"People count 8 + 1 = 9 atoms in BCC. Each corner belongs to eight cubes."},
{t:"Smaller grains, stronger steel",level:"pre",given:"σ₀ = 70 N/mm², k = 0.74 N/mm² × √m. The grains shrink from 0.04 mm to 0.01 mm.",req:"The yield stress before and after.",assume:"Hall and Petch.",eq:"σ<sub>y</sub> = σ₀ + k/√d",
rows:[["<b>Coarse,</b> d = 4 × 10⁻⁵ m","70 + 0.74/√(4 × 10⁻⁵)","187 N/mm²"],["<b>Fine,</b> d = 1 × 10⁻⁵ m","70 + 0.74/√(1 × 10⁻⁵)","304 N/mm²"]],
answer:"187 and 304 N/mm².",meaning:"It's the only way that makes steel stronger and tougher at the same time.",mistakes:"People put in d in mm. k goes with metres here."}],
apply:`<div class="apply">
<p><span class="tag rec">Good practice</span>For cold places order steel whose Charpy value is tested. Don't let two different metals touch where it's wet. Give pipes in the ground a block of zinc or a counter-current.</p>
<p><span class="tag acad">Academic simplification</span>Atoms aren't hard balls, and real metal has many small crystals. But the picture explains a lot.</p></div>`,
code:[],
stops:`The post did not "refuse to give"; with dislocations pinned and grain boundaries weakened by impurities, cleavage fracture needed less energy than plastic flow.`,
practice:[
{level:"basic",q:"APF of an FCC lattice:",o:["0.52","0.68","0.74","0.90"],a:2,w:"Close packed."},
{level:"basic",q:"Martensite is produced by:",o:["Slow cooling","Rapid quenching of austenite","Annealing","Tempering"],a:1,w:"Hard, brittle."},
{level:"pre",q:"Edge and screw dislocations are:",o:["Point defects","Line defects","Planar defects","Volume defects"],a:1,w:"Line."},
{level:"pre",q:"The eutectoid composition of steel is about:",o:["0.02 % C","0.8 % C","2 % C","4.3 % C"],a:1,w:"Pearlite (0.76–0.8 % in different texts)."},
{level:"pre",q:"Cathodic protection makes the protected structure the:",o:["Anode","Cathode","Electrolyte","Insulator"],a:1,w:"Sacrificial anode or impressed current."},
{level:"main",ar:true,q:"Assertion (A): Fine-grained steel is both stronger and tougher than coarse-grained steel. Reason (R): Grain boundaries obstruct dislocation motion and crack propagation.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"Hall–Petch."}],
remember:["Filled: BCC 68 %, FCC 74 %.", "Metal bends because dislocations move. What stops them makes it strong.", "Fine grains: σ_y = σ₀ + k/√d.", "BCC steel is brittle in the cold, FCC isn't.", "Quench: hard. Temper: tough. Anneal: soft. Normalise: fine.", "Two metals in water: the one nearer to magnesium dissolves."],
formulas:[["Packing factor","APF = n(4/3)πr³/a³"],["Hall–Petch","σ_y = σ_0 + kd^(−1/2)"]],
relief:"The kiln burns its bricks fully and the salt-free earth is chosen; the godown's cement stands on platforms and is used in order; the sand is washed and weighed; the hall's slab is cured under wet sacking; the cube register shows its results above the line; new doors of seasoned, treated heartwood hang in the temple; the steel lies covered, with its certificates. On a clear morning, without a word, a potter at the kiln lifts a brick from the stack, taps it, and smiles at the ring.",
blessing:"Agni, who tempers clay and steel: what has passed through the fire well endures.",
sources:["PW; Mechanical Materials, Electrical Materials (class notes)","Numbers in qa/act4_checks.py"]
});

NAGAR.q(4,{
t:"Why did the lamp at the jetty go out?",short:"Wires, insulators, magnets, chips",
sub:"Conductors, resistivity and temperature; thermoelectric effects; superconductors; dielectrics, polarisation and losses; piezo-, pyro- and ferroelectric materials; magnetic materials, hysteresis, ferrites; semiconductors, doping, Hall effect",
builds:`<a href="#act4-q9">4.9 Material science</a>`,leads:`<a href="#act5-q1">5.1 Stress and strain</a>`,
walk:{place:"The jetty after sunset",plain:true,why:["poor engineering"],sees:"A new solar lamp on the jetty has gone dark. In its open box, a copper wire is twisted together with an aluminium one, and the joint has turned to green and white powder in the salt air."},
theory:`<p>This part is for looking things up. The lesson above explains each letter.</p>
<h4>What conducts</h4>
<div class="eq">J = σE<br>σ = ne²τ/m = neμ<br>ρ₂ = ρ₁(1 + αΔT)<br>H<sub>c</sub> = H₀[1 − (T/T<sub>c</sub>)²]</div>
<p>In an alloy the resistance from heat and the one from faults add up. A superconductor below T<sub>c</sub> has no resistance and pushes the magnetic field out.</p>
<h4>What insulates</h4>
<div class="eq">P = ε₀(ε<sub>r</sub> − 1)E = NαE<br>tan δ = ε″/ε′<br>heat in each m³ = ωε₀ε′ tan δ E²</div>
<h4>Magnets ([[loop410]])</h4>
<div class="eq">B = μ₀(H + M)<br>M = χ<sub>m</sub>H<br>μ<sub>r</sub> = 1 + χ<sub>m</sub></div>
<p>χ<sub>m</sub> is a little below 0 for diamagnetic, a little above 0 for paramagnetic and very large for ferromagnetic materials, for iron up to 1043 K.</p>
<h4>Semiconductors ([[bands410]])</h4>
<div class="eq">σ = e(nμ<sub>n</sub> + pμ<sub>p</sub>)<br>np = n<sub>i</sub>²<br>V<sub>H</sub> = BI/(new)<br>R<sub>H</sub> = 1/(ne)</div>
<p class="trap"><b>Where people slip in the exam.</b> A hot metal conducts worse, a hot pure semiconductor better. A doped one is still neutral as a whole. And everything ferroelectric is also pyroelectric and piezoelectric, but not the other way round.</p>`,
solved:[
{t:"How strong is this magnet?",level:"main",given:"M = 3300 A/m, B = 0.0044 T.",req:"H and μ<sub>r</sub>.",assume:"M and H point the same way.",eq:"B = μ₀(H + M)<br>μ<sub>r</sub> = 1 + M/H",
rows:[["<b>H and M together</b>","0.0044/(4π × 10⁻⁷)","3501 A/m"],["<b>H alone</b>","3501 A/m − 3300 A/m","201 A/m"],["<b>How many times stronger</b> than in air","1 + (3300 A/m)/(201 A/m)","17.4"]],
answer:"H = 201 A/m, μ<sub>r</sub> = 17.4.",meaning:"Nearly all of the field comes from the material itself.",mistakes:"People forget to take away M and get μ<sub>r</sub> = 1."},
{t:"How much voltage is lost on the way to the lamp?",level:"basic",given:"A copper wire of 2.5 mm², 100 m there and 100 m back, 10 A. ρ = 1.72 × 10⁻⁸ ohm·m at 20 °C, α = 0.0039. In the sun it has 60 °C.",req:"The voltage that's lost.",assume:"The joints are good.",eq:"R = ρL/A<br>ρ₂ = ρ₁(1 + αΔT)<br>V = IR",
rows:[["<b>Copper at 60 °C</b>","1.72 × 10<sup>−8</sup> ohm·m × (1 + 0.0039 per °C × 40 °C)","1.99 × 10⁻⁸ ohm·m"],["<b>Resistance,</b> there and back","(1.99 × 10<sup>−8</sup> ohm·m × 200 m)/(2.5 × 10<sup>−6</sup> m²)","1.59 ohm"],["<b>Lost</b>","10 A × 1.59 ohm","15.9 V"]],
answer:"16 V of 230, that's 7 %.",meaning:"That's more than you should lose. Take 4 mm², and it's 10 V.",mistakes:"People count the wire only once. The current also has to come back."}],
apply:`<div class="apply">
<p><span class="tag rec">Good practice</span>Never twist copper and aluminium together. Take a clamp made for both, keep it dry and seal it. Choose the wire by the current and by its length.</p>
<p><span class="tag acad">Academic simplification</span>We let electrons run like a gas. The full picture needs quantum mechanics.</p></div>`,
code:[],
stops:`A salty joint between two metals is a small battery, and the aluminium dissolves.`,
practice:[
{level:"basic",q:"When a pure metal gets hotter, its resistivity",o:["falls","rises","stays the same","becomes zero"],a:1,w:"The atoms shake more, and electrons bump into them more often."},
{level:"basic",q:"Boron in silicon makes it",o:["n-type","p-type","intrinsic","superconducting"],a:1,w:"Three outer electrons: a hole is left."},
{level:"pre",q:"For the core of a transformer you want",o:["a fat hysteresis loop","a thin hysteresis loop","a diamagnetic material","a superconductor"],a:1,w:"The area of the loop is lost as heat."},
{level:"pre",q:"In a superconductor below its critical temperature, the magnetic susceptibility is",o:["0","+1","−1","very large"],a:2,w:"B = 0, so M = −H."},
{level:"pre",q:"Which polarisation gets weaker with heat?",o:["electronic","ionic","orientational","none"],a:2,w:"Heat shakes the dipoles out of line: 1/T."}],
remember:["σ = n e μ. Hot metal conducts worse, hot silicon better.", "Superconductor: no resistance and no field inside.", "P = ε₀(ε_r − 1)E. Heat with tan δ.", "B = μ₀(H + M). The area of the loop is lost as heat.", "n p = n_i². The Hall effect tells kind, number and how easily they run."],
formulas:[["Resistance and temperature","ρ₂ = ρ₁(1 + αΔT)"],["Polarisation","P = ε₀(ε_r − 1)E"],["Flux density","B = μ₀(H + M)"],["Mass action","np = ni²"],["Hall coefficient","R_H = 1/(ne)"]],
relief:"The jetty lamp burns through the night. Every joint on the shore now sits in a sealed box, with the right clamp, and the boatmen come home by its light.",
blessing:"Agni, lightning in the cloud and lamp in the hand: may your light find a clean path.",
sources:["PW; Electrical Materials (class notes, practice sheet)"]
});
