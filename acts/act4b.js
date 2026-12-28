/* Act 4 · chapters 4.6–4.9. Numbers: _build/curriculum/qa/act4_checks.py */
NAGAR.q(4,{
t:"Why do the wall's joints wash out?",short:"Mortars and masonry bonds",
sub:"Lime, cement and composite mortars · proportions and uses · tests · brick masonry bonds: English, Flemish and others · defects and their prevention",
builds:`<a href="#act4-q1">4.1 Bricks</a> · <a href="#act4-q2">4.2 Cement</a>`,leads:`<a href="#act8-q9">8.9 Masonry design</a>`,
walk:{place:"The boundary wall by the school",sk:"boundary",why:["bad materials","poor engineering"],sees:"The school's boundary wall has joints that rake out with a finger; one stretch has a long vertical crack running straight up through the courses. The mortar was mostly dirty sand with too little cement, and the bricks were laid with their vertical joints in line."},
talk:[
["n","A boundary wall, its joints sandy and hollow, a crack running straight up."],
["d","The crack goes up like a staircase made of one step."],
["v","Because the vertical joints are in line: the wall is a stack of columns, not a bonded wall. A bond staggers the joints so that every brick rests on two below it, spreading load and stopping cracks. And mortar too lean in cement simply washes out."],
["d","So the pattern of laying matters as much as the brick."],
["v","English bond, Flemish bond. Let's see why."]],
feeling:`<p>Mortar beds bricks evenly, bonds them, seals joints and distributes load. Its strength comes from the binder (lime or cement); sand gives bulk and reduces shrinkage. Bonding arranges bricks so that vertical joints are staggered (no continuous vertical joints), tying the wall into one mass.</p>`,
voice:{who:"The unbonded wall speaks",text:`<p>My bricks stand in columns, one on another, never across. My mortar is sand pretending to be cement. A crack found my straight joint and climbed me in a day. Bond me.</p>`},
theory:`<h4>Mortars</h4>
<p>Lime mortar (fat lime hardens slowly by carbonation; hydraulic lime by hydration), cement mortar (1:3 to 1:6 for masonry; 1:3 to 1:4 for plaster), composite (cement–lime: better workability and less cracking), surkhi and fly-ash mortars. Tests: compressive strength (cubes), water retention, setting time, adhesion. Functions: bed, bond, seal, finish.</p>
<h4>Bonds</h4>
<ul class="plain"><li>Stretcher bond (half-brick walls), header bond (curved walls, footings).</li>
<li>English bond: alternate courses of headers and stretchers; queen closer after the first header; strongest for one-brick walls and above.</li>
<li>Flemish bond: headers and stretchers alternate in each course; better appearance, slightly weaker; double and single Flemish.</li>
<li>Others: garden-wall, raking, dutch, facing, brick-on-edge. Rules: no continuous vertical joints, minimum lap of a quarter brick, uniform thickness.</li></ul>
<h4>Defects</h4>
<p>Efflorescence, sulphate attack on mortar, cracking (settlement, thermal, shrinkage), dampness, poor bond; remedies: proper curing, DPC, movement joints, good bricks.</p>
<p class="trap"><b>Exam traps.</b> Queen closer used in English bond after the quoin header. Flemish bond is more attractive, English stronger.</p>`,
solved:[],
apply:`<div class="apply">
<p><span class="tag rec">Good practice</span>Batch mortar by volume with measured boxes; use within its working life; soak bricks before laying; rake and point joints; cure masonry for seven days.</p>
<p><span class="tag acad">Academic simplification</span>Masonry strength depends on unit and mortar together (8.9).</p></div>`,
code:[],
stops:`The crack did not "find" the joint by cunning; aligned vertical joints form a continuous plane of weakness with no brick bridging it.`,
practice:[
{level:"basic",q:"In English bond, the queen closer is placed:",o:["At the end of every stretcher course","After the quoin header in header courses","Nowhere","In the middle of the wall"],a:1,w:"To break joints."},
{level:"basic",q:"Which bond has alternate headers and stretchers in every course?",o:["English","Flemish","Stretcher","Header"],a:1,w:"Each course."},
{level:"pre",q:"Header bond is preferred for:",o:["Half-brick partitions","Curved walls and footings","Garden walls","Brick-on-edge floors"],a:1,w:"Short units turn curves."},
{level:"pre",q:"Fat lime hardens by:",o:["Hydration","Carbonation (absorbing CO₂)","Evaporation only","Freezing"],a:1,w:"Slow."},
{level:"pre",q:"The main purpose of bonding in brickwork is to:",o:["Improve appearance only","Avoid continuous vertical joints and distribute load","Reduce mortar","Speed construction"],a:1,w:"Monolithic action."},
{level:"main",ar:true,q:"Assertion (A): English bond is stronger than Flemish bond for the same wall thickness. Reason (R): English bond has no continuous vertical joints inside the wall.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"Flemish has some internal straight joints."}],
remember:["Mortar functions: bed, bond, seal, finish.","Cement mortar 1:3–1:6; composite cement–lime.","English: alternate header and stretcher courses; queen closer.","Flemish: alternate headers and stretchers in each course.","No continuous vertical joints."],
formulas:[],
sources:["PW · BMC · Brick Masonry & Mortar (class notes, DPP)"]
});

NAGAR.q(4,{
t:"What ate the temple doors from inside?",short:"Timber",
sub:"Structure of a tree · classification · properties · defects · seasoning · decay and preservation · fire resistance · wood-based products",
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
theory:`<h4>Structure and classification</h4>
<p>Pith, heartwood (dark, durable), sapwood (light, perishable), cambium, bark, medullary rays, annual rings. Exogenous (hardwood: teak, sal, shisham; softwood: deodar, pine, chir) and endogenous (bamboo, palm).</p>
<h4>Properties and defects</h4>
<p>Strength along and across the grain, density, moisture content (MC = (W − W<sub>d</sub>)/W<sub>d</sub>), fibre saturation point (about 25–30 %; below it strength rises and shrinkage begins). Defects: knots, shakes (heart, cup, star, ring), checks, twisted fibres, upsets, rind galls; seasoning defects (warping, bowing, splitting, honeycombing); decay (dry rot, wet rot) and insects (termites, beetles).</p>
<h4>Seasoning and preservation</h4>
<p>Natural (air) seasoning; artificial: kiln, boiling, chemical, electrical; water seasoning. Preservatives: coal tar, creosote (oil type), copper–chrome–arsenic (CCA) and other water-borne salts; methods: brushing, spraying, dipping, pressure impregnation (full-cell and empty-cell). Fire resistance: large sections char and protect the core; fire-retardant treatments.</p>
<h4>Wood products</h4>
<p>Plywood (odd number of veneers, grains crossed), particle board, fibre board, block and lamin boards, glulam.</p>
<p class="trap"><b>Exam traps.</b> Moisture content is on the dry-weight basis. Heartwood is more durable than sapwood. Plywood uses an odd number of plies.</p>`,
solved:[
{t:"How wet was the timber?",level:"basic",given:"A sample weighs 120 g as received and 100 g oven-dry.",req:"Moisture content.",assume:"Dry-weight basis.",eq:"MC = (W − W<sub>d</sub>)/W<sub>d</sub>",rows:[["MC","(120 − 100)/100","20 %"]],answer:"20 %: too wet for joinery (season to about 10–12 % for indoor use as taught).",meaning:"The door was hung far wetter, and shrank and split.",mistakes:"Dividing by the wet weight."}],
apply:`<div class="apply">
<p><span class="tag rec">Good practice</span>Specify seasoned, treated heartwood; keep timber off damp floors; anti-termite treatment of soil under buildings; ventilate.</p>
<p><span class="tag acad">Academic simplification</span>Moisture–strength relations vary by species.</p></div>`,
code:[],
stops:`The door was not "eaten while its carvings stayed" by malice; termites consume cellulose from inside and avoid light, leaving the surface.`,
practice:[
{level:"basic",q:"The most durable part of a tree trunk:",o:["Sapwood","Heartwood","Bark","Cambium"],a:1,w:"Extractives."},
{level:"basic",q:"Teak is a:",o:["Softwood","Hardwood","Endogenous tree","Bamboo"],a:1,w:"Exogenous, broad-leaved."},
{level:"pre",q:"Moisture content of timber is expressed on the basis of:",o:["Wet weight","Oven-dry weight","Volume","Density"],a:1,w:"Dry basis."},
{level:"pre",q:"Plywood is made with an odd number of veneers to:",o:["Save glue","Balance stresses and avoid warping","Reduce weight","Increase thickness only"],a:1,w:"Symmetry."},
{level:"pre",q:"A crack running from the pith outward is a:",o:["Cup shake","Heart shake","Ring shake","Knot"],a:1,w:"Radial from centre."},
{level:"main",ar:true,q:"Assertion (A): Seasoning increases the strength and durability of timber. Reason (R): Removing water below the fibre saturation point stiffens the fibres and deprives fungi of moisture.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"Why season."}],
remember:["Heartwood durable; sapwood perishable.","MC = (W − Wd)/Wd; FSP ≈ 25–30 %.","Defects: knots, shakes, checks; decay; insects.","Seasoning: air, kiln, water, chemical; preservatives: creosote, CCA; pressure methods.","Plywood: odd number of crossed plies."],
formulas:[["Moisture content","(W − Wd)/Wd × 100"]],
sources:["PW · BMC · Timber 01–03 (class notes, DPP)","Numbers in qa/act4_checks.py"]
});

NAGAR.q(4,{
t:"Why had the steel rusted before it was laid?",short:"Steel, aluminium, glass, plastics, FRP and paints",
sub:"Iron and steel making · structural steel and reinforcing bars · alloying elements · aluminium · glass · polymers · fibre-reinforced polymers · paints, varnishes and distempers",
builds:`<a href="#act4-q1">4.1</a>`,leads:`<a href="#act9-q1">9.1 Steel design</a> · <a href="#act4-q9">4.9 Material science</a>`,
walk:{photo:"a4-rebar",place:"The steel yard behind the market",sk:"rail",why:["bad materials","poor planning"],sees:"Behind the market, bundles of reinforcing bars lie on bare earth in the rain, scaled with flaking rust; some carry no grade markings at all. Their mill certificates are missing."},
talk:[
["n","Rust-red bundles in the mud, flakes falling when lifted."],
["d","These were bought for the new school."],
["v","And left in the rain on bare soil, so they rusted before they ever met concrete. A thin film of rust does no harm; flaking scale reduces the section and the bond. And bars without marks or certificates may not be the grade they claim (9.1)."],
["d","So steel needs care before it is a skeleton."],
["v","As do glass, plastics and paints, each with its own nature."]],
feeling:`<p>Steel is iron with a little carbon and other elements that give strength and toughness; reinforcing bars are ribbed for bond and made by thermo-mechanical treatment (TMT) for strength with ductility. Aluminium is light and corrosion-resistant; glass is brittle and transparent; polymers are light and durable but weak and creep; FRPs combine strong fibres with polymer matrices. Paints protect surfaces from moisture and corrosion.</p>`,
voice:{who:"The rusted bar speaks",text:`<p>I lay in the mud through the monsoon with no cover and no name tag. My skin flaked away and with it some of my strength. Stack me on timber, under a roof, with my certificate.</p>`},
theory:`<h4>Iron and steel</h4>
<p>Pig iron (blast furnace), cast iron (brittle, about 2–4.5 % C), wrought iron (very low C), steel (up to about 2 % C; structural about 0.2–0.3 %). Steel making: Bessemer, open hearth, basic oxygen, electric arc. Alloying: manganese (strength, deoxidiser), chromium and nickel (stainless, corrosion resistance), silicon, vanadium, molybdenum. Reinforcement: mild steel Fe250, HYSD/TMT Fe415, Fe500, Fe550 (IS 1786, not on disk); structural steel E250 etc. (9.1). Storage: on raised supports, covered; mill certificates and grade marks.</p>
<h4>Aluminium, glass, polymers, FRP</h4>
<p>Aluminium: light (about one-third of steel's density), E about 70 GPa, corrosion-resistant oxide film; used in windows, cladding, formwork. Glass: soda-lime, borosilicate, toughened, laminated, wired, insulated glazing units. Polymers: thermoplastics (PVC, polyethylene: soften on heating, recyclable) and thermosets (epoxy, phenolic: set permanently); uses in pipes, membranes, sealants. FRP: glass, carbon, aramid fibres in resin; strengthening (8.2 plate bonding), rebars, sections.</p>
<h4>Paints</h4>
<p>Constituents: base (white lead, zinc oxide, titanium dioxide), vehicle (linseed oil), pigment, solvent (thinner), drier, extender. Types: oil, enamel, emulsion, cement, bituminous, anti-corrosive, epoxy; varnish (resin in oil or spirit); distemper (water-based, whiting and glue). Defects: blistering, flaking, chalking, wrinkling, bleeding.</p>
<p class="trap"><b>Exam traps.</b> Thermoplastics can be remoulded; thermosets cannot. Turpentine is a solvent (thinner), linseed oil a vehicle.</p>`,
solved:[],
apply:`<div class="apply">
<p><span class="tag rec">Good practice</span>Store steel off the ground and covered; check grade marks and certificates; wire-brush loose rust before use; specify corrosion-resistant coatings in aggressive exposure.</p>
<p><span class="tag acad">Academic simplification</span>Material properties quoted as typical ranges.</p></div>`,
code:[],
stops:`The bar did not "lose its name"; unmarked steel is untraceable, which is why traceability by marks and certificates is part of quality control (Act 14).`,
practice:[
{level:"basic",q:"The vehicle in an oil paint is usually:",o:["Turpentine","Linseed oil","White lead","Litharge"],a:1,w:"Binder carrier."},
{level:"basic",q:"Stainless steel owes its corrosion resistance mainly to:",o:["Carbon","Chromium","Manganese","Silicon"],a:1,w:"Passive oxide film."},
{level:"pre",q:"Thermoplastics differ from thermosets in that they:",o:["Cannot be remoulded","Soften on heating and can be remoulded","Are always brittle","Contain fibres"],a:1,w:"Reversible."},
{level:"pre",q:"TMT bars combine:",o:["High strength with ductility","Low strength with brittleness","High carbon with brittleness","No ribs"],a:0,w:"Quenched surface, ductile core."},
{level:"pre",q:"Laminated glass is used where:",o:["Cost must be lowest","Safety against shattering is needed","Heat resistance is needed only","Colour is needed"],a:1,w:"Interlayer holds fragments."},
{level:"main",ar:true,q:"Assertion (A): Reinforcement with loose, flaky rust should be cleaned before use. Reason (R): Loose scale reduces bond with concrete.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"Tight thin rust is acceptable."}],
remember:["Cast iron 2–4.5 % C; steel < 2 %; structural ~0.2–0.3 %.","Cr, Ni: stainless; Mn: strength.","Fe250/415/500/550; TMT.","Thermoplastic vs thermoset; FRP.","Paint: base, vehicle, pigment, solvent, drier, extender."],
formulas:[],
sources:["PW · BMC · Steel and Aluminium, Glass & FRP, Plastics, Paints and Varnishes (class notes, DPP)"]
});

NAGAR.q(4,{
t:"Why does one steel bend and another shatter?",short:"Material science",
sub:"Atomic structure and bonding · crystal structures, packing, Miller indices · defects · phase diagrams and the iron–carbon system · heat treatment · mechanical properties and testing · corrosion · electrical and magnetic materials · composites, ceramics, polymers, nanomaterials",
builds:`<a href="#act5-q1">5.1 Stress–strain</a> · <a href="#act4-q8">4.8</a>`,leads:`<a href="#act9-q1">9.1</a>`,
walk:{place:"The broken railing (9.1) again",sk:"railing",why:["bad materials"],sees:"Back at the canal bridge, the snapped railing post (9.1) lies beside a good steel post that was bent by the same cart but held. Under a lens, the broken face is granular and bright; the bent post's metal is stretched and smooth."},
talk:[
["n","Two posts side by side: one snapped, one bent."],
["d","Same cart, same blow. One bent, one broke."],
["v","Look inside the metal. Atoms in a crystal lattice slip past each other along planes when there are dislocations to carry the slip: that is ductility. Impurities, coarse grains, too much carbon or the wrong heat treatment pin the dislocations or make brittle phases, and the metal cracks instead of flowing."],
["d","So material science explains what the tests measure."],
["v","From atoms to beams."]],
feeling:`<p>A material's properties follow from its atoms, their bonds and their arrangement. Metals have crystal lattices whose defects (vacancies, dislocations, grain boundaries) govern strength and ductility; phase diagrams show which phases form at each composition and temperature; heat treatment changes the microstructure and hence the properties. The same ideas explain corrosion, conductivity and magnetism.</p>`,
voice:{who:"The snapped post speaks",text:`<p>My crystals were coarse and full of impurities, and my slip planes were locked. When the cart struck, I had no way to give, so I cracked along my grains. My neighbour flowed and survived.</p>`},
theory:`<h4>Structure</h4>
<p>Bonding: ionic, covalent, metallic, secondary (van der Waals, hydrogen). Crystal structures: simple cubic (APF 0.52), BCC (0.68: α-iron, Cr), FCC (0.74: Al, Cu, γ-iron), HCP (0.74: Zn, Mg). Miller indices for planes and directions. Defects: point (vacancies, interstitials, substitutional), line (edge and screw dislocations), planar (grain boundaries, twins).</p>
<h4>Phase diagrams and heat treatment</h4>
<p>Iron–carbon diagram: ferrite, austenite, cementite, pearlite; eutectoid about 0.8 % C (727 °C), eutectic 4.3 % C (1147 °C). Heat treatments: annealing (soft, ductile), normalising (fine grain), hardening by quenching (martensite, hard, brittle), tempering (toughness restored), case hardening.</p>
<h4>Mechanical properties and testing</h4>
<p>Tensile test (yield, ultimate, elongation; 5.1), hardness (Brinell, Vickers, Rockwell), impact (Charpy, Izod; ductile–brittle transition), fatigue (S–N curve, endurance limit), creep. Strengthening: grain refinement (Hall–Petch), solid solution, work hardening, precipitation.</p>
<h4>Corrosion and functional materials</h4>
<p>Electrochemical corrosion (anode, cathode, electrolyte), galvanic series; prevention: coatings, cathodic protection, inhibitors, design. Conductors, semiconductors (intrinsic, n- and p-type), superconductors, dielectrics, magnetic materials (dia-, para-, ferro-; soft and hard). Composites, ceramics, polymers, nanomaterials.</p>
<p class="trap"><b>Exam traps.</b> FCC metals stay ductile at low temperature; BCC steels show a ductile–brittle transition. Quenching hardens, tempering toughens.</p>`,
solved:[
{t:"How full is a crystal?",level:"basic",given:"Hard-sphere atoms of radius r in FCC (a = 2√2 r, 4 atoms per cell) and BCC (a = 4r/√3, 2 atoms per cell).",req:"Atomic packing factors.",assume:"Hard spheres.",eq:"APF = n(4/3)πr³/a³",rows:[["FCC","4 × (4/3)π(√2/4)³","0.740"],["BCC","2 × (4/3)π(√3/4)³","0.680"]],answer:"FCC 0.74, BCC 0.68.",meaning:"Close-packed FCC has many slip systems: aluminium and copper stay ductile even in the cold.",mistakes:"Using the wrong atoms per cell."}],
apply:`<div class="apply">
<p><span class="tag rec">Good practice</span>Specify tested, traceable steel with impact properties for cold or dynamic service; avoid dissimilar-metal contact in wet conditions; cathodic protection for buried pipes.</p>
<p><span class="tag acad">Academic simplification</span>Hard-sphere and ideal-crystal models; real materials are polycrystalline with mixed defects.</p></div>`,
code:[],
stops:`The post did not "refuse to give"; with dislocations pinned and grain boundaries weakened by impurities, cleavage fracture needed less energy than plastic flow.`,
practice:[
{level:"basic",q:"APF of an FCC lattice:",o:["0.52","0.68","0.74","0.90"],a:2,w:"Close packed."},
{level:"basic",q:"Martensite is produced by:",o:["Slow cooling","Rapid quenching of austenite","Annealing","Tempering"],a:1,w:"Hard, brittle."},
{level:"pre",q:"Edge and screw dislocations are:",o:["Point defects","Line defects","Planar defects","Volume defects"],a:1,w:"Line."},
{level:"pre",q:"The eutectoid composition of steel is about:",o:["0.02 % C","0.8 % C","2 % C","4.3 % C"],a:1,w:"Pearlite (0.76–0.8 % in different texts)."},
{level:"pre",q:"Cathodic protection makes the protected structure the:",o:["Anode","Cathode","Electrolyte","Insulator"],a:1,w:"Sacrificial anode or impressed current."},
{level:"main",ar:true,q:"Assertion (A): Fine-grained steel is both stronger and tougher than coarse-grained steel. Reason (R): Grain boundaries obstruct dislocation motion and crack propagation.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"Hall–Petch."}],
remember:["Bonds: ionic, covalent, metallic, secondary.","APF: SC 0.52, BCC 0.68, FCC/HCP 0.74.","Defects: point, line (dislocations), planar.","Fe–C: eutectoid ~0.8 % C at 727 °C; eutectic 4.3 % C.","Anneal, normalise, quench, temper; Charpy for toughness."],
formulas:[["Packing factor","APF = n(4/3)πr³/a³"],["Hall–Petch","σy = σ0 + kd^(−1/2)"]],
relief:"The kiln burns its bricks fully and the salt-free earth is chosen; the godown's cement stands on platforms and is used in order; the sand is washed and weighed; the hall's slab is cured under wet sacking; the cube register shows its results above the line; new doors of seasoned, treated heartwood hang in the temple; the steel lies covered, with its certificates. On a clear morning, without a word, a potter at the kiln lifts a brick from the stack, taps it, and smiles at the ring.",
blessing:"Agni, who tempers clay and steel: what has passed through the fire well endures.",
sources:["PW · Mechanical Materials, Electrical Materials (class notes)","Numbers in qa/act4_checks.py"]
});

NAGAR.q(4,{
t:"Why did the lamp at the jetty go out?",short:"Wires, insulators, magnets, chips",
sub:"Conductors, resistivity and temperature · thermoelectric effects · superconductors · dielectrics, polarisation and losses · piezo-, pyro- and ferroelectric materials · magnetic materials, hysteresis, ferrites · semiconductors, doping, Hall effect",
builds:`<a href="#act4-q9">4.9 Material science</a>`,leads:`<a href="#act5-q1">5.1 Stress and strain</a>`,
walk:{place:"The jetty after sunset",plain:true,why:["poor engineering"],sees:"A new solar lamp on the jetty has gone dark. In its open box, a copper wire is twisted together with an aluminium one, and the joint has turned to green and white powder in the salt air."},
theory:`<h4>Conductors</h4>
<div class="eq">J = σE, σ = ne²τ/m = neμ<br>ρ₂ = ρ₁(1 + αΔT)<br>alloy: ρ = ρ<sub>thermal</sub> + ρ<sub>residual</sub></div>
<p>Superconductors lose all resistance below T<sub>c</sub> and push the magnetic field out (Meissner effect). H<sub>c</sub> = H<sub>0</sub>[1 − (T/T<sub>c</sub>)²].</p>
<h4>Dielectrics</h4>
<div class="eq">D = ε<sub>0</sub>E + P = ε<sub>0</sub>ε<sub>r</sub>E<br>P = ε<sub>0</sub>(ε<sub>r</sub> − 1)E = NαE<br>tan δ = ε″/ε′<br>loss for each volume = ωε<sub>0</sub>ε′ tan δ E²</div>
<p>Electronic and ionic polarisation don't depend on temperature. Orientational polarisation goes with 1/T.</p>
<h4>Magnetic materials</h4>
<div class="eq">B = μ<sub>0</sub>(H + M)<br>M = χ<sub>m</sub>H, μ<sub>r</sub> = 1 + χ<sub>m</sub></div>
<p>Diamagnetic: χ<sub>m</sub> small and negative. Paramagnetic: small and positive. Ferromagnetic: very large, with hysteresis, up to the Curie temperature (iron 1043 K).</p>
<h4>Semiconductors</h4>
<div class="eq">σ = e(nμ<sub>n</sub> + pμ<sub>p</sub>)<br>np = n<sub>i</sub>²<br>V<sub>H</sub> = BI/(new), R<sub>H</sub> = 1/(ne), μ = σR<sub>H</sub></div>
<p class="trap"><b>Exam traps.</b> A metal conducts worse when it's hot, a pure semiconductor better. A doped semiconductor is still neutral as a whole. All ferroelectric materials are pyroelectric, and all pyroelectric ones piezoelectric, but not the other way round.</p>`,
solved:[
{t:"Magnetic field in a material",level:"main",given:"Magnetisation M = 3300 A/m, flux density B = 0.0044 Wb/m².",req:"Field intensity H and relative permeability.",assume:"M parallel to H.",eq:"B = μ₀(H + M)",rows:[["H","0.0044/(4π × 10⁻⁷) − 3300","201 A/m"],["μr","1 + 3300/201.4","17.4"]],answer:"H = 201 A/m; relative permeability 17.4.",meaning:"Most of the field comes from the material itself.",mistakes:"Forgetting to subtract M."}],
apply:`<div class="apply">
<p><span class="tag rec">Good practice</span>Never twist copper and aluminium together. Use a bimetal clamp, keep it dry and seal it. Choose the wire by the current and the length, so that little voltage is lost.</p>
<p><span class="tag acad">Academic simplification</span>Free electrons are treated like a gas. The full picture needs quantum mechanics.</p></div>`,
code:[],
stops:`A salty joint between two metals is a small battery, and the aluminium dissolves.`,
practice:[
{level:"basic",q:"When a pure metal gets hotter, its resistivity",o:["falls","rises","stays the same","becomes zero"],a:1,w:"The atoms shake more, and electrons bump into them more often."},
{level:"basic",q:"Boron in silicon makes it",o:["n-type","p-type","intrinsic","superconducting"],a:1,w:"Three outer electrons: a hole is left."},
{level:"pre",q:"For the core of a transformer you want",o:["a fat hysteresis loop","a thin hysteresis loop","a diamagnetic material","a superconductor"],a:1,w:"The area of the loop is lost as heat."},
{level:"pre",q:"In a superconductor below its critical temperature, the magnetic susceptibility is",o:["0","+1","−1","very large"],a:2,w:"B = 0, so M = −H."},
{level:"pre",q:"Which polarisation gets weaker with heat?",o:["electronic","ionic","orientational","none"],a:2,w:"Heat shakes the dipoles out of line: 1/T."}],
remember:["σ = neμ; hot metal conducts worse, hot silicon better.","Superconductor: R = 0 and B = 0.","P = ε₀(εr − 1)E; loss with tan δ.","B = μ₀(H + M); loop area = heat.","np = ni²; Hall effect gives type, number and mobility."],
formulas:[["Resistance and temperature","ρ₂ = ρ₁(1 + αΔT)"],["Polarisation","P = ε₀(εr − 1)E"],["Flux density","B = μ₀(H + M)"],["Mass action","np = ni²"],["Hall coefficient","R_H = 1/(ne)"]],
relief:"The jetty lamp burns through the night. Every joint on the shore now sits in a sealed box, with the right clamp, and the boatmen come home by its light.",
blessing:"Agni, lightning in the cloud and lamp in the hand: may your light find a clean path.",
sources:["PW · Electrical Materials (class notes, practice sheet)"]
});
