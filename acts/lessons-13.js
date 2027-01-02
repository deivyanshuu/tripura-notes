/* Act 13: the story and the lesson of each chapter. Generated from _build/nagar/text/act13.txt by tools/build_text.py */
NAGAR.lesson(13,1,[
["h",`What makes a good line for a road?`],
["d",`I'd have drawn it straight too. It's the shortest way, and the shortest way is the cheapest.`],
["v",`To build, perhaps. But people will drive on it for fifty years, and someone has to repair it. So it should be short, but also easy to drive, safe, dry and cheap to keep. When these fight each other, you have to weigh them.`],
["d",`Are there places where it must pass, whatever it costs?`],
["v",`Yes. A good place for a bridge, a pass in the hills, a village that needs it. And there are places to avoid: swamps, sliding slopes, temples, graveyards, the best fields. Mark both on the map first. Then the line almost draws itself.`],
["h",`How long must a road be that climbs?`],
["v",`The temple on the ridge is 120 m above the plain. In the mountains, a lorry can go up 1 m in every 20.`],
["b",`length = height × 20 = 120 m × 20 = 2400 m at least`],
["g",FIG.climb131,`The way up to the temple. Straight up it would be far too steep.`],
["v",`[[climb131]] shows how the road finds this length. In the third part of [[floodway]] you can change the slope yourself.`],
["d",`So even if it's only 600 m away in a straight line, the road has to be four times as long.`],
["v",`And in a bend, the engine already works harder. So there you make the slope a little gentler. And place the sharp hairpin bends where the hill is flat and firm. [[g-hairpin]] shows one.`],
["v",`The rule is from the road code and comes from experience:`],
["b",`take away (30 + R)/R %, but not more than 75/R %, with R in metres`],
["b",`6 % slope, R = 50 m: 80/50 = 1.6, but at most 75/50 = 1.5
so the slope may be 6 − 1.5 = 4.5 %`],
["v",`You only do it on slopes above 4 %, and you never go below 4 %. For a slope of 5 % and R = 40 m the rule gives 1.75, but you stop at 4 %.`],
["t",`<table><caption>What kind of land?</caption><thead><tr><th>Slope of the land across the road</th><th>up to 10 %</th><th>10 to 25 %</th><th>25 to 60 %</th><th>above 60 %</th></tr></thead><tbody><tr><td>Name</td><td>plain</td><td>rolling</td><td>mountainous</td><td>steep</td></tr></tbody></table>`],
["p",`g-hairpin`,`A hairpin bend in the Kolli Hills.`],
["h",`How should this road have crossed the fields?`],
["g",FIG.washout,`The road lies in the way of the flood, and how it could let the water through.`],
["d",`Higher than the highest flood, on a bank. But then it's even more of a dam.`],
["v",`So you give it openings, as in the lower part of [[washout]]. Large ones, several, at the deepest places. Calculate how much water comes, as you did in Act 11. If it's a lot, build a small bridge.`],
["d",`And if the town has no money for a high bank?`],
["v",`Then do the opposite. Make a low stretch of concrete, on purpose, and let the flood run over it. People wait for a few hours, and the road is still there afterwards. It's called a causeway, [[g-ford]]. Try both ways in [[floodway]]: a bank with openings, and letting the water go over.`],
["p",`g-ford`,`A road that the stream may run over.`],
["d",`So either let the water go under or let it go over. But never stand in its way.`],
["s",`floodway`,`A bank with any number of openings, a causeway, and the climb to the temple.`],
["h",`How does a road stay dry?`],
["v",`Three kinds of water come. From above: so the surface is arched, about 2 % down to both sides. From the side: so there are ditches. And from below: so the road must lie high, about 1.5 m above the level that the water reaches. If you can't raise it that far, put in a layer of coarse sand or gravel, where the water can't creep up any further.`],
["t",`<table><caption>Camber, how much the road falls to the side</caption><thead><tr><th>Surface</th><th>Heavy rain</th><th>Light rain</th></tr></thead><tbody><tr><td>Concrete, thick bitumen</td><td>2.0 % (1 in 50)</td><td>1.7 % (1 in 60)</td></tr><tr><td>Thin bitumen</td><td>2.5 %</td><td>2.0 %</td></tr><tr><td>Gravel, water-bound macadam</td><td>3.0 %</td><td>2.5 %</td></tr><tr><td>Earth</td><td>4.0 %</td><td>3.0 %</td></tr></tbody></table>`],
["b",`height of the middle above the edge = width/(2N)
7 m of concrete, heavy rain: N = 50, so (7 m)/(2 × 50) = 0.07 m`],
["v",`It can be two straight slopes, which suits concrete. It can be a parabola, which suits fast traffic that overtakes. Or it can be a mixture, for roads with carts and lorries. The rougher the surface and the more rain, the steeper.`],
["v",`On a parabola the surface falls slowly at first and then faster. W is the width, and x the distance from the middle:`],
["b",`how far the surface has fallen at x = 2x²/(N W)`],
["b",`2 m from the middle of a 7 m road, N = 50: 2 × (2 m)²/(50 × 7 m) = 0.0229 m = 2.3 cm
the middle lies 7 cm above the edge, so here it's still 7 − 2.3 = 4.7 cm above it`],
["t",`<table><caption>How wide is each part?</caption><thead><tr><th>Part</th><th>Size</th></tr></thead><tbody><tr><td>One single lane</td><td>3.75 m</td></tr><tr><td>Two lanes</td><td>7.0 m, with raised kerbs 7.5 m</td></tr><tr><td>More lanes</td><td>3.5 m for each</td></tr><tr><td>Shoulder, where a vehicle can stop</td><td>at least 2.5 m</td></tr><tr><td>Median, the strip between the two directions</td><td>at least 3 m, better 5 m</td></tr><tr><td>Top of the bank for a national or state highway with one or two lanes</td><td>12 m</td></tr><tr><td>Land that belongs to such a road in open country</td><td>45 m</td></tr></tbody></table>`],
["v",`The median keeps vehicles from meeting head-on. The land along the road is called the right of way.`],
["d",`Why is the water from below so bad? Nobody sees it.`],
["v",`Wet soil has only a fraction of its strength. The road sinks in, and then it cracks. Most roads that "wear out" have really been drowned.`],
["h",`Which road plan brings the most for every kilometre? The saturation system`],
["d",`The town has money for new roads, and there are three plans on the table. Plan 3 is the longest and reaches the most villages. So plan 3 is the best?`],
["v",`It brings the most, but it also costs the most. So ask another question: how much does each plan bring <b>for every kilometre</b>?`],
["d",`But how can I add up people and goods? They're quite different things.`],
["v",`Give points to both. A large village gets more points than a small one, because more people will use the road. Goods that have to be carried get points too. You choose the points once, and then you use the same ones for every plan. In an exam the question tells you the points.`],
["t",`<table><caption>The points we use here (an example)</caption><thead><tr><th>What the road serves</th><th>Points</th></tr></thead><tbody><tr><td>Village of up to 1000 people</td><td>1</td></tr><tr><td>Village of 1001 to 2000 people</td><td>2</td></tr><tr><td>Village of 2001 to 5000 people</td><td>4</td></tr><tr><td>Every 1000 tonnes of goods in a year</td><td>1</td></tr></tbody></table>`],
["b",`use of each km = (points for people + points for goods)/(length of all roads in the plan)`],
["t",`<table><caption>The three plans</caption><thead><tr><th>Plan</th><th>Length</th><th>Small villages</th><th>Medium</th><th>Large</th><th>Goods in a year</th></tr></thead><tbody><tr><td>1</td><td>60 km</td><td>10</td><td>6</td><td>2</td><td>30 000 tonnes</td></tr><tr><td>2</td><td>100 km</td><td>16</td><td>12</td><td>5</td><td>70 000 tonnes</td></tr><tr><td>3</td><td>150 km</td><td>24</td><td>15</td><td>6</td><td>87 000 tonnes</td></tr></tbody></table>`],
["v",`Now count the points of plan 1. 10 small villages with 1 point each, 6 medium ones with 2, and 2 large ones with 4. Then the goods: 30 000 tonnes are 30 times 1000 tonnes, so 30 points.`],
["b",`plan 1, people: 10 × 1 + 6 × 2 + 2 × 4 = 30 points
plan 1, goods: 30 points
plan 1, each km: (30 + 30 points)/(60 km) = 1.00 point for each km`],
["b",`plan 2, people: 16 × 1 + 12 × 2 + 5 × 4 = 60 points
plan 2, goods: 70 points
plan 2, each km: (60 + 70 points)/(100 km) = 1.30 points for each km`],
["b",`plan 3, people: 24 × 1 + 15 × 2 + 6 × 4 = 78 points
plan 3, goods: 87 points
plan 3, each km: (78 + 87 points)/(150 km) = 1.10 points for each km`],
["d",`Plan 2 wins, with 1.30! But plan 3 has 165 points in all, and plan 2 only 130.`],
["v",`Look at what the extra road brings. From plan 2 to plan 3 you build 50 km more, and you get only 35 points more.`],
["b",`the extra 50 km: (165 − 130 points)/(150 km − 100 km) = 0.70 points for each km`],
["g",FIG.satur131,`Choosing the best road length by the saturation system. The steeper the line from zero, the more each km brings.`],
["v",`[[satur131]] shows the same. So 100 km, the length of plan 2, is the best road length, the optimum road length.`],
["v",`This way of choosing is called the <b>saturation system</b>. It's also called the <b>maximum utility system</b>, because utility means use. If a question asks for the road length with the most use for each kilometre, or with the "maximum utility per unit length", this is the answer.`],
["d",`Saturated, like a sponge that's full. After a certain length, more road hardly brings anything more.`],
["v",`That's a good way to remember it. And it tells you the order too: build the road with the most points for each km first.`],
["h",`What must you find out before you plan a road?`],
["v",`Before the plan there are four kinds of study. Exams like to ask which fact belongs to which study.`],
["t",`<table><caption>The four planning studies</caption><thead><tr><th>Study</th><th>What you find out</th></tr></thead><tbody><tr><td>Economic</td><td>how many people live where, what fields and factories produce, the income and the standard of living, and how all this will grow</td></tr><tr><td>Financial</td><td>what the roads cost, and where the money comes from: taxes, tolls, loans</td></tr><tr><td>Traffic</td><td>how many vehicles drive today, from where to where, accidents, and how the traffic will grow</td></tr><tr><td>Engineering</td><td>the shape of the land, the soil, where the road can run (location and alignment), water, and problems when building and repairing</td></tr></tbody></table>`],
["d",`So the income of the people is economic, the number of vehicles is traffic, and the line of the road is engineering.`],
["h",`Which survey tells you what?`],
["v",`Now you go from the map to the finished line, in four steps. Each step looks at less land, but more closely.`],
["t",`<table><caption>The four surveys, in order</caption><thead><tr><th>Survey</th><th>What you do</th><th>What you have afterwards</th></tr></thead><tbody><tr><td>Map study</td><td>draw several lines on a map with contour lines</td><td>a few possible routes</td></tr><tr><td>Reconnaissance</td><td>walk along them, with your eyes open and only simple instruments</td><td>the bad routes are dropped</td></tr><tr><td>Preliminary survey</td><td>measure the best two or three: length, heights, soil, water, and a rough cost</td><td>the best route</td></tr><tr><td>Final location and detailed survey</td><td>peg out the middle line on the ground, then measure heights along it and across it</td><td>sections along and across the road, the amount of earthwork, the check of slopes and bends, the drawings</td></tr></tbody></table>`],
["v",`So if the question asks for the sections, the earthwork and the check of the geometry, it's the detailed survey.`],
["d",`And here they skipped the walk.`],
["v",`One walk, in August. They'd have had wet feet, and they'd have known.`],
["h",`Paved, surfaced, all-weather: what do these words mean?`],
["v",`They sound alike, but they ask different questions.`],
["t",`<table><caption>Kinds of road</caption><thead><tr><th>Question</th><th>Yes</th><th>No</th></tr></thead><tbody><tr><td>Is there a hard layer, at least water-bound macadam (stones, rolled, with stone dust and water)?</td><td>paved</td><td>unpaved: earth or gravel</td></tr><tr><td>Is the top made of bitumen or concrete?</td><td>surfaced</td><td>unsurfaced</td></tr><tr><td>Can you drive on it all year?</td><td>all-weather</td><td>fair-weather: the rain closes it</td></tr></tbody></table>`],
["d",`So a road of only water-bound macadam is paved, but it isn't surfaced?`],
["v",`Right. And our link road is paved and surfaced, but it's only a fair-weather road.`],
["h",`Which classes of road are there?`],
["t",`<table><caption>From the largest to the smallest</caption><thead><tr><th>Class</th><th>What it does</th></tr></thead><tbody><tr><td>Expressway</td><td>fast traffic only. You can enter and leave it only at a few places</td></tr><tr><td>National highway (NH)</td><td>joins states, capitals and ports</td></tr><tr><td>State highway (SH)</td><td>joins the districts and large towns of a state to each other and to the NH</td></tr><tr><td>Major district road (MDR)</td><td>joins farms, factories and markets to the main roads</td></tr><tr><td>Other district road (ODR)</td><td>joins the smaller places to the market towns</td></tr><tr><td>Village road (VR)</td><td>joins villages to each other and to the nearest larger road</td></tr></tbody></table>`],
["v",`In a town there are others: arterial streets for through traffic, sub-arterial streets, collector streets that gather the traffic, and local streets with the houses.`],
["d",`If nobody may drive onto an expressway from the side, how do the people who live beside it reach their houses?`],
["v",`By a second, slower road that runs beside it. It's called a <b>frontage road</b> or service road. It gathers their traffic and leads it to the next entrance. Don't mix it up with these:`],
["t",`<table><caption>Roads and places beside the road</caption><thead><tr><th>Name</th><th>What it is</th></tr></thead><tbody><tr><td>Frontage road (service road)</td><td>runs beside the main road and gives access to the houses</td></tr><tr><td>Driveway</td><td>the short way from a road into one house or petrol station</td></tr><tr><td>Lay-by</td><td>a widened place where you can stop</td></tr><tr><td>Bus bay</td><td>a widened place where the bus stops</td></tr><tr><td>Cycle track</td><td>only for bicycles</td></tr></tbody></table>`],
["h",`Who decides which roads are built?`],
["v",`India has made plans since 1943. Before that, in 1927, the Jayakar Committee asked for a long-term plan and for money of its own for roads. Each plan said how many kilometres of road an area should have.`],
["t",`<table><caption>The three road plans</caption><thead><tr><th>Plan</th><th>Years</th><th>Road for every 100 km²</th><th>What to remember</th></tr></thead><tbody><tr><td>Nagpur</td><td>1943 to 1961</td><td>16 km</td><td>five classes of road, star and grid pattern</td></tr><tr><td>Bombay</td><td>1961 to 1981</td><td>32 km</td><td>twice as much, and the first expressways</td></tr><tr><td>Lucknow</td><td>1981 to 2001</td><td>82 km</td><td>roads for the villages</td></tr></tbody></table>`],
["v",`The Lucknow plan also gives the length of each class, from the area. A is the area in km², and the length comes out in km:`],
["b",`national highways = A/50
state highways = A/25
major district roads = A/12.5
all roads together = 82 × A/100`],
["v",`From class: a district has 15 000 km².`],
["b",`national highways: 15 000/50 = 300 km
state highways: 15 000/25 = 600 km
major district roads: 15 000/12.5 = 1200 km
all roads: 82 × 15 000/100 = 12 300 km
left for other district and village roads: 12 300 − 300 − 600 − 1200 = 10 200 km`],
["t",`<table><caption>Patterns of roads</caption><thead><tr><th>Pattern</th><th>What it looks like</th></tr></thead><tbody><tr><td>Rectangular, or block</td><td>streets cross at right angles</td></tr><tr><td>Radial, or star</td><td>main roads run out from the middle of the town. Blocks, circles or a grid join them</td></tr><tr><td>Star and grid</td><td>each town is a star, and a grid joins the stars. This is the Nagpur plan</td></tr><tr><td>Hexagonal</td><td>streets make six-sided blocks</td></tr></tbody></table>`],
["v",`Later the village roads got their own programme, PMGSY, in 2000, so that every village can be reached in the rain as well.`],
["d",`In the rain as well. This road leads to three villages, and for two months every year it leads nowhere.`]
]);
NAGAR.sheet(13,1,[[`Camber`,`height of the middle = width/(2N)`],[`Camber, parabola`,`fall at x = 2x²/(N W)`],[`Hill road length`,`L = height × 1/slope`],[`Slope on a bend`,`gentler by (30 + R)/R %, at most 75/R %`],[`Saturation system`,`use of each km = (points for people + points for goods)/(length of all roads)`],[`Lucknow plan, lengths in km`,`national highways: A/50<br>state highways: A/25<br>major district roads: A/12.5<br>all roads: 82 A/100`,`A in km²`]],[`Slopes across and along`,[0],0,1,[1],2,3,`Widths`,[2],`Planning`,4,5,[10]]);
NAGAR.scene(13,1,{
talk:[
["n",`Between the fields, the link road simply stops. Twenty metres further on it begins again. In between there's only gravel.`],
["d",`Bhagavān, they repair this spot every autumn, and every monsoon it's gone again. The rest of the road is fine. Is the surface here worse than elsewhere?`],
["v",`The surface is the same. Look at where you're standing. What's to the left and the right of you?`],
["d",`Low fields. It's the deepest place far and wide. So all the water comes through here. And the road lies across it like a dam!`],
["v",`With one pipe under it, as wide as your arm is long. The water had no choice. This road was drawn on a map with a ruler.`]
],
feeling:`<p>The shortest line is not the best road. It should also be easy, safe, dry and cheap to maintain. Mark the places where it must pass and the ones it must avoid. Where it crosses water, raise it and give it large openings, or let the flood run over a concrete stretch. Water is the greatest enemy of roads, from above, from the side and from below.</p>`,
voice:{who:`The broken road speaks`,text:`<p>They drew me straight across the low,<br>it saved them half a mile of tar.<br>The water came, and had to go<br>through me, for there's no other bar.</p><p>I don't lie here to stop the flood,<br>I only want to reach your door.<br>Give me an arch above the mud<br>and I'll be here for evermore.</p>`},
mistakes:[`People measure the way on the map, 600 m. The height decides, not the map.`],
why:[`The plan of 1943 put towns in the middle, with main roads like a star and others joining them in a grid.`,`It was begun in 2000 so that every village has a road that can be used in the rain.`,`It's the last step, so that everything that's needed for construction is measured.`,`They lie above the road and catch the water before it runs down onto it.`,`Such a place must be avoided, so it decides where the road can't go.`,`When the soil under a road is wet, it loses most of its strength.`]
});
NAGAR.lesson(13,2,[
["h",`Where does the rock stand?`],
["d",`Is the rock lying on the road?`],
["v",`No, the road is free. To build a road along a hillside, people cut a step into the hill. What's left of the hill stands beside the road like a wall. That's the rock we're talking about, and [[rock132]] shows it twice.`],
["g",FIG.rock132,`Where the rock stands. Above, the road as the driver sees it: rock on the left, the valley on the right. Below, the bend seen from above, drawn to scale.`],
["v",`In the bend, the wall of rock is on the inner side and the valley on the outer side. Nobody drives into the rock. The trouble is that nobody can see through it. The road goes around it, so the driver sees only a short piece of road.`],
["h",`How did the accident happen?`],
["d",`So did the bus hit the rock? Or another car?`],
["v",`Neither. There was no collision. The bus was alone on the road. It slid off the outer side of the bend and fell into the valley. Watch the first part of [[rockview]], then we go through it step by step.`],
["s",`rockview`,`First part: the accident, if the bus came at 80 km/h. Second and third part: an example with a truck that shows what the rock hides.`],
["v",`First, the road looked safe. It was straight for a kilometre and meant for 80 km/h. So let's say the bus came at 80 km/h.`],
["v",`Second, the road turned left behind the wall of rock, and there was no warning sign. In the bend, the driver could see only about 53 m ahead. But about 2.5 seconds pass before a driver brakes, and in that time the bus goes even further:`],
["b",`80 km/h = 22.2 m/s
before braking: 22.2 m/s × 2.5 s = 55.6 m`],
["v",`Third, the bend was too sharp for this speed. To go round a bend, something must pull the bus inward. This road isn't tilted, so only the friction of the tyres can do it. Here that's safe only up to 62 km/h. We'll calculate this below.`],
["v",`Fourth, the road turned left, but the bus went on too straight. So it drifted to the right, broke through the railing and fell.`],
["d",`But how can a rock hide a bend?`],
["v",`Like the corner of a house. You don't see who's standing behind it until you're almost there. Try it in the second part of [[rockview]]. A truck has broken down on your lane. It's only an example, no truck was there at the accident. You see its first corner only from about 60 m. In the third part the rock is cut back, and you see the truck early enough to stop.`],
["d",`So was it the driver's fault?`],
["v",`The bus was too fast for this bend, yes. But the road didn't tell the driver. Let's see what the bend can really take.`],
["h",`What keeps a car on a curve?`],
["d",`When I sit in a bus, I'm pushed outward. What force is that?`],
["v",`None. You want to go on straight ahead, and the bus turns away under you. To go round a bend, something must pull the car inward. On a flat road that's only the friction of the tyres.`],
["d",`And on a wet road there's little of it. So can't we tilt the road, so that the car leans into the bend?`],
["g",FIG.bank,`Free body diagram on a curve. What holds a car on a flat curve and on a tilted one.`],
["v",`Yes. Compare the two cars in [[bank]]. On the tilted road a part of its weight pulls it inward. This is called superelevation.`],
["b",`e + f = V²/(127 R)
e: tilt of the road, f: friction to the side, V in km/h, R in metres
from v²/(g R): 9.81 × 3.6² = 127, with g = 9.81 m/s², because V is in km/h`],
["v",`e is the tilt, f the friction, V the speed in km/h and R the radius in metres. The 127 comes from 9.81 and from changing km/h into m/s.`],
["d",`Sometimes you write a small v and sometimes a capital V. Is that the same?`],
["v",`It's the same speed of the same car, only in another unit. In this whole lesson, the small v is always in m/s and the capital V is always in km/h:`],
["b",`small v: speed in m/s
capital V: speed in km/h
V = 3.6 v, for example V = 80 km/h is v = 80/3.6 = 22.2 m/s`],
["v",`Not everybody drives at the design speed. A slow cart on a steep tilt slides inward. So for mixed traffic the code chooses the tilt for only 75 % of the speed, and leaves the friction out:`],
["b",`e = (0.75 V)²/(127 R) = V²/(225 R), but not more than the limit`],
["b",`90 km/h, R = 370 m: e = 90²/(225 × 370) = 0.097 = 9.7 %
on the plain only 7 % are allowed, so 0.07
in the hills up to 10 %, so 0.097`],
["v",`If the tilt comes out smaller than the normal camber, you don't need any extra tilt:`],
["b",`set e = camber, so R = V²/(225 × camber)
camber 3 %, 80 km/h: R = 80²/(225 × 0.03) = 948 m. From there on, the curve needs nothing`],
["b",`smallest radius: R = V²/[127 (e_max + f)]
80 km/h, 1 in 18, f = 0.13: 80²/[127 × (0.0556 + 0.13)] = 272 m`],
["b",`a car that has stopped on the curve stays only if e is not more than f`],
["h",`What does this curve need?`],
["v",`The road is meant for 80 km/h, and the radius is 200 m.`],
["b",`e + f = V²/(127 R) = 80²/(127 × 200) = 0.252`],
["v",`How steeply may you tilt it? A slow bullock cart mustn't slide to the inside. So the code allows at most 7 %, and 10 % in hills without snow. This road gets heavy carts, so we stay at 7 %.`],
["b",`friction needed: f = 0.252 − e = 0.252 − 0.07 = 0.182, but only 0.15 is allowed`],
["d",`So even with the steepest tilt, it's too much. And this curve isn't tilted at all!`],
["b",`turned round: V = √[127 R (e + f)]
with 7 %: V = √[127 × 200 × (0.07 + 0.15)] = 75 km/h
flat, e = 0: V = √(127 × 200 × 0.15) = 62 km/h`],
["v",`Drive it yourself in the second part of [[stopcar]], once flat and once tilted.`],
["d",`So the road promised 80 km/h, and the curve could only take 62 km/h. And that needs good tyres?`],
["v",`On good tyres, yes. On wet, worn ones even less.`],
["d",`Could a car also tip over before it slides?`],
["v",`A tall one, yes. If b is the distance between the wheels and h the height of its centre of gravity, a flat curve lets it tip at:`],
["b",`V²/(127 R) = b/(2h)`],
["b",`from class: b = 1.5 m, h = 1 m, R = 250 m, f = 0.15
slides at V = √(127 × 250 × 0.15) = 69 km/h
would tip only at V = √(127 × 250 × 1.5/2) = 154 km/h`],
["v",`On the board there's 109 km/h for the last one, with h taken twice. The formula above gives 154 km/h. In any case it slides first, unless b/(2h) is smaller than f.`],
["h",`How far must the driver see?`],
["v",`You see something. A moment passes before you brake, about 2.5 seconds. Then the car needs a distance to stop.`],
["b",`SSD = v t + v²/(2 g f)
v in m/s, t = 2.5 s to react, f: friction of the tyres along the road`],
["g",FIG.stopping,`How far a car goes before it stops.`],
["v",`[[stopping]] shows both parts, and in the first part of [[stopcar]] you can change the speed.`],
["s",`stopcar`,`First part: where the car stops. Second part: the bend, flat and tilted.`],
["b",`at 80 km/h = 22.2 m/s, f = 0.35
until you brake: v t = 22.2 m/s × 2.5 s = 55.6 m
while you brake: v²/(2 g f) = (22.2 m/s)²/(2 × 9.81 m/s² × 0.35) = 71.9 m
SSD = 55.6 m + 71.9 m = 127 m`],
["v",`The table in the road code, IRC 73, gives a rounded 120 m for this speed. It's the same sum.`],
["d",`The distance for braking grows with the square. At 120 km/h it's more than twice as long.`],
["v",`Uphill it's shorter, and downhill it's longer.`],
["b",`in m/s: SSD = v t + v²/[2 g (f ± n/100)], + uphill, − downhill
in km/h: SSD = V t/3.6 + V²/[254 (f ± n/100)]`],
["v",`Look at the number below the line. With 2g, the speed is in m/s. With 254, it's in km/h, because 2 × 127 = 254 already changes the unit. Only the first part, V t, still needs the 3.6.`],
["v",`If you don't stop but only slow down to the speed U, take U² away:`],
["b",`distance = V t/3.6 + (V² − U²)/[254 (f ± n/100)], with V and U in km/h`],
["v",`On a road with only one lane for both directions, two cars must stop in front of each other. So there you need it twice.`],
["v",`After an accident you can turn it round. Skid marks tell you the friction or the speed: f = v²/(2 g s).`],
["b",`40 km/h = 11.1 m/s, 12.2 m of marks: f = v²/(2 g × length) = (11.1 m/s)²/(2 × 9.81 m/s² × 12.2 m) = 0.516
the road could give 0.70, so the brakes work at 74 %`],
["h",`How far before a village must the speed sign stand?`],
["d",`Say cars come with 90 km/h, and in the village only 30 km/h is allowed. Where do I put the sign?`],
["v",`First find how much road the driver needs from the moment they read the sign. They react for 2.5 s, and then they brake from 90 km/h down to 30 km/h. The road goes 3 % downhill, and f = 0.35:`],
["b",`from class: 90 km/h = 25 m/s
until you brake: 25 m/s × 2.5 s = 62.5 m
while you brake: (90² − 30²)/(254 × (0.35 − 0.03)) = 7200/(254 × 0.32) = 88.6 m
needed in all = 62.5 m + 88.6 m = 151 m`],
["d",`So the sign stands 151 m before the village?`],
["v",`Not quite. The driver doesn't have to reach the sign to read it. They read it while they're still coming towards it. How far away that works depends on the size of the letters and on the eyes. In this exercise it's given: a driver with normal sight can read the sign from 32 m. It isn't calculated from the speed or the 2.5 s.`],
["g",FIG.sign132,`Placing a speed sign. The driver starts to react where the sign can be read, 32 m before reaching it.`],
["v",`So the reacting starts 32 m before the sign. Those 32 m are already part of the 151 m, as [[sign132]] shows, and you subtract them:`],
["b",`sign before the village = 151 m − 32 m = 119 m`],
["d",`Why not at 88.6 m, where the braking begins? The driver has reacted by then.`],
["v",`Because nobody can start to react before they can read the sign. Put it at 88.6 m and see what's left:`],
["b",`read at 88.6 m + 32 m = 120.6 m before the village
after reacting: 120.6 m − 62.5 m = 58.1 m are left
needed for braking: 88.6 m`],
["v",`That's 30.5 m too short, and the car would still do about 58 km/h at the first house. With the sign at 119 m, the driver passes it while still reacting and brakes 30.5 m behind it, exactly 88.6 m before the village.`],
["v",`Now a driver with weaker eyes. 6/9 vision means that they read from 6 m what normal eyes read from 9 m. So they can read this sign only from a shorter distance, and it must stand further out:`],
["b",`reading distance = 32 m × 6/9 = 21.3 m
sign before the village = 151 m − 21.3 m = 130 m`],
["h",`And how far must one see to overtake?`],
["g",FIG.osd132,`A overtakes B while C comes towards them.`],
["v",`Follow A in [[osd132]]. First A follows B for 2 seconds and thinks. Then A speeds up, passes and comes back, in the time T. Meanwhile C comes nearer.`],
["b",`d₁ = v_B t
T = √(4 s/a)
d₂ = v_B T + 2 s
d₃ = v T`],
["v",`s is the gap between the two cars, and a is the acceleration. The gap is what B drives in 0.7 seconds, and 6 m for the length of a car. You can use the speed in m/s or in km/h, but don't mix them:`],
["b",`s = 0.7 v_B + 6 m, with v_B in m/s
s = 0.2 V_B + 6 m, with V_B in km/h`],
["v",`Both are the same formula, because 0.7/3.6 = 0.194, rounded to 0.2. If the question gives another length for the cars, take that instead of 6 m. If it doesn't give the speed of B, take 16 km/h less than the design speed.`],
["b",`from class: 90 km/h, a = 0.833 m/s²: V_B = 90 − 16 = 74 km/h, v_B = 74/3.6 = 20.6 m/s
2 s to decide: d₁ = 20.6 m/s × 2 s = 41 m
gap, with V_B in km/h: s = 0.2 V_B + 6 m = 0.2 × 74 + 6 = 20.8 m
T = √(4 s/a) = √((4 × 20.8 m)/(0.833 m/s²)) = 10 s`],
["b",`d₂ = v_B T + 2 s = 20.6 m/s × 10 s + 2 × 20.8 m = 247 m
d₃ = v T = 25 m/s × 10 s = 250 m
together: 41 m + 247 m + 250 m = 538 m`],
["v",`On a one-way or divided road nobody comes towards you, so d₁ + d₂ = 288 m is enough. If you can't give this distance everywhere, build stretches for overtaking, at least 3 times and better 5 times as long.`],
["v",`Real cars don't speed up evenly. The faster they go, the less they gain: a = α − β v, with v in m/s. Then:`],
["b",`v = (α/β)(1 − e^(−βt)) + v₀ e^(−βt), with v and v₀ in m/s
top speed α/β`],
["b",`a = 4 − 0.04 v, v₀ = 15 m/s: after 30 s 74.4 m/s, and never more than 4/0.04 = 100 m/s`],
["h",`Which sight distance do I need where?`],
["d",`Now I have stopping and overtaking. My notes name four sight distances. What are the other two?`],
["v",`A sight distance is the length of road that a driver can see ahead. How much they need depends on what they have to do. There are four cases, and [[sights132]] compares them for a car at 90 km/h.`],
["g",FIG.sights132,`The four sight distances at 90 km/h, drawn to scale.`],
["v",`First, stopping sight distance, SSD. Something lies on the road, and you must stop before you hit it. Every road needs this everywhere, because something can lie anywhere:`],
["b",`SSD = v t + v²/(2 g f) = 25 m/s × 2.5 s + (25 m/s)²/(2 × 9.81 m/s² × 0.35) = 62.5 m + 91 m = 154 m`],
["v",`Second, head-light sight distance, HSD. At night you see only what your headlights reach. You still have to stop within that, so it's just as long as the SSD. It matters in a dip, where the rising road cuts the light off:`],
["b",`HSD = SSD = 154 m`],
["v",`Third, overtaking sight distance, OSD. You pass a slow car while another one comes towards you. That's the sum from above:`],
["b",`OSD = d₁ + d₂ + d₃ = 538 m`],
["d",`That's half a kilometre! Who can build a hilly road where you see that far?`],
["v",`Often nobody can, it would cost too much. That's what the fourth one is for, the intermediate sight distance, ISD. It's twice the SSD. If two cars come towards each other, each has one SSD to stop, so they don't crash. You can then overtake with care, for example a very slow cart:`],
["b",`ISD = 2 × SSD = 2 × 153.5 m = 307 m`],
["d",`So SSD always, and OSD if I can?`],
["v",`Exactly. And if you can't give the OSD everywhere, give the ISD, and build some long straight stretches where people can overtake.`],
["t",`<table><caption>Which sight distance where?</caption><thead><tr><th>Name</th><th>What must the driver be able to do?</th><th>How long?</th><th>Where is it needed?</th></tr></thead><tbody><tr><td>Stopping (SSD)</td><td>stop before something on the road</td><td>the way while reacting + the way while braking</td><td>on every road, everywhere</td></tr><tr><td>Head-light (HSD)</td><td>stop at night, seeing only by the headlights</td><td>the same as the SSD</td><td>in dips</td></tr><tr><td>Intermediate (ISD)</td><td>stop in time when a car comes towards them</td><td>2 × SSD</td><td>where the OSD isn't possible</td></tr><tr><td>Overtaking (OSD)</td><td>pass a slow car safely</td><td>d₁ + d₂ + d₃, or d₁ + d₂ if nobody comes towards them</td><td>on two-way roads wherever possible, otherwise on special stretches 3 to 5 times as long as the OSD</td></tr></tbody></table>`],
["h",`How much of the rock must go?`],
["d",`Back to our bend. The wall of rock stands right at the inner edge of the road, as in [[rock132]]. From the driver's seat I can see only about 53 m of the road.`],
["v",`Then there are only two honest ways. At 80 km/h they need 127 m to stop. So cut back the wall of rock until they can see 127 m, or put up a sign early enough and make people slow down.`],
["v",`How much rock has to go? Look at the bend from above in [[setb132]]. The car is in the middle of the inner lane, d away from the middle of the road. It drives along the bend, but the driver looks straight across it. No rock may stand in this line of sight.`],
["g",FIG.setb132,`Our bend from above, drawn to scale. The rock between the road and the line of sight must be cut away.`],
["v",`m is how far the rock must be from the middle of the road:`],
["b",`curve longer than the sight distance: m = R − (R − d) cos(α/2), with α/2 = S/[2 (R − d)] in radians`],
["b",`curve shorter: α/2 = L/[2 (R − d)], and add [(S − L)/2] sin(α/2)`],
["v",`Our bend is longer than 127 m, so the first one fits. The road is 7.2 m wide, so each lane is 3.6 m wide, and the middle of the inner lane is d = 1.8 m from the middle of the road:`],
["b",`our bend, R = 200 m, S = 127 m
α/2 = S/[2 (R − d)] = (127 m)/[2 × (200 m − 1.8 m)] = 0.320
m = R − (R − d) cos(α/2) = 200 m − 198.2 m × cos 0.320 = 11.9 m`],
["b",`from the edge of the road = 11.9 m − 3.6 m = 8.3 m`],
["v",`So now the rock begins right at the edge of the road, and it must be cut back by 8.3 m.`],
["b",`from class: R = 400 m, L = 200 m, d = 1.9 m
S = 100 m needs m = 5.0 m
S = 320 m needs m = 29.3 m`],
["h",`Why is the road wider in a bend?`],
["v",`There are two reasons, and each one needs its own width. The first is the vehicle. The rear wheels of a long bus don't follow the front ones, they cut the corner. So the bus takes up more width. This is the mechanical widening:`],
["b",`W_m = n L²/(2R), n lanes, L = 6 m between the axles`],
["v",`The second is the driver. In a bend, people drive less exactly and keep more distance from each other and from the edge. This is the psychological widening:`],
["b",`W_ps = V/(9.5 √R), with V in km/h and R in metres; the 9.5 comes from observation`],
["d",`Do I take the larger one of the two?`],
["v",`No, add them. Both happen at the same time. The bus takes up more width, and its driver also keeps more distance. If you gave only the larger one, the other would be missing:`],
["b",`extra width W_e = W_m + W_ps = n L²/(2R) + V/(9.5 √R)`],
["b",`with 2 lanes, R = 200 m and V = 80 km/h
mechanical: W_m = 2 × (6 m)²/(2 × 200 m) = 0.18 m
psychological: W_ps = 80/(9.5 × √200) = 0.60 m
W_e = 0.18 m + 0.60 m = 0.78 m`],
["v",`If a question asks only for the psychological or only for the mechanical widening, give only that part. If it asks for the extra widening, give the sum.`],
["h",`Why not go straight into the bend?`],
["d",`You told me about that at the pegs. Between the straight and the circle there's a curve that gets tighter little by little.`],
["g",FIG.tilt132,`How the road tilts little by little along the transition. The outer edge rises 1 in N against the inner one.`],
["v",`And the tilt is built up along it, as in [[tilt132]]. For this bend it should be at least about 100 to 120 m long.`],
["v",`Three things decide the length L_t. Here you don't add, you take the largest. Each of the three says how long the same curve must be at least. If it's long enough for the largest, it's long enough for the other two as well:`],
["b",`comfort: L_t = V³/(46.7 C R), with V in km/h
C = 80/(75 + V), with V in km/h, between 0.5 and 0.8 m/s³`],
["v",`So you need only the speed in km/h. In many books you'll find the same formula with the small v. The 46.7 is only the change of the unit, 3.6³:`],
["b",`the same in m/s: L_t = v³/(C R), with v in m/s`],
["b",`tilt: L_t = N e (W + W_e) if the road turns about its inner edge, half of it if it turns about the middle. It rises 1 in N, for example 1 in 150`],
["b",`code: L_t = 2.7 V²/R on the plain, V²/R in the hills`],
["b",`our bend, 7.2 m wide, 1 in 200
comfort: C = 80/(75 + 80) = 0.516, so L_t = 80³/(46.7 × 0.516 × 200) = 106 m
tilt: L_t = 200 × 0.07 × (7.2 m + 0.78 m) = 112 m
code: L_t = 2.7 × 80²/200 = 86 m
take the largest: 112 m`],
["v",`The best shape for it is a spiral, whose bend grows evenly with its length.`],
["h",`And when the road goes over a hill?`],
["d",`On the top of a hill I can't see what's coming either.`],
["v",`So the hilltop must be rounded enough for you to see the stopping distance. In a dip you can see well by day, but at night the headlights shine into the road just in front of you. So there the light decides. Both are designed as parabolas. Compare the two in [[vert132]].`],
["g",FIG.vert132,`On a summit the hill hides the road. In a dip at night, the headlights end where the road rises into the beam.`],
["v",`N is the change of the slope: 1 in 25 up and 1 in 40 down is 0.04 + 0.025 = 0.065. S is the sight distance.`],
["t",`<table><caption>Length L of a vertical curve</caption><thead><tr><th>Curve</th><th>L longer than S</th><th>L shorter than S</th></tr></thead><tbody><tr><td>Summit, to stop (eye 1.2 m, object 0.15 m)</td><td>N S²/4.4</td><td>2S − 4.4/N</td></tr><tr><td>Summit, to overtake (both 1.2 m)</td><td>N S²/9.6</td><td>2S − 9.6/N</td></tr><tr><td>Dip, headlights 0.75 m high, 1° up</td><td>N S²/(1.5 + 0.035 S)</td><td>2S − (1.5 + 0.035 S)/N</td></tr><tr><td>Dip, for comfort</td><td>2 √(N v³/C)</td><td>–</td></tr></tbody></table>`],
["b",`other heights: N S²/(√(2H) + √(2h))²`],
["b",`4.4 = (√(2 × 1.2) + √(2 × 0.15))², the eye 1.2 m and the obstacle 0.15 m above the road
summit: N = 0.065, S = 120 m: L = N S²/4.4 = 0.065 × 120²/4.4 = 213 m, longer than S = 120 m, so the formula fits`],
["v",`And the 1.5 + 0.035 S of the dip? The lamp is 0.75 m high, and its light rises by tan 1° = 0.0175 of the way. Both count twice: 2 × 0.75 = 1.5 and 2 × 0.0175 = 0.035.`],
["b",`dip: 1 in 30 down, 1 in 25 up, 100 km/h: N = 1/30 + 1/25 = 0.0733, S = 182 m
below the line: 1.5 + 0.035 × 182 = 7.87
L = N S²/(1.5 + 0.035 S) = 0.0733 × 182²/7.87 = 309 m, for lamps 0.75 m high that shine 1° upward
comfort: 102 m
take the larger: 309 m`],
["v",`Begin with the first column. If the answer isn't longer than S, take the second.`],
["b",`below the tangent at the distance x: y = N x²/(2L)
highest or lowest point: x = n₁ L/N from the start`],
["b",`from class: 1 in 30 up, 1 in 20 down, S = 142 m: N = 0.0833, L = 382 m, highest point after 0.0333 × 382/0.0833 = 153 m`],
["v",`That point matters in a dip. There the water collects, so there goes the drain.`],
["h",`What should be done here tomorrow?`],
["d",`Tomorrow: a sign 200 m before the bend, 60 km/h, and arrows on the wall of rock. This month: tilt the road by 7 % and widen it by 80 cm. And then cut back the rock by about 8 m.`],
["v",`And open that file again.`]
]);
NAGAR.sheet(13,2,[[`Small v and capital V`,`v = speed in m/s<br>V = speed in km/h<br>V = 3.6 v`],[`Stopping sight distance`,`in m/s: v t + v²/[2g (f ± 0.01 n)]<br>in km/h: V t/3.6 + V²/[254 (f ± 0.01 n)]<br>+ uphill, − downhill`,`t in s, n in %, distances in m`],[`Distance to slow down to U`,`V t/3.6 + (V² − U²)/[254 (f ± n/100)], V and U in km/h`,`n in %, t in s, distance in m`],[`Other sight distances`,`HSD = SSD<br>ISD = 2 × SSD<br>OSD = d₁ + d₂ + d₃`],[`Overtaking`,`d₁ = v_B t<br>d₂ = v_B T + 2 s<br>d₃ = v T`,`v_B and v in m/s, t and T in s, s in m`],[`Overtaking, time`,`T = √(4 s/a)`,`s in m, a in m/s², T in s`],[`Overtaking, gap between the cars`,`s = 0.7 v_B + 6 m, with v_B in m/s<br>s = 0.2 V_B + 6 m, with V_B in km/h`,`s in m`],[`Speeding up`,`v = (α/β)(1 − e^(−βt)) + v₀ e^(−βt), with v and v₀ in m/s`,`t in s, β per second`],[`Superelevation`,`e + f = V²/(127R)`,`V in km/h, R in m`],[`Tilt for mixed traffic`,`e = V²/(225 R)`,`V in km/h, R in m`],[`Curve that needs no tilt`,`R = V²/(225 × camber)`,`V in km/h, R in m, camber as a share: 0.02, not 2`],[`Smallest radius`,`R = V²/[127 (e_max + f)]`,`V in km/h, R in m, e as a share: 0.07, not 7`],[`Allowed speed`,`V = √[127 R (e + f)]`,`V in km/h, R in m, e as a share`],[`Tipping over`,`V²/(127 R) = b/(2h)`,`V in km/h, R in m, b and h in the same unit`],[`Transition, length for comfort`,`L_t = V³/(46.7 C R), with V in km/h<br>the same in m/s: L_t = v³/(C R), with v in m/s<br>C = 80/(75 + V), with V in km/h, between 0.5 and 0.8 m/s³`,`C in m/s³, R and L_t in m`],[`Transition, length for the tilt`,`L_t = N e (W + W_e)`,`W, W_e and L_t in m, N from a slope of 1 in N`],[`Transition, length by the code`,`L_t = 2.7 V²/R on the plain<br>V²/R in the hills, with V in km/h<br>of these three lengths, take the largest`,`R and L_t in m`],[`Extra width: add both parts`,`mechanical: W_m = n L²/(2R)<br>psychological: W_ps = V/(9.5 √R), with V in km/h<br>W_e = W_m + W_ps`,`n = number of lanes, L = 6.1 m (length between the axles), R and widths in m`],[`Clear space inside a bend`,`m = R − (R − d) cos(α/2)<br>α/2 = S/[2 (R − d)]`,`lengths in m`],[`Clear space, sight longer than the bend`,`α/2 = L/[2 (R − d)]<br>add [(S − L)/2] sin(α/2)`],[`Vertical curve`,`y = N x²/(2L)<br>highest or lowest point: x = n₁ L/N`],[`Summit, to stop`,`L = N S²/4.4<br>shorter than S: L = 2S − 4.4/N`,`S and L in m, N as a share: 1 in 25 is 0.04 (eye 1.2 m, object 0.15 m)`],[`Summit, to overtake`,`L = N S²/9.6<br>shorter than S: L = 2S − 9.6/N`,`S and L in m, N as a share (eye and object 1.2 m)`],[`Dip, headlights`,`L = N S²/(1.5 + 0.035 S)<br>shorter than S: L = 2S − (1.5 + 0.035 S)/N`,`S and L in m, N as a share (lamp 0.75 m high, beam 1° up)`],[`Dip, for comfort`,`L = 2 √(N v³/C)`,`v in m/s, C in m/s³ (0.6), N as a share, L in m (with V in km/h: L = 0.38 √(N V³))`]],[`First, the units`,0,[`<table><caption>Design speed in km/h (IRC 73, Table 2): first the ruling speed, then the least</caption><thead><tr><th>Road</th><th>Plain</th><th>Rolling</th><th>Mountainous</th><th>Steep</th></tr></thead><tbody><tr><td>National and state highway</td><td>100, 80</td><td>80, 65</td><td>50, 40</td><td>40, 30</td></tr><tr><td>Major district road</td><td>80, 65</td><td>65, 50</td><td>40, 30</td><td>30, 20</td></tr><tr><td>Other district road</td><td>65, 50</td><td>50, 40</td><td>30, 25</td><td>25, 20</td></tr><tr><td>Village road</td><td>50, 40</td><td>40, 35</td><td>25, 20</td><td>25, 20</td></tr></tbody></table>`],`Seeing far enough`,1,2,3,4,5,6,7,[0],[`<table><caption>Sight distances of IRC 73, with 2.5 s to react</caption><thead><tr><th>Speed</th><th>Grip f</th><th>To stop</th><th>To overtake</th></tr></thead><tbody><tr><td>20 km/h</td><td>0.40</td><td>20 m</td><td>–</td></tr><tr><td>30 km/h</td><td>0.40</td><td>30 m</td><td>–</td></tr><tr><td>40 km/h</td><td>0.38</td><td>45 m</td><td>165 m</td></tr><tr><td>50 km/h</td><td>0.37</td><td>60 m</td><td>235 m</td></tr><tr><td>60 km/h</td><td>0.36</td><td>80 m</td><td>300 m</td></tr><tr><td>65 km/h</td><td>0.36</td><td>90 m</td><td>340 m</td></tr><tr><td>80 km/h</td><td>0.35</td><td>120 m</td><td>470 m</td></tr><tr><td>100 km/h</td><td>0.35</td><td>180 m</td><td>640 m</td></tr></tbody></table>`],`Tilt (superelevation) and radius`,8,9,10,11,12,13,[`<table><caption>Largest tilt (IRC 73)</caption><thead><tr><th>Where</th><th>e</th></tr></thead><tbody><tr><td>Plain and rolling land</td><td>7 %</td></tr><tr><td>Hills with snow</td><td>7 %</td></tr><tr><td>Hills without snow</td><td>10 %</td></tr><tr><td>Grip to the side, everywhere</td><td>f = 0.15</td></tr></tbody></table>`],[`<table><caption>Smallest radius for national and state highways (IRC 73, Table 16)</caption><thead><tr><th>Land</th><th>Ruling</th><th>Least</th></tr></thead><tbody><tr><td>Plain</td><td>360 m</td><td>230 m</td></tr><tr><td>Rolling</td><td>230 m</td><td>155 m</td></tr><tr><td>Mountainous, no snow</td><td>80 m</td><td>50 m</td></tr><tr><td>Steep, no snow</td><td>50 m</td><td>30 m</td></tr></tbody></table>`],`Transition curve`,14,15,16,[`<table><caption>How fast may the tilt grow along the road? (IRC 73)</caption><thead><tr><th>Land</th><th>Slope of the edge</th></tr></thead><tbody><tr><td>Plain and rolling</td><td>not steeper than 1 in 150</td></tr><tr><td>Mountainous and steep</td><td>not steeper than 1 in 60</td></tr></tbody></table>`],`Wider road and clear view in a bend`,17,18,19,[`<table><caption>Extra width from the table of IRC 73 (Table 18)</caption><thead><tr><th>Radius</th><th>Two lanes</th><th>One lane</th></tr></thead><tbody><tr><td>up to 20 m</td><td>1.5 m</td><td>0.9 m</td></tr><tr><td>21 to 40 m</td><td>1.5 m</td><td>0.6 m</td></tr><tr><td>41 to 60 m</td><td>1.2 m</td><td>0.6 m</td></tr><tr><td>61 to 100 m</td><td>0.9 m</td><td>none</td></tr><tr><td>101 to 300 m</td><td>0.6 m</td><td>none</td></tr><tr><td>above 300 m</td><td>none</td><td>none</td></tr></tbody></table>`],`Vertical curves`,20,21,22,23,24,[1],[`<table><caption>How steep may the road be? (IRC 73, Table 19)</caption><thead><tr><th>Land</th><th>Ruling</th><th>Limiting</th><th>Exceptional, at most 100 m long</th></tr></thead><tbody><tr><td>Plain or rolling</td><td>3.3 % (1 in 30)</td><td>5 % (1 in 20)</td><td>6.7 % (1 in 15)</td></tr><tr><td>Mountainous, and steep above 3000 m</td><td>5 % (1 in 20)</td><td>6 % (1 in 16.7)</td><td>7 % (1 in 14.3)</td></tr><tr><td>Steep, up to 3000 m</td><td>6 % (1 in 16.7)</td><td>7 % (1 in 14.3)</td><td>8 % (1 in 12.5)</td></tr></tbody></table>`]]);
NAGAR.scene(13,2,{
talk:[
["n",`At the sharp curve above the ghat, the railing is torn away. Below, in the trees, something metallic still glitters.`],
["d",`Bhagavān, the inquiry blamed the driver. Too fast, they wrote, and closed the file. But I've walked up from the other side. The road is straight for a kilometre. Then it bends to the left around a wall of rock, and the rock hides the bend until you're in it. And there's no sign. Was it really only the driver?`],
["v",`What would you have done at the wheel?`],
["d",`The same, probably. The road told me that everything was fine, until it was too late.`],
["v",`So let's ask the question that the inquiry didn't ask. At what speed can this curve be driven?`]
],
feeling:`<p>In a bend, friction and the tilt of the road must pull a car inward: e + f = V²/127R. The driver must also be able to see as far as the car needs to stop, about 127 m at 80 km/h. A good road tells the driver early enough what's coming. Where it doesn't, the road shares the blame.</p>`,
voice:{who:`The curve speaks`,text:`<p>For half a mile I kept my peace<br>and let him think the way was wide.<br>Then came the rock, and no release,<br>and nothing tilted on my side.</p><p>They wrote, "Too fast." It may be so.<br>But who had told him to be slow?<br>Just lean me in, and let him know<br>I'm here, two hundred yards ago.</p>`},
mistakes:[`People build in the 0.142. Then a slow cart slides to the inside.`,`In (b) people take 11.2/3 as the speed. That's the average, at the start it was twice as fast.`,`People take 0.03 − 0.025. One goes up and one goes down, so the change is the sum.`],
why:[`The tilt and the friction together give the pull to the inside.`,`On a narrow road, two cars may come towards each other, and both have to stop.`,`Going down, gravity pulls the car on, so it takes longer to stop.`,`In a bend, drivers keep more distance from each other and from the edge.`,`From a height of 1.2 m, the driver must see an object of 0.15 m over the top.`,`The pull to the side and the tilt of the road increase slowly and not all at once.`]
});
NAGAR.lesson(13,3,[
["h",`What is a road surface made of?`],
["v",`Of stones that carry the load, and bitumen that holds them together. Nine tenths are stone.`],
["d",`Then it's like concrete, with bitumen and not cement?`],
["v",`A good comparison. But cement becomes stone, and bitumen stays a thick liquid for ever. In the cold it's hard, and in the heat it's soft.`],
["p",`g-paver`,`Bitumen mix being laid.`],
["h",`How much bitumen is right?`],
["v",`Between the stones there are gaps. The bitumen fills a part of them. What happens if it fills all of them?`],
["d",`In summer it expands, and there's no room left. So it's pressed out at the top!`],
["v",`That's what you see. It's called bleeding. In the rain such a place is as slippery as soap. And the stones are swimming, so the wheels press ruts into it.`],
["g",FIG.marshall,`Marshall curves: stability, flow, air voids. How strength and air gaps change with the amount of bitumen. Typical curves.`],
["v",`[[marshall]] shows the Marshall curves. The bitumen content runs sideways in all of them. The stability has a peak, the flow rises and the air voids fall.`],
["v",`Try it in [[bitumen]]. Take much bitumen first, then hardly any, and let the wheel roll.`],
["s",`bitumen`,`A wheel rolls over the road again and again. Change the amount of bitumen.`],
["d",`And with too little, the stones don't stick, and they come out one by one.`],
["y",`HcOZmbPcAAQ`,`The Marshall test in a laboratory, from mixing to crushing the sample (5 minutes).`],
["v",`So you need about 4 % of air. You make small samples with different amounts and measure them. Bruce Marshall worked out this method, and [[HcOZmbPcAAQ]] shows it in a laboratory.`],
["b",`G_mm = 2.45: density without any air, G_mb = 2.35: density of the sample
air: (G_mm − G_mb)/G_mm = (2.45 − 2.35)/2.45 = 0.041 = 4.1 %`],
["b",`room between the stones: 100 − (G_mb × share of stones in %)/(G of the stones) = 100 − 2.35 × 94.5/2.65 = 16.2 %`],
["b",`how much of it is filled: (room − air)/room = (16.2 − 4.1)/16.2 = 75 %`],
["d",`So a quarter of the room stays empty, on purpose.`],
["v",`Where does the 2.45 come from? It's the density that the mix would have without any air. Weigh each part and divide by its own density:`],
["b",`G_mm = total mass/[M₁/G₁ + M₂/G₂ + ... + M_b/G_b]`],
["b",`from class: 900 g of stones with G = 2.74, 680 g with 2.68, 300 g with 2.62, and 120 g of bitumen with 1.04
total mass: 900 + 680 + 300 + 120 = 2000 g
volume: 900/2.74 + 680/2.68 + 300/2.62 + 120/1.04 = 812 cm³
G_mm = (2000 g)/(812 cm³) = 2.463 g/cm³`],
["b",`a sample of 640 g has 268 cm³: G_mb = (640 g)/(268 cm³) = 2.388 g/cm³
air: (2.463 − 2.388)/2.463 = 0.0305 = 3.05 %`],
["b",`bitumen by volume: (120 g)/(2000 g) × 2.388/1.04 = 0.138 = 13.8 %
room between the stones: 3.05 % + 13.8 % = 16.8 %
filled: (13.8 %)/(16.8 %) = 0.82 = 82 %`],
["t",`<table><caption>More bitumen, and what happens</caption><thead><tr><th>Strength (stability)</th><th>Sinks in (flow)</th><th>Air</th><th>Room filled</th></tr></thead><tbody><tr><td>grows, then falls</td><td>grows</td><td>falls</td><td>grows</td></tr></tbody></table>`],
["v",`You take the average of three amounts: the one with the greatest strength, the one with the greatest density, and the one with 4 % air. That's the best amount.`],
["h",`Is every stone good enough?`],
["v",`No. Ask what will happen to it. [[stone133]] shows the three most important tests. Wheels press on it: crush some in a machine. They rub on it: turn it in a drum with steel balls. They hit it: drop a weight on it. And look at its shape. Flat and needle-shaped stones break.`],
["g",FIG.stone133,`Three tests of the stones: slowly pressed, hit, and rubbed.`],
["t",`<table><caption>Tests for stones (IS 2386)</caption><thead><tr><th>Test</th><th>Shows</th><th>How</th><th>Limit for the top layer</th></tr></thead><tbody><tr><td>Crushing value</td><td>strength</td><td>40 t slowly in 10 minutes, what passes 2.36 mm</td><td>30 % (45 % below)</td></tr><tr><td>Impact value</td><td>toughness</td><td>15 blows, 13.5 to 14 kg from 38 cm, what passes 2.36 mm</td><td>30 %</td></tr><tr><td>Los Angeles</td><td>hardness</td><td>drum with steel balls, 500 turns, what passes 1.7 mm</td><td>30 % (50 % below)</td></tr><tr><td>Soundness</td><td>stands frost and weather</td><td>soaked in sodium or magnesium sulphate and dried, again and again</td><td>loses 12 % or 18 %</td></tr><tr><td>Water absorption</td><td>pores</td><td>24 hours in water</td><td>0.6 %, up to 2 %</td></tr><tr><td>Stripping</td><td>does bitumen stick?</td><td>coated stones in water at 40 °C, 24 hours</td><td>5 %</td></tr></tbody></table>`],
["t",`<table><caption>Shape</caption><thead><tr><th>Name</th><th>Meaning</th></tr></thead><tbody><tr><td>Flaky</td><td>thinner than 0.6 of its average size</td></tr><tr><td>Long</td><td>longer than 1.8 times its average size</td></tr><tr><td>Angularity number</td><td>67 − share of solid stone in %. 0 for round pebbles, up to 11 for broken stone</td></tr></tbody></table>`],
["b",`flaky first, then the long ones from what's left: 500 g with 40 g flaky and 60 g long ones
flaky: (40 g)/(500 g) = 0.08 = 8 %
long: (60 g)/(460 g) = 0.13 = 13 %
together 8 % + 13 % = 21 %`],
["b",`angularity number = 67 − 100 W/(C G), where 67 is the share in % that round stones fill
5.19 kg of stones (G = 2.7) in a pot that holds 3 kg of water: 67 − 100 × 5.19/(2.7 × 3) = 3`],
["d",`And does bitumen stick to every stone?`],
["v",`You've asked something that many forget. Put coated stones in warm water for a day. If the bitumen comes off, the rain will do it on the road too. Then you add a little lime. Stones with a lot of quartz like water better than bitumen, and lime changes their surface so that the bitumen holds on.`],
["h",`Is all bitumen the same?`],
["v",`Push a needle into it for 5 seconds. How deep it goes tells you how hard it is. Then warm it up until a steel ball sinks through. That's its softening point. For hot plains, you need a harder one than for Kashmir.`],
["t",`<table><caption>Tests for bitumen</caption><thead><tr><th>Test</th><th>Shows</th><th>Result</th></tr></thead><tbody><tr><td>Penetration, 100 g, 5 s, 25 °C</td><td>hardness</td><td>in tenths of a mm. 80/100 means 8 to 10 mm</td></tr><tr><td>Softening point, ring and ball</td><td>what heat does</td><td>°C</td></tr><tr><td>Ductility, pulled at 27 °C</td><td>how far it stretches</td><td>at least about 75 cm</td></tr><tr><td>Viscosity</td><td>how thick it is</td><td>since 2006 the grades are called after it: VG 10, 20, 30, 40</td></tr><tr><td>Flash and fire point (Pensky–Martens)</td><td>when it may burn</td><td>above 220 °C</td></tr><tr><td>Thin film oven</td><td>how it ages</td><td>loss of mass</td></tr></tbody></table>`],
["v",`Bitumen comes from crude oil. Tar comes from coal, gets softer in the heat and is poisonous. Today only bitumen is used.`],
["d",`Here they've probably used the soft one for both.`],
["v",`And if it has to be used cold, you mix it with water into an emulsion. It looks like brown milk. When it touches the stones, it turns black and sticks.`],
["v",`You can also thin it with petrol or diesel. That's called cutback. It's good in the cold, but the petrol goes into the air.`],
["h",`What lies under all that?`],
["d",`The stones carry the load. And who carries the stones?`],
["v",`The soil. To find out how strong it is, press a steel piston into it and compare with crushed stone.`],
["b",`CBR = load on this soil/load on crushed stone, both at 2.5 mm. For crushed stone it's always 1370 kg
this soil takes 79 kg: (79 kg)/(1370 kg) = 0.058 = 5.8 %`],
["t",`<table><caption>The standard for the piston of 50 mm</caption><thead><tr><th>Pressed in by</th><th>Load</th><th>Pressure</th></tr></thead><tbody><tr><td>2.5 mm</td><td>1370 kg</td><td>70 kg/cm² = 6.9 N/mm²</td></tr><tr><td>5.0 mm</td><td>2055 kg</td><td>105 kg/cm² = 10.3 N/mm²</td></tr></tbody></table>`],
["v",`Usually the value at 2.5 mm is the larger one. If the one at 5 mm is larger, repeat the test. If it happens again, take the one at 5 mm.`],
["d",`Only 6 % as strong as stone?`],
["v",`That's quite usual. Below about 5 % it's poor. The weaker the soil, the thicker the road above it. That's the next chapter.`],
["h",`Can rubbish be used in a road?`],
["d",`Someone told me that they put plastic bags into roads. Is that just to get rid of them?`],
["v",`No, it's a good idea. Shredded plastic melts on the hot stones and covers them, so the bitumen sticks better and water can't get in. And from Act 12 you know where to find it. Old tyres can be ground and mixed in as well. And old road surfaces can be broken up, heated and used again.`],
["d",`What can be done with this stretch?`],
["v",`Spread hot sand and small stones on it and roll them in. They take up the extra bitumen. But the mix itself is wrong, so one day it has to come out.`]
]);
NAGAR.sheet(13,3,[[`Density without air`,`G_mm = (total mass)/[M₁/G₁ + M₂/G₂ + ... + M_b/G_b]`],[`Air voids`,`V_a = (G_mm − G_mb)/G_mm × 100`],[`VMA`,`100 − G_mb P_s/G_sb`],[`VFB`,`(VMA − V_a)/VMA × 100`],[`Angularity number`,`67 − 100 W/(C G)`],[`CBR`,`(load on the soil)/(load on crushed stone) × 100`]],[`Bitumen mix`,0,1,2,3,[0],`Stones`,4,[1],[2],`Bitumen`,[3],`Ground`,5,[4]]);
NAGAR.scene(13,3,{
talk:[
["n",`The highway at noon in May. In the wheel tracks, the road shines black and wet. Deivyanshuu's sandal sticks to it.`],
["d",`Bhagavān, it looks as if the road were sweating. Is it melting in this heat?`],
["v",`A little. But the next stretch is just as hot, and it's dry and grey. Compare the two.`],
["d",`There I can see stones. Here there's only black. So there's more tar in this one?`],
["v",`More bitumen, yes. Somebody thought that more glue makes a better road. Let's see why that isn't true.`]
],
feeling:`<p>In a bituminous road, stones carry the load and bitumen holds them together. About 4 % of air must be left, so that the bitumen can expand in the heat. With too much bitumen it comes to the surface and the road gets slippery and soft. With too little, the stones come loose. Test the stones, the bitumen and the soil beneath.</p>`,
voice:{who:`The sweating road speaks`,text:`<p>They poured me rich, they poured me black,<br>"The more," they said, "the longer it will last."<br>But in the sun I can't hold back,<br>I rise, I shine, I hold you fast.</p><p>I only need a little glue<br>and some few holes to breathe in May.<br>Give stone to stone its honest due,<br>and I'll lie cool beneath your way.</p>`},
mistakes:[`People use 2.45 for the room. The sample weighs 2.35, with its air.`,`People take the average. The larger value counts.`],
why:[`The deeper the needle goes, the softer the bitumen.`,`It's the load that crushed stone needs at this depth.`,`The stones rub against each other and the balls, and you weigh how much has become dust.`,`If all gaps are full, the bitumen has nowhere to go but up.`,`It must turn from liquid to sticky as soon as it touches the stones.`,`Traffic presses it together a bit more, and the bitumen expands in the heat. Both need room.`]
});
NAGAR.lesson(13,4,[
["h",`How much damage does a heavy lorry do?`],
["v",`Around 1960, in Illinois, they built test roads and let lorries drive in circles for two years, day and night. The result surprised everyone. The damage grows with about the fourth power of the load on an axle.`],
["b",`damage = (axle load/standard axle load)⁴
twice the load: 2⁴ = 16 times the damage`],
["d",`Sixteen! So one such lorry wears out the road like sixteen normal ones!`],
["g",FIG.fourth,`Fourth power law (axle damage curve). Damage done by one axle, compared with the standard axle of 80 kN.`],
["v",`[[fourth]] shows the fourth power law as a curve. The axle load runs sideways, the damage upwards.`],
["v",`Put any axle on the road in the first part of [[axles]] and read the damage. And a car? Its axle has about 8 kN, a tenth of the standard.`],
["s",`axles`,`First part: one road, and axles of any weight. Second part: the layers under one wheel.`],
["b",`a car's axle of 8 kN against the standard axle of 80 kN: ((8 kN)/(80 kN))⁴ = 1/10 000`],
["d",`So ten thousand cars do as much as one lorry axle. Then I can leave out all the cars.`],
["v",`When you design the thickness, yes.`],
["t",`<table><caption>The standard axle depends on the wheels (IRC 37)</caption><thead><tr><th>Axle</th><th>Standard load</th></tr></thead><tbody><tr><td>Single, one wheel on each side</td><td>65 kN</td></tr><tr><td>Single, two wheels on each side</td><td>80 kN</td></tr><tr><td>Tandem, two axles close together</td><td>148 kN</td></tr><tr><td>Tridem, three</td><td>224 kN</td></tr></tbody></table>`],
["b",`a lorry with 180 kN on a single and 392 kN on a tandem axle
the standards are 80 kN for a single and 148 kN for a tandem axle
single: ((180 kN)/(80 kN))⁴ = 25.6
tandem: ((392 kN)/(148 kN))⁴ = 49.2
together: 25.6 + 49.2 = 75 standard axles`],
["h",`How do I count the traffic, then?`],
["v",`Turn every axle into standard axles of 80 kN. Weigh some lorries. Suppose 30 % of the axles have half the standard load, 35 % just the standard, 25 % one and a half times, and 10 % twice.`],
["b",`F = Σ(share × (load/standard)⁴) = 0.30 × 0.5⁴ + 0.35 × 1⁴ + 0.25 × 1.5⁴ + 0.10 × 2⁴ = 0.02 + 0.35 + 1.27 + 1.60 = 3.2`],
["g",FIG.share134,`Few heavy axles do most of the damage. Blue: share of the axles. Red: share of the damage.`],
["d",`The 10 % that are overloaded do half of the damage! I see it in [[share134]].`],
["v",`This number for one lorry is called the vehicle damage factor. If every lorry has two axles, divide the sum by half the number of axles. You have to weigh at least 20 % of the lorries if there are up to 3000 a day, 15 % up to 6000, and 10 % above.`],
["t",`<table><caption>If you can't weigh them (IRC 37)</caption><thead><tr><th>Lorries a day</th><th>Plains</th><th>Hills</th></tr></thead><tbody><tr><td>up to 150</td><td>1.7</td><td>0.6</td></tr><tr><td>150 to 1500</td><td>3.9</td><td>1.7</td></tr><tr><td>above 1500</td><td>5.0</td><td>2.8</td></tr></tbody></table>`],
["t",`<table><caption>Share on the busiest lane</caption><thead><tr><th>Lanes</th><th>Undivided, count both directions</th><th>Divided, count the busier direction</th></tr></thead><tbody><tr><td>1</td><td>1.0</td><td>–</td></tr><tr><td>2 (each side, if divided)</td><td>0.50</td><td>0.75</td></tr><tr><td>3 each side</td><td>–</td><td>0.60</td></tr><tr><td>4 (each side, if divided)</td><td>0.40</td><td>0.45</td></tr></tbody></table>`],
["b",`N = 365 A [(1 + r)ⁿ − 1]/r × D × F, with A = P (1 + r)^x for the x years until it opens`],
["b",`from class: 1200 lorries, 12 % growth, 5 years to build, 15 to use, F = 3, two lanes
when it opens: A = 1200 × 1.12⁵ = 2115 lorries a day
growth: [(1.12)¹⁵ − 1]/0.12 = 37.28
N = 365 × 2115 × 37.28 × 0.5 × 3 = 43 million standard axles`],
["v",`Now look at the whole life. 2000 lorries a day, 5 % more each year, 15 years, and half of them on the busier side.`],
["b",`[(1.05)¹⁵ − 1]/0.05 = 21.6
N = 365 × A × 21.6 × D × F = 365 × 2000 × 21.6 × 0.5 × 3.23 = 25.4 million standard axles`],
["d",`And what was it designed for?`],
["v",`For normal lorries, about 5 million. After four years that was used up. The road did its work honestly. It was just given five times as much.`],
["h",`Why does a road have layers?`],
["d",`I see four layers in this broken edge. Why not simply one thick one?`],
["v",`A wheel presses with 0.7 N/mm² on an area as large as your hand. The soil below can take only a tenth of that or less. So each layer spreads the load over a larger area, as in [[layers]] and in the second part of [[axles]].`],
["g",FIG.layers,`How the layers spread the load of a wheel.`],
["d",`Then the best material must be at the top, where the pressure is highest, and the cheaper ones below.`],
["v",`That's the whole idea. And the thinner the road or the weaker the soil, the more arrives at the bottom.`],
["h",`How does a road die?`],
["v",`In two ways. Bend a piece of wire back and forth. The black layer bends a little under every wheel, and after millions of times it cracks at its bottom. The crack grows up, the rain goes in, and a hole begins.`],
["d",`And the other way?`],
["v",`The soil below gets pressed a tiny bit deeper each time. After millions of times you have ruts. IRC 37 limits both: how much the bottom of the black layer is stretched, and how much the top of the soil is pressed.`],
["t",`<table><caption>The two limits</caption><thead><tr><th>Way</th><th>Strain that counts</th><th>Road is worn out when</th></tr></thead><tbody><tr><td>Fatigue cracks</td><td>sideways stretch at the bottom of the black layer</td><td>20 % of the surface is cracked</td></tr><tr><td>Ruts</td><td>upright squeeze at the top of the soil</td><td>ruts are 20 mm deep</td></tr></tbody></table>`],
["v",`With the traffic and the CBR of the soil, you read the layers from the charts of IRC 37. For CBR 8 % and 30 million axles, that's about 200 mm of gravel, 250 mm of crushed stone, and 145 mm of black layers.`],
["h",`What do two wheels side by side do?`],
["v",`Near the surface each one works alone. Deep down, their loads have run together and it feels like one wheel with both loads.`],
["g",FIG.eswl134,`Equivalent single wheel load (ESWL). Two wheels, and the single wheel that would press just as hard at each depth.`],
["v",`Look at the two wheels in [[eswl134]]. The load of that single wheel is called the equivalent single wheel load, ESWL. Down to the depth d/2 it's P, below 2S it's 2P.`],
["b",`down to half the gap d: one wheel, P
below twice the distance S: 2P
between: a straight line on log paper`],
["v",`From P to 2P the logarithm grows by log 2 = 0.301. This is shared out between the depths d/2 and 2S.`],
["b",`log(ESWL) = log P + 0.301 log(2z/d)/log(4S/d)`],
["b",`from class: P = 20 kN on each wheel, S = 400 mm, tyre 240 mm wide, so d = 400 − 240 = 160 mm
down to d/2 = 80 mm: 20 kN
below 2S = 800 mm: 40 kN
at 500 mm: 34.7 kN`],
["h",`What should be done here?`],
["d",`A thicker road? But if the lorries get even heavier, it's the same story in five years.`],
["v",`What's cheaper: 20 km of new road or one weighbridge at the gate of the quarry?`],
["d",`A weighbridge. And someone who can't be bribed.`],
["v",`The second is harder to build.`]
]);
NAGAR.sheet(13,4,[[`Traffic when it opens`,`A = P (1 + r)^x`],[`Cumulative axles`,`N = 365 A [(1 + r)ⁿ − 1]/r × D × F`,`A in commercial vehicles a day, N in standard axles, n in years, r as a share`],[`Equivalence`,`damage = (axle load/standard load)⁴`,`standard axle 80 kN (8160 kg)`],[`Vehicle damage factor`,`F = Σ(share × (load/standard)⁴)`],[`Two wheels as one`,`log(ESWL) = log P + 0.301 log(2z/d)/log(4S/d)`,`loads in the same unit, d, S and z in the same unit`]],[`How many axles`,0,1,2,3,[0],[1],[2],`Two wheels`,4,`Limits`,[3]]);
NAGAR.scene(13,4,{
talk:[
["n",`Past the quarry, the highway is one long row of holes. A lorry loaded high with stone sways through them.`],
["d",`Bhagavān, this road is only four years old, and it was made for fifteen. I counted the lorries this morning. There are about as many as in the plan. The road was built properly, the cores prove it. What's left?`],
["v",`You've counted them. Have you weighed them?`],
["d",`No. But the driver told me himself that he carries twice what's allowed. Twice the load, so twice the damage?`],
["v",`That's what everyone believes. If it were true, this road would be good for some years yet.`]
],
feeling:`<p>The damage to a road grows with about the fourth power of the axle load. An axle with twice the load does sixteen times the damage, and cars do almost none. So traffic is counted in standard axles of 80 kN. Each layer spreads the load, so that the soil can bear it. Controlling overloaded lorries is the cheapest way to keep a road.</p>`,
voice:{who:`The quarry road speaks`,text:`<p>They gave me fifteen years to live,<br>and I'd have lived them, every one.<br>But what I had in me to give<br>in four short years was drawn and done.</p><p>One wheel too heavy, sixteen fold<br>is what it takes from me each time.<br>Go weigh them at the gate. I'll hold<br>for any honest load, and shine.</p>`},
mistakes:[`People count the cars too. Ten thousand of them do as much as one axle.`],
why:[`This is the axle that was chosen as the unit: a single axle with twin wheels and 80 kN.`,`2⁴ = 16.`,`At the bottom of the black layer cracks begin, and at the top of the soil ruts begin.`,`You weigh the axles of many lorries and change each into standard axles.`,`Deep down, the two wheels act like one wheel with their loads added.`,`One axle with twice the load does as much damage as sixteen normal ones.`]
});
NAGAR.lesson(13,5,[
["h",`How much does a corner bear?`],
["v",`At the corner, the slab sticks out like a small balcony. H. M. Westergaard calculated it in 1926.`],
["v",`At the distance x from the tip the corner is 2x wide, and the moment is P x. With Z = 2x h²/6, x drops out, and P x/Z = 3P/h² is left. The bracket makes it smaller, because the tyre isn't a point and the ground helps.`],
["b",`σ = (3P/h²) × [1 − (a√2/l)^0.6]`],
["g",FIG.slab135,`The corner of our slab, seen from above and from the side.`],
["v",`Find the letters in [[slab135]]. P is the wheel, h the thickness, a the size of the area where the tyre touches. And l tells you how far the slab spreads the load. It's larger for a thick slab on soft ground.`],
["b",`l = [E h³/(12 (1 − μ²) k)]^(1/4)
our slab: E = 3.5 × 10⁵ kg/cm², h = 30 cm, k = 7.6 kg/cm³
l = [3.5 × 10⁵ × 30³/(12 × 0.9775 × 7.6)]^(1/4) = 101.5 cm
E: stiffness of the concrete, h: thickness of the slab, μ = 0.15, k: how hard the ground resists, in kg/cm² for each cm of sinking`],
["b",`P = 5100 kg, h = 30 cm, a = 16 cm, so a√2 = 22.6 cm
σ = (3 × 5100 kg)/(30 cm)² × [1 − ((22.6 cm)/(101.5 cm))^0.6] = 10.1 kg/cm²`],
["v",`k is the spring of the soil. You press a plate of 75 cm until it sinks 1.25 mm, and divide the pressure by that. With a smaller plate you must correct:`],
["v",`1.25 mm is 0.125 cm.`],
["b",`k = p/0.125 in kg/cm³
k₁ d₁ = k₂ d₂: 8 kg/cm³ with a 30 cm plate become 8 kg/cm³ × (30 cm)/(75 cm) = 3.2 kg/cm³`],
["b",`the plate sinks 1.18 p a/E, a tyre 1.5 p a/E, because a tyre is soft`],
["b",`size of the tyre mark: a = √[P/(π × tyre pressure)]`],
["v",`For the middle and the edge of the slab, Westergaard has two more formulas. The load spreads a little inside the slab, so he uses b and not a:`],
["v",`You can't find their numbers by hand. They come from the equation of a thin plate on springs, worked out for μ = 0.15.`],
["b",`b = √(1.6 a² + h²) − 0.675 h, if a is less than 1.724 h; otherwise b = a`],
["b",`middle: 0.316 (P/h²)[4 log(l/b) + 1.069]
edge: 0.572 (P/h²)[4 log(l/b) + 0.359]`],
["b",`from class: 5100 kg, h = 18 cm, k = 6 kg/cm³, a = 15 cm, E = 3 × 10⁵ kg/cm², μ = 0.15
l = [3 × 10⁵ × 18³/(12 × 0.9775 × 6)]^(1/4) = 70.6 cm
b = √(1.6 × 15² + 18²) − 0.675 × 18 = 14.0 cm`],
["b",`P/h² = (5100 kg)/(18 cm)² = 15.7 kg/cm²
4 log(l/b) = 4 × log(70.6/14.0) = 2.81
middle: 0.316 × 15.7 × (2.81 + 1.069) = 19.3 kg/cm²
edge: 0.572 × 15.7 × (2.81 + 0.359) = 28.5 kg/cm²
corner: 3 × 15.7 × [1 − (21.2/70.6)^0.6] = 24.3 kg/cm²`],
["v",`L. W. Teller and E. C. Sutherland measured real slabs and changed two of them. IRC 58 used these:`],
["b",`edge: 0.529 (P/h²)(1 + 0.54 μ)[4 log(l/b) + log b − 0.4048] = 32.0 kg/cm²
corner: (3P/h²)[1 − (a√2/l)^1.2] = 36.1 kg/cm²`],
["h",`What does the night do?`],
["d",`You said that one reason comes at night.`],
["v",`In the afternoon, the sun heats the top of the slab. The bottom stays cool. What does the slab do?`],
["d",`The top gets longer, so it bends like a hill. The middle rises.`],
["v",`And at night it's the other way round. The top gets cold and short.`],
["v",`See both in [[curl]], and let a day and a night pass in the first part of [[slabnight]].`],
["s",`slabnight`,`First part: a day and a night. Second part: water in the joint. Third part: dowel bars.`],
["d",`Then the corners lift up! They hang in the air. And just then a lorry comes.`],
["g",FIG.curl,`A concrete slab by day and by night, much exaggerated.`],
["v",`R. D. Bradbury gave the stress from heat for all three places. C_x and C_y depend on how long the slab is compared with l:`],
["b",`middle: (E α ΔT/2)(C_x + μ C_y)/(1 − μ²)
edge: C E α ΔT/2, with the larger C
corner: [E α ΔT/(3 (1 − μ))] √(a/l)`],
["b",`our slab, 15 °C between top and bottom, corner: [3.5 × 10⁵ × 10⁻⁵ × 15/(3 × 0.85)] × √(16/101.5) = 8.2 kg/cm²
at night, wheel and bending together: 10.1 kg/cm² + 8.2 kg/cm² = 18.3 kg/cm²`],
["b",`from class: E = 3 × 10⁵ kg/cm², α = 10⁻⁵ per °C, 15 °C, C = 0.8 and 0.45, a = 15 cm, l = 108.7 cm
middle 20 kg/cm²
edge 18 kg/cm²
corner 6.6 kg/cm²`],
["v",`The third stress comes with the seasons. The whole slab wants to get shorter in winter, and the ground holds it: σ = γ f L/2.`],
["t",`<table><caption>The worst moments</caption><thead><tr><th>Where and when</th><th>Pulled side</th><th>Add</th></tr></thead><tbody><tr><td>Edge, summer, noon</td><td>bottom</td><td>wheel + heat − friction</td></tr><tr><td>Edge, winter, noon</td><td>bottom</td><td>wheel + heat + friction</td></tr><tr><td>Corner, midnight</td><td>top</td><td>wheel + heat</td></tr></tbody></table>`],
["b",`at the edge, in kg/cm²: wheel 21, heat 17 in summer and 10 in winter, friction 3
summer: 21 + 17 − 3 = 35 kg/cm², because the slab grows and the friction presses it together
winter: 21 + 10 + 3 = 34 kg/cm², because it shrinks and the friction pulls
corner: 27 + 6 = 33 kg/cm²
the edge in summer decides`],
["v",`This concrete breaks at about 42 kg/cm². With 18.3 kg/cm² it's at 44 %.`],
["d",`Then it should hold. It isn't even half.`],
["v",`Once, yes. But think of the crane girder. Above about 45 %, every load does a little harm, and here come thousands in a night. And we've assumed that there's ground under the corner.`],
["h",`What was the third reason?`],
["v",`Look into this joint. What's missing?`],
["d",`The rubber. It's open. So the rain runs straight down.`],
["v",`Under the slab it turns the soil into mud. Each time a wheel presses the corner down, the mud squirts out of the joint. The second part of [[slabnight]] shows it.`],
["d",`And then there's a hollow. Now the corner really is a balcony!`],
["v",`And the next slab sinks a bit, and there's your step. So water again, as at the link road.`],
["h",`How can the next slab help?`],
["d",`If the two slabs were connected, the neighbour could carry a part.`],
["v",`That's what dowel bars are for. Compare the two joints in [[dowel]], and the third part of [[slabnight]]. [[kSxVjV-VENM]] shows real ones. Thick, smooth steel bars across the joint. One end is fixed, and the other can slide, because the slab gets longer and shorter.`],
["g",FIG.dowel,`A joint without and with a dowel bar.`],
["d",`And they forgot them here?`],
["v",`They're in the drawing. And they were paid for.`],
["y",`kSxVjV-VENM`,`Dowel bars in a real road, before the next slab is poured (54 seconds).`],
["h",`Why are there joints at all?`],
["d",`If the joints are the weakest places, couldn't one pour the road in one piece?`],
["v",`When concrete dries it shrinks, and in winter it gets even shorter. But it lies on the ground, and friction holds it. So it cracks every few metres, wherever it likes. We cut a groove every 4.5 m or so, a third of the depth.`],
["b",`distance between contraction joints: L = 2 σ/(γ f), for plain concrete, at most 4.5 m`],
["b",`σ = 0.8 kg/cm² = 8000 kg/m², γ = 2400 kg/m³, f = 1.5
L = (2 × 8000 kg/m²)/(2400 kg/m³ × 1.5) = 4.44 m`],
["b",`with steel bars in the slab: L = 2 σ_s A_s/(γ f B h), at most 14 m`],
["b",`1 cm bars have 0.785 cm², one every 30 cm: A_s = (0.785 cm²)/(0.30 m) = 2.62 cm² for each metre
σ_s = 1400 kg/cm², h = 25 cm
L = (2 × 1400 kg/cm² × 2.62 cm²)/(2400 kg/m³ × 1.5 × 1 m × 0.25 m) = 8.15 m`],
["v",`And for the heat there are expansion joints with something soft in them. It may be squeezed to half:`],
["b",`α ΔT L = gap/2
gap 2.2 cm, half of it is 0.011 m, 26 °C: α ΔT = 10⁻⁵ × 26 = 0.00026
L = (0.011 m)/0.00026 = 42 m, never more than 140 m`],
["d",`So that it cracks where we want it to. Like the notch in a bar of chocolate.`],
["v",`Along the road there are joints too. Find both kinds in [[joints135]]. There you use thin ribbed bars, tie bars. They don't carry anything. They just keep the lanes from drifting apart.`],
["g",FIG.joints135,`A concrete road from above. The arrows show the traffic.`],
["b",`steel for each metre: A_s = f γ B h/σ_s
3.5 m wide, 33 cm thick, σ_s = 2000 kg/cm²
A_s = (1.5 × 2400 kg/m³ × 3.5 m × 0.33 m)/(2000 kg/cm²) = 2.08 cm² for each metre`],
["b",`12 mm bars, 1.13 cm²: one every (1.13 cm²)/(2.08 cm²/m) = 0.54 m = 54 cm
length: 2 × d σ_s/(4 τ) + gap, with the grip τ = 24.6 kg/cm²
(2 × 1.2 cm × 2000 kg/cm²)/(4 × 24.6 kg/cm²) + 2.5 cm = 51 cm`],
["h",`Is concrete better than bitumen?`],
["v",`It costs more at first and lasts 30 years or longer. It doesn't mind heat, and it's good where lorries stand and where there's water. But if it's badly made, it's very hard to repair.`],
["d",`So whoever builds in concrete has to do it right the first time.`]
]);
NAGAR.sheet(13,5,[[`Subgrade modulus`,`k = p/0.125, plate of 75 cm<br>other plate: k₁ d₁ = k₂ d₂`,`p in kg/cm², k in kg/cm³ (the 0.125 is cm)`],[`Tyre mark`,`a = √[P/(π × tyre pressure)]`,`P in kg, tyre pressure in kg/cm², a in cm`],[`Relative stiffness`,`l = [E h³/(12 (1 − μ²) k)]^(1/4)`,`E in kg/cm², k in kg/cm³, h and l in cm`],[`Radius that resists`,`b = √(1.6 a² + h²) − 0.675 h, if a < 1.724 h`,`a, h and b in cm`],[`Wheel in the middle`,`0.316 (P/h²)[4 log(l/b) + 1.069]`,`P in kg, h, l and b in cm, stress in kg/cm²`],[`Wheel at the edge`,`0.572 (P/h²)[4 log(l/b) + 0.359]`,`P in kg, h, l and b in cm, stress in kg/cm²`],[`Corner load stress`,`σ_c = (3P/h²)[1 − (a√2/l)^0.6]`,`P in kg, h, a and l in cm, stress in kg/cm²`],[`Warping`,`middle: (E α ΔT/2)(C_x + μ C_y)/(1 − μ²)<br>edge: C E α ΔT/2`,`E in kg/cm², α per °C, ΔT in °C, stress in kg/cm²`],[`Corner warping`,`σ = [E α ΔT/(3 (1 − μ))] √(a/l)`,`E in kg/cm², α per °C, ΔT in °C, stress in kg/cm²`],[`Friction`,`σ = γLf/2`,`γ in kg/m³, L in m: σ in kg/m² (÷ 10 000 for kg/cm²)`],[`Expansion joint`,`α ΔT L = gap/2`,`α per °C, ΔT in °C, L and gap in the same unit`],[`Contraction joints, plain`,`L = 2σ/(γ f), at most 4.5 m`,`σ in kg/m² (1 kg/cm² = 10 000 kg/m²), γ in kg/m³, L in m`],[`Contraction joints, with steel`,`L = 2 σ_s A_s/(γ f B h)`,`σ_s in kg/cm², A_s in cm², γ in kg/m³, B and h in m, L in m`],[`Tie bars`,`A_s = f γ B h/σ_s<br>length = 2 d σ_s/(4 τ) + gap`,`σ_s and τ in kg/cm², A_s in cm² for each metre of joint, γ in kg/m³, B and h in m, d in cm`]],[`Ground and tyre`,0,1,2,3,`Stress from the wheel`,4,5,6,`Stress from heat and friction`,7,8,9,[0],`Joints and bars`,10,11,12,13]);
NAGAR.scene(13,5,{
talk:[
["n",`On the concrete bypass, nearly every slab has a crack that cuts off one corner. At some joints, a step has formed.`],
["d",`Bhagavān, the wheels run mostly along the middle of the lane. Only a few come near the corners. And still nearly all the cracks are there, and none in the middle. What's so special about a corner?`],
["v",`Imagine standing on a frozen pond. Where would you rather stand, in the middle or at the edge?`],
["d",`In the middle. There the ice holds me from all sides. At a corner there's only ice on one side.`],
["v",`You've found the first reason. There are two more, and one of them comes only at night.`]
],
feeling:`<p>A concrete slab suffers most at its corners, because it's supported from only one side there. At night the corners lift off the ground. If water washes away the soil beneath them, they break. Dowel bars let the next slab help, and sealed joints keep the water out. Joints are cut so that the concrete cracks in the right places.</p>`,
voice:{who:`The broken corner speaks`,text:`<p>By day I rest upon the ground,<br>by night I lift and hang in air.<br>And then the heavy wheels come round<br>and press me down, and nothing's there.</p><p>My neighbour lies an inch away,<br>he'd help me if we could hold hands.<br>One bar between us, you may say<br>it's small. He waits. He understands.</p>`},
mistakes:[`People take the wheel alone. At night the heat adds almost as much.`,`People take the whole length. Each half is pulled only by its own friction.`],
why:[`At a corner there's only a quarter of the slab around the wheel.`,`They pass a part of the load to the next slab, where it would otherwise be borne by one alone.`,`h has the power 3/4 in it. A thicker slab spreads the load further.`,`Each half of the slab is pulled towards the middle, so the whole pull of the friction collects there.`,`At night the corners lift, and then the wheel and the bending act in the same direction.`,`The concrete will crack anyway, so it should do it along a straight line that can be sealed.`]
});
NAGAR.lesson(13,6,[
["h",`When does a road carry the most?`],
["d",`If more cars come, more cars pass. Isn't that so?`],
["v",`Up to a point. On an empty road they're fast, but there are few. If they stand bumper to bumper, there are many, but none of them moves. In both cases nothing passes.`],
["d",`So in between there must be a best point!`],
["v",`Bruce Greenshields measured it in 1934. The more cars on a kilometre, the slower they go, in a straight line.`],
["b",`flow = density × speed`],
["g",FIG.green,`Flow–density curve (Greenshields model, fundamental diagram). The flow on one lane, depending on how close together the cars are.`],
["v",`[[green]] is the flow–density curve, also called the fundamental diagram of traffic. The density k runs sideways and the flow q upwards. The top is the capacity, at k_j/2.`],
["b",`the most passes at half of both: (V_f/2) × (k_j/2) = V_f k_j/4
V_f: speed on the empty road, k_j: density in a jam
V_f = 80 km/h, k_j = 120 vehicles on a km: most = 80 × 120/4 = 2400 vehicles an hour, at 40 km/h and 60 vehicles on a km`],
["d",`Not at 80 km/h but at 40 km/h! And if more push in after that, fewer get through. So that's how a jam grows out of nothing.`],
["v",`Yes. And that's why on some motorways the speed is lowered when it gets full. Add cars in the first part of [[ringcars]] and see how many pass. [[Suugn-p5C1M]] shows a jam with no cause at all. More people arrive.`],
["s",`ringcars`,`First part: how many cars pass. Second part: waiting at the kerb for a gap of 10 seconds.`],
["y",`Suugn-p5C1M`,`Researchers in Nagoya let cars drive in a circle. A jam appears with no cause at all (40 seconds).`],
["b",`V = V_f (1 − k/k_j)
q = k V
most: q = V_f k_j/4`],
["v",`V_f is the speed on an empty road, and k_j is how many stand on a kilometre in a jam. Other people found other curves:`],
["b",`V = V_f [1 − (k/k_j)ⁿ]: most at V = V_f n/(n + 1) and k = k_j/(n + 1)^(1/n)`],
["b",`V = 90 − 0.009 k²: V = 0 at k_j = 100 vehicles on a km, and n = 2
V = 90 × 2/3 = 60 km/h
k = 100/√3 = 57.7 vehicles on a km
q = 57.7 × 60 = 3464 vehicles an hour`],
["b",`H. Greenberg: V = V₀ ln(k_j/k): most at k = k_j/e, then V = V₀, q = V₀ k_j/e`],
["v",`You can also get it from the distance S between two cars, front to front, or from the time between them:`],
["b",`k = 1000/S
q = 1000 V/S = 3600/(seconds between two cars)`],
["b",`S = 0.7 v + length, 0.7 s to react
40 km/h = 11.1 m/s and a car of 6.1 m: S = 0.7 s × 11.1 m/s + 6.1 m = 13.9 m
q = 1000 × 40/13.9 = 2880 vehicles an hour in one lane`],
["h",`Why does a jam move backwards?`],
["v",`Where a thin stream meets a thick one, there's an edge. That edge moves along the road. On the curve, its speed is the slope of the line between the two points, as in [[shock136]].`],
["b",`speed of the edge = (q₂ − q₁)/(k₂ − k₁)`],
["b",`V = 90 − 0.9 k, from 40 to 70 vehicles on a km
at 40: V = 54 km/h, q = k V = 40 × 54 = 2160 vehicles an hour
at 70: V = 27 km/h, q = 70 × 27 = 1890 vehicles an hour
speed of the edge = (1890 − 2160)/(70 − 40) = −9 km/h`],
["g",FIG.shock136,`Shock wave on the flow–density curve. The line between two states of the road. If it falls, the edge moves backwards.`],
["d",`So the cars all drive forwards, and the jam itself walks backwards at 9 km/h.`],
["v",`With Greenshields's straight line, it stands still if the two densities add up to k_j.`],
["h",`How do you count and measure?`],
["t",`<table><caption>What is counted</caption><thead><tr><th>Name</th><th>Meaning</th></tr></thead><tbody><tr><td>AADT</td><td>vehicles a day, averaged over the whole year</td></tr><tr><td>ADT</td><td>the same over 3 to 7 days</td></tr><tr><td>Design hour</td><td>the 30th busiest of the 8760 hours of a year. Only 29 are fuller</td></tr><tr><td>Peak hour factor</td><td>vehicles in the fullest hour/(4 × the fullest quarter of an hour)</td></tr></tbody></table>`],
["b",`peak hour factor = traffic of the hour/(4 × the fullest quarter)
900 + 1250 + 1100 + 750 = 4000 in an hour: 4000/(4 × 1250) = 0.80`],
["v",`1 means that they come evenly, 0.25 that they all come in the same quarter. The fullest quarter can begin at any minute, not only at the full hour.`],
["v",`Speeds have two averages. Stand at one place and take the average of the speeds. Or take the average time over a stretch and get the speed from that.`],
["b",`at a place: ΣV/n
over a stretch: n/Σ(1/V)`],
["b",`50, 42, 60, 68, 80 and 90 km/h
at a place: 390/6 = 65 km/h
over a stretch: 60.7 km/h
the second is never larger, and it's the one for q = k V`],
["v",`Then sort them. Of 100 vehicles, 98 drive slower than the 98th percentile. You design the curves for that one. The 85th is the upper speed limit and the 15th the lower.`],
["b",`from class, 500 vehicles: 15 % at 25, 85 % at 65, 98 % at 85 km/h`],
["v",`Two more words. The median is the middle one of the sorted speeds. The mode is the one that occurs most often. If you only have groups, look inside the group:`],
["b",`median = l + h (n/2 − number below)/f
mode = l + h (f₁ − f₀)/[(f₁ − f₀) + (f₁ − f₂)]`],
["b",`0–20: 17, 20–40: 28, 40–60: 32, 60–80: 24, 80–100: 19
120 cars, half are 60, and 17 + 28 = 45 lie below 40 km/h
median = 40 + 20 × (60 − 45)/32 = 49.4 km/h
mode = 40 + 20 × 4/(4 + 8) = 46.7 km/h`],
["d",`Can I measure all that if I'm sitting in a car myself?`],
["v",`Yes. Drive with the stream once, and once against it. Count who passes you, and take away those whom you pass.`],
["b",`with it: k (V − V₀) = net number passing you/time
against it: k (V + V₀) = number you meet/time`],
["b",`with it at V₀ = 40 km/h, 10 minutes: 50 pass you and you pass 10, so 40 in 10 minutes = 240 an hour
against it at V₀ = 20 km/h, 10 minutes: you meet 160, so 960 an hour
k (V − 40) = 240 and k (V + 20) = 960`],
["b",`divide the second by the first: (V + 20)/(V − 40) = 960/240 = 4, so V = 60 km/h
k = 240/(60 − 40) = 12 vehicles on a km
q = k V = 12 × 60 = 720 vehicles an hour`],
["v",`And if you want to know where people are going, ask them at the roadside or at home, or write down number plates at two places. Then draw a line between every two places, as thick as the number of trips. New roads belong under the thickest lines.`],
["h",`How many ways are there to collide?`],
["g",FIG.conflict136,`The paths at a junction of two roads. Red: paths that cross. Blue rings: they join or part.`],
["v",`Draw the paths of all vehicles at a junction of two roads and count where they cross, as in [[conflict136]].`],
["b",`16 crossings + 8 joinings + 8 partings = 32 places`],
["d",`Thirty-two! And a driver has to watch all of them at once.`],
["v",`In your class it was 24. They count only one joining and one parting on each arm, so 16 + 4 + 4. If one road is one-way, it's 11, and if both are, 6.`],
["v",`A roundabout takes away all the crossings. There everyone goes the same way, and only joining and parting is left, 8 places. But it needs room, and above about 3000 vehicles an hour it locks up.`],
["g",FIG.rotary136,`A roundabout. Between two arms, those who go in must cross those who go out.`],
["b",`Q = 280 w (1 + e/w)(1 − p/3)/(1 + w/l)`],
["v",`Find the letters in [[rotary136]]. w is the width between two arms and l the length of that piece, e the average width of the entry. p is the share that must cross over to the other side. a leaves at the next arm, b comes in and goes further, c comes from elsewhere and goes out, d just drives past.`],
["b",`p = (b + c)/(a + b + c + d)`],
["b",`from class, vehicles an hour: a = 180, b = 720, c = 450, d = 240, together 1590
p = (720 + 450)/1590 = 0.736
w = 14, e = 10, l = 60 m: Q = 280 × 14 × (1 + 10/14) × (1 − 0.736/3)/(1 + 14/60) = 4110 vehicles an hour`],
["v",`w should be 6 to 18 m, 3.5 m wider than the entry, and l at least 4 w. The island in the middle gets 1.33 times the radius of the entry. It's good when more than 30 % turn right, the ground is flat and few people walk.`],
["h",`How long should the light be green?`],
["d",`Here there isn't room for a roundabout. So a traffic light. How do I set it?`],
["v",`Each change costs time, when nobody drives. If you change too often, you lose a lot. If you change too seldom, the queues get long. F. V. Webster found the best in between.`],
["b",`C = (1.5 L + 5)/(1 − Y)`],
["v",`L is the time lost in one round, 8 seconds here. Y tells you how full the junction is: for each direction, take the traffic that comes divided by what could pass, and add. Main road 0.35, side road 0.25.`],
["b",`Y = 0.35 + 0.25 = 0.60, L = 8 s
C = (1.5 L + 5)/(1 − Y) = (1.5 × 8 + 5)/(1 − 0.60) = 42.5 s, so take 43 seconds`],
["b",`green = (C − L) × share of the road
C − L = 42.5 s − 8 s = 34.5 s
main road: 34.5 s × 0.35/0.60 = 20 s
side road: 34.5 s × 0.25/0.60 = 14 s`],
["v",`If all lights are red once for the people on foot, that time belongs to L as well.`],
["b",`from class: 480 of 1200 and 250 of 1000 vehicles an hour: Y = 0.40 + 0.25 = 0.65
L = phases × loss in each + all-red time = 2 × 2 s + 12 s = 16 s`],
["b",`C = (1.5 × 16 + 5)/(1 − 0.65) = 29/0.35 = 82.9 s
to share out: 82.9 s − 16 s = 66.9 s
green: 66.9 s × 0.40/0.65 = 41.1 s and 66.9 s × 0.25/0.65 = 25.7 s`],
["b",`what can pass in an hour of green = 3600/(seconds between two cars that start)
2.5 s: (3600 s)/(2.5 s) = 1440 vehicles`],
["h",`And how long do I have to wait?`],
["v",`Draw how many have come, and how many have gone. The first line starts at once, the second when it turns green. Between them, across, is the waiting time. Upwards, it's the queue.`],
["g",FIG.delay136,`Cumulative arrival and departure curves. Cars coming and cars leaving at a red light. The area between is all the waiting together.`],
["v",`[[delay136]] shows the cumulative curves. The time runs sideways and the number of cars upwards. The gap up and down is the queue, the gap sideways the waiting time of one car.`],
["b",`the queue is gone after t = s R/(s − v)
longest queue: v R`],
["b",`average waiting: (C/2)(1 − g/C)²/(1 − v/s)`],
["b",`C = 60 s, red R = 30 s, v = 1 car a second comes, s = 3 cars a second can go
t = 3 × 30 s/(3 − 1) = 45 s
longest queue: 1 car per second × 30 s = 30 cars
average waiting: 30 s × (1 − 0.5)²/(1 − 1/3) = 11.25 s`],
["v",`If the queue only just disappears when it turns red again, it's half the red time.`],
["d",`And if Y gets close to 1?`],
["v",`Then you divide by nearly zero, and the round gets endless. The junction is full. No traffic light in the world can help, only more lanes or fewer cars.`],
["h",`And how do people get across?`],
["d",`The old woman over there has been waiting for ten minutes.`],
["v",`Wait at the kerb yourself, in the second part of [[ringcars]]. She needs a gap of 10 seconds. At 360 vehicles an hour, one comes every 10 seconds on average. How often is a gap long enough?`],
["b",`share of gaps longer than t = e^(−λt), λ = cars per second
360 an hour are λ = 360/3600 = 0.1 cars per second
t = 10 s: λt = 0.1 per second × 10 s = 1
e^(−1) = 0.37 = 37 %`],
["d",`That's every third. But here there are four times as many.`],
["b",`four times as many: λt = 4, e^(−4) = 1.8 %`],
["d",`One in fifty! She has no chance. She needs her own green light.`],
["v",`And an island in the middle, so that she only has to watch one side at a time. Remember that when you plan. Most people in this town are on foot.`],
["v",`One more word about these numbers. That's how things come that don't know about each other. S. D. Poisson worked it out: how likely is it that exactly n come in the time t, if λ come each second?`],
["b",`P(n) = (λt)ⁿ e^(−λt)/n!
none at all: e^(−λt)`],
["b",`240 an hour, exactly one in 30 s: λt = 240 × 30/3600 = 2 cars
P(1) = 2 × e^(−2) = 0.27 = 27 %`],
["b",`gap between 6 and 10 s, 360 an hour: e^(−0.6) − e^(−1) = 0.18 = 18 %`],
["h",`How do I count a bullock cart?`],
["v",`You can't count it like a scooter. So we change everything into cars. A bus takes up as much road as 3 cars, a cart 4 to 8, and a scooter half.`],
["t",`<table><caption>Cars that each one counts for (PCU)</caption><thead><tr><th>Vehicle</th><th>Country road</th><th>Town, few of them</th><th>Town, more than 10 %</th></tr></thead><tbody><tr><td>Scooter</td><td>0.5</td><td>0.5</td><td>0.75</td></tr><tr><td>Car</td><td>1</td><td>1</td><td>1</td></tr><tr><td>Auto rickshaw</td><td>1</td><td>1.2</td><td>2.0</td></tr><tr><td>Bus, lorry</td><td>3</td><td>2.2</td><td>3.7</td></tr><tr><td>Lorry with trailer</td><td>4.5</td><td>4</td><td>5</td></tr></tbody></table>`],
["d",`So one slow cart can be worse than four cars.`],
["v",`That's why it helps to give the slow ones their own lane.`],
["h",`What do the signs say?`],
["t",`<table><caption>Three kinds of signs (IRC 67)</caption><thead><tr><th>Kind</th><th>Shape</th><th>Looks like</th></tr></thead><tbody><tr><td>Orders</td><td>round</td><td>red edge, white, black drawing</td></tr><tr><td>Stop</td><td>eight corners</td><td>red with white letters</td></tr><tr><td>Give way</td><td>triangle, point down</td><td>red edge, white</td></tr><tr><td>Warnings</td><td>triangle, point up</td><td>red edge, white, black drawing</td></tr><tr><td>Information</td><td>rectangle</td><td>mostly blue or green</td></tr></tbody></table>`],
["v",`The shape alone tells you what it is, even when it's dirty or you can't read.`],
["h",`What would you do here first?`],
["d",`Repair the light. Move the bus stop away from the corner. Paint lanes, and put up an island for the people on foot.`],
["v",`All of that together costs less than one bus. And start with the light. It has been dark for six years.`]
]);
NAGAR.sheet(13,6,[[`Flow`,`q = k V`,`q in vehicles per hour, k in vehicles per km, V in km/h`],[`Density and flow from the gap`,`k = 1000/S<br>q = 1000 V/S`,`S in m, V in km/h, k in vehicles per km, q in vehicles per hour`],[`Average speeds`,`at a place: ΣV/n<br>over a stretch: n/Σ(1/V)`,`V in km/h`],[`Greenshields`,`V = V_f (1 − k/k_j)`,`V and V_f in km/h, k and k_j in vehicles per km`],[`Best density (Greenshields)`,`k = k_j/2<br>V = V_f/2`,`V and V_f in km/h, k and k_j in vehicles per km`],[`Greenshields capacity`,`q_max = V_f k_j/4`,`V_f in km/h, k_j in vehicles per km, q_max in vehicles per hour`],[`Greenberg`,`V = V₀ ln(k_j/k)<br>most: q = V₀ k_j/e`,`V and V₀ in km/h, k and k_j in vehicles per km`],[`Speed that falls in a curve`,`V = V_f [1 − (k/k_j)ⁿ]<br>most at V = V_f n/(n + 1), k = k_j/(n + 1)^(1/n)`,`V and V_f in km/h, k and k_j in vehicles per km`],[`Edge of a jam`,`(q₂ − q₁)/(k₂ − k₁)`,`q in vehicles per hour, k in vehicles per km: speed in km/h`],[`Moving car`,`k (V − V₀) = (net number passing)/time<br>k (V + V₀) = (number you meet)/time<br>q = (x + y)/(t_a + t_w)`,`V and V₀ in km/h, times in h, k in vehicles per km, q in vehicles per hour`],[`Peak hour factor`,`(traffic of the hour)/(4 × the fullest quarter)`],[`Median`,`l + h (n/2 − number below)/f`],[`Mode`,`l + h (f₁ − f₀)/[(f₁ − f₀) + (f₁ − f₂)]`],[`Headway`,`P(h ≥ t) = e^(−λt)`,`λ in vehicles per second, t and h in s`],[`Exactly n vehicles`,`P(n) = (λt)ⁿ e^(−λt)/n!`,`λ in vehicles per second, t in s`],[`Most cars in green`,`3600/(seconds between two cars)`],[`Webster`,`C_0 = (1.5L + 5)/(1 − Y)`,`C₀ and L in s`],[`Green time`,`(C − L) × share of the road`,`s`],[`Queue`,`gone after t = s R/(s − v)<br>longest: v R`,`s and v are flows here, not speeds: cars per second; R in s`],[`Average waiting`,`(C/2)(1 − g/C)²/(1 − v/s)`,`v and s are flows here, not speeds: cars per second; C and g in s`],[`Roundabout`,`Q = 280 w (1 + e/w)(1 − p/3)/(1 + w/l)<br>p = (b + c)/(a + b + c + d)`,`w, e and l in m, Q in cars per hour`]],[`Flow, speed and density`,0,1,2,3,4,5,6,7,8,9,`Numbers from a count`,10,11,12,[0],[1],`How vehicles arrive`,13,14,`Traffic light`,15,16,17,18,19,`Roundabout`,20,`Signs`,[2]]);
NAGAR.scene(13,6,{
talk:[
["n",`Evening at the bus stand. Buses, carts, scooters and people are locked into each other. In the middle a policeman waves both arms.`],
["d",`Bhagavān, I counted for an hour. Only about 1500 vehicles came. The road behind the junction is wide and empty. There's room for everyone. Why can nobody move?`],
["v",`Because they all want the same few square metres at the same moment. Look at that one spot in the middle.`],
["d",`Four of them are standing there, and each one blocks the next. If one went back, all of them could go.`],
["v",`But nobody knows whose turn it is. So it isn't a question of space. It's a question of time.`]
],
feeling:`<p>A road carries the most at half the free speed. If more cars push in, fewer get through. At a junction without rules there are 32 places where paths meet. A traffic light shares out time: the best round is (1.5L + 5)/(1 − Y), and each direction gets green according to its traffic. People on foot need their own time.</p>`,
voice:{who:`The junction speaks`,text:`<p>I'm only ninety paces wide,<br>and every evening, all of you<br>arrive at once, from every side,<br>and no one lets his neighbour through.</p><p>I need no flyover, no wall,<br>I need one lamp, now red, now green.<br>There's time enough in me for all,<br>but each must have a turn foreseen.</p>`},
mistakes:[`People share out all 42.5 s. 8 of them are lost when the light changes.`,`People say that one comes every 10 s, so every gap is long enough. Most gaps are shorter than the average.`],
why:[`The number of cars on a kilometre times their speed gives how many pass in an hour.`,`16 places where paths cross, 8 where they join and 8 where they part.`,`At half the jam density the speed is half the free speed, and the product is largest.`,`(1.5 × 10 + 5)/(1 − 0.5) = 40 s.`,`At this speed or below drive 85 of 100 people, so it's felt to be reasonable.`,`If you stand at one place, more fast vehicles pass you than slow ones, so this average is higher.`]
});
NAGAR.lesson(13,7,[
["h",`What went wrong inside the bank?`],
["d",`They say that they tipped it one metre high and then drove over it with the bulldozer. They were in a hurry.`],
["v",`How deep does a roller reach?`],
["d",`From Act 3: about 20 or 30 cm. So below that, the earth stayed as loose as it fell from the lorry!`],
["v",`And then came the first rain.`],
["g",FIG.lifts,`The same roller on a thick layer and on thin ones.`],
["v",`Compare the two banks in [[lifts]]. Then build one yourself in [[rolling]], once with thick and once with thin layers, and let it rain.`],
["s",`rolling`,`The bank with thick or thin layers.`],
["d",`The water made it soft, and it sank together. Six layers, and each a bit. And the road on top just followed.`],
["v",`The road is the last thing that's built and the first that's seen. But its fate is decided below.`],
["h",`How should a bank be built?`],
["v",`In layers of 20 to 25 cm. With the right moisture. Rolled until it has 95 to 97 % of the density from the laboratory. And each layer is checked before the next one comes.`],
["d",`For six metres that's 25 to 30 layers. How is each one checked?`],
["v",`Dig a small hole and weigh the earth that comes out. Then fill the hole with dry sand that you know the weight of. So you know how large it was, as in [[sandhole137]].`],
["g",FIG.sandhole137,`The sand test. The sand that fits into the hole tells you how large it is.`],
["b",`volume of the hole = mass of the sand/density of the sand
density = mass of the earth/volume of the hole
dry density = density/(1 + w), w is the water in the earth`],
["b",`volume of the hole = (1.45 kg)/(1450 kg/m³) = 0.0010 m³
density = (1.98 kg)/(0.0010 m³) = 1980 kg/m³
w = 10 %: dry density = (1980 kg/m³)/(1 + 0.10) = 1800 kg/m³
in the laboratory it was 1850 kg/m³: (1800 kg/m³)/(1850 kg/m³) = 0.97 = 97 % ✓`],
["d",`And if one layer isn't good enough?`],
["v",`Roll it again, or take it out. Nobody likes to hear that at five in the evening. That's when it's decided what kind of engineer you are.`],
["h",`What are the layers above for?`],
["g",FIG.pavement,`The layers of a road and what each is for.`],
["v",`Go up through [[pavement]]. At the bottom a layer of coarse gravel. It lets water out and keeps the mud from rising. Then well-mixed crushed stone, with a little water, rolled hard. This carries most of the load. Above it the black layers, the lower one strong and the upper one dense and smooth.`],
["d",`Between them I saw a thin film of something black.`],
["v",`Two different things. On the stone layer you spray thin liquid bitumen that soaks in and closes it. That's the prime coat. Between two black layers you spray a little sticky bitumen, so that they hold together. That's the tack coat.`],
["d",`And below, on this mud, does the stone not simply sink in?`],
["v",`It does, slowly. So lay a cloth of plastic fibre under it, a geotextile. Water passes through, the mud doesn't. A stiff net, a geogrid, does something else: the stones lock into its holes and can't slide apart. Then the layer may be about a quarter thinner. On very soft soil use both.`],
["d",`And if they forget the tack coat?`],
["v",`Put two thin planks on top of each other. Then glue them together. How much stiffer are they?`],
["d",`Four times! I remember the planks from Act 5. So without that thin film, the road is only a quarter as stiff.`],
["v",`Nobody can see it later. Another one of those things.`],
["h",`How hot must the mix be?`],
["v",`In [[XKUIVNnuLmI]] you see how it's laid. It leaves the plant at about 150 °C. If it's below 90 °C when the roller comes, it can't be pressed together any more. Then it's full of holes. So on a cold evening, with a long way for the lorry, you have to be quick. Or stop.`],
["y",`XKUIVNnuLmI`,`The black layers are laid and rolled (1 minute).`],
["h",`How do I know how long a road will last?`],
["d",`Is there a way to ask an old road how it's doing?`],
["v",`Put a loaded lorry on it, and measure how much the road springs back when it drives away. If it's a lot, it's tired. The long arm for that is called a Benkelman beam. Then you can calculate how thick a new layer must be.`],
["v",`And don't wait for the holes. Fill a crack today, and it costs one rupee. Wait until water has got in, and it costs ten.`],
["d",`And this bank?`],
["v",`Dig it out and do it again. Or press cement into it through many holes. Both are more expensive than the rolling would have been, about twenty times.`]
]);
NAGAR.sheet(13,7,[[`Characteristic deflection`,`D = average + 2σ`],[`Sand replacement`,`volume = (mass of the sand)/(density of the sand)<br>density = (mass of the earth)/volume<br>dry density = density/(1 + w)`]],[`Tests on the road`,0,1]);
NAGAR.scene(13,7,{
talk:[
["n",`The new bypass is one year old. On the high bank, the road dips like a hammock. Along its edges run long cracks.`],
["d",`Bhagavān, I measured the black layer. It's exactly as thick as in the contract, and the stone below it too. The whole road is correct, and it has sunk by 20 cm. All at once, like a carpet when someone pulls away the floor.`],
["v",`A carpet is just the right word. What's the floor here?`],
["d",`The bank. Six metres of earth. But I can't look inside it.`],
["v",`You can ask the people who drove the lorries. Earth has a good memory, and so do they.`]
],
feeling:`<p>A road is only as good as the ground beneath it. Earth must be rolled in thin layers of 20 to 25 cm, at the right moisture, and each layer must be checked. Above come gravel against water, crushed stone for the load, and black layers on top, glued together with a tack coat. Fill small cracks at once, before water gets in.</p>`,
voice:{who:`The bank speaks`,text:`<p>They tipped me high, they tipped me fast,<br>they smoothed the top, and all looked fair.<br>But down in me, from first to last,<br>was loose earth, hollow earth, and air.</p><p>The road they laid on me was good,<br>it isn't guilty. It was I<br>who sank, as any of you would<br>with nothing under you to lie.</p>`},
mistakes:[`People compare the 1980. The water makes it look better than it is.`],
why:[`It glues two black layers together, so that they work as one.`,`The more the road springs back when the lorry leaves, the weaker it is.`,`It's mixed in a plant with the right amount of water, so it's the same everywhere.`,`The hole is filled with sand of known density, and so you find its volume.`,`It soaks into the stones, closes the gaps and helps the black layer to stick.`,`A roller reaches only 20 to 30 cm deep. Anything below that stays loose.`]
});
NAGAR.lesson(13,8,[
["h",`How hard does a rail press?`],
["v",`Such long welded rails are fixed when they're neither too hot nor too cold, here at about 40 °C. Today the steel has 65 °C, so 25 °C more.`],
["b",`stress = E α ΔT = 200 000 N/mm² × 0.0000115 per °C × 25 °C = 57.5 N/mm²
a rail has a cross-section of 7686 mm²: force = 57.5 N/mm² × 7686 mm² = 442 000 N = 442 kN in each rail`],
["d",`That's 45 tonnes, as much as two or three loaded lorries. In each rail!`],
["v",`And what does something long and thin do when it's pressed?`],
["d",`It bends out sideways. Every rail is a column lying down.`],
["v",`And what keeps it from doing so?`],
["g",FIG.track,`Section through a railway track.`],
["v",`Look at [[track]] from the rail downwards.`],
["d",`The sleepers. And what holds the sleepers? The stones around them!`],
["v",`The ballast. Mostly the part at the ends, the shoulder. Look at it here.`],
["d",`There's hardly any. People have taken the stones for their houses. And these clips are loose.`],
["v",`So nothing was holding the column any more. Heat the rail in the first part of [[hotrail]], with and without the stones at the sides.`],
["s",`hotrail`,`First part: heat in the rail. Second part: the cone in a bend.`],
["h",`What else are the stones for?`],
["v",`They spread the load over the soil. Water runs away between them. They're soft enough for the track to give a little. And if it has sunk somewhere, you just push some more under it. That's why they have to be sharp and hard. Round ones would roll away. [[g-ballast]] shows them.`],
["p",`g-ballast`,`Ballast being levelled between the sleepers.`],
["b",`depth of ballast = (distance between sleepers − width of a sleeper)/2
(70 cm − 20 cm)/2 = 25 cm`],
["v",`The load spreads at 45° in the stones. At that depth the areas of two sleepers meet, so the soil is pressed evenly.`],
["t",`<table><caption>The two common rails on broad gauge</caption><thead><tr><th>Rail</th><th>52 kg/m</th><th>60 kg/m</th></tr></thead><tbody><tr><td>Area</td><td>66.15 cm²</td><td>76.86 cm²</td></tr><tr><td>Height, foot, head</td><td>156, 136, 67 mm</td><td>172, 150, 73 mm</td></tr><tr><td>Up to</td><td>130 km/h</td><td>160 km/h</td></tr></tbody></table>`],
["v",`Rule of thumb: the axle load in kg divided by 510 gives the kg per metre. An axle of 25 t needs 25 000/510 = 49 kg/m, so take the rail with 52 kg/m. The steel has much carbon (0.6 to 0.8 %) and manganese (0.8 to 1.3 %), so that it wears slowly, and a strength of at least 880 N/mm².`],
["v",`Rails come 13 m long. Sleepers are counted as M + x: M is the length of the rail in metres. Where two rails meet, two plates are bolted to their sides, [[g-railjoint]]. The small gap lets the rails get longer in summer.`],
["p",`g-railjoint`,`A joint between two rails, with its gap.`],
["b",`M = 13: a rail of 13 m lies on 13 + 7 = 20 sleepers
on 1024 m: 1024 m × 20/(13 m) = 1576 sleepers`],
["t",`<table><caption>What goes wrong with rails</caption><thead><tr><th>Name</th><th>What you see</th></tr></thead><tbody><tr><td>Hogged</td><td>the ends are beaten down at the joint</td></tr><tr><td>Corrugated</td><td>small waves, they roar</td></tr><tr><td>Creep</td><td>the rail wanders with the traffic</td></tr><tr><td>Buckled</td><td>bent sideways by heat</td></tr><tr><td>Worn</td><td>the head gets thin, most on bends</td></tr></tbody></table>`],
["t",`<table><caption>Sleepers</caption><thead><tr><th>Of</th><th>Good</th><th>Bad</th></tr></thead><tbody><tr><td>Wood</td><td>easy to work, soft ride</td><td>10 to 15 years, rots, burns</td></tr><tr><td>Cast iron, steel</td><td>long life</td><td>rust, hard to insulate, light</td></tr><tr><td>Prestressed concrete</td><td>40 to 60 years, 270 kg, holds welded rails, no theft</td><td>too heavy for hands, breaks when a train derails</td></tr></tbody></table>`],
["v",`On concrete, a steel spring clip presses the rail down with a rubber pad below. It doesn't shake loose like a nail.`],
["b",`gap for a short rail: α L ΔT = 0.0000115 per °C × 13 000 mm × 40 °C = 6 mm`],
["h",`How does a train get round a bend?`],
["d",`A car can steer. A train can't. And its two wheels are fixed on one axle. On a bend the outer wheel has further to go. It ought to slip.`],
["v",`Look at a wheel from the side. Its rim isn't a cylinder but a cone.`],
["g",FIG.cone13,`On a bend, the wheels move outward, and the outer one runs on a larger circle.`],
["d",`If the axle moves outward, the outer wheel runs on its thick part and the inner one on its thin part. So the outer goes further with each turn. It steers by itself!`],
["v",`Yes, that's [[cone13]]. Play the second part of [[hotrail]], and look at the plastic cups in [[Wqwq1Lx0w64]]. Nobody who sees that for the first time forgets it.`],
["y",`Wqwq1Lx0w64`,`The cone tried out with plastic cups on two rails (6 minutes).`],
["h",`How much is a track tilted?`],
["d",`On a bend the outer rail is higher. Is it the same sum as for the road?`],
["g",FIG.cant138,`A tilted track. The outer rail is higher by e.`],
["v",`Yes, only with the letters of [[cant138]].`],
["b",`e = G V²/(127 R) = 1750 × 80²/(127 × 875) = 101 mm`],
["v",`G is the distance between the middles of the two rails, 1750 mm on broad gauge. But on this track there are fast trains and slow ones.`],
["d",`If I tilt it for the fast one, the slow one presses on the inner rail. If I tilt it for the slow one, the fast one presses outward.`],
["v",`So you choose a speed in between, and allow the fast one a certain lack, 75 mm.`],
["b",`V_max = √[127 R (e + 75)/G] = √[127 × 875 × (100.8 + 75)/1750] = 106 km/h`],
["v",`√(127/1750) is 0.27, always the same on broad gauge. So you can write it shorter:`],
["b",`short: V = 0.27 √[R (e + 75)], R in m, e in mm`],
["v",`On a railway, a bend is given in degrees: the angle for 30.5 m of track. 2° means 875 m. How do you measure it? Stretch a string along the rail and measure the gap in the middle:`],
["v",`D degrees are D/360 of the whole circle, 2π R. So R = 30.5 × 360/(2π D) = 1750/D. And the gap in the middle of a string of the length c is c²/(8R). In millimetres 1000/8 = 125.`],
["b",`R = 1750/D
gap in mm = 125 c²/R
8 m string, 200 m radius: 125 × 8²/200 = 40 mm`],
["v",`And the speed in between is the average of all trains:`],
["b",`22 trains at 60 km/h, 16 at 70, 12 at 80 and 18 at 90
average = (22 × 60 + 16 × 70 + 12 × 80 + 18 × 90)/(22 + 16 + 12 + 18) = 5020/68 = 73.8 km/h
2° bend, R = 1750/2 = 875 m: e = 1750 × 73.8²/(127 × 875) = 85.8 mm`],
["v",`Faster trains then lack some tilt, that's the deficiency. Slower ones have too much, that's the excess.`],
["b",`lack = needed − given
too much = given − needed
50 km/h on this bend needs 39.4 mm, and 85.8 mm are given: 85.8 − 39.4 = 46.4 mm too much`],
["t",`<table><caption>Limits</caption><thead><tr><th>Gauge</th><th>Broad, 1676 mm</th><th>Metre, 1000 mm</th></tr></thead><tbody><tr><td>Distance of the rail middles G</td><td>1750 mm</td><td>1058 mm</td></tr><tr><td>Most tilt</td><td>165 mm</td><td>90 mm</td></tr><tr><td>Lack for the fast ones</td><td>75 mm, 100 from 100 km/h</td><td>50 mm</td></tr><tr><td>Too much for the slow ones</td><td>75 mm</td><td>65 mm</td></tr></tbody></table>`],
["v",`Why these numbers? The tilt may grow by 35 mm in each second, and V/3.6 is the way of one second: 1/(35 × 3.6) = 0.008. And it may rise only 1 in 720, that's 0.72 m for each mm.`],
["b",`the tilt must grow slowly. Length of the transition: the largest of 0.008 e V, 0.008 e_d V and 0.72 e`],
["b",`2°, 90 km/h, e = 65 mm
needed: 1750 × 90²/(127 × 875) = 127.6 mm, so e_d = 127.6 − 65 = 62.6 mm
0.008 e V = 0.008 × 65 × 90 = 46.8 m
0.008 e_d V = 0.008 × 62.6 × 90 = 45.1 m
0.72 e = 0.72 × 65 = 46.8 m
take 47 m
its shape: y = x³/(6 R L)`],
["d",`And if a branch turns off to the other side? Then its outer rail is the lower one!`],
["v",`Yes. For the branch the tilt is negative. So the main line gets only as little as it can bear, and the branch must go slowly.`],
["b",`main line 5°, R = 350 m, 50 km/h needs 1750 × 50²/(127 × 350) = 98.4 mm
less the lack of 75 mm: it gets 98.4 − 75 = 23.4 mm
for the branch that's the wrong way: −23.4 + 75 = 51.6 mm
branch 8°, R = 219 m: V = √(127 × 219 × 51.6/1750) = 28.6 km/h`],
["h",`How many wagons can an engine pull?`],
["d",`A lorry has rubber tyres and gets stuck on a wet hill. Here it's steel on steel, which must be even more slippery.`],
["v",`It is. The engine can't pull harder than its wheels hold on, about a fifth of the weight on them.`],
["b",`pull = μ × weight on the driving wheels = 0.2 × 132 t = 26 t`],
["v",`But steel on steel also rolls so easily that 26 tonnes are enough for a train of 3000 tonnes on level ground. Only not uphill. A slope of 1 in 100 needs 30 tonnes for that train.`],
["d",`So for a railway, a slope that I wouldn't even notice on a bicycle is a mountain.`],
["v",`Here's the whole sum, with W the weight of the train:`],
["b",`R = W (0.0016 + 0.00008 V + 0.0000006 V²) + W/N + 0.0004 D W`],
["v",`The first three numbers were measured with real trains. They stand for rolling, shaking and air. Then come the slope 1 in N, and the bend of D degrees. On metre gauge it's 0.0003 for the bend.`],
["b",`W = 800 t, V = 50 km/h, 1 in 250, 2°`],
["b",`rolling: 800 × 0.0016 = 1.28 t
shaking: 800 × 0.00008 × 50 = 3.2 t
air: 800 × 0.0000006 × 50² = 1.2 t
slope: 800/250 = 3.2 t
bend: 0.0004 × 2 × 800 = 0.64 t
R = 1.28 + 3.2 + 1.2 + 3.2 + 0.64 = 9.52 t`],
["b",`pull = μ × load on one driving axle × number of them
μ = 0.17, 22 t on each axle: n = (9.52 t)/(0.17 × 22 t) = 2.55, so 3 axles`],
["v",`A bend costs as much as a slope of 0.04 % for every degree. So on a bend you make the slope gentler by that much.`],
["b",`1 in 200 is 0.50 %, and 4° cost 4 × 0.04 % = 0.16 %
0.50 % − 0.16 % = 0.34 %, so 1 in 294`],
["v",`Metre gauge takes 0.03 % for each degree. And where two slopes meet, round the corner off: on a hump the slope may change by 0.1 % in 30.5 m, in a dip by half of that.`],
["b",`1 in 80 up is 1.25 %, 1 in 100 down is 1 %, together 2.25 %
length = (2.25 %)/(0.1 %) × 30.5 m = 686 m`],
["v",`In a station keep it flat, 1 in 1000 or so. Otherwise wagons roll away.`],
["h",`How does it change tracks?`],
["v",`With two movable tongues, as in [[turnout138]] and [[g-switch]]. One of them leads the flange of the wheel aside. Further on, where one rail has to cross the other, there's a gap. There the wheel is guided from the other side so that it can't go wrong.`],
["p",`g-switch`,`Points moved by hand.`],
["g",FIG.turnout138,`A turnout. The two tongues move together.`],
["t",`<table><caption>The parts, from front to back</caption><thead><tr><th>Name</th><th>What it does</th></tr></thead><tbody><tr><td>Stock rail</td><td>stays where it is, the tongue lies against it</td></tr><tr><td>Tongue (point, switch) rail</td><td>tapered, moves about 10 cm at its tip, the toe</td></tr><tr><td>Heel</td><td>thick end of the tongue. There the gap must let the flange pass</td></tr><tr><td>Closure rail</td><td>joins the heel to the crossing</td></tr><tr><td>Crossing (frog)</td><td>the V where two rails cross</td></tr><tr><td>Wing rails</td><td>bent rails beside the nose, they carry the wheel over the gap</td></tr><tr><td>Check rail</td><td>beside the opposite rail. It pulls the wheels away from the nose</td></tr></tbody></table>`],
["v",`The nose where the rails cross has an angle α, and the turnout is called 1 in N. The larger N is, the gentler the bend, and the faster you can go.`],
["b",`N = cot α
1 in 8.5: tan⁻¹(1/8.5) = 6.7°
1 in 12: tan⁻¹(1/12) = 4.8°`],
["b",`curve lead = 2 G N
radius of the outer rail = 1.5 G + 2 G N²
switch lead = √(2 R d)
here G is the gauge, 1.676 m`],
["b",`1 in 8.5, d = 0.12 m
curve lead: 2 × 1.676 m × 8.5 = 28.5 m
radius: 1.5 × 1.676 m + 2 × 1.676 m × 8.5² = 245 m
switch lead: √(2 × 245 m × 0.12 m) = 7.7 m
so the lead is 28.5 m − 7.7 m = 20.8 m`],
["h",`And from one track to the next?`],
["v",`Two turnouts, one behind the other, with a straight piece between them, [[cross138]].`],
["g",FIG.cross138,`A crossover between two tracks, distance D from middle to middle.`],
["b",`straight piece = (D − 2G) N
whole length = (D + 2G) N
D = 5 m, 1 in 8.5, 2G = 2 × 1.676 m = 3.35 m
straight piece: (5 m − 3.35 m) × 8.5 = 14 m
whole length: (5 m + 3.35 m) × 8.5 = 71 m`],
["b",`without a straight piece: √[D (4R − D)], R = G (1 + 2N²)
D = 8 m, 1 in 12: R = 1.676 m × (1 + 2 × 12²) = 484 m
whole length = √[8 m × (4 × 484 m − 8 m)] = 124 m`],
["v",`If two tracks only cross, that's a diamond. Its sides are G/sin α long, its diagonals G/sin(α/2) and G/cos(α/2).`],
["b",`at 10°: side = (1.676 m)/sin 10° = 9.65 m
long diagonal = (1.676 m)/sin 5° = 19.2 m
short diagonal = (1.676 m)/cos 5° = 1.68 m`],
["d",`And if someone moves the tongues while a train is coming?`],
["v",`That must not be possible. The lever of the signal and the lever of the points are locked to each other. The signal turns green only if the way is set, and then the points can't be moved. This is called interlocking. It's not trust. It's iron.`],
["h",`What do we do here?`],
["d",`Cut the rails, let out the stress, and weld them again at the right temperature. New clips. And stones, with a good shoulder.`],
["v",`And someone who walks along it when it's hot. The man with the hammer and the flag has prevented more accidents than any computer.`]
]);
NAGAR.sheet(13,8,[[`Degree of a curve`,`R = 1750/D`,`R in m, D in degrees`],[`Cant`,`e = GV²/(127R)`,`V in km/h, R in m, e in the unit of G (G = 1750 mm on broad gauge)`],[`Cant lacking and too much`,`needed − given<br>given − needed`,`mm`],[`Maximum speed`,`V = √[127 R (e + C_d)/G]`,`V in km/h, R in m, e, C_d and G in mm`],[`Speed, broad gauge`,`V = 0.27 √[R (e + 75)], e in mm`,`V in km/h, R in m, e in mm`],[`Transition`,`largest of 0.008 e V, 0.008 e_d V and 0.72 e<br>y = x³/(6 R L)`,`V in km/h, e and e_d in mm, L in m`],[`Slope on a bend`,`gentler by 0.04 % for each degree`],[`Gap below a string`,`125 c²/R, in mm`,`c and R in m, gap in mm`],[`Crossing`,`N = cot α`],[`Turnout`,`curve lead = 2 G N<br>radius = 1.5 G + 2 G N²<br>switch lead = √(2 R d)`,`G = 1.676 m (gauge), all lengths in m`],[`Crossover`,`straight piece = (D − 2G) N<br>whole length = (D + 2G) N`],[`Resistance of a train`,`R = W (0.0016 + 0.00008 V + 0.0000006 V²) + W/N + 0.0004 D W`,`V in km/h, W and R in tonnes, D in degrees`],[`Pull of an engine`,`μ × (load on one driving axle) × (number of them)`],[`Pull on the rails`,`T = μ W, μ about 0.2`],[`Heat in a fixed rail`,`stress = E α ΔT<br>force = E α ΔT A`,`E in N/mm², α per °C, ΔT in °C, A in mm²: force in N`],[`Ballast`,`depth = (distance between sleepers − width of a sleeper)/2`]],[`Curves`,0,1,2,3,4,5,6,7,[3],`Points and crossings`,8,9,10,[4],`Engine and train`,11,12,13,`Rails, sleepers and ballast`,14,15,[0],[2],[1]]);
NAGAR.scene(13,8,{
talk:[
["n",`Three in the afternoon at the market siding. Two rails run dead straight, and then, for ten metres, they curl like a snake.`],
["d",`Bhagavān, no train has been here since yesterday. And the rails are made of the strongest steel in the whole town. What has the power to bend them like wire?`],
["v",`Touch one. But quickly.`],
["d",`It's burning hot! So it's the sun again. Like the railing on the verandah. They got longer and couldn't.`],
["v",`The same law. Only here nobody held the two ends. The rail is a kilometre long. It holds itself.`]
],
feeling:`<p>A long rail in the sun is pressed with great force and bends out sideways if the stones at the sides don't hold it. So it's fixed at a medium temperature and needs a good shoulder of ballast. Wheels are cones and so steer by themselves in a bend. The outer rail is raised, as a compromise between fast and slow trains.</p>`,
voice:{who:`The bent rail speaks`,text:`<p>I'm strong enough to bear the mail<br>at ninety miles with all its freight.<br>But not one summer's day, a rail<br>can bear with nothing at its gate.</p><p>You took my stones to build a shed,<br>my clips fell out, and no one knew.<br>The sun came by, I turned my head.<br>It was the only thing to do.</p>`},
mistakes:[`People put in the gauge, 1676. The train stands on the middles of the rails.`,`In (a) people take the whole engine. Wheels that only roll along don't pull.`],
why:[`It's measured between the inner faces of the two rails.`,`If the axle moves to one side, the wheels run on circles of different size and steer it back.`,`1750 × 60²/(127 × 600) = 82.7 mm.`,`The wheels push the rails along a little, mostly in the direction of the traffic.`,`The signal can only turn green when the points are set and locked.`,`The ballast at the ends of the sleepers holds the track when the hot rails want to bend out.`]
});
NAGAR.lesson(13,9,[
["h",`What was in the middle?`],
["d",`You taught me that. A fault. The rock has been crushed there, so the rain has washed out a valley, and the water comes to the surface.`],
["v",`And nobody drilled a hole there. They saw good rock at both ends and thought that it would be like that all the way.`],
["d",`How do I find out beforehand, without digging the tunnel?`],
["v",`First walk over the hill with a geologist. Then drill where it looks suspicious. Then send sound through it. And from inside the tunnel, always drill a thin hole some 20 to 30 m ahead. Then you know today what comes tomorrow.`],
["v",`If you have to cross a fault, cross it at a right angle, so that the bad part is short.`],
["h",`Why doesn't a tunnel fall in?`],
["d",`There are a hundred metres of rock above it. How can anything hold that?`],
["v",`It doesn't have to. The rock holds itself. The load goes around the hole, as it goes around a door in a brick wall. Follow the blue lines in [[tunnel13]].`],
["g",FIG.tunnel13,`The load of the hill flows around the tunnel. Bolts and sprayed concrete help the rock to hold itself.`],
["d",`The arch of bricks above the lintel! So only what's loose near the edge has to be held.`],
["v",`Exactly. The most important thing is that the rock doesn't start to loosen. So you spray concrete on it soon after the blast, and put in steel bars of a few metres, like pins. [[g-tunnel]] shows such a tunnel.`],
["p",`g-tunnel`,`A tunnel secured with sprayed concrete.`],
["v",`Then you measure how much it moves. If it calms down, good. If it doesn't, put in more. Austrian engineers made a method of this, NATM. They said that the rock isn't the load, it's the building material.`],
["h",`Which shape is best?`],
["d",`Round, because then it's pressed from all sides like a pipe?`],
["v",`In soft ground, yes. In good rock you can have straight walls with an arch above, because then there's a flat floor for the road. For railways, often a horseshoe.`],
["h",`How is the rock removed?`],
["v",`Play one round in the first part of [[tunnelling]]. With explosives: drill, load, blast, let the smoke out, take away the rock, secure, and start again. That's 2 to 4 m each time. Or with a machine as large as the tunnel that turns and grinds. It's fast, but it costs a great deal, and if it gets stuck in a fault, it's stuck. [[faces139]] shows which part you take out first, and [[QgsJ9Q7B1dI]] shows the steps in a film. Look at [[g-tbm]]: the person at the edge shows how large that is.`],
["p",`g-tbm`,`The cutting head of a tunnel boring machine.`],
["s",`tunnelling`,`First part: one round of the work. Second part: do the two teams meet?`],
["g",FIG.faces139,`Four ways to open a tunnel in rock. The dark part comes first.`],
["t",`<table><caption>In rock</caption><thead><tr><th>Method</th><th>When</th></tr></thead><tbody><tr><td>Full face</td><td>small tunnel, good rock</td></tr><tr><td>Heading and bench</td><td>large tunnel, or rock that isn't so good. Top first, then the rest</td></tr><tr><td>Drift</td><td>first a small tunnel inside the large one, then widen it. In the middle, at the side, top or bottom</td></tr><tr><td>Pilot tunnel</td><td>a small one beside it, with side ways to many places. For long tunnels</td></tr></tbody></table>`],
["t",`<table><caption>In soft ground</caption><thead><tr><th>Method</th><th>How</th></tr></thead><tbody><tr><td>Forepoling</td><td>drive boards or steel rods in ahead, then dig below them</td></tr><tr><td>Needle beam</td><td>a strong beam ahead carries the roof on props</td></tr><tr><td>Liner plate</td><td>bolt curved steel plates together right behind the digging</td></tr><tr><td>Compressed air</td><td>the air holds back the water</td></tr><tr><td>Shield</td><td>a steel tube with a cutting wheel. Under towns and rivers</td></tr></tbody></table>`],
["v",`With a shield, the order is always the same: cut, take the soil out, put in the ring of concrete pieces, and press mortar into the gap behind it.`],
["t",`<table><caption>Shapes</caption><thead><tr><th>Circle</th><th>sand and water, pressure from all sides</th></tr></thead><tbody><tr><td>Horseshoe</td><td>soft rock</td></tr><tr><td>Several arcs, flat floor</td><td>roads and railways</td></tr><tr><td>Egg</td><td>sewers, so that little water still runs fast</td></tr></tbody></table>`],
["y",`QgsJ9Q7B1dI`,`The same steps in a computer animation, in Portuguese (9 minutes).`],
["d",`And under a town, where houses stand above?`],
["v",`If it isn't deep, dig a trench, build the tunnel and fill it up again. If it's deep, push a steel tube forward and dig in its protection.`],
["h",`How do two teams meet in the middle?`],
["d",`They start from both sides, in the dark, a kilometre apart. How can they not miss each other?`],
["g",FIG.meet139,`Two teams that miss each other. The angle is drawn much too large.`],
["v",`By surveying. Try it in the second part of [[tunnelling]]. What happens if the direction is wrong by only one minute, as in [[meet139]]?`],
["b",`shift = length × tan(error) = 1000 m × tan(1′) = 0.29 m`],
["d",`29 cm for a kilometre. So the angles have to be right to a few seconds.`],
["v",`You carry the direction in from the outside, with very long sights. If you go down a shaft, hang two heavy weights on wires into it. The line between the two wires is your direction. And the heights come from bench marks on both sides.`],
["d",`So Act 2 decides whether they meet at all.`],
["h",`What does a tunnel need when it's finished?`],
["v",`Water will always come in, so there must be a slope and a channel. For long ones, fans, because of the exhaust and for the case of a fire. Light, brighter at the entrance, so that the eye can get used to it. And every few hundred metres a way out.`],
["t",`<table><caption>Air in a road tunnel</caption><thead><tr><th>Way</th><th>How</th><th>Up to</th></tr></thead><tbody><tr><td>Natural</td><td>wind and the difference of warmth</td><td>about 500 m</td></tr><tr><td>Along (longitudinal)</td><td>jet fans under the roof push it to one end</td><td>about 3 km, more with shafts</td></tr><tr><td>Half across (semi-transverse)</td><td>fresh air from a duct all along, used air leaves by the ends</td><td>9 km under the Rohtang pass</td></tr><tr><td>Across (transverse)</td><td>one duct brings, another takes away</td><td>the longest ones, traffic both ways</td></tr></tbody></table>`],
["d",`And here?`],
["v",`Go in from this side, step by step. First pins and sprayed concrete, then one metre forward, then again. And drain the spring above. It will take months for those twenty metres. But the other nine hundred and eighty are still good.`]
]);
NAGAR.sheet(13,9,[[`Two teams that miss each other`,`x = L tan δ`]],[`Setting out`,0,`How to dig`,[0],[1],[2],`Air`,[3]]);
NAGAR.scene(13,9,{
talk:[
["n",`The mouth of the old canal tunnel is dark and drips. A hundred metres inside, a heap of broken rock closes the way.`],
["d",`Bhagavān, I've been to both ends. The rock there is beautiful, I could hardly scratch it. They didn't even line it, because it wasn't necessary. And in the middle it has come down like a pile of rubble. How can a hill be so different inside?`],
["v",`Did anybody tell you what's above it, up on the ridge?`],
["d",`No. I walked across it. There's a small valley there, with a spring.`],
["v",`A valley on a ridge, and a spring in it. The hill told everyone who was willing to look.`]
],
feeling:`<p>The rock decides how a tunnel is built. Walk over the hill, drill, and look ahead from inside, because the worst place is often in the middle. The load of the hill flows around the opening, so the rock holds itself if it's secured soon enough. To meet in the middle, the direction must be right to a few seconds.</p>`,
voice:{who:`The crushed rock speaks`,text:`<p>They found good granite at each door,<br>and thought that I would be the same.<br>I lay between, a wound, a sore<br>a million years before they came.</p><p>A spring above me told it all,<br>a little valley said it twice.<br>No one looked up. I had to fall.<br>One hole to find me was the price.</p>`},
mistakes:[`People take one minute for nothing. A minute is 29 cm in a kilometre.`],
why:[`In soft ground the pressure comes from all sides, and a circle carries that best.`,`The rock is secured quickly with sprayed concrete and bolts, and its movement is measured.`,`Steel rods are driven in ahead, so that the ground doesn't fall in before it's supported.`,`Two wires hang down the shaft, and the line through them is the direction.`,`In a long tunnel the exhaust doesn't leave by itself, and in a fire the smoke has to be taken out.`,`The rock decides how you dig, how you support it and what it costs.`]
});
NAGAR.lesson(13,10,[
["h",`What does a ship need?`],
["v",`Two things. Deep water and calm water. Everything in a harbour serves one of the two.`],
["d",`And they fight each other! Where the water is calm, the mud sinks and it gets shallow.`],
["v",`You've just found the basic problem of all harbours in the world.`],
["h",`How deep must it be?`],
["v",`A ship goes a certain distance into the water, its draught. Below that, leave some room, because it moves up and down, and because it sinks a bit deeper when it sails.`],
["g",FIG.berth1310,`How deep the water must be for the boats of the town.`],
["v",`[[berth1310]] shows it for the boats of the town.`],
["b",`boat with 1.8 m draught, 0.3 m for waves, 0.6 m to spare: 1.8 m + 0.3 m + 0.6 m = 2.7 m at the lowest water`],
["d",`At the lowest water, not the average. That's like the wells and the pumps: always ask about the worst day.`],
["h",`How do I make water calm?`],
["d",`On the sea there are waves of several metres. How can a harbour be quiet behind that?`],
["v",`With a breakwater. A long hill of stones in the sea, large ones on the outside. Or of concrete blocks with four arms, which hook into each other, [[g-breakwater]].`],
["p",`g-breakwater`,`A breakwater of concrete tetrapods.`],
["d",`Why such a strange shape, and not just cubes?`],
["v",`Cubes leave the wave nothing but a wall. Between the arms there are many gaps. The wave runs in, breaks up and loses its strength. And the more it pulls at them, the tighter they hold each other.`],
["v",`In deep water, an upright wall is cheaper. But it throws the wave back, and in front of it the sea gets twice as high.`],
["v",`Make it so high that it stands 1.2 to 1.25 times the height of the waves above the water. At the end of each arm stands a pier head with a light, so that a captain finds the gap.`],
["g",FIG.harbour1310,`A harbour from above.`],
["t",`<table><caption>Harbours</caption><thead><tr><th>By how they came</th><th>natural, half natural, built by people</th></tr></thead><tbody><tr><td>By use</td><td>trade, fishing, navy, small boats (marina), shelter from a storm</td></tr></tbody></table>`],
["v",`Come in with a ship, from the sea to the wharf, in [[harbour1310]]. Before it may come in, it waits in the anchorage. Buoys float beside the deep channel, with lights. And the top of the wharf must be above the highest water.`],
["h",`What happens to the sand on a beach?`],
["d",`I've seen a photograph of a harbour where there was a huge beach on one side, and on the other side the sea was eating the houses.`],
["g",FIG.drift,`The sand wanders along the coast. A wall stops it on one side and starves the other.`],
["v",`Look at [[drift]]. Waves rarely come in straight. Each one pushes the sand a little along the shore. Like this, a whole river of sand wanders along the coast. If you build a wall into it, it stops.`],
["v",`Build the wall in the first part of [[sandcoast]] and wait a few years. [[f-Z8FwDLQL8]] follows a single grain.`],
["s",`sandcoast`,`First part: a wall in the sea. Second part: a dock with a gate.`],
["y",`f-Z8FwDLQL8`,`How one grain of sand moves along the shore (39 seconds).`],
["d",`And the other side gets no more new sand, but the waves go on taking. So I can save my own village with a wall and ruin the next one.`],
["v",`That has happened along many coasts in India. So if you must build, take the sand across with pumps. And the groynes in our river are the same thing on a small scale.`],
["h",`Where do the ships lie?`],
["v",`If the wall runs along the shore, it's called a wharf or a quay. If it sticks out into the water, it's a pier or a jetty. In front of it hang fenders of rubber.`],
["d",`Why? The ship comes in very slowly.`],
["v",`A ship of 10 000 tonnes that moves 20 cm in a second. How much energy does that have?`],
["b",`energy = ½ m v² = ½ × 10 000 000 kg × (0.2 m/s)² = 200 000 J`],
["d",`That's like a car at 70 km/h! And the wall has to take it at every landing.`],
["v",`So it needs something that gives.`],
["h",`What is a dock?`],
["v",`Where the tide is large, the water falls by several metres twice a day. So you build a basin with a gate. The gate is closed at high water, and inside it stays high. That's a wet dock, the second part of [[sandcoast]]. If you pump it empty, the ship stands on dry ground and you can repair it. That's a dry dock. [[g-drydock]] is an empty dry dock.`],
["p",`g-drydock`,`A dry dock in Scotland. The ship sits on the row of blocks in the middle, and the gate at the far end keeps the sea out.`],
["v",`There's a third kind, the floating dock: a hollow steel tub with two high sides. Let water in, and it sinks. The ship comes in. Pump the tub empty, and it lifts the ship out of the sea. You can tow it wherever you need it.`],
["h",`And what about our jetty?`],
["d",`I can have the mud dug out. But next year it will be back.`],
["v",`How much longer should the jetty be, to reach the deep water?`],
["d",`About 30 m. Then the boats could lie in the channel, where the river itself keeps it deep.`],
["v",`And build it open, on thin piles, so that the water can run through and doesn't slow down.`],
["d",`And in ten years, when the forest is back, less mud will come. So I've repaired the piles, and now I have to repair the hill.`],
["v",`That's how it goes with everything here. You pull at one thread, and the whole cloth moves.`]
]);
NAGAR.sheet(13,10,[[`Depth of a harbour`,`draught + waves + spare depth`],[`Energy of a landing ship`,`½ m v²`,`m in kg, v in m/s, energy in J`],[`Push of a landing ship`,`F = E/s`,`E in J, s in m: F in N`]],[`Harbour`,0,1,2]);
NAGAR.scene(13,10,{
talk:[
["n",`Low tide of the river. The end of the jetty stands on drying mud. Far out, in the channel, a boat waits for the water to come back.`],
["d",`Bhagavān, we've repaired the piles. They're deeper than ever and will stand for a hundred years. And now there's no water. I feel a little foolish.`],
["v",`Don't. You repaired what was broken. Now ask the next question. Where does the mud come from?`],
["d",`From the bare hills. I know that by now. But the river is long. Why does it leave it just here?`],
["v",`Because you've built something here that makes the water slow.`]
],
feeling:`<p>A harbour needs deep and calm water, and the two fight each other, because mud sinks in calm water. Calculate the depth for the lowest water. Breakwaters take the strength out of the waves, but they also stop the sand that wanders along the coast. Build where the water itself keeps its depth, and stop the mud where it comes from.</p>`,
voice:{who:`The silted jetty speaks`,text:`<p>My legs are mended, firm and deep,<br>I could hold any boat you please.<br>But mud has put my feet to sleep,<br>and boats turn back by twos and threes.</p><p>It was a hillside, long ago,<br>with trees on it, and birds, and shade.<br>It's under me now. Let it grow<br>up there again, where it was made.</p>`},
mistakes:[`People measure the depth at the average water. Twice a day it's lower.`],
why:[`A wharf runs along the shore, and a pier or jetty goes out into the water.`,`Their arms hook into each other, and the wave loses its strength in the gaps.`,`The waves come in at a slant and push the sand along the shore.`,`The gate is closed at high water, so the water inside stays high.`,`They give way and so take up the energy of the ship.`,`On one side the sand is held back, and on the other side it's missing.`]
});
NAGAR.lesson(13,11,[
["h",`What carries a plane?`],
["v",`The wings push air downward, and the air pushes them up. How strongly depends on how fast the air passes and how dense it is.`],
["d",`So on a hot day, with thin air, it has to be faster before it can take off. And for that it needs a longer run. And the engine gets less air as well!`],
["v",`And also up here. The higher you are, the thinner the air. This plateau is 270 m above the sea.`],
["h",`How much longer?`],
["v",`The makers give a length for the best conditions: at sea level, at 15 °C, on level ground, without wind. Say it's 2000 m. Now make it longer, step by step. First for the height: 7 % for every 300 m.`],
["b",`extra = length × 0.07 × height/300 = 2000 m × 0.07 × (270 m)/(300 m) = 126 m
length now: 2000 m + 126 m = 2126 m`],
["v",`Then for the heat. Take the hottest month. The average is 31 °C, and the average of the daily highest is 46 °C.`],
["b",`planning temperature = T_a + (T_m − T_a)/3 = 31 °C + (46 °C − 31 °C)/3 = 36 °C`],
["d",`Why not the 46 °C?`],
["v",`At the very hottest hour you could simply wait. 36 °C is a fair value for planning. Now compare it with what's normal at this height.`],
["b",`normal: 15 °C at sea level, 0.0065 °C less for each metre: 15 °C − 0.0065 °C/m × 270 m = 13.2 °C
difference: 36 °C − 13.2 °C = 22.8 °C`],
["b",`1 % more for each degree, so 22.8 % more: 2126 m × 1.228 = 2610 m`],
["d",`The heat does much more than the height! So on a winter morning at 13 °C, 2126 m are nearly enough, and at noon in May 2610 m are needed. The old men were right!`],
["v",`Old men often are, if you ask for the reason. Last, the slope. For each per cent, add 20 %. Here it's a quarter of a per cent.`],
["b",`¼ × 20 % = 5 % more: 2610 m × 1.05 = 2740 m`],
["g",FIG.runway,`Runway length correction graph. The runway gets longer with height, heat and slope.`],
["v",`[[runway]] shows all four steps in a row. How do you get this quarter of a per cent? Not from the steepest piece. Take the highest point minus the lowest, and divide by the length.`],
["b",`pieces of 200, 400, 600, 400, 400 m with +1, −1, +0.8, +0.2, −0.5 %: heights at their ends: 2, −2, 2.8, 3.6 and 1.6 m
highest minus lowest: 3.6 m + 2 m = 5.6 m
slope = (5.6 m)/(2000 m) = 0.0028 = 0.28 %`],
["v",`And height and heat together shouldn't add more than 35 %. Here it's 610 m on 2000 m, so 30.5 %. If it's more, test it with a model.`],
["h",`Where does the first length come from?`],
["v",`Three cases, and the longest decides. [[takeoff1311]] shows the normal take-off.`],
["g",FIG.takeoff1311,`A normal take-off. Behind the runway lies an open strip, the clearway.`],
["b",`landing: stopping distance/0.6`],
["b",`take-off: TOD = 1.15 D₃₅
clearway at most 0.5 (TOD − 1.15 LOD)
runway = TOD − clearway`],
["b",`an engine fails, and the plane goes on: TOD = D₃₅
clearway at most 0.5 (TOD − LOD)`],
["v",`LOD is where it lifts off, and D₃₅ is where it's 35 feet high, 10.5 m. If the engine fails early, below the critical speed, the pilot brakes. Then there must be room to stop. The end piece for that is the stopway.`],
["b",`from class: stops in 1524 m: (1524 m)/0.6 = 2540 m, the 0.6 keeps 40 % in reserve`],
["b",`D₃₅ = 2438 m, LOD = 2134 m
TOD = 1.15 × 2438 m = 2804 m
clearway = 0.5 × (2804 m − 1.15 × 2134 m) = 175 m
runway = 2804 m − 175 m = 2629 m`],
["b",`engine fails, D₃₅ = 2774 m, LOD = 2500 m
clearway = 0.5 × (2774 m − 2500 m) = 137 m
runway = 2774 m − 137 m = 2637 m`],
["v",`So 2637 m of runway. The clearway has to suit every case, so it's 137 m.`],
["h",`Which way should it point?`],
["d",`It lies from north to south. Does that matter?`],
["v",`In which direction would you fly a kite?`],
["d",`Against the wind! Then it rises by itself.`],
["v",`A plane is the same. With 10 m/s from the front, it already has that much before it starts to roll. But from the side, the wind pushes it off the strip.`],
["v",`So people note the wind for at least five years, direction and strength, and draw it like a flower.`],
["g",FIG.windrose,`Wind rose diagram. A wind rose. The longer an arm, the more often the wind comes from there.`],
["d",`Then I read it from [[windrose]]. Here it nearly always comes from the west. And the strip goes from north to south. So they built it exactly across the wind!`],
["s",`takeoff`,`First part: heat and wind from the front. Second part: wind from the side. You look south along the strip, so west is on your right.`],
["y",`t9KVlmqqbBA`,`How pilots land when the wind comes from the side (6 minutes).`],
["v",`Try the heat and the wind from the front in the first part of [[takeoff]], and the wind from the side in the second. [[t9KVlmqqbBA]] shows real landings. It must be usable on at least 95 % of the days, without too much wind from the side. If one direction isn't enough, you need two strips.`],
["d",`So it was too short and pointed the wrong way. How could both happen?`],
["v",`The ground was flat in that direction, and it was cheap. Nobody asked the air.`],
["h",`What else does an airport need?`],
["v",`Flat land for future growth. Nothing high around it: no hills, no towers, and no rubbish dump, because dumps bring birds, and birds get into engines. Not too close to houses, because of the noise. And a good road into the town.`],
["d",`And beside the strip?`],
["v",`A second road for planes, so that one that has landed leaves quickly. It's called a taxiway. A place where they stand. And lights, so that a pilot can find the strip in the rain. The number painted at its end is its direction, divided by ten. 27 means 270°, so you fly towards the west.`],
["v",`It's the same rule as on the road, with the 127 rounded to 125.`],
["b",`its bend: R = V²/(125 f), f = 0.13
55 km/h: 55²/(125 × 0.13) = 186 m`],
["b",`for the long body (R. Horonjeff): R = 0.388 W²/(T/2 − S)
S = 6 m + half the distance of the main wheels`],
["b",`W = 26 m between front and main wheels, T = 22.5 m wide, S = 9 m
R = 0.388 × (26 m)²/(11.25 m − 9 m) = 117 m`],
["v",`Take the largest, and at least 120 m, or 180 m for planes faster than sound. Here it's 186 m.`],
["h",`Does Tripura need one?`],
["d",`I've been wondering about that. It would cost as much as all the repairs of the last two years together.`],
["v",`And who would use it?`],
["d",`A few. The road and the railway serve everyone. But when the flood came, we couldn't be reached for nine days. A helicopter could have landed here.`],
["v",`So?`],
["d",`Clear a hundred metres, paint an H, and leave the rest to the goats.`],
["v",`You've learned to leave things out. That's the hardest part of engineering.`]
]);
NAGAR.sheet(13,11,[[`Standard temperature`,`T = 15 − 0.0065h`,`T in °C, h in m`],[`Airport reference temperature`,`T_a + (T_m − T_a)/3`,`°C`],[`Height above the sea`,`7 % longer for every 300 m`],[`Heat`,`1 % longer for each degree above the standard temperature`],[`Slope of the runway`,`20 % longer for each 1 %`],[`Landing`,`(stopping distance)/0.6`],[`Take-off`,`TOD = 1.15 D₃₅<br>clearway up to 0.5 (TOD − 1.15 LOD)<br>runway = TOD − clearway`],[`An engine fails`,`TOD = D₃₅<br>clearway up to 0.5 (TOD − LOD)`],[`Bend of a taxiway`,`R = V²/(125 f)<br>R = 0.388 W²/(T/2 − S)`,`V in km/h; R, W (between front and main wheels), T (here the width of the taxiway) and S in m`]],[`Weather at the airport`,0,1,`Length of the runway, correct in this order`,2,3,4,`Landing and take-off`,5,6,7,`Taxiway`,8]);
NAGAR.scene(13,11,{
talk:[
["n",`On the plateau above the town lies a long strip of concrete, with grass in every crack. At its end hangs a torn windsock.`],
["d",`Bhagavān, the old men say that planes used to land here. Only in winter, and only early in the morning. It's two kilometres long and perfectly flat. Why not in summer, and why not at noon?`],
["v",`What's different at noon in summer?`],
["d",`The heat. But a plane isn't made of butter.`],
["v",`No. But it stands on air. And hot air is thin. Let's find out how much longer the strip would have to be.`]
],
feeling:`<p>Planes need dense air. In heat and at height the air is thin, so the runway must be longer: 7 % for every 300 m, and 1 % for every degree above normal. Planes start against the wind, so the runway follows the wind that comes most often. And before you build, ask who needs it.</p>`,
voice:{who:`The old airstrip speaks`,text:`<p>They laid me where the ground was flat,<br>they never asked the wind its mind.<br>It blew across me, and that was that.<br>By noon the heat left me behind.</p><p>I'm two thousand metres, straight and bare,<br>and goats are all I've seen of late.<br>You can't just build upon the air.<br>You have to ask it first. Then wait.</p>`},
mistakes:[`People take the 46 °C. In the hottest hour you can wait.`],
why:[`In thin air the wings carry less and the engines pull less.`,`It shows how often and how strongly the wind comes from each direction.`,`It lies between the average and the highest, because nobody has to start in the hottest hour.`,`It gets colder by 6.5 °C for every 1000 m.`,`Uphill the plane takes longer to get fast. This is the last correction, after height and heat.`,`There the air is thinner, so the plane must be faster before it can lift off.`]
});
