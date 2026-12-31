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
theory:`<p>This part is for looking things up. The lesson above goes from the cubes to the store and the machines.</p>
<h4>Watching the work ([[xbar]])</h4>
<div class="eq">averages: x̿ ± A₂R̄<br>ranges: D₃R̄ to D₄R̄<br>share of bad ones: p̄ ± 3√[p̄(1 − p̄)/n]<br>faults: c̄ ± 3√c̄</div>
<p>x̿ is the average of all averages, R̄ the average range, n the size of a sample. A₂, D₃ and D₄ stand in tables; for five cubes they're 0.577, 0 and 2.11.</p>
<h4>Taking samples ([[oc147]])</h4>
<p>The seller's risk: a good load is sent back. The buyer's risk: a bad one is kept. AQL: a share of bad ones that should nearly always pass. LTPD: one that should nearly never pass.</p>
<h4>Store and machines</h4>
<div class="eq">best order: EOQ = √(2DS/H)<br>reliability: R = e<sup>−t/MTBF</sup></div>
<p>D is the need of a year, S the cost of one order, H the cost of storing one for a year.</p>
<h4>Quality as a whole</h4>
<p>Plan, do, check, act (Deming). ISO 9001 for certificates, 14001 environment, 45001 safety. Six sigma: 3.4 bad ones in a million. For concrete IS 456, clauses 15 and 16, says how many cubes and what they must reach.</p>
<p class="trap"><b>Where people slip in the exam.</b> Control limits come from the process, tolerance limits from the drawing. Six points in a row that fall are a warning, even inside the limits. And at the best order both costs are equal.</p>`,
solved:[
{t:"Watching the concrete",level:"main",given:"Five cubes a day. The average of all is 25.3 N/mm², the average range 4.0. A₂ = 0.577.",req:"Between which limits the daily average should lie.",assume:"The first weeks were normal.",eq:"x̿ ± A₂R̄",
rows:[["<b>Upper limit</b> ([[xbar]])","25.3 + 0.577 × 4.0","27.6 N/mm²"],["<b>Lower limit</b>","25.3 − 0.577 × 4.0","23.0 N/mm²"]],
answer:"23.0 to 27.6 N/mm².",meaning:"On day 13 the average lies below 23. Stop, and look for what has changed.",mistakes:"People compare each single cube with these limits. They're made for averages of five."},
{t:"How much cement in one order?",level:"basic",given:"12 000 bags a year. An order costs 500 rupees, storing a bag for a year 20.",req:"The best order, how often, and the cost.",assume:"The cement is used evenly.",eq:"EOQ = √(2DS/H)<br>C = √(2DSH)",
rows:[["<b>Best order</b> ([[eoq]])","√(2 × 12 000 × 500/20)","775 bags"],["<b>Orders in a year</b>","12 000/775","15.5, one every 3 to 4 weeks"],["<b>Cost of ordering and storing</b>","√(2 × 12 000 × 500 × 20)","Rs 15 500"]],
answer:"775 bags, about 15 times a year.",meaning:"With 1500 bags at a time you'd pay 19 000 rupees, and the lowest bags get hard.",mistakes:"People order a whole year at once, because then the lorry comes only once."},
{t:"When does the mixer break down?",level:"basic",given:"4000 hours, five breakdowns.",req:"The average time between two, and the chance to get through 200 hours.",assume:"The breakdowns come by chance.",eq:"MTBF = T/n<br>R = e<sup>−t/MTBF</sup>",
rows:[["<b>Average time</b>","(4000 hours)/5","800 hours"],["<b>Chance for 200 hours</b>","t/MTBF = 200/800 = 0.25; e<sup>−0.25</sup>","0.78"]],
answer:"800 hours, 78 %.",meaning:"One time in five it stops during the next 200 hours. So have a second one near when you cast a slab.",mistakes:"People think that it surely runs for 800 hours. The chance for that is only 37 %."}],
apply:`<div class="apply">
<p><span class="tag rec">Good practice</span>Draw the cubes into a chart, don't only file them. Let somebody from outside test now and then. Write a plan beforehand: what is tested, how often, by whom.</p>
<p><span class="tag acad">Academic simplification</span>The limits assume a bell curve and samples that don't depend on each other.</p></div>`,
code:[],
stops:`The mould does not "hold the truth" by itself; sampling at a planned frequency gives statistical evidence about the whole pour.`,
practice:[
{level:"basic",q:"EOQ =",o:["√(DS/H)","√(2DS/H)","2DS/H","DS/2H"],a:1,w:"Wilson."},
{level:"basic",q:"A p-chart controls:",o:["Mean","Range","Fraction defective","Number of defects per unit"],a:2,w:"Attributes."},
{level:"pre",q:"Six sigma quality corresponds to about:",o:["3.4 defects per million","1 per thousand","1 per hundred","0"],a:0,w:"With 1.5σ shift."},
{level:"pre",q:"The bathtub curve's flat middle portion represents:",o:["Infant mortality","Useful life with constant failure rate","Wear-out","Repair"],a:1,w:"Random failures."},
{level:"pre",q:"In acceptance sampling, the producer's risk is:",o:["Accepting a bad lot","Rejecting a good lot","No risk","Measurement error"],a:1,w:"α."},
{level:"main",ar:true,q:"Assertion (A): At the economic order quantity, annual ordering cost equals annual holding cost. Reason (R): Total cost is minimised where the two opposing costs are equal for this model.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"EOQ property."}],
remember:["Chart: average ± A₂R̄. Outside: stop. Six falling in a row: look.", "Control limits come from the work, tolerances from the drawing.", "Best order √(2DS/H). There ordering and storing cost the same.", "MTBF = hours/breakdowns, R = e^(−t/MTBF).", "Plan, do, check, act.", "In a row multiply R, side by side multiply 1 − R."],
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
theory:`<p>This part is for looking things up. The lesson above compares two roofs.</p>
<h4>Money at different times ([[worth]])</h4>
<p>With q = 1 + i. P is today, F later, A each year:</p>
<div class="eq">F = Pq<sup>n</sup><br>P = F/q<sup>n</sup><br>A = P × iq<sup>n</sup>/(q<sup>n</sup> − 1)<br>A = F × i/(q<sup>n</sup> − 1)<br>for ever: P + A/i</div>
<p>If interest is added c times a year, the true rate is (1 + i/c)<sup>c</sup> − 1.</p>
<h4>Comparing</h4>
<p>Value today, cost of one year, benefit/cost above 1, rate of return (where the value today is 0), payback time, break-even Q₀ = F/(S − C).</p>
<h4>Losing value ([[deprec148]])</h4>
<ul class="plain"><li>The same each year: (C − S)/n.</li>
<li>A fixed share: 1 − (S/C)<sup>1/n</sup>. Double: 2/n.</li>
<li>By years left: in the year t (C − S)(n − t + 1)/[n(n + 1)/2].</li>
<li>Savings book: the same sum with interest.</li></ul>
<p>Here C is the price, S what's left at the end, n the years.</p>
<p class="trap"><b>Where people slip in the exam.</b> Things that last differently long are compared by the cost of a year. For months take i/12 and 12n. And money that's already spent doesn't count any more.</p>`,
solved:[
{t:"What is it worth today?",level:"basic",given:"(a) 10 lakh in 10 years at 8 %. (b) A shrine costs 100 lakh and 5 lakh every year for ever, 8 %.",req:"(a) The value today. (b) What must be there on the first day.",assume:"Interest is added once a year.",eq:"P = F/(1 + i)<sup>n</sup><br>K = P + A/i",
rows:[["<b>(a)</b> ([[worth]])","10/1.08<sup>10</sup>","4.63 lakh"],["<b>(b) To feed the yearly 5 lakh</b>","5/0.08","62.5 lakh"],["<b>(b) With the building</b>","100 + 62.5","162.5 lakh"]],
answer:"4.63 lakh, 162.5 lakh.",meaning:"Money for ever isn't endless money. Its interest does the work.",mistakes:"In (b) people multiply 5 by many years. The interest makes it much less."},
{t:"Paying back a loan",level:"pre",given:"50 lakh at 10 %, 10 equal payments, one each year.",req:"The yearly payment.",assume:"The first payment comes after a year.",eq:"A = P × iq<sup>n</sup>/(q<sup>n</sup> − 1)<br>q = 1 + i",
rows:[["<b>Growth in 10 years</b>","1.10<sup>10</sup>","2.594"],["<b>Factor</b>","0.10 × 2.594/(2.594 − 1)","0.1627"],["<b>Payment</b>","50 lakh × 0.1627","8.14 lakh a year"]],
answer:"8.14 lakh a year.",meaning:"In all 81 lakh, so 31 lakh of interest.",mistakes:"People divide 50 by 10 and add 10 %. That's 5.5, and the bank would be cheated."},
{t:"What is the machine still worth?",level:"pre",given:"10 lakh new, 1 lakh after 5 years.",req:"The loss in the first two years by years left, and the fixed share.",assume:"5 + 4 + 3 + 2 + 1 = 15 parts.",eq:"D<sub>t</sub> = (C − S)(n − t + 1)/[n(n + 1)/2]<br>r = 1 − (S/C)<sup>1/n</sup>",
rows:[["<b>First year:</b> 5 of 15 parts","(10 lakh − 1 lakh) × 5/15","3.0 lakh"],["<b>Second year:</b> 4 of 15","(10 lakh − 1 lakh) × 4/15","2.4 lakh"],["<b>Fixed share</b>","1 − (1/10)<sup>1/5</sup>","36.9 %"]],
answer:"3.0 and 2.4 lakh, 36.9 % each year.",meaning:"Both take much at first, as a car really does ([[deprec148]]).",mistakes:"People take 5/15 of the full 10 lakh. What's left at the end isn't lost."},
{t:"Is it worth it, and from when?",level:"basic",given:"(a) Gains of 150 and costs of 120 lakh, both in today's money. (b) A block machine costs 2 lakh a year, a block costs 300 and sells for 500.",req:"(a) Benefit/cost. (b) The number of blocks.",assume:"All blocks are sold. B is what it brings. In the second line F is the fixed cost, S the price and C the cost of one block.",eq:"n = B/C<br>Q₀ = F/(S − C)",
rows:[["<b>(a)</b>","(150 lakh)/(120 lakh)","1.25 > 1 ✓"],["<b>(b)</b>","(Rs 200 000)/(Rs 500 − Rs 300)","1000 blocks"]],
answer:"1.25, and 1000 blocks.",meaning:"From block 1001 on it earns 200 rupees with each.",mistakes:"In (b) people divide by 500. The first 300 are gone for sand and cement."}],
apply:`<div class="apply">
<p><span class="tag rec">Good practice</span>For public buildings compare the whole life, with repairs. Try two other interest rates and say how close it is.</p>
<p><span class="tag acad">Academic simplification</span>We took the same interest all the time and no rise in prices.</p></div>`,
code:[],
stops:`The roof does not "cost dear to keep" by nature; its repeated replacement cash flows, discounted, add up to more than the dearer roof's single cost.`,
practice:[
{level:"basic",q:"Present worth of F due in n years at rate i:",o:["F(1 + i)ⁿ","F/(1 + i)ⁿ","F/i","Fi"],a:1,w:"Discounting."},
{level:"basic",q:"Capitalised cost of a perpetual work:",o:["P","A/i","P + A/i","P × i"],a:2,w:"Infinite life."},
{level:"pre",q:"Straight-line depreciation for C = 12, S = 2, n = 5:",o:["2","2.4","2.5","1"],a:0,w:"(C − S)/n = (12 − 2)/5 = 2 a year."},
{level:"pre",q:"A project is economically acceptable if B/C is:",o:["< 1","= 0","> 1","Negative"],a:2,w:"Benefits exceed costs."},
{level:"pre",q:"The internal rate of return is the rate at which:",o:["Benefits are maximum","Present worth is zero","Costs are minimum","Depreciation is zero"],a:1,w:"Definition."},
{level:"main",ar:true,q:"Assertion (A): A cheaper option can be more expensive over its life. Reason (R): Repeated replacement and maintenance costs, discounted, may exceed the higher first cost of a durable option.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"Life-cycle cost."}],
remember:["F = P(1 + i)^n, and back.", "Each year: A = P i q^n/(q^n − 1), q = 1 + i.", "For ever: P + A/i.", "Different lives: compare the cost of one year.", "Benefit/cost above 1. Break-even Q₀ = F/(S − C).", "What's spent is spent. Only look forward."],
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
theory:`<p>This part is for looking things up. The lesson above asks whether the field has to be taken at all.</p>
<h4>The steps (law of 2013)</h4>
<ol><li>Is it for everyone, and is there a line that takes less?</li><li>Study of what it does to the people, with a hearing.</li><li>Announcement, and time for objections.</li><li>Decision, with a plan for new homes and work.</li><li>Award and payment. Only then the land.</li></ol>
<h4>The money</h4>
<p>In the country two to four times the market price, in a town twice. For a private company 80 % of the families must agree, for a company together with the state 70 %.</p>
<h4>The engineer</h4>
<p>Look for the line that takes least, measure exactly, don't cut fields into useless pieces, leave a way to every rest, and tell the truth. Land pooling: all give a share and get a better piece back.</p>
<p class="trap"><b>Where people slip in the exam.</b> The study comes before the taking, not after it. Also those who only work on the land must be asked. And the money comes before the machine.</p>`,
solved:[
{t:"Through the field or around it?",level:"basic",given:"The straight line takes 0.6 ha of a field, worth 20 lakh for a hectare, paid at 4 times its price. It also leaves a corner of 0.2 ha that nobody can plough. The line along the edge is 140 m longer, takes 0.2 ha, and the road costs 1 crore for a kilometre.",req:"What each one costs more.",assume:"The useless corner must be paid too. A is the land taken, p its price, L the extra length, r the price of the road.",eq:"K = 4 × A × p + L × r",
rows:[["<b>Straight:</b> land and corner","(0.6 ha + 0.2 ha) × 20 lakh for a hectare × 4","64 lakh"],["<b>Along the edge:</b> land","0.2 ha × 20 lakh for a hectare × 4","16 lakh"],["<b>Along the edge:</b> longer road","1 crore = 100 lakh; 0.140 km × 100 lakh for a km","14 lakh"],["<b>Together</b> ([[fields]])","16 + 14","30 lakh"]],
answer:"64 against 30 lakh. The longer way is cheaper.",meaning:"And a family keeps its field. That isn't in the sum.",mistakes:"People compare only the metres of road."}],
apply:`<div class="apply">
<p><span class="tag rec">Good practice</span>Talk to people before the first peg. Hang the map in the village. Pay before the machine comes, and look a year later how they live.</p>
<p><span class="tag acad">Academic simplification</span>The rules are told here in short. For a real case read the Act and those of your state.</p></div>`,
code:[],
stops:`The field does not "remember"; the family does, and their trust depends on how the process is carried out.`,
practice:[
{level:"basic",q:"The current central law on land acquisition in India is of the year:",o:["1894","1984","2013","2020"],a:2,w:"RFCTLARR Act, 2013 (replaced the 1894 Act)."},
{level:"basic",q:"Social impact assessment is carried out:",o:["After possession","Before acquisition","Only for private projects","Never"],a:1,w:"Early."},
{level:"pre",q:"An engineer can reduce displacement mainly by:",o:["Ignoring objections","Choosing alignments and designs that need less land","Faster acquisition","Higher speed design"],a:1,w:"Design choice."},
{level:"pre",q:"Rehabilitation and resettlement aim to:",o:["Pay only for land","Restore the livelihoods of affected people","Speed construction","Avoid hearings"],a:1,w:"Beyond compensation."},
{level:"pre",q:"Possession of acquired land should be taken:",o:["Before any notice","After compensation is paid","Without hearing","At random"],a:1,w:"Due process."},
{level:"main",ar:true,q:"Assertion (A): Alignment selection has ethical consequences. Reason (R): It determines whose land and livelihoods are affected.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"Act 15."}],
remember:["First ask whether you have to take it at all.", "Study, hearing, announcement, objections, award, payment, land.", "Country 2 to 4 times the market price, town twice.", "Ask also those who only work there.", "Pooling: everyone gives a little and gets a better piece back."],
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
theory:`<p>This part is for looking things up. The lesson above asks why the mason fell.</p>
<h4>In which order to protect</h4>
<p>Take the danger away → something less dangerous → a barrier → rules → helmet and belt.</p>
<h4>The great dangers</h4>
<ul class="plain"><li>Falls: railing at 1 m and halfway, toe board, closed floor, net, belt.</li>
<li>Scaffold ([[scaffold]]): plates on firm ground, ties, braces, checked every 7 days and after storms.</li>
<li>Trenches: from 1.5 m on support them or slope them, keep the earth away from the edge, a ladder to get out.</li>
<li>Electricity: a switch that cuts off at once (RCD), dry cables, away from overhead wires.</li>
<li>Machines: someone who guides them backward. Fire: two ways out.</li></ul>
<h4>Taking down (IS 4130)</h4>
<p>Turn off gas, water and power, fence it in, go from the top down, two ways out, don't pile rubble on the floors.</p>
<h4>Counting accidents</h4>
<div class="eq">frequency = accidents × 10⁶/hours worked<br>severity = days lost × 10⁶/hours worked</div>
<p class="trap"><b>Where people slip in the exam.</b> Helmet and belt are the last line, not the first. A house is taken down from the top. And look whether a question counts by a million hours or by 100 000.</p>`,
solved:[
{t:"How safe is the site?",level:"basic",given:"60 people, 8 hours a day, 300 days. Three accidents, 45 days lost.",req:"Frequency and severity for a million hours.",assume:"Everybody worked all days. H is all hours worked, n the accidents, d the days lost.",eq:"F = n × 10⁶/H<br>S = d × 10⁶/H",
rows:[["<b>Hours worked</b>","60 × 8 × 300","144 000 hours"],["<b>Frequency</b>","3 × 1 000 000/144 000","20.8 accidents"],["<b>Severity</b>","45 × 1 000 000/144 000","312 days"]],
answer:"20.8 accidents and 312 lost days in a million hours.",meaning:"Now you can compare it with a site ten times as large.",mistakes:"People compare three accidents here with five there. The other site had 600 people."}],
apply:`<div class="apply">
<p><span class="tag mand">Code requires</span>IS 4130 for taking houses down, IS 4014 for scaffolds, IS 3764 for trenches. The law for building workers asks for water, toilets, first aid and a place for small children.</p>
<p><span class="tag rec">Good practice</span>Talk for five minutes every morning about the day's dangers. Hang a signed card on each scaffold. Give dangerous work only with a written permit.</p>
<p><span class="tag acad">Where it is simplified</span>One picture with five slices can't show a whole site. But it stops you from looking for one guilty person.</p></div>`,
code:[{cite:"IS 4130:1991, cl. 4.1, 4.2 (text on disk)",kind:"mandatory",text:`<p>4.1: "On every demolition job, danger signs shall be conspicuously posted all around the structure and all doors and openings giving access to the structure shall be kept barricaded or manned except during the actual passage of workmen or equipment. However, provision shall be made for at least two independent exits for escape of workmen during any emergency." 4.2: "During nights, red lights shall be placed on or about all the barricades."</p>`}],
stops:`The scaffold did not "let go"; its lashings and base failed under load because neither was designed nor inspected.`,
practice:[
{level:"basic",q:"The last line of defence in the hierarchy of controls:",o:["Elimination","Engineering controls","PPE","Substitution"],a:2,w:"After other measures."},
{level:"basic",q:"Demolition of a building generally proceeds:",o:["From the bottom up","From the top down","Randomly","Middle first"],a:1,w:"Stability."},
{level:"pre",q:"Toe boards on scaffolds prevent:",o:["Electrocution","Objects falling from the platform","Collapse","Fire"],a:1,w:"Falling tools."},
{level:"pre",q:"Per IS 4130, every demolition site should have at least:",o:["One exit","Two independent exits for emergencies","No barricades","Night work only"],a:1,w:"cl. 4.1.",src:"IS 4130:1991 cl. 4.1"},
{level:"pre",q:"The most common cause of fatal accidents in building construction:",o:["Noise","Falls from height","Dust","Heat"],a:1,w:"Worldwide."},
{level:"main",ar:true,q:"Assertion (A): Near misses should be reported and investigated. Reason (R): They reveal hazards before they cause injury.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"Heinrich's pyramid."}],
remember:["Take it away, replace it, fence it, rules, and last helmet and belt.", "Scaffold: plates, ties, braces, railing, toe board, checked every 7 days.", "Trench deeper than 1.5 m: support or slope.", "Take down from the top, with two ways out.", "Frequency = accidents × 10⁶/hours worked.", "Everyone may say stop."],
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
theory:`<p>This part is for looking things up. The lesson above goes from the first idea to the drawing.</p>
<h4>Designing</h4>
<p>What is it for? → what must it be able to do, in numbers → several ideas → compare and choose → calculate → details → drawings → look back.</p>
<h4>Drawing</h4>
<ul class="plain"><li>First angle (India): view from above below the front view. Third angle (America): above it ([[views]]).</li>
<li>Section: cut through, hatch what's cut.</li>
<li>Cone: circle, ellipse, parabola, hyperbola, by the angle of the cut ([[cones1411]]).</li>
<li>Unfolded: pipe πd wide, cone 360° × r/R ([[unfold1411]]).</li>
<li>Isometric: three directions at 120°, lengths × 0.816.</li>
<li>Paper: A0 = 1 m², each next one is half, sides 1 to √2.</li></ul>
<h4>With the computer</h4>
<p>CAD draws lines, BIM builds the house in the computer: plan, section, list of bricks and clashes come from one model. And think of those who will clean and repair it.</p>
<p class="trap"><b>Where people slip in the exam.</b> In first angle the view from above lies below. Never measure in a drawing, read the number. And R in the formula of the cone is the slanted side, not the height.</p>`,
solved:[
{t:"A roof cone from sheet metal",level:"basic",given:"A round roof over the well: 1.2 m across, 0.8 m high.",req:"The radius of the sheet and the angle to cut out.",assume:"No overlap.",eq:"R = √(r² + h²)<br>φ = 360° × r/R",
rows:[["<b>Slanted side</b>","√((0.6 m)² + (0.8 m)²)","1.00 m"],["<b>Angle of the sheet that you need</b> ([[unfold1411]])","360 × 0.6/1.00","216°"],["<b>What's cut out</b>","360 − 216","144°"],["<b>Check:</b> the arc is as long as the round edge","2π × 1.00 × 216/360 = 2π × 0.6","3.77 m ✓"]],
answer:"A disc of 1 m radius, 144° cut out.",meaning:"Leave 5 cm more on one side for the rivets.",mistakes:"People take the height 0.8 m for R. Then the roof is too small."}],
apply:`<div class="apply">
<p><span class="tag rec">Good practice</span>Finish all drawings and compare them with each other before the tender. Number every change. Show them to a mason.</p>
<p><span class="tag acad">Academic simplification</span>This is only a first look at drawing. The hand learns it by doing.</p></div>`,
code:[],
stops:`The drawing did not "tell different stories"; its inconsistencies left each reader to fill gaps differently.`,
practice:[
{level:"basic",q:"In first-angle projection, the top view is placed:",o:["Above the front view","Below the front view","Left of it","Right of it"],a:1,w:"India uses first angle."},
{level:"basic",q:"Isometric scale is about what fraction of true length?",o:["0.5","0.707","0.816","1.0"],a:2,w:"√(2/3) = 0.816."},
{level:"pre",q:"Development of surfaces is used for:",o:["Making patterns for sheet metal and formwork","Levelling","Traversing","Estimating"],a:0,w:"Unfolding."},
{level:"pre",q:"BIM enables:",o:["Only 2-D drafting","Coordinated models with clash detection and quantities","Only rendering","Only cost"],a:1,w:"Information model."},
{level:"pre",q:"The first step in the design process:",o:["Detailed drawing","Identifying the need","Analysis","Construction"],a:1,w:"Problem definition."},
{level:"main",ar:true,q:"Assertion (A): Hazards are best removed at the design stage. Reason (R): Changes on paper cost far less than changes on site and can eliminate the hazard entirely.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"Safety in design."}],
remember:["Several ideas first, then choose, then calculate.", "First angle: view from above below the front view.", "Unfolded cone: 360° × r/R, R the slanted side.", "Isometric × 0.816, 120° between the directions.", "A0 is 1 m², sides 1 to √2.", "Read the number, never measure the drawing."],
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
theory:`<p>This part is for looking things up. In the lesson above the student explains it.</p>
<h4>What belongs to it</h4>
<p>What is built, time (14.2), cost (14.5), quality (14.7), people, messages, risks, buying (14.6), and everyone it concerns. Begin, plan, do, watch, close.</p>
<h4>Three sums ([[evm]])</h4>
<div class="eq">SV = EV − PV<br>CV = EV − AC<br>SPI = EV/PV<br>CPI = EV/AC<br>EAC = BAC/CPI</div>
<p>PV: planned up to now. EV: what the finished work is worth at the prices of the plan. AC: what was paid. BAC: the whole budget. EAC: what it will cost in the end.</p>
<h4>Risks</h4>
<p>Points = chance × damage. Avoid, make smaller, pass on, accept. For good ones: use, make likelier, share.</p>
<h4>Money</h4>
<p>From the state, loans, bonds, or with a private firm (14.6). Whether it's worth it: chapter 14.8.</p>
<p class="trap"><b>Where people slip in the exam.</b> Both sums begin with EV. Below 1 or below 0 is bad. And EV isn't what you paid, it's what the work is worth.</p>`,
solved:[
{t:"The hall after six months",level:"main",given:"Whole budget 100 lakh for 12 months. Planned 50, earned 40, paid 45.",req:"How late, how dear, and where it ends.",assume:"It goes on like this.",eq:"SPI = EV/PV<br>CPI = EV/AC<br>EAC = BAC/CPI",
rows:[["<b>On time?</b> ([[evm]])","40/50","0.80: behind the plan"],["<b>Worth its money?</b>","40/45","0.89: too dear"],["<b>Cost at the end</b>","100/0.889","112.5 lakh"],["<b>Time at the end</b>","12/0.80","15 months"]],
answer:"20 % behind, 12.5 lakh too dear, three months late.",meaning:"In the sixth month you can still turn it round.",mistakes:"People compare 45 with 50 and are glad to have saved 5. But the work isn't there."}],
apply:`<div class="apply">
<p><span class="tag rec">Good practice</span>Make the three sums every month. Keep a list of risks and read it aloud. Write down at the end what you'd do differently.</p>
<p><span class="tag acad">Academic simplification</span>It only works if somebody honestly measures how much is finished.</p></div>`,
code:[],
stops:`The hall's "honesty" is a recorded fact: measured progress compared with plan and cost.`,
practice:[
{level:"basic",q:"CPI =",o:["EV/PV","EV/AC","AC/EV","PV/AC"],a:1,w:"Cost performance."},
{level:"basic",q:"SPI < 1 means:",o:["Ahead of schedule","Behind schedule","Under budget","Over budget"],a:1,w:"Less work than planned."},
{level:"pre",q:"Transferring a risk to an insurer is a risk response called:",o:["Avoidance","Transfer","Mitigation","Acceptance"],a:1,w:"Insurance, contracts."},
{level:"pre",q:"Earned value is:",o:["Actual cost","Budgeted cost of work performed","Planned cost","Final cost"],a:1,w:"BCWP."},
{level:"pre",q:"The project phase in which performance is measured against the plan:",o:["Initiating","Monitoring and controlling","Closing","Planning"],a:1,w:"Control."},
{level:"main",ar:true,q:"Assertion (A): Earned value analysis integrates scope, schedule and cost. Reason (R): It compares planned and earned value of work with its actual cost.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"Single framework."}],
remember:["Planned PV, earned EV, paid AC.", "SPI = EV/PV, CPI = EV/AC. Below 1 is bad.", "At the end: budget/CPI.", "Risk = chance × damage. Avoid, make smaller, pass on, accept.", "A project ends when the last list is empty and the lessons are written down."],
formulas:[["SPI","EV/PV"],["CPI","EV/AC"],["EAC","BAC/CPI"]],
relief:"The hall stands finished: its site was laid out, its network kept, its cubes charted, its bills measured, its scaffold railed, its contract honest, its land fairly taken. On opening day, without a word, the mason who fell walks in on his own feet, looks up at the roof he helped build, and sits in the front row.",
blessing:"Kubera, keeper of wealth, and Gaṇeśa, remover of obstacles: what is honestly accounted is completed.",
sources:["PW; Project Management (GS) (class notes, practice sheet)","Numbers in qa/act14_checks.py"]
});
