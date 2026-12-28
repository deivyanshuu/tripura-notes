/* Act 3: Listening to the ground: Geotechnical Engineering, chapters 3.1–3.4
   Numbers: _build/curriculum/qa/act3_checks.py; QA: _build/curriculum/qa/act3.md */
NAGAR.add(3,{
prologue:`<p>Everything in Tripura stands on soil, and much of what failed in Tripura failed in the soil first. The school leans because half of it was built on a filled pond. Sand boiled up behind the river embankment the night it nearly gave way. The clinic's floor rose like dough. A road dipped behind a culvert where the backfill was dumped and never pressed.</p>
<p>Bhagavān Viśvakarmā gives Deivyanshuu a glass jar, a spatula and a notebook. "Soil is not dirt. It is grains, water and air, in proportions that decide everything. Weigh it, dry it, wet it, squeeze it, and it will tell you whether it can carry a house, and for how long."</p>
<p class="small" style="margin-top:24px">This act is ESE Paper II "Geo-technical Engineering": soil types and structure, index properties, classification, compaction, effective stress, permeability, seepage, stress distribution, consolidation, shear strength, exploration and ground improvement. Earth pressure and foundations follow in Act 7.</p>`
});

NAGAR.q(3,{
t:"What is this soil made of, and how much of it is water?",short:"Origin, phase relations, index properties",
sub:"Residual and transported soils; three-phase diagram; e, n, w, S, G, γ and their relations; specific gravity and water content; particle size; consistency limits and indices; activity; sensitivity; relative density",
leads:`<a href="#act3-q2">3.2 Classification</a>, <a href="#act3-q3">3.3 Compaction</a>, <a href="#act3-q7">3.7 Consolidation</a>`,
walk:{place:"The school on the old pond",sk:"school",why:["poor planning","corruption"],sees:"Deivyanshuu fills a jar with clay from under the school's sunken east wing: dark, sticky, smelling of an old pond. The wing was built on a pond filled in a week. Nobody ever tested what was underneath."},
talk:[
["n","Beside the school's east wall. Deivyanshuu presses the clay between finger and thumb; it smears like butter and holds the print."],
["d","Bhaiya, it looks like plain mud. How can mud decide whether a school stands?"],
["v","Look closer. Grains so fine you can't see them, water filling the spaces between them, a little air. How much of each is what you must know first. Weigh it wet, dry it in the oven, weigh it again."],
["d","And then?"],
["v","Then three numbers tell you everything else: how much water, how heavy the grains, how much space between them. From those you will know how much it can be squeezed, and how long it will take."]],
feeling:`<p>A handful of soil is three things living together: solid grains, water and air. The grains carry the load; the water and air fill the gaps. A soil with large gaps (a high void ratio) can be squeezed a long way. A soil whose gaps are full of water (saturated) can only be squeezed by pushing that water out, which in a clay takes years.</p>
<p>The Atterberg limits are the soil's moods: below the shrinkage limit it is hard and dry, then crumbly (plastic limit), then soft and mouldable, and above the liquid limit it flows. The water content in the ground, set against these limits, tells you which mood it is in now.</p>`,
voice:{who:"The pond clay speaks",text:`<p>I was a pond for a hundred years. They filled me in a week and built on me in a month. My grains are tiny and flat, and they hold water like a memory. I am not wicked. I am only letting my water go, slowly, and the school goes down with it.</p>`},
theory:`<h4>Phase relations</h4>
<div class="tbl"><table><thead><tr><th>Quantity</th><th>Definition</th><th>Useful relation</th></tr></thead><tbody>
<tr><td>Void ratio e</td><td class="f">V<sub>v</sub>/V<sub>s</sub></td><td class="f">e = n/(1 − n)</td></tr>
<tr><td>Porosity n</td><td class="f">V<sub>v</sub>/V</td><td class="f">n = e/(1 + e)</td></tr>
<tr><td>Water content w</td><td class="f">W<sub>w</sub>/W<sub>s</sub></td><td class="f">Se = wG</td></tr>
<tr><td>Degree of saturation S</td><td class="f">V<sub>w</sub>/V<sub>v</sub></td><td class="f">air content a<sub>c</sub> = 1 − S; air voids n<sub>a</sub> = n a<sub>c</sub></td></tr>
<tr><td>Bulk unit weight γ</td><td class="f">W/V</td><td class="f">γ = (G + Se)γ<sub>w</sub>/(1 + e)</td></tr>
<tr><td>Dry unit weight γ<sub>d</sub></td><td class="f">W<sub>s</sub>/V</td><td class="f">γ<sub>d</sub> = Gγ<sub>w</sub>/(1 + e) = γ/(1 + w)</td></tr>
<tr><td>Saturated, submerged</td><td class="f">γ<sub>sat</sub>, γ′ = γ<sub>sat</sub> − γ<sub>w</sub></td><td class="f">γ′ = (G − 1)γ<sub>w</sub>/(1 + e)</td></tr></tbody></table></div>
<h4>Index properties</h4>
<ul class="plain"><li><b>Specific gravity G</b> (pycnometer, density bottle); most mineral soils 2.6–2.8.</li>
<li><b>Water content</b>: oven drying at 105–110 °C (removes pore water, not structural water).</li>
<li><b>Particle size</b>: sieve analysis for coarse fractions; hydrometer (Stokes' law, v = (γ<sub>s</sub> − γ<sub>w</sub>)D²/18μ) for fines.</li>
<li><b>Consistency</b>: liquid limit w<sub>L</sub> (Casagrande cup, 25 blows, or cone), plastic limit w<sub>P</sub> (3 mm thread), shrinkage limit w<sub>S</sub> (the water content below which drying causes no volume change).</li>
<li>Indices: PI = w<sub>L</sub> − w<sub>P</sub>; liquidity index LI = (w − w<sub>P</sub>)/PI; consistency index CI = (w<sub>L</sub> − w)/PI; activity A = PI/(% clay finer than 2 µm); flow index (slope of the flow curve); toughness index = PI/flow index.</li>
<li><b>Sensitivity</b> = undisturbed/remoulded strength; <b>thixotropy</b>: strength regained with time after remoulding.</li>
<li><b>Relative density</b> D<sub>r</sub> = (e<sub>max</sub> − e)/(e<sub>max</sub> − e<sub>min</sub>) for granular soils; relative compaction = γ<sub>d</sub>/γ<sub>d,max</sub>.</li></ul>
<h4>Origin</h4>
<p>Residual soils stay where the rock weathered (laterite, black cotton soil over basalt); transported soils were carried and deposited by water (alluvial: the Indo-Gangetic plain; marine; lacustrine), wind (aeolian: loess, desert sand) or ice (glacial till).</p>
<p class="trap"><b>Exam traps.</b> w is relative to the dry mass, not the total. S = 1 and w = 100 % gives e = G. Shrinkage limit from a dry pat: w<sub>S</sub> = e<sub>dry</sub>/G (for a fully saturated shrinkage limit state).</p>`,
deriv:[
{t:"Se = wG",open:true,
 steps:["Take V<sub>s</sub> = 1: V<sub>v</sub> = e, V<sub>w</sub> = Se.","W<sub>w</sub> = Seγ<sub>w</sub>, W<sub>s</sub> = Gγ<sub>w</sub>.","w = W<sub>w</sub>/W<sub>s</sub> = Se/G."],res:"Se = wG"},
{t:"γ = (G + Se) γ_w/(1 + e)",
 steps:["Total volume 1 + e (with V<sub>s</sub> = 1).","Total weight Gγ<sub>w</sub> + Seγ<sub>w</sub> (air weighs nothing).","Divide."],res:"γ = (G + Se)γw/(1 + e)<br>γd at S = 0, γsat at S = 1"}],
sim:{name:"phase",title:"fill the three phases",cap:"Set the specific gravity, void ratio and water content; the phase diagram and every unit weight update. If the water content would need more space than the voids have, the tool says so."},
solved:[
{t:"The jar of pond clay",level:"basic",given:"Wet sample 190 g in a 100 cm³ cutter; oven-dry mass 150 g; G = 2.70.",req:"w, γ, γ<sub>d</sub>, e, n, S, air voids.",assume:"Cutter volume = sample volume.",eq:"w = W<sub>w</sub>/W<sub>s</sub><br>e = Gρ<sub>w</sub>/ρ<sub>d</sub> − 1<br>S = wG/e",rows:[["w","40/150","26.7 %"],["γ","(190/100) × 9.81 = 1.90 × 9.81","18.64 kN/m³"],["γ<sub>d</sub>","(150/100) × 9.81 = 1.50 × 9.81","14.72 kN/m³"],["e","2.70/1.50 − 1","0.80"],["n","0.8/1.8","0.444"],["S","0.267 × 2.70/0.80","0.90"],["Air voids n<sub>a</sub>","n(1 − S) = 0.444 × (1 − 0.90)","4.4 %"],["Check γ","(G + Se)γ<sub>w</sub>/(1 + e) = (2.70 + 0.72) × 9.81/1.8","18.64 ✓"]],answer:"w = 26.7 %, γ = 18.64 and γ<sub>d</sub> = 14.72 kN/m³, e = 0.80, n = 44 %, S = 90 %.",meaning:"Nearly half the clay's volume is voids, 90 % full of water: a soil that will squeeze for years under a building (3.7).",mistakes:"Dividing the water mass by the wet mass."},
{t:"The limits of the pond clay",level:"basic",given:"w<sub>L</sub> = 52 %, w<sub>P</sub> = 24 %, natural w = 40 %, clay fraction 35 %.",req:"PI, LI, CI, activity.",assume:"—",eq:"PI = w<sub>L</sub> − w<sub>P</sub><br>LI = (w − w<sub>P</sub>)/PI",rows:[["PI","52 − 24","28 %"],["LI","(40 − 24)/28","0.57"],["CI","(52 − 40)/28","0.43"],["Activity","28/35","0.80 (normal)"],["Skempton C<sub>c</sub> (if NC)","0.009(52 − 10)","0.38"]],answer:"PI 28 %, LI 0.57 (soft, plastic), CI 0.43, activity 0.80.",meaning:"A liquidity index above 0.5 means the clay is soft in the ground; the compression index estimates how much it will settle.",mistakes:"Swapping LI and CI."},
{t:"A dense or loose sand? (PW practice sheet)",level:"pre",given:"In-situ e = 0.5; e<sub>max</sub> = 0.8; e<sub>min</sub> = 0.4.",req:"Relative density and relative compaction.",assume:"Same G throughout.",eq:"D<sub>r</sub> = (e<sub>max</sub> − e)/(e<sub>max</sub> − e<sub>min</sub>)<br>RC = (1 + e<sub>min</sub>)/(1 + e)",rows:[["D<sub>r</sub>","(0.8 − 0.5)/(0.8 − 0.4) = 0.3/0.4","75 %"],["RC","(1 + 0.4)/(1 + 0.5) = 1.4/1.5","93.33 %"]],answer:"D<sub>r</sub> = 75 % (dense); relative compaction 93.33 % (PW key).",meaning:"Relative compaction is always numerically larger than relative density: they are different scales.",mistakes:"Treating them as the same quantity."},
{t:"How much soil to haul",level:"pre",given:"An embankment needs 100 m³ compacted to 18 kN/m³; the borrow pit soil is at 15 kN/m³, same water content.",req:"Volume to excavate; truck trips of 8 m³.",assume:"Solids conserved.",eq:"V<sub>borrow</sub>γ<sub>d,borrow</sub> = V<sub>fill</sub>γ<sub>d,fill</sub>",rows:[["Borrow volume","100 × 18/15","120 m³"],["Trips","120/8","15"]],answer:"120 m³ in 15 trips.",meaning:"Compaction packs the same grains into less space: every embankment needs more borrow than its own volume.",mistakes:"Using 100 m³."}],
apply:`<div class="apply">
<p><span class="tag rec">Good practice</span>Every building site gets soil tests before design; IS 1892:2021 requires at least one borehole or trial pit even for a lightly loaded single or double-storey building (quoted in 3.9).</p>
<p><span class="tag acad">Academic simplification</span>Phase relations treat the soil as uniform; natural deposits vary with depth and location, which is why several samples are taken.</p></div>`,
code:[],codeNote:`The test procedures are in the IS 2720 series (not on disk); values here follow the PW notes.`,
stops:`Clay has no memory or will; "holding water like a memory" is about its very low permeability and its large void ratio, which are measurable. What is exact is that the water must leave before the clay can compress.`,
practice:[
{level:"basic",q:"For a fully saturated soil with w = 100 %, the void ratio is:",o:["Less than G","Equal to G","Greater than G","Independent of G"],a:1,w:"e = wG/S = G."},
{level:"basic",q:"A dry soil has equal volumes of solids and voids. Its void ratio and porosity are:",o:["1.0 and 50 %","0.5 and 50 %","1.0 and 100 %","0.5 and 33 %"],a:0,w:"e = 1, n = 1/2."},
{level:"pre",q:"A clay has a dry void ratio of 0.54 and G = 2.7. Its shrinkage limit is:",o:["9.5 %","17.0 %","20.0 %","10 %"],a:2,w:"w<sub>S</sub> = e/G = 0.54/2.7.",src:"PW DPP, Soil–Water Relationship (OCR; the options are partly illegible)"},
{level:"pre",q:"The liquidity index of a soil at its plastic limit is:",o:["0","0.5","1","−1"],a:0,w:"LI = (w − w<sub>P</sub>)/PI = 0."},
{level:"pre",q:"Activity of a clay is the ratio of:",o:["LL to PI","PI to clay fraction","PI to LL","Clay fraction to PI"],a:1,w:"Skempton's activity."},
{level:"main",ar:true,q:"Assertion (A): Oven drying at 105–110 °C gives the water content of inorganic soils. Reason (R): At that temperature free, adsorbed and structural water are all removed.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:2,w:"Structural (crystal) water is not removed at 110 °C; that is why the test is valid.",src:"PW DPP, Soil–Water Relationship (assertion–reason)"}],
remember:["Se = wG; e = n/(1 − n); γ = (G + Se) γ_w/(1 + e); γ_d = γ/(1 + w).","γ′ = (G − 1) γ_w/(1 + e).","PI = w_L − w_P; LI = (w − w_P)/PI; CI = (w_L − w)/PI; activity = PI/clay %.","D_r = (e_max − e)/(e_max − e_min); relative compaction = γ_d/γ_dmax.","Shrinkage limit (dry pat) w_s = e_dry/G."],
formulas:[["Saturation relation","Se = wG"],["Bulk unit weight","γ = (G + Se) γ_w/(1 + e)"],["Dry unit weight","γ_d = G γ_w/(1 + e) = γ/(1 + w)"],["Relative density","D_r = (e_max − e)/(e_max − e_min)"],["Plasticity index","PI = w_L − w_P"]],
sources:["PW; Geotechnical Engineering; Origin of Soil; Soil–Water Relationship and Index Properties (class notes); DPP 01 (OCR) and Compaction DPP Q16","Numbers in qa/act3_checks.py"]
});

NAGAR.q(3,{
t:"Why did the embankment built from the 'good' soil crack?",short:"Classification, structure, clay minerals",
sub:"IS soil classification and the plasticity chart; grain-size classification; HRB for roads; soil structure; kaolinite, illite, montmorillonite; the double layer",
builds:`<a href="#act3-q1">3.1 Index properties</a>`,leads:`3.10 Expansive soils, 13.3 Subgrade`,
walk:{place:"The ring road embankment",sk:"cut",why:["bad materials","poor engineering"],sees:"The ring road's embankment has long cracks along its shoulders. It was built from the black soil nearest at hand, chosen because it was free, not because it was suitable. It swells in the monsoon and shrinks in May."},
talk:[
["n","The ring road. Cracks run along the embankment like seams; in places the shoulder has dropped away."],
["d","The contractor's note says 'good soil, locally available'. Good for what?"],
["v","For saving money. Every soil has a name, and the name tells you how it behaves. This one would have been named a high-plasticity clay, and its minerals swell when they drink."],
["d","So a name could have saved the road?"],
["v","A name based on two tests: how big the grains are, and how plastic the fines are. Learn to name a soil, and you know half its character before you build on it."]],
feeling:`<p>Coarse soils (gravels and sands) are known by their grain sizes: how big and how varied. Fine soils (silts and clays) are known by their plasticity: how much water they can hold and still be mouldable. The plasticity chart sorts them by liquid limit and plasticity index, with the A-line dividing clays (above) from silts (below).</p>
<p>Behind the behaviour are the clay minerals: kaolinite (stable, low swell), illite (medium) and montmorillonite (very active: it drinks water between its sheets and swells, the reason black cotton soil heaves and cracks).</p>`,
voice:{who:"The black soil speaks",text:`<p>I was born from basalt, and my minerals are thirsty. Give me the monsoon and I swell; take it away and I crack open in long seams. I told everyone what I was, if they had tested me. They used me because I was close and free.</p>`},
theory:`<h4>IS classification (as taught in PW; IS 1498 is not on disk)</h4>
<ul class="plain"><li><b>Coarse-grained</b>: more than half retained on the 75 µm sieve. Gravel (G) if more than half of the coarse fraction is above 4.75 mm, else sand (S). Second letter: W (well graded), P (poorly graded), M (silty fines), C (clayey fines).</li>
<li>Well graded: C<sub>u</sub> = D<sub>60</sub>/D<sub>10</sub> &gt; 4 (gravel) or &gt; 6 (sand), and C<sub>c</sub> = D<sub>30</sub>²/(D<sub>10</sub>D<sub>60</sub>) between 1 and 3.</li>
<li><b>Fine-grained</b>: more than half passing 75 µm. M (silt), C (clay), O (organic); L, I, H for liquid limit &lt; 35, 35–50, &gt; 50 %.</li>
<li><b>Plasticity chart</b>: A-line PI = 0.73(w<sub>L</sub> − 20); clays plot above it, silts and organic soils below. U-line (upper limit of natural soils): PI = 0.9(w<sub>L</sub> − 8).</li></ul>
<h4>Other systems</h4>
<p>Textural (triangle of sand, silt, clay percentages) for agriculture; HRB/AASHTO (A-1 to A-7 with group index) for road subgrades (Act 13).</p>
<h4>Structure and clay minerals</h4>
<ul class="plain"><li>Structures: single-grained (sands), honeycomb (silts), flocculated (edge-to-face, salt water deposits: open, strong, sensitive) and dispersed (face-to-face, remoulded or compacted wet).</li>
<li>Kaolinite: 1:1 sheets held by hydrogen bonds; low specific surface, activity &lt; 0.75. Illite: 2:1 with potassium bonding; activity 0.75–1.25. Montmorillonite: 2:1 sheets held by weak van der Waals bonds, water enters between them; activity &gt; 1.25 (up to 7), very high swell.</li>
<li>The diffuse double layer of cations and water around clay particles gives plasticity and governs swelling.</li></ul>
<p class="trap"><b>Exam traps.</b> Organic soils plot below the A-line with silts. "CI" in IS classification is intermediate-plasticity clay, not consistency index. A well-graded sand needs both C<sub>u</sub> and C<sub>c</sub> conditions.</p>`,
deriv:[],
solved:[
{t:"Naming the road soil",level:"basic",given:"Fine fraction 55 % passing 75 µm; w<sub>L</sub> = 45 %, w<sub>P</sub> = 22 %.",req:"IS group.",assume:"Inorganic.",eq:"A-line PI = 0.73(w<sub>L</sub> − 20)",rows:[["Fine-grained?","55 % > 50 %","yes"],["PI","45 − 22","23"],["A-line at w<sub>L</sub> 45","0.73 × 25","18.25"],["Position","23 > 18.25","above: clay"],["Plasticity","35 < 45 < 50","intermediate"]],answer:"CI: clay of intermediate plasticity.",meaning:"Not a suitable embankment fill without treatment where moisture varies.",mistakes:"Calling it a silt because w<sub>L</sub> < 50."},
{t:"Is the river sand well graded?",level:"basic",given:"D<sub>10</sub> = 0.12 mm, D<sub>30</sub> = 0.4 mm, D<sub>60</sub> = 1.2 mm; fines below 5 %.",req:"C<sub>u</sub>, C<sub>c</sub>, group.",assume:"Sand (coarse fraction mostly below 4.75 mm).",eq:"C<sub>u</sub> = D<sub>60</sub>/D<sub>10</sub><br>C<sub>c</sub> = D<sub>30</sub>²/(D<sub>10</sub>D<sub>60</sub>)",rows:[["C<sub>u</sub>","1.2/0.12","10 (> 6)"],["C<sub>c</sub>","0.16/0.144","1.11 (1 to 3)"]],answer:"SW: well-graded sand.",meaning:"A good mix of sizes packs densely: excellent fill and filter material.",mistakes:"Checking only C<sub>u</sub>."}],
apply:`<div class="apply">
<p><span class="tag rec">Good practice</span>Embankment and subgrade soils are classified and tested before use; expansive clays are rejected or stabilised (3.10, Act 13).</p>
<p><span class="tag acad">Academic simplification</span>Classification groups soils by index tests only; it guides, but does not replace, strength and compressibility tests.</p></div>`,
code:[],codeNote:`IS 1498 (classification) is not on disk; the boundaries here follow the PW notes and are labelled as such.`,
stops:`Soil does not tell anyone anything; tests do. The point stands: the classification of this soil was knowable for the price of two simple tests.`,
practice:[
{level:"basic",q:"The clay mineral with the greatest swelling potential is:",o:["Kaolinite","Illite","Montmorillonite","Halloysite"],a:2,w:"Weak bonds between its sheets let water in."},
{level:"basic",q:"In the plasticity chart, inorganic clays plot:",o:["Below the A-line","Above the A-line","On the U-line","Anywhere"],a:1,w:"A-line: PI = 0.73(w<sub>L</sub> − 20)."},
{level:"pre",q:"A soil with D<sub>60</sub> = 1.2 mm, D<sub>30</sub> = 0.4 mm, D<sub>10</sub> = 0.12 mm (sand) is:",o:["Poorly graded","Well graded","Uniformly graded","Gap graded"],a:1,w:"C<sub>u</sub> = 10, C<sub>c</sub> = 1.11."},
{level:"pre",q:"A flocculated structure is typical of clays deposited in:",o:["Fresh water","Salt water","Wind","Glaciers"],a:1,w:"Salt suppresses the double layer and particles join edge-to-face."},
{level:"main",ar:true,q:"Assertion (A): Black cotton soils heave on wetting. Reason (R): They are rich in montmorillonite.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"Montmorillonite's interlayer water causes the swell."}],
remember:["Coarse: > 50 % retained on 75 µm; fine: > 50 % passing.","Well graded: C_u > 4 (G) or > 6 (S) and 1 < C_c < 3.","A-line PI = 0.73(w_L − 20); L < 35, I 35–50, H > 50.","Kaolinite (stable) < illite < montmorillonite (swelling)."],
formulas:[["Uniformity coefficient","C_u = D_60/D_10"],["Curvature coefficient","C_c = D_30²/(D_10 D_60)"],["A-line","PI = 0.73(w_L − 20)"]],
sources:["PW; Geotechnical Engineering; Classification of Soil; Soil Structure and Clay Minerals (class notes; DPPs)","Numbers in qa/act3_checks.py"]
});

NAGAR.q(3,{
t:"Why did the road sink just behind the culvert?",short:"Compaction",
sub:"Compaction vs consolidation; standard and modified Proctor; OMC and MDD; zero-air-voids line; effect of energy and soil type; field compaction and control",
builds:`<a href="#act3-q1">3.1 Phase relations</a>`,leads:`7.4 Earth dams, 13.4 Pavement subgrade, 14.4 Equipment`,
walk:{place:"The culvert approach",sk:"dip",why:["corruption","poor engineering"],sees:"Behind the walls of a small culvert the road has sunk into a dip. The backfill was dumped from the truck and never compacted, though compaction was paid for."},
talk:[
["n","Deivyanshuu kneels at the dip behind the culvert; the asphalt has sagged into a shallow bowl."],
["d","The culvert is fine. The road beside it sank."],
["v","The soil beside it was tipped in loose, full of air. Every lorry since has pressed it down a little. Compaction would have done that work before the road was laid."],
["d","Then why not just add water and press harder?"],
["v","Too little water and the grains won't slide into place; too much and the water itself holds them apart. There is one water content where a given effort packs the soil best. Let's find it."]],
feeling:`<p>Compaction squeezes the air out of a soil quickly, by rolling, ramming or vibrating. (Consolidation, in 3.7, squeezes the water out slowly, under a sustained load.) A little water lubricates the grains so they pack closer; past the optimum, water starts taking up space the grains could have used. The best packing for a given effort is at the optimum moisture content.</p>`,
voice:{who:"The backfill speaks",text:`<p>They tipped me in and drove away. Nobody pressed me down, and I was full of air. I settled when I was asked to carry, a little under every wheel, until the road above me sank into a bowl.</p>`},
theory:`<h4>Laboratory compaction</h4>
<ul class="plain"><li><b>Standard (light) Proctor</b>: 1000 cm³ mould, 3 layers, 25 blows of a 2.6 kg rammer falling 310 mm (values as taught in PW; the IS 2720 Part 7 text is not on disk).</li>
<li><b>Modified (heavy) Proctor</b>: 5 layers, 4.9 kg rammer, 450 mm drop: about 4.5 times the energy.</li>
<li>Plot γ<sub>d</sub> against w: the peak gives MDD and OMC. More energy: higher MDD, lower OMC.</li></ul>
<div class="eq">Zero-air-voids line γ<sub>d</sub> = Gγ<sub>w</sub>/(1 + wG)<br>any air voids n<sub>a</sub>: γ<sub>d</sub> = (1 − n<sub>a</sub>)Gγ<sub>w</sub>/(1 + wG)</div>
<p>The compaction curve always lies below the ZAV line; it never reaches full saturation.</p>
<h4>Soil type and structure</h4>
<p>Well-graded coarse soils reach the highest MDD at the lowest OMC; heavy clays the lowest MDD at high OMC. Clays compacted dry of optimum have a flocculated structure (higher strength, more swell, more permeable); wet of optimum, a dispersed structure (less swell, more shrinkage, less permeable: used for clay cores).</p>
<h4>Field compaction and control</h4>
<p>Smooth-wheel rollers (granular base, asphalt), sheepsfoot rollers (clays), pneumatic-tyred rollers (mixed soils), vibratory rollers and plates (cohesionless soils). Control: field density by core cutter (cohesive) or sand replacement (granular), compared with the specified relative compaction (often 95 % of MDD).</p>
<p class="trap"><b>Exam traps.</b> Compaction removes air, consolidation removes water. OMC is not full saturation. Adding lime to clay generally lowers MDD and raises OMC but increases strength.</p>`,
deriv:[{t:"Zero-air-voids line",open:true,steps:["At S = 1, e = wG.","γ<sub>d</sub> = Gγ<sub>w</sub>/(1 + e)."],res:"γ_d,ZAV = G γ_w/(1 + wG)"}],
solved:[
{t:"Theoretical maximum density (PW practice sheet)",level:"basic",given:"Standard Proctor: a 23 g sample from the mould dries to 20 g; G = 2.7.",req:"Theoretical maximum dry unit weight at that water content.",assume:"ZAV line (S = 1).",eq:"γ<sub>d</sub> = Gγ<sub>w</sub>/(1 + wG)",rows:[["w","(23 − 20)/20 = 3/20","15 %"],["γ<sub>d,ZAV</sub>","2.7 × 9.81/(1 + 0.15 × 2.7)","18.85 kN/m³"]],answer:"18.85 kN/m³ (PW key D).",meaning:"No compactive effort can exceed this at 15 %: it would need negative air.",mistakes:"Using the bulk density of the mould."},
{t:"Air voids in a compacted sample (PW practice sheet)",level:"pre",given:"Wet soil 1.855 kg in a 0.945 L mould; w = 16 %; G = 2.68.",req:"Percentage air voids.",assume:"—",eq:"n<sub>a</sub> = 1 − γ<sub>d</sub>(1/G + w)/γ<sub>w</sub>",rows:[["ρ","1.855/0.945","1.963 g/cm³"],["ρ<sub>d</sub>","1.963/1.16","1.692 g/cm³"],["n<sub>a</sub>","1 − 1.692 × (1/2.68 + 0.16) = 1 − 1.692 × 0.5331","9.77 %"]],answer:"9.77 % (PW key).",meaning:"Nearly a tenth of the volume is still air: room for more compaction.",mistakes:"Forgetting to divide by 1 + w."},
{t:"The culvert backfill test",level:"main",given:"Proctor results: w = 10, 12, 14, 16, 18 %; γ<sub>d</sub> = 17.0, 17.8, 18.1, 17.8, 17.2 kN/m³; G = 2.7. Specification: 95 % relative compaction.",req:"OMC, MDD, air voids at the peak, field target.",assume:"Peak read from the data.",eq:"zero air voids: γ<sub>d</sub> = G γ<sub>w</sub>/(1 + w G)<br>air voids: n<sub>a</sub> = 1 − γ<sub>d</sub> (1 + w G)/(G γ<sub>w</sub>)<br>on site: at least 0.95 × the largest γ<sub>d</sub>",rows:[["OMC, MDD","peak of the curve","14 %, 18.1 kN/m³"],["ZAV at 14 %","2.7 × 9.81/1.378","19.22 kN/m³"],["Air voids at peak","1 − 18.1(0.3704 + 0.14)/9.81","5.8 %"],["Field target","0.95 × 18.1","17.2 kN/m³"]],answer:"OMC 14 %, MDD 18.1 kN/m³; compact in layers to at least 17.2 kN/m³ near 14 % water.",meaning:"Thin layers, the right water and a field density test on each layer: that is what was paid for and skipped.",mistakes:"Testing only the top layer."}],
apply:`<div class="apply">
<p><span class="tag rec">Good practice</span>Backfill behind culverts, retaining walls and bridge abutments is placed in thin layers (typically 150–200 mm), at near-optimum moisture, compacted with plate compactors where rollers cannot reach, and density-tested layer by layer.</p>
<p><span class="tag acad">Academic simplification</span>Laboratory compaction energy is only an index of field rolling; field trials set the number of passes.</p></div>`,
code:[],codeNote:`IS 2720 (Part 7, Part 8) test details and MoRTH compaction specifications are not on disk; figures here follow the PW notes.`,
stops:`Backfill has no will to settle; it settles because loose grains rearrange under repeated wheel loads. That is exactly why compaction is done first, under control, instead of by traffic over years.`,
practice:[
{level:"basic",q:"Which statement about compaction is incorrect?",o:["It is time-dependent","The soil is always partially saturated","Specific techniques are used","Densification is by removal of air"],a:0,w:"Consolidation is time-dependent; compaction is quick.",src:"PW DPP, Soil Compaction Q1 (key A)"},
{level:"basic",q:"If the compaction energy is decreased:",o:["MDD increases, OMC increases","MDD decreases, OMC increases","MDD decreases, OMC decreases","MDD increases, OMC decreases"],a:1,w:"Less energy: looser packing at a wetter optimum.",src:"PW DPP, Soil Compaction Q2 (key B)"},
{level:"pre",q:"A light compaction test is done in a 2250 cm³ mould instead of 1000 cm³, with the same layers and rammer. For the same energy per unit volume the blows per layer should be about:",o:["25","37","56","75"],a:2,w:"25 × 2.25 = 56.25. (PW's key gives 57, rounding up; the energy calculation gives 56.)",src:"PW DPP, Soil Compaction Q9 (key 57; see QA note)"},
{level:"pre",q:"Methods suitable for cohesionless soils include: 1 vibration, 2 flooding, 3 sheepsfoot roller, 4 tandem roller, 5 dropping heavy weights.",o:["1, 2 and 3","2, 3 and 4","1, 2 and 5","3, 4 and 5"],a:2,w:"Sheepsfoot rollers suit clays.",src:"PW DPP, Soil Compaction Q12 (key C)"},
{level:"main",ar:true,q:"Assertion (A): The OMC from a Proctor test is the water content at full saturation. Reason (R): Water helps the grains rearrange under a given effort.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:3,w:"At OMC the soil still has air voids.",src:"PW DPP, Soil Compaction Q8 (key D)"}],
remember:["Compaction removes air (quick); consolidation removes water (slow).","ZAV: γ_d = G γ_w/(1 + wG); curve stays below it.","More energy: higher MDD, lower OMC.","Dry of OMC: flocculated, stronger, more swell; wet: dispersed, less permeable.","Sheepsfoot for clays; vibratory for sands; control by core cutter or sand replacement."],
formulas:[["Zero air voids","γ_d = G γ_w/(1 + wG)"],["Air voids line","γ_d = (1 − n_a) G γ_w/(1 + wG)"],["Air voids","n_a = 1 − γ_d(1/G + w)/γ_w"]],
sources:["PW; Geotechnical Engineering; Soil Compaction (class notes); DPP 01 Q1, Q2, Q4, Q8–Q10, Q12, Q16 with typed key","Numbers in qa/act3_checks.py"]
});

NAGAR.q(3,{
t:"How can water make sand boil out of the ground?",short:"Effective stress, capillarity, permeability",
sub:"Total, neutral and effective stress; capillary rise; Darcy's law; constant- and falling-head tests; stratified soils; factors affecting permeability; quick condition and critical gradient",
builds:`<a href="#act3-q1">3.1 Phase relations</a>, 10.2 Hydrostatics`,leads:`<a href="#act3-q5">3.5 Seepage</a>, <a href="#act3-q7">3.7 Consolidation</a>, 11.5 Wells`,
walk:{photo:"a3-sandboil",place:"Behind the river embankment",sk:"sandboil",why:["poor engineering","climate change"],sees:"In the field behind the river embankment: small volcanoes of sand, each with a hole in the middle. On the flood night water forced its way under the embankment and up through the ground here. The river now rises higher and faster than when the embankment was built."},
talk:[
["n","The field behind the embankment. Deivyanshuu crouches by a ring of sand round a small crater."],
["d","Something dug these from below. But it was water, wasn't it?"],
["v","Water flowing upward. Sand stands because its grains press on each other. Water flowing up through it pushes the grains apart. When the push equals their weight, they no longer press on each other at all."],
["d","And then the sand is…?"],
["v","Quicksand: grains floating in water, with no strength. It boils out of the ground, and the embankment above starts losing its foundation. Today: what the grains really feel, and how fast water moves through them."]],
feeling:`<p>The load on a soil is shared between the grains, pressing on each other at their contacts, and the water in the pores. Only the grain-to-grain part, the <em>effective stress</em>, gives the soil its strength and controls how it compresses. Water pressure pushes equally in all directions and does not hold the grains together.</p>
<p>Raise the water pressure without raising the load and the effective stress falls. Let water flow upward hard enough and the effective stress reaches zero: the grains float.</p>`,
voice:{who:"The sand speaks",text:`<p>My strength is only the pressing of my grains on each other. On the flood night the river pushed its water up through me so hard that my grains stopped pressing at all. I forgot how to hold anything. I boiled out of the ground in little volcanoes, and I could not help it.</p>`},
theory:`<h4>Effective stress (Terzaghi)</h4>
<div class="eq">σ′ = σ − u</div>
<p>σ: total vertical stress (weight of everything above); u: pore water pressure (γ<sub>w</sub> × depth below the water table, for static water). Below the water table σ′ = γ′z for a uniform soil. A change in the water level above the ground (a pond, a river) changes σ and u equally: σ′ is unchanged.</p>
<h4>Capillarity</h4>
<p>Water rises above the water table in the fine pores: h<sub>c</sub> = 4T cos α/(γ<sub>w</sub>d) for a tube (empirically h<sub>c</sub> = C/(eD<sub>10</sub>)). In the capillary zone u is negative (water in tension), which increases σ′.</p>
<h4>Permeability</h4>
<div class="eq">Darcy: v = ki, q = kiA (laminar flow)<br>constant head k = QL/(Aht)<br>falling head k = 2.303(aL/At)log₁₀(h₁/h₂)</div>
<ul class="plain"><li>Seepage velocity v<sub>s</sub> = v/n.</li><li>Factors: k ∝ D<sub>10</sub>² (Hazen k = CD<sub>10</sub>²), ∝ e³/(1 + e) (Kozeny–Carman), ∝ γ<sub>w</sub>/μ (fluid); entrapped air and organic matter reduce k.</li>
<li>Typical k (m/s): gravel > 10⁻²; sand 10⁻²–10⁻⁵; silt 10⁻⁵–10⁻⁸; clay &lt; 10⁻⁹.</li>
<li><b>Stratified soils</b>: horizontal k<sub>h</sub> = Σk<sub>i</sub>H<sub>i</sub>/ΣH<sub>i</sub> (always the larger); vertical k<sub>v</sub> = ΣH<sub>i</sub>/Σ(H<sub>i</sub>/k<sub>i</sub>).</li>
<li>Field: pumping-out tests (Act 11).</li></ul>
<h4>Upward flow and the quick condition</h4>
<div class="eq">σ′ = z(γ′ − iγ<sub>w</sub>)<br>critical gradient i<sub>c</sub> = γ′/γ<sub>w</sub> = (G − 1)/(1 + e) ≈ 1</div>
<p class="trap"><b>Exam traps.</b> A pond's water level does not change σ′ below it. k<sub>h</sub> &gt; k<sub>v</sub> always for layered soils. Quicksand is a state of zero effective stress, not a soil type.</p>`,
deriv:[
{t:"Critical hydraulic gradient",open:true,
 steps:["Upward flow through a soil column of height z with head loss h: i = h/z.","At the base: σ = γ<sub>sat</sub>z; u = γ<sub>w</sub>(z + h).","σ′ = γ<sub>sat</sub>z − γ<sub>w</sub>z − γ<sub>w</sub>h = z(γ′ − iγ<sub>w</sub>).","σ′ = 0 when i = γ′/γ<sub>w</sub> = (G − 1)/(1 + e)."],res:"i_c = (G − 1)/(1 + e)"},
{t:"Falling-head test",
 steps:["Standpipe area a, head h(t); sample area A, length L.","−a dh/dt = k(h/L)A.","Integrate from h₁ to h₂ over t: k = (aL/At) ln(h₁/h₂)."],res:"k = 2.303(aL/At)log₁₀(h₁/h₂)"}],
solved:[
{t:"Stresses at 12 m (PW practice sheet)",level:"basic",given:"Water table 4 m below ground; γ<sub>bulk</sub> = 17 kN/m³ above it, γ<sub>sat</sub> = 20 kN/m³ below.",req:"σ, u, σ′ at 12 m depth.",assume:"γ<sub>w</sub> = 9.81 kN/m³; hydrostatic.",eq:"σ′ = σ − u",rows:[["σ","4 × 17 + 8 × 20","228 kPa"],["u","8 × 9.81","78.48 kPa"],["σ′","228 − 78.48","149.52 kPa"]],answer:"228, 78.48 and 149.52 kPa (PW key).",meaning:"A third of the total stress is carried by water.",mistakes:"Using γ<sub>sat</sub> above the water table."},
{t:"The layered embankment foundation",level:"pre",given:"Three layers: 2 m (k = 1 × 10⁻⁴ cm/s), 3 m (1 × 10⁻⁵), 1 m (1 × 10⁻³).",req:"Equivalent k<sub>h</sub> and k<sub>v</sub>.",assume:"Each layer isotropic.",eq:"k<sub>h</sub> = Σk<sub>i</sub>H<sub>i</sub>/ΣH<br>k<sub>v</sub> = ΣH/Σ(H<sub>i</sub>/k<sub>i</sub>)",rows:[["k<sub>h</sub>","(2 × 10⁻⁴ + 3 × 10⁻⁵ + 1 × 10⁻³)/6","2.05 × 10⁻⁴ cm/s"],["k<sub>v</sub>","6/(20 000 + 300 000 + 1000)","1.87 × 10⁻⁵ cm/s"],["Ratio","20.5/1.87","about 11"]],answer:"k<sub>h</sub> = 2.05 × 10⁻⁴, k<sub>v</sub> = 1.87 × 10⁻⁵ cm/s.",meaning:"Water travels sideways eleven times more easily than up through the layers: the most permeable layer dominates horizontally, the least permeable vertically.",mistakes:"Averaging the k values directly for vertical flow."},
{t:"A falling-head test",level:"basic",given:"Standpipe a = 1 cm², sample A = 20 cm², L = 10 cm; head falls from 60 to 30 cm in 300 s.",req:"k.",assume:"Laminar flow.",eq:"k = 2.303(aL/At)log(h₁/h₂)",rows:[["k","2.303 × 1 × 10/(20 × 300) × log 2","1.16 × 10⁻³ cm/s"]],answer:"1.16 × 10⁻³ cm/s (a fine sand).",meaning:"Falling-head tests suit fine soils; constant-head suits coarse ones.",mistakes:"Using natural log with 2.303."},
{t:"Permissible gradient below the dam (PW practice sheet)",level:"pre",given:"Sand: porosity 40 %, G = 2.67; factor of safety 4.",req:"Maximum permissible upward gradient.",assume:"i<sub>c</sub> = (G − 1)/(1 + e).",eq:"e = n/(1 − n)",rows:[["e","0.4/0.6","0.667"],["i<sub>c</sub>","1.67/1.667","1.00"],["Permissible","1.00/4","0.25"]],answer:"0.25 (PW key).",meaning:"Sand boils when the gradient approaches 1; designs keep it to a quarter of that.",mistakes:"Using porosity in place of void ratio."}],
apply:`<div class="apply">
<p><span class="tag rec">Good practice</span>Embankments on permeable foundations are given toe drains, relief wells and inverted filters so that upward gradients at the landward toe stay well below critical (3.5, 7.4, 11.9).</p>
<p><span class="tag acad">Academic simplification</span>Darcy's law holds for laminar flow; very coarse gravels and rockfill can see turbulent flow.</p></div>`,
code:[],codeNote:`IS 2720 (Part 17) for permeability is not on disk.`,
stops:`Sand does not "forget"; its strength is frictional (τ = σ′ tan φ′), so when σ′ goes to zero, so does its strength. That is the exact physics behind the image.`,
practice:[
{level:"basic",q:"Which statements about effective stress are correct? 1. It is the contact stress between grains. 2. It cannot be measured directly. 3. σ′ = σ − u is not strictly valid for partially saturated soils.",o:["2 and 3","1 and 2","1 and 3","1, 2 and 3"],a:0,w:"PW key A: effective stress is an average intergranular stress (force over gross area), not the actual contact stress.",src:"PW DPP, Effective Stress Q1 (key A)"},
{level:"basic",q:"A 2 m rise in a pond's water level changes the pore pressure u and effective stress σ′ in the soil just below its bottom by:",o:["u +20 kPa, σ′ unchanged","u +20, σ′ −20","u −20, σ′ unchanged","neither changes"],a:0,w:"σ and u both rise by 20 kPa.",src:"PW DPP, Effective Stress Q4 (key A)"},
{level:"pre",q:"River depths of 10, 15 and 8 m in three months; γ = 20 and γ<sub>w</sub> = 10 kN/m³. The effective stress 10 m below the riverbed is:",o:["300, 350, 320","100, 100, 100","200, 250, 180","300, 350, 280"],a:1,w:"10 × (20 − 10) = 100 kPa whatever the depth of water.",src:"PW DPP, Effective Stress Q5 (key B)"},
{level:"pre",q:"Viscosity and unit weight of the percolating fluid fall to 70 % and 90 %. The permeability changes by:",o:["20.0 %","28.6 %","63.0 %","77.8 %"],a:1,w:"k ∝ γ/μ: 0.9/0.7 = 1.286.",src:"PW DPP, Permeability Q14 (key B)"},
{level:"pre",q:"Two constant-head permeameters: A (diameter D, length 2L) and B (2D, L), same head. Q<sub>A</sub>/Q<sub>B</sub> is:",o:["4","1","0.25","0.125"],a:3,w:"Q ∝ A/L: (1/2)/(4/1).",src:"PW DPP, Permeability Q16 (key D)"},
{level:"pre",q:"Darcy's law is valid for:",o:["Transitional flow","Turbulent flow","Laminar and turbulent","Laminar flow"],a:3,w:"v ∝ i holds only while flow is laminar.",src:"PW DPP, Permeability Q13 (key D)"},
{level:"main",ar:true,q:"Assertion (A): The horizontal permeability of a layered deposit always exceeds its vertical permeability. Reason (R): Horizontal flow is governed by the most permeable layer and vertical flow by the least permeable.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"Arithmetic versus harmonic means."}],
remember:["σ′ = σ − u; below WT σ′ = γ′z; surface water changes σ and u equally.","Capillary zone: u negative, σ′ increases.","Darcy v = ki; constant head k = QL/A h t; falling head k = 2.303(aL/At) log(h_1/h_2).","k_h = ΣkH/ΣH > k_v = ΣH/Σ(H/k).","i_c = (G − 1)/(1 + e) ≈ 1; upward flow σ′ = z(γ′ − i γ_w)."],
formulas:[["Effective stress","σ′ = σ − u"],["Constant head","k = QL/(A h t)"],["Falling head","k = 2.303(aL/At)log(h_1/h_2)"],["Critical gradient","i_c = (G − 1)/(1 + e)"],["Layered k","k_h = ΣkH/ΣH; k_v = ΣH/Σ(H/k)"]],
sources:["PW; Geotechnical Engineering; Effective Stress, Capillarity and Permeability 01–04 (class notes); DPP 01 Q1, Q3–Q5, Q13, Q14, Q16 with typed key; Seepage DPP Q14","Numbers in qa/act3_checks.py"]
});
