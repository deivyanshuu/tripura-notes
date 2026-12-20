/* Act 12 · Clean water, clean city · chapters 12.1–12.4
   Numbers: _build/curriculum/qa/act12_checks.py; QA: _build/curriculum/qa/act12.md */
NAGAR.add(12,{
prologue:`<p>Before the floods emptied Tripura, sickness did its share. After a monsoon, cholera came from a well dug beside a soak pit; the treatment plant had long since stopped treating; the drains ran black into the river; the dump at the edge of town smouldered; the brick kilns filled the evening air.</p>
<p>Bhagavān Viśvakarmā leads Deivyanshuu from the river intake through the plant to the taps, and from the drains back to the river. "A city is healthy when its water is clean going in and clean coming out," He says. "Engineering saved more lives than medicine ever did, with sand filters, chlorine and sewers."</p>
<p class="small" style="margin-top:24px">ESE Paper II "Environmental Engineering": water supply, quality and treatment, distribution, sewerage, sewage characteristics and treatment, industrial effluents, solid waste, air and noise, ecology and climate. The CPHEEO manuals, IS 10500 and the pollution-control rules are not on disk as text; design values are labelled as typical or as given in the PW notes.</p>`
});

NAGAR.q(12,{
t:"Why did the colony queue for tanker water?",short:"Water demand and sources",
sub:"Design period · population forecasting · per capita demand and its components · fire demand · variations in demand · sources and intakes",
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
theory:`<h4>Population forecasting</h4>
<ul class="plain"><li>Arithmetic: P<sub>n</sub> = P<sub>0</sub> + nx̄ (old, slowly growing towns).</li>
<li>Geometric: P<sub>n</sub> = P<sub>0</sub>(1 + r)<sup>n</sup>, r the geometric mean growth rate (young, fast-growing towns; overestimates later).</li>
<li>Incremental increase: P<sub>n</sub> = P<sub>0</sub> + nx̄ + [n(n + 1)/2]ȳ (ȳ the mean change of increments).</li>
<li>Decreasing rate, graphical comparison, logistic (S-curve, saturation population P<sub>s</sub>: P = P<sub>s</sub>/(1 + m e<sup>nt</sup>)).</li></ul>
<h4>Demand</h4>
<p>Per capita supply (CPHEEO manual, named: typically 135 L/head/day for towns with sewerage; 70 without; 150 for metropolitan cities) covers domestic, public and losses. Fire demand: Kuichling Q = 3182√P, Freeman, Buston, National Board of Fire Underwriters (P in thousands, Q in L/min). Variations: maximum daily ≈ 1.8 × average, maximum hourly ≈ 1.5 × maximum daily (2.7 × average). Design: intake and treatment for maximum day; distribution for maximum hour or maximum day plus fire.</p>
<h4>Sources and intakes</h4>
<p>Surface (rivers, lakes, reservoirs) and ground (springs, wells, infiltration galleries) (11.5). Intakes: river, reservoir, canal, lake; located upstream of outfalls, with screens and multiple draw-off levels.</p>
<p class="trap"><b>Exam traps.</b> Geometric method for young towns, arithmetic for old ones. Treatment plants are designed for maximum daily demand, distribution for maximum hourly.</p>`,
solved:[
{t:"Forecasting Tripura's population",level:"main",given:"Census 2001: 40 000; 2011: 52 000; 2021: 62 000. Design year 2051.",req:"Population by arithmetic, geometric and incremental methods; average demand at 135 L/head/day; fire demand (Kuichling).",assume:"Decadal steps.",eq:"P<sub>n</sub> = P<sub>0</sub> + nx̄; P<sub>0</sub>(1 + r)<sup>n</sup>; + n(n + 1)ȳ/2",rows:[["Increments","12 000, 10 000","x̄ = 11 000, ȳ = −2000"],["Arithmetic","62 000 + 3 × 11 000","95 000"],["Geometric r","√(52/40 × 62/52) − 1","24.5 % per decade"],["Geometric","62 000 × 1.245³","119 640"],["Incremental","62 000 + 33 000 − 6 × 2000","83 000"],["Average demand (arithmetic)","95 000 × 135 L","12.8 ML/day"],["Maximum day","1.8 × 12.825","23.1 ML/day"],["Fire (Kuichling)","3182√95","31 000 L/min"]],answer:"Design for about 95 000 people (the arithmetic figure, between the incremental 83 000 and the geometric 119 640); treatment for 23 ML/day.",meaning:"The old scheme served 40 000: it was outgrown twice over.",mistakes:"Using arithmetic averages for the geometric rate."}],
apply:`<div class="apply">
<p><span class="tag rec">Good practice</span>Stage the works: mains and reservoirs for 30 years, pumps and treatment units for 15 years, added as the town grows; reduce non-revenue water by metering and leak detection.</p>
<p><span class="tag acad">Academic simplification</span>Every forecasting method extrapolates; check against the master plan and migration.</p></div>`,
code:[],
stops:`The standpost did not "stay the same" by neglect alone; a scheme's capacity is fixed by its pipes and pumps, and demand grows with population.`,
practice:[
{level:"basic",q:"The geometric increase method is suitable for:",o:["Old, saturated cities","Young, rapidly growing towns","All towns","Villages only"],a:1,w:"Compounding growth."},
{level:"basic",q:"Treatment plants are usually designed for:",o:["Average daily demand","Maximum daily demand","Maximum hourly demand","Fire demand"],a:1,w:"Distribution for the hourly peak."},
{level:"pre",q:"Kuichling's fire demand for a population of 100 000 (Q in L/min, P in thousands):",o:["3182","31 820","10 000","318 200"],a:1,w:"3182√100."},
{level:"pre",q:"Maximum hourly demand is typically about:",o:["1.5 × average","1.8 × average","2.7 × average","4 × average"],a:2,w:"1.5 × maximum daily."},
{level:"pre",q:"The logistic curve of population growth:",o:["Is linear","Is S-shaped, approaching saturation","Is exponential throughout","Decreases"],a:1,w:"Saturation P<sub>s</sub>."},
{level:"main",ar:true,q:"Assertion (A): Distribution mains are designed for a longer period than pumping machinery. Reason (R): Mains are costly and difficult to enlarge, while pumps can be added in stages.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"Staging."}],
remember:["Arithmetic P0 + nx̄; geometric P0(1 + r)^n; incremental + n(n + 1)ȳ/2.","135 L/head/day (towns with sewerage, CPHEEO).","Max day 1.8 × avg; max hour 2.7 × avg.","Kuichling Q = 3182√P.","Design period ~30 y (mains), ~15 y (pumps, units)."],
formulas:[["Geometric","Pn = P0(1 + r)^n"],["Incremental","Pn = P0 + nx̄ + n(n + 1)ȳ/2"],["Kuichling","Q = 3182√P (L/min)"]],
sources:["PW · Environment · Water Demand (class notes, DPP)","Numbers in qa/act12_checks.py"]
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
