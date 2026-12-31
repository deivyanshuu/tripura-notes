/* Act 10: chapters 10.11–10.13. Numbers: _build/curriculum/qa/act10_checks.py */
NAGAR.q(10,{
t:"Why did the mill's water wheel stop turning?",short:"Impact of jets and turbines",
sub:"Force of a jet on plates and vanes; work and efficiency; impulse and reaction turbines; Pelton wheel; Francis and Kaplan; draft tube; specific speed and unit quantities; model laws; characteristic curves; cavitation and Thoma's σ",
builds:`<a href="#act10-q4">10.4 Momentum</a>, <a href="#act10-q5">10.5 Models</a>`,leads:`<a href="#act10-q13">10.13 Hydropower</a>`,
walk:{photo:"a10-pelton",place:"The old flour mill on the stream",sk:"bicycle",why:["poor engineering","climate change"],sees:"The old mill's little Pelton wheel stands still, several of its buckets worn thin and two cracked off. The nozzle was replaced with a larger one to get more power in a dry year; the wheel was overspeeded and its buckets eroded by silty water."},
talk:[
["n","The old mill. Deivyanshuu spins the wheel by hand; it wobbles where buckets are missing."],
["d","Water hits the cups and pushes the wheel. Why can't a bigger jet give more power?"],
["v","The power is in the jet's speed and flow; the wheel takes it by turning the water back on itself. It takes the most when the cups move at about half the jet's speed. A bigger jet from the same head carried more silt and more force than the buckets were built for, and the wrong speed wasted it."],
["d","So turbines are chosen for their head and flow."],
["v","Through one number: the specific speed. Let's take the jet first."]],
feeling:`<p>A jet striking a vane exerts a force equal to the rate of change of its momentum. A moving vane does work; a series of vanes on a wheel (Pelton) catches the whole jet. Impulse turbines (Pelton) use high heads and small flows; reaction turbines (Francis, Kaplan) run full of water under pressure, suit medium and low heads with larger flows, and need a draft tube. Specific speed tells which type fits a site.</p>`,
voice:{who:"The Pelton wheel speaks",text:`<p>I turned the jet back on itself a hundred times a second and gave its strength to the millstone. They gave me a fatter jet full of silt, and I wore my cups thin running at the wrong speed. Give me clean water and my own speed.</p>`},
theory:`<p>This part is for looking things up. The lesson above shows where the formulas come from.</p>
<h4>Jets on plates ([[jets1011]])</h4>
<ul class="plain"><li>Plate that stands still: F = ρaV². At an angle: ρaV² sin θ, at a right angle to the plate.</li>
<li>One plate that moves away: F = ρa(V − u)². Many plates on a wheel: F = ρaV(V − u), best at u = V/2 with 50 %.</li>
<li>Many cups that turn the water back to the angle β: F = ρaV(V − u)(1 + k cos β), k for the friction on the cup.</li>
<li>Power of the jet: ½ρaV³.</li></ul>
<h4>Turbines</h4>
<ul class="plain"><li>Pelton: V = 0.98√(2gH), cups at 0.43 to 0.47√(2gH), wheel at least 11 to 14 times as wide as the jet.</li>
<li>Francis: the water comes from the side and leaves along the shaft. Kaplan: a propeller whose blades can be turned.</li>
<li>Euler: height used = (V<sub>w1</sub>u₁ − V<sub>w2</sub>u₂)/g ([[tri1011]]).</li>
<li>Draft tube: turns speed back into pressure, so the wheel can stand above the water ([[draft1011]]).</li></ul>
<h4>Which one, and how large?</h4>
<ul class="plain"><li>N<sub>s</sub> = N√P/H<sup>5/4</sup> with P in kW: Pelton about 10 to 50, Francis 60 to 300, Kaplan 300 to 1000.</li>
<li>The same turbine under another height: N/√H, Q/√H and P/H<sup>3/2</sup> stay the same.</li>
<li>The same shape in another size: Q is like ND³, H like N²D², P like N³D⁵.</li>
<li>Against boiling: Thoma's σ = (H<sub>a</sub> − H<sub>v</sub> − H<sub>s</sub>)/H must be larger than the critical value.</li></ul>
<p class="trap"><b>Where people slip in the exam.</b> One plate that moves away gets (V − u)², a wheel V(V − u), because on a wheel no water is lost. And N<sub>s</sub> of a turbine has the power in it, that of a pump the flow.</p>`,
deriv:[{t:"Best speed of a Pelton wheel",open:true,steps:["Work per second per unit weight: (V − u)(1 + k cos β)u/g.","Divide by the jet's kinetic energy V²/2g: η = 2u(V − u)(1 + k cos β)/V².","dη/du = 0 → V − 2u = 0."],res:"u = V/2, η_max = (1 + k cos β)/2"}],
solved:[
{t:"The wheel of the mill, calculated again",level:"main",given:"H = 300 m, C<sub>v</sub> = 0.98. The cups turn the water back to β = 15°. 5000 kW at 500 turns a minute.",req:"The speed of the jet, the best speed of the cups, the best efficiency and N<sub>s</sub>.",assume:"No friction on the cups.",eq:"V = C<sub>v</sub>√(2gH)<br>η = (1 + cos β)/2<br>N<sub>s</sub> = N√P/H<sup>5/4</sup>",
rows:[["<b>Jet</b>","0.98 × √(2 × 9.81 m/s² × 300 m)","75.2 m/s"],["<b>Cups:</b> half of it ([[wheel]])","75.2/2","37.6 m/s"],["<b>Best efficiency</b>","(1 + cos 15°)/2","98 %"],["<b>Specific speed</b>","500 × √5000/300<sup>1.25</sup>","28: Pelton"]],
answer:"75 m/s, cups at 37.6 m/s, 98 %, N<sub>s</sub> = 28.",meaning:"Choose the wheel so wide that its cups move at half the speed of the jet: 37.6 × 60/(π × 500) = 1.44 m.",mistakes:"People make the wheel as fast as the jet. Then the water doesn't press on the cups at all."},
{t:"Six short ones",level:"pre",given:"(a) Oil jet, S = 0.7, 10 m/s, 0.03 m², on a plate that stands still. (b) Water, 20 m/s, 0.01 m², on one plate that moves away at 10 m/s. (c) Jet of 120 mm at 40 m/s. (d) A turbine gives 800 kW at 500 m, now 250 m. (e) 0.15 m³/s at 300 m. (f) The turbine uses 90 m at 90 % efficiency, the lake is 150 m higher.",req:"(a) Force. (b) Force. (c) Power. (d) Power. (e) Unit flow. (f) Loss in the pipe.",assume:"In (d) the same turbine works in the same way.",eq:"F = ρaV²<br>F = ρa(V − u)²<br>P = ½ρaV³<br>P<sub>u</sub> = P/H<sup>3/2</sup><br>Q<sub>u</sub> = Q/√H",
rows:[["<b>(a)</b>","700 kg/m³ × 0.03 m² × (10 m/s)²","2100 N"],["<b>(b)</b>","1000 kg/m³ × 0.01 m² × (20 m/s − 10 m/s)²","1000 N"],["<b>(c)</b>","area: (π/4) × (0.12 m)² = 0.0113 m²; ½ × 1000 kg/m³ × 0.0113 m² × (40 m/s)³ = 362 000 W","362 kW"],["<b>(d)</b>","800 kW × ((250 m)/(500 m))<sup>1.5</sup>","283 kW"],["<b>(e)</b>","0.15/√300","0.0087"],["<b>(f)</b> Net height, and what's missing","150 m − (90 m)/0.9","50 m"]],
answer:"2100 N, 1000 N, 362 kW, 283 kW, 0.0087, 50 m.",meaning:"In (d) half the height gives only 35 % of the power, because less water flows as well.",mistakes:"In (b) people use V(V − u). That's for a wheel. One single plate runs away from a part of the water."}],
apply:`<div class="apply">
<p><span class="tag rec">Good practice</span>Let the sand settle before the water goes into the pipe. Give every turbine something that keeps its speed. And for Francis and Kaplan check that the water doesn't boil below the wheel.</p>
<p><span class="tag acad">Academic simplification</span>The triangles are for perfect blades. In reality friction, leaks and bearings take something too.</p></div>`,
code:[],
stops:`The wheel does not "give its strength"; it extracts power equal to the jet's momentum change times bucket speed, maximised by kinematics at u = V/2.`,
practice:[
{level:"basic",q:"Force of a jet on a stationary flat plate held normal to it:",o:["ρaV","ρaV²","½ρaV²","2ρaV²"],a:1,w:"Momentum destroyed."},
{level:"basic",q:"A Pelton wheel is:",o:["A reaction turbine for low heads","An impulse turbine for high heads","An axial-flow turbine","A pump"],a:1,w:"Jets at atmospheric pressure."},
{level:"pre",q:"Specific speed of a turbine is defined as:",o:["N√Q/H<sup>3/4</sup>","N√P/H<sup>5/4</sup>","NP/H","N/√H"],a:1,w:"Power-based."},
{level:"pre",q:"A draft tube is used in:",o:["Pelton wheels","Reaction turbines","Centrifugal pumps","Reciprocating pumps"],a:1,w:"Recover exit energy."},
{level:"pre",q:"Kaplan turbines suit:",o:["High head, small flow","Low head, large flow","Medium head only","Any head with small flow"],a:1,w:"Axial, high N<sub>s</sub>."},
{level:"main",ar:true,q:"Assertion (A): The maximum efficiency of a series of flat plates struck by a jet is 50 %. Reason (R): At u = V/2 half the jet's kinetic energy remains in the water leaving the plates.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"Flat plates do not reverse the jet."}],
remember:["Plate that stands still: ρ a V². One that moves away: ρ a (V − u)². Wheel: ρ a V (V − u).", "Pelton: best at u = V/2, η = (1 + k cos β)/2.", "N_s = N √P/H^(5/4): Pelton about 10 to 50, Francis 60 to 300, Kaplan 300 to 1000.", "Other height, same turbine: N/√H, Q/√H, P/H^1.5 stay the same.", "Euler: (V_w1 u_1 − V_w2 u_2)/g. Thoma's σ against boiling."],
formulas:[["Jet force (series)","F = ρaV(V − u)"],["Turbine specific speed","N_s = N√P/H^5/4"],["Jet power","P = ½ρaV³"],["Similarity","Q ∝ ND³, H ∝ N²D², P ∝ N³D⁵"]],
sources:["PW; Hydraulic Machines; Impact of Jet, Hydraulic Turbines (class notes); Turbines DPP Q8–Q10; Hydro Power & Impact of Jet DPP Q3, Q6, Q8, Q10 (typed keys)","Numbers in qa/act10_checks.py"]
});

NAGAR.q(10,{
t:"Why is the river pump eating itself?",short:"Pumps and air vessels",
sub:"Centrifugal pumps: components, velocity triangles, work, heads and efficiencies; specific speed; priming, NPSH and cavitation; series and parallel; characteristic and system curves; reciprocating pumps: slip, indicator diagram, acceleration head, air vessels",
builds:`<a href="#act10-q11">10.11 Turbines</a>, <a href="#act10-q6">10.6 Pipes</a>`,leads:`12.4 Distribution`,
walk:{photo:"a10-cavitation",place:"The river pumphouse",sk:"impeller",why:["poor engineering","poor planning"],sees:"In the pumphouse, a dismantled impeller lies on the floor, its vanes pitted like a sponge near the inlet. The pump was set 6 m above the river's low-water level to keep it out of floods; in dry months the water boiled at its eye."},
talk:[
["n","The pumphouse. Deivyanshuu runs a finger over the pitted impeller; it is rough as pumice."],
["d","Something has been biting the metal from inside."],
["v","Bubbles. Where the pressure at the impeller's eye fell to the water's vapour pressure, the water boiled cold. The bubbles were carried to higher pressure and collapsed, each one a tiny hammer on the vane. That is cavitation."],
["d","Because the pump sat too high above the water."],
["v","The suction lift took too much of the atmosphere's push. Let's compute the margin, the net positive suction head, and find where this pump should run on its curve."]],
feeling:`<p>A centrifugal pump flings water outward with its impeller, adding velocity and pressure. Its head falls as its flow rises (its characteristic); the pipeline needs more head as flow rises (the system curve). The pump runs where the two meet. On the suction side, the atmosphere pushes water into the pump; if the lift and losses take too much, the pressure drops to vapour pressure and the pump cavitates.</p>`,
voice:{who:"The impeller speaks",text:`<p>I spun to lift the river to the hill. They set me too high above the water, and at my eye the water boiled though it was cold. A thousand bubbles a second burst against my vanes. Set me lower, and I will be whole.</p>`},
theory:`<p>This part is for looking things up. The lesson above explains each step.</p>
<h4>Pumps with a wheel</h4>
<ul class="plain"><li>Height given to the water: H<sub>e</sub> = V<sub>w2</sub>u₂/g, with V<sub>w2</sub> = u₂ − V<sub>f2</sub>/tan φ ([[out1012]]).</li>
<li>Manometric head H<sub>m</sub>: height to lift and all losses. Manometric efficiency gH<sub>m</sub>/(V<sub>w2</sub>u₂). Overall efficiency ρgQH<sub>m</sub>/P.</li>
<li>N<sub>s</sub> = N√Q/H<sub>m</sub><sup>3/4</sup>. The same shape: Q is like ND³, H like N²D², P like N³D⁵.</li>
<li>It begins to deliver when (u₂² − u₁²)/(2g) is as large as H<sub>m</sub>.</li>
<li>One after the other: heights add up. Side by side: flows add up. It works where its curve crosses that of the pipe, H = height to lift + kQ² ([[pumpcurve]]).</li>
<li>NPSH that's there = (p<sub>atm</sub> − p<sub>v</sub>)/(ρg) − h<sub>s</sub> − h<sub>fs</sub>. It must be more than the maker asks for ([[npsh]]). h<sub>s</sub> is the height of the pump above the water and h<sub>fs</sub> the loss in the suction pipe.</li></ul>
<h4>Pumps with a piston</h4>
<ul class="plain"><li>Q = ALN/60, or twice that if it pushes on both sides. A is the area of the piston, L its stroke, N the turns in a minute. Slip = (calculated − real)/calculated.</li>
<li>At each end of the stroke the water must speed up: h<sub>a</sub> = (l/g)(A/a)ω²r cos θ, with the length l and the area a of the pipe and the crank r. If the pressure gets too low, the water breaks off.</li>
<li>A chamber with air near the pump makes the flow even. It saves 84.8 % of the work against friction with one side and 39.2 % with two.</li></ul>
<p class="trap"><b>Where people slip in the exam.</b> N<sub>s</sub> of a pump has the flow in it, not the power. Two pumps side by side don't give twice the flow, because the pipe stays the same. And a pump that stands higher or gets warmer water has less NPSH.</p>`,
sim:{name:"pumpcurve",title:"find the operating point",cap:"Pump curve H = H<sub>0</sub> − aQ² against the system curve H = H<sub>s</sub> + kQ². Change the static lift and the pipe resistance, or add a second pump in parallel or series."},
solved:[
{t:"The pump at the river",level:"main",given:"Pump H = 40 − 2000Q², pipe H = 15 + 8000Q², Q in m³/s. Air 10.33 m, vapour 0.24 m. The pump stands 4 m above the river, 0.5 m are lost in the suction pipe. 1450 turns.",req:"Flow and height, NPSH and N<sub>s</sub>.",assume:"It runs evenly.",eq:"40 − 2000Q² = 15 + 8000Q²<br>N<sub>s</sub> = N√Q/H<sup>3/4</sup>",
rows:[["<b>Where the curves cross</b> ([[pumpcurve]])","√[(40 − 15)/(2000 + 8000)]","Q = 0.05 m³/s"],["<b>Height there</b>","40 − 2000 × 0.05²","35 m"],["<b>NPSH</b> ([[npsh]])","10.33 − 0.24 − 4 − 0.5","5.59 m"],["<b>Specific speed</b>","1450 × √0.05/35<sup>0.75</sup>","22.5"]],
answer:"50 litres a second at 35 m. NPSH = 5.6 m, N<sub>s</sub> = 22.5.",meaning:"The old pump stood 6 m up. In warm summer water too little was left, and the bubbles ate the wheel.",mistakes:"People read only the plate of the pump. How much really flows is decided by pump and pipe together."},
{t:"Three short ones",level:"pre",given:"(a) 0.048 m³/s, 24 m high, through 120 m of pipe with 150 mm, f′ = 0.01 (formula with 4f′), η₀ = 0.75. (b) A pump of 0.4 m gives 0.025 m³/s at 1400 turns. A similar one has 0.25 m and 2800 turns. (c) A piston pump, 200 mm wide, stroke 300 mm, 120 turns, 24 m high, η = 0.75.",req:"(a) Power. (b) Flow. (c) Power.",assume:"In (b) the same shape.",eq:"h<sub>f</sub> = 4f′LV²/(2gD)<br>Q₂/Q₁ = (N₂/N₁)(D₂/D₁)³<br>Q = ALN/60",
rows:[["<b>(a) Speed</b>","(0.048 m³/s)/((π/4) × (0.15 m)²)","2.72 m/s"],["<b>(a) Loss</b>","(4 × 0.01 × 120 m × (2.716 m/s)²)/(2 × 9.81 m/s² × 0.15 m)","12.0 m"],["<b>(a) Power</b>","(9.81 kN/m³ × 0.048 m³/s × (24 m + 12.0 m))/0.75","22.6 kW"],["<b>(b)</b>","0.025 m³/s × (2800/1400) × ((0.25 m)/(0.4 m))³","0.0122 m³/s"],["<b>(c) Flow</b>","((π/4) × (0.2 m)² × 0.3 m × 120)/(60 s)","0.0189 m³/s"],["<b>(c) Power</b>","(9.81 kN/m³ × 0.0189 m³/s × 24 m)/0.75","5.9 kW"]],
answer:"22.6 kW, 12.2 litres a second, 5.9 kW.",meaning:"In (a) half as much again goes into friction. A wider pipe would pay for itself.",mistakes:"In (a) people calculate the power for 24 m only. The pump must also push against the friction."}],
apply:`<div class="apply">
<p><span class="tag rec">Good practice</span>Check the NPSH for the lowest river and the warmest water. Give the pump a valve at its foot, so that it stays full. Have a second pump ready. And think of the water hammer (chapter 10.6).</p>
<p><span class="tag acad">Academic simplification</span>We take both curves as parabolas. The real curve of a pump comes from its maker.</p></div>`,
code:[],
stops:`Water does not "bite"; collapsing vapour bubbles produce micro-jets and shock pressures that fatigue and pit the metal.`,
practice:[
{level:"basic",q:"Cavitation in a centrifugal pump is most likely at:",o:["The delivery flange","The impeller eye (inlet)","The casing outlet","The foot valve"],a:1,w:"Lowest pressure."},
{level:"basic",q:"Pumps in parallel are used to increase:",o:["Head","Discharge","Efficiency","Speed"],a:1,w:"Same head."},
{level:"pre",q:"Specific speed of a pump is:",o:["N√P/H<sup>5/4</sup>","N√Q/H<sup>3/4</sup>","NQ/H","N/√H"],a:1,w:"Discharge-based."},
{level:"pre",q:"Priming of a centrifugal pump is needed because:",o:["It cannot develop enough head with air","Water is too heavy","The motor is weak","It prevents slip"],a:0,w:"Head ∝ density."},
{level:"pre",q:"Negative slip in a reciprocating pump occurs when:",o:["Valves leak","Actual discharge exceeds theoretical","Speed is low","Air vessels are absent"],a:1,w:"Long suction, high speed."},
{level:"main",ar:true,q:"Assertion (A): Air vessels reduce the work done against friction in reciprocating pumps. Reason (R): They make the flow in the pipes beyond them nearly uniform.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"Friction ∝ V² averaged."}],
remember:["Height given to the water: V_w2 u_2/g. Overall efficiency ρ g Q H_m/P.", "N_s = N √Q/H^(3/4). Flow goes with N, height with N², power with N³.", "NPSH = (p_atm − p_v)/(ρ g) − h_s − h_fs. It must be more than the pump needs.", "It works where the curves of pump and pipe cross. One after the other: heights add. Side by side: flows add.", "Piston: Q = A L N/60. An air chamber saves 84.8 % or 39.2 % of the friction work."],
formulas:[["Euler head","H_e = V_w2 u_2/g"],["Pump specific speed","N_s = N√Q/H^3/4"],["NPSH available","(p_atm − p_v)/ρg − h_s − h_fs"],["Reciprocating discharge","Q = ALN/60"]],
sources:["PW; Hydraulic Machines; Hydraulic Pumps (class notes); Pumps DPP Q2, Q3, Q7 (typed keys)","Numbers in qa/act10_checks.py"]
});

NAGAR.q(10,{
t:"Can the stream light the town again?",short:"Hydropower",
sub:"Classification; components: dam, intake, penstock, surge tank, powerhouse, tailrace; flow duration curve and firm power; load factor, capacity factor, utilisation factor; storage and pondage; supply control",
builds:`<a href="#act10-q6">10.6 Surge</a>, <a href="#act10-q11">10.11 Turbines</a>`,leads:`11.6 Reservoirs`,
walk:{place:"The stream above the mill",sk:"map",why:["poor planning","climate change"],sees:"Above the mill, the small hydro scheme's intake is choked with debris and its pond silted to the brim. It was built for the stream's monsoon flow; in the dry months it ran empty, and nobody planned storage."},
talk:[
["n","The small hydro intake, a silted pond and a rusty penstock running down the slope."],
["d","There is water here half the year, and none the other half."],
["v","A river's flow is not a number but a distribution. The flow duration curve tells you how often each flow is available. Firm power is what you can count on nearly always; pondage shifts water from the night to the evening peak."],
["d","So the plant is sized by the curve, and the pond by the town's daily load."],
["v","Exactly. Let's size it."]],
feeling:`<p>Hydropower turns the river's head and flow into electricity: P = ηρgQH. The scheme's value depends on how much flow is reliably available (firm power), how the town's demand varies over the day (load curve), and how much water can be held to match the two (pondage, storage). Surge tanks protect penstocks; tailraces return the water.</p>`,
voice:{who:"The stream speaks",text:`<p>I am strong for four months and thin for eight. They built for my strength and forgot my thinness. Give me a pond to hold my nights for your evenings, and I will light your lamps all year.</p>`},
theory:`<p>This part is for looking things up. The lesson above explains the words with one small plant.</p>
<h4>Power</h4>
<div class="eq">P = ηρgQH<br>load factor = average need/highest need<br>capacity factor = average output/installed power<br>utilisation factor = highest need/installed power</div>
<p>The firm power comes from the flow that's there on 90 to 95 % of all days ([[fdc]]). What's more is called secondary power.</p>
<h4>Kinds of plants</h4>
<ul class="plain"><li>By height: up to about 60 m low (Kaplan), to 300 m medium (Francis), above that high (Pelton). Some books draw the first line at 30 m.</li>
<li>By water: what comes (run-of-river), a small pond for the day (pondage), a large lake for the dry season (storage), two ponds (pumped storage).</li>
<li>By use: for the need that's always there (base load) or only for the peaks.</li></ul>
<h4>The parts ([[plant1013]])</h4>
<p>Dam or weir, grating, channel or tunnel, a small tank at the edge (forebay or surge tank), the steep pipe (penstock), power house, draft tube, channel back.</p>
<p class="trap"><b>Where people slip in the exam.</b> The load factor is divided by the highest need, the capacity factor by what's installed. And two ponds give back less than they took. They pay because they give it at the right time.</p>`,
solved:[
{t:"The plant on the stream",level:"main",given:"20 m³/s on 95 % of the days, 50 m, η = 0.85. The town needs 10 MW for 6 hours in the evening and 4 MW for 18 hours. 12 MW are installed.",req:"Firm power, average, the three factors, and how much the pond must store.",assume:"The stream flows evenly over the day.",eq:"P = ηρgQH",
rows:[["<b>Firm power</b>","0.85 × 9.81 kN/m³ × 20 m³/s × 50 m = 8340 kW","8.34 MW"],["<b>Average need</b>","(10 MW × 6 h + 4 MW × 18 h)/(24 h)","5.5 MW, less than 8.34 MW ✓"],["<b>Load factor</b>","(5.5 MW)/(10 MW)","0.55"],["<b>Capacity factor</b>","(5.5 MW)/(12 MW)","0.46"],["<b>Utilisation factor</b>","(10 MW)/(12 MW)","0.83"],["<b>Missing in the evening</b> ([[pondage]])","(10 − 8.34) × 6","10 MWh"],["<b>Left over in the other hours</b>","(8.34 − 4) × 18","78 MWh ✓"],["<b>As water</b>","10 000 × 3600/(0.85 × 9.81 × 50)","86 000 m³"]],
answer:"8.34 MW are sure. Factors 0.55, 0.46 and 0.83. The pond must hold 10 MWh, 86 000 m³.",meaning:"Over the whole day there's more than enough water. Only the evening needs the pond.",mistakes:"People compare 10 MW with 8.34 and say that the stream is too small. The pond moves the water from the night to the evening."}],
apply:`<div class="apply">
<p><span class="tag rec">Good practice</span>Choose the size from many years of measured flow. Keep sand and branches out. And leave some water in the stream for the fish and the people below.</p>
<p><span class="tag acad">Academic simplification</span>We take height and efficiency as fixed. Both change with the flow and with the level of the lake.</p></div>`,
code:[],
stops:`The stream does not "hold its nights"; a pond stores a volume that the turbines draw faster than the inflow during the peak and refill below it at night.`,
practice:[
{level:"basic",q:"Load factor is:",o:["Peak/average","Average/peak","Average/installed","Peak/installed"],a:1,w:"Definition."},
{level:"basic",q:"Firm power is based on flow available:",o:["50 % of the time","About 90–95 % of the time","Only in floods","At minimum ever recorded"],a:1,w:"Dependable."},
{level:"pre",q:"Power from 10 m³/s at 100 m with η = 0.9:",o:["0.9 MW","8.8 MW","9.8 MW","88 MW"],a:1,w:"P = η γ Q H = 0.9 × 9.81 kN/m³ × 10 m³/s × 100 m = 8829 kW, about 8.8 MW."},
{level:"pre",q:"A surge tank is placed:",o:["At the tailrace","Near the powerhouse end of the tunnel, before the penstock","On the dam crest","In the draft tube"],a:1,w:"Protects the tunnel."},
{level:"pre",q:"Pumped storage plants are used mainly for:",o:["Base load","Peak load","Irrigation","Flood control"],a:1,w:"Buy cheap off-peak, sell peak."},
{level:"main",ar:true,q:"Assertion (A): Run-of-river plants without pondage cannot follow a varying daily load. Reason (R): Their output at any moment is limited by the river's flow at that moment.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"Pondage adds flexibility."}],
remember:["P = η ρ g Q H.", "Load factor: average/highest need. Capacity factor: average/installed. Utilisation: highest need/installed.", "Firm power: the flow that's there on 90 to 95 % of the days.", "A pond moves water within a day, a lake from season to season.", "Low, medium, high head: Kaplan, Francis, Pelton."],
formulas:[["Hydropower","P = ηρgQH"],["Load factor","avg/peak"],["Capacity factor","avg/installed"]],
relief:"The rising main has an air vessel and a slow-closing valve; the pump stands on a lowered platform; water reaches the upper lanes again; the canal is cleared and the jump stays on its apron; the mill's wheel turns. At dusk the lamps come on along the ghat, and a girl fills her pot at a tap on the hill and carries it home without looking back.",
blessing:"Varuṇa, lord of the waters: what flows by its law nourishes.",
sources:["PW; Hydraulic Machines; Hydro Power Plant (class notes); Hydro Power & Impact of Jet DPP (typed key)","Numbers in qa/act10_checks.py"]
});
