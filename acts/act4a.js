/* Act 4: What to build with: chapters 4.1–4.5
   Numbers: _build/curriculum/qa/act4_checks.py; QA: _build/curriculum/qa/act4.md */
NAGAR.add(4,{
prologue:`<p>Half of Tripura's failures began before any design: bricks that crumbled, cement that had set in its bags, sand full of silt, concrete never cured, timber eaten from within, steel rusted before it was laid. A town is only as good as what it is made of.</p>
<p>Bhagavān Viśvakarmā takes Deivyanshuu to the brick kiln, the cement godown, the river sand pit and the batching yard. "Every material has a nature," He says. "Learn what it is good at, what harms it, and how to test it before you trust it."</p>
<p class="small" style="margin-top:24px">ESE Paper I "Building Materials" and general-studies "Material Science": stone, bricks, lime, cement, aggregates and admixtures, concrete and its tests, mix design, mortars, timber, metals, glass, polymers and paints, and the science of materials. IS 456 clauses on concrete are quoted from the page images; cement, aggregate and brick standards are not on disk and their values are given as in the PW notes.</p>`
});

NAGAR.q(4,{
t:"Why do the old bricks crumble and bloom with salt?",short:"Stone, bricks and ceramics",
sub:"Building stones: classification, quarrying, dressing, tests, selection; bricks: earth, manufacture, burning, classification, tests, defects; special and fly-ash bricks; tiles and ceramics",
builds:`<a href="#act2-q10">2.10 Rocks</a>`,leads:`<a href="#act4-q6">4.6 Masonry</a>, <a href="#act8-q9">8.9 Masonry design</a>`,
walk:{photo:"a4-efflor",place:"The row houses' outer walls",sk:"efflor",why:["bad materials"],sees:"The row houses' brick walls are flaking: soft, pale bricks crumble at a touch, and white salt crusts bloom across them after every rain. They were under-burnt bricks from a cheap kiln, moulded from earth full of salts."},
talk:[
["n","A row-house wall. Deivyanshuu scrapes a brick with a thumbnail; it powders."],
["d","Bricks should ring when struck."],
["v","Good ones do: well-burnt, uniform in colour, hard enough that a fingernail cannot scratch them. These were taken from the kiln too soon, from earth with salts in it. Water dissolves the salts and carries them out; they crystallise on the face and push the brick apart."],
["d","So the kiln decides the wall's life."],
["v","And the clay before it. Let's look at what a brick must pass."]],
feeling:`<p>Bricks are burnt clay: alumina gives plasticity, silica (about half) gives shape and prevents shrinkage, a little lime and iron help fusion and colour; excess lime, alkalis and pyrites cause trouble. Burning to the right temperature vitrifies the clay. Tests check strength, water absorption and efflorescence. Stone is chosen by its strength, durability, appearance and workability.</p>`,
voice:{who:"The under-burnt brick speaks",text:`<p>I left the fire before I was done. I drink the rain and give it back as salt on my face, and every season I lose a little of myself. Burn my brothers fully.</p>`},
theory:`<h4>Stone</h4>
<p>Geological (igneous, sedimentary, metamorphic), physical (stratified, unstratified, foliated) and chemical (siliceous, argillaceous, calcareous) classes. Quarrying (hand tools, wedging, blasting), dressing, seasoning. Tests: crushing strength, water absorption, hardness (Mohs), toughness (impact), attrition, crystallisation and acid tests. Uses: granite (strong, durable), basalt, sandstone, limestone, marble, slate, laterite.</p>
<h4>Bricks (as in PW notes; IS 1077, 3495 not on disk)</h4>
<ul class="plain"><li>Brick earth: alumina about 20–30 %, silica about 50–60 %, lime under about 10 %, iron oxide under about 7 %, magnesia under 1 %; harmful: excess lime (splitting), alkalis (efflorescence), pyrites, organic matter.</li>
<li>Manufacture: preparation (unsoiling, digging, weathering, blending, tempering), moulding (hand, machine), drying, burning (clamps, intermittent and continuous kilns such as Hoffman's and Bull's trench).</li>
<li>Standard modular size 190 × 90 × 90 mm (nominal 200 × 100 × 100 with mortar).</li>
<li>Tests: compressive strength (first class at least about 10.5 N/mm² as taught), water absorption (first class under about 20 % by 24-hour immersion), efflorescence (nil to slight), dimensions, hardness and soundness (ring).</li>
<li>Defects: efflorescence, bloating, black core, chuffs, lamination, cracks. Special bricks: fire bricks, fly-ash lime bricks, hollow and perforated bricks, engineering bricks.</li></ul>
<h4>Ceramics</h4>
<p>Earthenware, stoneware, porcelain; terracotta; glazed and vitrified tiles; refractories (acidic, basic, neutral).</p>
<p class="trap"><b>Exam traps.</b> Efflorescence is due to soluble salts (alkalis), not to lime alone. Bull's trench kiln is continuous; clamps are intermittent.</p>`,
solved:[
{t:"Bricks and their water",level:"main",given:"(a) A brick weighs 2.90 kg dry and 3.42 kg after 24-hour immersion. (b) Single-brick flat soling of 10 m² with 20 × 10 × 10 cm nominal bricks, 1.2 cm mortar all round, 1 % wastage.",req:"(a) Water absorption; (b) number of bricks.",assume:"(b) Each brick plus joint occupies 21.2 × 11.2 cm.",eq:"Absorption = (W<sub>2</sub> − W<sub>1</sub>)/W<sub>1</sub>",rows:[["(a)","(3.42 − 2.90)/2.90","17.9 %: within first class"],["(b) per brick","0.212 × 0.112","0.02374 m²"],["(b) number","10/0.02374 × 1.01","425 bricks (PW key)"]],answer:"17.9 %; 425 bricks.",meaning:"The row houses' bricks absorbed far more: water carried their salts out.",mistakes:"(a) dividing by the wet weight."}],
apply:`<div class="apply">
<p><span class="tag rec">Good practice</span>Sample and test bricks from each lot (compressive strength, absorption, efflorescence); reject under-burnt and salty bricks; prefer fly-ash bricks where available; damp-proof course (10.1).</p>
<p><span class="tag acad">Academic simplification</span>Limits quoted are as taught; IS 1077 classes govern purchases.</p></div>`,
code:[],
stops:`The brick did not "leave the fire early" by choice; firing time and temperature decide vitrification, and under-fired clay stays porous and weak.`,
practice:[
{level:"basic",q:"Efflorescence in bricks is mainly caused by:",o:["Excess silica","Soluble salts (alkalis)","Iron oxide","Over-burning"],a:1,w:"Salts crystallise on the face."},
{level:"basic",q:"Water absorption of first-class bricks should not exceed about:",o:["10 %","20 %","25 %","30 %"],a:1,w:"PW Timber and Brick DPP Q20.",src:"PW Timber and Brick DPP Q20"},
{level:"pre",q:"A continuous kiln for brick burning:",o:["Clamp","Hoffman's kiln","Scove kiln","Open pit"],a:1,w:"Also Bull's trench."},
{level:"pre",q:"Excess lime in brick earth causes:",o:["Bloating","Bricks to melt and lose shape","Black core","Low weight"],a:1,w:"Fusion."},
{level:"pre",q:"Marble is suited to:",o:["Foundations in water","Decorative flooring and facing","Road aggregate","Fire bricks"],a:1,w:"Appearance."},
{level:"main",ar:true,q:"Assertion (A): Well-burnt bricks give a metallic ringing sound when struck together. Reason (R): Proper burning vitrifies the clay, making the brick dense and hard.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"Field test."}],
remember:["Brick earth: alumina 20–30 %, silica 50–60 %, lime < 10 %.","Modular 190 × 90 × 90 mm.","Tests: compressive strength, absorption (< 20 % first class), efflorescence.","Kilns: clamp (intermittent); Hoffman, Bull's trench (continuous).","Stone tests: crushing, absorption, hardness, toughness, attrition, acid, crystallisation."],
formulas:[["Water absorption","(W_2 − W_1)/W_1 × 100"]],
sources:["PW; BMC; Stone, Brick 01–03, Ceramics (class notes); Brick Masonry DPP Q1 (typed key)","Numbers in qa/act4_checks.py"]
});

NAGAR.q(4,{
t:"Why had the cement in the godown turned to stone?",short:"Lime and cement",
sub:"Lime: types, slaking, hardening; cement manufacture; Bogue compounds and their roles; hydration and heat; setting and hardening; types of cement; tests: fineness, consistency, setting times, soundness, strength",
builds:`<a href="#act4-q1">4.1</a>`,leads:`<a href="#act4-q4">4.4 Concrete</a>`,
walk:{place:"The municipal cement godown",sk:"dip",why:["bad materials","poor planning"],sees:"In the municipal godown, cement bags stacked on the bare floor against a damp wall have set into hard lumps; some bags are months past their date. They were bought in bulk to save money and stored badly."},
talk:[
["n","A dim godown; Deivyanshuu lifts a bag and it is a stone."],
["d","It's never been used, and it has already set."],
["v","Cement reacts with water, even the moisture in the air and the floor. Stored on a damp floor against a wet wall, it hydrated slowly in its bags. Old cement also loses strength even if it does not lump."],
["d","So cement is alive until it is used."],
["v","Until it meets water. Let's see what happens inside when it does."]],
feeling:`<p>Portland cement is made by burning limestone and clay to clinker and grinding it with gypsum. Its four main compounds react with water at different speeds: C₃A first (flash set, held back by gypsum), C₃S next (early strength, much heat), C₂S slowly (later strength, little heat), C₄AF little. The products bind sand and stone into concrete.</p>`,
voice:{who:"The lumpy bag speaks",text:`<p>I waited months on a wet floor, drinking the damp through my paper. I set alone, uselessly, in the dark. Store me dry, off the floor, first in, first out.</p>`},
theory:`<h4>Lime</h4>
<p>Quick lime (CaO), slaked (hydrated) lime Ca(OH)₂; fat lime (high calcium, hardens by carbonation), hydraulic lime (with clay, sets under water). Slaking is exothermic.</p>
<h4>Cement</h4>
<ul class="plain"><li>Manufacture: wet and dry processes; rotary kiln (about 1400–1500 °C) to clinker; gypsum added to control setting.</li>
<li>Oxide composition (typical): CaO about 60–67 %, SiO₂ 17–25 %, Al₂O₃ 3–8 %, Fe₂O₃ 0.5–6 %.</li>
<li>Bogue compounds: C₃S (early strength, heat), C₂S (later strength), C₃A (flash set, heat, sulphate attack), C₄AF.</li>
<li>Hydration products: C–S–H gel (strength), Ca(OH)₂ (alkalinity; reacts with pozzolanas).</li>
<li>Types: OPC 33, 43, 53; PPC (pozzolana: less heat, better durability); PSC (slag); rapid hardening; low heat; sulphate resisting (low C₃A); white; hydrophobic; quick setting; expansive; high alumina.</li>
<li>Tests (values as taught): fineness (sieve, Blaine); standard consistency (Vicat, plunger 5–7 mm from the bottom); initial setting time not less than 30 min, final not more than 600 min (OPC); soundness (Le Chatelier expansion not more than 10 mm; autoclave); compressive strength on 70.6 mm mortar cubes.</li></ul>
<p class="trap"><b>Exam traps.</b> Gypsum controls C₃A's flash set. Low C₃A for sulphate resistance. Le Chatelier tests for free lime.</p>`,
solved:[
{t:"What's in the clinker? (Bogue)",level:"main",given:"Oxides: CaO 63 %, SiO₂ 21 %, Al₂O₃ 6 %, Fe₂O₃ 3 %, SO₃ 2 %.",req:"C₃S, C₂S, C₃A, C₄AF.",assume:"Bogue's equations.",eq:"C₃S = 4.07CaO − 7.60SiO₂ − 6.72Al₂O₃ − 1.43Fe₂O₃ − 2.85SO₃",rows:[["C₃S","4.07 × 63 − 7.60 × 21 − 6.72 × 6 − 1.43 × 3 − 2.85 × 2 = 256.4 − 159.6 − 40.3 − 4.3 − 5.7","46.5 %"],["C₂S","2.87 × 21 − 0.754 × 46.5","25.2 %"],["C₃A","2.65 × 6 − 1.69 × 3","10.8 %"],["C₄AF","3.04 × 3","9.1 %"]],answer:"C₃S 47 %, C₂S 25 %, C₃A 11 %, C₄AF 9 %: an ordinary Portland cement.",meaning:"Its 11 % C₃A would make it vulnerable to sulphate soils; SRC limits C₃A.",mistakes:"Using SO₃ wrongly signed."}],
apply:`<div class="apply">
<p><span class="tag rec">Good practice</span>Store cement on raised platforms, away from walls, stacks not higher than about 10 bags; use within about three months; test doubtful lots.</p>
<p><span class="tag acad">Academic simplification</span>Bogue's equations assume equilibrium crystallisation; real clinker differs somewhat.</p></div>`,
code:[],
stops:`The cement did not "set alone" mysteriously; hydration began whenever moisture reached it, as in any concrete.`,
practice:[
{level:"basic",q:"Gypsum is added to cement to:",o:["Increase strength","Control the flash setting of C₃A","Add colour","Reduce cost"],a:1,w:"Retarder."},
{level:"basic",q:"The compound mainly responsible for early strength:",o:["C₂S","C₃S","C₃A","C₄AF"],a:1,w:"Also high heat."},
{level:"pre",q:"Soundness of cement is tested by:",o:["Vicat apparatus","Le Chatelier apparatus","Blaine apparatus","Slump cone"],a:1,w:"Free lime, magnesia."},
{level:"pre",q:"Sulphate-resisting cement has low:",o:["C₃S","C₂S","C₃A","C₄AF"],a:2,w:"Ettringite formation."},
{level:"pre",q:"Initial setting time of OPC is not less than:",o:["10 min","30 min","60 min","600 min"],a:1,w:"As taught."},
{level:"main",ar:true,q:"Assertion (A): PPC gives better long-term durability than OPC. Reason (R): Pozzolana reacts with calcium hydroxide to form additional C–S–H.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"Pozzolanic reaction."}],
remember:["Bogue: C₃S (early strength, heat), C₂S (later), C3A (flash set), C4AF.","Gypsum controls C3A.","IST ≥ 30 min, FST ≤ 600 min (OPC).","Le Chatelier ≤ 10 mm.","PPC, PSC, SRC (low C3A), LHC, RHC."],
formulas:[["Bogue C₃S","4.07C − 7.60S − 6.72A − 1.43F − 2.85S̄"],["Bogue C₂S","2.87S − 0.754C₃S"],["Bogue C3A","2.65A − 1.69F"],["C4AF","3.04F"]],
sources:["PW; BMC; Cement 01–05 (class notes, DPP)","Numbers in qa/act4_checks.py"]
});

NAGAR.q(4,{
t:"Why was the river sand making weak concrete?",short:"Aggregates, admixtures and fly ash",
sub:"Classification; size, shape, texture; grading and fineness modulus; bulking of sand; deleterious materials; tests; alkali–aggregate reaction; chemical and mineral admixtures; fly ash",
builds:`<a href="#act4-q2">4.2</a>`,leads:`<a href="#act4-q4">4.4</a>, <a href="#act13-q3">13.3 Road aggregates</a>`,
walk:{photo:"a4-honeycomb",place:"The river sand pit",sk:"honeycomb",why:["bad materials","poor engineering"],sees:"At the river sand pit, the sand is fine, muddy and full of shell and leaf; mixes made with it were porous and honeycombed. The masons also measured it by volume while wet, so the mixes were short of sand."},
talk:[
["n","The sand pit. Deivyanshuu rubs a handful of it between both palms; it leaves a brown stain."],
["d","Sand is sand, surely?"],
["v","No. Silt and clay coat the grains so cement cannot grip them; shells and organic matter weaken and stain; too-fine sand needs more water. And damp sand bulks: a basket of moist sand holds less sand than a basket of dry. Measure it by volume wet and you short the mix."],
["d","So the grading, cleanliness and moisture of the aggregate all decide the concrete."],
["v","Three-quarters of concrete is aggregate. Let's test it."]],
feeling:`<p>Aggregates are the skeleton of concrete: graded so that smaller grains fill the gaps between larger ones, strong, clean and durable. Fineness modulus summarises grading. Moist sand swells in volume (bulking), up to about 20–30 % at 4–6 % moisture. Admixtures adjust workability and setting; mineral admixtures such as fly ash improve durability and reuse industrial waste.</p>`,
voice:{who:"The muddy sand speaks",text:`<p>Each of my grains wears a coat of silt, and the cement slides off it. Wash me, grade me, measure me dry, and I will hold your concrete together.</p>`},
theory:`<h4>Aggregates</h4>
<ul class="plain"><li>Fine (passing 4.75 mm) and coarse; natural and crushed; normal, light and heavy weight; shape (rounded, irregular, angular, flaky, elongated) and texture.</li>
<li>Grading by sieve analysis; fineness modulus = (cumulative % retained on standard sieves)/100 (fine sand about 2.2–2.6, medium 2.6–2.9, coarse 2.9–3.2); grading zones I–IV for sand.</li>
<li>Combining aggregates for a target FM: fraction of fine = (FM<sub>c</sub> − FM<sub>target</sub>)/(FM<sub>target</sub> − FM<sub>f</sub>) parts per part of coarse.</li>
<li>Bulking: moist sand volume increases (maximum at 4–6 % moisture); saturated sand does not bulk.</li>
<li>Deleterious: clay, silt, coal, organic matter, mica, shells, salts; alkali-reactive silica (alkali–aggregate reaction: expansion and cracking; IS 456 cl. 8.2.5.4).</li>
<li>Tests: crushing value, impact, abrasion (13.3), specific gravity and absorption, soundness, silt content.</li></ul>
<h4>Admixtures</h4>
<p>Chemical: accelerators (calcium chloride, not with steel), retarders, plasticisers and superplasticisers (water reducers), air-entraining agents (freeze–thaw), waterproofers. Mineral: fly ash (class F low-lime, class C high-lime), GGBS, silica fume, metakaolin, rice husk ash: pozzolanic, reduce heat and permeability.</p>
<p class="trap"><b>Exam traps.</b> Bulking increases volume of moist sand; batch by mass or correct for bulking. Saturated sand shows no bulking. Calcium chloride corrodes reinforcement.</p>`,
solved:[
{t:"Grading the pit sand and blending it",level:"main",given:"(a) Cumulative % retained on 4.75, 2.36, 1.18, 0.6, 0.3, 0.15 mm sieves: 2, 10, 28, 55, 80, 96. (b) FM fine 2.78, coarse 7.82, target 6.14 (PW sheet). (c) 0.5 m³ of dry sand needed; moist sand bulks 25 %.",req:"(a) FM; (b) fine aggregate per part of coarse; (c) volume of moist sand to measure.",assume:"Standard sieves.",eq:"FM = Σ(% kept)/100<br>fine : coarse = (FM<sub>c</sub> − FM)/(FM − FM<sub>f</sub>)<br>damp volume = dry volume × (1 + bulking)",rows:[["(a) FM","(2 + 10 + 28 + 55 + 80 + 96)/100 = 271/100","2.71: medium sand"],["(b)","(7.82 − 6.14)/(6.14 − 2.78)","0.5 part (50 %) (PW key)"],["(c)","0.5 × 1.25","0.625 m³ of moist sand"]],answer:"FM 2.71; 1 : 0.5 coarse to fine; measure 0.625 m³ of the moist sand.",meaning:"The masons measured 0.5 m³ of moist sand: 20 % short.",mistakes:"(c) dividing by 1.25 instead of multiplying."}],
apply:`<div class="apply">
<p><span class="tag rec">Good practice</span>Wash silty sand; test silt content (field settling test); batch by mass; use manufactured sand where river sand is poor; fly ash in PPC or as a mineral admixture.</p>
<p><span class="tag mand">Code requires</span>IS 456 cl. 8.2.5.4: precautions against alkali–aggregate reaction where aggregates are unfamiliar (page image, p. 20).</p>
<p><span class="tag acad">Academic simplification</span>FM is a single number; two sands with the same FM can grade differently.</p></div>`,
code:[],
stops:`The sand does not "wear a coat"; clay films physically separate grain and cement paste, reducing bond.`,
practice:[
{level:"basic",q:"Bulking of sand is maximum at a moisture content of about:",o:["0 %","4–6 %","15 %","Saturation"],a:1,w:"Surface films."},
{level:"basic",q:"Fineness modulus of fine aggregate typically lies between:",o:["0.5–1.5","2.2–3.2","5.5–8","10–12"],a:1,w:"Fine to coarse sand."},
{level:"pre",q:"Saturated sand shows bulking of:",o:["Maximum","About 10 %","None","Depends on grading"],a:2,w:"Films merge."},
{level:"pre",q:"Superplasticisers mainly:",o:["Accelerate setting","Reduce water for the same workability","Entrain air","Retard setting only"],a:1,w:"High-range water reducers."},
{level:"pre",q:"Class F fly ash is:",o:["High-lime","Low-lime, pozzolanic","Inert","Cementitious only"],a:1,w:"Bituminous coal."},
{level:"main",ar:true,q:"Assertion (A): Calcium chloride is not used as an accelerator in reinforced concrete. Reason (R): Chlorides promote corrosion of the reinforcement.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"Durability."}],
remember:["FM = Σ cumulative % retained/100.","Blending: (FMc − FM)/(FM − FMf).","Bulking up to 20–30 % at 4–6 % moisture; none when saturated.","Deleterious: silt, clay, organics, mica, salts; AAR.","Admixtures: accelerators, retarders, (super)plasticisers, AEA; fly ash, GGBS, silica fume."],
formulas:[["Fineness modulus","Σ cumulative % retained/100"],["Blending","(FMc − FM)/(FM − FMf)"]],
sources:["PW; BMC; Aggregates, Fly Ash (class notes); Aggregates DPP Q2 (typed key)","IS 456:2000 cl. 8.2.5.4 (page image)","Numbers in qa/act4_checks.py"]
});

NAGAR.q(4,{
t:"Why is the new slab cracked like a dry field?",short:"Concrete: properties and tests",
sub:"Fresh concrete: workability and its tests, segregation, bleeding; water–cement ratio, Abrams' law, gel–space ratio; strength, modulus, creep, shrinkage; durability; curing; non-destructive tests; special concretes",
builds:`<a href="#act4-q3">4.3</a>`,leads:`<a href="#act4-q5">4.5 Mix design</a>, <a href="#act8-q1">8.1</a>`,
walk:{place:"The new community hall's roof slab",sk:"slab",why:["poor engineering","climate change"],sees:"The community hall's new roof slab is covered in a network of fine cracks. It was cast in May sun, with extra water added to make it flow, and left uncovered with no curing."},
talk:[
["n","The roof of the new hall, crazed like a dried pond bed."],
["d","It's only two weeks old."],
["v","Extra water made it easy to place and weak and shrinking: every extra litre leaves pores behind. Then the May sun dried its surface before it had gained strength. Shrinkage pulled the skin apart. Curing would have kept it wet and let the cement keep reacting."],
["d","So water is both the concrete's life and its weakness."],
["v","The water–cement ratio rules strength. Curing rules whether that strength is reached."]],
feeling:`<p>Fresh concrete must be workable enough to place and compact without segregating or bleeding. Hardened concrete's strength depends mainly on the water–cement ratio (Abrams) because excess water leaves capillary pores; more exactly on the gel–space ratio. Concrete shrinks as it dries and creeps under sustained load. Curing keeps it moist so hydration continues; without it the surface weakens and cracks.</p>`,
voice:{who:"The cracked slab speaks",text:`<p>They gave me too much water to make me flow, and then the sun drank my skin before I was strong. I shrank and split. Give me less water and seven days of wet sacking.</p>`},
theory:`<h4>Fresh concrete</h4>
<p>Workability tests: slump (true, shear, collapse), compaction factor (0.78–0.95 range as taught for low to high workability), Vee-Bee consistometer (stiff mixes), flow table. Segregation, bleeding, laitance.</p>
<h4>Strength</h4>
<div class="eq">Abrams: f<sub>c</sub> = A/B<sup>w/c</sup><br>Powers: f<sub>c</sub> = 240x³ MPa, gel–space ratio x = 0.657cα/(0.319cα + w)</div>
<p>Cube (150 mm) characteristic strength defines grade (IS 456 Table 2); flexural f<sub>cr</sub> = 0.7√f<sub>ck</sub>; split tensile 2P/(πDL); modulus E<sub>c</sub> = 5000√f<sub>ck</sub> (±20 %).</p>
<h4>Deformation and durability</h4>
<p>Shrinkage (plastic, drying, autogenous; design value 0.0003 without data); creep (coefficient 2.2, 1.6, 1.1 for loading at 7 days, 28 days, 1 year: IS 456 cl. 6.2.5.1); thermal expansion. Durability: exposure classes, w/c and cement limits, cover (IS 456 Tables 3–5, 16; 8.1); sulphate, chloride, carbonation, freeze–thaw, AAR. Curing: water (ponding, wet coverings), membranes, steam.</p>
<h4>Testing and special concretes</h4>
<p>NDT: rebound hammer (surface hardness), ultrasonic pulse velocity (homogeneity); cores. Special: high-strength, self-compacting, fibre-reinforced, lightweight, ready-mixed, high-performance, shotcrete.</p>
<p class="trap"><b>Exam traps.</b> Compaction factor 0.95 = high workability. Creep coefficient falls with age at loading. Slump is unsuitable for very stiff or very wet mixes.</p>`,
solved:[
{t:"Strength, stiffness and water",level:"main",given:"(a) Split cylinder 150 × 300 mm fails at 100 kN (PW sheet). (b) M25 concrete. (c) Abrams constants A = 100 MPa, B = 7 (illustrative): w/c 0.5 vs 0.6. (d) Powers: c with α = 0.7, w/c 0.5. (e) Sustained stress 8 N/mm² applied at 28 days on M25.",req:"(a) Split strength; (b) E<sub>c</sub>, f<sub>cr</sub>; (c) strength change; (d) strength; (e) creep strain.",assume:"IS 456 cl. 6.2.2, 6.2.3.1, 6.2.5.1.",eq:"split strength f = 2P/(π D L)<br>E<sub>c</sub> = 5000 √f<sub>ck</sub>, f<sub>cr</sub> = 0.7 √f<sub>ck</sub> (IS 456)<br>Abrams: S = A/B<sup>(w/c)</sup><br>creep strain = θ × stress/E<sub>c</sub>",rows:[["(a)","2 × 100 000/(π × 150 × 300)","1.41 N/mm²"],["(b)","5000√25; 0.7√25","25 000; 3.5 N/mm²"],["(c)","100/7<sup>0.5</sup>; 100/7<sup>0.6</sup>","37.8 → 31.1 MPa (−18 %)"],["(d) x","0.657α/(0.319α + w/c) = 0.657 × 0.7/(0.319 × 0.7 + 0.5) = 0.636; strength 240 × 0.636³","61.7 MPa (ideal)"],["(e)","1.6 × 8/25 000","5.1 × 10⁻⁴"]],answer:"1.41 N/mm²; E 25 000 N/mm², f<sub>cr</sub> 3.5 N/mm²; extra water (0.5 → 0.6) costs about 18 % of strength; creep strain 0.00051.",meaning:"The hall's extra water cost strength; no curing cost the rest.",mistakes:"(a) using the cube formula for a cylinder split test."}],
apply:`<div class="apply">
<p><span class="tag mand">Code requires</span>IS 456 cl. 6.2.2 (f<sub>cr</sub>), 6.2.3.1 (E<sub>c</sub>), 6.2.4.1 (shrinkage 0.0003), 6.2.5.1 (creep coefficients) (quoted below); curing per cl. 13.5 (named).</p>
<p><span class="tag rec">Good practice</span>Control water on site (no water added after batching); cure for at least seven days (longer with blended cements and hot weather); protect from sun and wind.</p>
<p><span class="tag acad">Academic simplification</span>Abrams' constants depend on materials and age; illustrative values here.</p></div>`,
code:[{cite:"IS 456:2000, cl. 6.2.2, 6.2.3.1, 6.2.4.1, 6.2.5.1 (page image, p. 16)",kind:"mandatory",text:`<p>6.2.2: "Flexural strength, f<sub>cr</sub> = 0.7 √f<sub>ck</sub> N/mm²." 6.2.3.1: "E<sub>c</sub> = 5 000 √f<sub>ck</sub> … Actual measured values may differ by ± 20 percent." 6.2.4.1: "In the absence of test data, the approximate value of the total shrinkage strain for design may be taken as 0.000 3." 6.2.5.1: creep coefficient 2.2 (7 days), 1.6 (28 days), 1.1 (1 year).</p>`}],
stops:`The slab did not "split from the sun's thirst" alone; drying shrinkage strain restrained by the concrete beneath exceeded the young concrete's tensile strain capacity.`,
practice:[
{level:"basic",q:"Strength of concrete depends mainly on:",o:["Aggregate size","Water–cement ratio","Mixing time","Colour"],a:1,w:"Abrams."},
{level:"basic",q:"Modulus of elasticity of M30 concrete per IS 456:",o:["15 000","27 386","30 000","35 000 N/mm²"],a:1,w:"5000√30.",src:"IS 456:2000 cl. 6.2.3.1"},
{level:"pre",q:"Creep coefficient for loading at 28 days (IS 456):",o:["2.2","1.6","1.1","0.8"],a:1,w:"cl. 6.2.5.1.",src:"IS 456:2000 cl. 6.2.5.1"},
{level:"pre",q:"Ultrasonic pulse velocity tests:",o:["Surface hardness","Homogeneity and cracks","Slump","Setting time"],a:1,w:"Wave speed."},
{level:"pre",q:"A compaction factor of 0.95 indicates:",o:["Very low workability","Low","Medium","High workability"],a:3,w:"As taught."},
{level:"main",ar:true,q:"Assertion (A): Adding water at site to improve workability reduces the strength of concrete. Reason (R): Extra water increases the water–cement ratio and capillary porosity.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"The hall."}],
remember:["Workability: slump, CF, Vee-Bee, flow.","Abrams f_c = A/B^(w/c); Powers 240x³.","f_cr = 0.7√f_ck; E_c = 5000√f_ck; split 2P/πDL.","Shrinkage 0.0003; creep 2.2/1.6/1.1.","Cure ≥ 7 days; NDT: rebound, UPV."],
formulas:[["Abrams","f_c = A/B^(w/c)"],["Gel–space","f_c = 240x³"],["Split tensile","2P/(πDL)"],["IS 456","E_c = 5000√f_ck; f_cr = 0.7√f_ck"]],
sources:["PW; BMC; Concrete 01–05 (class notes); Concrete DPP Q1 (typed key)","IS 456:2000 cl. 6.2 (page image)","Numbers in qa/act4_checks.py"]
});

NAGAR.q(4,{
t:"How do we design Tripura's M25 concrete?",short:"Concrete mix design",
sub:"Target mean strength; statistical basis; selecting water–cement ratio and water content; cement content and durability limits; proportioning aggregates by absolute volume; trial mixes; nominal mixes",
builds:`<a href="#act4-q4">4.4</a>, 15.4 Normal distribution`,leads:`<a href="#act8-q1">Act 8</a>, 14 Quality control`,
walk:{place:"The batching yard",sk:"register",why:["poor engineering","corruption"],sees:"At the batching yard, the register of cube tests shows half the 28-day results below 25 N/mm². The mix had been 'designed' by copying a recipe from another job with different materials, and nobody adjusted it after the first weak results."},
talk:[
["n","The cube register, red ink beside half the entries."],
["d","They specified M25, and half the cubes came in below 25."],
["v","A mix designed for exactly 25 would fail half the time anyway: strength varies. You must aim higher, at a target mean that leaves only five per cent of cubes below 25. Then choose water and cement for that target and for the exposure, and fill the rest with aggregate by volume."],
["d","Design for the scatter, not the average."],
["v","Exactly."]],
feeling:`<p>Concrete strength varies from batch to batch roughly normally. To make sure no more than 5 % of results fall below the characteristic strength f<sub>ck</sub>, the mix is designed for a target mean f<sub>ck</sub> + 1.65s. The water–cement ratio is chosen for that strength and limited by durability; water content by workability; cement follows; aggregates fill the remaining volume.</p>`,
voice:{who:"The 28-day cube speaks",text:`<p>I am the mix's report card. Half of my brothers failed because the recipe aimed at the pass mark. Aim higher than you need, and we will all pass.</p>`},
theory:`<h4>Basis (IS 456 cl. 9.2)</h4>
<div class="eq">f′<sub>ck</sub> = f<sub>ck</sub> + 1.65s (5 % defectives)<br>assumed s (Table 8): M10–M15 3.5, M20–M25 4.0, M30–M50 5.0 N/mm²</div>
<h4>Steps (IS 10262 method as in PW notes; code not on disk)</h4>
<ol><li>Target mean strength.</li><li>Water–cement ratio from strength relations, not more than the durability limit (IS 456 Table 5).</li><li>Water content for the slump and aggregate size (adjust for admixtures).</li><li>Cement = water/(w/c), not less than the durability minimum (Table 5).</li><li>Aggregate volume = 1 − air − cement/(1000G<sub>c</sub>) − water/1000; split coarse and fine by grading and zone.</li><li>Masses from volumes and specific gravities; adjust for absorption and moisture; trial mixes.</li></ol>
<p>Nominal mixes (Table 9) for M20 and below. ACI method outline: similar logic with different tables.</p>
<p class="trap"><b>Exam traps.</b> 1.65 corresponds to 5 % below f<sub>ck</sub>. Durability limits can govern over strength. Absorbed water must be added to the mixing water.</p>`,
deriv:[{t:"Why 1.65s",open:true,steps:["Strength ~ normal(μ, s).","Require P(f < f<sub>ck</sub>) = 5 %.","The standard normal value with 5 % below it is −1.645: f<sub>ck</sub> = μ − 1.65s."],res:"f′_ck = f_ck + 1.65s"}],
sim:{name:"mixdesign",title:"aim above the mark",cap:"Normal distribution of cube strengths for a mix with target mean f′ and standard deviation s; the shaded tail is the fraction below f<sub>ck</sub>."},
solved:[
{t:"Tripura's M25 for moderate exposure",level:"main",given:"M25 RCC, moderate exposure; s = 4.0 N/mm²; w/c 0.45 from the trial strength curve; water 186 kg/m³ for the slump; air 1 %; cement G 3.15; fine aggregate 35 % of total aggregate by volume, G 2.60; coarse G 2.70.",req:"Target mean; check durability; mix quantities per m³.",assume:"Saturated surface-dry aggregates.",eq:"target: f′ = f<sub>ck</sub> + 1.65 s<br>cement = water/(w/c)<br>1 m³ = air + cement/3150 + water/1000 + sand and stone",rows:[["Target mean","25 + 1.65 × 4","31.6 N/mm²"],["Durability (Table 5, moderate RCC)","w/c ≤ 0.50; cement ≥ 300 kg/m³; ≥ M25","0.45 ✓"],["Cement","186/0.45","413 kg/m³ ✓"],["Aggregate volume","1 − 0.01 − 413/3150 − 186/1000 = 1 − 0.01 − 0.131 − 0.186","0.673 m³"],["Fine aggregate","0.673 × 0.35 × 2600","612 kg"],["Coarse aggregate","0.673 × 0.65 × 2700","1181 kg"]],answer:"Per m³: cement 413 kg, water 186 kg, sand 612 kg, stone 1181 kg (about 1 : 1.48 : 2.86 by mass); confirm by trial cubes.",meaning:"Designed for 31.6 mean, only about 5 % of cubes should fall below 25.",mistakes:"Forgetting the 1 % air in the volume."}],
apply:`<div class="apply">
<p><span class="tag mand">Code requires</span>IS 456 cl. 9.2.2 (target mean), Table 8 (assumed s), Table 5 (durability limits), quoted below.</p>
<p><span class="tag rec">Good practice</span>Trial mixes with the actual materials; update s from site data (at least 30 results); acceptance criteria (IS 456 cl. 16) for cube results.</p>
<p><span class="tag acad">Academic simplification</span>IS 10262 tables are not on disk; the w/c and water values here are stated as chosen from trial data.</p></div>`,
code:[{cite:"IS 456:2000, cl. 9.2.2, Table 8, Table 5 (page images, pp. 20, 22–23)",kind:"mandatory",text:`<p>9.2.2: "The target mean strength of concrete mix should be equal to the characteristic strength plus 1.65 times the standard deviation." Table 8 (assumed standard deviation): M10–M15 3.5; M20–M25 4.0; M30–M50 5.0 N/mm². Table 5, reinforced concrete, moderate exposure: minimum cement 300 kg/m³, maximum free water–cement ratio 0.50, minimum grade M25.</p>`}],
stops:`The cube does not "pass" or "fail" by luck alone; its strength is one draw from a distribution whose mean and spread the mix design controls.`,
practice:[
{level:"basic",q:"Target mean strength for M20 with s = 4:",o:["20","24.0","26.6","28.0 N/mm²"],a:2,w:"20 + 6.6."},
{level:"basic",q:"Assumed standard deviation for M30 (IS 456 Table 8):",o:["3.5","4.0","5.0","6.0"],a:2,w:"Table 8.",src:"IS 456:2000 Table 8"},
{level:"pre",q:"Maximum w/c for RCC in severe exposure (IS 456 Table 5):",o:["0.55","0.50","0.45","0.40"],a:2,w:"With 320 kg cement, M30.",src:"IS 456:2000 Table 5"},
{level:"pre",q:"Nominal mixes are permitted up to:",o:["M15","M20","M25","M30"],a:1,w:"cl. 9.3."},
{level:"pre",q:"The factor 1.65 corresponds to the percentage of results allowed below f<sub>ck</sub>:",o:["1 %","5 %","10 %","50 %"],a:1,w:"Normal distribution."},
{level:"main",ar:true,q:"Assertion (A): The cement content of a mix may be governed by durability rather than strength. Reason (R): IS 456 sets minimum cement contents for each exposure condition.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"Table 5."}],
remember:["f′_ck = f_ck + 1.65s; s = 3.5/4.0/5.0.","w/c: strength curve, ≤ Table 5 limit.","Cement = water/(w/c) ≥ Table 5 minimum.","Aggregate volume = 1 − air − cement/ρ_c − water.","Nominal mixes only up to M20 (Table 9)."],
formulas:[["Target mean","f′_ck = f_ck + 1.65s"],["Aggregate volume","V_a = 1 − air − C/(1000 G_c) − W/1000"]],
sources:["IS 456:2000 cl. 9.2, 9.3, Tables 5, 8, 9 (page images)","PW; BMC; Concrete (mix design) (class notes); IS 10262 not on disk","Numbers in qa/act4_checks.py"]
});
