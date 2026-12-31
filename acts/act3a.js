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
theory:`<p>This part is for looking things up. The lesson above shows where each formula comes from ([[phases]]).</p>
<h4>Grains, water and air</h4>
<div class="tbl"><table><thead><tr><th>Name</th><th>What it is</th><th>Formula to remember</th></tr></thead><tbody>
<tr><td>Void ratio e</td><td class="f">V<sub>v</sub>/V<sub>s</sub></td><td class="f">e = n/(1 − n)</td></tr>
<tr><td>Porosity n</td><td class="f">V<sub>v</sub>/V</td><td class="f">n = e/(1 + e)</td></tr>
<tr><td>Water content w</td><td class="f">W<sub>w</sub>/W<sub>s</sub></td><td class="f">Se = wG</td></tr>
<tr><td>Degree of saturation S</td><td class="f">V<sub>w</sub>/V<sub>v</sub></td><td class="f">air content a<sub>c</sub> = 1 − S; air voids n<sub>a</sub> = n a<sub>c</sub></td></tr>
<tr><td>Bulk unit weight γ</td><td class="f">W/V</td><td class="f">γ = (G + Se)γ<sub>w</sub>/(1 + e)</td></tr>
<tr><td>Dry unit weight γ<sub>d</sub></td><td class="f">W<sub>s</sub>/V</td><td class="f">γ<sub>d</sub> = Gγ<sub>w</sub>/(1 + e) = γ/(1 + w)</td></tr>
<tr><td>Full of water, under water</td><td class="f">γ<sub>sat</sub>, γ′ = γ<sub>sat</sub> − γ<sub>w</sub></td><td class="f">γ′ = (G − 1)γ<sub>w</sub>/(1 + e)</td></tr></tbody></table></div>
<p>V<sub>v</sub>, V<sub>s</sub> and V<sub>w</sub> are the volumes of the spaces, the grains and the water, W<sub>w</sub> and W<sub>s</sub> the weights of water and grains. V and W are for the whole soil.</p>
<h4>What is measured</h4>
<ul class="plain"><li>Specific gravity G: how many times the grains are as heavy as water. 2.6 to 2.8 for most soils, measured in a pycnometer.</li>
<li>Water content w: dry the soil at 105 to 110 °C.</li>
<li>Size of the grains: sieves for the large ones, sinking in water for the small ones, v = (γ<sub>s</sub> − γ<sub>w</sub>)D²/(18μ), Stokes' law.</li>
<li>Liquid limit w<sub>L</sub>: 25 blows in Casagrande's cup or 20 mm of the cone. Plastic limit w<sub>P</sub>: a thread of 3 mm crumbles. Shrinkage limit w<sub>S</sub>: below it the soil doesn't shrink any more.</li></ul>
<h4>What you calculate from it</h4>
<ul class="plain"><li>Plasticity index PI = w<sub>L</sub> − w<sub>P</sub>, liquidity index LI = (w − w<sub>P</sub>)/PI, consistency index CI = (w<sub>L</sub> − w)/PI.</li>
<li>Activity A = PI/(% of grains below 2 µm). Toughness index = PI/flow index. The flow index is the slope of the line in [[flow31]].</li>
<li>Sensitivity = strength as it lies in the ground/strength after kneading. If a part of it comes back with time, that's thixotropy.</li>
<li>For sand the relative density D<sub>r</sub> = (e<sub>max</sub> − e)/(e<sub>max</sub> − e<sub>min</sub>). The relative compaction is something else: γ<sub>d</sub>/γ<sub>d,max</sub>.</li></ul>
<h4>Where soils come from</h4>
<p>Residual soils stay on their rock, for example laterite and the black cotton soil on basalt. Others were carried: by rivers (the plains of the Ganges), into lakes or the sea, by the wind or by ice.</p>
<p class="trap"><b>Where people slip in the exam.</b> w is divided by the dry weight, not by the whole one. If the soil is full of water and w = 100 %, then e = G. And for a dry cake at the shrinkage limit w<sub>S</sub> = e/G.</p>`,
deriv:[
{t:"Se = wG",open:true,
 steps:["Take V<sub>s</sub> = 1: V<sub>v</sub> = e, V<sub>w</sub> = Se.","W<sub>w</sub> = Seγ<sub>w</sub>, W<sub>s</sub> = Gγ<sub>w</sub>.","w = W<sub>w</sub>/W<sub>s</sub> = Se/G."],res:"Se = wG"},
{t:"γ = (G + Se) γ_w/(1 + e)",
 steps:["Total volume 1 + e (with V<sub>s</sub> = 1).","Total weight Gγ<sub>w</sub> + Seγ<sub>w</sub> (air weighs nothing).","Divide."],res:"γ = (G + Se)γw/(1 + e)<br>γd at S = 0, γsat at S = 1"}],
