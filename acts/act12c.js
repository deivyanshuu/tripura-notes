/* Act 12: chapters 12.9–12.11. Numbers: _build/curriculum/qa/act12_checks.py */
NAGAR.q(12,{
t:"Why does the dump at the edge of town keep burning?",short:"Solid waste management",
sub:"How much and what is in it; density, water, energy; bins, trucks and transfer stations; sorting; compost; burning, gasification, pyrolysis; landfill: size, liner, leachate, gas; hazardous, medical and other waste",
builds:`<a href="#act12-q8">12.8 Wastes</a>`,leads:`<a href="#act12-q10">12.10 Air</a>, 13 Roads (plastics, fly ash)`,
walk:{photo:"a12-dump",place:"The open dump by the highway",sk:"dump",why:["poor planning","corruption"],sees:"At the edge of the town there's a hill of mixed rubbish that burns in many places, day and night. Rain runs through it and comes out as a black pool. Nothing was ever sorted, covered or sealed off from the ground."},
talk:[
["n","The dump. Smoke curls from a dozen places; a dog picks through bags."],
["d","Why does it burn with nobody lighting it?"],
["v","Food waste rots without air and makes methane. Methane in a heap of paper and plastic finds a spark. Rainwater soaks through and comes out as leachate, poisoning the ground. A dump is a landfill with no engineering."],
["d","And most of it could have been compost or recycled."],
["v","More than half of town waste is wet and compostable. Separate at source, collect efficiently, process, and landfill only the remainder, properly lined. Let's plan it for 95 000 people."]],
feeling:`<p>Municipal solid waste is a resource in the wrong place. Wet waste can be composted or digested for biogas; dry waste recycled; inert waste used in construction; only the residue should reach an engineered landfill with a liner, leachate collection, gas management and daily cover. Collection is the costliest part, so routes and vehicles matter.</p>`,
voice:{who:"The dump speaks",text:`<p>I am everything the town did not want, piled together until I rot and burn. Sort me at your doors. The green part of me can feed your fields, the dry part can be made again, and only a little of me needs to be buried.</p>`},
theory:`<p>This part is for looking things up. The lesson above shows where each formula comes from.</p>
<h4>Densities (kg/m³)</h4>
<ul class="plain"><li>Loose 90 to 180, in a compacting truck 350 to 530, baled 710 to 825, in a landfill 440 to 740.</li>
<li>From shares by mass: 1/ρ = Σ(share/ρ<sub>i</sub>). From shares by volume: ρ = Σ(share × ρ<sub>i</sub>).</li></ul>
<h4>Analysis</h4>
<ul class="plain"><li>Proximate: water (105 °C), volatile matter (950 °C, closed), fixed carbon, ash.</li>
<li>Ultimate: C, H, O, N, S and ash.</li>
<li>Energy of dry matter = energy × 100/(100 − water %). Without ash as well = energy × 100/(100 − water % − ash %).</li>
<li>Part of the volatile matter that bacteria can eat: 0.83 − 0.028 × lignin %.</li></ul>
<h4>Oxygen for composting</h4>
<ul class="plain"><li>C<sub>a</sub>H<sub>b</sub>O<sub>c</sub>N<sub>d</sub> needs (4a + b − 2c − 3d)/4 mol of O₂ if the nitrogen becomes NH₃.</li>
<li>Methane without air: (4a + b − 2c − 3d)/8 mol of CH₄ and (4a − b + 2c + 3d)/8 mol of CO₂.</li></ul>
<h4>Order of preference</h4>
<ul class="plain"><li>Avoid and reuse, then recycle, then compost, then get energy, and only then landfill.</li></ul>
<h4>Landfill</h4>
<ul class="plain"><li>Layers of 0.15 to 0.3 m, a day's lift about 1.5 m or more, daily cover 15 to 30 cm, final cover at least 60 cm of soil on a tight layer.</li>
<li>Trench method: groundwater deep. Area method: groundwater high, or an old quarry.</li>
<li>It sinks by 20 to 40 % over the years.</li></ul>
<h4>Hazardous waste, four signs</h4>
<ul class="plain"><li>Burns easily (flash point below 60 °C), corrodes (pH ≤ 2 or ≥ 12.5), reacts violently, or is poisonous.</li></ul>
<h4>Plastic codes</h4>
<ul class="plain"><li>1 PET, 2 HDPE, 3 PVC, 4 LDPE, 5 PP, 6 PS, 7 others. These soften with heat and can be recycled. Bakelite, for example, can't.</li></ul>
<h4>Rules in India</h4>
<ul class="plain"><li>Solid Waste Management Rules 2016 (new rules have been announced since; check which are in force), Bio-medical Waste Management Rules 2016, and separate rules for plastic, e-waste, construction waste and hazardous waste.</li></ul>
<p class="trap"><b>Where people slip in the exam.</b> The average density comes from the volumes, 1/ρ = Σ(share/density), not from the densities. Water and energy are averaged by mass. Look whether the moisture is wet or dry basis. And take away the oxygen that's already in the waste.</p>`,
solved:[
{t:"Methane from one kilogram of rubbish",level:"main",given:"Rubbish with 35 % water. 70 % can be decomposed. The dry part has C 44, H 6, O 43 and N 0.8 % by mass. (GATE 2019)",req:"Grams of methane from 1 kg.",assume:"All of the part that can be decomposed becomes CH₄, CO₂ and NH₃.",eq:"Dry mass that decomposes = m (1 − water) × share<br>Moles: a = m<sub>C</sub>/12, b = m<sub>H</sub>/1, c = m<sub>O</sub>/16, d = m<sub>N</sub>/14<br>C<sub>a</sub> H<sub>b</sub> O<sub>c</sub> N<sub>d</sub> + water → CH₄ + CO₂ + d NH₃<br>CH₄ = (4a + b − 2c − 3d)/8 mol, 16 g/mol",
rows:[["<b>Dry and decomposable</b>","1000 g × 0.65 × 0.70","455 g"],["<b>a (carbon)</b>","(455 g × 0.44)/(12 g/mol)","16.68 mol"],["<b>b (hydrogen)</b>","(455 g × 0.06)/(1 g/mol)","27.3 mol"],["<b>c (oxygen)</b>","(455 g × 0.43)/(16 g/mol)","12.23 mol"],["<b>d (nitrogen)</b>","(455 g × 0.008)/(14 g/mol)","0.26 mol"],["<b>Methane</b>","(4 × 16.68 + 27.3 − 2 × 12.23 − 3 × 0.26)/8","8.60 mol"],["<b>Mass</b>","8.60 mol × 16 g/mol","137.6 g"]],
answer:"About 138 g of methane.",meaning:"That's 0.21 m³ at 25 °C from each kilogram. The town's 38 tonnes a day could give about 8000 m³ a day, spread over many years.",mistakes:"People take 70 % of the wet mass."},
{t:"Air for a waste-to-energy plant",level:"main",given:"1000 t of dry waste a day: C 35 %, H 10, O 26, S 6, N 3, the rest doesn't burn. Air is 23 % oxygen by mass. (GATE 2020)",req:"Tonnes of air a day.",assume:"Complete burning to CO₂, H₂O, SO₂ and NO₂.",eq:"C + O₂ → CO₂: 32/12 kg of O₂ per kg<br>2 H₂ + O₂ → 2 H₂O: 8 kg per kg<br>S + O₂ → SO₂: 1 kg per kg<br>N + O₂ → NO₂: 32/14 kg per kg<br>Oxygen needed = Σ(mass × oxygen per kg) − oxygen in the waste<br>Air = oxygen needed/0.23",
rows:[["<b>C</b>","350 t × 32/12","933.3 t"],["<b>H</b>","100 t × 8","800 t"],["<b>S</b>","60 t × 32/32","60 t"],["<b>N</b>","30 t × 32/14","68.6 t"],["<b>Oxygen in the waste</b>","−0.26 × 1000 t","−260 t"],["<b>Needed</b>","933.3 t + 800 t + 60 t + 68.6 t − 260 t","1601.9 t"],["<b>Air</b>","(1601.9 t)/0.23","6965 t"]],
answer:"6965 tonnes a day.",meaning:"About 7 tonnes of air for each tonne of waste. All of it goes through the filters and the chimney, and in practice even more.",mistakes:"People forget that the waste already contains oxygen."},
{t:"How long will the landfill last?",level:"main",given:"150 × 100 m. 500 000 people send 0.05 t each per year. Density 500 kg/m³. 80 % of the volume is rubbish, the rest soil. Largest height 25 m.",req:"Height per year, and the life.",assume:"Vertical sides.",eq:"Mass = people × rubbish per person<br>Volume of rubbish = mass/density<br>Volume with soil = volume of rubbish/0.8<br>Height per year = volume with soil/area<br>Life = largest height/height per year",
rows:[["<b>Mass</b>","500 000 people × 0.05 t","25 000 t a year"],["<b>Volume of rubbish</b>","500 kg/m³ = 0.5 t/m³; (25 000 t)/(0.5 t/m³)","50 000 m³ a year"],["<b>With soil</b>","(50 000 m³)/0.8","62 500 m³ a year"],["<b>Height per year</b>","area = 150 m × 100 m = 15 000 m²; (62 500 m³)/(15 000 m²)","4.17 m"],["<b>Life</b>","(25 m)/(4.17 m a year)","6 years"]],
answer:"4.17 m a year, 6 years.",meaning:"With real, sloping sides it would be full even sooner.",mistakes:"People multiply by 0.8 instead of dividing."},
{t:"Mixing sewage sludge into the compost",level:"main",given:"Food waste with 60 % water, dry leaves with 10 % and sludge with 75 %. For each tonne of leaves, 2 t of food waste are used.",req:"Sludge that can be added so that the mixture has 55 % water.",assume:"Nothing evaporates while mixing.",eq:"Water: Σ m<sub>i</sub> w<sub>i</sub> = w Σ m<sub>i</sub>, with m the mass and w the share of water<br>1 × 0.10 + 2 × 0.60 + 0.75x = 0.55 (3 + x), with x the sludge in t",
rows:[["<b>Water without sludge</b>","1 t × 0.10 + 2 t × 0.60","1.30 t"],["<b>Balance</b>","1.30 t + 0.75 x = 0.55 × (3 t + x)",""],["<b>Sludge</b>","(1.65 t − 1.30 t)/(0.75 − 0.55)","1.75 t"]],
answer:"1.75 t of sludge for 3 t of the mixture.",meaning:"Sludge brings water and nitrogen, leaves bring carbon and let air in. Together they fit.",mistakes:"People average the percentages without the masses."}],
apply:`<div class="apply">
<p><span class="tag mand">Law</span>Sorting at the house into wet, dry and hazardous has been compulsory in India since the Solid Waste Management Rules 2016. Burning rubbish in the open is forbidden.</p>
<p><span class="tag rec">Good practice</span>Collect the wet part every day and the dry part twice a week. Give the ragpickers fixed work in the sorting hall. They know the materials better than anyone else.</p>
<p><span class="tag acad">Academic simplification</span>The composition is different in each quarter of a town and in each season. After Diwali and in the mango season, measure again.</p></div>`,
code:[],
stops:`Bacteria do the same work in the hill and in the compost heap. The only difference is the air. With air they make CO₂ and humus, without it methane and leachate.`,
practice:[
{level:"basic",q:"Paper (80 kg/m³) and stones (500 kg/m³) are mixed, half and half by mass. What's the density?",o:["290 kg/m³","420 kg/m³","138 kg/m³","250 kg/m³"],a:2,w:"1 kg of the mixture takes up 0.5/80 + 0.5/500 = 0.00725 m³. Density = (1 kg)/(0.00725 m³) = 138 kg/m³. The light part takes up nearly all the space. 290 kg/m³ would be right for half and half by volume."},
{level:"pre",q:"A compost heap smells strongly of ammonia. What do you add?",o:["Dry leaves or straw","More kitchen waste","Water","Lime"],a:0,w:"The heap has more nitrogen than the bacteria can use. Dry leaves bring carbon. Lime would drive out even more ammonia."},
{level:"pre",q:"Rubbish has 12 MJ/kg as thrown away and 40 % water. What's the energy of the dry matter?",o:["7.2 MJ/kg","16.8 MJ/kg","30 MJ/kg","20 MJ/kg"],a:3,w:"1 kg of rubbish has 0.6 kg of dry matter, and all the 12 MJ are in it: (12 MJ)/(0.6 kg) = 20 MJ/kg."},
{level:"main",q:"A truck needs T = 0.5 + 0.02x hours for a trip (x km there and back) and works 7 hours a day. The site is moved from 5 km away to 25 km away. How do the trips change?",o:["From 10 to 2","From 10 to 4 or 5","From 14 to 7","They stay the same"],a:1,w:"At 5 km, x = 10 km there and back: T = 0.5 + 0.02 × 10 = 0.7 h, and (7 h)/(0.7 h) = 10 trips. At 25 km, x = 50 km: T = 0.5 + 0.02 × 50 = 1.5 h, and (7 h)/(1.5 h) = 4.7 trips. You'd need twice as many trucks, or a transfer station."},
{level:"pre",q:"Why does a landfill get a plastic sheet and also clay under it?",o:["The sheet is tight except at holes, and at a hole the clay lets only little through","The clay protects the sheet from the sun","The clay gives off methane","The sheet carries the weight"],a:0,w:"A sheet over gravel would leak freely through a hole. Clay alone lets a little through over the whole area."},
{level:"pre",q:"In a cellar beside an old dump, 8 % methane is measured in the air. What's true?",o:["Harmless, methane isn't poisonous","Too much methane to burn","It's dangerous only above 50 %","It can explode at any spark. Leave, switch nothing on, let air in"],a:3,w:"Between 5 and 15 % it explodes. Even a light switch can make the spark."},
{level:"main",q:"A town of 50 000 people makes 3 kg per person and day. The landfill density is 500 kg/m³ and the height 6 m. How much land is used in a year?",o:["0.6 ha","5.5 ha","1.8 ha","11 ha"],a:2,w:"50 000 people × 3 kg × 365 days = 54 750 000 kg. Volume = (54 750 000 kg)/(500 kg/m³) = 109 500 m³. Area = (109 500 m³)/(6 m) = 18 250 m² = 1.8 ha."},
{level:"pre",q:"Which waste should be burned and not composted?",o:["Vegetable peels","Dry cardboard soiled with paint","Garden leaves","Cow dung"],a:1,w:"It burns well, and paint would poison the compost. The other three are wet or good food for bacteria."},
{level:"pre",q:"What's the difference between pyrolysis and incineration?",o:["Pyrolysis needs more air","Pyrolysis works without oxygen and needs heat from outside","Incineration needs heat from outside all the time","There's none"],a:1,w:"Without oxygen nothing burns. The heat only splits the material into gas, oil and char. Incineration gives off heat."},
{level:"main",ar:true,q:"Assertion (A): Mixed rubbish of an Indian town burns badly. Reason (R): It contains much plastic, which has a low energy value.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:2,w:"It burns badly because of the wet food and the dust. Plastic has 32 MJ/kg, more than coal."}],
remember:["0.4 to 0.8 kg per person and day. About half is wet food.","Density from shares by mass: add the volumes.","Compost: air, 50 to 60 % water, C/N about 30 (30 to 50 in the class notes), above 55 °C for 3 days.","Indore with air, Bangalore nearly without.","Incineration: much air. Gasification: little. Pyrolysis: none.","Landfill: clay and HDPE, leachate pipes, gas pipes, 15 cm of soil every day.","Methane explodes at 5 to 15 % in air.","Magnet for iron, eddy current for aluminium, air for light things, drum for size."],
formulas:[["Density of a mixture","1/ρ = Σ[(share by mass)/ρ_i]"],["Water content","(wet − dry)/wet × 100"],["Energy of the dry matter","E × 100/(100 − water %)"],["Time for a trip","T = P + s + a + b x"],["Oxygen needed","(4a + b − 2c − 3d)/4 mol of O₂"],["Methane","(4a + b − 2c − 3d)/8 mol of CH₄"],["Volume of a landfill","mass/density × (1 + share of soil)"]],
sources:["PW class notes: Environment, Solid Waste Management lectures 1 to 3 and practice sheet","Numbers checked in tools/check_12.py"]
});

NAGAR.q(12,{
t:"Why does the smoke hug the ground in the mornings?",short:"Air and noise pollution",
sub:"Pollutants and limits; AQI; lapse rate, stability, inversion; mixing height; plume shapes; chimney height, plume rise, Gaussian plume; cyclone, bag filter, precipitator, scrubber; decibels, distance, L_eq, limits for noise",
builds:`<a href="#act12-q9">12.9 Waste burning</a>`,leads:`<a href="#act12-q11">12.11 Climate</a>`,
walk:{photo:"a12-smog",place:"The brick kilns and the highway",sk:"lorry",why:["poor planning","climate change"],sees:"On winter mornings the smoke of the brick kilns and of the burning dump lies over the town. By noon it's gone, and in the evening it comes back. The horns of the lorries can be heard from the highway all day."},
talk:[
["n","A winter dawn. Smoke lies in a flat layer over the roofs; trucks roar along the highway."],
["d","The smoke should rise. Why does it spread sideways?"],
["v","At night the ground cools and the air near it becomes colder than the air above: an inversion. Smoke cannot rise through it and is trapped near our lungs. By noon the sun warms the ground, the air mixes, and the plume loops upward."],
["d","So the same chimney pollutes more on calm winter mornings."],
["v","Exactly. Atmospheric stability decides where the smoke goes. And noise, too, adds in its own strange way."]],
feeling:`<p>Air pollutants come from combustion, industry, traffic and dust; some form in the air (ozone, secondary particles). Their concentration at the ground depends on the emission, the wind and the atmosphere's stability: unstable air mixes them up and away, stable air and inversions trap them. Noise is measured on a logarithmic scale: doubling the energy adds only 3 dB, but the ear and health feel the difference.</p>`,
voice:{who:"The morning smoke speaks",text:`<p>I wanted to rise, but the cold air held me down like a lid. I spread across your roofs and into your children's breath. Build my chimneys taller, clean me before I leave, and I will be gone by sunrise.</p>`},
theory:`<p>This part is for looking things up. The lesson above shows where each formula comes from.</p>
<h4>Dust</h4>
<ul class="plain"><li>Smoke 0.01 to 1 µm, fumes 0.1 to 1 µm, dust 1 to 200 µm, mist below 10 µm, aerosol below 1 µm. A hair is 50 to 70 µm.</li>
<li>Measured by weighing a filter: (weight after − weight before)/(flow × time).</li></ul>
<h4>Instruments</h4>
<ul class="plain"><li>SO₂: West and Gaeke method, UV fluorescence. NO₂: Jacob and Hochheiser, chemiluminescence. CO: infrared (NDIR). Hydrocarbons: gas chromatography. Ozone: UV.</li></ul>
<h4>Meteorology</h4>
<ul class="plain"><li>Dry air cools by 9.8 °C/km, wet air by about 6 °C/km, because condensing water gives off heat.</li>
<li>Falls faster than 9.8: superadiabatic, unstable. Slower: subadiabatic, stable. Same: neutral. Rises: inversion.</li>
<li>Radiation inversion: at the ground on clear nights. Subsidence inversion: sinking air in a high-pressure area, up to 1500 m and more, for days.</li>
<li>Wind at another height: u<sub>2</sub>/u<sub>1</sub> = (z<sub>2</sub>/z<sub>1</sub>)<sup>1/7</sup>.</li></ul>
<h4>Gaussian plume at the ground</h4>
<ul class="plain"><li>C = Q/(πuσ<sub>y</sub>σ<sub>z</sub>) × exp[−½(y²/σ<sub>y</sub>² + H²/σ<sub>z</sub>²)]. Largest value about where σ<sub>z</sub> = 0.707H.</li></ul>
<h4>Chimneys</h4>
<ul class="plain"><li>At least 30 m for factories, 220 m for power stations of 200 to 500 MW and 275 m above 500 MW (class notes).</li></ul>
<h4>AQI in India</h4>
<ul class="plain"><li>8 pollutants: PM10, PM2.5, NO₂, SO₂, CO, O₃, NH₃, Pb. Good up to 50, satisfactory 100, moderate 200, poor 300, very poor 400, severe 500.</li></ul>
<h4>Noise</h4>
<ul class="plain"><li>Adding two levels quickly: difference 0 or 1, add 3; 2 or 3, add 2; 4 to 8, add 1; 9 and more, add nothing.</li>
<li>L<sub>10</sub> is the level that's exceeded 10 % of the time. L<sub>90</sub> is the background.</li>
<li>Some exam questions average levels with 20 log[(1/N)Σ10<sup>L/20</sup>], which averages the pressure. L<sub>eq</sub> uses energy, 10 log.</li></ul>
<p class="trap"><b>Where people slip in the exam.</b> Decibels are never added, add the energies. For a line of lorries take 10 log, for one lorry 20 log. ppm is a share of the volume. For two filters multiply what gets through. And the smoke stops rising where it's as cold as the air around it.</p>`,
sim:{name:"plume",title:"read the shape of the smoke",cap:"Set how the temperature changes with height, below and above the top of the chimney. Falling by more than 9.8 °C per km means unstable air. A negative number means that it gets warmer with height, an inversion."},
solved:[
{t:"How much air dilutes the exhaust?",level:"main",given:"An engine gives off 0.03 m³ of CO per minute. In the tunnel, at most 50 ppm are allowed.",req:"Fresh air per minute.",assume:"The fresh air contains no CO, and everything is mixed.",eq:"1 ppm = 1 m³ of gas in 10⁶ m³ of air<br>Air Q = (gas per minute)/(allowed share)",
rows:[["<b>Allowed</b>","50 ppm","50 × 10<sup>−6</sup>"],["<b>Air</b>","(0.03 m³ a minute)/(50 × 10<sup>−6</sup>)","600 m³ a minute"]],
answer:"600 m³ a minute.",meaning:"In a tunnel 8 m wide and 5 m high, that's wind of 0.25 m/s for one engine. For 20 engines it would be 5 m/s.",mistakes:"People convert to µg/m³ first. ppm already is a share of the volume."},
{t:"Dust from a filter",level:"main",given:"A filter weighs 21.876 g before and 26.589 g after 48 hours. The flow falls evenly from 1.8 to 1.6 m³ a minute.",req:"Dust in µg/m³.",assume:"Average flow 1.7 m³ a minute.",eq:"Average flow = (Q<sub>start</sub> + Q<sub>end</sub>)/2<br>Air = average flow × time<br>C = (weight after − weight before)/air",
rows:[["<b>Dust</b>","26.589 g − 21.876 g","4.713 g"],["<b>Air</b>","(1.8 + 1.6)/2 = 1.7 m³/min; 48 h = 2880 min; 1.7 m³/min × 2880 min","4896 m³"],["<b>Concentration</b>","4.713 g = 4 713 000 µg; (4 713 000 µg)/(4896 m³)","963 µg/m³"]],
answer:"963 µg/m³.",meaning:"Nearly ten times the limit for PM10. The flow falls because the filter gets clogged.",mistakes:"People use 1.8 for the whole time."},
{t:"Better precipitator",level:"main",given:"A precipitator with 5600 m² of plates holds back 96 % of the dust in 185 m³/s of gas.",req:"Plate area for 99 %.",assume:"The same drift speed w.",eq:"η = 1 − e<sup>−wA/Q</sup> (Deutsch–Anderson)<br>w = −(Q/A) ln(1 − η)<br>A<sub>new</sub> = −(Q/w) ln(1 − η<sub>new</sub>)",
rows:[["<b>w</b>","1 − 0.96 = 0.04; −ln(0.04) × (185 m³/s)/(5600 m²)","0.106 m/s"],["<b>A</b>","−ln(0.01) × (185 m³/s)/(0.1063 m/s)","8012 m²"],["<b>More</b>","(8012 m²)/(5600 m²) = 1.43","+43 %"]],
answer:"8012 m².",meaning:"What gets through falls from 4 to 1 %, a quarter. For that, 43 % more plate is needed.",mistakes:"People scale with the efficiency: 5600 m² × 99/96 = 5775 m²."},
{t:"Number of filter bags",level:"main",given:"10 m³/s of gas. Bags of 0.45 m diameter and 7.5 m length. The gas may pass through the cloth at 2 m a minute. (GATE 2016)",req:"Number of bags.",assume:"Only the side of the bag counts.",eq:"Cloth needed = Q/v<br>One bag = π d L<br>Number = cloth needed/one bag, rounded up",
rows:[["<b>Area</b>","10 m³/s × 60 s = 600 m³ a minute; (600 m³/min)/(2 m/min)","300 m²"],["<b>One bag</b>","π × 0.45 m × 7.5 m","10.6 m²"],["<b>Bags</b>","(300 m²)/(10.6 m²) = 28.3","29 bags"]],
answer:"29 bags.",meaning:"In practice you build more, so that some can be shaken clean while the others work.",mistakes:"People mix up seconds and minutes, or rounding down."},
{t:"Noise of a whole day",level:"main",given:"60 dB for 8 h, 80 dB for 4 h, 100 dB for 1 h and 70 dB for 5 h.",req:"L<sub>eq</sub> of the 18 hours.",assume:"Energy average.",eq:"L = 10 log(I/I<sub>0</sub>), so I/I<sub>0</sub> = 10<sup>L/10</sup><br>L<sub>eq</sub> = 10 log[Σ t<sub>i</sub> 10<sup>L<sub>i</sub>/10</sup>/Σ t<sub>i</sub>]",
rows:[["<b>60 dB</b>","8 h × 10⁶","0.008 × 10⁹ h"],["<b>80 dB</b>","4 h × 10⁸","0.4 × 10⁹ h"],["<b>100 dB</b>","1 h × 10¹⁰","10 × 10⁹ h"],["<b>70 dB</b>","5 h × 10⁷","0.05 × 10⁹ h"],["<b>Average</b>","8 h + 4 h + 1 h + 5 h = 18 h; (10.458 × 10⁹ h)/(18 h)","5.81 × 10⁸"],["<b>L<sub>eq</sub></b>","10 log(5.81 × 10⁸)","87.6 dB"]],
answer:"87.6 dB.",meaning:"96 % of the energy comes in the single loud hour.",mistakes:"People average the decibels: 71 dB."}],
apply:`<div class="apply">
<p><span class="tag mand">Law</span>Air (Prevention and Control of Pollution) Act 1981, National Ambient Air Quality Standards 2009, Noise Pollution Rules 2000. A silence zone reaches 100 m around hospitals, schools and courts.</p>
<p><span class="tag rec">Good practice</span>Before you choose the place for a kiln or a factory, get the wind rose of the whole year, and draw the plume for calm winter nights.</p>
<p><span class="tag acad">Academic simplification</span>The Gaussian plume assumes flat land and steady wind. In a valley or between tall houses it can be wrong by several times.</p></div>`,
code:[],
stops:`A lid of warm air sounds strange, because warm air should rise. But this warm air is already on top. It has no reason to come down, and the cold air below is too heavy to go up.`,
practice:[
{level:"basic",q:"At 10 m it's 15.5 °C, and at 60 m 15.0 °C. What's the air like?",o:["Unstable, just more than 9.8 °C per km","Stable","An inversion","It can't be known"],a:0,w:"0.5 °C in 50 m is 10 °C per km. That's slightly more than 9.8, so a parcel that rises stays warmer than the air around it."},
{level:"pre",q:"A kiln owner builds his chimney twice as high and changes nothing else. What happens to the SO₂?",o:["It's halved","It disappears in the upper air","The same amount is let out. Near the kiln there's less at the ground, but it's spread further","It becomes harmless"],a:2,w:"The chimney only changes the place and the thinning. Further away it still becomes acid rain."},
{level:"pre",q:"PM2.5 gives an index of 180, PM10 one of 140 and ozone one of 90. What's the AQI?",o:["137","410","90","180"],a:3,w:"The highest single index counts. Neither the average nor the sum."},
{level:"main",q:"Ground temperature 30 °C. The air measured in the morning has 22 °C at the ground and gets 6 °C colder per km. How high is the mixing height? (10 °C per km for the parcel)",o:["0.8 km","2.0 km","3.0 km","5.2 km"],a:1,w:"The rising air stops where it's as cold as the air around it. In °C, with z in km: 30 − 10z = 22 − 6z. So 8 = 4z and z = 2 km."},
{level:"pre",q:"Which device do you choose for sticky, damp smoke that also contains SO₂?",o:["Bag filter","Dry cyclone","Wet scrubber with lime","Settling chamber"],a:2,w:"Damp dust would clog the bags. The scrubber takes out both, dust and gas. But its water must be treated."},
{level:"main",q:"Three precipitators after each other hold back 80, 60 and 50 % of the dust that reaches them. What's the total?",o:["96 %","63 %","90 %","190 %"],a:0,w:"They let 20 %, 40 % and 50 % through: 0.2 × 0.4 × 0.5 = 0.04, so 4 % gets through and 96 % are held back."},
{level:"pre",q:"A generator makes 74 dB at 30 m. How loud is it at 60 m, without walls?",o:["37 dB","71 dB","72 dB","68 dB"],a:3,w:"A point source: 20 log 2 = 6 dB less for each doubling."},
{level:"main",q:"Machines with 60, 69, 70 and 79 dB run in one hall. What do you do first to make it quieter?",o:["Make all four 3 dB quieter","Treat the one with 79 dB, because it makes nearly all of the noise","Turn off the one with 60 dB","Turn off the ones with 69 and 70 dB"],a:1,w:"Together they make 79.9 dB. Without the loudest it would be 72.8. Without the two at 69 and 70 it would still be 79.1."},
{level:"pre",q:"Why is ozone highest in the early afternoon and not in the morning rush hour?",o:["The cars give off ozone in the afternoon","Ozone comes down from above at noon","It's formed from NO₂ and hydrocarbons by sunlight, and that takes hours","People measure only at noon"],a:2,w:"It's a secondary pollutant. The exhaust of the morning is the raw material, and the sun does the work."},
{level:"main",ar:true,q:"Assertion (A): The air at the ground is often worst shortly after sunrise. Reason (R): The sun mixes the air at the ground, while an inversion above still holds the smoke down.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"That's fumigation. The smoke that collected in a layer during the night is mixed down to the ground."}],
remember:["Rising dry air cools by 9.8 °C per km.","Air around it cools faster: unstable. Slower: stable. Warmer above: inversion.","Fumigation is the worst for the ground, lofting the best.","SO₂ = 2 × sulphur. µg/m³ = ppm × M × 1000/24.45.","AQI = the highest single index.","In series, multiply what gets through.","Cyclone for coarse dust, bag filter and precipitator for fine dust, scrubber for gases too.","Two equal sources +3 dB. Double distance −6 dB (point), −3 dB (line).","L_eq averages energy. The loudest minutes decide."],
formulas:[["From ppm to mass","µg/m³ = ppm × M × 1000/24.45"],["Index","I = I_lo + (C − C_lo)/(C_hi − C_lo) × (I_hi − I_lo)"],["Chimney for SO₂","h = 14 Q^(1/3), Q in kg/h"],["Chimney for dust","h = 74 Q^0.27, Q in t/h"],["Plume rise (Holland)","Δh = (V d/u)[1.5 + 0.00268 p d (T_s − T_a)/T_s]"],["Gaussian plume at the ground","C = Q/(π u σ_y σ_z) e^(−H²/(2σ_z²))"],["Precipitator (Deutsch)","η = 1 − e^(−w A/Q)"],["Sound level","L = 20 log(p/p₀)"],["Adding","L = 10 log Σ10^(L_i/10)"],["Distance, point","L₂ = L₁ − 20 log(r₂/r₁)"],["Equivalent level","L_eq = 10 log[Σ t_i 10^(L_i/10)/Σ t_i]"]],
sources:["PW class notes: Environment, Air Pollution lectures 1 to 3, Noise Pollution, practice sheets","National Ambient Air Quality Standards 2009 and Noise Rules 2000, as given in the class notes","Numbers checked in tools/check_12.py"]
});

NAGAR.q(12,{
t:"Why are the hills bare and the summers hotter?",short:"Ecology, energy and climate",
sub:"Ecosystem, food chain, energy pyramid; cycles of carbon, nitrogen and phosphorus; eutrophication; biodiversity; greenhouse effect and warming potential; agreements; energy sources; environmental impact assessment",
builds:`<a href="#act12-q10">12.10 Air</a>, <a href="#act11-q2">11.2 Abstractions</a>`,leads:`14 Planning, Finale`,
walk:{photo:"a12-gully",place:"The hills above the town",sk:"ghat",why:["climate change","poor planning"],sees:"The hills above the town were once covered with forest. Now they're bare, with deep gullies. The springs have dried up, and old people say that the summers are hotter and the rain is heavier and shorter than it used to be."},
talk:[
["n","A bare hilltop at noon. Below, the town shimmers in the heat."],
["d","Everything we have studied comes back here: the floods, the silt, the dry wells."],
["v","Because it is one system. The forest held the soil and the rain; without it, floods are sharper, reservoirs silt, springs dry. And the whole atmosphere is warming from the gases we release, which makes the rains heavier and the dry spells longer."],
["d","Then engineering must protect the system it works within."],
["v","That is what an environmental impact assessment is for: to ask, before building, what the project will do to everything around it."]],
feeling:`<p>An ecosystem is a web of living things and their environment, linked by flows of energy (one way, from the sun, about 10 % passed up each level) and cycles of matter (carbon, nitrogen, water). Human activity degrades them: deforestation, pollution, overuse. Burning fossil fuels raises atmospheric CO₂ and warms the climate, changing rainfall and extremes. Engineers respond by reducing emissions, adapting designs, and assessing impacts before projects begin.</p>`,
voice:{who:"The bare hill speaks",text:`<p>My trees held the rain and gave it to the springs. They were cut, and now I give my soil to your reservoir and my rain to your floods. Plant me again; I am your first dam.</p>`},
theory:`<p>This part is for looking things up. The lesson above explains the ideas.</p>
<h4>Ecology</h4>
<ul class="plain"><li>Pyramid of energy: always upright. Pyramid of numbers: can be upside down (one tree, many insects). Pyramid of biomass: upside down in the sea, where the small algae multiply quickly.</li>
<li>Habitat: where a species lives. Niche: what it does there. Ecotone: the zone between two ecosystems, with many species. Keystone species: a few animals on which many others depend, such as the tiger.</li>
<li>Succession: primary on bare rock, secondary where soil is still left (after a fire). The final state is called climax.</li>
<li>How species live together: mutualism (both gain), commensalism (one gains, the other doesn't mind), parasitism (one gains, the other loses).</li></ul>
<h4>Protected areas</h4>
<ul class="plain"><li>National park: no grazing, no private rights. Wildlife sanctuary: some uses are allowed. Biosphere reserve: core, buffer and transition zone.</li></ul>
<h4>Air layers</h4>
<ul class="plain"><li>Troposphere to about 12 km (weather), stratosphere to about 50 km (ozone layer), mesosphere to about 90 km, then thermosphere.</li></ul>
<h4>Laws in India</h4>
<ul class="plain"><li>Wildlife (Protection) Act 1972, Water Act 1974, Forest (Conservation) Act 1980, Air Act 1981, Environment (Protection) Act 1986, Biological Diversity Act 2002, National Green Tribunal Act 2010.</li></ul>
<h4>International</h4>
<ul class="plain"><li>Ramsar 1971 (wetlands), Stockholm 1972, CITES 1973 (trade in species), Montreal 1987, Basel 1989 (hazardous waste), Rio 1992 (climate, biodiversity, desertification), Kyoto 1997, Stockholm Convention 2001 (long-lived poisons), Paris 2015.</li>
<li>Targets and figures change every year. Before the exam, check the latest ones.</li></ul>
<h4>EIA</h4>
<ul class="plain"><li>Methods: checklist, matrix (Leopold: actions against effects), network, overlay of maps.</li></ul>
<p class="trap"><b>Where people slip in the exam.</b> Energy is lost at each level, but poisons collect. The ozone hole and the warming are two different things. To compare gases take their mass, not their volume. And below 7 parts of nitrogen for one of phosphorus, nitrogen is the limit.</p>`,
solved:[
{t:"Three rivers and one pollutant",level:"main",given:"R1: 5 m³/s with 8 g/m³. R2: 15 m³/s with 12 g/m³. They join, then 3 m³/s are taken out for irrigation. After that R3 joins, 8 m³/s with 10 g/m³. The pollutant isn't broken down. (After GATE 2023)",req:"The concentration at the end.",assume:"Complete mixing each time.",eq:"Water: Q = Σ Q<sub>i</sub><br>Pollutant: Q C = Σ Q<sub>i</sub> C<sub>i</sub>, so C = Σ Q<sub>i</sub> C<sub>i</sub>/Σ Q<sub>i</sub><br>An outlet takes water and pollutant in the same ratio, so C stays",
rows:[["<b>After R1 and R2</b>","(5 m³/s × 8 g/m³ + 15 m³/s × 12 g/m³)/(5 m³/s + 15 m³/s) = (220 g/s)/(20 m³/s)","11 g/m³"],["<b>After the outlet</b>","20 m³/s − 3 m³/s = 17 m³/s","still 11 g/m³"],["<b>After R3</b>","(17 m³/s × 11 g/m³ + 8 m³/s × 10 g/m³)/(25 m³/s)","10.68 g/m³"]],
answer:"10.68 g/m³.",meaning:"Taking out water changes the mass but not the concentration.",mistakes:"People lower the concentration at the outlet."},
{t:"Fish for one eagle",level:"pre",given:"An eagle needs 2000 kJ a day from fish. The fish live on small animals, and these on algae. 10 % passes on at each step. Algae make 60 kJ a day on each m² of the lake.",req:"The lake area for one eagle.",assume:"It uses all fish that grow, and all the food passes along this chain.",eq:"Energy at the next step = 0.1 × energy at the step before<br>Energy needed at n steps below = E/0.1<sup>n</sup><br>Area = energy of the algae/energy per m²",
rows:[["<b>Small animals</b>","(2000 kJ a day)/0.1","20 000 kJ a day"],["<b>Algae</b>","(20 000 kJ a day)/0.1","200 000 kJ a day"],["<b>Area</b>","(200 000 kJ a day)/(60 kJ a day for each m²)","3333 m²"]],
answer:"In theory 0.33 hectares.",meaning:"In reality it's many hectares, because the eagle never finds all the fish. If people ate algae and not fish, the same lake could feed a hundred times as many.",mistakes:"People count one step too few. Here 2000 kJ is the energy in the fish."},
{t:"Which gas first?",level:"main",given:"A treatment plant lets out, each day, 1000 kg of CO₂ from the gas engine, 60 kg of methane through leaks and 4 kg of N₂O from the aeration tank.",req:"The effect as CO₂, and what to repair first.",assume:"Warming potential 28 for methane and 265 for N₂O.",eq:"CO₂ equivalent of a gas = mass × warming potential<br>Total = Σ of all gases",
rows:[["<b>CO₂</b>","1000 kg × 1","1000 kg"],["<b>Methane</b>","60 kg × 28","1680 kg"],["<b>N₂O</b>","4 kg × 265","1060 kg"],["<b>Total</b>","1000 kg + 1680 kg + 1060 kg","3740 kg"]],
answer:"3.7 tonnes a day. First close the methane leaks.",meaning:"The 60 kg that nobody sees do more than all the CO₂ from the chimney. And that CO₂ comes from food, so the plants took it from the air a short time before.",mistakes:"People judge by the mass."},
{t:"Phosphorus limit for a lake",level:"main",given:"A lake has 0.5 km² of surface and an outflow of 3 million m³ a year. 2190 kg of phosphorus come in each year. Phosphorus sinks into the mud at 10 m a year.",req:"The concentration, and the load for at most 20 mg/m³.",assume:"Steady state, well mixed.",eq:"Steady state: W = Q C + v A C (in = out + into the mud)<br>C = W/(Q + v A)<br>Allowed load W<sub>max</sub> = C<sub>max</sub> (Q + v A)<br>Reduction = 1 − W<sub>max</sub>/W",
rows:[["<b>v A</b>","0.5 km² = 500 000 m²; 10 m a year × 500 000 m²","5 × 10⁶ m³ a year"],["<b>Q + v A</b>","3 × 10⁶ m³ a year + 5 × 10⁶ m³ a year","8 × 10⁶ m³ a year"],["<b>C</b>","2190 kg = 2190 × 10⁶ mg; (2190 × 10⁶ mg)/(8 × 10⁶ m³)","274 mg/m³"],["<b>Allowed load</b>","20 mg/m³ × 8 × 10⁶ m³ = 160 × 10⁶ mg","160 kg a year"],["<b>Reduction</b>","1 − (160 kg)/(2190 kg) = 0.93","93 %"]],
answer:"274 mg/m³. The load must fall by 93 %.",meaning:"A treatment plant without a special step takes out only about a quarter of the phosphorus. So here the drains must be led around the lake.",mistakes:"People forget the part that sinks into the mud."}],
apply:`<div class="apply">
<p><span class="tag mand">Law</span>For the projects listed in the EIA Notification 2006, nobody may begin building without the environmental clearance.</p>
<p><span class="tag rec">Good practice</span>Always include the choice "build nothing" and at least one other place in the comparison. Collect the baseline over a whole year, or at least in one season that isn't the monsoon, as the rules ask.</p>
<p><span class="tag acad">Academic simplification</span>10 % is a rough average. In real food chains it's 5 to 20 %. Our earth without greenhouse gases also ignores that it would then have more ice and reflect more light.</p></div>`,
code:[],
stops:`The lake isn't "ill", and the algae aren't bad. They do in a green lake what they do in a clear one: they use what's there. The only thing that changed is how much is there.`,
practice:[
{level:"basic",q:"Which pyramid can never be upside down?",o:["Energy","Numbers","Biomass","All of them can"],a:0,w:"Each level uses up most of its energy, so there's always less on the next one. One tree with thousands of insects shows that numbers can be upside down."},
{level:"pre",q:"A lake has 0.9 mg/L of nitrogen and 0.3 mg/L of phosphorus. What limits the algae?",o:["Phosphorus","Neither","Oxygen","Nitrogen"],a:3,w:"N/P = 3, less than 7. Nitrogen runs out first. Still, one usually reduces phosphorus, because some algae can take nitrogen from the air."},
{level:"pre",q:"Fish die at a green lake, always just before sunrise. Why?",o:["It's too cold for them","At night the algae make no oxygen, but use it, like the bacteria. Before sunrise the least is left","The algae are poisonous only at night","The water is too salty in the morning"],a:1,w:"During the day there's even too much oxygen. A measurement at noon would show nothing wrong."},
{level:"pre",q:"Mercury in the water of a bay is far below the limit. The doctors still warn people not to eat large tuna. Why?",o:["Tuna drinks much water","Mercury is formed in the kitchen","The poison becomes more concentrated at each step of the food chain, and tuna is near the top","The limit is wrong for salt water"],a:2,w:"Biomagnification. Small fish are safer than large old ones."},
{level:"main",q:"With 1 % less reflection, how does the heat coming in change (1361 W/m², reflection 30 % → 29 %)?",o:["+13.6 W/m²","+0.3 W/m²","No change","+3.4 W/m²"],a:3,w:"(1361 W/m² × 0.01)/4 = 3.4 W/m². The 4 is there because the whole ball has four times the area of the disc that catches the light. That's about as much as all the additional CO₂ since 1750 and shows why melting ice makes the warming stronger."},
{level:"pre",q:"Which of these is adaptation and not mitigation?",o:["A storm drain built for 15 % more rain","Solar panels on the pump house","A forest that stores CO₂","Burning landfill gas"],a:0,w:"It doesn't reduce the warming. It prepares the town for its effects."},
{level:"pre",q:"Why is landfill gas burned even when nobody needs the heat?",o:["Burning removes the CO₂","To keep animals away","Burning turns methane into CO₂, which warms far less","It's cheaper than a pipe"],a:2,w:"1 kg of methane (28) becomes 2.75 kg of CO₂ (2.75). The effect falls to about a tenth."},
{level:"pre",q:"What's the first step of an EIA?",o:["Public hearing","Screening: is an assessment needed?","Monitoring","Mitigation plan"],a:1,w:"First it's decided whether and at which level it's needed. Then comes scoping."},
{level:"pre",q:"What did the Montreal Protocol deal with?",o:["CO₂ from cars","Trade in rare animals","Wetlands","CFCs that destroy the ozone layer"],a:3,w:"1987. The ozone layer is recovering since then. Kyoto and Paris deal with the climate."},
{level:"main",ar:true,q:"Assertion (A): After forest is cut down on a hill, floods get higher and springs dry up earlier. Reason (R): Trees and leaf litter let more rain sink into the ground, and it feeds the springs slowly.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"The same rain now runs off within hours. It's missing later in the ground."}],
remember:["Energy passes through once, about 10 % per step. Matter goes in circles.","The energy pyramid is always upright.","N/P above 7: phosphorus is the limit.","Eutrophication: nutrients, algae, dead algae, no oxygen at the bottom.","Without greenhouse gases −18 °C, with them 15 °C.","Warming potential: CO₂ 1, methane 28 (25 in the class notes), N₂O 265.","Montreal 1987 ozone, Kyoto 1997, Paris 2015 climate.","EIA: screening, scoping, baseline, prediction, mitigation, hearing, decision, monitoring."],
formulas:[["Energy in a food chain","E_n = E₀ × 0.1^n"],["Effect as CO₂","mass × warming potential"],["Mixing of rivers","C = Σ Q C/Σ Q"],["Temperature without greenhouse gases","T = (S(1 − reflected share)/(4σ))^(1/4)"]],
relief:"The new treatment plant runs within its flow; the hill tank is filled at night and water stays in the pipes all day; the trunk sewer is relaid with slope; the drain reaches a working treatment plant before the river; the dump is capped and the wet waste composted; saplings stand in rows on the bare hill. In the evening, without a word, a mother fills a glass at the tap and hands it to her child.",
blessing:"Dhanvantari, who carries the vessel of healing: what is clean keeps the city well.",
sources:["PW class notes: Environment, Air Pollution lecture 3 (greenhouse gases, ozone, laws), Water Pollution (lakes)","General facts on treaties and laws: standard textbooks. Check current targets before the exam","Numbers checked in tools/check_12.py"]
});

NAGAR.q(12,{
t:"What stood between the village and the storm?",short:"Living things, conventions, clean energy",
sub:"Ecotones, niches, population interactions, biomes; kinds of biodiversity, Red List, protected areas, Indian laws; conventions on species, poisons, climate; renewable energy, biofuels, hydrogen, national missions; waste rules",
builds:`<a href="#act12-q11">12.11 Ecology and climate</a>`,leads:`<a href="#act15-q3">15.3 Current issues</a>`,
walk:{place:"The mangrove belt behind the harbour",plain:true,why:["poor planning","climate change"],sees:"Stakes with red ribbons stand in the mud between the mangrove roots. A truck park is planned here. The village behind these trees came through the last cyclone unharmed. The one next to it, without trees, lost forty houses."},
theory:`<p>This part is for looking things up. Figures are as of December 2026 and change: check them before the exam.</p>
<h4>Protected areas and species in India</h4>
<ul class="plain"><li>18 biosphere reserves (13 in the UNESCO network), 58 tiger reserves, 103 Ramsar sites.</li>
<li>Tigers: 3682 (2022). Next estimate: 2027.</li>
<li>Four biodiversity hotspots: Himalaya, Western Ghats, Indo-Burma, Sundaland.</li></ul>
<h4>Conventions by year</h4>
<p>1971 Ramsar, 1972 Stockholm conference and UNEP, 1973 CITES and MARPOL, 1979 Bonn (CMS), 1985 Vienna, 1987 Montreal, 1988 IPCC, 1989 Basel, 1992 Rio: UNFCCC and CBD, 1994 UNCCD, 1997 Kyoto, 1998 Rotterdam, 2000 Cartagena, 2001 Stockholm (POPs), 2010 Nagoya, 2013 Minamata, 2015 Paris and the 17 goals, 2016 Kigali, 2022 Kunming–Montreal.</p>
<h4>Energy and climate targets of India</h4>
<ul class="plain"><li>By 2035: emissions for each rupee of GDP 47 % below 2005; 60 % of the installed capacity without fossil fuels. Net zero by 2070.</li>
<li>July 2026: 300 GW without fossil fuels, 54 % of the capacity, about 29 % of the electricity produced.</li></ul>
<p class="trap"><b>Exam traps.</b> The Stockholm conference (1972) and the Stockholm convention (2001, POPs) are two things. IUCN isn't part of the UN. IPCC was founded in 1988, not in Rio. HFCs don't harm ozone, they warm the earth. Capacity isn't energy.</p>
<p class="trap"><b>Where people slip in the exam.</b> The protocol of Montreal is about ozone, that of Kyoto about climate, that of Cartagena about genes. Capacity isn't energy: 54 % of the power stations gave only 29 % of the electricity. And a national park is stricter than a sanctuary.</p>`,
solved:[
{t:"Share of clean power",level:"main",given:"Installed in July 2026: 552 GW, of it without fossil fuels: solar 164.6, wind 58.1, hydro 57.2, bio 11.8, nuclear 8.8 GW.",req:"Share of the capacity.",assume:"Capacity, not energy produced.",eq:"share = sum of the clean kinds/all",rows:[["<b>Sum</b>","164.6 GW + 58.1 GW + 57.2 GW + 11.8 GW + 8.8 GW","300.5 GW"],["<b>Share</b>","(300.5 GW)/(552 GW) = 0.54","54 %"]],answer:"54 % of the capacity.",meaning:"Of the energy produced it's only about 29 %, because sun and wind don't run all day.",mistakes:"People take capacity for energy."}],
apply:`<div class="apply">
<p><span class="tag rec">Good practice</span>Before you fill a wetland, check the Wetland Rules 2017 and the coastal zone rules, map what lives there, and look for another place.</p>
<p><span class="tag acad">Academic simplification</span>How much a mangrove belt weakens a storm wave depends on its width, its density and the height of the wave.</p></div>`,
code:[],
stops:`A mangrove doesn't "protect" on purpose. Its roots and trunks take energy out of the waves and hold the mud.`,
practice:[
{level:"basic",q:"The border strip between two ecosystems is called",o:["a niche","an ecotone","a biome","a habitat"],a:1,w:"Mangroves, estuaries, marshes."},
{level:"pre",q:"Which convention is about wetlands?",o:["Bonn","Basel","Ramsar","Nagoya"],a:2,w:"Ramsar in Iran, 1971."},
{level:"pre",q:"Green hydrogen is made from",o:["natural gas","coal","water, with renewable power","ammonia"],a:2,w:"Electrolysis with power from sun or wind."},
{level:"pre",q:"Which is critically endangered?",o:["Snow leopard","Gharial","Elephant","One-horned rhino"],a:1,w:"Snow leopard and rhino: vulnerable. Elephant: endangered."},
{level:"main",ar:true,q:"Assertion (A): More than half of India's installed capacity is non-fossil. Reason (R): More than half of India's electricity comes from non-fossil sources.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:2,w:"54 % of the capacity, but only about 29 % of the energy."}],
remember:["Ecotone: border strip, rich in life. Niche: profession, habitat: address.","Pyramid of energy: always upright.","CR: gharial, bustard. EN: tiger, elephant. VU: snow leopard, rhino.","Ramsar 1971, CITES 1973, Basel 1989, Rio 1992, Kyoto 1997, Paris 2015.","India 2035: −47 % intensity, 60 % non-fossil capacity. 2070: net zero."],
formulas:[["Net primary production","all that plants make − what they breathe away"]],
relief:"The stakes with the red ribbons are gone from the mangrove belt. The trucks stand on a dry field two kilometres inland, and children count herons from the harbour wall.",
blessing:"Varuṇa, keeper of the waters: may the shore stay whole.",
sources:["PW; Energy and Environment (class notes, practice sheet)","Checked in December 2026: PIB, MNRE, NTCA, pmindia.gov.in, UNFCCC, UNESCO reports"]
});
