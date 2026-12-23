/* Act 12 · chapters 12.5–12.8. Numbers: _build/curriculum/qa/act12_checks.py */
NAGAR.q(12,{
t:"Why does the manhole overflow every evening?",short:"Sewerage and plumbing",
sub:"Separate, combined and partially separate systems · dry weather flow and peak factors · storm water · sewer hydraulics: self-cleansing and non-scouring velocities, partial flow · materials and appurtenances · laying and testing · building plumbing",
builds:`<a href="#act10-q8">10.8 Manning</a> · <a href="#act11-q3">11.3 Rational method</a>`,leads:`<a href="#act12-q6">12.6 Sewage</a>`,
walk:{photo:"a12-manhole",place:"The main road manhole",sk:"pothole",why:["poor engineering","poor planning"],sees:"On the main road, the lid of a manhole lifts every evening, and sewage runs over the street. The sewer below it was laid too flat. Sand has settled in it, and more houses were connected than it can carry."},
talk:[
["n","Evening on the main road. A manhole cover rattles; grey water seeps around it."],
["d","It overflows at the same hour every day."],
["v","The evening peak: everyone cooks and washes together. The sewer was laid nearly flat, so at night the slow flow dropped its grit and the pipe silted, losing capacity. A sewer must be steep enough to flush itself, and large enough for the peak."],
["d","Self-cleansing, like the canal's regime."],
["v","The same idea. Let's size the trunk sewer for the town."]],
feeling:`<p>Sewers carry wastewater by gravity, usually partly full. Their flow is a fraction of the water supply (the rest is consumed or lost), with large daily peaks. They must run fast enough at least once a day to scour settled solids (self-cleansing velocity) but not so fast that grit erodes the pipe. Storm water is carried separately (separate system) or together (combined system).</p>`,
voice:{who:"The trunk sewer speaks",text:`<p>They laid me almost level and fed me more homes every year. At night I was too slow to carry my grit; by evening I was half full of it. Give me slope and size, and I will run clean.</p>`},
theory:`<h4>Systems and flows</h4>
<p>Separate (sewage and storm in different pipes; usual in India now), combined, partially separate. Dry weather flow (DWF) ≈ 80 % of water supply; peak factor 2–3 (higher for small populations); minimum flow about one-third of average. Storm water by the rational method (11.3).</p>
<h4>Hydraulics</h4>
<ul class="plain"><li>Manning for full and partial flow; design generally for 0.8 full at peak.</li>
<li>Self-cleansing velocity (Shields–Camp): V = √[8βg(G − 1)d/f] (β ≈ 0.04–0.8; typically about 0.6–0.8 m/s for sewers). Non-scouring maximum about 2.5–3 m/s for concrete.</li>
<li>Partial flow: at half depth, q/Q = 0.5 and v/V = 1; maximum velocity at about 0.81D, maximum discharge at about 0.94D.</li></ul>
<h4>Materials, appurtenances, testing, plumbing</h4>
<p>Pipes: stoneware, RCC, DI, PVC, HDPE. Manholes (at every change of direction, gradient and size, and at intervals that increase with sewer diameter, from about 30 m for small sewers upward, as set in the CPHEEO manual), drop manholes, inverted siphons, flushing tanks, catch basins. Testing: water test, air test, smoke test. Plumbing: one-pipe, two-pipe, single-stack systems; traps (water seal), vent pipes; anti-siphonage pipes.</p>
<p class="trap"><b>Exam traps.</b> Self-cleansing velocity is checked at the minimum (not peak) flow condition in practice. At half-full flow the velocity equals the full-flow velocity.</p>`,
solved:[
{t:"Sizing Tripura's trunk sewer",level:"main",given:"Water supply 12.83 ML/day (12.1); DWF 80 %; peak factor 3; concrete sewer n = 0.013 at slope 1 in 400.",req:"Peak flow, diameter, full velocity; self-cleansing velocity for 1 mm grit (β 0.06, f 0.03).",assume:"Pipe running full at peak (conservative).",eq:"Q = (1/n)AR<sup>2/3</sup>S<sup>1/2</sup>",rows:[["DWF","0.8 × 12.825 ML/day","0.119 m³/s"],["Peak","3 × 0.119","0.356 m³/s"],["0.6 m full","","0.307 m³/s: too small"],["0.7 m full","","0.463 m³/s ✓"],["V full (0.7 m)","0.463/0.385","1.20 m/s"],["Self-cleansing (1 mm grit)","√(8 × 0.06 × 9.81 × 1.65 × 0.001/0.03)","0.51 m/s"]],answer:"A 700 mm sewer at 1 in 400 (1.2 m/s full) carries the peak and keeps grit moving.",meaning:"The old sewer was smaller and flatter: it silted at night and overflowed every evening.",mistakes:"Using the water supply directly as the sewage flow."}],
apply:`<div class="apply">
<p><span class="tag rec">Good practice</span>CPHEEO manual on sewerage (named; not on disk) gives minimum velocities and sizes; regular desilting with machines (no manual scavenging); separate storm drains; ventilated plumbing.</p>
<p><span class="tag acad">Academic simplification</span>Uniform flow in each length; junctions and drops add losses.</p></div>`,
code:[],
stops:`The sewer did not "tire"; below the self-cleansing velocity, the bed shear on grit is less than its critical value, so it settles.`,
practice:[
{level:"basic",q:"DWF is usually taken as about what fraction of water supply?",o:["50 %","80 %","100 %","120 %"],a:1,w:"Rest consumed or lost."},
{level:"basic",q:"At half-full flow in a circular sewer, v/V =",o:["0.5","1.0","0.8","1.14"],a:1,w:"Same hydraulic radius as full."},
{level:"pre",q:"Maximum discharge in a circular pipe occurs at a depth of about:",o:["0.5D","0.81D","0.94D","1.0D"],a:2,w:"Maximum velocity at 0.81D."},
{level:"pre",q:"A drop manhole is used when:",o:["The sewer changes direction","A branch sewer joins at a much higher level","At every 30 m","At the outfall"],a:1,w:"Avoid splashing."},
{level:"pre",q:"Self-cleansing velocity increases with:",o:["Smaller grit","Larger, denser grit","Lower slope","Higher n only"],a:1,w:"√(d(G − 1))."},
{level:"main",ar:true,q:"Assertion (A): Traps in building drainage must keep their water seal. Reason (R): The seal prevents sewer gases from entering the building.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"Hence venting."}],
remember:["DWF ≈ 0.8 × supply; peak 2–3.","V = √[8βg(G − 1)d/f]; ~0.6–0.8 m/s; max 2.5–3 m/s.","Half full: v = V; max v at 0.81D, max Q at 0.94D.","Separate vs combined.","Water, air, smoke tests."],
formulas:[["Self-cleansing","V = √[8βg(G − 1)d/f]"],["Manning","Q = (1/n)AR^2/3S^1/2"]],
sources:["PW · Environment · Introduction to Sanitary Engineering, Design of Sewers (class notes, DPP)","Numbers in qa/act12_checks.py"]
});

NAGAR.q(12,{
t:"How strong is the black drain?",short:"Sewage characteristics",
sub:"Physical, chemical and biological characteristics · solids · BOD: first-order kinetics, temperature correction · COD, ThOD · nitrogen and phosphorus · population equivalent · relative stability",
builds:`<a href="#act12-q5">12.5 Sewers</a>`,leads:`<a href="#act12-q7">12.7 Treatment</a>`,
walk:{place:"The black drain at the river",sk:"drainback",why:["poor planning","corruption"],plain:1,sees:"Where the main drain of the town meets the river, the water is black and smells of rotten eggs. Bubbles rise from the mud. The sewage treatment plant exists only in the files. It was never switched on."},
talk:[
["n","The outfall. Black water spreads into the river's brown."],
["d","It smells of rotten eggs."],
["v","Hydrogen sulphide: the sewage has used up all its oxygen and gone septic. What it contains is mostly organic matter that bacteria eat, using oxygen. The biochemical oxygen demand measures how much oxygen that takes."],
["d","So BOD is how hungry the sewage is for the river's oxygen."],
["v","A good way to say it. Let's measure its hunger."]],
feeling:`<p>Sewage is about 99.9 % water; the rest is organic and inorganic solids, nutrients and microorganisms. Bacteria decompose the organic matter using dissolved oxygen; the oxygen consumed in five days at 20 °C (BOD₅) is the standard measure of strength. BOD follows first-order kinetics: fast at first, then slowing as food runs out.</p>`,
voice:{who:"The black drain speaks",text:`<p>I carry the town's leavings, full of food for bacteria. They breathe the river's oxygen to eat me, and the fish suffocate. Treat me first, and the river will breathe.</p>`},
theory:`<h4>Characteristics</h4>
<p>Physical: temperature, colour (fresh grey, septic black), odour, solids (total = suspended + dissolved; volatile vs fixed). Chemical: pH, DO, BOD, COD, nitrogen (organic, ammonia, nitrite, nitrate), phosphorus, chlorides, oils and grease. Biological: bacteria, viruses, protozoa, helminths.</p>
<h4>BOD</h4>
<div class="eq">BOD<sub>t</sub> = L<sub>0</sub>(1 − e<sup>−kt</sup>) = L<sub>0</sub>(1 − 10<sup>−k<sub>D</sub>t</sup>), k = 2.303k<sub>D</sub> · k<sub>T</sub> = k<sub>20</sub>θ<sup>T−20</sup> (θ ≈ 1.047) · L<sub>0T</sub> = L<sub>020</sub>(0.02T + 0.6)</div>
<p>COD (dichromate) ≥ ultimate BOD; BOD₅/COD indicates biodegradability (≥ 0.4–0.5 for domestic sewage). ThOD from stoichiometry. Second-stage (nitrogenous) BOD after about 6–8 days. Population equivalent = industrial BOD load/per capita BOD (about 80 g/person/day in Indian practice as taught). Relative stability by methylene blue.</p>
<p class="trap"><b>Exam traps.</b> k (base e) = 2.303 × k<sub>D</sub> (base 10). BOD₅ ≈ 0.68L<sub>0</sub> for k = 0.23/day. COD &gt; BOD.</p>`,
deriv:[{t:"First-order BOD",open:true,steps:["Rate of oxidation proportional to remaining organic matter: dL/dt = −kL.","L<sub>t</sub> = L<sub>0</sub>e<sup>−kt</sup>.","BOD exerted = L<sub>0</sub> − L<sub>t</sub> = L<sub>0</sub>(1 − e<sup>−kt</sup>)."],res:"BODt = L0(1 − e^−kt)"}],
solved:[
{t:"The drain's oxygen demand",level:"main",given:"BOD₅ at 20 °C = 200 mg/L; k<sub>20</sub> = 0.23/day (base e); river at 30 °C in summer; θ = 1.047. A tannery upstream discharges 500 kg BOD/day.",req:"Ultimate BOD; BOD₅ at 30 °C; population equivalent of the tannery.",assume:"First-order kinetics; 80 g BOD/person/day.",eq:"L<sub>0</sub> = BOD₅/(1 − e<sup>−5k</sup>)",rows:[["L<sub>0</sub>","200/(1 − e<sup>−1.15</sup>)","293 mg/L"],["k<sub>30</sub>","0.23 × 1.047¹⁰","0.364/day"],["BOD₅ at 30 °C","293 × (1 − e<sup>−1.82</sup>)","245 mg/L"],["Tannery PE","500/0.08","6250 persons"]],answer:"Ultimate BOD 293 mg/L; in summer, 245 mg/L is exerted in 5 days; the tannery is like a town of 6250 people.",meaning:"Warm rivers lose oxygen faster: summer is the dangerous season (12.7).",mistakes:"Mixing base-10 and base-e rate constants."}],
apply:`<div class="apply">
<p><span class="tag rec">Good practice</span>Characterise sewage by sampling over the day (composite samples); measure BOD, COD, TSS, nitrogen and phosphorus for design.</p>
<p><span class="tag acad">Academic simplification</span>Single first-order constant; real BOD curves have lags and a nitrogenous stage.</p></div>`,
code:[],
stops:`The drain is not "hungry"; bacteria consume oxygen in proportion to the remaining biodegradable matter, which BOD measures.`,
practice:[
{level:"basic",q:"BOD is conventionally measured over:",o:["1 day at 27 °C","5 days at 20 °C","10 days at 30 °C","20 days at 20 °C"],a:1,w:"Indian labs also use 3 days at 27 °C."},
{level:"basic",q:"Septic sewage is recognised by:",o:["Grey colour, earthy smell","Black colour, H₂S smell","Clear water","Green colour"],a:1,w:"Anaerobic."},
{level:"pre",q:"If k<sub>D</sub> (base 10) = 0.1/day, the base-e rate k is:",o:["0.1","0.23","0.0434","1.0"],a:1,w:"× 2.303."},
{level:"pre",q:"Which is always ≥ ultimate carbonaceous BOD for the same sample?",o:["BOD₅","COD","TSS","Chlorides"],a:1,w:"Chemical oxidation."},
{level:"pre",q:"Increase of temperature makes the BOD rate constant:",o:["Smaller","Larger","Unchanged","Zero"],a:1,w:"θ<sup>T−20</sup>."},
{level:"main",ar:true,q:"Assertion (A): BOD₅/COD indicates the biodegradability of a waste. Reason (R): COD includes organic matter that bacteria cannot readily oxidise.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"Low ratio: refractory."}],
remember:["BODt = L0(1 − e^−kt); k = 2.303kD.","kT = k20 θ^(T − 20), θ ≈ 1.047.","COD ≥ BODu; BOD5/COD ≥ 0.4–0.5 biodegradable.","PE = BOD load/per capita BOD.","Septic: black, H2S."],
formulas:[["BOD","BODt = L0(1 − e^−kt)"],["Temperature","kT = k20θ^(T−20)"],["Population equivalent","PE = load/(g/person/day)"]],
sources:["PW · Environment · Characteristics of Sewage (class notes, DPP)","Numbers in qa/act12_checks.py"]
});

NAGAR.q(12,{
t:"Why did the fish die below the outfall?",short:"Sewage treatment, sludge and disposal",
sub:"Preliminary and primary treatment · biological kinetics · activated sludge: F/M, SRT, HRT, SVI, recirculation · trickling filters · ponds, lagoons, ditches · anaerobic (UASB) · septic and Imhoff tanks · sludge · effluent disposal and the oxygen sag · reuse",
builds:`<a href="#act12-q6">12.6 BOD</a>`,leads:`<a href="#act12-q8">12.8 Industrial waste</a>`,
walk:{photo:"a12-fishkill",place:"Far below the outfall",sk:"siltline",why:["poor planning","corruption"],sees:"Dead fish lie along the river, about three days downstream of the drain. Just below the drain the fish were still alive. The oxygen fell slowly on the way and was lowest here."},
talk:[
["n","The riverbank, silver with dead fish, far below the drain."],
["d","Why here, so far downstream, and not at the drain itself?"],
["v","Bacteria take time to eat the sewage, while the river slowly takes oxygen back from the air. Oxygen falls, reaches a lowest point downstream, then recovers. That lowest point fell below what fish need, here, in the heat."],
["d","The oxygen sag."],
["v","Streeter and Phelps. And the cure: treat the sewage so the sag stays shallow. Let's design an activated sludge plant too."]],
feeling:`<p>Biological treatment does deliberately, in tanks, what the river would do slowly and at the cost of its life: bacteria eat the organic matter. Activated sludge keeps a dense, aerated population of microbes in a tank and recycles them; trickling filters grow them on stones; ponds use algae and sunlight. The effluent then enters the river with a BOD low enough that the oxygen sag stays above the level fish need.</p>`,
voice:{who:"The river speaks",text:`<p>I can clean a little of the town's waste every day, breathing the air as I go. You gave me more than I could clean, in the hottest week. My breath ran out three days downstream. Treat it first.</p>`},
theory:`<h4>Treatment train</h4>
<p>Preliminary: screens, grit chambers (velocity about 0.3 m/s), skimming tanks. Primary sedimentation (removes about 30–35 % BOD, 60 % SS). Secondary (biological). Tertiary (nutrients, disinfection) as required.</p>
<h4>Activated sludge</h4>
<div class="eq">F/M = QS<sub>0</sub>/(VX) · HRT = V/Q · SRT θ<sub>c</sub> = VX/(Q<sub>w</sub>X<sub>r</sub> + (Q − Q<sub>w</sub>)X<sub>e</sub>) ≈ VX/(Q<sub>w</sub>X<sub>r</sub>) · recirculation r = Q<sub>r</sub>/Q = X/(X<sub>r</sub> − X) · SVI = settled volume (mL/L)/MLSS (g/L), X<sub>r</sub> ≈ 10⁶/SVI</div>
<p>Kinetics: Monod μ = μ<sub>max</sub>S/(K<sub>s</sub> + S); yield Y; endogenous decay k<sub>d</sub>. Modifications: conventional, complete mix, extended aeration, contact stabilisation, step aeration, oxidation ditch, SBR, MBBR.</p>
<h4>Attached growth and others</h4>
<p>Trickling filter (NRC): E = 100/[1 + 0.4432√(W/VF)], recirculation factor F = (1 + R)/(1 + 0.1R)². RBCs. Oxidation ponds and aerated lagoons; UASB (anaerobic, biogas). On-site: septic tank (detention 1–2 days, sludge storage), soak pit, Imhoff tank.</p>
<h4>Sludge and disposal</h4>
<p>Thickening, anaerobic digestion (mesophilic about 35 °C), drying beds, dewatering, disposal or reuse as manure. Effluent disposal by dilution; Streeter–Phelps: t<sub>c</sub> = [1/(k<sub>r</sub> − k<sub>d</sub>)] ln{(k<sub>r</sub>/k<sub>d</sub>)[1 − D<sub>0</sub>(k<sub>r</sub> − k<sub>d</sub>)/(k<sub>d</sub>L<sub>0</sub>)]}, D<sub>c</sub> = (k<sub>d</sub>/k<sub>r</sub>)L<sub>0</sub>e<sup>−k<sub>d</sub>t<sub>c</sub></sup>. Land treatment and reuse (irrigation, industrial cooling) with standards.</p>
<p class="trap"><b>Exam traps.</b> SRT (not HRT) controls the process. A high SVI (above about 150) means bulking sludge. In Streeter–Phelps, the critical point is downstream, at t<sub>c</sub>.</p>`,
deriv:[{t:"Recirculation ratio",open:true,steps:["Mass balance on solids entering the aeration tank (influent solids neglected): Q<sub>r</sub>X<sub>r</sub> = (Q + Q<sub>r</sub>)X.","Divide by Q: rX<sub>r</sub> = (1 + r)X.","Solve."],res:"r = X/(Xr − X)"}],
sim:{name:"sag",title:"keep the river breathing",cap:"Streeter–Phelps oxygen sag below the outfall (river 9 m³/s, effluent 1 m³/s; k<sub>d</sub> 0.2, k<sub>r</sub> 0.4 per day; saturation 9.1 mg/L). Change the effluent BOD and see the minimum DO."},
solved:[
{t:"The oxygen sag, untreated and treated",level:"main",given:"River 9 m³/s with DO 8 and BOD<sub>u</sub> 2 mg/L; effluent 1 m³/s with DO 1 and BOD<sub>u</sub> 200 mg/L (untreated) or 30 mg/L (treated); DO saturation 9.1 mg/L; k<sub>d</sub> = 0.2, k<sub>r</sub> = 0.4 per day.",req:"Critical time and minimum DO in both cases.",assume:"Complete mixing at the outfall.",eq:"t<sub>c</sub>, D<sub>c</sub> (Streeter–Phelps)",rows:[["Mixed DO, D<sub>0</sub>","(72 + 1)/10 = 7.3","1.8 mg/L"],["L<sub>0</sub> untreated","(18 + 200)/10","21.8 mg/L"],["t<sub>c</sub>","5 ln[2(1 − 1.8 × 0.2/(0.2 × 21.8))]","3.0 days"],["D<sub>c</sub>","0.5 × 21.8 × e<sup>−0.607</sup>","5.94 → DO 3.2 mg/L ✗ (fish need about 4–5)"],["Treated L<sub>0</sub>","(18 + 30)/10","4.8 mg/L"],["Treated minimum DO","t<sub>c</sub> 1.1 days","7.2 mg/L ✓"]],answer:"Untreated: DO falls to 3.2 mg/L about three days' travel downstream; treated to 30 mg/L, it never falls below 7.2.",meaning:"Treatment, not dilution, keeps the river alive.",mistakes:"Using effluent BOD alone instead of the mixed L<sub>0</sub>."},
{t:"Running the activated sludge plant",level:"main",given:"Q = 10 000 m³/day; S<sub>0</sub> = 200 mg/L; aeration tank 3000 m³; MLSS X = 3000 mg/L; SVI = 90 mL/g; target SRT 10 days.",req:"F/M, HRT, X<sub>r</sub>, recirculation ratio, waste sludge flow.",assume:"Effluent solids neglected.",eq:"See theory",rows:[["F/M","10 000 × 200/(3000 × 3000)","0.22 per day"],["HRT","3000/10 000 × 24","7.2 h"],["X<sub>r</sub>","10⁶/90","11 100 mg/L"],["r","3000/(11 100 − 3000)","0.37"],["Q<sub>w</sub>","3000 × 3000/(10 × 11 100)","81 m³/day"]],answer:"F/M 0.22/day, HRT 7.2 h, recycle 37 %, waste 81 m³/day.",meaning:"A conventional plant in good health (SVI 90: settles well).",mistakes:"Confusing SRT with HRT."},
{t:"A high-rate trickling filter (PW sheet)",level:"pre",given:"Flow 4.5 MLD; recirculation ratio 1.4; raw BOD 250 mg/L, 25 % removed in primary; effluent 50 mg/L; depth 1.5 m.",req:"Filter diameter.",assume:"NRC formula.",eq:"E = 100/[1 + 0.4432√(W/VF)]",rows:[["BOD to filter","250 × 0.75","187.5 mg/L"],["E","(187.5 − 50)/187.5","73.3 %"],["F","2.4/1.14²","1.847"],["W","4500 × 187.5/1000","844 kg/day"],["V","W/[F × ((100/E − 1)/0.4432)²]","679 m³"],["D","√(4 × 679/(1.5π))","24.0 m (PW key 23.8)"]],answer:"About 24 m diameter.",meaning:"The small difference from the key comes from rounding of the NRC constants.",mistakes:"Using raw BOD instead of the primary effluent."}],
apply:`<div class="apply">
<p><span class="tag rec">Good practice</span>Effluent standards set by the pollution control boards (not on disk); monitor DO downstream; sludge digestion with biogas recovery; treated wastewater reuse.</p>
<p><span class="tag acad">Academic simplification</span>Streeter–Phelps assumes steady flow, uniform mixing and first-order kinetics; it ignores algae and sediment oxygen demand.</p></div>`,
code:[],
stops:`The river's "breath" is reaeration, k<sub>r</sub>D: it supplies oxygen in proportion to the deficit, and when deoxygenation outruns it, DO falls.`,
practice:[
{level:"basic",q:"F/M ratio in an ASP is:",o:["QS₀/VX","VX/QS₀","Q/V","X/S"],a:0,w:"Food to microorganisms."},
{level:"basic",q:"SVI above about 150 mL/g indicates:",o:["Good settling","Bulking sludge","Rising sludge from denitrification only","No sludge"],a:1,w:"Filamentous growth."},
{level:"pre",q:"Recirculation ratio for X = 2500 mg/L and X<sub>r</sub> = 10 000 mg/L:",o:["0.25","0.33","0.4","0.5"],a:1,w:"2500/7500."},
{level:"pre",q:"In the oxygen sag curve, the critical point is where:",o:["DO is maximum","Deoxygenation equals reaeration rate (minimum DO)","BOD is zero","The outfall is"],a:1,w:"dD/dt = 0."},
{level:"pre",q:"UASB reactors are:",o:["Aerobic attached growth","Anaerobic suspended growth with sludge blanket","Aerated lagoons","Trickling filters"],a:1,w:"Upflow anaerobic sludge blanket."},
{level:"main",ar:true,q:"Assertion (A): SRT is the main operational control in activated sludge plants. Reason (R): It determines which microorganisms can grow and the quality of the effluent.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"Washout below minimum SRT."}],
remember:["F/M = QS0/VX; HRT = V/Q; SRT ≈ VX/(QwXr).","r = X/(Xr − X); Xr ≈ 10⁶/SVI.","NRC: E = 100/[1 + 0.4432√(W/VF)], F = (1 + R)/(1 + 0.1R)².","Streeter–Phelps tc, Dc.","Primary removes ~30–35 % BOD, ~60 % SS."],
formulas:[["F/M","QS0/(VX)"],["Recirculation","r = X/(Xr − X)"],["NRC","E = 100/[1 + 0.4432√(W/VF)]"],["Critical deficit","Dc = (kd/kr)L0 e^(−kd tc)"]],
sources:["PW · Environment · Sewage Treatment (class notes); Sewage Treatment DPP Q17 (typed key 23.8)","Numbers in qa/act12_checks.py"]
});

NAGAR.q(12,{
t:"What is the dyeing unit pouring into the drain?",short:"Industrial wastewater and effluent treatment",
sub:"Characteristics of industrial wastes (textile, dairy, tannery, distillery, sugar, paper) · volume and strength reduction · equalisation and neutralisation · effluent treatment plants and common ETPs · institutional sewage",
builds:`<a href="#act12-q7">12.7 Treatment</a>`,leads:`<a href="#act12-q9">12.9 Solid waste</a>`,
walk:{place:"The dyeing unit's back wall",sk:"salt",why:["corruption","poor planning"],plain:1,sees:"Behind the dyeing works, a pipe sticks out of the wall. Bright blue, hot and alkaline water runs from it into the town's drain. The works has a treatment plant of its own, but it stands still, because running it costs money and nobody checked."},
talk:[
["n","A wall, a pipe, and a stream of blue water steaming into the drain."],
["d","It's coloured, hot and smells of soap and chemicals."],
["v","Industrial wastes differ from sewage: some are strong in organics (dairy, distillery), some toxic (tannery chrome), some coloured and alkaline (dyeing), some hot. They upset a municipal plant's bacteria if mixed raw. Each industry must treat or pretreat its own waste."],
["d","And small units can share a plant."],
["v","A common effluent treatment plant. Let's see the steps."]],
feeling:`<p>Industrial wastewater must first be reduced (water reuse, process changes, segregation of strong streams), then equalised (to even out flow and strength), neutralised (pH), and treated by physical, chemical and biological processes suited to its pollutants. Small units benefit from CETPs. Discharge standards are set by the pollution control boards.</p>`,
voice:{who:"The blue drain speaks",text:`<p>I carry the colours of a hundred saris, hot and bitter with soda. The town's bacteria cannot eat me; the river cannot wash me. Neutralise me, take my colour, cool me, and let me go.</p>`},
theory:`<h4>Typical wastes</h4>
<ul class="plain"><li>Textile and dyeing: colour, high pH, temperature, COD; treatment by equalisation, neutralisation, coagulation, biological, adsorption or oxidation for colour.</li>
<li>Dairy: high BOD, fats; biological treatment works well.</li>
<li>Tannery: chromium, sulphides, salts, high BOD; chrome recovery and segregation.</li>
<li>Distillery (spent wash): very high BOD and COD, dark colour; anaerobic digestion with biogas, evaporation, composting.</li>
<li>Sugar, paper and pulp (lignin, colour), pharmaceuticals, electroplating (heavy metals, cyanide).</li></ul>
<h4>Steps</h4>
<p>Volume reduction (recycling, good housekeeping), strength reduction (process change, by-product recovery), equalisation tanks (flow and load), neutralisation (lime or acid; mixing acidic and alkaline streams), proportioning to municipal sewers where allowed, ETP and CETP; zero liquid discharge for some industries. Institutional and hospital wastes need segregation and disinfection.</p>
<p class="trap"><b>Exam traps.</b> Equalisation evens flow and strength, it does not remove pollutants. Chromium from tanneries must be removed before biological treatment.</p>`,
solved:[
{t:"How big a town is the dyeing unit?",level:"basic",given:"The unit's waste carries 500 kg of BOD a day (12.6).",req:"Population equivalent.",assume:"80 g BOD/person/day.",eq:"PE = load/per capita",rows:[["PE","500/0.08","6250 persons"]],answer:"Equal to 6250 people's sewage, plus colour, heat and alkalinity the town's sewage does not have.",meaning:"One small unit loads the drain like a new suburb.",mistakes:"Ignoring non-BOD pollutants."}],
apply:`<div class="apply">
<p><span class="tag rec">Good practice</span>Online effluent monitoring for large units; CETPs for clusters of small units; segregation of toxic streams; pollution control board consents (standards not on disk).</p>
<p><span class="tag acad">Academic simplification</span>Each industry's waste varies with process and day; design from measured composite samples.</p></div>`,
code:[],
stops:`The waste is not "bitter"; its alkalinity and dyes inhibit the bacteria that biological treatment relies on, which is why it must be neutralised and pretreated.`,
practice:[
{level:"basic",q:"The main purpose of an equalisation tank:",o:["Remove BOD","Even out flow and strength","Disinfect","Remove colour"],a:1,w:"Steadies the load."},
{level:"basic",q:"Chromium is a characteristic pollutant of:",o:["Dairy","Tannery","Sugar mill","Brewery"],a:1,w:"Chrome tanning."},
{level:"pre",q:"Distillery spent wash is commonly treated first by:",o:["Chlorination","Anaerobic digestion with biogas recovery","Sand filtration","Screening only"],a:1,w:"Very high BOD."},
{level:"pre",q:"A CETP serves:",o:["One large industry","A cluster of small industries","Only domestic sewage","Only hospitals"],a:1,w:"Common plant."},
{level:"pre",q:"Neutralisation of an acidic waste commonly uses:",o:["Alum","Lime","Chlorine","Activated carbon"],a:1,w:"Cheap base."},
{level:"main",ar:true,q:"Assertion (A): Raw industrial waste should not always be discharged to municipal sewers. Reason (R): Toxic or extreme-pH wastes can upset biological treatment and corrode sewers.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"Pretreatment."}],
remember:["Reduce volume and strength first.","Equalise, neutralise, then treat.","Textile: colour, pH; tannery: Cr; distillery: very high BOD/COD; dairy: BOD, fats.","CETPs for small units.","PE = BOD load/0.08 kg."],
formulas:[["Population equivalent","PE = BOD load/(0.08 kg/person/day)"]],
sources:["PW · Environment · Miscellaneous Treatment (class notes, DPP)","Numbers in qa/act12_checks.py"]
});