sim:{name:"phase",title:"fill the three phases",cap:"Set the specific gravity, void ratio and water content; the phase diagram and every unit weight update. If the water content would need more space than the voids have, the tool says so."},
solved:[
{t:"The jar of pond clay",level:"basic",given:"100 cm³ of clay weigh 190 g wet and 150 g dry. G = 2.70.",req:"w, both unit weights, e, n, S and the air voids.",assume:"The jar was quite full.",eq:"w = W<sub>w</sub>/W<sub>s</sub><br>e = V<sub>v</sub>/V<sub>s</sub><br>Se = wG",
rows:[["<b>Water content</b>","(190 g − 150 g)/(150 g)","26.7 %"],["<b>Unit weight,</b> wet and dry","(190 g)/(100 cm³) = 1.90 t/m³; 1.90 × 9.81 = 18.6 kN/m³; (150 g)/(100 cm³) = 1.50 t/m³; 1.50 × 9.81 = 14.7 kN/m³","18.6 and 14.7 kN/m³"],["<b>Volume of the grains</b> ([[phases]])","150/2.70","55.6 cm³"],["<b>Void ratio</b>","(100 − 55.6)/55.6","e = 0.80"],["<b>Porosity</b>","0.80/1.80","n = 0.444"],["<b>Degree of saturation</b>","0.267 × 2.70/0.80","S = 0.90"],["<b>Air voids</b>","0.444 × (1 − 0.90)","4.4 %"],["<b>Check</b> the unit weight","(2.70 + 0.90 × 0.80) × 9.81/1.80","18.6 kN/m³ ✓"]],
answer:"w = 26.7 %, 18.6 and 14.7 kN/m³, e = 0.80, n = 44 %, S = 90 %.",meaning:"Nearly half of this clay is space, and most of the space is water. Such a soil gets squeezed for years when you build on it.",mistakes:"People divide the water by 190 g and get 21 %. The dry weight stands below the line."},
{t:"The limits of the pond clay",level:"basic",given:"w<sub>L</sub> = 52 %, w<sub>P</sub> = 24 %. Today it has 40 % water. 35 % of its grains are smaller than 2 µm.",req:"PI, LI, CI and the activity.",assume:"The sample is like the ground.",eq:"PI = w<sub>L</sub> − w<sub>P</sub><br>LI = (w − w<sub>P</sub>)/PI",
rows:[["<b>Plasticity index</b>","52 % − 24 %","28 %"],["<b>Liquidity index:</b> how far on the way from crumbling to flowing? ([[limits]])","(40 − 24)/28","0.57"],["<b>Consistency index,</b> the rest of the way","(52 − 40)/28","0.43: soft"],["<b>Activity</b>","28/35","0.80: normal"]],
answer:"PI = 28, LI = 0.57, CI = 0.43, activity 0.80.",meaning:"A clay that's more than halfway to flowing is no ground for a school.",mistakes:"People change LI and CI. LI and CI together always make 1. A high LI means wet and soft."},
{t:"Dense or loose sand?",level:"pre",given:"On site e = 0.5. In the laboratory the loosest was 0.8 and the densest 0.4.",req:"Relative density and relative compaction.",assume:"The grains are the same.",eq:"D<sub>r</sub> = (e<sub>max</sub> − e)/(e<sub>max</sub> − e<sub>min</sub>)<br>RC = (1 + e<sub>min</sub>)/(1 + e)",
rows:[["<b>Relative density</b>","(0.8 − 0.5)/(0.8 − 0.4)","75 %"],["<b>Relative compaction:</b> dry weights are like 1/(1 + e)","(1 + 0.4)/(1 + 0.5)","93.3 %"]],
answer:"75 % and 93.3 %.",meaning:"Both describe the same sand. So 93 % sounds better than it is.",mistakes:"People mix up the two names. Even the loosest sand has a relative compaction of 78 % here."},
{t:"How much soil must be dug?",level:"pre",given:"A bank of 100 m³ with a dry unit weight of 18 kN/m³. In the pit it's 15 kN/m³. A lorry takes 8 m³.",req:"The volume to dig, and the number of lorries.",assume:"No grain gets lost.",eq:"γ<sub>d</sub> × V in the pit = γ<sub>d</sub> × V in the bank",
rows:[["<b>Volume in the pit</b>","(100 m³ × 18 kN/m³)/(15 kN/m³)","120 m³"],["<b>Lorries</b>","(120 m³)/(8 m³)","15 lorries"]],
answer:"120 m³, 15 lorries.",meaning:"Rolling packs the same grains into less space. So you always need more from the pit than the bank is large. On the lorry the soil is looser still.",mistakes:"People order 100 m³, and a sixth of the bank is missing."}],
apply:`<div class="apply">
<p><span class="tag rec">Good practice</span>Test the soil before you design anything. IS 1892 asks for at least one borehole or pit, even for a small house with one or two floors (chapter 3.9).</p>
<p><span class="tag acad">Academic simplification</span>The formulas are for soil that's the same everywhere. Real ground changes every few metres. So take several samples.</p></div>`,
code:[],codeNote:`The test procedures are in the IS 2720 series (not on disk); values here follow the PW notes.`,
stops:`Clay has no memory or will; "holding water like a memory" is about its very low permeability and its large void ratio, which are measurable. What is exact is that the water must leave before the clay can compress.`,
practice:[
{level:"basic",q:"For a fully saturated soil with w = 100 %, the void ratio is:",o:["Less than G","Equal to G","Greater than G","Independent of G"],a:1,w:"e = wG/S = G."},
{level:"basic",q:"A dry soil has equal volumes of solids and voids. Its void ratio and porosity are:",o:["1.0 and 50 %","0.5 and 50 %","1.0 and 100 %","0.5 and 33 %"],a:0,w:"e = 1, n = 1/2."},
{level:"pre",q:"A clay has a dry void ratio of 0.54 and G = 2.7. Its shrinkage limit is:",o:["9.5 %","17.0 %","20.0 %","10 %"],a:2,w:"w<sub>S</sub> = e/G = 0.54/2.7 = 0.20 = 20 %.",src:"PW DPP, Soil–Water Relationship (OCR; the options are partly illegible)"},
{level:"pre",q:"The liquidity index of a soil at its plastic limit is:",o:["0","0.5","1","−1"],a:0,w:"LI = (w − w<sub>P</sub>)/PI = 0."},
{level:"pre",q:"Activity of a clay is the ratio of:",o:["LL to PI","PI to clay fraction","PI to LL","Clay fraction to PI"],a:1,w:"Skempton's activity."},
{level:"main",ar:true,q:"Assertion (A): Oven drying at 105–110 °C gives the water content of inorganic soils. Reason (R): At that temperature free, adsorbed and structural water are all removed.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:2,w:"Structural (crystal) water is not removed at 110 °C; that is why the test is valid.",src:"PW DPP, Soil–Water Relationship (assertion–reason)"}],
remember:["S e = w G, e = n/(1 − n), γ = (G + S e) γ_w/(1 + e), γ_d = γ/(1 + w).", "Under water: γ′ = (G − 1) γ_w/(1 + e).", "PI = w_L − w_P, LI = (w − w_P)/PI, CI = 1 − LI. Activity = PI/clay %.", "Sand: D_r = (e_max − e)/(e_max − e_min). Relative compaction is γ_d/γ_dmax.", "Shrinkage limit of a dry cake: w_s = e/G."],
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
theory:`<p>This part is for looking things up. The lesson above explains the tests and the names.</p>
<h4>Names of soils (IS 1498)</h4>
<ul class="plain"><li><b>Coarse soil:</b> more than half stays on the sieve of 75 µm. It's gravel (G) if more than half of this part is larger than 4.75 mm, otherwise sand (S).</li>
<li>Second letter with less than 5 % of fines: W if it's well graded, P if not. With more than 12 % of fines: M if they're silty, C if they're clayey. In between it gets both.</li>
<li>Well graded means that C<sub>u</sub> = D<sub>60</sub>/D<sub>10</sub> is more than 4 for gravel or 6 for sand, and C<sub>c</sub> = D<sub>30</sub>²/(D<sub>10</sub>D<sub>60</sub>) lies between 1 and 3 ([[grading]]).</li>
<li><b>Fine soil:</b> more than half passes 75 µm. M silt, C clay, O with plant matter. The second letter is L for a liquid limit below 35, I from 35 to 50 and H above 50 %.</li>
<li>Clay lies above the A-line PI = 0.73(w<sub>L</sub> − 20), silt and soils with plant matter below it ([[achart]]). No real soil lies above the U-line PI = 0.9(w<sub>L</sub> − 8).</li></ul>
<h4>Other names</h4>
<p>Farmers sort soil by its shares of sand, silt and clay. Road engineers use the groups A-1 to A-8 with the group index (Act 13).</p>
<h4>Clay minerals</h4>
<ul class="plain"><li>Kaolinite: the sheets hold together firmly. It hardly swells, activity below 0.75.</li>
<li>Illite: held by potassium. Activity 0.75 to 1.25.</li>
<li>Montmorillonite: held weakly, so water gets in between. It swells most of all, activity above 1.25 and up to 7.</li></ul>
<h4>How the grains stand</h4>
<p>Sand lies grain on grain. Fine silt can form a honeycomb. Clay that sank in salt water stands edge to face, open but strong. Kneaded clay lies face to face.</p>
<p class="trap"><b>Where people slip in the exam.</b> A sand is only well graded if both numbers fit, C<sub>u</sub> and C<sub>c</sub>. CI as a name means clay of medium plasticity, not the consistency index. And I, L and H are only for fine soils.</p>`,
deriv:[],
solved:[
{t:"The name of the road's soil",level:"basic",given:"55 % pass the sieve of 75 µm. w<sub>L</sub> = 45 %, w<sub>P</sub> = 22 %.",req:"Its name by IS 1498.",assume:"No plant matter.",eq:"A-line: PI = 0.73(w<sub>L</sub> − 20)",
rows:[["<b>Coarse or fine?</b>","55 % are more than half","fine"],["<b>Plasticity index</b>","45 % − 22 %","23 %"],["<b>A-line</b> at 45 % ([[achart]])","0.73 × (45 − 20)","18.25, so it lies above: clay"],["<b>How plastic?</b>","45 lies between 35 and 50","medium: I"]],
answer:"CI, a clay of medium plasticity.",meaning:"In a road bank that gets wet and dry again it needs treatment.",mistakes:"People call every soil below 50 % a silt. The A-line decides between clay and silt, not the liquid limit."},
{t:"Is the river sand well graded?",level:"basic",given:"D<sub>10</sub> = 0.12 mm, D<sub>30</sub> = 0.4 mm, D<sub>60</sub> = 1.2 mm. Less than 5 % of fines.",req:"C<sub>u</sub>, C<sub>c</sub> and the name.",assume:"Most of it is smaller than 4.75 mm.",eq:"C<sub>u</sub> = D<sub>60</sub>/D<sub>10</sub><br>C<sub>c</sub> = D<sub>30</sub>²/(D<sub>10</sub>D<sub>60</sub>)",
rows:[["<b>Uniformity</b>","(1.2 mm)/(0.12 mm)","10, more than 6 ✓"],["<b>Curvature</b>","(0.4 mm)²/(0.12 mm × 1.2 mm)","1.11, between 1 and 3 ✓"]],
answer:"SW, well graded sand.",meaning:"Its small grains fill the gaps between the large ones. It's good for filling and for concrete.",mistakes:"People stop after C<sub>u</sub>. A sand with a missing middle size can have a large C<sub>u</sub> too. Only C<sub>c</sub> shows the gap."}],
apply:`<div class="apply">
<p><span class="tag rec">Good practice</span>Find out the name of a soil before you build a bank or a road with it. Swelling clays are left out or mixed with lime (chapter 3.10, Act 13).</p>
<p><span class="tag acad">Academic simplification</span>A name tells you what to expect. It doesn't tell you how strong the soil is or how far it will sink. For that you need other tests.</p></div>`,
code:[],codeNote:`IS 1498 (classification) is not on disk; the boundaries here follow the PW notes and are labelled as such.`,
stops:`Soil does not tell anyone anything; tests do. The point stands: the classification of this soil was knowable for the price of two simple tests.`,
practice:[
{level:"basic",q:"The clay mineral with the greatest swelling potential is:",o:["Kaolinite","Illite","Montmorillonite","Halloysite"],a:2,w:"Weak bonds between its sheets let water in."},
{level:"basic",q:"In the plasticity chart, inorganic clays plot:",o:["Below the A-line","Above the A-line","On the U-line","Anywhere"],a:1,w:"A-line: PI = 0.73(w<sub>L</sub> − 20)."},
{level:"pre",q:"A soil with D<sub>60</sub> = 1.2 mm, D<sub>30</sub> = 0.4 mm, D<sub>10</sub> = 0.12 mm (sand) is:",o:["Poorly graded","Well graded","Uniformly graded","Gap graded"],a:1,w:"C<sub>u</sub> = 10, C<sub>c</sub> = 1.11."},
{level:"pre",q:"A flocculated structure is typical of clays deposited in:",o:["Fresh water","Salt water","Wind","Glaciers"],a:1,w:"Salt suppresses the double layer and particles join edge-to-face."},
{level:"main",ar:true,q:"Assertion (A): Black cotton soils heave on wetting. Reason (R): They are rich in montmorillonite.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"Montmorillonite's interlayer water causes the swell."}],
remember:["Coarse: more than half stays on 75 µm. Fine: more than half passes.", "Well graded: C_u above 4 for gravel or 6 for sand, and C_c between 1 and 3.", "A-line: PI = 0.73(w_L − 20). L below 35, I from 35 to 50, H above 50.", "Kaolinite hardly swells, illite a little, montmorillonite a lot."],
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
theory:`<p>This part is for looking things up. The lesson above explains the test and the curve.</p>
<h4>In the laboratory</h4>
<ul class="plain"><li>Light test (standard Proctor): a mould of 1000 cm³, 3 layers, 25 blows on each, hammer of 2.6 kg falling 310 mm.</li>
<li>Heavy test (modified Proctor): 5 layers, 4.9 kg, 450 mm. That's 4.5 times the energy.</li>
<li>The top of the curve gives the optimum moisture content OMC and the maximum dry density MDD ([[proctor]]). More energy moves it up and to the left.</li></ul>
<div class="eq">Zero-air-voids line γ<sub>d</sub> = Gγ<sub>w</sub>/(1 + wG)<br>any air voids n<sub>a</sub>: γ<sub>d</sub> = (1 − n<sub>a</sub>)Gγ<sub>w</sub>/(1 + wG)</div>
<p>The curve always stays below the line without air.</p>
<h4>Which soil gets how dense?</h4>
<p>Gravel and sand with many sizes reach the highest density with little water, fat clays the lowest with much water. Clay that's rolled drier than OMC is stronger but swells more. Rolled wetter, it lets less water through, so it's used for the core of a dam.</p>
<h4>On site</h4>
<p>Smooth rollers for gravel, feet (sheepsfoot) for clay, tyres for mixed soils, shaking for sand. Check the density with a steel ring in clay or with poured sand in gravel. Usually 95 % of MDD are asked for.</p>
<p class="trap"><b>Where people slip in the exam.</b> Rolling drives out air, consolidation drives out water. At OMC the soil isn't full of water. And lime makes a clay stronger, although its MDD gets lower and its OMC higher.</p>`,
deriv:[{t:"Zero-air-voids line",open:true,steps:["At S = 1, e = wG.","γ<sub>d</sub> = Gγ<sub>w</sub>/(1 + e)."],res:"γ_d,ZAV = G γ_w/(1 + wG)"}],
solved:[
{t:"The largest density at a given water content",level:"basic",given:"A sample from the mould weighs 23 g wet and 20 g dry. G = 2.7.",req:"The dry unit weight that it could have at most.",assume:"No air left at all.",eq:"γ<sub>d</sub> = Gγ<sub>w</sub>/(1 + wG)",
rows:[["<b>Water content</b>","(23 g − 20 g)/(20 g)","15 %"],["<b>Dry unit weight</b> without air","(2.7 × 9.81 kN/m³)/(1 + 0.15 × 2.7)","18.85 kN/m³"]],
answer:"18.85 kN/m³.",meaning:"No roller in the world gets above that at 15 % of water. If somebody reports more, a number is wrong.",mistakes:"People leave out the 1 in the bracket. It stands for the grains, and wG for the water."},
{t:"How much air is left?",level:"pre",given:"1.855 kg of wet soil fill a mould of 0.945 litres. w = 16 %, G = 2.68.",req:"The share of air in the whole volume.",assume:"1 cm³ of water weighs 1 g.",eq:"n<sub>a</sub> = 1 − γ<sub>d</sub>(1/G + w)/γ<sub>w</sub>",
rows:[["<b>Density</b>","(1855 g)/(945 cm³)","1.963 g/cm³"],["<b>Dry density</b>","(1.963 g/cm³)/1.16","1.692 g/cm³"],["<b>Grains and water</b> in 1 cm³","1.692 × (1/2.68 + 0.16)","0.902 cm³"],["<b>Air:</b> the rest","1 cm³ − 0.902 cm³ = 0.098 cm³ of each cm³","9.8 %"]],
answer:"9.8 %.",meaning:"A tenth is still air. So it could be rolled more.",mistakes:"People take the wet density instead of the dry one. Only the grains and their share of water fill the space."},
{t:"The backfill behind the culvert",level:"main",given:"Five tests at 10, 12, 14, 16 and 18 % of water gave 17.0, 17.8, 18.1, 17.8 and 17.2 kN/m³. G = 2.7. The contract asks for 95 %.",req:"OMC, MDD, the air at the top of the curve, and the value for the site.",assume:"The top is read from the points in [[proctor]].",eq:"n<sub>a</sub> = 1 − γ<sub>d</sub>(1 + wG)/(Gγ<sub>w</sub>)<br>on site at least 0.95 MDD",
rows:[["<b>Top of the curve</b>","the largest of the five","14 % and 18.1 kN/m³"],["<b>Without any air</b> at 14 %","(2.7 × 9.81 kN/m³)/(1 + 0.14 × 2.7)","19.22 kN/m³"],["<b>Air at the top</b>","1 − (18.1 kN/m³)/(19.22 kN/m³)","5.8 %"],["<b>On site</b> at least","0.95 × 18.1 kN/m³","17.2 kN/m³"]],
answer:"OMC 14 %, MDD 18.1 kN/m³, 5.8 % of air. On site at least 17.2 kN/m³.",meaning:"Thin layers, about 14 % of water, and a test on each layer. That was paid for, and nobody did it.",mistakes:"People take 95 % of the line without air. The contract means 95 % of MDD, the top of the curve."}],
apply:`<div class="apply">
<p><span class="tag rec">Good practice</span>Behind culverts, walls and bridges, fill in layers of 150 to 200 mm with the best water content. Use a small plate where the roller can't reach, and test every layer.</p>
<p><span class="tag acad">Academic simplification</span>The laboratory only tells you what's possible. How often the roller must pass, you find out with a trial on the site.</p></div>`,
code:[],codeNote:`IS 2720 (Part 7, Part 8) test details and MoRTH compaction specifications are not on disk; figures here follow the PW notes.`,
stops:`Backfill has no will to settle; it settles because loose grains rearrange under repeated wheel loads. That is exactly why compaction is done first, under control, instead of by traffic over years.`,
practice:[
{level:"basic",q:"Which statement about compaction is incorrect?",o:["It is time-dependent","The soil is always partially saturated","Specific techniques are used","Densification is by removal of air"],a:0,w:"Consolidation is time-dependent; compaction is quick.",src:"PW DPP, Soil Compaction Q1 (key A)"},
{level:"basic",q:"If the compaction energy is decreased:",o:["MDD increases, OMC increases","MDD decreases, OMC increases","MDD decreases, OMC decreases","MDD increases, OMC decreases"],a:1,w:"Less energy: looser packing at a wetter optimum.",src:"PW DPP, Soil Compaction Q2 (key B)"},
{level:"pre",q:"A light compaction test is done in a 2250 cm³ mould instead of 1000 cm³, with the same layers and rammer. For the same energy per unit volume the blows per layer should be about:",o:["25","37","56","75"],a:2,w:"25 × 2.25 = 56.25. (PW's key gives 57, rounding up; the energy calculation gives 56.)",src:"PW DPP, Soil Compaction Q9 (key 57; see QA note)"},
{level:"pre",q:"Methods suitable for cohesionless soils include: 1 vibration, 2 flooding, 3 sheepsfoot roller, 4 tandem roller, 5 dropping heavy weights.",o:["1, 2 and 3","2, 3 and 4","1, 2 and 5","3, 4 and 5"],a:2,w:"Sheepsfoot rollers suit clays.",src:"PW DPP, Soil Compaction Q12 (key C)"},
{level:"main",ar:true,q:"Assertion (A): The OMC from a Proctor test is the water content at full saturation. Reason (R): Water helps the grains rearrange under a given effort.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:3,w:"At OMC the soil still has air voids.",src:"PW DPP, Soil Compaction Q8 (key D)"}],
remember:["Compaction drives out air at once. Consolidation drives out water over years.", "Without air: γ_d = G γ_w/(1 + w G). The curve always stays below this line.", "More energy: higher MDD, lower OMC.", "Clay drier than OMC: stronger, swells more. Wetter: lets less water through.", "Feet for clay, shaking for sand. Check with a steel ring or with poured sand."],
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
theory:`<p>This part is for looking things up. The lesson above shows where the formulas come from.</p>
<h4>Effective stress (Terzaghi)</h4>
<div class="eq">σ′ = σ − u</div>
<p>σ comes from all the weight above, u is the pressure of the water, γ<sub>w</sub> times the depth below the water table. Under water in still ground σ′ = γ′z. Water above the ground, a pond or a flood, changes nothing ([[effstress]]).</p>
<h4>Water that climbs</h4>
<p>Above the water table water rises to h<sub>c</sub> = C/(eD<sub>10</sub>). There u is negative, so σ′ gets larger. In a glass tube of the width d it rises to 4T cos α/(γ<sub>w</sub>d), where T is the pull of the surface and α the angle at the glass.</p>
<h4>How fast water moves</h4>
<div class="eq">v = ki<br>q = kiA<br>constant level: k = QL/(Aht)<br>falling level: k = 2.303(aL/(At)) log(h₁/h₂)</div>
<ul class="plain"><li>In the first test Q is the whole volume that comes out in the time t, L the length and A the area of the sample, h the difference of the levels. In the second, a is the area of the thin tube.</li>
<li>The drops themselves are faster: v<sub>s</sub> = v/n.</li>
<li>k grows with D<sub>10</sub>², with e³/(1 + e) and with γ<sub>w</sub>/μ. Air and plant matter make it smaller.</li>
<li>Along layers k<sub>h</sub> = Σk<sub>i</sub>H<sub>i</sub>/ΣH<sub>i</sub>, across them k<sub>v</sub> = ΣH<sub>i</sub>/Σ(H<sub>i</sub>/k<sub>i</sub>). Along is always easier.</li></ul>
<h4>When sand floats</h4>
<div class="eq">σ′ = z(γ′ − iγ<sub>w</sub>)<br>critical gradient i<sub>c</sub> = γ′/γ<sub>w</sub> = (G − 1)/(1 + e) ≈ 1</div>
<p>i is the loss of head for each metre of the way. At i<sub>c</sub> nothing is left for the grains. Stay below a quarter of it.</p>
<p class="trap"><b>Where people slip in the exam.</b> The depth of a pond doesn't change σ′ in the ground below it. For flow across layers you can't take the average of the k. And quicksand isn't a kind of sand but a state.</p>`,
deriv:[
{t:"Critical hydraulic gradient",open:true,
 steps:["Upward flow through a soil column of height z with head loss h: i = h/z.","At the base: σ = γ<sub>sat</sub>z; u = γ<sub>w</sub>(z + h).","σ′ = γ<sub>sat</sub>z − γ<sub>w</sub>z − γ<sub>w</sub>h = z(γ′ − iγ<sub>w</sub>).","σ′ = 0 when i = γ′/γ<sub>w</sub> = (G − 1)/(1 + e)."],res:"i_c = (G − 1)/(1 + e)"},
{t:"Falling-head test",
 steps:["Standpipe area a, head h(t); sample area A, length L.","−a dh/dt = k(h/L)A.","Integrate from h₁ to h₂ over t: k = (aL/At) ln(h₁/h₂)."],res:"k = 2.303(aL/At)log₁₀(h₁/h₂)"}],
solved:[
{t:"Stresses 12 m deep",level:"basic",given:"The water table is at 4 m. 17 kN/m³ above it, 20 below.",req:"σ, u and σ′ at 12 m.",assume:"The water stands still.",eq:"σ′ = σ − u",
rows:[["<b>All the weight above</b> ([[effstress]])","4 × 17 + 8 × 20","228 kN/m²"],["<b>Pressure of the water,</b> 8 m deep","8 × 9.81","78.5 kN/m²"],["<b>What the grains carry</b>","228 − 78.5","149.5 kN/m²"]],
answer:"228, 78.5 and 149.5 kN/m².",meaning:"A third of the weight is carried by the water. It gives the soil no strength.",mistakes:"People take 12 m for the water. It begins only at 4 m."},
{t:"Three layers",level:"pre",given:"2 m with k = 1 × 10⁻⁴, 3 m with 1 × 10⁻⁵ and 1 m with 1 × 10⁻³ cm/s.",req:"k along and across the layers.",assume:"Each layer is the same in all directions.",eq:"k<sub>h</sub> = Σk<sub>i</sub>H<sub>i</sub>/ΣH<br>k<sub>v</sub> = ΣH/Σ(H<sub>i</sub>/k<sub>i</sub>)",
rows:[["<b>Along</b> the layers","(2 × 10⁻⁴ + 3 × 10⁻⁵ + 1 × 10⁻³)/6","2.05 × 10⁻⁴ cm/s"],["<b>Across</b> them","6/(2/10⁻⁴ + 3/10⁻⁵ + 1/10⁻³)","1.87 × 10⁻⁵ cm/s"],["<b>Compare</b>","20.5/1.87","11 times"]],
answer:"2.05 × 10⁻⁴ along and 1.87 × 10⁻⁵ cm/s across.",meaning:"Along the layers the best one decides, across them the worst.",mistakes:"People use the same average for both. Across the layers all the water must get through the clay too."},
{t:"A test with a falling level",level:"basic",given:"Tube 1 cm², sample 20 cm² and 10 cm long. The level falls from 60 to 30 cm in 300 s.",req:"k.",assume:"The flow is slow and even.",eq:"k = 2.303(aL/(At)) log(h₁/h₂)",
rows:[["<b>k</b>","2.303 × (1 cm² × 10 cm)/(20 cm² × 300 s) × log((60 cm)/(30 cm))","1.16 × 10⁻³ cm/s"]],
answer:"1.16 × 10⁻³ cm/s, a fine sand.",meaning:"For coarse sand the level would fall too quickly. There you use the test with a constant level.",mistakes:"People take ln and the 2.303 as well. The 2.303 is there to turn log into ln, so use one or the other."},
{t:"How steep may the flow be under the dam?",level:"pre",given:"Sand with n = 40 % and G = 2.67. The safety shall be 4.",req:"The largest i for water that flows upward.",assume:"The sand has no cohesion.",eq:"i<sub>c</sub> = (G − 1)/(1 + e)",
rows:[["<b>Void ratio</b>","0.40/(1 − 0.40)","0.667"],["<b>Here it floats</b>","(2.67 − 1)/(1 + 0.667)","i<sub>c</sub> = 1.0"],["<b>Allowed</b>","1.0/4","0.25"]],
answer:"0.25.",meaning:"For most sands i<sub>c</sub> is close to 1. So \"a quarter\" is easy to remember.",mistakes:"People put n for e. n is divided by the whole volume, e by the grains."}],
apply:`<div class="apply">
<p><span class="tag rec">Good practice</span>Where water can come up behind a bank, put a drain at its foot, wells that take the pressure away, or layers of sand and gravel that let the water out and hold the grains back (chapters 3.5, 7.4 and 11.9).</p>
<p><span class="tag acad">Academic simplification</span>Darcy's law is for slow, smooth flow. In coarse gravel and between large stones the water makes whirls, and then it isn't true any more.</p></div>`,
code:[],codeNote:`IS 2720 (Part 17) for permeability is not on disk.`,
stops:`Sand does not "forget"; its strength is frictional (τ = σ′ tan φ′), so when σ′ goes to zero, so does its strength. That is the exact physics behind the image.`,
practice:[
{level:"basic",q:"Which statements about effective stress are correct? 1. It is the contact stress between grains. 2. It cannot be measured directly. 3. σ′ = σ − u is not strictly valid for partially saturated soils.",o:["2 and 3","1 and 2","1 and 3","1, 2 and 3"],a:0,w:"PW key A: effective stress is an average intergranular stress (force over gross area), not the actual contact stress.",src:"PW DPP, Effective Stress Q1 (key A)"},
{level:"basic",q:"A 2 m rise in a pond's water level changes the pore pressure u and effective stress σ′ in the soil just below its bottom by:",o:["u +20 kPa, σ′ unchanged","u +20, σ′ −20","u −20, σ′ unchanged","neither changes"],a:0,w:"σ and u both rise by 20 kPa.",src:"PW DPP, Effective Stress Q4 (key A)"},
{level:"pre",q:"River depths of 10, 15 and 8 m in three months; γ = 20 and γ<sub>w</sub> = 10 kN/m³. The effective stress 10 m below the riverbed is:",o:["300, 350, 320","100, 100, 100","200, 250, 180","300, 350, 280"],a:1,w:"σ′ = depth × (γ − γ<sub>w</sub>) = 10 m × (20 kN/m³ − 10 kN/m³) = 100 kN/m² = 100 kPa, whatever the depth of water.",src:"PW DPP, Effective Stress Q5 (key B)"},
{level:"pre",q:"Viscosity and unit weight of the percolating fluid fall to 70 % and 90 %. The permeability changes by:",o:["20.0 %","28.6 %","63.0 %","77.8 %"],a:1,w:"k goes with γ/μ: 0.9/0.7 = 1.286, so it grows by 28.6 %.",src:"PW DPP, Permeability Q14 (key B)"},
{level:"pre",q:"Two constant-head permeameters: A (diameter D, length 2L) and B (2D, L), same head. Q<sub>A</sub>/Q<sub>B</sub> is:",o:["4","1","0.25","0.125"],a:3,w:"Q goes with area/length. A has the area 1 and the length 2, so 1/2. B has twice the diameter, so the area 4, and the length 1, so 4. The ratio is (1/2)/4 = 1/8.",src:"PW DPP, Permeability Q16 (key D)"},
{level:"pre",q:"Darcy's law is valid for:",o:["Transitional flow","Turbulent flow","Laminar and turbulent","Laminar flow"],a:3,w:"v ∝ i holds only while flow is laminar.",src:"PW DPP, Permeability Q13 (key D)"},
{level:"main",ar:true,q:"Assertion (A): The horizontal permeability of a layered deposit always exceeds its vertical permeability. Reason (R): Horizontal flow is governed by the most permeable layer and vertical flow by the least permeable.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"Arithmetic versus harmonic means."}],
remember:["σ′ = σ − u. Only σ′ gives the soil strength.", "A flood above the ground changes nothing. If the water table falls, the ground sinks.", "q = k i A. The drops are faster: v/n.", "Along layers k_h = Σk H/ΣH, across them k_v = ΣH/Σ(H/k).", "Upward flow: σ′ = z(γ′ − i γ_w). It's zero at i_c = (G − 1)/(1 + e), about 1."],
formulas:[["Effective stress","σ′ = σ − u"],["Constant head","k = QL/(A h t)"],["Falling head","k = 2.303(aL/At)log(h_1/h_2)"],["Critical gradient","i_c = (G − 1)/(1 + e)"],["Layered k","k_h = ΣkH/ΣH; k_v = ΣH/Σ(H/k)"]],
sources:["PW; Geotechnical Engineering; Effective Stress, Capillarity and Permeability 01–04 (class notes); DPP 01 Q1, Q3–Q5, Q13, Q14, Q16 with typed key; Seepage DPP Q14","Numbers in qa/act3_checks.py"]
});
