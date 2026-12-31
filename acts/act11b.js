/* Act 11: chapters 11.5–11.8. Numbers: _build/curriculum/qa/act11_checks.py */
NAGAR.q(11,{
t:"Why did every well in the colony go dry together?",short:"Groundwater and wells",
sub:"Aquifers and their properties; Darcy's law, transmissivity, storativity; steady flow to wells: confined (Thiem) and unconfined (Dupuit); radius of influence; unsteady flow (Theis, Jacob); open wells and recuperation tests; tube wells; recharge",
builds:`<a href="#act3-q4">3.4 Darcy's law</a>`,leads:`12.1 Water sources`,
walk:{place:"The colony's tube wells",sk:"dip",why:["poor planning","climate change"],sees:"In the colony, a dozen private tube wells stand within a few metres of each other. Each pumped as hard as it could; their cones of depression overlapped, the water table fell below every pump, and they all ran dry in the same summer."},
talk:[
["n","The colony. Rusty pump heads stand in a cluster like a small forest."],
["d","Each family drilled its own well. Each well failed."],
["v","Every pumping well draws the water table down into a cone around it. Put many wells close together and their cones overlap and deepen. The aquifer gives only what its permeability, thickness and recharge allow."],
["d","So the wells were robbing each other."],
["v","Exactly. Let's compute what one well can yield, and how far its influence reaches."]],
feeling:`<p>Groundwater moves slowly through pores (Darcy, 3.4). Confined aquifers lie under impermeable layers and are pressurised; unconfined aquifers have a free water table. A pumped well creates a cone of depression; at steady state, the yield is set by the permeability, aquifer thickness, drawdown and the radius of influence. Many wells close together interfere and lower the table for all.</p>`,
voice:{who:"The aquifer speaks",text:`<p>I am a slow river under your feet. Each of you drank from me as fast as you could, and I could not flow to you fast enough. Space your wells, recharge me in the monsoon, and I will last.</p>`},
theory:`<p>This part is for looking things up. The lesson above shows where the formulas come from.</p>
<h4>Words for the layers ([[zones115]])</h4>
<ul class="plain"><li>Porosity = specific yield S<sub>y</sub> (what drains out) + specific retention S<sub>r</sub> (what clings to the grains).</li>
<li>Storativity S: water from 1 m² if the level falls by 1 m. In a confined aquifer very small, in an unconfined one about S<sub>y</sub>.</li>
<li>Transmissivity T = Kb: how well the whole layer of the thickness b carries water.</li>
<li>If the pressure reaches above the ground, the well flows by itself. That's an artesian well.</li></ul>
<h4>Pumping until the levels stay</h4>
<div class="eq">confined (Thiem): Q = 2πKb(s₁ − s₂)/ln(r₂/r₁)<br>unconfined (Dupuit): Q = πK(h₂² − h₁²)/ln(r₂/r₁)</div>
<p>s is how far the level has dropped, h the height of the water above the clay. Sichardt's R = 3000s√K is only a rough guess for unconfined aquifers. For a confined one take the R that's given.</p>
<h4>Before the levels stay, and open wells</h4>
<ul class="plain"><li>Theis: s = (Q/4πT)W(u) with u = r²S/(4Tt). W(u) is read from a table. Jacob, for u below 0.01: s = (2.303Q/4πT) log(2.25Tt/(r²S)).</li>
<li>Open well: K/A = (2.303/t) log(s₁/s₂), and it gives Q = (K/A)AH.</li>
<li>To fill the ground again: check dams, ponds, pits for roof water.</li></ul>
<p class="trap"><b>Where people slip in the exam.</b> In an unconfined aquifer the height h stands squared, not the drop. In a confined one the drop is enough. And start at the wall of the well, so take half of the width.</p>`,
deriv:[{t:"Thiem equation",open:true,steps:["At radius r, flow through a cylinder of height b: Q = 2πrbK dh/dr.","Separate: dh = (Q/2πKb)dr/r.","Integrate between r<sub>1</sub> and r<sub>2</sub>."],res:"Q = 2πKb(h_2 − h_1)/ln(r_2/r_1)"}],
solved:[
{t:"How much the sand of the colony gives",level:"main",given:"14.5 m of sand on clay, the water stands 2.2 m below the ground. 925 litres a minute are pumped. In two wells, 16 and 34 m away, the level fell by 2.45 and 1.20 m.",req:"K.",assume:"Unconfined, the levels don't change any more.",eq:"K = Q ln(r₂/r₁)/[π(h₂² − h₁²)]",
rows:[["<b>Height of the water</b> before pumping","14.5 m − 2.2 m","12.3 m"],["<b>At 16 m</b> ([[dupuit115]])","12.3 − 2.45","h₁ = 9.85 m"],["<b>At 34 m</b>","12.3 − 1.20","h₂ = 11.10 m"],["<b>Flow</b> in m³/s","925/60 000","0.01542 m³/s"],["<b>K</b>","0.01542 × ln(34/16)/[π × (11.10² − 9.85²)]","1.41 × 10⁻⁴ m/s"]],
answer:"K = 1.41 × 10⁻⁴ m/s, 12.2 m a day.",meaning:"This is good sand. It feeds a few wells far apart, but not twelve side by side.",mistakes:"People put the drops 2.45 and 1.20 into the formula. h is measured from the clay."},
{t:"Three short ones about wells",level:"pre",given:"(a) Confined aquifer, 25 m thick and 2 km wide. In two wells 2 km apart the water stands at 45 and 39.5 m, K = 30 m a day. (b) Confined, 10 m thick, K = 48 m a day, 5000 m³ a day, 12 m of drop at the well, R = 500 m. (c) An open well, 4 m wide, pumped down by 2.5 m, comes up by 1.8 m in 80 minutes. H = 3 m.",req:"(a) Flow of a day, and the level after 300 m. (b) Width of the well. (c) What it gives.",assume:"The levels don't change any more in (a) and (b).",eq:"Q = KiA<br>Q = 2πKbs/ln(R/r<sub>w</sub>)<br>K/A = (2.303/t) log(s₁/s₂)",
rows:[["<b>(a) Flow</b>","i = (45 m − 39.5 m)/(2000 m) = 0.00275; 30 m/day × 0.00275 × 25 m × 2000 m","4125 m³ a day"],["<b>(a) Level</b>","45 m − 5.5 m × (300 m)/(2000 m)","44.2 m"],["<b>(b) The logarithm</b>","(2π × 48 m/day × 10 m × 12 m)/(5000 m³/day)","ln(R/r<sub>w</sub>) = 7.24"],["<b>(b) Width</b>","(2 × 500 m)/e<sup>7.24</sup>","0.72 m"],["<b>(c) K/A,</b> 2.5 − 1.8 = 0.7 m are left ([[recup]])","(2.303/1.333) × log(2.5/0.7)","0.955 per hour"],["<b>(c) Flow</b>","0.955 × π × 4²/4 × 3","36 m³ an hour"]],
answer:"4125 m³ a day and 44.2 m, 0.72 m, 36 m³ an hour.",meaning:"(c) says how much you can take without emptying the well.",mistakes:"In (c) people put in 1.8 m, by which the water came up. What counts is what's still missing, 0.7 m."}],
apply:`<div class="apply">
<p><span class="tag rec">Good practice</span>Keep wells far enough apart. Where too much is taken, wells need a licence and a meter. And build something in every new colony that lets rain into the ground.</p>
<p><span class="tag acad">Academic simplification</span>The formulas take the same sand everywhere, without an end. Real ground has layers and borders.</p></div>`,
code:[],
stops:`The aquifer does not "fail to flow fast enough" by fatigue; Darcy's law limits flow to K × gradient × area, and overlapping cones reduce the gradient each well can create.`,
practice:[
{level:"basic",q:"Porosity equals:",o:["Specific yield only","Specific yield + specific retention","Storativity","Transmissivity/thickness"],a:1,w:"Definition."},
{level:"basic",q:"Transmissivity T =",o:["K/b","Kb","K/b²","Q/s"],a:1,w:"m²/day."},
{level:"pre",q:"Dupuit's equation applies to:",o:["Confined aquifers","Unconfined aquifers","Artesian wells only","Unsteady flow"],a:1,w:"Uses h²."},
{level:"pre",q:"An aquifer that neither stores nor transmits water is an:",o:["Aquitard","Aquiclude","Aquifuge","Aquifer"],a:2,w:"Solid rock."},
{level:"pre",q:"Jacob's method is an approximation of Theis valid for:",o:["Large u","Small u (large t)","Unconfined only","Steady flow"],a:1,w:"u < about 0.01."},
{level:"main",ar:true,q:"Assertion (A): Closely spaced wells reduce each other's yield. Reason (R): Their cones of depression overlap, increasing the drawdown at each well for the same pumping.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"Interference."}],
remember:["Porosity = specific yield + specific retention. T = K b.", "Confined: Q = 2π K b (s_1 − s_2)/ln(r_2/r_1).", "Unconfined: Q = π K (h_2² − h_1²)/ln(r_2/r_1), h from the clay upwards.", "Drops of several wells add up.", "Open well: K/A = (2.303/t) log(s_1/s_2), Q = (K/A) A H."],
formulas:[["Confined","Q = 2πKbΔs/ln(r_2/r_1)"],["Unconfined","Q = πK(h_2² − h_1²)/ln(r_2/r_1)"],["Jacob","s = (2.303Q/4πT)log(2.25Tt/r²S)"],["Recuperation","K/A = (2.303/t)log(s_1/s_2)"]],
sources:["PW; Hydrology; Well Hydraulics (class notes); HW-01 Q1–Q4 (typed key)","Numbers in qa/act11_checks.py"]
});

NAGAR.q(11,{
t:"How big must the reservoir be to last the dry months?",short:"Reservoirs and river basins",
sub:"Reservoir types and storage zones; mass curve and sequent peak: capacity and yield; firm and secondary yield; sedimentation, trap efficiency, life; multipurpose reservoirs; river basins and interlinking",
builds:`<a href="#act11-q4">11.4 Floods</a>, 2.4 Capacity from contours`,leads:`<a href="#act11-q10">11.10 Dams</a>, 10.13 Hydropower`,
walk:{photo:"a11-silted",place:"The old reservoir in the hills",sk:"weir",why:["poor planning","climate change"],sees:"The small reservoir in the hills is half full of silt: a delta of mud spreads from the inlet almost to the dam. Its live storage has shrunk to a fraction of the design; in the dry months it empties before the rains return."},
talk:[
["n","The hill reservoir, a mudflat where water once stood."],
["d","It was built to last a whole dry season."],
["v","Its size was chosen from the river's flows and the town's demand: the deficit between them over the dry months. But the river also brought silt, every monsoon, and the bare hills sent more. The reservoir lost the volume it needed."],
["d","So capacity is not a number at birth; it shrinks."],
["v","Exactly. Let's find the capacity needed, and the life it would have."]],
feeling:`<p>A reservoir stores surplus flow to meet demand in deficit periods. The required capacity is the largest cumulative deficit between demand and inflow (mass curve or sequent peak). Rivers also carry sediment, which settles in the reservoir and steadily reduces its capacity; catchment treatment slows this.</p>`,
voice:{who:"The silted reservoir speaks",text:`<p>I was made to hold a season. Every flood brought me a little of the hills, and I could not refuse it. Green the hills and flush me, or I will become a field.</p>`},
theory:`<p>This part is for looking things up. The lesson above shows how the numbers are found.</p>
<h4>The parts of a reservoir ([[zones]])</h4>
<p>From the bottom up: dead storage below the lowest outlet, live storage up to the full level, flood storage up to the highest level, and dry freeboard above it.</p>
<h4>How large must it be?</h4>
<ul class="plain"><li>Mass curve ([[mass116]]): plot all the water that has come. Where the river begins to give too little, draw a line with the slope of the demand. The largest gap is the storage.</li>
<li>Sequent peak: K<sub>t</sub> = K<sub>t−1</sub> + D<sub>t</sub> − Q<sub>t</sub>, never less than 0, over two years. The largest K<sub>t</sub> is the storage.</li>
<li>Safe yield: what you can take even in the driest time.</li></ul>
<h4>Silt</h4>
<p>Trap efficiency: the share of the silt that stays, from Brune's curve with storage/yearly inflow. Years = storage that may be lost/silt that stays in a year. It helps to plant the hills, to build check dams and to flush.</p>
<h4>One reservoir for several uses</h4>
<p>For floods it should be empty, for water supply full. A rule curve says how full it is in which month. India's large basins are those of the Ganga, Brahmaputra, Indus, Godavari, Krishna, Mahanadi, Narmada and Cauvery. Joining rivers would bring water from basins with much to basins with little.</p>
<p class="trap"><b>Where people slip in the exam.</b> The storage is the largest gap, not the need of the whole year. And the silt fills a part of the live storage too, not only the dead one.</p>`,
solved:[
{t:"How large must the lake in the hills be?",level:"main",given:"The river brings 50, 40, 30, 20, 10, 10, 20, 60, 120, 100, 80 and 60 million m³ in the twelve months. The town takes 50 each month.",req:"The storage.",assume:"Nothing dries up, and every year is the same.",eq:"K<sub>t</sub> = K<sub>t−1</sub> + D − Q<sub>t</sub>",
rows:[["<b>What's missing</b> in months 2 to 7","50 − 40, 50 − 30, 50 − 20, 50 − 10, 50 − 10, 50 − 20, in million m³","10, 20, 30, 40, 40, 30 million m³"],["<b>Together</b> ([[deficit]])","10 + 20 + 30 + 40 + 40 + 30","170 million m³"],["<b>Does it fill again?</b> Months 8 to 12 bring more","10 + 70 + 50 + 30 + 10","170 ✓"]],
answer:"170 million m³.",meaning:"In the year 600 come and 600 are needed. Without the lake half the year would still be dry.",mistakes:"People compare the whole year, find 600 − 600 = 0 and build nothing."},
{t:"How long until half of it is silt?",level:"pre",given:"100 million m³. Each year 0.5 million m³ of silt come, 90 % of it stay.",req:"The years until half is gone.",assume:"The share η that stays is always the same. ΔV is the storage that's lost, G the silt that comes in a year.",eq:"T = ΔV/(ηG)",
rows:[["<b>Silt that stays</b>","0.9 × 0.5 million m³","0.45 million m³ a year"],["<b>Years</b>","half of 100 is 50 million m³; (50 million m³)/(0.45 million m³ a year)","111 years"]],
answer:"111 years.",meaning:"If the hills lose their trees and three times as much silt comes, it's only 37 years ([[silting]]).",mistakes:"People forget the 90 %. A part of the silt runs through."}],
apply:`<div class="apply">
<p><span class="tag rec">Good practice</span>Use as many years of measured flow as you can get. Leave room for the silt, look after the hills, and measure the depth of the lake every few years (Act 2).</p>
<p><span class="tag acad">Academic simplification</span>We left out what dries up and leaks away. In hot places that's a lot.</p></div>`,
code:[],
stops:`A reservoir "refuses" nothing: settling velocity (Stokes, 10.7) drops sediment wherever the flow slows, which is everywhere in a reservoir.`,
practice:[
{level:"basic",q:"Storage below the lowest outlet is:",o:["Live storage","Dead storage","Flood storage","Surcharge"],a:1,w:"Not usable by gravity."},
{level:"basic",q:"The mass curve method gives:",o:["Flood peak","Reservoir capacity for a demand","Trap efficiency","Rainfall"],a:1,w:"Rippl."},
{level:"pre",q:"Trap efficiency of a reservoir increases with the ratio:",o:["Inflow/capacity","Capacity/annual inflow","Sediment/inflow","Depth/width"],a:1,w:"Brune's curve."},
{level:"pre",q:"Firm yield is the:",o:["Maximum flood","Demand that can be met in the driest period","Average flow","Spill"],a:1,w:"Dependable."},
{level:"pre",q:"The space between FRL and MWL is:",o:["Dead storage","Live storage","Flood (surcharge) storage","Freeboard"],a:2,w:"Zones."},
{level:"main",ar:true,q:"Assertion (A): Catchment treatment extends reservoir life. Reason (R): Vegetation and check dams reduce sediment yield from the catchment.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"Source control."}],
remember:["From the bottom: dead, live, flood storage, freeboard.", "Storage = the largest gap between what's needed and what has come.", "Sequent peak: K_t = K_{t−1} + D − Q, never below 0, over two years.", "Years = storage that may be lost/silt that stays in a year.", "Trap efficiency: from Brune's curve with storage/yearly inflow."],
formulas:[["Sequent peak","K_t = max(0, K_{t−1} + D_t − Q_t)"],["Reservoir life","T = ΔV/(η × sediment inflow)"]],
sources:["PW; Hydrology (mass curve, reservoirs) (class notes); river basins: thin PW coverage","Numbers in qa/act11_checks.py"]
});

NAGAR.q(11,{
t:"Why is the farmer's field white with salt?",short:"Irrigation water requirement and methods",
sub:"Need and methods of irrigation: surface, sprinkler, drip; water quality (salinity, SAR); soil–moisture–plant relations; depth and frequency of irrigation; duty, delta, base period; consumptive use; irrigation efficiencies; command areas",
builds:`<a href="#act11-q2">11.2 Evapotranspiration</a>`,leads:`<a href="#act11-q8">11.8 Canals</a>`,
walk:{photo:"a11-salinity",place:"A field below the canal",sk:"salt",why:["poor engineering","climate change"],sees:"Below the canal, a wheat field is patched with white crust. Its farmer flooded it every week, far beyond the crop's need; the water table rose, and in the hot months salts were drawn up and left behind."},
talk:[
["n","A field below the canal, white patches crunching underfoot."],
["d","Too much water made the land poorer?"],
["v","The crop needed only what it transpires; the rest soaked down, raised the water table, and in the heat the water rose by capillarity (10.1), evaporated, and left its salts. Irrigation must give the root zone what it lacks, and no more."],
["d","Then I must know how much the soil holds and how fast the crop drinks."],
["v","Field capacity, wilting point, root depth and consumptive use. From these, how much and how often."]],
feeling:`<p>Soil holds water between field capacity (after free drainage) and permanent wilting point (when plants can no longer extract it). The difference over the root depth is the available water; irrigation refills it before the crop is stressed. Over a season, duty (area irrigated per unit discharge) and delta (total depth) express a crop's need; efficiencies account for losses.</p>`,
voice:{who:"The salted field speaks",text:`<p>I asked for a drink, and was drowned. The water sank, the sea under me rose, and the sun drew it up through me and left the salt. Give me only what my wheat will drink.</p>`},
theory:`<p>This part is for looking things up. The lesson above explains each word.</p>
<h4>Water in the soil ([[soilwater]])</h4>
<div class="eq">to fill up: d<sub>w</sub> = (γ<sub>d</sub>/γ<sub>w</sub>)d(F<sub>c</sub> − m)<br>for the plant: (γ<sub>d</sub>/γ<sub>w</sub>)d(F<sub>c</sub> − w<sub>p</sub>)<br>days between waterings = allowed depth/daily use</div>
<p>d is the depth of the roots, m the water in the soil today, F<sub>c</sub> field capacity and w<sub>p</sub> wilting point, all as shares of the dry weight.</p>
<h4>Water for the canal</h4>
<ul class="plain"><li>Δ = 8.64B/D: delta in m, base period B in days, duty D in hectares for 1 m³/s.</li>
<li>Kor watering: the first after sowing. It decides how large the canal must be.</li>
<li>Use of the plants less useful rain = net need. Divide by the efficiency on the field, then by that of the canal.</li>
<li>Time factor: days the canal runs/days of the season. Capacity factor: average flow/largest flow.</li></ul>
<h4>Ways to water, and good water</h4>
<ul class="plain"><li>Flooding, strips, basins, furrows, sprinklers (about 80 % is used), drip (about 90 %).</li>
<li>SAR = Na/√[(Ca + Mg)/2], in milliequivalents. Up to 10 is good. Conductivity up to 250 µS/cm is good, above 2250 it can't be used.</li></ul>
<p class="trap"><b>Where people slip in the exam.</b> At the field the duty is larger than at the head of the canal, because the losses are already over. So divide by the efficiency. And the percentages of water are by weight, so multiply by γ<sub>d</sub>/γ<sub>w</sub>.</p>`,
deriv:[{t:"Duty–delta relation",open:true,steps:["1 cumec flowing for B days supplies 86 400B m³.","It irrigates D hectares = 10⁴D m².","Depth Δ = 86 400B/(10⁴D) = 8.64B/D metres."],res:"Δ = 8.64B/D"}],
solved:[
{t:"How much and how often for the wheat?",level:"main",given:"Roots 0.70 m deep, dry soil 1.3 times as heavy as water. Field capacity 28 %, wilting point 12 %, today 18 %. The field uses 5 mm a day, half of the available water may be used.",req:"How much today, and how often later.",assume:"The soil is the same all the way down.",eq:"d<sub>w</sub> = (γ<sub>d</sub>/γ<sub>w</sub>)d(F<sub>c</sub> − m)",
rows:[["<b>Today:</b> back to 28 % ([[soilwater]])","1.3 × 0.70 × (0.28 − 0.18)","0.091 m = 91 mm"],["<b>All that the plant can use</b>","1.3 × 0.70 × (0.28 − 0.12)","145.6 mm"],["<b>Half of it</b>","0.5 × 145.6","72.8 mm"],["<b>Days</b>","72.8/5","14.6, so every 14 days"]],
answer:"91 mm today, then about 70 mm every 14 days.",meaning:"The farmer gave 100 mm every week. The rest went down, lifted the water table and brought the salt.",mistakes:"People leave out the 1.3. Then the field gets a quarter too little."},
{t:"How much must the canal bring?",level:"pre",given:"(a) 50 000 ha, half of it watered in summer, duty at the field 1000 ha for 1 m³/s, 10 % are lost on the way. (b) 2000 ha: 30 % gram with 12 cm, 50 % wheat with 15 cm, both within 18 days. (c) 120 days, duty 1500.",req:"(a) Flow at the head. (b) Flow for the first watering. (c) Delta.",assume:"Gram and wheat stand in the field at the same time.",eq:"Q = A/D<br>Q = Ad/t<br>Δ = 8.64B/D",
rows:[["<b>(a) At the field</b> ([[duty117]])","25 000/1000","25 m³/s"],["<b>(a) At the head</b>","25/0.9","27.8 m³/s"],["<b>(b) Gram</b>","600 × 10 000 × 0.12/(18 × 86 400)","0.463 m³/s"],["<b>(b) Wheat</b>","1000 × 10 000 × 0.15/(18 × 86 400)","0.965 m³/s"],["<b>(b) Together</b>","0.463 + 0.965","1.43 m³/s"],["<b>(c)</b>","8.64 × 120/1500","0.69 m"]],
answer:"27.8 m³/s, 1.43 m³/s, 0.69 m.",meaning:"The first watering needs the most in the shortest time, so the canal is built for it.",mistakes:"In (a) people multiply by 0.9. Then less flows at the head than at the field."}],
apply:`<div class="apply">
<p><span class="tag rec">Good practice</span>Let farmers take water in turns and pay for what they use. Use drip and sprinklers for fruit and vegetables. And never bring water to a field without drains.</p>
<p><span class="tag acad">Academic simplification</span>We took the same moisture all the way down. In reality it changes, and salty water needs some extra for washing.</p></div>`,
code:[],
stops:`The field did not ask; the crop's demand is its consumptive use, and water beyond it percolates down, which raised the table and, through capillarity and evaporation, the salts.`,
practice:[
{level:"basic",q:"Available water in soil lies between:",o:["Saturation and FC","FC and PWP","PWP and oven-dry","Saturation and PWP"],a:1,w:"Plant-usable."},
{level:"basic",q:"Δ (m) in terms of B (days) and D (ha/cumec):",o:["8.64D/B","8.64B/D","864B/D","B/D"],a:1,w:"Derived above."},
{level:"pre",q:"Duty at the field compared with duty at the canal head:",o:["Smaller","Larger","Equal","Unrelated"],a:1,w:"Losses upstream."},
{level:"pre",q:"Most efficient irrigation method:",o:["Flooding","Furrow","Sprinkler","Drip"],a:3,w:"About 90 %."},
{level:"pre",q:"SAR measures:",o:["Salinity","Sodium hazard","Boron toxicity","pH"],a:1,w:"Na vs Ca + Mg."},
{level:"main",ar:true,q:"Assertion (A): Over-irrigation can cause salinity. Reason (R): Excess water raises the water table, and capillary rise with evaporation deposits salts in the root zone.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"The salted field."}],
remember:["To fill up: d_w = (γ_d/γ_w) d (F_c − m).", "For the plant: only the water between field capacity and wilting point.", "Δ = 8.64 B/D, in m, days and hectares for 1 m³/s.", "The first watering after sowing decides the size of the canal. Divide by the efficiency.", "SAR = Na/√[(Ca + Mg)/2]. Drip uses about 90 % of the water."],
formulas:[["Irrigation depth","d_w = (γ_d/γ_w)d(F_c − m)"],["Duty–delta","Δ = 8.64B/D"],["SAR","Na/√[(Ca + Mg)/2]"]],
sources:["PW; Irrigation; Water Requirement of Plants DPP Q9, Q10; Soil–Moisture–Plant DPP Q15 (typed keys)","Numbers in qa/act11_checks.py"]
});

NAGAR.q(11,{
t:"Why are the fields beside the canal waterlogged?",short:"Canals, lining, sediment and drainage",
sub:"Canal classification and alignment; Kennedy's and Lacey's regime theories; design procedure; lined canals; sediment transport: incipient motion, bed forms, load; waterlogging: causes, effects, prevention; drainage",
builds:`<a href="#act10-q8">10.8 Open channels</a>, <a href="#act11-q7">11.7 Requirement</a>`,leads:`<a href="#act11-q9">11.9 Headworks</a>`,
walk:{photo:"a11-waterlog",place:"Beside the main canal",sk:"sandboil",why:["poor engineering","poor planning"],sees:"Along the unlined main canal, a strip of fields a few hundred metres wide is marshy, with reeds and standing water. Seepage from the canal has raised the water table to the surface; no drains were built."},
talk:[
["n","Reeds where wheat should be, beside a brimming earthen canal."],
["d","The canal leaks into the fields?"],
["v","An unlined canal in sandy soil loses a large share of its water through its bed and banks. That water raises the table under the fields alongside. Lining and drains are the cure. And the canal's shape matters: too fast and it scours, too slow and it silts."],
["d","So a canal must be designed to neither silt nor scour."],
["v","That is regime theory: Kennedy first, then Lacey."]],
feeling:`<p>An earthen canal carrying silt reaches a 'regime' where it neither scours nor silts, with a shape set by its discharge and the sediment's size. Lacey's equations give that shape. Lined canals resist seepage and erosion and can run faster. Sediment begins to move when the bed shear exceeds a critical value (Shields). Seepage and poor drainage cause waterlogging.</p>`,
voice:{who:"The earthen canal speaks",text:`<p>I carry the river to the fields, and through my sandy bed I give a third of it to the ground beside me. The fields drown while the tail starves. Line me, and dig drains beside me.</p>`},
theory:`<p>This part is for looking things up. The lesson above goes through one whole canal.</p>
<h4>Kennedy</h4>
<p>V₀ = 0.55mD<sup>0.64</sup>, the speed at which the canal neither digs nor fills up. D is the depth, m about 1. The width you find by trying.</p>
<h4>Lacey ([[regime118]])</h4>
<div class="eq">f = 1.76√d<sub>mm</sub><br>V = (Qf²/140)<sup>1/6</sup><br>A = Q/V<br>R = 2.5V²/f<br>P = 4.75√Q<br>S = f<sup>5/3</sup>/(3340Q<sup>1/6</sup>)</div>
<p>f is the silt factor and d the size of the grains in mm. A canal in full regime has adjusted width, depth and slope. In reality it's seldom quite so.</p>
<h4>When does the bed move?</h4>
<p>τ₀/[(γ<sub>s</sub> − γ)d] = 0.056 for coarse grains (Shields), so d = 11RS. With more speed the bed shows ripples, dunes, a flat bed and antidunes ([[bed118]]). Some sand rolls along the bed, some floats.</p>
<h4>Lining and drains</h4>
<ul class="plain"><li>Concrete, tiles, bricks, stone or plastic sheets. Less leaks, the water runs faster, the canal gets smaller and needs less care.</li>
<li>Up to about 55 m³/s a triangle with a round bottom, above that a trapezium with round corners ([[lined118]]).</li>
<li>Fields get waterlogged when canals leak, when too much is watered, or when roads block the way out. What helps: lining, drains beside the canal, pipes under the field, and pumping ground water.</li></ul>
<p class="trap"><b>Where people slip in the exam.</b> P = 4.75√Q doesn't depend on the silt. In f = 1.76√d the size d is in mm. And Kennedy says nothing about the width.</p>`,
solved:[
{t:"The main canal after Lacey",level:"main",given:"30 m³/s, grains of 0.32 mm.",req:"Silt factor, speed, area, R, P and slope.",assume:"The canal has shaped itself.",eq:"f = 1.76√d<br>V = (Qf²/140)<sup>1/6</sup><br>R = 2.5V²/f<br>P = 4.75√Q<br>S = f<sup>5/3</sup>/(3340Q<sup>1/6</sup>)",
rows:[["<b>Silt factor,</b> d in mm","1.76 × √0.32","0.996"],["<b>Speed</b>","((30 × 0.996²)/140)<sup>1/6</sup>","0.773 m/s"],["<b>Area</b>","(30 m³/s)/(0.773 m/s)","38.8 m²"],["<b>R</b>","(2.5 × 0.773²)/0.996","1.50 m"],["<b>Wet edge</b> ([[lacey]])","4.75 × √30","26.0 m"],["<b>Slope</b>","0.996<sup>5/3</sup>/(3340 × 30<sup>1/6</sup>)","1 in 5930"],["<b>Check:</b> R once more, from the area","38.8/26.0","1.49 m ✓"]],
answer:"P = 26 m, R = 1.5 m, 0.77 m/s, 1 m of fall in 5.9 km.",meaning:"That's the canal in [[regime118]], 22 m wide and 1.7 m deep.",mistakes:"People put d in metres. Then f is 30 times too small."},
{t:"Kennedy's speed",level:"basic",given:"2 m deep, m = 1.",req:"V₀.",assume:"A canal like those in Punjab.",eq:"V₀ = 0.55mD<sup>0.64</sup>",
rows:[["<b>Speed</b>","0.55 × 1 × 2<sup>0.64</sup>","0.86 m/s"]],
answer:"0.86 m/s.",meaning:"Faster water digs, slower water drops its silt ([[silt]]).",mistakes:"People take the width for D. It's the depth."}],
apply:`<div class="apply">
<p><span class="tag rec">Good practice</span>Line the canal where the soil lets water through. Dig drains beside it, keep the pipes under roads open, and watch the water table.</p>
<p><span class="tag acad">Academic simplification</span>Kennedy and Lacey measured canals in the plains of the north. In other soils their numbers don't fit.</p></div>`,
code:[],
stops:`The canal does not "give" its water; seepage is Darcy flow through its bed (3.4), proportional to permeability and head.`,
practice:[
{level:"basic",q:"Lacey's silt factor f =",o:["1.76√d<sub>mm</sub>","0.55mD<sup>0.64</sup>","4.75√Q","2.5V²/R"],a:0,w:"Regime."},
{level:"basic",q:"Lacey's wetted perimeter P =",o:["4.75√Q","2.5√Q","Q<sup>1/6</sup>","1.76√Q"],a:0,w:"Independent of silt."},
{level:"pre",q:"Kennedy's critical velocity ratio m is:",o:["V/V<sub>0</sub>","V<sub>0</sub>/D","D/B","f/d"],a:0,w:"Actual/critical."},
{level:"pre",q:"A main cause of waterlogging in canal commands:",o:["Drip irrigation","Seepage from unlined canals","Low rainfall","Deep water tables"],a:1,w:"Recharge."},
{level:"pre",q:"Antidunes form when the Froude number is:",o:["Very low","Near or above 1","Zero","Negative"],a:1,w:"Upper regime."},
{level:"main",ar:true,q:"Assertion (A): Lined canals can be designed for higher velocities than unlined ones. Reason (R): The lining resists erosion of the boundary.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"Smaller section."}],
remember:["Kennedy: V_0 = 0.55 m D^0.64.", "Lacey: f = 1.76 √d (d in mm), V = (Q f²/140)^(1/6), R = 2.5 V²/f.", "Lacey: P = 4.75 √Q, S = f^(5/3)/(3340 Q^(1/6)).", "Grains begin to move at 0.056 (Shields), about d = 11 R S.", "Waterlogged field: line the canal, dig drains, pump ground water."],
formulas:[["Kennedy","V_0 = 0.55mD^0.64"],["Lacey velocity","V = (Qf²/140)^1/6"],["Lacey perimeter","P = 4.75√Q"],["Lacey slope","S = f^5/3/(3340Q^1/6)"]],
sources:["PW; Irrigation; Canal Design, Sediment Transport and Lined Canals (class notes, DPP)","Numbers in qa/act11_checks.py"]
});
