/* Act 11 · The river and the rain · chapters 11.1–11.4
   Numbers: _build/curriculum/qa/act11_checks.py; QA: _build/curriculum/qa/act11.md */
NAGAR.add(11,{
prologue:`<p>The river made Tripura and the river emptied it. Twice in a generation a flood called "once in a hundred years" came through the lanes. The rains are heavier now and less regular; the hills above are bare; the fields drink too much in one season and too little in the next.</p>
<p>Viśvakarmā walks with Deivyanshuu up the catchment and down to the fields. "You cannot fight a river," he says. "You can measure the rain, understand where it goes, store what you can, give the fields what they need and no more, and leave the river room. Hydrology is humility with numbers."</p>
<p class="small" style="margin-top:24px">ESE Paper II "Hydrology" and "Water Resources Engineering": precipitation, abstractions, runoff and hydrographs, floods and their routing, groundwater, reservoirs, irrigation requirement, canals, headworks, gravity dams, river training. No IS code text for these topics is on disk; formulas are derived or taken from standard texts, and PW sheet questions are used with their keys, each recomputed.</p>`
});

NAGAR.q(11,{
t:"How much rain really fell on the catchment?",short:"Hydrologic cycle and precipitation",
sub:"Hydrologic cycle and water budget · forms and types of precipitation · rain gauges and network density · missing data · consistency (double mass curve) · mean areal rainfall · DAD and IDF curves · PMP",
builds:`2 Surveying (maps)`,leads:`<a href="#act11-q3">11.3 Runoff</a> · <a href="#act11-q4">11.4 Floods</a>`,
walk:{photo:"a11-raingauge",place:"The old rain gauge on the school roof",sk:"register",why:["poor planning"],sees:"On the school roof, the old rain gauge's funnel is cracked and full of leaves; the register beside it has years of blank pages. The town has no record of the storms that flooded it."},
talk:[
["n","The school roof. A dented funnel, a register with dust on its open page."],
["d","Without these numbers, how did they decide how high to build the flood wall?"],
["v","They guessed. Rain is not uniform: it falls heavier on the hills than in the valley, and one gauge on a roof cannot speak for a whole catchment. We need a network of gauges, a way to fill their gaps, to test their consistency, and to average them over the area."],
["d","Then every flood estimate begins with honest rain."],
["v","Yes. Let's fill a missing record and average a storm."]],
feeling:`<p>Water circulates: evaporation, condensation, precipitation, infiltration, runoff, groundwater flow back to rivers and the sea. Over a catchment and a period, inflow minus outflow equals change in storage (the water budget). Rain is measured at points; hydrology turns point measurements into areal rainfall, fills missing data, checks consistency, and relates intensity, duration and frequency.</p>`,
voice:{who:"The rain gauge speaks",text:`<p>I held every storm that fell on this roof for thirty years, and then nobody read me. The floods came and nobody knew how much rain had made them. Clean me, and add my brothers on the hills.</p>`},
theory:`<h4>Precipitation</h4>
<p>Forms: drizzle, rain, snow, hail, sleet. Types by lifting: convective, orographic (windward slopes), cyclonic (frontal, non-frontal). India: south-west monsoon (June–September) brings most rain.</p>
<h4>Measurement</h4>
<ul class="plain"><li>Non-recording (Symons' gauge, standard in India); recording (tipping bucket, weighing, natural siphon); radar and satellite estimates.</li>
<li>Optimal number of gauges N = (C<sub>v</sub>/ε)² (C<sub>v</sub> coefficient of variation of existing gauges, ε allowable error, usually 10 %).</li>
<li>Missing data: arithmetic mean if normals differ by less than 10 %; otherwise normal ratio P<sub>x</sub> = (N<sub>x</sub>/n)Σ(P<sub>i</sub>/N<sub>i</sub>).</li>
<li>Consistency: double mass curve (cumulative station vs cumulative group mean); a break in slope shows a change (shifted gauge, new obstruction): correct by the slope ratio.</li></ul>
<h4>Areal rainfall and design storms</h4>
<p>Arithmetic mean, Thiessen polygons (weights = area fractions), isohyetal (most accurate with good data). DAD curves (depth–area–duration), IDF curves (intensity–duration–frequency; i = KT<sup>x</sup>/(t + a)<sup>n</sup>), PMP (probable maximum precipitation) for spillways of large dams.</p>
<p class="trap"><b>Exam traps.</b> Normal ratio when normals differ by more than 10 %. Thiessen ignores topography; isohyetal includes it. A double mass curve detects inconsistency, not missing data.</p>`,
solved:[
{t:"Filling the missing storm",level:"main",given:"Station X (normal 1000 mm) missed a storm; neighbours A, B, C (normals 1100, 950, 1200 mm) recorded 90, 80, 100 mm.",req:"Storm rainfall at X.",assume:"Normals differ by more than 10 %: normal ratio method.",eq:"P<sub>x</sub> = (N<sub>x</sub>/n)Σ(P<sub>i</sub>/N<sub>i</sub>)",rows:[["Σ P/N","90/1100 + 80/950 + 100/1200","0.2494"],["P<sub>x</sub>","1000/3 × 0.2494","83.1 mm"]],answer:"About 83 mm.",meaning:"X usually gets less rain than its neighbours, so its estimate is less than their average (90 mm).",mistakes:"Using a simple average when normals differ widely."},
{t:"How many gauges, and the catchment average",level:"pre",given:"(a) Existing gauges show C<sub>v</sub> = 30 %; allowable error 10 %. (b) Four gauges with Thiessen area fractions 0.30, 0.25, 0.20, 0.25 recorded 85, 92, 77, 105 mm.",req:"(a) Optimal number; (b) mean rainfall.",assume:"Thiessen polygons drawn on the map.",eq:"N = (C<sub>v</sub>/ε)²; P̄ = Σa<sub>i</sub>P<sub>i</sub>",rows:[["(a) N","(30/10)²","9 gauges"],["(b) P̄","0.30 × 85 + 0.25 × 92 + 0.20 × 77 + 0.25 × 105","90.15 mm"]],answer:"9 gauges; 90.2 mm.",meaning:"The town had one.",mistakes:"Weighting by gauge count instead of area."}],
apply:`<div class="apply">
<p><span class="tag rec">Good practice</span>IMD-standard gauges with daily readings; recording gauges on the hills; check every record with a double mass curve before design use.</p>
<p><span class="tag acad">Academic simplification</span>Thiessen weights assume rain varies linearly between gauges; hilly catchments need isohyets.</p></div>`,
code:[],
stops:`A gauge does not "hold" storms out of duty; it samples rain at one point, which is why a network and areal averaging are needed.`,
practice:[
{level:"basic",q:"The standard non-recording rain gauge in India is:",o:["Tipping bucket","Symons' gauge","Weighing gauge","Siphon gauge"],a:1,w:"IMD standard."},
{level:"basic",q:"Orographic precipitation results from:",o:["Convection","Air lifted over mountains","Fronts","Cyclones only"],a:1,w:"Windward slopes."},
{level:"pre",q:"A double mass curve is used to check:",o:["Missing data","Consistency of a record","Areal average","PMP"],a:1,w:"Break in slope."},
{level:"pre",q:"Optimal number of gauges for C<sub>v</sub> = 40 % and ε = 10 %:",o:["4","8","16","40"],a:2,w:"(40/10)²."},
{level:"pre",q:"The normal ratio method is used when normal annual rainfalls differ by more than:",o:["5 %","10 %","25 %","50 %"],a:1,w:"Otherwise simple mean."},
{level:"main",ar:true,q:"Assertion (A): The isohyetal method is the most accurate for areal rainfall in hilly catchments. Reason (R): Isohyets can be drawn using the influence of topography on rainfall.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"Judgement enters."}],
remember:["Water budget: P − R − E − G = ΔS.","N = (Cv/ε)².","Normal ratio: Px = (Nx/n)Σ(Pi/Ni).","Double mass curve: consistency.","Arithmetic, Thiessen, isohyetal; DAD, IDF, PMP."],
formulas:[["Gauges","N = (Cv/ε)²"],["Normal ratio","Px = (Nx/n)Σ(Pi/Ni)"],["Thiessen","P̄ = Σ(Ai/A)Pi"],["IDF","i = KT^x/(t + a)^n"]],
sources:["PW · Hydrology · Precipitation (class notes, extra question sheet)","Numbers in qa/act11_checks.py"]
});

NAGAR.q(11,{
t:"Where did the rain go before it reached the lanes?",short:"Abstractions: evaporation and infiltration",
sub:"Evaporation: factors, Dalton's law, pans and pan coefficients, reduction · evapotranspiration · interception and depression storage · infiltration capacity, Horton's equation, infiltrometers · φ-index and W-index",
builds:`<a href="#act11-q1">11.1 Rainfall</a> · <a href="#act3-q4">3.4 Permeability</a>`,leads:`<a href="#act11-q3">11.3 Runoff</a> · <a href="#act11-q7">11.7 Crop water</a>`,
walk:{place:"The paved bazaar",sk:"drainback",why:["poor planning","climate change"],sees:"Where the bazaar's ponds and gardens once were, everything is now paved. In the last storm, water ran off the paving almost as fast as it fell and poured into the lanes; the old ponds that soaked it up are gone."},
talk:[
["n","The bazaar, paved from wall to wall, its gutters stained by the last flood."],
["d","The storm was no bigger than before. Why was the flood?"],
["v","Because the ground stopped drinking. Rain first wets leaves, fills hollows, soaks into soil; only the rest runs off. Pave the soil and fill the ponds, and almost all of it runs off at once."],
["d","So the abstractions are the town's first flood defence."],
["v","Exactly. Let's measure how fast this soil once drank."]],
feeling:`<p>Not all rain becomes runoff. Some is intercepted by vegetation, some fills depressions, some evaporates, and much infiltrates into the soil at a rate that starts high and decays as the soil wets (Horton). The difference between rain and these losses is the rainfall excess that makes the flood (11.3). Indices like φ summarise the losses for a storm.</p>`,
voice:{who:"The buried pond speaks",text:`<p>I drank the first hour of every storm and gave it back slowly to the wells. They filled me with earth and paved me. Now the rain has nowhere to rest, and it runs to your doors.</p>`},
theory:`<h4>Evaporation and evapotranspiration</h4>
<ul class="plain"><li>Dalton: E = K(e<sub>w</sub> − e<sub>a</sub>)f(u): vapour pressure difference and wind. Factors: temperature, humidity, wind, pressure, water quality, area.</li>
<li>Pans: Class A (pan coefficient about 0.7), ISI standard pan (about 0.8), sunken pans (about 0.9). Lake evaporation = C<sub>p</sub> × pan evaporation.</li>
<li>Reduction: monomolecular films (cetyl alcohol), shading, reducing exposed area.</li>
<li>PET (ample water) and AET; Penman's equation, Blaney–Criddle (11.7); lysimeters.</li></ul>
<h4>Infiltration</h4>
<div class="eq">Horton: f = f<sub>c</sub> + (f<sub>0</sub> − f<sub>c</sub>)e<sup>−kt</sup>; F(t) = f<sub>c</sub>t + (f<sub>0</sub> − f<sub>c</sub>)(1 − e<sup>−kt</sup>)/k</div>
<p>Measured by single- and double-ring infiltrometers (the outer ring limits lateral spread) and rainfall simulators. Factors: soil texture, moisture, vegetation, compaction, temperature.</p>
<h4>Indices</h4>
<p>φ-index: the constant loss rate above which all rainfall becomes runoff (found by trial: intervals with intensity below φ contribute nothing). W-index: average infiltration over the period of rain exceeding it, excluding initial losses (W ≤ φ).</p>
<p class="trap"><b>Exam traps.</b> When finding φ, drop intervals whose rainfall is less than φ and recompute. Paving reduces infiltration, raising runoff volume and peak.</p>`,
deriv:[{t:"Cumulative Horton infiltration",open:true,steps:["F(t) = ∫<sub>0</sub><sup>t</sup>[f<sub>c</sub> + (f<sub>0</sub> − f<sub>c</sub>)e<sup>−kτ</sup>]dτ.","= f<sub>c</sub>t + (f<sub>0</sub> − f<sub>c</sub>)(1 − e<sup>−kt</sup>)/k.","For large kt, F ≈ f<sub>c</sub>t + (f<sub>0</sub> − f<sub>c</sub>)/k."],res:"F(t) = fct + (f0 − fc)(1 − e^−kt)/k"}],
solved:[
{t:"How fast the bazaar's soil drank (PW sheet)",level:"main",given:"f<sub>0</sub> = 10 mm/h, f<sub>c</sub> = 1.2 mm/h; 33 mm infiltrated in 10 hours; steady state reached within 10 h.",req:"Horton's k.",assume:"e<sup>−10k</sup> ≈ 0.",eq:"F = f<sub>c</sub>t + (f<sub>0</sub> − f<sub>c</sub>)/k",rows:[["f<sub>c</sub>t","1.2 × 10","12 mm"],["(f<sub>0</sub> − f<sub>c</sub>)/k","33 − 12","21 mm"],["k","8.8/21","0.419 per hour"]],answer:"k = 0.419 h⁻¹ (PW key).",meaning:"Paved, the same ground infiltrates almost nothing.",mistakes:"Forgetting the steady f<sub>c</sub>t part."},
{t:"Rainfall excess and φ-index (PW sheet)",level:"pre",given:"(a) 140-minute storm in 20-minute intervals: 6, 6, 18, 13, 2, 2, 12 mm/h; φ = 3 mm/h. (b) Storm mass curve with half-hour increments 0.25, 0.25, 0.6, 0.5, 1.0, 0.9, 2.2, 0.8, 0.8, 0.4 cm; direct runoff 3.5 cm.",req:"(a) Excess; (b) φ.",assume:"Constant loss rate.",eq:"Excess = Σ(i − φ)Δt for i > φ",rows:[["(a)","(3 + 3 + 15 + 10 + 9) × 1/3","13.3 mm"],["(b) trial: 7 intervals above φΔt","(6.8 − 3.5)/7","0.471 cm per half hour"],["(b) φ","0.471 × 2","0.943 cm/h (the 0.25 cm and 0.4 cm intervals lie below it ✓)"]],answer:"13.3 mm; 0.943 cm/h (PW keys).",meaning:"The φ-index lumps every loss into one number per storm.",mistakes:"Including intervals below φ in the count."}],
apply:`<div class="apply">
<p><span class="tag rec">Good practice</span>Keep ponds, permeable paving, recharge pits and green strips in town planning (Act 14); preserve forest cover in catchments.</p>
<p><span class="tag acad">Academic simplification</span>Horton's curve assumes ample supply; real infiltration also depends on rainfall intensity and soil layering.</p></div>`,
code:[],
stops:`The pond did not "rest" the rain by kindness: it stored volume and let it infiltrate slowly, lengthening the time to peak and lowering the peak.`,
practice:[
{level:"basic",q:"The pan coefficient of a Class A pan is about:",o:["0.5","0.7","0.9","1.2"],a:1,w:"Pans over-evaporate."},
{level:"basic",q:"In Horton's equation, infiltration capacity:",o:["Increases with time","Decays exponentially to f<sub>c</sub>","Is constant","Falls to zero"],a:1,w:"f = f<sub>c</sub> + (f<sub>0</sub> − f<sub>c</sub>)e<sup>−kt</sup>."},
{level:"pre",q:"A double-ring infiltrometer's outer ring:",o:["Measures evaporation","Reduces lateral spreading of water from the inner ring","Holds the gauge","Is optional"],a:1,w:"Buffer."},
{level:"pre",q:"Relation between W-index and φ-index:",o:["W > φ","W ≤ φ","W = 2φ","Unrelated"],a:1,w:"W excludes initial losses from the infiltration."},
{level:"pre",q:"Monomolecular films reduce:",o:["Infiltration","Evaporation from reservoirs","Interception","Runoff"],a:1,w:"Cetyl alcohol."},
{level:"main",ar:true,q:"Assertion (A): Urbanisation increases flood peaks. Reason (R): Impervious surfaces reduce infiltration and depression storage and speed up runoff.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"The bazaar."}],
remember:["E = K(ew − ea)f(u).","Pan coefficient: Class A ≈ 0.7.","Horton f = fc + (f0 − fc)e^−kt; F = fct + (f0 − fc)(1 − e^−kt)/k.","φ-index by trial; W ≤ φ.","Paving ↑ runoff."],
formulas:[["Horton","f = fc + (f0 − fc)e^−kt"],["Cumulative","F = fct + (f0 − fc)(1 − e^−kt)/k"],["Dalton","E = K(ew − ea)f(u)"]],
sources:["PW · Hydrology · Evaporation & Transpiration, Infiltration & Runoff (class notes); Infiltration HW Q1, Q3, Q6 (typed key)","Numbers in qa/act11_checks.py"]
});

NAGAR.q(11,{
t:"Why did the lane flood within an hour of the storm?",short:"Runoff and hydrographs",
sub:"Runoff components · catchment characteristics · hydrograph components and base flow separation · unit hydrograph: assumptions, derivation, convolution · S-curve and change of duration · synthetic unit hydrographs · rational method",
builds:`<a href="#act11-q2">11.2 Abstractions</a>`,leads:`<a href="#act11-q4">11.4 Floods</a> · 12.5 Storm drains`,
walk:{place:"The lower lane",sk:"flood",why:["poor planning","climate change"],sees:"A tide-mark of mud on the lower lane's walls, knee-high. The storm lasted two hours; the lane was under water within one, and drained by the next morning."},
talk:[
["n","The lower lane. A brown line on the whitewash, the height of a child."],
["d","It rained for two hours, and the flood rose and fell in a night."],
["v","The river at the lane's mouth answered the storm with a hydrograph: a rise, a peak, a recession. The shape depends on the catchment: its size, slope and surfaces. The unit hydrograph captures that shape once, and lets us build any storm's flood from it."],
["d","Like an echo, scaled to the storm."],
["v","Scaled and added. That is convolution."]],
feeling:`<p>A storm's runoff arrives at the outlet spread over time: first from nearby areas, then from farther ones. The hydrograph shows discharge against time: rising limb, crest, recession, and the base flow beneath from groundwater. The unit hydrograph is the direct runoff from 1 cm of excess rain falling uniformly in a given duration; because the catchment is assumed linear and time-invariant, larger and longer storms are built by scaling and shifting it.</p>`,
voice:{who:"The lane's wall speaks",text:`<p>Every storm writes on me. A short hard one writes high and quickly; a long gentle one writes low and slow. Learn my handwriting, and you will know what tomorrow's storm will write.</p>`},
theory:`<h4>Hydrographs</h4>
<p>Components: rising limb, crest, recession; time to peak, lag time, time base. Base flow separation: straight line, fixed base length N = 0.83A<sup>0.2</sup> days (A in km²), or extending the recession.</p>
<h4>Unit hydrograph</h4>
<ul class="plain"><li>Assumptions: uniform excess over the area and duration; linearity (proportionality); superposition; time invariance.</li>
<li>Derivation: DRH ordinates ÷ excess depth (cm).</li>
<li>Convolution: Q<sub>n</sub> = Σ P<sub>m</sub>U<sub>n−m+1</sub>.</li>
<li>Area check: Σ ordinates × Δt = A × 1 cm.</li>
<li>Change of duration: lagging (D to nD, n integer: average of n lagged UHs); S-curve for any duration: S-curve equilibrium Q<sub>e</sub> = 2.778A/D (A km², D h).</li>
<li>Synthetic UH: Snyder (t<sub>p</sub> = C<sub>t</sub>(LL<sub>ca</sub>)<sup>0.3</sup>), SCS; IUH and Nash's cascade (introduction).</li></ul>
<h4>Rational method (small catchments, urban drains)</h4>
<div class="eq">Q<sub>p</sub> = CIA/3.6 (Q m³/s, I mm/h for duration = time of concentration, A km²)</div>
<p class="trap"><b>Exam traps.</b> A UH is for 1 cm of excess, not 1 cm of rain. Lagging works only for integer multiples. S-curve equilibrium 2.778A/D.</p>`,
deriv:[{t:"S-curve equilibrium discharge",open:true,steps:["An S-curve results from continuous excess at 1 cm per D hours, i.e. intensity 1/D cm/h.","At equilibrium, outflow = inflow: Q = (0.01/D m/h)(A × 10⁶ m²)/3600.","= 2.778A/D m³/s."],res:"Qe = 2.778A/D"}],
sim:{name:"uhconv",title:"build the flood from the storm",cap:"Convolution: a 1-h unit hydrograph (0, 10, 30, 20, 10, 0 m³/s) and a storm of up to three hours of excess. Each hour's runoff is the UH scaled and shifted; the flood is their sum."},
solved:[
{t:"Building a flood from a two-hour storm",level:"main",given:"1-h UH ordinates 0, 10, 30, 20, 10, 0 m³/s at hourly intervals; storm excess 2 cm in the first hour, 3 cm in the second.",req:"Direct runoff hydrograph and peak.",assume:"Linearity, superposition.",eq:"Q<sub>n</sub> = Σ P<sub>m</sub>U<sub>n−m+1</sub>",rows:[["From hour 1 (× 2)","0, 20, 60, 40, 20, 0",""],["From hour 2 (× 3, lagged 1 h)","0, 0, 30, 90, 60, 30, 0",""],["Sum","0, 20, 90, 130, 80, 30, 0","peak 130 m³/s at 3 h"]],answer:"Peak 130 m³/s, three hours after the storm began.",meaning:"Paving (11.2) raises the excess, and the peak scales with it.",mistakes:"Adding without lagging."},
{t:"Four PW unit-hydrograph numbers",level:"pre",given:"(a) 2-h UH: 0, 5, 12, 25, 41 at 0–4 h; 4-h UH at 3 h. (b) 6-h UH 0, 5, 13, 30, 35, 32, 20, 14, 8, 4, 0 at 6-h steps; peak of 12-h UH. (c) 2-h UH 0, 12, 54, 126, 112, 94, 64, 36, 14, 0 at 2-h steps; peak of 4-h UH. (d) Triangular 6-h UH, base 64 h, peak 30 m³/s: S-curve equilibrium.",req:"As stated.",assume:"Superposition; S-curve.",eq:"U<sub>2D</sub>(t) = [U<sub>D</sub>(t) + U<sub>D</sub>(t − D)]/2",rows:[["(a)","(25 + 5)/2","15 m³/s"],["(b)","max of pair averages: (32 + 35)/2","33.5 m³/s"],["(c)","(112 + 126)/2","119 m³/s"],["(d) area","½ × 64 × 3600 × 30/0.01","345.6 km²"],["(d) Q<sub>e</sub>","2.778 × 345.6/6","160 m³/s"]],answer:"15; 33.5; 119; 160 m³/s (PW keys).",meaning:"Longer-duration UHs are flatter and lower.",mistakes:"(b) taking the average at the original peak time only."},
{t:"The lane's drain (rational method)",level:"basic",given:"Urban catchment 2 km², C = 0.6, design intensity 50 mm/h for its time of concentration.",req:"Peak discharge.",assume:"Rational method.",eq:"Q = CIA/3.6",rows:[["Q","0.6 × 50 × 2/3.6","16.7 m³/s"]],answer:"16.7 m³/s.",meaning:"Doubling the paved fraction raises C, and Q with it.",mistakes:"Using A in hectares with the 3.6 divisor."}],
apply:`<div class="apply">
<p><span class="tag rec">Good practice</span>Derive UHs from gauged floods where possible; use synthetic UHs (Snyder, CWC regional methods) for ungauged catchments; rational method only for small areas (a few km²).</p>
<p><span class="tag acad">Academic simplification</span>Linearity is an approximation: real catchments respond faster to big storms.</p></div>`,
code:[],
stops:`The wall's "handwriting" is the catchment's response function; the UH assumes it does not change with storm size, which is the linearity assumption.`,
practice:[
{level:"basic",q:"A unit hydrograph corresponds to:",o:["1 cm of rainfall","1 cm of rainfall excess","1 m³/s peak","1 hour of rain"],a:1,w:"Direct runoff."},
{level:"basic",q:"S-curve equilibrium discharge for A = 360 km² from a 6-h UH:",o:["60","100","166.7","360"],a:2,w:"2.778 × 360/6."},
{level:"pre",q:"The rational formula Q = CIA/3.6 uses A in:",o:["ha","km²","m²","acres"],a:1,w:"With I in mm/h."},
{level:"pre",q:"A 6-h UH can be converted to a 12-h UH by:",o:["Doubling ordinates","Averaging the UH and the UH lagged by 6 h","S-curve only","Halving the base"],a:1,w:"Integer multiple."},
{level:"pre",q:"Which assumption allows a 3 cm storm's DRH to be 3 × the UH?",o:["Time invariance","Linearity (proportionality)","Uniform rainfall","Base flow constancy"],a:1,w:"Proportionality."},
{level:"main",ar:true,q:"Assertion (A): Unit hydrograph theory is not used for very large catchments. Reason (R): Rainfall is rarely uniform over very large areas.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"Subdivide (a few thousand km²)."}],
remember:["UH: 1 cm excess, duration D.","Convolution Qn = ΣPmUn−m+1.","Lagging (integer); S-curve Qe = 2.778A/D.","N = 0.83A^0.2 days.","Rational Q = CIA/3.6."],
formulas:[["Convolution","Qn = Σ Pm Un−m+1"],["S-curve","Qe = 2.778A/D"],["Rational","Q = CIA/3.6"]],
sources:["PW · Hydrology · Hydrographs (class notes); HW-01 Q1, Q6, Q7, Q8 (typed key)","Numbers in qa/act11_checks.py"]
});

NAGAR.q(11,{
t:"Can a hundred-year flood come twice in twenty years?",short:"Streams, floods and drought",
sub:"Stream gauging and rating curves · flood estimation: empirical, rational, unit hydrograph, frequency analysis (Gumbel, log-Pearson III) · return period, risk and reliability · flood routing (reservoir, Muskingum) · flood management · drought",
builds:`<a href="#act11-q3">11.3 Hydrographs</a> · 15.4 Probability`,leads:`<a href="#act11-q6">11.6 Reservoirs</a> · Finale`,
walk:{photo:"a11-floodmarks",place:"The flood marks on the ghat steps",sk:"siltline",why:["climate change","poor planning"],sees:"On the ghat's old stone steps, two painted flood marks, twenty years apart, sit at almost the same height. Each was called a once-in-a-century flood."},
talk:[
["n","The ghat steps. Two painted lines, two dates, almost touching."],
["d","Both floods were called 'hundred-year'. Then someone was wrong."],
["v","Not necessarily. A hundred-year flood has a one-in-a-hundred chance every year, not one appearance per century. Over fifty years, the chance of seeing at least one is nearly forty per cent. And a changing climate may be shortening the return period itself."],
["d","So we must design for risk, not for a calendar."],
["v","Exactly. Let's estimate the flood, then route it."]],
feeling:`<p>Floods are random events with a probability distribution. The return period T is the average interval between floods of a given size; the probability of exceedance in any year is 1/T. The risk that a structure designed for T is exceeded at least once in its life of n years is 1 − (1 − 1/T)<sup>n</sup>. Flood routing tracks how a flood wave is delayed and flattened as it passes through a reservoir or a river reach.</p>`,
voice:{who:"The river speaks",text:`<p>I do not count years. Every monsoon I may rise as high as I ever have. You painted my marks and thought them rare; they were only unlikely, and unlikely things happen. Leave me room.</p>`},
theory:`<h4>Stream gauging</h4>
<p>Area–velocity method with current meters (velocity at 0.6 depth, or average of 0.2 and 0.8 depths); floats; slope–area; dilution (tracer); ultrasonic and electromagnetic methods. Rating curve Q = C(G − a)<sup>β</sup>; loop rating for unsteady flow.</p>
<h4>Flood estimation</h4>
<ul class="plain"><li>Empirical: Dickens Q = C<sub>D</sub>A<sup>3/4</sup> (north and central India), Ryves Q = C<sub>R</sub>A<sup>2/3</sup> (south India), Inglis (Maharashtra).</li>
<li>Rational (small), UH (medium), frequency analysis (gauged records).</li>
<li>Gumbel: x<sub>T</sub> = x̄ + Kσ, K = −(√6/π)[0.5772 + ln ln(T/(T − 1))] (infinite sample; finite samples use y<sub>n</sub>, S<sub>n</sub> tables). Log-Pearson III (used in the USA and often in India).</li>
<li>Plotting position: Weibull P = m/(N + 1).</li></ul>
<h4>Risk and design floods</h4>
<div class="eq">Risk R = 1 − (1 − 1/T)<sup>n</sup>; reliability = 1 − R</div>
<p>Spillways of large dams: PMF; barrages and bridges: about 50–100 years plus checks; urban drains: 2–10 years.</p>
<h4>Routing</h4>
<ul class="plain"><li>Reservoir (level-pool, modified Puls): (I<sub>1</sub> + I<sub>2</sub>)Δt/2 + (S<sub>1</sub> − O<sub>1</sub>Δt/2) = S<sub>2</sub> + O<sub>2</sub>Δt/2.</li>
<li>Channel (Muskingum): S = K[xI + (1 − x)O]; O<sub>2</sub> = C<sub>0</sub>I<sub>2</sub> + C<sub>1</sub>I<sub>1</sub> + C<sub>2</sub>O<sub>1</sub>, with C<sub>0</sub> + C<sub>1</sub> + C<sub>2</sub> = 1; x from 0 (reservoir) to 0.5 (pure translation).</li></ul>
<h4>Flood management and drought</h4>
<p>Structural: dams with flood cushions, levees, channel improvement, diversion, detention basins. Non-structural: flood plain zoning, forecasting and warning, insurance. Droughts: meteorological, hydrological, agricultural; indices (rainfall departure, SPI); management by storage, groundwater, crop planning, watershed development (thin PW coverage: standard concepts only).</p>
<p class="trap"><b>Exam traps.</b> A 100-year flood has a 63 % chance of occurring in 100 years, not 100 %. In Muskingum, C<sub>0</sub> can be negative if Δt is too small (Δt should exceed 2Kx).</p>`,
deriv:[{t:"Risk over a design life",open:true,steps:["Probability of no exceedance in one year: 1 − 1/T.","Independent years: no exceedance in n years: (1 − 1/T)<sup>n</sup>.","At least one exceedance: 1 − (1 − 1/T)<sup>n</sup>."],res:"R = 1 − (1 − 1/T)^n"}],
sim:{name:"muskingum",title:"route the flood",cap:"Muskingum routing of an inflow flood through a river reach. Change K and x and watch the outflow peak fall and shift later."},
solved:[
{t:"The design flood at the ghat",level:"main",given:"Annual peak floods: mean 1200 m³/s, standard deviation 400 m³/s (long record).",req:"100-year flood by Gumbel; risk over 50 years; the return period for 10 % risk in 50 years.",assume:"Infinite-sample Gumbel.",eq:"x<sub>T</sub> = x̄ + Kσ; R = 1 − (1 − 1/T)<sup>n</sup>",rows:[["K<sub>100</sub>","−0.7797 × [0.5772 + ln ln(100/99)]","3.137"],["Q<sub>100</sub>","1200 + 3.137 × 400","2455 m³/s"],["Risk, 50 years","1 − 0.99<sup>50</sup>","39.5 %"],["T for 10 % risk","1/[1 − 0.9<sup>1/50</sup>]","475 years"]],answer:"Q<sub>100</sub> ≈ 2455 m³/s; a 40 % chance of exceedance in 50 years; for only 10 % risk, design for about 475 years.",meaning:"Two '100-year' floods in 20 years is unlucky but entirely possible (and climate change may make it likelier).",mistakes:"Treating return period as a schedule."},
{t:"Routing the flood through the reach",level:"pre",given:"Muskingum K = 12 h, x = 0.2, Δt = 6 h; I<sub>1</sub> = 20, I<sub>2</sub> = 60, O<sub>1</sub> = 20 m³/s.",req:"Coefficients and O<sub>2</sub>.",assume:"Standard Muskingum.",eq:"D = K − Kx + 0.5Δt",rows:[["D","12 − 2.4 + 3","12.6"],["C<sub>0</sub>, C<sub>1</sub>, C<sub>2</sub>","0.6/12.6; 5.4/12.6; 6.6/12.6","0.048, 0.429, 0.524 (sum 1)"],["O<sub>2</sub>","0.048 × 60 + 0.429 × 20 + 0.524 × 20","21.9 m³/s"]],answer:"O<sub>2</sub> ≈ 21.9 m³/s: the outflow lags the rising inflow.",meaning:"Storage in the reach attenuates and delays the peak; floodplain storage does the same, which is why floodplains should stay open.",mistakes:"Coefficients that do not sum to 1."}],
apply:`<div class="apply">
<p><span class="tag rec">Good practice</span>Design floods from the CWC and IMD regional studies where records are short; flood plain zoning by flood frequency (homes and critical buildings kept out of the frequently flooded zones); forecasting and warning networks.</p>
<p><span class="tag acad">Academic simplification</span>Stationarity: classic frequency analysis assumes the climate does not change; this is increasingly doubtful.</p></div>`,
code:[],
stops:`The river does not "decide"; each year's peak is a draw from a distribution that we estimate from records, with uncertainty that grows with T and with a changing climate.`,
practice:[
{level:"basic",q:"The probability that a 50-year flood occurs in any given year:",o:["0.5","0.02","0.05","0.2"],a:1,w:"1/T."},
{level:"basic",q:"Dickens' formula is Q =",o:["CA<sup>2/3</sup>","CA<sup>3/4</sup>","CA<sup>1/2</sup>","CIA/3.6"],a:1,w:"Ryves uses 2/3."},
{level:"pre",q:"Risk that a 100-year flood occurs at least once in 100 years:",o:["1.0","0.63","0.37","0.01"],a:1,w:"1 − 0.99<sup>100</sup>."},
{level:"pre",q:"In Muskingum routing, x = 0 corresponds to:",o:["Pure translation","Reservoir (level-pool) storage","No storage","Infinite K"],a:1,w:"Storage depends on outflow only."},
{level:"pre",q:"Weibull plotting position:",o:["m/N","m/(N + 1)","(m − 0.5)/N","N/m"],a:1,w:"Return period (N + 1)/m."},
{level:"main",ar:true,q:"Assertion (A): Floodplain storage reduces flood peaks downstream. Reason (R): Water stored temporarily on the floodplain is released later, attenuating and delaying the peak.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"Routing."}],
remember:["Area–velocity: 0.6 depth or (0.2 + 0.8)/2.","Dickens CA^3/4, Ryves CA^2/3.","Gumbel xT = x̄ + Kσ; K = −(√6/π)[0.5772 + ln ln(T/(T − 1))].","Risk = 1 − (1 − 1/T)^n.","Muskingum O2 = C0I2 + C1I1 + C2O1."],
formulas:[["Gumbel","xT = x̄ + Kσ"],["Risk","R = 1 − (1 − 1/T)^n"],["Muskingum","O2 = C0I2 + C1I1 + C2O1"],["Rating curve","Q = C(G − a)^β"]],
sources:["PW · Hydrology · Miscellaneous Topics (gauging, routing) (class notes); drought: thin PW coverage, standard concepts","Numbers in qa/act11_checks.py"]
});
