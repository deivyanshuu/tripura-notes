/* Act 12 · chapters 12.9–12.11. Numbers: _build/curriculum/qa/act12_checks.py */
NAGAR.q(12,{
t:"Why does the dump at the edge of town keep burning?",short:"Solid waste management",
sub:"Sources and classification · properties · generation · collection and transport (hauled and stationary container systems) · segregation and processing · composting, incineration, pyrolysis, RDF · sanitary landfill · reuse: fly ash, construction waste, plastics",
builds:`<a href="#act12-q8">12.8 Wastes</a>`,leads:`<a href="#act12-q10">12.10 Air</a> · 13 Roads (plastics, fly ash)`,
walk:{photo:"a12-dump",place:"The open dump by the highway",sk:"dump",why:["poor planning","corruption"],sees:"At the edge of the town there's a hill of mixed rubbish that burns in many places, day and night. Rain runs through it and comes out as a black pool. Nothing was ever sorted, covered or sealed off from the ground."},
talk:[
["n","The dump. Smoke curls from a dozen places; a dog picks through bags."],
["d","Why does it burn with nobody lighting it?"],
["v","Food waste rots without air and makes methane. Methane in a heap of paper and plastic finds a spark. Rainwater soaks through and comes out as leachate, poisoning the ground. A dump is a landfill with no engineering."],
["d","And most of it could have been compost or recycled."],
["v","More than half of town waste is wet and compostable. Separate at source, collect efficiently, process, and landfill only the remainder, properly lined. Let's plan it for 95 000 people."]],
feeling:`<p>Municipal solid waste is a resource in the wrong place. Wet waste can be composted or digested for biogas; dry waste recycled; inert waste used in construction; only the residue should reach an engineered landfill with a liner, leachate collection, gas management and daily cover. Collection is the costliest part, so routes and vehicles matter.</p>`,
voice:{who:"The dump speaks",text:`<p>I am everything the town did not want, piled together until I rot and burn. Sort me at your doors. The green part of me can feed your fields, the dry part can be made again, and only a little of me needs to be buried.</p>`},
theory:`<h4>Properties and generation</h4>
<p>Composition (Indian towns: high organic and moisture fraction); density (loose about 250–500 kg/m³; compacted in landfill 700–1000); moisture content (wet basis = (w − d)/w); calorific value; per capita generation about 0.3–0.6 kg/day (larger in big cities).</p>
<h4>Collection and transport</h4>
<p>Hauled container system (HCS): time per trip T<sub>hcs</sub> = P<sub>hcs</sub> + s + h, haul time h = a + bx (x round-trip distance); trips per day N = H(1 − W)/T<sub>hcs</sub> (W off-route fraction). Stationary container system (SCS): compactor trucks visit many containers. Transfer stations for long hauls.</p>
<h4>Processing and disposal</h4>
<ul class="plain"><li>Segregation at source (wet, dry, hazardous) as required by the Solid Waste Management Rules 2016 (named; PW notes).</li>
<li>Composting (windrow, aerobic, vermi; C/N ratio about 25–30, moisture 50–60 %); anaerobic digestion (biogas).</li>
<li>Incineration (needs high calorific value, low moisture), pyrolysis, gasification, refuse-derived fuel.</li>
<li>Sanitary landfill: site selection (away from water bodies, airports, flood plains; low permeability), composite liner (compacted clay plus geomembrane), leachate collection and treatment, gas vents and recovery, daily, intermediate and final cover.</li>
<li>Reuse: fly ash in cement, bricks and embankments; construction and demolition waste as aggregate; waste plastics in bituminous roads (13.3).</li></ul>
<p class="trap"><b>Exam traps.</b> Indian MSW's high moisture makes incineration poor; composting suits it. Leachate is produced by water passing through waste, not by the waste alone.</p>`,
solved:[
{t:"A plan for Tripura's waste",level:"main",given:"Population 95 000; 0.4 kg/person/day; landfill only the residue but size for the worst case (all waste) for 20 years at 750 kg/m³ compacted, plus 20 % for cover. Hauled container trucks: pickup 0.4 h, site 0.133 h, haul a = 0.016 h, b = 0.0112 h/km, round trip 10 km; 8 h day with 15 % off-route.",req:"Generation; landfill volume; truck trips per day.",assume:"No growth (conservative upper bound would include it).",eq:"T = P + s + a + bx; N = H(1 − W)/T",rows:[["Generation","95 000 × 0.4","38 t/day"],["Landfill (all waste, 20 years)","38 × 365 × 20/0.75 × 1.2","4.4 × 10⁵ m³"],["Trip time","0.4 + 0.133 + 0.016 + 0.112","0.661 h"],["Trips per truck","8 × 0.85/0.661","10 per day"]],answer:"38 t/day; a 20-year landfill of 440 000 m³ if nothing were processed; each truck makes 10 trips a day.",meaning:"Composting the wet half and recycling dry waste would shrink the landfill to a fraction and stop the fires.",mistakes:"Using loose density for landfill volume."},
{t:"The power plant's sulphur (PW sheet)",level:"pre",given:"Coal burned at 12 t/h with 5.5 % sulphur.",req:"SO₂ emission rate.",assume:"All S to SO₂ (S 32 → SO₂ 64).",eq:"SO₂ = 2 × S",rows:[["S","12 000 × 0.055","660 kg/h"],["SO₂","2 × 660","1320 kg/h"]],answer:"1320 kg/h (PW key).",meaning:"Fly ash and SO₂ are the waste of coal; the first can be reused (13.3), the second must be scrubbed.",mistakes:"Forgetting the mass ratio 64/32."}],
apply:`<div class="apply">
<p><span class="tag rec">Good practice</span>Door-to-door segregated collection; decentralised composting; material recovery facilities; capping and gas control of old dumps (biomining); engineered landfills for residue only.</p>
<p><span class="tag acad">Academic simplification</span>Average composition; waste varies with season and neighbourhood.</p></div>`,
code:[],
stops:`The dump does not burn by spite; anaerobic decomposition makes methane, which ignites in air at 5–15 % concentration.`,
practice:[
{level:"basic",q:"Indian municipal solid waste is best suited to:",o:["Incineration","Composting","Pyrolysis only","Deep-well injection"],a:1,w:"High organic, high moisture."},
{level:"basic",q:"Leachate is:",o:["Landfill gas","Liquid that has passed through waste","Fly ash","Compost"],a:1,w:"Contaminated water."},
{level:"pre",q:"Optimum C/N ratio for composting is about:",o:["5","25–30","100","500"],a:1,w:"Balanced nutrition for microbes."},
{level:"pre",q:"In a hauled container system, the time per trip includes:",o:["Only travel","Pickup, at-site and haul times","Only pickup","Processing time"],a:1,w:"T = P + s + h."},
{level:"pre",q:"A composite landfill liner combines:",o:["Sand and gravel","Compacted clay and a geomembrane","Concrete and steel","Compost and soil"],a:1,w:"Low permeability."},
{level:"main",ar:true,q:"Assertion (A): Segregation at source is the key step in solid waste management. Reason (R): Mixed waste is hard to compost, recycle or burn efficiently.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"SWM Rules 2016."}],
remember:["Per capita 0.3–0.6 kg/day; loose 250–500, compacted 700–1000 kg/m³.","HCS T = P + s + a + bx; N = H(1 − W)/T.","Compost C/N 25–30, moisture 50–60 %.","Landfill: liner, leachate, gas, cover.","Fly ash, C&D waste, plastics: reuse."],
formulas:[["Haul time","h = a + bx"],["Trips","N = H(1 − W)/T"],["Moisture","(w − d)/w"]],
sources:["PW · Environment · Solid Waste Management (class notes); SWM DPP Q5 (typed key)","Numbers in qa/act12_checks.py"]
});

NAGAR.q(12,{
t:"Why does the smoke hug the ground in the mornings?",short:"Air and noise pollution",
sub:"Pollutants and effects · meteorology: lapse rates, stability, inversions, plume shapes · mixing height · Gaussian dispersion and effective stack height · control devices · air quality standards and AQI · noise: decibels, addition, Leq, standards, control",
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
theory:`<h4>Meteorology</h4>
<p>Dry adiabatic lapse rate (ALR) about 9.8 °C/km. Environmental lapse rate (ELR) greater than ALR: unstable (superadiabatic) → looping plume; ELR less than ALR: stable (subadiabatic) → coning; inversion (temperature rising with height) → fanning; inversion above the stack → fumigation (worst for ground level); inversion below → lofting (best). Mixing height from the intersection of the ALR from the surface temperature with the ELR.</p>
<h4>Dispersion</h4>
<div class="eq">Ground-level, centreline: C(x, 0, 0) = [Q/(πσ<sub>y</sub>σ<sub>z</sub>u)]exp(−H²/2σ<sub>z</sub>²)</div>
<p>Effective stack height H = h + Δh (Holland, Briggs plume rise). σ<sub>y</sub>, σ<sub>z</sub> from Pasquill–Gifford stability classes A (very unstable) to F (very stable).</p>
<h4>Control and standards</h4>
<p>Gravity settling chambers, cyclones (coarse particles), fabric (bag) filters (fine, high efficiency), electrostatic precipitators (Deutsch η = 1 − e<sup>−wA/Q</sup>), wet scrubbers (gases and particles), flue-gas desulphurisation. National Ambient Air Quality Standards and AQI (CPCB; values not on disk). Units: ppm = (μg/m³ × 24.45/M) × 10⁻³ at 25 °C.</p>
<h4>Noise</h4>
<p>L = 10 log(I/I<sub>0</sub>) = 20 log(p/p<sub>0</sub>); adding levels L = 10 log Σ10<sup>L<sub>i</sub>/10</sup>; Leq = 10 log[(1/T)Σt<sub>i</sub>10<sup>L<sub>i</sub>/10</sup>]; point source: −6 dB per doubling of distance (20 log); Ldn adds 10 dB to night levels. Control at source, path (barriers), receiver.</p>
<p class="trap"><b>Exam traps.</b> Fumigation, not fanning, gives the worst ground-level concentrations. Two equal sources add 3 dB, not double. Inverse-square law: −6 dB per doubling of distance for a point source.</p>`,
sim:{name:"plume",title:"read the morning sky",cap:"Plume shape for a stack under different atmospheric conditions: compare the environmental lapse rate with the dry adiabatic rate (9.8 °C/km)."},
solved:[
{t:"Smoke from the old power plant (PW sheet)",level:"pre",given:"(a) 1000 MW coal plant at 38 % efficiency; coal 21 MJ/kg with 3 % sulphur. (b) Air sample with 830 μg/m³ of SO₂ at 25 °C, 1 atm (24.5 L/mol).",req:"(a) SO₂ emission; (b) ppm.",assume:"All S to SO₂.",eq:"coal = P/(ηCV); ppm = (μg/m³)(24.5/64) × 10⁻³",rows:[["(a) Coal","10⁹/(0.38 × 21 × 10⁶)","125.3 kg/s"],["(a) SO₂","125.3 × 0.03 × 2","7.52 kg/s"],["(b) ppm","0.830 × 24.5/64","0.318 ppm"]],answer:"7.52 kg/s; 0.318 ppm (PW keys).",meaning:"Over 650 tonnes of SO₂ a day from one plant without desulphurisation.",mistakes:"Using electrical output without dividing by efficiency."},
{t:"Ground-level concentration on a stable morning",level:"main",given:"Emission Q = 100 g/s; effective height H = 60 m; wind u = 5 m/s; at the point of interest σ<sub>y</sub> = 80 m, σ<sub>z</sub> = 40 m.",req:"Ground-level centreline concentration.",assume:"Gaussian plume with ground reflection.",eq:"C = [Q/(πσ<sub>y</sub>σ<sub>z</sub>u)]exp(−H²/2σ<sub>z</sub>²)",rows:[["Q/(πσ<sub>y</sub>σ<sub>z</sub>u)","100/(π × 80 × 40 × 5)","1.99 × 10⁻³ g/m³"],["exp(−H²/2σ<sub>z</sub>²)","exp(−3600/3200)","0.325"],["C","","646 μg/m³"]],answer:"About 650 μg/m³: far above healthy levels.",meaning:"A taller stack (larger H) cuts this exponentially; an ESP or scrubber cuts Q.",mistakes:"Forgetting the square on H and σ<sub>z</sub>."},
{t:"Noise along the highway (PW sheet)",level:"pre",given:"(a) 90 dB for 5 min then 60 dB for 50 min. (b) 60 dB 8 h, 80 dB 4 h, 100 dB 1 h, 70 dB 5 h. (c) 63 dB at 50 m from a point source; at 100 m? (d) Two 80 dB sources together.",req:"Leq and levels.",assume:"Energy averaging.",eq:"Leq = 10 log[(1/T)Σt<sub>i</sub>10<sup>L<sub>i</sub>/10</sup>]",rows:[["(a)","10 log[(5 × 10⁹ + 50 × 10⁶)/55]","79.6 dB"],["(b)","10 log[(8 × 10⁶ + 4 × 10⁸ + 10¹⁰ + 5 × 10⁷)/18]","87.6 dB"],["(c)","63 − 20 log 2","57.0 dB"],["(d)","10 log(2 × 10⁸)","83.0 dB"]],answer:"79.6, 87.6, 57.0 and 83.0 dB (PW keys for a–c).",meaning:"Five minutes of loud noise dominates nearly an hour's average.",mistakes:"Averaging decibels arithmetically."}],
apply:`<div class="apply">
<p><span class="tag rec">Good practice</span>Taller stacks and ESPs or bag filters on kilns and plants; shifting kilns to cleaner technology (zig-zag firing); no open burning of waste; green belts and noise barriers along highways; CPCB standards and AQI monitoring (values not on disk).</p>
<p><span class="tag acad">Academic simplification</span>Gaussian model assumes steady wind and flat terrain.</p></div>`,
code:[],
stops:`The smoke does not "want" to rise; buoyant air rises only while it is warmer than its surroundings, which an inversion prevents.`,
practice:[
{level:"basic",q:"An inversion is a layer in which temperature:",o:["Falls with height faster than ALR","Rises with height","Is constant","Falls at ALR"],a:1,w:"Very stable."},
{level:"basic",q:"The worst ground-level pollution from a stack occurs during:",o:["Looping","Coning","Fumigation","Lofting"],a:2,w:"Inversion above, unstable below."},
{level:"pre",q:"Two equal noise sources of 70 dB together give:",o:["70 dB","73 dB","76 dB","140 dB"],a:1,w:"+3 dB."},
{level:"pre",q:"The device best for fine particles at high efficiency:",o:["Settling chamber","Cyclone","Fabric filter or ESP","Spray tower"],a:2,w:"Submicron capture."},
{level:"pre",q:"Doubling the distance from a point noise source reduces the level by about:",o:["3 dB","6 dB","10 dB","20 dB"],a:1,w:"20 log 2."},
{level:"main",ar:true,q:"Assertion (A): A superadiabatic atmosphere produces a looping plume. Reason (R): Displaced air parcels keep accelerating vertically in unstable air.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"ELR > ALR."}],
remember:["ALR ≈ 9.8 °C/km.","ELR > ALR unstable (looping); < ALR stable (coning); inversion (fanning); fumigation worst; lofting best.","C = Q/(πσyσzu)·exp(−H²/2σz²).","ESP η = 1 − e^(−wA/Q).","dB add by energy; −6 dB per doubling of distance."],
formulas:[["Gaussian ground-level","C = Q/(πσyσzu)exp(−H²/2σz²)"],["Deutsch","η = 1 − exp(−wA/Q)"],["Noise addition","L = 10 log Σ10^(Li/10)"],["Leq","10 log[(1/T)Σti10^(Li/10)]"]],
sources:["PW · Environment · Air Pollution DPP Q15, Q16; Noise Pollution DPP Q1, Q3, Q6 (typed keys)","Numbers in qa/act12_checks.py"]
});

NAGAR.q(12,{
t:"Why are the hills bare and the summers hotter?",short:"Ecology, energy and climate",
sub:"Ecosystems: structure, food chains, energy flow, nutrient cycles · biodiversity and conservation · environmental degradation · energy resources and conservation · climate change: greenhouse gases, impacts, agreements, India's missions · environmental impact assessment",
builds:`<a href="#act12-q10">12.10 Air</a> · <a href="#act11-q2">11.2 Abstractions</a>`,leads:`14 Planning · Finale`,
walk:{photo:"a12-gully",place:"The hills above the town",sk:"ghat",why:["climate change","poor planning"],sees:"The hills above the town were once covered with forest. Now they're bare, with deep gullies. The springs have dried up, and old people say that the summers are hotter and the rain is heavier and shorter than it used to be."},
talk:[
["n","A bare hilltop at noon. Below, the town shimmers in the heat."],
["d","Everything we have studied comes back here: the floods, the silt, the dry wells."],
["v","Because it is one system. The forest held the soil and the rain; without it, floods are sharper, reservoirs silt, springs dry. And the whole atmosphere is warming from the gases we release, which makes the rains heavier and the dry spells longer."],
["d","Then engineering must protect the system it works within."],
["v","That is what an environmental impact assessment is for: to ask, before building, what the project will do to everything around it."]],
feeling:`<p>An ecosystem is a web of living things and their environment, linked by flows of energy (one way, from the sun, about 10 % passed up each level) and cycles of matter (carbon, nitrogen, water). Human activity degrades them: deforestation, pollution, overuse. Burning fossil fuels raises atmospheric CO₂ and warms the climate, changing rainfall and extremes. Engineers respond by reducing emissions, adapting designs, and assessing impacts before projects begin.</p>`,
voice:{who:"The bare hill speaks",text:`<p>My trees held the rain and gave it to the springs. They were cut, and now I give my soil to your reservoir and my rain to your floods. Plant me again; I am your first dam.</p>`},
theory:`<h4>Ecosystems</h4>
<p>Producers, consumers, decomposers; food chains and webs; ecological pyramids (numbers, biomass, energy: always upright); Lindeman's 10 % law of energy transfer; biogeochemical cycles (carbon, nitrogen, phosphorus, water); ecological succession; biodiversity (genetic, species, ecosystem), hotspots, in-situ and ex-situ conservation.</p>
<h4>Energy</h4>
<p>Conventional (coal, oil, gas, nuclear, large hydro) and renewable (solar, wind, small hydro, biomass, geothermal, tidal); energy conservation and efficiency in buildings (codes such as ECBC) and transport.</p>
<h4>Climate change</h4>
<p>Greenhouse gases (CO₂, CH₄, N₂O, fluorinated gases) and global warming potential; impacts (temperature, extremes, sea level, glaciers, agriculture, health); mitigation and adaptation. International framework: UNFCCC (1992), Kyoto Protocol (1997), Paris Agreement (2015) with nationally determined contributions. India's National Action Plan on Climate Change (2008) and its national missions (solar, energy efficiency, sustainable habitat, water, Himalayan ecosystem, green India, sustainable agriculture, strategic knowledge). Dated targets and current figures change; consult the latest official sources.</p>
<h4>Environmental impact assessment</h4>
<p>Screening, scoping, baseline studies, impact prediction and evaluation, mitigation and environmental management plan, public consultation (hearing), appraisal and decision, monitoring. In India, under the EIA notification (2006, amended), projects are in categories A (central) and B (state).</p>
<p class="trap"><b>Exam traps.</b> The pyramid of energy is never inverted. Energy flows, matter cycles. Public hearing is part of public consultation in EIA.</p>`,
solved:[
{t:"How much of the sun reaches the eagle?",level:"basic",given:"Producers fix 10 000 kJ; 10 % transfer between levels.",req:"Energy at the tertiary consumer level.",assume:"Lindeman's 10 % law.",eq:"E<sub>n</sub> = E<sub>0</sub> × 0.1<sup>n</sup>",rows:[["Primary consumers","10 000 × 0.1","1000 kJ"],["Secondary","× 0.1","100 kJ"],["Tertiary","× 0.1","10 kJ"]],answer:"10 kJ.",meaning:"Long food chains are energy-poor; top predators are few and vulnerable.",mistakes:"Inverting the pyramid of energy."}],
apply:`<div class="apply">
<p><span class="tag rec">Good practice</span>Catchment afforestation (it is also flood and sediment control, 11.4, 11.6); EIA for every major project; climate-resilient design values (rainfall intensities, flood frequencies) updated with new data; energy-efficient buildings.</p>
<p><span class="tag acad">Academic simplification</span>The 10 % law is an average; transfer efficiencies vary between about 5 and 20 %.</p></div>`,
code:[],
stops:`The hill does not "give" its soil in grief; without roots and litter, raindrop impact and overland flow detach and carry soil, which is erosion physics.`,
practice:[
{level:"basic",q:"Which ecological pyramid is always upright?",o:["Numbers","Biomass","Energy","All of them"],a:2,w:"Energy is lost at each level."},
{level:"basic",q:"The Paris Agreement was adopted in:",o:["1992","1997","2015","2021"],a:2,w:"COP 21."},
{level:"pre",q:"Which is a greenhouse gas with high global warming potential relative to CO₂?",o:["Nitrogen","Methane","Oxygen","Argon"],a:1,w:"About 25–30 times over 100 years."},
{level:"pre",q:"The first step of an EIA is:",o:["Public hearing","Screening","Monitoring","EMP"],a:1,w:"Is an EIA needed?"},
{level:"pre",q:"In an ecosystem, energy:",o:["Cycles","Flows in one direction","Is created by decomposers","Is constant at each level"],a:1,w:"Sun to heat."},
{level:"main",ar:true,q:"Assertion (A): Deforestation of a catchment increases flood peaks and reservoir sedimentation. Reason (R): Forest cover increases interception and infiltration and protects soil from erosion.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"Act 11 in one sentence."}],
remember:["Energy flows; matter cycles; 10 % law.","Pyramid of energy always upright.","GHGs: CO2, CH4, N2O, F-gases.","UNFCCC 1992, Kyoto 1997, Paris 2015; NAPCC 2008 missions.","EIA: screening, scoping, baseline, prediction, mitigation/EMP, public consultation, decision, monitoring."],
formulas:[["10 % law","En = E0 × 0.1^n"]],
relief:"The new treatment plant runs within its flow; the hill tank is filled at night and water stays in the pipes all day; the trunk sewer is relaid with slope; the drain reaches a working treatment plant before the river; the dump is capped and the wet waste composted; saplings stand in rows on the bare hill. In the evening, without a word, a mother fills a glass at the tap and hands it to her child.",
blessing:"Dhanvantari, who carries the vessel of healing: what is clean keeps the city well.",
sources:["PW · Energy and Environment (class notes); current affairs dated items to be checked against official sources","Numbers in qa/act12_checks.py"]
});
