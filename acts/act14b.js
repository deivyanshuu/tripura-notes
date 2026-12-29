/* Act 14: chapters 14.7–14.12. Numbers: _build/curriculum/qa/act14_checks.py */
NAGAR.q(14,{
t:"How do we know every cube and every bag is good?",short:"Quality control, standards and inventory",
sub:"Quality concepts and costs; TQM; ISO 9000; statistical quality control: control charts, acceptance sampling; six sigma; inventory: EOQ; maintenance and reliability; site quality control",
builds:`<a href="#act4-q5">4.5 Cubes</a>, 15.4 Statistics`,leads:`<a href="#act14-q8">14.8 Economy</a>`,
walk:{place:"The site laboratory",sk:"honeycomb",why:["corruption","poor engineering"],sees:"In the site laboratory, cube moulds lie unused; the hall's honeycombed columns show that concrete was never sampled. The cement store either overflowed or ran out; there was no ordering plan."},
talk:[
["n","An empty site lab, its cube moulds rusted shut."],
["d","Nobody tested anything?"],
["v","And so nobody knew until the columns showed their honeycomb. Quality is not inspection at the end; it is a system: specify, test, chart the results, and act when they drift. Even ordering materials can be planned so that the store never overflows or runs dry."],
["d","Statistics for concrete, and for cement bags."],
["v","Control charts and the economic order quantity."]],
feeling:`<p>Quality means meeting requirements consistently. Statistical quality control samples production and charts results: points within control limits show a stable process; points outside, or trends, show a cause to find. Inventory control balances ordering cost against holding cost. Reliability engineering studies failures over time.</p>`,
voice:{who:"The cube mould speaks",text:`<p>I was bought to hold the truth about every pour. I was never filled. Fill me, test me, chart me, and the columns will never surprise you.</p>`},
theory:`<h4>Quality systems</h4>
<p>Quality of design and conformance; cost of quality (prevention, appraisal, internal and external failure); Deming's PDCA; TQM (customer focus, continuous improvement, involvement); ISO 9000 family (quality management systems); six sigma (3.4 defects per million; DMAIC).</p>
<h4>Statistical quality control</h4>
<div class="eq">x̄-chart: x̿ ± A<sub>2</sub>R̄<br>R-chart: D<sub>3</sub>R̄, D<sub>4</sub>R̄<br>p-chart: p̄ ± 3√[p̄(1 − p̄)/n]<br>c-chart: c̄ ± 3√c̄</div>
<p>Acceptance sampling: single, double, sequential plans; OC curve; producer's (α) and consumer's (β) risks; AQL, LTPD.</p>
<h4>Inventory and reliability</h4>
<p>EOQ = √(2DS/H) (D annual demand, S cost per order, H holding cost per unit per year); reorder point; ABC analysis. Reliability: MTBF, failure rate, bathtub curve (infant mortality, useful life, wear-out); preventive and predictive maintenance.</p>
<h4>On site</h4>
<p>Concrete sampling and acceptance (IS 456 cl. 15–16, named), slump checks, compaction tests (3.3), steel certificates (4.8), inspection and test plans, non-conformance reports.</p>
<p class="trap"><b>Exam traps.</b> Points within limits can still show a trend (run rules). EOQ minimises total ordering plus holding cost; at EOQ they are equal.</p>`,
solved:[
{t:"Charting cubes and ordering cement",level:"main",given:"(a) Cube samples of 5: grand mean 25.3 N/mm², mean range 4.0; A<sub>2</sub> = 0.577 for n = 5. (b) Annual cement demand 12 000 bags; Rs 500 per order; holding Rs 20 per bag per year. (c) A mixer ran 4000 hours with 5 failures.",req:"(a) x̄-chart limits; (b) EOQ; (c) MTBF.",assume:"Standard formulas.",eq:"limits = x̿ ± A<sub>2</sub> R̄, A<sub>2</sub> = 0.577 for groups of five<br>EOQ = √(2 D S/H), D: need of a year, S: cost of one order, H: storing one for a year<br>MTBF = running time/breakdowns",rows:[["(a)","25.3 ± 0.577 × 4","22.99 to 27.61 N/mm²"],["(b)","√(2 × 12 000 × 500/20)","775 bags per order"],["(c)","4000/5","800 hours"]],answer:"Control limits 23.0–27.6; order about 775 bags at a time (about 15 orders a year); MTBF 800 hours.",meaning:"A batch mean below 23 signals a problem to investigate before it reaches a column.",mistakes:"Using the standard deviation of individual cubes for the x̄-chart."}],
apply:`<div class="apply">
<p><span class="tag rec">Good practice</span>Quality assurance plan for every project; third-party testing; cube registers charted, not only filed.</p>
<p><span class="tag acad">Academic simplification</span>Normality and independence of samples assumed.</p></div>`,
code:[],
stops:`The mould does not "hold the truth" by itself; sampling at a planned frequency gives statistical evidence about the whole pour.`,
practice:[
{level:"basic",q:"EOQ =",o:["√(DS/H)","√(2DS/H)","2DS/H","DS/2H"],a:1,w:"Wilson."},
{level:"basic",q:"A p-chart controls:",o:["Mean","Range","Fraction defective","Number of defects per unit"],a:2,w:"Attributes."},
{level:"pre",q:"Six sigma quality corresponds to about:",o:["3.4 defects per million","1 per thousand","1 per hundred","0"],a:0,w:"With 1.5σ shift."},
{level:"pre",q:"The bathtub curve's flat middle portion represents:",o:["Infant mortality","Useful life with constant failure rate","Wear-out","Repair"],a:1,w:"Random failures."},
{level:"pre",q:"In acceptance sampling, the producer's risk is:",o:["Accepting a bad lot","Rejecting a good lot","No risk","Measurement error"],a:1,w:"α."},
{level:"main",ar:true,q:"Assertion (A): At the economic order quantity, annual ordering cost equals annual holding cost. Reason (R): Total cost is minimised where the two opposing costs are equal for this model.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"EOQ property."}],
remember:["PDCA, TQM, ISO 9000, six sigma.","x̄: x̿ ± A_2 R̄; R: D_3 R̄–D_4 R̄; p, c charts.","OC curve; α, β; AQL, LTPD.","EOQ = √(2DS/H).","MTBF; bathtub curve."],
formulas:[["EOQ","√(2DS/H)"],["x̄ chart","x̿ ± A_2 R̄"],["p chart","p̄ ± 3√[p̄(1 − p̄)/n]"]],
sources:["PW; Standards and Quality (class notes)","Numbers in qa/act14_checks.py"]
});

NAGAR.q(14,{
t:"Is the hall worth what it costs?",short:"Engineering economy",
sub:"Time value of money; interest factors; cash flow diagrams; present and annual worth; capitalised cost; rate of return; benefit–cost ratio; break-even; depreciation; replacement",
builds:`<a href="#act14-q4">14.4 Equipment costs</a>`,leads:`<a href="#act14-q12">14.12 Project management</a>`,
walk:{place:"The panchayat meeting room",sk:"map",why:["poor planning"],sees:"In the panchayat room, two proposals for the hall's roof lie side by side: a cheap sheet roof that needs replacing every fifteen years, and a costlier concrete roof that lasts sixty. The decision was once made on first cost alone."},
talk:[
["n","Two sets of drawings on a table; a calculator beside them."],
["d","The cheaper roof is cheaper."],
["v","Today. Money has time value: a rupee now is worth more than a rupee in fifteen years, because it could earn interest meanwhile. Compare the roofs over their lives, in today's money or as equal yearly costs, and the answer may change."],
["d","So we compare lives, not price tags."],
["v","Present worth, annual worth, capitalised cost."]],
feeling:`<p>Engineering economy compares alternatives by converting all their cash flows to a common basis at an interest rate: present worth, equivalent annual worth, capitalised cost (for perpetual works), rate of return, or benefit–cost ratio. Depreciation spreads an asset's cost over its life for accounts and for replacement decisions.</p>`,
voice:{who:"The cheap roof speaks",text:`<p>I am cheap to buy and dear to keep. Every fifteen years you will pay for me again. Count my whole life before you choose me.</p>`},
theory:`<h4>Interest factors</h4>
<div class="eq">F = P(1 + i)ⁿ<br>P = F/(1 + i)ⁿ<br>A = P[i(1 + i)ⁿ/((1 + i)ⁿ − 1)] (capital recovery)<br>A = F[i/((1 + i)ⁿ − 1)] (sinking fund)<br>capitalised cost = P + A/i</div>
<p>Nominal vs effective interest; continuous compounding e<sup>rn</sup>.</p>
<h4>Comparison methods</h4>
<p>Present worth (equal lives or common multiple), annual worth, future worth, capitalised cost (infinite life), internal rate of return (where PW = 0), benefit–cost ratio (B/C &gt; 1 acceptable), payback period, break-even (fixed cost/(price − variable cost)).</p>
<h4>Depreciation</h4>
<p>Straight line D = (C − S)/n; declining balance (rate r = 1 − (S/C)<sup>1/n</sup>); sum-of-years'-digits D<sub>t</sub> = (C − S)(n − t + 1)/[n(n + 1)/2]; sinking fund. Replacement analysis: compare the defender's and challenger's equivalent annual costs.</p>
<p class="trap"><b>Exam traps.</b> Use the same interest rate and time basis for alternatives. SOYD gives larger early depreciation; declining balance never reaches zero.</p>`,
solved:[
{t:"Money across time",level:"main",given:"(a) Rs 10 lakh needed in 10 years at 8 %. (b) Rs 50 lakh loan for the hall at 10 % over 10 years. (c) A shrine costs Rs 100 lakh and Rs 5 lakh a year maintenance forever at 8 %. (d) Equipment Rs 10 lakh, salvage Rs 1 lakh, 5 years. (e) Benefits 150, costs 120 (present worth). (f) Fixed cost Rs 2 lakh, price Rs 500, variable cost Rs 300 per unit.",req:"(a) Present worth; (b) annual payment; (c) capitalised cost; (d) SOYD years 1–2 and declining-balance rate; (e) B/C; (f) break-even.",assume:"End-of-year payments.",eq:"(a) P = F/(1 + i)<sup>n</sup><br>(b) A = P i (1 + i)<sup>n</sup>/[(1 + i)<sup>n</sup> − 1]<br>(c) capitalised cost = P + A/i<br>(d) sum of years: D = (years left/sum of the years)(P − S)<br>declining balance: rate = 1 − (S/P)<sup>(1/n)</sup><br>(e) B/C = benefit/cost<br>(f) break-even: Q = F/(s − c)",rows:[["(a)","10/1.08¹⁰","Rs 4.63 lakh"],["(b) CRF","0.1 × 1.1¹⁰/(1.1¹⁰ − 1)","0.1627 → Rs 8.14 lakh/year"],["(c)","100 + 5/0.08","Rs 162.5 lakh"],["(d) SOYD","9 × 5/15; 9 × 4/15","Rs 3.0, 2.4 lakh"],["(d) DB rate","1 − (1/10)<sup>1/5</sup>","36.9 % per year"],["(e)","150/120","1.25 ✓"],["(f)","200 000/(500 − 300)","1000 units"]],answer:"4.63 lakh; 8.14 lakh/year; 162.5 lakh; 3.0 and 2.4 lakh, 36.9 %; B/C 1.25; 1000 units.",meaning:"For the roofs: convert both to equivalent annual cost over their lives and choose the lower.",mistakes:"(c) forgetting the initial cost."}],
apply:`<div class="apply">
<p><span class="tag rec">Good practice</span>Life-cycle cost comparison for public works; sensitivity to interest rate and life assumptions.</p>
<p><span class="tag acad">Academic simplification</span>Constant interest rate and no inflation unless stated.</p></div>`,
code:[],
stops:`The roof does not "cost dear to keep" by nature; its repeated replacement cash flows, discounted, add up to more than the dearer roof's single cost.`,
practice:[
{level:"basic",q:"Present worth of F due in n years at rate i:",o:["F(1 + i)ⁿ","F/(1 + i)ⁿ","F/i","Fi"],a:1,w:"Discounting."},
{level:"basic",q:"Capitalised cost of a perpetual work:",o:["P","A/i","P + A/i","P × i"],a:2,w:"Infinite life."},
{level:"pre",q:"Straight-line depreciation for C = 12, S = 2, n = 5:",o:["2","2.4","2.5","1"],a:0,w:"(12 − 2)/5."},
{level:"pre",q:"A project is economically acceptable if B/C is:",o:["< 1","= 0","> 1","Negative"],a:2,w:"Benefits exceed costs."},
{level:"pre",q:"The internal rate of return is the rate at which:",o:["Benefits are maximum","Present worth is zero","Costs are minimum","Depreciation is zero"],a:1,w:"Definition."},
{level:"main",ar:true,q:"Assertion (A): A cheaper option can be more expensive over its life. Reason (R): Repeated replacement and maintenance costs, discounted, may exceed the higher first cost of a durable option.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"Life-cycle cost."}],
remember:["F = P(1 + i)^n; CRF = i(1 + i)^n/((1 + i)^n − 1); SFF = i/((1 + i)^n − 1).","Capitalised cost = P + A/i.","PW, AW, IRR, B/C, payback, break-even.","SL, DB (r = 1 − (S/C)^(1/n)), SOYD, sinking fund.","Replacement: compare equivalent annual costs."],
formulas:[["Compound amount","F = P(1 + i)^n"],["Capital recovery","A = P i(1 + i)^n/[(1 + i)^n − 1]"],["Capitalised cost","P + A/i"],["SOYD","D_t = (C − S)(n − t + 1)/[n(n + 1)/2]"]],
sources:["PW; CPM; Engineering Economy 01–04 (class notes)","Numbers in qa/act14_checks.py"]
});

NAGAR.q(14,{
t:"Whose fields does the link road cross?",short:"Land acquisition",
sub:"Need and process; the governing law (named); social impact assessment; compensation; rehabilitation and resettlement; ethics of displacement",
builds:`<a href="#act13-q1">13.1 Alignment</a>`,leads:`15 Ethics`,
walk:{place:"Fields along the link road",sk:"ghat",why:["poor planning"],sees:"Along the planned link road's new raised alignment (13.1), survey pegs stand in three families' fields. Years ago, another road took land here without consultation; the families still remember."},
talk:[
["n","Pegs among the wheat; at the field's edge, an old couple watches, silent."],
["d","The road will help the whole town. And it takes their fields."],
["v","Public works need land, and land is people's living. The law requires that the purpose be public, that the social impact be assessed, that owners and those who depend on the land be heard, and that compensation and rehabilitation be fair. The engineer's part is to take as little as needed and to tell the truth about it."],
["d","Then the alignment itself is an ethical choice."],
["v","Often the first one."]],
feeling:`<p>Land acquisition lets the state take private land for public purposes with fair compensation. In India the governing law is the Right to Fair Compensation and Transparency in Land Acquisition, Rehabilitation and Resettlement Act, 2013. Its text is not on disk, so its provisions are not quoted here; the process it establishes includes social impact assessment, public hearing, notifications, consent requirements for certain projects, compensation and rehabilitation and resettlement.</p>`,
voice:{who:"The wheat field speaks",text:`<p>I have fed this family for four generations. If the road must cross me, let it cross the narrowest part, and let them be paid and resettled as the law requires, not as is convenient.</p>`},
theory:`<h4>Process (as established practice; statute named, not quoted)</h4>
<ol><li>Identify the public purpose and minimum land needed (alternative alignments).</li>
<li>Social impact assessment with public hearing; expert appraisal.</li>
<li>Preliminary notification; objections and hearing.</li>
<li>Declaration; rehabilitation and resettlement scheme.</li>
<li>Award of compensation (market value with additional amounts as the law provides), possession after payment.</li></ol>
<h4>Engineering responsibilities</h4>
<p>Choose alignments that minimise displacement; accurate land surveys and records (Act 2); transparent communication; avoid fragmenting holdings; provide access to severed plots; restore livelihoods.</p>
<p class="trap"><b>Exam traps.</b> Social impact assessment precedes acquisition. Rehabilitation and resettlement are part of the process, not optional.</p>`,
solved:[],
apply:`<div class="apply">
<p><span class="tag rec">Good practice</span>Consult early; publish alignments and land schedules; compensate before possession; monitor resettlement outcomes.</p>
<p><span class="tag acad">Academic simplification</span>No PW source and no statute text on disk: provisions are described generally; consult the Act and state rules.</p></div>`,
code:[],
stops:`The field does not "remember"; the family does, and their trust depends on how the process is carried out.`,
practice:[
{level:"basic",q:"The current central law on land acquisition in India is of the year:",o:["1894","1984","2013","2020"],a:2,w:"RFCTLARR Act, 2013 (replaced the 1894 Act)."},
{level:"basic",q:"Social impact assessment is carried out:",o:["After possession","Before acquisition","Only for private projects","Never"],a:1,w:"Early."},
{level:"pre",q:"An engineer can reduce displacement mainly by:",o:["Ignoring objections","Choosing alignments and designs that need less land","Faster acquisition","Higher speed design"],a:1,w:"Design choice."},
{level:"pre",q:"Rehabilitation and resettlement aim to:",o:["Pay only for land","Restore the livelihoods of affected people","Speed construction","Avoid hearings"],a:1,w:"Beyond compensation."},
{level:"pre",q:"Possession of acquired land should be taken:",o:["Before any notice","After compensation is paid","Without hearing","At random"],a:1,w:"Due process."},
{level:"main",ar:true,q:"Assertion (A): Alignment selection has ethical consequences. Reason (R): It determines whose land and livelihoods are affected.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"Act 15."}],
remember:["RFCTLARR Act 2013 (named).","SIA → notification → hearing → declaration → R&R → award → possession.","Minimise land; consult; compensate before possession.","Accurate land records (Act 2).","Ethics (Act 15)."],
formulas:[],
sources:["No PW source; statute named only (text not on disk)"]
});

NAGAR.q(14,{
t:"Why did the scaffold give way?",short:"Labour safety and welfare",
sub:"Hazards on construction sites; safety management and PPE; scaffolding, excavation, electrical and machinery safety; demolition safety (IS 4130); welfare; accident investigation",
builds:`<a href="#act14-q1">14.1 Temporary works</a>`,leads:`<a href="#act14-q11">14.11 Design and safety</a>`,
walk:{place:"The hall's east wall",sk:"scaffold",why:["poor engineering","corruption"],sees:"Beside the hall's east wall, a bamboo scaffold lies collapsed, its lashings rotten, its base on loose fill. A mason fell three metres; there was no guardrail, no helmet, and no one had inspected the scaffold since it was put up."},
talk:[
["n","Broken bamboo on the ground; a dented helmet that was never worn hangs on a nail."],
["d","He lived. He could have died."],
["v","Falls from height are the commonest killers on building sites. Every one is preventable: a scaffold designed and inspected, on firm footing, with guardrails and toe boards; helmets and harnesses worn; and a supervisor whose job is to stop work when it is unsafe."],
["d","Safety is designed, like everything else."],
["v","And practised every day."]],
feeling:`<p>Construction is among the most hazardous industries: falls, falling objects, excavation collapse, electrocution, machinery, and demolition. Safety management identifies hazards, assesses risks, and controls them in order: eliminate, substitute, engineer, administer, protect (PPE). Welfare provisions (drinking water, toilets, first aid, shelter, crèches) are part of the duty to workers.</p>`,
voice:{who:"The fallen scaffold speaks",text:`<p>I was tied with old rope on loose soil, and nobody looked at me again. When the mason leaned, I let go. Build me firm, inspect me daily, rail my edges.</p>`},
theory:`<h4>Hazards and controls</h4>
<ul class="plain"><li>Falls: guardrails, toe boards, safety nets, harnesses; edge protection; covered openings.</li>
<li>Scaffolds: designed for loads; base plates on firm ground; bracing and ties; inspection before use and after weather.</li>
<li>Excavations: battering or shoring beyond about 1.5 m depth; spoil away from edges; safe access; dewatering.</li>
<li>Electrical: isolation, earthing, residual-current devices; overhead line clearances. Machinery: guards, trained operators, banksmen.</li>
<li>Hierarchy of control: elimination, substitution, engineering controls, administrative controls, PPE.</li></ul>
<h4>Demolition (IS 4130, text on disk)</h4>
<p>Survey before demolition; disconnect services; barricades and signs; sequence from the top down; no overloading of floors with debris; protective equipment.</p>
<h4>Welfare and investigation</h4>
<p>Drinking water, sanitation, first aid, shelter, crèche (as provided by the relevant building workers' laws, named only). Accident investigation: facts, root causes, corrective actions; near-miss reporting; safety statistics (frequency and severity rates).</p>
<p class="trap"><b>Exam traps.</b> PPE is the last line of defence, not the first. Demolition proceeds from the top downward.</p>`,
solved:[],
apply:`<div class="apply">
<p><span class="tag mand">Code requires</span>IS 4130:1991 for demolition (quoted below); building and other construction workers' legislation (named only).</p>
<p><span class="tag rec">Good practice</span>Daily toolbox talks; permit-to-work for high-risk tasks; scaffold tags; competent supervisors with authority to stop work.</p>
<p><span class="tag acad">Academic simplification</span>Thin PW coverage; principles from safety management practice.</p></div>`,
code:[{cite:"IS 4130:1991, cl. 4.1, 4.2 (text on disk)",kind:"mandatory",text:`<p>4.1: "On every demolition job, danger signs shall be conspicuously posted all around the structure and all doors and openings giving access to the structure shall be kept barricaded or manned except during the actual passage of workmen or equipment. However, provision shall be made for at least two independent exits for escape of workmen during any emergency." 4.2: "During nights, red lights shall be placed on or about all the barricades."</p>`}],
stops:`The scaffold did not "let go"; its lashings and base failed under load because neither was designed nor inspected.`,
practice:[
{level:"basic",q:"The last line of defence in the hierarchy of controls:",o:["Elimination","Engineering controls","PPE","Substitution"],a:2,w:"After other measures."},
{level:"basic",q:"Demolition of a building generally proceeds:",o:["From the bottom up","From the top down","Randomly","Middle first"],a:1,w:"Stability."},
{level:"pre",q:"Toe boards on scaffolds prevent:",o:["Electrocution","Objects falling from the platform","Collapse","Fire"],a:1,w:"Falling tools."},
{level:"pre",q:"Per IS 4130, every demolition site should have at least:",o:["One exit","Two independent exits for emergencies","No barricades","Night work only"],a:1,w:"cl. 4.1.",src:"IS 4130:1991 cl. 4.1"},
{level:"pre",q:"The most common cause of fatal accidents in building construction:",o:["Noise","Falls from height","Dust","Heat"],a:1,w:"Worldwide."},
{level:"main",ar:true,q:"Assertion (A): Near misses should be reported and investigated. Reason (R): They reveal hazards before they cause injury.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"Heinrich's pyramid."}],
remember:["Hierarchy: eliminate → substitute → engineer → administer → PPE.","Falls: guardrails, toe boards, harnesses, nets.","Excavations: shore or batter; spoil back from edges.","IS 4130: barricades, signs, two exits, top-down.","Welfare and accident investigation."],
formulas:[],
sources:["PW; Design, Drawing and Safety; Safety 01–03 (class notes)","IS 4130:1991 (text on disk)"]
});

NAGAR.q(14,{
t:"How does an idea become a drawing a mason can build?",short:"Design, drawing and safety principles",
sub:"The engineering design process; drawing conventions, scales, projections (orthographic, isometric), sections, development of surfaces; CAD and BIM; safety by design",
builds:`<a href="#act2-q6">2.6 Maps</a>`,leads:`<a href="#act14-q12">14.12</a>`,
walk:{place:"The hall's drawing set",sk:"map",why:["poor engineering"],sees:"The hall's original drawings were a single plan with no sections, no dimensions to the steel, and two contradictory elevations. Each mason built from a different sheet."},
talk:[
["n","A torn drawing sheet, coffee rings over its only plan."],
["d","They built from this?"],
["v","And guessed the rest. A drawing set is the design's language: plans, elevations and sections in projection, to scale, dimensioned, with notes and schedules, all consistent. If the drawing is unclear, the building will be wrong."],
["d","So drawing is engineering communication."],
["v","And designing for safety starts on the drawing board."]],
feeling:`<p>Design moves from need to concept, analysis, detailed design and documentation, with iteration and checking at each step. Drawings communicate the design unambiguously: orthographic projections (plan, elevation, section) in first- or third-angle convention, to scale, with standard symbols. CAD and building information modelling keep the drawings consistent. Safety in design removes hazards before construction.</p>`,
voice:{who:"The torn drawing speaks",text:`<p>I was one sheet asked to say everything. My two elevations disagreed and I had no section. Each mason heard a different story from me. Draw me whole.</p>`},
theory:`<h4>Design process</h4>
<p>Identify need → define the problem and requirements → conceptual design and alternatives → analysis and evaluation → detailed design → documentation → review and iteration; human factors, aesthetics, sustainability, constructability, maintainability.</p>
<h4>Drawing</h4>
<p>Line types; lettering; scales (full, reduced, enlarged; RF); dimensioning rules; orthographic projection (first-angle, used in India and Europe; third-angle in North America); sectional views; isometric and oblique pictorials; development of surfaces (prisms, cylinders, cones) for sheet-metal and formwork; building drawing conventions and symbols; structural detailing (bar marks, schedules).</p>
<h4>CAD, BIM and safety in design</h4>
<p>2-D CAD, 3-D modelling, BIM (coordinated model with quantities and schedules, clash detection). Safety by design: design out falls (parapets, anchor points), consider maintenance access, sequence of erection.</p>
<p class="trap"><b>Exam traps.</b> In first-angle projection the top view lies below the front view. Isometric scale is about 0.816 of true length.</p>`,
solved:[],
apply:`<div class="apply">
<p><span class="tag rec">Good practice</span>Complete, coordinated drawing sets before tender; drawing registers and revisions; BIM clash checks.</p>
<p><span class="tag acad">Academic simplification</span>General studies level.</p></div>`,
code:[],
stops:`The drawing did not "tell different stories"; its inconsistencies left each reader to fill gaps differently.`,
practice:[
{level:"basic",q:"In first-angle projection, the top view is placed:",o:["Above the front view","Below the front view","Left of it","Right of it"],a:1,w:"India uses first angle."},
{level:"basic",q:"Isometric scale is about what fraction of true length?",o:["0.5","0.707","0.816","1.0"],a:2,w:"√(2/3)."},
{level:"pre",q:"Development of surfaces is used for:",o:["Making patterns for sheet metal and formwork","Levelling","Traversing","Estimating"],a:0,w:"Unfolding."},
{level:"pre",q:"BIM enables:",o:["Only 2-D drafting","Coordinated models with clash detection and quantities","Only rendering","Only cost"],a:1,w:"Information model."},
{level:"pre",q:"The first step in the design process:",o:["Detailed drawing","Identifying the need","Analysis","Construction"],a:1,w:"Problem definition."},
{level:"main",ar:true,q:"Assertion (A): Hazards are best removed at the design stage. Reason (R): Changes on paper cost far less than changes on site and can eliminate the hazard entirely.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"Safety in design."}],
remember:["Design: need → concept → analysis → detail → document → review.","First-angle: top view below front.","Isometric 0.816.","Development of surfaces.","CAD/BIM; safety in design."],
formulas:[],
sources:["PW; Design, Drawing and Safety; Engineering Design 01–02 (class notes)"]
});

NAGAR.q(14,{
t:"How do we finish the hall, on time and honestly?",short:"Project management",
sub:"Project phases; scope, time, cost, quality, risk and procurement management; stakeholders; financing; earned value",
builds:`<a href="#act14-q2">14.2</a>, <a href="#act14-q8">14.8</a>`,leads:`15 Citizenship`,
walk:{place:"The finished hall",sk:"hospital",why:["poor planning"],sees:"The hall, at last, has its roof. On the office wall hang the network, the cost curve, the quality charts and the safety register: the first project in Tripura that kept them all."},
talk:[
["n","The hall's office: charts on every wall."],
["d","Schedule, cost, quality, safety. Is that all of management?"],
["v","Add scope, risk, people and communication. And measure progress honestly: not only money spent, but work done for it. Earned value tells you, in one comparison, whether you are late and whether you are over budget."],
["d","So the hall's truth is in three numbers."],
["v","Planned value, earned value and actual cost."]],
feeling:`<p>Project management brings together scope, time, cost, quality, resources, risk, procurement, communication and stakeholders across the project's phases. Earned value management compares the budgeted value of work scheduled (PV), the budgeted value of work actually done (EV) and its actual cost (AC) to measure schedule and cost performance and forecast the final cost.</p>`,
voice:{who:"The finished hall speaks",text:`<p>I took twice as long as I should have the first time, and then I was finished in a season. The difference was not the bricks. It was the plan, the records and the honesty.</p>`},
theory:`<h4>Knowledge areas</h4>
<p>Integration, scope (WBS), schedule (networks, 14.2), cost (estimates, budgets), quality (14.7), resources, communications, risk (identify, analyse, respond: avoid, transfer, mitigate, accept), procurement (14.6), stakeholders. Phases: initiating, planning, executing, monitoring and controlling, closing.</p>
<h4>Earned value</h4>
<div class="eq">SV = EV − PV<br>CV = EV − AC<br>SPI = EV/PV<br>CPI = EV/AC<br>EAC = BAC/CPI (if trends continue)</div>
<h4>Financing</h4>
<p>Budgetary support, loans, bonds, public–private partnerships (14.6), viability gap funding; project appraisal (14.8).</p>
<p class="trap"><b>Exam traps.</b> SPI or CPI below 1 means behind schedule or over budget. EV is the budgeted cost of work performed, not the amount spent.</p>`,
solved:[
{t:"The hall's earned value at month 6",level:"main",given:"Budget at completion BAC = Rs 100 lakh; planned value at month 6 PV = 50; earned value EV = 40; actual cost AC = 45.",req:"SPI, CPI, estimate at completion.",assume:"Current cost performance continues.",eq:"SPI = EV/PV<br>CPI = EV/AC<br>EAC = BAC/CPI",rows:[["SPI","40/50","0.80 (behind schedule)"],["CPI","40/45","0.89 (over budget)"],["EAC","100/0.889","Rs 112.5 lakh"]],answer:"20 % behind schedule, 11 % over budget; heading for Rs 112.5 lakh unless corrected.",meaning:"Found at month 6, this can still be fixed; found at the end, it is history.",mistakes:"Comparing AC with PV directly."}],
apply:`<div class="apply">
<p><span class="tag rec">Good practice</span>Monthly earned-value reports; risk registers; stakeholder communication; lessons-learned at closure.</p>
<p><span class="tag acad">Academic simplification</span>Assumes reliable measurement of percent complete.</p></div>`,
code:[],
stops:`The hall's "honesty" is a recorded fact: measured progress compared with plan and cost.`,
practice:[
{level:"basic",q:"CPI =",o:["EV/PV","EV/AC","AC/EV","PV/AC"],a:1,w:"Cost performance."},
{level:"basic",q:"SPI < 1 means:",o:["Ahead of schedule","Behind schedule","Under budget","Over budget"],a:1,w:"Less work than planned."},
{level:"pre",q:"Transferring a risk to an insurer is a risk response called:",o:["Avoidance","Transfer","Mitigation","Acceptance"],a:1,w:"Insurance, contracts."},
{level:"pre",q:"Earned value is:",o:["Actual cost","Budgeted cost of work performed","Planned cost","Final cost"],a:1,w:"BCWP."},
{level:"pre",q:"The project phase in which performance is measured against the plan:",o:["Initiating","Monitoring and controlling","Closing","Planning"],a:1,w:"Control."},
{level:"main",ar:true,q:"Assertion (A): Earned value analysis integrates scope, schedule and cost. Reason (R): It compares planned and earned value of work with its actual cost.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"Single framework."}],
remember:["Phases: initiate, plan, execute, monitor & control, close.","Knowledge areas incl. risk, procurement, stakeholders.","SV = EV − PV; CV = EV − AC; SPI, CPI.","EAC = BAC/CPI.","Risk responses: avoid, transfer, mitigate, accept."],
formulas:[["SPI","EV/PV"],["CPI","EV/AC"],["EAC","BAC/CPI"]],
relief:"The hall stands finished: its site was laid out, its network kept, its cubes charted, its bills measured, its scaffold railed, its contract honest, its land fairly taken. On opening day, without a word, the mason who fell walks in on his own feet, looks up at the roof he helped build, and sits in the front row.",
blessing:"Kubera, keeper of wealth, and Gaṇeśa, remover of obstacles: what is honestly accounted is completed.",
sources:["PW; Project Management (GS) (class notes, practice sheet)","Numbers in qa/act14_checks.py"]
});
