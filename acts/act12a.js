/* Act 12 · Clean water, clean city · chapters 12.1–12.4
   Numbers: _build/curriculum/qa/act12_checks.py; QA: _build/curriculum/qa/act12.md */
NAGAR.add(12,{
prologue:`<p>Before the floods emptied Tripura, sickness did its share. After a monsoon, cholera came from a well dug beside a soak pit; the treatment plant had long since stopped treating; the drains ran black into the river; the dump at the edge of town smouldered; the brick kilns filled the evening air.</p>
<p>Bhagavān Viśvakarmā leads Deivyanshuu from the river intake through the plant to the taps, and from the drains back to the river. "A city is healthy when its water is clean going in and clean coming out," He says. "Engineering saved more lives than medicine ever did, with sand filters, chlorine and sewers."</p>
<p class="small" style="margin-top:24px">ESE Paper II "Environmental Engineering": water supply, quality and treatment, distribution, sewerage, sewage characteristics and treatment, industrial effluents, solid waste, air and noise, ecology and climate. The CPHEEO manuals, IS 10500 and the pollution-control rules are not on disk as text; design values are labelled as typical or as given in the PW notes.</p>`
});

NAGAR.q(12,{
t:"Why did the colony queue for tanker water?",short:"Water demand and sources",
sub:"Design period · forecasting the population · water per person · losses · hottest day and busiest hour · fire · sources, wells and springs · intakes · pumping main and economical diameter · pumps",
builds:`<a href="#act11-q5">11.5 Groundwater</a>`,leads:`<a href="#act12-q3">12.3 Treatment</a> · <a href="#act12-q4">12.4 Distribution</a>`,
walk:{place:"The colony's water point",sk:"hilltaps",why:["poor planning"],sees:"In the colony, a line of pots waits by a dry standpost while a tanker idles. The scheme was designed for the town's population of thirty years ago; the town doubled and the supply did not."},
talk:[
["n","A queue of pots by a dry tap. A tanker's engine runs."],
["d","The scheme was built well. Why isn't there enough?"],
["v","It was built for the town it knew. A water scheme lives thirty years; it must be sized for the people who will live here at the end of that time, and for the hottest day and the busiest hour, not the average."],
["d","So the first calculation in water supply is a guess about the future."],
["v","An informed guess, from the census. Let's make it."]],
feeling:`<p>Water works are designed for a period (typically 30 years for mains and reservoirs, 15 years for pumps and treatment units that can be added in stages). The demand is the forecast population times the per capita supply, plus fire, institutional and industrial needs and losses, and it varies by season, day and hour.</p>`,
voice:{who:"The dry standpost speaks",text:`<p>I was enough for the town that built me. The town grew around me and I stayed the same. Plan my successor for the grandchildren.</p>`},
theory:`<p>This part is for looking things up. The lesson above shows where each formula comes from.</p>
<h4>Population after n decades</h4>
<ul class="plain"><li>Arithmetic: P<sub>n</sub> = P<sub>0</sub> + n x. P<sub>0</sub> is the last count and x the average increase in a decade.</li>
<li>Geometric: P<sub>n</sub> = P<sub>0</sub>(1 + r/100)<sup>n</sup>, r = geometric mean of the percentages.</li>
<li>Incremental increase: P<sub>n</sub> = P<sub>0</sub> + n x + n(n + 1)/2 · y. y is the average change of the increase, with its sign.</li>
<li>Decreasing growth rate: P<sub>n</sub> = P<sub>0</sub>(1 + (r<sub>0</sub> − d)/100)(1 + (r<sub>0</sub> − 2d)/100)…, r<sub>0</sub> = last percentage, d = average decrease of the percentage.</li>
<li>Logistic: P = P<sub>s</sub>/(1 + m e<sup>nt</sup>), m = (P<sub>s</sub> − P<sub>0</sub>)/P<sub>0</sub>, n = (1/t<sub>1</sub>) ln[P<sub>0</sub>(P<sub>s</sub> − P<sub>1</sub>)/(P<sub>1</sub>(P<sub>s</sub> − P<sub>0</sub>))]. Here t counts from the first of the three counts, and P<sub>0</sub> is that first count.</li>
<li>Also used: comparison with an older town of the same kind, extending the curve by eye, and the master plan of the town.</li></ul>
<h4>Peaks</h4>
<ul class="plain"><li>Hottest day 1.8 × average. Busiest hour 1.5 × hottest day = 2.7 × average.</li>
<li>Goodrich: p = 180 t<sup>−0.1</sup> percent of the yearly average, t in days, at least 1.</li>
<li>Coincident draft = hottest day + fire. Main pipes: the larger of coincident draft and busiest hour.</li></ul>
<h4>Design flow and design period in the PW notes</h4>
<div class="tbl"><table><thead><tr><th>Part</th><th>Flow</th><th>Years</th></tr></thead><tbody>
<tr><td>Dam or storage reservoir</td><td>hottest day</td><td>50</td></tr><tr><td>Intake, raw water main, treatment tanks</td><td>hottest day</td><td>30</td></tr><tr><td>Pumps, rapid sand filters</td><td>2 × average</td><td>15</td></tr><tr><td>Service reservoir</td><td>busiest hour</td><td>15</td></tr><tr><td>Distribution pipes</td><td>coincident draft or busiest hour</td><td>30</td></tr></tbody></table></div>
<h4>Pumping</h4>
<div class="eq">h<sub>f</sub> = fLV²/(2gD) = fLQ²/(12.1D⁵)</div>
<p>f is the friction factor of Darcy. If a question gives the "coefficient of friction" f′, then f = 4f′.</p>
<div class="eq">P = γ<sub>w</sub>QH/η in kW; divide by 0.735 for metric horsepower</div>
<div class="eq">D = 0.97√Q to 1.22√Q (Lea)</div>`,
sim:{name:"popfore",title:"three counts, four forecasts",cap:"Move the three census counts and watch how the forecasts spread. Try a town whose growth is speeding up: 30, 36 and 46 thousand."},
solved:[
{t:"A town whose growth is slowing down",level:"main",given:"Census: 55 500 (1980), 63 700 (1990), 71 300 (2000), 79 500 (2010).",req:"Population in 2020 and in 2040 by the decreasing growth rate method. (After ESE 1999)",assume:"The percentage goes on falling by the average of its past decreases.",eq:"P<sub>n</sub> = P<sub>0</sub>(1 + (r<sub>0</sub> − d)/100)(1 + (r<sub>0</sub> − 2d)/100)…",
rows:[["Percentages","8200/55 500; 7600/63 700; 8200/71 300","14.77, 11.93, 11.50 %"],["Decreases","14.77 − 11.93; 11.93 − 11.50","2.84, 0.43"],["d","(2.84 + 0.43)/2","1.635"],["Next percentages","11.50 − 1.635; − 3.27; − 4.905","9.865, 8.23, 6.595 %"],["2020","79 500 × 1.09865","87 340"],["2040","87 340 × 1.0823 × 1.06595","100 760"]],
answer:"About 87 300 in 2020 and 100 800 in 2040.",meaning:"With the geometric method, 2040 would be about 114 000. The falling percentage matters more, the further ahead you look.",mistakes:"Subtracting d from the average percentage. You have to start from the last one, 11.50 %."},
{t:"A town that will be full one day",level:"main",given:"Three counts, 20 years apart: 30 000, 170 000 and 300 000.",req:"Saturation population, and the population 20 years after the last count.",assume:"The logistic curve fits.",eq:"P = P<sub>s</sub>/(1 + m e<sup>nt</sup>)",
rows:[["P<sub>s</sub>, in thousands","(2 × 30 × 170 × 300 − 170² × 330)/(30 × 300 − 170²)","325.5"],["m","(325.5 − 30)/30","9.85"],["n","(1/20) ln[30 × (325.5 − 170)/(170 × (325.5 − 30))]","−0.1188 per year"],["t","20 + 20 + 20, counted from the first count","60 years"],["P","325.5/(1 + 9.85 × e<sup>−7.13</sup>)","322.9"]],
answer:"The town can hold 325 500 people. In 20 years there will be about 322 900.",meaning:"The town has almost reached its limit. The arithmetic method would have added another 135 000 people.",mistakes:"Counting t from the last count. The formula starts at the first one."},
{t:"For how many years is the plant large enough?",level:"main",given:"A town of 28 000 people uses 4200 m³ a day. The treatment plant can treat 6000 m³ a day. In 20 years there will be 44 000 people. (After GATE 2004)",req:"After how many years does the plant reach its capacity?",assume:"Growth by the same number each year. The use per person stays the same.",eq:"P<sub>n</sub> = P<sub>0</sub> + n x",
rows:[["Per person","4200 × 1000/28 000","150 litres a day"],["People the plant can serve","6 000 000/150","40 000"],["Increase","(44 000 − 28 000)/20","800 a year"],["Time","(40 000 − 28 000)/800","15 years"]],
answer:"15 years.",meaning:"The new plant must be planned some years before that, because building it takes time.",mistakes:"Comparing 6000 with 4200 without calculating the use per person first."},
{t:"Power of a pumping station",level:"main",given:"50 000 people, 120 litres per person and day. The hottest day is 1.5 times the average. The river is 3 km away and 20 m lower. The pumps run 8 hours a day. Speed in the pipe 2 m/s, f = 0.03, efficiency 80 %.",req:"Diameter of the pipe and power of the pumps.",assume:"Small losses at bends and valves are left out.",eq:"P = γ<sub>w</sub>Q(H<sub>lift</sub> + h<sub>f</sub>)/η",
rows:[["Hottest day","50 000 × 0.120 × 1.5","9000 m³"],["Q in 8 hours","9000/(8 × 3600)","0.3125 m³/s"],["Area and diameter","0.3125/2 = 0.156 m²","D = 0.446 m"],["Friction","0.03 × 3000 × 2²/(2 × 9.81 × 0.446)","41.1 m"],["Total head","20 + 41.1","61.1 m"],["Power","9.81 × 0.3125 × 61.1/0.80","234 kW = 319 hp"]],
answer:"D = 446 mm (450 mm in practice) and about 234 kW.",meaning:"The friction is twice as large as the lift, because the speed of 2 m/s is too high. With 600 mm the friction would be only about 9 m, and the pumps would need half the power.",mistakes:"Using 24 hours instead of 8, which makes the flow three times too small."}],
apply:`<div class="apply">
<p><span class="tag mand">Code</span>National Building Code of India 2016 (SP 7), Part 9, Section 1, cl. 4.1 and Table 1: water per person in homes and other buildings. IS 9668:1990: water for fire fighting.</p>
<p><span class="tag rec">Good practice</span>Measure the water at the works and at the houses. The difference shows how much is lost. In an old network it can be a third or more, and repairing leaks is then cheaper than a new intake.</p>
<p><span class="tag acad">Academic simplification</span>The factors 1.8 and 1.5 are averages from many towns. If the town has its own measurements, use those.</p></div>`,
code:[],
stops:`A tap doesn't run dry because somebody made a mistake in a sum. The size of a scheme is fixed when it's built, but the town goes on growing. So the plan has to be checked after every census.`,
practice:[
{level:"basic",q:"A town was founded ten years ago around a new car factory. There's a lot of free land. Which method should you use for the next 20 years?",o:["Arithmetic, because it's the simplest","Geometric, because each year adds about the same percentage","Decreasing growth rate, because every town slows down","Logistic, with the present population as P<sub>s</sub>"],a:1,w:"The town is at the beginning of the S-curve, where growth is a percentage of the people already there. It will slow down one day, but not while land and work are plentiful."},
{level:"pre",q:"Four counts are 10 years apart. You use the geometric method with the geometric mean of the three percentages. Which counts change your result?",o:["All four","Only the last one","Only the first and the last","Only the two in the middle"],a:2,w:"The three growth factors are P₂/P₁, P₃/P₂ and P₄/P₃. When you multiply them, P₂ and P₃ cancel and P₄/P₁ is left. So the middle counts have no influence."},
{level:"pre",q:"A town uses 20 ML a day, and 20 % of the water sent in is lost. How much must be sent in?",o:["24 ML","25 ML","16 ML","22 ML"],a:1,w:"80 % of the supply must be 20 ML, so the supply is 20/0.80 = 25 ML. If you add 20 % of 20, you get 24, and only 19.2 ML would arrive."},
{level:"pre",q:"Average use is 10 ML a day. A service reservoir stands at the edge of the town. For which flows do you design the main from the works to the reservoir, and the main from the reservoir into the town?",o:["Both for 27 ML/day","18 and 27 ML/day","27 and 18 ML/day","10 and 18 ML/day"],a:1,w:"The reservoir evens out the hours of the day. The pipe before it needs only the hottest day, 1.8 × 10. The pipe after it has to carry the busiest hour, 2.7 × 10."},
{level:"main",q:"Average use 16 ML/day, fire demand 35 ML/day as a rate. Which flow decides the main pipes of the network?",o:["28.8 ML/day","43.2 ML/day","63.8 ML/day","78.2 ML/day"],a:2,w:"Coincident draft = 1.8 × 16 + 35 = 63.8. The busiest hour is 2.7 × 16 = 43.2. Take the larger one. 78.2 would put the fire into the busiest hour, and that isn't assumed."},
{level:"pre",q:"Find the fire demand by Kuichling for 100 000 people, and the volume used in 3 hours.",o:["3182 L/min and 573 m³","31 820 L/min and 5728 m³","318 200 L/min and 57 280 m³","31 820 L/min and 1909 m³"],a:1,w:"P is in thousands, so P = 100. Q = 3182 × √100 = 31 820 L/min. In 180 minutes that's 5728 m³."},
{level:"main",q:"A pumping main carries 0.4 m³/s. Someone suggests a pipe half as wide to save money. How does the friction head change, if f stays the same?",o:["It doubles","It becomes 4 times as large","It becomes 16 times as large","It becomes 32 times as large"],a:3,w:"With half the diameter, the area is a quarter and the speed is 4 times as large. V² is 16 times as large, and D in the denominator gives another factor of 2. Together 32, as in fLQ²/(12.1D⁵)."},
{level:"pre",q:"The pumps of a town now run 12 hours a day. The daily amount must stay the same, but electricity is cheap only for 8 hours. By what factor does the flow in the main grow, and by what factor the friction head?",o:["1.5 and 1.5","1.5 and 2.25","0.67 and 0.44","2.25 and 5.1"],a:1,w:"The same water in 8 instead of 12 hours: 12/8 = 1.5. The friction head grows with the square of the flow: 1.5² = 2.25."},
{level:"basic",q:"Where do you place a river intake if the river has a bend at the only possible site?",o:["At the inner bank, because the water is calm there","At the outer bank, because the water is deep there and drops little sand","In the middle of the river on the bed","It makes no difference"],a:1,w:"At the inner bank the water is slow and sand settles, so the intake would be buried. At the outer bank the fast water keeps the channel deep. The bank has to be protected against erosion."},
{level:"main",ar:true,q:"Assertion (A): Pumps are designed for a shorter period than the pipes in the streets. Reason (R): Pumps wear out sooner, and another pump can be added easily.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"Pumps are usually planned for 15 years and pipes for 30. The reason is exactly the one given: a pump is quickly replaced or added, but for a larger pipe the street has to be opened."}],
remember:["Arithmetic P0 + nx, geometric P0(1 + r)^n, incremental P0 + nx + n(n + 1)y/2.","Geometric for young towns, arithmetic for old ones. The geometric result is the highest.","Hottest day = 1.8 × average, busiest hour = 2.7 × average.","Works and raw water main: hottest day. Distribution pipes: busiest hour, or hottest day plus fire.","Kuichling: 3182√P litres per minute, P in thousands.","Economical diameter: 0.97√Q to 1.22√Q.","River intake: upstream of the town, deep water, outer bank of a bend."],
formulas:[["Arithmetic increase","P_n = P₀ + n x"],["Geometric increase","P_n = P₀(1 + r/100)^n"],["Incremental increase","P_n = P₀ + n x + n(n + 1)/2 · y"],["Saturation population","P_s = [2P₀P₁P₂ − P₁²(P₀ + P₂)]/(P₀P₂ − P₁²)"],["Kuichling, fire demand","Q = 3182√P (L/min, P in thousands)"],["Goodrich","p = 180 t^−0.1 (% of average, t in days)"],["Economical diameter (Lea)","D = 0.97√Q to 1.22√Q"],["Pump power","P = γ_w Q H/η"]],
sources:["PW class notes: Environment, Water Demand lectures 1 to 3, Source of Water, practice sheets","National Building Code of India 2016, Part 9 Section 1, cl. 4.1 and Table 1","IS 9668:1990, water for fire fighting (law.resource.org)","Numbers checked in tools/check_12.py"]
});

NAGAR.q(12,{
t:"Where did the cholera come from?",short:"Water quality and standards",
sub:"Physical, chemical and biological characteristics · tests: turbidity, colour, pH, alkalinity, hardness, chlorides, nitrates, fluoride, iron, dissolved oxygen · coliforms and MPN · health effects · drinking water standards",
builds:`<a href="#act12-q1">12.1 Sources</a>`,leads:`<a href="#act12-q3">12.3 Treatment</a>`,
walk:{place:"The well behind the market",sk:"septic",why:["poor planning","poor engineering"],sees:"Behind the market, a shared well sits four metres from a household soak pit. After the first heavy rain the water turned faintly cloudy; within a week the cholera began."},
talk:[
["n","A well with a low parapet, and beside it a cracked concrete lid over a soak pit."],
["d","The water looked almost clear."],
["v","Clear is not clean. The danger is invisible: bacteria from the soak pit, carried through the soil with the rainwater. We test for an indicator, coliform bacteria, because if they are present, sewage is present, and pathogens may be."],
["d","Then every well needs a test, not a glance."],
["v","And a distance from every pit. Let's look at what we measure in water and why."]],
feeling:`<p>Water quality is judged by physical tests (turbidity, colour, taste, odour, temperature), chemical tests (pH, alkalinity, hardness, chlorides, nitrates, fluoride, iron and manganese, dissolved oxygen, toxic metals) and biological tests (coliforms as indicators of faecal contamination). Each has a health or aesthetic reason, and standards set acceptable and permissible limits.</p>`,
voice:{who:"The market well speaks",text:`<p>I looked as clear as ever. But the rain carried the pit's water through the soil into me, and I gave it to everyone who drank. Seal my sides, move the pit, test me every month.</p>`},
theory:`<h4>Physical and chemical</h4>
<ul class="plain"><li>Turbidity (NTU, nephelometer); colour (Hazen units); pH; total solids (dissolved, suspended).</li>
<li>Alkalinity (OH⁻, CO₃²⁻, HCO₃⁻; phenolphthalein P and total T: if P = 0 all bicarbonate; P = T all hydroxide, etc.).</li>
<li>Hardness (Ca²⁺, Mg²⁺) as CaCO₃: mg/L × 50/equivalent weight (Ca 20, Mg 12.15). Carbonate hardness = lesser of total hardness and alkalinity; the rest is non-carbonate (permanent).</li>
<li>Chlorides, nitrates (methaemoglobinaemia, 'blue baby'), fluoride (dental and skeletal fluorosis above about 1.5 mg/L; caries if too low), iron and manganese (taste, staining), arsenic, lead.</li>
<li>Dissolved oxygen (saturation about 9 mg/L at 20 °C).</li></ul>
<h4>Biological</h4>
<p>Coliforms as indicators; tests: multiple tube fermentation (presumptive, confirmed, completed) giving MPN per 100 mL; membrane filtration. Drinking water: no E. coli in any 100 mL sample.</p>
<h4>Standards</h4>
<p>IS 10500 (drinking water) gives acceptable and permissible limits; its text is not on disk, so no limits are quoted here beyond the widely taught fluoride range. Water-borne diseases: cholera, typhoid, dysentery, hepatitis A; water-washed and water-based diseases.</p>
<p class="trap"><b>Exam traps.</b> Coliforms are indicators, not necessarily pathogens. Carbonate hardness cannot exceed alkalinity. Turbidity in NTU, colour in Hazen (platinum–cobalt) units.</p>`,
solved:[
{t:"Hardness of the market well",level:"main",given:"Ca²⁺ 40 mg/L, Mg²⁺ 24 mg/L; total alkalinity 150 mg/L as CaCO₃.",req:"Total, carbonate and non-carbonate hardness.",assume:"Equivalent weights Ca 20, Mg 12.15, CaCO₃ 50.",eq:"Hardness = Σ mg/L × 50/eq. wt",rows:[["Ca","40 × 50/20","100 mg/L"],["Mg","24 × 50/12.15","98.8 mg/L"],["Total","","198.8 mg/L (hard)"],["Carbonate","min(198.8, 150)","150 mg/L"],["Non-carbonate","198.8 − 150","48.8 mg/L"]],answer:"Total hardness 199 mg/L; 150 carbonate, 49 non-carbonate.",meaning:"Hardness is a nuisance; coliforms are a killer. The well needed both tests, and only the second mattered for the cholera.",mistakes:"Adding mg/L of Ca and Mg directly."}],
apply:`<div class="apply">
<p><span class="tag rec">Good practice</span>Keep wells at a safe distance from soak pits and latrines (the CPHEEO manual sets minimum separations by soil and depth); seal well linings and parapets; regular bacteriological testing; chlorinate after floods.</p>
<p><span class="tag acad">Academic simplification</span>Indicator organisms do not detect viruses and protozoa reliably.</p></div>`,
code:[],
stops:`The well did not "give" the disease knowingly; pathogens travel with seepage through soil when the separation and filtering distance are too small.`,
practice:[
{level:"basic",q:"Coliforms in drinking water indicate:",o:["Hardness","Faecal contamination","Iron","High pH"],a:1,w:"Indicator organisms."},
{level:"basic",q:"Hardness is expressed as:",o:["mg/L CaCl₂","mg/L CaCO₃","NTU","Hazen"],a:1,w:"Equivalents × 50."},
{level:"pre",q:"Excess nitrate in drinking water causes:",o:["Fluorosis","Methaemoglobinaemia","Goitre","Cholera"],a:1,w:"Blue-baby syndrome."},
{level:"pre",q:"If phenolphthalein alkalinity is zero, the alkalinity is due to:",o:["Hydroxide","Carbonate","Bicarbonate","Hydroxide + carbonate"],a:2,w:"P = 0."},
{level:"pre",q:"MPN is determined by:",o:["Jar test","Multiple tube fermentation","Nephelometer","Titration with EDTA"],a:1,w:"Statistical estimate."},
{level:"main",ar:true,q:"Assertion (A): Carbonate hardness can never exceed total alkalinity. Reason (R): Carbonate hardness is the part of hardness associated with carbonate and bicarbonate alkalinity.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"Definition."}],
remember:["Hardness as CaCO3 = mg/L × 50/eq. wt (Ca 20, Mg 12.15).","CH = min(TH, alkalinity).","Turbidity NTU; colour Hazen.","Coliforms (MPN/100 mL) as indicators; no E. coli.","Nitrate: blue baby; fluoride: fluorosis."],
formulas:[["Hardness","mg/L × 50/equivalent weight"],["Carbonate hardness","min(TH, alkalinity)"]],
sources:["PW · Environment · Quality of Water (class notes, DPP)","Numbers in qa/act12_checks.py"]
});

NAGAR.q(12,{
t:"Why did the treatment plant stop treating?",short:"Water treatment",
sub:"Treatment train · screening · plain sedimentation: settling, overflow rate, detention · coagulation and flocculation · filtration: slow and rapid sand · disinfection: chlorination · softening · fluoride and iron removal · aeration · desalination",
builds:`<a href="#act10-q7">10.7 Stokes' law</a> · <a href="#act12-q2">12.2 Quality</a>`,leads:`<a href="#act12-q4">12.4 Distribution</a>`,
walk:{place:"The old water treatment plant",sk:"wtp",why:["poor engineering","corruption"],sees:"At the old treatment plant, the clarifier overflows with brown water; the filters are caked with mud because backwashing stopped years ago; the chlorine room is empty. The plant was overloaded beyond its design flow and its chemicals budget vanished."},
talk:[
["n","The treatment plant. Water pours over the clarifier's weir as brown as it came in."],
["d","The water goes through every tank, and comes out unchanged."],
["v","Each unit removes something only if it is given time and area. The settling tank's overflow rate was doubled when they pushed twice the flow through it; small particles had no time to fall. The filters were never washed, so they choked. And without chlorine, whatever passed was alive."],
["d","Then a plant is a chain, and every link must hold."],
["v","Let's size each link for 23 megalitres a day."]],
feeling:`<p>Treatment removes what is in the water in order of size: screens for floating debris, sedimentation for heavy particles, coagulation and flocculation to clump fine and colloidal particles, filtration for what remains, and disinfection to kill pathogens. A settling tank's performance depends on its surface overflow rate (flow per unit plan area), not its depth: particles settling faster than the overflow rate are removed.</p>`,
voice:{who:"The clarifier speaks",text:`<p>I was made to let silt fall in still water. They poured twice my flow into me, and the water rushed across before the silt could sink. Give me back my area, or my partner tank.</p>`},
theory:`<h4>Sedimentation</h4>
<ul class="plain"><li>Stokes: V<sub>s</sub> = g(G − 1)d²/18ν (10.7). Ideal tank: particles with V<sub>s</sub> ≥ SOR = Q/A are fully removed; smaller ones in the ratio V<sub>s</sub>/SOR.</li>
<li>Typical plain sedimentation: SOR 12–20 m³/m²/day; with coagulation 20–40; detention 2–4 h; depth 3–4.5 m.</li></ul>
<h4>Coagulation and flocculation</h4>
<p>Alum (and lime, ferric salts, polyelectrolytes); dose by jar test. Rapid mix, then flocculation with velocity gradient G = √(P/μV) (about 20–75 s⁻¹) and Gt about 10⁴–10⁵.</p>
<h4>Filtration</h4>
<p>Slow sand filters (about 0.1–0.2 m/h; biological 'schmutzdecke'; scraped). Rapid sand filters (about 5 m/h; mechanical action; backwashed when head loss reaches the limit). Pressure filters; dual-media filters. Negative head and air binding when head loss exceeds the water depth over the bed.</p>
<h4>Disinfection and others</h4>
<p>Chlorination: dose = demand + residual; breakpoint chlorination (residual free chlorine after combined residuals are destroyed); contact time; bleaching powder (about 30 % available chlorine). Others: chloramine, ozone, UV. Softening: lime–soda, ion exchange (zeolite). Fluoride removal (Nalgonda technique), iron and manganese removal (aeration, oxidation and filtration), desalination (RO).</p>
<p class="trap"><b>Exam traps.</b> Removal depends on SOR, not on depth (ideal tank). Slow sand filters remove bacteria better than rapid filters without disinfection. Breakpoint: residual falls before rising as free chlorine.</p>`,
deriv:[{t:"Removal in an ideal settling tank",open:true,steps:["A particle entering at the top must fall the depth H in the detention time t = V/Q = AH/Q.","It is removed if V<sub>s</sub> ≥ H/t = Q/A = SOR.","A slower particle entering at height h is removed if h ≤ V<sub>s</sub>t; with uniform entry, the fraction is V<sub>s</sub>/SOR."],res:"Removal = Vs/SOR (Vs < SOR)"}],
sim:{name:"settle",title:"slow the water down",cap:"Ideal settling tank: change the flow and the tank's plan area. Particles fall at their Stokes velocity; those slower than the overflow rate are only partly removed."},
solved:[
{t:"Sizing the new plant's units",level:"main",given:"Design flow (maximum day) 23.1 ML/day; SOR 30 m³/m²/day with coagulation; tank depth 3 m; rapid sand filters at 5 m/h; chlorine dose 2.5 mg/L.",req:"Settling area and detention; removal of 0.02 mm and 0.01 mm silt (G 2.65, 20 °C) without coagulation; filter area; chlorine and bleaching powder.",assume:"Ideal settling; ν = 10⁻⁶ m²/s.",eq:"A = Q/SOR; V<sub>s</sub> = g(G − 1)d²/18ν",rows:[["Area","23 085/30","770 m²"],["Detention","770 × 3/(23 085/24)","2.4 h"],["V<sub>s</sub> 0.02 mm","9.81 × 1.65 × (2 × 10⁻⁵)²/(18 × 10⁻⁶)","31.1 m/day ≥ 30: removed"],["V<sub>s</sub> 0.01 mm","","7.8 m/day: removal 7.8/30 = 26 %"],["Filter area","23 085/24/5","192 m² (e.g. 4 beds of 48 m²)"],["Chlorine","2.5 × 23.085","58 kg/day"],["Bleaching powder (30 %)","58/0.3","192 kg/day"]],answer:"770 m² of clarifier, 192 m² of filters, 58 kg of chlorine a day.",meaning:"Fine silt needs coagulation; the overloaded old plant halved its area per unit flow and lost even the coarse fraction.",mistakes:"Designing for average instead of maximum-day flow."},
{t:"Flocculator power",level:"pre",given:"Flocculator volume 1000 m³; target G = 40 s⁻¹; μ = 10⁻³ Pa·s; detention 30 min.",req:"Power and Gt.",assume:"G = √(P/μV).",eq:"P = G²μV",rows:[["P","40² × 10⁻³ × 1000","1600 W"],["Gt","40 × 1800","72 000"]],answer:"1.6 kW; Gt = 7.2 × 10⁴.",meaning:"Gentle, long stirring grows floc; vigorous stirring breaks it.",mistakes:"Using kinematic viscosity."}],
apply:`<div class="apply">
<p><span class="tag rec">Good practice</span>Operate within design flow; backwash filters on schedule; keep chemicals stocked and dosing measured; maintain chlorine residual at the farthest tap (CPHEEO manual, named).</p>
<p><span class="tag acad">Academic simplification</span>Ideal-tank theory ignores turbulence, short-circuiting and flocculent settling; real tanks use a safety factor on SOR.</p></div>`,
code:[],
stops:`The clarifier did not "let the silt pass" by haste; at double flow the overflow rate doubled, and every particle slower than the new rate was carried over.`,
practice:[
{level:"basic",q:"The efficiency of an ideal settling tank depends on:",o:["Depth","Surface overflow rate","Length only","Temperature only"],a:1,w:"Q/A."},
{level:"basic",q:"The most common coagulant:",o:["Lime","Alum","Chlorine","Soda ash"],a:1,w:"Aluminium sulphate."},
{level:"pre",q:"Typical filtration rate of a rapid sand filter:",o:["0.1–0.2 m/h","About 5 m/h","50 m/h","1 m/day"],a:1,w:"About 30–40 times a slow filter."},
{level:"pre",q:"Velocity gradient G =",o:["√(P/μV)","P/μV","√(μV/P)","PV/μ"],a:0,w:"Camp–Stein."},
{level:"pre",q:"Breakpoint chlorination produces:",o:["Only combined chlorine","Free available chlorine residual","No residual","Chloramines only"],a:1,w:"Beyond the breakpoint."},
{level:"main",ar:true,q:"Assertion (A): Doubling the flow through a settling tank reduces the removal of fine particles. Reason (R): It doubles the surface overflow rate.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"Removal = V<sub>s</sub>/SOR."}],
remember:["Vs = g(G − 1)d²/18ν; SOR = Q/A; removal Vs/SOR.","Detention 2–4 h; SOR 12–40 m/d.","G = √(P/μV); Gt 10⁴–10⁵.","SSF 0.1–0.2 m/h; RSF ≈ 5 m/h.","Chlorine dose = demand + residual; bleaching powder ~30 %."],
formulas:[["Stokes","Vs = g(G − 1)d²/(18ν)"],["Overflow rate","SOR = Q/A"],["Velocity gradient","G = √(P/μV)"],["Chlorine","dose = demand + residual"]],
sources:["PW · Environment · Water Treatment (class notes, DPP)","Numbers in qa/act12_checks.py"]
});

NAGAR.q(12,{
t:"Why does water come for only an hour a day?",short:"Distribution networks",
sub:"Gravity, pumped and combined systems · layouts: dead-end, grid-iron, ring, radial · balancing storage by mass curve · pipes, valves, hydrants, meters · network analysis · pressures · leakage",
builds:`<a href="#act10-q6">10.6 Hardy Cross</a> · <a href="#act10-q4">10.4 HGL</a>`,leads:`<a href="#act12-q5">12.5 Sewerage</a>`,
walk:{place:"The old town's lanes",sk:"pipeburst",why:["poor engineering","poor planning"],sees:"In the old town, water comes for one hour each morning through a web of dead-end pipes. At the dead ends it arrives last and least; between supply hours the empty pipes suck in dirty water through their leaks."},
talk:[
["n","A lane at dawn. Buckets wait under a tap that will run for an hour."],
["d","Why only an hour?"],
["v","Leaks lose half the water, and there is no balancing reservoir to store the night's pumping for the morning peak. So the town rations by time. And intermittent supply is dangerous: when the mains are empty, dirty water enters through the same leaks."],
["d","So continuous, pressurised supply is a health measure, not a luxury."],
["v","Exactly. Let's size the balancing storage."]],
feeling:`<p>Distribution brings treated water to every tap at adequate pressure. Gravity systems are simplest; pumped systems need storage to balance uniform pumping against peaky demand. Grid-iron and ring layouts let water reach each point from more than one direction, unlike dead-end systems where water stagnates. Continuous pressurised supply keeps contaminants out.</p>`,
voice:{who:"The dead-end pipe speaks",text:`<p>I am the last stop on a long branch. Water reaches me late and slow and waits in me stale. When the supply stops, I drink from the soil through my cracks. Join me into a loop.</p>`},
theory:`<h4>Systems and layouts</h4>
<p>Gravity, pumped without storage, pumped with storage (most common). Layouts: dead-end (tree: simple, stagnation, poor for fires), grid-iron (loops, multiple paths), ring (around districts), radial (zones fed from central reservoirs).</p>
<h4>Storage</h4>
<p>Balancing (service) reservoir capacity from the mass curve: the sum of the maximum surplus and maximum deficit of cumulative pumping against cumulative demand, plus fire and breakdown reserves. Elevated tanks provide pressure.</p>
<h4>Pipes and analysis</h4>
<p>Materials: DI, CI, steel, PVC, HDPE, RCC, PSC. Appurtenances: sluice valves, air valves, scour valves, non-return and pressure-reducing valves, hydrants, meters. Network analysis by Hardy Cross (10.6) or software; Hazen–Williams V = 0.849CR<sup>0.63</sup>S<sup>0.54</sup>. Residual pressure at the farthest point (CPHEEO typical values depend on building height; 7 m for single-storey, 12 m for two, 17 m for three storeys).</p>
<p class="trap"><b>Exam traps.</b> Balancing storage = max surplus + max deficit (both measured from the cumulative lines). Dead-end systems give least reliability for fire.</p>`,
solved:[
{t:"Balancing storage for the hill tank",level:"main",given:"Daily demand 12 ML: 20 % between 0–6 h, 40 % 6–12 h, 30 % 12–18 h, 10 % 18–24 h. Pumping only 6–18 h at a uniform rate (50 % each half).",req:"Balancing storage.",assume:"Mass curve.",eq:"Storage = max(Σpump − Σdemand) − min(Σpump − Σdemand)",rows:[["At 6 h","0 − 20","−20 %"],["At 12 h","50 − 60","−10 %"],["At 18 h","100 − 90","+10 %"],["At 24 h","100 − 100","0"],["Storage","10 − (−20)","30 % of 12 ML = 3.6 ML"]],answer:"3.6 ML of balancing storage (plus fire and emergency reserves).",meaning:"With it, the pumps run 12 hours and taps run all day.",mistakes:"Taking only the largest deficit."}],
apply:`<div class="apply">
<p><span class="tag rec">Good practice</span>District metered areas, pressure management and active leak detection; continuous 24 × 7 supply; looped networks; chlorine residual monitoring.</p>
<p><span class="tag acad">Academic simplification</span>Uniform demand within each period; real demand curves come from metering.</p></div>`,
code:[],
stops:`The pipe does not "drink"; when pressure inside falls below that of the surrounding groundwater, flow reverses through every leak.`,
practice:[
{level:"basic",q:"The layout that best avoids stagnant water:",o:["Dead-end","Grid-iron","Tree","Single main"],a:1,w:"Loops."},
{level:"basic",q:"Balancing storage is found from:",o:["Rational method","Mass curve of pumping and demand","Hardy Cross","Kuichling"],a:1,w:"Cumulative curves."},
{level:"pre",q:"An air valve is placed in a main at:",o:["Low points","Summits","Valves","Hydrants"],a:1,w:"Air collects at high points."},
{level:"pre",q:"Hazen–Williams velocity is proportional to:",o:["R<sup>0.63</sup>S<sup>0.54</sup>","R<sup>2/3</sup>S<sup>1/2</sup>","RS","R<sup>0.5</sup>S"],a:0,w:"V = 0.849CR<sup>0.63</sup>S<sup>0.54</sup>."},
{level:"pre",q:"Intermittent supply is undesirable mainly because:",o:["It wastes power","Contaminants can enter empty mains through leaks","Pipes rust faster","Meters fail"],a:1,w:"Health."},
{level:"main",ar:true,q:"Assertion (A): Elevated service reservoirs reduce the required capacity of pumps. Reason (R): They supply the peak demand while pumps run at the average rate.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"Balancing."}],
remember:["Layouts: dead-end, grid-iron, ring, radial.","Storage = max surplus + max deficit.","Hazen–Williams V = 0.849CR^0.63 S^0.54.","Air valves at summits, scour valves at low points.","24 × 7 supply protects quality."],
formulas:[["Hazen–Williams","V = 0.849CR^0.63S^0.54"],["Storage","max(ΣP − ΣD) − min(ΣP − ΣD)"]],
sources:["PW · Environment · Distribution System (class notes, DPP)","Numbers in qa/act12_checks.py"]
});
