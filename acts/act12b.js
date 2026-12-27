/* Act 12 · chapters 12.5–12.8. Numbers: _build/curriculum/qa/act12_checks.py */
NAGAR.q(12,{
t:"Why does the manhole overflow every evening?",short:"Sewerage and plumbing",
sub:"Amount of sewage · Manning · self-cleansing velocity · partly filled pipes · size of a sewer · rain water and the rational formula · manholes and other parts · laying and testing · traps and house drains",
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
theory:`<p>This part is for looking things up. The lesson above shows where each formula comes from.</p>
<h4>Flow</h4>
<ul class="plain"><li>Dry weather flow = people × water per person × 0.7 to 0.8, plus factories, plus groundwater that leaks in.</li>
<li>Largest hour = about 3 × average, smallest hour = about 1/3 × average (small towns).</li>
<li>Combined sewer: 3 × dry weather flow + rain.</li></ul>
<h4>Partly filled round pipe</h4>
<p>α is the angle at the centre between the two ends of the water surface, in radians: cos(α/2) = 1 − 2y/D.</p>
<ul class="plain"><li>Area: A/A<sub>f</sub> = (α − sin α)/(2π)</li><li>Hydraulic radius: R/R<sub>f</sub> = (α − sin α)/α</li><li>Speed: V/V<sub>f</sub> = (R/R<sub>f</sub>)<sup>2/3</sup>; flow: Q/Q<sub>f</sub> = (A/A<sub>f</sub>) × (V/V<sub>f</sub>)</li>
<li>Same speed as in the full pipe: y/D = 0.5. Highest speed: 0.81, 1.14 times. Highest flow: 0.938, 1.076 times.</li>
<li>For the same cleaning effect in two pipes: S<sub>s</sub> = S R<sub>f</sub>/R, because the drag on the grains is γRS.</li></ul>
<h4>Rain</h4>
<ul class="plain"><li>Q = C I A/360 (m³/s, mm/h, ha), for areas up to about 5000 ha according to the class notes. Average C = Σ C<sub>i</sub>A<sub>i</sub>/ΣA<sub>i</sub>.</li>
<li>I = 25.4 a/(t + b): a = 30, b = 10 for t from 5 to 20 min; a = 40, b = 20 above 20 min.</li>
<li>Time of concentration = time to the inlet + time in the drain.</li></ul>
<h4>Distances of manholes</h4>
<ul class="plain"><li>Small sewers: about 30 to 45 m. 0.9 to 1.5 m: 90 to 150 m. 1.5 to 2 m: 150 to 200 m.</li><li>Steps 30 cm apart. Benching with a slope of about 1 in 6. Water seal of traps at least 50 mm.</li></ul>`,
solved:[
{t:"Slope of a sewer",level:"main",given:"A sewer of 45 cm serves 30 000 people with 150 litres each. 80 % becomes sewage. When it runs full, it must carry 3.5 times the dry weather flow. n = 0.012.",req:"The slope, and the speed when it's full.",assume:"Steady flow, no groundwater.",eq:"Dry weather flow = population × use × 0.8/86 400<br>Q = 3.5 × dry weather flow<br>A = πD²/4, V = Q/A, R = A/P = D/4<br>V = (1/n) R<sup>2/3</sup> S<sup>1/2</sup>, so S = [V n/R<sup>2/3</sup>]²",
rows:[["Dry weather flow","30 000 × 0.150 × 0.8/86 400","0.0417 m³/s"],["Design flow","3.5 × 0.0417","0.1458 m³/s"],["Area","0.785 × 0.45²","0.159 m²"],["Speed","0.1458/0.159","0.917 m/s"],["R<sup>2/3</sup>","(0.45/4)<sup>2/3</sup>","0.233"],["√S","0.917 × 0.012/0.233","0.0472"],["Slope","0.0472²","0.00223, 1 in 448"]],
answer:"1 in 448, with 0.92 m/s.",meaning:"At the average flow, Q/Q<sub>f</sub> is 0.29, and the speed is still about 0.85 of 0.92 m/s, so the sewer cleans itself.",mistakes:"Forgetting the 80 %, or using D instead of D/4 for R."},
{t:"A sewer that's 60 % full",level:"main",given:"A round sewer carries 0.05 m³/s when it's full. S = 1/1000, n = 0.013.",req:"Diameter, and speed and flow at y/D = 0.6.",assume:"n doesn't change with the depth.",eq:"Full: Q<sub>f</sub> = (πD²/4)(1/n)(D/4)<sup>2/3</sup> S<sup>1/2</sup>, V<sub>f</sub> = Q<sub>f</sub>/(πD²/4)<br>Angle: cos(α/2) = 1 − 2y/D<br>A/A<sub>f</sub> = (α − sin α)/(2π)<br>R/R<sub>f</sub> = (α − sin α)/α<br>V/V<sub>f</sub> = (R/R<sub>f</sub>)<sup>2/3</sup>, Q/Q<sub>f</sub> = (A/A<sub>f</sub>)(V/V<sub>f</sub>)",
rows:[["Diameter","0.05 = 0.785 D² (1/0.013)(D/4)<sup>2/3</sup> √0.001","0.361 m"],["Full speed","0.05/(0.785 × 0.361²)","0.489 m/s"],["Angle","cos(α/2) = −0.2, α/2 = 101.5°","α = 3.544 rad"],["Area","(3.544 + 0.392)/(2π)","0.626 of the full area"],["Hydraulic radius","(3.544 + 0.392)/3.544","1.111"],["Speed","1.111<sup>2/3</sup> = 1.072; × 0.489","0.525 m/s"],["Flow","0.626 × 1.072 = 0.672; × 0.05","0.0336 m³/s"]],
answer:"361 mm; at 60 % depth 0.525 m/s and 0.034 m³/s.",meaning:"In practice you'd take 400 mm and a steeper slope, because the speed is below 0.6 m/s. Some charts let n grow when the pipe is partly full. They give V/V<sub>f</sub> = 0.88 and Q/Q<sub>f</sub> = 0.54 here. If a question gives these numbers, use them.",mistakes:"Taking 60 % of the full flow."},
{t:"One pipe for sewage and rain",level:"main",given:"100 ha, 100 000 people, 200 litres each, 75 % becomes sewage. C = 0.5. The time of concentration is 50 minutes.",req:"Design flow of the combined sewer.",assume:"I = 25.4 × 40/(t + 20).",eq:"Dry weather flow = population × use × 0.75/86 400<br>I = 25.4 a/(t + b) in mm/h, with a = 40, b = 20<br>Storm water = C I A/360 in m³/s, A in ha<br>Design flow = 3 × dry weather flow + storm water",
rows:[["Dry weather flow","100 000 × 0.200 × 0.75/86 400","0.174 m³/s"],["Rain","1016/(50 + 20)","14.5 mm/h"],["Storm water","0.5 × 14.5 × 100/360","2.02 m³/s"],["Design flow","3 × 0.174 + 2.02","2.54 m³/s"]],
answer:"2.54 m³/s.",meaning:"On a dry day only 0.17 flow, 7 % of the design flow. The speed drops to about 0.58 of the full speed, so this sewer needs a steep slope.",mistakes:"Using the average flow without the factor 3."},
{t:"Drain beside a runway",level:"main",given:"Across the strip: 7 m of pavement (C = 0.8), 8 m of shoulder (0.25) and 25 m of grass (0.35). It's 400 m long. The water needs 10 minutes to the inlet and flows at 1.33 m/s in the drain. For 15 minutes, the 10-year rain is 125 mm/h.",req:"Flow at the end of the drain.",assume:"The rain lasts as long as the time of concentration.",eq:"Average C = Σ C<sub>i</sub> b<sub>i</sub>/Σ b<sub>i</sub><br>Time in the drain t<sub>f</sub> = L/V<br>Time of concentration t<sub>c</sub> = t<sub>i</sub> + t<sub>f</sub><br>Q = C I A/360, with I for the time t<sub>c</sub> and A in ha",
rows:[["Average C","(7 × 0.8 + 8 × 0.25 + 25 × 0.35)/40","0.409"],["Time in the drain","400/1.33 = 300 s","5 min"],["Time of concentration","10 + 5","15 min"],["Area","40 × 400/10 000","1.6 ha"],["Flow","0.409 × 125 × 1.6/360","0.227 m³/s"]],
answer:"0.227 m³/s.",meaning:"The pavement is less than a fifth of the width but gives a third of the water.",mistakes:"Using the rain for 10 minutes, 150 mm/h. Then the far end hasn't arrived yet."}],
apply:`<div class="apply">
<p><span class="tag mand">Law</span>The Prohibition of Employment as Manual Scavengers and their Rehabilitation Act, 2013, forbids the dangerous cleaning of sewers and septic tanks by hand without protective gear.</p>
<p><span class="tag rec">Good practice</span>Check the speed for the first years, not only for the design year. Lay the sewer below and away from water pipes. Keep a map with every manhole and its levels.</p>
<p><span class="tag acad">Academic simplification</span>We take n as constant. Measurements show that it's somewhat larger in a partly filled pipe, so the real speed is lower than the curve says.</p></div>`,
code:[],
stops:`The manhole overflows because more water arrives than the pipe can carry. The flow is limited by the area, by the slope and by the wall that the water rubs against. The sand has taken half of the area.`,
practice:[
{level:"basic",q:"At what depth does a round sewer have the same speed as when it's full?",o:["Half","One quarter","0.81","Never"],a:0,w:"At half depth, both the area and the wetted wall are half, so R is D/4 again. Same R and same slope give the same speed."},
{level:"pre",q:"A sewer is laid with a slope that gives 0.5 m/s when full. You want 0.75 m/s with the same pipe. How much steeper must it be?",o:["1.5 times","1.22 times","2.25 times","3 times"],a:2,w:"The speed grows with √S. So S must grow by 1.5² = 2.25."},
{level:"main",q:"A manhole overflows only during rain, although the town has separate sewers. What's the most likely cause?",o:["The pipe is too steep","Roof and yard drains were connected to the sewer","People use more water when it rains","The trap has dried out"],a:1,w:"The sewer was designed for sewage only. Rain is many times more, so even a few roofs can fill it. Smoke or dye tests show which houses are connected."},
{level:"pre",q:"A 300 mm pipe joins a 450 mm pipe in a manhole. How do you set the levels?",o:["Bottom to bottom","Centre to centre","The large one higher","Top to top"],a:3,w:"If the tops are level, the water of the full large pipe can't stand back into the small one."},
{level:"pre",q:"Rain drains from 20 ha of roofs and roads (C = 0.8) and 30 ha of parks (C = 0.2). The intensity is 36 mm/h. How large is the flow?",o:["5.0 m³/s","2.2 m³/s","2.5 m³/s","0.6 m³/s"],a:1,w:"ΣCA = 16 + 6 = 22 ha. 22 × 36/360 = 2.2 m³/s. With the average of the two C values, 0.5, you'd get 2.5, but the areas aren't equal."},
{level:"main",q:"Why does a concrete sewer rust and crumble at the top and not where the sewage flows?",o:["H₂S gas dissolves in the drops at the top, and bacteria make sulphuric acid from it","The sewage protects the bottom like paint","The top gets more load from traffic","The sand polishes the bottom"],a:0,w:"The gas is formed in the sewage without oxygen, but the bacteria that turn it into acid need air. They live only above the water."},
{level:"pre",q:"In a bathroom that's used every day the trap loses its water each time the toilet on the floor above is flushed. What's missing?",o:["A grease trap","A larger drain","A vent pipe","A flushing tank"],a:2,w:"The falling water pulls air behind it. Without a vent the air comes through the trap and takes the water along."},
{level:"main",q:"A 600 mm sewer (n = 0.013) must run at 0.8 m/s when it's half full. What slope does it need?",o:["1 in 1470","1 in 420","1 in 294","1 in 736"],a:3,w:"At half depth R = D/4 = 0.15 m, and 0.15^(2/3) = 0.282. √S = 0.8 × 0.013/0.282 = 0.0369, so S = 0.00136 = 1 in 736."},
{level:"pre",q:"Why does an inverted siphon have several pipes instead of one large one?",o:["Because small pipes are cheaper","Because the river presses on it","So that the speed stays high enough at small flow","For the fish"],a:2,w:"One large pipe would be slow at night, and the sand would stay at the lowest point, where nobody can reach it. With several pipes only the small one works at first."},
{level:"main",ar:true,q:"Assertion (A): In a town with a heavy monsoon, separate sewers are better than combined ones. Reason (R): In a combined sewer the flow on dry days is a small part of the design flow, so it's slow and leaves sand.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"The rain decides the size of the combined pipe. In our example it's six times the sewage. On most days of the year the large pipe is nearly empty."}],
remember:["Sewage = 80 % of the water that reaches the houses.","Self-cleansing: at least 0.6 m/s once a day. Concrete: at most about 3 m/s.","Half full: same speed, half the flow. Highest speed at 0.81, highest flow at about 0.94 of the depth.","Up to 0.4 m half full, up to 0.9 m two thirds, above three quarters.","Q = C I A/360 with mm/h and hectares.","Combined sewer: 3 × dry weather flow + rain.","Drop manhole: if the branch comes in more than 0.6 m higher.","Water seal at least 50 mm. A vent stops it from being sucked out."],
formulas:[["Manning","V = (1/n) R^(2/3) S^(1/2)"],["Camp, speed that moves sand","V_c = √((8K/f)(G − 1) g d)"],["Angle of the water surface","cos(α/2) = 1 − 2y/D"],["Hydraulic radius, partly full","R = (D/4)(α − sin α)/α"],["Rational formula","Q = C I A/360"],["Rain intensity","I = 25.4 a/(t + b)"],["Design flow, combined","3 × dry weather flow + rain"]],
sources:["PW class notes: Environment, Introduction to Sanitary Engineering and Design of Sewers","Numbers checked in tools/check_12.py"]
});

NAGAR.q(12,{
t:"How strong is the black drain?",short:"Sewage characteristics",
sub:"What sewage is made of · BOD test and dilution · ultimate BOD and the rate k · temperature · COD, TOC and theoretical demand · grab and composite samples · relative stability · limits for discharge",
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
theory:`<p>This part is for looking things up. The lesson above shows where each formula comes from.</p>
<h4>BOD test</h4>
<ul class="plain"><li>BOD = (DO at the start − DO at the end) × dilution factor. Dilution factor = volume of the bottle/volume of the sample = 100/percent.</li>
<li>DO of the mixture at the start = (V<sub>s</sub> DO<sub>s</sub> + V<sub>d</sub> DO<sub>d</sub>)/(V<sub>s</sub> + V<sub>d</sub>).</li>
<li>With seed: BOD = [(D<sub>1</sub> − D<sub>2</sub>) − (B<sub>1</sub> − B<sub>2</sub>)(1 − P)]/P, where P is the share of the sample, and B is measured in a bottle with seed only.</li></ul>
<h4>Rates k at 20 °C, base 10, per day</h4>
<ul class="plain"><li>Tap water below 0.05, river water 0.05 to 0.1, sewage 0.1 to 0.15, treated sewage 0.05 to 0.1. Multiply by 2.303 for base e. If a question gives about 0.2 or more, it's usually base e.</li></ul>
<h4>Other facts</h4>
<ul class="plain"><li>TOD ≥ COD ≥ L<sub>0</sub> ≥ BOD<sub>5</sub>.</li>
<li>Population equivalent = kg of BOD per day from a factory/kg per person and day (0.08 in the class notes; 0.04 to 0.05 is measured in many Indian towns).</li>
<li>First stage: carbon, by heterotrophic bacteria. Second stage: nitrogen, by Nitrosomonas and Nitrobacter, which are autotrophic and grow slowly.</li>
<li>Nitrogen: 1 g of NH₃-N needs 4.57 g of oxygen to become nitrate.</li>
<li>Relative stability at 37 °C: S = 100(1 − 0.63<sup>t</sup>).</li></ul>`,
solved:[
{t:"Diluted sample with some oxygen of its own",level:"main",given:"4 % of sewage in the bottle. The dilution water has 4.0 mg/L of oxygen and the sewage 0.5. After 5 days, 0.6 is left.",req:"BOD₅.",assume:"The dilution water itself uses no oxygen.",eq:"Start value: DO<sub>i</sub> = p DO<sub>sewage</sub> + (1 − p) DO<sub>water</sub>, with p the share of sewage<br>BOD<sub>5</sub> = (DO<sub>i</sub> − DO<sub>f</sub>)/p",
rows:[["Oxygen at the start","(4 × 0.5 + 96 × 4.0)/100","3.86 mg/L"],["Used","3.86 − 0.6","3.26 mg/L"],["Dilution factor","100/4","25"],["BOD₅","3.26 × 25","81.5 mg/L"]],
answer:"81.5 mg/L.",meaning:"The dilution water was poor. It should hold 8 to 9 mg/L of oxygen. And only 0.6 was left at the end, so the test should be repeated.",mistakes:"Using 4.0 as the start value and getting 85."},
{t:"Rate from two measurements",level:"main",given:"BOD after 2 days is 100 mg/L, and after 4 days 155 mg/L. (After GATE 2016)",req:"k in base e, and the ultimate BOD.",assume:"First-order law from the start.",eq:"y<sub>t</sub> = L<sub>0</sub>(1 − e<sup>−kt</sup>)<br>y<sub>4</sub>/y<sub>2</sub> = (1 − e<sup>−4k</sup>)/(1 − e<sup>−2k</sup>) = 1 + e<sup>−2k</sup><br>k = −½ ln(y<sub>4</sub>/y<sub>2</sub> − 1)<br>L<sub>0</sub> = y<sub>2</sub>/(1 − e<sup>−2k</sup>)",
rows:[["Ratio","155/100 = 1 + e<sup>−2k</sup>","e<sup>−2k</sup> = 0.55"],["k","−ln(0.55)/2","0.299 per day"],["L<sub>0</sub>","100/(1 − 0.55)","222 mg/L"]],
answer:"k = 0.30 per day, L₀ = 222 mg/L.",meaning:"In the second pair of days 55 mg/L were used, 55 % of the first pair. The next two days would bring 0.55 × 55 = 30.",mistakes:"Solving a quadratic equation. Because 4 is twice 2, the fraction can be simplified."},
{t:"From one temperature to another",level:"main",given:"BOD₅ at 20 °C is 150 mg/L, and k is 0.23 per day (base e).",req:"The BOD of 8 days at 15 °C.",assume:"θ = 1.047.",eq:"y<sub>t</sub> = L<sub>0</sub>(1 − e<sup>−kt</sup>)<br>k<sub>T</sub> = k<sub>20</sub> × 1.047<sup>T − 20</sup><br>L<sub>0</sub> = y<sub>5</sub>/(1 − e<sup>−5k</sup>), the same at every temperature",
rows:[["L<sub>0</sub>","150/(1 − e<sup>−1.15</sup>)","219.5 mg/L"],["k at 15 °C","0.23 × 1.047<sup>−5</sup>","0.183 per day"],["Share","1 − e<sup>−0.183 × 8</sup>","0.768"],["BOD","0.768 × 219.5","168.6 mg/L"]],
answer:"168.6 mg/L.",meaning:"Although it's colder, eight days give more than five days at 20 °C.",mistakes:"Changing L₀ with the temperature."},
{t:"Oxygen demand from the formula",level:"main",given:"Water with 200 mg/L of glucose (C₆H₁₂O₆) and 25 mg/L of benzene (C₆H₆).",req:"Total organic carbon and theoretical oxygen demand.",assume:"Everything becomes CO₂ and water.",eq:"C₆H₁₂O₆ + 6 O₂ → 6 CO₂ + 6 H₂O: 180 g need 192 g<br>C₆H₆ + 7.5 O₂ → 6 CO₂ + 3 H₂O: 78 g need 240 g<br>Organic carbon = Σ mg/L × (mass of C)/(molar mass)<br>ThOD = Σ mg/L × (mass of O₂)/(molar mass)",
rows:[["Carbon in glucose","72/180 × 200","80 mg/L"],["Carbon in benzene","72/78 × 25","23.1 mg/L"],["Organic carbon","80 + 23.1","103.1 mg/L"],["Oxygen for glucose","192/180 × 200","213.3 mg/L"],["Oxygen for benzene","240/78 × 25","76.9 mg/L"],["Oxygen demand","213.3 + 76.9","290.2 mg/L"]],
answer:"103 mg/L of carbon and 290 mg/L of oxygen demand.",meaning:"Benzene is only a ninth of the mass but causes a quarter of the demand, because it contains no oxygen of its own.",mistakes:"Forgetting that glucose already contains oxygen."}],
apply:`<div class="apply">
<p><span class="tag mand">Law</span>The Water (Prevention and Control of Pollution) Act, 1974: nobody may send sewage or waste water into a river without the consent of the State Pollution Control Board. The consent names the allowed values.</p>
<p><span class="tag rec">Good practice</span>Measure COD every day and BOD once a week. After some months you know their ratio for your plant, and you can estimate the BOD from the COD on the same day.</p>
<p><span class="tag acad">Academic simplification</span>Town sewage is a mixture. Sugar is eaten within a day, and paper takes weeks. One single k is only an average.</p></div>`,
code:[],
stops:`Nothing poisonous was poured into this drain. The bacteria did what they do everywhere: they ate what they found and used the oxygen. The harm comes from the large amount at one place.`,
practice:[
{level:"basic",q:"A sample in the BOD bottle has no oxygen left after five days. The start value was 7 mg/L and the dilution was 1:100. What's the BOD₅?",o:["At least 700 mg/L, but the test can't tell","700 mg/L","7 mg/L","0"],a:0,w:"The bacteria stopped when the oxygen was used up. They might have needed much more. Dilute more and repeat the test."},
{level:"pre",q:"Two towns have the same number of people. Town A uses 200 litres per person, town B 80 litres. What's true for their sewage?",o:["A has the higher BOD concentration","Both have the same concentration","B has the higher concentration, and the mass per day is about the same","B sends less BOD into the river"],a:2,w:"Each person adds about the same mass. In less water it gives a higher concentration."},
{level:"pre",q:"k is 0.23 per day (base e). How much of the ultimate BOD is left after 20 days?",o:["10 %","32 %","23 %","1 %"],a:3,w:"e^(−0.23 × 20) = e^(−4.6) = 0.01."},
{level:"main",q:"BOD₅ at 20 °C is 250 mg/L. After how many days at 30 °C is the same value reached (θ = 1.047)?",o:["2.5 days","3.2 days","5 days","7.9 days"],a:1,w:"The same share is reached when k t is the same. k grows by 1.047¹⁰ = 1.58, so t = 5/1.58 = 3.2 days."},
{level:"pre",q:"Waste water from a paint factory has COD 900 and BOD₅ 45 mg/L. What do you conclude?",o:["It's nearly clean, because the BOD is low","The BOD test must be wrong","Bacteria can hardly treat it, or it's poisonous to them. Another process is needed","It can be sent to the river, because 45 is close to 30"],a:2,w:"The ratio is 0.05. There's much organic matter, but the bacteria don't use it. Test with a seed that's used to this waste before you decide."},
{level:"main",q:"A dairy sends out 246 m³ a day with a BOD₅ of 1400 mg/L. How many people produce the same load, at 0.08 kg each?",o:["4305","2236","8610","43 050"],a:0,w:"246 × 1.4 = 344 kg a day, divided by 0.08 = 4305 people. In terms of water it would be only about 2236 people at 110 litres."},
{level:"main",q:"A seeded sample: 6 mL in a 300 mL bottle. Oxygen falls from 8.2 to 3.0. In the bottle with only seed it falls from 8.4 to 7.6. What's the BOD₅?",o:["260 mg/L","220 mg/L","300 mg/L","221 mg/L"],a:3,w:"P = 6/300 = 0.02. (5.2 − 0.8 × 0.98)/0.02 = 4.416/0.02 = 221 mg/L. Without the correction you'd get 260."},
{level:"pre",q:"Which sample do you need to design a treatment plant?",o:["One bottle at noon","Bottles over 24 hours, mixed in proportion to the flow","One bottle at 3 at night","Bottles over 24 hours, the same amount from each"],a:1,w:"The mass counts. Hours with more water must have more weight. Some answer keys mark the grab sample here, but it shows only one moment."},
{level:"pre",q:"In a BOD bottle that stands for 20 days, the oxygen use suddenly rises again after about 8 days. Why?",o:["Algae start growing","The temperature rises","Nitrifying bacteria begin to turn ammonia into nitrate","The bottle leaks"],a:2,w:"These bacteria grow slowly, so they need about a week until there are enough of them. This is the second stage. Algae would make oxygen, and only in light."},
{level:"main",ar:true,q:"Assertion (A): BOD₅ at 30 °C is higher than at 20 °C. Reason (R): Warm water contains more organic matter that bacteria can eat.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:2,w:"The amount of food, L₀, doesn't depend on the temperature. The bacteria are faster, so in five days they get further."}],
remember:["BOD₅ = (start − end) × dilution factor, 5 days at 20 °C in the dark.","y = L₀(1 − e^(−kt)). For sewage k = 0.23 (base e) = 0.10 (base 10), and BOD₅ = 0.68 L₀.","k grows by 4.7 % per degree. L₀ doesn't change.","COD ≥ BOD. A low BOD/COD means hard to treat, or poison.","Nitrogen uses oxygen after about 8 days.","Mass = concentration × flow. A person adds 40 to 80 g of BOD₅ a day.","Composite sample: weighted by the flow."],
formulas:[["BOD from the test","(DO₁ − DO₂) × V_bottle/V_sample"],["BOD used after t days","y_t = L₀(1 − e^(−kt))"],["BOD left","L_t = L₀ e^(−kt)"],["Temperature","k_T = k₂₀ × 1.047^(T − 20)"],["Change of base","k (e) = 2.303 k (10)"],["Relative stability","S = 100(1 − 0.794^t)"],["Population equivalent","kg BOD per day/kg per person and day"]],
sources:["PW class notes: Environment, Characteristics of Sewage, and Sewage Treatment lecture 1","Numbers checked in tools/check_12.py"]
});

NAGAR.q(12,{
t:"Why did the fish die below the outfall?",short:"Sewage treatment, sludge and disposal",
sub:"Oxygen in a river below a drain · screens, grit, primary settling · activated sludge: design, air, return sludge · trickling filter, ponds, UASB · septic tank · sludge, digester and gas · disposal",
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
theory:`<p>This part is for looking things up. The lesson above shows where each formula comes from.</p>
<h4>Preliminary treatment</h4>
<ul class="plain"><li>Screen: speed in front 0.6 to 1.2 m/s, bars at 30 to 60°. Head loss h = (V<sub>s</sub>² − V<sub>a</sub>²)/(2g × 0.7), V<sub>s</sub> between the bars, V<sub>a</sub> in front.</li>
<li>Grit chamber: 0.15 to 0.3 m/s, 40 to 60 s, removes sand above 0.2 mm. Speed that would lift the sand again: V = 4√(g(G − 1)d). Proportional weir with a rectangular channel, Parshall flume with a parabolic channel.</li>
<li>Skimming tank: 3 to 5 min, area = 0.00622 Q/V<sub>r</sub> (Q in m³/day, V<sub>r</sub> = 0.25 m/min).</li>
<li>Primary tank: 30 to 50 m/day, 1.5 to 2.5 h. The class notes count it as type 3 settling, most textbooks as type 2.</li></ul>
<h4>Bacteria</h4>
<ul class="plain"><li>Monod: k = k<sub>0</sub>S/(K<sub>s</sub> + S). K<sub>s</sub> is the food concentration at which they grow half as fast as possible.</li>
<li>1/θ = Y (F/M)<sub>used</sub> − k<sub>e</sub>. Exact sludge age: θ = VX/(Q<sub>w</sub>X<sub>R</sub> + (Q − Q<sub>w</sub>)X<sub>e</sub>).</li>
<li>Completely mixed tank: S = S<sub>0</sub>/(1 + kt). Plug flow: S = S<sub>0</sub>e<sup>−kt</sup>.</li></ul>
<h4>Usual design values</h4>
<div class="tbl"><table><tr><th>Process</th><th>MLSS (mg/L)</th><th>F/M (per day)</th><th>Time (h)</th><th>Sludge age (days)</th><th>BOD removed</th></tr>
<tr><td>Conventional</td><td>1500 to 3000</td><td>0.3 to 0.4</td><td>4 to 6</td><td>5 to 8</td><td>85 to 92 %</td></tr>
<tr><td>Completely mixed</td><td>3000 to 4000</td><td>0.3 to 0.5</td><td>4 to 5</td><td>5 to 8</td><td>85 to 92 %</td></tr>
<tr><td>Extended aeration</td><td>3000 to 5000</td><td>0.1 to 0.18</td><td>12 to 24</td><td>10 to 25</td><td>95 to 98 %</td></tr></table></div>
<h4>Trickling filter</h4>
<ul class="plain"><li>Standard rate: 1 to 4 m³/m²/day, 0.08 to 0.32 kg/m³/day, no return. High rate: 10 to 40 with return, 0.32 to 1.0, R = 0.5 to 3.</li>
<li>Second stage: η<sub>2</sub> = 100/[1 + (0.0044/(1 − η<sub>1</sub>))√(W<sub>2</sub>/(V<sub>2</sub>F<sub>2</sub>))]. Together: 1 − (1 − η<sub>1</sub>)(1 − η<sub>2</sub>).</li>
<li>Volume from the BOD load without return. Surface from the water load with return. Take the larger surface.</li></ul>
<h4>Ponds and septic tanks</h4>
<ul class="plain"><li>Oxidation pond: 1 to 1.5 m deep, 150 to 300 kg/ha/day and more in the hot south, 2 to 6 weeks.</li>
<li>Septic tank: V = Q × 1 to 2 days + people × 30 to 40 L/year × years. Length 2 to 4 times the width.</li></ul>
<h4>Sludge</h4>
<ul class="plain"><li>Density: 100/G = solids %/G<sub>s</sub> + water %/1.</li>
<li>Digester: [V<sub>1</sub> − ⅔(V<sub>1</sub> − V<sub>2</sub>)]t for a curved decrease, (V<sub>1</sub> + V<sub>2</sub>)t/2 for a straight one. Add V<sub>2</sub> × rainy days if it can't be taken out in the monsoon.</li>
<li>Mesophilic: best at 29 to 35 °C, about 30 days. Thermophilic: 54 °C, 15 days.</li></ul>
<h4>River</h4>
<ul class="plain"><li>Self-purification factor f = k<sub>r</sub>/k<sub>d</sub>: 0.5 to 1 for ponds, 1.5 to 2 for slow rivers, up to 5 and more for rapids.</li></ul>`,
sim:{name:"sag",title:"how much can the river take?",cap:"The river of the lesson in the dry weeks: 2.6 m³/s, 28 °C. Change the flow and the strength of the drain and see where the oxygen is lowest."},
solved:[
{t:"Oxygen three stages down the river",level:"main",given:"River 50 m³/s, oxygen 7.0 mg/L (80 % of saturation), BOD₅ 8. Waste water 5 m³/s, no oxygen, BOD₅ 200. k<sub>d</sub> = 0.5 and k<sub>r</sub> = 1.0 per day (base e). Speed 0.8 m/s.",req:"Place and value of the lowest oxygen.",assume:"Complete mixing at the drain. The BOD test follows the same k = 0.5.",eq:"Mixing: C = (Q<sub>r</sub> C<sub>r</sub> + Q<sub>w</sub> C<sub>w</sub>)/(Q<sub>r</sub> + Q<sub>w</sub>)<br>D<sub>0</sub> = DO<sub>sat</sub> − DO<sub>mix</sub><br>L<sub>0</sub> = BOD<sub>5</sub>/(1 − e<sup>−5k</sup>)<br>t<sub>c</sub> = [1/(k<sub>r</sub> − k<sub>d</sub>)] ln{(k<sub>r</sub>/k<sub>d</sub>)[1 − D<sub>0</sub>(k<sub>r</sub> − k<sub>d</sub>)/(k<sub>d</sub> L<sub>0</sub>)]}<br>D<sub>c</sub> = (k<sub>d</sub>/k<sub>r</sub>) L<sub>0</sub> e<sup>−k<sub>d</sub> t<sub>c</sub></sup><br>Lowest oxygen = DO<sub>sat</sub> − D<sub>c</sub>, at x = V t<sub>c</sub>",
rows:[["Saturation","7.0/0.80","8.75 mg/L"],["Oxygen after mixing","50 × 7/55","6.36 mg/L"],["D<sub>0</sub>","8.75 − 6.36","2.39 mg/L"],["BOD₅ after mixing","(50 × 8 + 5 × 200)/55","25.5 mg/L"],["L<sub>0</sub>","25.45/(1 − e<sup>−2.5</sup>)","27.7 mg/L"],["t<sub>c</sub>","(1/0.5) ln[2(1 − 2.39 × 0.5/(0.5 × 27.7))]","1.21 days"],["Distance","0.8 × 86 400 × 1.21/1000","83 km"],["D<sub>c</sub>","0.5 × 27.7 × e<sup>−0.603</sup>","7.6 mg/L"],["Lowest oxygen","8.75 − 7.6","1.2 mg/L"]],
answer:"1.2 mg/L, 83 km below the drain.",meaning:"The waste water is only a tenth of the river, and the fish still die.",mistakes:"Putting BOD₅ into the formula instead of L₀."},
{t:"Data from a running plant",level:"main",given:"Q = 35 000 m³/day, tank 10 900 m³, BOD₅ in 250 and out 20 mg/L. MLSS 2500, solids in the outflow 30, waste sludge 220 m³/day with 9700 mg/L.",req:"F/M, efficiency, time of the water, sludge age.",assume:"Steady operation.",eq:"F/M = Q S<sub>0</sub>/(V X)<br>Efficiency = (S<sub>0</sub> − S)/S<sub>0</sub><br>Time of the water t = V/Q<br>Sludge age θ = V X/[Q<sub>w</sub> X<sub>R</sub> + (Q − Q<sub>w</sub>) X<sub>e</sub>]",
rows:[["F/M","35 000 × 250/(10 900 × 2500)","0.32 per day"],["Efficiency","(250 − 20)/250","92 %"],["Time of the water","10 900/35 000 × 24","7.5 h"],["Sludge in the tank","10 900 × 2.5","27 250 kg"],["Taken out","220 × 9.7 + 34 780 × 0.030","2134 + 1043 = 3177 kg/day"],["Sludge age","27 250/3177","8.6 days"]],
answer:"0.32 per day, 92 %, 7.5 h and 8.6 days.",meaning:"A third of the lost sludge goes over the edge with the clean water. If you leave it out, you get 12.8 days, which is wrong.",mistakes:"Forgetting the solids in the outflow."},
{t:"Trickling filter with return flow",level:"main",given:"Q = 2200 m³/day, BOD₅ in 120 and out 20 mg/L. 4000 m³/day are sent back.",req:"Volume of the bed.",assume:"The formula of the lesson, one stage.",eq:"Efficiency η = 100 (S<sub>in</sub> − S<sub>out</sub>)/S<sub>in</sub><br>R = return flow/Q<br>F = (1 + R)/(1 + 0.1R)²<br>W = Q S<sub>in</sub>, in kg a day<br>η = 100/(1 + 0.0044 √(W/(V F))), with V in ha·m",
rows:[["Efficiency","100/120","83.3 %"],["R","4000/2200","1.818"],["F","2.818/1.1818²","2.018"],["W","2200 × 0.120","264 kg/day"],["Square root","(100/83.33 − 1)/0.0044 = 0.2/0.0044","45.45"],["V F","264/45.45²","0.1278"],["V","0.1278/2.018 = 0.0633 ha·m","633 m³"]],
answer:"633 m³, for example 21 m wide and 1.8 m deep.",meaning:"The load is 264/633 = 0.42 kg per m³ and day, normal for a high-rate filter.",mistakes:"Using V in m³ in the formula. It needs hectare-metres."},
{t:"Size of a digester",level:"main",given:"5 ML a day with 250 mg/L of solids, 60 % settle. Fresh sludge: 96 % water, G = 1.03. 70 % of the solids are organic, and 65 % of these disappear. Digested sludge: 8 % solids, G = 1.04. 15 days.",req:"Volume of the digester.",assume:"Curved decrease of the volume.",eq:"Dry solids M<sub>1</sub> = Q × SS × share that settles<br>V<sub>1</sub> = M<sub>1</sub>/[(1 − p<sub>1</sub>) G<sub>1</sub> ρ<sub>w</sub>], with p the share of water<br>M<sub>2</sub> = minerals + organic part that is left<br>V<sub>2</sub> = M<sub>2</sub>/[(1 − p<sub>2</sub>) G<sub>2</sub> ρ<sub>w</sub>]<br>V = [V<sub>1</sub> − ⅔(V<sub>1</sub> − V<sub>2</sub>)] t",
rows:[["Solids","5 × 250 × 0.6","750 kg/day"],["V<sub>1</sub>","750/(0.04 × 1030)","18.2 m³/day"],["Organic left","0.70 × 750 × 0.35","184 kg"],["Minerals","0.30 × 750","225 kg"],["V<sub>2</sub>","409/(0.08 × 1040)","4.91 m³/day"],["Volume","[18.2 − ⅔ × 13.29] × 15","140 m³"]],
answer:"140 m³.",meaning:"The sludge has shrunk to 27 % of its volume, mostly because it has lost water.",mistakes:"Taking 96 % as the share of the solids."}],
apply:`<div class="apply">
<p><span class="tag mand">Law</span>The outflow must meet the values in the consent of the Pollution Control Board. The class notes give BOD₅ 20 and suspended solids 30 mg/L for town sewage into a river.</p>
<p><span class="tag rec">Good practice</span>Build two of each tank, so that one can be emptied. Measure the oxygen in the aeration tank all the time and keep it at about 2 mg/L. Then the blowers don't run more than needed.</p>
<p><span class="tag acad">Academic simplification</span>Streeter and Phelps leave out algae, mud on the river bed and nitrogen. At night algae also use oxygen, so the real lowest value is often just before sunrise.</p></div>`,
code:[],
stops:`Bacteria don't care whether they eat in the river or in a tank. The food is used up either way. The only thing you decide is where the oxygen for it comes from: from a blower or from the fish.`,
practice:[
{level:"basic",q:"Where in the river do you expect the lowest oxygen?",o:["Directly at the drain","At the mouth of the river","Where the bacteria use as much as the air brings in, days further down","Upstream of the drain"],a:2,w:"Before this point more is used than comes in, so the oxygen falls. After it, more comes in. The lowest point lies where both are equal."},
{level:"pre",q:"In an aeration tank, MLSS is 2800 mg/L. After 30 minutes, 1 litre contains 200 mL of settled sludge. What do you conclude?",o:["SVI = 200, it's bulking","SVI = 14, too heavy","SVI = 560, very bad","SVI = 71 mL/g, it settles well"],a:3,w:"200 mL/2.8 g = 71 mL/g. Between 50 and 150 is good."},
{level:"pre",q:"Two settling steps after each other take out 80 % and 40 % of the BOD that reaches them. What's the total?",o:["88 %","120 %","60 %","72 %"],a:0,w:"20 % is left after the first, and 60 % of that after the second: 0.2 × 0.6 = 12 % left."},
{level:"main",q:"In an aeration tank the F/M ratio has risen to 0.7, because a sweet factory was connected. What do you do first?",o:["Take out more waste sludge","Take out less waste sludge, so that more bacteria stay","Turn down the air","Take in more sewage"],a:1,w:"There's too much food for each bacterium. More sludge in the tank lowers F/M. You also need more air, not less."},
{level:"pre",q:"Sludge with 98 % water is thickened to 94 %. What happens to 90 m³?",o:["It becomes 30 m³","It becomes 86 m³","It becomes 45 m³","It becomes 60 m³"],a:0,w:"The dry part grows from 2 to 6 %, so the volume falls to a third: 90 × 2/6 = 30 m³."},
{level:"main",q:"V = 4000 m³, X = 2000 mg/L, θ = 10 days. How much sludge is taken out per day?",o:["80 kg","8000 kg","200 kg","800 kg"],a:3,w:"4000 × 2.0 kg/m³ = 8000 kg in the tank. A tenth of it each day is 800 kg."},
{level:"main",q:"The gas of a digester has become less, and the pH has fallen to 6.0. What's the reason, and what helps?",o:["Too little food, add fresh sludge","Too warm, cool it down","The acid formers are faster than the methane formers. Add less sludge, and lime","Air has got in, pump more air"],a:2,w:"The acids pile up, and below pH 6.5 the methane bacteria stop working. More food would make even more acid."},
{level:"pre",q:"A town of 5000 people with 120 litres each and a BOD₅ of 350 mg/L wants an oxidation pond. All the water becomes sewage. The pond can take 300 kg/ha/day. How large is it?",o:["0.07 ha","0.7 ha","7 ha","2.1 ha"],a:1,w:"600 m³ × 0.350 = 210 kg a day. 210/300 = 0.7 ha."},
{level:"pre",q:"Why is part of the settled sludge pumped back into the aeration tank?",o:["To keep enough bacteria in the tank although the water stays only for hours","To save the sludge treatment","To cool the tank","To add nitrogen"],a:0,w:"Bacteria need days to multiply. Without the return, they would be washed out with the water after six hours."},
{level:"main",ar:true,q:"Assertion (A): Fish in the polluted river are most in danger in the hot dry season. Reason (R): Then there's less water to dilute the sewage, warm water holds less oxygen, and the bacteria are faster.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"All three effects act in the same direction. That's why the smallest summer flow is used for the design."}],
remember:["Mix first: C = Σ QC/Σ Q. Use the ultimate BOD in the river formula, not BOD₅.","The lowest oxygen comes days after the drain, where k_d L = k_r D.","Primary tank: 60 % of the solids, 30 % of the BOD.","Activated sludge: F/M 0.2 to 0.4, sludge age 5 to 15 days, SVI 50 to 150.","Bulking: thread-like bacteria. Rising: nitrogen gas.","V₂ = V₁(100 − p₁)/(100 − p₂): from 99 to 98 % water, half the volume.","Digester: acid first, then methane, pH 6.5 to 7.5, gas 0.9 m³ per kg of organic matter destroyed.","Food for bacteria: BOD₅ : N : P = 100 : 5 : 1."],
formulas:[["Mixing","C = (Q_r C_r + Q_s C_s)/(Q_r + Q_s)"],["Oxygen deficit","D = k_d L₀/(k_r − k_d) (e^(−k_d t) − e^(−k_r t)) + D₀ e^(−k_r t)"],["Time of the lowest oxygen","t_c = 1/(k_r − k_d) ln[(k_r/k_d)(1 − D₀(k_r − k_d)/(k_d L₀))]"],["Largest deficit","D_c = (k_d/k_r) L₀ e^(−k_d t_c)"],["Food to mass","F/M = Q S₀/(V X)"],["Volume of the aeration tank","V X = Y Q (S₀ − S) θ/(1 + k_e θ)"],["Oxygen","Q(S₀ − S)/0.68 − 1.42 × new bacteria"],["Sludge volume index","SVI = mL of sludge/g of sludge"],["Return flow","Q_R/Q = X/(X_R − X)"],["Trickling filter","η = 100/(1 + 0.0044 √(W/(V F)))"],["Return factor","F = (1 + R)/(1 + 0.1 R)²"],["Volume of sludge","V₂ = V₁(100 − p₁)/(100 − p₂)"],["Digester","[V₁ − ⅔(V₁ − V₂)] t"]],
sources:["PW class notes: Environment, Sewage Treatment lectures 1 to 5, Air Pollution lecture 1 (first part), practice sheets","Numbers checked in tools/check_12.py"]
});

NAGAR.q(12,{
t:"What is the dyeing unit pouring into the drain?",short:"Industrial wastewater and effluent treatment",
sub:"What different factories send out · using less water · equalisation tank · neutralisation · colour and activated carbon · chromium, cyanide and other poisons · strong waste and methane · reverse osmosis · common treatment plants",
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
theory:`<p>This part is for looking things up. The lesson above shows where each formula comes from.</p>
<h4>Which method for what?</h4>
<div class="tbl"><table><tr><th>Problem</th><th>Method</th></tr>
<tr><td>Changing flow and strength</td><td>Equalisation, 6 to 24 hours</td></tr>
<tr><td>Acid or alkali</td><td>Lime, limestone, soda; sulphuric acid, CO₂ from flue gas</td></tr>
<tr><td>Oil</td><td>Oil trap, flotation with fine air bubbles</td></tr>
<tr><td>Colour</td><td>Coagulation, carbon, ozone</td></tr>
<tr><td>Metals</td><td>Precipitation as hydroxide or sulphide, ion exchange</td></tr>
<tr><td>COD above about 2000 mg/L</td><td>First without air (UASB, digester), then with air</td></tr>
<tr><td>Organic matter that bacteria can't eat</td><td>Ozone, Fenton (hydrogen peroxide with iron), carbon</td></tr>
<tr><td>Salt</td><td>Reverse osmosis, evaporation</td></tr></table></div>
<h4>Factories</h4>
<ul class="plain"><li>Textile: starch (sizing) gives most of the BOD, scouring gives the alkali, dyeing gives colour and salt.</li>
<li>Tannery: keep the chromium stream apart from the sulphide stream. The chromium can be recovered and used again.</li>
<li>Paper mill: black liquor is burned to recover the chemicals.</li>
<li>Sugar mill: works only 4 to 6 months a year, so the bacteria must be started again each season.</li></ul>
<h4>Membranes</h4>
<ul class="plain"><li>From coarse to fine: microfiltration (bacteria), ultrafiltration (viruses, protein), nanofiltration (hardness), reverse osmosis (salt).</li></ul>
<h4>Adsorption</h4>
<ul class="plain"><li>Freundlich: q = K C<sup>1/n</sup>, a straight line on log paper. Langmuir: q = q<sub>m</sub>bC/(1 + bC), with a largest value q<sub>m</sub> for one full layer.</li></ul>`,
solved:[
{t:"Acid and alkali from two workshops",level:"main",given:"Workshop A: 100 m³ a day with pH 2. Workshop B: 150 m³ a day with pH 11.8. Neither contains anything that buffers.",req:"The pH after mixing, and the caustic soda (NaOH, 40 g/mol) needed to reach pH 7.",assume:"Strong acid and strong alkali.",eq:"[H⁺] = 10<sup>−pH</sup>, [OH⁻] = 10<sup>−(14 − pH)</sup>, in mol/L<br>Moles = volume × concentration<br>H⁺ + OH⁻ → H₂O, so H⁺ left = H⁺ − OH⁻<br>pH after mixing = −log(H⁺ left/total volume)<br>NaOH = H⁺ left × 40 g",
rows:[["H⁺ from A","100 000 L × 10<sup>−2</sup>","1000 mol"],["OH⁻ from B","150 000 L × 10<sup>−2.2</sup>","946 mol"],["H⁺ left","1000 − 946","54 mol"],["Concentration","54/250 000","2.15 × 10<sup>−4</sup> mol/L"],["pH","−log(2.15 × 10<sup>−4</sup>)","3.7"],["Caustic soda","54 × 40 g","2.2 kg a day"]],
answer:"pH 3.7, and 2.2 kg of caustic soda a day.",meaning:"Without B, workshop A alone would need 40 kg a day. The mixing saves nearly all of it.",mistakes:"Taking the average of the pH values: (2 × 100 + 11.8 × 150)/250 = 7.9. That's wrong, because pH is a logarithm."},
{t:"Equalisation tank for two shifts",level:"main",given:"Flow of a dairy: 6 to 14 h 30 m³/h, 14 to 22 h 15 m³/h, at night nothing. BOD₅ 1800 mg/L in the first shift and 900 in the second.",req:"Size of the tank, and BOD₅ after it.",assume:"Constant outflow over 24 hours, well mixed.",eq:"Outflow = flow of a day/24 h<br>Water in the tank changes by (in − out) × hours<br>Volume = largest content × 1.2 (reserve)<br>Average BOD<sub>5</sub> = Σ Q<sub>i</sub> C<sub>i</sub>/Σ Q<sub>i</sub>",
rows:[["Per day","30 × 8 + 15 × 8","360 m³"],["Outflow","360/24","15 m³/h"],["First shift","(30 − 15) × 8","+120 m³"],["Second shift","(15 − 15) × 8","0"],["Night","−15 × 8","−120 m³"],["Volume","120 × 1.2","144 m³"],["BOD₅","(240 × 1.8 + 120 × 0.9)/360","1.5 kg/m³ = 1500 mg/L"]],
answer:"144 m³, with an average BOD₅ of 1500 mg/L.",meaning:"The tank is filled in the first shift and emptied at night.",mistakes:"Averaging 1800 and 900 without the flow."},
{t:"Chromium from a tannery",level:"main",given:"2 m³ a day with 300 mg/L of chromium(III).",req:"Dry sludge as Cr(OH)₃ per day, and its volume with 97 % water.",assume:"All chromium settles. Atomic weights: Cr 52, O 16, H 1. Density of the sludge like water.",eq:"Chromium = Q × C<br>Cr³⁺ + 3 OH⁻ → Cr(OH)₃<br>Dry sludge = chromium × (molar mass of Cr(OH)₃)/(molar mass of Cr)<br>Volume = dry sludge/[(1 − share of water) ρ]",
rows:[["Chromium","2 × 0.300","0.6 kg"],["Mass ratio","(52 + 3 × 17)/52","1.98"],["Dry sludge","0.6 × 1.98","1.19 kg"],["Volume","1.19/0.03","40 litres"]],
answer:"1.2 kg of dry sludge, 40 litres when wet.",meaning:"The poison from 2000 litres is now in 40. This sludge is hazardous waste and goes to a special landfill, or the chromium is dissolved again and reused.",mistakes:"Thinking that the poison is gone. It has only moved from the water into the sludge."},
{t:"Methane from a sugar mill",level:"main",given:"500 m³ a day with a COD of 4000 mg/L. A UASB reactor removes 75 %. Loading: 10 kg of COD per m³ and day.",req:"Volume, methane and COD after it.",assume:"0.35 m³ of methane per kg of COD removed.",eq:"Load = Q × COD<br>V = load/loading<br>Time of the water = V/Q<br>Methane = 0.35 × removed COD<br>COD after it = (1 − η) × COD",
rows:[["Load","500 × 4","2000 kg a day"],["Volume","2000/10","200 m³"],["Time of the water","200/500 × 24","9.6 h"],["Methane","0.75 × 2000 × 0.35","525 m³ a day"],["COD after it","0.25 × 4000","1000 mg/L"]],
answer:"200 m³, 525 m³ of methane a day, 1000 mg/L left.",meaning:"The outflow needs a second step with air to get below 250.",mistakes:"Using the whole COD for the methane instead of the removed part."}],
apply:`<div class="apply">
<p><span class="tag mand">Law</span>Every factory needs the consent of the State Pollution Control Board. The general limits are in Schedule VI of the Environment (Protection) Rules, 1986. For many kinds of factories there are stricter ones.</p>
<p><span class="tag rec">Good practice</span>Paint the pipes in different colours: acid, alkali, cyanide, chromium, the rest. The worst accidents happen when the wrong streams are joined.</p>
<p><span class="tag acad">Academic simplification</span>We calculated the acid as if there were only strong alkali. Real waste water contains soda and other buffers. Only a titration gives the true amount.</p></div>`,
code:[],
stops:`Carbon doesn't destroy the dye, and a membrane doesn't destroy the salt. They only collect it in one place. At the end there's always something solid that has to go somewhere safe.`,
practice:[
{level:"basic",q:"An equalisation tank gets 40 m³/h for 10 hours and gives out 16.7 m³/h all day. What does it do to the total BOD of the day?",o:["Halves it","Removes 90 %","Nearly nothing. It makes flow and strength even","Doubles it"],a:2,w:"It's a tank for mixing and storing. The total mass stays almost the same."},
{level:"pre",q:"Water with pH 2 and the same amount of water with pH 4 are mixed. What's the pH?",o:["About 2.3","3.0","4.0","About 3.7"],a:0,w:"(10⁻² + 10⁻⁴)/2 = 0.00505, and −log of it is 2.3. The strong acid decides."},
{level:"pre",q:"A works has separate streams of cyanide water and acidic water. What must never happen?",o:["Both are cooled","Cyanide is treated with chlorine","The acid is treated with lime","Both flow into the same tank"],a:3,w:"Below about pH 9, cyanide turns into a deadly gas. First destroy the cyanide at a pH above 10, then neutralise."},
{level:"main",q:"The isotherm is q = 60 C^0.4. How much more dye does one gram of carbon hold at C = 32 than at C = 1 mg/L?",o:["32 times","4 times","12.8 times","The same"],a:1,w:"32^0.4 = 4. With 32 times more dye in the water, the carbon holds only 4 times more."},
{level:"main",q:"A rinse must thin the dye 111 times. With two tanks against the flow, r² + r + 1 = 111. How much water is needed for 1 litre in the cloth?",o:["111 litres","10 litres","55 litres","3 litres"],a:1,w:"100 + 10 + 1 = 111, so r = 10. One tank would need 111 (exactly 110) litres."},
{level:"pre",q:"Why is chromium(VI) first treated with acid and sulphite?",o:["To turn it into chromium(III), which can be precipitated with lime","To make it soluble","To burn it","To give the bacteria food"],a:0,w:"Chromium(VI) doesn't form a solid with lime. Chromium(III) does, at about pH 8.5."},
{level:"pre",q:"A paper mill sends 1000 m³ a day with BOD₅ 400 mg/L and no nitrogen. How much nitrogen must be added for the bacteria?",o:["2 kg","4 kg","20 kg","400 kg"],a:2,w:"400 kg of BOD₅ a day. 5 % of it is 20 kg."},
{level:"main",q:"Salt water has an osmotic pressure of 6 bar. Half of the water is to pass through the membrane. What pressure is needed at the end, at least?",o:["3 bar","6 bar","24 bar","12 bar"],a:3,w:"The salt is now in half as much water, so the concentration and the osmotic pressure are double. The pump must be stronger than that."},
{level:"pre",q:"A factory thins its waste water with clean groundwater until the limit is met. What do you say?",o:["Allowed, the limit is met","The mass of poison is unchanged, and groundwater is wasted. The stream must be treated before mixing","Good, it saves chemicals","Only a problem in summer"],a:1,w:"The river gets the same kilograms. That's why inspectors also look at the water bill of a factory."},
{level:"main",ar:true,q:"Assertion (A): For distillery waste with a COD of 100 000 mg/L, treatment without air comes first. Reason (R): Bacteria without air remove more of the COD than bacteria with air and give a cleaner outflow.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:2,w:"It comes first because it needs no energy for air and gives methane. The outflow is still strong and needs a second step with air."}],
remember:["Use less, keep streams apart, then treat.","Order: screen, equalise, neutralise, flakes, bacteria, carbon, membrane.","pH is a logarithm: add moles, never average pH values.","BOD₅ : N : P = 100 : 5 : 1.","Chromium(VI) → (III) in acid, then lime at pH 8.5. Cyanide: chlorine above pH 10.","Carbon in a column needs less than in a stirred tank.","1 kg of COD removed without air gives 0.35 m³ of methane.","Thinning isn't treatment."],
formulas:[["Equalisation tank","V = largest (inflow − outflow)"],["Two rinsing tanks","r² + r + 1 = thinning"],["Freundlich isotherm","q = K C^(1/n)"],["Osmotic pressure","π = i c R T"],["Methane","0.35 m³ per kg of COD removed"],["People with the same load","kg BOD per day/kg per person and day"]],
sources:["PW class notes: Environment, Characteristics of Sewage and Sewage Treatment (industrial limits, nutrients, UASB)","General limits: Environment (Protection) Rules 1986, Schedule VI, as commonly quoted. Look up the current table before using it in a design","Numbers checked in tools/check_12.py"]
});
