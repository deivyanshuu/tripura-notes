/* Act 11: the story and the lesson of each chapter. Generated from _build/nagar/text/act11.txt by tools/build_text.py */
NAGAR.lesson(11,1,[
["h",`Where does rain come from in the first place?`],
["v",`Before we count gauges, look at the rain itself. Air can hold only so much vapour, and cold air holds less. So to get rain, moist air must rise and cool. The vapour gathers around tiny specks of dust, the drops grow, and at last they fall. [[rain111]] shows three ways in which the air is lifted.`],
["g",FIG.rain111,`Three ways in which moist air is lifted. The fourth, the cyclone, spins around a centre of low pressure.`],
["t",`<table><caption>What lifts the air?</caption><thead><tr><th>Rain</th><th>How</th><th>What you get</th></tr></thead><tbody><tr><td>From hills (orographic)</td><td>wind has to climb a mountain range</td><td>heavy on the side of the wind, dry behind it. Western Ghats</td></tr><tr><td>From heat (convective)</td><td>warm ground heats the air</td><td>short, heavy, over a small area, thunder</td></tr><tr><td>From fronts</td><td>warm and cold air meet, the warm one slides up</td><td>warm front: light, over a large area. Cold front: heavy, over a small one</td></tr><tr><td>From cyclones</td><td>air spirals into a centre of low pressure</td><td>days of heavy rain</td></tr></tbody></table>`],
["v",`North of the equator, a cyclone turns anticlockwise. In its middle, the eye, it's calm. High pressure does the opposite, clockwise and dry.`],
["t",`<table><caption>What falls from the sky</caption><thead><tr><th>Name</th><th>Meaning</th></tr></thead><tbody><tr><td>Rain</td><td>drops of 0.5 to 6 mm. Light up to 2.5 mm/h, heavy above 7.5 mm/h</td></tr><tr><td>Drizzle</td><td>drops below 0.5 mm, less than 1 mm/h</td></tr><tr><td>Snow</td><td>ice crystals in flakes</td></tr><tr><td>Hail</td><td>lumps of ice, larger than 5 mm</td></tr><tr><td>Glaze</td><td>rain that freezes when it touches the ground</td></tr><tr><td>Sleet</td><td>drops that freeze while they fall</td></tr><tr><td>Dew, frost</td><td>vapour that condenses, or freezes, on cold things</td></tr></tbody></table>`],
["d",`Who gets the most?`],
["v",`Mawsynram in Meghalaya, almost 12 m in a year. India's average is about 1.2 m.`],
["h",`How many rain gauges do we need?`],
["v",`Start with the minimum. The Indian Standard for this is IS 4987 (1994). It tells you how much land one gauge may stand for. On plains, one gauge can serve up to 500 km². On higher ground, about 1000 m above the sea, one gauge for every 250 to 400 km². In hills with heavy rain, one for not more than 150 km².`],
["d",`Why do the hills need more gauges? They cover less land than the plains.`],
["v",`Because rain changes quickly there. One side of a ridge can get twice as much as the other side, only a few kilometres away. On a plain, a place 10 km from the gauge usually gets a similar amount over the year.`],
["v",`Now take our catchment. It is 1200 km²: 480 km² of plain, 420 km² of foothills and 300 km² of hills.`],
["b",`plain: (480 km²)/(500 km²) = 0.96, so 1 gauge
foothills: (420 km²)/(400 km²) = 1.05, so 2 gauges
hills: (300 km²)/(150 km²) = 2 gauges
total = 5 gauges`],
["d",`So five gauges would satisfy the code. But how do I know that five is enough for this particular catchment? Another catchment of the same size could have much more uneven rain.`],
["v",`That is why the code gives a second check. You look at how much the readings of your present gauges differ from each other. The more they differ, the more gauges you need before you can trust their average.`],
["v",`Four gauges already stand in this catchment. Their yearly rainfall is 640, 780, 950 and 1230 mm, and the average is 900 mm. First find the standard deviation, σ, which tells you how far the readings typically are from that average. Then write it as a percentage of the average. This percentage is called the coefficient of variation, Cv.`],
["b",`σ = √[Σ(reading − average)²/(n − 1)], n is the number of gauges
differences: 900 − 640 = 260 mm, 900 − 780 = 120 mm, 950 − 900 = 50 mm, 1230 − 900 = 330 mm
σ = √[(260² + 120² + 50² + 330²)/(4 − 1)] = 254 mm`],
["b",`C_v = 100 × σ/average = 100 × (254 mm)/(900 mm) = 28.2 %`],
["v",`Then you choose how much error you will accept in the average. The code asks for 10 % or less. Call it ε. The number of gauges needed is:`],
["b",`N = (Cv/ε)²`],
["b",`N = ((28.2 %)/(10 %))² = 7.96, so 8 gauges`],
["d",`The first check says five and the second says eight. Which one do I follow?`],
["v",`The larger one, so eight. Four are already there, so the town has to add four more.`],
["d",`If I wanted only 5 % error, would I need twice as many gauges?`],
["v",`No, four times as many, because of the square. You would need 32. Every gauge needs a fenced plot and a person to read it each morning for years, so the code settles for 10 %.`],
["v",`One more rule: at least one gauge in ten should be a recording gauge, which also notes the time. The others only give you the total for the day, and a flood depends on how fast the rain came.`],
["h",`Where should the gauges go?`],
["d",`We need four more. Do I place them at equal distances, like a grid?`],
["v",`A grid would be fine if the rain were the same everywhere. Here it isn't, so first divide the catchment by rainfall. Draw lines through places that get the same yearly rain. These lines are called isohyets. Then give each zone its share of the gauges according to its area. [[network]] shows the result.`],
["b",`gauges for a zone = all gauges × its area/whole area
plain: 8 × (480 km²)/(1200 km²) = 3.2, so 3
foothills: 8 × (420 km²)/(1200 km²) = 2.8, so 3
hills: 8 × (300 km²)/(1200 km²) = 2`],
["g",FIG.network,`The catchment divided at the 800 mm and 1000 mm isohyets. The plain has two gauges and needs one more, the foothills need two more and the hills one more.`],
["v",`Inside a zone, spread them evenly, so that each gauge stands for about the same amount of land. Here the 1200 km² are shared by 8 gauges, so that's 150 km² each, so neighbouring gauges will be roughly 12 km apart. Then adjust for real life. Someone has to be able to reach the gauge every morning, even in the monsoon.`],
["d",`And the exact spot? This one is on a roof. Is that allowed?`],
["v",`No. IS 4986 (2002) says a gauge must never be put on a roof or a wall. Wind speeds up as it passes over a roof and carries some of the rain past the funnel, so this gauge was reading low even when it worked.`],
["g",FIG.siting,`Where IS 4986 wants the gauge: on level ground, rim level and 300 mm above the ground, and away from anything tall.`],
["v",`[[siting]] shows what the standard wants, and [[a11-raingauge]] a real station. It must stand on level ground with its rim exactly 300 mm above the ground. Any lower and rain splashes in from the soil. Any higher and the wind takes more of the rain. Keep it away from trees and walls by four times their height, and never less than twice.`],
["p",`a11-raingauge`,`A real rain gauge station.`],
["h",`How does a gauge measure the rain?`],
["d",`Someone reads this gauge once a day. If it shows 20 mm, was that a whole day of drizzle or ten minutes of cloudburst? For my drains that makes all the difference.`],
["v",`This gauge can't tell you. It only collects. For the drains you need a gauge that records the time as well. Play the same storm in the three parts of [[gauges]].`],
["s",`gauges`,`One storm of 20 mm in three gauges: 2 hours of heavy rain, an hour's pause, and one more hour of rain.`],
["v",`The Symons gauge is a non-recording gauge. It's cheap and hardly ever breaks, so most stations have one. It's read every morning at 8:30, and the reading is written down for the day that ends then.`],
["v",`The other two are recording gauges. The tipping bucket counts equal small amounts, and [[ygLJV8upFQ4]] shows one from the inside. The float gauge draws a line that is called a mass curve: the total rain up to each moment. Its slope is the intensity.`],
["d",`So from the mass curve I can find the heaviest hour of the storm. I look for the steepest piece.`],
["v",`Yes. In the drawing the first two hours have 7.5 mm each, so the slope is 7.5 mm/h. In the pause the slope is zero.`],
["d",`And if the float gauge jams in the middle of a storm?`],
["v",`That's why a Symons gauge stands beside it. The two totals must agree. If they don't, you trust the simple one for the amount and the recorder only for the times.`],
["t",`<table><caption>Rain gauges</caption><thead><tr><th>Gauge</th><th>Records</th><th>Remark</th></tr></thead><tbody><tr><td>Symons</td><td>only the total</td><td>opening 127 mm wide</td></tr><tr><td>Indian Standard gauge</td><td>only the total</td><td>collector of 100 or 200 cm²</td></tr><tr><td>Tipping bucket</td><td>intensity, a tip for every 0.25 mm</td><td>can send its count by radio</td></tr><tr><td>Weighing bucket</td><td>mass curve</td><td>also measures snow</td></tr><tr><td>Float gauge with natural siphon</td><td>mass curve</td><td>the standard recorder in India</td></tr></tbody></table>`],
["v",`You can also draw the storm as bars, the intensity in each hour. That's a hyetograph, and its area is the total rain. From class: 1.5, 0.5, 2.5, 0 and 1 cm/h, each for two hours. The sum is 5.5 cm/h, and 5.5 cm/h × 2 h = 11 cm.`],
["y",`ygLJV8upFQ4`,`A tipping bucket gauge opened up and explained (3 minutes).`],
["h",`What if one reading is missing?`],
["d",`Suppose one gauge breaks in the middle of a storm. Can I fill the gap from its neighbours, or is that just inventing data?`],
["v",`It is an estimate, and you must mark it as one in the register. But it is a fair estimate if you do it carefully. First compare how wet these places normally are. The normal rainfall of a place is its average yearly rain over about 30 years. If every neighbour's normal is within 10 % of the broken gauge's, just average the neighbours.`],
["d",`And if one neighbour is on a hill that always gets much more?`],
["v",`Then a plain average would give you too much. So take each neighbour's storm rain as a fraction of its own normal, average those fractions, and multiply by the normal of the broken gauge. This is the normal ratio method.`],
["b",`Px = (Nx/n) × Σ(Pi/Ni)`],
["v",`Say the broken gauge X has a normal of 1000 mm. Its three neighbours have normals of 1100, 950 and 1200 mm, and in this storm they caught 90, 80 and 100 mm. The last normal is 20 % above X's, so we can't use the plain average.`],
["b",`rain/normal for each neighbour: 90/1100 = 0.0818
80/950 = 0.0842
100/1200 = 0.0833
sum = 0.2494`],
["b",`Px = (normal of X/3) × Σ(rain/normal) = (1000 mm)/3 × 0.2494 = 83.1 mm`],
["v",`A plain average would have said 90 mm. That is 7 mm too much, because two of the three neighbours are usually wetter than X.`],
["h",`Can we trust an old record?`],
["d",`The irrigation office has twenty years of readings from a gauge near the canal. A tree has grown beside it since then. How can I tell whether the readings went wrong, and from which year?`],
["v",`You can't tell by reading down the list, because rain goes up and down every year anyway. You have to compare the gauge with its neighbours. The tree affects only this gauge, but a dry year affects all of them.`],
["v",`Make two running totals. For the gauge you are checking, add up its rain year after year: 1000 mm after the first year, about 2000 after the second, and so on. Do the same with the average of a group of good gauges around it. Then plot one total against the other, with one dot for each year. This is the double mass curve. "Mass" is an old word for a running total, and there are two of them.`],
["g",FIG.dmc,`Double mass curve. A made-up example with about 1000 mm of rain a year. Twenty years of it add up to about 20,000 mm, which is why both scales run to 20,000.`],
["d",`The scales go up to 20,000 mm. That looks far too much for rain. Is it right?`],
["v",`It's right, because these are totals and not one year's rain. A place with 1000 mm a year collects 20,000 mm in twenty years. The numbers on the scales depend on how wet the place is and how many years you plot. What matters is the slope.`],
["v",`Follow the dots in [[dmc]]. Up to 2005, both totals grow together and the slope is 1.0. After 2005, for every 1000 mm at the neighbours, this gauge catches only 800 mm. The slope is 0.8. So something happened to this gauge in 2005.`],
["d",`Is it always two straight lines like this? What else can it look like?`],
["v",`No. The shape tells you what went wrong. [[dmcases]] shows the ones you will meet.`],
["g",FIG.dmcases,`Typical shapes of a double mass curve. Scales in thousands of mm. The dashed line is what you would get if nothing had changed. Red dots are the years when something was wrong.`],
["d",`The third one surprises me. There were ten dry years and the line didn't change at all.`],
["v",`Yes, and that is why this method works. When it is dry everywhere, both totals grow slowly. The dots come closer together, but they stay on the same line. Only a problem at this one gauge can change the slope.`],
["d",`What if the dots just wander a little? How much change should worry me?`],
["v",`A little wandering is normal. Treat it as a real change only if the new slope continues for about five years or more, and then look for the reason. Find out when the gauge was moved or when the wall beside it was built.`],
["d",`Once I know the year, can I save the old readings, or must I throw them away?`],
["v",`You can save them. Decide which part was right, and bring the other part to the same slope. Here the early part was right. So multiply each reading after 2005 by the right slope and divide by the wrong one.`],
["b",`Pc = Pr × (S1/S2) = 800 mm × (1.0/0.8) = 1000 mm`],
["d",`And if the gauge was badly placed at first, and then moved to a proper site?`],
["v",`Then the later part is the right one, and you correct the earlier readings instead. The graph tells you that something changed. It can't tell you which side is correct. For that you have to go and look at the site.`],
["h",`How do we get one figure for the whole catchment?`],
["d",`Now I have several good readings from one storm. If I simply average them, a gauge that stands for a huge area counts the same as one that stands for a small area. That can't be right.`],
["v",`It isn't, unless the gauges are evenly spread. Each gauge should count according to the land it stands for. The only question is how to decide which land belongs to which gauge.`],
["d",`Give each place to the gauge nearest to it?`],
["v",`That is exactly what the American engineer A. H. Thiessen suggested in 1911. The pieces of land you get are called Thiessen polygons. You can draw them with a ruler and a set square, as in [[thsteps]].`],
["g",FIG.thsteps,`The small marks on the dashed lines show that both halves are equal.`],
["d",`Why does cutting the line in half at a right angle give the nearest gauge?`],
["v",`Look at [[thwhy]]. Take any point on that cutting line and measure its distance to the two gauges. The two distances are always equal. So the line is the border. Step off it to one side and you are nearer to A, step off to the other side and you are nearer to B.`],
["g",FIG.thwhy,`Gauges A and B are 30 km apart. The point shown on the cutting line is 17 km from each of them.`],
["v",`Now measure the area of each polygon. In [[thiessen]] this is already done. On paper you count squares, and on a computer it is one click. Write each area as a fraction of the whole catchment. Multiply each gauge's rain by its fraction, and add.`],
["g",FIG.thiessen,`Thiessen polygons. The finished polygons for one storm. The four fractions add up to 1.`],
["b",`P̄ = Σ(Ai/A) Pi`],
["b",`P̄ = 0.30 × 85 mm + 0.25 × 92 mm + 0.20 × 77 mm + 0.25 × 105 mm = 90.15 mm`],
["d",`The plain average of 85, 92, 77 and 105 mm is 89.75 mm. That's almost the same. Was all that drawing worth it?`],
["v",`Here the gauges happen to be well spread, so it made little difference. Suppose three gauges stand close together in the town and share a quarter of the land, and one gauge in the hills stands for the rest. The town gauges read 40 mm each and the hill gauge reads 120 mm. The plain average is 60 mm. By area it is 0.25 × 40 mm + 0.75 × 120 mm = 100 mm. If you design for 60 mm, your wall is too low.`],
["d",`Can I use a gauge that stands just outside the catchment?`],
["v",`Yes. If some land inside the catchment is nearer to that gauge than to any other, it gets a polygon too. Count only the part of its polygon that lies inside. And if a gauge is added or closed, draw the polygons again, because the land gets shared differently.`],
["d",`Then what is the weakness of this method?`],
["v",`It looks only at distance. A village at the foot of a hill is given the same rain as the gauge on top, if that is the nearest one. In hills, draw isohyets for the storm instead. Find the area between each pair of lines and multiply it by the rain midway between them.`],
["b",`P̄ = Σ(area × rain midway)/Σ area
= (300 km² × 70 mm + 420 km² × 90 mm + 320 km² × 110 mm + 160 km² × 130 mm)/(1200 km²) = 95.7 mm`],
["g",FIG.iso111,`Isohyets of one storm. The numbers on the lines are mm of rain, the red ones the areas between them in km².`],
["v",`In [[iso111]] the isohyets are 60, 80, 100, 120 and 140 mm, and the areas between them 300, 420, 320 and 160 km². Between 60 and 80 the rain midway is 70. It takes more judgement, because someone has to draw the lines well, but in hills it is the best of the three.`],
["d",`So now I know how much rain fell on the whole catchment. But the river won't get all of it. Some will soak into the ground.`],
["v",`Yes. How much is lost on the way is the next thing to work out.`],
["h",`How do I describe a catchment?`],
["t",`<table><caption>Numbers for a catchment with area A, length L and edge P</caption><thead><tr><th>Name</th><th>Formula</th><th>A large value means</th></tr></thead><tbody><tr><td>Form factor</td><td>A/L²</td><td>round, fast floods</td></tr><tr><td>Shape factor</td><td>L²/A</td><td>long and narrow</td></tr><tr><td>Compactness</td><td>P/(2√(πA))</td><td>ragged edge; 1 is a circle</td></tr><tr><td>Circularity</td><td>4πA/P²</td><td>close to a circle</td></tr><tr><td>Drainage density</td><td>length of all streams/A</td><td>water leaves quickly</td></tr><tr><td>Stream density</td><td>number of streams/A</td><td>many small streams</td></tr></tbody></table>`]
]);
NAGAR.sheet(11,1,[[`Gauges`,`N = (C_v/ε)²`],[`Thiessen`,`P̄ = Σ(A_i/A) P_i`],[`Isohyets`,`P̄ = Σ(area × rain midway)/Σ area`],[`Normal ratio`,`P_x = (N_x/n)Σ(P_i/N_i)`],[`Spread of the gauges`,`σ = √[Σ(reading − average)²/(n − 1)]`],[`Gauges for a zone`,`all gauges × (its area)/(whole area)`],[`IDF`,`i = K T^x/(t + a)^n`,`i in mm/h, T in years, t and a in hours or minutes, as the constants were made`],[`Form factor and shape factor`,`A/L²<br>L²/A`],[`Compactness and circularity`,`P/(2√(πA))<br>4πA/P²`],[`Drainage density and stream density`,`(length of all streams)/A<br>(number of streams)/A`]],[`Average rain`,0,1,2,3,`How many gauges`,4,5,[2],`Strength of the rain`,6,[1],`Shape of the catchment`,7,8,9,[3]]);
NAGAR.scene(11,1,{
talk:[
["n",`They climb to the roof of the school. An old rain gauge stands there, its funnel cracked and full of leaves. The register beside it has been blank for years.`],
["d",`Bhagavān, the register stops eleven years ago. The flood wall was built six years ago. So what rainfall did they design it for?`],
["v",`They had no figure, so they guessed. The wall was built to hold back the river, but nobody knew how much water the river could bring. One monsoon it brought more than they had guessed, and the water went round the end of the wall and into the town.`],
["p",`g-floodwall`,`A flood wall: a raised wall along the river bank that keeps flood water out of the town.`],
["d",`But the river's water doesn't come from the rain on this roof. It comes from all those hills. Even if this register were complete, would one gauge have been enough?`],
["v",`No. And that is the question to begin with. All the land whose rain drains into this river is called its catchment. You have to know how much rain falls on the whole of it, and one gauge only knows about the spot where it stands.`],
["d",`Then how many gauges do we need, and where should they go? Is there a rule, or does the engineer decide?`],
["v",`There are both. Indian Standards give the least number, a short calculation tells you whether you need more, and then you decide where to put them. Come, we'll work it out for this catchment.`]
],
feeling:`<p>One gauge only knows about the spot where it stands. IS 4987 gives the least number of gauges for the land you have, and N = (Cv/ε)² tells you whether the rain is uneven enough to need more. Share them between the rainfall zones by area. Check old records with a double mass curve, and find the average over the catchment by giving each gauge the land nearest to it.</p>`,
voice:{who:`The rain gauge speaks`,text:`<p>For thirty years I caught the rain<br>that fell upon this roof of mine.<br>Each morning someone read me plain<br>and wrote the depth down, line by line.</p><p>Then one by one the mornings passed<br>and no one climbed the stair to look.<br>The flood came through the lanes at last.<br>They searched for numbers in my book.</p><p>The book was blank. So mend me, please,<br>and set me down on level ground,<br>well clear of walls, well clear of trees,<br>with other gauges all around.</p>`},
sim:{name:`thiessen`,title:`Drag the gauges and watch the land change hands`,cap:`Drag a gauge, or select it and use the arrow keys. Each gauge keeps its reading, so the average changes only because the areas change. Try putting three gauges close together.`},
mistakes:[`People take the plain average, 90 mm. Two of the neighbours always get more rain than X.`,`In (b) people add the four and divide by 4. Then a gauge with much land counts as little as one with little land.`]
});
NAGAR.lesson(11,2,[
["h",`Where does the missing rain go?`],
["d",`If 50 mm of rain falls on a field, how much of it reaches the river?`],
["v",`It depends on the field. Some drops are caught on leaves and dry up there. This is interception. Some water fills small hollows in the ground and stays. This is depression storage. The largest share usually soaks into the soil, which is infiltration. A little evaporates. What is left over runs off, and only that part makes the flood.`],
["d",`Then which of these should an engineer measure first?`],
["v",`Infiltration. During a storm it is usually the biggest loss on open ground, and it is the one we destroy when we pave.`],
["h",`How fast can soil take in water?`],
["d",`Does soil soak up water at a steady rate, like a pipe draining a tank?`],
["v",`No. Dry soil takes in water fast at first, because its pores are empty. As they fill, the rate drops. After some hours it settles at a steady, slower rate, which is just the speed at which water can drain downward. Robert Horton described this with one equation.`],
["b",`f = fc + (f₀ − fc) e^(−kt)`],
["v",`f₀ is the rate at the start, when the soil is dry. fc is the steady rate at the end. k tells you how quickly it drops from one to the other.`],
["g",FIG.horton,`Infiltration capacity curve (Horton). The bazaar's soil before it was paved. It took in water at 10 mm per hour when dry, and at only 1.2 mm per hour once it was wet.`],
["v",`This is Horton's infiltration curve, [[horton]]. The time t runs sideways, the infiltration rate f upwards. It starts at f₀ and settles at f_c.`],
["d",`The equation gives the rate at one moment. How do I get the total water that went in?`],
["v",`The total is the area under the curve. Once the soil has reached its steady rate, that area is a rectangle for the steady part, plus the extra that went in at the beginning.`],
["b",`F = fc t + (f₀ − fc)/k`],
["v",`This is how we find k from a field test. Here 33 mm soaked in over 10 hours. The steady part is 1.2 mm/h × 10 h = 12 mm, so the extra is 33 − 12 = 21 mm.`],
["b",`extra = (f₀ − f_c)/k, so k = (f₀ − f_c)/extra
k = (10 mm/h − 1.2 mm/h)/(21 mm) = 0.419 per hour`],
["v",`This short form is only right after a long time. For a short one you have to integrate properly:`],
["b",`F = f_c t + (f₀ − f_c)(1 − e^(−kt))/k`],
["b",`GATE 2018: f = 30 + 10 e^(−2t) in mm/h, from 10 to 30 minutes, so t = 1/6 to 1/2 hour
steady part: 30 mm/h × ⅓ h = 10 mm
extra: (10 mm/h)/(2 per hour) × (e^(−1/3) − e^(−1)) = 5 mm × 0.349 = 1.7 mm
together 11.7 mm`],
["d",`And if it rains more gently than the soil could drink?`],
["v",`Then only what falls goes in, and nothing runs off. The real rate is always the smaller of the two, the rain or f. GATE 2006 is a good test: f = 6.8 + 8.7 e^(−t), three hours with 10, 20 and 10 mm.`],
["b",`at the start f is 6.8 + 8.7 = 15.5 mm/h, more than 10 mm/h. It falls to 10 mm/h after one hour. So in the first hour all 10 mm go in`],
["b",`then, from hour 1 to hour 3: f_c t + (f₀ − f_c)(e⁻¹ − e⁻³) = 6.8 mm/h × 2 h + 8.7 mm × (e⁻¹ − e⁻³) = 16.4 mm
runoff = 40 mm − 10 mm − 16.4 mm = 13.6 mm`],
["t",`<table><caption>What lets water in, and what keeps it out</caption><thead><tr><th>More goes in</th><th>Less goes in</th></tr></thead><tbody><tr><td>sand, loose soil</td><td>clay, trodden or rolled soil</td></tr><tr><td>grass and forest: leaves break the drops</td><td>bare ground: drops seal the pores</td></tr><tr><td>warm water, it's thinner</td><td>cold water, frost</td></tr><tr><td>dry soil</td><td>soil that's already wet</td></tr></tbody></table>`],
["v",`Try both parts of [[infil]], the open soil and the paved one, with the same rain. Watch how much runs off.`],
["s",`infil`,`Ten hours of rain on the bazaar. Choose how hard it rains, then pave the ground.`],
["d",`How would I do that test on a real field?`],
["v",`With a double-ring infiltrometer. You push two steel rings into the ground, one inside the other, fill both with water and time how fast the inner level falls. [[PYvfTxQhbOQ]] shows it step by step. The outer ring is there so that the water from the inner ring goes straight down and doesn't spread sideways. Otherwise you would think the soil takes in water faster than it really does.`],
["v",`You can also spray artificial rain on a small plot and measure what runs off. This rain simulator gives lower rates than the rings, because real drops beat on the soil and there's no standing water pressing it in.`],
["y",`PYvfTxQhbOQ`,`A double-ring test in a meadow, step by step (5 minutes).`],
["h",`Is there something simpler for a whole storm?`],
["d",`A catchment has many soils. I can't use Horton's curve for each one. What do engineers do in practice?`],
["v",`They use one average loss rate for the whole storm, called the φ-index. When rain falls faster than φ, the part above φ runs off. When it falls slower than φ, all of it is lost.`],
["g",FIG.phi,`Hyetograph with the φ-index. A storm measured every 20 minutes. The loss rate φ is 3 mm per hour. Only the blue part runs off.`],
["v",`The bars of rain in [[phi]] are called a hyetograph. The time runs sideways and the intensity i upwards. The level line is the φ-index.`],
["v",`Five of the 20-minute blocks had 6, 6, 18, 13 and 12 mm/h, and two had only 2 mm/h. The loss is 3 mm/h. Take each block, subtract 3 mm/h, and add what is left. Each block is a third of an hour, so multiply by 1/3 at the end.`],
["b",`excess = Σ(rain − φ) × time = (3 + 3 + 15 + 10 + 9) mm/h × 1/3 h = 13.3 mm`],
["d",`Two blocks had only 2 mm/h. Shouldn't I subtract 1 for each of them?`],
["v",`No. The soil can't take in more rain than has fallen. Those blocks give zero, never a negative number.`],
["d",`And how do we find φ in the first place?`],
["v",`You work backwards from a storm that was measured. You know the rain, and the river gauge tells you how much ran off. Suppose these are the half hours of a storm, in cm: 0.25, 0.25, 0.6, 0.5, 1.0, 0.9, 2.2, 0.8, 0.8 and 0.4. And 3.5 cm ran off. Leave out the three weakest. The other seven had 6.8 cm in all. So those seven blocks lost 6.8 − 3.5 = 3.3 cm between them.`],
["b",`φ = loss/number of half hours = (3.3 cm)/7 = 0.471 cm in each half hour = 0.943 cm/h`],
["v",`Then check your guess. The blocks you left out must really have less than 0.471 cm of rain. They had 0.25 and 0.4 cm, so the guess was right. If one of them had more, you would include it and calculate again.`],
["v",`Do it in this order: guess that all blocks give runoff. Calculate φ. Throw out the blocks with less rain than φ. Calculate again, until nothing changes.`],
["b",`from class, three blocks of 8 hours with 1.6, 5.4 and 4.1 cm, runoff 4.7 cm
first try with all three: φ = (11.1 cm − 4.7 cm)/(24 h) = 0.267 cm/h
but the first block had only (1.6 cm)/(8 h) = 0.2 cm/h, so it gave no runoff`],
["b",`again, without it: φ = (9.5 cm − 4.7 cm)/(16 h) = 0.30 cm/h`],
["v",`The W-index is stricter. It takes away the water that was caught on leaves and in hollows at the beginning:`],
["b",`W = (P − R − initial loss)/t`],
["v",`And if a catchment has parts with different soils, calculate the runoff of each part, and add them up by their share of the area. Never average the φ first.`],
["h",`How much water does the sun take?`],
["d",`The town also wants to store water in a pond. How do I find out how much will evaporate from it?`],
["v",`You measure how fast the water level drops in a standard steel pan. But a small pan heats up more than a large lake, so it loses water faster. You multiply by a pan coefficient to allow for this. For the common Class A pan it is about 0.7. If the pan loses 8 mm in a day:`],
["b",`lake loss = 0.7 × 8 mm = 5.6 mm per day`],
["t",`<table><caption>Pan coefficients</caption><thead><tr><th>Pan</th><th>Coefficient</th></tr></thead><tbody><tr><td>US Class A, 1.22 m wide, on wooden beams</td><td>0.70</td></tr><tr><td>Indian Standard pan, with a wire net</td><td>0.80</td></tr><tr><td>Colorado, sunk into the ground</td><td>0.78</td></tr><tr><td>Floating pan</td><td>0.80</td></tr></tbody></table>`],
["v",`If it rains, count that too. The pan got the rain and what you poured in.`],
["b",`area of a pan of 1.22 m: (π/4) × (1.22 m)² = 1.169 m²
1 litre on 1 m² is 1 mm deep: (10.8 litres)/(1.169 m²) = 9.24 mm were added
evaporated = added + rain = 9.24 mm + 3.6 mm = 12.84 mm`],
["h",`Can I find it without a pan?`],
["v",`Keep an account of the lake, like of money. What comes in, less what goes out, is the change in level.`],
["b",`rain + inflow − outflow − seepage − evaporation = rise of the level`],
["b",`flow as a depth = flow × seconds/area
from class: a lake of 5000 ha = 5 × 10⁷ m², 30 days, rain 145 mm, rise of the level 58 mm
30 days = 30 × 86 400 s = 2 592 000 s
inflow: (6 m³/s × 2 592 000 s)/(5 × 10⁷ m²) = 0.311 m = 311 mm
outflow: (6.5 m³/s × 2 592 000 s)/(5 × 10⁷ m²) = 0.337 m = 337 mm`],
["b",`evaporation = rain + inflow − outflow − rise
= 145 mm + 311 mm − 337 mm − 58 mm = 61 mm`],
["v",`Or ask the sun. To turn 1 kg of water into vapour takes about 2441 kJ. If all the heat goes into that:`],
["b",`E = R/(ρ L), R the heat in W/m², ρ the density of water, L the heat for 1 kg of vapour in J
R = 200 W/m² = 200 J/s on each m²: E = (200 W/m²)/(997 kg/m³ × 2 441 000 J/kg) = 8.2 × 10⁻⁸ m/s
in a day: 8.2 × 10⁻⁸ m/s × 86 400 s = 0.0071 m = 7.1 mm`],
["v",`H. L. Penman joined this with the wind. His method is the best one when you have the data.`],
["d",`What makes evaporation faster?`],
["v",`Dry air, wind and heat. Dry air has room for more vapour. Wind carries away the damp air lying on the water. John Dalton put these into one law: evaporation grows with the difference between the vapour pressure at the water surface and in the air, and with wind speed.`],
["b",`E = C (e_w − e_a)
Meyer, in mm for a month: C (e_w − e_a)(1 + 0.062 V), C = 11 for deep lakes, 15 for small ponds`],
["b",`Rohwer, in mm for a day: 0.771 (1.465 − 0.00073 p)(0.44 + 0.0733 V)(e_w − e_a)`],
["v",`The numbers in both were found with pans of water that people measured for years. The pressures are in mm of mercury, V is the wind in km/h.`],
["t",`<table><caption>More or less evaporation</caption><thead><tr><th>Cause</th><th>Effect</th></tr></thead><tbody><tr><td>More sun, more wind, warmer water</td><td>more</td></tr><tr><td>Lower air pressure, as in the hills</td><td>a little more</td></tr><tr><td>Salt in the water</td><td>2 to 3 % less in the sea</td></tr><tr><td>Large lake</td><td>fewer mm than a small pond, because its air is already moist</td></tr><tr><td>Deep lake</td><td>stores heat, so less in summer and more in winter</td></tr></tbody></table>`],
["v",`To save water, make the surface small and the lake deep. Cover small ponds. Or spread a very thin film of cetyl alcohol on it, which lets air through but hardly any vapour.`],
["h",`And how much do the plants drink?`],
["v",`Plants breathe out water through tiny openings in their leaves, in daylight. That's transpiration. Together with what the soil loses, it's called evapotranspiration, ET. Add the little that the plant keeps in its body, and you have the consumptive use.`],
["v",`The potential ET is what they'd use if water were never short. The actual one is less when the soil dries, and zero when they wilt. You measure it with a lysimeter, a tank full of soil and plants that stands on a scale.`],
["b",`H. F. Blaney and W. D. Criddle: ET = 2.54 k p T/100, in cm for a month, p = share of the year's daylight in %, T in °F`],
["b",`k = 0.7, p = 7.2 %, 18 °C = 64.4 °F: ET = (2.54 × 0.7 × 7.2 × 64.4)/100 = 8.24 cm in the month
in a day: (82.4 mm)/(30 days) = 2.75 mm`],
["b",`aridity index = (potential − actual)/potential × 100`],
["d",`So if the town wants fewer floods, should we break up the paving?`],
["v",`Not all of it. People need the bazaar. But bring back one pond, leave soil around the trees, and use paving that lets water through where carts don't go. Each of these gives the rain somewhere to go other than the lanes.`]
]);
NAGAR.sheet(11,2,[[`Horton`,`f = f_c + (f_0 − f_c)e^(−k t)`,`f in mm/h, k per hour, t in h`],[`Cumulative`,`F = f_c t + (f_0 − f_c)(1 − e^(−k t))/k`,`F in mm, f in mm/h, k per hour, t in h`],[`Horton, long rain`,`F = f_c t + (f₀ − f_c)/k`,`F in mm, f in mm/h, k per hour, t in h`],[`W index`,`W = (P − R − initial loss)/t`,`P, R and the loss in mm, t in h, W in mm/h`],[`Runoff from the φ index`,`R = Σ(i − φ) Δt`,`i and φ in mm/h, Δt in h, R in mm`],[`Flow as a depth`,`(flow × seconds)/area`,`flow in m³/s, area in m²: depth in m`],[`Dalton`,`E = C (e_w − e_a)(1 + 0.062 V)`,`E in mm a day, e_w and e_a in mm of mercury, V in km/h`],[`Lake from a pan`,`lake = 0.7 × Class A pan`],[`Balance of a lake`,`evaporation = rain + inflow − outflow − rise of the level`],[`Water for plants (Blaney and Criddle)`,`ET = 2.54 k p T/100, in cm a month`,`p in %, T in °F, ET in cm a month`],[`Aridity index`,`(potential − actual)/potential × 100`]],[`Soaking in`,0,1,2,3,4,5,`Evaporation`,6,7,8,9,10,[1]]);
NAGAR.scene(11,2,{
talk:[
["n",`They walk down to the bazaar. Every metre of ground is paved. The gutters are still stained from the last flood.`],
["d",`Bhagavān, the shopkeepers say the last storm was no heavier than the ones their grandparents remember. But the flood was much worse. How can the same rain make a bigger flood?`],
["v",`Because a flood is made only by the rain that the ground does not take in. There used to be two ponds and a garden here. They held the first part of every storm. Now it's all paving, so nearly all the rain runs off, and it runs off quickly.`],
["d",`So if I want to predict a flood, knowing the rainfall isn't enough. I also have to know how much the ground will take.`],
["v",`Yes. Everything that is taken out of the rain before it can run off is called an abstraction, or simply a loss. We'll see what these losses are, and then how to put a number on them.`]
],
feeling:`<p>Only the rain that the ground does not take in becomes a flood. Leaves, hollows and soil take the first share. Soil takes in water quickly when dry and slowly when wet, which Horton's equation describes. For a whole storm, engineers use one average loss rate, the φ-index, and count only the rain above it.</p>`,
voice:{who:`The buried pond speaks`,text:`<p>I held the first of every rain<br>and passed it slowly underground,<br>and all the wells along the lane<br>were full the whole dry season round.</p><p>They tipped in earth, they laid down stone,<br>they sold the ground that once was me.<br>Now every storm must run alone<br>through every door, for it runs free.</p>`},
stops:`A pond does two jobs in a storm. It stores part of the water, and it lets the rest go slowly. So less water reaches the lanes, and the highest level comes later and is lower.`,
why:[`A small steel pan warms up more than a lake, so it loses more water. Multiplying by 0.7 corrects for this.`,`The rate starts high in dry soil and falls quickly at first, then slowly, until it reaches the steady rate fc.`,`Without the outer ring, water from the inner ring would spread sideways and the soil would seem to take in water faster than it does.`,`The W-index leaves out the water lost at the very beginning of the storm, so it can't be larger than φ.`,`A very thin film of cetyl alcohol on the water makes it harder for water to escape as vapour.`,`Paving stops water from soaking in and fills the hollows, so more water runs off, and it arrives faster.`],
mistakes:[`People forget the steady part. Then k comes out as 0.27.`,`In (b) people divide by all ten blocks. Three of them gave nothing to the river.`]
});
NAGAR.lesson(11,3,[
["h",`What does a flood look like on a graph?`],
["v",`A graph of the river's flow against time is called a hydrograph. The flow is in cubic metres per second. It rises while more and more of the catchment is sending water, reaches a peak, and then falls slowly as the last water drains in.`],
["g",FIG.hydroparts,`Hydrograph with its parts. One storm as the river sees it.`],
["v",`This is a hydrograph, [[hydroparts]]. The time t runs sideways and the flow Q upwards. It has a rising limb, a peak, a falling limb called recession, and the base flow below.`],
["d",`The river was already flowing before the rain. Where did that water come from?`],
["v",`From groundwater seeping into the river bed. It is called base flow, and it is there even in dry months. To study the storm you first take the base flow away. What is left is the direct runoff.`],
["t",`<table><caption>Three kinds of streams</caption><thead><tr><th>Stream</th><th>Base flow</th></tr></thead><tbody><tr><td>Perennial</td><td>all year</td></tr><tr><td>Intermittent</td><td>only in the wet season, when the ground water is high</td></tr><tr><td>Ephemeral</td><td>never, it runs only after rain</td></tr></tbody></table>`],
["v",`The direct runoff has three parts: water that ran over the ground, water that ran just below the surface and came out quickly, and rain that fell right on the river.`],
["h",`Why does the same rain make a sharp flood here and a flat one there?`],
["g",FIG.shape113,`Hydrographs of a round and a long catchment. The same rain on two catchments of the same size.`],
["t",`<table><caption>What makes the peak high and early</caption><thead><tr><th>High and early</th><th>Low and late</th></tr></thead><tbody><tr><td>short, heavy storm</td><td>long, gentle rain</td></tr><tr><td>round catchment, like a fan: all water arrives together</td><td>long one, like a fern leaf</td></tr><tr><td>steep slopes</td><td>flat land</td></tr><tr><td>many streams</td><td>few streams</td></tr><tr><td>paved town</td><td>forest, ponds</td></tr></tbody></table>`],
["v",`Compare the round and the long catchment in [[shape113]]. The rising side depends on the storm and on the land. The falling side depends only on the land, because then it has stopped raining.`],
["d",`How do I know where to draw that line on a real graph?`],
["v",`You can't know it exactly, so there are accepted ways of doing it. The simplest is a straight line from where the flow starts to rise to a point on the falling side. A common choice for that point is N days after the peak, where N = 0.83 A^0.2 and A is the area in km².`],
["h",`What is a unit hydrograph?`],
["d",`A storm of 2 cm and a storm of 5 cm will give different graphs. How can one graph be the pattern for both?`],
["v",`By choosing a standard storm. The unit hydrograph is the direct runoff from exactly 1 cm of excess rain, falling evenly over the catchment in a fixed time, say one hour. Excess rain means the part that runs off, after the losses we saw in the last chapter.`],
["b",`1-hour unit hydrograph: 0, 10, 30, 20, 10, 0 m³/s at each hour`],
["v",`Now we make two assumptions. First, twice the rain gives twice the flow at every hour. Second, if two bursts of rain follow each other, their flows simply add up.`],
["d",`Is that really true? A river in flood runs deeper and faster.`],
["v",`It is only roughly true. Deep water does move faster, so a very large flood can rise higher and sooner than the method says. It also fails if the rain covers only half of a huge catchment. That is why we use it only up to a few thousand km² and divide larger catchments into parts. Within those limits it works well.`],
["h",`How do I predict a real flood with it?`],
["v",`Suppose the storm gives 2 cm of excess in the first hour and 3 cm in the second. Multiply the unit hydrograph by 2. Then multiply it by 3 and start it one hour later. Then add the two.`],
["b",`from hour 1 (× 2): 0, 20, 60, 40, 20, 0, 0`],
["b",`from hour 2 (× 3, one hour later): 0, 0, 30, 90, 60, 30, 0`],
["b",`together: 0, 20, 90, 130, 80, 30, 0 m³/s`],
["g",FIG.conv,`Direct runoff hydrograph by superposition. The flood in the lane is the sum of the two dashed lines. It peaks at 130 m³/s, three hours after the rain began.`],
["v",`Each line in [[conv]] is a direct runoff hydrograph, the flow without the base flow. Adding them with a delay is called superposition.`],
["d",`The second hour had more rain than the first. If the two hours had come the other way round, would the peak be the same?`],
["v",`Work it out. Three times the pattern gives 0, 30, 90, 60, 30, 0, 0. Twice the pattern, an hour later, gives 0, 0, 20, 60, 40, 20, 0. Add them and the highest value is 120. So the order matters, and here the storm that gets heavier towards the end gives the higher peak.`],
["h",`Where do I get a unit hydrograph from?`],
["v",`From one measured flood. Take away the base flow. The area under the rest is the volume of the runoff. Divide it by the area of the catchment, and you know how many centimetres ran off. Divide the whole graph by this number.`],
["b",`from class: 6, 18, 30, 24, 12, 8, 6 m³/s every 6 hours, base flow 6, area 50 km², a storm of 4 hours`],
["b",`without base flow: 0, 12, 24, 18, 6, 2, 0 m³/s, sum 62 m³/s
time step = 6 h = 21 600 s
runoff = Σ flow × time step/area = (62 m³/s × 21 600 s)/(50 × 10⁶ m²) = 0.0268 m = 2.68 cm`],
["b",`4-hour unit hydrograph = each flow/2.68: 0, 4.5, 9.0, 6.7, 2.2, 0.7, 0 m³/s`],
["v",`If it's a triangle, one line is enough. ½ × base × peak = area × 1 cm:`],
["b",`72 hours = 259 200 s, 500 km² = 500 × 10⁶ m², 1 cm = 0.01 m
peak = (2 × 500 × 10⁶ m² × 0.01 m)/(259 200 s) = 38.6 m³/s`],
["b",`6 cm of rain in 4 hours, φ = 0.3 cm/h: lost 0.3 cm/h × 4 h = 1.2 cm, left 6 − 1.2 = 4.8 cm
with a base flow of 10 m³/s: flood = 4.8 × 38.6 m³/s + 10 m³/s = 195 m³/s`],
["h",`What if my unit hydrograph is for a different duration?`],
["d",`Suppose I only have the pattern for a 2-hour storm, but my storm lasted 4 hours. What then?`],
["v",`A 4-hour storm is two 2-hour storms, one after the other. Add the pattern to itself, shifted by 2 hours. That has 2 cm of rain in it, so divide by 2 to get back to 1 cm. Say the 2-hour pattern gives 5 m³/s after 1 hour and 25 m³/s after 3 hours:`],
["g",FIG.lag113,`A 4-hour unit hydrograph from a 2-hour one. The dashed curves are the same, one of them 2 hours later. The red one is their average.`],
["v",`Read it in [[lag113]] at 3 hours. The first curve has 25 m³/s, the later one, which has run for only 1 hour, has 5 m³/s.`],
["b",`U₄(t) = [U₂(t) + U₂(t − 2)]/2 = (25 m³/s + 5 m³/s)/2 = 15 m³/s at 3 hours`],
["d",`That works for 4 or 6 hours. What about a 3-hour storm?`],
["v",`Then you imagine rain that never stops. Keep adding the 2-hour pattern to itself, shifted each time, and the flow climbs until it stays constant. This is the S-curve. Shift the S-curve by 3 hours, subtract it from the original, and multiply the result by 2/3. Now you can have any duration you like.`],
["v",`The height at which the S-curve levels off is easy to check. All the rain that falls is now running out: 1 cm every D hours over an area A in km².`],
["b",`Q_e = 2.778 A/D in m³/s, A in km², D in hours
the number comes from the units: 1 cm on 1 km² = 10 000 m³, and 10 000/3600 = 2.778`],
["g",FIG.scurve113,`S-curve hydrograph. From a 2-hour unit hydrograph, and the same curve 3 hours later. The gap between them gives the 3-hour one.`],
["v",`This is the S-curve, [[scurve113]]. The time runs sideways and the flow Q upwards. It climbs to a constant flow, because the rain never ends.`],
["b",`from class, 2-hour: 0, 3, 8, 6, 3, 2, 0
S-curve: 0, 3, 8, 9, 11, 11, 11
level: 22 × 1/2 = 11 m³/s`],
["b",`minus itself 3 hours later: 0, 3, 8, 9, 8, 3, 2
divided by 3/2: 0, 2, 5.3, 6, 5.3, 2, 1.3 m³/s`],
["v",`The longer the rain, the lower the peak, the later it comes, and the longer the base. A 6-hour one from a 2-hour one is 6 − 2 = 4 hours longer. The other way round, if you make the rain shorter and shorter, you get the instantaneous unit hydrograph. It's the slope of the S-curve of a rain of 1 cm/h, and it belongs to flash floods.`],
["d",`And if nobody has ever measured this river?`],
["v",`Then you make one up from a similar river, a synthetic unit hydrograph. F. F. Snyder connected the delay between rain and peak with the size of the catchment:`],
["b",`t_p = C_t (L L_c)^0.3
Q_p = 2.78 C_p A/t_p`],
["v",`L is the length of the river, L_c the length from the middle of the catchment, in km. C_t and C_p you take over from a neighbour that was measured.`],
["v",`Use unit hydrographs between about 2 and 5000 km², for rain and not for snow, and not if a big lake lies in the catchment.`],
["h",`Do I need all this for one small drain?`],
["d",`The lane's own drain serves only 2 km². Is there a quicker way?`],
["v",`Yes, the rational method. For a small area, the worst storm is one that lasts just long enough for water from the farthest corner to arrive. This travel time is called the time of concentration. Take the rain intensity for that duration, and:`],
["b",`Q = C I A/3.6, because 1 mm per hour on 1 km² = 1000 m³ in 3600 s = 1/3.6 m³/s
with C = 0.6, I = 50 mm/h and A = 2 km²: Q = (0.6 × 50 × 2)/3.6 = 16.7 m³/s`],
["v",`C is the share of the rain that runs off. Here it is 0.6. I is in mm per hour and A in km².`],
["d",`Why not use a shorter storm? Short storms are more intense.`],
["v",`Because it would stop before the far corner had sent its water. Only part of the area would be adding to the flow. A longer storm is gentler. So the time of concentration gives the worst case.`],
["v",`Try it in [[tconc]] with rain of 20, 40 and 80 minutes, and watch where the largest flow comes.`],
["s",`tconc`,`The lane's drain with its 2 km², coloured where water is on its way to the drain.`],
["d",`And now I can say how large the drain must be. With Manning, from [[10.8#How fast does water run in a canal?|chapter 10.8]]. The lane falls 1 m in 1000, and the drain is lined, so n is 0.015.`],
["v",`Do it. Take the best rectangle, twice as wide as deep. Then A = 2y² and R = y/2.`],
["b",`Q = (1/n) A R^(2/3) √S
in metres and seconds: 16.7 = (1/0.015) × 2y² × (y/2)^(2/3) × √0.001 = 2.66 y^(8/3)
y = (16.7/2.66)^(3/8) = 1.99 m, so 2 m deep and 4 m wide`],
["b",`with A in hectares: Q = C I A/360
mixed surfaces: C = (C₁A₁ + C₂A₂ + ...)/A`],
["b",`30 % with 0.4 and 70 % with 0.6: C = 0.3 × 0.4 + 0.7 × 0.6 = 0.54`],
["v",`For the time of concentration, Z. P. Kirpich gave a formula. He fitted its numbers to small catchments that he had measured, with the longest way L in metres and its slope S:`],
["b",`t_c = 0.0195 L^0.77/S^0.385 minutes , with L in metres
2000 m at 1 in 100: t_c = (0.0195 × 2000^0.77)/0.01^0.385 = 40 minutes`],
["v",`Lines from which the water needs the same time to the outlet are called isochrones. The rational method is good up to about 50 km². For larger ones there are formulas from experience:`],
["t",`<table><caption>Largest flood from the area A in km²</caption><thead><tr><th>Formula</th><th>Where</th></tr></thead><tbody><tr><td>Dickens: Q = C A^0.75, C = 6 to 30</td><td>north and central India</td></tr><tr><td>Ryves: Q = C A^0.67, C = 7 to 10</td><td>south India</td></tr><tr><td>Inglis: Q = 124 A/√(A + 10.4)</td><td>Western Ghats</td></tr></tbody></table>`],
["d",`Then paving is doubly bad. More of the rain runs off, so C goes up. And the water travels faster, so the time of concentration becomes shorter and the intensity goes up too.`],
["v",`Yes. That is what happened to this lane.`]
]);
NAGAR.sheet(11,3,[[`Rational formula`,`Q = C I A/3.6, A in km²`,`Q in m³/s, I in mm/h, A in km²`],[`Rational formula, hectares`,`Q = C I A/360`,`Q in m³/s, I in mm/h, A in hectares`],[`Mixed surfaces`,`C = (C₁A₁ + C₂A₂ + ...)/A`],[`Dickens`,`Q = C A^0.75, C = 6 to 30`,`Q in m³/s, A in km²`],[`Ryves`,`Q = C A^0.67, C = 7 to 10`,`Q in m³/s, A in km²`],[`Inglis`,`Q = 124 A/√(A + 10.4)`,`Q in m³/s, A in km²`],[`Convolution`,`Q_n = Σ P_m U_{n−m+1}`],[`Unit hydrograph for twice the time`,`U_2D(t) = [U_D(t) + U_D(t − D)]/2`],[`Top of the S-curve`,`Q_e = 2.778 A/D`,`Q_e in m³/s, A in km², D in h (for 1 cm of runoff)`],[`End of the direct runoff`,`N = 0.83 A^0.2 days after the peak`,`N in days, A in km²`],[`Snyder, time to the peak`,`t_p = C_t (L L_c)^0.3`,`t_p in h, L and L_c in km`],[`Snyder, peak`,`Q_p = 2.78 C_p A/t_p`,`Q_p in m³/s, A in km², t_p in h (for 1 cm of runoff)`]],[`Peak from rain`,0,1,2,`Peak from the area alone`,3,4,5,[2],`Unit hydrograph`,6,7,8,9,`Without measurements (Snyder)`,10,11,`What makes the peak high`,[1]]);
NAGAR.scene(11,3,{
talk:[
["n",`In the lower lane there is a brown line on the whitewashed walls, as high as a child.`],
["d",`Bhagavān, the mark was made within an hour of the storm, but people say the water took all night to go down. Why doesn't the flood simply start and stop with the rain?`],
["v",`Because the rain has to travel. What falls near the lane arrives in minutes. What falls on the far hills takes hours. At any moment the river is carrying water that fell in different places at different times.`],
["d",`Then each catchment must have its own pattern. If I learned that pattern once, could I use it to predict the flood from any storm?`],
["v",`That is exactly the idea L. K. Sherman published in 1932, and engineers still use it. It is called the unit hydrograph. We'll build it up slowly.`]
],
feeling:`<p>Rain from different parts of the land reaches the river at different times, and that gives each catchment its own pattern of rise and fall. The unit hydrograph is that pattern for 1 cm of excess rain. Multiply it by the depth of each burst of rain, shift it in time, add everything up, and you have the flood. For a small drain, Q = CIA/3.6 is enough.</p>`,
voice:{who:`The wall in the lane speaks`,text:`<p>A sudden storm will climb me fast<br>and leave its mark up near the sill.<br>A gentle rain is slow to pass<br>and stains me low, and lingers still.</p><p>So read the lines that I have kept,<br>how high each came, how long it stayed.<br>You'll know, before the lane has slept,<br>what flood tomorrow's rain has made.</p>`},
stops:`The marks on the wall show how this catchment answers rain. The unit hydrograph assumes that this answer is the same for small and large storms. That is a good approximation, but very large floods can rise a little faster and higher than it predicts.`,
why:[`It is drawn for 1 cm of rain that actually runs off. The rain that soaks in is taken away first.`,`Qe = 2.778 × 360/6 = 166.7 m³/s.`,`The 3.6 in the formula converts mm per hour and km² into m³ per second.`,`A 12-hour storm is two 6-hour storms one after the other, so you add two copies and divide by 2.`,`Linearity means that three times the rain gives three times the flow at every hour.`,`Over a very large area it almost never rains evenly, so the basic assumption fails. The area is divided into parts of a few thousand km².`],
mistakes:[`People add both without the hour between them. Then the peak would be 150.`,`In (b) people take the 30 before the peak. Look at both neighbours, the larger pair counts.`,`People put in hectares and divide by 3.6. For hectares it's 360.`]
});
NAGAR.lesson(11,4,[
["h",`What is the chance during the life of my bridge?`],
["d",`A bridge should last 50 years. If I design it for the hundred-year flood, what is the chance that it meets something bigger?`],
["v",`Turn the question around. First find the chance that it stays safe. In one year that is 99 out of 100, or 0.99. To stay safe for 50 years it has to be safe in the first year and the second and all the others, so multiply 0.99 by itself 50 times.`],
["b",`R = 1 − (1 − 1/T)ⁿ = 1 − 0.99⁵⁰ = 0.395`],
["d",`Forty per cent! That is nearly as bad as tossing a coin.`],
["v",`Yes, and most people don't realise this.`],
["g",FIG.risk,`Hydrologic risk curve. The longer you watch the river, the likelier the flood becomes. But it never becomes certain.`],
["v",`[[risk]] is the hydrologic risk curve. The number of years n runs sideways and the risk R upwards.`],
["v",`If you want only a 10 % risk over those 50 years, you have to design for a much rarer flood.`],
["b",`T = 1/[1 − (1 − R)^(1/n)] = 1/[1 − 0.9^(1/50)] = 475 years`],
["v",`You can also ask for the chance that it comes exactly r times. With p = 1/T and q = 1 − p:`],
["b",`P = [n!/(r! (n − r)!)] p^r q^(n−r)`],
["b",`T = 50, once in 20 years: 20 × 0.02 × 0.98¹⁹ = 27 %
never: 0.98²⁰ = 67 %
at least once: 33 %`],
["d",`Then who decides what risk is acceptable?`],
["v",`It depends on what happens if it fails. If a street drain overflows, people get wet feet, so 2 to 10 years is enough. For bridges and barrages, about 50 to 100 years, with extra checks. If a large dam fails, a whole town is lost, so its spillway is designed for the largest flood that is physically possible there.`],
["t",`<table><caption>Which flood to design for (Central Water Commission)</caption><thead><tr><th>Structure</th><th>Flood</th></tr></thead><tbody><tr><td>Spillway of a dam with more than 60 million m³</td><td>probable maximum flood, or T = 1000 years</td></tr><tr><td>Barrage, small dam</td><td>standard project flood, or T = 100 years</td></tr><tr><td>Small weir</td><td>T = 50 to 100 years</td></tr><tr><td>Aqueduct</td><td>opening T = 50, foundation T = 100 years</td></tr></tbody></table>`],
["v",`The probable maximum flood is the worst that nature can do at all. The standard project flood leaves out the very rare combinations. It's about half as large, 40 to 60 %.`],
["h",`How big is the hundred-year flood?`],
["d",`We have only forty years of records. How can anyone know the size of a hundred-year flood?`],
["v",`You take the biggest flood of each year and look at how those numbers are spread. Such yearly maximums usually follow a pattern that E. J. Gumbel worked out. Then you extend the pattern to rarer floods.`],
["b",`xT = x̄ + K σ`],
["v",`x̄ is the average of the yearly peaks, σ is their standard deviation, and K says how many standard deviations above average you have to go. For a long record it depends only on T, and for 100 years it is 3.137. For a short record you take a slightly larger K from a table.`],
["b",`K = (y − 0.577)/1.2825, with y = −ln[ln(T/(T − 1))]
0.577 is the average and 1.2825 the standard deviation of y in Gumbel's curve, for a very long record`],
["b",`T = 500 years, average 940 m³/s, σ = 203 m³/s: y = 6.214
K = (6.214 − 0.577)/1.2825 = 4.395
flood = 940 m³/s + 4.395 × 203 m³/s = 1832 m³/s`],
["b",`our river, average 1200 m³/s and σ = 400 m³/s: Q₁₀₀ = 1200 m³/s + 3.137 × 400 m³/s = 2455 m³/s`],
["g",FIG.gumbel114,`Flood frequency curve of our river (Gumbel). How large the flood is that comes once in T years.`],
["v",`[[gumbel114]] is the flood frequency curve. The return period T runs sideways on a log scale, the flood upwards.`],
["d",`How far can I trust that? We are guessing beyond anything anyone has measured.`],
["v",`That's the right worry. With a short record, the true figure can be a good deal higher or lower. So you add extra height, called freeboard, and you compare the answer with old marks like these on the steps. The method also assumes that the future will be like the past. If the rains are getting heavier, it will give you too small a flood.`],
["h",`How is the river's flow measured at all?`],
["d",`Where did those yearly peaks come from? Nobody can stand in a flood with a meter.`],
["v",`In calm weather you measure the speed of the water with a current meter at many points across the river, and multiply by the area. The speed at 0.6 of the depth below the surface is close to the average. You do this at many different water levels and plot level against flow. That graph is the rating curve. [[-61p_YabSIs]] shows such a measurement. In a flood, someone only reads the level on a painted staff, and the curve gives the flow.`],
["y",`-61p_YabSIs`,`Measuring a river's flow with a current meter (7 minutes).`],
["b",`current meter: V = a N + b, with N = turns per second and two numbers a and b from its test`],
["t",`<table><caption>Ways to measure a river</caption><thead><tr><th>Way</th><th>Good for</th></tr></thead><tbody><tr><td>Current meter and area</td><td>most rivers, in calm weather</td></tr><tr><td>Moving boat</td><td>very wide rivers</td></tr><tr><td>Salt or dye (dilution)</td><td>small wild streams where nothing else holds</td></tr><tr><td>Slope and area, with Manning's formula</td><td>after a flood, from the marks it left</td></tr><tr><td>Weir or flume</td><td>small streams, all the time</td></tr><tr><td>Sound waves, electromagnetic</td><td>large rivers, without disturbing them</td></tr></tbody></table>`],
["g",FIG.rating114,`Rating curve of a river. At the same level more water flows while the flood rises.`],
["v",`[[rating114]] shows that the rating curve isn't quite one line. While a flood rises, the water surface is steeper, so more flows at the same level than while it falls. The curve makes a narrow loop.`],
["h",`Does a flood stay the same as it travels?`],
["d",`If 200 m³/s passes a village upstream, will 200 m³/s reach us?`],
["v",`Less, and later. As the river rises, part of the water goes into filling the channel and the fields beside it. It comes out again after the peak has passed. So the flood gets lower and longer on its way. Working this out is called flood routing. Send the same flood through both parts of [[valley]], once with open fields beside the river and once with walls.`],
["s",`valley`,`The same flood with open fields and with walls (example). Compare the highest flow at our town.`],
["v",`For a length of river, we use the Muskingum method. K is roughly the time the flood takes to travel through. The number x says how much the flood spreads out: 0 means it behaves like a reservoir, and 0.5 means it passes through with no change in shape.`],
["b",`O₂ = C₀ I₂ + C₁ I₁ + C₂ O₁`],
["b",`N = K − K x + Δt/2
C₀ = (Δt/2 − K x)/N
C₁ = (Δt/2 + K x)/N
C₂ = (K − K x − Δt/2)/N`],
["v",`It comes from one simple rule: what flows in, less what flows out, is stored: I − O = dS/dt. And the storage has two parts. A prism, as if the water were level with the bed, and a wedge on top while the flood is rising:`],
["b",`S = K [x I + (1 − x) O]`],
["v",`I is the flow coming in, O is the flow going out, 1 is the start of the time step and 2 is the end. The three C's come from K, x and the time step, and they always add up to 1. With K = 12 hours, x = 0.2 and steps of 6 hours:`],
["b",`K x = 12 h × 0.2 = 2.4 h
Δt/2 = (6 h)/2 = 3 h
N = 12 h − 2.4 h + 3 h = 12.6 h`],
["b",`C₀ = (3 h − 2.4 h)/(12.6 h) = 0.048
C₁ = (3 h + 2.4 h)/(12.6 h) = 0.429
C₂ = (12 h − 2.4 h − 3 h)/(12.6 h) = 0.524
check: 0.048 + 0.429 + 0.524 = 1.00`],
["v",`Say the inflow rises from 20 to 60 m³/s in these 6 hours, and 20 m³/s flow out at the start.`],
["b",`O₂ = 0.048 × 60 m³/s + 0.429 × 20 m³/s + 0.524 × 20 m³/s = 21.9 m³/s`],
["d",`The inflow has gone from 20 to 60 m³/s, but the outflow has hardly moved.`],
["v",`The water is filling the river reach first. Repeat this step by step and you get the whole picture.`],
["v",`In a lake without gates, the highest outflow comes exactly when the falling inflow is just as large as the outflow, because then the lake is fullest.`],
["g",FIG.route,`Flood routing: inflow and outflow hydrographs. The same reach with a larger flood. The peak comes out lower and later.`],
["v",`[[route]] shows the inflow and the outflow hydrograph. The peak gets lower, which is called attenuation, and later, which is called lag.`],
["d",`So when a town builds on its floodplain, it takes away that storage, and the people downstream get a higher flood.`],
["v",`Yes. That is why one of the best flood protections is to keep the floodplain empty. Walls, dams and channels help, but so do zoning and early warning, and those cost much less.`]
]);
NAGAR.sheet(11,4,[[`How often a flood of the list comes (Weibull)`,`T = (N + 1)/m`],[`Risk`,`R = 1 − (1 − 1/T)^n`],[`Reliability`,`1 − R = (1 − 1/T)^n`],[`Exactly r floods in n years`,`P = [n!/(r! (n − r)!)] p^r q^(n − r)`],[`Gumbel`,`x_T = x̄ + Kσ`],[`Gumbel factor`,`K = (y − 0.577)/1.2825<br>y = −ln[ln(T/(T − 1))]`],[`Current meter`,`V = a N + b`,`V in m/s, N in turns per second`],[`Rating curve`,`Q = C(G − a)^β`,`Q in m³/s, G and a in m`],[`What flows in and out`,`I − O = dS/dt`],[`Flood through a lake`,`(I₁ + I₂) Δt/2 + (S₁ − O₁ Δt/2) = S₂ + O₂ Δt/2`],[`Muskingum, storage`,`S = K [x I + (1 − x) O]`],[`Muskingum`,`O_2 = C_0 I_2 + C_1 I_1 + C_2 O_1`],[`Muskingum, numbers`,`N = K − K x + Δt/2<br>C₀ = (Δt/2 − K x)/N<br>C₁ = (Δt/2 + K x)/N<br>C₂ = (K − K x − Δt/2)/N`]],[`How often, how risky`,0,1,2,3,4,5,[0],`Measuring a river`,6,7,[1],`Flood through a lake or river`,8,9,10,11,12]);
NAGAR.scene(11,4,{
talk:[
["n",`On the old ghat steps there are two painted lines with two dates. They are almost at the same height.`],
["d",`Bhagavān, these two floods came twenty years apart, and both are called hundred-year floods. How can a hundred-year flood come twice in twenty years? Was someone's calculation wrong?`],
["v",`The calculation may be fine. The name is misleading. It doesn't mean that the flood comes once every hundred years. It means that in any one year there is a 1 in 100 chance of a flood that big or bigger.`],
["d",`And this year's chance doesn't go down because it came last year?`],
["v",`No. One year's flood doesn't change the chance for the next year. So two in twenty years is unlucky, but it isn't impossible. Let's find out how unlikely it is, and what that means for the height of your wall.`]
],
feeling:`<p>A hundred-year flood has a 1 in 100 chance every single year, so over 50 years the chance of meeting it is about 40 %. Choose the risk you can accept, and from it the flood to design for. Estimate that flood from the yearly peaks with Gumbel's method. As the flood travels down the river, storage makes it lower and later.</p>`,
voice:{who:`The river speaks`,text:`<p>You painted one line, then another line,<br>and said, "It can't come twice so soon."<br>But I have kept no count of mine,<br>not by the year, not by the moon.</p><p>Each rainy season I begin<br>as if no other came before.<br>So leave me room to spread out in,<br>and I'll stay farther from your door.</p>`},
stops:`The size of each year's biggest flood is a matter of chance. From the records we estimate how likely each size is. The rarer the flood, the less certain the estimate, and a changing climate makes it less certain still.`,
why:[`The chance in any one year is 1/T = 1/50 = 0.02.`,`Dickens used the power 3/4 for north and central India. Ryves used 2/3 for south India.`,`1 − 0.99¹⁰⁰ = 0.63. Even in 100 years it is not certain to come.`,`With x = 0 the storage depends only on the outflow, as it does in a reservoir with a level surface.`,`m is the rank of the flood, with the biggest as 1, and N is the number of years. Dividing by N + 1 avoids saying that the smallest flood on record is certain to be exceeded every year.`,`The water that spreads over the fields comes back to the river later, so the peak downstream is lower.`],
mistakes:[`People think that after a hundred-year flood they're safe for 100 years. The river doesn't count.`,`People mix up I₁ and I₂. C₀ belongs to the new inflow.`]
});
NAGAR.lesson(11,5,[
["h",`What is the water under the ground like?`],
["d",`Is it like an underground lake or a river?`],
["v",`Neither. It fills the tiny gaps between grains of sand and gravel, and it moves very slowly, often less than a metre a day. A layer that holds water and lets it move is called an aquifer. Go down through the layers in [[zones115]].`],
["g",FIG.zones115,`What lies under your feet, from the grass down to the rock.`],
["t",`<table><caption>Four words for layers</caption><thead><tr><th>Layer</th><th>Holds water?</th><th>Lets it through?</th><th>Example</th></tr></thead><tbody><tr><td>Aquifer</td><td>yes</td><td>yes</td><td>sand, gravel</td></tr><tr><td>Aquitard</td><td>yes</td><td>very slowly</td><td>sandy clay</td></tr><tr><td>Aquiclude</td><td>yes</td><td>no</td><td>clay</td></tr><tr><td>Aquifuge</td><td>no</td><td>no</td><td>solid granite</td></tr></tbody></table>`],
["v",`Sometimes a lens of clay hangs above the real water table and holds its own small pool. That's perched water. A well there soon runs dry. And if the clay above a confined aquifer lets a little through, the aquifer is called leaky.`],
["b",`how fast? v = K i, and between the grains v/n`],
["v",`K is the permeability. In [[3.4#How fast does water move in the ground?|chapter 3.4]] we wrote k for it. Books on wells use the capital letter.`],
["b",`two wells 1500 m apart, levels 50 and 25 m, K = 30 m/day, n = 0.25
i = (50 m − 25 m)/(1500 m) = 1/60
v = K i = (30 m/day)/60 = 0.5 m/day
real speed = v/n = (0.5 m/day)/0.25 = 2 m/day
time = (1500 m)/(2 m/day) = 750 days`],
["v",`If the top of the water is free, the aquifer is unconfined, and that top is the water table. If the aquifer is trapped under a layer of clay, it is confined, and its water is under pressure. Drill into it and the water rises in the well, above the top of the aquifer.`],
["d",`How much of that water can we actually take out?`],
["v",`Not all of it. Some clings to the grains and never drains. The part that drains out is called the specific yield, and the part that stays is the specific retention. The two add up to the porosity.`],
["b",`specific yield = porosity − retention
from class: 150 hectares, the level fell by 3 m, porosity 0.40, retention 0.15, so yield 0.25
water taken = area × fall × yield = 150 ha × 3 m × 0.25 = 112.5 hectare-metres`],
["v",`In a confined aquifer nothing drains. When the pressure falls, the water expands a little and the sand is squeezed. What comes out of a column of 1 m² for 1 m less pressure is the storativity. It's tiny, 0.00005 to 0.005.`],
["b",`S = γ b (α + n β), α for the squeezing of the sand, β for the water`],
["h",`What happens when you pump?`],
["v",`The level in the well drops, and water flows in from all sides. As it comes closer, it has to pass through smaller and smaller circles around the well. The same water through a smaller area has to move faster, and to move faster it needs a steeper slope. So the water table bends down more and more near the well, as in [[cone]]. The tank in [[T8HZvfKgZOg]] shows it with coloured water.`],
["g",FIG.cone,`Cone of depression. The shape is called a cone of depression. The drawdown at any point is how far the water table there has dropped, measured down from where it was before pumping.`],
["s",`conego`,`The wells of the colony. The sand is the one that we calculate below. Let one well pump, then three.`],
["y",`T8HZvfKgZOg`,`A tank of sand and coloured water shows how groundwater moves towards wells (2 minutes).`],
["d",`If I measure the drop at two places, can I work out how easily water moves through the sand?`],
["v",`Yes, and that is how it is done. You pump at a steady rate until the levels stop changing, and you read the levels in two observation wells. For an unconfined aquifer, Dupuit's formula connects them.`],
["b",`Q = πK(h₂² − h₁²)/ln(r₂/r₁)`],
["v",`Dupuit had to assume a few things: steady pumping, a well that goes down to the clay, the same soil everywhere, water that flows level, and a slope that's the same over the whole depth. Close to the well that isn't quite true.`],
["b",`GATE 2024: 20 m of water, K = 10 m/day, 5 m less at 10 m and 1 m less at 100 m: h₁ = 15, h₂ = 19 m
Q = (π × 10 m/day × ((19 m)² − (15 m)²))/ln(100/10) = 1856 m³ per day`],
["g",FIG.dupuit115,`The pumping test in the colony. h is measured from the clay upwards.`],
["v",`Now the test in the colony, [[dupuit115]]. h is the height of the water above the clay, not the drop. Here the water was 12.3 m deep before pumping. At 16 m from the well it fell by 2.45 m and at 34 m by 1.20 m, so h₁ = 9.85 m and h₂ = 11.10 m. The pump was taking 925 litres a minute, which is 0.01542 m³/s.`],
["b",`ln(r₂/r₁) = ln((34 m)/(16 m)) = 0.754
h₂² − h₁² = (11.10 m)² − (9.85 m)² = 26.2 m²`],
["b",`K = Q ln(r₂/r₁)/[π (h₂² − h₁²)] = (0.01542 m³/s × 0.754)/(π × 26.2 m²) = 1.41 × 10⁻⁴ m/s = 12.2 m/day`],
["d",`Why is h squared?`],
["v",`Because in an unconfined aquifer two things change near the well. The slope changes, and the wet thickness that the water flows through gets smaller too. Both depend on h. A confined aquifer is a layer of sand between two layers of clay. Its thickness b, from the lower clay up to the upper clay, is always full of water. So b is constant and there is no square. That is Thiem's formula.`],
["b",`Q = 2πKb(h₂ − h₁)/ln(r₂/r₁)`],
["h",`Why did all the wells fail together?`],
["v",`Now put several wells close together, as in [[cones3]]. Try the second part of [[conego]] as well and let all three pump. At any point, the drops caused by each of them add up.`],
["g",FIG.cones3,`One well alone leaves plenty of water. With three wells side by side, the level falls to the bottom of them all.`],
["d",`So by pumping harder, each family made it worse for everyone, including itself.`],
["v",`Yes. And in summer no rain was coming in to refill the ground. The level fell below the pumps, and they all failed in the same weeks.`],
["d",`How far apart should they have been?`],
["v",`Far enough that their cones hardly touch. This is an unconfined aquifer, and for that there is a rough rule by Sichardt, which engineers use when they lower the water table. It estimates the radius of influence R, the distance at which the drawdown has become almost zero: R = 3000 s √K, with the drawdown s at the well in metres and K in metres per second. With a drop of 5 m in this sand, that is 3000 × 5 × √0.000141, about 180 m. One or two good wells shared by the colony would have been better than twelve.`],
["h",`What if I can't wait for the levels to settle?`],
["d",`You said to pump until nothing changes. That could take weeks.`],
["v",`You don't have to wait. C. V. Theis worked out how the cone grows with time. After some time his formula becomes a simple one, found by C. E. Jacob. The drawdown increases by the same amount each time the pumping time becomes ten times longer. Plot it on a log scale and you get a straight line. Its slope gives T, how well the aquifer carries water. The point where it meets zero gives S, how much water the aquifer releases from storage.`],
["b",`s = (2.303 Q/4πT) log(2.25 T t/(r² S))
Q: flow of the pump, T = K b, t: time since the start, r: distance from the well
2.303 = ln 10 turns ln into log, 2.25 comes from the series that C. V. Theis found`],
["d",`Can I use this right after the pump starts?`],
["v",`Not yet. Theis put distance and time together into one number without a unit, called u:`],
["b",`u = r² S/(4 T t)`],
["v",`Here r is the distance from the well and t the time since the pump started. u is large far away and at the beginning, and it gets smaller the longer you pump. Jacob's formula is good enough when u is below about 0.01.`],
["h",`Does Sichardt's rule work for a confined aquifer?`],
["d",`A GATE question from 2025 has a well 60 cm wide that goes fully through a confined aquifer 10 m thick. K is 5 × 10⁻⁴ m/s, the drawdown at the well is 1.0 m and the radius of influence is 300 m. But Sichardt's rule R = 3000 s √K gives 3000 × 1 × √0.0005 = 67 m, not 300 m. Which one is wrong?`],
["v",`The question is fine. Look at its well in [[confq]]. Sichardt's rule doesn't belong here. Use it only as a rough guess for an unconfined aquifer, and never to calculate K or s.`],
["g",FIG.confq,`The well of the question. The pressure level drops, but it stays above the aquifer, so the aquifer stays full.`],
["v",`In an unconfined aquifer, pumping lowers the water table and the soil above it drains. In a confined aquifer no soil drains. Only the pressure drops, and this drop spreads outward with time. Jacob's formula shows how far. At the edge of the cone the drawdown is zero, so the log is zero, and the number inside it must be 1.`],
["b",`2.25 T t/(R² S) = 1, so R = √(2.25 T t/S)`],
["d",`There is no Q and no s in it. So if I pump harder, the cone gets deeper but not wider.`],
["v",`Yes. In a confined aquifer R depends on T, S and the time, until the cone reaches a place that feeds it, such as a river. Sichardt's rule says that R grows with s, so it can't fit. Even for an unconfined aquifer it's only a rule from experience. It doesn't follow from Darcy's law.`],
["v",`So take the R that the question gives, and use Thiem's formula from the wall of the well to the edge of the cone. The drawdown is s at the wall and zero at R. The well is 60 cm wide, so its radius r<sub>w</sub> is 0.3 m.`],
["b",`Q = 2πKb s/ln(R/r_w)`],
["d",`Why do I start at 0.3 m? The well is deepest in its centre, so why not at zero, or at 0.1 m?`],
["v",`Because the formula describes water that is pushed through sand. Inside the well there's no sand and almost no resistance. The water surface is flat there, so the drawdown is 1.0 m everywhere inside, at the centre as well as at the wall. The resistance begins at the wall, at 0.3 m. If you put in 0.1 m, you'd add 20 cm of sand that doesn't exist, and Q would come out too small:`],
["b",`2πKb s = 2π × 0.0005 m/s × 10 m × 1.0 m = 0.0314 m³/s
with 0.1 m: ln((300 m)/(0.1 m)) = 8.006
Q = (0.0314 m³/s)/8.006 = 0.00392 m³/s = 235 litres per minute, which is wrong`],
["d",`The formula before had h₂ − h₁. Where have the heads gone?`],
["v",`They're still in it. If the pressure level at the edge is 10 m above any mark you like, it's 9 m at the well, and h₂ − h₁ = 1 m is the drawdown. In a confined aquifer only this difference counts. In an unconfined aquifer h is squared, so there you must measure it from the clay below.`],
["b",`R/r_w = (300 m)/(0.3 m) = 1000, and ln 1000 = 6.908`],
["b",`Q = 2πKb s/ln(R/r_w) = (0.0314 m³/s)/6.908 = 0.00455 m³/s`],
["b",`1 m³ = 1000 litres and 1 minute = 60 s: 0.00455 m³/s × 1000 × 60 = 273 litres per minute`],
["d",`And if R is only an estimate, how wrong can my answer be?`],
["v",`Less than you'd expect, because R is inside a logarithm. Here is the same well with three values of R.`],
["t",`<table><caption>The same well with different R</caption><thead><tr><th>R</th><th>ln(R/r<sub>w</sub>)</th><th>Q in litres per minute</th></tr></thead><tbody><tr><td>67 m (Sichardt)</td><td>5.41</td><td>348</td></tr><tr><td>300 m (given)</td><td>6.91</td><td>273</td></tr><tr><td>600 m</td><td>7.60</td><td>248</td></tr></tbody></table>`],
["v",`Twice the radius changes Q by only 9%. But with Sichardt's 67 m you'd get 28% too much, and the answer would be marked wrong.`],
["h",`And for an old open well?`],
["d",`The temple has a wide open well, and there are no observation wells near it. How can I find out how much water it can give?`],
["v",`With a pump, a measuring tape and a watch. You pump the water down, stop the pump, and measure how fast the level comes back. This is the recuperation test. Run it in [[recup]], and in [[eBq0-_sgzog]] you see a real one. To recuperate means to recover.`],
["s",`recup`,`The test on the temple well, 4 m wide. Press Play, or move the slider. Then choose another soil, or see what happens when the well is used every day.`],
["d",`After the pump stops, the water rises quickly, and then more and more slowly. Why doesn't it rise at the same speed all the time?`],
["v",`Water flows in because the level in the ground is higher than the level in the well. This difference is the drawdown s. At the start it's 2.5 m. When the well has filled up by half of that, the difference is only half as large, so only half as much water flows in.`],
["b",`Q = K s`],
["v",`Be careful with the letter K. Here it isn't the permeability from Darcy's law. It's the water that flows into this well in an hour for each metre of drawdown. The books use the same letter for both.`],
["v",`In a short time dt, the volume K s dt flows in. It fills the well over its whole area A, so the drawdown gets smaller by ds. That's why there's a minus sign.`],
["b",`K s dt = −A ds`],
["v",`Bring s to one side and add up all the short times, from the drawdown s₁ at the start to s₂ after the time t:`],
["b",`K/A = (1/t) ln(s₁/s₂) = (2.303/t) log(s₁/s₂)`],
["v",`Now the numbers of the temple well. The level was pulled down by 2.5 m. In 80 minutes, which is 1.333 hours, it came back by 1.8 m. So the drawdown that was left is 2.5 − 1.8 = 0.7 m.`],
["b",`the time is 80 minutes = 1.333 hours
K/A = (2.303/(1.333 h)) × log((2.5 m)/(0.7 m)) = 0.955 per hour`],
["v",`This is called the specific yield of the well. It isn't the same as the specific yield of a soil. The well is 4 m wide, so its area is (π/4) × 4² = 12.57 m².`],
["b",`K = 0.955 per hour × 12.57 m² = 12.0 m² per hour, that's 12.0 m³ per hour for each metre of drawdown`],
["d",`So the yield isn't one fixed number. The lower I keep the water, the more flows in.`],
["v",`Yes. That's why you first decide how far down you keep the level while you pump. This is the working head H. For this well we take 3 m.`],
["b",`Q = (K/A) × A × H = 0.955 per hour × 12.57 m² × 3 m = 36 m³ per hour`],
["d",`During the test the pump took out 60 m³ an hour. What happens if I use it like that every day?`],
["v",`Then more goes out than comes in, and the level keeps falling. Each metre of drawdown brings 12 m³ an hour, so the inflow would reach 60 m³ an hour only at a drawdown of 5 m. This well has only 4 m of water, so the pump runs dry before that. With 36 m³ an hour, the level stops falling at 3 m, and the pump can go on. You can try both above.`],
["t",`<table><caption>Usual values of K/A for open wells (textbooks)</caption><thead><tr><th>Soil around the well</th><th>K/A per hour</th></tr></thead><tbody><tr><td>Clay</td><td>0.25</td></tr><tr><td>Fine sand</td><td>0.50</td></tr><tr><td>Coarse sand</td><td>1.00</td></tr></tbody></table>`],
["v",`So 0.955 fits a well in coarse sand. If you have no time for a test, you can start with such a value, but a test on the real well is better.`],
["y",`eBq0-_sgzog`,`A real test on an open well in Bengaluru, in English, 5 minutes. Engineers from ACWADAM pump the water down, stop, and measure how the level comes back. From the curve they calculate transmissivity and storativity, not K/A. Video: EarthwormFirefly, YouTube.`],
["d",`Whatever formula we use, we can't keep taking out more than goes in.`],
["v",`No, we can't. So the colony must also put water back. Lead roof water into a recharge pit, build small check dams on the stream, and keep ponds that hold the monsoon long enough for it to soak in.`],
["v",`What you can take every year without harm is called the safe yield. More than that is overdraft. And for one well, look at its specific capacity, Q for each metre of drawdown. If it gets smaller over the years, the screen is clogged or the ground water is sinking. Don't pull an open well down too far either. Below a critical depth the water comes in so fast that it brings sand with it. Work with a third of that.`]
]);
NAGAR.sheet(11,5,[[`Specific yield`,`S_y = porosity − specific retention`],[`Storage coefficient`,`S = γ b (α + n β)`],[`Transmissivity`,`T = K b`],[`Darcy`,`v = K i<br>between the grains v/n`,`v and k in the same unit, for example m/day`],[`Confined`,`Q = 2πKb (h_2 − h_1)/ln(r_2/r_1)`],[`Unconfined`,`Q = πK(h_2² − h_1²)/ln(r_2/r_1)`],[`Well by the drawdown`,`Q = 2πKb s/ln(R/r_w)`],[`Reach of the well`,`R = √(2.25 T t/S)`,`T in m²/day, t in days, R in m`],[`Theis`,`u = r² S/(4 T t)`],[`Theis, drawdown`,`s = Q W(u)/(4πT)`],[`Jacob`,`s = (2.303Q/4πT)log(2.25Tt/r²S)`,`Q in m³/day, T in m²/day, t in days, r and s in m`],[`Recuperation`,`K/A = (2.303/t)log(s_1/s_2)`],[`Open well`,`Q = (K/A) A H`]],[`What the ground holds`,0,1,2,3,[0],`Steady wells`,4,5,6,7,`Wells that are still sinking`,8,9,10,`Open well`,11,12,[2]]);
NAGAR.scene(11,5,{
talk:[
["n",`In the new colony, a dozen rusty pump heads stand a few steps from each other.`],
["d",`Bhagavān, every family here drilled its own well. They worked for years, and then all of them went dry in the same summer. One bad well I could understand, but why all together?`],
["v",`Because they were all drawing from the same water. When you pump a well, the water level drops around it as well as inside it. These wells are so close that each one was lowering the water for all the others.`],
["d",`So twelve wells don't give twelve times the water.`],
["v",`No. Let's see what happens around one well first, and how to work out what it can give. Then you can decide how many this colony should have had.`]
],
feeling:`<p>When a well is pumped, the water level drops around it in the shape of a cone. How much it can give depends on how easily water moves through the ground, how thick the wet layer is and how far you lower the level. Wells that stand close together lower the water for each other. Share fewer wells, keep them apart, and let the rain back into the ground.</p>`,
voice:{who:`The water under the ground speaks`,text:`<p>I move through sand, a grain at a time,<br>I cannot hurry, cannot run.<br>You drilled twelve wells in one short line<br>and I could not keep up with one.</p><p>So space them wide and let me rest,<br>and lead the rain down to my bed.<br>I'll give you water at my best<br>in all the burning months ahead.</p>`},
stops:`Water can only reach a well as fast as Darcy's law allows: permeability × slope × area. When cones overlap, the slope towards each well becomes gentler, so each one gets less.`,
why:[`Some water drains out, which is the specific yield. Some clings to the grains, which is the specific retention. Together they fill all the pores.`,`Transmissivity is the permeability multiplied by the thickness of the aquifer. It tells you how much water the full thickness can carry.`,`In an unconfined aquifer the wet thickness changes along with the slope, and that gives h².`,`Solid rock without cracks neither stores nor passes water, so it is an aquifuge. An aquiclude, such as clay, stores water but hardly passes it.`,`Jacob left out the small terms of Theis's series. That is allowed only when u = r²S/(4Tt) is below about 0.01, which happens after long pumping or close to the well.`,`At every point the drops caused by the wells add up, so each well has to work with a lower water level.`],
mistakes:[`People put the drops 2.45 and 1.20 into the formula. h is measured from the clay.`,`In (c) people put in 1.8 m, by which the water came up. What counts is what's still missing, 0.7 m.`]
});
NAGAR.lesson(11,6,[
["h",`How big does a reservoir have to be?`],
["d",`The town needs 50 million m³ a month, so 600 million m³ in a year. The river brings 600 million m³ in a year too. Why do we need to store anything at all?`],
["v",`Because the river doesn't bring the water in the months when the town needs it. Look at it month by month.`],
["g",FIG.deficit,`Demand and supply curve of a reservoir. The red line is what the town uses. Yellow is what is missing in the dry months. Dark blue is the extra in the wet months.`],
["v",`[[deficit]] shows the supply and the demand curve. The months run sideways, the volume of each month upwards. The area where demand lies above supply is the storage you need.`],
["v",`From month 2 to month 7 the river gives less than the 50 million m³ that the town needs. Each month, the reservoir has to make up the difference. Add up those differences and you have the storage you need.`],
["b",`storage = Σ(demand − supply) of the dry months = 10 + 20 + 30 + 40 + 40 + 30 = 170 million m³`],
["v",`Go through the year in [[resyear]] and watch when the lake is empty.`],
["s",`resyear`,`The same year, month by month.`],
["d",`And does it fill up again before the next dry season?`],
["v",`Check it. The extra in months 8 to 12 is 10 + 70 + 50 + 30 + 10, which is also 170 million m³. So it just fills. One weak monsoon and it won't.`],
["d",`What if there are two dry spells in a year, with a little rain between them?`],
["v",`Then you keep a running total. Each month, add what the town takes and subtract what the river brings. If the total goes below zero, set it back to zero, because a full reservoir can't store more. The highest value it ever reaches is the storage you need. This is called the sequent peak method, and you run it over two years so that no dry spell is cut in half.`],
["b",`K_t = K_{t−1} + D − Q, but never less than 0
K_t: water missing after month t, D: what the town takes in that month, Q: what the river brings`],
["v",`The older way is to draw it. You plot the total inflow against time, which is called a mass curve. From each point where the river's supply starts to fall short, you draw a line with the slope of the demand. The largest gap between that line and the curve is the storage. Both methods give the same answer.`],
["g",FIG.mass116,`Mass curve of the reservoir. Blue: all the water that has come since the start of the year. Red: what the town takes, from the point where the river begins to give less.`],
["v",`[[mass116]] shows our year. At the end of month 1 the river has brought 50 million m³. From there the red line rises by 50 million m³ a month. At the end of month 7 it stands at 350 million m³, but only 180 million m³ have come.`],
["b",`storage = largest gap = 350 − 180 = 170 million m³`],
["h",`What are the parts of a reservoir?`],
["d",`Can the town use all the water behind the dam?`],
["v",`No. A reservoir is divided by level.`],
["g",FIG.zones,`Storage zones of a reservoir. From the bottom up: dead, live and flood storage. Above the highest flood level there is still some dry height, called freeboard, for waves.`],
["v",`Go through [[zones]] from the bottom up. Below the lowest outlet, water can't flow out. That is dead storage, and it is left there partly for silt. Between that and the full level is live storage. This is the 170 million m³ we calculated. Above it, a space is kept for floods.`],
["d",`If the same reservoir is meant for both floods and water supply, don't the two fight each other? One wants it empty and the other wants it full.`],
["v",`They do, and that makes a dam hard to run. So there is a rule curve, which says how full it should be in each month. It is kept low before the monsoon to leave room, and filled towards the end of it.`],
["h",`How long will it last?`],
["d",`How much of the silt actually stays in the reservoir?`],
["v",`That share is called the trap efficiency. The longer the water stands, the more silt settles. A big reservoir on a small river can trap over 90 %. Brune's curve gives it from the ratio of the reservoir's capacity to the yearly inflow.`],
["v",`Say the capacity is 100 million m³, the river brings 0.5 million m³ of silt each year, and 90 % of it stays.`],
["b",`trapped each year = 0.9 × 0.5 = 0.45 million m³`],
["b",`years to lose half = half of the storage/trapped each year = (50 million m³)/(0.45 million m³ a year) = 111 years`],
["v",`[[silting]] shows 150 years of it. Move the slider from forest to bare hills.`],
["s",`silting`,`The reservoir over 150 years. Move the slider to what bare hills send down.`],
["d",`But this one filled much sooner. Was the calculation wrong?`],
["v",`The calculation used the silt of forested hills. Then the trees were cut, and the hills now lose far more soil. The method was fine, but the figure put into it was no longer true.`],
["d",`Can it be saved?`],
["v",`Partly. Plant the slopes and build small check dams on the streams, so that less soil comes down. Open the low gates in the first floods, when the water is muddiest, and let that water pass through. [[p7ftefc3roU]] shows this at a real dam. Digging out old silt is possible too, but it is very expensive.`],
["y",`p7ftefc3roU`,`Flushing the sand out through the low gates of a real dam (9 minutes).`]
]);
NAGAR.sheet(11,6,[[`Storage`,`Σ(demand − supply) of the dry months`],[`Sequent peak`,`K_t = K_{t−1} + D − Q, never below 0`],[`Reservoir life`,`T = ΔV/(η G), G = silt that comes in a year`]],[`Storage`,0,1,2]);
NAGAR.scene(11,6,{
talk:[
["n",`The old reservoir in the hills is mostly mud. A thin stream crosses it.`],
["d",`Bhagavān, the plaque says this reservoir was built to carry the town through the whole dry season. Now it is empty by February. Was it too small from the beginning, or has something happened to it?`],
["v",`Look at the mud. Every monsoon the river brings soil down from the hills, and the still water lets it drop. The space that was meant for water has filled with silt.`],
["d",`So there are two questions. How did they decide the size, and could they have known how long it would last?`],
["v",`Both can be worked out, and both should be done before a dam is built. Start with the size.`]
],
feeling:`<p>A reservoir is needed because the river brings water in some months and the town needs it in all of them. Add up what is missing through the dry months, and that is the storage. Then work out how much silt stays behind each year, because the storage gets smaller every monsoon.</p>`,
voice:{who:`The silted reservoir speaks`,text:`<p>They built me deep to hold the rain<br>until the burning months were through.<br>But every flood came down again<br>with hillside earth, and filled me too.</p><p>Put back the trees upon the hill,<br>and let the first brown waters by.<br>A reservoir can serve you still,<br>and need not slowly choke and die.</p>`},
stops:`Silt settles wherever water slows down, and in a reservoir it slows down almost everywhere. No reservoir can avoid this. You can only bring less silt in, or pass more of it through.`,
why:[`Water below the lowest outlet can't flow out by gravity, so nobody can use it. It is left partly for silt.`,`The method compares the total water that came in with the total that was needed, and the largest gap is the capacity.`,`If the reservoir is large compared to the yearly inflow, water stays in it longer and more silt settles.`,`It is the supply you can count on even in the driest period on record.`,`A flood can fill the space between the full level and the maximum level for a short time while the spillway is working.`,`Plants hold the soil and check dams stop it on the way, so less of it reaches the reservoir.`],
mistakes:[`People compare the whole year, find 600 − 600 = 0 and build nothing.`,`People forget the 90 %. A part of the silt runs through.`]
});
NAGAR.lesson(11,7,[
["h",`How much water can soil hold for a plant?`],
["d",`When a field is soaked, can the roots use all that water?`],
["v",`No. First, the extra drains away in a day or two. What stays after that is called field capacity. Then the roots start drinking. As the soil dries, it holds the remaining water more and more tightly, and at some point the plant can't pull any more out. That is the wilting point. Only the water between these two is available to the plant, the middle part of [[soilwater]].`],
["g",FIG.soilwater,`This soil holds 28 % water when it has drained and 12 % when the wheat wilts. Percentages are by weight of dry soil.`],
["t",`<table><caption>Three kinds of water in the soil</caption><thead><tr><th>Kind</th><th>Where it sits</th><th>Can the plant use it?</th></tr></thead><tbody><tr><td>Gravity water</td><td>in the large gaps</td><td>hardly, it drains away in 1 to 3 days, and until then the roots get no air</td></tr><tr><td>Capillary water</td><td>in the small gaps, held by surface tension</td><td>yes, this is what the plant lives on</td></tr><tr><td>Hygroscopic water</td><td>a thin skin on the grains</td><td>no, it's held too tightly</td></tr></tbody></table>`],
["v",`How tightly the soil holds its water is called the soil moisture tension. It's zero in soaked soil, 0.1 atmospheres at field capacity in sand and 0.33 in clay, and about 15 at the wilting point. If the water is salty, the plant has to pull against the salt as well.`],
["d",`So sand drains well but holds little, and clay holds a lot but lets in no air. What's best?`],
["v",`A mixture of both, loam.`],
["v",`To turn the percentage into a depth of water, you need to know how deep the roots go and how heavy the soil is. The roots go down 0.70 m, and this soil, when dry, weighs 1.3 times as much as water.`],
["v",`This soil holds 28 % of water at field capacity, and at 12 % the plants wilt.`],
["b",`available = (γd/γw) d (Fc − wp) = 1.3 × 0.70 m × (0.28 − 0.12) = 0.1456 m = 145.6 mm`],
["d",`Why multiply by 1.3?`],
["v",`Because the percentages are by weight. A cubic metre of this soil weighs 1.3 tonnes, so 1 % of water by weight is 13 kg, which is 13 litres, or 1.3 % by volume.`],
["d",`The soil is at 18 % today. How much should the farmer give?`],
["v",`Enough to bring it back to 28 %, and no more.`],
["b",`water = specific gravity of the dry soil × depth of the roots × missing moisture
= 1.3 × 0.70 m × (0.28 − 0.18) = 0.091 m = 91 mm`],
["h",`How often should the field be watered?`],
["d",`Can the farmer wait until the soil is nearly at the wilting point?`],
["v",`The crop would survive, but it would stop growing well long before that. So you water again when about half of the available water is used. For this field that is half of 145.6 mm, so 72.8 mm. The wheat and the sun together take about 5 mm a day. This is the consumptive use.`],
["v",`This allowed part is called the readily available water. It depends on the crop and the soil. If nothing is given, my class takes 75 %.`],
["b",`days between waterings = allowed depth/daily use = (72.8 mm)/(5 mm a day) = 14.6 days, always rounded down, so water every 14 days`],
["d",`The farmer was flooding it every week. So each time, the soil was still more than half full.`],
["v",`Yes, and everything beyond what the soil could hold went down past the roots. Compare both in [[field]]: first "Only what is missing", then "100 mm every week". Watch the water table.`],
["s",`field`,`Six weeks of one wheat field.`],
["b",`from class: 30 % and 11 %, dry soil 1.3 times water, roots 800 mm, 75 % allowed, 12 mm a day
available: 1.3 × 800 mm × (0.30 − 0.11) = 198 mm
allowed: 0.75 × 198 mm = 148 mm
(148 mm)/(12 mm a day) = 12.3, so 12 days`],
["v",`If you know the porosity n instead of the dry weight, and the soil is just full at field capacity, then γ_d/γ_w = n/F_c.`],
["h",`How do you bring the water onto the field?`],
["g",FIG.ways117,`Four ways to water a field.`],
["t",`<table><caption>Ways to water</caption><thead><tr><th>Way</th><th>How</th><th>For</th></tr></thead><tbody><tr><td>Wild flooding</td><td>ditches 20 to 50 m apart, the water runs as it likes</td><td>pasture, uneven land</td></tr><tr><td>Border strips</td><td>strips 10 to 20 m wide and 100 to 400 m long between low banks</td><td>wheat, fodder</td></tr><tr><td>Check basins</td><td>level plots of 0.2 to 0.8 ha with banks, filled with water</td><td>rice</td></tr><tr><td>Ring basins</td><td>a small basin around each tree</td><td>orchards</td></tr><tr><td>Furrows</td><td>water only between the rows, 20 to 50 % of the ground gets wet</td><td>maize, cotton, potatoes</td></tr><tr><td>Sprinklers</td><td>like rain, about 80 % is used</td><td>sandy or sloping land</td></tr><tr><td>Drip</td><td>drop by drop at the root, about 90 % is used</td><td>fruit, vegetables, dry places</td></tr></tbody></table>`],
["v",`[[ways117]] shows four of them. For a border strip you can calculate the time. While the water moves on, a part of it soaks in behind it: What drip irrigation looks like, you see in [[g-drip]].`],
["p",`g-drip`,`Drip irrigation in Kerala. Thin pipes bring the water to each row of plants.`],
["b",`t = (y/f) ln[Q/(Q − f A)]
largest area: A = Q/f`],
["b",`from class: a tube well of 0.02 m³/s, 0.04 ha = 400 m², 10 cm deep, 5 cm/h soaks in
y/f = (0.10 m)/(0.05 m/h) = 2 hours
f A = (0.05 m × 400 m²)/(3600 s) = 0.00556 m³/s
t = 2 hours × ln[0.02/(0.02 − 0.00556)] = 0.65 hours`],
["b",`in an hour the well gives 0.02 m³/s × 3600 s = 72 m³
largest area: A = Q/f = (72 m³/h)/(0.05 m/h) = 1440 m²`],
["d",`If the strip is larger than that, the water never reaches the end?`],
["v",`Never. All of it sinks in on the way.`],
["t",`<table><caption>Good and bad about sprinklers</caption><thead><tr><th>For</th><th>Against</th></tr></thead><tbody><tr><td>even, no levelling needed</td><td>costly, needs power</td></tr><tr><td>no banks and ditches, so 15 to 20 % more land</td><td>wind blows the water away, more dries up</td></tr><tr><td>fertiliser can go into the water</td><td>sand blocks the nozzles, and rice can't be grown</td></tr></tbody></table>`],
["v",`Where the water comes from has names too. Flow irrigation runs by itself from a canal, lift irrigation needs a pump. Perennial irrigation gives water all season, either straight from the river through a weir or from a reservoir. Inundation irrigation just lets the flood onto the land.`],
["h",`Is every water good for the field?`],
["t",`<table><caption>How salty? Electrical conductivity in µS/cm</caption><thead><tr><th>Class</th><th>Value</th><th>Use</th></tr></thead><tbody><tr><td>Low, C1</td><td>up to 250</td><td>everything</td></tr><tr><td>Medium, C2</td><td>250 to 750</td><td>plants that bear a little salt, with some washing out</td></tr><tr><td>High, C3</td><td>750 to 2250</td><td>only plants that like it, with good drains</td></tr><tr><td>Very high, C4</td><td>above 2250</td><td>not usable</td></tr></tbody></table>`],
["v",`Sodium is worse than the other salts. It breaks up the clay lumps, and the soil becomes tight. What counts is its share compared with calcium and magnesium, in milliequivalents per litre:`],
["b",`SAR = Na/√[(Ca + Mg)/2]`],
["v",`Count them in milliequivalents, as in [[12.2#What is hard water?|chapter 12.2]]. An example with 345 mg/L of sodium, 60 mg/L of calcium and 18 mg/L of magnesium:`],
["b",`Na = (345 mg/L)/(23 mg/meq) = 15 meq/L
Ca = (60 mg/L)/(20 mg/meq) = 3 meq/L
Mg = (18 mg/L)/(12 mg/meq) = 1.5 meq/L`],
["b",`(Ca + Mg)/2 = (3 + 1.5)/2 = 2.25
SAR = 15/√2.25 = 10`],
["t",`<table><caption>Sodium classes</caption><thead><tr><th>SAR</th><th>up to 10</th><th>10 to 18</th><th>18 to 26</th><th>above 26</th></tr></thead><tbody><tr><td>Water</td><td>S1, good</td><td>S2, only for coarse soil</td><td>S3, with gypsum and drains</td><td>S4, not usable</td></tr></tbody></table>`],
["v",`Bicarbonate makes it worse, because it takes the calcium out of the water. A little boron, 0.3 mg/L, is needed. 2 mg/L harms some plants, 3 all of them.`],
["g",FIG.salt,`How too much water brings salt to the surface.`],
["v",`[[salt]] shows what happened to the farmer. The water table came up to the roots, the sun dried the ground, and the salt stayed on top.`],
["d",`If the salt is already there, can the field be saved?`],
["v",`Yes, but you need drains first. Dig them so that the water under the field can go down and away. Then flood the field with good water a few times. The salt dissolves and leaves through the drains. This is called leaching. Without the drains, flooding only makes it worse.`],
["t",`<table><caption>Which salt is it?</caption><thead><tr><th>Soil</th><th>Conductivity of its water, µS/cm</th><th>Sodium on the clay</th><th>pH</th></tr></thead><tbody><tr><td>Saline (white alkali)</td><td>above 4000</td><td>below 15 %</td><td>below 8.5</td></tr><tr><td>Sodic (black alkali)</td><td>below 4000</td><td>above 15 %</td><td>8.5 to 10</td></tr><tr><td>Both</td><td>above 4000</td><td>above 15 %</td><td>below 8.5</td></tr></tbody></table>`],
["v",`White salts, chloride and sulphate, dissolve and can be washed out. Black alkali is sodium carbonate. Spread gypsum first. It turns it into sodium sulphate, and that dissolves:`],
["b",`Na₂CO₃ + CaSO₄ → CaCO₃ + Na₂SO₄`],
["v",`How much more water do you need for washing? What goes in with the water must go out with the drains:`],
["b",`leaching share = drained/given = EC of the water/EC of the drain water, and the drain water has about twice the EC of the soaked soil`],
["b",`from class: EC of the water 1.5 mS/cm, of the soaked soil 11 mS/cm
share = (1.5 mS/cm)/(2 × 11 mS/cm) = 0.068 = 6.8 %`],
["h",`How far apart do the drains lie?`],
["g",FIG.tile117,`Pipes with gaps, laid in gravel under the field. Between them the water table bulges up.`],
["b",`S = 4K (b² − a²)/q`],
["v",`Find the letters in [[tile117]]. a is the height of the pipes above the tight layer, b the highest point of the water between them, q the water that one metre of pipe has to carry off. Often 1 % of the yearly rain in one day is enough.`],
["b",`from class: pipes 1.5 m deep, tight layer at 9 m, water kept 1 m below the ground, rain 80 cm, K = 10⁻³ cm/s`],
["b",`a = 9 m − 1.5 m = 7.5 m
b = 9 m − 1 m = 8 m
b² − a² = 64 − 56.25 = 7.75 m²`],
["b",`water to drain in a day = 1 % of 0.80 m = 0.008 m
on each metre of pipe: q = (0.008 m × S)/(86 400 s)`],
["b",`K = 10⁻⁵ m/s
put q into the formula: S² = 4K (b² − a²) × (86 400 s)/(0.008 m) = 4 × 10⁻⁵ m/s × 7.75 m² × (86 400 s)/(0.008 m) = 3348 m²
S = 58 m`],
["b",`size, 6 ha, 1 cm a day, slope 0.3 %, n = 0.01: Q = (60 000 m² × 0.01 m)/(86 400 s) = 0.0069 m³/s
full round pipe in Manning's formula, R = D/4: Q = (0.312/n) D^(8/3) √S, so D = 0.127 m = 12.7 cm`],
["d",`The board says 13.1 cm for that.`],
["v",`Manning's formula gives 12.7 cm. You'd buy a 15 cm pipe in both cases.`],
["t",`<table><caption>Waterlogging</caption><thead><tr><th>Causes</th><th>What it does</th><th>How to prevent it</th></tr></thead><tbody><tr><td>too much water, canals that leak</td><td>no air at the roots, less harvest</td><td>line the canals, water less, change crops</td></tr><tr><td>flat land without a way out</td><td>salt comes up</td><td>drains</td></tr><tr><td>heavy rain</td><td>weeds, mosquitoes</td><td>pump ground water and use canal water together (conjunctive use)</td></tr></tbody></table>`],
["h",`How much water must the canal bring?`],
["d",`That's one field. How do you plan the water for a whole canal?`],
["v",`Engineers use two words. Delta is the total depth of water a crop needs over its whole season. Duty is how many hectares one cubic metre per second can serve. They are two ways of saying the same thing, and the number of days the canal runs for that crop, B, connects them.`],
["b",`Δ = 8.64 B/D`],
["v",`In 120 days, with a duty of 1500 hectares for each m³/s:`],
["b",`Δ = 8.64 B/D = (8.64 × 120)/1500 = 0.691 m, with B in days and D in hectares for each m³/s`],
["d",`Where does the 8.64 come from?`],
["v",`One m³/s running for one day is 86,400 m³. A hectare is 10,000 m². Divide and you get 8.64 metres of water over one hectare.`],
["b",`from class: a canal waters 1000 ha of rice, 140 days, delta 1.3 m: duty = (8.64 × 140)/1.3 = 930 ha for each m³/s
Q = (1000 ha)/(930 ha for each m³/s) = 1.075 m³/s`],
["b",`with wheat, 119 days, 0.5 m: duty = (8.64 × 119)/0.5 = 2056 ha for each m³/s
the same water serves 2056 × 1.075 = 2210 ha`],
["t",`<table><caption>When is the duty high?</caption><thead><tr><th>High duty</th><th>Low duty</th></tr></thead><tbody><tr><td>crop needs little water</td><td>rice, sugar cane</td></tr><tr><td>cool, damp, rainy</td><td>hot, dry, windy</td></tr><tr><td>level field, drip or furrows</td><td>wild flooding</td></tr><tr><td>clean water</td><td>salty water, because it needs washing</td></tr><tr><td>canal in clay or lined</td><td>canal in sand</td></tr></tbody></table>`],
["t",`<table><caption>Crop seasons in India</caption><thead><tr><th>Season</th><th>Months</th><th>Crops</th></tr></thead><tbody><tr><td>Kharif</td><td>April to September</td><td>rice, bajra, jowar, maize, cotton, groundnut</td></tr><tr><td>Rabi</td><td>October to March</td><td>wheat, gram, mustard, potato, barley</td></tr><tr><td>Zaid</td><td>March to June</td><td>vegetables, melons</td></tr><tr><td>All year</td><td>300 to 360 days</td><td>sugar cane</td></tr></tbody></table>`],
["t",`<table><caption>Words for the plan</caption><thead><tr><th>Word</th><th>Meaning</th></tr></thead><tbody><tr><td>Gross command area</td><td>all land that the canal could reach</td></tr><tr><td>Culturable command area</td><td>the part that can be farmed, about 80 %</td></tr><tr><td>Intensity of irrigation</td><td>share of it that's watered in a season. All seasons added can be more than 100 %</td></tr><tr><td>Base period</td><td>from the first watering to the last</td></tr><tr><td>Crop period</td><td>from sowing to harvest, a little longer</td></tr><tr><td>Paleo watering</td><td>before sowing, to make the soil soft</td></tr><tr><td>Kor watering</td><td>the first after the plants are a few cm high, the largest one</td></tr><tr><td>Time factor</td><td>days that the canal runs/days of the season</td></tr><tr><td>Capacity factor</td><td>average flow/flow it's built for</td></tr></tbody></table>`],
["d",`Is the duty the same everywhere along the canal?`],
["v",`No. Some water is lost on the way. So 1 m³/s measured at the field serves more land than 1 m³/s measured at the head of the canal, because at the head it still has losses ahead of it. Always ask where a duty was measured. If 25,000 hectares need water, the duty at the field is 1000 and 10 % is lost on the way:`],
["g",FIG.duty117,`The same water at the fields and at the head of the canal.`],
["v",`[[duty117]] shows it.`],
["b",`at the fields: area/duty = (25 000 ha)/(1000 ha for each m³/s) = 25 m³/s
at the head: Q = (25 m³/s)/(1 − 0.10) = 27.78 m³/s`],
["d",`Why divide by 0.9 and not multiply?`],
["v",`Because the canal has to start with more than the field needs. If you multiply, you get less at the head than at the field, and that can't be right.`],
["t",`<table><caption>Where does the water go?</caption><thead><tr><th>Efficiency</th><th>Compares</th><th>Lost</th></tr></thead><tbody><tr><td>Conveyance</td><td>water at the field/water let into the canal</td><td>seepage, evaporation</td></tr><tr><td>Application</td><td>water stored at the roots/water at the field</td><td>runs off the field, sinks too deep</td></tr><tr><td>Storage</td><td>water stored/water that was needed there</td><td>–</td></tr><tr><td>Distribution</td><td>1 − average deviation/average depth</td><td>uneven watering</td></tr><tr><td>Use</td><td>water that helped, also for washing out salt/water at the field</td><td>–</td></tr></tbody></table>`],
["b",`from class: 150 litres per second leave, 110 arrive: conveyance = 110/150 = 0.73 = 73 %
in 8 hours: 0.110 m³/s × 28 800 s = 3168 m³ arrive, 445 m³ run off
application = (3168 m³ − 445 m³)/(3168 m³) = 0.86 = 86 %`],
["b",`needed: 22 000 m² × 1.5 m of roots × 0.200 m of water for each metre × 0.50 = 3300 m³
stored: 3168 − 445 = 2723 m³
storage = (2723 m³)/(3300 m³) = 0.825 = 82.5 %`],
["b",`distribution = 1 − average deviation/average depth
1.5 m deep at the head and 1.1 m at the end: average 1.3 m, deviation 0.2 m
distribution = 1 − (0.2 m)/(1.3 m) = 0.85 = 85 %`],
["v",`And from the plant back to the canal, step by step:`],
["b",`CIR = consumptive use − useful rain
NIR = CIR + washing out + before sowing`],
["b",`FIR = NIR/application efficiency
GIR = FIR/conveyance efficiency`],
["b",`from class, November to February: use 24.8 cm, rain 10.9 cm
CIR = 24.8 cm − 10.9 cm = 13.9 cm
65 % stay in the field: FIR = (13.9 cm)/0.65 = 21.4 cm
70 % arrive there: GIR = (21.4 cm)/0.70 = 30.5 cm`],
["d",`And should the canal be sized for the average day?`],
["v",`For the busiest days. The first watering after sowing is the critical one, called the kor watering, and every farmer needs it in the same few weeks.`],
["b",`Q = area × depth/time
18 days = 18 × 86 400 s = 1 555 200 s
gram: 600 ha, 0.12 m: (6 000 000 m² × 0.12 m)/(1 555 200 s) = 0.463 m³/s
wheat: 1000 ha, 0.15 m: (10 000 000 m² × 0.15 m)/(1 555 200 s) = 0.965 m³/s
total: 0.463 + 0.965 = 1.428 m³/s`],
["v",`Add only the crops that stand in the field at the same time. And if the canal rests on some days, it must carry more on the others:`],
["b",`Q = area/duty, with the duty in hectares for each m³/s
from class: sugar cane: 900/580 = 1.55 m³/s
wheat: 750/1600 = 0.47 m³/s
bajra: 600/2000 = 0.30 m³/s`],
["b",`winter: 1.55 + 0.47 = 2.02 m³/s
summer: 1.55 + 0.30 = 1.85 m³/s
the larger one counts, 2.02 m³/s
the canal runs only 12 of 20 days, a share of 0.6: (2.02 m³/s)/0.6 = 3.37 m³/s
and on average it's only 0.8 full: (3.37 m³/s)/0.8 = 4.2 m³/s`],
["b",`a reservoir for 40 000 ha: water at the fields 30 170 ha·m, 20 % lost in the canal, 10 % in the lake
storage = (30 170 ha·m)/(0.8 × 0.9) = 41 900 ha·m`],
["h",`How does the soil stay good?`],
["v",`Don't grow the same crop every year. Peas and gram bring nitrogen into the soil, deep roots and shallow roots take from different depths. That's crop rotation. Mixed cropping is something else: two crops at the same time on one field. Farmers do it when the rain isn't sure, so that one of the two survives.`]
]);
NAGAR.sheet(11,7,[[`Irrigation depth`,`d_w = (γ_d/γ_w)d(F_c − m)`],[`Roots, from the porosity`,`γ_d/γ_w = n/F_c`],[`Days between waterings`,`(allowed depth)/(daily use)`],[`Time of watering`,`Q = A d/t`,`Q in m³/s, A in m², d in m, t in s`],[`Duty–delta`,`Δ = 8.64B/D`,`Δ in m, B in days, D in hectares for each m³/s`],[`Canal flow`,`Q = area/duty`,`area in hectares, duty in hectares for each m³/s, Q in m³/s`],[`Water needs`,`CIR = consumptive use − useful rain<br>NIR = CIR + washing out + before sowing<br>FIR = NIR/(application efficiency)<br>GIR = FIR/(conveyance efficiency)`],[`Even spreading`,`1 − (average deviation)/(average depth)`],[`Border strip`,`t = (y/f) ln[Q/(Q − f A)]<br>largest area: A = Q/f`,`Q in m³/h, A in m², f in m/h, y in m, t in h`],[`Distance of drains`,`S = 4K (b² − a²)/q`,`q in m³/s for each metre of drain, K in m/s, a, b and S in m`],[`SAR`,`SAR = Na/√[(Ca + Mg)/2], in milliequivalents`],[`Leaching share`,`(EC of the water)/(EC of the drain water)`]],[`How much and how often`,0,1,2,3,4,5,`Water needs, step by step`,6,7,[10],[7],`Strips and drains`,8,9,`Salt`,10,11,[3],[4],[5],`Seasons and ways to water`,[8],[1]]);
NAGAR.scene(11,7,{
talk:[
["n",`A wheat field lies below the canal. White patches of salt crunch under their feet.`],
["d",`Bhagavān, this farmer has more water than anyone else. The field is watered every week. How can a field with so much water be dying?`],
["v",`It is dying because of the water. The wheat used only part of it. The rest sank below the roots and filled the ground from underneath, until the water under the field was close to the surface. In the hot months that water climbed up, dried in the sun, and left its salt behind.`],
["d",`Then the farmer needed to know two things: how much water to give, and how many days to wait before giving it again.`],
["v",`Yes. And both can be worked out from the soil and the crop.`]
],
feeling:`<p>Soil can hold only a certain amount of water for a plant, between field capacity and the wilting point. Find that amount for the depth of the roots, and water again when half of it is used. Anything more sinks down, raises the water under the field, and brings salt to the surface. For a canal, duty and delta turn the need of the crop into a flow.</p>`,
voice:{who:`The salted field speaks`,text:`<p>They gave me water every week,<br>more than my wheat could ever drink.<br>It filled the ground beneath my feet<br>and nothing I could do but sink.</p><p>Then summer drew it up once more<br>and left me white with bitter salt.<br>Give what the roots have room to store,<br>and when they have it, call a halt.</p>`},
stops:`A crop uses only its consumptive use. Water beyond that goes below the roots and raises the water table. When the water table is close to the surface, the soil draws water up by capillarity. The water evaporates and the dissolved salt is left behind.`,
why:[`Above field capacity the water drains away, and below the wilting point the roots can't pull it out.`,`One m³/s for B days is 86,400 B m³. Spread over D hectares, that is 8.64 B/D metres.`,`At the field, the losses have already happened, so the same 1 m³/s can serve more land.`,`Drip irrigation brings water right to the roots, so very little is lost. About 90 % of it is used.`,`It compares sodium with calcium and magnesium. Too much sodium breaks up the soil's structure, and water can't pass through it.`,`The extra water raises the water table. Then water climbs to the surface, evaporates and leaves its salt.`],
mistakes:[`People leave out the 1.3. Then the field gets a quarter too little.`,`In (a) people multiply by 0.9. Then less flows at the head than at the field.`]
});
NAGAR.lesson(11,8,[
["h",`How fast should water move in an earthen canal?`],
["d",`If we dig a canal in sandy soil, can we choose any slope and width we like?`],
["v",`You can dig it as you like, but it won't stay that way. The river water carries silt. If the water is too slow, the silt drops and the canal fills up. If it is too fast, it cuts the bed and the banks. Somewhere between, it does neither.`],
["d",`How do I find that speed?`],
["v",`R. G. Kennedy measured canals in Punjab that had stayed the same for many years. He found that the right speed depends mostly on the depth.`],
["b",`V₀ = 0.55 m D^0.64, V₀ in m/s and D in metres; 0.55 and 0.64 come from Kennedy's measurements
V₀ = 0.55 × 1.0 × 2^0.64 = 0.86 m/s`],
["v",`D is the depth in metres. m is about 1 for the silt of those canals. It is a little more for coarser silt and a little less for finer silt.`],
["v",`Whirls that rise from the bed keep the silt floating. The deeper the water, the more speed you need for that. Here's how you design with it: guess the depth, get V₀, the area Q/V₀ and the width. Then calculate the speed that the slope really gives, by Kutter's or Manning's formula. If the two differ, change the depth.`],
["b",`from class: 50 m³/s, 1 in 4000, m = 1.1, sides ½ to 1, n = 0.023`],
["b",`try y = 2.5 m: V₀ = 0.55 × 1.1 × 2.5^0.64 = 1.09 m/s
A = Q/V₀ = (50 m³/s)/(1.09 m/s) = 45.9 m²
A = B y + 0.5 y², so B = (45.9 m² − 3.1 m²)/(2.5 m) = 17.1 m`],
["b",`P = 17.1 m + 2.236 × 2.5 m = 22.7 m
R = A/P = (45.9 m²)/(22.7 m) = 2.02 m
the slope gives V = (1/0.023) × 2.02^(2/3) × √(1/4000) = 1.10 m/s, a little more than V₀`],
["b",`try y = 2.7 m: V₀ = 1.142 m/s, B = 14.9 m, and the slope gives 1.136 m/s. Good enough`],
["v",`Try three speeds in [[silt]]: below, at and above 0.86 m/s.`],
["s",`silt`,`A canal 2 m deep.`],
["d",`That gives the speed, but it says nothing about how wide the canal should be.`],
["v",`That is the weakness of Kennedy's method. You have to try different widths yourself. Gerald Lacey went further. He said that a channel in its own silt will slowly shape itself until it is stable, and that its final width, depth and slope all depend on just two things: how much water it carries and how coarse its silt is. He called this state regime.`],
["h",`How do I design a canal by Lacey's method?`],
["v",`Take our main canal. It carries 30 m³/s, and the silt grains are 0.32 mm across. First find the silt factor f. Note that the grain size goes in millimetres.`],
["b",`f = 1.76 √d = 1.76 × √0.32 = 0.996`],
["v",`Then the speed, and from the speed the area.`],
["b",`V = (Q f²/140)^(1/6), Lacey's number from his canals, for Q in m³/s and V in m/s
Q = 30 m³/s: V = ((30 × 0.996²)/140)^(1/6) = 0.773 m/s
A = Q/V = (30 m³/s)/(0.773 m/s) = 38.8 m²`],
["v",`Then the wetted perimeter, which is the length of bed and sides that touches the water, and the hydraulic mean depth, which is the area divided by that perimeter.`],
["b",`P = 4.75 √Q = 4.75 × √30 = 26.0 m
R = 2.5 V²/f = (2.5 × 0.773²)/0.996 = 1.50 m
these are measured rules, with metres and seconds`],
["v",`And the slope.`],
["b",`S = f^(5/3)/(3340 Q^(1/6)) = 0.996^(5/3)/(3340 × 30^(1/6)) = 0.000169 = 1 in 5930`],
["g",FIG.lacey,`Lacey's wetted perimeter curve. To carry four times the water, a regime canal becomes only twice as wide.`],
["v",`This is Lacey's perimeter curve, [[lacey]]. The flow Q runs sideways and the wetted perimeter P upwards. It rises with √Q.`],
["d",`A fall of 1 m in almost 6 km! How can anyone build so gentle a slope?`],
["v",`With careful levelling. This is why canals follow the ridges and curve with the land. And it shows why a small mistake in levels can ruin a canal.`],
["d",`How do I know the calculation is right?`],
["v",`Check R in two ways. 38.8 m² divided by 26.0 m is 1.49 m, and the formula gave 1.50 m. They agree.`],
["b",`to get bed width and depth, with sides ½ to 1: P = B + 2.236 y, A = (B + 0.5 y) y`],
["d",`For our canal I have A = 38.8 m² and P = 26.0 m. Two equations, two unknowns.`],
["b",`B = 26.0 − 2.236 y, put into A, in metres: 26.0 y − 1.736 y² = 38.8
y = 1.68 m
B = 26.0 m − 2.236 × 1.68 m = 22.2 m`],
["g",FIG.regime118,`The main canal after Lacey, 30 m³/s. The height is drawn 3 times too large.`],
["v",`That's the canal in [[regime118]].`],
["b",`from class: 35 m³/s, f = 0.9: V = 0.766 m/s, A = 45.7 m², P = 28.1 m, y = 1.83 m, B = 24.0 m, S = 1 in 7200`],
["b",`Lacey's own flow formula: V = 10.8 R^(2/3) S^(1/3)`],
["t",`<table><caption>Lacey's three kinds of regime</caption><thead><tr><th>Kind</th><th>Meaning</th></tr></thead><tbody><tr><td>True regime</td><td>steady flow, steady silt, the canal runs in the same loose sand that it carries. Hardly ever quite true</td></tr><tr><td>Initial regime</td><td>only the slope has adjusted, stiff banks hold the width. The formulas don't fit</td></tr><tr><td>Final regime</td><td>width, depth and slope have all adjusted. Half an ellipse, flat for coarse silt, narrow for fine</td></tr></tbody></table>`],
["t",`<table><caption>Kennedy and Lacey</caption><thead><tr><th>Question</th><th>Kennedy</th><th>Lacey</th></tr></thead><tbody><tr><td>Whirls come from</td><td>the bed only</td><td>bed and sides</td></tr><tr><td>Shape</td><td>trapezium, you choose the width</td><td>width follows from Q</td></tr><tr><td>Slope</td><td>you choose it</td><td>follows from Q and f</td></tr><tr><td>Silt</td><td>m, guessed</td><td>f from the grain size</td></tr><tr><td>Speed on the slope</td><td>Kutter</td><td>own formula</td></tr><tr><td>Weak point</td><td>many answers, only for canals like those in Punjab</td><td>ignores how much silt there is</td></tr></tbody></table>`],
["h",`What makes a grain of sand start to move?`],
["d",`You keep saying the water cuts the bed. What is actually happening there?`],
["v",`The flowing water drags on the bed. This drag on each square metre is the bed shear stress. A grain stays where it is as long as its weight is enough to resist the drag. A. Shields compared the two and found that coarse grains start to move when the ratio reaches about 0.056.`],
["b",`τ₀/[(γ_s − γ) d] ≈ 0.056
pull of the water on 1 m² divided by the weight of a grain layer under water. Above 0.056 the grains begin to roll (Shields, for rough beds)`],
["v",`The drag on the bed is γ R S. For sand and gravel the ratio 0.056 gives a handy rule for grains above 6 mm: d = 11 R S. On the sides the drag is only three quarters as large, but the grains there also want to roll down:`],
["b",`resistance on a side slope θ: τ_c √(1 − sin²θ/sin²φ)`],
["b",`from class: 6 mm grains, φ = 40°, sides 1.5 to 1 (33.7°), S = 1 in 5000`],
["b",`a grain of d stays if d is at least 11 R S (Shields), so R = d/(11 S)
bed: R = (0.006 m × 5000)/11 = 2.73 m
sides: they bear √(1 − sin² 33.7°/sin² 40°) = 0.505 of it, and get 0.75 of the pull: R = 2.73 m × 0.505/0.75 = 1.84 m. The sides decide`],
["b",`B = 5 m: y = 3.07 m, n = 0.025: V = 0.85 m/s, Q = 25.1 m³/s`],
["v",`The sand travels in two ways. Bed load rolls and hops along the bottom. Suspended load floats. And as the water gets faster, the bed changes its face, from left to right in [[bed118]].`],
["g",FIG.bed118,`Bed forms (ripples, dunes, plane bed, antidunes). The bed of a sandy canal while the water gets faster.`],
["h",`How do we stop the leak?`],
["g",FIG.seepcanal,`Water leaks down from the bed until the water table has risen to the fields.`],
["v",`[[seepcanal]] shows where the lost water goes. The water table has come up into the field, though nobody watered it.`],
["d",`Would it be enough to line the canal?`],
["v",`Lining stops most of it. Use concrete, tiles, bricks or a plastic sheet with a cover on top. But the water that has already collected under the fields has nowhere to go. So you also dig drains beside the canal to take it away.`],
["d",`Lining 20 km of canal will cost a great deal. How would I convince the town that it's worth it?`],
["v",`Count what it saves. The water that no longer leaks can serve more fields. The drowned land can be farmed again. Water can also run faster on a lined surface without cutting it, so for the same flow you need a smaller canal, and every year less has to be spent on cleaning and repairs. Add these up over its life and compare them with the cost.`],
["d",`Does lining ever do harm?`],
["v",`Sometimes the leak was filling people's wells. And if the water table outside is high when you empty the canal, the water can push the lining up and crack it. So you leave small drainage holes or put a drain behind it.`],
["h",`How do I design a lined canal?`],
["v",`Look at the two shapes in [[lined118]]. The corners are rounded, because silt collects in sharp ones. Up to about 55 m³/s it's a triangle with a round bottom, above that a trapezium. With θ, the angle of the sides, in radians:`],
["g",FIG.lined118,`The two standard shapes of a lined canal.`],
["b",`triangle: A = y² (θ + cot θ), P = 2y (θ + cot θ), so R = y/2`],
["b",`trapezium: A = B y + y² (θ + cot θ), P = B + 2y (θ + cot θ)`],
["b",`from class: 15 m³/s, 1 in 9000, n = 0.015, sides 1.5 to 1: θ = 0.588, θ + cot θ = 2.088`],
["b",`Q = (1/n) A R^(2/3) S^½ with A = 2.088 y², R = y/2
in metres and seconds: 15 = (1/0.015) × 2.088 y² × (y/2)^(2/3) × (1/9000)^½, so y = 2.84 m
with 0.75 m of freeboard: 2.84 m + 0.75 m = 3.6 m`],
["t",`<table><caption>Fastest water a lining bears</caption><thead><tr><th>Concrete</th><th>Burnt clay tiles</th><th>Boulders</th></tr></thead><tbody><tr><td>2.0 to 2.5 m/s</td><td>1.8 m/s</td><td>1.5 m/s</td></tr></tbody></table>`],
["t",`<table><caption>Freeboard</caption><thead><tr><th>Flow in m³/s</th><th>above 10</th><th>5 to 10</th><th>1 to 5</th><th>below 1</th></tr></thead><tbody><tr><td>Freeboard</td><td>0.75 m</td><td>0.60 m</td><td>0.50 m</td><td>0.30 m</td></tr></tbody></table>`],
["v",`And is it worth it? Compare the money for one year:`],
["b",`gain = water saved × its price + repairs saved
cost = C/n + (C/2) × interest`],
["b",`from class, 1 km: leak 3.3 falls to 0.01 m³/s for each million m², the wet edge from 18.8 to 18.5 m, 350 000 rupees for 1 m³/s
lost before: 3.3 m³/s × (18.8 m × 1000 m)/(1 000 000 m²) = 0.0620 m³/s
lost after: 0.01 m³/s × (18.5 m × 1000 m)/(1 000 000 m²) = 0.0002 m³/s
saved: 0.0619 m³/s, worth 0.0619 × 350 000 = 21 650 rupees a year
with 752 rupees saved on repairs: 22 400 rupees a year`],
["b",`lining 333 000 rupees, 40 years, 8 %: paid back each year = (333 000 rupees)/40 = 8325 rupees
interest on half of it = 0.08 × 166 500 rupees = 13 320 rupees
cost = 8325 + 13 320 = 21 645 rupees a year
gain/cost = 22 400/21 645 = 1.03, just worth it`],
["h",`What does a canal meet on its way?`],
["v",`It meets land that falls faster than it does, farmers who want water, and rivers that cross its path. For each there's a structure.`],
["v",`Falls first. Where the ground drops quickly, the canal would hang in the air on a high bank. So you let it fall in one place and kill the energy there.`],
["t",`<table><caption>Canal falls</caption><thead><tr><th>Fall</th><th>What it looks like</th></tr></thead><tbody><tr><td>Ogee</td><td>smooth curve, little energy killed</td></tr><tr><td>Rapid</td><td>long gentle slope of stones, costly</td></tr><tr><td>Notch fall</td><td>several notches in a wall, keeps the depth above it at every flow</td></tr><tr><td>Vertical drop (Sarda)</td><td>wall with a pool of water behind it, for small drops</td></tr><tr><td>Straight glacis</td><td>slope of 2 to 1, a hydraulic jump forms at its foot. The usual one today</td></tr><tr><td>Baffle fall (Inglis)</td><td>glacis with a low wall that holds the jump in place</td></tr></tbody></table>`],
["v",`The opening through which a farmer's ditch gets its water is the outlet. It should be strong, cheap, have no moving parts that somebody can play with, and take its fair share of silt.`],
["t",`<table><caption>Outlets</caption><thead><tr><th>Kind</th><th>Flow depends on</th><th>Example</th></tr></thead><tbody><tr><td>Non-modular</td><td>water level in the canal and in the ditch</td><td>a pipe below water</td></tr><tr><td>Semi-modular</td><td>only the level in the canal</td><td>pipe that ends in the air, open flume</td></tr><tr><td>Modular</td><td>neither, always the same</td><td>Gibb's module</td></tr></tbody></table>`],
["b",`flexibility = (change of the outlet's flow in %)/(change of the canal's flow in %)`],
["v",`If it's 1, a shortage is shared fairly. Above 1, the head takes too much when there's plenty.`],
["g",FIG.cross118,`Four ways for a canal and a stream to cross.`],
["t",`<table><caption>Where a canal crosses a stream</caption><thead><tr><th>Work</th><th>Which is on top</th><th>When</th></tr></thead><tbody><tr><td>Aqueduct</td><td>canal, the stream runs freely below</td><td>stream bed lies well below the canal</td></tr><tr><td>Syphon aqueduct</td><td>canal, the stream is pressed through below</td><td>high flood would touch the canal</td></tr><tr><td>Super-passage</td><td>stream, the canal runs freely below</td><td>stream lies well above</td></tr><tr><td>Canal syphon</td><td>stream, the canal dips under it</td><td>stream only a little above</td></tr><tr><td>Level crossing</td><td>same height, with gates</td><td>large canal and river that carry water at different times</td></tr><tr><td>Inlet and outlet</td><td>the stream just runs in, and out further down</td><td>small stream with little silt</td></tr></tbody></table>`],
["v",`Compare the four in [[cross118]]. If you can choose, take the aqueduct. You can walk to it and repair it, and floods pass below. [[g-aqueduct]] is a famous one.`],
["p",`g-aqueduct`,`The Mathur aqueduct in Tamil Nadu. The canal runs along the top, high above the valley.`]
]);
NAGAR.sheet(11,8,[[`Kennedy`,`V_0 = 0.55mD^0.64`,`V₀ in m/s, D in m`],[`Lacey, silt factor`,`f = 1.76 √d, d in mm`,`d in mm`],[`Lacey velocity`,`V = (Q f²/140)^(1/6)`,`V in m/s, Q in m³/s`],[`Lacey, hydraulic radius`,`R = 2.5 V²/f`,`R in m, V in m/s`],[`Lacey perimeter`,`P = 4.75√Q`,`P in m, Q in m³/s`],[`Lacey slope`,`S = f^(5/3)/(3340 Q^(1/6))`,`Q in m³/s`],[`Lacey, flow formula`,`V = 10.8 R^(2/3) S^(1/3)`,`V in m/s, R in m`],[`Grain that stays (Shields)`,`d ≥ 11 R S`,`d and R in the same unit`],[`Lined triangle`,`A = y² (θ + cot θ)<br>P = 2y (θ + cot θ)<br>R = y/2`],[`Lined trapezium`,`A = B y + y² (θ + cot θ)<br>P = B + 2y (θ + cot θ)`],[`Lining, cost for a year`,`C/n + (C/2) × interest`],[`Flexibility of an outlet`,`F = (dq/q)/(dQ/Q)`]],[`Kennedy`,0,`Lacey`,1,2,3,4,5,6,[1],`Grains at the bed`,7,`Lined canal`,8,9,10,[2],[3],`Outlets, falls and crossings`,11,[5],[4],[6]]);
NAGAR.scene(11,8,{
talk:[
["n",`Reeds grow where there should be wheat. Beside them an earthen canal runs full to the brim.`],
["d",`Bhagavān, these fields are not low-lying, and nobody is watering them. Why are they under water?`],
["v",`The canal is watering them. It is cut through sand, and it has no lining. Water leaks through its bed and sides day and night, and the ground beside it has filled up.`],
["d",`So the fields here drown, and the farmers at the far end tell us the canal runs dry before it reaches them.`],
["v",`It is the same water. What leaks out here never gets there. There are two things to learn from this canal: how to give it a shape that lasts, and how to stop it from leaking.`]
],
feeling:`<p>In an earthen canal, slow water drops its silt and fast water cuts the banks. Kennedy gives the right speed for a depth, and Lacey gives the whole shape from the flow and the size of the silt. An unlined canal in sand also leaks, and the fields beside it fill with water. Line the canal, and dig drains to take away what has already collected.</p>`,
voice:{who:`The earthen canal speaks`,text:`<p>I set out full, I set out fast,<br>to reach the fields at the far end.<br>But through my bed of sand I passed<br>more than I ever meant to spend.</p><p>Beside me now the farmers drown,<br>and at my tail the land is dry.<br>So line my bed, and drain it down,<br>and there'll be water to supply.</p>`},
stops:`The leak follows Darcy's law. It grows with the permeability of the soil and the height of the water in the canal above the water table. A lining works because its permeability is very much lower than that of sand.`,
why:[`Lacey found the silt factor from the average grain size in millimetres.`,`The wetted perimeter depends only on the discharge. The silt changes the speed, the depth and the slope.`,`m compares the actual critical speed with the one for Kennedy's own silt.`,`The leaked water fills the ground until the water table reaches the roots.`,`Antidunes appear when the flow is fast, with a Froude number near 1 or above.`,`The lining protects the soil, so fast water can't wash it away.`],
mistakes:[`People put d in metres. Then f is 30 times too small.`,`People take the width for D. It's the depth.`]
});
NAGAR.lesson(11,9,[
["h",`What does the water do under the weir?`],
["v",`A weir is a low wall across the river that raises the water so that it can flow into a canal. Behind it there is a floor, because the falling water would otherwise dig a hole.`],
["g",FIG.weirseep,`Seepage path under a weir floor. Water enters the sand on the left, passes under the floor, and comes out on the right.`],
["v",`Follow the blue lines in [[weirseep]]. As it moves through the sand the water loses push bit by bit. Two things can go wrong. Where it comes out, it can lift the sand grains and carry them away. This is called piping, because a tunnel grows backwards under the weir. And under the floor, the push that is still left presses the floor upward. This is uplift.`],
["d",`Which of the two broke this one?`],
["v",`Both. The bubbling sand is piping, and the lifted slab is uplift. [[FEBXtJ2zhjI]] shows such a boil. In [[piping]] you can watch the tunnel grow, first without a cut-off wall and then with one.`],
["s",`piping`,`The weir without and with a cut-off wall.`],
["y",`FEBXtJ2zhjI`,`A real sand boil below a dam (1 minute).`],
["h",`How long must the path be?`],
["d",`How do I know whether a floor is long enough?`],
["v",`W. G. Bligh gave the first rule in 1910. He assumed that the water creeps along the underside of the floor, down and up around each cut-off wall, and loses push evenly along the way. The finer the sand, the longer the path has to be.`],
["b",`L = C H = 12 × 4 m = 48 m`],
["v",`C is 12 for coarse sand and 18 for fine sand. H is the difference in water level, 4 m. This floor is 30 m long, with a 3 m deep cut-off wall at the far end. The water goes down one side of it and up the other.`],
["t",`<table><caption>Creep numbers</caption><thead><tr><th>Soil</th><th>Bligh</th><th>Lane</th></tr></thead><tbody><tr><td>Fine sand</td><td>15 to 18</td><td>7 to 8.5</td></tr><tr><td>Coarse sand</td><td>12</td><td>5</td></tr><tr><td>Gravel and sand</td><td>5 to 9</td><td>3 to 3.5</td></tr></tbody></table>`],
["b",`path available = floor + 2 × cut-off = 30 m + 2 × 3 m = 36 m, less than 48 m → not safe`],
["d",`Why do we count the cut-off twice?`],
["v",`Because the water travels down one face and up the other, 3 m each.`],
["d",`Then I can repair it. Twelve metres are missing. A second cut-off wall of 6 m at the front end would bring them.`],
["b",`path = floor + 2 × each cut-off = 30 m + 2 × 3 m + 2 × 6 m = 48 m, just enough after Bligh`],
["d",`A path down is surely harder for water than one along the floor. Concrete can settle and leave a gap under it, but a wall driven into the ground is held tight on both sides.`],
["v",`You are right, and that is what E. W. Lane argued. He counted the horizontal path at only one third. But both of them are rules of thumb. A. N. Khosla worked out the actual flow.`],
["h",`What did Khosla find?`],
["v",`That the push is not lost evenly. What decides the danger is how steeply it drops just where the water comes out of the sand. He called this the exit gradient. It depends on the head H, the depth d of the last cut-off, and the length b of the floor compared with that depth.`],
["b",`GE = (H/d) × 1/(π√λ)
λ = [1 + √(1 + α²)]/2
α = b/d`],
["b",`H = 4 m, d = 3 m, b = 30 m
α = b/d = (30 m)/(3 m) = 10
λ = [1 + √(1 + 10²)]/2 = 5.525, and √λ = 2.351
H/d = (4 m)/(3 m) = 1.333
G_E = 1.333/(π × 2.351) = 0.181`],
["d",`What should it be?`],
["v",`Sand starts to float when the gradient is about 1. But nobody goes near that, because ground is never uniform and failure is sudden. For coarse sand we stay below 1/5 to 1/6. Taking 1/6, which is 0.167, this weir fails.`],
["v",`Khosla also calculated how much push is left at the corners of the floor. With the last cut-off, E is where the floor meets it, D its lower tip, C the outside:`],
["g",FIG.khosla119,`The key points of Khosla under a floor with two cut-offs. The numbers are the share of the 4 m of head that's left there.`],
["v",`[[khosla119]] shows where the points lie.`],
["b",`φ_E = (1/π) cos⁻¹[(λ − 2)/λ]
φ_D = (1/π) cos⁻¹[(λ − 1)/λ]
φ_C = 0`],
["b",`for a cut-off at the front end it's the mirror image: φ_C1 = 1 − φ_E, φ_D1 = 1 − φ_D, φ_E1 = 1`],
["b",`from class: floor 57 m, H = 4 m, front cut-off 6 m, back 10 m`],
["b",`back: α = (57 m)/(10 m) = 5.7, λ = 3.39
φ_E = 0.365, so 0.365 × 4 m = 1.46 m are left
φ_D = 0.25, so 0.25 × 4 m = 1.0 m is left
G_E = 0.4/(π × 1.842) = 0.069, with H/d = 4/10 = 0.4`],
["b",`front: α = (57 m)/(6 m) = 9.5, λ = 5.28
φ_D1 = 0.80, so 0.80 × 4 m = 3.2 m
φ_C1 = 0.71, so 0.71 × 4 m = 2.85 m`],
["v",`For a real weir you correct three things: the thickness of the floor, the cut-offs that disturb each other, and floors that slope.`],
["d",`What happens if there is no cut-off at the end at all?`],
["v",`Then d is zero and the formula gives an endless gradient. The sand at the edge of the floor will always be carried away, however long the floor is. So a cut-off at the downstream end is never optional.`],
["d",`To repair it, should I make the floor longer or the cut-off deeper?`],
["v",`Either one helps. Try both. With a floor of 37 m and the same cut-off, the gradient comes down to 0.164. With the same floor and a 3.6 m cut-off, it also comes down to 0.164. Adding 0.6 m to the wall does the same work as adding 7 m of concrete floor.`],
["h",`How thick should the floor be?`],
["d",`And the slab that lifted?`],
["v",`It must be heavy enough to hold down the push that is left below it. Say that at some point the water under the floor still has a head of h. The concrete is G times as heavy as water, but it lies in water, so only G − 1 counts.`],
["b",`t = h/(G − 1)`],
["v",`In practice you take a third more, t = (4/3) h/(G − 1), because the head under a real floor is never known exactly, and a floor that lifts once is broken.`],
["v",`Say 2 m of head are left and the concrete has G = 2.4:`],
["b",`t = h/(G − 1) = (2 m)/(2.4 − 1) = 1.43 m of concrete`],
["d",`So the floor should be thicker near the weir, where more push is left, and can be thinner towards the end.`],
["v",`Yes. In practice you also add something for safety.`],
["h",`What else belongs to the headworks?`],
["d",`This is called a diversion weir. How does the water get from here into the canal without taking the sand with it?`],
["v",`Next to the canal's gate there is a part of the weir with low gates, called undersluices. A wall, the divide wall, makes a quiet pocket of water in front of the canal. Sand settles in that pocket, and from time to time you open the low gates and flush it down the river. Find all the parts in [[head119]]. The canal gate takes only the clearer water from the top.`],
["g",FIG.head119,`A diversion headworks from above.`],
["t",`<table><caption>Parts of a headworks</caption><thead><tr><th>Part</th><th>What it does</th></tr></thead><tbody><tr><td>Weir or barrage</td><td>raises the water</td></tr><tr><td>Undersluices</td><td>low gates, wash out the sand in front of the canal</td></tr><tr><td>Divide wall</td><td>keeps this pocket quiet</td></tr><tr><td>Fish ladder</td><td>steps of water, so that fish can swim up</td></tr><tr><td>Canal head regulator</td><td>gates that decide how much goes into the canal</td></tr><tr><td>Silt excluder</td><td>tunnels in the river bed in front of the canal, take the sandy water at the bottom</td></tr><tr><td>Silt ejector</td><td>the same, but in the canal behind the gates</td></tr><tr><td>Guide banks</td><td>lead the river straight at the weir</td></tr></tbody></table>`],
["p",`g-barrage`,`A barrage. It does the same work as a weir, but with gates, so the water level can be controlled.`],
["d",`When would I choose a barrage over a weir?`],
["v",`When the river has big floods. [[g-barrage]] shows one. A weir always stands in the way, and in a flood it raises the water upstream. The gates of a barrage can be lifted to let the flood through. It costs more, but the land upstream stays safe.`]
]);
NAGAR.sheet(11,9,[[`Bligh`,`L = C H`],[`Floor thickness`,`t = h/(G − 1)<br>in practice: (4/3) h/(G − 1)`],[`Khosla, λ`,`λ = [1 + √(1 + α²)]/2<br>α = b/d`],[`Khosla exit gradient`,`G_E = (H/d)/(π√λ)`],[`Khosla, cut-off at the end`,`φ_E = (1/π) cos⁻¹[(λ − 2)/λ]<br>φ_D = (1/π) cos⁻¹[(λ − 1)/λ]`],[`Khosla, cut-off at the front`,`φ_C1 = 1 − φ_E<br>φ_D1 = 1 − φ_D`]],[`Creep`,0,[0],`Floor`,1,`Khosla`,2,3,4,5]);
NAGAR.scene(11,9,{
talk:[
["n",`Below the old weir, small fountains of sand bubble up through cracks in the floor. One slab has lifted and broken.`],
["d",`Bhagavān, the water in front of this weir is held back by a wall. This floor is behind the wall, on the dry side. How did water get under it with enough force to break concrete?`],
["v",`It went through the sand below the weir. The river stands 4 m higher on one side than on the other. Sand is full of tiny gaps, so water is always being pushed through from the high side to the low side.`],
["d",`Then the concrete never stopped the water completely. It only forced it to take a longer way round.`],
["v",`That's a good way to see it. And if the way is long enough, the water arrives with so little push that it does no harm. Here it was too short.`]
],
feeling:`<p>Water always finds its way under a weir on sand. If the path is too short, the water comes out with enough push to carry the sand away, and it presses the floor up from below. Make the path long enough, put a deep cut-off at the downstream end, and make the floor heavy enough to stay down.</p>`,
voice:{who:`The weir floor speaks`,text:`<p>The river could not pass my wall,<br>so underneath my feet it crept.<br>It took my sand, a little at all<br>the hours in which the village slept.</p><p>It pushed me up, and I was thin,<br>I had no weight to hold me low.<br>Dig deep the wall that keeps it in<br>and lay me thick, and I'll not go.</p>`},
stops:`The sand boiled because the water coming up pushed harder than the weight of the sand in water could resist. The limit is a gradient of about 1. Under the floor, the slab lifted because the pressure below it was more than its own weight.`,
why:[`Bligh assumed that the same amount of push is lost in every metre of the path. This makes the sum simple, but it isn't quite true.`,`Both raise the water level, but a barrage does it with gates that can be opened in a flood.`,`The exit gradient contains H/d, so a deeper cut-off brings it down directly.`,`A horizontal floor may lose contact with the soil below it, so Lane trusted the horizontal path only one third as much as the vertical one.`,`In a super-passage the drain goes over the canal. In an aqueduct the canal goes over the drain.`,`The cut-off makes the water go deeper before it comes out, so it comes out more gently.`],
mistakes:[`People make the floor longer and longer. Without a cut-off at the end the sand still boils.`]
});
NAGAR.lesson(11,10,[
["h",`What forces act on the dam?`],
["g",FIG.damforces,`Free body diagram of a gravity dam. The three main forces. Waves, silt and earthquakes add to them.`],
["v",`Begin with the push of the lake, on the left in [[damforces]]. The deeper you go, the harder the water pushes. At the surface it is zero, and at depth H it is γw × H. The total for each metre of the dam's length is the area of that triangle, and it acts at a third of the height from the bottom.`],
["b",`P = ½ γw H² = ½ × 9.81 kN/m³ × (60 m)² = 17 658 kN for each metre of the dam`],
["d",`Does it matter how long the lake is behind the dam? A lake of 10 km must push harder than one of 100 m.`],
["v",`It makes no difference. Only the depth counts. A thin sheet of water 60 m deep would push just as hard.`],
["v",`The weight of the dam works against it. Then there is uplift, the water under the base. At the heel, next to the lake, its pressure is the full γwH, and at the toe it is zero if there is no water on that side.`],
["v",`With water of the depth h at the toe, it's γ_w h there. A line of drains near the heel makes the pressure drop at once to:`],
["b",`γ_w [h + (H − h)/3]`],
["t",`<table><caption>Other forces</caption><thead><tr><th>Force</th><th>Size for each metre</th><th>Acts</th></tr></thead><tbody><tr><td>Silt of the height h_s</td><td>½ K_a γ′ h_s²</td><td>h_s/3 above the base</td></tr><tr><td>Waves</td><td>2 γ_w h_w²</td><td>⅜ h_w above the lake</td></tr><tr><td>Ice</td><td>about 250 to 500 kN on each m² that it touches</td><td>at the water level</td></tr><tr><td>Wind</td><td>1 to 1.5 kN/m²</td><td>often ignored</td></tr><tr><td>Earthquake on the dam</td><td>k_h × W sideways, k_v × W up or down</td><td>at the centre</td></tr><tr><td>Earthquake on the water</td><td>0.555 k_h γ_w H² (von Kármán)</td><td>0.424 H above the base</td></tr></tbody></table>`],
["b",`wave height: h_w = 0.032 √(V F) + 0.763 − 0.271 F^¼, for a lake up to 32 km long; beyond that only the first part`],
["b",`120 km/h over 20 km: h_w = 1.57 + 0.76 − 0.57 = 1.76 m
push = 2 γ_w h_w² = 2 × 9.81 kN/m³ × (1.76 m)² = 61 kN on each metre`],
["v",`On my board the power is ¾. That gives a negative wave here. D. A. Molitor's formula has ¼.`],
["d",`When is the earthquake worst?`],
["v",`With a full lake, when the ground jerks towards the lake. Then the dam wants to stay behind and leans towards the valley, just where the water pushes it. And when the ground drops, because then the dam weighs less.`],
["h",`How can a gravity dam fail?`],
["d",`Will it fall over like a wall?`],
["v",`Play the four parts of [[damfails]]. It could tip over about its toe, or slide along the ground, or be crushed at the toe. But there is something that comes before tipping. Put all the forces together into one, and see where it passes through the base. If it passes through the middle third, the whole base is pressed down. If it goes past that, the heel starts to lift.`],
["d",`What is so bad about the heel lifting a little?`],
["v",`Masonry is weak in tension, so it cracks there. Water at full pressure enters the crack and pushes up over a larger area. Then the force moves further out, and the crack gets longer. It can continue until the dam goes. So in design we allow no tension at the heel.`],
["s",`damfails`,`Four ways in which a gravity dam can fail. The movements are drawn much larger than they are.`],
["v",`In numbers, with ΣV the sum of all upright forces, ΣH the sideways ones, and e the distance of their crossing point from the middle:`],
["b",`sliding: μ ΣV/ΣH, at least 1
with the grip of the rock: (μ ΣV + B q)/ΣH, at least 3 to 4`],
["b",`tipping: holding moments/tipping moments, at least 1.5`],
["b",`stress at the toe: (ΣV/B)(1 + 6e/B)
at the heel: (ΣV/B)(1 − 6e/B), not below zero, so e ≤ B/6`],
["b",`along the slanted face it's larger: σ₁ = σ_toe sec²α − p tan²α
shear: τ = (σ_toe − p) tan α`],
["v",`α is the angle of the back face to the upright, p the water pressure at the toe. One whole dam from class: 84 m high, 80 m of water, base 56 m, top 6 m, 6 m of water at the toe, drains 8 m from the heel, concrete 23.5 kN/m³.`],
["g",FIG.class1110,`The class dam with its forces, for 1 m of its length. ΣV and ΣH meet the base 18.1 m from the toe, just outside the middle third.`],
["v",`Go through the forces of [[class1110]] one by one, for 1 m of the dam. The lever arm is the distance from the toe. Moments that hold the dam are plus, those that tip it are minus.`],
["t",`<table><caption>The forces on the class dam, for 1 m of its length</caption><thead><tr><th>Force</th><th>How</th><th>kN</th><th>Lever arm, m</th><th>Moment, kN·m</th></tr></thead><tbody><tr><td>Upright part, 6 m wide</td><td>6 × 84 × 23.5</td><td>11 844 down</td><td>53</td><td>+627 700</td></tr><tr><td>Slanted part, a triangle</td><td>½ × 50 × 75 × 23.5</td><td>44 063 down</td><td>33.3</td><td>+1 468 800</td></tr><tr><td>Water on the back slope</td><td>½ × 4 × 6 × 9.81</td><td>118 down</td><td>1.3</td><td>+200</td></tr><tr><td>Uplift</td><td>80 m at the heel, 30.7 m at the drains, 6 m at the toe</td><td>12 976 up</td><td>37.1</td><td>−482 100</td></tr><tr><td>Push of the lake</td><td>½ × 9.81 × 80²</td><td>31 392 sideways</td><td>26.7</td><td>−837 100</td></tr><tr><td>Push of the water at the toe</td><td>½ × 9.81 × 6²</td><td>177 sideways</td><td>2</td><td>+400</td></tr></tbody></table>`],
["b",`uplift at the drains = 6 m + (80 m − 6 m)/3 = 30.7 m of water, because the drains take away two thirds of the difference`],
["b",`ΣV = 11 844 + 44 063 + 118 − 12 976 = 43 049 kN, about 43 000
ΣM = 627 700 + 1 468 800 + 200 − 482 100 − 837 100 + 400 = 777 900 kN·m`],
["b",`the forces meet the base at ΣM/ΣV = (777 900 kN·m)/(43 049 kN) = 18.1 m from the toe
the middle is at (56 m)/2 = 28 m, so e = 28 m − 18.1 m = 9.9 m`],
["b",`B/6 = (56 m)/6 = 9.33 m. So 9.9 m is a little too far`],
["b",`ΣV/B = (43 000 kN)/(56 m) = 768 kN/m² for 1 m of the dam
6e/B = (6 × 9.93 m)/(56 m) = 1.064
toe: 768 kN/m² × (1 + 1.064) = 1587 kN/m²
heel: 768 kN/m² × (1 − 1.064) = −49 kN/m², a small pull`],
["b",`tan α = (50 m)/(75 m) = 0.667, so tan² α = 0.444 and sec² α = 1.444
p = 9.81 kN/m³ × 6 m = 58.9 kN/m²
σ₁ = 1587 kN/m² × 1.444 − 58.9 kN/m² × 0.444 = 2266 kN/m²`],
["v",`When the lake is empty, a simple triangle is just the other way round: all the stress is at the heel, 2W/B, and nothing at the toe.`],
["h",`How wide must the base be?`],
["v",`Take the simplest shape, a triangle with its upright side facing the water. Let Sc be how many times heavier the masonry is than water, and c the share of the uplift that acts: 1 if the drains don't work at all, 0 if there is no uplift. Setting the force exactly at the edge of the middle third gives:`],
["b",`B = H/√(Sc − c)`],
["b",`H = 60 m, S_c = 2.4
no uplift, c = 0: B = (60 m)/√2.4 = 38.7 m
full uplift, c = 1: B = (60 m)/√(2.4 − 1) = 50.7 m`],
["d",`So with blocked drains, the same dam needs 12 m more at its base.`],
["v",`Yes. And this dam can't grow. If it was built for working drains, it has been less safe than its designers intended ever since they were blocked.`],
["d",`And sliding?`],
["v",`The friction under the base must be more than the push. If the friction coefficient μ is 0.7:`],
["b",`B = H/[μ(Sc − c)] = (60 m)/(0.7 × 1.4) = 61.2 m`],
["d",`That is more than the width for tension. So is sliding the real danger?`],
["v",`If you count on friction alone, yes. Real dams are also bonded to the rock and have steps cut into it, and this adds shear strength. When you count that too, the base can be narrower, but you ask for a larger factor of safety.`],
["h",`How high can such a dam be?`],
["d",`Could I build the same triangle 200 m high?`],
["v",`Not with the same stone. At the toe the stress grows with the height, and at some point the stone would be crushed. For this shape the limit is:`],
["b",`H = f/[γ_w (S_c + 1)], f is the stress that the stone may have, here 3000 kN/m²
H = (3000 kN/m²)/(9.81 kN/m³ × 3.4) = 89.9 m`],
["v",`f is the stress you allow, here 3000 kN/m². A dam lower than this is called a low dam, and the simple triangle is enough. A higher one has to be made wider near the bottom than the triangle would be.`],
["b",`largest stress in the triangle: γ_w H (S_c − c + 1)
shear at the toe: γ_w H √(S_c − c)`],
["b",`from class: S_c = 2.5, no uplift, 3.87 N/mm² = 3870 kN/m² allowed: H = (3870 kN/m²)/(9.81 kN/m³ × 3.5) = 113 m`],
["v",`The formula above, with S_c + 1, leaves out the uplift. That's the safe side for the stress.`],
["h",`What should be done here?`],
["d",`If you were in charge of this dam, where would you start?`],
["v",`With the drains. Clean them, and measure the water pressure under the base. It is the cheapest work and it takes away the most danger. Good drains bring the uplift beyond them down to about a third.`],
["v",`Then the spillway, which is the part that lets flood water pass. Water has gone over the top twice. It falls on the ground at the toe and digs it away. The spillway must be made large enough for the floods we get now. [[g-spillway]] shows one at work. And then the wet line: grout it, and watch whether the leak gets bigger.`],
["h",`Which spillway fits, and what kills the energy below it?`],
["g",FIG.spill1110,`An ogee spillway has the shape of the falling water.`],
["v",`The usual one is the ogee, [[spill1110]]. The water lies on it without pressing or pulling.`],
["b",`its curve below the crest: x^1.85 = 2 H_d^0.85 y
flow: Q = C L H^1.5, C about 2.2`],
["t",`<table><caption>Spillways</caption><thead><tr><th>Kind</th><th>Where</th></tr></thead><tbody><tr><td>Straight drop</td><td>low dams, thin arch dams</td></tr><tr><td>Ogee</td><td>gravity dams, the usual one</td></tr><tr><td>Chute</td><td>beside an earth dam, on the hill</td></tr><tr><td>Side channel</td><td>narrow valley, the water turns by 90°</td></tr><tr><td>Shaft (morning glory)</td><td>a funnel in the lake, where there's no other room</td></tr><tr><td>Siphon</td><td>small space, starts by itself, but noisy and easily blocked</td></tr></tbody></table>`],
["v",`Below it you want a hydraulic jump. Compare the depth that the jump needs with the depth that the river has, for all floods:`],
["t",`<table><caption>What to build</caption><thead><tr><th>River compared with the jump</th><th>Build</th></tr></thead><tbody><tr><td>always just as deep</td><td>level concrete floor</td></tr><tr><td>always too shallow</td><td>stilling basin, deeper floor with a sill</td></tr><tr><td>much too shallow, good rock</td><td>ski jump that throws the water far away</td></tr><tr><td>always too deep</td><td>sloping floor, or a roller bucket below water</td></tr><tr><td>sometimes too deep, sometimes not</td><td>floor that's partly sloping, with blocks</td></tr></tbody></table>`],
["h",`Which kind of dam for which valley?`],
["t",`<table><caption>Kinds of dams</caption><thead><tr><th>Dam</th><th>Holds by</th><th>Needs</th><th>Example</th></tr></thead><tbody><tr><td>Gravity</td><td>its weight</td><td>good rock</td><td>Bhakra, Sutlej</td></tr><tr><td>Arch</td><td>pressing against the hills, curved towards the lake</td><td>narrow valley, strong sides</td><td>Idukki, Periyar</td></tr><tr><td>Buttress</td><td>slanted slab on walls</td><td>less concrete, more forms</td><td>–</td></tr><tr><td>Earth</td><td>friction of rolled soil</td><td>almost any ground</td><td>Hirakud, Mahanadi</td></tr><tr><td>Rockfill</td><td>heaped rock with a tight core</td><td>rock nearby</td><td>Tehri (earth and rock)</td></tr><tr><td>Rubber</td><td>tube filled with air or water</td><td>low, lies flat in floods</td><td>Jhanjhavati</td></tr><tr><td>Cofferdam</td><td>for a time only</td><td>keeps the building pit dry</td><td>–</td></tr></tbody></table>`],
["v",`[[g-gravdam]] is a gravity dam, long and heavy. [[g-archdam]] is an arch dam: a thin curved wall that presses against the rock on both sides.`],
["p",`g-gravdam`,`The Nagarjuna Sagar Dam on the Krishna, a gravity dam. The gates of the spillway are in the middle.`],
["p",`g-archdam`,`The Idukki Dam in Kerala, an arch dam between two hills.`],
["v",`Choose a place where the valley is narrow and widens above, the rock is sound and tight, there's a saddle for the spillway, stone and soil are near, few people have to leave, and the river brings little silt. And be careful near faults. At Koyna, the filled lake may itself have helped to set off the earthquake of 1967.`],
["p",`g-spillway`,`A spillway lets the flood pass at a place that is built for it.`]
]);
NAGAR.sheet(11,10,[[`Water force`,`P = ½ γ_w H²`,`γ_w in kN/m³, H in m: P in kN for each metre of the dam`],[`Weight and uplift`,`W = ½ γ_w S_c B H<br>U = ½ c γ_w H B`],[`Silt`,`½ K_a γ′ h_s²`],[`Waves`,`2 γ_w h_w², at ⅜ h_w above the lake`],[`Earthquake`,`on the dam: k_h W<br>on the water: 0.555 k_h γ_w H², at 0.424 H`],[`No tension`,`B = H/√(S_c − c)`],[`Sliding`,`B = H/[μ(S_c − c)]`],[`Limiting height`,`H = f/[γ_w(S_c + 1)]`,`f in kN/m² (1 N/mm² = 1000 kN/m²), γ_w in kN/m³, H in m`],[`Safety against tipping`,`(holding moments)/(tipping moments), at least 1.5`],[`Safety against sliding`,`μ ΣV/ΣH, at least 1`],[`With the grip of the rock`,`(μ ΣV + B q)/ΣH, at least 3 to 4`],[`Stress at toe and heel`,`(ΣV/B)(1 ± 6e/B), no pull if e ≤ B/6`],[`Along the slanted face`,`σ₁ = σ_toe sec²α − p tan²α<br>τ = (σ_toe − p) tan α`],[`Ogee crest`,`x^1.85 = 2 H_d^0.85 y`,`x, y and H_d in m`],[`Flow over the crest`,`Q = C L H^1.5, C about 2.2`,`L and H in m, Q in m³/s (the 2.2 is for metres)`]],[`Forces`,0,1,2,3,4,[0],`Size of the dam`,5,6,7,`Safety`,8,9,10,11,12,`Spillway`,13,14,[2],[3],`Kinds of dams`,[4]]);
NAGAR.scene(11,10,{
talk:[
["n",`The dam fills the valley. Its face is dark with water along one line near the bottom. Below it are the roofs of the town.`],
["d",`Bhagavān, this dam has stood for sixty years without a single steel bar in it. What is holding all that water back?`],
["v",`Only its weight. The water pushes it towards the town, and the dam is too heavy to be pushed over or to slide.`],
["d",`But water has found a way through that line. If it can get into the dam, can it also get under it?`],
["v",`It can, and it does, under every dam. And then it pushes the dam up. That is the danger people don't see. There is a passage inside, with drains that carry this water away. Here those drains have been blocked for years.`],
["d",`So the dam is heavier on paper than it is in reality.`],
["v",`Yes. Let's work out how wide it has to be, with that push and without it.`]
],
feeling:`<p>A gravity dam holds back water by its weight. The water pushes it from the side and also lifts it from below. Keep the total force inside the middle third of the base, so that no crack can open at the heel, and check that the dam won't slide or be crushed at the toe. The drains inside it matter as much as the stone, because they take away the push from below.</p>`,
voice:{who:`The old dam speaks`,text:`<p>I have no steel, I have no chain,<br>I hold the lake by weight alone.<br>For sixty years of sun and rain<br>I've leaned against it, stone on stone.</p><p>But water creeps beneath my base<br>and lifts the weight on which I stand.<br>So clear my drains, and make a place<br>to pass the flood by, safe and planned.</p>`},
stops:`Nothing in the dam gets tired of holding. What changes is the balance of forces. With blocked drains the uplift grows, the effective weight falls, and the total force moves towards the toe.`,
why:[`With no uplift c is 0, so B = H/√(Sc − 0) = H/√Sc.`,`Inside the middle third, every part of the base is in compression. Outside it, the heel would be in tension.`,`3000/(9.81 × 3.4) = 89.9 m, which is about 90 m.`,`The drains in the gallery let the seeping water out, so it can't build up pressure under the dam.`,`During an earthquake the dam moves against the water, and the water pushes back harder for a moment. Westergaard worked out how much.`,`Above the limiting height the simple triangle would crush the stone at the toe, so the base is made wider.`],
mistakes:[`People leave out the uplift, because you can't see it. It takes 40 % of the weight away.`]
});
NAGAR.lesson(11,11,[
["h",`Why do rivers bend?`],
["g",FIG.bend,`The bend moves outward a little with every flood.`],
["d",`Why doesn't a river simply take the straight way to the sea?`],
["v",`On a flat plain of soft soil, a straight river doesn't stay straight. A fallen tree or a harder patch of soil turns the water a little to one side. It cuts there, and then bounces across to the other bank further down. Each small bend makes itself bigger. This winding is called meandering, [[bend]]. In the first part of [[meander]] you see 200 years of it, and in [[nGJXxAZPm8M]] a real river.`],
["s",`meander`,`200 years of one bend, as an example. First part: left alone. Second part: with groynes.`],
["y",`nGJXxAZPm8M`,`The Ucayali river in Peru from 1985 to 2013, seen by satellite. Wait for the cut-off (1 minute).`],
["d",`You said the inside gets sand. How does sand from the outer bank get across the river?`],
["v",`Along the bottom. In the bend, the water surface stands a little higher on the outside. This pushes the slow water near the bed towards the inside, and it carries the sand with it.`],
["d",`I have seen rivers that split into many small channels with sand between them. Is that the same thing?`],
["v",`No, that is a braided river. You find it where the slope is steep and the river brings more sand and stones than it can carry. It drops them in the middle and has to flow around them.`],
["t",`<table><caption>What rivers do</caption><thead><tr><th>River</th><th>Behaviour</th></tr></thead><tbody><tr><td>Aggrading</td><td>brings more silt than it can carry, its bed rises. Above a dam</td></tr><tr><td>Degrading</td><td>digs its bed down. Below a dam, because the water comes out clean</td></tr><tr><td>Stable</td><td>what comes in goes out</td></tr><tr><td>Meandering</td><td>one winding channel</td></tr><tr><td>Braided</td><td>many channels between sand banks</td></tr></tbody></table>`],
["h",`How do you turn the water away from the bank?`],
["d",`If a wall along the bank doesn't work, what does?`],
["v",`Short walls that stick out from the bank into the river. They are called groynes or spurs, [[g-groyne]]. The fast water is pushed towards the middle, and in the quiet water between them the river drops its own sand and builds up the bank. Now play the second part of [[meander]].`],
["p",`g-groyne`,`Groynes along a river. Sand collects between them.`],
["d",`Should they point straight across?`],
["v",`You can choose. If they point a little upstream, they push the water away from the bank, and these are called repelling groynes. If they point downstream, they draw the water towards the bank. So for this bank they should point upstream.`],
["t",`<table><caption>Groynes</caption><thead><tr><th>Points</th><th>Name</th><th>Use</th></tr></thead><tbody><tr><td>10 to 30° upstream</td><td>repelling</td><td>pushes the river away. Needs a strong head</td></tr><tr><td>straight across</td><td>deflecting</td><td>short ones, for a short bank</td></tr><tr><td>30 to 60° downstream</td><td>attracting</td><td>pulls the river to this side, to protect the other</td></tr></tbody></table>`],
["t",`<table><caption>Training a river</caption><thead><tr><th>For</th><th>Means</th></tr></thead><tbody><tr><td>high floods</td><td>levees</td></tr><tr><td>ships in the dry season</td><td>groynes that keep the water in one deep channel</td></tr><tr><td>carrying silt through</td><td>guide banks, cut-offs</td></tr><tr><td>holding a bank</td><td>stones or mattresses on the slope, with a loose apron at the foot that sinks into the hole</td></tr></tbody></table>`],
["v",`The apron is clever. You lay stones flat on the bed beside the bank. When the river digs there, they roll down and cover the slope by themselves.`],
["d",`But then the water will hit something else further down.`],
["v",`Yes, and that's the most important thing to check. A groyne that protects one village can send the river into another one on the far side. That's why you study a long stretch of river, often with a small model, before you build anything.`],
["h",`How wide and how deep will the river be at the new bridge?`],
["d",`The town wants a bridge here. How long does it have to be? The river is 600 m wide in places, but there isn't much water in it most of the year.`],
["v",`The river itself gives the answer. In soft soil, a river carrying a certain flood shapes itself to a certain width. Lacey's formula for canals works here too.`],
["b",`P = 4.75 √Q = 4.75 × √3000 = 260 m, with Q in m³/s`],
["v",`So a 260 m opening is enough for a flood of 3000 m³/s. You then build curved banks of earth on both sides, called guide banks, which lead the river straight through the opening.`],
["d",`And if I made the bridge shorter to save money?`],
["v",`Then the same flood has to pass through a narrower gap. It speeds up and digs deeper, and it may reach below the foundations. So find out how deep it digs. In a normal straight stretch:`],
["b",`R = 0.473 (Q/f)^(1/3), another of Lacey's measured rules, R in metres and Q in m³/s
R = 0.473 × (3000/1.0)^(1/3) = 6.82 m below the highest flood level`],
["v",`That's for a river with its natural width. If the bridge makes it narrower, use the flow q on each metre: R = 1.35 (q²/f)^(1/3).`],
["v",`f is the silt factor from [[11.8#How do I design a canal by Lacey's method?|chapter 11.8]]. It is 1.0 here. Near the nose of a pier or in a sharp bend, the water swirls and digs about twice as deep.`],
["b",`depth at the pier = 2 R = 2 × 6.82 m = 13.6 m below the highest flood level`],
["d",`So the foundation goes down to 13.6 m?`],
["v",`Deeper. At 13.6 m there is no soil left around it during the flood. It needs a good length below that to hold on to, which is called the grip length.`],
["g",FIG.scour1111,`The pier at the new bridge. All depths are measured down from the highest flood level.`],
["v",`[[scour1111]] shows all three depths.`],
["b",`usual rule: grip = a third of the scour depth
13.6 m + (13.6 m)/3 = 18.2 m below the highest flood level`],
["d",`When the flood goes down, I'd find the bed at its normal level again. How would anyone know that it had been so deep?`],
["v",`They often don't. The river digs the hole at the height of the flood and fills it with loose sand as the water falls. That's why bridges that look fine have failed in the next flood. You have to calculate it, and measure during the flood if you can. Go through one flood in [[scour]], and look at the model pier in [[qKOf2MzB0LI]].`],
["s",`scour`,`One flood at a bridge pier, with the numbers that we've just calculated.`],
["y",`qKOf2MzB0LI`,`Water begins to flow around a model pier on a sand bed, at IIT Guwahati (4 minutes).`],
["h",`Do high banks keep a town safe?`],
["d",`We could build earth banks on both sides of the river, all along the town.`],
["v",`You can, and they are called levees. But think about what they do. The water can't spread over the fields any more, so it rises higher between the banks and it arrives faster at the next town. And if a levee breaks, the water comes all at once.`],
["d",`So they should stand back from the river.`],
["v",`Yes, as far back as you can. Then the river still has room to spread, and the levees can be lower.`],
["d",`I came to this bank thinking that we had to stop the river. Now I think we have to decide where to let it go.`],
["v",`That is the right way to think about it. Leave it room, guide it at the few places where it matters, and build the town where the river doesn't need to be.`]
]);
NAGAR.sheet(11,11,[[`Regime width`,`P = 4.75 √Q`,`P in m, Q in m³/s`],[`Normal scour`,`R = 0.473 (Q/f)^(1/3)`,`R in m, Q in m³/s`],[`Scour in a narrower opening`,`R = 1.35 (q²/f)^(1/3)`,`R in m, q in m³/s for each metre of width`],[`Grip of a foundation`,`a third of the scour depth`]],[`Lacey for rivers`,0,1,2,3,`Rivers and groynes`,[0],[1]]);
NAGAR.scene(11,11,{
talk:[
["n",`At the outer bend of the river, a tree leans over, and slowly falls into the brown water.`],
["d",`Bhagavān, the old road was here, and now it's in the river. They built a stone wall along this bank, and that has gone too. Why does the river keep attacking this side and not the other one?`],
["v",`Because it is turning here. In a bend, the fast water is thrown to the outside, and it cuts the bank. On the inside it is slow, and it drops its sand.`],
["d",`So the river isn't getting wider. It is moving sideways. And if we put a stronger wall here?`],
["v",`The water will run along the wall and dig at its foot until it falls, as it did before. It's better to push the fast water away from the bank. Let's see how.`]
],
feeling:`<p>In a bend, a river cuts the outer bank and drops sand on the inner one, so the bend moves. Groynes push the fast water away from the bank. At a bridge, Lacey's formulas give the width the river needs and how deep it will dig in a flood. Foundations must go well below that depth, and levees should stand far back so that the river has room.</p>`,
voice:{who:`The river speaks`,text:`<p>I took your road, I took your tree,<br>I did not do it out of spite.<br>The hills have sent their sand with me,<br>and bends are how I bear it right.</p><p>So set your groynes to turn my stream,<br>and build your houses farther back.<br>Then I'll go by you like a dream<br>and never leave my proper track.</p>`},
stops:`The river keeps changing its width, depth, slope and path until they suit the water and the sand that it carries. Training works change the forces at one place, such as a bank or a bridge. They can't change how much water and sand the river has to carry.`,
why:[`They point upstream and push the fast water away from the bank.`,`This form uses the whole discharge Q. If you know the discharge for each metre of width, q, use R = 1.35(q²/f)^(1/3) instead.`,`A river with more coarse sand than it can carry drops it in the middle and splits into several channels.`,`In a right-angled bend the water swirls strongly, so it digs about twice the normal depth.`,`They lead the whole river through the opening of the bridge, so it can't go around it.`,`The water can no longer spread over the fields, so more of it reaches the next town, and sooner.`],
mistakes:[`People measure from the bed. In a flood the bed isn't there any more.`]
});
