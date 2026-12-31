/* Act 16: the story and the lesson of each chapter. Generated from _build/nagar/text/act16.txt by tools/build_text.py */
NAGAR.lesson(16,1,[
["h",`Hour 0: how much is coming?`],
["n",`In the office, the numbers from six rain gauges come in every hour.`],
["d",`The gauge on the ridge has the most. If I take the simple average, I get too little. So I weight each one by the land around it, with the polygons of [[11.1#How do we get one figure for the whole catchment?|chapter 11.1]].`],
["v",`And what's that for?`],
["d",`So that I know how much water lies on the hills and will come down to us.`],
["h",`Hour 3: how high will it get?`],
["d",`The unit hydrograph of [[11.3#How do I predict a real flood with it?|chapter 11.3]] tells me what one centimetre of rain does. For our river, each centimetre that runs off brings 130 m³/s at the highest point. Tonight 20 cm will run off, and the river had 200 m³/s before the rain.`],
["b",`highest flow at the dam = rain that runs off × flow for each cm + flow before = 20 cm × 130 m³/s for each cm + 200 m³/s = 2800 m³/s`],
["d",`And we planned for 2455 m³/s, the hundred-year flood of [[11.4#How big is the hundred-year flood?|chapter 11.4]].`],
["v",`How rare is this one?`],
["d",`There I had the average of the yearly floods, 1200 m³/s, and their spread σ = 400 m³/s.`],
["b",`K = (flood − average)/σ = (2800 m³/s − 1200 m³/s)/(400 m³/s) = 4.0
K counts how many spreads the flood lies above the average, so it has no unit
4.0 belongs to a flood that comes about once in 300 years`],
["d",`The hundred-year flood was only 3.14 spreads above the average. Gumbel's curve gives 300 years for 4.0.`],
["v",`And what does that mean for tonight?`],
["d",`Nothing that helps me. It's here. But the low colony must be empty before it gets dark. I've already sent the message.`],
["h",`Hour 6: what does the dam do?`],
["d",`The gates are open. The lake was half empty, because I'd asked for that a week ago. And below it the river spreads over the fields that we left free.`],
["v",`What was said about those fields at the time?`],
["d",`That it was a waste of good land.`],
["v",`How much do they take off tonight?`],
["d",`I sent the flood through them step by step, as in [[11.4#Does a flood stay the same as it travels?|chapter 11.4]]. It needs K = 12 hours for the way, it spreads with x = 0.2, and I count in steps of 6 hours. With these, each new outflow is 0.048 of the inflow now, 0.429 of the inflow before and 0.524 of the outflow before.`],
["t",`<table><caption>The flood on its way, in m³/s</caption><thead><tr><th>Hour</th><th>Comes in</th><th>Goes out</th></tr></thead><tbody><tr><td>0</td><td>200</td><td>200</td></tr><tr><td>6</td><td>1400</td><td>257</td></tr><tr><td>12</td><td>2800</td><td>868</td></tr><tr><td>18</td><td>2200</td><td>1759</td></tr><tr><td>24</td><td>1500</td><td>1936</td></tr><tr><td>30</td><td>900</td><td>1700</td></tr><tr><td>36</td><td>500</td><td>1300</td></tr></tbody></table>`],
["b",`outflow now: O₂ = C₀ I₂ + C₁ I₁ + C₂ O₁
at hour 12: 2800 m³/s come in now, 1400 m³/s came in 6 hours before, and 257 m³/s went out then
O₂ = 0.048 × 2800 + 0.429 × 1400 + 0.524 × 257 = 868 m³/s
at hour 24, in the same way: O₂ = 0.048 × 1500 + 0.429 × 2200 + 0.524 × 1759 = 1936 m³/s`],
["v",`[[route16]] shows both curves. Where do they cross?`],
["d",`At about hour 21. Until then more comes in than goes out, and the fields fill up. After that they empty again.`],
["g",FIG.route16,`Flood routing: inflow and outflow hydrographs. The flood above and below the stretch of river where it can spread.`],
["b",`highest flow up at the dam: 2800 m³/s at hour 12
highest flow in the town: 1936 m³/s at hour 24`],
["v",`It lay down in the fields and got tired. And you've won half a day.`],
["h",`Hour 9: does the bridge stand?`],
["d",`The water is digging around the piers. I can't see it, but I've calculated it. I used Lacey's rule from [[11.11#How wide and how deep will the river be at the new bridge?|chapter 11.11]]. The silt factor f of our sand is 1, and at a pier the water swirls and digs twice as deep. To be safe I did it without the fields, with the full 2800 m³/s.`],
["b",`Lacey, twice as deep at a pier: depth = 2 × 0.473 × (Q/f)^(1/3), f = 1
Q in m³/s gives the depth in m
depth = 2 × 0.473 × 2800^(1/3) = 13.3 m below the water level`],
["v",`And how deep do your foundations go?`],
["d",`18.2 m, a third deeper than the hole we planned for, so that they can hold on. We planned for 3000 m³/s there, and that dug 13.6 m. The old jetty would be standing in the air now.`],
["h",`Hour 12: do the banks hold?`],
["n",`The river stands half a metre below the top of the bank. Deivyanshuu walks along its foot with a lamp and looks at the ground.`],
["v",`What are you looking for?`],
["d",`Clear water is all right. If it's muddy, it's carrying the bank away from the inside.`],
["d",`It's the slope from [[7.4#How steep can a slope of sand be?|chapter 7.4]]. The sand has a friction angle of 38°, and the bank rises at 30°. A cubic metre of it weighs 18 kN, and under water only 8 kN press the grains together.`],
["b",`dry: F = tan 38°/tan 30° = 1.35
with water seeping through: F = (8 kN/m³)/(18 kN/m³) × 1.35 = 0.60
F is what holds the bank divided by what pulls it down`],
["v",`Below 1 it slides.`],
["d",`That's why we put in the drains. They're running. And it's clear.`],
["h",`Hour 15: what about the houses?`],
["d",`In the low colony the ground is now full of water up to the foundations. Water lifts the grains, so the sand carries less. In [[7.2#What does ground water change?|chapter 7.2]] it was 1003 kN/m² dry and 819 kN/m² like this.`],
["b",`(819 kN/m²)/(1003 kN/m²) = 0.82 = 82 % of what it was`],
["v",`Are you worried?`],
["d",`No. We reckoned with that. And the houses are empty.`],
["h",`Hour 18: the temple wall`],
["n",`From forty holes in the long wall, water shoots out in arcs.`],
["d",`Back then I thought that they'd forgotten to close them. Now I know that they're the most important thing about it. Without them the soil and the water would push together, as in [[7.1#What does the water do?|chapter 7.1]].`],
["b",`dry: 75 kN on each metre of wall
full of water: 42.5 kN from the soil + 122.6 kN from the water = 165 kN on each metre
(165 kN)/(75 kN) = 2.2 times as hard`],
["v",`The old wall was thicker than this one.`],
["d",`And it's lying down there in the river.`],
["h",`Hour 21: can people drink?`],
["d",`At the treatment plant the water is like cocoa. They're adding more alum, and they've let the flow go down, so that the mud has time to sink, as in [[12.3#How large must the settling tank be?|chapter 12.3]]. And [[12.3#How much chlorine do I add?|more chlorine]]. Ten years ago, the cholera came after the flood.`],
["v",`And this time?`],
["d",`The water stays clean. I'll drink the first glass myself.`],
["h",`Hour 24: the lane to the school`],
["n",`A boy comes running, quite wet. The small culvert on the lane to the school is gone.`],
["d",`No one was on it? Nobody?`],
["n",`The boy shakes his head.`],
["n",`Deivyanshuu sits down on the steps and says nothing for a while.`],
["d",`That was mine. The others wanted it larger. I said that for such a small lane, a 25-year flood is enough. It saved 80 000 rupees. I even calculated the risk, as in [[11.4#What is the chance during the life of my bridge?|chapter 11.4]]. A 25-year flood comes in any one year with a chance of 1 in 25, so a year goes well with 0.96. And ten years in a row go well with 0.96 multiplied ten times.`],
["b",`risk = 1 − (1 − 1/T)ⁿ, with T = years between such floods on average and n = years that it stands
T = 25 years, n = 10 years: 1 − 0.96¹⁰ = 0.335 = 33.5 %
with a 100-year flood: 1 − 0.99¹⁰ = 0.096 = 9.6 %`],
["g",FIG.risk16,`Hydrologic risk curve. How likely it is that the design flood is exceeded at least once.`],
["v",`Look at [[risk16]] at ten years. The upper curve is yours.`],
["d",`One in three. I'd written it down and I didn't see it. Children walk there every morning.`],
["v",`What do you want to do with it?`],
["d",`Say it tomorrow. At the meeting, in front of everyone. Not "the culvert failed" but "I chose it too small".`],
["v",`And then?`],
["d",`Then show the new drawing.`],
["v",`I've seen many who could calculate. I've seen few who could say that sentence.`],
["h",`Hour 36: the water goes down`],
["n",`In the morning the river is falling. In the hall, children are sleeping on mats, under a roof that's dry. In the hospital the light is on.`],
["d",`I've counted three times. Everybody is here.`],
["v",`Say it once more.`],
["d",`Everybody is here, Bhagavān. Nobody died.`],
["h",`Afterwards`],
["n",`On the third day the mud has been swept away, and the school is open. Deivyanshuu stands on the steps of the ghat with a pot of paint. There are two old marks on the stone. Above them there's now a third, and beside it the date.`],
["d",`I thought that I'd be proud. But I only keep thinking about what we should do better. The culvert. The road to the dam, which was under water for an hour. And someone should teach the young ones to read the gauges. I can't do it all alone.`],
["v",`Who's that?`],
["n",`At the bottom of the steps stands a girl, maybe twelve years old. She's looking at the marks.`],
["n",`She wants to know why the new one is higher. Has the river got bigger, or did someone make a mistake?`],
["n",`Deivyanshuu turns round to say something. But there's nobody on the steps any more. Only a plumb line lies there, coiled up neatly.`],
["d",`That's a good question. Sit down. What do you think?`]
]);
NAGAR.scene(16,1,{
talk:[
["n",`Ten monsoons have passed. In the evening, rain begins to fall on the hills. The river is already brown, and fast.`],
["d",`Bhagavān, the radio says that nobody alive has seen such rain. Everything that we've built here was made for a hundred-year flood. And this is going to be more. What can we still do?`],
["v",`Build? Nothing. It's all standing where it stands. Now you'll see what you've learned. What do you do first?`],
["d",`I look at the rain gauges.`],
["v",`Then go. I'll come with you.`]
],
feeling:`<p>A town isn't safe because nothing ever happens. It's safe because every part was made for what will come, with something to spare, because people act early, and because they say openly where they were wrong. The flood asks about everything at once: rain, river, dam, bridge, banks, walls, drinking water and roads.</p>`,
voice:{who:`The river speaks`,text:`<p>I came as I have always come,<br>with all the hills upon my back.<br>I beat your bank as on a drum,<br>and looked for every former crack.</p><p>You'd left me fields where I could lie,<br>you'd given walls a way to weep.<br>I found one culvert, and went by.<br>The rest you built was good and deep.</p><p>I'll come again. I always do.<br>I'm neither cruel nor am I kind.<br>Just teach the ones who follow you<br>to leave a little room behind.</p>`},
stops:`The river wasn't kinder this time. It was the same danger. But the town had left it room, people had been warned, and the walls could let their water out, so much less harm was done.`,
mistakes:[`A hundred-year flood can come tomorrow, and again next year. The number only tells you how likely it is in each year.`],
why:[`(2800 − 1200)/400 = 4, and according to Gumbel, that belongs to about 300 years.`,`The water spreads, stays for a while and runs off more slowly.`,`Each year it goes well with 0.96. Ten years in a row: 0.96¹⁰ = 0.665.`,`Water behind a wall more than doubles the push, and in a bank it halves the safety.`,`Whoever lives with the risk should know how large it is, and have a say in it.`]
});
