/* Act 9: the story and the lesson of each chapter. Generated from _build/nagar/text/act9.txt by tools/build_text.py */
NAGAR.lesson(9,1,[
["h",`What must I know about the steel?`],
["v",`Two stresses. fy, at which it begins to stretch, and fu, the most it can take. For the usual grade, E250, they are 250 and 410 N/mm². And it must stretch by at least about 20 % before it breaks.`],
["d",`Why does the code ask for the stretching? A beam isn't supposed to stretch by 20 % anyway.`],
["v",`Because no structure is perfect. One bolt hole is a bit off, and one bolt gets more than its share. If the steel can stretch, the others take over. If it can't, that bolt breaks, then the next.`],
["t",`<table><caption>Grades of steel (IS 2062), stresses in N/mm²</caption><thead><tr><th>Grade</th><th>f_y up to 20 mm</th><th>f_y 20 to 40 mm</th><th>f_y above 40 mm</th><th>f_u</th></tr></thead><tbody><tr><td>E250</td><td>250</td><td>240</td><td>230</td><td>410</td></tr><tr><td>E300</td><td>300</td><td>290</td><td>280</td><td>440</td></tr><tr><td>E350</td><td>350</td><td>330</td><td>320</td><td>490</td></tr><tr><td>E410</td><td>410</td><td>390</td><td>380</td><td>540</td></tr><tr><td>E450</td><td>450</td><td>430</td><td>420</td><td>570</td></tr></tbody></table>`],
["v",`For every grade: E = 200 000, G = 80 000 N/mm², Poisson's ratio 0.3 while it's elastic and 0.5 when it flows. It gets longer by 0.000 012 for each degree.`],
["d",`Why is a thick plate weaker than a thin one of the same steel?`],
["v",`A thin plate is rolled more often, so its grains are finer. And a thick one cools slowly.`],
["t",`<table><caption>Steel or concrete?</caption><thead><tr><th>For steel</th><th>Against steel</th></tr></thead><tbody><tr><td>strong for its weight</td><td>rusts</td></tr><tr><td>stretches, so it warns</td><td>loses its strength in a fire above about 500 °C</td></tr><tr><td>quick to put up, easy to change</td><td>thin parts buckle</td></tr><tr><td>can be melted and used again</td><td>cracks after millions of loads</td></tr></tbody></table>`],
["h",`How is safety built in?`],
["d",`In concrete we used 1.15 and 1.5. What is it for steel?`],
["v",`1.10 against stretching, and 1.25 against breaking.`],
["d",`Why is the second one larger?`],
["v",`When steel stretches, you see it and have time. When it breaks, it's over.`],
["v",`And the loads are multiplied by 1.5, as for concrete.`],
["t",`<table><caption>Safety factors for steel (IS 800:2007)</caption><thead><tr><th>What fails</th><th>Factor</th></tr></thead><tbody><tr><td>Yielding, buckling</td><td>1.10</td></tr><tr><td>Breaking</td><td>1.25</td></tr><tr><td>Bolts and rivets, shop or site</td><td>1.25</td></tr><tr><td>Welds made in the shop</td><td>1.25</td></tr><tr><td>Welds made on site</td><td>1.50</td></tr></tbody></table>`],
["t",`<table><caption>Load factors</caption><thead><tr><th>Loads</th><th>Dead</th><th>Imposed</th><th>Wind or earthquake</th></tr></thead><tbody><tr><td>Dead + imposed</td><td>1.5</td><td>1.5</td><td>–</td></tr><tr><td>Dead + wind</td><td>1.5 or 0.9</td><td>–</td><td>1.5</td></tr><tr><td>All, imposed load leading</td><td>1.2</td><td>1.2</td><td>0.6</td></tr><tr><td>All, wind leading</td><td>1.2</td><td>1.2</td><td>1.2</td></tr></tbody></table>`],
["v",`There were two older ways. In the working stress method, you divided f_y by a safety of 1.67 for ties, beams and short columns, 1.92 for long columns. The plastic method multiplied the loads by 1.7, or by 1.3 with wind.`],
["v",`From class: a beam of 6 m with 15 kN/m dead, 10 kN/m imposed and 5 kN/m from wind. The three sums are 1.5 × (15 + 10) = 37.5 kN/m, 0.9 × 15 + 1.5 × 5 = 21 kN/m and 1.2 × (15 + 10 + 5) = 36 kN/m. So 37.5 kN/m decides:`],
["b",`M = w L²/8 = (37.5 kN/m × (6 m)²)/8 = 168.75 kN·m
V = w L/2 = (37.5 kN/m × 6 m)/2 = 112.5 kN`],
["b",`for the sag, without factors: 15 + 0.8 × (10 + 5) = 27 kN/m
that's more than 15 + 10 = 25 kN/m`],
["h",`Can every shape use its full strength?`],
["d",`If I make a beam from very thin plates, set far apart, I could save a lot of steel. Is there a limit?`],
["v",`Press a thin sheet of tin from its edge. It buckles long before it's strong. So the code looks at how thin each part is compared with its width, and puts the sections into four classes.`],
["g",FIG.classes,`Moment–rotation curves (section classification). What each class of section can do.`],
["v",`The curves in [[classes]] are moment–rotation curves. The rotation θ runs sideways, and the moment, as a share of M_p, upwards. Plastic sections reach M_p and keep it while they turn. Slender ones buckle before the first yield.`],
["b",`free half of the flange, b/tf: up to 9.4 plastic
up to 10.5 compact
up to 15.7 semi-compact
more than that: slender`],
["v",`Make the flange thinner in the first part of [[fullsection]], a little further down, and see when it buckles.`],
["v",`A plastic section can reach its full strength and even turn there like a hinge. A semi-compact one only gets as far as the first fibre that yields. A slender one buckles before that.`],
["t",`<table><caption>Limits of width to thickness, for E250 (multiply by ε = √(250/f_y) for other steels)</caption><thead><tr><th>Part</th><th>Plastic</th><th>Compact</th><th>Semi-compact</th></tr></thead><tbody><tr><td>Flange that sticks out, rolled</td><td>9.4</td><td>10.5</td><td>15.7</td></tr><tr><td>Flange that sticks out, welded</td><td>8.4</td><td>9.4</td><td>13.6</td></tr><tr><td>Web of a beam</td><td>84</td><td>105</td><td>126</td></tr><tr><td>Web of a column</td><td>–</td><td>–</td><td>42</td></tr><tr><td>Angle that is pressed</td><td>–</td><td>–</td><td>15.7 for each leg, 25 for both together</td></tr></tbody></table>`],
["v",`If the parts of a section fall into different classes, the worst one counts for all.`],
["v",`Take an I-section that is 300 mm deep. The flange sticks out by 70 mm and is 12.4 mm thick.`],
["b",`b/t_f = (70 mm)/(12.4 mm) = 5.6, less than 9.4 → plastic`],
["h",`What is the full strength of a beam?`],
["d",`In [[5.4#How is the stress spread over the height?|chapter 5.4]] the stress was largest at the outside and zero in the middle. So only the outermost fibre reached fy.`],
["v",`That's the first yield. But steel can stretch. If you load it further, the outer fibres stay at fy, and the next ones inside catch up, until the whole section is at fy.`],
["g",FIG.plastic,`Stress distribution from first yield to the plastic moment. From the first yield to the full plastic moment.`],
["v",`At the first yield the moment is f_y Z_e, with Z_e = I/y from [[5.4#How do I use it?|chapter 5.4]]. When the whole section yields, half of its area is pulled with f_y and the other half is pressed with f_y. Each part times its distance from the middle gives Z_p:`],
["v",`The flanges are 140 × 12.4 mm. Their middles are h − t_f = 300 − 12.4 = 287.6 mm apart. The web is 7.5 mm thick and d = 300 − 2 × 12.4 = 275.2 mm high.`],
["b",`Z_p = b_f t_f (h − t_f) + t_w d²/4
flanges: 140 mm × 12.4 mm × 287.6 mm = 499 300 mm³
web: 7.5 mm × (275.2 mm)²/4 = 142 000 mm³
Z_p = 499 300 + 142 000 = 641 300 mm³`],
["b",`first yield: Ze = 566 cm³
whole section: Zp = 641 300 mm³ = 641 cm³
Zp/Ze = (641 cm³)/(566 cm³) = 1.13`],
["b",`Md = Zp fy/γm0 = (641 300 mm³ × 250 N/mm²)/1.10 = 145.7 × 10⁶ N·mm = 145.7 kN·m`],
["v",`Follow it in [[plastic]] from left to right. In the second part of [[fullsection]] you can raise the load yourself and see how the yellow zones grow inward.`],
["s",`fullsection`,`First part: a flange of any thickness is loaded. Second part: our section, from the first yield to its full strength.`],
["d",`Only 13 % more. For a rectangle it's 50 %. So an I-section uses its steel so well that there's little left in reserve.`],
["v",`Yes. Its steel is nearly all far out, where it yields first.`],
["b",`shear: V_d = h t_w f_y/(√3 × 1.10). Steel yields in shear at f_y/√3 (von Mises), and 1.10 is the safety factor for yielding
web of 7.5 mm: V_d = (300 mm × 7.5 mm × 250 N/mm²)/(√3 × 1.10) = 295 000 N = 295 kN`],
["d",`There's the √3 from von Mises again. And the beam with 37.5 kN on each metre needs 168.75 kN·m. So this section is too weak for it!`],
["v",`Yes. Go the other way round: from the moment to the Z_p that you need, and then into the table of rolled sections.`],
["b",`Z_p needed = M × 1.10/f_y = (168.75 × 10⁶ N·mm × 1.10)/(250 N/mm²) = 742 500 mm³
the table gives 889 600 mm³ for ISMB 350: M_d = (889 600 mm³ × 250 N/mm²)/1.10 = 202 × 10⁶ N·mm = 202 kN·m, enough`],
["v",`And you still have the sag. You know the formula from [[5.10#Which formulas should I know?|chapter 5.10]]. Use the load without factors, 27 kN/m. I of this section is 13 630 cm⁴.`],
["v",`In N and mm: 27 kN/m is 27 N/mm, and 13 630 cm⁴ are 136.3 × 10⁶ mm⁴.`],
["b",`δ = 5 w L⁴/(384 E I) = (5 × 27 N/mm × (6000 mm)⁴)/(384 × 200 000 N/mm² × 136.3 × 10⁶ mm⁴) = 16.7 mm
allowed: span/300 = (6000 mm)/300 = 20 mm, so it's fine`],
["h",`What would you do with the other posts of this bridge?`],
["d",`I don't know their steel. I'd cut a piece from one and test it. And if it's bad, all of them have to go.`],
["v",`Yes. One failed post is a warning about the whole batch. And for the new ones, ask for the mill certificate, and check that the number on it is the one stamped on the steel.`]
]);
NAGAR.sheet(9,1,[[`Safety factors`,`γ_m0 = 1.10<br>γ_m1 = 1.25`],[`Factor for other steels`,`ε = √(250/f_y)`,`f_y in N/mm²`],[`Bending strength`,`M_d = β_b Z_p f_y/γ_m0`],[`Most that counts, two supports`,`M_d ≤ 1.2 Z_e f_y/γ_m0`],[`Semi-compact section`,`β_b = Z_e/Z_p, otherwise 1`],[`Plastic modulus of an I`,`Z_p = b_f t_f (h − t_f) + t_w d²/4`],[`Shear strength`,`V_d = A_v f_yw/(√3 γ_m0)`],[`Shear area of a rolled I`,`A_v = h t_w`]],[`Material and factors`,0,1,[0],[2],[3],`Bending`,2,3,4,5,[4],`Shear`,6,7]);
NAGAR.scene(9,1,{
talk:[
["n",`At the canal bridge, a railing post lies in the grass. It has broken off just above the deck. The broken face is grey and grainy.`],
["d",`Bhagavān, in the polytechnic the steel bar stretched a long way before it broke. This post broke like a stick of chalk. Is it steel at all?`],
["v",`It's iron with carbon in it, so yes. But it isn't steel that anyone has tested. It was melted from scrap and rolled again. Nobody knows what went in.`],
["d",`So if I calculate this post with the value for good steel, my calculation means nothing.`],
["v",`Nothing at all. All the formulas in this act begin with one assumption: that you know your steel.`]
],
feeling:`<p>A calculation for steel is only worth something if you know the steel. Good steel stretches by about 20 % before it breaks. IS 800 divides by 1.10 for stretching and 1.25 for breaking. Thin parts buckle early, so sections are put into four classes. Only plastic sections can use their full strength and turn like a hinge.</p>`,
voice:{who:`The railing post speaks`,text:`<p>They melted pots and broken bars<br>and rolled me out, and called me steel.<br>I wore the paint, I stopped the cars,<br>and no one asked what I could feel.</p><p>One cart, one knock, and I was two.<br>A good post would have bent, and stayed.<br>So ask for papers that are true<br>before you pay for what is made.</p>`},
mistakes:[`People use Z<sub>e</sub> for a plastic section. Then 13 % of its strength are given away. Or they take 1.15 from the concrete code.`],
why:[`Yielding can be seen in time, so a smaller factor is enough.`,`On a site, the welder works in wind and bad light, so the code trusts the weld less.`,`10 lies between 9.4 and 10.5, so it's compact.`,`√(250/350) = 0.845. Stronger steel reaches a higher stress, so thin parts buckle earlier and the limits are stricter.`,`It may only use the elastic section modulus, so the plastic one is reduced by the ratio Ze/Zp.`,`To pass the load on to other places, a section must be able to turn at its full moment without buckling.`]
});
NAGAR.lesson(9,2,[
["h",`How can a bolt fail?`],
["v",`Look at [[boltfail]]. Two plates lie on each other and are pulled apart. The bolt is cut across, as with scissors. This is shear. Or the bolt crushes the plate in front of it. This is bearing.`],
["g",FIG.boltfail,`Two ways in which a bolted joint can fail.`],
["v",`Take a bolt of 20 mm, grade 4.6, through plates of 12 mm.`],
["b",`cut across: V = f_ub A_nb/(√3 × 1.25), f_ub = 400 N/mm² the breaking stress of the bolt, A_nb = 245 mm² its area in the thread, 1.25 the safety factor for bolts
V = (400 N/mm² × 245 mm²)/(√3 × 1.25) = 45 300 N = 45.3 kN`],
["b",`crushing the plate: V = 2.5 k_b d t f_u/1.25, d the bolt, t the plate, f_u = 410 N/mm²
k_b = the smallest of e/(3 d₀), p/(3 d₀) − 0.25, f_ub/f_u and 1. The edge is 40 mm away and the hole is 22 mm wide: k_b = e/(3 d₀) = (40 mm)/(3 × 22 mm) = 0.606
V = (2.5 × 0.606 × 20 mm × 12 mm × 410 N/mm²)/1.25 = 119 000 N = 119 kN`],
["v",`Try other plates in the first part of [[boltgo]]. With thin plates the hole gets longer, with thick ones the bolt is cut. In [[GrIgQAAsVsI]] you see such a cut in a machine.`],
["s",`boltgo`,`First part: change the plates and see what gives way first. Second part: a bolt that grips and doesn't slip.`],
["y",`GrIgQAAsVsI`,`A bolt is cut across in a testing machine (18 seconds).`],
["d",`The smaller one counts, 45.3 kN. The pull is 300 kN and one bolt takes 45.3 kN, so I need 6.6 bolts, and that means 7.`],
["v",`Take 8, so that it's even on both sides.`],
["d",`Why 245 mm²? A bolt of 20 mm has 314 mm².`],
["v",`The thread is cut into it. If the thread lies where the plates meet, only the core is left.`],
["t",`<table><caption>Four ways in which bolts hold</caption><thead><tr><th>Kind</th><th>Used for</th></tr></thead><tbody><tr><td>Black bolt, grade 4.6</td><td>ordinary joints, loads at rest</td></tr><tr><td>Turned bolt</td><td>fits its hole exactly, machines</td></tr><tr><td>High-strength bolt, 8.8 or 10.9</td><td>bridges, shaking loads</td></tr><tr><td>Rivet</td><td>old bridges. Put in red-hot and hammered. When it cools it pulls the plates together</td></tr></tbody></table>`],
["d",`What does 4.6 mean?`],
["v",`The first number times 100 is its breaking stress, 400 N/mm². The second is how much of that is the yield stress, 0.6 × 400 = 240 N/mm².`],
["v",`You can lay two plates on each other, a lap joint. Then the pull isn't in one line, and the joint bends. Or butt them together and cover the gap with a plate on each side. Then each bolt is cut in two places, once through the thread and once through the full shank:`],
["b",`V = f_ub (A_nb + A_sb)/(√3 × 1.25), one cut through the thread and one through the shank
20 mm: V = (400 N/mm² × (245 mm² + 314 mm²))/(√3 × 1.25) = 103 000 N = 103 kN instead of 45.3 kN`],
["t",`<table><caption>When a bolt carries less</caption><thead><tr><th>Case</th><th>Multiply its shear strength by</th></tr></thead><tbody><tr><td>Joint longer than 15 d</td><td>1.075 − length/(200 d), between 0.75 and 1</td></tr><tr><td>Plates together thicker than 5 d</td><td>8 d/(3 d + thickness)</td></tr><tr><td>Packing plates thicker than 6 mm</td><td>1 − 0.0125 × thickness</td></tr></tbody></table>`],
["b",`six bolts of 20 mm, 75 mm apart: length = 5 × 75 mm = 375 mm
factor = 1.075 − length/(200 d) = 1.075 − (375 mm)/(200 × 20 mm) = 0.981, so 1.9 % less`],
["v",`In a long row, the bolts at the two ends work hardest. If one breaks, the next one gets its load, and they open one by one like buttons.`],
["h",`Where may I put the holes?`],
["d",`In the second formula there's 0.606. What does it stand for?`],
["g",FIG.dist92,`Distances between the holes of a joint. The pull goes from left to right.`],
["v",`It asks how close the bolt is to the edge and to its neighbours. [[dist92]] shows the names: e is the end distance, p the pitch along the pull, g the gauge across it, and d₀ the hole. If it's too close to the edge, it doesn't crush the plate. It tears it out, like paper from a ring binder.`],
["b",`distance to the edge: at least 1.5 times the hole
between bolts: at least 2.5 times the bolt`],
["d",`And at most? If they're very far apart, the plates would gape between them.`],
["v",`And water gets in and rusts them. So there's an upper limit too.`],
["t",`<table><caption>Holes and distances (d = bolt, t = thinner plate)</caption><thead><tr><th>What</th><th>Rule</th></tr></thead><tbody><tr><td>Hole</td><td>bolt + 1 mm (12 and 14), + 2 mm (16 to 24), + 3 mm (above 24)</td></tr><tr><td>Least distance between bolts</td><td>2.5 d</td></tr><tr><td>Most, pulled member</td><td>16 t or 200 mm</td></tr><tr><td>Most, pressed member</td><td>12 t or 200 mm</td></tr><tr><td>Most, in the row along an edge</td><td>100 mm + 4 t or 200 mm</td></tr><tr><td>Any two neighbours</td><td>32 t or 300 mm</td></tr><tr><td>Least to the edge</td><td>1.5 × hole if machine cut, 1.7 × hole if cut by hand</td></tr><tr><td>Most to the edge</td><td>12 t ε, and 40 mm + 4 t where it rusts</td></tr></tbody></table>`],
["v",`Between two angles that lie back to back, put a bolt every now and then so that they work together. These are tacking bolts: at most 1000 mm apart if the member is pulled, 600 mm if it's pressed.`],
["h",`How should I arrange the bolts?`],
["v",`Compare the two joints in [[diamond92]]. The plate must carry its full load at the first row. So make as few holes there as possible, and more further in, where the first bolts have already taken a share.`],
["g",FIG.diamond92,`Six bolts in two ways. In the diamond, the first row has only one hole.`],
["v",`From class: plate 200 × 16 mm between two covers, six M20 bolts, each 103.3 kN in double shear.`],
["b",`bolts: 6 × 103.3 kN = 620 kN
the plate yields at (200 mm × 16 mm × 250 N/mm²)/1.10 = 727 000 N = 727 kN`],
["b",`tearing: 0.9 f_u/1.25 × (width − holes) × t, and the bolts in the rows before have already taken their share
stress: 0.9 f_u/1.25 = (0.9 × 410 N/mm²)/1.25 = 295.2 N/mm²`],
["b",`row 1, one hole of 22 mm: 295.2 N/mm² × (200 mm − 22 mm) × 16 mm = 841 000 N = 841 kN`],
["b",`row 2, two holes: 295.2 N/mm² × (200 mm − 44 mm) × 16 mm = 737 kN
one bolt before it has taken 103 kN: 737 + 103 = 840 kN`],
["b",`row 3, three holes: 295.2 N/mm² × (200 mm − 66 mm) × 16 mm = 633 kN
three bolts before it have taken 310 kN: 633 + 310 = 943 kN`],
["b",`efficiency = weakest part of the joint/plate without holes = (620 kN)/(727 kN) = 0.85 = 85 %`],
["d",`The efficiency compares the joint with the plate without holes?`],
["v",`Yes. The covers together must be thicker than the plate: at least 5/8 of it each, or 9/8 if there's only one. To choose a bolt, W. C. Unwin's rule is d = 6 √t, in millimetres.`],
["h",`What about bolts that don't slip?`],
["d",`On the railway bridge I saw bolts tightened with a long spanner that clicked. Are those special?`],
["v",`High-strength friction grip bolts. You see one in the second part of [[boltgo]]. They press the plates together so hard that they can't slide. The load passes by friction, and the bolt isn't cut at all. Use them where loads go back and forth. In an ordinary joint, the bolt would knock against its hole thousands of times.`],
["b",`one bolt holds μ n K F₀/1.25, with F₀ = 0.7 f_ub A_nb`],
["b",`20 mm, grade 8.8: F₀ = 0.7 × 800 N/mm² × 245 mm² = 137 000 N = 137 kN`],
["b",`μ = 0.5, one surface (n = 1), K = 1: one bolt holds (0.5 × 137 kN)/1.25 = 55 kN`],
["v",`n is the number of surfaces that rub, and K is 1 for normal holes.`],
["h",`What if a bolt is pulled along its length?`],
["b",`T = 0.9 f_ub A_nb/1.25, but not more than f_yb A_sb/1.10`],
["b",`16 mm, grade 4.6: (0.9 × 400 N/mm² × 157 mm²)/1.25 = 45 200 N = 45.2 kN
but at most (240 N/mm² × 201 mm²)/1.10 = 43 900 N = 43.9 kN`],
["v",`If it's cut and pulled at once, both count, with squares:`],
["b",`(V/V_db)² + (T/T_db)² ≤ 1`],
["v",`From class: a slanted brace pulls with 200 kN at 45° on eight bolts of 16 mm. Across and along, the pull is 200 kN × sin 45° = 141 kN each. Shared by eight bolts, that's 17.7 kN across and 17.7 kN along.`],
["b",`strength of one bolt across: (400 N/mm² × 157 mm²)/(√3 × 1.25) = 29 000 N = 29.0 kN
along: 43.9 kN, from above`],
["b",`(shear/its strength)² + (pull/its strength)²
= ((17.7 kN)/(29.0 kN))² + ((17.7 kN)/(43.9 kN))² = 0.37 + 0.16 = 0.53, less than 1, so it's safe`],
["v",`And be careful with thin flanges. When they bend, their edge presses against the other side and works like a lever. The bolt gets more pull than you think. This is called prying.`],
["h",`What if the load is beside the bolts?`],
["d",`A bracket carries a load at some distance from its bolts. Do all the bolts get the same?`],
["v",`No. Look at the two arrows at each bolt in [[ecc]]. Two things are added up. Each bolt gets an equal share of the load. And the group is also turned, so each bolt gets a second force at a right angle to the line from the centre.`],
["g",FIG.ecc,`Six bolts with a load of 100 kN, 200 mm to the side.`],
["b",`equal share: P/n = (100 kN)/6 = 16.7 kN on each bolt`],
["b",`turning moment: P e = 100 kN × 200 mm = 20 000 kN·mm`],
["b",`the bolts lie 50 mm to the side and 0 or 75 mm up: Σr² = 6 × (50 mm)² + 4 × (75 mm)² = 37 500 mm²`],
["b",`corner bolt, sideways: (20 000 kN·mm × 75 mm)/(37 500 mm²) = 40 kN
down: (20 000 kN·mm × 50 mm)/(37 500 mm²) = 26.7 kN`],
["b",`downward together: 16.7 kN + 26.7 kN = 43.4 kN
with the sideways part: √((40 kN)² + (43.4 kN)²) = 59 kN`],
["d",`Three and a half times as much as the average! So the bolt in the corner on the side of the load decides everything.`],
["v",`Yes. If you only divide by the number of bolts, you build the next bus stand.`],
["d",`To make it better, I could move the bolts further apart. Then they turn with a longer arm.`],
["b",`force from turning: F = P e r/Σr²
together: √(F_d² + F² + 2 F_d F cos θ)`],
["v",`θ is the angle between the two forces. The worst bolt is far from the centre and on the side of the load.`],
["v",`To guess how many bolts you need in each of m rows, with the distance p between them:`],
["b",`n = √[6 M/(m p V_db)]`],
["h",`How strong is a weld?`],
["v",`A fillet weld is a triangle in the corner between two plates. It breaks across its thinnest place, the throat. [[g-weldarc]] shows how it's made: an electric arc melts the steel and the rod together.`],
["p",`g-weldarc`,`Arc welding. The bright point is the arc.`],
["b",`throat = 0.7 × size
for 6 mm: 0.7 × 6 mm = 4.2 mm`],
["b",`strength of each mm of weld = throat × f_u/(√3 × 1.25)
in the shop: (4.2 mm × 410 N/mm²)/(√3 × 1.25) = 795 N/mm
on site, with 1.5 for 1.25: (4.2 mm × 410 N/mm²)/(√3 × 1.5) = 663 N/mm`],
["d",`So 100 mm of a 6 mm weld carry 100 × 795 N, nearly 80 kN. That's almost two bolts.`],
["v",`Welds are strong, but you can't see what's inside. A bolt can be counted. A bad weld can look beautiful. Thick welds are laid in many layers, as in [[g-weldbead]].`],
["p",`g-weldbead`,`A thick weld, made of many layers beside each other.`],
["t",`<table><caption>Kinds of welds</caption><thead><tr><th>Weld</th><th>Where</th><th>Strength</th></tr></thead><tbody><tr><td>Butt or groove weld</td><td>plates in one plane, end to end</td><td>like the plate itself if it goes right through</td></tr><tr><td>Fillet weld</td><td>plates that overlap or meet at an angle</td><td>through its throat</td></tr><tr><td>Plug or slot weld</td><td>through a hole, to help fillets that are too short</td><td>like a fillet weld</td></tr></tbody></table>`],
["b",`butt weld: f_y × length × throat/1.25`],
["v",`If the weld goes in from one side only, take 5/8 of the thinner plate as the throat. From class: 175 mm of weld between plates of 14 and 16 mm.`],
["b",`from one side, the weld doesn't go all the way through, so only ⅝ of the thinner plate counts: throat = 0.625 × 14 mm = 8.75 mm
strength = (250 N/mm² × 175 mm × 8.75 mm)/1.25 = 306 000 N = 306 kN
from both sides, the whole 14 mm: (250 N/mm² × 175 mm × 14 mm)/1.25 = 490 000 N = 490 kN`],
["t",`<table><caption>Size of a fillet weld</caption><thead><tr><th>Rule</th><th>Value</th></tr></thead><tbody><tr><td>Largest, at a square edge</td><td>plate − 1.5 mm</td></tr><tr><td>Largest, at a rounded edge</td><td>¾ of the edge</td></tr><tr><td>Smallest, thicker plate up to 10 mm</td><td>3 mm</td></tr><tr><td>Smallest, 10 to 20 mm</td><td>5 mm</td></tr><tr><td>Smallest, 20 to 32 mm</td><td>6 mm</td></tr><tr><td>Smallest, 32 to 50 mm</td><td>8 mm first run, 10 mm in the end</td></tr><tr><td>Length that counts</td><td>whole length − 2 × size, at least 4 × size</td></tr><tr><td>Round the corner</td><td>2 × size</td></tr><tr><td>Overlap of the plates</td><td>at least 4 t or 40 mm</td></tr><tr><td>Two welds side by side</td><td>each at least as long as the plate is wide</td></tr></tbody></table>`],
["t",`<table><caption>Throat as a share of the size</caption><thead><tr><th>Angle between the plates</th><th>60 to 90°</th><th>91 to 100°</th><th>101 to 106°</th><th>107 to 113°</th><th>114 to 120°</th></tr></thead><tbody><tr><td>Share</td><td>0.70</td><td>0.65</td><td>0.60</td><td>0.55</td><td>0.50</td></tr></tbody></table>`],
["d",`Is it better to take a thick short weld or a thin long one?`],
["v",`The thin long one. The strength grows with the size, but the metal with its square. 300 mm of 5 mm and 150 mm of 10 mm are equally strong, and the second needs twice as much metal.`],
["v",`But if a weld is longer than 150 times its throat, its ends work more than its middle. Then multiply by 1.2 − 0.2 × length/(150 × throat).`],
["h",`How do I weld an angle, which isn't symmetrical?`],
["v",`Its pull runs through its centroid, which lies near the heel. So the weld at the heel must take more, as in [[weldang92]]. If both were equally long, the joint would turn.`],
["g",FIG.weldang92,`The two welds share the pull so that their centre lies on its line.`],
["v",`From class: angle 80 × 50 × 8 mm, centroid 27.3 mm from the heel, full strength 222.3 kN, 6 mm weld made on site (663 N/mm).`],
["b",`moments about one weld give the force in the other
the two welds are 80 mm apart, and the centroid lies 80 − 27.3 = 52.7 mm from the toe`],
["b",`toe: force = (222.3 kN × 27.3 mm)/(80 mm) = 75.9 kN
length = (75 900 N)/(663 N/mm) = 115 mm`],
["b",`heel: force = (222.3 kN × 52.7 mm)/(80 mm) = 146.4 kN
length = (146 400 N)/(663 N/mm) = 221 mm`],
["h",`And if the load is beside the weld?`],
["v",`Think of the weld as thin lines and do the same as with bolts. If the load twists the weld in its own plane:`],
["b",`straight: P/(length × throat)
from turning: P e r/J
add them like the forces of the bolts`],
["v",`If it bends the weld away from the column, one stress goes along and one across:`],
["b",`√(f² + 3 q²) ≤ f_u/(√3 × 1.25) for fillets
≤ f_y/1.25 for butt welds`],
["v",`For a round post of 150 mm with a 6 mm weld all around, the twist it can take:`],
["b",`T = circumference × throat × stress × r = 2π r² × throat × f_u/(√3 × 1.25)`],
["b",`stress = (410 N/mm²)/(√3 × 1.25) = 189 N/mm², r = (150 mm)/2 = 75 mm
T = 2π × (75 mm)² × 4.2 mm × 189 N/mm² = 28 × 10⁶ N·mm = 28 kN·m`],
["h",`What should have been done here?`],
["d",`Someone should have counted. It takes one minute.`],
["v",`That's why a good engineer walks along every joint before the roof goes on, with the drawing in one hand. Nobody has ever regretted that minute.`]
]);
NAGAR.sheet(9,2,[[`Size of a bolt (Unwin)`,`d = 6 √t, in mm`,`d and t in mm`],[`Bolt shear`,`V_dsb = f_ub(n_n A_nb + n_s A_sb)/(√3 γ_mb)`,`N and mm`],[`Bolt bearing`,`V_dpb = 2.5k_b d t f_u/γ_mb`,`N and mm`],[`Factor k_b, the smallest of`,`e/(3d₀)<br>p/(3d₀) − 0.25<br>f_ub/f_u<br>1`],[`Bolt in pull`,`T = 0.9 f_ub A_nb/1.25, at most f_yb A_sb/1.10`],[`Pull and shear together`,`(V/V_db)² + (T/T_db)² ≤ 1`],[`Friction bolt`,`μ n K F₀/1.25, F₀ = 0.7 f_ub A_nb`],[`Long joint, above 15 d`,`1.075 − l/(200 d), between 0.75 and 1`],[`Thick joint, above 5 d`,`8d/(3d + thickness)`],[`Packing above 6 mm`,`1 − 0.0125 × thickness`],[`Eccentric group`,`F = M r/Σr²<br>M = P e`],[`Bolts in a row for a moment`,`n = √[6 M/(m p V_db)]`],[`Distance between bolts`,`least: 2.5 d<br>most, pulled: 16 t or 200 mm<br>most, pressed: 12 t or 200 mm`],[`Distance to the edge, least`,`cut by machine: 1.5 d₀<br>cut by hand: 1.7 d₀`],[`Throat of a fillet weld`,`0.7 × size`],[`Fillet weld`,`f_wd = f_u/(√3 γ_mw)`,`f_u in N/mm²`],[`Weld with two stresses`,`√(f² + 3 q²) ≤ f_u/(√3 × 1.25)`],[`Round weld in torsion`,`T = 2π r² × throat × f_u/(√3 × 1.25)`]],[`One bolt`,0,1,2,3,4,5,6,[0],[`<table><caption>Strength of bolts (IS 800, Table 1)</caption><thead><tr><th>Grade</th><th>Breaking stress f_ub</th><th>Yield stress f_yb</th></tr></thead><tbody><tr><td>4.6</td><td>400 N/mm²</td><td>240 N/mm²</td></tr><tr><td>8.8 up to 16 mm, also taken for all sizes in exams</td><td>800 N/mm²</td><td>640 N/mm²</td></tr><tr><td>8.8 above 16 mm</td><td>830 N/mm²</td><td>660 N/mm²</td></tr><tr><td>10.9</td><td>1040 N/mm²</td><td>940 N/mm²</td></tr></tbody></table>`],[`<table><caption>Area of a bolt</caption><thead><tr><th>Bolt</th><th>Shank A_sb</th><th>Thread A_nb</th></tr></thead><tbody><tr><td>12 mm</td><td>113 mm²</td><td>84 mm²</td></tr><tr><td>16 mm</td><td>201 mm²</td><td>157 mm²</td></tr><tr><td>20 mm</td><td>314 mm²</td><td>245 mm²</td></tr><tr><td>24 mm</td><td>452 mm²</td><td>353 mm²</td></tr><tr><td>30 mm</td><td>707 mm²</td><td>561 mm²</td></tr></tbody></table>`],`When it carries less`,7,8,9,[1],`Group of bolts`,10,11,`Distances`,12,13,[2],`Welds`,14,15,16,17,[3],[4],[5]]);
NAGAR.scene(9,2,{
talk:[
["n",`At the bus stand, the roof of the canopy lies across the benches. Deivyanshuu kneels by the plate that held it up.`],
["d",`Bhagavān, there are four holes in this plate but only two bolts. And look at the holes. They were drilled round, and now they're oval. Did the bolts do that?`],
["v",`Yes. Each bolt had to carry twice its load. It pushed against the edge of its hole until the steel gave way.`],
["d",`And the bolts themselves are bent as well. So two things were failing at the same time. How do I know which comes first?`],
["v",`You calculate both. A joint is only as strong as the weaker of the two.`]
],
feeling:`<p>A bolt can be cut across, or it can crush the plate beside it. The smaller strength counts. Keep the bolts away from the edge. If the load acts beside the group, the corner bolt gets much more than the average. A weld breaks across its throat, 0.7 times its size. And count the bolts before the structure is loaded.</p>`,
voice:{who:`A bolt of the bus stand speaks`,text:`<p>Four holes were drilled, and two were filled,<br>and I was one, with twice the load.<br>I pushed and bent as I was willed,<br>the hole grew long, and down we rode.</p><p>They sat beneath me every day<br>and never once looked up to see.<br>Come count us, for it's easy. They<br>were missing two. Don't blame me.</p>`},
mistakes:[`People use the full area of 314 mm². The thread lies in the cut, so only 245 mm² are there.`,`People take 16 mm for the plate. The inner one is thinner, so it's crushed first.`,`People add 16.7 + 40 + 26.7 = 83 kN. Down and sideways are different directions, so they go under a root.`,`People use the size of 6 mm instead of the throat of 4.2. The weld breaks where it's thinnest.`],
why:[`400 × 245/(√3 × 1.25) = 45.3 kN.`,`kb can never be more than 1, however far the bolt is from the edge.`,`The throat is the height of the triangle: size × sin 45° = 0.7 × 10.`,`The farther a bolt is from the centre, the more it moves when the group turns, and the more it carries.`,`They don't slip, so they can't knock back and forth in their holes.`,`Wind, rain and bad light make site welding less reliable, so the factor is 1.5 and not 1.25.`]
});
NAGAR.lesson(9,3,[
["h",`What are the three ways?`],
["g",FIG.tension3,`Three ways in which a tension member can fail.`],
["v",`Follow [[tension3]]. First, the whole length can begin to stretch. Second, it can tear across the holes. Third, a block can be pulled out around the bolts. Calculate all three and take the smallest.`],
["b",`stretching: Ag fy/1.10
tearing: 0.9 An fu/1.25`],
["d",`The first one uses fy and the second fu. Why not the same?`],
["v",`Along the whole length, stretching would make the member much too long. So there we stop at fy. At the holes it's only a few millimetres, and if they stretch, nobody notices. There we may go up to breaking.`],
["v",`And the third one, the block, has two surfaces. One is cut and the other torn. When one breaks, the other has only yielded. So there are two sums, and the smaller one counts:`],
["b",`A_vg f_y/(√3 × 1.10) + 0.9 A_tn f_u/1.25
or 0.9 A_vn f_u/(√3 × 1.25) + A_tg f_y/1.10`],
["g",FIG.block93,`The block of an angle, seen on the bolted leg. The blue line is cut, the red one is torn.`],
["v",`g is the full surface, n the one without holes, v the cut one, t the torn one. [[block93]] shows them for an angle from class: angle 80 × 50 × 8 mm, two bolts of 16 mm in holes of 18, 150 mm to the last one, 35 mm to the edge.`],
["b",`v: along the pull, t: across it, g: whole area, n: without the holes
A_vg = 150 mm × 8 mm = 1200 mm²
one and a half holes of 18 mm lie in this cut: A_vn = (150 mm − 1.5 × 18 mm) × 8 mm = 984 mm²
A_tg = 35 mm × 8 mm = 280 mm²
half a hole lies in this one: A_tn = (35 mm − 9 mm) × 8 mm = 208 mm²`],
["b",`first sum: (1200 mm² × 250 N/mm²)/(√3 × 1.10) = 157 500 N = 157.5 kN
(0.9 × 208 mm² × 410 N/mm²)/1.25 = 61 400 N = 61.4 kN
together 157.5 + 61.4 = 218.9 kN`],
["b",`second sum: (0.9 × 984 mm² × 410 N/mm²)/(√3 × 1.25) = 167.7 kN
(280 mm² × 250 N/mm²)/1.10 = 63.6 kN
together 167.7 + 63.6 = 231.3 kN
the smaller one counts: 219 kN`],
["d",`Which one do I want to be the smallest?`],
["v",`The first. Then the member gets longer and warns you, before it tears.`],
["h",`How do I count the holes?`],
["v",`A plate is 200 mm wide and 10 mm thick, with bolts of 20 mm. A hole is 2 mm larger than the bolt.`],
["b",`net area = (width − holes) × thickness
two holes in a line: (200 mm − 2 × 22 mm) × 10 mm = 1560 mm²`],
["d",`And if the holes are staggered? The tear could also run in a zigzag and meet three holes.`],
["v",`It could. Try both ways in the second part of [[tearways]], and look at the two lines in [[stag93]].`],
["g",FIG.stag93,`A plate with staggered holes and two ways to tear.`],
["v",`The slanted way is longer, so you get a bit back for each slant: p²/4g.`],
["b",`net area = (width − holes + Σ p²/4g) × thickness, p is the step along the pull, g the step across
here p = 50 mm and g = 60 mm: p²/4g = (50 mm)²/(4 × 60 mm) = 10.4 mm for each slant
zigzag with three holes and two slants: (200 mm − 3 × 22 mm + 2 × 10.4 mm) × 10 mm = 1548 mm²`],
["d",`Almost the same. The steel takes the smaller one, of course.`],
["v",`Try every way that a tear could take. The steel does.`],
["b",`stretching, whole area 200 mm × 10 mm = 2000 mm²: (2000 mm² × 250 N/mm²)/1.10 = 454 500 N = 454.5 kN
tearing: (0.9 × 1548 mm² × 410 N/mm²)/1.25 = 457 000 N = 457 kN`],
["d",`So here stretching comes first, but only just.`],
["h",`Why is an angle special?`],
["d",`The angle is bolted only at one of its two legs. How does the other leg get its share of the load?`],
["v",`Slowly, as in [[lag]]. Near the bolts, only the leg that's fixed is working. The other one gets its load further along, as it passes over the corner. This is called shear lag. So near the end, the code lets you count only a part of the free leg.`],
["g",FIG.lag,`How the load spreads into the free leg of an angle.`],
["d",`If the row of bolts is longer, the load has more room to spread?`],
["v",`Yes. That's why many small bolts in a long row are better than two large ones.`],
["v",`In numbers, the bolted leg may go up to breaking, and the free one up to about yielding:`],
["b",`T_dn = 0.9 A_nc f_u/1.25 + β A_go f_y/1.10`],
["b",`β = 1.4 − 0.076 (w/t)(f_y/f_u)(b_s/L_c), at least 0.7`],
["v",`The 1.4 and 0.076 were fitted to many angles that people tore apart. w is the width of the free leg, b_s the way from the bolts to its tip, and L_c the length of the row of bolts. For a first guess use only a share of the net area:`],
["t",`<table><caption>Quick estimate: T = α A_n f_u/1.25</caption><thead><tr><th>One or two bolts in the row</th><th>Three</th><th>Four or more</th><th>Welded</th></tr></thead><tbody><tr><td>α = 0.6</td><td>0.7</td><td>0.8</td><td>0.8</td></tr></tbody></table>`],
["v",`Is the row too long for the plate? Then bolt a short piece of angle to the free leg and to the plate. This is a lug angle. It brings the free leg's share directly into the plate, and the whole angle counts.`],
["t",`<table><caption>How strong to make a lug angle, compared with the force in the free leg</caption><thead><tr><th>Main member</th><th>Lug to the plate</th><th>Lug to the member</th></tr></thead><tbody><tr><td>Angle</td><td>1.2 times</td><td>1.4 times</td></tr><tr><td>Channel</td><td>1.1 times</td><td>1.2 times</td></tr></tbody></table>`],
["h",`How do I design one?`],
["v",`From class: a diagonal of 3 m with 300 kN and one row of 20 mm bolts, grade 8.8.`],
["b",`one bolt in shear takes 90.5 kN
number = (300 kN)/(90.5 kN) = 3.3, take 4 bolts
edge 50 mm, distance 65 mm, so that the plate can take as much`],
["b",`area for yielding: (300 000 N × 1.10)/(250 N/mm²) = 1320 mm²
for tearing: (300 000 N × 1.25)/(0.8 × 410 N/mm²) = 1143 mm² without holes`],
["b",`angle 100 × 75 × 8 mm has 1336 mm², enough for both
bolt the longer leg`],
["b",`w = 75 mm, t = 8 mm, b_s = 117 mm, L_c = 3 × 65 mm = 195 mm
β = 1.4 − 0.076 × (75/8) × (250/410) × (117/195) = 1.14`],
["v",`Each leg is measured to the middle of the thickness, so take off half of the 8 mm. The bolted leg also loses the hole of 22 mm.`],
["b",`bolted leg: A_nc = (100 mm − 4 mm − 22 mm) × 8 mm = 592 mm²
free leg: A_go = (75 mm − 4 mm) × 8 mm = 568 mm²`],
["b",`tearing: (0.9 × 592 mm² × 410 N/mm²)/1.25 = 174.8 kN
(1.14 × 568 mm² × 250 N/mm²)/1.10 = 147.2 kN
together 174.8 + 147.2 = 322 kN
block: 320 kN
both are more than the 300 kN we need`],
["h",`What happened to this one?`],
["v",`Let's put in the numbers for this angle, 100 × 75 × 10 mm, with four bolts. You find every step in the last example below. The first part of [[tearways]] shows the three ways, and [[xBExB5tAq-U]] shows a real block coming out.`],
["s",`tearways`,`First part: the three ways for this angle. Second part: the plate with the staggered holes.`],
["y",`xBExB5tAq-U`,`A block is pulled out in a test. The colours show how much the steel stretches (1 minute).`],
["b",`stretching 375 kN
tearing 400 kN
block 335 kN`],
["d",`The block is the smallest. And they probably never calculated it.`],
["v",`The bolts were close to the edge, so there was little steel to hold the block. A few more millimetres at the edge and at the end, and it would have held.`],
["h",`Can a tension member be as thin as it likes?`],
["d",`If it's only pulled, it can't buckle. So could I use a wire?`],
["v",`For strength, yes. But a very thin member sags, rattles in the wind and gets bent in transport. The code limits its length divided by its radius of gyration to 400. And if wind can turn the pull into a push, to 350.`],
["v",`If ordinary loads can turn it into a push, only 180.`]
]);
NAGAR.sheet(9,3,[[`Gross yielding`,`T_dg = A_g f_y/γ_m0`,`stresses in N/mm², areas in mm², forces in N`],[`Net rupture`,`T_dn = 0.9 A_n f_u/γ_m1`,`stresses in N/mm², areas in mm², forces in N`],[`Block shear`,`T_db = A_vg f_y/(√3 γ_m0) + 0.9 A_tn f_u/γ_m1<br>or 0.9 A_vn f_u/(√3 γ_m1) + A_tg f_y/γ_m0, the smaller`,`stresses in N/mm², areas in mm², forces in N`],[`Net area`,`(width − holes) × thickness`],[`Holes in a zigzag`,`A_n = [b − n d_h + Σ p²/(4g)] t`],[`One angle, held by one leg`,`T_dn = 0.9 A_nc f_u/1.25 + β A_go f_y/1.10`,`stresses in N/mm², areas in mm², forces in N`],[`Factor for it`,`β = 1.4 − 0.076 (w/t)(f_y/f_u)(b_s/L_c), at least 0.7`,`stresses in N/mm², areas in mm², forces in N`],[`Quick estimate`,`T = α A_n f_u/γ_m1<br>α = 0.6 (one or two bolts), 0.7 (three), 0.8 (four or more)`,`stresses in N/mm², areas in mm², forces in N`]],[`Strength in tension, take the smallest`,0,1,2,`Net area`,3,4,`Angle held by one leg`,5,6,7,[0],[1]]);
NAGAR.scene(9,3,{
talk:[
["n",`In the covered walkway of the school, a steel angle hangs from the roof. Its lower end is torn off, along a jagged line through the bolt holes.`],
["d",`Bhagavān, the rest of this angle is as straight as on the day it was made. Only the end is torn. If I had calculated the strength with the full area, would I have got it wrong?`],
["v",`Yes. A chain breaks at its weakest link, and here that was the last few centimetres. The holes take away steel, and the load is crowded into what's left.`],
["d",`The tear goes down along the bolts and then across to the edge. It looks as if a piece had been bitten out.`],
["v",`That's exactly what it's called in the code: a block. There are three ways in which such a member can fail, and this is the one that people forget.`]
],
feeling:`<p>A member that's pulled can fail in three ways: it stretches over its whole length, it tears across the holes, or a block is pulled out around the bolts. The smallest of the three is its strength. If only one leg of an angle is bolted, the other helps only a little near the end. Leave enough steel between the holes and the edge.</p>`,
voice:{who:`The torn hanger speaks`,text:`<p>My length is good, my length is straight,<br>you'd hang a roof on that today.<br>But at my end, beside the plate,<br>a bite of me was torn away.</p><p>They set four holes too near my rim<br>and thought the rest of me would do.<br>A chain is only strong and trim<br>as that one link it hangs on to.</p>`},
mistakes:[`People check only the straight line. The steel tries them all.`,`People stop after the first two ways. Here the third one is the weakest, and that's how the walkway fell.`],
why:[`The member fails in the way that needs the smallest load.`,`A longer one would sag and shake, even if it's strong enough.`,`The slanted line is longer than a straight one, and this adds back a part of the area.`,`IS 800 gives 0.6 for one or two bolts, 0.7 for three, and 0.8 for four or more.`,`1650 × 250/1.10 = 375 kN.`,`Near the bolts the free leg isn't fully loaded yet, so it can't give its full strength.`]
});
NAGAR.lesson(9,4,[
["h",`What is different about a real column?`],
["v",`It's never quite straight. The load is never quite in the middle. And when a hot section cools down, the edges cool first and get stuck, so some parts are already under stress before any load comes.`],
["d",`So it starts to bend from the first day, only very little?`],
["v",`Yes. And the edge that's pressed most begins to yield before Euler's load is reached. So the code gives curves that were found by testing more than a thousand columns.`],
["g",FIG.buckcurves,`Column buckling curves a, b, c and d (IS 800). How much stress a column can take, depending on its slenderness. Four classes of section.`],
["v",`[[buckcurves]] shows the buckling curves a, b, c and d of IS 800. The slenderness KL/r runs sideways and the design stress f_cd upwards. Curve a is the best, d the worst. The two marked points belong to the leg of our tower, 118 with its brace and 38 without. We'll calculate both in a moment.`],
["t",`<table><caption>Five ways for a column to fail</caption><thead><tr><th>Way</th><th>Which columns</th></tr></thead><tbody><tr><td>Squashing</td><td>short and thick</td></tr><tr><td>Local buckling</td><td>thin flanges or webs</td></tr><tr><td>Bending out</td><td>the usual one, about the weak axis</td></tr><tr><td>Twisting</td><td>thin open sections, like a cross</td></tr><tr><td>Bending and twisting together</td><td>angles, channels, T-sections</td></tr></tbody></table>`],
["h",`How do I use them?`],
["v",`The leg is 5600 mm² in area, and its radius of gyration about the weak axis is 30 mm. In [[1.8#What are Z and k?|chapter 1.8]] we called it k. IS 800 writes r, and K is now the factor for how the ends are held. With the brace, the free length is 3 m.`],
["b",`slenderness: KL/r = (3000 mm)/(30 mm) = 100`],
["b",`Euler's stress: f_cc = π² E/(KL/r)² = (π² × 200 000 N/mm²)/100² = 197 N/mm²
λ = √(f_y/f_cc) = √((250 N/mm²)/(197 N/mm²)) = 1.125, a pure number`],
["v",`Be careful with λ. In [[5.11#When is a column long?|chapter 5.11]] it was the length divided by the radius. IS 800 uses it for the root of these two stresses.`],
["v",`Then comes the imperfection. For this section it's class b, with α = 0.34.`],
["b",`φ = 0.5 × [1 + α (λ − 0.2) + λ²], 0.2 because very short columns don't buckle
φ = 0.5 × [1 + 0.34 × (1.125 − 0.2) + 1.125²] = 1.290`],
["b",`f_cd = (f_y/1.10)/[φ + √(φ² − λ²)]
f_y/1.10 = (250 N/mm²)/1.10 = 227.3 N/mm²
f_cd = (227.3 N/mm²)/[1.290 + √(1.290² − 1.125²)] = 118 N/mm²`],
["b",`P_d = A f_cd = 5600 mm² × 118 N/mm² = 662 000 N = 662 kN`],
["d",`Euler gives 197 N/mm², and the code allows only 118 N/mm². That's a big price for being a little crooked.`],
["v",`At this slenderness it's the worst. Very short columns don't notice it, and for very long ones Euler is nearly right. In the middle, both dangers come together.`],
["t",`<table><caption>Which curve?</caption><thead><tr><th>Section</th><th>About the strong axis</th><th>About the weak axis</th></tr></thead><tbody><tr><td>Rolled I, deeper than 1.2 × width, flange up to 40 mm</td><td>a</td><td>b</td></tr><tr><td>Rolled I, broad</td><td>b</td><td>c</td></tr><tr><td>Welded I, flange up to 40 mm</td><td>b</td><td>c</td></tr><tr><td>Hollow, rolled hot</td><td>a</td><td>a</td></tr><tr><td>Hollow, shaped cold</td><td>b</td><td>b</td></tr><tr><td>Channel, angle, T, solid bar, built-up</td><td>c</td><td>c</td></tr></tbody></table>`],
["t",`<table><caption>How crooked: the factor α</caption><thead><tr><th>a</th><th>b</th><th>c</th><th>d</th></tr></thead><tbody><tr><td>0.21</td><td>0.34</td><td>0.49</td><td>0.76</td></tr></tbody></table>`],
["v",`One from class: ISHB 350, 9221 mm², weakest radius 52.2 mm, 3.5 m high, both ends held and fixed, so 0.65 of the length. Curve b.`],
["b",`slenderness: KL/r = (0.65 × 3500 mm)/(52.2 mm) = 43.6
f_cc = (π² × 200 000 N/mm²)/43.6² = 1038 N/mm²
λ = √(250/1038) = 0.490
φ = 0.5 × [1 + 0.34 × (0.490 − 0.2) + 0.490²] = 0.670`],
["b",`f_cd = (227.3 N/mm²)/[0.670 + √(0.670² − 0.490²)] = 202 N/mm²
P_d = 9221 mm² × 202 N/mm² = 1 862 000 N = 1862 kN`],
["v",`To find a section, guess first. Assume f_cd as 0.4 to 0.6 of f_y, get the area, choose a section, and calculate it properly. If it's more than 5 % too strong, try a lighter one.`],
["t",`<table><caption>Slenderness for a first guess</caption><thead><tr><th>Single angle</th><th>Double angle</th><th>One channel</th><th>Two channels</th><th>One I</th><th>Two I</th></tr></thead><tbody><tr><td>100 to 150</td><td>80 to 120</td><td>90 to 150</td><td>40 to 80</td><td>80 to 150</td><td>30 to 60</td></tr></tbody></table>`],
["t",`<table><caption>Largest slenderness allowed</caption><thead><tr><th>Member</th><th>Limit</th></tr></thead><tbody><tr><td>Pressed by dead and imposed load</td><td>180</td></tr><tr><td>Pressed only by wind or earthquake</td><td>250</td></tr><tr><td>Pressed flange of a beam</td><td>300</td></tr><tr><td>Tie that wind can press</td><td>350</td></tr><tr><td>Tie</td><td>400</td></tr></tbody></table>`],
["d",`And the angles in a roof? They're bolted at one leg, so the load is off-centre.`],
["v",`Then they bend and twist. If the angle is held at one leg, the code uses a slenderness made of three parts:`],
["b",`λ_e = √(k₁ + k₂ λ_vv² + k₃ λ_φ²)`],
["v",`The 88.9 is π√(E/f_y) = π√(200 000/250), the slenderness at which Euler's stress is just the yield stress.`],
["b",`λ_vv = (l/r_vv)/88.9
λ_φ = (b₁ + b₂)/(2 t × 88.9), for E250`],
["t",`<table><caption>The three numbers</caption><thead><tr><th>Bolts at the end</th><th>Plate</th><th>k₁</th><th>k₂</th><th>k₃</th></tr></thead><tbody><tr><td>two or more</td><td>stiff</td><td>0.20</td><td>0.35</td><td>20</td></tr><tr><td>two or more</td><td>can turn</td><td>0.70</td><td>0.60</td><td>5</td></tr><tr><td>one</td><td>stiff</td><td>0.75</td><td>0.35</td><td>20</td></tr><tr><td>one</td><td>can turn</td><td>1.25</td><td>0.50</td><td>60</td></tr></tbody></table>`],
["v",`Two angles, one on each side of the plate, count as pressed in the middle. Their length is 0.7 to 0.85 of the real one.`],
["h",`And without the brace?`],
["b",`KL/r = (6000 mm)/(30 mm) = 200
the same steps as before give fcd = 38.5 N/mm²
P_d = A fcd = 5600 mm² × 38.5 N/mm² = 216 000 N = 216 kN`],
["d",`Less than a third! And the code doesn't even allow more than 180.`],
["v",`No. So you know now how much that little brace was worth: 662 − 216 = 446 kN. You can take it away in the second part of [[crookedleg]]. In the first part you make a column longer and longer. And [[164_5jGpFNM]] shows a real one giving way.`],
["s",`crookedleg`,`First part: a column of any slenderness. Second part: two legs of the tower, one without its brace.`],
["y",`164_5jGpFNM`,`A slender steel column buckles in a laboratory in London (2 minutes).`],
["h",`How strong must a brace be?`],
["d",`If it only has to hold the leg in place, how much force does it feel?`],
["v",`Very little, about 2 to 2.5 % of the load in the leg. But it must be there, and it must be stiff. And check it every few years, because when it's gone, the tower doesn't look any different.`],
["h",`Why are some columns made of two parts?`],
["d",`Old factories have columns made of two channels with thin zigzag strips between them. Is that to save steel?`],
["v",`Yes. You see such columns in [[laced94]]. If you move the two channels apart, the radius of gyration gets larger, as you know from [[1.8#What are Z and k?|chapter 1.8]]. But they have to act together. The strips, called lacing, make sure of that.`],
["g",FIG.laced94,`Two channels joined by lacing and by battens.`],
["d",`And the strips also carry almost nothing?`],
["v",`They're calculated for a sideways force of 2.5 % of the load. For 900 kN, that's 22.5 kN.`],
["v",`Flat plates straight across, called battens, are the other way. They bend, so they're less good, and you use them only if the load is in the middle.`],
["t",`<table><caption>Rules</caption><thead><tr><th>What</th><th>Lacing</th><th>Battens</th></tr></thead><tbody><tr><td>Slenderness of the whole column</td><td>5 % more</td><td>10 % more</td></tr><tr><td>Slenderness of one part between two joints</td><td>up to 50 and 0.7 of the whole</td><td>the same</td></tr><tr><td>Angle to the column</td><td>40 to 70°</td><td>–</td></tr><tr><td>Slenderness of a bar</td><td>up to 145</td><td>–</td></tr><tr><td>Thickness</td><td>length/40, or length/60 if crossed</td><td>distance of the bolts/50</td></tr><tr><td>Width or depth</td><td>3 bolt diameters</td><td>end batten: distance between the centroids, the others ¾ of it, always at least twice the width of one part</td></tr><tr><td>Least number</td><td>–</td><td>the column in three parts or more</td></tr></tbody></table>`],
["b",`force in a lacing bar: V/(N sin θ), with V = 2.5 % of the load and N = number of planes, usually 2`],
["b",`moment in a batten: V C/(2 N)
shear in a batten: V C/(N S)`],
["v",`C is the distance between the battens, S the distance between the lines of bolts. And move the two parts so far apart that the column is at least as stiff that way as the other way.`],
["v",`From class: four angles in a square, 1564 kN, lacing at 45°. V is 2.5 % of that, 39.1 kN. Two sides share it, 19.5 kN each. A slanted bar must bring this sideways:`],
["b",`force in one bar = (19.5 kN)/(sin 45°) = (19.5 kN)/0.707 = 27.6 kN`],
["h",`How does a steel column stand on concrete?`],
["d",`Steel can take 250 N/mm², and the concrete below it only about 11 N/mm². The column would go through it like a knife.`],
["v",`So you put a plate under it, as in [[base94]]. It must be large enough to spread the load. The edges of the plate stick out, and the pressure from below bends them up. That decides how thick it must be.`],
["g",FIG.base94,`Steel column on a base plate, from the side and from above. The pressure from below bends up the parts that stick out.`],
["b",`allowed pressure on M25: 0.45 f_ck = 0.45 × 25 N/mm² = 11.25 N/mm²
least area: P/pressure = (900 000 N)/(11.25 N/mm²) = 80 000 mm²
this column has 500 mm × 500 mm = 250 000 mm², 20 mm thick`],
["b",`thickness: t = √[2.5 w (a² − 0.3 b²) × 1.10/f_y], but not thinner than the flange`],
["v",`Where does it come from? A strip 1 mm wide sticks out by a and is bent by w a²/2. The other direction helps a little, by 0.3 b², where 0.3 is Poisson's ratio. The strip can carry 1.2 × (t²/6) × f_y/1.10. Set both equal, and 2.5 = 6/(2 × 1.2) comes out. w is the pressure from below, a the wider and b the narrower part that sticks out. From class: a column of 350 × 250 mm, 1350 kN with the factor, M25.`],
["b",`area: (1 350 000 N)/(11.25 N/mm²) = 120 000 mm² = 400 mm × 300 mm
it sticks out by (400 − 350)/2 = 25 mm and (300 − 250)/2 = 25 mm, so a = b = 25 mm`],
["b",`a² − 0.3 b² = (25 mm)² − 0.3 × (25 mm)² = 437.5 mm²
t = √[(2.5 × 11.25 N/mm² × 437.5 mm² × 1.10)/(250 N/mm²)] = 7.4 mm by bending
but the flange is 11.6 mm thick, so take 12 mm`],
["v",`My class stopped at 8 mm there. The code wants at least the thickness of the flange.`],
["v",`For large loads or moments, upright plates are added at the sides, a gusseted base. They stiffen the base plate, so it can be thinner. On weak ground you can lay two crossed layers of steel beams under it, a grillage.`],
["d",`It's like a footing again, only made of steel.`]
]);
NAGAR.sheet(9,4,[[`Euler's stress`,`f_cc = π² E/(KL/r)²`],[`Slenderness without units`,`λ = √(f_y/f_cc)<br>E250: λ = (KL/r)/88.9`,`stresses in N/mm²`],[`Column curve`,`φ = 0.5 [1 + α (λ − 0.2) + λ²]`],[`Design compressive stress`,`f_cd = (f_y/γ_m0)/[φ + √(φ² − λ²)]`],[`Angle as a strut`,`λ_e = √(k₁ + k₂ λ_vv² + k₃ λ_φ²)`],[`Lacing bar`,`V/(N sin θ), V = 2.5 % of the load`],[`Slab base`,`t_s = √[2.5w(a² − 0.3b²) γ_m0/f_y]`,`w and f_y in N/mm², a, b and t_s in mm`]],[`Buckling, in order`,0,1,2,3,[1],[2],[`<table><caption>Strength of a column f_cd in N/mm² for E250 (from the formulas of IS 800, cl. 7.1.2)</caption><thead><tr><th>Slenderness K L/r</th><th>Curve a</th><th>b</th><th>c</th><th>d</th></tr></thead><tbody><tr><td>10</td><td>227</td><td>227</td><td>227</td><td>227</td></tr><tr><td>20</td><td>226</td><td>225</td><td>224</td><td>223</td></tr><tr><td>30</td><td>220</td><td>216</td><td>211</td><td>204</td></tr><tr><td>40</td><td>213</td><td>206</td><td>198</td><td>185</td></tr><tr><td>50</td><td>205</td><td>194</td><td>183</td><td>167</td></tr><tr><td>60</td><td>195</td><td>181</td><td>168</td><td>150</td></tr><tr><td>70</td><td>182</td><td>166</td><td>152</td><td>133</td></tr><tr><td>80</td><td>167</td><td>150</td><td>136</td><td>118</td></tr><tr><td>90</td><td>149</td><td>134</td><td>121</td><td>105</td></tr><tr><td>100</td><td>132</td><td>118</td><td>107</td><td>93</td></tr><tr><td>110</td><td>115</td><td>104</td><td>95</td><td>82</td></tr><tr><td>120</td><td>101</td><td>92</td><td>84</td><td>73</td></tr><tr><td>130</td><td>88</td><td>81</td><td>74</td><td>65</td></tr><tr><td>140</td><td>78</td><td>72</td><td>66</td><td>58</td></tr><tr><td>150</td><td>69</td><td>64</td><td>59</td><td>53</td></tr><tr><td>160</td><td>61</td><td>57</td><td>53</td><td>48</td></tr><tr><td>170</td><td>55</td><td>51</td><td>48</td><td>43</td></tr><tr><td>180</td><td>49</td><td>47</td><td>44</td><td>39</td></tr><tr><td>190</td><td>45</td><td>42</td><td>40</td><td>36</td></tr><tr><td>200</td><td>41</td><td>38</td><td>36</td><td>33</td></tr><tr><td>210</td><td>37</td><td>35</td><td>33</td><td>30</td></tr><tr><td>220</td><td>34</td><td>32</td><td>31</td><td>28</td></tr><tr><td>230</td><td>31</td><td>30</td><td>28</td><td>26</td></tr><tr><td>240</td><td>29</td><td>28</td><td>26</td><td>24</td></tr><tr><td>250</td><td>27</td><td>25</td><td>24</td><td>22</td></tr></tbody></table>`],`Slenderness`,[3],[4],`Angle as a strut`,4,[5],`Lacing, battens and base`,5,6,[6],`Ways to fail`,[0]]);
NAGAR.scene(9,4,{
talk:[
["n",`One leg of the old water tower is bent outward like a bow. On the ground beside it lies a thin brace, rusted through.`],
["d",`Bhagavān, this brace weighs no more than a bicycle. The leg carries forty tonnes. Can the loss of something so small bend something so strong?`],
["v",`It can. The brace wasn't carrying the tank. It was only holding the leg in the middle. Do you remember the column of the bus shelter?`],
["d",`If you hold it at the middle, it's four times as strong. So when the brace rusted away, the leg lost that.`],
["v",`Yes. In [[5.11#Why does a long column bend out?|chapter 5.11]] we used Euler's formula for a perfect column. Real columns are less than perfect. Now we'll see how the code deals with that.`]
],
feeling:`<p>Real columns are never quite straight, so they fail below Euler's load. IS 800 gives curves for four classes of section. The slenderness, the free length divided by the radius of gyration, decides nearly everything. A light brace at the middle can make a leg three times as strong. So look after the small members as well.</p>`,
voice:{who:`The leg of the tower speaks`,text:`<p>A little brace, as thin as bone,<br>once held me at my waist, no more.<br>I thought I carried all alone<br>the tank that forty houses bore.</p><p>It rusted, fell, and no one came.<br>That very night I felt me sway.<br>It carried nothing. All the same<br>it was what let me stand all day.</p>`},
mistakes:[`People take the radius of the strong direction. The leg bends out where it's weak.`,`People forget the − 0.2 in φ. It's there because very short columns don't buckle.`,`People change a and b. a is the longer one, because it bends the plate more.`],
why:[`Table 7 of IS 800 gives 0.21, 0.34, 0.49 and 0.76 for classes a, b, c and d.`,`An angle is never loaded at its centroid, so it's in class c.`,`It holds the two parts in line, and for that the code asks for 2.5 % of the load.`,`For such a section, class a is for the strong axis and class b for the weak one.`,`The load goes with 1/L², so twice the length gives a quarter.`,`They cool evenly, so there's little stress locked in, and they don't twist easily.`]
});
NAGAR.lesson(9,5,[
["h",`What is this called?`],
["v",`Lateral–torsional buckling. You see it from the end of the beam in [[ltb]], and moving in [[jHRCv6Bc0x8]]. The top flange wants to go sideways. The bottom one is pulled, so it wants to stay straight. So the beam twists.`],
["y",`jHRCv6Bc0x8`,`A cantilever beam sags, then goes sideways and twists. Red means that the steel yields (10 seconds, computer model).`],
["g",FIG.ltb,`A beam seen from its end, before and after it rolls over.`],
["d",`The planks lay on the top flange. Why didn't they hold it?`],
["v",`They only lay there. Nobody had screwed them down. A few clips would have been enough.`],
["h",`How much strength is lost?`],
["v",`Take the I-section from the first chapter over 6 m. If the top flange is held all along, it can carry its full plastic moment.`],
["b",`held: Md = 145.7 kN·m`],
["v",`If it's free, first find the moment at which a perfect beam would roll over. It depends on how stiff it is sideways and against twisting. IS 800 gives a formula for it. In the first bracket stands the bending to the side, in the second the twisting. For our section you need three numbers. I_y is the second moment of area for bending to the side, I_t the one for twisting, and I_w says how much the flanges help when the beam twists. h_f is the distance between the middles of the flanges, 287.6 mm:`],
["b",`I_y, two flanges: 2 × (12.4 mm × (140 mm)³)/12 = 5.68 × 10⁶ mm⁴`],
["b",`I_t, two flanges and the web: (2 × 140 mm × (12.4 mm)³ + 275.2 mm × (7.5 mm)³)/3 = 0.217 × 10⁶ mm⁴`],
["b",`I_w = I_y h_f²/4 = (5.68 × 10⁶ mm⁴ × (287.6 mm)²)/4 = 1.17 × 10¹¹ mm⁶`],
["b",`M_cr = √{(π² E I_y/L²) [G I_t + π² E I_w/L²]}`],
["v",`Take our beam with L = 6000 mm, E = 200 000 N/mm² and G = 76 900 N/mm² (the 80 000 N/mm² of chapter 9.1 are rounded up), and calculate the parts one after the other.`],
["b",`bending to the side: π² E I_y/L² = (π² × 200 000 N/mm² × 5.68 × 10⁶ mm⁴)/(6000 mm)² = 311 400 N`],
["b",`twisting: G I_t = 76 900 N/mm² × 0.217 × 10⁶ mm⁴ = 1.67 × 10¹⁰ N·mm²
help of the flanges: π² E I_w/L² = (π² × 200 000 N/mm² × 1.17 × 10¹¹ mm⁶)/(6000 mm)² = 0.64 × 10¹⁰ N·mm²`],
["b",`M_cr = √[311 400 N × (1.67 + 0.64) × 10¹⁰ N·mm²] = 84.8 × 10⁶ N·mm = 84.8 kN·m`],
["v",`Then allow for imperfections, just as for a column:`],
["b",`λ_LT = √(Z_p f_y/M_cr) = √[(641 300 mm³ × 250 N/mm²)/(84.8 × 10⁶ N·mm)] = 1.375
the same curve as for a column, α = 0.21 for a rolled beam: φ = 0.5 × [1 + 0.21 × (1.375 − 0.2) + 1.375²] = 1.569
share left = 1/[φ + √(φ² − λ²)] = 1/(1.569 + 0.756) = 0.43
M_d = 0.43 × 145.7 kN·m = 62.7 kN·m`],
["d",`Less than half! It's the same steel and the same beam. And all it needs is a few clips.`],
["v",`Now put clips on it, one after the other, in [[rollover]], and watch the strength come back. With one every 2 m:`],
["s",`rollover`,`Add clips one by one and see how the strength comes back.`],
["b",`held every 2 m, so L = 2 m: M_cr = 457 kN·m
Z_p f_y = 641 300 mm³ × 250 N/mm² = 160.3 kN·m
λ_LT = √((160.3 kN·m)/(457 kN·m)) = 0.592, φ = 0.716, share left 0.893
M_d = 0.893 × 145.7 kN·m = 130 kN·m, so 89 % are left`],
["g",FIG.ltbcurve,`Lateral torsional buckling curve. What's left of the strength of this beam, depending on how far apart the top flange is held.`],
["v",`[[ltbcurve]] shows all lengths at once. This is the lateral torsional buckling curve. The free length runs sideways, and upwards the moment M_d that's left.`],
["h",`Which beams are in danger?`],
["v",`Deep narrow ones over a long span. They're strong in bending and weak sideways. Broad ones and hollow boxes hardly ever do it.`],
["d",`Then the trick that helps in bending, making it deep and narrow, is dangerous here.`],
["v",`Yes. Every advantage has its price. When you save steel, ask who will pay for it.`],
["d",`And is the top flange always the dangerous one?`],
["v",`The one that's pressed. In a balcony beam it's the bottom one. And a roof can be lifted by the wind. Then the bottom flange is pressed, and no roof sheet holds it.`],
["h",`What else can go wrong?`],
["v",`Three smaller things. If the shear is more than 60 % of what the beam can take, the web is busy and helps less with bending. A thin web can buckle by itself. And where a heavy load sits on one spot, the web below it can be crushed.`],
["d",`For the last one I could put in an upright plate, as a little column.`],
["v",`That's called a bearing stiffener. You'll find one above nearly every support of a large beam.`],
["v",`Let me give you the numbers for these. If the shear V is above 0.6 V_d, less moment is left:`],
["b",`M_dv = M_d − β (M_d − M_fd), β = (2 V/V_d − 1)²`],
["v",`M_fd is what the flanges can do without the web. And even with little shear, the moment may not be more than this, so that nothing yields in daily use:`],
["b",`M_d ≤ 1.2 Z_e f_y/1.10 on two supports
1.5 Z_e f_y/1.10 for a cantilever`],
["b",`crushing of the web: F = b_e t_w f_y/1.10, with b_e = bearing length + 2.5 (t_f + R) at an end, + 5 (t_f + R) under a load`],
["b",`buckling of the web: (b₁ + h/2) t_w f_cd at an end, with the slenderness 2.5 d/t_w and curve c`],
["g",FIG.web95,`How a load spreads in the web. Left the short piece that can be crushed, right the wider piece that can buckle.`],
["v",`[[web95]] shows both. R is the rounding between web and flange. The load spreads at 1 to 2.5 through the flange and at 45° through the web.`],
["h",`How do I design a whole beam?`],
["v",`From class: 7 m, held by a floor. 100 kN dead and 150 kN imposed, spread out, and in the middle 50 kN dead and 50 kN imposed.`],
["b",`with the factor 1.5: spread = 1.5 × 250 kN = 375 kN, in the middle = 1.5 × 100 kN = 150 kN
M = spread load × L/8 + single load × L/4 = (375 kN × 7 m)/8 + (150 kN × 7 m)/4 = 590.6 kN·m
V = (375 kN + 150 kN)/2 = 262.5 kN`],
["b",`Z_p needed = M × 1.10/f_y = (590.6 × 10⁶ N·mm × 1.10)/(250 N/mm²) = 2 599 000 mm³ = 2599 cm³`],
["v",`The table of rolled beams gives Z_e = 2360 cm³ for ISMB 550, and IS 800 a shape factor of 1.149.`],
["b",`ISMB 550: Z_p = 2360 cm³ × 1.149 = 2711 cm³
M_d = (2 711 000 mm³ × 250 N/mm²)/1.10 = 616 kN·m, more than 590.6 kN·m
limit: 1.2 Z_e f_y/1.10 = (1.2 × 2 360 000 mm³ × 250 N/mm²)/1.10 = 644 kN·m, and we stay below it`],
["b",`V_d = (250 N/mm² × 550 mm × 11.2 mm)/(√3 × 1.10) = 808 000 N = 808 kN
0.6 V_d = 485 kN, more than our 262.5 kN`],
["v",`For the sag, use the imposed load without factors. I = 64 900 cm⁴, so EI = 1.298 × 10¹⁴ N·mm².`],
["b",`spread load: w = (150 kN)/(7 m) = 21.4 kN/m = 21.4 N/mm
δ = 5 w L⁴/(384 E I) = (5 × 21.4 N/mm × (7000 mm)⁴)/(384 × 1.298 × 10¹⁴ N·mm²) = 5.2 mm`],
["b",`load in the middle: δ = W L³/(48 E I) = (50 000 N × (7000 mm)³)/(48 × 1.298 × 10¹⁴ N·mm²) = 2.7 mm`],
["b",`together: 5.2 mm + 2.7 mm = 7.9 mm
allowed: (7000 mm)/300 = 23 mm`],
["b",`crushing at a support of 75 mm, t_f + R = 37.3 mm
b_e = 75 mm + 2.5 × 37.3 mm = 168 mm
F = (168 mm × 11.2 mm × 250 N/mm²)/1.10 = 428 000 N = 428 kN, more than 262.5 kN`],
["t",`<table><caption>Sag allowed in steel buildings</caption><thead><tr><th>Beam</th><th>Ceiling that can crack</th><th>Other</th></tr></thead><tbody><tr><td>Floor, two supports</td><td>span/360</td><td>span/300</td></tr><tr><td>Cantilever</td><td>span/180</td><td>span/150</td></tr><tr><td>Purlins and wall rails</td><td>span/180</td><td>span/150</td></tr></tbody></table>`],
["d",`My class has span/300 and span/240 for floors.`],
["v",`Different kinds of cladding, and slightly different tables in books. In an exam take the number that's given. If none is, use span/300.`],
["v",`If no rolled beam is strong enough, weld a plate on each flange. The area of one plate:`],
["b",`A_p = (Z_p needed − Z_p of the beam)/h`],
["v",`Where the moment is smaller, the plate can stop. Take it a bit further than the point you calculate, so that its bolts or welds can bring the force in.`],
["t",`<table><caption>Names of beams</caption><thead><tr><th>Joist</th><th>Girder</th><th>Purlin</th><th>Lintel</th><th>Girt</th></tr></thead><tbody><tr><td>close together under a floor</td><td>large, carries other beams</td><td>carries the roof sheets from truss to truss</td><td>above a door</td><td>carries wall sheets</td></tr></tbody></table>`],
["h",`And if a beam is also pressed along its length?`],
["d",`The columns of a frame are both pressed and bent. Do I just add the two?`],
["v",`You add how much of each strength is used. Together they may not be more than 1.`],
["b",`load/strength + moment/strength, with a factor for the extra bending ≤ 1`],
["v",`The factor is there because the load makes the bending worse. The more it's bent, the more off-centre the load is. You know that from the bus shelter.`],
["d",`In this whole act it's hardly ever about how strong the steel is. It's about how it's held.`],
["v",`Remember that sentence. For steel it's worth more than most formulas.`]
]);
NAGAR.sheet(9,5,[[`Strength, held sideways`,`M_d = β_b Z_p f_y/γ_m0`,`N and mm`],[`Most that counts`,`M_d ≤ 1.2 Z_e f_y/1.10`,`N and mm`],[`Large shear`,`M_dv = M_d − β (M_d − M_fd)<br>β = (2 V/V_d − 1)²`],[`Elastic critical moment`,`M_cr = √[(π² E I_y/L²)(G I_t + π² E I_w/L²)]`,`N and mm`],[`Warping constant of an I`,`I_w = I_y h_f²/4`],[`LTB slenderness`,`λ_LT = √(β_b Z_p f_y/M_cr)`,`N and mm`],[`Curve for tipping over`,`φ_LT = 0.5 [1 + α_LT (λ_LT − 0.2) + λ_LT²]`],[`Share that's left`,`χ_LT = 1/[φ_LT + √(φ_LT² − λ_LT²)]`],[`Strength, free to tip over`,`M_d = χ_LT β_b Z_p f_y/γ_m0`,`N and mm`],[`Length that carries the web`,`at an end: b_e = bearing + 2.5 (t_f + R)<br>under a load: b_e = bearing + 5 (t_f + R)`],[`Crushing of the web`,`F = b_e t_w f_y/1.10`,`N and mm`],[`Cover plate`,`A_p = (Z_p needed − Z_p of the beam)/h`]],[`Held sideways`,0,1,2,`Free to tip over`,3,4,5,6,7,8,`Web and cover plate`,9,10,11,`Sag`,[0],[1]]);
NAGAR.scene(9,5,{
talk:[
["n",`In the grain store, a long steel beam has rolled over onto its side. The planks that lay on it are on the floor.`],
["d",`Bhagavān, I checked this beam against the load. Bending is fine. Shear is fine. The sag is fine. By every formula I know, it should still be up there. And it didn't even break. It just turned over.`],
["v",`Then there's a formula that you don't know yet. Look at the top flange. What does it feel when the beam sags?`],
["d",`It's pressed, along its whole length. So it's like a long thin column, lying down!`],
["v",`And what does a long thin column do, if nobody holds it?`],
["d",`It bends out sideways. And it drags the rest of the beam with it.`]
],
feeling:`<p>The pressed flange of a beam is like a column lying down. If nobody holds it, it bends out sideways and the beam rolls over, at less than half of its strength. Hold the pressed flange every few metres, with clips, purlins or a slab that's fixed to it. Deep narrow beams are in the greatest danger.</p>`,
voice:{who:`The beam in the store speaks`,text:`<p>They put me up, they laid the planks,<br>and not one screw, and not one clip.<br>I held the grain in all its ranks<br>and felt my upper side to slip.</p><p>I was not weak. I was alone<br>along the top, with none to hold.<br>Six little clips, and like a stone<br>I'd lie there still, till I was old.</p>`},
mistakes:[`People forget to ask whether the flange is held. The beam in the store was strong enough, but only on paper.`],
why:[`The pressed flange is the one that wants to bend out. If it's held, the beam can't roll over.`,`IS 800 gives 0.21 for rolled sections and 0.49 for welded ones, which have more stress locked in.`,`The web carries nearly all of the shear, so take its full height times its thickness.`,`A thinner web can buckle under shear before it yields.`,`Above 60 % the web has little left for bending, so the moment must be reduced.`,`It's deep but thin sideways, so it can easily bend out and twist.`]
});
NAGAR.lesson(9,6,[
["h",`Which forces come from moving?`],
["g",FIG.crane,`A travelling crane on its two girders, and the forces it brings.`],
["v",`Look at a real one in [[g-overhead]]: the yellow bridge rolls along the two girders at the walls, and the trolley rolls along the bridge.`],
["p",`g-overhead`,`An overhead crane in a hall.`],
["v",`[[crane]] shows three of them: a blow downwards, a push sideways and one along the girder. The code gives simple shares. For an electric crane, add 25 % to the wheel loads for the impact. Sideways, take 5 % of the trolley and its load, all on one rail. Along the girder, 5 % of the wheel loads.`],
["d",`In class I wrote down 10 % for the sideways push.`],
["v",`Many books use 10 % for every electric crane. IS 875 gives 10 % only for cranes whose trolley has a stiff mast, as in steel mills. In an exam, use the figure in the question.`],
["t",`<table><caption>Shares for cranes (as in class)</caption><thead><tr><th>Force</th><th>Electric crane</th><th>Hand crane</th></tr></thead><tbody><tr><td>Impact, added to the wheel load</td><td>25 %</td><td>10 %</td></tr><tr><td>Sideways, of trolley and load</td><td>10 %</td><td>5 %</td></tr><tr><td>Along the rail, of the wheel loads</td><td>5 %</td><td>5 %</td></tr></tbody></table>`],
["t",`<table><caption>How far the girder may sag</caption><thead><tr><th>Hand crane</th><th>Electric, up to 500 kN</th><th>Electric, above 500 kN</th><th>Sideways, between the rails</th></tr></thead><tbody><tr><td>span/500</td><td>span/750</td><td>span/1000</td><td>10 mm</td></tr></tbody></table>`],
["h",`How heavy is one wheel?`],
["v",`The load is 100 kN, the trolley weighs 30 kN, and the bridge of the crane 150 kN. It spans 12 m. The trolley can come as close as 1 m to the girder.`],
["d",`Then that's the worst place. Nearly all of the trolley's weight goes to this side.`],
["v",`Load and trolley together are 130 kN. They stand 1 m from this end, so 11 m from the other.`],
["b",`load at this end = trolley and load × 11/12 + half of the bridge
= 130 kN × (11 m)/(12 m) + (150 kN)/2 = 194.2 kN`],
["b",`on two wheels: (194.2 kN)/2 = 97.1 kN each
25 % more for the impact: W = 1.25 × 97.1 kN = 121.4 kN`],
["h",`Where do the wheels do the most harm?`],
["d",`The two wheels are 3 m apart, and the girder is 6 m long. It's like the lorry on the culvert. Not both at equal distances from the middle.`],
["v",`Right. Let the wheels roll in the first part of [[cranego]], and stop where the moment is largest. Put one wheel and the centre of both at equal distances from the middle.`],
["s",`cranego`,`First part: the crane rolls along its girder. Second part: the same load comes again and again.`],
["b",`M = W (L − a/2)²/(2L), a is the distance of the wheels, 3 m, and L the span, 6 m
= (121.4 kN × (6 m − 1.5 m)²)/(2 × 6 m) = 205 kN·m`],
["d",`One wheel in the middle gives W L/4 = 121.4 × 6/4 = 182 kN·m. So this is 12 % worse.`],
["h",`And the sideways push?`],
["b",`5 % of trolley and load = 0.05 × 130 kN = 6.5 kN on one rail
shared by its two wheels: (6.5 kN)/2 = 3.25 kN each`],
["b",`the same wheels at the same places, so the moment goes with the force
sideways moment = 205 kN·m × (3.25 kN)/(121.4 kN) = 5.5 kN·m`],
["d",`That's very little compared with 205 kN·m. Can I forget it?`],
["v",`Compare it with the strength. Sideways, the girder is weak, and the push acts on the rail, at the very top. So only the top flange resists it. In this girder, the small sideways moment makes nearly as much extra stress as you'd save by leaving out the impact.`],
["d",`So that's why crane girders often have a channel lying on the top flange.`],
["h",`But why did it crack after forty years?`],
["d",`If it had been too weak, it would have failed in the first year.`],
["v",`Bend a paper clip once. Nothing happens. Bend it back and forth twenty times. It breaks, at a load that it carried easily the first time. This is called fatigue. A tiny crack starts at a weld or a notch and grows a little each time. In the second part of [[cranego]] the load comes again and again until it breaks. And in [[AIeHoK_EEFA]] you see a real crack growing under a microscope.`],
["y",`AIeHoK_EEFA`,`A fatigue crack grows in a steel specimen, seen under a microscope (43 seconds).`],
["g",FIG.fatigue,`S–N curve (fatigue strength curve). The more often a load is repeated, the less stress a detail can bear.`],
["v",`This is the S–N curve, [[fatigue]]. The number of cycles N runs sideways on a log scale, the stress range S upwards. On this line, half the stress gives about eight times the life.`],
["d",`So for something that's loaded a million times, I have to keep the stress low, and avoid sharp corners and bad welds.`],
["v",`Yes. And look for cracks regularly. A crack of 5 mm can be repaired in an afternoon.`],
["h",`How are very large girders made?`],
["d",`For a railway bridge of 30 m, there's no rolled section that's big enough.`],
["v",`Then you weld three plates together: two thick flanges and a thin high web. This is a plate girder, as in [[girder96]]. How deep should it be? If it's deep, you save on the flanges and spend on the web.`],
["g",FIG.girder96,`A plate girder with its stiffeners.`],
["v",`Call the depth d. The flanges need the area M/(f_y d) each, and the web has d × t_w = d²/k. Add them and look for the least steel:`],
["b",`area = 2 M/(f_y d) + d²/k
d(area)/dd = −2 M/(f_y d²) + 2 d/k = 0, so d³ = M k/f_y`],
["b",`best depth ≈ (M k/f_y)^(1/3), with k = d/t_w, the slenderness you choose for the web, here 150
M = 3000 kN·m = 3 × 10⁹ N·mm
depth = ((3 × 10⁹ N·mm × 150)/(250 N/mm²))^(1/3) = 1216 mm`],
["d",`So about 1.2 m for 3000 kN·m. And the web is only 10 mm thick? It would buckle.`],
["v",`It does, a little. So you put upright stiffeners on it, like the ribs of a leaf. And here's something surprising. Even after the web has buckled into waves, it still carries. It pulls like a cloth, at a slant between the stiffeners. This is called tension field action.`],
["d",`So a wrinkled web isn't necessarily a failed one.`],
["v",`If it was designed for that.`],
["t",`<table><caption>The stiffeners</caption><thead><tr><th>Stiffener</th><th>Where</th><th>Why</th></tr></thead><tbody><tr><td>Bearing or end stiffener</td><td>at supports and under heavy loads</td><td>works as a column, brings the load into the web</td></tr><tr><td>Upright, in between</td><td>every 1 to 1.5 times the depth</td><td>stops the web from buckling under shear</td></tr><tr><td>Lengthwise</td><td>0.2 d below the pressed flange, a second one in the middle</td><td>stops the web from buckling under bending</td></tr></tbody></table>`],
["t",`<table><caption>How thin may the web be? (d/t_w for E250)</caption><thead><tr><th>Stiffeners</th><th>Limit</th></tr></thead><tbody><tr><td>None, designed as an ordinary beam</td><td>67</td></tr><tr><td>None in between</td><td>200</td></tr><tr><td>Upright, 1 to 3 depths apart</td><td>200</td></tr><tr><td>Upright, closer than 0.74 d</td><td>270</td></tr><tr><td>Upright and one lengthwise</td><td>250 to 340</td></tr><tr><td>Upright and two lengthwise</td><td>400</td></tr><tr><td>So that the flange can't fold into the web</td><td>345</td></tr></tbody></table>`],
["d",`The thinner the web, the more stiffeners. What's cheaper today?`],
["v",`Welding costs more than steel. So people take 100 to 110 and leave out the upright ones. Its own weight you guess as W/200 for each metre, W being the whole load in kN. For the depth, span/15 to span/25 in buildings, span/10 to span/15 for railways.`],
["v",`Now the shear. First find the stress at which the web begins to buckle:`],
["b",`τ_cr = k_v π² E/[12 (1 − μ²)] × (t_w/d)², k_v = 5.35 without stiffeners in between`],
["b",`λ_w = √[f_y/(√3 τ_cr)]
up to 0.8 the web yields, τ_b = f_y/√3
above 1.2: τ_b = f_y/(√3 λ_w²)
between: a straight line`],
["v",`With μ = 0.3, 1 − μ² is 0.91.`],
["b",`d/t_w = 100: τ_cr = (5.35 × π² × 200 000 N/mm²)/(12 × 0.91 × 100²) = 97 N/mm²
λ_w = √[(250 N/mm²)/(√3 × 97 N/mm²)] = 1.22
share left = 1/λ_w² = 1/1.22² = 0.67, so 67 % of the full strength`],
["b",`d/t_w = 150: τ_cr = 43 N/mm²
λ_w = 1.83
share left = 1/1.83² = 0.30, so only 30 %`],
["v",`With stiffeners at a distance c, k_v is larger: 5.35 + 4/(c/d)² if c is more than d, and 4 + 5.35/(c/d)² if it's less.`],
["v",`That's the simple way. The tension field gives more. But the slanted pull needs something to hold on to on both sides. In the last field there's no neighbour. So calculate that one the simple way, or make the end stiffener very strong.`],
["b",`weld between flange and web, for each mm: V × A_f ȳ/I`],
["v",`It stops the two from sliding along each other, just as in the beam of planks in [[5.5#What slides inside a beam?|chapter 5.5]].`]
]);
NAGAR.sheet(9,6,[[`Best depth`,`d = (M k/f_y)^(1/3), k = d/t_w`],[`Flange area`,`A_f ≈ M/(f_y d)`],[`Area with the web`,`2 M/(f_y d) + d²/k`],[`Slenderness of the web`,`λ_w = √[f_y/(√3 τ_cr)]`],[`Shear buckling of the web`,`τ_cr = k_v π² E/[12 (1 − μ²)] × (t_w/d)²`],[`Strength of a thin web`,`λ_w above 1.2: τ_b = f_y/(√3 λ_w²)`],[`Two moving loads`,`M_max = W(L − a/2)²/(2L)`],[`Two equal wheels, place of the largest moment`,`x = L/2 − a/4`]],[`Plate girder`,0,1,2,[3],`Web in shear`,3,4,5,[2],`Crane girder`,6,7,[0],[1]]);
NAGAR.scene(9,6,{
talk:[
["n",`In the old railway workshop, a crane hangs high above an empty pit. The girder on which it ran has a crack in its top flange, near a support.`],
["d",`Bhagavān, the plate on the crane says 10 tonnes. I've checked the girder for the crane and 10 tonnes. It's strong enough. Was it overloaded?`],
["v",`Maybe never. You've calculated a crane that stands still. This one drove up and down for forty years.`],
["d",`So the movement itself is a load?`],
["v",`Yes, several. When it rolls over a gap in the rail, it hits. When the trolley stops, it pushes sideways. When the crane stops, it pushes along the girder. Let's add them up.`]
],
feeling:`<p>A crane that moves is heavier than one that stands still. Add 25 % for impact, 5 % sideways and 5 % along the girder. The worst position is when one wheel and the centre of both are equally far from the middle. Repeated loading makes small cracks grow, even at low stress. So keep the stress low, make smooth welds and look for cracks.</p>`,
voice:{who:`The crane girder speaks`,text:`<p>They weighed the crane, they weighed the load,<br>and wrote it down, and said, "She'll do."<br>But every day along my road<br>it stopped, it swung, it hit me too.</p><p>A million times, and each one small.<br>No single one was more than fair.<br>A crack begins with nothing at all.<br>So come and look, and find it there.</p>`},
mistakes:[`People leave out the blow, or they put it on the sideways push as well. It belongs to the downward load only.`,`People leave M in kN·m. Then the girder comes out 12 mm deep.`],
why:[`The wheels hit at the joints of the rail, and so the wheel loads are increased by a quarter.`,`When the trolley stops, it pushes sideways. IS 875 takes 5 % of its weight and load for this, on one rail, and 10 % if the trolley has a stiff mast.`,`Then the moment under that load is the largest one that can occur.`,`There a large force goes into a thin web, so it needs a plate to help it.`,`The crane pushes sideways at the top, and a channel there makes the flange stiffer sideways.`,`The web pulls like a cloth between the stiffeners, so it can carry more after it has buckled.`]
});
NAGAR.lesson(9,7,[
["h",`How strong is the wind?`],
["v",`The code gives a basic speed for each place in India. It's the fastest gust in about fifty years. For this town it's 47 m/s, which is 170 km/h. Then you correct it for the life of the building, the surroundings and the height, the shape of the land, and cyclones. Here all factors are 1.`],
["b",`V_z = V_b × k₁ × k₂ × k₃ × k₄`],
["t",`<table><caption>The factors of IS 875 part 3</caption><thead><tr><th>Factor</th><th>For</th><th>Values</th></tr></thead><tbody><tr><td>k₁</td><td>how long the building should last</td><td>1.0 for 50 years, about 0.7 to 0.8 for sheds of 5 years, up to 1.08 for hospitals</td></tr><tr><td>k₂</td><td>height and surroundings</td><td>see the next table</td></tr><tr><td>k₃</td><td>hills, ridges, cliffs</td><td>1.0 to 1.36</td></tr><tr><td>k₄</td><td>cyclones, up to 60 km from the coast</td><td>1.30 for hospitals and shelters, 1.15 for factories, 1.0 for the rest</td></tr></tbody></table>`],
["t",`<table><caption>k₂</caption><thead><tr><th>Height</th><th>Open sea or plain</th><th>Scattered trees and houses</th><th>Town</th><th>Centre of a large city</th></tr></thead><tbody><tr><td>10 m</td><td>1.05</td><td>1.00</td><td>0.91</td><td>0.80</td></tr><tr><td>20 m</td><td>1.12</td><td>1.07</td><td>1.01</td><td>0.80</td></tr><tr><td>50 m</td><td>1.20</td><td>1.17</td><td>1.12</td><td>1.10</td></tr><tr><td>100 m</td><td>1.26</td><td>1.24</td><td>1.20</td><td>1.20</td></tr></tbody></table>`],
["v",`The faster the wind, the harder it presses. 0.6 is half the density of air, 1.2 kg/m³. You know ½ ρ V² from the water.`],
["b",`p_z = ½ ρ V_z² = 0.6 V_z², V_z in m/s and p_z in N/m²
all factors 1: V_z = 47 m/s × 1 = 47 m/s, so p_z = 0.6 × 47² = 1325 N/m²
with k₂ = 0.98: V_z = 47 m/s × 0.98 = 46.1 m/s, so p_z = 0.6 × 46.1² = 1273 N/m²`],
["v",`The 0.6 is half of the 1.2 kg/m³. So with V_z in m/s you get kg/m³ × m²/s², and that's N/m².`],
["v",`The 0.98 isn't in the table. It comes from the older edition of 1987, for buildings 20 to 50 m long and up to 10 m high. Class questions still use it.`],
["d",`The speed is squared. So if storms get 10 % faster, the force grows by 21 %.`],
["v",`Yes. With the climate changing, that's an important sentence.`],
["v",`A gust never hits the whole roof with full force at the same moment. So you may reduce it, but not below 70 %.`],
["v",`Three factors do this. K_d is 0.9, because the strongest wind seldom comes from the worst side (1.0 for round towers and near cyclones). K_a goes from 1.0 for 10 m² to 0.9 for 25 m² and 0.8 for 100 m² and more. K_c is 0.9, because the largest pressures don't come everywhere at once.`],
["b",`K_d K_a K_c p_z, here K_a = 0.8 for a large roof
0.9 × 0.8 × 0.9 × 1325 N/m² = 859 N/m²
but at least 0.7 × 1325 N/m² = 928 N/m², so take 928 N/m²`],
["h",`Which way does it push?`],
["g",FIG.wind,`Wind pressure diagram. Wind on an open shed. The arrows show the direction of the pressure.`],
["v",`Look at the arrows in [[wind]]. On the wall that faces the wind, it pushes. On the other sides and on most of the roof, it pulls. The code gives a coefficient for each surface. Minus means that it pulls away from the building.`],
["d",`And inside?`],
["v",`If the side that faces the wind is open, air blows in and pushes the roof up from below. If the other side is open, it's sucked down. So you have to check both.`],
["b",`force on 1 m² = (C_pe − C_pi) × pressure, C_pe for the outside, C_pi for the inside
together about −1.0 → 928 N/m² upward
the roof weighs only 300 N/m²`],
["b",`what's left: 928 N/m² − 300 N/m² = 628 N/m² upward`],
["v",`Turn up the wind in the first part of [[roofwind]] and watch when the roof wants to lift off.`],
["s",`roofwind`,`First part: the open shed in any wind. Second part: two sheds in the same storm.`],
["d",`The wind lifts three times as much as the roof weighs! So the roof doesn't have to be held up. It has to be held down.`],
["v",`For light roofs, yes. With the factors of the code, it gets even clearer. The weight helps you, so you may count only 0.9 of it. And the wind is multiplied by 1.5.`],
["h",`What has to be changed?`],
["d",`First the bottom chord. It must be able to take a push, so angles or tubes instead of a flat strip. And it must be held sideways, or it buckles over its whole length.`],
["v",`With bracing between the trusses. What else?`],
["d",`The purlins are lifted too, so their lower flange is pressed. And the bolts in the foundation are pulled!`],
["v",`Follow the force all the way down. The sheet to the purlin, the purlin to the truss, the truss to the column, the column to the foundation. Wherever one link is missing, the roof flies off. You see it in the second part of [[roofwind]], and with real houses in [[RD8ZZjeQmC4]].`],
["y",`RD8ZZjeQmC4`,`Two full-size houses in a wind laboratory. In the left one the parts aren't tied together (2 minutes).`],
["h",`How heavy must the foundation be?`],
["d",`If everything is tied together, the wind could pull the whole column out of the ground.`],
["v",`It could. So here's a case where a footing is made large for its weight, and not for its strength.`],
["h",`How steep should a roof be?`],
["v",`A flat roof is pulled up more. At about 30° the side facing the wind begins to be pushed. So steeper roofs suffer less from lifting but more from pushing.`],
["d",`And the truss itself, what shape should it have?`],
["v",`Compare the shapes in [[trusses97]]. For up to about 10 m, a simple one with a few members is enough. For larger spans, divide it further so that the pressed members stay short. And put the purlins at the joints, so that the top chord isn't bent.`],
["g",FIG.trusses97,`Six trusses for roofs and bridges.`],
["t",`<table><caption>Which truss?</caption><thead><tr><th>Truss</th><th>Good for</th></tr></thead><tbody><tr><td>Fink</td><td>steep roofs, its pressed members are short</td></tr><tr><td>Pratt</td><td>medium roofs, slanted members pulled by normal load</td></tr><tr><td>Howe</td><td>slanted members pressed, good in timber</td></tr><tr><td>Warren</td><td>flat roofs, few joints</td></tr><tr><td>North light (saw tooth)</td><td>workshops that need even daylight</td></tr><tr><td>Vierendeel</td><td>no slanted members, stiff corners that bend. For openings</td></tr></tbody></table>`],
["t",`<table><caption>Words for a roof truss</caption><thead><tr><th>Word</th><th>Meaning</th></tr></thead><tbody><tr><td>Principal rafter</td><td>the slanted top chord, pressed</td></tr><tr><td>Main tie</td><td>the bottom chord, pulled</td></tr><tr><td>Strut, sling</td><td>pressed and pulled members inside</td></tr><tr><td>Panel</td><td>from joint to joint</td></tr><tr><td>Pitch</td><td>rise/span. The slope is twice that</td></tr><tr><td>Sag tie</td><td>hangs up the long bottom chord in the middle</td></tr></tbody></table>`],
["v",`The rise is usually span/5 to span/6. The least slope depends on the sheets: 1 in 6 for steel sheets, 1 in 12 for cement sheets.`],
["h",`How far apart do the trusses stand?`],
["v",`4 to 8 m. If they're far apart, you need fewer of them, but heavier purlins. Say that for each square metre the trusses cost t, the purlins p and the sheets r. t falls with the distance, p grows with its square, r grows with it. The sum is smallest when:`],
["v",`Cost for 1 m² at the distance s: t s₀/s + p (s/s₀)² + r s/s₀. Take the derivative and set it to zero at s = s₀. That gives:`],
["b",`t = 2 p + r`],
["v",`As a rule: span/4 up to 15 m, span/5 up to 30 m.`],
["t",`<table><caption>Loads on a roof</caption><thead><tr><th>Load</th><th>Value</th></tr></thead><tbody><tr><td>Truss itself</td><td>about 10 × (span/3 + 5) N/m²</td></tr><tr><td>Bracing</td><td>12 to 15 N/m²</td></tr><tr><td>People for repair, flat roof (up to 10°)</td><td>1.5 kN/m² with access, 0.75 without</td></tr><tr><td>Steeper</td><td>0.75 less 0.02 for each degree above 10°, at least 0.4 kN/m²</td></tr><tr><td>Snow</td><td>2.5 N/m² for each mm. None above 50°</td></tr></tbody></table>`],
["b",`20 m span, 2.5 m rise: tan α = (2.5 m)/(10 m) = 0.25, so the slope is 14°, that's 4° above 10°
load = 0.75 kN/m² − 4 × 0.02 kN/m² = 0.67 kN/m²`],
["v",`Combine dead with imposed, dead with snow, and dead with wind, once with pressure inside and once with suction. Earthquakes hardly matter, because such a roof is light.`],
["h",`How is a purlin calculated?`],
["v",`It lies tilted on the slope, as in [[purlin97]]. So its own weight bends it in both directions at once, and the wind only in one.`],
["g",FIG.purlin97,`A purlin on a sloping roof. Its load is split across and along the slope. The wind acts only across it.`],
["b",`across the slope: P = load × cos α + wind
along it: H = load × sin α
M = P L/10 and H L/10`],
["b",`M_z/M_dz + M_y/M_dy ≤ 1`],
["v",`The 10 is because it runs over many trusses. Turn a channel with its flanges uphill, so that the load twists it less. Thin rods from purlin to purlin, called sag rods, halve the span along the slope. And if a purlin sits between two joints, the rafter is bent as well as pressed.`]
]);
NAGAR.sheet(9,7,[[`Wind speed`,`V_z = V_b × k₁ × k₂ × k₃ × k₄`,`V_z and V_b in m/s`],[`Wind pressure`,`p_z = 0.6 V_z²`,`V_z in m/s, p_z in N/m²`],[`Design pressure`,`p_d = K_d K_a K_c p_z, at least 0.7 p_z`],[`Wind force`,`F = (C_pe − C_pi) A p_d`,`A in m², p_d in N/m², F in N`],[`Weight of a truss`,`10 × (span/3 + 5), in newtons for each square metre`,`span in m, weight in N/m²`],[`Load for repair, steeper than 10°`,`0.75 − 0.02 × (slope − 10°), at least 0.4 kN/m²`],[`Purlin loads`,`P = load × cos α + wind<br>H = load × sin α`],[`Purlin moments`,`P L/10 and H L/10`],[`Purlin check`,`M_z/M_dz + M_y/M_dy ≤ 1`],[`Best spacing of trusses`,`t = 2 p + r`]],[`Wind, IS 875 part 3`,0,1,2,3,[0],[1],`Other loads`,4,5,[4],`Purlin and truss`,6,7,8,9,[2]]);
NAGAR.scene(9,7,{
talk:[
["n",`The columns of the market shed stand alone. The roof lies upside down in the next field, a hundred metres away.`],
["d",`Bhagavān, I always calculated roofs for what lies on them. Their own weight, people, dust, rain. All of it presses down. But this roof went up!`],
["v",`The wind lifted it. A roof is like the wing of a bird. The air that flows over it has to go faster, and then it pulls.`],
["d",`And the trusses weren't made for that?`],
["v",`No. And they failed in a way you can now explain. Look at the bottom chord. It's a thin flat strip.`],
["d",`Under normal load it's pulled, and for that a strip is enough. When the wind lifts the roof, everything turns round, and the strip is pressed. It must have folded at once.`]
],
feeling:`<p>Wind pulls a light roof upward, often with several times its weight. The pressure is 0.6 times the square of the wind speed. When a roof is lifted, the bottom chords, which are normally pulled, get pressed. They must be stiff enough and held sideways. Tie everything together, from the sheets down to the foundation.</p>`,
voice:{who:`The bottom chord speaks`,text:`<p>I was a strip, so thin and flat,<br>and pulled was all I'd ever been.<br>A pull I'd stand, I was good at that.<br>Then came the greatest wind I've seen.</p><p>It lifted us, and all at once<br>the ones who pulled me gave a shove.<br>I folded up. I'd had no chance.<br>Go tie it down, not just above.</p>`},
mistakes:[`People stop at 859. The code doesn't allow you to go below 0.7p<sub>z</sub>. And they add the weight of the roof to the wind, although it works against it.`],
why:[`It comes from ½ρV², with 1.2 kg/m³ for the density of air.`,`The factors for direction, area and combination may not bring it below 70 %.`,`In cyclone areas it's 1.0. Elsewhere the wind doesn't always come from the worst direction, so it's 0.9.`,`When the roof is lifted, all forces turn round.`,`The larger the area, the less likely it is that one gust covers all of it.`,`The weight works against the wind. If you count too much of it, you feel safer than you are.`]
});
NAGAR.lesson(9,8,[
["h",`What happens when one place yields?`],
["v",`First the outer fibres yield, then the whole section. After that, this place can't take more moment. But it doesn't break either. It turns, while still holding what it has. It's like a rusty hinge. We call it a plastic hinge.`],
["v",`How much more is there between the first yield and the hinge? That depends only on the shape. It's called the shape factor:`],
["v",`When all of it yields, the upper half is pushed with f_y and the lower half pulled with f_y. Each half has the area A/2. So M_p is f_y × A/2 times the distance between their centres:`],
["b",`S = M_p/M_y = Z_p/Z_e, with Z_p = (A/2)(ȳ₁ + ȳ₂)`],
["v",`While it's elastic, the neutral axis runs through the centroid. When all of it yields, it runs where the area is halved, because pull and push must be equal. ȳ₁ and ȳ₂ are the distances from this line to the centres of the two halves.`],
["v",`[[shape98]] compares four shapes.`],
["g",FIG.shape98,`Shape factors. The more steel lies near the middle, the larger the reserve.`],
["b",`rectangle: Z_p = (b d/2)(d/4 + d/4) = b d²/4, Z_e = b d²/6, S = 1.5`],
["v",`A T from class: flange 120 × 20 mm, web 20 × 180 mm. The area is 2400 + 3600 = 6000 mm². The line must cut it in two halves of 3000 mm². In the web, that's 3000/20 = 150 mm above the bottom.`],
["b",`upper half: flange 2400 mm² at 40 mm above the line, 600 mm² of web at 15 mm: ȳ₁ = (2400 mm² × 40 mm + 600 mm² × 15 mm)/(3000 mm²) = 35 mm
lower half, 150 mm of web: ȳ₂ = (150 mm)/2 = 75 mm
Z_p = 3000 mm² × (35 mm + 75 mm) = 330 000 mm³
M_p = Z_p f_y = 330 000 mm³ × 250 N/mm² = 82.5 × 10⁶ N·mm = 82.5 kN·m`],
["d",`Is the hinge really only one point?`],
["v",`No, it's a zone, where the moment is larger than M_y. For one load in the middle of a beam on two supports, its length is L (1 − 1/S). For a rectangle that's L/3. With an even load, the rectangle gives L/√3.`],
["d",`So if I add more load, that place says, "I have enough", and passes the rest on to the others?`],
["v",`That's just how it is. Raise the load in the first part of [[fallways]]. First the two ends yield, and the beam goes on carrying. Only when the middle yields too does it fall. [[hinges]] shows the three steps.`],
["s",`fallways`,`First part: a fixed beam on its way to collapse. Second part: a frame with any push from the side.`],
["v",`The load goes on growing, until so many places have become hinges that the frame can move freely.`],
["g",FIG.hinges,`Collapse mechanism of a fixed beam. A fixed beam on its way to collapse. Three hinges are needed.`],
["b",`hinges needed = number of extra forces + 1`],
["d",`In [[6.1#What if it has more than enough?|chapter 6.1]] we counted the spare forces. So each one of them has to be used up, and then one more hinge makes it fall.`],
["v",`Hinges can only form in certain places: at fixed ends, at stiff corners, under a single load, where the section changes (on the weaker side), and where the shear is zero under a spread load.`],
["v",`Sometimes fewer are enough, if only a part comes down, like an overhang. That's a partial collapse.`],
["v",`And only if all hinges come at the same moment, the reserve is S alone. If they come one after the other, there's more, because the moment moves to other places. For the fixed beam with an even load: S × 16/12.`],
["b",`load factor = safety against yielding × S (for a beam on two supports)`],
["h",`How do I find the load at which it falls?`],
["v",`Imagine that it's just falling. Let it move a tiny bit. The load does work as it goes down, and the hinges use up work as they turn. Both must be equal.`],
["v",`This frame is 6 m wide and 4 m high. Each section can take 150 kN·m. The everyday loads are 100 kN in the middle of the beam and 50 kN from the side. We look for the number λ by which they can grow. [[mechs]] shows three ways to fall.`],
["g",FIG.mechs,`Collapse mechanisms: beam, sway and combined. Three ways in which the frame can collapse.`],
["b",`work of the loads = Σ(force × its movement) = work of the hinges = M_p × Σ(turns), M_p = 150 kN·m
the beam alone: the middle goes down by 3θ, the hinges turn θ + 2θ + θ = 4θ
λ × 100 kN × 3 m × θ = 150 kN·m × 4θ, so 300 λ = 600 and λ = 2.0`],
["b",`leaning sideways: the top moves by 4θ, four hinges turn by θ
λ × 50 kN × 4 m × θ = 150 kN·m × 4θ, so 200 λ = 600 and λ = 3.0`],
["b",`both together: the left corner stays closed, 2θ + 2θ + θ + θ = 6θ
λ × (100 kN × 3 m + 50 kN × 4 m) × θ = 150 kN·m × 6θ, so 500 λ = 900 and λ = 1.8`],
["d",`The last one needs six hinge turns but gets work from both loads. So it's the easiest way to fall, at 1.8.`],
["v",`Yes. The frame always finds the easiest way. Change the push from the side in the second part of [[fallways]], and another way becomes the easiest. So you must try all of them.`],
["h",`What if I forget one?`],
["d",`Suppose I only looked at the first one. I'd have said 2.0.`],
["v",`And you'd have been on the dangerous side. Every way you try gives you a load that's too high, or just right, never too low. So this is called the upper bound.`],
["d",`Then how can I be sure?`],
["v",`Come from the other side. Draw the moments for your answer. If no place has more than 150 kN·m, then the frame can really carry it. This is the lower bound. If both agree, you're finished.`],
["g",FIG.lower98,`Bending moment diagram of the frame at 1.8 times the loads, in kN·m. No place has more than 150.`],
["v",`[[lower98]] shows it for 180 kN from above and 90 kN from the side. The moments are 150 kN·m at the four hinges. Only the left corner isn't known yet:`],
["b",`middle of the beam: (180 kN × 6 m)/4 − (left corner + 150 kN·m)/2 = 150 kN·m
270 − (left corner + 150)/2 = 150, so left corner = 90 kN·m`],
["b",`check with the push: left leg = (150 kN·m − 90 kN·m)/(4 m) = 15 kN
right leg = (150 kN·m + 150 kN·m)/(4 m) = 75 kN
together: 15 kN + 75 kN = 90 kN`],
["d",`No place has more than 150 kN·m. So 1.8 is the right answer.`],
["t",`<table><caption>Three conditions</caption><thead><tr><th>Condition</th><th>Upper bound (mechanism)</th><th>Lower bound (moments)</th><th>Both</th></tr></thead><tbody><tr><td>Forces balance</td><td>yes</td><td>yes</td><td>yes</td></tr><tr><td>Enough hinges to move</td><td>yes</td><td>not necessarily</td><td>yes</td></tr><tr><td>No moment above M_p</td><td>not necessarily</td><td>yes</td><td>yes</td></tr><tr><td>So the load is</td><td>too high or right</td><td>too low or right</td><td>right</td></tr></tbody></table>`],
["v",`For the frame with fixed feet there are 5 places for hinges and 3 extra forces. So there are 5 − 3 = 2 basic ways, the beam and the leaning. All the others are mixtures of these.`],
["b",`basic ways = possible hinges − extra forces`],
["v",`When you mix two, a hinge that opens in one and closes in the other disappears. That's the left corner here. And that's why the mixture is easier.`],
["h",`Which results should I know?`],
["b",`fixed beam, load in the middle: W = 8 Mp/L
load on every metre: w = 16 Mp/L²`],
["v",`With one end fixed you don't know where the second hinge opens. So try a place x from the free support: w = 2 Mp (L + x)/[L x (L − x)]. The smallest w comes at x = 0.414 L.`],
["b",`fixed at one end only, load on every metre: w = 2 × 1.414/(0.414 × 0.586) Mp/L² = 11.66 Mp/L²`],
["t",`<table><caption>Collapse loads</caption><thead><tr><th>Beam</th><th>Load W in the middle</th><th>Load w on every metre</th></tr></thead><tbody><tr><td>On two supports</td><td>4 M_p/L</td><td>8 M_p/L²</td></tr><tr><td>Fixed at one end, supported at the other</td><td>6 M_p/L</td><td>11.66 M_p/L², hinge at 0.414 L from the support</td></tr><tr><td>Fixed at both ends</td><td>8 M_p/L</td><td>16 M_p/L²</td></tr></tbody></table>`],
["b",`load W at a from the fixed end and b from the support: W = M_p (a + 2b)/(a b)`],
["b",`both ends fixed, load at a and b: W = 2 M_p L/(a b)`],
["v",`Learn how the 6 comes about. Let the middle go down. The left half turns by θ, the right one too:`],
["b",`W × (L/2) θ = M_p θ (wall) + M_p × 2θ (middle), so W = 6 M_p/L`],
["v",`A continuous beam fails one span at a time. Calculate each as if it stood alone, an end span like one fixed at one end, an inner one like one fixed at both. From class: the inner span is 10 m, 30 kN/m, and 100 kN at 2.5 m from the right.`],
["b",`free beam: left reaction = (30 kN/m × 10 m)/2 + (100 kN × 2.5 m)/(10 m) = 175 kN`],
["b",`the shear is zero at x = (175 kN)/(30 kN/m) = 5.83 m
moment there = 175 kN × 5.83 m − (30 kN/m × (5.83 m)²)/2 = 510 kN·m`],
["b",`fixed at both ends, M_p at the supports and M_p in the middle carry it together: 2 M_p = 510 kN·m, so M_p = 255 kN·m`],
["g",FIG.legs98,`A frame with legs of 6 and 4 m, moved by all hinges at once. The turns are different, because the top of both legs moves equally far.`],
["v",`With legs of different length, the turns are different too. Look at [[legs98]]. The top moves sideways by 6 θ, so the short leg turns by 6 θ/4. And the beam goes down by 3 θ at the load, so its right part turns by 3 θ/4. From class: left leg 6 m, right leg 4 m, beam 7 m with W at 3 m from the left, W/2 pushing at the top. Beam and left leg have 2 M_p, the right leg 1.5 M_p. If the left leg turns by θ, the right one turns by 1.5 θ, and the right part of the beam by 0.75 θ.`],
["b",`beam: 3 W θ = 2 (θ + 1.75 θ) + 1.5 × 0.75 θ, all times M_p: W = 2.21 M_p`],
["b",`leaning: 3 W θ = 2 × 2θ + 1.5 × 3θ: W = 2.83 M_p`],
["b",`both: 6 W θ = 2 (θ + 1.75 θ) + 1.5 (0.75 θ + 3 θ): W = 1.85 M_p, the smallest`],
["d",`For the fixed beam with an even load, the elastic limit was at wL²/12. So w = 12 Mp/L² if one end yields. And now it's 16.`],
["v",`A third more, just because the steel can stretch. The ends yield first, turn, and then the middle has to help.`],
["h",`Can I use this everywhere?`],
["d",`It sounds almost too good. When is it not allowed?`],
["v",`When a section can't turn without buckling. Only plastic sections may be used. It isn't allowed where loads are repeated very often, because then fatigue decides. And the sag gets large, so you must check that separately. Never use it with brittle steel.`],
["d",`And for this frame here?`],
["v",`Take the rails off today. It has used up all its reserve. It told everyone for months by bending, and that's what we want steel to do. But nobody is allowed to count on it twice.`]
]);
NAGAR.sheet(9,8,[[`Plastic modulus`,`Z_p = (A/2)(ȳ₁ + ȳ₂)`],[`Plastic moment`,`M_p = f_y Z_p`],[`Shape factor`,`S = Z_p/Z_e`],[`Rectangle`,`Z_p = b d²/4<br>Z_e = b d²/6<br>S = 1.5`],[`Hinges needed`,`number of extra forces + 1`],[`Load factor`,`(safety against yielding) × S`],[`Virtual work`,`Σ(W δ) = Σ(M_p θ)`],[`Basic ways to fail`,`possible hinges − extra forces`],[`Two supports`,`load in the middle: W = 4 M_p/L<br>on every metre: w = 8 M_p/L²`],[`Fixed beam, load in the middle`,`W = 8 M_p/L`],[`Fixed beam, load on every metre`,`w = 16 M_p/L²`],[`Fixed beam, load at a and b`,`W = 2 M_p L/(a b)`],[`Propped cantilever, load in the middle`,`W = 6 M_p/L`],[`Propped cantilever, load on every metre`,`w = 11.66 M_p/L² = (6 + 4√2) M_p/L²`],[`Propped cantilever, load at a and b`,`W = M_p (a + 2b)/(a b)`]],[`Plastic moment`,0,1,2,3,`Rules`,4,5,6,7,[0],`Collapse loads`,8,9,10,11,12,13,14,[1]]);
NAGAR.scene(9,8,{
talk:[
["n",`In the yard of the workshop stands a steel frame. Its beam is bent sharply in three places, like a folding ruler. Someone has piled old rails on it.`],
["d",`Bhagavān, by my calculation this frame should have failed at little more than half of this load. The steel has clearly yielded. I can see it. And yet it stands.`],
["v",`Your calculation stops when the first fibre yields. But the frame doesn't stop there. It has something in reserve.`],
["d",`Where does this reserve come from, if the steel is already at its limit?`],
["v",`At one place it is. But there are other places that still have something left. Let's see how the load moves to them.`]
],
feeling:`<p>When one section of a steel frame yields, it turns like a hinge and passes the extra load on to others. The frame falls only when there are enough hinges to let it move. Try every way in which it could fall. The lowest load is the true one. This works only with steel and sections that can stretch and turn without buckling.</p>`,
voice:{who:`The bent frame speaks`,text:`<p>They piled the rails, I bent at one,<br>then at a second place, and third.<br>I was not finished, though half done,<br>I gave a sign with every word.</p><p>I have no more to give you now,<br>the next one brings me to the ground.<br>I bent as much as I know how.<br>So clear me off, and come around.</p>`},
mistakes:[`People stop at the beam and answer 2.0. That's on the dangerous side. The mixture is easier.`,`People put the hinge of (b) in the middle and get 12M<sub>p</sub>/L² = 50 kN/m. That's a little too much.`],
why:[`16/(3π) = 1.70. A circle has much material near the middle, so there's a large reserve.`,`The beam needs three hinges, at both ends and in the middle.`,`There are two spare forces, so two hinges use them up and the third makes it move.`,`If you try a way that isn't the real one, you get a load that's too high.`,`The hinge in the span isn't in the middle but a little to the side, and this gives 6 + 4√2 = 11.66.`,`Most of its steel is far out and yields at nearly the same time, so there's little reserve.`]
});
