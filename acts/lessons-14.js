/* Guided lessons, Act 14: Construction management. Numbers as verified in qa/act14_checks.py. */
NAGAR.lesson(14,1,[
["v",`Everything is on site and nothing can happen. What's missing?`],
["d",`A plan. The materials are in each other's way.`],
["v",`Start before the site: what is the project, and is it worth doing? Feasibility: technical, financial, environmental, social. Then break the work into pieces you can manage.`],
["b",`WBS: project → stages → work packages → activities`],
["d",`Foundations, frame, roof, finishes, services, each with its own packages.`],
["v",`Then order them in time. The simplest tool is a bar chart. What can't it show?`],
["d",`Which bar depends on which. If one slips, I can't see what else slips.`],
["v",`That's why we need networks, next. And the site layout: follow a bag of cement from the gate. Where should it go?`],
["d",`From the gate to a dry, raised store, then to the mixer, close to water and sand, then to the work. Without crossing the trucks' path.`],
["v",`And the excavated soil?`],
["d",`Somewhere it won't block the next footing. Not where it was dumped.`],
["v",`Temporary works too: access roads, water and power, scaffolding, formwork, site offices, safety fencing. Plan the making of a building like the building itself.`]
]);
NAGAR.lesson(14,2,[
["v",`Six activities: A 4 weeks; B 6 after A; C 3 after A; D 5 after B and C; E 2 after C; F 3 after D and E. How long is the project?`],
["d",`Add them all? 23 weeks.`],
["v",`Some run in parallel. Walk forward: each activity starts when all its predecessors are done.`],
["b",`EF: A 4 · B 10 · C 7 · D max(10, 7) + 5 = 15 · E 9 · F max(15, 9) + 3 = 18 weeks`],
["d",`18. The longest chain decides it.`],
["v",`Now walk backward from 18: the latest each can finish without delaying the end.`],
["b",`critical path A–B–D–F (TF = 0) · C: TF 3, FF 0 · E: TF 6, FF 6, IF 3`],
["d",`C has three weeks of slack, but using any of it delays D's earliest start, so it has no free float.`],
["v",`Good distinction. Total float is shared along a chain; free float belongs to the activity alone. The steel order was on the critical path; the painting wasn't.`],
["v",`Now uncertainty. Each critical activity has an optimistic, most likely and pessimistic time.`],
["b",`te = (to + 4tm + tp)/6 · σ² = ((tp − to)/6)² · Te = 18, σ = 1.20 weeks`],
["b",`Z = (20 − 18)/1.20 = 1.66 → P ≈ 95 %`],
["d",`A 95 % chance of finishing in 20 weeks.`],
["v",`That's PERT. CPM for well-known work with fixed times; PERT for new work where time is uncertain.`]
]);
NAGAR.lesson(14,3,[
["v",`To finish before the monsoon, should you pay overtime on every activity?`],
["d",`Only on activities that shorten the project. The critical ones.`],
["v",`And among them?`],
["d",`The cheapest per day saved.`],
["b",`cost slope = (Cc − Cn)/(Tn − Tc) · 10 → 8 days at Rs 75/day: Cc = 350 + 150 = Rs 500`],
["v",`But crashing also saves something. What does every extra day on site cost?`],
["d",`Overheads: supervision, hire, interest.`],
["b",`crash B 2 days at Rs 400/day, overheads Rs 1000/day: saving 2 × (1000 − 400) = Rs 1200`],
["v",`So crash while the cost slope is less than the daily indirect saving. Keep going?`],
["d",`Until the next cheapest crash costs more than the overhead it saves, or the activities can't be shortened further.`],
["v",`That's the optimum duration, where total cost is least. And watch out: as you crash one path, another path may become critical too. Then you must crash both together.`],
["v",`Resources: levelling keeps the daily crew steady by using float, smoothing does it without extending the project. A network is updated weekly with real progress.`]
]);
NAGAR.lesson(14,4,[
["v",`Two excavators and one truck. Which machine decides the output?`],
["d",`The truck. The excavators can only dig as fast as the truck can take it away.`],
["v",`So match them. First, how much does each machine do in an hour? It depends on its cycle.`],
["b",`dozer: push 30 m at 3 km/h = 36 s · return at 6 km/h = 18 s · fixed 15 s → 69 s`],
["b",`output = 3 m³ × 3600/69 × 50/60 = 130 m³/h (loose)`],
["d",`Fifty working minutes an hour, not sixty.`],
["v",`Now the trucks: how many does one excavator need?`],
["d",`The truck's round-trip time divided by the time to load it. Then the excavator never waits.`],
["v",`Exactly. The most expensive machine should never wait on the cheapest. Now buy or hire. An excavator for Rs 50 lakh, worth Rs 5 lakh after 10 years.`],
["b",`depreciation = (50 − 5)/10 = Rs 4.5 lakh/year`],
["d",`Plus interest, insurance, fuel, repairs, operator. If it works enough hours a year, buy. If not, hire.`],
["v",`And choose the machine for the soil and the distance: dozers for short pushes, scrapers for medium hauls, sheepsfoot rollers for clay, vibratory for sand.`]
]);
NAGAR.lesson(14,5,[
["v",`The measurement book claims twice the brickwork that stands. How would you know?`],
["d",`Measure the wall myself.`],
["b",`10 × 3 × 0.23 = 6.9 m³ → about 3450 bricks`],
["v",`Brickwork by volume, plaster by area, steel by weight. Deduct the openings. Now the steel. How much does a 16 mm bar weigh per metre?`],
["b",`d²/162 = 256/162 = 1.58 kg/m`],
["d",`Why 162?`],
["v",`Area πd²/4 mm² times steel's density 7850 kg/m³: 7850 × π/4 × 10⁻⁶ = 1/162.2. Now a bar bending schedule lists every bar: shape, length with hooks and laps, number. Its total must match the steel bill.`],
["d",`There was no schedule here at all.`],
["v",`So the steel bill was a number with nothing behind it. Before drawings exist, a quick estimate.`],
["b",`plinth area: 200 m² × Rs 25 000 = Rs 50 lakh`],
["v",`Then, for each item, the analysis of rates: materials, labour, equipment, overheads, profit. And the schedule of rates gives standard prices.`],
["d",`Estimation is honesty in numbers. If I can measure, I can check.`]
]);
NAGAR.lesson(14,6,[
["v",`The lowest bid was chosen. Why did it end up nearly double?`],
["d",`They kept claiming extras.`],
["v",`For items that were in the drawings. How did they get away with it?`],
["d",`The drawings were incomplete, the bill of quantities vague, and no one controlled the variations.`],
["v",`A bid priced below cost often plans to recover through extras. The cure is in the documents. What should a tender contain?`],
["d",`Conditions, specifications, complete drawings, a clear bill of quantities.`],
["v",`Then the right contract type. When does each fit?`],
["b",`item rate: quantities uncertain · lump sum: design complete · cost-plus: urgent or unknown work · EPC: one party designs and builds · BOT/PPP: private finance, operates, transfers`],
["d",`For the hall, with full drawings, a lump sum or a firm item-rate with a strict variation clause.`],
["v",`And check unusually low bids: can it really be built for that? Two envelopes, technical first then financial, so quality is judged before price.`],
["v",`During the work: measure, bill, record every variation with its reason before it's executed. Disputes go to negotiation, then arbitration. The contract is designed like the building, and managed every week.`]
]);
NAGAR.lesson(14,7,[
["v",`When did the town learn the columns were weak?`],
["d",`When the honeycomb showed, after the concrete set. Too late.`],
["v",`Quality checked only at the end is discovery, not control. Test as you go and chart the results. Take cubes in groups of five. What do you plot?`],
["d",`The average of each group, and its range.`],
["v",`And draw limits that the averages should stay within if nothing has gone wrong.`],
["b",`x̄-chart: x̿ ± A₂R̄ = 25.3 ± 0.577 × 4.0 → 23.0 to 27.6 N/mm²`],
["d",`A point outside means something changed: the sand, the water, the operator. Stop and look.`],
["v",`Now the cement store. It overflowed and then ran dry. Order often in small lots, or seldom in big ones?`],
["d",`Small lots: many orders, each with its cost. Big lots: little ordering, but bags sitting in the store, costing space and spoiling.`],
["b",`EOQ = √(2DS/H) = √(2 × 12 000 × 500/20) = 775 bags per order (about 15 orders a year)`],
["d",`The best balance of ordering cost and holding cost.`],
["v",`And the mixer: 4000 hours, 5 failures.`],
["b",`MTBF = 4000/5 = 800 hours`],
["v",`Schedule maintenance before that, not after a breakdown mid-pour. Quality is a system: specify, test, chart, act. Deming's plan, do, check, act.`]
]);
NAGAR.lesson(14,8,[
["v",`A rupee today or a rupee in ten years. Which would you take?`],
["d",`Today. I could invest it and have more in ten years.`],
["v",`So money has time value. To compare costs at different times, bring them to the same time.`],
["b",`P = F/(1 + i)ⁿ · Rs 10 lakh in 10 years at 8 % = Rs 4.63 lakh today`],
["v",`Now a loan of Rs 50 lakh at 10 % over 10 years. Equal yearly payments?`],
["b",`A = P × i(1 + i)ⁿ/((1 + i)ⁿ − 1) = 50 × 0.1627 = Rs 8.14 lakh/year`],
["v",`Now the two roofs. The sheet roof is cheap but replaced every 15 years. The concrete roof lasts 60. How do you compare them fairly?`],
["d",`Over the same period, or as an equal yearly cost over each one's life.`],
["v",`Annual worth. For a shrine meant to last forever, capitalised cost: the money that, invested today, pays for everything for ever.`],
["b",`capitalised = P + A/i = 100 + 5/0.08 = Rs 162.5 lakh`],
["v",`Is a project worth doing?`],
["b",`B/C = 150/120 = 1.25 > 1 ✓ · break-even = 2 lakh/(500 − 300) = 1000 units`],
["d",`So the old decision, on first cost alone, may have picked the dearer roof.`],
["v",`Compare lives, not price tags.`]
]);
NAGAR.lesson(14,9,[
["v",`The road helps the whole town. It takes three families' fields. How do you weigh that?`],
["d",`Not by the town's benefit alone. Their land is their living.`],
["v",`So the law requires several things before land can be taken. What would you expect them to be?`],
["d",`A real public purpose. As little land as needed. Asking the people affected. Fair compensation. Help to rebuild their lives elsewhere.`],
["v",`That's the process: social impact assessment with a public hearing, notification, objections heard, then an award, rehabilitation and resettlement, and possession only after payment.`],
["d",`And the engineer's part?`],
["v",`To look for alignments that take less land and fewer homes. To survey honestly, so the records match the ground. And to tell the families the truth, early.`],
["d",`So the alignment from 13.1 is an ethical choice as well as a technical one.`],
["v",`Often the first one. Last time land was taken here without a word, and the families still remember. A road built that way carries a debt long after its asphalt is paid for.`]
]);
NAGAR.lesson(14,10,[
["v",`A mason fell three metres. Name every barrier that should have stopped it.`],
["d",`A guardrail. A toe board. A safety net or a harness. A helmet for the landing.`],
["v",`And before that?`],
["d",`A scaffold designed for its load, standing on firm ground, inspected before use and after rain.`],
["v",`This one stood on loose fill, with rotten lashings, never inspected. Order those controls. Which comes first?`],
["b",`hierarchy: eliminate → substitute → engineering controls → administrative → PPE`],
["d",`Eliminate the hazard if I can: build parts at ground level and lift them. PPE is last, because it protects only if worn, and only one person.`],
["v",`Now the trench from 3.8.`],
["d",`Shore or batter any trench beyond about 1.5 m. Keep the spoil back from the edge. A ladder to get out.`],
["v",`Electricity: isolation, earthing, residual-current devices, clearance from overhead lines. Machines: guards, trained operators, a banksman to guide reversing vehicles.`],
["v",`After any accident, investigate to find the cause in the system, not just to blame the worker. Then change the system.`],
["d",`Safety is designed, like everything else, and practised every day.`]
]);
NAGAR.lesson(14,11,[
["v",`A mason has only this torn plan. What can't he know from it?`],
["d",`Heights. Where the steel goes. What a section through the wall looks like.`],
["v",`So a drawing set has plans, elevations, sections and details, all to scale, all dimensioned, all agreeing. How do you show a 3-D building on flat paper?`],
["d",`Orthographic projection. Look straight at each face.`],
["b",`first-angle (India, Europe): plan below elevation · third-angle (North America): plan above`],
["v",`Mix the two and every view lands in the wrong place. Isometric drawings show it as a picture, at equal angles. Sections cut through and show what's inside.`],
["v",`Before drawing, the design process: what's needed, what are the requirements, what alternatives, analyse, choose, detail, document, review.`],
["d",`And BIM keeps all the drawings in one model, so they can't contradict each other.`],
["v",`The two elevations here disagreed; BIM would have caught it. And design for safety: put anchor points for harnesses on the roof drawing, so maintenance is safe later.`],
["d",`Drawing is how an engineer talks to a mason.`],
["v",`If the drawing is unclear, the building will be wrong.`]
]);
NAGAR.lesson(14,12,[
["v",`At month six, you've spent Rs 45 lakh. The plan said Rs 50 lakh by now. Are you under budget?`],
["d",`It looks like it.`],
["v",`But how much work is actually done, priced at the budget?`],
["d",`Rs 40 lakh worth.`],
["v",`That's earned value. Now compare three numbers.`],
["b",`SPI = EV/PV = 40/50 = 0.80 → behind schedule · CPI = EV/AC = 40/45 = 0.89 → over budget`],
["d",`So spending less than planned only meant doing even less than planned. It's both late and over cost.`],
["b",`EAC = BAC/CPI = 100/0.889 = Rs 112.5 lakh`],
["v",`Unless something changes. That's why one comparison is worth a hundred progress reports. Now the whole of management in one list.`],
["b",`scope · schedule · cost · quality · resources · communication · risk · procurement · stakeholders`],
["d",`And risk: avoid it, transfer it, reduce it, or accept it knowingly.`],
["v",`The hall is the first project in Tripura that kept them all: the network, the cost curve, the quality charts, the safety register. Measured honestly, finished honestly.`]
]);
