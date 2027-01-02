/* Act 2: the story and the lesson of each chapter. Generated from _build/nagar/text/act2.txt by tools/build_text.py */
NAGAR.lesson(2,1,[
["h",`What if the chain itself is wrong?`],
["d",`Suppose a 30 m chain has stretched a little. Does it give a distance that's too large or too small?`],
["v",`Think of laying it along the line. Each length covers a bit more than 30 m, but you count it as 30 m. So you need fewer chain lengths, and the distance you write down is too small.`],
["b",`true length = measured length × (actual chain length/marked length)`],
["d",`Then a short chain makes land look larger than it is. Someone selling land might like that.`],
["v",`For areas the ratio counts twice, and for volumes three times.`],
["b",`true area = measured area × (actual/marked)²
true volume = measured volume × (actual/marked)³`],
["b",`embankment of 486.95 m³, 20 m chain 10 cm too long, so really 20.1 m: true volume = 486.95 m³ × ((20.1 m)/(20 m))³ = 494.3 m³`],
["v",`It has been done. Stretch the chain in the first part of [[tapes]] and watch. This is why a chain is checked against a standard before and after the work. If a 20 m tape gives 200.80 m for a line that is really 200 m, its true length is:`],
["b",`real length = 20 m × true distance/measured distance = 20 m × (200 m)/(200.80 m) = 19.92 m`],
["h",`What changes the length of a good tape?`],
["v",`Four things, and [[tapesag]] shows the last two. Heat makes it longer. Pulling harder makes it longer. If it hangs between two hands it sags, and then the straight distance between its ends is less than the tape. And on a slope, it measures the slope and not the flat distance.`],
["g",FIG.tapesag,`Why sag and slope always make the true flat distance smaller than the tape says.`],
["b",`heat: Ct = α L (T − T₀)
pull: Cp = (P − P₀) L/(A E)
sag: Cs = −w² L³/(24 P²)
slope: Ch = −h²/(2L)`],
["b",`height above the sea: −h L/R, R = 6370 km
1000 m of line at a height of 300 m: −(300 m × 1000 m)/(6 370 000 m) = −0.047 m`],
["b",`off the straight line by d in the middle: −d²/(2L₁) − d²/(2L₂)
60 m, 1 m off, so two pieces of 30 m: −(1 m)²/(2 × 30 m) − (1 m)²/(2 × 30 m) = −0.033 m`],
["b",`n equal spans: the sag is divided by n²
slope by its angle: −L (1 − cos θ)`],
["v",`If you want to step up a slope and still have full lengths on the map, make each one longer:`],
["b",`extra on the slope = L (sec θ − 1)
30 m, 10°: sec 10° = 1.0154, so 30 m × (1.0154 − 1) = 0.46 m`],
["v",`This 30 m tape was made to be right at 20 °C and a pull of 100 N. It was used at 35 °C with a pull of 150 N, hanging freely. Steel grows by α = 11.5 × 10⁻⁶ of its length for each degree. The tape has a cross-section A of 6 mm², its stiffness E is 200 000 N/mm², and each metre of it weighs w = 0.25 N.`],
["b",`heat: α L (T − T₀) = 11.5 × 10⁻⁶ per °C × 30 000 mm × (35 °C − 20 °C) = +5.2 mm`],
["b",`pull: (P − P₀) L/(A E) = ((150 N − 100 N) × 30 000 mm)/(6 mm² × 200 000 N/mm²) = +1.25 mm`],
["b",`sag: −w² L³/(24 P²) = −((0.25 N/m)² × (30 m)³)/(24 × (150 N)²) = −0.0031 m = −3.1 mm`],
["b",`together: 5.2 mm + 1.25 mm − 3.1 mm = +3.3 mm in each 30 m`],
["d",`That's one part in nine thousand. It can't explain a metre.`],
["v",`No. Now take the slope. The ground fell 1.5 m in every 30 m.`],
["b",`slope: −h²/(2L) = −(1.5 m)²/(2 × 30 m) = −0.0375 m = −37.5 mm in each 30 m`],
["d",`More than ten times as much! In 300 m that's 375 mm. And if the other chain had stretched by 60 mm, that's another 600 mm in the opposite direction.`],
["v",`And there you have your metre. The lesson is to look for the largest error first. People worry about the temperature and forget the slope.`],
["d",`Sag makes the distance shorter and pull makes it longer. Is there a pull at which the two cancel?`],
["v",`Yes. It's called normal tension. If you pull with exactly that force, you can leave out both corrections.`],
["b",`(P_n − P₀) L/(A E) = W² L/(24 P_n²)`],
["b",`10 m, w = 0.62 N/m, so the whole tape weighs W = 6.2 N
A = 8 mm², E = 200 000 N/mm², standard pull P₀ = 65 N
try values until both sides agree: P_n = 162 N
check the pull: ((162 N − 65 N) × 10 m)/(8 mm² × 200 000 N/mm²) = 0.0006 m
check the sag: ((6.2 N)² × 10 m)/(24 × (162 N)²) = 0.0006 m`],
["v",`You find it by trying. Pull at the tape in the second part of [[tapes]]. Put a value in on both sides, and change it until they agree.`],
["h",`What about errors I can't explain?`],
["d",`If I measure the same line ten times with every correction, I still get ten slightly different answers.`],
["v",`Those are accidental errors. Your hand, your eye, a gust of wind. Sometimes they are plus and sometimes minus, so they partly cancel. They don't grow in step with the length, but only with its square root. The third part of [[tapes]] shows both kinds over 100 tape lengths. The other kind, like a stretched chain, always goes the same way and grows with the length.`],
["b",`same-direction errors grow with L
accidental errors grow with √L`],
["s",`tapes`,`First part: a chain that has changed. Second part: pull against sag. Third part: 100 tapes one after another.`],
["d",`Then which of my ten answers is right?`],
["v",`None of them exactly. The average is the best estimate. If some readings were taken more carefully than others, give them more weight. The weight is one divided by the square of the standard deviation.`],
["b",`average with weights = Σ(w x)/Σw
40°20′ counts 2 times, 40°30′ 3 times, 40°45′ 4 times
minutes: (2 × 20′ + 3 × 30′ + 4 × 45′)/9 = (310′)/9 = 34.4′
average = 40°34.4′`],
["b",`σ = √[Σv²/(n − 1)], v = reading − average
of the average: σ/√n
probable error: 0.6745 σ
largest: 3.29 σ`],
["v",`σ is the usual spread around the average. These numbers come from the bell curve, which [[15.4|chapter 15.4]] explains. Half of all errors are smaller than 0.6745 σ, the probable error. And only one in a thousand is larger than 3.29 σ. So if you find one, treat it as a mistake.`],
["v",`And if you calculate something from measured values, their errors come along:`],
["b",`sum: e = √(e₁² + e₂²)
10″ and 20″: √((10″)² + (20″)²) = 22.4″
product a b: e = √[(b e_a)² + (a e_b)²]
power k xⁿ: e = n k xⁿ⁻¹ e_x`],
["b",`a = 10 ± 0.02 m, b = 15 ± 0.01 m: a b = 150 m²
e = √[(15 m × 0.02 m)² + (10 m × 0.01 m)²] = 0.32 m²`],
["t",`<table><caption>What happens to the weight</caption><thead><tr><th>You do this</th><th>New weight</th></tr></thead><tbody><tr><td>Average of n equal readings</td><td>n</td></tr><tr><td>Add or subtract</td><td>1/(1/w₁ + 1/w₂)</td></tr><tr><td>Multiply by k</td><td>w/k²</td></tr><tr><td>Divide by k</td><td>w k²</td></tr><tr><td>Add a fixed number</td><td>stays w</td></tr></tbody></table>`],
["v",`And if you've measured P, 3P and 4P? Multiply each line by its own number, and add:`],
["b",`30°20′ for P, 91°10′ for 3P, 121°40′ for 4P
(1 × 1 + 3 × 3 + 4 × 4) P = 1 × 30°20′ + 3 × 91°10′ + 4 × 121°40′
26 P = 790°30′ → P = 30°24′14″`],
["v",`That's the method of least squares. It makes the sum of all v² as small as possible.`],
["d",`How should we have started this survey, so that it didn't go wrong?`],
["v",`First fix a few points over the whole area, very carefully. Then measure the details between them. A mistake in a detail then stays small and stays where it is. If you start with one corner and keep adding to it, every error is carried on to the next. Surveyors say: work from the whole to the part.`],
["v",`The second rule: fix every new point by at least two measurements from old ones. Two lengths, two angles, or one of each.`],
["d",`And the earth is round. Doesn't that matter for the first points?`],
["v",`For a town, no. An arc of 18.5 km is only about 1 cm longer than its straight chord. This is plane surveying: all plumb lines are taken as parallel. Above about 200 km² the round earth counts, and then it's called geodetic surveying.`],
["v",`On a ball the angles of a triangle add up to more than 180°, by 1″ for each 197 km². So a large triangle that adds up to exactly 180° has been measured wrong.`],
["b",`excess in seconds = 206 265 × area/R², with 206 265″ in one radian and R = 6370 km
area for 1″ = (6370 km)²/206 265 = 197 km²`],
["h",`How is a small plot measured with a chain alone?`],
["v",`With triangles, because three lengths fix a triangle. Choose angles between 30° and 120°. One long line goes through the middle, the base line. From the lines you measure across to trees and houses: that's an offset, at a right angle, or a tie, at a slant. And one extra line checks it all.`],
["b",`longest offset: l = 0.025 s/sin α, if 1 cm on paper is s metres and your right angle is wrong by α`],
["b",`1 cm = 10 m, so s = 10 m, and α = 3°: l = (0.025 × 10 m)/sin 3° = (0.25 m)/0.0523 = 4.8 m`],
["v",`Nobody can draw finer than 0.25 mm. That's where the 0.025 cm comes from.`],
["t",`<table><caption>What you take along</caption><thead><tr><th>Thing</th><th>For</th></tr></thead><tbody><tr><td>Ranging rods</td><td>staying on the straight line</td></tr><tr><td>Arrows</td><td>one for each full chain. The one behind collects them</td></tr><tr><td>Cross staff, optical square</td><td>right angles</td></tr><tr><td>Clinometer</td><td>the slope</td></tr><tr><td>Invar tape</td><td>steel with 36 % nickel, hardly grows in heat</td></tr></tbody></table>`],
["v",`If a hill stands between the two ends, two people stand on it and send each other sideways, until each sees the other in line with the far end. If there's a pond, walk around it with right angles. If there's a river, make two equal triangles.`],
["h",`What does a scale tell me?`],
["v",`1 : 1000 means that 1 cm on paper is 1000 cm outside. The larger the second number, the smaller the scale. Plans have a large scale, maps a small one.`],
["v",`Paper shrinks. If 10 cm have become 9.5 cm, every length you read is too small:`],
["b",`true length = length read/0.95
area/0.95²
100 m: (100 m)/0.95 = 105.3 m
100 m²: (100 m²)/0.95² = 110.8 m²`],
["b",`read with the wrong ruler, 1 : 50 instead of 1 : 100: 50 m are really 50 m × 100/50 = 100 m`],
["v",`A line drawn on the map with its metres shrinks with it. So that one is always right.`],
["h",`How do you read between two marks?`],
["v",`With a second small scale beside the first, a vernier. Its 10 parts are as long as 9 on the main scale. So each is a tenth shorter. Look which of its marks meets a mark of the main scale, as in [[vernier21]].`],
["g",FIG.vernier21,`The zero stands between 5.4 and 5.5. The fifth mark meets. So it's 5.45.`],
["b",`smallest reading = s/n
theodolite: s = 20′ = 1200″, n = 60: (1200″)/60 = 20″`],
["v",`There are others. With 11 parts instead of 9, it's numbered backwards. A double one goes both ways, on theodolites. A folded one is half as long, on sextants.`],
["v",`On an extended vernier the parts are nearly twice as long: n of them cover 2n − 1 main divisions. They're easier to read, and the smallest reading is still s/n. For 10″ on a circle divided into 10′: 60 parts cover 119.`],
["v",`The sextant itself measures an angle between two far points with two mirrors. Turn a mirror by 40° and the ray turns by 80°, so the scale is numbered double.`]
]);
NAGAR.sheet(2,1,[[`Temperature`,`C_t = αL(T − T_0)`],[`Pull`,`C_p = (P − P_0)L/(AE)`],[`Sag`,`C_s = −w²L³/(24P²)`],[`Pull at which sag and stretch cancel`,`(P_n − P₀) L/(A E) = W² L/(24 P_n²)`],[`Slope`,`C = −h²/(2L)`],[`Tape on a slope`,`extra = L (sec θ − 1)`],[`Height above the sea`,`−h L/R, with R = 6370 km`,`h, L and R in the same unit: 6370 km = 6 370 000 m`],[`Line that isn't straight`,`−d²/(2L₁) − d²/(2L₂)`],[`Longest offset`,`l = 0.025 s/sin α, if 1 cm on paper is s metres`],[`Wrong chain, length`,`true length = measured length × (actual length/marked length)`],[`Wrong chain, area and volume`,`true area = measured area × (actual/marked)²<br>true volume = measured volume × (actual/marked)³`],[`Shrunk map`,`true length = length read/(shrinkage factor)<br>true area = area read/(shrinkage factor)²`],[`Vernier`,`smallest reading = s/n`],[`Spread of readings`,`σ = √[Σv²/(n − 1)], v = reading − average`],[`Error of the average`,`σ/√n`],[`Probable and largest error`,`0.6745 σ and 3.29 σ`],[`Error of a sum`,`e = √(e₁² + e₂²)`],[`Error of a product a b`,`e = √[(b e_a)² + (a e_b)²]`],[`Error of a power k xⁿ`,`e = n k xⁿ⁻¹ e_x`],[`Average with weights`,`Σ(w x)/Σw`],[`New weight`,`average of n readings: n<br>sum or difference: 1/(1/w₁ + 1/w₂)<br>times k: w/k²<br>divided by k: w k²`],[`Best value from several sums`,`x = Σ(w a l)/Σ(w a²)`],[`Excess of the angles on a ball`,`206 265 × area/R² in seconds`,`area and R² in the same unit, for example km²`]],[`Corrections of a tape`,0,1,2,3,4,5,6,7,8,`Wrong chain and shrunk map`,9,10,11,`Reading finer`,12,`Errors and weights`,13,14,15,16,17,18,19,20,21,[0],`Angles on a large area`,22]);
NAGAR.scene(2,1,{
talk:[
["n",`Near the ghat, two boundary walls run side by side, with a metre of rubble between them. Each was built by a neighbour who was sure of the line.`],
["d",`Bhagavān, both families measured the same boundary, and both had a steel chain. How can two honest people measure the same line and be a metre apart?`],
["v",`Because no measurement is perfect. One chain had become longer through years of use. The other family measured down a slope and wrote down the length along the slope, not the flat distance.`],
["d",`So the mistake wasn't in the reading. They read their chains correctly. The chains and the method were wrong.`],
["v",`Yes. That's good news, because this kind of error can be calculated and removed. Let's see how, and then what to do about the errors that can't be.`]
],
feeling:`<p>Every measurement has some error. A chain that is too long gives distances that are too short. Heat, pull, sag and slope can be calculated and corrected, and slope is usually the largest. What remains is accidental and partly cancels. Fix the main points of the whole area first, and then fill in the details.</p>`,
voice:{who:`The steel tape speaks`,text:`<p>I stretch in heat, I stretch when pulled,<br>I sag when I hang in the air.<br>By a gentle slope you may be fooled:<br>I'll measure it, and never care.</p><p>I don't know how to tell a lie,<br>I only measure what you lay.<br>So find my faults before you try<br>to fix a wall that's there to stay.</p>`},
mistakes:[`People think of the heat and forget the slope.`,`In (a) people divide. Ask first: did I need more lengths than I should, or fewer?`,`People divide each reading by its number and take the plain average.`],
why:[`If the main points are fixed carefully first, small errors in the details can't build up across the whole survey.`,`A hanging tape follows a curve, and the straight line between its ends is always shorter than the curve.`,`The tape is short, so it counts too many lengths. 20 × 200/200.80 = 19.92 m.`,`The area is πr². A small change in r changes it by 2πr × 0.02 = 0.88 m².`,`Accidental errors are sometimes plus and sometimes minus, so they partly cancel and grow only with the square root of the length.`,`Normal tension is the pull at which the stretching of the tape exactly makes up for its sag.`]
});
NAGAR.lesson(2,2,[
["h",`What is a bearing?`],
["v",`It is the direction of a line, given as an angle from north. Turn clockwise from north until you face along the line. East is 90°, south is 180°, west is 270°. This is called the whole circle bearing.`],
["d",`I've also seen N 25° W. What does that mean?`],
["v",`Start at north and turn 25° towards the west. It's the same direction as 360° − 25° = 335°. [[bearings]] shows both ways, and in the first part of [[compass]] you can turn the line yourself. This way of writing is called a quadrantal or reduced bearing.`],
["t",`<table><caption>From one way to the other</caption><thead><tr><th>Whole circle θ</th><th>Quadrantal</th></tr></thead><tbody><tr><td>0° to 90°</td><td>N θ E</td></tr><tr><td>90° to 180°</td><td>S (180° − θ) E</td></tr><tr><td>180° to 270°</td><td>S (θ − 180°) W</td></tr><tr><td>270° to 360°</td><td>N (360° − θ) W</td></tr></tbody></table>`],
["v",`To go back along the same line in this way of writing, change both letters: N 50° E becomes S 50° W.`],
["t",`<table><caption>Two compasses</caption><thead><tr><th>Prismatic</th><th>Surveyor's</th></tr></thead><tbody><tr><td>read through a prism while you look</td><td>look first, then read from above</td></tr><tr><td>the numbers sit on the needle</td><td>the numbers sit on the box</td></tr><tr><td>whole circle</td><td>quadrantal, with E and W exchanged</td></tr></tbody></table>`],
["g",FIG.bearings,`Whole circle bearing and quadrantal bearing. The same line written in two ways.`],
["h",`How do I check a compass?`],
["v",`Read the bearing from A to B. That's the fore bearing. Then go to B and read the bearing back to A. That's the back bearing. If you turn around on the spot, how much do you turn?`],
["d",`Half a circle. So the two must differ by exactly 180°.`],
["v",`And from two lines you get the angle between them, measured clockwise from the line before:`],
["b",`angle = bearing of the next line − back bearing of the line before. If it's negative, add 360°`],
["b",`AB 30°, BC 120°: the back bearing of AB is 30° + 180° = 210°
angle = 120° − 210° + 360° = 270° outside, so 360° − 270° = 90° inside`],
["v",`Now look at the old field book for the line AB.`],
["b",`223°30′ − 45°15′ = 178°15′, which is 1°45′ less than 180°`],
["d",`So the needle was pulled to the side, either at A or at B. But which one?`],
["v",`Look at the other lines that meet at A and at B. If all the lines at A differ by 180° with their other ends, except this one, then A is fine and B is the bad station. This pulling by nearby iron is called local attraction. Bring iron near the needle in the second part of [[compass]].`],
["d",`Must I throw away everything that was measured at the bad station?`],
["v",`No. The iron turns the needle by the same amount for every line you read from that spot. So if you know the error from one line, you can correct them all. And the angle between two lines at that station is right even without a correction.`],
["b",`AB 80°45′, 260°00′
BC 130°30′, 311°35′
CD 240°15′, 60°15′
DA 290°30′, 110°10′`],
["v",`Only CD differs by exactly 180°. So C and D are clean. DA was read at D, so 290°30′ is right, and at A you should read 110°30′. You read 110°10′. So add 20′ to everything from A: AB is 81°05′. Then B needs 261°05′ and got 260°00′. Add 1°05′ there.`],
["b",`BC: 130°30′ + 1°05′ = 131°35′, and back 311°35′. It fits`],
["s",`compass`,`First part: one line, written in two ways. Second part: iron near the needle, with the line AB from the old field book.`],
["d",`Because the same error is in both readings, and it disappears when I subtract.`],
["v",`Yes.`],
["h",`Does a good compass point to true north?`],
["d",`Suppose there is no iron anywhere near. Is the needle then right?`],
["v",`It points to magnetic north. That is not exactly the direction of the North Pole. The angle between the two is called the declination, and it's different from place to place.`],
["v",`If the needle points 5°38′ east of true north and you read 48°24′, then the true bearing is larger, as you see in [[declin]].`],
["b",`true bearing = magnetic bearing + declination to the east
48°24′ + 5°38′ = 54°02′`],
["g",FIG.declin,`Magnetic declination diagram. When the declination is to the east, add it to the magnetic bearing.`],
["d",`And if it's to the west, I subtract. That's easy to mix up in an exam.`],
["v",`Then draw it every time. Draw true north straight up, the needle to its side, and the line. You'll see whether to add or to subtract.`],
["d",`I found a map from 1950 with magnetic bearings. Can I use it to find an old boundary?`],
["v",`Not directly. The declination changes slowly with the years. First turn the old bearings into true bearings, using the declination of 1950. Then turn them into magnetic ones with today's declination.`],
["g",FIG.old22,`The same line in 1910 and in 1990. Only the needle has moved.`],
["v",`[[old22]] shows a line from class in both years.`],
["b",`44°30′ in 1910, declination 4°30′ W: true bearing = 44°30′ − 4°30′ = 40°
it moves 6′ to the east each year, in 80 years 80 × 6′ = 8°
declination in 1990 = 8° − 4°30′ = 3°30′ E
the needle now shows 40° − 3°30′ = 36°30′`],
["t",`<table><caption>Why the needle moves</caption><thead><tr><th>Over</th><th>Cause</th></tr></thead><tbody><tr><td>300 years</td><td>slow, like a wave</td></tr><tr><td>A year</td><td>the way around the sun</td></tr><tr><td>A day</td><td>the turning of the earth, more in summer and near the poles</td></tr><tr><td>Suddenly</td><td>magnetic storms</td></tr></tbody></table>`],
["t",`<table><caption>Lines on a map of the needle</caption><thead><tr><th>Name</th><th>Joins places with</th></tr></thead><tbody><tr><td>Isogonic</td><td>the same declination</td></tr><tr><td>Agonic</td><td>no declination</td></tr><tr><td>Isoclinic</td><td>the same dip</td></tr><tr><td>Aclinic</td><td>no dip</td></tr></tbody></table>`],
["v",`You can also measure from grid north. India uses the line 82.5° E for that, and for its clock: the earth turns 15° in an hour, so 82.5/15 = 5.5 hours ahead of Greenwich.`],
["d",`And the needle also tilts. One end dips down. Is that a fault?`],
["v",`No. The magnetic field isn't horizontal, except near the magnetic equator, so one end is pulled down. This is called the dip. A small sliding weight on the needle keeps it level.`]
]);
NAGAR.sheet(2,2,[[`Back bearing`,`BB = FB ± 180°`],[`Quadrantal bearing to the back bearing`,`change both letters: N to S, E to W`],[`True bearing`,`TB = MB + δ (E positive)`],[`Angle from two bearings`,`next line's bearing − back bearing of the line before, plus 360° if it's negative`]],[`Bearings`,0,1,2,3,[0],`Compass and needle`,[1],[2],[3]]);
NAGAR.scene(2,2,{
talk:[
["n",`Deivyanshuu sets up a compass beside the transformer yard. The needle moves, stops, and moves again.`],
["d",`Bhagavān, one corner of the market is drawn in the wrong place on the old map. The surveyor stood exactly here. Could the needle have been wrong?`],
["v",`The needle wasn't broken. A compass needle follows the magnetic field around it. Near all this iron, the field isn't pointing north any more.`],
["d",`Then how would the surveyor have known? The needle looks perfectly normal. It points somewhere and stays there.`],
["v",`There is a simple check, and nobody did it. Look at the same line from both its ends.`]
],
feeling:`<p>A compass gives the direction of a line as an angle from magnetic north. Read every line from both ends. If the two readings don't differ by 180°, iron nearby is pulling the needle. The error is the same for all lines read from that spot, so it can be corrected. Add an east declination to get the true bearing, and subtract a west one.</p>`,
voice:{who:`The compass needle speaks`,text:`<p>I only follow what I feel.<br>I cannot know what lies about.<br>So set me near a yard of steel<br>and I will turn, and have no doubt.</p><p>Then stand at either end and look,<br>and see if both of us agree.<br>Half a circle in your book<br>means nothing there was pulling me.</p>`},
mistakes:[`People take the average of both. Then a good reading is spoiled by a bad one.`,`In (c) people add the difference of the declinations. Go through the true bearing, then it can't go wrong.`],
why:[`The back bearing is 180° more or less. 120° + 180° = 300°.`,`The prismatic compass gives the whole circle bearing, from 0° to 360°. The surveyor's compass gives quadrantal bearings.`,`With a west declination, the needle points to the left of true north, so the magnetic bearing is larger: 92°45′ + 2°15′ = 95°.`,`The two bearings of any line must differ by 180°. If they don't, something is pulling the needle.`,`S 34° W is 180° + 34° = 214°. Add 5° to get 219°, which is S 39° W.`,`The same error is in every bearing read from that station, so it cancels when you subtract one from another.`]
});
NAGAR.lesson(2,3,[
["h",`How do I find the gap by calculation?`],
["v",`A chain of lines like this is called a traverse. For each line you know its length and its bearing. Split it into two parts: how far it goes north, and how far it goes east. The first is called the latitude and the second the departure, as for the first line in [[traverse]].`],
["b",`latitude = l cos θ
departure = l sin θ`],
["g",FIG.traverse,`Closed traverse with its closing error. Going round the block. The small red gap is drawn much larger than it really was.`],
["d",`South and west would then be negative?`],
["v",`Yes. Cosine and sine give you the sign by themselves if you use the whole circle bearing.`],
["v",`Add them up from a point with known coordinates, and you have the coordinates of each corner. The other way round, from two corners you get the line between them:`],
["b",`length = √(ΔN² + ΔE²)
tan θ = ΔE/ΔN
ΔN = 135.65 m, ΔE = −75.65 m: tan⁻¹((75.65 m)/(135.65 m)) = 29.1° to the west of north, so the bearing is 360° − 29.1° = 330.9°`],
["v",`A traverse may also run between two known points. Then the sums must equal the difference between those two. If it ends in the open, nothing tells you about a mistake. Avoid that, or check it with the stars.`],
["d",`And if I come back to the starting point, I've gone as far north as south, and as far east as west. So both sums must be zero.`],
["v",`That's the whole test. Here the sums were +0.4 m and −0.3 m, so the end lies a little north-west of the start, the red gap in [[traverse]].`],
["b",`e = √[(sum of latitudes)² + (sum of departures)²] = √((0.4 m)² + (0.3 m)²) = 0.5 m`],
["h",`Is half a metre good or bad?`],
["d",`For one side of a room, half a metre is terrible. For a whole town, it's nothing. How do I judge it?`],
["v",`Divide it by the total length you walked. That was 1000 m.`],
["b",`relative error = e/length of the way = (0.5 m)/(1000 m) = 1/2000, so 1 in 2000`],
["v",`For a rough map that's fine. For a boundary between two owners it is too coarse, and with a theodolite and a steel tape you should do several times better. Here they should have measured again.`],
["h",`How do I share out the error?`],
["d",`Suppose it is small enough. Who gets how much of it?`],
["v",`Long lines had more chance to go wrong, so they get more. This is Bowditch's rule: each line is corrected in proportion to its length. For the line of 250 m, which is a quarter of the total:`],
["b",`latitude: −0.4 m × (250 m)/(1000 m) = −0.10 m
departure: +0.3 m × (250 m)/(1000 m) = +0.075 m`],
["t",`<table><caption>From class: 90, 150 and 152 m, together 392</caption><thead><tr><th>Line and bearing</th><th>North</th><th>East</th><th>North, corrected</th><th>East, corrected</th></tr></thead><tbody><tr><td>AB 45°</td><td>+63.64</td><td>+63.64</td><td>+63.18</td><td>+63.56</td></tr><tr><td>BC 300°</td><td>+75.00</td><td>−129.90</td><td>+74.23</td><td>−130.05</td></tr><tr><td>CA 154°</td><td>−136.62</td><td>+66.63</td><td>−137.40</td><td>+66.49</td></tr><tr><td>Sum</td><td>+2.02</td><td>+0.37</td><td>0</td><td>0</td></tr></tbody></table>`],
["b",`gap 2.06 m, bearing tan⁻¹((0.37 m)/(2.02 m)) = 10.3°
compared with the length of the whole way: 1 in 190. For a compass, that's poor`],
["d",`The signs are the opposite of the error. If we went 0.4 m too far north, every line gives back a little.`],
["v",`Yes. Close the gap yourself in [[closing]]. When you have corrected all of them, add up again. Both sums must now be exactly zero.`],
["s",`closing`,`A block of 1000 m in five lines (example) with our gap of 0.4 m and 0.3 m.`],
["d",`What if I trust my angles much more than my lengths? I had a good theodolite but only an old chain.`],
["v",`Then use the transit rule. It corrects each line in proportion to its latitude and departure, not to its length. This way the directions of the lines change very little.`],
["b",`transit: correction of the latitude = −ΣL × |latitude of the line|/Σ|all latitudes|`],
["h",`Can I check the angles alone?`],
["v",`Yes, and you should do that first. The inside angles of a closed figure with n sides must add up to a fixed number.`],
["b",`(2n − 4) × 90° → for 5 sides, 540°`],
["b",`outside angles: (2n + 4) × 90°
allowed error: 20″ × √n`],
["v",`Or note by how much you turn at each corner, right plus and left minus. That's the deflection angle. Once round is one full turn, so they add up to 360°. With a compass, 15′ × √n is allowed.`],
["v",`And if the traverse ends in the open? Then measure a direct line between two far stations now and then, a cut-off line, and compare it with the calculated one.`],
["t",`<table><caption>The order in the table (Gale)</caption><thead><tr><th>Step</th><th>What</th></tr></thead><tbody><tr><td>1</td><td>angles, corrected to the right sum</td></tr><tr><td>2</td><td>bearings from the angles</td></tr><tr><td>3</td><td>latitude and departure of each line, and their sums</td></tr><tr><td>4</td><td>share out the error</td></tr><tr><td>5</td><td>coordinates of each station</td></tr></tbody></table>`],
["v",`Angles and lengths should be equally exact. If you read angles to 30′, 9 mm in each metre is good enough. If you read them to 20″, you need 2 mm in 20 m.`],
["b",`δl/l = tan(smallest angle)`],
["h",`Why must each angle be read twice?`],
["d",`The surveyors turn the telescope over and read the same angle again. Are they just being careful?`],
["v",`It's more clever than that. Look at the three axes in [[theod23]]; [[g-theodolite]] shows a real one. No theodolite is made perfectly. Its telescope may not be exactly at a right angle to its axis. When you turn it over, the same fault works in the opposite direction. The average of both readings is then free of it.`],
["p",`g-theodolite`,`A theodolite measures horizontal and vertical angles.`],
["g",FIG.theod23,`The three axes of a theodolite must meet in one point, at right angles.`],
["t",`<table><caption>Words for the theodolite</caption><thead><tr><th>Word</th><th>Meaning</th></tr></thead><tbody><tr><td>Face left, face right</td><td>the upright circle is on your left or right</td></tr><tr><td>Transit</td><td>turn the telescope over, 180°</td></tr><tr><td>Swing</td><td>turn it sideways</td></tr><tr><td>Upper clamp</td><td>holds the reading scale to the lower plate</td></tr><tr><td>Lower clamp</td><td>holds the lower plate to the stand</td></tr></tbody></table>`],
["v",`Before you read: put it exactly above the peg, level it, then make first the cross-hairs sharp and then the picture.`],
["t",`<table><caption>Two ways to read an angle</caption><thead><tr><th>Way</th><th>How</th><th>When</th></tr></thead><tbody><tr><td>Repetition</td><td>read the same angle again and again without going back to zero, then divide. Three times on each face</td><td>one angle, very exact</td></tr><tr><td>Reiteration</td><td>go round all the points and back to the first. What's missing from 360° is shared equally</td><td>many angles at one place</td></tr></tbody></table>`],
["t",`<table><caption>What cancels which fault</caption><thead><tr><th>You do this</th><th>It removes</th></tr></thead><tbody><tr><td>Read on both faces</td><td>telescope or axis not at a right angle</td></tr><tr><td>Read both scales, opposite each other</td><td>circle not in the centre</td></tr><tr><td>Swing left and right</td><td>play in the screws</td></tr><tr><td>Use different parts of the circle</td><td>marks at uneven distances</td></tr></tbody></table>`],
["d",`So we don't need a perfect instrument. We need a way of using it in which its faults cancel.`],
["v",`Remember that. You'll see it again with the level, and in many other places.`],
["d",`One side of the block is now behind a locked gate. Can I find its length without going in?`],
["v",`Yes, if all the others are known. The sums must be zero, so whatever is missing to make them zero is the missing line.`],
["g",FIG.missing23,`Three sides of a field are known. The dashed one is missing.`],
["v",`[[missing23]] shows it with an example from class, counted in steps.`],
["b",`1000 steps S 67° W, 512 N 10° E, 1504 S 65° E, and back home: north −(−390.7 + 504.2 − 635.6) = 522.1
east −(−920.5 + 88.9 + 1363.1) = −531.5`],
["b",`745 steps, N 45.5° W`]
]);
NAGAR.sheet(2,3,[[`Latitude`,`L = l cos θ`],[`Departure`,`D = l sin θ`],[`Missing side`,`length = √(ΔN² + ΔE²)<br>tan θ = ΔE/ΔN`],[`Closing error`,`e = √(ΣL² + ΣD²)`],[`Relative error`,`closing error/(length of the way)`],[`Bowditch`,`cL = −ΣL × l/Σl`],[`Transit rule`,`−ΣL × |latitude of the line|/Σ|all latitudes|`],[`Angles and lengths equally exact`,`δl/l = tan(smallest angle)`],[`Sum of the inside angles`,`(2n − 4) × 90°`],[`Sum of the outside angles`,`(2n + 4) × 90°`]],[`Parts of a line`,0,1,2,`Closing error`,3,4,5,6,7,[1],`Sums of the angles`,8,9,`Measuring angles`,[3],[4]]);
NAGAR.scene(2,3,{
talk:[
["n",`On the old survey sheet of the market, the boundary runs round the block and comes back to the start. Near the last corner, a pencil line closes a small gap.`],
["d",`Bhagavān, this is strange. They walked round the block and measured every side, and they ended half a metre away from where they began. Then someone just joined the ends. Isn't that cheating?`],
["v",`The gap isn't cheating. Every survey has one. Hiding it is. The gap is the most useful thing on the whole sheet, because it tells you how good the work was.`],
["d",`So what should they have done with it?`],
["v",`First ask whether the gap is small enough. If it is, share it out fairly among all the sides. There's a rule for that.`]
],
feeling:`<p>Split each line of a traverse into a part towards the north and a part towards the east. If you come back to the start, both sums should be zero. What is left over is the closing error, and dividing it by the total length tells you how good the survey is. If it's good enough, share it out among the lines, with longer lines taking more.</p>`,
voice:{who:`The gap speaks`,text:`<p>I am the gap that no one drew,<br>they closed me with a pencil line.<br>But I had something good and true<br>to tell you, if you'd read my sign.</p><p>I show how well the work was done.<br>So measure me, and don't be shy.<br>Then share me out to every one<br>of all the lines that brought me by.</p>`},
mistakes:[`People correct with the same sign. Then the gap gets twice as large.`,`In (b) people write 30°. Look at the signs first: north and west.`,`People give SP the bearing of 90°. You have to go back, so it's the opposite direction.`],
why:[`The latitude is the part of the line along the north–south direction, so it is l cos θ.`,`A figure with n sides can be cut into n − 2 triangles, and each has 180°.`,`Bowditch assumed that the lengths and the angles are equally good. If the angles are better, use the transit rule.`,`The bearings differ by 90°, so ABC is a right angle: √(100² + 200²) = 223.61 m.`,`When the telescope is turned over, these faults act in the opposite direction, so they cancel in the average.`,`The transit rule changes the lengths and hardly touches the directions, so it suits good angles and poor lengths.`]
});
NAGAR.lesson(2,4,[
["h",`How do I carry a height from one place to another?`],
["v",`With a level and a staff. A level is a telescope that looks exactly horizontally. A staff is a tall ruler that stands upright. First, hold the staff on the bench mark and read it.`],
["g",FIG.levelling,`The line of sight is at the same height everywhere.`],
["v",`The known height plus this reading gives the height of the line of sight. This reading is called the back sight. Then hold the staff on the new plinth and read it. This is the fore sight. Subtract it, and you have the height of the plinth.`],
["v",`Take the numbers from [[levelling]]: bench mark 100.00 m, 1.20 m on it, 1.85 m on the plinth.`],
["b",`HI = height of bench mark + back sight = 100.00 m + 1.20 m = 101.20 m`],
["b",`height of plinth = HI − fore sight = 101.20 m − 1.85 m = 99.35 m`],
["d",`A larger reading on the plinth means that the plinth is lower?`],
["v",`Yes. The ground is further below the line of sight, so you read higher up on the staff.`],
["d",`What if the plinth is too far away to read the staff?`],
["v",`Then go step by step. Choose a firm stone in between and read it. Move the instrument past it, and read the same stone again. Its height connects the two positions. This is called a change point. The first part of [[levels]] carries a height like this, and [[G1sdsHZKUlQ]] shows a whole round on a street.`],
["t",`<table><caption>The level book: 0.780, 1.535, 1.955, 2.985, 3.480 and then 1.155, 2.365, 3.640</caption><thead><tr><th>Point</th><th>Back</th><th>Between</th><th>Fore</th><th>Line of sight</th><th>Height</th></tr></thead><tbody><tr><td>A</td><td>0.780</td><td>–</td><td>–</td><td>100.780</td><td>100.000</td></tr><tr><td>B</td><td>–</td><td>1.535</td><td>–</td><td>–</td><td>99.245</td></tr><tr><td>C</td><td>–</td><td>1.955</td><td>–</td><td>–</td><td>98.825</td></tr><tr><td>D</td><td>–</td><td>2.985</td><td>–</td><td>–</td><td>97.795</td></tr><tr><td>E</td><td>1.155</td><td>–</td><td>3.480</td><td>98.455</td><td>97.300</td></tr><tr><td>F</td><td>–</td><td>2.365</td><td>–</td><td>–</td><td>96.090</td></tr><tr><td>G</td><td>–</td><td>–</td><td>3.640</td><td>–</td><td>94.815</td></tr></tbody></table>`],
["v",`How do you see where the level was moved? The readings grow downhill. If one is suddenly small, it was moved.`],
["v",`The other way of writing is rise and fall: subtract each reading from the one before. It's more work, but it also checks the points in between.`],
["b",`rise = reading before − reading now
0.780 m − 1.535 m = −0.755 m, a fall
all rises − all falls = ΣBS − ΣFS`],
["d",`And the ceiling of the hall? It's above the line of sight.`],
["v",`Hold the staff upside down, its foot against the ceiling. Then add the reading instead of taking it away. In the book it gets a minus.`],
["b",`bench mark 135.15 m, the staff on it reads 1.05 m, at the ceiling it reads 2.30 m upside down
height of the ceiling = 135.15 m + 1.05 m + 2.30 m = 138.50 m`],
["v",`One from class, with that minus: line of sight at 102 m, ceiling read as −3 m, so its height is 102 − (−3) = 105 m.`],
["d",`After twenty such steps, how do I know that I didn't make a mistake in adding?`],
["v",`Add all the back sights and subtract all the fore sights. That must be equal to the last height minus the first. But this checks only your arithmetic. To check the readings, level back to where you began.`],
["b",`ΣBS − ΣFS = last height − first height`],
["h",`Why should the instrument stand in the middle?`],
["d",`I saw a surveyor pace the distance, so that the level was exactly halfway. Does it matter so much?`],
["v",`Suppose the telescope points slightly upward. Then every reading is a bit too high, and the error grows with the distance. If both distances are the same, the error is the same in both, and it goes away when you subtract.`],
["v",`Tilt the telescope in the second part of [[levels]] and stand in the middle, then somewhere else.`],
["d",`The same trick as with the theodolite. We let the fault cancel itself.`],
["v",`The same. And it also removes the curve of the earth. Over 1 km the earth falls away by 7.85 cm, and the air bends the light down by a little. Together they make 6.73 cm.`],
["b",`curve: d²/(2R), with R = 6370 km. For d in km and the answer in m: 1000/(2 × 6370) = 0.0785, so −0.0785 d²
bending of light, a seventh of it: +0.0112 d²
together −0.0673 d²`],
["b",`how far you can see from the height h: h = 0.0673 d², so d = √(h/0.0673) = 3.855 √h, d in km and h in m`],
["b",`eye at 8 m, lighthouse 40 m: d = 3.855 × (√8 + √40) = 35.3 km`],
["h",`How do I test the level?`],
["v",`Read two staffs from exactly the middle. Then go behind one of them and read again. If the difference has changed, the telescope doesn't look level. That's the two-peg test.`],
["b",`e = [(a₂ − b₂) − (a₁ − b₁)]/distance between the pegs`],
["b",`from the middle: 1.926 m − 1.462 m = 0.464 m, the true difference
from outside: 2.445 m − 1.945 m = 0.500 m
pegs 60 m apart: e = (0.500 m − 0.464 m)/(60 m) = 0.0006, that's 6 cm in 100 m, upwards`],
["h",`How sensitive is the bubble?`],
["v",`The glass tube is part of a very large circle. The larger it is, the further the bubble runs when you tilt it.`],
["b",`angle for one mark = d/R = S/(n D), × 206 265 for seconds`],
["b",`6 marks of 2 mm move the reading by S = 0.086 m at D = 100 m
angle for one mark = (0.086 m)/(6 × 100 m) × 206 265″ = 29.6″
R = d × 206 265″/angle = (0.002 m × 206 265″)/(29.6″) = 14 m`],
["t",`<table><caption>Kinds of levelling</caption><thead><tr><th>Name</th><th>For</th></tr></thead><tbody><tr><td>Fly levelling</td><td>quick, over a long way, only back and fore sights</td></tr><tr><td>Profile</td><td>along the middle of a road</td></tr><tr><td>Cross-section</td><td>at right angles to it</td></tr><tr><td>Check</td><td>back to the start in the evening</td></tr><tr><td>Reciprocal</td><td>across a river</td></tr><tr><td>By air pressure, by boiling water</td><td>rough heights in mountains</td></tr></tbody></table>`],
["d",`But across the river I can't stand in the middle.`],
["g",FIG.recip24,`Levelling across a river, once from each bank.`],
["v",`Then stand on one bank and read both staffs, as in [[recip24]]. Cross over, and do the same from the other bank. Each of the two differences has an error, but in opposite directions. Their average is right.`],
["b",`true difference = average of both differences
from one bank: 3.810 m − 2.165 m = 1.645 m
from the other: 2.355 m − 0.910 m = 1.445 m
average = (1.645 m + 1.445 m)/2 = 1.545 m`],
["d",`They differ by 20 cm! If they had used only one of them, the bridge would have been wrong by 10 cm.`],
["s",`levels`,`First part: step by step over a change point. Second part: a telescope that isn't level. Third part: contours and water.`],
["y",`G1sdsHZKUlQ`,`A complete levelling loop on a street, with the notes (12 minutes; in feet).`],
["h",`What do contour lines show?`],
["v",`Let the water rise in the third part of [[levels]]. A contour joins all the points that have the same height. If the river rose to that height, the edge of the water would run along that line.`],
["g",FIG.contours,`Contour map and section. Contours of a small hill, and the same hill seen from the side along the line AB.`],
["v",`Compare the map and the side view in [[contours]].`],
["d",`Where they're close together the ground is steep, and where they're far apart it's flat. Can two of them ever cross?`],
["v",`No, because a point can't have two heights. The only exception is an overhanging cliff. When they bend into a V, look at which way it points. Uphill means a valley, and downhill means a ridge.`],
["v",`Three more things. High numbers inside mean a hill, low ones a hollow. Every contour closes somewhere, on this map or on the next. And the step between two contours is always the same. Choose it small for flat land and large for mountains.`],
["b",`usual step in metres = 25/(cm on the map for 1 km)
1 : 50 000 has 2 cm for 1 km: about 12 m, so 10 m`],
["d",`So before the colony was built, someone with a contour map could have seen where the water would go.`],
["v",`Yes. Water runs straight down, at right angles to the contours. Draw those lines, and you have the drains of the town.`],
["h",`How much earth do we need to raise the colony?`],
["d",`First, how large is a piece of land with a crooked edge?`],
["v",`Draw a straight line beside it and measure across at equal distances d, as in [[offsets24]].`],
["g",FIG.offsets24,`Offset diagram. Offsets from a straight line to a crooked edge.`],
["b",`straight pieces: A = d [(O₁ + O_n)/2 + O₂ + O₃ + ...]`],
["b",`curved pieces (T. Simpson): A = (d/3)[O₁ + O_n + 4 (O₂ + O₄ + ...) + 2 (O₃ + O₅ + ...)]`],
["b",`offsets of 2.10, 2.60, 2.71, 2.89 and 2.00 m, one every d = 5 m`],
["b",`straight: average of the ends = (2.10 + 2.00)/2 = 2.05 m
A = 5 m × (2.05 + 2.60 + 2.71 + 2.89) m = 51.25 m²`],
["b",`curved: A = (5 m)/3 × [4.10 + 4 × (2.60 + 2.89) + 2 × 2.71] m = 52.47 m²`],
["v",`Simpson needs an odd number of offsets. If there's one too many, do the last piece with the first formula. On paper, a planimeter runs along the edge and tells you the area.`],
["v",`Find the area of the cross-section at both ends of the filling, and in the middle. The middle counts four times.`],
["v",`The two ends are 40 m² and 72 m², the middle is 55 m², and they lie L = 20 m apart.`],
["b",`V = (L/6)(A₁ + 4Am + A₂) = (20 m)/6 × (40 + 4 × 55 + 72) m² = 1106.7 m³`],
["d",`Why not just take the average of the two ends?`],
["v",`You may, and it's quicker. But if the ground changes between the ends, it usually gives too much. This one, the prismoidal formula, is closer to the truth.`],
["b",`many sections: the same two formulas, with areas instead of offsets`],
["b",`embankment, top B, sides n : 1, height y: area (B + n y) y`],
["b",`B = 16 m, n = 2, heights y of 2, 4.5, 4, 3.5, 2.5 and 1.5 m, one every 20 m
areas (16 + 2y) y = 40, 112.5, 96, 80.5, 52.5 and 28.5 m²
average of the ends = (40 + 28.5)/2 = 34.25 m²
the four between them: 112.5 + 96 + 80.5 + 52.5 = 341.5 m²
V = 20 m × (34.25 + 341.5) m² = 7515 m³`],
["b",`tank 6 × 4 m at the top, 4 × 2 m at the bottom, 6 m deep
areas: top 24 m², bottom 8 m², middle 5 m × 3 m = 15 m², not 16 m²
V = (6 m)/6 × (24 + 4 × 15 + 8) m² = 92 m³`],
["v",`For the middle, take the average of the sides, not of the areas. For a large pit, lay a grid. Each height counts as often as squares meet there: 1, 2, 3 or 4 times.`],
["b",`V = (area of a square/4)(Σh₁ + 2 Σh₂ + 3 Σh₃ + 4 Σh₄)`],
["v",`Uneven ground fits triangles better than squares. Split each square by a diagonal, and count how many triangles meet at each point:`],
["b",`V = (area of a triangle/3)(Σh₁ + 2 Σh₂ + 3 Σh₃ + ... + 6 Σh₆)`],
["d",`And along a whole road? Here I dig, there I fill.`],
["g",FIG.masshaul24,`Mass-haul diagram. All the earth dug out so far, less all that has been filled in.`],
["v",`Then draw the running total, the mass-haul diagram, [[masshaul24]]. Digging counts plus, filling minus. Where the curve rises you dig, where it falls you fill, and at its top the one changes into the other.`],
["b",`300, 400 and 200 m³ dug, then 250, 400 and 250 m³ filled
running total: 300, 700, 900, 650, 250, 0 m³`],
["v",`Where it comes back to zero, nothing is left over and nothing is missing. And the area below the curve is earth times distance. That's what the lorries cost.`],
["d",`The new road runs along the hillside. One half of it is cut into the hill, the other half lies on a bank.`],
["g",FIG.hillside24,`A road on a hillside. What is dug out on the right is filled in on the left.`],
["v",`That's [[hillside24]].`],
["b",`bank = (b − a r)²/[2 (r − s)]
hill 1 : r, bank s : 1, half road b, ground at the middle a above the road`],
["b",`r = 10, s = 2, b = 5 m, a = 0.2 m: bank = (5 m − 0.2 m × 10)²/(2 × (10 − 2)) = (3 m)²/16 = 0.56 m²`],
["h",`How does a sewer get the right slope?`],
["v",`The trench is deep, so nobody levels at its bottom. Set a board across the trench at each end, the sight rail, exactly 3 m above where the bottom of the pipe shall be. A worker in the trench holds a rod of 3 m, the boning rod, upright. When its top is in line with the two boards, the bottom is right.`],
["b",`bottom at A 205.75 m, falling 1 in 125 over 250 m: fall = (250 m)/125 = 2 m
bottom at B = 205.75 m − 2 m = 203.75 m
with a rod of 3 m, the sight rail at B is at 203.75 m + 3 m = 206.75 m`]
]);
NAGAR.sheet(2,4,[[`Line of sight`,`HI = height of the bench mark + back sight`],[`Height of a point`,`HI − fore sight`],[`Rise and fall`,`rise = reading before − reading now`],[`Check`,`ΣBS − ΣFS = all rises − all falls = last height − first height`],[`Curvature alone`,`0.0785 d², d in km`,`correction in m, d in km`],[`Curvature and refraction`,`C = 0.0673 d², d in km`,`C in m, d in km`],[`Visible horizon`,`d = 3.855 √h, d in km and h in m`],[`Levelling across a river`,`Δh = [(b₁ − a₁) + (b₂ − a₂)]/2`],[`Two-peg test`,`e = [(a₂ − b₂) − (a₁ − b₁)]/(distance between the pegs)`],[`Bubble`,`angle for one mark = d/R = S/(n D), × 206 265 for seconds`],[`Trapezoidal area`,`A = d [(O₁ + O_n)/2 + O₂ + O₃ + ...]`],[`Simpson`,`A = (d/3)[O_1 + O_n + 4 (O_2 + O_4 + ...) + 2 (O_3 + O_5 + ...)]`],[`Prismoidal`,`V = (L/6)(A_1 + 4 A_m + A_2)`],[`Embankment, sides n : 1`,`area = (B + n y) y`],[`Road on a hillside`,`bank = (b − a r)²/[2 (r − s)]`],[`Pit with a square grid`,`V = (area of a square/4)(Σh₁ + 2 Σh₂ + 3 Σh₃ + 4 Σh₄)`],[`Pit with triangles`,`V = (area of a triangle/3)(Σh₁ + 2 Σh₂ + ... + 6 Σh₆)`],[`Contour step in metres`,`25/(cm on the map for 1 km)`]],[`Heights from a level`,0,1,2,3,[1],`Earth's curve and the air`,4,5,6,7,`Faults of the level`,8,9,`Areas and volumes`,10,11,12,13,14,15,16,`Contour lines`,17]);
NAGAR.scene(2,4,{
talk:[
["n",`Low on the ghat steps, an arrow and a line are cut into the stone. Deivyanshuu brushes off the moss.`],
["d",`Bhagavān, what is this mark? And the new colony over there, why does it flood every year, when from here it looks as high as the old town?`],
["v",`The mark is a bench mark. Its exact height above sea level was measured long ago. And you've just done what the builders of the colony did. They looked, and it seemed high enough.`],
["d",`So the eye can't judge height?`],
["v",`Not over 200 m of ground. Half a metre is invisible to you, but not to water. They could have carried the height of this mark to every plot with a simple instrument. It's a morning's work.`],
["p",`g-benchmark`,`A bench mark. The line shows the exact level.`]
],
feeling:`<p>A level gives a horizontal line of sight. Read the staff on a point with a known height, then on the new point, and the difference tells you the new height. Keep the instrument in the middle so that its errors cancel. Across a river, read from both banks and take the average. Contours join points of equal height and show where the water will run.</p>`,
voice:{who:`The mark on the ghat speaks`,text:`<p>I've kept one number in my stone<br>through all the floods of ninety years.<br>They passed me by, and built alone,<br>and now each monsoon brings them tears.</p><p>Come, set your level up by me<br>and carry what I know up there.<br>Then you will build where you can see<br>the river pass, and need not care.</p>`},
mistakes:[`People forget that the larger reading is the lower point.`,`In (c) people count the first offset as odd and as an end. The ends count only once.`],
why:[`The height of the line of sight is the known height plus what you read on the staff standing on it.`,`0.0785 for the curve of the earth, minus 0.0112 for the bending of light, gives 0.0673 m for 1 km.`,`Each signal can be seen up to √(6.75/0.0673) = 10 km from the point where the line of sight touches the ground, so together 20 km.`,`The errors are equal and opposite when you read from both banks, so the average is free of them.`,`Only at an overhanging cliff can two different heights lie above the same point on the map.`,`With equal distances, these errors are the same in both readings and disappear in the difference.`]
});
NAGAR.lesson(2,5,[
["h",`How can a telescope measure distance?`],
["v",`Look into it. Besides the cross-hair, there are two short lines, one above and one below. They are called stadia hairs. They cut off a part of the staff. Close by, it's a short part. Far away, it's a longer one, as in [[stadia]].`],
["g",FIG.stadia,`Stadia diagram. The two lines of sight open like a pair of scissors. The distance grows in step with the part of the staff between them.`],
["b",`D = k s + C`],
["v",`s is the length of staff between the two hairs, called the intercept. The maker chooses the lens so that k is 100. C is the small distance inside the instrument, and with an extra lens, called anallactic, it is zero.`],
["b",`k = f/i
C = f + distance from the lens to the middle
f = 200 mm, i = 4 mm: k = (200 mm)/(4 mm) = 50`],
["v",`To check k and C, measure two known distances: 30 m gives 0.298 m of staff and 60 m gives 0.599 m.`],
["b",`30 m more distance give 0.599 m − 0.298 m = 0.301 m more staff
k = (30 m)/(0.301 m) = 99.7
C = 30 m − 99.7 × 0.298 m = 0.3 m`],
["d",`So I multiply by 100. If I read 1.104 m, the staff is 110.4 m away.`],
["v",`Yes, if the telescope is level. Look through it in the first part of [[stadiago]].`],
["h",`What if I'm looking up or down?`],
["d",`The far side is lower than this one. The telescope points down by 5°.`],
["v",`Two things change. The distance along the sight isn't the flat distance you need for the map. And the staff stands upright, so from your view it looks tilted, and you see a little less of it. Each of them brings in a cos θ. Tilt the sight in the second part of [[stadiago]].`],
["b",`k s = 100 × 1.104 m = 110.4 m, and you look up by θ = 5°
D = k s cos² θ = 110.4 m × cos² 5° = 109.6 m`],
["b",`V = ½ k s sin 2θ = ½ × 110.4 m × sin 10° = 9.59 m`],
["d",`And V is the difference in height? So one look gives the distance and the height together.`],
["b",`with C: D = k s cos² θ + C cos θ
V = ½ k s sin 2θ + C sin θ`],
["d",`If the slope is small, can I forget the cosine?`],
["v",`Up to 3°18′ the distance is then wrong by less than 1 in 300.`],
["b",`1/cos² θ = 301/300 → θ = 3°18′`],
["b",`height of the far point = height here + instrument + V − middle reading, if you look up`],
["b",`R at 1020.60 m, instrument 1.50 m, 8°9′ up, readings 1.10, 1.85 and 2.60 m, k = 100: k s = 100 × (2.60 m − 1.10 m) = 150 m
D = 150 m × cos² 8°9′ = 147.0 m
V = ½ × 150 m × sin 16°18′ = 21.05 m
height = 1020.60 m + 1.50 m + 21.05 m − 1.85 m = 1041.30 m`],
["g",FIG.lean25,`A staff that leans, so that it stands at a right angle to the sight.`],
["v",`The staff may also lean, as in [[lean25]]. Then you see its full length, and only one cos θ is left. But its foot no longer lies below the point that you read. That brings in h sin θ, h being the middle reading. So if the staff leans so that it's at a right angle to your sight, it's D = k s cos θ ± h sin θ and V = k s sin θ. Without any stadia hairs, read two angles to two marks on the staff. Or use a bar whose length you know, as in [[bar25]]:`],
["b",`D = s/(tan θ₂ − tan θ₁)
or a bar of length s lying flat, seen under the angle β: D = s/[2 tan(β/2)]`],
["g",FIG.bar25,`A subtense bar, from above. β is the angle between your sights to the two ends of the bar. Half the bar and half the angle make a triangle with a right angle.`],
["v",`That's the beauty of this method. It is called tacheometry, which means measuring quickly. One person at the instrument and one with a staff can survey a whole hillside in a day.`],
["h",`How exact is it?`],
["d",`If it is so quick, why does anyone still use a tape?`],
["v",`Because any error on the staff is multiplied by 100. From 100 m away, you can easily misread it by 2 mm. That makes 20 cm in the distance.`],
["s",`stadiago`,`First part: a level sight. Second part: our sloping sight, at any angle.`],
["d",`20 cm in 110 m. For contours and for a drain that's good enough, but not for a boundary.`],
["v",`You've understood it. The right method is the one that's exact enough for the job, and no more expensive than it has to be. For more exact work, modern instruments send out light and measure how it comes back. This is the total station.`],
["h",`What if nobody can hold a staff there?`],
["d",`I want the height of that hilltop on the other side. Nobody can climb it today.`],
["v",`If you know how far away it is, from a map or from two other stations, you only need the vertical angle.`],
["b",`V = D tan α + 0.0673 D²
in the last part D is in km and the answer in m: the curve of the earth and the bending of light from 2.4`],
["v",`The first part uses D in metres. The second is for the curve of the earth and the bending of light. It uses D in kilometres, and it gives metres.`],
["d",`For 3 km, the second part is 0.0673 × 3² = 0.61 m. If I forgot it, I'd think the hill was 60 cm lower than it is.`],
["v",`Yes. It's nothing at 100 m and important at 3 km. It grows with the square of the distance.`],
["d",`And if I don't know how far away it is?`],
["v",`Then look from two places in one line with the hill, d apart.`],
["g",FIG.trig25,`The same point from two stations in one line.`],
["b",`same height of the instrument: D = d tan θ₂/(tan θ₁ − tan θ₂)
h = D tan θ₁`],
["v",`You find d, D and the two angles in [[trig25]]. If the instruments stand at different heights, write the height of the top twice, once from each place, and set them equal:`],
["b",`from class: A at 136.25 m, instrument 1.856 m high, 36°20′ up
line of sight at A = 136.25 m + 1.856 m = 138.106 m
B 125 m behind, line of sight at 101.565 m, 22°28′ up`],
["b",`in metres: 138.106 + D tan 36°20′ = 101.565 + (D + 125) tan 22°28′
so D = 47.1 m
top = 138.106 m + 47.1 m × tan 36°20′ = 172.7 m`],
["v",`If you can't stand in line, measure the two angles on the ground as well, and use the sine rule.`],
["b",`75 m, 62°18′ and 72°42′, so 45° at the chimney
distance = (75 m × sin 72°42′)/sin 45° = 101.27 m
the ground is at 400 m, the instrument 2.24 m high, and you look up by 20°12′
height of the top = 400 m + 2.24 m + 101.27 m × tan 20°12′ = 439.50 m`]
]);
NAGAR.sheet(2,5,[[`Level sight`,`D = k s + C`],[`Stadia`,`D = ks cos²θ + C cos θ`],[`Vertical`,`V = ½ k s sin 2θ + C sin θ`],[`Height of the far point`,`height here + instrument + V − middle reading, if you look up`],[`Staff at a right angle to the sight`,`D = k s cos θ ± h sin θ<br>V = k s sin θ`],[`Constants of the telescope`,`k = f/i<br>C = f + distance from the lens to the middle`],[`Two marks at a fixed distance s (subtense)`,`D = s/[2 tan(β/2)]`],[`Two angles to a staff`,`D = s/(tan θ₂ − tan θ₁)`],[`Height of a far hill`,`V = D tan α + 0.0673 D², in the last part D is in km`,`V (here a height) and D tan α in m; the last part gives m when its D is in km`],[`Two stations in line with the top`,`D = d tan θ₂/(tan θ₁ − tan θ₂)<br>h = D tan θ₁`]],[`Distance with two hairs (stadia)`,0,1,2,3,4,5,`Distance without hairs`,6,7,`Heights from angles`,8,9]);
NAGAR.scene(2,5,{
talk:[
["n",`Below the temple the ground drops into a deep gully full of thorns. The new drain has to cross it.`],
["d",`Bhagavān, the old plan says the gully is 80 m wide. But nobody could have pulled a tape across this. How did they get that number?`],
["v",`They guessed it. There's a better way, and you don't have to go down there. You only need someone on the other side to hold a staff.`],
["d",`And I measure the distance just by looking at the staff? How can looking give a distance?`],
["v",`You do it all the time. When a person walks away from you, they look smaller, and from that you know roughly how far they are. We'll do the same thing, but with numbers.`]
],
feeling:`<p>Two short hairs in the telescope cut off a length on a staff, and the distance is usually 100 times that length. If you look up or down, multiply by cos² θ, and the same reading gives the height difference too. It's quick and needs no tape, but every small reading error is multiplied by 100.</p>`,
voice:{who:`The staff across the gully speaks`,text:`<p>You need not climb down here to me<br>through thorn and stone to find how far.<br>Just look, and count what you can see<br>between the two small lines there are.</p><p>The more you see, the more the space,<br>a hundredfold from you to me.<br>So stay up there, and in your place<br>you'll know how wide the gap must be.</p>`},
mistakes:[`People forget to take off the 3 m of the mark.`],
why:[`The maker sets the distance between the hairs and the focal length so that the ratio f/i is exactly 100.`,`With this extra lens, the two lines of sight meet exactly at the centre of the instrument, so nothing has to be added.`,`One cos θ comes from the tilted view of the staff, and the other from turning the slope distance into a flat one. The small constant C gets only one.`,`The bar is 2 m long, so half of it is 1 m, and 1/tan(α/2) is cot(α/2).`,`It needs no tape along the ground, so it's fast where walking is hard.`,`A reading error of 1 mm on the staff becomes 100 mm in the distance.`]
});
NAGAR.lesson(2,6,[
["h",`How do I set it up?`],
["v",`Three things. Make the board level, so that the paper is flat. Put it so that the point on the paper is exactly above the point on the ground. And turn it so that the lines on the paper point the same way as the lines on the ground. This last one is called orientation.`],
["d",`How do I turn it correctly? With a compass?`],
["v",`You can, but iron nearby will spoil it. It's better to look back at the place you came from. If that line is already on the paper, lay the ruler along it and turn the whole board until you see the old station. Then it's right.`],
["h",`How do I draw something I can't reach?`],
["d",`The temple is across the river. I can see it, but I can't measure the distance.`],
["v",`You don't need to. Lay the sighting ruler, which is called an alidade, at your own point on the paper. Look at the temple and draw a line towards it. It is somewhere on that line. Then go to a second station and do the same.`],
["g",FIG.ptable,`Plane table by intersection. The temple is drawn from two stations, without anyone measuring how far it is.`],
["d",`And where the two lines cross, there is the temple! The only distance I ever measured was between my two stations.`],
["v",`[[g-planetable]] shows a real one at work.`],
["p",`g-planetable`,`A plane table in use. The board stands on a tripod, and the map is drawn right there.`],
["v",`What you just did is [[ptable]], and in the first part of [[ptable2]] you can draw the lines yourself. This is called intersection. If you can measure the distance to a thing, you need only one station. Draw the line and mark the distance to scale. That is radiation.`],
["t",`<table><caption>Four ways with the table</caption><thead><tr><th>Name</th><th>What you do</th></tr></thead><tbody><tr><td>Radiation</td><td>one station, draw and measure</td></tr><tr><td>Intersection</td><td>two stations, only draw. For places you can't reach</td></tr><tr><td>Traversing</td><td>from station to station</td></tr><tr><td>Resection</td><td>find yourself from places already on the paper</td></tr></tbody></table>`],
["d",`Are there bad places to stand for intersection?`],
["v",`Yes. If the two lines meet at a very small angle, you can't see exactly where they cross. Choose stations so that the lines meet at something between 30° and 120°.`],
["h",`What if I don't know where I am?`],
["d",`Suppose I climb to a good place that isn't on my map yet. I can see the temple, the water tank and the school, and all three are already drawn. Can I find my own place?`],
["v",`Yes, and this is the most famous problem with the plane table, the three-point problem. Turn the board roughly right. Then draw lines back from the temple, the tank and the school, as you see them.`],
["g",FIG.threept,`Triangle of error. The board was turned slightly wrong, so the three lines miss each other.`],
["d",`If the board is turned exactly right, all three lines should go through one point, and that's me.`],
["v",`And if it isn't, they make a small triangle as in [[threept]], called the triangle of error. Turn the board a little and try again. The triangle gets smaller, until it becomes a point. Try it in the second part of [[ptable2]].`],
["d",`How do I know which way to turn? It could take all day.`],
["v",`O. Lehmann gave two rules. If you are standing inside the big triangle made by the three known places, then your point is inside the small triangle too. And its distance from each line is in proportion to how far away that place is.`],
["v",`If you stand outside, the point lies on the same side of all three lines, always left or always right as you face the place.`],
["v",`If you see only two known places, it still works, but you need a second station nearby. Draw everything from there with the board turned by guess. The small angle between the drawn line and the true one tells you how far to turn it. It takes longer and it's less exact.`],
["v",`F. W. Bessel found a way without any trying. It uses only the ruler.`],
["g",FIG.bessel26,`Bessel's way to orient the table. a, b and c are the temple, the tank and the school on the paper. The line from d through b gives the right direction.`],
["t",`<table><caption>Bessel's steps, with [[bessel26]]</caption><thead><tr><th>Step</th><th>What you do</th></tr></thead><tbody><tr><td>1</td><td>Lay the ruler along ca. Turn the board until you see the temple over a. Clamp it</td></tr><tr><td>2</td><td>Turn the ruler around c until you see the tank, and draw a line</td></tr><tr><td>3</td><td>Lay the ruler along ac. Turn the board until you see the school over c. Clamp it</td></tr><tr><td>4</td><td>Turn the ruler around a until you see the tank, and draw a line. It meets the first one at d</td></tr><tr><td>5</td><td>Lay the ruler along db. Turn the board until you see the tank over b. Now it's oriented</td></tr><tr><td>6</td><td>Draw back from the temple and the school. Where the lines meet, you stand</td></tr></tbody></table>`],
["d",`Why does that work?`],
["v",`Because of circles. d lies on the circle through a, c and your own place p. And in one circle, equal arcs are seen under equal angles. So d, b and p must be on one line.`],
["v",`There is also a very simple way. Put tracing paper on the board, mark a point, and draw lines from it to the three places. Then slide the tracing paper over the map until each line passes through its own place. Prick through the point. That's where you are.`],
["s",`ptable2`,`First part: the temple from two stations. Second part: where am I?`],
["d",`Is there a case in which it can't work?`],
["v",`Yes. If you stand on the circle that goes through all three places, then every point on that circle sees them at the same angles. Choose another place, or another landmark.`],
["h",`When is it the wrong tool?`],
["v",`In rain and strong wind, because you are working with paper. And when you need exact numbers later, because there is no notebook to calculate from.`],
["d",`But for a first map of the lanes, where I want to see every well and every tree, I think it's the best one.`],
["v",`For that, yes.`]
]);
NAGAR.sheet(2,6,[[`Finest line on the ground`,`0.25 mm × (scale number)`],[`Length on the ground`,`L = l × n, for a scale of 1 : n`]],[`Scale`,0,1,`Ways with the table`,[0]]);
NAGAR.scene(2,6,{
talk:[
["n",`Early morning on the ghat. Deivyanshuu fixes a drawing board on a tripod and pins a clean sheet of paper to it.`],
["d",`Bhagavān, I have three old maps of this town, and no two of them agree. One even shows a pond that was filled thirty years ago. How do mistakes like that get into a map?`],
["v",`Often at the desk. Someone measures in the field and fills a notebook. A week later someone else draws the map from it, far away from the place. If a number is wrong, nobody can see it.`],
["d",`So if the map were drawn right here, while I'm looking at the lane...`],
["v",`Then you'd see at once when a line goes the wrong way. That is what this board is for. It is called a plane table.`]
],
feeling:`<p>With a plane table you draw the map in the field, while you look at the ground. Keep the board level, in place and turned the right way. A thing seen from two stations is where the two lines cross, so you don't need its distance. If you're at an unknown place, look at three known ones, and turn the board until all three lines meet.</p>`,
voice:{who:`The plane table speaks`,text:`<p>They drew their maps in some far room,<br>from numbers that they could not see.<br>They drew a pond, a lane, a tomb<br>where nothing any more may be.</p><p>Now set me level in the sun<br>and draw each thing you see from here.<br>If any line is wrongly done,<br>the town itself will make it clear.</p>`},
mistakes:[`People work equally hard on everything. Ask first what the pencil can show.`],
why:[`The point is where the two lines of sight cross, so its distance is never measured.`,`You find your own position by looking at three points that are already on the map.`,`Bessel found a way to solve it only by drawing lines on the sheet.`,`A line that is already drawn is longer and more exact than a compass needle, and iron can't disturb it.`,`You can draw many details in a short time, as long as you don't need very exact numbers.`,`You see the ground while you're drawing, so you notice at once when something is missing.`]
});
NAGAR.lesson(2,7,[
["h",`What is the scale of a photograph?`],
["v",`A camera looks straight down from an aeroplane. The lens has a focal length f, the aeroplane flies at a height H above the sea, and the ground is at a height h. The picture behind the lens and the ground below it make two similar triangles, as in [[airphoto]].`],
["g",FIG.airphoto,`Geometry of a vertical photograph. Two similar triangles: the small one inside the camera and the large one below it.`],
["v",`The lens has f = 0.2 m, the plane flies at H = 1500 m, and the ground lies at h = 500 m.`],
["b",`S = f/(H − h) = (0.2 m)/(1500 m − 500 m) = 1/5000`],
["d",`So 1 cm on the photograph is 50 m on the ground. But the hills are higher than the fields. Then they're closer to the camera.`],
["v",`And so they are shown at a larger scale. One photograph has many scales. If you're only told one, it is the scale for an average height.`],
["b",`11 cm on the photograph, 3 cm on a map 1 : 45 000: on the ground = 0.03 m × 45 000 = 1350 m
S = photograph/ground = f/(H − h), so H = h + f × ground/photograph
f = 21.5 cm, ground at 350 m: H = 350 m + (0.215 m × 1350 m)/(0.11 m) = 2989 m`],
["b",`where a point really lies: X = x (H − h)/f
Y = y (H − h)/f`],
["v",`The camera is never perfectly upright. Up to 3° it's called tilted, more is oblique. The middle of the photograph is the principal point. The point exactly below the lens is the nadir. Halfway in angle lies the isocentre.`],
["b",`from the middle to the isocentre: f tan(t/2)
to the nadir: f tan t`],
["v",`Tilt shifts the points too: outward on the side that points down, inward on the other. Measure the distance y from the isocentre along the slope:`],
["b",`d = y² sin t/(f − y sin t)
f = 200 mm, t = 1.5°, y = 72.6 mm, sin 1.5° = 0.0262: d = ((72.6 mm)² × 0.0262)/(200 mm − 72.6 mm × 0.0262) = 0.70 mm`],
["h",`Why do tall things lean?`],
["d",`In photographs taken from above, I've seen towers that all lean outward, as if they were falling away from the middle. Is that the same thing?`],
["v",`It is. Look down on one in the first part of [[plane]]. The top of the tower is closer to the camera than its foot, so it's shown further from the centre. The foot and the top, which are above each other, are now at two different places. This is called relief displacement.`],
["b",`d = r h/H`],
["b",`if the foot stands at h₁: d = r h/(H − h₁)
80 m tower on ground at 1150 m, H = 3000 m, r = 72.5 mm: d = (72.5 mm × 80 m)/(3000 m − 1150 m) = 3.1 mm`],
["g",FIG.relief27,`Why a hill leans outward. T is its top, F its foot, both seen by the same camera.`],
["v",`The reason lies in [[relief27]]. The ray to the top T hits the ground further out, by the piece Δ. The small triangle at the hill and the large one below the camera have the same shape, so Δ is to the whole distance as h is to H. On the photograph the same: d is to r as h is to H. Here r is how far the top is from the centre of the photograph. In a photograph taken from 4000 m, for a hill 500 m high, at 96 mm from the centre:`],
["b",`d = r h/H = (96 mm × 500 m)/(4000 m) = 12 mm`],
["d",`And exactly in the centre it's zero, because there you look straight down on it. Then can I turn this round? If I measure how much a tower leans, I'd know how tall it is.`],
["v",`Yes! Many heights are measured in this way.`],
["h",`How do we see heights in flat pictures?`],
["d",`My two eyes see a tree from two slightly different places, and so I know how far away it is. Could the aeroplane do that?`],
["v",`Hold up a finger and close one eye, then the other. The finger jumps. A near finger jumps further than a far tree. This jump is the parallax. In two photographs the top of a tower jumps further than its foot, by Δp:`],
["b",`height difference = H Δp/(b + Δp)
H above the ground, b = distance of the two centres on the photograph`],
["b",`H = 4000 m, b = 88.2 mm, Δp = 1.8 mm: height difference = (4000 m × 1.8 mm)/(88.2 mm + 1.8 mm) = 80 m`],
["v",`That is exactly what it does. It takes the next photograph before it has left the area of the last one. Every place is then in two photographs, seen from two positions. They overlap by about 60 % along the flight and by about 30 % between one strip and the next. The second part of [[plane]] shows both.`],
["v",`So each new photograph adds only 40 % of its length and 70 % of its width. To cover 150 km² with photographs of 23 cm × 23 cm at a scale of 1 in 10 000, each one covers 2.3 km × 2.3 km.`],
["v",`With 65 % overlap, three photographs in a row share 2 × 65 − 100 = 30 %.`],
["b",`new ground in each photograph = (0.4 × 2.3 km) × (0.7 × 2.3 km) = 1.48 km²`],
["b",`number = whole area/new ground = (150 km²)/(1.48 km²) = 101 photographs`],
["d",`And a few extra ones for the edges.`],
["v",`If you know the length and the width, count them properly:`],
["b",`in a strip: L/[(1 − 0.6) l/S] + 1
strips: W/[(1 − 0.3) w/S] + 1, each rounded up`],
["b",`25 × 20 km, 1 : 10 000, pictures of 23 cm
in each strip: (25 km)/(0.4 × 2.3 km) + 1 = 28.2, so 29
strips: (20 km)/(0.7 × 2.3 km) + 1 = 13.4, so 14
in all 29 × 14 = 406 photographs`],
["b",`time between two = (1 − 0.6) l/(S × speed)
20 cm, 1 : 15 000: new ground = 0.4 × 0.20 m × 15 000 = 1200 m
200 km/h = 55.6 m/s: time = (1200 m)/(55.6 m/s) = 21.6 s`],
["g",FIG.crab27,`Wind from the side: the photographs drift, or they stand crooked.`],
["v",`If the wind pushes the plane off its line, that's drift. If the pilot turns the nose against it and leaves the camera as it is, the pictures stand crooked, and that's crab. [[crab27]] shows both.`],
["h",`What can a satellite see?`],
["d",`What about satellites? They're hundreds of kilometres away.`],
["v",`They see more than your eyes do. Healthy leaves reflect a lot of infrared light, which you can't see. So in an infrared picture a sick field looks different days before the farmer notices. Radar works through clouds and at night.`],
["d",`How do I know whether a certain satellite is good enough for my work?`],
["v",`Ask four questions. How small a thing can it see? How many colours does it separate? How fine are the steps between light and dark? And how often does it come back? These are the four kinds of resolution: spatial, spectral, radiometric and temporal.`],
["d",`To count houses I need the first. To watch a flood I need the last.`],
["h",`How does my phone know where I am?`],
["v",`It listens to satellites. Each one sends out the exact time. The signal takes a moment to reach you, and from that your phone knows how far away the satellite is. With three distances, only one place on earth fits. Try it in the third part of [[plane]].`],
["d",`Then why do people say that four satellites are needed?`],
["v",`Because the clock in your phone is cheap. If it's wrong by a millionth of a second, the distance is wrong by 300 m. So the error of your clock is a fourth unknown, and for four unknowns you need four satellites.`],
["s",`plane`,`First part: a tower leans. Second part: overlap. Third part: where is my phone?`],
["d",`My phone is often wrong by a few metres. How can surveyors use this for boundaries?`],
["v",`They put a second receiver on a point whose position they know. It sees how wrong the satellites are at this moment and sends the correction by radio. Both receivers have nearly the same error, so it cancels. This gives you a few centimetres.`],
["h",`How did people find their place before satellites?`],
["d",`The old maps are quite good. And they had no phones.`],
["g",FIG.pole27,`The height of the Pole Star above the horizon is your latitude.`],
["v",`They had the stars. The Pole Star stands almost exactly above the North Pole. At the pole it's straight over your head, at the equator it lies on the horizon. In between, as in [[pole27]], its height is your latitude.`],
["b",`latitude = height of the Pole Star above the horizon
25°30′ measured, 1′ taken off because the air bends the light: 25°29′ N`],
["v",`The same star gives you true north, and so the bearing of your first line. For the longitude you need a clock. The earth turns by 15° in an hour, so compare your noon with the noon of a known place.`],
["b",`your noon 20 minutes later than there: (20 min)/(60 min) × 15° = 5° further west`],
["d",`So this was field astronomy. The sky was their satellite.`],
["h",`Can I trust the screen?`],
["d",`With all this, why did you teach me the tape and the level first?`],
["v",`Because a screen will always show you a number, even when it's wrong. You must be able to check it. In a narrow lane with high walls, the signal bounces around, and your receiver may be off by metres without telling you. Then one tape is enough to find out.`]
]);
NAGAR.sheet(2,7,[[`Photo scale`,`S = f/(H − h)`],[`Flying height`,`H = h + f × (length on the ground)/(length on the photograph)`],[`Real position of a point`,`X = x (H − h)/f<br>Y = y (H − h)/f`],[`Relief displacement`,`d = rh/H`],[`Relief, foot at the height h₁`,`d = r h/(H − h₁)`],[`Height from parallax`,`H Δp/(b + Δp)`],[`Tilt`,`d = y² sin t/(f − y sin t)`],[`Isocentre and nadir`,`f tan(t/2) and f tan t from the middle`],[`Number of photographs`,`N = A/[L (1 − p_l) W (1 − p_w)]`],[`Photographs in a strip, 60 % overlap`,`L/[(1 − 0.6) l/S] + 1`],[`Strips, 30 % overlap`,`W/[(1 − 0.3) w/S] + 1`],[`Time between two photographs`,`(1 − 0.6) l/(S × speed)`,`l and S give metres on the ground, speed in m/s, time in s`],[`Latitude`,`height of the Pole Star above the horizon`]],[`Scale and flying height`,0,1,2,`Heights from photographs`,3,4,5,`Tilted photograph`,6,7,`How many photographs`,8,9,10,11,`Position on the earth`,12]);
NAGAR.scene(2,7,{
talk:[
["n",`At dawn they stand on the roof of the hill temple. The whole town lies below them.`],
["d",`Bhagavān, from here I can see in one minute what took me a week to measure. Why don't we just take a photograph from above and call it a map?`],
["v",`Because a photograph isn't a map yet. On a map, 1 cm stands for the same distance everywhere. In a photograph, it doesn't. Things that are closer to the camera look larger, and tall things seem to lean over.`],
["d",`But if I know exactly how it's distorted, I could correct it.`],
["v",`Yes. That's how nearly all maps are made today. Let's see what goes wrong in a photograph, and how to put it right.`]
],
feeling:`<p>A photograph from above becomes a map only after it has been corrected. Its scale depends on the height of the ground, and tall things lean away from the centre. With photographs that overlap, heights can be measured as well. Satellites see light that our eyes can't. A receiver needs four satellites, three for its position and one for its clock.</p>`,
voice:{who:`The satellite speaks`,text:`<p>I pass above you, night and day,<br>and look on every lane and wall.<br>I saw the ponds all go away,<br>I saw the trees of your hills fall.</p><p>I have the years that you forgot.<br>Come, lay my pictures side by side,<br>and see what was, and what is not,<br>and where the water used to glide.</p>`},
mistakes:[`In (a) people take 1500. The camera flies 1000 m above the ground.`],
why:[`The higher the ground, the closer it is to the camera, and the larger it looks. That's why h is subtracted from H.`,`At the centre the camera looks straight down, so the top of a tower is exactly above its foot.`,`Every place must be in two photographs, so that its height can be measured.`,`There are three unknowns for the position and one for the error of the receiver's clock.`,`It sends out its own light and measures what comes back, so it doesn't need the sun.`,`In d = rh/H, H is below the line, so flying higher makes the lean smaller.`]
});
NAGAR.lesson(2,8,[
["h",`What do I need to know about the curve?`],
["v",`Two things: the radius, and by how much the road changes its direction. The two straight parts would meet at a point called the point of intersection. There they make an angle of 140°.`],
["d",`If the road went straight on, the angle would be 180°. So it turns by 180° − 140° = 40°.`],
["v",`Good. That's the deflection angle, Δ. Many people put in 140 and get nonsense. Now find T, R and the rest in [[curve]].`],
["g",FIG.curve,`Elements of a simple circular curve. The parts of a circular curve.`],
["b",`tangent length: T = R tan(Δ/2) = 600 m × tan 20° = 218.4 m`],
["b",`length of the curve: L = R Δ π/180° = (600 m × 40° × π)/180° = 418.9 m`],
["b",`chord from end to end: 2R sin(Δ/2) = 2 × 600 m × sin 20° = 410.4 m
middle of the chord to the curve: R (1 − cos(Δ/2)) = 600 m × (1 − 0.9397) = 36.2 m
from the corner to the curve: R (sec(Δ/2) − 1) = 600 m × (1.0642 − 1) = 38.5 m`],
["v",`Some people give the degree of a curve instead of the radius. That's the angle for 30 m of it, or for 20 m:`],
["b",`angle in degrees = arc/R × 180/π
30 × 180/π = 1719, so D = 1719/R for 30 m
20 × 180/π = 1146, so D = 1146/R for 20 m
R = 500 m: D = 1719/500 = 3.44° for 30 m`],
["h",`Where does the curve begin?`],
["v",`Along a road, every point has a chainage, its distance from the start. The point of intersection is at 1585.60 m. Go back by the tangent length.`],
["b",`start: 1585.60 m − 218.38 m = 1367.22 m
end: 1367.22 m + 418.88 m = 1786.10 m`],
["d",`Why not add the tangent length again to find the end?`],
["v",`Because nobody drives to the point of intersection. The road follows the curve, and that's shorter than the two tangents.`],
["d",`And if the corner lies in a pond?`],
["v",`Then join the two straights by a line PQ on dry land, and measure it and the angles at P and Q. That gives you a triangle, and the triangle gives you the corner.`],
["g",FIG.pond28,`The corner lies in a pond. The line PQ on dry land replaces it.`],
["v",`That's [[pond28]], from class.`],
["b",`PQ = 265.45 m, inside angles 44°24′ and 35°36′: Δ = 80°
P to the corner = (265.45 m × sin 35°36′)/sin 80° = 156.9 m`],
["b",`R = 382 m: T = 382 m × tan 40° = 320.5 m, so the curve begins 320.5 m − 156.9 m = 163.6 m before P`],
["h",`How do I put the pegs?`],
["v",`Stand at the start and look along the straight road. Turn the telescope by a small angle, measure 20 m, and put a peg where the two meet. Then turn further, and measure 20 m from the last peg.`],
["b",`angle to turn = half of the angle at the centre = c/(2R), and one radian has 3437.7′, so 1718.9 c/R
for each 20 m, in minutes: (1718.9′ × 20 m)/(600 m) = 57.3′`],
["d",`How does the circle come out of that?`],
["v",`From a rule that you learned at school. The angle between a tangent and a chord is half of the angle at the centre. For equal chords, the angle grows by the same amount each time. William Rankine used this for railways.`],
["v",`Put them in one by one in the first part of [[pegs]]. The pegs should stand at round numbers. So the first piece and the last are shorter:`],
["b",`start at 3333.42 m, end at 3551.59 m
pieces: 6.58 m to reach 3340 m, ten of 20 m, and 11.59 m
their angles, with R = 250 m: 0°45′, ten times 2°17.5′, 1°19.7′
together 25°, half of 50°`],
["d",`And without a theodolite?`],
["t",`<table><caption>Pegs with a tape alone</caption><thead><tr><th>From</th><th>Offset at the distance x</th></tr></thead><tbody><tr><td>The tangent, straight across</td><td>R − √(R² − x²), about x²/2R</td></tr><tr><td>The tangent, towards the centre</td><td>√(R² + x²) − R, about x²/2R</td></tr><tr><td>The long chord, x from its middle</td><td>√(R² − x²) − R cos(Δ/2)</td></tr><tr><td>The last chord, made longer</td><td>c_n (c_n + c_{n−1})/2R</td></tr></tbody></table>`],
["v",`On rough ground, take two theodolites, one at each end. Then nobody has to measure a length at all.`],
["d",`So the first peg is at 57.3 minutes, the second at 1°54.6′, the third at 2°51.9′. And the last must be 20°, half of 40. That's my check!`],
["v",`Yes. If it isn't, go back and look for the mistake before anyone digs.`],
["h",`Why not go straight into the circle?`],
["d",`A driver on the straight road has the steering wheel in the middle. At the first peg of the circle, they'd have to turn it at once.`],
["v",`And the passengers would be thrown to the side. So between the straight and the circle there's a curve that gets tighter little by little, a transition. To make room for it, the circle moves inward a bit. Drive it at 60 km/h in [[pegs]], straight into the circle in the second part, with the transition in the third.`],
["b",`shift = L²/(24 R) = (100 m)²/(24 × 600 m) = 0.69 m`],
["d",`Only 69 cm, for a transition of 100 m. And the road can be tilted along the same length.`],
["v",`Exactly. So it has three jobs: the steering, the tilt and the widening all grow together.`],
["b",`angle turned at its end = L/(2R), in radians
7° = 0.1222 radians with R = 400 m: L = 2 × 400 m × 0.1222 = 97.7 m`],
["b",`whole tangent = (R + shift) tan(Δ/2) + L/2`],
["v",`Another curve does the job from end to end, the lemniscate, a loop like a lying 8. There the road turns three times as fast as your view from the start. At its top the road has done half of the whole turn, Δ/2. So from the start you see the top at a third of that, a sixth of Δ.`],
["b",`true spiral: length × radius = the same everywhere
for small angles: y = l³/(6 R L)`],
["b",`length for comfort: L = v³/(a R)
v = 17.2 m/s, R = 300 m, and the sideways push may grow by a = 0.3 m/s² in each second: L = (17.2 m/s)³/(0.3 m/s³ × 300 m) = 56 m`],
["s",`pegs`,`First part: peg by peg. Second part: a car goes straight into the circle. Third part: with a transition.`],
["h",`What other curves are there?`],
["v",`Two arcs with different radii that bend the same way make a compound curve. Two that bend in opposite directions make a reverse curve, like an S.`],
["d",`In an S the road would have to tilt to the left and then at once to the right.`],
["v",`That's why you don't use it where people drive fast, unless there's a straight piece in between. And where a road goes over a hill, you need a curve standing upright. That's a parabola, because then the slope changes by the same amount on every metre.`],
["v",`If the road bends downward it's a summit curve, if it bends upward a valley curve. A rise that only gets gentler is also a summit.`],
["b",`length = change of the slope/what's allowed for each metre
+3 % to +1 % is a change of 2 %, and 0.1 % is allowed in 30 m: L = (2 %)/(0.1 %) × 30 m = 600 m`],
["b",`corner at a height of 60 m, +2 % and −3 %, 1 % in 100 m: the slope changes by 5 %, so L = 5 × 100 m = 500 m
it begins 250 m before the corner, at 60 m − 0.02 × 250 m = 55 m`],
["b",`below the tangent: y = (g₁ − g₂) x²/(2L)`]
]);
NAGAR.sheet(2,8,[[`Degree of a curve`,`D = 1719/R for 30 m<br>D = 1146/R for 20 m`,`R in m, D in degrees`],[`Tangent length`,`T = R tan(Δ/2)`],[`Curve length`,`L = πRΔ/180`,`Δ in degrees, L and R in m`],[`Long chord`,`2R sin(Δ/2)`],[`Middle of the chord to the curve`,`R (1 − cos(Δ/2))`],[`Corner to the curve`,`R (sec(Δ/2) − 1)`],[`Start and end of the curve`,`start = chainage of the corner − T<br>end = start + L`],[`Deflection angle`,`δ = 1718.9c/R (min)`,`δ in minutes of angle, c and R in m`],[`Peg from the tangent, straight across`,`R − √(R² − x²), about x²/(2R)`],[`Peg from the tangent, towards the centre`,`√(R² + x²) − R, about x²/(2R)`],[`Peg from the long chord`,`√(R² − x²) − R cos(Δ/2)`],[`Peg from the last chord, made longer`,`c_n (c_n + c_{n−1})/(2R)`],[`Shift`,`S = L²/(24R)`],[`Angle at the end of the transition`,`L/(2R) in radians`],[`Whole tangent with transition`,`(R + shift) tan(Δ/2) + L/2`],[`Shape of the transition`,`y = l³/(6 R L)`],[`Transition`,`length × radius = the same everywhere`],[`Length for comfort`,`L = v³/(a R)`,`v in m/s, a in m/s³, R and L in m (with V in km/h: L = V³ ÷ (46.7 a R))`],[`Vertical curve, below the tangent`,`y = (g₁ − g₂) x²/(2L)`]],[`Circular curve`,0,1,2,3,4,5,6,`Setting out the circle`,7,8,9,10,11,[0],`Transition curve`,12,13,14,15,16,17,`Vertical curve`,18]);
NAGAR.scene(2,8,{
talk:[
["n",`Back at the sharp curve near the rock. Deivyanshuu has put up a theodolite exactly where the straight road ends and the bend begins.`],
["d",`Bhagavān, the new road should follow a circle with a radius of 600 m. On paper that's easy, I take a pair of compasses. But out here the centre of the circle would be somewhere behind that hill. How do I draw a circle when I can't reach its middle?`],
["v",`You don't need the middle. A circle can also be drawn from one of its own points, with angles and short lengths. It's done from just where you're standing.`],
["d",`So that each peg lands exactly on the circle, though nobody has ever seen its centre?`],
["v",`Yes. The old curve was pegged by eye. It gets tighter near the rock, and a driver can't know that. Let's do it properly.`]
],
feeling:`<p>You don't need the centre to set out a curve. From its starting point, turn the telescope by equal small angles and measure equal chords. The last angle must be half of the total turn. Before the circle comes a transition, where the bend and the tilt of the road grow slowly.</p>`,
voice:{who:`The curve speaks`,text:`<p>They pegged me with a squinting eye,<br>a little wide, a little tight.<br>The bus came round, and none knew why<br>it left the road that rainy night.</p><p>Now turn your glass by fifty-seven,<br>and lay your twenty metres true,<br>and peg by peg, beneath the heaven,<br>a perfect ring will come to you.</p>`},
mistakes:[`People put in 140° for Δ. Then T is 1649 m.`,`People take 120° again. Always make a small drawing first.`],
why:[`In the triangle between the point of intersection, the tangent point and the centre, the angle at the centre is Δ/2.`,`It's half of the angle at the centre, changed into minutes.`,`The transition needs room, so the circle moves inward by this amount.`,`The road changes its direction by what's missing to 180°.`,`In a reverse curve they'd bend in opposite directions.`,`At the point where the bend changes sides, the road would have to be tilted both ways at once.`]
});
NAGAR.lesson(2,9,[
["h",`From what should I measure?`],
["v",`From fixed points whose position is known and which can't move. Put at least two on every site, set in concrete, away from where people dig. All else is measured from them.`],
["d",`So an old wall is never a starting point, however straight it looks.`],
["v",`No. You can measure to it, to see where it is. But not from it.`],
["h",`How do I make a right angle without an instrument?`],
["d",`For a house, we don't always have a theodolite. How did the old builders do it?`],
["v",`With a rope that has twelve equal parts. Stretch it in the first part of [[square2]]. Make a triangle with sides of 3, 4 and 5 parts. The angle between the 3 and the 4 is exactly 90°.`],
["b",`3² + 4² = 5² → on site: 3 m, 4 m, 5 m, or better 6 m, 8 m, 10 m`],
["d",`Why is the larger one better?`],
["v",`A mistake of 1 cm in 5 m matters twice as much as 1 cm in 10 m.`],
["h",`How do I know that the rectangle is right?`],
["d",`Opposite sides can be equal, and it can still lean, like a pushed box.`],
["v",`And then the diagonals are different, as on the right in [[square]]. So measure both. For 15 m by 20 m, both must be 25.00 m.`],
["g",FIG.square,`Equal sides aren't enough. The diagonals must be equal too.`],
["b",`diagonal = √(length² + width²) = √((20 m)² + (15 m)²) = 25.00 m`],
["v",`Push the leaning one straight in the second part of [[square2]].`],
["d",`Two measurements, one minute. They would have found it before the first spade.`],
["s",`square2`,`First part: the rope of twelve parts. Second part: measure both diagonals.`],
["h",`How do the lines survive the digging?`],
["d",`When the trench is dug, the pegs at the corners are gone. How does anyone find the line again?`],
["v",`You put the marks outside. Drive in boards about 1 to 2 m beyond the trench, at each end of every wall, and cut a notch where the line passes. Whenever you need it, stretch a string from notch to notch, as in [[boards]].`],
["g",FIG.boards,`Boards outside the trenches keep the lines while the digging goes on.`],
["d",`And I can take the string away while they dig, and put it back exactly. I can also mark the width of the trench and of the wall on the same board.`],
["v",`And the height. The top of the boards can all be set to one level, so that you measure down from them.`],
["h",`How is a bridge set out?`],
["d",`For the new bridge, one pier stands in the middle of the river. I can't stretch a tape there.`],
["g",FIG.pier29,`A pier in the river, set out from both ends of a line on the bank.`],
["v",`Look at [[pier29]]. Measure one long line on the bank very carefully. From its two ends, measure the angles to the place of the pier. Where the two sights cross, there's the pier.`],
["d",`That's the plane table again, or a triangle with one known side.`],
["v",`And set it out from both banks. If the two results agree within a few millimetres, pour the concrete. If not, find out why.`],
["b",`base line 200 m, 60° at A and 70° at B, so 50° at the pier
from A to the pier: (200 m × sin 70°)/sin 50° = 245.3 m
across the river: 245.3 m × sin 60° = 212.5 m`],
["h",`When do I check?`],
["v",`After setting out, before digging. After digging, before the concrete. And before the first course of bricks. Each time by someone who didn't do it themselves.`],
["d",`And here? The trenches are dug but empty.`],
["v",`Then you've come at the right time. Fill them again and start once more from the pegs on the drawing. It costs two days. In a month it would have cost the building.`]
]);
NAGAR.sheet(2,9,[[`Right angle with a rope`,`3² + 4² = 5²`],[`Check of a rectangle`,`both diagonals = √(length² + width²)`],[`Pier from two angles`,`AP = AB sin B/sin P`]],[`Right angles and distances`,0,1,2]);
NAGAR.scene(2,9,{
talk:[
["n",`The trenches for the new clinic are dug. Deivyanshuu lays a tape from corner to corner. Then across the other way.`],
["d",`Bhagavān, one diagonal is 25.00 m and the other 25.31 m. And the whole building stands almost a metre too close to the drain. The mason worked carefully. The walls are straight and the trenches are clean. Where did it go wrong?`],
["v",`Ask where they began to measure.`],
["d",`From the old compound wall, they say. It was there, and it looked straight.`],
["v",`And nobody had ever measured that wall. They passed its fault on to the clinic, very carefully.`]
],
feeling:`<p>Setting out brings the drawing onto the ground. Measure from fixed reference points, never from an old wall. Make right angles with a 3-4-5 triangle and check that both diagonals are equal. Put boards outside the trenches to keep the lines. And let someone else check it before the concrete comes.</p>`,
voice:{who:`The corner peg speaks`,text:`<p>I'm but a stick with a nail in my head,<br>I stand in the grass, I'm easy to miss.<br>They measured from that old wall instead,<br>and that's how the clinic came out like this.</p><p>Begin with me, and measure twice,<br>from corner to corner, and cross again.<br>One minute of care is a little price<br>for walls that are square in the sun and rain.</p>`},
mistakes:[`People measure only the four sides. They were all right.`,`People choose a short base line. Then the angle at the pier is small, and every error grows.`],
why:[`If they stood at the edge, they'd be dug away, and the lines would be lost.`,`A leaning figure has one long diagonal and one short one.`,`From the middle lines, the width of the trench and of the wall can be measured to both sides.`,`Nobody can stretch a tape across a wide river, but angles can be measured from the banks.`,`3² + 4² = 5², so the angle between the two shorter sides is 90°.`,`If the wall is crooked or in the wrong place, the new building will be too.`]
});
NAGAR.lesson(2,10,[
["h",`Where does rock come from?`],
["v",`There are three ways. Some rock was once liquid and cooled down: granite deep in the earth, basalt from volcanoes. Some was sand or mud at the bottom of a sea and was pressed together: sandstone, shale, limestone. And some was changed later by heat and pressure: marble, slate, gneiss.`],
["d",`As an engineer, why should I care how it was born?`],
["v",`Because it tells you what to be afraid of. Granite is strong but has cracks from cooling. Shale turns to mud when it gets wet. Limestone is dissolved by rain, so it may have caves. Slate splits into sheets.`],
["h",`How do I describe rock that's tilted?`],
["v",`With two directions. Imagine water standing against a tilted slab. The line where the surface touches it is the strike. At a right angle to that, the slab goes down. How steeply, and in which direction, is the dip. Both stand in [[dipstrike]].`],
["g",FIG.dipstrike,`Strike and dip of a tilted layer.`],
["d",`The dip tells me which way a block would slide.`],
["v",`And that's the first question on every slope.`],
["h",`Why was the old tank in the wrong place?`],
["g",FIG.dipslope,`The same rock with its layers leaning out of the hill and into it.`],
["v",`Compare the two sides in [[dipslope]]. The first part of [[rocks]] lets you cut into both.`],
["d",`Here the layers lean towards the valley. So the road cut away their foot, and nothing was holding them any more.`],
["v",`Yes. And then rain went into the gaps. It presses them apart and makes them slippery. A block moved by a few centimetres, and half of the tank went with it.`],
["d",`On the other side of the hill, the same layers must lean into the hill. There they can't slide!`],
["v",`So that's where the new tank goes. The same rock, the same hill, 200 m further. It costs nothing more.`],
["h",`What are folds and faults?`],
["d",`In one place the layers are bent like a carpet. And over there they suddenly stop.`],
["v",`Make both in the second part of [[rocks]]. The first is a fold. The earth was pressed from the sides, slowly, for millions of years. An upward arch is an anticline, and a downward one is a syncline. Water collects in a syncline, so a tunnel there gets wet.`],
["v",`The second is a fault. There the rock has broken, and one side has moved. Along it, the stone is often crushed to clay. [[g-fault]] shows a small one.`],
["p",`g-fault`,`A small fault in limestone.`],
["d",`Can I build across a fault?`],
["v",`Avoid it if you can. It may leak, and it's weak. And if it's still active, it can move again in an earthquake.`],
["h",`What does a dam need?`],
["v",`Rock that's strong, tight, and leans upstream.`],
["d",`Because then the water pushes the dam against the edges of the layers, and not along them?`],
["v",`Just so. If they lean downstream, the dam could slide on them, and the water finds its way out along the gaps.`],
["h",`How do I look inside the hill?`],
["d",`At the surface I can see only a little. What's below?`],
["v",`Drill into it with a hollow bit and bring up a core, a long stick of rock. Then lay the pieces in a box. Count only those that are longer than 10 cm. Do it in the third part of [[rocks]]; [[IiAf5rFtNsY]] shows such a drill. [[g-corebox]] is such a box from a real hole.`],
["p",`g-corebox`,`Drill cores in their box. You can see where the rock is broken.`],
["b",`RQD = length of all pieces over 10 cm/length drilled × 100`],
["g",FIG.core210,`One metre of core. Only the blue pieces count.`],
["v",`[[core210]] shows our first metre.`],
["b",`pieces of 25, 18, 12, 8, 14 and 5 cm in 1 m, 8 and 5 don't count
RQD = (25 cm + 18 cm + 12 cm + 14 cm)/(100 cm) = 0.69 = 69 %`],
["d",`So it doesn't tell me how hard the rock is, but how broken.`],
["v",`That's what matters more. Above 75 % is good, and below 25 % is very poor. And between the holes, use sound waves. In solid rock they're fast, in broken rock slow.`],
["s",`rocks`,`First part: which side slides? Second part: fold and fault. Third part: count the core.`],
["y",`IiAf5rFtNsY`,`A core drill at work on a building site, and the pieces that come up (8 minutes).`],
["d",`How deep should I drill for the tank?`],
["v",`Until you've gone through the weathered part and some metres into sound rock. And always at least two holes, so that you can see how the layers lean.`]
]);
NAGAR.sheet(2,10,[[`Rock quality`,`RQD = (length of all pieces over 10 cm)/(length drilled) × 100`]],[`Rock`,0]);
NAGAR.scene(2,10,{
talk:[
["n",`A road has been cut into the hill. The bare rock lies open, grey slabs on top of each other, all leaning towards the valley.`],
["d",`Bhagavān, the old tank stood on this hill, on solid rock. I thought there could be no better ground. And still it cracked when a whole block moved. How can rock move?`],
["v",`Push against a stack of books that lies flat. Nothing happens. Now tilt the shelf.`],
["d",`They slide. Not because the books are weak, but because there's nothing between them.`],
["v",`Look at those lines in the rock. Each is a place where it has already parted. The stone between them is as hard as you think. The lines aren't.`]
],
feeling:`<p>Rock is hard, but it's split by layers and joints, and it fails along those. Strike and dip tell you how a layer lies. If the layers lean out of a slope, blocks can slide. If they lean into the hill, they can't. For a dam they should lean upstream. Cores show how broken the rock is.</p>`,
voice:{who:`The tilted rock speaks`,text:`<p>I am as hard as you have heard,<br>no hammer makes a mark on me.<br>But I am many, sheet on sheet, third<br>on second, leaning to the sea.</p><p>You cut my foot to make a road,<br>you set a lake upon my back.<br>I held as long as I was owed,<br>then slid along an ancient crack.</p>`},
mistakes:[`People add all pieces, 82 cm. Then the rock looks better than it is.`],
why:[`It cooled slowly, deep in the earth, so its crystals could grow large.`,`Heat and pressure changed the limestone into larger, interlocking crystals.`,`The water then pushes the dam against the layers, and the seepage has a longer way.`,`You lay out the pieces of the core and add up those that are longer than 10 cm.`,`Rain with a little carbon dioxide slowly dissolves it and leaves caves.`,`The block lies on a tilted surface with nothing in front of it, like a book on a tilted shelf.`]
});
