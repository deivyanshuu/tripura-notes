/* Act 11: The river and the rain: chapters 11.1–11.4
   Numbers: _build/curriculum/qa/act11_checks.py; QA: _build/curriculum/qa/act11.md */
NAGAR.add(11,{
prologue:`<p>The river made Tripura and the river emptied it. Twice in a generation a flood called "once in a hundred years" came through the lanes. The rains are heavier now and less regular; the hills above are bare; the fields drink too much in one season and too little in the next.</p>
<p>Bhagavān Viśvakarmā walks with Deivyanshuu up the catchment and down to the fields. "You cannot fight a river," He says. "You can measure the rain, understand where it goes, store what you can, give the fields what they need and no more, and leave the river room. Hydrology is humility with numbers."</p>
<p class="small" style="margin-top:24px">ESE Paper II "Hydrology" and "Water Resources Engineering": precipitation, abstractions, runoff and hydrographs, floods and their routing, groundwater, reservoirs, irrigation requirement, canals, headworks, gravity dams, river training. No IS code text for these topics is on disk; formulas are derived or taken from standard texts, and PW sheet questions are used with their keys, each recomputed.</p>`
});

NAGAR.q(11,{
t:"How much rain really fell on the catchment?",short:"Hydrologic cycle and precipitation",
sub:"Hydrologic cycle and water budget; forms and types of precipitation; rain gauges and network density; missing data; consistency (double mass curve); mean areal rainfall; DAD and IDF curves; PMP",
builds:`2 Surveying (maps)`,leads:`<a href="#act11-q3">11.3 Runoff</a>, <a href="#act11-q4">11.4 Floods</a>`,
walk:{photo:"a11-raingauge",place:"The old rain gauge on the school roof",sk:"register",why:["poor planning"],sees:"On the school roof, the old rain gauge's funnel is cracked and full of leaves; the register beside it has years of blank pages. The town has no record of the storms that flooded it."},
talk:[
["n","They are on the roof of the school. The old rain gauge is cracked, and the register beside it has been blank for years."],
["d","What is this used for?"],
["v","It's a rain gauge. Rain falls into the funnel and collects in the bottle below. Every morning someone is supposed to measure the water and write it in that register. If they write 40 mm, it means that the rain would stand 40 mm deep on flat ground if none of it drained away."],
["d","Nobody has written anything here for years. Does that matter?"],
["v","It matters a lot. You have seen the flood wall, the raised wall along the river that is supposed to keep flood water out of the town. To decide where it should go and how high it should be, you have to know how much water the river can bring. That water comes from rain, and they had no rain records. So they guessed, and the river went around the wall."],
["d","What should they have done?"],
["v","They should have kept rain records for the whole catchment. The catchment is all the land whose rain drains into this river, so those hills are part of it too. I'll take you through it step by step. First, how many gauges you need. Then what to do when a reading is missing, how to check an old record, and how to get one average figure for the whole area."]],
feeling:`<p>Rain is measured with gauges, and each gauge only tells you about the spot where it stands. To get one reliable figure for a whole catchment, you need enough gauges, you have to fill in missing readings and correct records that changed part-way, and then you average the gauges according to the area each one stands for.</p>`,
voice:{who:"The rain gauge speaks",text:`<p>For thirty years I caught the rain<br>that fell upon this roof of mine.<br>Each morning someone read me plain<br>and wrote the depth down, line by line.</p>
<p>Then one by one the mornings passed<br>and no one climbed the stair to look.<br>The flood came through the lanes at last.<br>They searched for numbers in my book.</p>
<p>The book was blank. So mend me, please,<br>and put more gauges on the hill.<br>Write down each storm, and by degrees<br>you'll know how high the stream can fill.</p>`},
theory:`<h4>Where rain comes from</h4>
<p>The sun evaporates water from the sea, lakes, soil and plants. The vapour rises, cools and turns into tiny drops, which we see as clouds. When the drops grow heavy enough, they fall. Some of that water runs into rivers, some soaks into the ground, and some evaporates again. This loop is called the <b>hydrologic cycle</b>.</p>
<p>For any catchment you can keep an account of the water, just like a bank account. What comes in, minus what goes out, is the change in what is stored. This is the <b>water budget</b>:</p>
<div class="eq" data-own>P − R − G − E − T = ΔS</div>
<p>P is the rain that falls, R is the water that runs off in streams, G is the groundwater that flows out, E is evaporation and T is the water given off by plants. ΔS is the change in the water stored in the catchment. All of them are measured over the same period, in the same unit.</p>
<h4>What makes it rain</h4>
<p>Air has to rise before it can rain. As it rises it cools, and cold air can't hold as much vapour, so the extra turns into drops. Rain is put into three types according to <b>what makes the air rise</b>.</p>
<figure class="lfig">${FIG.rise}</figure>
<ul class="plain"><li><b>Convective:</b> the ground gets hot and warms the air above it. Warm air is lighter, so it rises. This gives short, heavy showers over a small area, like a summer afternoon thunderstorm.</li>
<li><b>Orographic:</b> moist wind meets a hill or mountain and has to climb it. It rains on the side facing the wind (the windward side), and the far side stays dry. The heavy rain on the western side of the Western Ghats is an example.</li>
<li><b>Cyclonic:</b> air flows in from all sides towards an area of low pressure and is pushed upward. If warm and cold air meet along a boundary (a front), it is called frontal. If there is no front, it is non-frontal. This rain covers a large area and can last for days.</li></ul>
<p>In India, the south-west monsoon from June to September brings about three-quarters of the year's rain.</p>
<h4>The forms it falls in</h4>
<p>All water that falls from the sky is called <b>precipitation</b>, not only rain.</p>
<ul class="plain"><li><b>Rain:</b> drops from 0.5 mm to about 6 mm across.</li>
<li><b>Drizzle:</b> drops smaller than 0.5 mm that seem to float, falling at less than 1 mm per hour.</li>
<li><b>Snow:</b> ice crystals. Fresh snow is light: about 10 mm of it melts down to 1 mm of water.</li>
<li><b>Sleet:</b> raindrops that freeze on the way down.</li>
<li><b>Hail:</b> lumps of ice more than about 8 mm across, formed in strong thunderstorms.</li></ul>
<h4>The gauges themselves</h4>
<p>A <b>non-recording</b> gauge only collects the rain, and a person measures it once a day, at 8:30 in the morning in India. The standard one here is Symons' gauge. A <b>recording</b> gauge also notes the time, so you can see how hard it rained at each moment. The three kinds are:</p>
<ul class="plain"><li><b>Tipping bucket:</b> a tiny bucket tips over each time it fills, and every tip is counted.</li>
<li><b>Weighing:</b> the collected rain is weighed all the time.</li>
<li><b>Natural siphon (float type):</b> a float rises with the water and moves a pen on a chart. When the chamber is full it empties itself by a siphon.</li></ul>
<h4>Three terms used in design</h4>
<ul class="plain"><li><b>DAD curves (depth–area–duration):</b> the larger the area, the smaller the average depth of rain from one storm, because the heaviest rain falls only near the centre. These curves show how the depth falls off with area for storms of different lengths.</li>
<li><b>IDF curves (intensity–duration–frequency):</b> short storms can be very intense, and long storms are gentler on average. Rare storms are more intense than common ones. These curves give the intensity to use when you design a drain.</li>
<li><b>PMP (probable maximum precipitation):</b> the most rain that is physically possible at a place in a given time. It is used for the spillways of large dams, where failure would be a disaster.</li></ul>
<p>IDF curves are often written as one formula:</p>
<div class="eq" data-own>i = K T<sup>x</sup> / (t + a)<sup>n</sup></div>
<p>i is the rainfall intensity, T is the return period (how rare the storm is, in years) and t is how long the storm lasts. K, x, a and n are constants found from the rain records of that place.</p>
<p class="trap"><b>For the exam.</b> Use the normal ratio method when the normals differ by more than 10 %. The Thiessen method ignores hills, and the isohyetal method allows for them. A double mass curve checks whether a record is consistent. It does not fill in missing readings.</p>`,
solved:[
{t:"Finding a missing reading",level:"main",given:"Gauge X was broken during a storm. Its normal yearly rainfall is 1000 mm. Three gauges near it, A, B and C, have normals of 1100, 950 and 1200 mm. In this storm they recorded 90, 80 and 100 mm.",req:"How much rain probably fell at X in this storm.",assume:"Gauge C's normal is 20 % more than X's. That is over the 10 % limit, so a simple average is not allowed and we use the normal ratio method.",eq:"P<sub>x</sub> = (N<sub>x</sub>/n) × Σ(P<sub>i</sub>/N<sub>i</sub>), where N<sub>x</sub> is the normal at X, n is the number of neighbours, and P<sub>i</sub> and N<sub>i</sub> are the storm rain and the normal at each neighbour",rows:[["Divide each neighbour's storm rain by its normal, and add","90/1100 + 80/950 + 100/1200","0.2494"],["Multiply by X's normal, divided by 3 neighbours","(1000/3) × 0.2494","83.1 mm"]],answer:"About 83 mm of rain fell at X.",meaning:"A simple average of the three neighbours would be 90 mm. The answer is lower because two of the three neighbours are usually wetter than X.",mistakes:"Many students just average the three readings. Always compare the normals first. If any of them differs from X's by more than 10 %, the simple average is wrong."},
{t:"How many gauges, and the average over the catchment",level:"pre",given:"(a) The readings of the present gauges have a coefficient of variation of 30 %, and an error of 10 % is acceptable. (b) Four gauges recorded 85, 92, 77 and 105 mm. Their Thiessen polygons cover 0.30, 0.25, 0.20 and 0.25 of the catchment.",req:"(a) The number of gauges needed. (b) The average rain over the catchment.",assume:"The polygons have already been drawn on the map and their areas measured.",eq:"(a) N = (C<sub>v</sub>/ε)², where C<sub>v</sub> is the coefficient of variation and ε is the acceptable error. (b) P̄ = Σ(a<sub>i</sub>P<sub>i</sub>), where a<sub>i</sub> is each gauge's share of the area and P<sub>i</sub> is its rain",rows:[["(a) Number of gauges","(30/10)²","9 gauges"],["(b) Multiply each reading by its share of the area, and add","0.30 × 85 + 0.25 × 92 + 0.20 × 77 + 0.25 × 105","90.15 mm"]],answer:"(a) 9 gauges. (b) About 90 mm.",meaning:"Nine gauges are needed for this much variation, and the town has had only one.",mistakes:"In part (b), don't add the four readings and divide by 4. That treats all four gauges as equal, but the gauge with 0.30 of the area stands for more land than the one with 0.20, so it has to count for more."}],
apply:`<div class="apply">
<p><span class="tag rec">Good practice</span>Use standard gauges and read them every day at the same time. Put recording gauges in the hills, because that is where floods begin. Before you use an old record for design, check it with a double mass curve.</p>
<p><span class="tag acad">Where it is simplified</span>The Thiessen method pretends that all the land in a polygon gets exactly the same rain as its gauge. That is acceptable on flat land. In hills, draw isohyets.</p></div>`,
code:[],
stops:`No gauge is perfect. Wind blows some of the rain past the funnel, so a gauge usually reads a little low. That is why it should stand in the open, away from walls and trees, with its rim level.`,
practice:[
{level:"basic",q:"Which is the standard non-recording rain gauge in India?",o:["Tipping bucket gauge","Symons' gauge","Weighing gauge","Natural siphon gauge"],a:1,w:"The other three record the time as well, so they are recording gauges."},
{level:"basic",q:"Orographic rain falls when:",o:["The hot ground warms the air above it","Moist air is forced to climb over a mountain","Warm and cold air meet along a front","Air flows into an area of low pressure"],a:1,w:"“Oros” is Greek for mountain. The first option is convective rain, and the last two are cyclonic."},
{level:"pre",q:"What is a double mass curve used for?",o:["Filling in missing readings","Checking whether a gauge's record is consistent","Finding the average rain over an area","Finding the largest possible rain"],a:1,w:"If the line changes slope, something changed at the gauge."},
{level:"pre",q:"The coefficient of variation is 40 % and the acceptable error is 10 %. How many gauges are needed?",o:["4","8","16","40"],a:2,w:"N = (40/10)² = 16."},
{level:"pre",q:"The normal ratio method is used when the neighbours' normal rainfall differs from the missing gauge's by more than:",o:["5 %","10 %","25 %","50 %"],a:1,w:"Within 10 %, a simple average is good enough."},
{level:"main",ar:true,q:"Assertion (A): In hilly catchments, the isohyetal method gives the most accurate average rainfall. Reason (R): Isohyets can be drawn to allow for the effect of hills on rain.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"The person drawing the lines can take the hills into account. The Thiessen method can't."}],
remember:["Water budget: rain, minus everything that leaves the catchment, equals the change in the water stored there.","Number of gauges: N = (C_v/ε)². C_v is how much the readings vary and ε is the error you accept.","Missing reading: use a simple average if the normals are within 10 %. Otherwise use the normal ratio method.","Double mass curve: a change in slope means something changed at the gauge. Correct the later readings by the old slope divided by the new slope.","Average over an area: simple average if the gauges are evenly spread, Thiessen on flat land, isohyets in hills."],
formulas:[["Gauges","N = (C_v/ε)²"],["Normal ratio","P_x = (N_x/n)Σ(P_i/N_i)"],["Thiessen","P̄ = Σ(A_i/A) P_i"],["IDF","i = K T^x/(t + a)^n"]],
sources:["PW; Hydrology; Precipitation (class notes, extra question sheet)","Numbers in qa/act11_checks.py"]
});

NAGAR.q(11,{
t:"Where did the rain go before it reached the lanes?",short:"Abstractions: evaporation and infiltration",
sub:"Evaporation: factors, Dalton's law, pans and pan coefficients, reduction; evapotranspiration; interception and depression storage; infiltration capacity, Horton's equation, infiltrometers; φ-index and W-index",
builds:`<a href="#act11-q1">11.1 Rainfall</a>, <a href="#act3-q4">3.4 Permeability</a>`,leads:`<a href="#act11-q3">11.3 Runoff</a>, <a href="#act11-q7">11.7 Crop water</a>`,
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
<div class="eq">Horton: f = f<sub>c</sub> + (f<sub>0</sub> − f<sub>c</sub>)e<sup>−kt</sup><br>F(t) = f<sub>c</sub>t + (f<sub>0</sub> − f<sub>c</sub>)(1 − e<sup>−kt</sup>)/k</div>
<p>Measured by single- and double-ring infiltrometers (the outer ring limits lateral spread) and rainfall simulators. Factors: soil texture, moisture, vegetation, compaction, temperature.</p>
<h4>Indices</h4>
<p>φ-index: the constant loss rate above which all rainfall becomes runoff (found by trial: intervals with intensity below φ contribute nothing). W-index: average infiltration over the period of rain exceeding it, excluding initial losses (W ≤ φ).</p>
<p class="trap"><b>Exam traps.</b> When finding φ, drop intervals whose rainfall is less than φ and recompute. Paving reduces infiltration, raising runoff volume and peak.</p>`,
deriv:[{t:"Cumulative Horton infiltration",open:true,steps:["F(t) = ∫<sub>0</sub><sup>t</sup>[f<sub>c</sub> + (f<sub>0</sub> − f<sub>c</sub>)e<sup>−kτ</sup>]dτ.","= f<sub>c</sub>t + (f<sub>0</sub> − f<sub>c</sub>)(1 − e<sup>−kt</sup>)/k.","For large kt, F ≈ f<sub>c</sub>t + (f<sub>0</sub> − f<sub>c</sub>)/k."],res:"F(t) = f_c t + (f_0 − f_c)(1 − e^(−k t))/k"}],
solved:[
{t:"How fast the bazaar's soil drank (PW sheet)",level:"main",given:"f<sub>0</sub> = 10 mm/h, f<sub>c</sub> = 1.2 mm/h; 33 mm infiltrated in 10 hours; steady state reached within 10 h.",req:"Horton's k.",assume:"e<sup>−10k</sup> ≈ 0.",eq:"F = f<sub>c</sub>t + (f<sub>0</sub> − f<sub>c</sub>)/k",rows:[["f<sub>c</sub>t","1.2 × 10","12 mm"],["(f<sub>0</sub> − f<sub>c</sub>)/k","33 − 12","21 mm"],["k","(10 − 1.2)/21 = 8.8/21","0.419 per hour"]],answer:"k = 0.419 h⁻¹ (PW key).",meaning:"Paved, the same ground infiltrates almost nothing.",mistakes:"Forgetting the steady f<sub>c</sub>t part."},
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
remember:["E = K(e_w − e_a)f(u).","Pan coefficient: Class A ≈ 0.7.","Horton f = f_c + (f_0 − f_c)e^(−k t); F = f_c t + (f_0 − f_c)(1 − e^(−k t))/k.","φ-index by trial; W ≤ φ.","Paving ↑ runoff."],
formulas:[["Horton","f = f_c + (f_0 − f_c)e^(−k t)"],["Cumulative","F = f_c t + (f_0 − f_c)(1 − e^(−k t))/k"],["Dalton","E = K(e_w − e_a)f(u)"]],
sources:["PW; Hydrology; Evaporation & Transpiration, Infiltration & Runoff (class notes); Infiltration HW Q1, Q3, Q6 (typed key)","Numbers in qa/act11_checks.py"]
});

NAGAR.q(11,{
t:"Why did the lane flood within an hour of the storm?",short:"Runoff and hydrographs",
sub:"Runoff components; catchment characteristics; hydrograph components and base flow separation; unit hydrograph: assumptions, derivation, convolution; S-curve and change of duration; synthetic unit hydrographs; rational method",
builds:`<a href="#act11-q2">11.2 Abstractions</a>`,leads:`<a href="#act11-q4">11.4 Floods</a>, 12.5 Storm drains`,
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
deriv:[{t:"S-curve equilibrium discharge",open:true,steps:["An S-curve results from continuous excess at 1 cm per D hours, i.e. intensity 1/D cm/h.","At equilibrium, outflow = inflow: Q = (0.01/D m/h)(A × 10⁶ m²)/3600.","= 2.778A/D m³/s."],res:"Q_e = 2.778A/D"}],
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
remember:["UH: 1 cm excess, duration D.","Convolution Q_n = ΣP_m U_{n−m+1}.","Lagging (integer); S-curve Q_e = 2.778A/D.","N = 0.83A^0.2 days.","Rational Q = CIA/3.6."],
formulas:[["Convolution","Q_n = Σ P_m U_{n−m+1}"],["S-curve","Q_e = 2.778A/D"],["Rational","Q = CIA/3.6"]],
sources:["PW; Hydrology; Hydrographs (class notes); HW-01 Q1, Q6, Q7, Q8 (typed key)","Numbers in qa/act11_checks.py"]
});

NAGAR.q(11,{
t:"Can a hundred-year flood come twice in twenty years?",short:"Streams, floods and drought",
sub:"Stream gauging and rating curves; flood estimation: empirical, rational, unit hydrograph, frequency analysis (Gumbel, log-Pearson III); return period, risk and reliability; flood routing (reservoir, Muskingum); flood management; drought",
builds:`<a href="#act11-q3">11.3 Hydrographs</a>, 15.4 Probability`,leads:`<a href="#act11-q6">11.6 Reservoirs</a>, Finale`,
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
<div class="eq">Risk R = 1 − (1 − 1/T)<sup>n</sup><br>reliability = 1 − R</div>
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
{t:"The design flood at the ghat",level:"main",given:"Annual peak floods: mean 1200 m³/s, standard deviation 400 m³/s (long record).",req:"100-year flood by Gumbel; risk over 50 years; the return period for 10 % risk in 50 years.",assume:"Infinite-sample Gumbel.",eq:"x<sub>T</sub> = x̄ + Kσ<br>R = 1 − (1 − 1/T)<sup>n</sup>",rows:[["K<sub>100</sub>","−0.7797 × [0.5772 + ln ln(100/99)]","3.137"],["Q<sub>100</sub>","1200 + 3.137 × 400","2455 m³/s"],["Risk, 50 years","1 − 0.99<sup>50</sup>","39.5 %"],["T for 10 % risk","1/[1 − 0.9<sup>1/50</sup>]","475 years"]],answer:"Q<sub>100</sub> ≈ 2455 m³/s; a 40 % chance of exceedance in 50 years; for only 10 % risk, design for about 475 years.",meaning:"Two '100-year' floods in 20 years is unlucky but entirely possible (and climate change may make it likelier).",mistakes:"Treating return period as a schedule."},
{t:"Routing the flood through the reach",level:"pre",given:"Muskingum K = 12 h, x = 0.2, Δt = 6 h; I<sub>1</sub> = 20, I<sub>2</sub> = 60, O<sub>1</sub> = 20 m³/s.",req:"Coefficients and O<sub>2</sub>.",assume:"Standard Muskingum.",eq:"D = K − Kx + 0.5Δt",rows:[["D","12 − 2.4 + 3","12.6"],["C<sub>0</sub>, C<sub>1</sub>, C<sub>2</sub>","(3 − 2.4)/12.6; (3 + 2.4)/12.6; (12 − 2.4 − 3)/12.6","0.048, 0.429, 0.524 (sum 1)"],["O<sub>2</sub>","0.048 × 60 + 0.429 × 20 + 0.524 × 20","21.9 m³/s"]],answer:"O<sub>2</sub> ≈ 21.9 m³/s: the outflow lags the rising inflow.",meaning:"Storage in the reach attenuates and delays the peak; floodplain storage does the same, which is why floodplains should stay open.",mistakes:"Coefficients that do not sum to 1."}],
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
remember:["Area–velocity: 0.6 depth or (0.2 + 0.8)/2.","Dickens CA^3/4, Ryves CA^2/3.","Gumbel x_T = x̄ + Kσ; K = −(√6/π)[0.5772 + ln ln(T/(T − 1))].","Risk = 1 − (1 − 1/T)^n.","Muskingum O_2 = C_0 I_2 + C_1 I_1 + C_2 O_1."],
formulas:[["Gumbel","x_T = x̄ + Kσ"],["Risk","R = 1 − (1 − 1/T)^n"],["Muskingum","O_2 = C_0 I_2 + C_1 I_1 + C_2 O_1"],["Rating curve","Q = C(G − a)^β"]],
sources:["PW; Hydrology; Miscellaneous Topics (gauging, routing) (class notes); drought: thin PW coverage, standard concepts","Numbers in qa/act11_checks.py"]
});
