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
theory:`<p>This part is for looking things up. The lesson above goes through one hall.</p>
<h4>The life of a project</h4>
<p>Idea and feasibility (market, technical, money, people, nature), plan, build, hand over. A work breakdown structure cuts it into pieces that one team can finish. RACI says who does it, who answers for it, who is asked and who is told.</p>
<h4>Putting it in time</h4>
<ul class="plain"><li>Bar chart ([[gantt]]): easy to read, but it doesn't show who waits for whom.</li>
<li>Milestones: the important moments. Line of balance: for work that repeats itself, such as twenty equal houses.</li>
<li>Networks show who waits for whom, chapter 14.2.</li></ul>
<h4>The site ([[sitelay]])</h4>
<p>Gate, stores, mixer, crane, office, first aid, toilets, water, power. Short ways that don't cross. Cement on a raised floor. Everything temporary, such as scaffolds and props, needs a calculation too.</p>
<p class="trap"><b>Where people slip in the exam.</b> The work breakdown structure cuts up the work, not the time. And a bar chart can't tell what gets late if one thing gets late.</p>`,
solved:[
{t:"What does a long way cost?",level:"basic",given:"80 barrows a day, 60 m from the sand to the mixer. A person walks 3 km in an hour and costs 60 rupees an hour. The building work takes 100 days.",req:"The hours lost each day, and the cost, compared with 15 m.",assume:"They walk there and back. n is the number of barrows, x the way, v the speed.",eq:"t = 2nx/v",
rows:[["<b>Hours with 60 m</b>","80 × 2 × 60 m = 9600 m; (9600 m)/(3000 m/h)","3.2 h a day"],["<b>Hours with 15 m</b> ([[sitelay]])","80 × 2 × 15/3000","0.8 h a day"],["<b>Lost in 100 days</b>","(3.2 − 0.8) × 100 × 60","Rs 14 400"]],
answer:"2.4 hours a day, 14 400 rupees.",meaning:"For one material only. Moving the heap once takes a day.",mistakes:"People say that nobody sees a cost there. It's hidden in the wages."}],
apply:`<div class="apply">
<p><span class="tag rec">Good practice</span>Draw the site before the first lorry comes. Let an engineer calculate scaffolds and props. Tidy up every evening.</p>
<p><span class="tag acad">Academic simplification</span>In reality the phases overlap. Digging begins while the roof is still being drawn.</p></div>`,
code:[],
stops:`The site did not "bury its footing" by itself; spoil was placed without a layout plan.`,
practice:[
{level:"basic",q:"A major limitation of bar charts:",o:["Hard to read","They do not show interdependencies between activities","They cannot show durations","They need computers"],a:1,w:"Hence networks."},
{level:"basic",q:"WBS stands for:",o:["Work breakdown structure","Weekly budget schedule","Work batch sequence","Wage bill summary"],a:0,w:"Decomposition."},
{level:"pre",q:"Line of balance suits:",o:["One-off complex projects","Repetitive work such as housing units","Research","Bridges only"],a:1,w:"Rate of delivery."},
{level:"pre",q:"Feasibility studies include:",o:["Only technical aspects","Technical, financial, environmental and social aspects","Only cost","Only design"],a:1,w:"All dimensions."},
{level:"pre",q:"Temporary works such as formwork and scaffolding should be:",o:["Improvised on site","Designed and checked","Avoided","Left to labourers"],a:1,w:"Many failures."},
{level:"main",ar:true,q:"Assertion (A): Site layout planning improves productivity and safety. Reason (R): It minimises material handling and conflicts between movements.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"Flow."}],
remember:["Feasibility, plan, build, hand over.", "Work breakdown structure: cut it until one team can finish a piece.", "Bar chart: clear, but it doesn't show who waits for whom.", "Scope, time and money pull at each other.", "Site: short ways that don't cross, cement dry and raised."],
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
theory:`<p>This part is for looking things up. The lesson above goes through the network of the hall.</p>
<h4>Drawing it</h4>
<p>Either each piece is a box ([[net14]]) or each is an arrow between two circles ([[arrow142]]). A dummy takes no time, it only says who waits. One start, one end, no circle back.</p>
<h4>One time for each piece (CPM)</h4>
<ul class="plain"><li>Forward: earliest start ES = largest EF before it, earliest finish EF = ES + t.</li>
<li>Backward: latest finish LF = smallest LS after it, latest start LS = LF − t.</li>
<li>Total float TF = LS − ES. Free float FF = smallest ES after it − EF. Independent float = smallest ES after it − largest LF before it − t, at least 0.</li>
<li>Critical: total float 0. There can be more than one such chain.</li></ul>
<h4>Three times for each piece (PERT)</h4>
<div class="eq">t<sub>e</sub> = (t<sub>o</sub> + 4t<sub>m</sub> + t<sub>p</sub>)/6<br>σ² = [(t<sub>p</sub> − t<sub>o</sub>)/6]²<br>Z = (T<sub>s</sub> − T<sub>e</sub>)/σ</div>
<p>t<sub>o</sub> is the best, t<sub>m</sub> the normal and t<sub>p</sub> the worst time. T<sub>e</sub> is the sum along the critical chain, T<sub>s</sub> the promised time.</p>
<p class="trap"><b>Where people slip in the exam.</b> Add σ² and not σ. The free float is never larger than the total one. And if two chains are equally long, take the one with the larger σ.</p>`,
sim:{name:"network",title:"find the critical path",cap:"Six-activity network for the hall (A foundations, B columns, C walls, D roof, E plastering, F finishing). Change durations and watch the critical path and floats shift."},
solved:[
{t:"The network of the hall",level:"main",given:"A 4 weeks. B 6 and C 3 after A. D 5 after B and C. E 2 after C. F 3 after D and E.",req:"How long it takes, the critical chain, and the floats of C and E.",assume:"One time for each piece.",eq:"EF = ES + t<br>LS = LF − t<br>TF = LS − ES<br>FF = ES<sub>next</sub> − EF",
rows:[["<b>Forward</b> ([[net14]]): A, B, C","0 + 4 = 4; 4 + 6 = 10; 4 + 3 = 7","weeks 4, 10, 7"],["<b>D waits for the later one</b>","10 + 5","week 15"],["<b>E, then F</b>","7 + 2 = 9; 15 + 3 = 18","18 weeks in all"],["<b>Critical chain</b> A–B–D–F","4 + 6 + 5 + 3","18 ✓"],["<b>C:</b> must be ready at 10, so it may begin at 7","7 − 4; 7 − 7","total 3, free 0"],["<b>E:</b> must be ready at 15, so it may begin at 13","13 − 7; 15 − 9","total 6, free 6"]],
answer:"18 weeks, A–B–D–F. C has 3 weeks, but E notices it. E has 6 weeks of its own.",meaning:"The steel for the columns was critical. The pipes could have waited.",mistakes:"People take the total float for free. If C uses it, E starts later."},
{t:"Finished within 20 weeks?",level:"main",given:"Best, normal and worst times in weeks: A 2, 4, 6. B 4, 6, 8. D 3, 5, 7. F 2, 3, 4.",req:"The expected time, σ and the chance.",assume:"The sum of the pieces is a bell curve.",eq:"t<sub>e</sub> = (t<sub>o</sub> + 4t<sub>m</sub> + t<sub>p</sub>)/6<br>σ² = Σ[(t<sub>p</sub> − t<sub>o</sub>)/6]²<br>Z = (T<sub>s</sub> − T<sub>e</sub>)/σ",
rows:[["<b>Expected</b>","A 4, B 6, D 5 and F 3 weeks; 4 + 6 + 5 + 3","18 weeks"],["<b>Squares of the spreads,</b> added","(4/6)² + (4/6)² + (4/6)² + (2/6)²","1.444"],["<b>Spread of the whole</b>","√1.444","1.20 weeks"],["<b>How many σ away are 20 weeks?</b>","(20 weeks − 18 weeks)/(1.20 weeks)","1.67"],["<b>Chance,</b> from the table of the bell curve ([[bell14]])","Φ(1.67) = 0.95","95 %"]],
answer:"95 %.",meaning:"With 18 weeks the chance would be only 50 %.",mistakes:"People add the four σ and get 2.33. Then the chance comes out too small."}],
apply:`<div class="apply">
<p><span class="tag rec">Good practice</span>Calculate the network again every Monday. Order things that take long, such as steel and lifts, first. And the float belongs to the whole project, not to whoever takes it first.</p>
<p><span class="tag acad">Academic simplification</span>PERT looks only at the critical chain. Another one that's nearly as long may get late as well, so the real chance is a little smaller.</p></div>`,
code:[],
stops:`The path is not "impatient"; it is simply the longest sequence of dependent durations, so it sets the earliest finish.`,
practice:[
{level:"basic",q:"PERT expected time t<sub>e</sub> =",o:["(t<sub>o</sub> + t<sub>m</sub> + t<sub>p</sub>)/3","(t<sub>o</sub> + 4t<sub>m</sub> + t<sub>p</sub>)/6","(t<sub>o</sub> + 2t<sub>m</sub> + t<sub>p</sub>)/4","t<sub>m</sub>"],a:1,w:"Beta distribution."},
{level:"basic",q:"Activities on the critical path have total float:",o:["Maximum","Zero","Negative always","Equal to duration"],a:1,w:"No slack."},
{level:"pre",q:"A dummy activity:",o:["Takes time","Shows logic only, zero time","Has cost","Is critical always"],a:1,w:"AOA networks."},
{level:"pre",q:"Variance of an activity with t<sub>o</sub> = 4, t<sub>p</sub> = 10:",o:["1","2","1.5","6"],a:0,w:"Spread σ = (t<sub>p</sub> − t<sub>o</sub>)/6 = (10 − 4)/6 = 1. The variance is its square, 1² = 1."},
{level:"pre",q:"Free float of an activity is:",o:["LS − ES","min ES(successors) − EF","LF − EF − TF","Always zero"],a:1,w:"Delay without affecting successors."},
{level:"main",ar:true,q:"Assertion (A): PERT is suited to research and development projects. Reason (R): Their activity durations are uncertain and better described probabilistically.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"Originated for Polaris."}],
remember:["Forward: take the latest. Backward: take the earliest.", "Total float LS − ES. Free float: what nobody after it notices.", "Critical: no float. Late there, late everywhere.", "t_e = (t_o + 4 t_m + t_p)/6, σ = (t_p − t_o)/6. Add the squares.", "Z = (promised − expected)/σ."],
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
theory:`<p>This part is for looking things up. The lesson above shows how far it's worth hurrying.</p>
<h4>Two kinds of cost ([[crash]])</h4>
<p>Direct cost: people, material, machines. It rises if you hurry. Indirect cost: office, watchman, rent, interest. It grows with every week. Where the sum is smallest lies the optimum duration.</p>
<div class="eq">cost slope = (C<sub>c</sub> − C<sub>n</sub>)/(T<sub>n</sub> − T<sub>c</sub>)</div>
<p>C<sub>n</sub> and T<sub>n</sub> are the normal cost and time, C<sub>c</sub> and T<sub>c</sub> those at the fastest.</p>
<ul class="plain"><li>Shorten only what's critical, and first what's cheapest.</li>
<li>After each step calculate again. If two chains are critical, shorten both.</li>
<li>Stop when a week costs more than it brings.</li></ul>
<h4>People ([[people143]])</h4>
<p>Smoothing: the end stays, the float is used. Levelling: the number of people stays, the end may move.</p>
<p class="trap"><b>Where people slip in the exam.</b> To hurry something that isn't critical only costs money. And smoothing keeps the date, levelling keeps the people.</p>`,
solved:[
{t:"What does hurrying cost, and what does it bring?",level:"main",given:"(a) A piece takes 10 days and costs 350 rupees. It can be done in 8 days, each day saved costs 75. (b) A critical piece can be made 2 days shorter for 400 a day. The site costs 1000 a day.",req:"(a) The cost at the fastest. (b) The gain.",assume:"In (b) no other chain gets critical. s is the cost slope, I the cost of the site for one day, G the gain.",eq:"C<sub>c</sub> = C<sub>n</sub> + s(T<sub>n</sub> − T<sub>c</sub>)<br>G = Δt(I − s)",
rows:[["<b>(a)</b>","Rs 350 + Rs 75 × (10 − 8)","Rs 500"],["<b>(b)</b> Each day brings 1000 and costs 400","2 × (Rs 1000 − Rs 400)","Rs 1200"]],
answer:"500 rupees, and a gain of 1200.",meaning:"As long as a day costs less than 1000, it's worth going on ([[crash]]).",mistakes:"People pay overtime everywhere. Only the critical piece makes the end come sooner."}],
apply:`<div class="apply">
<p><span class="tag rec">Good practice</span>Before you hurry, calculate whether it pays. Keep the number of people even, so that nobody waits and nobody is sent home.</p>
<p><span class="tag acad">Academic simplification</span>We took the same cost for each day saved. In reality it jumps, for example when a second shift begins.</p></div>`,
code:[],
stops:`The deadline does not "come"; the monsoon is a constraint with a date, and the schedule must fit it.`,
practice:[
{level:"basic",q:"Cost slope =",o:["(T<sub>n</sub> − T<sub>c</sub>)/(C<sub>c</sub> − C<sub>n</sub>)","(C<sub>c</sub> − C<sub>n</sub>)/(T<sub>n</sub> − T<sub>c</sub>)","C<sub>c</sub>/T<sub>c</sub>","C<sub>n</sub>/T<sub>n</sub>"],a:1,w:"Per day saved."},
{level:"basic",q:"Indirect costs of a project:",o:["Increase as duration falls","Decrease as duration falls","Are independent of duration","Are zero"],a:1,w:"Overheads per day."},
{level:"pre",q:"In crashing, which activity is crashed first?",o:["Any activity","The critical activity with the least cost slope","The longest activity","The one with most float"],a:1,w:"Cheapest per day."},
{level:"pre",q:"Resource smoothing:",o:["May extend duration","Keeps project duration and uses float","Ignores resources","Crashes activities"],a:1,w:"Within float."},
{level:"pre",q:"The optimum project duration minimises:",o:["Direct cost","Indirect cost","Total cost","Resources"],a:2,w:"Sum of both."},
{level:"main",ar:true,q:"Assertion (A): Crashing a non-critical activity does not shorten the project. Reason (R): The project duration is set by the critical path.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"Basic logic."}],
remember:["Whole cost = direct + indirect. The optimum lies at its lowest point.", "Cost slope = (fast − normal cost)/(days saved).", "Shorten the critical piece with the smallest slope, then calculate again.", "Stop when a day costs more than it brings.", "Smoothing keeps the date, levelling keeps the people."],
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
theory:`<p>This part is for looking things up. The lesson above shows how to choose and count machines.</p>
<h4>Which machine?</h4>
<ul class="plain"><li>Up to 100 m bulldozer, up to 2 km scraper, further excavator and lorries.</li>
<li>Digging above itself: power shovel. Below: backhoe. Far out and in water: dragline. Straight down: clamshell.</li>
<li>Rolling: feet for clay, shaking for sand, air tyres for mixtures, smooth for the last layer.</li></ul>
<h4>How much does it do?</h4>
<div class="eq">output = q × 3600/t × E</div>
<p>q is the load of one round, t the seconds for a round, E the share of the hour that it works, mostly 50/60. Lorries for one excavator = whole round/loading time ([[fleet]]).</p>
<h4>What does it cost?</h4>
<p>Owning: loss in value, interest, insurance, garage. Working: diesel, oil, tyres, repairs, driver. Buy it if you use it for more hours than fixed cost/(hire − running cost).</p>
<p class="trap"><b>Where people slip in the exam.</b> Say whether the earth is in the ground, loose or rolled: 1 m³ becomes 1.25 and then 0.9. Round the number of lorries up. And count 50 minutes for an hour.</p>`,
solved:[
{t:"How much does the bulldozer push?",level:"main",given:"3 m³ of loose earth, 30 m there at 3 km/h, back at 6 km/h, 15 s for changing gear, 50 minutes in each hour.",req:"The output in an hour.",assume:"Loose earth. Q is the output, q one load, t the time of a round, E the share of the hour at work.",eq:"Q = q × 3600/t × E",
rows:[["<b>There:</b> 3 km/h = 0.833 m/s","(30 m)/(0.833 m/s)","36 s"],["<b>Back</b>","6 km/h = 1.667 m/s; (30 m)/(1.667 m/s)","18 s"],["<b>One round</b>","36 s + 18 s + 15 s","69 s"],["<b>In an hour</b>","3 m³ × (3600 s)/(69 s) × 50/60","130 m³ loose"],["<b>Measured in the ground</b>","1 m³ becomes 1.25 m³ when it's loose; (130 m³)/1.25","104 m³"]],
answer:"130 m³ of loose earth, 104 m³ in the ground.",meaning:"For 5000 m³ in the ground it needs 48 hours, six days.",mistakes:"People pay for the loose volume. Agree beforehand which one is measured."},
{t:"Buy or hire?",level:"basic",given:"A machine costs 50 lakh and brings 5 lakh after 10 years. With interest and insurance it costs 9 lakh a year. Running it costs 1500 an hour, hiring one 2500.",req:"The loss in value each year, and from how many hours on it's worth buying.",assume:"The value falls by the same amount each year. F is the fixed cost, H the price of hiring, R the running cost.",eq:"D = (C − S)/n<br>h = F/(H − R)",
rows:[["<b>Loss in value</b>","(50 lakh − 5 lakh)/(10 years)","Rs 4.5 lakh a year"],["<b>Hours</b>","(Rs 900 000)/(Rs 2500 − Rs 1500)","900 hours a year"]],
answer:"4.5 lakh a year. Buy it from 900 hours on.",meaning:"The town needs it for 300 hours. So hire it.",mistakes:"People compare only 1500 with 2500. The machine costs money also when it stands still."}],
apply:`<div class="apply">
<p><span class="tag rec">Good practice</span>Measure one round with a watch before you order lorries. Write down the hours of every machine, also those in which it waits. Oil it before it breaks.</p>
<p><span class="tag acad">Academic simplification</span>The formulas take every round as equal. In reality a lorry gets stuck, and the queue grows.</p></div>`,
code:[],
stops:`The machine does not "wait"; its utilisation is the ratio of productive to paid time, set by fleet balance.`,
practice:[
{level:"basic",q:"For compacting clayey soils, the most suitable roller:",o:["Smooth-wheel","Sheepsfoot","Vibratory","Pneumatic only"],a:1,w:"Kneading."},
{level:"basic",q:"A dragline is best suited for excavation:",o:["Above its track level in hard rock","Below its level in soft, wet ground","Of trenches only","Of concrete"],a:1,w:"Long reach."},
{level:"pre",q:"Output of equipment depends on:",o:["Only capacity","Capacity, cycle time and efficiency","Only operator","Only fuel"],a:1,w:"Formula."},
{level:"pre",q:"Bulldozers are economical for haul distances up to about:",o:["10 m","100 m","1 km","5 km"],a:1,w:"Beyond that, scrapers or trucks."},
{level:"pre",q:"Owning costs include:",o:["Fuel","Depreciation and interest","Operator wages","Tyres"],a:1,w:"Fixed costs."},
{level:"main",ar:true,q:"Assertion (A): An unbalanced fleet raises the cost per cubic metre of earthwork. Reason (R): Expensive machines wait idle for others.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"Match outputs."}],
remember:["Output = load × 3600/seconds × 50/60.", "Lorries = whole round/loading time, rounded up.", "1 m³ in the ground: 1.25 loose, 0.9 rolled.", "Bulldozer to 100 m, scraper to 2 km, then lorries.", "Feet for clay, shaking for sand.", "Buy if you use it for more than fixed cost/(hire − running cost) hours."],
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
theory:`<p>This part is for looking things up. The lesson above shows how a wall and a bar are counted.</p>
<h4>Estimates</h4>
<p>Rough: by m² of floor, by m³ of house, by beds or seats. Detailed: every item measured. Revised: more than 5 % dearer. Supplementary: new work. Yearly repairs.</p>
<h4>How things are measured (IS 1200)</h4>
<ul class="plain"><li>m³: earth, brickwork, concrete. m²: plaster, formwork, paint, thin walls. m: pipes, railings. kg: steel.</li>
<li>Take away openings, but not those under 0.1 m².</li>
<li>Walls: long wall and short wall, or the length of the middle lines × width × height.</li>
<li>Steel: d²/162 kg for each metre, d in mm, with a bar bending schedule ([[bbs]]).</li></ul>
<h4>The price of one unit</h4>
<p>Material with waste + wages + machines + water and tools + about 15 % for office, risk and profit. The schedule of rates of the state or the CPWD has ready prices.</p>
<p class="trap"><b>Where people slip in the exam.</b> By the floor area you count the whole house, walls included. In the formula d²/162 the d is in mm. And dry mortar takes a third more room than wet.</p>`,
solved:[
{t:"One wall, one bar, one hall",level:"main",given:"(a) A wall of 10 × 3 m, 230 mm thick, without openings. (b) Two bars of 16 mm, 5.00 m long, a hook at each end. (c) A hall of 200 m² at 25 000 rupees for each m².",req:"(a) Volume and bricks, 500 for each m³. (b) The weight. (c) A rough price.",assume:"9 diameters for each hook.",eq:"V = Lht<br>w = d²/162",
rows:[["<b>(a) Volume</b>","10 m × 3 m × 0.23 m","6.9 m³"],["<b>(a) Bricks</b>","6.9 m³ × 500 for each m³","3450 bricks"],["<b>(b) Length of one bar</b> ([[bbs]])","5.00 + 2 × 9 × 0.016","5.29 m"],["<b>(b) Weight of both</b>","2 × 5.29 × 16²/162","16.7 kg"],["<b>(c)</b>","200 × 25 000","Rs 50 lakh"]],
answer:"6.9 m³ and 3450 bricks, 16.7 kg, 50 lakh.",meaning:"Measure every wall and bar like this, and nobody can invent 14 tonnes.",mistakes:"People forget the hooks. On a whole house that's some hundred kilos."}],
apply:`<div class="apply">
<p><span class="tag rec">Good practice</span>Let a second person measure as well. Check the list of bars before they're cut. Compare the prices in the book with those on the market.</p>
<p><span class="tag acad">Academic simplification</span>500 bricks and 15 % are usual values. Your own state may use others.</p></div>`,
code:[],
stops:`The book does not "lie"; people entered quantities that were never checked against drawings and site measurement.`,
practice:[
{level:"basic",q:"Weight of a 10 mm bar per metre is about:",o:["0.395 kg","0.617 kg","0.888 kg","1.58 kg"],a:1,w:"d²/162 with d in mm: 10²/162 = 100/162 = 0.617 kg for each metre."},
{level:"basic",q:"Plinth area estimate is based on:",o:["Volume","Built-up area","Number of rooms","Height"],a:1,w:"Preliminary."},
{level:"pre",q:"Brickwork is measured in:",o:["m","m²","m³","Number of bricks only"],a:2,w:"Volume."},
{level:"pre",q:"A supplementary estimate is prepared when:",o:["Work is completed","Additional work is required beyond the original estimate","Tender is opened","Land is acquired"],a:1,w:"Extra items."},
{level:"pre",q:"Analysis of rates includes:",o:["Only materials","Materials, labour, equipment, overheads and profit","Only labour","Only profit"],a:1,w:"Full build-up."},
{level:"main",ar:true,q:"Assertion (A): A bar bending schedule should be prepared before cutting steel. Reason (R): It fixes lengths, shapes and quantities, reducing waste and errors.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"Control."}],
remember:["Thick: m³. Thin: m². Long: m. Steel: kg.", "1 m of bar = d²/162 kg. Add 9 d for each hook.", "Rough estimate 20 to 25 %, detailed 5 %.", "Price = material + wages + machines + about 15 %.", "Measure together, before it's covered, and both sign."],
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
theory:`<p>This part is for looking things up. The lesson above shows how a cheap offer became dear.</p>
<h4>The way of a tender</h4>
<p>Drawings and list of amounts finished → notice → offers with earnest money (about 2 %) → first envelope: what the firm can do → second envelope: the price → choice → security deposit (5 to 10 %) → contract.</p>
<h4>Contracts</h4>
<ul class="plain"><li>One sum: only if the drawings are finished.</li>
<li>Price for each unit: if the amounts are uncertain. Percentage: so many % above or below the schedule of rates.</li>
<li>Cost plus: only in an emergency.</li>
<li>EPC: one firm designs and builds. BOT: it also pays and takes the tolls for some years. PPP: state and firm share.</li></ul>
<h4>While it's being built</h4>
<p>Measurement book and bills, changes only in writing with a price, a fixed sum for each week of delay (liquidated damages), a time in which faults are repaired for nothing. Quarrels: talk, someone neutral (arbitration), court.</p>
<p class="trap"><b>Where people slip in the exam.</b> The earnest money belongs to the offer, the security deposit to the work. And with one fixed sum every gap in the drawings costs extra.</p>`,
solved:[
{t:"Which offer is really cheaper?",level:"basic",given:"400 m³ of digging and 100 m³ of brickwork. Firm A wants 300 and 6000 rupees for each m³, firm B 600 and 5000.",req:"The cheaper one, and what happens if it's 800 m³ of digging.",assume:"Prices for each unit. Q is the amount, p the price for one.",eq:"C = Σ(Q × p)",
rows:[["<b>Firm A</b>","400 × 300 + 100 × 6000","Rs 7.2 lakh"],["<b>Firm B</b>","400 × 600 + 100 × 5000","Rs 7.4 lakh"],["<b>A with 800 m³</b>","800 × 300 + 100 × 6000","Rs 8.4 lakh"],["<b>B with 800 m³</b>","800 × 600 + 100 × 5000","Rs 9.8 lakh"]],
answer:"A, and even more so if you have to dig deeper.",meaning:"Always ask which amount is uncertain, and look at the price just there.",mistakes:"People compare only the sums of the first day."}],
apply:`<div class="apply">
<p><span class="tag rec">Good practice</span>Finish the drawings before the tender. If an offer is far too low, let them explain each price. Write down every change with its price before it's built.</p>
<p><span class="tag acad">Academic simplification</span>Each state has its own rules, and the laws are only named here, not quoted.</p></div>`,
code:[],
stops:`The bid did not "know" anything; incomplete documents create measurable gaps that an opportunistic contractor can price as extras.`,
practice:[
{level:"basic",q:"Earnest money deposit is taken:",o:["After completion","With the bid, to show seriousness","Only from the lowest bidder","Never"],a:1,w:"Refunded to unsuccessful bidders."},
{level:"basic",q:"A lump-sum contract is most suitable when:",o:["Drawings are incomplete","Work is fully defined by complete drawings and specifications","Quantities are unknown","Work is urgent repair"],a:1,w:"Fixed scope."},
{level:"pre",q:"In a BOT contract, the contractor:",o:["Only builds","Builds, operates for a period and transfers","Only operates","Only designs"],a:1,w:"PPP."},
{level:"pre",q:"Liquidated damages are recovered for:",o:["Defects","Delay in completion","Extra items","Price escalation"],a:1,w:"Pre-agreed."},
{level:"pre",q:"Cost-plus contracts tend to:",o:["Minimise cost","Give little incentive to economise","Fix price","Eliminate risk for the contractor only"],a:1,w:"Reimbursed costs."},
{level:"main",ar:true,q:"Assertion (A): Abnormally low bids should be scrutinised before award. Reason (R): They may lead to poor quality, abandonment or inflated claims.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"The hall."}],
remember:["First finish the drawings, then ask for offers.", "Earnest money about 2 % for the offer, security 5 to 10 % for the work.", "One sum: drawings finished. Unit price: amounts uncertain. Cost plus: emergency.", "First write, then build.", "Quarrel: talk, arbitrator, court."],
formulas:[],
sources:["No PW source; established practice"]
});
