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
theory:`<h4>Aquifer properties</h4>
<p>Porosity n = specific yield S<sub>y</sub> + specific retention S<sub>r</sub>. Storativity S (confined, small: 10⁻⁵–10⁻³; unconfined ≈ S<sub>y</sub>). Transmissivity T = Kb. Types: confined, unconfined, perched; aquiclude, aquitard, aquifuge. Artesian (flowing) wells where the piezometric surface is above ground.</p>
<h4>Steady flow to wells</h4>
<div class="eq">Confined (Thiem): Q = 2πKb(s<sub>1</sub> − s<sub>2</sub>)/ln(r<sub>2</sub>/r<sub>1</sub>)<br>Unconfined (Dupuit): Q = πK(h<sub>2</sub>² − h<sub>1</sub>²)/ln(r<sub>2</sub>/r<sub>1</sub>)</div>
<p>Radius of influence: Sichardt's R = 3000s√K (s at the well in m, K in m/s) is a rough empirical estimate for unconfined aquifers only. Don't use it for a confined aquifer, or to find K or s; take the R that is given. Specific capacity Q/s. Well losses (turbulent) add to aquifer drawdown.</p>
<h4>Unsteady flow and tests</h4>
<p>Theis: s = (Q/4πT)W(u), u = r²S/(4Tt); Jacob's approximation for small u: s = (2.303Q/4πT)log(2.25Tt/r²S). Open wells: recuperation test, K/A = (2.303/t)log(s<sub>1</sub>/s<sub>2</sub>), yield Q = (K/A)AH. Tube wells: strainer, slotted pipes, gravel pack, development. Recharge: check dams, percolation tanks, recharge wells, rooftop harvesting.</p>
<p class="trap"><b>Exam traps.</b> Unconfined uses h², confined uses drawdown s. Specific yield + specific retention = porosity. Interference adds drawdowns (superposition in confined aquifers).</p>`,
deriv:[{t:"Thiem equation",open:true,steps:["At radius r, flow through a cylinder of height b: Q = 2πrbK dh/dr.","Separate: dh = (Q/2πKb)dr/r.","Integrate between r<sub>1</sub> and r<sub>2</sub>."],res:"Q = 2πKb(h_2 − h_1)/ln(r_2/r_1)"}],
solved:[
{t:"How much the colony's sand can give (PW sheet)",level:"main",given:"Sand stratum 14.5 m thick over clay; water table 2.2 m below ground; pumping 925 L/min; observation wells at 16 m and 34 m show drawdowns 2.45 m and 1.20 m.",req:"Permeability.",assume:"Unconfined, steady (Dupuit).",eq:"K = Q ln(r<sub>2</sub>/r<sub>1</sub>)/[π(h<sub>2</sub>² − h<sub>1</sub>²)]",rows:[["Saturated thickness","14.5 − 2.2","12.3 m"],["h<sub>1</sub>, h<sub>2</sub>","12.3 − 2.45; 12.3 − 1.20","9.85, 11.10 m"],["Q","925/60 000","0.01542 m³/s"],["K","0.01542 × ln(34/16)/[π × 26.19]","1.41 × 10⁻⁴ m/s = 12.2 m/day"]],answer:"K ≈ 12.2 m/day (PW key).",meaning:"A medium sand: good for a few well-spaced wells, not a forest of them.",mistakes:"Using drawdowns instead of heads in Dupuit's formula."},
{t:"Three more PW well numbers",level:"pre",given:"(a) Confined aquifer 25 m thick, 2 km wide; heads 45 and 39.5 m in wells 2 km apart; K = 30 m/day. (b) Confined aquifer 10 m thick, K = 48 m/day, Q = 5000 m³/day, drawdown at well 12 m, R = 500 m. (c) Open well depressed 2.5 m recuperates 1.8 m in 80 min; well 4 m diameter, working head 3 m.",req:"(a) Daily flow and head 300 m downstream; (b) well diameter; (c) yield.",assume:"Steady flow.",eq:"Darcy: Q = K i A<br>Thiem: Q = 2π K b (h₂ − h₁)/ln(r₂/r₁)<br>recovery test: K/A = (2.303/t) log(s₁/s₂)",rows:[["(a) Q","30 × 25 × (5.5/2000) × 2000","4125 m³/day"],["(a) head","45 − 5.5 × 300/2000","44.18 m"],["(b) ln(R/r<sub>w</sub>)","2π × 48 × 10 × 12/5000","7.24 → r<sub>w</sub> = 0.36 m, D = 0.72 m"],["(c) K/A","(2.303/1.333)log(2.5/0.7)","0.955 per hour"],["(c) Q","0.955 × 12.57 × 3","36 m³/h = 10 L/s"]],answer:"4125 m³/day and 44.18 m; 0.72 m; 10 L/s (PW keys).",meaning:"(c): an open well's yield comes from how fast it refills.",mistakes:"(c) using the recuperated 1.8 m instead of the residual 0.7 m."}],
apply:`<div class="apply">
<p><span class="tag rec">Good practice</span>Minimum spacing between tube wells; licensing and metering of groundwater use where it is overdrawn (CGWB guidance); recharge structures in every new layout.</p>
<p><span class="tag acad">Academic simplification</span>Homogeneous, isotropic aquifers of infinite extent; real ones are layered and bounded.</p></div>`,
code:[],
stops:`The aquifer does not "fail to flow fast enough" by fatigue; Darcy's law limits flow to K × gradient × area, and overlapping cones reduce the gradient each well can create.`,
practice:[
{level:"basic",q:"Porosity equals:",o:["Specific yield only","Specific yield + specific retention","Storativity","Transmissivity/thickness"],a:1,w:"Definition."},
{level:"basic",q:"Transmissivity T =",o:["K/b","Kb","K/b²","Q/s"],a:1,w:"m²/day."},
{level:"pre",q:"Dupuit's equation applies to:",o:["Confined aquifers","Unconfined aquifers","Artesian wells only","Unsteady flow"],a:1,w:"Uses h²."},
{level:"pre",q:"An aquifer that neither stores nor transmits water is an:",o:["Aquitard","Aquiclude","Aquifuge","Aquifer"],a:2,w:"Solid rock."},
{level:"pre",q:"Jacob's method is an approximation of Theis valid for:",o:["Large u","Small u (large t)","Unconfined only","Steady flow"],a:1,w:"u < about 0.01."},
{level:"main",ar:true,q:"Assertion (A): Closely spaced wells reduce each other's yield. Reason (R): Their cones of depression overlap, increasing the drawdown at each well for the same pumping.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"Interference."}],
remember:["n = S_y + S_r; T = Kb.","Thiem Q = 2πKb(s_1 − s_2)/ln(r_2/r_1).","Dupuit Q = πK(h_2² − h_1²)/ln(r_2/r_1).","Theis/Jacob for unsteady.","Recuperation K/A = (2.303/t)log(s_1/s_2)."],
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
theory:`<h4>Storage zones</h4>
<p>Dead storage (below the lowest outlet), live (useful) storage between minimum and full reservoir level, flood storage (surcharge) above FRL up to the maximum water level, and freeboard above.</p>
<h4>Capacity and yield</h4>
<ul class="plain"><li>Mass curve (Rippl): plot cumulative inflow; draw demand lines tangent at peaks; the largest vertical gap to the next trough is the storage needed.</li>
<li>Sequent peak: K<sub>t</sub> = max(0, K<sub>t−1</sub> + D<sub>t</sub> − Q<sub>t</sub>) over two cycles; capacity = max K.</li>
<li>Firm (safe) yield: maximum demand met in the driest period; secondary yield above it.</li></ul>
<h4>Sedimentation</h4>
<p>Trap efficiency (Brune's curve, versus capacity/inflow ratio); density of deposits; life = capacity to be lost/annual trapped sediment. Control: catchment treatment, check dams, sluicing and flushing, density-current venting.</p>
<h4>Multipurpose reservoirs and basins</h4>
<p>Conflicts (flood cushion vs conservation storage; irrigation vs power timing); rule curves. India's major basins (Ganga, Brahmaputra, Indus, Godavari, Krishna, Mahanadi, Narmada, Cauvery and others); interlinking of rivers transfers surplus to deficit basins (concept; thin PW coverage).</p>
<p class="trap"><b>Exam traps.</b> Capacity from the mass curve is the largest deficit, not the total annual demand. Dead storage also absorbs sediment.</p>`,
solved:[
{t:"Sizing the hill reservoir (sequent peak)",level:"main",given:"Monthly inflows (units of 10⁶ m³): 50, 40, 30, 20, 10, 10, 20, 60, 120, 100, 80, 60; constant demand 50 per month.",req:"Storage needed.",assume:"Losses ignored; the year repeats.",eq:"K<sub>t</sub> = max(0, K<sub>t−1</sub> + D − Q<sub>t</sub>)",rows:[["Deficits, months 2–7","10, 20, 30, 40, 40, 30","running total"],["Maximum K","10 + 20 + 30 + 40 + 40 + 30","170 × 10⁶ m³"],["Refill","surpluses months 8–12 (10 + 70 + 50 + 30 + 10)","170 ✓ the reservoir refills each year"]],answer:"170 million m³ of live storage.",meaning:"Annual inflow is 600 and demand 600: without storage, half the year would be dry.",mistakes:"Taking total inflow minus demand (zero) as the storage."},
{t:"How long before the silt takes half?",level:"pre",given:"Capacity 100 × 10⁶ m³; sediment inflow 0.5 × 10⁶ m³ per year; trap efficiency 90 %.",req:"Years to lose half the capacity.",assume:"Constant trap efficiency.",eq:"Life = lost volume/(trapped per year)",rows:[["Trapped per year","0.9 × 0.5","0.45 × 10⁶ m³"],["Years","50/0.45","111"]],answer:"About 111 years (shorter in reality, as trap efficiency changes and bare hills raise the inflow).",meaning:"Catchment treatment buys reservoir life.",mistakes:"Ignoring trap efficiency."}],
apply:`<div class="apply">
<p><span class="tag rec">Good practice</span>Size reservoirs with long synthetic or observed flow series; allot dead storage for sediment; treat the catchment; periodic capacity surveys (bathymetry, Act 2).</p>
<p><span class="tag acad">Academic simplification</span>Evaporation and seepage losses are omitted here; in hot regions they are significant.</p></div>`,
code:[],
stops:`A reservoir "refuses" nothing: settling velocity (Stokes, 10.7) drops sediment wherever the flow slows, which is everywhere in a reservoir.`,
practice:[
{level:"basic",q:"Storage below the lowest outlet is:",o:["Live storage","Dead storage","Flood storage","Surcharge"],a:1,w:"Not usable by gravity."},
{level:"basic",q:"The mass curve method gives:",o:["Flood peak","Reservoir capacity for a demand","Trap efficiency","Rainfall"],a:1,w:"Rippl."},
{level:"pre",q:"Trap efficiency of a reservoir increases with the ratio:",o:["Inflow/capacity","Capacity/annual inflow","Sediment/inflow","Depth/width"],a:1,w:"Brune's curve."},
{level:"pre",q:"Firm yield is the:",o:["Maximum flood","Demand that can be met in the driest period","Average flow","Spill"],a:1,w:"Dependable."},
{level:"pre",q:"The space between FRL and MWL is:",o:["Dead storage","Live storage","Flood (surcharge) storage","Freeboard"],a:2,w:"Zones."},
{level:"main",ar:true,q:"Assertion (A): Catchment treatment extends reservoir life. Reason (R): Vegetation and check dams reduce sediment yield from the catchment.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"Source control."}],
remember:["Zones: dead, live, flood, freeboard.","Capacity = max cumulative deficit (mass curve, sequent peak).","K_t = max(0, K_{t−1} + D − Q).","Life = lost volume/trapped sediment per year.","Brune: trap efficiency vs C/I."],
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
theory:`<h4>Methods and quality</h4>
<p>Surface (flooding, border strip, check basin, furrow), sprinkler (efficiency about 70–80 %), drip (about 90 %), subsurface. Water quality: salinity (EC classes C1–C4), sodium hazard SAR = Na/√[(Ca + Mg)/2] (meq/L) (classes S1–S4), boron toxicity.</p>
<h4>Soil–moisture–plant</h4>
<div class="eq">Depth of water to refill: d<sub>w</sub> = (γ<sub>d</sub>/γ<sub>w</sub>)d(F<sub>c</sub> − m)<br>available water = (γ<sub>d</sub>/γ<sub>w</sub>)d(F<sub>c</sub> − w<sub>p</sub>)<br>frequency = readily available water/consumptive use per day</div>
<h4>Crop water requirement</h4>
<ul class="plain"><li>Duty D (ha/cumec), delta Δ (depth), base period B (days): Δ = 8.64B/D (m with B in days, D in ha/cumec).</li>
<li>Kor period and kor depth: the critical first watering after sowing.</li>
<li>Consumptive use (ET) by Blaney–Criddle C<sub>u</sub> = kΣ(p(1.8t + 32)/100) inches (or metric form), Penman; effective rainfall; net irrigation requirement = C<sub>u</sub> − effective rain; field and gross requirements divide by efficiencies.</li>
<li>Efficiencies: conveyance, application, storage, distribution.</li>
<li>Areas: GCA, CCA (culturable), ICA; intensity of irrigation; time factor (days canal runs/days in the period) and capacity factor (mean/maximum discharge).</li></ul>
<p class="trap"><b>Exam traps.</b> Duty increases downstream along the canal as losses are left behind (duty at field &gt; duty at head). Δ = 8.64B/D in metres.</p>`,
deriv:[{t:"Duty–delta relation",open:true,steps:["1 cumec flowing for B days supplies 86 400B m³.","It irrigates D hectares = 10⁴D m².","Depth Δ = 86 400B/(10⁴D) = 8.64B/D metres."],res:"Δ = 8.64B/D"}],
solved:[
{t:"How much and how often for the wheat",level:"main",given:"Root zone 0.70 m; dry density 1.3; field capacity 28 %, wilting point 12 %; present moisture 18 %; consumptive use 5 mm/day; irrigate at 50 % depletion of available water.",req:"Depth to bring the soil to field capacity now; available water; interval.",assume:"Uniform root zone.",eq:"d<sub>w</sub> = (γ<sub>d</sub>/γ<sub>w</sub>)d(F<sub>c</sub> − m)",rows:[["Now","1.3 × 0.70 × (0.28 − 0.18)","91 mm (PW key)"],["Available water","1.3 × 0.70 × (0.28 − 0.12)","145.6 mm"],["Readily available (50 %)","0.5 × 145.6","72.8 mm"],["Interval","72.8/5","about 14.5 days"]],answer:"91 mm now; then about 73 mm every 14–15 days.",meaning:"The farmer's weekly flooding gave several times that: the excess raised the water table and salted the field.",mistakes:"Using volumetric water content where gravimetric is given (multiply by γ<sub>d</sub>/γ<sub>w</sub>)."},
{t:"Discharge for the command (PW sheet)",level:"pre",given:"(a) CCA 50 000 ha, kharif intensity 50 %, duty at field 1000 ha/cumec, transmission loss 10 %. (b) CCA 2000 ha: gram 30 % (kor 18 days, 12 cm), wheat 50 % (kor 18 days, 15 cm). (c) Crop base period 120 days, duty 1500 ha/cumec.",req:"(a) Head discharge; (b) kor discharge; (c) delta.",assume:"As given.",eq:"Q = A/D<br>Q = Ad/t<br>Δ = 8.64B/D",rows:[["(a)","25 000/1000/0.9","27.78 m³/s"],["(b) gram","600 ha × 0.12 m/(18 × 86 400 s)","0.463 m³/s"],["(b) wheat","1000 ha × 0.15 m/(18 × 86 400 s)","0.965 m³/s"],["(b) total","0.463 + 0.965","1.428 m³/s"],["(c) Δ","8.64 × 120/1500","0.691 m"]],answer:"27.78; 1.428 m³/s (PW keys); Δ = 69 cm.",meaning:"Kor watering sets the canal's peak capacity.",mistakes:"(a) multiplying instead of dividing by efficiency."}],
apply:`<div class="apply">
<p><span class="tag rec">Good practice</span>Volumetric water pricing and rotational supply (warabandi); drip and sprinkler for high-value crops; drainage with every irrigation project.</p>
<p><span class="tag acad">Academic simplification</span>Uniform root-zone moisture; real profiles vary, and salinity needs a leaching requirement.</p></div>`,
code:[],
stops:`The field did not ask; the crop's demand is its consumptive use, and water beyond it percolates down, which raised the table and, through capillarity and evaporation, the salts.`,
practice:[
{level:"basic",q:"Available water in soil lies between:",o:["Saturation and FC","FC and PWP","PWP and oven-dry","Saturation and PWP"],a:1,w:"Plant-usable."},
{level:"basic",q:"Δ (m) in terms of B (days) and D (ha/cumec):",o:["8.64D/B","8.64B/D","864B/D","B/D"],a:1,w:"Derived above."},
{level:"pre",q:"Duty at the field compared with duty at the canal head:",o:["Smaller","Larger","Equal","Unrelated"],a:1,w:"Losses upstream."},
{level:"pre",q:"Most efficient irrigation method:",o:["Flooding","Furrow","Sprinkler","Drip"],a:3,w:"About 90 %."},
{level:"pre",q:"SAR measures:",o:["Salinity","Sodium hazard","Boron toxicity","pH"],a:1,w:"Na vs Ca + Mg."},
{level:"main",ar:true,q:"Assertion (A): Over-irrigation can cause salinity. Reason (R): Excess water raises the water table, and capillary rise with evaporation deposits salts in the root zone.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"The salted field."}],
remember:["d_w = (γ_d/γ_w)d(F_c − m).","Available water: FC − PWP.","Δ = 8.64B/D.","Kor period sets peak demand.","SAR = Na/√[(Ca + Mg)/2]; drip ≈ 90 %."],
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
theory:`<h4>Kennedy (1895)</h4>
<p>Critical (non-silting, non-scouring) velocity V<sub>0</sub> = 0.55mD<sup>0.64</sup> (m critical velocity ratio, D depth); design by trial with Kutter's/Manning's equation for the slope.</p>
<h4>Lacey's regime theory</h4>
<div class="eq">f = 1.76√d<sub>mm</sub><br>V = (Qf²/140)<sup>1/6</sup><br>A = Q/V<br>R = 2.5V²/f<br>P = 4.75√Q<br>S = f<sup>5/3</sup>/(3340Q<sup>1/6</sup>)</div>
<p>Initial vs final regime; true regime rarely achieved in practice.</p>
<h4>Lining</h4>
<p>Types: concrete (cast in situ, precast tiles), brick, stone, asphalt, soil-cement, geomembranes. Benefits: seepage reduction, waterlogging prevention, higher velocity (smaller section), lower maintenance. Economics: savings in water vs cost; design sections (triangular with rounded bottom for small, trapezoidal for larger flows).</p>
<h4>Sediment transport</h4>
<p>Incipient motion: Shields parameter τ<sub>0</sub>/[(γ<sub>s</sub> − γ)d] ≈ 0.056 for coarse grains; bed forms (ripples, dunes, flat bed, antidunes) with Froude number; bed load (Du Boys, Meyer-Peter Müller) and suspended load (Rouse).</p>
<h4>Waterlogging and drainage</h4>
<p>Causes: canal seepage, over-irrigation, poor natural drainage, obstruction of drains by roads and railways. Effects: salinity and alkalinity, crop loss, malaria. Remedies: lining, intercepting drains, surface and tile drains (spacing by Hooghoudt's or ellipse equation), conjunctive use of groundwater, leaching for reclamation.</p>
<p class="trap"><b>Exam traps.</b> Lacey's P = 4.75√Q is independent of silt. Kennedy's theory ignores width (B/D ratio) and silt grade except through m. Regime implies loose boundary and sediment-charged flow.</p>`,
solved:[
{t:"Designing the main canal (Lacey)",level:"main",given:"Q = 30 m³/s; silt d = 0.32 mm.",req:"f, V, A, R, P, S.",assume:"Lacey's regime equations.",eq:"f = 1.76 √d (d in mm)<br>V = (Q f²/140)<sup>(1/6)</sup><br>A = Q/V<br>P = 4.75 √Q<br>R = 2.5 V²/f<br>S = f<sup>(5/3)</sup>/(3340 Q<sup>(1/6)</sup>)",rows:[["f","1.76√0.32","0.996"],["V","(30 × 0.996²/140)<sup>1/6</sup>","0.773 m/s"],["A","30/0.773","38.8 m²"],["R","2.5 × 0.773²/0.996","1.50 m"],["P","4.75√30","26.0 m"],["S","0.996<sup>5/3</sup>/(3340 × 30<sup>1/6</sup>)","1 in 5930"]],answer:"Wetted perimeter 26 m, hydraulic mean depth 1.5 m, slope about 1 in 5900, velocity 0.77 m/s.",meaning:"An earthen canal in this sand: lining it would let a smaller, faster section carry the same flow with far less seepage.",mistakes:"Using d in metres in f = 1.76√d."},
{t:"Kennedy's critical velocity",level:"basic",given:"Depth 2 m; m = 1.0.",req:"V<sub>0</sub>.",assume:"Kennedy.",eq:"V<sub>0</sub> = 0.55mD<sup>0.64</sup>",rows:[["V<sub>0</sub>","0.55 × 2<sup>0.64</sup>","0.86 m/s"]],answer:"0.86 m/s.",meaning:"Faster scours, slower silts.",mistakes:"Using total width."}],
apply:`<div class="apply">
<p><span class="tag rec">Good practice</span>Line main canals in permeable soils; intercepting drains along the canal; maintain cross-drainage under roads; monitor the water table.</p>
<p><span class="tag acad">Academic simplification</span>Regime equations are empirical (Indo-Gangetic alluvium); other sediments need sediment-transport design.</p></div>`,
code:[],
stops:`The canal does not "give" its water; seepage is Darcy flow through its bed (3.4), proportional to permeability and head.`,
practice:[
{level:"basic",q:"Lacey's silt factor f =",o:["1.76√d<sub>mm</sub>","0.55mD<sup>0.64</sup>","4.75√Q","2.5V²/R"],a:0,w:"Regime."},
{level:"basic",q:"Lacey's wetted perimeter P =",o:["4.75√Q","2.5√Q","Q<sup>1/6</sup>","1.76√Q"],a:0,w:"Independent of silt."},
{level:"pre",q:"Kennedy's critical velocity ratio m is:",o:["V/V<sub>0</sub>","V<sub>0</sub>/D","D/B","f/d"],a:0,w:"Actual/critical."},
{level:"pre",q:"A main cause of waterlogging in canal commands:",o:["Drip irrigation","Seepage from unlined canals","Low rainfall","Deep water tables"],a:1,w:"Recharge."},
{level:"pre",q:"Antidunes form when the Froude number is:",o:["Very low","Near or above 1","Zero","Negative"],a:1,w:"Upper regime."},
{level:"main",ar:true,q:"Assertion (A): Lined canals can be designed for higher velocities than unlined ones. Reason (R): The lining resists erosion of the boundary.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"Smaller section."}],
remember:["Kennedy V_0 = 0.55mD^0.64.","Lacey: f = 1.76√d, V = (Qf²/140)^1/6, R = 2.5V²/f, P = 4.75√Q, S = f^5/3/(3340Q^1/6).","Lining: seepage, velocity, maintenance.","Shields ≈ 0.056 (coarse).","Waterlogging: drains, lining, conjunctive use."],
formulas:[["Kennedy","V_0 = 0.55mD^0.64"],["Lacey velocity","V = (Qf²/140)^1/6"],["Lacey perimeter","P = 4.75√Q"],["Lacey slope","S = f^5/3/(3340Q^1/6)"]],
sources:["PW; Irrigation; Canal Design, Sediment Transport and Lined Canals (class notes, DPP)","Numbers in qa/act11_checks.py"]
});
