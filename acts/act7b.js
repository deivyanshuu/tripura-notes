/* Act 7: chapters 7.3–7.5. Numbers: _build/curriculum/qa/act7_checks.py */
NAGAR.q(7,{
t:"Why are the jetty's piles standing in the air?",short:"Pile and well foundations",
sub:"Pile types; static capacity (α method, sand); negative skin friction; group efficiency and block failure; group settlement; dynamic formulae and load tests; under-reamed piles; wells and caissons; scour",
builds:`<a href="#act7-q2">7.2 Shallow foundations</a>, <a href="#act3-q8">3.8 Shear strength</a>`,leads:`<a href="#act7-q5">7.5 Choosing a foundation</a>, 11 Bridges and river training (scour depth)`,
walk:{photo:"a7-piers",place:"The river jetty",sk:"scour",why:["poor engineering","climate change"],sees:"The old timber-and-concrete jetty on the river has piles whose upper metres now stand in open water. The bigger floods of recent years scoured the bed away, and the piles were never driven deep enough to allow for it."},
talk:[
["n","The river jetty at low water. Deivyanshuu kneels at the edge: the pile heads that once sat in mud now stand bare, their lower ends visible through clear water."],
["d","Bhaiya, these piles were meant to be gripped by the river bed. Where did the bed go?"],
["v","Downstream, in the floods. A pile carries load in two ways: its tip presses on the soil below, and its whole shaft is held by friction along its length. Every metre of bed the river took was a metre of grip lost."],
["d","So a pile must be designed for the bed that will be there after the worst flood, not the one we see today."],
["v","Exactly so. And our water tower from 7.2 needs piles too. Let's design both."]],
feeling:`<p>A pile is a long column pushed into the ground. In soft clay it hangs like a nail in wood, held mainly by the friction (adhesion) along its sides; on rock or dense sand it stands on its tip like a stick on a stone. A group of piles close together acts partly as one block, so the group carries less than the sum of its members.</p>
<p>When soft ground around a pile settles (fresh fill, a lowered water table), it drags the pile down instead of holding it up: negative skin friction.</p>`,
voice:{who:"A jetty pile speaks",text:`<p>I was driven to the depth they paid for. The river took three metres of my grip in one monsoon, then two more the next. I am still standing; I have not stopped holding. But I am holding with half my length.</p>`},
theory:`<p>This part is for looking things up. The lesson above explains where the numbers come from.</p>
<h4>One pile</h4>
<div class="eq">Q<sub>u</sub> = q<sub>b</sub>A<sub>b</sub> + f<sub>s</sub>A<sub>s</sub></div>
<p>A<sub>b</sub> is the area of the tip and A<sub>s</sub> the surface of the shaft in the ground ([[pileload]]).</p>
<ul class="plain"><li>Clay: q<sub>b</sub> = 9c<sub>u</sub> at the tip and f<sub>s</sub> = αc<sub>u</sub> along the shaft. IS 2911 takes α = 1 for clay below 40 kN/m², about 0.45 at 100 and 0.3 from about 150 on.</li>
<li>Sand: q<sub>b</sub> = σ<sub>v</sub>N<sub>q</sub> and f<sub>s</sub> = Kσ<sub>v</sub> tan δ, with the upright stress σ<sub>v</sub> between the grains. It stops growing below 15 diameters for φ up to 30° and 20 diameters for φ from 40° on ([[crit73]]).</li>
<li>Divide by at least 2.5 (IS 2911, cl. 6.8.2).</li>
<li>If the soil around the pile sinks, it pulls the pile down. Subtract this force.</li></ul>
<h4>Many piles</h4>
<ul class="plain"><li>The loss by Converse and Labarre: η = 1 − (θ/90)[(n − 1)m + (m − 1)n]/(mn). θ is the angle in degrees whose tangent is d/s, the thickness divided by the distance. m is the number of rows and n the number of piles in a row.</li>
<li>In clay also check the block with all the soil between the piles: c<sub>u</sub>N<sub>c</sub>BL + 2(B + L)Dc<sub>u</sub>. B and L are its sides, D the length of the piles. The smaller value counts.</li>
<li>In sand driven piles make the ground denser. Take the sum of all piles.</li>
<li>The group sinks like a raft that lies at two thirds of the length of the piles.</li>
<li>Least distance: 3 diameters for friction piles, 2.5 on a hard layer, 2 on rock (IS 2911, cl. 6.6).</li></ul>
<h4>From the hammer</h4>
<p>Engineering News: Q<sub>safe</sub> = WH/[6(s + C)], with C = 25 mm for a drop hammer and 2.5 mm for a steam hammer. The 6 is already the safety. In clay such formulas are of no use. A load test is the real proof.</p>
<h4>Piles that are pushed sideways</h4>
<p>A short, stiff pile turns in the soil. A long, thin one bends and breaks at some depth. For the calculation the soil is replaced by many springs. If the push is large, slanted piles are better, because they take it along their length.</p>
<h4>Wells</h4>
<p>A well is a hollow ring that's sunk by digging inside it ([[well73]]). Its foot must be deeper than the deepest hole that a flood can dig (Act 11). A box caisson is built on land, floated to its place and sunk. In a pneumatic caisson men work under water in compressed air.</p>
<p class="trap"><b>Where people slip in the exam.</b> In clay the block may be weaker than the sum of the piles, in loose sand the group may be stronger. The 6 in the hammer formula is already a safety, so don't divide again. And soil that will be washed away doesn't hold anything.</p>`,
deriv:[{t:"Converse–Labarre efficiency",open:true,steps:["Each pile in the group is assumed to lose capacity in proportion to how many neighbours overlap its zone, weighted by the angle θ = tan⁻¹(d/s) that one pile 'shadows' another.","Counting neighbours in rows and columns of an m × n grid gives (n − 1)m + (m − 1)n adjacent pairs.","Spreading the loss θ/90 per pair over mn piles gives η."],res:"η = 1 − (θ/90)[(n − 1)m + (m − 1)n]/(mn)"}],
sim:{name:"pilegroup",title:"how many piles, how close",cap:"Converse–Labarre efficiency of an m × n group of piles of diameter d at spacing s. Move them closer and watch the group lose capacity."},
solved:[
{t:"A pile for the water tower, and a flood",level:"main",given:"0.5 m thick and 15 m long, bored in clay. c<sub>u</sub> = 40 kN/m² along the shaft and 80 at the tip, α = 0.7.",req:"The safe load with F = 2.5, and what's left if a flood takes away 4 m of soil.",assume:"The pile's own weight is left out.",eq:"Q<sub>u</sub> = αc<sub>u</sub>πdL + 9c<sub>u</sub>A<sub>b</sub>",
rows:[["<b>Shaft</b>","0.7 × 40 kN/m² × π × 0.5 m × 15 m","660 kN"],["<b>Tip,</b> with c<sub>u</sub> = 80","9 × 80 kN/m² × π × (0.25 m)²","141 kN"],["<b>Safe load</b>","(660 kN + 141 kN)/2.5","320 kN"],["<b>Shaft after the flood:</b> 11 m are left","0.7 × 40 kN/m² × π × 0.5 m × 11 m","484 kN"],["<b>Safe load after the flood</b>","(484 kN + 141 kN)/2.5","250 kN"]],
answer:"320 kN, and only 250 kN after the flood.",meaning:"Design a pile in a river as if the soil that can be washed away weren't there. You see the difference in the first part of [[pilehold]].",mistakes:"People use 80 for the whole pile or 40 at the tip. Look which soil touches which part."},
{t:"How long must the pile be?",level:"pre",given:"A square pile of 0.5 m in clay with c<sub>u</sub> = 50 kN/m², α = 0.75. It must carry 500 kN with F = 2.",req:"Its length.",assume:"The clay is the same everywhere.",eq:"Q<sub>u</sub> = 9c<sub>u</sub>b² + αc<sub>u</sub> × 4b × L",
rows:[["<b>Load with the safety</b>","500 kN × 2","1000 kN"],["<b>Tip</b>","9 × 50 kN/m² × (0.5 m)²","112.5 kN"],["<b>Length</b> for the rest","(1000 kN − 112.5 kN)/(0.75 × 50 kN/m² × 4 × 0.5 m)","11.83 m"]],
answer:"11.8 m, so take 12 m.",meaning:"The tip gives only 11 %. This pile hangs in the clay.",mistakes:"People take πd for the way around. This pile is square: 4 × 0.5 = 2 m."},
{t:"A group of twenty",level:"pre",given:"4 rows of 5 piles, 0.4 m thick, 1 m apart. One pile alone carries 380 kN.",req:"What the group carries by Converse and Labarre.",assume:"The block isn't the weaker one.",eq:"η = 1 − (θ/90)[(n − 1)m + (m − 1)n]/(mn)",
rows:[["<b>Angle</b>","tan⁻¹((0.4 m)/(1.0 m))","21.8°"],["<b>Neighbours:</b> how many pairs stand side by side, for each pile","(4 × 4 + 3 × 5)/20","1.55"],["<b>What's left</b>","1 − (21.8°)/(90°) × 1.55","0.6246"],["<b>Group</b>","0.6246 × 20 × 380 kN","4747 kN"]],
answer:"4747 kN instead of 7600.",meaning:"Set them further apart and you need fewer piles, but the slab on top gets larger.",mistakes:"People put the angle in radians. The 90 in the formula stands for degrees."},
{t:"What the hammer tells you",level:"basic",given:"A hammer of 30 kN falls 1.2 m. At the end the pile goes down 6 mm with each blow.",req:"The safe load.",assume:"A drop hammer, so C = 25 mm.",eq:"Q<sub>safe</sub> = WH/[6(s + C)]",
rows:[["<b>Safe load,</b> with all lengths in mm","(30 kN × 1200 mm)/[6 × (6 mm + 25 mm)]","193.5 kN"]],
answer:"194 kN.",meaning:"It's a quick check on the site. Prove it with a load test.",mistakes:"People leave the height in metres and the set in millimetres. Then the result is a thousand times too small."}],
apply:`<div class="apply">
<p><span class="tag mand">Code requires</span>IS 2911 (Part 1, Section 1) asks for a safety of at least 2.5 (cl. 6.8.2), gives the least distances (cl. 6.6) and treats a group of friction piles under a stiff cap as one block (cl. 6.7.3). How far a deep foundation may sink is decided by the designer (IS 1904, cl. 16.4) and calculated with IS 8009, Part 2.</p>
<p><span class="tag rec">Good practice</span>In a river, go well below the deepest hole that a flood can dig, and cover the bed around the foundation with heavy stones.</p>
<p><span class="tag acad">Academic simplification</span>The values of α and the critical depth come from tests on other piles. Only a load test tells you about yours.</p></div>`,
code:[{cite:"IS 1904:2021, cl. 16.4 Settlement Analysis for Deep Foundation (page image, p. 8)",kind:"mandatory",text:`<p>"The permissible value of total settlement, differential settlement, and tilt (angular distortion) of the foundation shall be judiciously adopted by the designer considering the type of structure and functional requirements. The settlement shall be calculated according to IS 8009 (Part 2)."</p>`}],
stops:`A pile does not "keep holding" by will. It carries what its remaining shaft adhesion and tip bearing allow, and Example 1 says exactly how much that is.`,
practice:[
{level:"basic",q:"Negative skin friction on a pile:",o:["Increases its capacity","Reduces its net capacity","Acts only in sand","Acts only on end-bearing piles"],a:1,w:"Settling soil drags the pile down."},
{level:"basic",q:"Under-reamed piles are mainly used in:",o:["Loose sand","Expansive clay","Rock","Peat"],a:1,w:"Bulbs anchor below the active zone."},
{level:"pre",q:"In the Engineering News formula for a drop hammer, the constant C is:",o:["2.5 mm","25 mm","6 mm","0"],a:1,w:"25 mm drop hammer; 2.5 mm steam hammer."},
{level:"pre",q:"For a pile group in soft clay, the group capacity is taken as:",o:["Always the sum of individual capacities","The lesser of the sum (or η × sum) and the block failure load","The greater of the two","Block failure only"],a:1,w:"Check both modes."},
{level:"pre",q:"The settlement of a pile group in clay is estimated by spreading the load from an equivalent raft located at:",o:["The pile tips","Two-thirds of the pile length from the top","The pile caps","Half the length"],a:1,w:"Terzaghi's equivalent raft."},
{level:"main",ar:true,q:"Assertion (A): The efficiency of a driven pile group in loose sand can exceed 1. Reason (R): Driving piles in loose sand densifies the sand between them.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"Densification raises shaft and base resistance."}],
remember:["Clay: Q_u = 9 c_u A_b + α c_u A_s. Sand: q_b = σ_v N_q and f_s = K σ_v tan δ, with σ_v constant below the critical depth.", "Safety at least 2.5.", "Group by Converse and Labarre: η = 1 − (θ/90)[(n − 1)m + (m − 1)n]/(mn).", "Clay: the smaller of the sum and the block counts. Sand: take the sum.", "Hammer: Q_safe = WH/[6(s + C)] with C = 25 mm for a drop hammer and 2.5 mm for a steam hammer.", "In a river count only the length below the deepest scour. Sinking soil pulls the pile down."],
formulas:[["Pile in clay","Q_u = 9 c_u A_b + α c̄_u A_s"],["Group efficiency","η = 1 − (θ/90)[(n − 1)m + (m − 1)n]/(mn)"],["Block failure","c_u N_c B L + 2(B + L) D c̄_u"],["Engineering News","Q_a = WH/[6(S + C)]"]],
sources:["PW; Geotechnical Engineering; Deep Foundation 01–03 (class notes); DPP Q5, Q7 with typed key","IS 1904:2021 cl. 16.4 (page image)","IS 2911 (Part 1/Sec 1):2010 cl. 6.6–6.8, Annex B","Numbers in qa/act7_checks.py"]
});

NAGAR.q(7,{
t:"Why did the canal bank slide?",short:"Slopes and earth dams",
sub:"Infinite slopes (dry, seepage); finite slopes; Swedish circle (φ = 0); method of slices (Fellenius, Bishop); friction circle; Taylor's stability number; earth dams: critical conditions, phreatic line, filters",
builds:`<a href="#act3-q5">3.5 Seepage</a>, <a href="#act3-q8">3.8 Shear strength</a>`,leads:`11 Irrigation: canals and dams`,
walk:{photo:"a7-slide",place:"The irrigation canal",sk:"slip",why:["poor engineering","climate change"],sees:"A long section of the canal bank has slumped into the channel in a curved scar. The bank was built too steep, of uncompacted soil, and a week of heavy rain followed by a rapid drop in the canal level brought it down."},
talk:[
["n","The canal bank. A curved scar, as if a giant spoon had scooped the soil into the water."],
["d","It didn't fall straight down. It rotated."],
["v","You read it well. Clay slopes fail on curved surfaces, nearly circular. The soil above the curve turned about a centre somewhere above the slope, like a door on a hinge."],
["d","And the rain and the falling water?"],
["v","Rain raised the pore pressure inside the bank and took away its strength; then the canal was drawn down quickly and the water that had been pushing back on the bank's face was gone, while the water inside had nowhere to go fast enough. That is the worst moment for an upstream slope. Let's calculate it."]],
feeling:`<p>A slope stands while the soil's shear strength along any possible slip surface exceeds the pull of gravity along it. Water does two harmful things: it adds weight and, through pore pressure, takes away friction. A dry sand slope is safe up to its friction angle; with water seeping parallel to its face, it is safe only to roughly half that slope.</p>`,
voice:{who:"The canal bank speaks",text:`<p>They built me steeper than I could stand and never rolled my soil. I held through dry years. The rain filled me; then they let the canal down overnight, and the water that had been leaning on my face to help me was gone. I turned on my curve, and I slid.</p>`},
theory:`<p>This part is for looking things up. The lesson above explains where the formulas come from.</p>
<h4>A long slope with a thin layer that slides</h4>
<div class="eq">dry sand: F = tan φ/tan β<br>water flowing along it: F = (γ′/γ<sub>sat</sub>) tan φ/tan β</div>
<p>With cohesion c and the water pressure u at the depth z it's F = [c + (γz cos²β − u) tan φ]/(γz sin β cos β). Then there's a largest thickness at which F is still 1.</p>
<h4>A slice that turns</h4>
<ul class="plain"><li>Clay that's loaded quickly, φ = 0: F = c<sub>u</sub>L<sub>a</sub>R/(Wx). L<sub>a</sub> is the length of the curve, R its radius and Wx the moment of the weight about the centre ([[slip]]).</li>
<li>Clay with friction: cut it into strips ([[slices74]]). By Fellenius F = Σ[c′l + (W cos α − ul) tan φ′]/ΣW sin α, where l is the length of the curve under the strip. Bishop also counts the forces between the strips and gets a little more.</li>
<li>Friction circle: the push of the ground touches a circle of the radius R sin φ.</li>
<li>Taylor's number for a simple slope: S<sub>n</sub> = c/(FγH). You read S<sub>n</sub> from his chart and calculate F.</li></ul>
<p>Always try many circles. The smallest F counts. A crack at the top makes the curve shorter.</p>
<h4>Dams of earth</h4>
<ul class="plain"><li>Three cases: just built (both sides), full for years (the dry side), emptied quickly (the wet side, [[drawdown]]).</li>
<li>The water inside has a surface too, the phreatic line. By Casagrande it's a parabola whose focus lies at the filter near the dry foot.</li>
<li>What helps: a core of clay, a trench of clay below it, a filter that leads the water out, enough height above the water, stones on the wet side and grass on the dry one.</li>
<li>Dams of earth fail because water runs over them, because water washes soil out from inside, or because a side slides.</li></ul>
<p class="trap"><b>Where people slip in the exam.</b> Water that flows along the slope halves the safety of sand. If the reservoir is emptied quickly, the wet side is in danger, and if it stays full, the dry side. Fellenius gives a little less than Bishop.</p>`,
deriv:[{t:"Infinite slope with parallel seepage",open:true,steps:["On a slice of depth z and unit plan length, W = γ<sub>sat</sub>z. Normal stress σ = γ<sub>sat</sub>z cos²β; shear τ = γ<sub>sat</sub>z sin β cos β.","With flow parallel to the surface and water table at the surface, u = γ<sub>w</sub>z cos²β.","For c = 0: F = (σ − u) tan φ/τ = (γ<sub>sat</sub> − γ<sub>w</sub>) tan φ/(γ<sub>sat</sub> tan β)."],res:"F = (γ′/γ_sat) tan φ/tan β"}],
sim:{name:"slope",title:"wet the bank",cap:"Infinite slope in sand: factor of safety against the slope angle, dry and with seepage parallel to the face. Find the steepest safe slope in each case."},
solved:[
{t:"The sand on the canal bank, dry and wet",level:"main",given:"φ = 38°, slope β = 30°, γ<sub>sat</sub> = 18 kN/m³. Take γ<sub>w</sub> = 10.",req:"F when dry, and when water flows down inside the slope up to its surface.",assume:"A long slope without cohesion.",eq:"F = tan φ/tan β<br>F = (γ′/γ<sub>sat</sub>) × tan φ/tan β",
rows:[["<b>Dry</b>","tan 38°/tan 30°","1.35 ✓"],["<b>Share of the weight that still presses</b> under water","(18 kN/m³ − 10 kN/m³)/(18 kN/m³)","0.444"],["<b>Wet</b>","0.444 × 1.35","0.60 ✗"]],
answer:"1.35 dry, 0.60 wet.",meaning:"The sand was safe as long as it stayed dry, and beside a canal it never does.",mistakes:"People divide γ′ by γ<sub>w</sub>. The water adds to the weight that drives, so it's divided by γ<sub>sat</sub>."},
{t:"Will the cutting stand?",level:"pre",given:"A cut of 8 m in clay with c<sub>u</sub> = 30 kN/m² and 18 kN/m³. Taylor's chart gives S<sub>n</sub> = 0.18 for its slope.",req:"F.",assume:"Loaded quickly, φ = 0.",eq:"F = c/(S<sub>n</sub>γH)",
rows:[["<b>Safety</b>","(30 kN/m²)/(0.18 × 18 kN/m³ × 8 m)","1.16"]],
answer:"F = 1.16. That's too little, 1.5 is usual.",meaning:"Make the slope flatter. Then S<sub>n</sub> gets smaller and F larger. Or cut a step into it.",mistakes:"People turn the formula upside down. More cohesion must give more safety, so c stands above."},
{t:"The round slide at the canal",level:"main",given:"A trial circle with R = 25 m and an arc of 60°. c<sub>u</sub> = 75 kN/m². The weight times its distance from the centre is 35 000 kN·m for 1 m of bank.",req:"F for this circle.",assume:"φ = 0, and no crack at the top.",eq:"F = c<sub>u</sub>L<sub>a</sub>R/(Wx)",
rows:[["<b>Length of the curve.</b> 60° is a sixth of the circle","(2π × 25 m)/6","26.2 m"],["<b>Moment that holds</b> ([[slip]])","75 × 26.18 × 25","49 090 kN·m"],["<b>Safety</b>","49 090/35 000","1.40"]],
answer:"F = 1.40 for this circle.",meaning:"Another circle may give less. And when the rain softened the clay to 53 kN/m², even this one came down to 1.",mistakes:"People take one circle as the answer. It's only one try. You need the worst one."}],
apply:`<div class="apply">
<p><span class="tag rec">Good practice</span>Build a bank in thin layers and roll each one at the right moisture (chapter 3.3). Limit how quickly a canal may be emptied, put a drain inside, and protect the surface. IS 7894 asks for these safeties in earth dams: 1.5 for the dry side when the reservoir is full, 1.3 for the wet side when it's emptied quickly, 1.3 with rain for a long time, and 1.0 just after building and in an earthquake.</p>
<p><span class="tag acad">Academic simplification</span>We assume that the soil slides along a circle and that it gives way everywhere at once. In ground with layers or cracks it often slides along another path.</p></div>`,
code:[],
stops:`The bank did not "turn" by choice; the mass above the slip surface rotated because the restoring moment of the soil's strength (Example 3) dropped below the driving moment once rain and drawdown took strength away.`,
practice:[
{level:"basic",q:"For a dry cohesionless infinite slope, the maximum stable slope angle equals:",o:["φ/2","φ","45° + φ/2","2φ"],a:1,w:"F = tan φ/tan β = 1."},
{level:"basic",q:"The upstream slope of an earth dam is most critical during:",o:["Steady seepage","Sudden drawdown","Construction only","An earthquake only"],a:1,w:"Pore pressure remains while the outside water is gone."},
{level:"pre",q:"Seepage parallel to the face of a sand slope (γ<sub>sat</sub> = 20, γ<sub>w</sub> = 10) changes the factor of safety by a factor of about:",o:["0.25","0.5","1","2"],a:1,w:"γ′/γ<sub>sat</sub> = 0.5."},
{level:"pre",q:"Taylor's stability number is defined as:",o:["c/(γH)","c/(FγH)","FγH/c","γH/c"],a:1,w:"With F for the mobilised cohesion."},
{level:"pre",q:"Compared with Bishop's simplified method, the ordinary (Fellenius) method of slices usually gives:",o:["A higher factor of safety","A lower (conservative) factor of safety","The same","An unsafe value"],a:1,w:"It neglects interslice forces."},
{level:"main",ar:true,q:"Assertion (A): The downstream slope of an earth dam is critical under steady seepage. Reason (R): The seepage forces act towards the downstream face and the phreatic line rises within the downstream shell.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"Hence the toe filter."}],
remember:["Long slope of sand: F = tan φ/tan β. With water flowing along it times γ′/γ_sat.", "Clay, circle: F = c_u L_a R/(W x). Try many circles.", "Strips: F = Σ[c′l + (W cos α − u l) tan φ′]/ΣW sin α.", "Taylor: F = c/(S_n γ H). Twice the height, half the safety.", "Dams: check both sides when just built, the dry side when full, the wet side when emptied quickly."],
formulas:[["Infinite slope, seepage","F = (γ′/γ_sat) tan φ/tan β"],["Swedish circle","F = c_u L_a R/(W x)"],["Fellenius slices","F = Σ[c′l + (W cos α − ul) tan φ′]/Σ W sin α"],["Taylor","S_n = c/(FγH)"]],
sources:["PW; Geotechnical Engineering; Stability of Slopes 01–02 (class notes); DPP Q6 with typed key","Numbers in qa/act7_checks.py"]
});

NAGAR.q(7,{
t:"What should each building stand on?",short:"Choosing a foundation",
sub:"Soil investigation; choosing between isolated, combined, strip, raft and piles; permissible settlement and angular distortion (IS 1904 Table 1); proportioning for equal settlement; combined footings; foundations on problem soils",
builds:`<a href="#act7-q2">7.2 Shallow foundations</a>, <a href="#act7-q3">7.3 Piles</a>, <a href="#act3-q7">3.7 Consolidation</a>`,leads:`8.6 Footing design (RCC)`,
walk:{place:"The planning table",sk:"map",why:["poor planning"],sees:"Back at the ghat, the town map is spread out. Three projects wait: the community kitchen on the sandy rise, the replacement water tower by the bus stand, and the new hall on the old pond clay. Each was once built on whatever foundation the builder liked best."},
talk:[
["n","Evening at the ghat. The map is weighted down with river stones: one on the sandy rise, one by the bus stand, one on the old pond."],
["d","Bhaiya, three buildings, three kinds of ground. How do I choose?"],
["v","Ask the ground first, then ask the building. The ground tells you how strong and how stiff it is; the building tells you how much it can tolerate settling, and how much unevenly. The code gives you those tolerances in one table."],
["d","So the kitchen, light on sand, can sit on simple footings. The hall on clay..."],
["v","...has to settle within the limit, or reach past the clay. Let's put numbers on all three."]],
feeling:`<p>Uniform settlement is mostly harmless: a building that sinks evenly by 50 mm just needs its pipes to flex. Differential settlement, one part sinking more than another, bends the frame and cracks walls. The measure that matters is angular distortion: the difference in settlement divided by the distance between the points.</p>
<p>So the choice of foundation is a choice of how to keep settlement small and even: spread it (raft), reach past the soft layer (piles), or improve the ground (3.3, 3.7).</p>`,
voice:{who:"The ground under the old pond speaks",text:`<p>I am soft, and I am honest about it. Ask me and I will tell you: I will give way 190 millimetres under your hall, slowly, over nine years. Build as though I were sand and I will crack your walls. Build as though you heard me, and I will carry you.</p>`},
theory:`<p>This part is for looking things up. The lesson above explains how to choose.</p>
<h4>First look at the ground</h4>
<p>Drill holes, take samples, count the blows, measure the ground water, and test the samples (Act 3). Go as deep as the building presses noticeably on the soil.</p>
<h4>Which foundation?</h4>
<ul class="plain"><li><b>Single footings:</b> good soil near the surface, columns far apart.</li>
<li><b>One footing for two columns:</b> if they stand close together or one stands at the boundary. Its middle must lie under the centre of the two loads ([[combined]]). For columns far apart, join two footings by a beam.</li>
<li><b>Strip:</b> under a wall.</li>
<li><b>Raft:</b> weak soil or heavy loads, or if footings would cover more than half of the ground. It evens out the sinking. If the soil you dig out weighs as much as the building, it floats.</li>
<li><b>Piles or wells:</b> if the good soil lies deep, if the clay swells, if a river can dig, or if the building is pulled up or pushed sideways.</li></ul>
<h4>How much may it sink? (IS 1904, Table 1)</h4>
<div class="tblw"><table class="t"><thead><tr><th>Structure (shallow)</th><th>Isolated, sand</th><th>Isolated, plastic clay</th><th>Raft, sand</th><th>Raft, plastic clay</th></tr></thead><tbody>
<tr><td>Steel structure</td><td>50 mm, 1/300</td><td>50 mm, 1/300</td><td>75 mm, 1/300</td><td>100 mm, 1/300</td></tr>
<tr><td>RC structures</td><td>50 mm, 1/666</td><td>75 mm, 1/666</td><td>75 mm, 1/500</td><td>125 mm, 1/500</td></tr>
<tr><td>Multi-storey RC or steel frame with panel walls</td><td>60 mm, 1/500</td><td>75 mm, 1/500</td><td>75 mm, 1/400</td><td>125 mm, 1/300</td></tr>
<tr><td>Water towers and silos</td><td>50 mm, 1/666</td><td>75 mm, 1/666</td><td>100 mm, 1/400</td><td>125 mm, 1/400</td></tr></tbody></table></div>
<p class="small">First the whole sinking, then the difference between two columns divided by their distance. "Sand" includes hard clay.</p>
<h4>Footings that sink equally (IS 1904, cl. 16.3.3)</h4>
<p>Take the column that has the most people and goods compared with its dead load. Choose its footing for the full load. Then calculate the pressure under it in daily use, and choose all other footings so that they have this same pressure in daily use.</p>
<h4>Difficult ground</h4>
<ul class="plain"><li>Clay that swells: piles with a bulb, a layer that doesn't swell, or keep the moisture even (chapter 3.10).</li>
<li>Loose sand: shake it or drop weights on it until it's dense. In an earthquake it could turn liquid.</li>
<li>Soft clay: put a heap of earth on it with drains (chapter 3.7), or use piles.</li></ul>
<p class="trap"><b>Where people slip in the exam.</b> For frames, the difference between columns usually decides, not the whole sinking. In a footing for two columns, the middle must be under the centre of the loads and not halfway between the columns. And a raft may sink more than single footings, because it sinks more evenly.</p>`,
deriv:[{t:"Combined footing for uniform pressure",open:true,steps:["Columns P₁ and P₂ at spacing s: the resultant P₁ + P₂ lies x̄ = P₂s/(P₁ + P₂) from column 1.","For uniform soil pressure the footing's centroid must sit at the resultant: with projection a beyond column 1, the length is L = 2(a + x̄).","Width B = (P₁ + P₂)/(L q<sub>a</sub>)."],res:"L = 2(a + x̄)<br>B = ΣP/(L qa)"}],
solved:[
{t:"Three buildings and the limits of IS 1904",level:"main",given:"(a) The kitchen: concrete frame, single footings on sand, 30 mm, and 8 mm of difference over 5 m. (b) The hall: single footings on the clay of the old pond, 190 mm. (c) The water tower on a raft 12 m wide, on clay.",req:"Which are allowed? How much difference may there be across the tower?",assume:"The values for frames with walls and for water towers in Table 1.",eq:"sinking ≤ allowed value<br>difference/distance ≤ allowed slope",
rows:[["<b>(a) Sinking</b> on sand","30 mm; allowed 60 mm","✓"],["<b>(a) Difference</b>","(8 mm)/(5000 mm) = 1/625; allowed 1/500","✓"],["<b>(b) Sinking</b> of footings on clay","190 mm; allowed 75 mm","✗"],["<b>(b) On a raft</b>","190 mm; allowed 125 mm","✗"],["<b>(c) Difference</b> across the tower","(12 000 mm)/400","30 mm"]],
answer:"The kitchen is fine on simple footings. For the hall neither footings nor a raft will do. The tower may lean by 30 mm across its raft.",meaning:"For the hall, first press the clay with a heap of earth, or use piles. For the tower, take piles, because a small tilt moves its load a lot.",mistakes:"People look only at the whole sinking. The walls crack from the difference."},
{t:"One footing for two columns",level:"main",given:"A column of 800 kN stands at the boundary, only 0.5 m of footing fit beyond it. The next one carries 1200 kN, 4 m away. Allowed: 200 kN/m².",req:"Length and width, so that the pressure is even.",assume:"The footing is stiff.",eq:"x̄ = P₂s/ΣP<br>L = 2(a + x̄)<br>B = ΣP/(Lq<sub>a</sub>)",
rows:[["<b>Centre of the loads,</b> from the first column","(1200 kN × 4 m)/(2000 kN)","2.4 m"],["<b>Length:</b> the centre must be in its middle ([[combined]])","2 × (0.5 + 2.4)","5.8 m"],["<b>Width</b>","2000/(5.8 × 200)","1.72 m, so 1.75 m"]],
answer:"5.8 m by 1.75 m.",meaning:"It reaches further out beyond the heavier column. So the ground is pressed the same everywhere.",mistakes:"People put the middle of the footing halfway between the columns. Then the heavy side is pressed more and sinks more."}],
apply:`<div class="apply">
<p><span class="tag mand">Code requires</span>IS 1904, cl. 16.3: a building may not sink more than allowed, neither as a whole nor from column to column (Table 1). The pressure that the soil can take comes from IS 6403 (cl. 18, chapter 7.2).</p>
<p><span class="tag rec">Good practice</span>The code itself calls Table 1 a guide. For an important building the designer must decide what it can bear.</p>
<p><span class="tag acad">Academic simplification</span>A calculated sinking can easily be wrong by half. So measure important buildings while they're being built and afterwards.</p></div>`,
code:[{cite:"IS 1904:2021, cl. 16.3.4, 16.3.5 and Table 1 note (page images, pp. 8–9)",kind:"mandatory",text:`<p>16.3.4: "The permissible value of settlement for different types of structures are given in Table 1." 16.3.5: "Differential settlement and/or tilt (angular distortion) of the structures shall not be more than the permissible values. The differential settlement shall be obtained by taking the difference between maximum and minimum settlement. Tilt shall be calculated by dividing the differential settlement by the distance between points of related maximum and minimum settlement." Table 1 note: "The values given in the table may be taken only as a guide and the permissible total settlement/different settlement and tilt (angular distortion) in each case should be decided as per the requirements of the designer."</p>`}],
stops:`Ground does not speak. Its "honesty" is the test data: c<sub>c</sub>, e₀, c<sub>v</sub> and a borehole log. The pond clay's warning was 190 mm, written in the consolidation calculation of 3.7.`,
practice:[
{level:"basic",q:"As per IS 1904 Table 1, the permissible maximum settlement of an isolated footing on sand for a multi-storey RC framed building with panel walls is:",o:["25 mm","50 mm","60 mm","75 mm"],a:2,w:"Table 1, row iii(a).",src:"IS 1904:2021 Table 1"},
{level:"basic",q:"Angular distortion is:",o:["Total settlement / building height","Differential settlement / distance between the points","Tilt of a column in degrees","Settlement / footing width"],a:1,w:"cl. 16.3.5."},
{level:"pre",q:"A raft is preferred over isolated footings when:",o:["The soil is very strong","Isolated footings would cover a large part of the plan, or differential settlement must be reduced","Loads are light","The water table is deep"],a:1,w:"Spread and stiffen."},
{level:"pre",q:"In a combined footing for two unequal column loads, uniform pressure requires:",o:["Equal projections beyond both columns","The centroid of the footing at the resultant of the loads","A trapezoidal shape always","The footing to be centred on the lighter column"],a:1,w:"Example 2."},
{level:"pre",q:"As per IS 1904:2021, the factor of safety against sliding of a retaining wall under dead load, imposed load and earth pressure only is at least:",o:["1.4","1.5","1.75","2.0"],a:2,w:"cl. 17.1.1.",src:"IS 1904:2021 cl. 17.1.1"},
{level:"main",ar:true,q:"Assertion (A): Permissible total settlement of rafts is larger than that of isolated footings on the same soil. Reason (R): A raft's stiffness reduces the differential settlement for a given total settlement.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"Table 1: e.g. 75 vs 125 mm on plastic clay for RC."}],
remember:["It isn't the sinking that breaks a building, but the difference between its columns.", "IS 1904 for a concrete frame with walls: single footings 60 mm on sand and 75 mm on clay, slope 1/500. Raft: 75 and 125 mm.", "One footing for two columns: its middle under the centre of the loads, L = 2(a + x̄).", "If footings would cover more than half of the ground, use a raft.", "Footings with the same pressure in daily use sink about equally."],
formulas:[["Combined footing length","L = 2(a + x̄)"],["Angular distortion","δ/L"],["Equal pressure","q_d = service load/A of the governing column"]],
relief:"The temple wall is rebuilt with weep holes, a filter and a shear key; the water tower stands on piles; the jetty's piles are encased and the bed armoured; the canal bank is regraded and drained. At dusk, without a word, an old man walks his buffaloes along the mended bank to the water.",
blessing:"Śeṣa, who bears the earth: what stands, stands on something.",
sources:["IS 1904:2021 cl. 16.3, 17.1, 18 and Table 1 (page images, pp. 7–9)","PW; Geotechnical Engineering; Shallow Foundation (class notes)","Numbers in qa/act7_checks.py"]
});
