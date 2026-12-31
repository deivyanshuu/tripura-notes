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
theory:`<p>This part is for looking things up. The lesson above shows how a brick is made.</p>
<h4>Stone</h4>
<p>Sorted by birth (igneous, sedimentary, metamorphic), by build (layered or not) and by what it's made of (silica, clay, lime). Cut it at the quarry while it's soft, dry it for 6 to 12 months, and lay it with its layers flat. Tests: crushing, water, hardness, toughness, rubbing, acid, frost. The table in the lesson has the limits.</p>
<h4>Bricks</h4>
<ul class="plain"><li>Earth: alumina 20 to 30 %, silica 50 to 60 %, lime below 10 %, iron oxide below 7 %, magnesia below 1 %. Bad: lumps of lime, salts, roots.</li>
<li>Steps: dig, let it lie, mix, knead, mould, dry, burn at about 1000 °C ([[kiln41]]).</li>
<li>Size 190 × 90 × 90 mm, with joints 200 × 100 × 100.</li>
<li>First class: at least 10 N/mm² (IS 1077; some books say 10.5) and at most 20 % of water ([[brickabs]]).</li></ul>
<h4>Ceramics</h4>
<p>Earthenware, stoneware and porcelain, each burnt hotter than the one before. Terracotta, glazed tiles, and fire bricks: acid, basic or neutral.</p>
<p class="trap"><b>Where people slip in the exam.</b> The white powder comes from salts, not from lime. Divide the water by the dry weight. A clamp goes out after each burning, Bull's trench and Hoffmann's kiln never do.</p>`,
solved:[
{t:"How much does the brick drink?",level:"basic",given:"2.90 kg dry, 3.42 kg after a day in water.",req:"Water absorption, and its class.",assume:"Dried in an oven first.",eq:"w = (W₂ − W₁)/W₁ × 100",
rows:[["<b>Water taken in</b>","3.42 kg − 2.90 kg","0.52 kg"],["<b>Compared with the dry brick</b> ([[brickabs]])","0.52/2.90 × 100","17.9 %"]],
answer:"17.9 %, below 20: first class.",meaning:"The bricks of the row houses drank much more. The water carried their salt to the face.",mistakes:"People divide by the wet weight and get 15 %. Then a bad brick may pass."},
{t:"Bricks for a path",level:"pre",given:"10 m², bricks of 20 × 10 cm laid flat, joints of 1.2 cm, 1 % breaks.",req:"The number of bricks.",assume:"Each brick has a joint on all sides.",eq:"N = A/(l + j)(b + j)",
rows:[["<b>Room for one,</b> with its joint ([[count41]])","(0.20 + 0.012) × (0.10 + 0.012)","0.02374 m²"],["<b>Number</b>","10/0.02374","421"],["<b>With the broken ones</b>","421 × 1.01","425"]],
answer:"425 bricks.",meaning:"Without the joints you'd order 500.",mistakes:"People forget the joints, or count them twice."}],
apply:`<div class="apply">
<p><span class="tag rec">Good practice</span>Take some bricks out of every load and test them: strength, water, salts. Send back the soft and the salty ones. And put a damp-proof course into every wall (chapter 10.1).</p>
<p><span class="tag acad">Academic simplification</span>The limits here are those from the class. When you buy, IS 1077 counts.</p></div>`,
code:[],
stops:`The brick did not "leave the fire early" by choice; firing time and temperature decide vitrification, and under-fired clay stays porous and weak.`,
practice:[
{level:"basic",q:"Efflorescence in bricks is mainly caused by:",o:["Excess silica","Soluble salts (alkalis)","Iron oxide","Over-burning"],a:1,w:"Salts crystallise on the face."},
{level:"basic",q:"Water absorption of first-class bricks should not exceed about:",o:["10 %","20 %","25 %","30 %"],a:1,w:"PW Timber and Brick DPP Q20.",src:"PW Timber and Brick DPP Q20"},
{level:"pre",q:"A continuous kiln for brick burning:",o:["Clamp","Hoffman's kiln","Scove kiln","Open pit"],a:1,w:"Also Bull's trench."},
{level:"pre",q:"Excess lime in brick earth causes:",o:["Bloating","Bricks to melt and lose shape","Black core","Low weight"],a:1,w:"Fusion."},
{level:"pre",q:"Marble is suited to:",o:["Foundations in water","Decorative flooring and facing","Road aggregate","Fire bricks"],a:1,w:"Appearance."},
{level:"main",ar:true,q:"Assertion (A): Well-burnt bricks give a metallic ringing sound when struck together. Reason (R): Proper burning vitrifies the clay, making the brick dense and hard.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"Field test."}],
remember:["Brick earth: alumina 20 to 30 %, silica 50 to 60 %, lime below 10 %.", "190 × 90 × 90 mm, with joints 200 × 100 × 100.", "First class: 10 N/mm², at most 20 % of water, no salts.", "Water = (wet − dry)/dry.", "Clamp goes out, Bull's trench and Hoffmann burn on.", "Stone: lay it as it lay in the ground."],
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
theory:`<p>This part is for looking things up. The lesson above explains what each part does.</p>
<h4>Lime</h4>
<p>Quicklime CaO takes in water and becomes slaked lime Ca(OH)₂, with much heat. Fat lime hardens only in air, hydraulic lime (with clay) under water too. More in chapter 4.6.</p>
<h4>Cement</h4>
<ul class="plain"><li>Limestone and clay, burnt at about 1450 °C to clinker and ground with gypsum.</li>
<li>Oxides: CaO 60 to 65 %, SiO₂ 17 to 25 %, Al₂O₃ 3 to 8 %, Fe₂O₃ 0.5 to 6 %.</li>
<li>Four compounds ([[bogue]]): C₃S early strength and heat, C₂S late strength, C₃A sets first and is weak against sulphates, C₄AF does little.</li>
<li>With water: a jelly C–S–H that gives the strength, and Ca(OH)₂ that protects the steel. Fly ash turns Ca(OH)₂ into more jelly.</li></ul>
<h4>Tests ([[vicat42]])</h4>
<p>Setting not before 30 and not after 600 minutes. Le Chatelier at most 10 mm, for free lime. Autoclave, for lime and magnesia. Strength on cubes of 70.6 mm. All kinds of cement stand in the table of the lesson.</p>
<p class="trap"><b>Where people slip in the exam.</b> Gypsum holds back C₃A. Against sulphates take little C₃A. And Le Chatelier finds only lime, not magnesia.</p>`,
solved:[
{t:"What's in the clinker?",level:"main",given:"CaO 63 %, SiO₂ 21 %, Al₂O₃ 6 %, Fe₂O₃ 3 %, SO₃ 2 %.",req:"The four compounds.",assume:"Bogue's formulas from the lesson.",eq:"C₃S = 4.07CaO − 7.60SiO₂ − 6.72Al₂O₃ − 1.43Fe₂O₃ − 2.85SO₃<br>C₂S = 2.87SiO₂ − 0.754C₃S<br>C₃A = 2.65Al₂O₃ − 1.69Fe₂O₃<br>C₄AF = 3.04Fe₂O₃",
rows:[["<b>C₃S</b>","4.07 × 63 − 7.60 × 21 − 6.72 × 6 − 1.43 × 3 − 2.85 × 2","46.5 %"],["<b>C₂S:</b> the silica that's left","2.87 × 21 − 0.754 × 46.5","25.2 %"],["<b>C₃A</b>","2.65 × 6 − 1.69 × 3","10.8 %"],["<b>C₄AF:</b> all the iron","3.04 × 3","9.1 %"]],
answer:"47, 25, 11 and 9 %. That's ordinary cement.",meaning:"With 11 % of C₃A it's wrong for a sewer. Sulphate resisting cement has at most 5 %.",mistakes:"People add the part with SO₃. The sulphur has taken some lime for the gypsum, so it's taken away."}],
apply:`<div class="apply">
<p><span class="tag rec">Good practice</span>Keep the bags on planks, away from the wall, at most ten high. Use the oldest first, within three months. If you doubt, test.</p>
<p><span class="tag acad">Academic simplification</span>Bogue assumes that everything has reacted completely. In a real kiln a little is left over.</p></div>`,
code:[],
stops:`The cement did not "set alone" mysteriously; hydration began whenever moisture reached it, as in any concrete.`,
practice:[
{level:"basic",q:"Gypsum is added to cement to:",o:["Increase strength","Control the flash setting of C₃A","Add colour","Reduce cost"],a:1,w:"Retarder."},
{level:"basic",q:"The compound mainly responsible for early strength:",o:["C₂S","C₃S","C₃A","C₄AF"],a:1,w:"Also high heat."},
{level:"pre",q:"Soundness of cement is tested by:",o:["Vicat apparatus","Le Chatelier apparatus","Blaine apparatus","Slump cone"],a:1,w:"Free lime, magnesia."},
{level:"pre",q:"Sulphate-resisting cement has low:",o:["C₃S","C₂S","C₃A","C₄AF"],a:2,w:"Ettringite formation."},
{level:"pre",q:"Initial setting time of OPC is not less than:",o:["10 min","30 min","60 min","600 min"],a:1,w:"As taught."},
{level:"main",ar:true,q:"Assertion (A): PPC gives better long-term durability than OPC. Reason (R): Pozzolana reacts with calcium hydroxide to form additional C–S–H.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"Pozzolanic reaction."}],
remember:["C₃S early, C₂S late, C₃A sets and heats, C₄AF little.", "Gypsum holds back C₃A. Without it: flash set.", "Setting: 30 minutes to 600 minutes.", "Le Chatelier 10 mm for lime, autoclave for lime and magnesia.", "Dam: low heat. Sulphates: little C₃A. Most work: PPC."],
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
theory:`<p>This part is for looking things up. The lesson above shows why sand must be weighed.</p>
<h4>Sand and stone</h4>
<ul class="plain"><li>Sand passes the sieve of 4.75 mm. IS 383 sorts it into four zones, I the coarsest, IV the finest.</li>
<li>Fineness modulus = sum of what's kept/100: fine 2.2 to 2.6, medium 2.6 to 2.9, coarse 2.9 to 3.2.</li>
<li>Mixing ([[blend43]]): sand/stone = (FM<sub>c</sub> − FM)/(FM − FM<sub>f</sub>).</li>
<li>Bulking ([[bulking]]): most at 4 to 6 % of water, none when dry or fully wet.</li>
<li>Bad: mud, clay, coal, mica, shells, salt, and stones whose silica reacts with alkalis (IS 456, cl. 8.2.5.4).</li></ul>
<h4>What's added</h4>
<ul class="plain"><li>Liquids: plasticisers, retarders, accelerators, air-entrainers. No calcium chloride where there's steel.</li>
<li>Powders: fly ash, slag, silica fume, burnt clay, ash of rice husks. They make the concrete denser and give less heat.</li></ul>
<p class="trap"><b>Where people slip in the exam.</b> If you measure damp sand in a box, you must take more of it, so multiply by 1 + bulking. Sand under water doesn't bulk.</p>`,
solved:[
{t:"Is the sand coarse or fine?",level:"basic",given:"On the sieves 4.75, 2.36, 1.18, 0.6, 0.3 and 0.15 mm stay in all 2, 10, 28, 55, 80 and 96 %.",req:"The fineness modulus.",assume:"The numbers already add up what stays on each sieve and above it.",eq:"FM = Σ(kept)/100",
rows:[["<b>Add up</b>","2 + 10 + 28 + 55 + 80 + 96","271"],["<b>Divide</b>","271/100","2.71"]],
answer:"2.71, medium sand.",meaning:"Its average grain lies between 0.3 and 0.6 mm: count the sieves from the finest.",mistakes:"People add what stays on each sieve alone. It has to be added up from the top."},
{t:"Mixing sand and stone",level:"pre",given:"Sand 2.78, stone 7.82, wanted 6.14.",req:"How much sand for one part of stone.",assume:"Fineness moduli mix like averages.",eq:"sand/stone = (FM<sub>c</sub> − FM)/(FM − FM<sub>f</sub>)",
rows:[["<b>From the mix to the stone</b> ([[blend43]])","7.82 − 6.14","1.68"],["<b>From the mix to the sand</b>","6.14 − 2.78","3.36"],["<b>Sand for each part of stone</b>","1.68/3.36","0.5"]],
answer:"Half a part of sand for one of stone.",meaning:"Check: (0.5 × 2.78 + 7.82)/1.5 = 6.14 ✓.",mistakes:"People turn the fraction round. Look: the mix lies nearer to the stone, so there must be more stone."},
{t:"How many boxes of damp sand?",level:"basic",given:"The mix needs 0.5 m³ of dry sand. The damp sand takes up 25 % more room.",req:"The volume to measure.",assume:"Measured in a box, not weighed.",eq:"V = V₀(1 + b)",
rows:[["<b>Damp volume</b>","0.5 m³ × (1 + 0.25)","0.625 m³"],["<b>What the masons really put in,</b> with 0.5 m³","(0.5 m³)/1.25","0.4 m³"]],
answer:"0.625 m³.",meaning:"They put in a fifth less sand than they thought. That's where the holes in the columns come from ([[a4-honeycomb]]).",mistakes:"People take less, because the sand is wet. It's the other way round."}],
apply:`<div class="apply">
<p><span class="tag rec">Good practice</span>Wash sand that's muddy. Shake some in a glass of water to see. Weigh it, don't measure it in baskets. If the river sand is bad, take sand from a crusher.</p>
<p><span class="tag mand">Code requires</span>IS 456 (cl. 8.2.5.4) says what to do if a stone may react with the alkalis of the cement: other stones, cement with little alkali, or fly ash.</p>
<p><span class="tag acad">Academic simplification</span>One number can't say everything. Two sands with the same fineness modulus can still be different.</p></div>`,
code:[],
stops:`The sand does not "wear a coat"; clay films physically separate grain and cement paste, reducing bond.`,
practice:[
{level:"basic",q:"Bulking of sand is maximum at a moisture content of about:",o:["0 %","4–6 %","15 %","Saturation"],a:1,w:"Surface films."},
{level:"basic",q:"Fineness modulus of fine aggregate typically lies between:",o:["0.5–1.5","2.2–3.2","5.5–8","10–12"],a:1,w:"Fine to coarse sand."},
{level:"pre",q:"Saturated sand shows bulking of:",o:["Maximum","About 10 %","None","Depends on grading"],a:2,w:"Films merge."},
{level:"pre",q:"Superplasticisers mainly:",o:["Accelerate setting","Reduce water for the same workability","Entrain air","Retard setting only"],a:1,w:"High-range water reducers."},
{level:"pre",q:"Class F fly ash is:",o:["High-lime","Low-lime, pozzolanic","Inert","Cementitious only"],a:1,w:"Bituminous coal."},
{level:"main",ar:true,q:"Assertion (A): Calcium chloride is not used as an accelerator in reinforced concrete. Reason (R): Chlorides promote corrosion of the reinforcement.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"Durability."}],
remember:["FM = Σ of what's kept/100. Larger means coarser.", "Sand/stone = (FM_c − FM)/(FM − FM_f).", "Damp sand bulks up to 25 %, most at 4 to 6 % of water. Wet sand doesn't.", "No mud, no salt, no stones that react.", "No calcium chloride with steel."],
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
theory:`<p>This part is for looking things up. The lesson above explains each number.</p>
<h4>Fresh</h4>
<p>Slump ([[kinds44]]), compacting factor 0.78 (very stiff) to 0.95 (soft), Vee-Bee for stiff mixes, spread for soft ones. Mistakes: segregation, bleeding, a weak skin.</p>
<h4>Strength ([[abrams]])</h4>
<div class="eq">Abrams: S = A/B<sup>w/c</sup><br>Powers: S = 240x³, x = 0.657αc/(0.319αc + w)</div>
<p>c is the weight of the cement, w that of the water, α the share of the cement that has reacted. The grade is the strength of a cube of 150 mm that at most 5 % fall short of.</p>
<div class="eq">f<sub>cr</sub> = 0.7√f<sub>ck</sub><br>splitting: f = 2P/(πDL)<br>E<sub>c</sub> = 5000√f<sub>ck</sub></div>
<h4>Later</h4>
<ul class="plain"><li>Shrinkage: 0.0003 if you know nothing better.</li>
<li>Creep: 2.2, 1.6 or 1.1 times the first strain, if loaded after 7 days, 28 days or a year (IS 456, cl. 6.2.5.1).</li>
<li>Keep it wet for 7 days with OPC, 10 with fly ash or in heat.</li>
<li>How dense it must be: tables 3 to 5 and 16 of IS 456, see chapters 4.5 and 8.1.</li></ul>
<h4>Testing a finished building</h4>
<p>Rebound hammer for the skin, sound for the inside, a core for the true strength.</p>
<p class="trap"><b>Where people slip in the exam.</b> The older the concrete is when the load comes, the less it creeps. The slump test says nothing about very stiff mixes. And f<sub>cr</sub> is for bending, not for a straight pull.</p>`,
solved:[
{t:"A little more water",level:"basic",given:"A cement with A = 100 N/mm² and B = 7. Water–cement ratio 0.5, then 0.6.",req:"Both strengths.",assume:"Abrams.",eq:"S = A/B<sup>w/c</sup>",
rows:[["<b>With 0.5</b> ([[abrams]])","100/7<sup>0.5</sup>","37.8 N/mm²"],["<b>With 0.6</b>","100/7<sup>0.6</sup>","31.1 N/mm²"],["<b>Lost</b>","(37.8 − 31.1)/37.8 × 100","18 %"]],
answer:"37.8 and 31.1 N/mm².",meaning:"Five litres of water in each bag, and nearly a fifth of the strength is gone.",mistakes:"People think that 0.1 is little. Compared with 0.5 it's a fifth more water."},
{t:"What the jelly could carry",level:"pre",given:"Water–cement ratio 0.5, 70 % of the cement has reacted.",req:"The strength after Powers.",assume:"For 1 g of cement 0.5 g of water.",eq:"x = 0.657αc/(0.319αc + w)<br>S = 240x³",
rows:[["<b>Jelly</b>","0.657 cm³/g × 0.7 × 1 g","0.460 cm³"],["<b>Room for it</b>","0.319 cm³/g × 0.7 × 1 g + 0.5 cm³","0.723 cm³"],["<b>Filled</b>","(0.460 cm³)/(0.723 cm³)","0.636"],["<b>Strength</b>","240 N/mm² × 0.636³","61.7 N/mm²"]],
answer:"62 N/mm², if there were no other holes.",meaning:"Real concrete has less, because of air and of weak places around the stones.",mistakes:"People leave out α. The cement that hasn't reacted gives no jelly."},
{t:"Pulling, stiffness and creep",level:"main",given:"(a) A cylinder of 150 × 300 mm splits at 100 kN. (b) M25. (c) 8 N/mm² on M25 for years, beginning after 28 days.",req:"(a) The strength. (b) E<sub>c</sub> and f<sub>cr</sub>. (c) The strain by creep.",assume:"IS 456, cl. 6.2.2, 6.2.3.1 and 6.2.5.1.",eq:"f = 2P/(πDL)<br>E<sub>c</sub> = 5000√f<sub>ck</sub><br>f<sub>cr</sub> = 0.7√f<sub>ck</sub><br>ε = θσ/E<sub>c</sub>",
rows:[["<b>(a)</b> ([[conctests44]])","2 × 100 000/(π × 150 × 300)","1.41 N/mm²"],["<b>(b) Stiffness</b>","5000 × √25","25 000 N/mm²"],["<b>(b) Bending</b>","0.7 × √25","3.5 N/mm²"],["<b>(c)</b> After 28 days θ = 1.6","1.6 × 8/25 000","0.00051"]],
answer:"1.41 N/mm², 25 000 and 3.5 N/mm², 0.00051.",meaning:"0.00051 is half a millimetre in each metre, on top of the first shortening of 0.00032.",mistakes:"In (c) people count only the creep. The whole strain is 2.6 times the first one."}],
apply:`<div class="apply">
<p><span class="tag mand">Code requires</span>IS 456 gives the numbers: bending strength in cl. 6.2.2, stiffness in 6.2.3.1, shrinkage in 6.2.4.1, creep in 6.2.5.1 and curing in 13.5.</p>
<p><span class="tag rec">Good practice</span>Nobody may add water after the mixer. Keep the concrete wet for at least seven days, longer in heat and with fly ash. Protect it from sun and wind from the first hour.</p>
<p><span class="tag acad">Where it is simplified</span>A and B belong to one cement at one age. The numbers in this chapter are examples.</p></div>`,
code:[{cite:"IS 456:2000, cl. 6.2.2, 6.2.3.1, 6.2.4.1, 6.2.5.1 (page image, p. 16)",kind:"mandatory",text:`<p>6.2.2: "Flexural strength, f<sub>cr</sub> = 0.7 √f<sub>ck</sub> N/mm²." 6.2.3.1: "E<sub>c</sub> = 5 000 √f<sub>ck</sub> … Actual measured values may differ by ± 20 percent." 6.2.4.1: "In the absence of test data, the approximate value of the total shrinkage strain for design may be taken as 0.000 3." 6.2.5.1: creep coefficient 2.2 (7 days), 1.6 (28 days), 1.1 (1 year).</p>`}],
stops:`The slab did not "split from the sun's thirst" alone; drying shrinkage strain restrained by the concrete beneath exceeded the young concrete's tensile strain capacity.`,
practice:[
{level:"basic",q:"Strength of concrete depends mainly on:",o:["Aggregate size","Water–cement ratio","Mixing time","Colour"],a:1,w:"Abrams."},
{level:"basic",q:"Modulus of elasticity of M30 concrete per IS 456:",o:["15 000","27 386","30 000","35 000 N/mm²"],a:1,w:"5000√30.",src:"IS 456:2000 cl. 6.2.3.1"},
{level:"pre",q:"Creep coefficient for loading at 28 days (IS 456):",o:["2.2","1.6","1.1","0.8"],a:1,w:"cl. 6.2.5.1.",src:"IS 456:2000 cl. 6.2.5.1"},
{level:"pre",q:"Ultrasonic pulse velocity tests:",o:["Surface hardness","Homogeneity and cracks","Slump","Setting time"],a:1,w:"Wave speed."},
{level:"pre",q:"A compaction factor of 0.95 indicates:",o:["Very low workability","Low","Medium","High workability"],a:3,w:"As taught."},
{level:"main",ar:true,q:"Assertion (A): Adding water at site to improve workability reduces the strength of concrete. Reason (R): Extra water increases the water–cement ratio and capillary porosity.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"The hall."}],
remember:["Cement needs water of about 0.4 of its weight. More leaves holes.", "Abrams S = A/B^(w/c), Powers S = 240x³.", "E_c = 5000√f_ck, f_cr = 0.7√f_ck, splitting 2P/(πDL).", "Creep 2.2, 1.6, 1.1, shrinkage 0.0003.", "Slump: slab 75 to 100 mm, full of steel 100 to 150.", "Wet for at least 7 days."],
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
theory:`<p>This part is for looking things up. The lesson above goes through two whole mixes, M25 and M40.</p>
<h4>The aim ([[bell]])</h4>
<div class="eq">f′<sub>ck</sub> = f<sub>ck</sub> + 1.65s</div>
<p>s after Table 8 of IS 456: 3.5 for M10 and M15, 4.0 for M20 and M25, 5.0 for M30 to M50. The newer IS 10262 also asks for at least f<sub>ck</sub> + X.</p>
<h4>The steps (IS 10262)</h4>
<ol><li>Strength to aim at.</li><li>Water–cement ratio: from the strength, but not more than durability allows (table in the lesson).</li><li>Water, for the slump and the size of the stones. Less with a plasticiser.</li><li>Cement = water/(w/c), but not less than the least amount.</li><li>What's left of 1 m³ is sand and stone ([[mixbox]]).</li><li>Weights from the densities. Correct for wet sand. Then a trial mix.</li></ol>
<p>Up to M20 you may use a nominal mix (Table 9).</p>
<p class="trap"><b>Where people slip in the exam.</b> 1.65 belongs to 5 % that fall short. Near the sea often durability decides, not strength. And dry stones drink water, so add it, wet sand brings some, so take it away.</p>`,
deriv:[{t:"Why 1.65s",open:true,steps:["Strength ~ normal(μ, s).","Require P(f < f<sub>ck</sub>) = 5 %.","The standard normal value with 5 % below it is −1.645: f<sub>ck</sub> = μ − 1.65s."],res:"f′_ck = f_ck + 1.65s"}],
sim:{name:"mixdesign",title:"aim above the mark",cap:"Normal distribution of cube strengths for a mix with target mean f′ and standard deviation s; the shaded tail is the fraction below f<sub>ck</sub>."},
solved:[
{t:"The mix for the hall: M25",level:"main",given:"Moderate exposure, s = 4, w/c = 0.45 from trial mixes, 186 kg of water, 1 % of air. Densities: cement 3150, sand 2600, stone 2700 kg/m³. 35 % of sand and stone is sand.",req:"The strength to aim at, and the weights for 1 m³.",assume:"Sand and stones neither drink nor bring water.",eq:"f′<sub>ck</sub> = f<sub>ck</sub> + 1.65s<br>C = W/(w/c)<br>V = 1 − air − C/3150 − W/1000",
rows:[["<b>Aim</b> ([[bell]])","25 + 1.65 × 4","31.6 N/mm²"],["<b>Durability:</b> at most 0.50","0.45 < 0.50","✓"],["<b>Cement</b>","186/0.45","413 kg, more than 300 ✓"],["<b>Room for sand and stone</b> ([[mixbox]])","1 − 0.01 − 413/3150 − 186/1000","0.673 m³"],["<b>Sand</b>","0.673 × 0.35 × 2600","612 kg"],["<b>Stone</b>","0.673 × 0.65 × 2700","1181 kg"]],
answer:"413 kg of cement, 186 of water, 612 of sand, 1181 of stone: 1 : 1.48 : 2.86.",meaning:"It's a good guess. Now make a trial mix and cubes.",mistakes:"People aim at 25. Then half of the cubes fall short."},
{t:"The same mix after rain",level:"pre",given:"The sand holds 5 % of free water.",req:"What to weigh for 1 m³.",assume:"The stones are dry on the surface. S is the weight of the sand.",eq:"W<sub>s</sub> = 0.05S",
rows:[["<b>Water in the sand</b>","0.05 × 612 kg","31 kg"],["<b>Weigh this much sand</b>","612 kg + 31 kg","643 kg"],["<b>Add this much water</b>","186 kg − 31 kg","155 kg"],["<b>If nobody thinks of it</b>","(186 kg + 31 kg)/(413 kg)","w/c = 0.53"]],
answer:"643 kg of sand and 155 of water.",meaning:"0.53 and not 0.45 costs 5 to 6 N/mm². That's the bad cubes of July.",mistakes:"People take away the water but forget to weigh more sand."}],
apply:`<div class="apply">
<p><span class="tag mand">Code requires</span>IS 456: the aim in cl. 9.2.2 with Table 8, durability in Table 5, whether the cubes are good enough in cl. 16.</p>
<p><span class="tag rec">Good practice</span>Try the mix with the real stones and sand. After 30 results put in your own s. Measure the water in the sand every morning in the rains.</p>
<p><span class="tag acad">Where it is simplified</span>The water and the ratio here come from trial mixes. Each cement has its own curve.</p></div>`,
code:[{cite:"IS 456:2000, cl. 9.2.2, Table 8, Table 5 (page images, pp. 20, 22–23)",kind:"mandatory",text:`<p>9.2.2: "The target mean strength of concrete mix should be equal to the characteristic strength plus 1.65 times the standard deviation." Table 8 (assumed standard deviation): M10–M15 3.5; M20–M25 4.0; M30–M50 5.0 N/mm². Table 5, reinforced concrete, moderate exposure: minimum cement 300 kg/m³, maximum free water–cement ratio 0.50, minimum grade M25.</p>`}],
stops:`The cube does not "pass" or "fail" by luck alone; its strength is one draw from a distribution whose mean and spread the mix design controls.`,
practice:[
{level:"basic",q:"Target mean strength for M20 with s = 4:",o:["20","24.0","26.6","28.0 N/mm²"],a:2,w:"Target = f<sub>ck</sub> + 1.65 s = 20 N/mm² + 1.65 × 4 N/mm² = 26.6 N/mm²."},
{level:"basic",q:"Assumed standard deviation for M30 (IS 456 Table 8):",o:["3.5","4.0","5.0","6.0"],a:2,w:"Table 8.",src:"IS 456:2000 Table 8"},
{level:"pre",q:"Maximum w/c for RCC in severe exposure (IS 456 Table 5):",o:["0.55","0.50","0.45","0.40"],a:2,w:"With 320 kg cement, M30.",src:"IS 456:2000 Table 5"},
{level:"pre",q:"Nominal mixes are permitted up to:",o:["M15","M20","M25","M30"],a:1,w:"cl. 9.3."},
{level:"pre",q:"The factor 1.65 corresponds to the percentage of results allowed below f<sub>ck</sub>:",o:["1 %","5 %","10 %","50 %"],a:1,w:"Normal distribution."},
{level:"main",ar:true,q:"Assertion (A): The cement content of a mix may be governed by durability rather than strength. Reason (R): IS 456 sets minimum cement contents for each exposure condition.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"Table 5."}],
remember:["Aim: f_ck + 1.65 s, s = 3.5, 4 or 5.", "w/c: the smaller one of strength and durability.", "Cement = water/(w/c), but not less than the table.", "Sand and stone fill what's left of 1 m³.", "Wet sand: more sand, less water.", "Nominal mixes only up to M20."],
formulas:[["Target mean","f′_ck = f_ck + 1.65s"],["Aggregate volume","V_a = 1 − air − C/(1000 G_c) − W/1000"]],
sources:["IS 456:2000 cl. 9.2, 9.3, Tables 5, 8, 9 (page images)","PW; BMC; Concrete (mix design) (class notes); IS 10262 not on disk","Numbers in qa/act4_checks.py"]
});
