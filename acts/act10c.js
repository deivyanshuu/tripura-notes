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
theory:`<h4>Jets on vanes</h4>
<ul class="plain"><li>Stationary flat plate, normal: F = ρaV²; inclined at θ: F<sub>n</sub> = ρaV² sin θ.</li>
<li>Moving flat plate (single): F = ρa(V − u)²; series of plates (wheel): F = ρaV(V − u), η<sub>max</sub> = 50 % at u = V/2.</li>
<li>Curved vane deflecting by φ (series): F = ρaV(V − u)(1 + k cos(180° − φ)); efficiency 2(u/V)(1 − u/V)(1 + k cos β), maximum at u = V/2.</li>
<li>Jet power ½ρaV³.</li></ul>
<h4>Turbines</h4>
<ul class="plain"><li>Pelton (impulse): V = C<sub>v</sub>√(2gH) (C<sub>v</sub> ≈ 0.98); speed ratio u/√(2gH) ≈ 0.43–0.47; jet ratio D/d about 12 or more; buckets deflect about 165°.</li>
<li>Francis (radial/mixed, reaction), Kaplan (axial, adjustable blades), propeller (fixed blades). Degree of reaction, velocity triangles, Euler head (V<sub>w1</sub>u<sub>1</sub> ± V<sub>w2</sub>u<sub>2</sub>)/g.</li>
<li>Draft tube: recovers kinetic energy at outlet and lets the runner sit above tailwater.</li>
<li>Specific speed N<sub>s</sub> = N√P/H<sup>5/4</sup> (P in kW): Pelton about 10–35 (single jet), Francis about 60–300, Kaplan about 300–1000.</li>
<li>Unit quantities: N<sub>u</sub> = N/√H, Q<sub>u</sub> = Q/√H, P<sub>u</sub> = P/H<sup>3/2</sup>. Similarity: Q ∝ ND³, H ∝ N²D², P ∝ N³D⁵.</li>
<li>Efficiencies: hydraulic, mechanical, volumetric, overall. Cavitation: Thoma σ = (H<sub>atm</sub> − H<sub>v</sub> − H<sub>s</sub>)/H must exceed σ<sub>critical</sub>.</li></ul>
<p class="trap"><b>Exam traps.</b> Single moving plate uses (V − u)²; a wheel uses V(V − u). Pelton maximum efficiency at u = V/2. Turbine N<sub>s</sub> uses power, pump N<sub>s</sub> uses discharge.</p>`,
deriv:[{t:"Best speed of a Pelton wheel",open:true,steps:["Work per second per unit weight: (V − u)(1 + k cos β)u/g.","Divide by the jet's kinetic energy V²/2g: η = 2u(V − u)(1 + k cos β)/V².","dη/du = 0 → V − 2u = 0."],res:"u = V/2, η_max = (1 + k cos β)/2"}],
solved:[
{t:"The mill's wheel, sized again",level:"main",given:"Net head 300 m; C<sub>v</sub> 0.98; buckets deflect 165° (β = 15°), k = 1; a site needing 5000 kW at 500 rpm.",req:"Jet velocity, ideal efficiency at the best speed, specific speed.",assume:"No bucket friction.",eq:"V = C<sub>v</sub>√2gH<br>η = (1 + cos β)/2<br>N<sub>s</sub> = N√P/H<sup>5/4</sup>",rows:[["V","0.98√(2 × 9.81 × 300)","75.2 m/s"],["Best bucket speed","V/2 = 75.2/2","37.6 m/s"],["η<sub>max</sub>","(1 + cos 15°)/2","98.3 % (hydraulic, ideal)"],["N<sub>s</sub>","500√5000/300<sup>1.25</sup>","28.3: a single-jet Pelton"]],answer:"75 m/s jet, best at 37.6 m/s bucket speed; N<sub>s</sub> ≈ 28 confirms a Pelton.",meaning:"The wheel's diameter is set so that its buckets move at half the jet speed at the generator's speed.",mistakes:"Using (V − u)² for a wheel."},
{t:"Six PW numbers on jets and turbines",level:"pre",given:"(a) Oil jet S 0.7, 10 m/s, 0.03 m² on a fixed normal plate. (b) Water jet 20 m/s, 0.01 m², on a single plate moving away at 10 m/s. (c) 120 mm jet at 40 m/s: power. (d) Francis turbine 800 kW at 500 m; power at 250 m. (e) 0.15 m³/s at 300 m: unit discharge. (f) Utilised head 90 m at 90 % efficiency, gross head 150 m: friction loss.",req:"As stated.",assume:"Similar operation in (d).",eq:"fixed plate: F = ρ a V²<br>plate moving at u: F = ρ a (V − u)²<br>power of the jet: P = ½ ρ a V³<br>same turbine, other head: P ∝ H<sup>(3/2)</sup><br>unit flow: Q<sub>u</sub> = Q/√H",rows:[["(a)","700 × 0.03 × 100","2.1 kN"],["(b)","1000 × 0.01 × 10²","1000 N"],["(c)","½ × 1000 × π × 0.06² × 40³","362 kW"],["(d)","800 × 0.5<sup>1.5</sup>","283 kW"],["(e)","0.15/√300","8.66 L/s"],["(f)","150 − 90/0.9","50 m"]],answer:"2.1 kN; 1000 N; 362 kW; 283 kW; 8.66 L/s; 50 m (PW keys).",meaning:"Each is momentum or similarity applied once.",mistakes:"(b) using V(V − u) for a single plate."}],
apply:`<div class="apply">
<p><span class="tag rec">Good practice</span>Desilting basins upstream of small hydro intakes; governors to hold speed; check σ against cavitation for reaction turbines.</p>
<p><span class="tag acad">Academic simplification</span>Ideal velocity triangles; real efficiencies include friction, leakage and mechanical losses.</p></div>`,
code:[],
stops:`The wheel does not "give its strength"; it extracts power equal to the jet's momentum change times bucket speed, maximised by kinematics at u = V/2.`,
practice:[
{level:"basic",q:"Force of a jet on a stationary flat plate held normal to it:",o:["ρaV","ρaV²","½ρaV²","2ρaV²"],a:1,w:"Momentum destroyed."},
{level:"basic",q:"A Pelton wheel is:",o:["A reaction turbine for low heads","An impulse turbine for high heads","An axial-flow turbine","A pump"],a:1,w:"Jets at atmospheric pressure."},
{level:"pre",q:"Specific speed of a turbine is defined as:",o:["N√Q/H<sup>3/4</sup>","N√P/H<sup>5/4</sup>","NP/H","N/√H"],a:1,w:"Power-based."},
{level:"pre",q:"A draft tube is used in:",o:["Pelton wheels","Reaction turbines","Centrifugal pumps","Reciprocating pumps"],a:1,w:"Recover exit energy."},
{level:"pre",q:"Kaplan turbines suit:",o:["High head, small flow","Low head, large flow","Medium head only","Any head with small flow"],a:1,w:"Axial, high N<sub>s</sub>."},
{level:"main",ar:true,q:"Assertion (A): The maximum efficiency of a series of flat plates struck by a jet is 50 %. Reason (R): At u = V/2 half the jet's kinetic energy remains in the water leaving the plates.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"Flat plates do not reverse the jet."}],
remember:["Fixed plate ρaV²; single moving ρa(V − u)²; series ρaV(V − u).","Pelton u = V/2; η_max = (1 + k cos β)/2.","N_s = N√P/H^5/4: Pelton 10–35, Francis 60–300, Kaplan 300–1000.","N_u = N/√H, Q_u = Q/√H, P_u = P/H^1.5.","Thoma σ for cavitation."],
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
theory:`<h4>Centrifugal pumps</h4>
<ul class="plain"><li>Euler head (radial entry): H<sub>e</sub> = V<sub>w2</sub>u<sub>2</sub>/g. Manometric head H<sub>m</sub> = static lift + friction + exit velocity head; manometric efficiency gH<sub>m</sub>/(V<sub>w2</sub>u<sub>2</sub>); overall η<sub>o</sub> = ρgQH<sub>m</sub>/P<sub>shaft</sub>.</li>
<li>Specific speed N<sub>s</sub> = N√Q/H<sup>3/4</sup>; similarity Q ∝ ND³, H ∝ N²D², P ∝ N³D⁵.</li>
<li>Minimum starting speed: the centrifugal head (u<sub>2</sub>² − u<sub>1</sub>²)/2g developed by the spinning impeller must at least equal the manometric head.</li>
<li>Priming: centrifugal pumps cannot lift air; they must be full of water to start.</li>
<li>NPSH available = (p<sub>atm</sub> − p<sub>v</sub>)/ρg − h<sub>s</sub> − h<sub>fs</sub> must exceed NPSH required (from the maker).</li>
<li>Series: heads add (same Q); parallel: flows add (same H). Operating point at the intersection with the system curve H = H<sub>static</sub> + kQ².</li></ul>
<h4>Reciprocating pumps</h4>
<ul class="plain"><li>Theoretical Q = ALN/60 (single-acting), 2ALN/60 (double-acting); slip = (Q<sub>th</sub> − Q<sub>act</sub>)/Q<sub>th</sub> (can be negative).</li>
<li>Acceleration head h<sub>a</sub> = (l/g)(A/a)ω²r cos θ: maximum at stroke ends; risks separation on the suction side.</li>
<li>Air vessels near the cylinder make the flow in the pipes nearly uniform: they cut acceleration head and save friction work (about 84.8 % saving for single-acting, 39.2 % for double-acting).</li></ul>
<p class="trap"><b>Exam traps.</b> Pump N<sub>s</sub> uses Q, not P. Parallel pumps for higher flow, series for higher head. NPSH<sub>a</sub> falls as the pump is set higher or the water warms.</p>`,
sim:{name:"pumpcurve",title:"find the operating point",cap:"Pump curve H = H<sub>0</sub> − aQ² against the system curve H = H<sub>s</sub> + kQ². Change the static lift and the pipe resistance, or add a second pump in parallel or series."},
solved:[
{t:"The river pump: operating point and suction margin",level:"main",given:"Pump H = 40 − 2000Q²; system H = 15 + 8000Q² (Q in m³/s). Suction: atmosphere 10.33 m, vapour pressure 0.24 m, lift 4 m, suction losses 0.5 m. N = 1450 rpm.",req:"Operating point, NPSH available, specific speed.",assume:"Steady operation.",eq:"40 − 2000Q² = 15 + 8000Q²",rows:[["Q","√(25/10 000)","0.05 m³/s"],["H","40 − 2000 × 0.0025","35 m"],["NPSH<sub>a</sub>","10.33 − 0.24 − 4 − 0.5","5.59 m"],["N<sub>s</sub>","1450√0.05/35<sup>0.75</sup>","22.5 (radial-flow pump)"]],answer:"50 L/s at 35 m; NPSH<sub>a</sub> 5.6 m. With the old 6 m lift and warm summer water it fell below the pump's requirement: cavitation.",meaning:"Lower the pump (a sump or a floating/jetty mount), shorten the suction pipe, enlarge it.",mistakes:"Using total head instead of suction conditions for NPSH."},
{t:"Three PW pump numbers",level:"pre",given:"(a) 0.048 m³/s to 24 m through 150 mm pipe 120 m long, 4f′ convention with f′ = 0.01, η<sub>o</sub> 0.75. (b) Pump 0.4 m, 1400 rpm, 0.025 m³/s; similar pump 0.25 m at 2800 rpm. (c) Single-acting reciprocating pump, 120 rpm, 200 mm bore, 300 mm stroke, suction + delivery 24 m, η 0.75.",req:"(a) Power; (b) discharge; (c) power.",assume:"Similarity in (b).",eq:"h<sub>f</sub> = 4f′LV²/2gD<br>Q ∝ ND³<br>Q = ALN/60",rows:[["(a) V, h<sub>f</sub>","0.048/(π × 0.15²/4) = 2.72 m/s; 4 × 0.01 × 120 × 2.72²/(2g × 0.15)","12.0 m"],["(a) P","height 24 + 12.0 = 36.0 m: 9.81 × 0.048 × 36.0/0.75","22.6 kW"],["(b) Q","0.025 × (2800/1400) × (0.25/0.4)³","12.2 L/s"],["(c) Q","π/4 × 0.2² × 0.3 × 2","0.0189 m³/s"],["(c) P","9.81 × 0.0189 × 24/0.75","5.9 kW"]],answer:"22.6 kW; 12.2 L/s; 5.9 kW (PW keys).",meaning:"Similarity laws let a tested pump predict another.",mistakes:"(a) forgetting the 4 in the 4f′ convention."}],
apply:`<div class="apply">
<p><span class="tag rec">Good practice</span>Check NPSH at the lowest river level and highest water temperature; foot valves and priming arrangements; standby pumps in parallel; non-return valves with surge protection (10.6).</p>
<p><span class="tag acad">Academic simplification</span>Quadratic pump and system curves; real curves come from the maker's tests. Reciprocating pumps and air vessels have thin PW coverage; the standard results above are from the textbook derivation (recorded in QA).</p></div>`,
code:[],
stops:`Water does not "bite"; collapsing vapour bubbles produce micro-jets and shock pressures that fatigue and pit the metal.`,
practice:[
{level:"basic",q:"Cavitation in a centrifugal pump is most likely at:",o:["The delivery flange","The impeller eye (inlet)","The casing outlet","The foot valve"],a:1,w:"Lowest pressure."},
{level:"basic",q:"Pumps in parallel are used to increase:",o:["Head","Discharge","Efficiency","Speed"],a:1,w:"Same head."},
{level:"pre",q:"Specific speed of a pump is:",o:["N√P/H<sup>5/4</sup>","N√Q/H<sup>3/4</sup>","NQ/H","N/√H"],a:1,w:"Discharge-based."},
{level:"pre",q:"Priming of a centrifugal pump is needed because:",o:["It cannot develop enough head with air","Water is too heavy","The motor is weak","It prevents slip"],a:0,w:"Head ∝ density."},
{level:"pre",q:"Negative slip in a reciprocating pump occurs when:",o:["Valves leak","Actual discharge exceeds theoretical","Speed is low","Air vessels are absent"],a:1,w:"Long suction, high speed."},
{level:"main",ar:true,q:"Assertion (A): Air vessels reduce the work done against friction in reciprocating pumps. Reason (R): They make the flow in the pipes beyond them nearly uniform.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"Friction ∝ V² averaged."}],
remember:["H_e = V_w2 u_2/g; η_o = ρ g Q H_m/P.","N_s = N√Q/H^3/4.","NPSH_a = (p_atm − p_v)/ρg − h_s − h_fs.","Series: heads add; parallel: flows add.","Reciprocating: Q = ALN/60; air vessels save 84.8 % (single) friction work."],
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
theory:`<h4>Classification and components</h4>
<p>By head (low &lt; 30 m, medium 30–300 m, high &gt; 300 m: Kaplan, Francis, Pelton), by load (base, peak), by storage (run-of-river, with pondage, storage, pumped storage). Components: dam or weir, intake with trash rack, conveyance (canal, tunnel), forebay or surge tank, penstock, powerhouse, draft tube, tailrace.</p>
<h4>Power and factors</h4>
<div class="eq">P = ηρgQH<br>load factor = average load/peak load<br>capacity (plant) factor = average output/installed capacity<br>utilisation factor = peak load/installed capacity</div>
<p>Flow duration curve: flows plotted against the percentage of time they are equalled or exceeded; firm (primary) power from the flow available about 90–95 % of the time; secondary power from the rest.</p>
<h4>Pondage and storage</h4>
<p>Pondage holds water over a day or week to meet peaks from a steady river flow; storage carries water across seasons (11.6, mass curve).</p>
<p class="trap"><b>Exam traps.</b> Load factor uses peak load, capacity factor uses installed capacity. Pumped storage consumes more energy than it returns but sells peak energy.</p>`,
solved:[
{t:"Sizing the stream scheme",level:"main",given:"Firm flow 20 m³/s at 50 m net head, η 0.85. Town load: 10 MW for 6 evening hours, 4 MW for the other 18 hours. Installed capacity 12 MW.",req:"Firm power; average load; load, capacity and utilisation factors; pondage.",assume:"River flow steady through the day.",eq:"P = ηρgQH",rows:[["Firm power","0.85 × 9.81 × 20 × 50","8.34 MW"],["Average load","(10 × 6 + 4 × 18)/24","5.5 MW (≤ 8.34: the river suffices on average)"],["Load factor","5.5/10","0.55"],["Capacity factor","5.5/12","0.46"],["Utilisation factor","10/12","0.83"],["Evening shortfall below the firm 8.34 MW","(10 − 8.34) × 6","10 MWh of stored water"],["Night surplus to refill it","(8.34 − 4) × 18","78 MWh available ✓"],["If the river gave only the average 5.5 MW","(10 − 5.5) × 6","27 MWh"]],answer:"The stream's firm power covers the average load. To meet the 10 MW evening peak, a pond must hold the 6-hour shortfall above the firm 8.34 MW, about 10 MWh of water, easily refilled from the night's surplus. (A river that gave only the average 5.5 MW would need 27 MWh.)",meaning:"In head and flow: 10 MWh at 50 m and 85 % is about 0.86 × 10⁵ m³ of pondage (27 MWh would need 2.3 × 10⁵ m³).",mistakes:"Dividing by installed capacity for the load factor."}],
apply:`<div class="apply">
<p><span class="tag rec">Good practice</span>Size small hydro from a long flow record (flow duration curve); provide desilting and trash racks; environmental flow below the intake.</p>
<p><span class="tag acad">Academic simplification</span>Constant efficiency and head; both vary with flow and reservoir level.</p></div>`,
code:[],
stops:`The stream does not "hold its nights"; a pond stores a volume that the turbines draw faster than the inflow during the peak and refill below it at night.`,
practice:[
{level:"basic",q:"Load factor is:",o:["Peak/average","Average/peak","Average/installed","Peak/installed"],a:1,w:"Definition."},
{level:"basic",q:"Firm power is based on flow available:",o:["50 % of the time","About 90–95 % of the time","Only in floods","At minimum ever recorded"],a:1,w:"Dependable."},
{level:"pre",q:"Power from 10 m³/s at 100 m with η = 0.9:",o:["0.9 MW","8.8 MW","9.8 MW","88 MW"],a:1,w:"0.9 × 9.81 × 10 × 100 kW."},
{level:"pre",q:"A surge tank is placed:",o:["At the tailrace","Near the powerhouse end of the tunnel, before the penstock","On the dam crest","In the draft tube"],a:1,w:"Protects the tunnel."},
{level:"pre",q:"Pumped storage plants are used mainly for:",o:["Base load","Peak load","Irrigation","Flood control"],a:1,w:"Buy cheap off-peak, sell peak."},
{level:"main",ar:true,q:"Assertion (A): Run-of-river plants without pondage cannot follow a varying daily load. Reason (R): Their output at any moment is limited by the river's flow at that moment.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"Pondage adds flexibility."}],
remember:["P = ηρgQH.","Load factor avg/peak; capacity factor avg/installed; utilisation peak/installed.","Firm power: flow at ~90–95 % exceedance.","Pondage: daily; storage: seasonal.","Low/medium/high head: Kaplan/Francis/Pelton."],
formulas:[["Hydropower","P = ηρgQH"],["Load factor","avg/peak"],["Capacity factor","avg/installed"]],
relief:"The rising main has an air vessel and a slow-closing valve; the pump stands on a lowered platform; water reaches the upper lanes again; the canal is cleared and the jump stays on its apron; the mill's wheel turns. At dusk the lamps come on along the ghat, and a girl fills her pot at a tap on the hill and carries it home without looking back.",
blessing:"Varuṇa, lord of the waters: what flows by its law nourishes.",
sources:["PW; Hydraulic Machines; Hydro Power Plant (class notes); Hydro Power & Impact of Jet DPP (typed key)","Numbers in qa/act10_checks.py"]
});
