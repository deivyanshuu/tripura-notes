/* Act 14: Making it happen: chapters 14.1–14.6
   Numbers: _build/curriculum/qa/act14_checks.py; QA: _build/curriculum/qa/act14.md */
NAGAR.add(14,{
prologue:`<p>Good design is not enough. Tripura's half-built community hall stood for years: started without a plan, stalled when money ran out, padded with false extras, built with unchecked concrete, and closed after a worker fell from a rotten scaffold. Every engineering failure in this town had a management failure beside it.</p>
<p>Bhagavān Viśvakarmā takes Deivyanshuu to the empty site. "Management is engineering too," He says. "A schedule is a structure in time; an estimate is a structure in money; a safety plan is a structure for people. Build them as carefully as walls."</p>
<p class="small" style="margin-top:24px">ESE Paper I "Construction Practice, Planning and Management" and the general-studies "Project Management", "Standards and Quality Practices" and "Basics of Design, Drawing and Safety". Estimation, tendering and land acquisition have no PW source; the chapters say so and keep to well-established principles. IS 4130 (demolition safety) is quoted from its text on disk.</p>`
});

NAGAR.q(14,{
t:"Why did the hall's site become a muddle?",short:"Construction planning and site organisation",
sub:"Project life cycle; feasibility; planning tools: bar charts, milestones and their limits; work breakdown structure; site investigation for construction; site layout and temporary works",
builds:`<a href="#act3-q9">3.9 Soil exploration</a>`,leads:`<a href="#act14-q2">14.2 Networks</a>`,
walk:{place:"The community hall site",sk:"scaffold",why:["poor planning"],sees:"At the hall site, cement bags lie in the rain beside the gate, the sand heap blocks the access road, the mixer stands far from the water tank, and the excavated soil was dumped exactly where the next footing must go."},
talk:[
["n","The hall site: heaps everywhere, a mixer marooned, a trench half-filled with its own spoil."],
["d","Everything is here, and nothing can happen."],
["v","Because nobody planned the site before starting. Planning breaks the project into work packages, orders them, and lays out the site so that materials flow from gate to store to mixer to the point of use without crossing each other."],
["d","A building has a skeleton; so does its making."],
["v","Exactly. Start with the life of the project and its breakdown."]],
feeling:`<p>A project moves through concept, feasibility, design, procurement, construction, commissioning and handover. Planning decides what, in what order, by whom, with what resources; scheduling puts it in time. Bar charts are clear but hide dependencies; networks (14.2) show them. The site layout places access, stores, batching, cranes, offices and welfare facilities so that work flows safely.</p>`,
voice:{who:"The muddled site speaks",text:`<p>Everything was dumped where the lorry stopped. My cement drank the rain, my sand blocked my road, my spoil buried my next footing. Draw me before you fill me.</p>`},
theory:`<h4>Life cycle and planning</h4>
<p>Phases: initiation and feasibility (technical, financial, environmental, social), planning and design, procurement, construction, commissioning and closure. Work breakdown structure: hierarchical decomposition into manageable work packages; responsibility matrix.</p>
<h4>Scheduling tools</h4>
<p>Bar (Gantt) charts: simple, show progress; but no dependencies, no float, poor for updating. Milestone charts: key events. Line of balance for repetitive work. Networks (CPM, PERT) for logic and criticality.</p>
<h4>Site investigation and layout</h4>
<p>Site investigation for construction: access, services, soil and water (3.9), neighbouring structures, local materials and labour. Layout: access roads, stores (cement on raised floors, 4.2), aggregate stockpiles, batching plant near water, cranes covering the building, offices, first aid, welfare, security; temporary works (formwork, scaffolding, shoring, dewatering) designed, not improvised.</p>
<p class="trap"><b>Exam traps.</b> Bar charts do not show interdependencies; that is why networks are used. WBS breaks work down, not time.</p>`,
solved:[],
apply:`<div class="apply">
<p><span class="tag rec">Good practice</span>Site layout drawing approved before mobilisation; temporary works designed by an engineer; daily housekeeping.</p>
<p><span class="tag acad">Academic simplification</span>Real projects overlap phases (fast-tracking).</p></div>`,
code:[],
stops:`The site did not "bury its footing" by itself; spoil was placed without a layout plan.`,
practice:[
{level:"basic",q:"A major limitation of bar charts:",o:["Hard to read","They do not show interdependencies between activities","They cannot show durations","They need computers"],a:1,w:"Hence networks."},
{level:"basic",q:"WBS stands for:",o:["Work breakdown structure","Weekly budget schedule","Work batch sequence","Wage bill summary"],a:0,w:"Decomposition."},
{level:"pre",q:"Line of balance suits:",o:["One-off complex projects","Repetitive work such as housing units","Research","Bridges only"],a:1,w:"Rate of delivery."},
{level:"pre",q:"Feasibility studies include:",o:["Only technical aspects","Technical, financial, environmental and social aspects","Only cost","Only design"],a:1,w:"All dimensions."},
{level:"pre",q:"Temporary works such as formwork and scaffolding should be:",o:["Improvised on site","Designed and checked","Avoided","Left to labourers"],a:1,w:"Many failures."},
{level:"main",ar:true,q:"Assertion (A): Site layout planning improves productivity and safety. Reason (R): It minimises material handling and conflicts between movements.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"Flow."}],
remember:["Life cycle: feasibility → design → procurement → construction → handover.","WBS → work packages.","Bar chart: no dependencies; networks show logic.","Milestones; line of balance.","Design temporary works; plan the site layout."],
formulas:[],
sources:["PW; CPM; Project Management (class notes, DPP); Project Management (GS)"]
});

NAGAR.q(14,{
t:"Which work decides when the hall is finished?",short:"Networks: CPM and PERT",
sub:"Activities, events, dummies; network rules; activity-on-arrow and activity-on-node; CPM: earliest and latest times, critical path, floats; PERT: three time estimates, variance, probability of completion",
builds:`<a href="#act14-q1">14.1</a>, 15.4 Probability`,leads:`<a href="#act14-q3">14.3 Crashing</a>`,
walk:{place:"The stalled hall",sk:"hospital",why:["poor planning"],sees:"The hall's walls stand without a roof. The roofing team waited months for the columns; the columns waited for steel that nobody ordered in time; meanwhile the painters came and went twice."},
talk:[
["n","The roofless hall; a painter's ladder leans against bare brick."],
["d","They worked hard and finished nothing."],
["v","Some activities could wait; others could not. The longest chain of dependent activities decides the finish date: the critical path. Delay anything on it, and the hall is late. Off it, activities have float."],
["d","So the steel order was critical, and the painting was not."],
["v","Let's draw the network and find out."]],
feeling:`<p>A network shows activities and their logical order. A forward pass gives each activity's earliest start; a backward pass its latest. Where earliest equals latest, there is no slack: those activities form the critical path. PERT adds uncertainty: each activity has optimistic, most likely and pessimistic times, and the project duration becomes a probability.</p>`,
voice:{who:"The critical path speaks",text:`<p>I am the chain that cannot wait. Every day lost on me is a day lost to the whole hall. Watch me, and let the others use their float.</p>`},
theory:`<h4>Networks</h4>
<p>Activity (consumes time), event (instant), dummy (logic only, zero time). Rules: one start and one end event, no loops, no dangling activities; Fulkerson's rule for numbering. AOA (arrows are activities, needs dummies) and AON (nodes are activities, precedence diagrams).</p>
<h4>CPM</h4>
<ul class="plain"><li>Forward pass: ES = max EF of predecessors; EF = ES + t. Backward pass: LF = min LS of successors; LS = LF − t.</li>
<li>Total float TF = LS − ES; free float FF = min ES(successors) − EF; independent float IF = min ES(successors) − max LF(predecessors) − t (≥ 0); interfering float = TF − FF.</li>
<li>Critical path: TF = 0; may be more than one.</li></ul>
<h4>PERT</h4>
<div class="eq">t<sub>e</sub> = (t<sub>o</sub> + 4t<sub>m</sub> + t<sub>p</sub>)/6<br>σ² = [(t<sub>p</sub> − t<sub>o</sub>)/6]²<br>Z = (T<sub>s</sub> − T<sub>e</sub>)/σ (σ² summed along the critical path; central limit theorem)</div>
<p>Event-oriented; beta distribution for activities; slack of events.</p>
<p class="trap"><b>Exam traps.</b> Free float ≤ total float. Variances add, not standard deviations. CPM is deterministic and activity-oriented; PERT probabilistic and event-oriented.</p>`,
sim:{name:"network",title:"find the critical path",cap:"Six-activity network for the hall (A foundations, B columns, C walls, D roof, E plastering, F finishing). Change durations and watch the critical path and floats shift."},
solved:[
{t:"The hall's network",level:"main",given:"A 4 (start); B 6 after A; C 3 after A; D 5 after B and C; E 2 after C; F 3 after D and E (weeks).",req:"Duration, critical path, floats of C and E.",assume:"CPM.",eq:"forwards: earliest start = largest earliest finish before it<br>backwards: latest finish = smallest latest start after it<br>total float = latest start − earliest start",rows:[["EF: A, B, C","4; 10; 7",""],["EF: D, E, F","15; 9; 18","project 18 weeks"],["Critical path","A–B–D–F: 4 + 6 + 5 + 3 = 18 weeks, the longest way","TF = 0"],["C","LS 7 − ES 4","TF 3, FF 0"],["E","LS 13 − ES 7","TF 6, FF 6, IF 3"]],answer:"18 weeks along A–B–D–F; C has 3 weeks of total float but no free float; E has 6 weeks free.",meaning:"The column steel (B) was critical; the painters (off the path) could have waited.",mistakes:"Taking free float as total float."},
{t:"Will the hall be ready in 20 weeks? (PERT)",level:"main",given:"Critical activities (t<sub>o</sub>, t<sub>m</sub>, t<sub>p</sub>): A (2, 4, 6), B (4, 6, 8), D (3, 5, 7), F (2, 3, 4).",req:"Expected duration, σ, probability of finishing in 20 weeks.",assume:"Normal approximation.",eq:"Z = (T<sub>s</sub> − T<sub>e</sub>)/σ",rows:[["T<sub>e</sub>","(t<sub>o</sub> + 4t<sub>m</sub> + t<sub>p</sub>)/6 for each: 4 + 6 + 5 + 3","18 weeks"],["σ²","((6 − 2)/6)² + ((8 − 4)/6)² + ((7 − 3)/6)² + ((4 − 2)/6)² = 0.444 + 0.444 + 0.444 + 0.111","1.444"],["σ","√1.444","1.20 weeks"],["Z","(20 − 18)/1.202","1.66"],["P","Φ(1.66)","95 %"]],answer:"About a 95 % chance of finishing in 20 weeks.",meaning:"A schedule without a probability is a wish.",mistakes:"Adding σ instead of σ²."}],
apply:`<div class="apply">
<p><span class="tag rec">Good practice</span>Network schedules updated weekly; procurement of long-lead items (steel, lifts) planned as critical activities; float owned by the project, not spent casually.</p>
<p><span class="tag acad">Academic simplification</span>PERT ignores merge-event bias (near-critical paths may finish later).</p></div>`,
code:[],
stops:`The path is not "impatient"; it is simply the longest sequence of dependent durations, so it sets the earliest finish.`,
practice:[
{level:"basic",q:"PERT expected time t<sub>e</sub> =",o:["(t<sub>o</sub> + t<sub>m</sub> + t<sub>p</sub>)/3","(t<sub>o</sub> + 4t<sub>m</sub> + t<sub>p</sub>)/6","(t<sub>o</sub> + 2t<sub>m</sub> + t<sub>p</sub>)/4","t<sub>m</sub>"],a:1,w:"Beta distribution."},
{level:"basic",q:"Activities on the critical path have total float:",o:["Maximum","Zero","Negative always","Equal to duration"],a:1,w:"No slack."},
{level:"pre",q:"A dummy activity:",o:["Takes time","Shows logic only, zero time","Has cost","Is critical always"],a:1,w:"AOA networks."},
{level:"pre",q:"Variance of an activity with t<sub>o</sub> = 4, t<sub>p</sub> = 10:",o:["1","2","1.5","6"],a:0,w:"(6/6)²."},
{level:"pre",q:"Free float of an activity is:",o:["LS − ES","min ES(successors) − EF","LF − EF − TF","Always zero"],a:1,w:"Delay without affecting successors."},
{level:"main",ar:true,q:"Assertion (A): PERT is suited to research and development projects. Reason (R): Their activity durations are uncertain and better described probabilistically.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"Originated for Polaris."}],
remember:["ES/EF forward; LS/LF backward.","TF = LS − ES; FF = min ES(succ) − EF; IF = min ES(succ) − max LF(pred) − t.","t_e = (t_o + 4 t_m + t_p)/6; σ² = ((t_p − t_o)/6)².","Add variances along the path; Z = (T_s − T_e)/σ.","CPM deterministic, activity; PERT probabilistic, event."],
formulas:[["PERT time","t_e = (t_o + 4 t_m + t_p)/6"],["Variance","σ² = ((t_p − t_o)/6)²"],["Probability","Z = (T_s − T_e)/σ"],["Total float","TF = LS − ES"]],
sources:["PW; CPM; Fundamentals of Network, CPM, PERT (class notes, DPP)","Numbers in qa/act14_checks.py"]
});

NAGAR.q(14,{
t:"Can the hall be finished sooner, and at what price?",short:"Crashing, resources and updating",
sub:"Direct and indirect costs; cost slope; crashing to the optimum duration; resource allocation, smoothing and levelling; updating; line of balance; software",
builds:`<a href="#act14-q2">14.2</a>`,leads:`<a href="#act14-q4">14.4 Equipment</a>`,
walk:{place:"The hall site, monsoon approaching",sk:"crane",why:["poor planning","climate change"],sees:"With the monsoon weeks away, the hall's roof must be cast early or the walls will be soaked for months. Someone proposes overtime on every activity; the budget would not survive it."},
talk:[
["n","Clouds building over the hills; the hall still roofless."],
["d","Can we not just work faster everywhere?"],
["v","Faster costs money. Crash only what shortens the project: critical activities, and among them the cheapest per day saved first. And remember that every day saved also saves the site's daily overheads."],
["d","So there is a cheapest duration."],
["v","The optimum, where direct cost rising meets indirect cost falling."]],
feeling:`<p>Each activity can be shortened at extra direct cost (overtime, more crews, faster methods), up to a crash limit. Shortening the project saves indirect costs (site overheads, penalties, interest). Crashing critical activities in order of cost slope gives a total-cost curve with a minimum: the optimum duration. Resources (crews, cranes) must also be levelled to avoid peaks and idle troughs.</p>`,
voice:{who:"The monsoon deadline speaks",text:`<p>I come whether you are ready or not. Shorten only the chain that matters, and pay for days where they are cheapest.</p>`},
theory:`<h4>Costs</h4>
<p>Direct (labour, materials, equipment on activities: increase when crashed); indirect (overheads, supervision, interest, penalties: proportional to duration). Total cost = direct + indirect; optimum duration at its minimum.</p>
<h4>Crashing</h4>
<div class="eq">Cost slope = (C<sub>c</sub> − C<sub>n</sub>)/(T<sub>n</sub> − T<sub>c</sub>)</div>
<p>Procedure: crash the critical activity with the least cost slope, one step at a time; when parallel critical paths appear, crash them together; stop when the cost slope exceeds the indirect saving per day or activities reach crash limits.</p>
<h4>Resources and updating</h4>
<p>Resource allocation, smoothing (within float, project duration fixed) and levelling (duration may extend to respect limits). Updating: re-compute the network with actual progress. Line of balance for repetitive units. Project management software (primavera-type tools) implement the same logic.</p>
<p class="trap"><b>Exam traps.</b> Crashing non-critical activities only costs money. Smoothing keeps duration; levelling may lengthen it.</p>`,
solved:[
{t:"Crashing the column activity",level:"main",given:"(a) Activity with normal 10 days at Rs 350, crash 8 days, cost slope Rs 75/day (PW sheet). (b) Activity B (critical) can be crashed 2 days at Rs 400/day; site overheads Rs 1000/day.",req:"(a) Crash cost; (b) net saving from crashing B by 2 days.",assume:"No new critical path appears in (b).",eq:"C<sub>c</sub> = C<sub>n</sub> + slope × Δt",rows:[["(a) C<sub>c</sub>","350 + 75 × 2","Rs 500 (PW key)"],["(b) saving","2 × (1000 − 400)","Rs 1200"]],answer:"Rs 500; crashing B saves Rs 1200 net.",meaning:"Crash B; do not pay overtime to the painters.",mistakes:"Crashing an activity whose slope exceeds the daily overhead."}],
apply:`<div class="apply">
<p><span class="tag rec">Good practice</span>Time–cost trade-off studies before committing to acceleration; level resources to avoid idle crews; update schedules with actual progress.</p>
<p><span class="tag acad">Academic simplification</span>Linear cost slopes; real crash costs are stepwise.</p></div>`,
code:[],
stops:`The deadline does not "come"; the monsoon is a constraint with a date, and the schedule must fit it.`,
practice:[
{level:"basic",q:"Cost slope =",o:["(T<sub>n</sub> − T<sub>c</sub>)/(C<sub>c</sub> − C<sub>n</sub>)","(C<sub>c</sub> − C<sub>n</sub>)/(T<sub>n</sub> − T<sub>c</sub>)","C<sub>c</sub>/T<sub>c</sub>","C<sub>n</sub>/T<sub>n</sub>"],a:1,w:"Per day saved."},
{level:"basic",q:"Indirect costs of a project:",o:["Increase as duration falls","Decrease as duration falls","Are independent of duration","Are zero"],a:1,w:"Overheads per day."},
{level:"pre",q:"In crashing, which activity is crashed first?",o:["Any activity","The critical activity with the least cost slope","The longest activity","The one with most float"],a:1,w:"Cheapest per day."},
{level:"pre",q:"Resource smoothing:",o:["May extend duration","Keeps project duration and uses float","Ignores resources","Crashes activities"],a:1,w:"Within float."},
{level:"pre",q:"The optimum project duration minimises:",o:["Direct cost","Indirect cost","Total cost","Resources"],a:2,w:"Sum of both."},
{level:"main",ar:true,q:"Assertion (A): Crashing a non-critical activity does not shorten the project. Reason (R): The project duration is set by the critical path.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"Basic logic."}],
remember:["Total cost = direct + indirect; optimum at minimum.","Cost slope = (C_c − C_n)/(T_n − T_c).","Crash least-slope critical activity first.","Smoothing (duration fixed) vs levelling (may extend).","Update with actuals."],
formulas:[["Cost slope","(C_c − C_n)/(T_n − T_c)"]],
sources:["PW; CPM; Crashing, Updating and Resource Allocation (class notes); Crashing DPP Q5 (typed key)","Numbers in qa/act14_checks.py"]
});

NAGAR.q(14,{
t:"Why did the hired machines stand idle?",short:"Construction equipment",
sub:"Earthmoving (dozers, scrapers, excavators, loaders), hauling, hoisting, compacting and concreting equipment; selection; output and productivity; owning and operating costs; buy or hire",
builds:`<a href="#act14-q3">14.3</a>`,leads:`<a href="#act14-q8">14.8 Economy</a>`,
walk:{place:"The link-road earthworks",sk:"lorry",why:["poor planning","corruption"],sees:"On the link-road earthworks, two hired excavators idle while a single tipper shuttles; the hire bill runs by the hour. Nobody matched the number of trucks to the excavators' output."},
talk:[
["n","Two yellow excavators, arms raised, engines idling; one truck crawling away."],
["d","The machines are paid by the hour, and wait for a truck."],
["v","Equipment is a system: diggers fill trucks, trucks haul, the dumping end spreads and rolls. Match their outputs, or the most expensive machine waits on the cheapest. Output comes from cycle times and efficiency."],
["d","So I count the seconds in a cycle."],
["v","And the hours in a year when you decide to buy or hire."]],
feeling:`<p>Construction equipment multiplies labour. Its output per hour depends on the capacity per cycle, the cycle time and job efficiency. Fleets must be balanced (number of haulers per loader). Owning costs (depreciation, interest, insurance) and operating costs (fuel, operator, repairs) decide whether to buy or hire.</p>`,
voice:{who:"The idle excavator speaks",text:`<p>I can fill a truck every two minutes. I get one every twenty. You pay me to wait. Count my cycles and send me trucks.</p>`},
theory:`<h4>Equipment types</h4>
<p>Earthmoving: bulldozers (push, up to about 100 m), scrapers (cut, haul, spread over medium distances), excavators (backhoe, face shovel, dragline, clamshell), loaders. Hauling: tippers, dumpers. Hoisting: cranes (mobile, tower), hoists. Compacting: smooth-wheel, pneumatic-tyred, sheepsfoot (cohesive soils), vibratory (granular soils) rollers, plate compactors. Concreting: mixers, batching plants, transit mixers, pumps, vibrators, pavers.</p>
<h4>Output</h4>
<div class="eq">Output = capacity per cycle × (3600/cycle time s) × efficiency (working minutes per hour/60) × other factors (swell, fill factor, operator)</div>
<p>Fleet balance: number of trucks = (truck cycle time)/(loading time per truck).</p>
<h4>Costs</h4>
<p>Owning: depreciation (14.8), interest on investment, insurance, taxes, storage. Operating: fuel, lubricants, tyres, repairs, operator wages. Hourly cost = (owning + operating)/hours used per year; buy if utilisation is high enough that the hourly cost falls below hire rates.</p>
<p class="trap"><b>Exam traps.</b> Sheepsfoot rollers for clays, vibratory for sands. Dozers are economical for short pushes only.</p>`,
solved:[
{t:"A dozer's hourly output and a machine's yearly cost",level:"main",given:"(a) Dozer blade 3 m³ (loose); push 30 m at 3 km/h; return 30 m at 6 km/h; fixed time 15 s; 50 working min/h. (b) Excavator bought for Rs 50 lakh, salvage Rs 5 lakh after 10 years.",req:"(a) Output; (b) straight-line depreciation.",assume:"Loose volume.",eq:"Output = q × 3600/t × E",rows:[["(a) push, return","30/0.833; 30/1.667","36 s; 18 s"],["(a) cycle","36 + 18 + 15","69 s"],["(a) output","3 × 3600/69 × 50/60","130 m³/h (loose)"],["(b) depreciation","(50 − 5)/10","Rs 4.5 lakh/year"]],answer:"About 130 m³ loose per hour; Rs 4.5 lakh a year depreciation.",meaning:"Balance the trucks to the excavator's output, and keep the machine busy enough to justify its yearly cost.",mistakes:"Using bank volume for loose output without swell."}],
apply:`<div class="apply">
<p><span class="tag rec">Good practice</span>Plan fleets by cycle-time calculations; record machine hours and idle time; preventive maintenance.</p>
<p><span class="tag acad">Academic simplification</span>PW coverage of productivity and costs is thin; examples use standard textbook relations.</p></div>`,
code:[],
stops:`The machine does not "wait"; its utilisation is the ratio of productive to paid time, set by fleet balance.`,
practice:[
{level:"basic",q:"For compacting clayey soils, the most suitable roller:",o:["Smooth-wheel","Sheepsfoot","Vibratory","Pneumatic only"],a:1,w:"Kneading."},
{level:"basic",q:"A dragline is best suited for excavation:",o:["Above its track level in hard rock","Below its level in soft, wet ground","Of trenches only","Of concrete"],a:1,w:"Long reach."},
{level:"pre",q:"Output of equipment depends on:",o:["Only capacity","Capacity, cycle time and efficiency","Only operator","Only fuel"],a:1,w:"Formula."},
{level:"pre",q:"Bulldozers are economical for haul distances up to about:",o:["10 m","100 m","1 km","5 km"],a:1,w:"Beyond that, scrapers or trucks."},
{level:"pre",q:"Owning costs include:",o:["Fuel","Depreciation and interest","Operator wages","Tyres"],a:1,w:"Fixed costs."},
{level:"main",ar:true,q:"Assertion (A): An unbalanced fleet raises the cost per cubic metre of earthwork. Reason (R): Expensive machines wait idle for others.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"Match outputs."}],
remember:["Output = q × 3600/t × E.","Trucks per loader = truck cycle/loading time.","Rollers: sheepsfoot (clay), vibratory (sand).","Owning vs operating costs.","Buy when utilisation is high."],
formulas:[["Output","q × 3600/t × E"]],
sources:["PW; CPM; Engineering Equipment (class notes; productivity and costs thin)","Numbers in qa/act14_checks.py"]
});

NAGAR.q(14,{
t:"Why did the hall's bill not match the building?",short:"Estimation and analysis of rates",
sub:"Types of estimates; methods of measurement; quantities of earthwork, masonry, concrete, steel (bar bending schedule), finishes; analysis of rates; schedules of rates; valuation",
builds:`<a href="#act2-q4">2.4 Areas, volumes</a>`,leads:`<a href="#act14-q6">14.6 Contracts</a>`,
walk:{place:"The municipal office",sk:"register",why:["corruption"],sees:"In the municipal office, the hall's measurement book lists more brickwork than the walls contain and steel quantities that no bar bending schedule supports. Nobody measured independently."},
talk:[
["n","A dusty measurement book; the brickwork total is twice the walls standing outside."],
["d","How can a bill claim a wall that isn't there?"],
["v","Because nobody measured it against the drawings and the site. An estimate is a model of the building in quantities and money. If you can measure, you can check; if you cannot, you will be cheated."],
["d","Then estimation is honesty in numbers."],
["v","Let's measure one wall and price it."]],
feeling:`<p>An estimate predicts the cost of a work before it is done: roughly at first (plinth area, cube rate), then in detail from drawings, quantity by quantity, priced by analysed rates. Measurement follows standard rules so that quantities are comparable and checkable; the bar bending schedule lists every steel bar's shape and length.</p>`,
voice:{who:"The measurement book speaks",text:`<p>I am supposed to record what was built. I was filled with what was claimed. Measure the walls against me, and I will tell the truth.</p>`},
theory:`<h4>Types of estimates</h4>
<p>Preliminary (approximate): plinth area rate, cube rate, unit rate (per bed, per classroom); detailed estimate from quantities; revised, supplementary, annual maintenance estimates.</p>
<h4>Measurement and quantities</h4>
<p>Standard method of measurement (IS 1200, not on disk; companion guide principles): units (earthwork m³, brickwork m³, plaster m², steel kg), deductions for openings, long wall–short wall and centre-line methods for walls. Steel: unit weight d²/162 kg/m (d in mm); bar bending schedule with hooks, bends and laps. Concrete by volume; formwork by contact area.</p>
<h4>Analysis of rates</h4>
<p>Rate per unit = materials (with wastage) + labour + equipment + water and sundries + overheads and contractor's profit (a percentage, as set by the department's schedule). Schedule of rates (state or CPWD) gives standard rates. Valuation: present value of a property, depreciation (14.8), scrap and salvage values (concepts).</p>
<p class="trap"><b>Exam traps.</b> Plinth area estimate uses built-up area; cube rate uses volume. Steel weight d²/162 kg/m.</p>`,
solved:[
{t:"Checking one wall and the steel",level:"main",given:"(a) A wall 10 m long, 3 m high, 230 mm thick. (b) 16 mm bars. (c) Plinth area 200 m² at Rs 25 000/m².",req:"(a) Brickwork volume and bricks (about 500 bricks per m³ with mortar, a common rule of thumb); (b) weight per metre; (c) preliminary estimate.",assume:"No openings.",eq:"V = L × H × t<br>w = d²/162",rows:[["(a) volume","10 × 3 × 0.23","6.9 m³"],["(a) bricks","6.9 × 500","about 3450"],["(b)","16²/162","1.58 kg/m"],["(c)","200 × 25 000","Rs 50 lakh"]],answer:"6.9 m³ and about 3450 bricks; 1.58 kg/m; Rs 50 lakh preliminary.",meaning:"Measure each wall like this and the inflated book falls apart.",mistakes:"Not deducting openings in real walls."}],
apply:`<div class="apply">
<p><span class="tag rec">Good practice</span>Independent check measurement; bar bending schedules approved before cutting; rates analysed from current market data and the schedule of rates.</p>
<p><span class="tag acad">Academic simplification</span>No PW source covers estimation; this chapter follows standard practice and the companion guide's measurement principles.</p></div>`,
code:[],
stops:`The book does not "lie"; people entered quantities that were never checked against drawings and site measurement.`,
practice:[
{level:"basic",q:"Weight of a 10 mm bar per metre is about:",o:["0.395 kg","0.617 kg","0.888 kg","1.58 kg"],a:1,w:"100/162."},
{level:"basic",q:"Plinth area estimate is based on:",o:["Volume","Built-up area","Number of rooms","Height"],a:1,w:"Preliminary."},
{level:"pre",q:"Brickwork is measured in:",o:["m","m²","m³","Number of bricks only"],a:2,w:"Volume."},
{level:"pre",q:"A supplementary estimate is prepared when:",o:["Work is completed","Additional work is required beyond the original estimate","Tender is opened","Land is acquired"],a:1,w:"Extra items."},
{level:"pre",q:"Analysis of rates includes:",o:["Only materials","Materials, labour, equipment, overheads and profit","Only labour","Only profit"],a:1,w:"Full build-up."},
{level:"main",ar:true,q:"Assertion (A): A bar bending schedule should be prepared before cutting steel. Reason (R): It fixes lengths, shapes and quantities, reducing waste and errors.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"Control."}],
remember:["Estimates: preliminary (plinth area, cube rate), detailed, revised, supplementary.","Steel d²/162 kg/m.","Units: m³ (earthwork, brickwork, concrete), m² (plaster, formwork), kg (steel).","Rate = materials + labour + equipment + overheads + profit.","Bar bending schedule."],
formulas:[["Steel weight","w = d²/162 kg/m"]],
sources:["No PW source; companion guide (estimation) principles","Numbers in qa/act14_checks.py"]
});

NAGAR.q(14,{
t:"How did the lowest bid become the most expensive hall?",short:"Tendering and contract management",
sub:"Tender process; e-tendering; types of contracts: lump sum, item rate, percentage, cost-plus, EPC, BOT and PPP; conditions, variations, claims, disputes, arbitration; measurement and billing",
builds:`<a href="#act14-q5">14.5</a>`,leads:`<a href="#act14-q7">14.7 Quality</a>`,
walk:{place:"The municipal office, contract file",sk:"boundary",why:["corruption"],sees:"The hall's contract file shows the lowest bid, then a stack of variation orders and claims for 'extra' items that were in the original drawings. The final bill was nearly double the bid."},
talk:[
["n","A fat contract file, stamped 'variation' on page after page."],
["d","They chose the cheapest, and paid the most."],
["v","A bid priced below cost often plans to recover through extras: items 'missed', quantities 'changed'. The cure is in the documents: complete drawings, clear specifications and bills of quantities, the right contract type, and firm control of variations."],
["d","So the contract is designed, like the building."],
["v","And managed every week, not only at the end."]],
feeling:`<p>A tender invites competing offers on complete, clear documents; evaluation checks technical capacity and price; the contract then allocates risk between owner and contractor. Item-rate contracts pay measured quantities at quoted rates; lump-sum fix a price for defined work; cost-plus reimburses costs plus a fee; EPC and PPP shift design and finance to the contractor. Variations, claims and disputes are handled by procedures written into the contract.</p>`,
voice:{who:"The low bid speaks",text:`<p>I won by being cheapest on paper. I knew the drawings were incomplete and that every gap would become an extra. Give the next contractor complete documents and nothing to exploit.</p>`},
theory:`<h4>Tender process</h4>
<p>Notice inviting tenders; pre-qualification; documents (conditions, specifications, drawings, bill of quantities); earnest money deposit; pre-bid meeting; opening (two-envelope: technical then financial); evaluation; award; security deposit or performance guarantee; agreement. E-tendering for transparency.</p>
<h4>Contracts</h4>
<p>Item rate (unit rate), lump sum, percentage rate (above or below the schedule), cost-plus (percentage or fixed fee), labour contracts; turnkey and EPC; BOT, BOOT, annuity and hybrid annuity PPP models.</p>
<h4>Administration</h4>
<p>Measurement book and running bills; variations (changes in quantity or scope) with agreed rates; extra and substituted items; claims (delays, changed conditions); dispute resolution: negotiation, dispute boards, arbitration (Arbitration and Conciliation Act, named only), courts. Liquidated damages for delay; defect liability period.</p>
<p class="trap"><b>Exam traps.</b> Earnest money secures the bid; security deposit secures performance. Lump-sum contracts need complete drawings.</p>`,
solved:[],
apply:`<div class="apply">
<p><span class="tag rec">Good practice</span>Complete documents before tendering; reject abnormally low bids or demand rate analysis; variation control by written orders with agreed rates; transparent e-procurement.</p>
<p><span class="tag acad">Academic simplification</span>No PW source covers tendering; this chapter states established practice and names the governing laws without quoting them.</p></div>`,
code:[],
stops:`The bid did not "know" anything; incomplete documents create measurable gaps that an opportunistic contractor can price as extras.`,
practice:[
{level:"basic",q:"Earnest money deposit is taken:",o:["After completion","With the bid, to show seriousness","Only from the lowest bidder","Never"],a:1,w:"Refunded to unsuccessful bidders."},
{level:"basic",q:"A lump-sum contract is most suitable when:",o:["Drawings are incomplete","Work is fully defined by complete drawings and specifications","Quantities are unknown","Work is urgent repair"],a:1,w:"Fixed scope."},
{level:"pre",q:"In a BOT contract, the contractor:",o:["Only builds","Builds, operates for a period and transfers","Only operates","Only designs"],a:1,w:"PPP."},
{level:"pre",q:"Liquidated damages are recovered for:",o:["Defects","Delay in completion","Extra items","Price escalation"],a:1,w:"Pre-agreed."},
{level:"pre",q:"Cost-plus contracts tend to:",o:["Minimise cost","Give little incentive to economise","Fix price","Eliminate risk for the contractor only"],a:1,w:"Reimbursed costs."},
{level:"main",ar:true,q:"Assertion (A): Abnormally low bids should be scrutinised before award. Reason (R): They may lead to poor quality, abandonment or inflated claims.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"The hall."}],
remember:["Notice → documents → EMD → opening → evaluation → award → agreement.","Item rate, lump sum, percentage, cost-plus, EPC, BOT/PPP.","EMD (bid) vs security deposit (performance).","Variations, claims, arbitration.","Liquidated damages; defect liability."],
formulas:[],
sources:["No PW source; established practice"]
});
