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
theory:`<p>This part is for looking things up. The lesson above shows how each number is found.</p>
<h4>Where rain comes from</h4>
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
<p class="trap"><b>Where people slip in the exam.</b> Use the normal ratio method when the normals differ by more than 10 %. The Thiessen method ignores hills, and the isohyetal method allows for them. A double mass curve checks whether a record is consistent. It does not fill in missing readings.</p>`,
solved:[
{t:"Finding a missing reading",level:"main",given:"Gauge X was broken during a storm. In a normal year it gets 1000 mm. Its neighbours normally get 1100, 950 and 1200 mm. In this storm they caught 90, 80 and 100 mm.",req:"How much rain probably fell at X.",assume:"The last neighbour gets 20 % more than X, that's over the 10 % limit. So the plain average isn't allowed.",eq:"P<sub>x</sub> = (N<sub>x</sub>/n) × Σ(P<sub>i</sub>/N<sub>i</sub>)",
rows:[["<b>Each storm as a share of the normal year,</b> added up","90/1100 + 80/950 + 100/1200","0.2494"],["<b>Times the normal year of X,</b> divided by 3 neighbours","(1000 mm)/3 × 0.2494","83.1 mm"]],
answer:"About 83 mm.",meaning:"Write it into the register, and mark it as an estimate.",mistakes:"People take the plain average, 90 mm. Two of the neighbours always get more rain than X."},
{t:"How many gauges, and the average of the catchment",level:"pre",given:"(a) The readings vary with C<sub>v</sub> = 30 %, an error of 10 % is allowed. (b) Four gauges caught 85, 92, 77 and 105 mm. Their polygons cover 0.30, 0.25, 0.20 and 0.25 of the land.",req:"(a) Number of gauges. (b) Average rain.",assume:"The polygons are drawn and measured ([[thiessen]]).",eq:"N = (C<sub>v</sub>/ε)²<br>P̄ = Σ(A<sub>i</sub>/A)P<sub>i</sub>",
rows:[["<b>(a)</b>","((30 %)/(10 %))²","9 gauges"],["<b>(b)</b> Each reading times its share of the land","0.30 × 85 mm + 0.25 × 92 mm + 0.20 × 77 mm + 0.25 × 105 mm","90.15 mm"]],
answer:"(a) 9 gauges. (b) 90 mm.",meaning:"For half the error you need four times as many gauges.",mistakes:"In (b) people add the four and divide by 4. Then a gauge with much land counts as little as one with little land."}],
apply:`<div class="apply">
<p><span class="tag rec">Good practice</span>Use standard gauges and read them every day at the same time. Put recording gauges in the hills, because that is where floods begin. Before you use an old record for design, check it with a double mass curve.</p>
<p><span class="tag acad">Where it is simplified</span>The Thiessen method pretends that all the land in a polygon gets exactly the same rain as its gauge. That is acceptable on flat land. In hills, draw isohyets.</p></div>`,
code:[],
stops:`No gauge is perfect. Wind blows some of the rain past the funnel, so a gauge usually reads a little low. That is why it should stand in the open, away from walls and trees, with its rim level.`,
practice:[
{level:"basic",q:"Which is the standard non-recording rain gauge in India?",o:["Tipping bucket gauge","Symons' gauge","Weighing gauge","Natural siphon gauge"],a:1,w:"The other three record the time as well, so they are recording gauges."},
{level:"basic",q:"Orographic rain falls when:",o:["The hot ground warms the air above it","Moist air is forced to climb over a mountain","Warm and cold air meet along a front","Air flows into an area of low pressure"],a:1,w:"“Oros” is Greek for mountain. The first option is convective rain, and the last two are cyclonic."},
{level:"pre",q:"What is a double mass curve used for?",o:["Filling in missing readings","Checking whether a gauge's record is consistent","Finding the average rain over an area","Finding the largest possible rain"],a:1,w:"If the line changes slope, something changed at the gauge."},
{level:"pre",q:"The coefficient of variation is 40 % and the acceptable error is 10 %. How many gauges are needed?",o:["4","8","16","40"],a:2,w:"N = (C<sub>v</sub>/ε)² = ((40 %)/(10 %))² = 16 gauges."},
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
theory:`<p>This part is for looking things up. The lesson above explains each number.</p>
<h4>Water that dries up</h4>
<ul class="plain"><li>Dalton: E = K(e<sub>w</sub> − e<sub>a</sub>)f(u). e<sub>w</sub> is the pressure of the vapour at the water, e<sub>a</sub> the one in the air, and f(u) the part of the wind.</li>
<li>Lake = pan coefficient × pan: Class A 0.7, Indian Standard pan 0.8.</li>
<li>Less dries up if the surface is small, shaded or covered with a thin film of cetyl alcohol.</li>
<li>Potential evapotranspiration is what plants use if there's always enough water, the actual one what they really use. It's measured with a lysimeter or calculated with Penman or Blaney and Criddle.</li></ul>
<h4>Water that soaks in ([[horton]])</h4>
<div class="eq">Horton: f = f<sub>c</sub> + (f<sub>0</sub> − f<sub>c</sub>)e<sup>−kt</sup><br>F(t) = f<sub>c</sub>t + (f<sub>0</sub> − f<sub>c</sub>)(1 − e<sup>−kt</sup>)/k</div>
<p>f₀ is the rate at the start, f<sub>c</sub> the steady one, k says how fast it falls, F is the total. It's measured with two rings, so that the water of the inner one goes straight down.</p>
<h4>One loss for the whole storm ([[phi]])</h4>
<p>φ-index: the steady loss above which all rain runs off. W-index: the average loss without the water held back at the start. So W is never larger than φ.</p>
<p class="trap"><b>Where people slip in the exam.</b> Blocks with less rain than φ give nothing. Throw them out and calculate φ again. And look whether φ is asked per hour or per half hour.</p>`,
deriv:[{t:"Cumulative Horton infiltration",open:true,steps:["F(t) = ∫<sub>0</sub><sup>t</sup>[f<sub>c</sub> + (f<sub>0</sub> − f<sub>c</sub>)e<sup>−kτ</sup>]dτ.","= f<sub>c</sub>t + (f<sub>0</sub> − f<sub>c</sub>)(1 − e<sup>−kt</sup>)/k.","For large kt, F ≈ f<sub>c</sub>t + (f<sub>0</sub> − f<sub>c</sub>)/k."],res:"F(t) = f_c t + (f_0 − f_c)(1 − e^(−k t))/k"}],
solved:[
{t:"How fast the soil of the bazaar drank",level:"main",given:"f₀ = 10 mm/h, f<sub>c</sub> = 1.2 mm/h. In 10 hours 33 mm soaked in.",req:"k.",assume:"After 10 hours the soil has reached its steady rate.",eq:"F = f<sub>c</sub>t + (f₀ − f<sub>c</sub>)/k",
rows:[["<b>The steady part</b> ([[horton]])","1.2 × 10","12 mm"],["<b>What went in more</b> at the start","33 − 12","21 mm"],["<b>k</b>","(10 − 1.2)/21","0.419 per hour"]],
answer:"k = 0.419 per hour.",meaning:"Under the paving hardly any of these 33 mm would soak in.",mistakes:"People forget the steady part. Then k comes out as 0.27."},
{t:"How much runs off, and which φ?",level:"pre",given:"(a) A storm in blocks of 20 minutes: 6, 6, 18, 13, 2, 2 and 12 mm/h, φ = 3 mm/h. (b) A storm in half hours: 0.25, 0.25, 0.6, 0.5, 1.0, 0.9, 2.2, 0.8, 0.8 and 0.4 cm. 3.5 cm ran off.",req:"(a) What runs off. (b) φ.",assume:"The loss is steady. Only blocks with i above φ count. R is what runs off.",eq:"R = Σ(i − φ)Δt",
rows:[["<b>(a)</b> What lies above φ, each for ⅓ hour ([[phi]])","(3 + 3 + 15 + 10 + 9) × 1/3","13.3 mm"],["<b>(b)</b> Rain of the seven strongest blocks","0.6 + 0.5 + 1.0 + 0.9 + 2.2 + 0.8 + 0.8","6.8 cm"],["<b>(b)</b> Loss in each of them","(6.8 − 3.5)/7","0.471 cm in half an hour"],["<b>(b)</b> φ","0.471 × 2","0.943 cm/h"],["<b>Check:</b> the three others had less","0.25 and 0.4 < 0.471","✓"]],
answer:"(a) 13.3 mm. (b) 0.943 cm/h.",meaning:"One number stands for all the losses of the storm.",mistakes:"In (b) people divide by all ten blocks. Three of them gave nothing to the river."}],
apply:`<div class="apply">
<p><span class="tag rec">Good practice</span>When you plan a town, keep its ponds, leave green strips, use paving that lets water through, and dig pits where rain can soak in. And keep the forest on the hills.</p>
<p><span class="tag acad">Academic simplification</span>Horton's curve is only right if it rains at least as hard as the soil can drink.</p></div>`,
code:[],
stops:`The pond did not "rest" the rain by kindness: it stored volume and let it infiltrate slowly, lengthening the time to peak and lowering the peak.`,
practice:[
{level:"basic",q:"The pan coefficient of a Class A pan is about:",o:["0.5","0.7","0.9","1.2"],a:1,w:"Pans over-evaporate."},
{level:"basic",q:"In Horton's equation, infiltration capacity:",o:["Increases with time","Decays exponentially to f<sub>c</sub>","Is constant","Falls to zero"],a:1,w:"f = f<sub>c</sub> + (f<sub>0</sub> − f<sub>c</sub>)e<sup>−kt</sup>."},
{level:"pre",q:"A double-ring infiltrometer's outer ring:",o:["Measures evaporation","Reduces lateral spreading of water from the inner ring","Holds the gauge","Is optional"],a:1,w:"Buffer."},
{level:"pre",q:"Relation between W-index and φ-index:",o:["W > φ","W ≤ φ","W = 2φ","Unrelated"],a:1,w:"W excludes initial losses from the infiltration."},
{level:"pre",q:"Monomolecular films reduce:",o:["Infiltration","Evaporation from reservoirs","Interception","Runoff"],a:1,w:"Cetyl alcohol."},
{level:"main",ar:true,q:"Assertion (A): Urbanisation increases flood peaks. Reason (R): Impervious surfaces reduce infiltration and depression storage and speed up runoff.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"The bazaar."}],
remember:["Evaporation grows with e_w − e_a and with the wind (Dalton).", "Lake = 0.7 × Class A pan.", "Horton: f = f_c + (f_0 − f_c)e^(−k t). Total F = f_c t + (f_0 − f_c)(1 − e^(−k t))/k.", "φ-index: only what lies above φ runs off. Blocks below φ count zero.", "Paved ground: more water runs off, and faster."],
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
theory:`<p>This part is for looking things up. The lesson above shows how a flood is built up.</p>
<h4>The hydrograph ([[hydroparts]])</h4>
<p>It rises, has a peak and falls again. Take the base flow away, for example with a straight line that ends N = 0.83A<sup>0.2</sup> days after the peak, A in km². What's left is the direct runoff.</p>
<h4>The unit hydrograph</h4>
<ul class="plain"><li>It's the direct runoff from 1 cm of excess rain that falls evenly in a fixed time D.</li>
<li>It assumes that twice the rain gives twice the flow, and that floods of several bursts add up: Q<sub>n</sub> = ΣP<sub>m</sub>U<sub>n−m+1</sub>. P<sub>m</sub> is the excess rain of the m-th block and U the unit hydrograph.</li>
<li>From a measured flood: divide the direct runoff by its depth in cm. The area below the curve must be A × 1 cm.</li>
<li>For a rain that lasts n times as long: add n copies, each D later, and divide by n. For any other time use the S-curve. It ends at Q<sub>e</sub> = 2.778A/D, A in km², D in hours.</li>
<li>Without a gauge: Snyder's formulas. If the rain gets shorter and shorter, you get the instantaneous unit hydrograph.</li></ul>
<h4>Small areas: rational method</h4>
<div class="eq">Q<sub>p</sub> = CIA/3.6</div>
<p>Q<sub>p</sub> in m³/s, I in mm/h for a rain that lasts as long as the time of concentration, A in km².</p>
<p class="trap"><b>Where people slip in the exam.</b> The 1 cm is the rain that runs off, not the rain that falls. Adding shifted copies works only for 2, 3, 4 times the duration. And with A in hectares divide by 360 and not by 3.6.</p>`,
deriv:[{t:"S-curve equilibrium discharge",open:true,steps:["An S-curve results from continuous excess at 1 cm per D hours, i.e. intensity 1/D cm/h.","At equilibrium, outflow = inflow: Q = (0.01/D m/h)(A × 10⁶ m²)/3600.","= 2.778A/D m³/s."],res:"Q_e = 2.778A/D"}],
sim:{name:"uhconv",title:"build the flood from the storm",cap:"Convolution: a 1-h unit hydrograph (0, 10, 30, 20, 10, 0 m³/s) and a storm of up to three hours of excess. Each hour's runoff is the UH scaled and shifted; the flood is their sum."},
solved:[
{t:"A flood from two hours of rain",level:"main",given:"1-hour unit hydrograph: 0, 10, 30, 20, 10, 0 m³/s, every hour. The first hour gives 2 cm that run off, the second 3 cm.",req:"The flood and its peak.",assume:"Floods add up.",eq:"Q<sub>n</sub> = ΣP<sub>m</sub>U<sub>n−m+1</sub>",
rows:[["<b>From the first hour:</b> times 2","2 × (0, 10, 30, 20, 10, 0) m³/s","0, 20, 60, 40, 20, 0 m³/s"],["<b>From the second hour:</b> times 3, one hour later","3 × (0, 10, 30, 20, 10, 0) m³/s","0, 0, 30, 90, 60, 30, 0 m³/s"],["<b>Together</b> ([[conv]])","0, 20 + 0, 60 + 30, 40 + 90, 20 + 60, 30, 0","0, 20, 90, 130, 80, 30, 0"]],
answer:"The peak is 130 m³/s, three hours after the rain began.",meaning:"If the town is paved, more than 2 and 3 cm run off, and the peak grows in the same way.",mistakes:"People add both without the hour between them. Then the peak would be 150."},
{t:"Four short ones",level:"pre",given:"(a) 2-hour unit hydrograph 0, 5, 12, 25, 41 at 0 to 4 hours. (b) 6-hour one, every 6 hours: 0, 5, 13, 30, 35, 32, 20, 14, 8, 4, 0. (c) 2-hour one, every 2 hours: 0, 12, 54, 126, 112, 94, 64, 36, 14, 0. (d) 6-hour one, a triangle, 64 hours long, 30 m³/s high.",req:"(a) The 4-hour one at 3 hours. (b) Peak of the 12-hour one. (c) Peak of the 4-hour one. (d) Where the S-curve levels off.",assume:"Floods add up.",eq:"U<sub>2D</sub>(t) = [U<sub>D</sub>(t) + U<sub>D</sub>(t − D)]/2<br>Q<sub>e</sub> = 2.778A/D",
rows:[["<b>(a)</b> Values at 3 and at 1 hour ([[lag113]])","(25 + 5)/2","15 m³/s"],["<b>(b)</b> The two largest neighbours","(35 + 32)/2","33.5 m³/s"],["<b>(c)</b>","(126 + 112)/2","119 m³/s"],["<b>(d) Area</b> from the triangle, 1 cm = 0.01 m","½ × 64 × 3600 × 30/0.01","345.6 × 10⁶ m² = 345.6 km²"],["<b>(d) Level</b>","2.778 × 345.6/6","160 m³/s"]],
answer:"15, 33.5, 119 and 160 m³/s.",meaning:"The longer the rain, the lower the peak.",mistakes:"In (b) people take the 30 before the peak. Look at both neighbours, the larger pair counts."},
{t:"The drain of the lane",level:"basic",given:"2 km² of town, C = 0.6. A rain as long as the time of concentration has 50 mm/h.",req:"The largest flow.",assume:"Rational method.",eq:"Q = CIA/3.6",
rows:[["<b>Flow</b>","(0.6 × 50 × 2)/3.6, with I in mm/h and A in km²","16.7 m³/s"]],
answer:"16.7 m³/s.",meaning:"If everything is paved, C is 0.9 and the flow half as large again. And the water arrives sooner, so I grows too.",mistakes:"People put in hectares and divide by 3.6. For hectares it's 360."}],
apply:`<div class="apply">
<p><span class="tag rec">Good practice</span>Take the unit hydrograph from measured floods if you can. If nobody has measured, use Snyder or the reports of the Central Water Commission. The rational method is only for small areas.</p>
<p><span class="tag acad">Academic simplification</span>Twice the rain doesn't give exactly twice the flow. A deep flood runs faster.</p></div>`,
code:[],
stops:`The wall's "handwriting" is the catchment's response function; the UH assumes it does not change with storm size, which is the linearity assumption.`,
practice:[
{level:"basic",q:"A unit hydrograph corresponds to:",o:["1 cm of rainfall","1 cm of rainfall excess","1 m³/s peak","1 hour of rain"],a:1,w:"Direct runoff."},
{level:"basic",q:"S-curve equilibrium discharge for A = 360 km² from a 6-h UH:",o:["60","100","166.7","360"],a:2,w:"Q<sub>e</sub> = 2.778 A/D = (2.778 × 360)/6 = 167 m³/s, with A in km² and D in hours."},
{level:"pre",q:"The rational formula Q = CIA/3.6 uses A in:",o:["ha","km²","m²","acres"],a:1,w:"With I in mm/h."},
{level:"pre",q:"A 6-h UH can be converted to a 12-h UH by:",o:["Doubling ordinates","Averaging the UH and the UH lagged by 6 h","S-curve only","Halving the base"],a:1,w:"Integer multiple."},
{level:"pre",q:"Which assumption allows a 3 cm storm's DRH to be 3 × the UH?",o:["Time invariance","Linearity (proportionality)","Uniform rainfall","Base flow constancy"],a:1,w:"Proportionality."},
{level:"main",ar:true,q:"Assertion (A): Unit hydrograph theory is not used for very large catchments. Reason (R): Rainfall is rarely uniform over very large areas.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"Subdivide (a few thousand km²)."}],
remember:["Unit hydrograph: 1 cm that runs off, falling in the time D.", "Add the floods of all blocks, each one later: Q_n = ΣP_m U_{n−m+1}.", "Longer rain: average of shifted copies. Any duration: S-curve, it ends at 2.778 A/D.", "Base flow ends N = 0.83 A^0.2 days after the peak.", "Small area: Q = C I A/3.6, with the rain that lasts as long as the time of concentration."],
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
theory:`<p>This part is for looking things up. The lesson above explains the ideas.</p>
<h4>Measuring a river</h4>
<p>Speed at 0.6 of the depth, or the average of 0.2 and 0.8, times the area. From many measurements comes the rating curve Q = C(G − a)<sup>β</sup>: G is the level on the gauge and a the level at which nothing flows ([[rating114]]).</p>
<h4>How large is the flood?</h4>
<ul class="plain"><li>From the area alone: Dickens Q = CA<sup>3/4</sup> in the north, Ryves Q = CA<sup>2/3</sup> in the south, each with its own C.</li>
<li>Small area: rational method. Medium: unit hydrograph. With a long record: Gumbel.</li>
<li>Gumbel: x<sub>T</sub> = x̄ + Kσ, K = −(√6/π)[0.5772 + ln ln(T/(T − 1))] for a long record. For a short one the exam gives y<sub>n</sub> and S<sub>n</sub> from a table.</li>
<li>In a list of N yearly floods, the m-th largest comes once in T = (N + 1)/m years (Weibull).</li></ul>
<h4>Risk ([[risk]])</h4>
<div class="eq">Risk R = 1 − (1 − 1/T)<sup>n</sup><br>reliability = 1 − R</div>
<p>Drains 2 to 10 years, bridges and barrages 50 to 100 years, a large dam the largest flood that's possible.</p>
<h4>A flood on its way ([[route]])</h4>
<ul class="plain"><li>Through a lake: (I₁ + I₂)Δt/2 + (S₁ − O₁Δt/2) = S₂ + O₂Δt/2. I is the inflow, O the outflow, S the water stored.</li>
<li>Through a river (Muskingum): S = K[xI + (1 − x)O] and O₂ = C₀I₂ + C₁I₁ + C₂O₁. The three C add up to 1. x = 0 is a lake, x = 0.5 only delays the flood.</li></ul>
<h4>Protection and drought</h4>
<p>Against floods help dams with free room, levees, wider channels and basins, but also rules for building, warning and insurance. A drought shows first in the rain, then in the rivers and at last in the fields. Stored water, wells and crops that need little help against it.</p>
<p class="trap"><b>Where people slip in the exam.</b> The hundred-year flood doesn't come surely in 100 years, the chance is only 63 %. And in the Muskingum method C₀ gets negative if the time step is shorter than 2Kx.</p>`,
deriv:[{t:"Risk over a design life",open:true,steps:["Probability of no exceedance in one year: 1 − 1/T.","Independent years: no exceedance in n years: (1 − 1/T)<sup>n</sup>.","At least one exceedance: 1 − (1 − 1/T)<sup>n</sup>."],res:"R = 1 − (1 − 1/T)^n"}],
sim:{name:"muskingum",title:"route the flood",cap:"Muskingum routing of an inflow flood through a river reach. Change K and x and watch the outflow peak fall and shift later."},
solved:[
{t:"The flood at the ghat",level:"main",given:"The highest floods of many years have an average of 1200 m³/s and σ = 400 m³/s.",req:"The hundred-year flood, its risk within 50 years, and which flood has only 10 % risk.",assume:"Gumbel with a long record.",eq:"x<sub>T</sub> = x̄ + Kσ<br>R = 1 − (1 − 1/T)<sup>n</sup>",
rows:[["<b>K for 100 years</b>","−0.7797 × [0.5772 + ln ln(100/99)]","3.137"],["<b>Flood</b> ([[gumbel114]])","1200 + 3.137 × 400","2455 m³/s"],["<b>Risk within 50 years</b> ([[risk]])","1 − 0.99<sup>50</sup>","39.5 %"],["<b>For only 10 % risk</b>","1/[1 − 0.9<sup>1/50</sup>]","475 years"]],
answer:"2455 m³/s, a risk of 40 % within 50 years. For 10 % take the flood of 475 years.",meaning:"Two such floods within 20 years are bad luck, but possible.",mistakes:"People think that after a hundred-year flood they're safe for 100 years. The river doesn't count."},
{t:"The flood through one stretch of the river",level:"pre",given:"K = 12 hours, x = 0.2, steps of 6 hours. I₁ = 20, I₂ = 60, O₁ = 20 m³/s.",req:"The three C and O₂.",assume:"Muskingum.",eq:"N = K − Kx + ½Δt<br>O₂ = C₀I₂ + C₁I₁ + C₂O₁",
rows:[["<b>Below the line</b>","12 h − 12 h × 0.2 + ½ × 6 h","12.6 hours"],["<b>C₀</b>","(3 h − 2.4 h)/(12.6 h)","0.048"],["<b>C₁</b>","(3 h + 2.4 h)/(12.6 h)","0.429"],["<b>C₂</b>","(12 h − 2.4 h − 3 h)/(12.6 h)","0.524"],["<b>Check:</b> they add up to 1","0.048 + 0.429 + 0.524","1.00 ✓"],["<b>Outflow</b>","0.048 × 60 m³/s + 0.429 × 20 m³/s + 0.524 × 20 m³/s","21.9 m³/s"]],
answer:"21.9 m³/s.",meaning:"60 come in and only 22 go out. The rest fills the river and the fields beside it ([[route]]).",mistakes:"People mix up I₁ and I₂. C₀ belongs to the new inflow."}],
apply:`<div class="apply">
<p><span class="tag rec">Good practice</span>If the record is short, use the reports of the Central Water Commission. Keep houses and hospitals out of the land that's often flooded. And warn people in time.</p>
<p><span class="tag acad">Academic simplification</span>Gumbel assumes that the future is like the past. If the rains get heavier, the answer is too small.</p></div>`,
code:[],
stops:`The river does not "decide"; each year's peak is a draw from a distribution that we estimate from records, with uncertainty that grows with T and with a changing climate.`,
practice:[
{level:"basic",q:"The probability that a 50-year flood occurs in any given year:",o:["0.5","0.02","0.05","0.2"],a:1,w:"1/T."},
{level:"basic",q:"Dickens' formula is Q =",o:["CA<sup>2/3</sup>","CA<sup>3/4</sup>","CA<sup>1/2</sup>","CIA/3.6"],a:1,w:"Ryves uses 2/3."},
{level:"pre",q:"Risk that a 100-year flood occurs at least once in 100 years:",o:["1.0","0.63","0.37","0.01"],a:1,w:"In one year it stays away with 0.99, in 100 years with 0.99<sup>100</sup> = 0.366. So the risk is 1 − 0.366 = 0.634, about 63 %."},
{level:"pre",q:"In Muskingum routing, x = 0 corresponds to:",o:["Pure translation","Reservoir (level-pool) storage","No storage","Infinite K"],a:1,w:"Storage depends on outflow only."},
{level:"pre",q:"Weibull plotting position:",o:["m/N","m/(N + 1)","(m − 0.5)/N","N/m"],a:1,w:"Return period (N + 1)/m."},
{level:"main",ar:true,q:"Assertion (A): Floodplain storage reduces flood peaks downstream. Reason (R): Water stored temporarily on the floodplain is released later, attenuating and delaying the peak.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"Routing."}],
remember:["Speed at 0.6 of the depth, or the average of 0.2 and 0.8.", "Dickens C A^(3/4), Ryves C A^(2/3).", "Gumbel: x_T = x̄ + K σ. For 100 years and a long record K = 3.137.", "Risk in n years: 1 − (1 − 1/T)^n.", "Muskingum: O_2 = C_0 I_2 + C_1 I_1 + C_2 O_1, and the three C add up to 1."],
formulas:[["Gumbel","x_T = x̄ + Kσ"],["Risk","R = 1 − (1 − 1/T)^n"],["Muskingum","O_2 = C_0 I_2 + C_1 I_1 + C_2 O_1"],["Rating curve","Q = C(G − a)^β"]],
sources:["PW; Hydrology; Miscellaneous Topics (gauging, routing) (class notes); drought: thin PW coverage, standard concepts","Numbers in qa/act11_checks.py"]
});
