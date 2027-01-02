/* Act 8: the story and the lesson of each chapter. Generated from _build/nagar/text/act8.txt by tools/build_text.py */
NAGAR.lesson(8,1,[
["h",`Why doesn't steel rust in good concrete?`],
["v",`Fresh concrete is very alkaline. In that surrounding, the steel gets an invisible thin skin of oxide that stops any further rust. As long as the skin is there, the bar can stay new for a hundred years.`],
["d",`What destroys the skin?`],
["v",`Two things. Carbon dioxide from the air slowly creeps in and takes away the alkalinity. And salt, from sea air or from bad water in the mix, breaks the skin directly.`],
["d",`So it's a race. The longer the way and the denser the concrete, the later they arrive.`],
["v",`[[cover]] shows what happens when they win.`],
["g",FIG.cover,`How rust begins and breaks off the cover.`],
["v",`Read it from left to right. First water and air come through the pores. Then the rust swells, and fine cracks run to the surface. In the end the cover falls off, and the bar lies open. From then on it goes fast.`],
["v",`Try the race yourself in [[rusting]]. Take a cover of 20 mm in concrete full of pores and look at the years. Then change the concrete to dense, and after that the cover to 40 mm.`],
["s",`rusting`,`The same race with any cover, in dense concrete and in concrete full of pores.`],
["v",`With pores, the air needs only about 11 years for 20 mm. In dense concrete it needs 64. And twice the cover makes the time four times as long, because the air gets slower the deeper it goes.`],
["v",`That's why the code gives a least thickness for the concrete outside the steel. It's called the nominal cover.`],
["b",`mild: 20 mm
moderate: 30 mm
severe: 45 mm
very severe: 50 mm
extreme: 75 mm`],
["d",`Is the distance measured to the main bars?`],
["v",`To the outermost steel, so usually to the stirrups. Many people measure to the main bars, and then the stirrups rust first.`],
["d",`Then just give every beam 75 mm, and it will last for ever.`],
["v",`A thick cover without steel cracks more at the surface, and the bars sit higher, so the beam is weaker. Give what's needed, and make the concrete dense. Five more millimetres won't help if it's full of holes.`],
["t",`<table><caption>What IS 456 asks for in reinforced concrete</caption><thead><tr><th>Surroundings</th><th>Example</th><th>Lowest grade</th><th>Most water per cement</th><th>Least cement in kg/m³</th><th>Cover in mm</th></tr></thead><tbody><tr><td>Mild</td><td>dry rooms</td><td>M20</td><td>0.55</td><td>300</td><td>20</td></tr><tr><td>Moderate</td><td>sheltered from hard rain</td><td>M25</td><td>0.50</td><td>300</td><td>30</td></tr><tr><td>Severe</td><td>heavy rain, coast, always under sea water</td><td>M30</td><td>0.45</td><td>320</td><td>45</td></tr><tr><td>Very severe</td><td>sea spray, bad ground, frost</td><td>M35</td><td>0.45</td><td>340</td><td>50</td></tr><tr><td>Extreme</td><td>tides, chemicals</td><td>M40</td><td>0.40</td><td>360</td><td>75</td></tr></tbody></table>`],
["v",`A slab may have 5 mm less in mild surroundings if its bars are 12 mm or thinner. A column gets at least 40 mm, a footing at least 50 mm.`],
["h",`How was this beam designed?`],
["d",`The old drawing says "working stress method". What is that?`],
["v",`It was the way to design before limit states. You calculate the stresses under the everyday load and keep them below allowed values. For M20 concrete that was 7 N/mm², and for Fe415 steel 230 N/mm².`],
["v",`The beam has two materials, so you replace the steel with concrete that has the same stiffness. One mm² of steel counts as m mm² of concrete. This m is called the modular ratio.`],
["b",`m = 280/(3 σ_cbc), σ_cbc is the allowed bending stress of the concrete in N/mm² (IS 456, Annex B)
M20: 280/(3 × 7) = 13.3`],
["d",`The stiffness E of steel is 200 000 N/mm², and that of this concrete is 22 400 N/mm². Steel is 200 000/22 400 = 8.9 times as stiff, not 13.3 times.`],
["v",`You've noticed something that many copy without asking. Over the years concrete creeps, so it gives way more and more. It behaves as if it were softer. The 13.3 already includes a part of that.`],
["v",`Creep is measured with the number θ: how many times the first shortening is added later. It's 2.2 if you load the concrete after 7 days, 1.6 after 28 days and 1.1 after a year.`],
["b",`M25 has f_ck = 25 N/mm², so √f_ck = 5. Loaded after 28 days, θ = 1.6.`],
["b",`E at first = 5000 √f_ck = 5000 × 5 = 25 000 N/mm²`],
["b",`E in the long run = 5000 √f_ck/(1 + θ) = (25 000 N/mm²)/(1 + 1.6) = 9615 N/mm²`],
["b",`m = E of steel/E of concrete
at first: m = (200 000 N/mm²)/(25 000 N/mm²) = 8
in the long run: m = (200 000 N/mm²)/(9615 N/mm²) = 20.8
the code's value, with σ_cbc = 8.5 N/mm² for M25: m = 280/(3 × 8.5) = 11`],
["t",`<table><caption>Allowed stresses in the working stress method, N/mm²</caption><thead><tr><th>Concrete</th><th>M15</th><th>M20</th><th>M25</th><th>M30</th><th>M35</th><th>M40</th></tr></thead><tbody><tr><td>Bending σ_cbc</td><td>5.0</td><td>7.0</td><td>8.5</td><td>10.0</td><td>11.5</td><td>13.0</td></tr><tr><td>Straight compression σ_cc</td><td>4.0</td><td>5.0</td><td>6.0</td><td>8.0</td><td>9.0</td><td>10.0</td></tr></tbody></table>`],
["t",`<table><caption>Allowed stress in the steel, N/mm²</caption><thead><tr><th>Steel</th><th>Pull σ_st</th><th>Push σ_sc</th></tr></thead><tbody><tr><td>Fe250 up to 20 mm</td><td>140</td><td>130</td></tr><tr><td>Fe250 above 20 mm</td><td>130</td><td>130</td></tr><tr><td>Fe415</td><td>230</td><td>190</td></tr><tr><td>Fe500</td><td>275</td><td>190</td></tr></tbody></table>`],
["d",`The steel yields at 415 N/mm² and may take 230 N/mm². That's a safety of 1.8. The concrete has 20 N/mm² and may take 7 N/mm². That's almost 3. Why so different?`],
["v",`Steel comes from a factory. Concrete is mixed on the site by whoever is there that day.`],
["h",`How much could it carry?`],
["v",`The beam is 230 mm wide and the steel lies at 410 mm, three bars of 16 mm, which is 603 mm². First find the neutral axis. In [[ws81]] you see the real section on the left. In the middle the steel is replaced by a strip of concrete, and the cracked concrete below the axis is left out. It's cracked, so it carries nothing.`],
["g",FIG.ws81,`The beam as if it were concrete only. Left the section, in the middle the steel replaced by m times its area, right the stresses.`],
["v",`The blue area above the axis and the strip below it must balance, like two children on a seesaw:`],
["b",`moment of the pressed area about the neutral axis = moment of the steel area: b x²/2 = m A_st (d − x)
with b = 230 mm, A_st = 603 mm² and d = 410 mm: 230 x²/2 = 13.3 × 603 × (410 − x), so x = 138 mm`],
["v",`If both materials reached their limits at the same time, x would be k d = 0.289 × 410 mm = 118 mm. The k comes from the table below. Ours is deeper.`],
["d",`So the concrete reaches its limit first, and the steel isn't fully used?`],
["v",`Yes. This is called over-reinforced. The moment is the push in the concrete times its distance from the steel. On the right of [[ws81]] the stress is a triangle, so the push is half of the largest stress times the pressed area. It acts x/3 below the top:`],
["b",`push = ½ σ_cbc b x = ½ × 7 N/mm² × 230 mm × 138 mm = 111 000 N = 111 kN`],
["b",`lever arm = d − x/3 = 410 mm − (138 mm)/3 = 364 mm`],
["b",`M = push × lever arm = 111 000 N × 364 mm = 40.4 × 10⁶ N·mm = 40.4 kN·m`],
["b",`stress in the steel at that moment = M/[A_st (d − x/3)]
= (40.4 × 10⁶ N·mm)/(603 mm² × 364 mm) = 184 N/mm², less than the allowed 230 N/mm²`],
["h",`And before the concrete cracks?`],
["v",`Under a small load the whole section works, the lower half as well. Here's one from class: 300 mm wide, 600 mm deep, three bars of 16 mm at 550 mm, M20. The steel counts as (m − 1) times its area, because the concrete that was there is already counted.`],
["b",`area of the concrete = 300 mm × 600 mm = 180 000 mm², its middle lies 300 mm below the top`],
["b",`extra area for the steel = (m − 1) A_st = (13.33 − 1) × 603 mm² = 7435 mm², 550 mm below the top`],
["b",`neutral axis: ȳ = Σ(area × depth)/Σ area
= (180 000 mm² × 300 mm + 7435 mm² × 550 mm)/(180 000 mm² + 7435 mm²) = 310 mm`],
["v",`The concrete's middle is 310 − 300 = 10 mm from the axis, the steel is 550 − 310 = 240 mm from it.`],
["b",`I = own part + areas × (distance from the axis)²
I = b D³/12 + 180 000 mm² × (10 mm)² + 7435 mm² × (240 mm)²
with b D³/12 = 300 mm × (600 mm)³/12 = 54 × 10⁸ mm⁴
I = 58.5 × 10⁸ mm⁴`],
["b",`it cracks at f_cr = 0.7 √f_ck = 0.7 √20 = 3.13 N/mm²`],
["b",`down to the lower edge: y = 600 mm − 310 mm = 290 mm`],
["b",`M_cr = f_cr I/y
= (3.13 N/mm² × 58.5 × 10⁸ mm⁴)/(290 mm) = 63.1 × 10⁶ N·mm = 63.1 kN·m`],
["d",`And how much is there in the steel at that moment?`],
["v",`Almost nothing, about 28 N/mm². The steel begins to work only when the concrete has cracked. After that, the neutral axis of this beam jumps up to 147 mm.`],
["b",`cracked: b x²/2 = m A_st (d − x)
with b = 300 mm, A_st = 603 mm² and d = 550 mm: 150 x² = 13.33 × 603 × (550 − x), so x = 147 mm`],
["b",`limit: x_c = k d, with k = 0.289 for Fe415 from the table below
x_c = 0.289 × 550 mm = 159 mm
147 mm is less, so the steel reaches its limit first (under-reinforced)`],
["b",`lever arm = d − x/3 = 550 mm − (147 mm)/3 = 501 mm`],
["b",`M = σ_st A_st (d − x/3)
= 230 N/mm² × 603 mm² × 501 mm = 69.5 × 10⁶ N·mm = 69.5 kN·m`],
["t",`<table><caption>The balanced section in the working stress method</caption><thead><tr><th>Steel</th><th>k = 280/(280 + 3 σ_st)</th><th>j = 1 − k/3</th><th>M = Q b d², with Q</th></tr></thead><tbody><tr><td>Fe250, thick bars</td><td>0.418</td><td>0.861</td><td>0.180 σ_cbc</td></tr><tr><td>Fe250, up to 20 mm</td><td>0.400</td><td>0.867</td><td>0.173 σ_cbc</td></tr><tr><td>Fe415</td><td>0.289</td><td>0.904</td><td>0.130 σ_cbc</td></tr><tr><td>Fe500</td><td>0.253</td><td>0.916</td><td>0.116 σ_cbc</td></tr></tbody></table>`],
["d",`The grade of the concrete isn't in k. So it depends only on the steel?`],
["v",`Yes, just as in the new method. The moment itself is ½ σ_cbc b x (d − x/3) if the concrete decides, and σ_st A_st (d − x/3) if the steel decides. Take the smaller one.`],
["v",`When you design, do it in this order. Is M less than Q b d²? Then the steel decides, and A_st = M/(σ_st j d). If M is larger, the concrete decides. Find x from it and then the smaller stress in the steel. From class: 400 × 450 mm, M20, Fe415, 90 kN·m.`],
["b",`Q = 0.131 σ_cbc = 0.131 × 7 N/mm² = 0.917 N/mm²`],
["b",`Q b d² = 0.917 N/mm² × 400 mm × (450 mm)² = 74 × 10⁶ N·mm = 74 kN·m
that's less than 90 kN·m, so the concrete decides`],
["b",`½ σ_cbc b x (d − x/3) = M
in N and mm: ½ × 7 × 400 x (450 − x/3) = 90 × 10⁶, so x = 162 mm`],
["b",`steel stress = m σ_cbc (d − x)/x
= 13.33 × 7 N/mm² × (450 mm − 162 mm)/(162 mm) = 165 N/mm²`],
["b",`push in the concrete = ½ σ_cbc b x = ½ × 7 N/mm² × 400 mm × 162 mm = 226 800 N`],
["b",`the steel must pull just as much: A_st = (226 800 N)/(165 N/mm²) = 1375 mm²`],
["d",`With more depth I'd need far less steel.`],
["v",`That's the lesson of it. And if there's steel in the pressed part too, count it with 1.5 m, because creep and shrinkage push more and more load into it.`],
["h",`Why was this method given up?`],
["d",`If the stresses are safe, what's wrong with it?`],
["v",`It doesn't tell you how far you are from collapse. Suppose that a beam carries mostly its own weight, which you know well. Another carries a crowd, which can double. Both have the same stress today. Are they equally safe?`],
["d",`No. The second one could get twice the load at any festival.`],
["v",`The old method can't see that. The new one, limit state design, gives each kind of load and each material its own factor. And it asks two questions: when does it collapse, and when does it become unfit for use?`],
["t",`<table><caption>Two ways of design</caption><thead><tr><th>Question</th><th>Working stress</th><th>Limit state</th></tr></thead><tbody><tr><td>Loads</td><td>as they are</td><td>multiplied by 1.5 or 1.2</td></tr><tr><td>Concrete may take</td><td>about 0.33 f_ck</td><td>0.45 f_ck</td></tr><tr><td>Steel may take</td><td>about 0.55 f_y</td><td>0.87 f_y</td></tr><tr><td>Materials behave</td><td>elastic, straight line</td><td>up to crushing</td></tr><tr><td>Weak point</td><td>thick, costly sections; says nothing about collapse</td><td>must be checked for sagging and cracks as well</td></tr></tbody></table>`],
["v",`There were two methods in between. The ultimate load method multiplied the loads and looked only at collapse. Such beams were strong and thin, and they sagged and cracked.`],
["h",`Can this beam be saved?`],
["d",`If the steel has lost a third, I can't just plaster it over.`],
["v",`No. Plaster would hide the rust and not stop it. Put props under it first. Take off all loose concrete, clean the bars, and add new ones where too much is gone. Then use dense repair mortar with enough cover. If salt is in the whole beam, replace it.`]
]);
NAGAR.sheet(8,1,[[`Modular ratio`,`m = 280/(3 σ_cbc)`,`σ_cbc in N/mm²`],[`NA (cracked)`,`bx²/2 = m A_st(d − x)`],[`Balanced section`,`k = m σ_cbc/(m σ_cbc + σ_st) = 280/(280 + 3 σ_st)<br>j = 1 − k/3`,`stresses in N/mm²`],[`Moment of resistance`,`M = Q b d²<br>Q = ½ σ_cbc k j`],[`Moment from the concrete`,`M = ½ σ_cbc b x (d − x/3)`],[`Moment from the steel`,`M = σ_st A_st (d − x/3)`],[`Stress in the steel`,`σ_st = M/[A_st (d − x/3)] = m σ_cbc (d − x)/x`],[`Steel for a given moment`,`A_st = M/(σ_st j d)`],[`Moment at the first crack`,`M_cr = f_cr I/y`],[`Stiffness of concrete`,`E_c = 5000 √f_ck`,`E_c and f_ck in N/mm²`]],[`Cracked section, working stress`,0,1,2,3,4,5,6,7,[3],`Allowed stresses`,[1],[2],`First crack and stiffness`,8,9,`Lasting concrete, and two ways of design`,[0],[4],[`<table><caption>Cover that never goes below this (IS 456, cl. 26.4)</caption><thead><tr><th>Part</th><th>Cover</th></tr></thead><tbody><tr><td>Any bar</td><td>its own diameter</td></tr><tr><td>Main bar of a column</td><td>40 mm</td></tr><tr><td>Column up to 200 mm wide, bars up to 12 mm</td><td>25 mm</td></tr><tr><td>Footing</td><td>50 mm</td></tr></tbody></table>`]]);
NAGAR.scene(8,1,{
talk:[
["n",`On the verandah of the old school lies a large piece of concrete that has fallen from the beam. On its underside is the brown print of a bar.`],
["d",`Bhagavān, I always thought that concrete protects steel. These bars were inside concrete for forty years, and one of them is as thin as a wire. How did rust get in there?`],
["v",`Through the concrete. Look how thin the layer under the bar was. Fifteen millimetres, and full of pores. Water and air took a few years to get through.`],
["d",`And the concrete fell off because the bar became thinner?`],
["v",`Because it became thicker. Rust takes up several times as much room as the steel that it came from. It pushed the concrete off from inside.`]
],
feeling:`<p>Good concrete protects steel because it's alkaline. Carbon dioxide and salt take that away, and then the steel rusts, swells and breaks off the concrete. The cover must be thick enough and dense. The old working stress method compares everyday stresses with allowed values. It doesn't show how close a beam is to collapse, so limit state design replaced it.</p>`,
voice:{who:`A rusted bar speaks`,text:`<p>They wrapped me in a coat so thin<br>that every rain came through to me.<br>I swelled, I pushed against my skin,<br>until it fell, for all to see.</p><p>I did not want to let it go,<br>it was my only roof and wall.<br>Give me two fingers more, and slow<br>good concrete, and I'll never fall.</p>`},
mistakes:[`People take E<sub>s</sub>/E<sub>c</sub> = 200 000/22 360 = 8.9 for m. That leaves out the creep. The neutral axis then comes out too high, and the beam looks different from what the code expects. Use 280/(3σ<sub>cbc</sub>).`,`People write M = σ<sub>st</sub>A<sub>st</sub>jd straight away. Here that gives 230 × 603 × 0.904 × 410 = 51 kN·m, a quarter too much, because the steel never reaches 230. First find out which material decides.`],
why:[`Table 16 of IS 456 gives 30 mm for moderate exposure.`,`280/(3 × 8.5) = 10.98.`,`If the neutral axis is deeper than in a balanced section, the concrete reaches its limit before the steel does.`,`Concrete goes on getting shorter under load, so over the years it acts as if it were softer.`,`The bars of a column carry load all the time, so the code asks for at least 40 mm.`,`Each load and each material gets a factor that fits how uncertain it is.`]
});
NAGAR.lesson(8,2,[
["h",`How does a reinforced concrete beam fail?`],
["v",`When a beam bends downwards, its upper part is compressed and its lower part is stretched. Concrete resists compression well, but its tensile strength is only about a tenth of its compressive strength. So the lower part cracks early, and from then on the steel bars carry all the tension there.`],
["d",`So a crack at the bottom doesn't mean that the beam has failed?`],
["v",`No. Fine cracks at the bottom are normal. The beam fails in one of two ways. Either the steel yields, which means that it stretches a lot without taking more load. Or the concrete at the top is crushed.`],
["g",FIG.fail82,`Under-reinforced and over-reinforced sections at failure. Two beams of the same size at the moment of failure. Only the amount of steel is different.`],
["d",`The upper one has bent much more. Why?`],
["v",`Its steel area is small, so the steel yields first. Yielded steel keeps stretching, so the cracks become wide and the beam sags. People can see this and leave the building. A beam whose steel yields before the concrete is crushed is called under-reinforced.`],
["v",`The lower beam has five times as much steel. The stress in this steel stays below the yield stress, so the steel hardly stretches. The concrete at the top reaches its limit first and is crushed suddenly. There was no large sag before, so nobody was warned. This beam is called over-reinforced.`],
["g",FIG.threebeams,`Moment–curvature curves (under-reinforced and over-reinforced beams). Moment and bending of three beams, each 300 mm wide with the steel 500 mm below the top. The curves are calculated from the material curves of IS 456.`],
["v",`This is the moment–curvature curve. The curvature runs sideways and the moment M upwards. A long level part means ductile, a sudden end means brittle.`],
["v",`Follow each curve from the left. The beam with 603 mm² of steel yields at about 95 kN·m. Before it fails, it bends more than six times as far as at that point, while the moment hardly grows. The beam with 3000 mm² carries more, but it fails when it has bent only a quarter as far.`],
["v",`You can load both beams yourself in [[breakbeam]]. Play "Little steel" first and stop when the cracks are wide. Then play "Too much steel" and look for a warning. The two videos after it, [[0NCKo_CTiVw]] and [[3xw9_33uNJA]], show the same with real beams.`],
["s",`breakbeam`,`Both beams, loaded slowly until they fail.`],
["y",`0NCKo_CTiVw`,`A beam with little steel is loaded in a laboratory in Cambridge (2 minutes).`],
["y",`3xw9_33uNJA`,`The same test on a beam with too much steel (2 minutes).`],
["d",`So the second beam is stronger, but more dangerous. Then the steel needs an upper limit as well as a lower one.`],
["v",`Yes. IS 456 requires that the steel yields first. Later we'll calculate the largest and the smallest steel area for which this is true.`],
["h",`What load does the beam carry?`],
["d",`I'd like to start with the load. The drawing says 20 kN/m of dead load and 15 kN/m of imposed load. Where do these two numbers come from?`],
["v",`From the part of the floor that rests on the beam. The beams stand 3.75 m apart. Each point of the floor is carried by the nearest beam, so one beam carries a strip that reaches half the distance to the next beam on each side. This strip is 3.75 m wide. You see it in [[strip82]].`],
["g",FIG.strip82,`The strip of floor that one beam carries, and the layers of the floor.`],
["v",`The dead load is the weight of everything that stays there. Multiply the thickness of each layer by its unit weight. That gives the weight of one square metre.`],
["b",`weight of 1 m² = thickness × unit weight
slab: 0.12 m × 25 kN/m³ = 3.0 kN/m²`],
["b",`screed and stone floor: 0.05 m × 24 kN/m³ = 1.2 kN/m²`],
["b",`plaster below: 0.012 m × 20.4 kN/m³ = 0.25 kN/m²`],
["b",`weight of the floor = 3.0 kN/m² + 1.2 kN/m² + 0.25 kN/m² = 4.45 kN/m²`],
["v",`One metre of the beam carries 3.75 square metres of this floor. Add the weight of one metre of the beam itself, below the slab.`],
["b",`from the floor: weight × distance between the beams
= 4.45 kN/m² × 3.75 m = 16.7 kN/m`],
["v",`The beam is 0.30 m wide and 0.55 m deep. The slab takes up 0.12 m of that, so 0.43 m are left below it.`],
["b",`the beam itself: 0.30 m × 0.43 m × 25 kN/m³ = 3.2 kN/m`],
["b",`dead load = 16.7 kN/m + 3.2 kN/m = 19.9 kN/m, rounded to 20 kN/m`],
["v",`The imposed load is people and goods. IS 875 Part 2 gives 4 kN/m² for retail shops.`],
["b",`imposed load = 4 kN/m² × 3.75 m = 15 kN/m`],
["d",`So "20 kN/m" means that every metre of the beam's length carries 20 kN, which is about the weight of two tonnes. Now I know what I'm calculating with.`],
["h",`Why is the load multiplied by 1.5?`],
["v",`The calculated load isn't certain. The slab may be poured thicker than planned, and on a festival day the hall may be fuller than the code assumes. The strength isn't certain either. So IS 456 uses two sets of safety factors. The loads are multiplied by a load factor, and the strengths are divided by a material factor.`],
["t",`<table><caption>Load factors for the limit state of collapse (IS 456, Table 18)</caption><thead><tr><th>Loads that act together</th><th>Dead load</th><th>Imposed load</th><th>Wind or earthquake</th></tr></thead><tbody><tr><td>Dead + imposed</td><td>1.5</td><td>1.5</td><td>–</td></tr><tr><td>Dead + wind</td><td>1.5 or 0.9</td><td>–</td><td>1.5</td></tr><tr><td>Dead + imposed + wind</td><td>1.2</td><td>1.2</td><td>1.2</td></tr></tbody></table>`],
["d",`In the second row, when do I use 0.9?`],
["v",`Use 0.9 when the dead load helps the structure. A storm lifts a light roof, and the weight of the roof holds it down. If you assumed more weight than there really is, the calculation would be unsafe. So you count only 90 % of it.`],
["d",`And why is the factor only 1.2 when all three act together?`],
["v",`Because it's unlikely that the hall is completely full at the same moment as the strongest storm. The chance that all the loads reach their largest values together is small, so a smaller factor gives the same safety.`],
["v",`The material factors are 1.5 for concrete and 1.15 for steel. Steel is made in a factory, and its strength varies little. Concrete is mixed, poured and compacted on the site, so its strength varies more and needs the larger factor.`],
["b",`factored load wu = 1.5 × (dead load + imposed load)
= 1.5 × (20 kN/m + 15 kN/m) = 52.5 kN/m`],
["v",`Loads and strengths are both spread out, some lower and some higher. So the code takes a strength that only 5 % of the tests fall below, and a load that is only exceeded in 5 % of the cases:`],
["b",`f_ck = mean − 1.65 σ
load = mean + 1.65 σ`],
["v",`From class: 70, 80, 90, 100 and 110 kN were measured. The mean is 90 kN and the spread σ is 15.8 kN, so the load to use is 90 + 1.65 × 15.8 = 116 kN.`],
["d",`Then how sure is the whole thing? Two times 95 %?`],
["v",`Yes, that's a question from GATE 2015. Both must be all right: 0.95 × 0.95 = 0.9025. So the chance that one of them isn't is 9.75 %. That isn't the chance of collapse, because the safety factors come on top.`],
["v",`For sagging and cracks, use the loads of daily life:`],
["t",`<table><caption>Load factors for daily use</caption><thead><tr><th>Loads that act together</th><th>Dead</th><th>Imposed</th><th>Wind or earthquake</th></tr></thead><tbody><tr><td>Dead + imposed</td><td>1.0</td><td>1.0</td><td>–</td></tr><tr><td>Dead + wind</td><td>1.0</td><td>–</td><td>1.0</td></tr><tr><td>All three</td><td>1.0</td><td>0.8</td><td>0.8</td></tr></tbody></table>`],
["h",`How long is the span?`],
["v",`The opening between the two walls is 5.70 m, and each wall is 300 mm thick. The beam doesn't rest on the edge of the wall. Its reaction acts somewhere inside the wall, so the span for the calculation is a little more than 5.70 m.`],
["v",`IS 456 cl. 22.2 gives two values for a beam on two supports, and you take the smaller one. The first is the clear span plus the effective depth d. The second is the distance between the centres of the supports. The effective depth is the distance from the top of the beam to the centre of the steel. We don't know d yet, so we start with a guess. A beam on two supports is usually chosen with d between span/15 and span/12, because then it's stiff enough and the steel isn't wasted. The span is about 6000 mm, so d lies between 400 and 500 mm. We try 500 mm and check it later in this chapter.`],
["b",`clear span + d = 5.70 m + 0.50 m = 6.20 m`],
["b",`half of each wall is 0.15 m
centre to centre of the walls = 5.70 m + 2 × 0.15 m = 6.00 m`],
["v",`Both lengths are drawn in [[span82]]. The upper one ends d beyond the clear span, the lower one in the middle of the walls.`],
["g",FIG.span82,`The two lengths from which the effective span is chosen.`],
["d",`So the effective span is 6.00 m, because it's the smaller one.`],
["t",`<table><caption>Effective span in other cases</caption><thead><tr><th>Beam or slab</th><th>Effective span</th></tr></thead><tbody><tr><td>On two supports</td><td>clear span + d, or centre to centre, the smaller</td></tr><tr><td>Continuous, supports narrower than 1/12 of the clear span</td><td>the same</td></tr><tr><td>Continuous, wide supports: inner spans</td><td>clear span</td></tr><tr><td>Continuous, wide supports: end span with a free end</td><td>clear span + d/2, or + half the width of the free support, the smaller</td></tr><tr><td>Cantilever</td><td>clear length + d/2</td></tr><tr><td>Cantilever at the end of a continuous beam</td><td>clear length + half the support</td></tr><tr><td>Fixed at both ends</td><td>clear span</td></tr></tbody></table>`],
["h",`How large is the bending moment?`],
["v",`The load is the same on every metre, so each wall carries half of the total. Now cut the beam in the middle and look at the left half. The reaction turns it one way, and the load on this half turns it the other way.`],
["b",`reaction = half of the total load = (52.5 kN/m × 6 m)/2 = 157.5 kN`],
["b",`load on the left half = 52.5 kN/m × 3 m = 157.5 kN, and it acts 1.5 m from the cut`],
["b",`moment in the middle = reaction × 3 m − load on the half × 1.5 m
= 157.5 kN × 3 m − 157.5 kN × 1.5 m = 236.25 kN·m`],
["d",`The 3 m are half of the span, and the 1.5 m are a quarter of it. So that's where wl²/8 comes from.`],
["b",`Mu = wu l²/8 = (52.5 kN/m × (6 m)²)/8 = 236.25 kN·m`],
["g",FIG.bmd82,`Bending moment diagram (BMD). The factored load, the reactions and the bending moment along the beam.`],
["v",`This is the bending moment diagram, BMD. At every place of the beam its height is the moment M there. For an even load it's a parabola.`],
["v",`The letter u stands for "ultimate". The beam must be able to resist this moment just before it fails. The moment is largest in the middle, so the middle section decides the design.`],
["h",`How does concrete behave when it's compressed?`],
["v",`To find the strength of the section, you need the stress in each material for a given strain. Strain is the change of length divided by the original length. If 1000 mm of concrete become 998 mm, the strain is 0.002.`],
["v",`The site orders M25 concrete. This means that a cube of 150 mm, tested after 28 days, has a strength of 25 N/mm². Not more than 5 % of the cubes may be weaker. The symbol for this strength is f<sub>ck</sub>.`],
["g",FIG.concurve,`Stress–strain curves of concrete (cylinder, cube in the beam, design). The same concrete in the testing machine, in a beam, and in the calculation.`],
["d",`Why does the concrete reach only 16.8 N/mm² in a beam, if the cube reaches 25 N/mm²?`],
["v",`The steel plates of the testing machine hold the ends of the cube, so it can't spread sideways, and this makes it look stronger. In a beam nothing holds the concrete in this way, and the load stays for years instead of minutes. So IS 456 takes 0.67 of the cube strength. Then it divides by the material factor 1.5.`],
["b",`strength in the beam = 0.67 × 25 N/mm² = 16.8 N/mm²`],
["b",`design strength = (16.8 N/mm²)/1.5 = 11.2 N/mm²
in general: 0.67 fck/1.5 = 0.446 fck`],
["v",`Now look at the lowest curve alone.`],
["g",FIG.concdes82,`Design stress–strain curve of concrete (IS 456, Fig. 21). M25. It has two parts.`],
["v",`The curve has two parts. From strain 0 to 0.002 it's a parabola, and the stress grows from 0 to 11.2 N/mm². From 0.002 to 0.0035 it's level, so the stress stays at 11.2 N/mm² although the concrete is compressed further. At 0.0035 the concrete is crushed. These two strains are the same for all the usual grades of concrete.`],
["h",`How does steel behave when it's stretched?`],
["g",FIG.steelcurve,`Design stress–strain curves of steel (IS 456, Fig. 23). Two kinds. The strengths are already divided by 1.15.`],
["v",`Both curves start on the same straight line, because all steels have the same modulus of elasticity, E<sub>s</sub> = 200 000 N/mm². Mild steel, Fe250, yields at one clear point. Fe415 and Fe500 don't have such a point, because their curve bends gradually.`],
["d",`Then how do I know when Fe500 has yielded?`],
["v",`The code uses a fixed rule. The bar counts as yielded when 0.002 of its strain is permanent, which means that it doesn't go back when the load is removed. In the drawing you find this point by moving the straight part to the right by 0.002, until it meets the curve.`],
["b",`design yield stress = (500 N/mm²)/1.15 = 435 N/mm²
in general: fy/1.15 = 0.87 fy`],
["b",`elastic part = stress/Es = (435 N/mm²)/(200 000 N/mm²) = 0.0022
yield strain = 0.0022 + 0.002 = 0.0042. A strain has no unit.`],
["v",`The first part is the elastic strain, stress divided by E<sub>s</sub>. The second part is the permanent strain. Remember 0.0042 for Fe500. It decides whether a beam is safe.`],
["h",`How is the strain spread over the depth of the beam?`],
["v",`Draw vertical lines on the side of a beam, 100 mm apart, and bend the beam. Tests show that these lines stay straight. They only turn towards each other at the top and away from each other at the bottom, as in [[plane82]].`],
["g",FIG.plane82,`A short piece of the beam, seen from the side.`],
["d",`So "plane sections remain plane" means that these lines stay straight?`],
["v",`Yes. Each line is a flat cross-section of the beam, seen from the side. At the top, the two lines have come closer together, so the concrete there is shorter. At the bottom they've moved apart. In between there's one height where the distance is still 100 mm. This height is called the neutral axis.`],
["v",`Because the lines are straight, the change of length grows evenly with the distance from the neutral axis. So the strain diagram is a straight line. If you know the strain at the top and the depth of the neutral axis, you can calculate the strain at every other height.`],
["b",`at failure the top is compressed by 0.0035 × 100 mm = 0.35 mm, from 100 mm to 99.65 mm`],
["h",`How large are the forces in the section?`],
["g",FIG.stressblock,`Strain diagram and stress block. The section at failure: the strain at each height, the stress it causes, and the two forces.`],
["v",`Read the drawing from left to right. The strain is 0.0035 at the top and zero at the neutral axis, whose depth is called x<sub>u</sub>. The material curves turn each strain into a stress. The stresses in the concrete add up to one compressive force C. The bars carry the tensile force T. The cracked concrete below the neutral axis carries nothing.`],
["v",`The force in the steel is its area A<sub>st</sub> times the yield stress:`],
["b",`T = 0.87 fy Ast`],
["d",`And for the concrete, I learned C = 0.36 f<sub>ck</sub> b x<sub>u</sub>. Where does the 0.36 come from?`],
["v",`From the shape of the stress diagram. The strain is 0.0035 at the top. It falls to 0.002 at a certain height, and there the level part of the curve ends. The strain diagram is a straight line, so this height is 0.002/0.0035 = 4/7 of x<sub>u</sub> above the neutral axis.`],
["g",FIG.blockparts,`The stress diagram consists of a rectangle and a parabola.`],
["v",`So the upper 3/7 is a rectangle with the full stress, and the lower 4/7 is a parabola. A parabola covers two thirds of the rectangle around it. Add the two areas:`],
["b",`covered part of the full rectangle = 3/7 + 2/3 × 4/7 = 0.81`],
["b",`C = stress × covered part × width × depth
= 0.446 fck × 0.81 × b × xu = 0.36 fck b xu`],
["v",`C acts at the centre of this area. The centre of the rectangle is 3/14 of x<sub>u</sub> below the top, and the centre of the parabola is 9/14 below it. Weigh them with their areas:`],
["b",`distance from the top = (3/7 × 3/14 + 8/21 × 9/14)/0.81 = 0.42, so 0.42 xu`],
["d",`So 0.36 is a stress and an area together, and 0.42 is only a centre. I don't have to learn them by heart any more.`],
["v",`No outside force pushes or pulls the beam along its length. So the two forces in the section must be equal, C = T. This gives the depth of the neutral axis:`],
["b",`xu = 0.87 fy Ast/(0.36 fck b)`],
["v",`The two equal forces are a distance z apart, which is called the lever arm. Force times lever arm is the moment that the section can resist.`],
["b",`z = d − 0.42 xu`],
["b",`Mu = 0.87 fy Ast (d − 0.42 xu)`],
["h",`When does the steel yield before the concrete is crushed?`],
["v",`At failure the strain at the top is always 0.0035. The strain in the steel depends on the neutral axis. The deeper the neutral axis, the smaller the strain in the steel.`],
["g",FIG.three82,`The same beam with three different steel areas, at the moment when the top reaches 0.0035.`],
["d",`In the left drawing the steel strain is 0.0145, much more than 0.0042. So the steel yielded long before. In the right drawing it's 0.0016, so the steel is still elastic when the concrete is crushed.`],
["v",`Now you can see what the two names mean. The middle drawing is the limit between them. There the steel reaches 0.0042 at the same moment as the concrete reaches 0.0035. This is called a balanced section. The two triangles of the strain diagram have the same angles, so:`],
["b",`xu,max/d = 0.0035/(0.0035 + 0.0042) = 0.456`],
["b",`for d = 500 mm: xu,max = 0.456 × 500 mm = 228 mm`],
["v",`The section is under-reinforced if x<sub>u</sub> is less than x<sub>u,max</sub>. This is the check that IS 456 asks for.`],
["d",`The strength of the concrete isn't in this formula. So the limit is the same for M20 and M40?`],
["v",`Yes. The limit comes only from the two strains, and the strain 0.0035 is the same for both. The steel grade does matter, because a stronger steel yields at a larger strain.`],
["t",`<table><caption>Limits for the three grades of steel</caption><thead><tr><th>Steel</th><th>Yield strain</th><th>x<sub>u,max</sub>/d</th><th>M<sub>u,lim</sub></th></tr></thead><tbody><tr><td>Fe250</td><td>0.0031</td><td>0.53</td><td>0.149 f<sub>ck</sub> b d²</td></tr><tr><td>Fe415</td><td>0.0038</td><td>0.48</td><td>0.138 f<sub>ck</sub> b d²</td></tr><tr><td>Fe500</td><td>0.0042</td><td>0.46</td><td>0.133 f<sub>ck</sub> b d²</td></tr></tbody></table>`],
["v",`M<sub>u,lim</sub> is the moment of the balanced section. Put x<sub>u</sub> = 0.456 d into the compressive force and the lever arm:`],
["b",`Mu,lim = 0.36 × 0.456 × (1 − 0.42 × 0.456) fck b d² = 0.133 fck b d²`],
["v",`It's the largest moment that a section with steel only at the bottom may resist.`],
["h",`How do I choose the size of the beam?`],
["d",`In the exam the size is always given. But on a site I start with an empty sheet. How do I find b and d?`],
["v",`You assume a size, and then you check it. The depth is chosen so that the beam won't sag too much. For a beam on two supports, d is usually between 1/15 and 1/12 of the span. We'll see the reason when we check the sag.`],
["b",`d = span/12 = (6000 mm)/12 = 500 mm`],
["v",`Below the centre of the bars you need half a bar, the stirrup and the concrete cover, together about 50 mm. So the total depth D is 550 mm. The width is usually between half and two thirds of d. Here it's 300 mm, the same as the wall, so the bars will have enough room.`],
["v",`Now check whether this size can resist the moment:`],
["b",`Mu,lim = 0.133 fck b d², more exactly 0.1327
= 0.1327 × 25 N/mm² × 300 mm × (500 mm)² = 248.8 × 10⁶ N·mm = 248.8 kN·m`],
["d",`The moment is 236.25 kN·m, which is less. So the size is enough. If it weren't, would I make the beam wider or deeper?`],
["v",`Deeper. M<sub>u,lim</sub> grows with b, but with the square of d. If you add 10 % to the width, you gain 10 %. If you add 10 % to the depth, you gain 21 %. A larger depth increases both the concrete area and the lever arm.`],
["h",`How much steel does it need?`],
["d",`I know M<sub>u</sub>, and I want to find A<sub>st</sub>. But the lever arm contains x<sub>u</sub>, and x<sub>u</sub> depends on A<sub>st</sub>.`],
["v",`So replace x<sub>u</sub> by its formula. Then A<sub>st</sub> is the only unknown.`],
["b",`Mu = 0.87 fy Ast [d − 0.42 × 0.87 fy Ast/(0.36 fck b)]`],
["v",`The number 0.42 × 0.87/0.36 is 1.015. IS 456 rounds it to 1 in Annex G:`],
["b",`Mu = 0.87 fy Ast d [1 − Ast fy/(fck b d)]`],
["v",`This is a quadratic equation for A<sub>st</sub>. Its solution contains 4/0.87, which is 4.6:`],
["b",`Ast = 0.5 (fck/fy) [1 − √(1 − 4.6 Mu/(fck b d²))] b d`],
["d",`I'll put in our numbers. M<sub>u</sub> is 236.25 × 10⁶ N·mm, f<sub>ck</sub> is 25 N/mm², b is 300 mm and d is 500 mm.`],
["b",`4.6 Mu/(fck b d²) = (4.6 × 236.25 × 10⁶ N·mm)/(25 N/mm² × 300 mm × (500 mm)²) = 0.5796, a pure number`],
["b",`fck/fy = (25 N/mm²)/(500 N/mm²) = 0.05`],
["b",`Ast = 0.5 × 0.05 × [1 − √(1 − 0.5796)] × 300 mm × 500 mm = 1318 mm²`],
["v",`Compare this with the largest allowed area. It belongs to x<sub>u,max</sub> = 228 mm, and you get it from C = T:`],
["b",`Ast,lim = 0.36 fck b xu,max/(0.87 fy)
= (0.36 × 25 N/mm² × 300 mm × 228 mm)/(0.87 × 500 N/mm²) = 1415 mm²`],
["d",`1318 mm² is less than 1415 mm², so the steel yields first. And the smallest area?`],
["b",`Ast,min = 0.85 b d/fy, the 0.85 is in N/mm²
= (0.85 N/mm² × 300 mm × 500 mm)/(500 N/mm²) = 255 mm²`],
["d",`Why is there a smallest area? If the moment is small, I need little steel.`],
["v",`Think of the moment when the first crack opens. Just before it, the concrete itself carries the tension. In bending, M25 can carry a tensile stress of 0.7 √f<sub>ck</sub> = 3.5 N/mm². The section cracks at this moment:`],
["b",`b D²/6 = 300 mm × (550 mm)²/6 = 15.1 × 10⁶ mm³`],
["b",`moment at the first crack = strength of the concrete in pull × b D²/6
= 3.5 N/mm² × 15.1 × 10⁶ mm³ = 52.9 × 10⁶ N·mm = 52.9 kN·m`],
["v",`When the crack opens, the steel suddenly has to take over the whole tension. With 255 mm² of steel, the beam can resist this:`],
["b",`xu = 0.87 fy Ast/(0.36 fck b)
= (0.87 × 500 N/mm² × 255 mm²)/(0.36 × 25 N/mm² × 300 mm) = 41 mm`],
["b",`lever arm = d − 0.42 xu = 500 mm − 0.42 × 41 mm = 483 mm`],
["b",`moment = 0.87 fy Ast × lever arm
= 0.87 × 500 N/mm² × 255 mm² × 483 mm = 53.6 × 10⁶ N·mm = 53.6 kN·m`],
["d",`The two values are almost the same! So with less steel, the beam would break at the moment when it cracks.`],
["v",`That's exactly why the code sets this limit.`],
["v",`There's also a most: 4 % of b D, for the bottom and for the top steel. More bars than that, and the concrete can't flow between them.`],
["v",`A long thin beam can also tip over sideways. So hold it from the side often enough. The distance between such holds may be no more than:`],
["b",`beam on supports: 60 b or 250 b²/d, the smaller
cantilever: 25 b or 100 b²/d, the smaller`],
["b",`our beam: 60 × 0.3 m = 18 m
or 250 × (0.3 m)²/(0.5 m) = 45 m
the smaller one counts, 18 m, and the beam is only 6 m long`],
["h",`Which bars do I choose, and do they fit?`],
["t",`<table><caption>Area of one bar</caption><thead><tr><th>Diameter in mm</th><th>12</th><th>16</th><th>20</th><th>25</th><th>28</th><th>32</th></tr></thead><tbody><tr><td>Area in mm²</td><td>113</td><td>201</td><td>314</td><td>491</td><td>616</td><td>804</td></tr></tbody></table>`],
["d",`Three bars of 25 mm have 1473 mm². That's more than the 1318 mm² we need, so it should be safe.`],
["v",`Compare it with the upper limit, 1415 mm². With 1473 mm² the beam would be over-reinforced. Extra steel isn't always safer.`],
["d",`Then I'll take three bars of 20 mm and two of 16 mm.`],
["b",`one bar of 20 mm: (π/4) × (20 mm)² = 314 mm²
one bar of 16 mm: (π/4) × (16 mm)² = 201 mm²`],
["b",`A_st = 3 × 314 mm² + 2 × 201 mm² = 1344 mm²`],
["d",`This lies between 1318 mm² and 1415 mm². So the drawing was correct. But do five bars fit into a beam of 300 mm?`],
["v",`Subtract the cover of 30 mm and the stirrup of 8 mm on both sides. Then take away the bars and divide the rest between the four gaps.`],
["b",`width inside the stirrup = 300 mm − 2 × 30 mm − 2 × 8 mm = 224 mm`],
["b",`gap = (224 mm − 3 × 20 mm − 2 × 16 mm)/4 = 33 mm`],
["v",`IS 456 cl. 26.3.2 gives two conditions. The gap must be at least the diameter of the thickest bar, here 20 mm. It must also be at least 5 mm more than the largest stone in the concrete, here 20 + 5 = 25 mm. Otherwise the stones get stuck between the bars, and hollow places form below them.`],
["g",FIG.barsfit,`The finished section with all its dimensions.`],
["v",`So the section is finished. [[barsfit]] shows it with all its sizes. Check there where the 33 mm lie, and that d ends in the middle of the bars.`],
["d",`33 mm is enough for both. If the bars didn't fit, could I put them in two rows?`],
["v",`Yes, one bar exactly above the other, so that the concrete can flow down. But the centre of the steel is then higher, so d is smaller. You have to calculate the steel again with the new d.`],
["h",`Will the beam sag too much?`],
["v",`This is a separate check, because a beam can be strong enough and still sag too much. It uses the real loads without the factor 1.5, since sagging happens in daily use. IS 456 allows a total sag of span/250. After the walls and the plaster are finished, only span/350 or 20 mm may be added, whichever is less, because plaster cracks easily.`],
["b",`allowed total sag = span/250 = (6000 mm)/250 = 24 mm`],
["v",`The sag depends on how strongly the beam curves. The curvature is the strain in the steel divided by its distance from the neutral axis. In daily use the stress in our steel is about 284 N/mm², and the neutral axis lies about 178 mm below the top. (You get this value as in [[8.1#How much could it carry?|chapter 8.1]], with the steel replaced by concrete.)`],
["b",`steel strain = f_s/E_s = (284 N/mm²)/(200 000 N/mm²) = 0.00142`],
["b",`curvature = steel strain/(d − x) = 0.00142/(500 mm − 178 mm) = 4.4 × 10⁻⁶ per mm`],
["b",`sag = (5/48) × l² × curvature, 5/48 belongs to an even load on two supports
= (5/48) × (6000 mm)² × 4.4 × 10⁻⁶ per mm = 16.5 mm`],
["d",`16.5 mm is less than 24 mm. But concrete keeps shortening under a load that stays for years. Doesn't the sag grow?`],
["v",`Yes, this is creep, and the 24 mm must also cover it. The full calculation is in Annex C of the code. For ordinary beams the code gives a shorter way. The formula above shows that sag divided by span grows with span divided by depth. So it's enough to limit span/depth.`],
["t",`<table><caption>Largest span/effective depth for spans up to 10 m (IS 456, cl. 23.2.1)</caption><thead><tr><th>Cantilever</th><th>Simply supported</th><th>Continuous</th></tr></thead><tbody><tr><td>7</td><td>20</td><td>26</td></tr></tbody></table>`],
["v",`These values are multiplied by a factor from Fig. 4 of the code. The factor becomes smaller when the stress in the steel is high, because then the steel stretches more.`],
["b",`stress in daily use fs = 0.58 fy × (steel needed/steel provided)
= 0.58 × 500 N/mm² × (1318 mm²)/(1344 mm²) = 284 N/mm²`],
["b",`percentage of steel = 100 × (1344 mm²)/(300 mm × 500 mm) = 0.90 %`],
["v",`For these two values the chart gives about 0.9.`],
["b",`allowed span/depth for a beam on two supports = 20 × 0.9 = 18`],
["b",`our beam: span/depth = (6000 mm)/(500 mm) = 12`],
["d",`12 is less than 18. So a beam built like the drawing wouldn't have sagged visibly.`],
["v",`For spans above 10 m, multiply the ratio by 10/span as well. For slabs of short span (up to 3.5 m) and light load you may use the total depth, and take 35 on two supports and 40 for continuous ones with Fe250. For Fe415 use 0.8 times that, so 28 and 32.`],
["v",`Cracks are checked in the same spirit. They may be 0.3 mm wide where they harm nobody, 0.2 mm in damp places and 0.1 mm in bad surroundings. You get there by the largest gaps between bars that the code allows, without calculating the width.`],
["h",`How strong is the beam that was built?`],
["v",`It has three bars of 16 mm. Calculate x<sub>u</sub> first and compare it with x<sub>u,max</sub>. You may use the yield stress only if the steel really yields.`],
["b",`Ast = 3 × 201 mm² = 603 mm²`],
["b",`xu = 0.87 fy Ast/(0.36 fck b)
= (0.87 × 500 N/mm² × 603 mm²)/(0.36 × 25 N/mm² × 300 mm) = 97 mm, less than 228 mm`],
["b",`lever arm = d − 0.42 xu = 500 mm − 0.42 × 97 mm = 459 mm`],
["b",`Mu = 0.87 fy Ast × lever arm
= 0.87 × 500 N/mm² × 603 mm² × 459 mm = 120.5 × 10⁶ N·mm = 120.5 kN·m`],
["d",`It needs 236.25 kN·m and has 120.5 kN·m. That's about half. Why hasn't the beam collapsed?`],
["v",`Because these numbers contain the safety factors. To find out what really happens, leave them out. The steel then yields at 500 N/mm², and the concrete carries 0.67 × 0.81 f<sub>ck</sub> = 0.54 f<sub>ck</sub>.`],
["b",`xu = fy Ast/(0.54 fck b)
= (500 N/mm² × 603 mm²)/(0.54 × 25 N/mm² × 300 mm) = 74 mm`],
["b",`real strength = fy Ast (d − 0.42 xu)
= 500 N/mm² × 603 mm² × (500 mm − 0.42 × 74 mm) = 141 × 10⁶ N·mm = 141 kN·m`],
["v",`Now the real loads, without the 1.5. The empty hall has only the dead load of 20 kN/m. The full hall has 20 + 15 = 35 kN/m.`],
["b",`moment in the empty hall = w l²/8 = (20 kN/m × (6 m)²)/8 = 90 kN·m`],
["b",`moment in the full hall = w l²/8 = (35 kN/m × (6 m)²)/8 = 157.5 kN·m`],
["d",`So the beam can carry the empty hall. But if the hall were full, the moment would be 157.5 kN·m, and the beam would fail at 141 kN·m. It's still standing only because the hall was never completely full.`],
["v",`Yes. The hall must be closed today, and the beam must be supported with props. After that, steel plates or carbon fibre can be glued to its underside, or the beam can be replaced.`],
["p",`a5-beam-cracks`,`Cracks in a beam that was tested in a laboratory. Near the middle they stand upright, as in the market beam. Near the supports they lean over, which is the subject of 8.3.`],
["h",`What if there's more steel than the limit?`],
["d",`Suppose somebody puts in five bars of 20 mm, 1571 mm². What's the strength then?`],
["g",FIG.mast,`Moment of resistance–steel area curve. The moment of resistance for different steel areas.`],
["v",`This is the moment of resistance–steel area curve. A_st runs sideways and M_u upwards. Up to A_st,lim more steel helps nearly in step. Beyond it, hardly.`],
["v",`Up to 1415 mm² the moment grows quickly, because more steel gives more tensile force. Beyond this limit the concrete is crushed before the steel yields. The stress in the steel stays below 435 N/mm², so each extra bar adds very little.`],
["d",`So I can't use 0.87 f<sub>y</sub> there. What do I write in an exam?`],
["v",`If x<sub>u</sub> is larger than x<sub>u,max</sub>, IS 456 tells you to redesign the section. If the question only asks for the strength, use x<sub>u</sub> = x<sub>u,max</sub>, so M<sub>u</sub> = M<sub>u,lim</sub>. Here that's 248.8 kN·m.`],
["h",`What if the moment is larger than M<sub>u,lim</sub>?`],
["d",`Suppose a machine is placed on the floor, and M<sub>u</sub> becomes 350 kN·m. The section can resist 248.8 kN·m. There's a door below, so the beam can't be made deeper.`],
["v",`Then put steel into the compressed part as well. The bars at the top help the concrete to carry the compression. This is called a doubly reinforced beam. You calculate it as the sum of two parts, as in [[doubly]].`],
["g",FIG.doubly,`Part 1 is the balanced beam. Part 2 consists only of steel.`],
["v",`Part 1 is the balanced beam, with 1415 mm² of steel. It carries 248.8 kN·m. Part 2 carries the rest with two steel forces, one at the top and one at the bottom.`],
["b",`rest = 350 kN·m − 248.8 kN·m = 101.2 kN·m`],
["v",`Now you need the stress in the top bars. Their centre is d′ = 50 mm below the top. The strain there follows from the strain diagram with x<sub>u</sub> = 228 mm.`],
["b",`strain in the top bars = 0.0035 × (228 mm − 50 mm)/(228 mm) = 0.00273`],
["d",`That's less than 0.0042. So the top bars haven't yielded, and I can't use 435 N/mm².`],
["v",`Right. Read the stress from the steel curve at this strain. It's 412 N/mm².`],
["g",FIG.fsc82,`Reading the design stress–strain curve of Fe500. How to read the stress in the top bars from the curve of Fe500.`],
["t",`<table><caption>Points of the Fe500 design curve (from IS 456, Fig. 23A)</caption><thead><tr><th>Strain</th><th>0.00174</th><th>0.00195</th><th>0.00226</th><th>0.00277</th><th>0.00312</th><th>0.00417</th></tr></thead><tbody><tr><td>Stress in N/mm²</td><td>347.8</td><td>369.6</td><td>391.3</td><td>413.0</td><td>423.9</td><td>434.8</td></tr></tbody></table>`],
["v",`The top bars also fill a space where there would have been concrete with a stress of 11.2 N/mm². This stress must be subtracted, because part 1 has already counted it. The two steel forces are 500 − 50 = 450 mm apart.`],
["b",`Asc = rest of the moment/[(steel stress − concrete stress) × distance]
= (101.2 × 10⁶ N·mm)/[(412 − 11.2) N/mm² × 450 mm] = 561 mm²`],
["v",`The bottom needs the same force. There the steel yields, so its stress is 435 N/mm².`],
["b",`force in the top bars = 561 mm² × (412 − 11.2) N/mm² = 224 800 N`],
["b",`extra steel at the bottom = (224 800 N)/(435 N/mm²) = 517 mm²`],
["b",`Ast = 1415 mm² + 517 mm² = 1932 mm²`],
["d",`So two bars of 20 mm at the top, 628 mm², and four bars of 25 mm at the bottom, 1963 mm². Is this a good solution?`],
["v",`It works, but it needs a lot of steel. Part 1 carries 248.8 kN·m with 1415 mm². Part 2 carries only 101.2 kN·m and needs 1078 mm². If there's room, a deeper beam is cheaper. But steel at the top has other advantages. It reduces the sag from creep, and it's needed where the moment can change its direction, as in an earthquake.`],
["v",`The other way round, when the beam is given and you want its strength: from class, 350 × 600 mm, three bars of 16 mm at the top (d′ = 38 mm), five of 20 mm at the bottom (d = 560 mm), M25 and Fe500. Take the stress in the top steel from the table: d′/d = 38/560 = 0.07 gives 419 N/mm², between 424 and 412 N/mm².`],
["t",`<table><caption>Stress f_sc in the top steel, N/mm²</caption><thead><tr><th>d′/d</th><th>0.05</th><th>0.10</th><th>0.15</th><th>0.20</th></tr></thead><tbody><tr><td>Fe250</td><td>217.5</td><td>217.5</td><td>217.5</td><td>217.5</td></tr><tr><td>Fe415</td><td>355</td><td>353</td><td>342</td><td>329</td></tr><tr><td>Fe500</td><td>424</td><td>412</td><td>395</td><td>370</td></tr></tbody></table>`],
["b",`pull of the bottom steel = 0.87 × 500 N/mm² × 1571 mm² = 683 400 N`],
["b",`push of the top steel = (419 − 11.25) N/mm² × 603 mm² = 245 900 N`],
["b",`the concrete pushes the rest: x_u = (683 400 N − 245 900 N)/(0.36 × 25 N/mm² × 350 mm) = 139 mm
limit: 0.456 × 560 mm = 255 mm, so the steel yields first`],
["b",`concrete part: 0.36 × 25 N/mm² × 350 mm × 139 mm × (560 mm − 58 mm) = 220 × 10⁶ N·mm
the push acts 0.42 × 139 mm = 58 mm below the top`],
["b",`top steel part: 245 900 N × (560 mm − 38 mm) = 128 × 10⁶ N·mm`],
["b",`M_u = 220 × 10⁶ N·mm + 128 × 10⁶ N·mm = 348 × 10⁶ N·mm = 348 kN·m`],
["h",`Does the slab help the beam?`],
["d",`The slab and the beam were poured together. When the beam bends, its top is compressed. Then the slab beside it must be compressed too.`],
["v",`Yes. The section then has the shape of a T. The slab is called the flange, and the part below it is the web. The wide flange gives much more concrete for the compression.`],
["d",`But the slab is 3.75 m wide from beam to beam. Does all of it help?`],
["v",`Not equally. The compression enters the slab from the web, through shear. Far from the web, less of it arrives. So the code replaces the real slab by a narrower one with the full stress everywhere. Its width is called the effective width b<sub>f</sub>. In [[flange82]] the curve shows the real compression, and the rectangle has the same total.`],
["g",FIG.flange82,`The real compression in the slab, and the effective width that carries the same total.`],
["v",`IS 456 cl. 23.1.2 gives:`],
["b",`beam with slab on both sides (T): bf = l0/6 + bw + 6 Df`],
["b",`beam at the edge (L): bf = l0/12 + bw + 3 Df`],
["v",`Here l<sub>0</sub> is the distance between the points of zero moment. For a beam on two supports, it's the whole span. For a continuous beam, take 0.7 of the span. b<sub>f</sub> may not be larger than the distance between the beams, because no part of the slab can work for two beams at once.`],
["b",`bf = l0/6 + bw + 6 Df
= (6000 mm)/6 + 300 mm + 6 × 120 mm = 2020 mm, less than the 3750 mm between the beams`],
["v",`If the T stands alone, without neighbours, its flange is narrower than you'd like. With b as the real width of the flange:`],
["b",`T alone: b_f = l₀/(l₀/b + 4) + b_w
L alone: b_f = 0.5 l₀/(l₀/b + 4) + b_w`],
["b",`T with b = 1000 mm, l₀ = 6000 mm, b_w = 300 mm: l₀/b = 6
b_f = (6000 mm)/(6 + 4) + 300 mm = 900 mm`],
["v",`The neutral axis can lie in three places, and each has its own formula. [[tcases]] shows them. So first find the axis with this width:`],
["b",`xu = 0.87 fy Ast/(0.36 fck bf)
= (0.87 × 500 N/mm² × 1344 mm²)/(0.36 × 25 N/mm² × 2020 mm) = 32 mm`],
["g",FIG.tcases,`Three possible positions of the neutral axis.`],
["d",`32 mm is less than the slab thickness of 120 mm. So this is case 1. The compressed part is a rectangle 2020 mm wide, and I can use the usual formula.`],
["b",`Mu = 0.87 fy Ast (d − 0.42 xu)
= 0.87 × 500 N/mm² × 1344 mm² × (500 mm − 0.42 × 32 mm) = 284 × 10⁶ N·mm = 284 kN·m`],
["d",`Without the slab it was 239 kN·m. Why is it more, if the steel is the same?`],
["v",`The force is the same, but the lever arm is longer. In the wide flange the compression needs only a small depth, so C lies closer to the top. The lever arm grows from 409 mm to 487 mm.`],
["h",`What if the neutral axis lies below the slab?`],
["v",`This happens when the slab is thin or narrow, and there's a lot of steel. Take a beam with b<sub>f</sub> = 800 mm, D<sub>f</sub> = 100 mm, b<sub>w</sub> = 300 mm and d = 550 mm. It has five bars of 25 mm in two rows, 2454 mm².`],
["b",`pull of the steel: T = 0.87 fy Ast = 0.87 × 500 N/mm² × 2454 mm² = 1 067 000 N`],
["b",`first assumption, xu inside the slab: xu = T/(0.36 fck bf)
= (1 067 000 N)/(0.36 × 25 N/mm² × 800 mm) = 148 mm`],
["d",`148 mm is more than 100 mm. So the assumption was wrong, and this value of x<sub>u</sub> is wrong too.`],
["v",`Right. The compressed area is now the web and the two sides of the slab. Calculate two forces. The web has the usual stress block. For the two sides, you have to look at the stress in the slab.`],
["v",`The upper 3/7 of x<sub>u</sub>, which is 0.43 x<sub>u</sub>, has the full stress. If the slab isn't thicker than this, the whole slab has the full stress. That's case 3. If the slab is thicker, its lowest part has less stress. That's case 2. Then the code uses a smaller thickness y<sub>f</sub> with the full stress:`],
["b",`yf = 0.15 xu + 0.65 Df, but not more than Df`],
["v",`Assume case 2, and write C = T with both compressive forces:`],
["b",`0.87 fy Ast = 0.36 fck bw xu + 0.446 fck (bf − bw) yf`],
["b",`web: 0.36 × 25 N/mm² × 300 mm = 2700 N for each mm of xu`],
["b",`slab: 0.446 × 25 N/mm² × (800 mm − 300 mm) = 5575 N for each mm of yf, and yf = 0.15 xu + 0.65 × 100 mm = 0.15 xu + 65 mm`],
["b",`in N and mm: 1 067 000 = 2700 xu + 5575 × (0.15 xu + 65)`],
["d",`The solution is x<sub>u</sub> = 199 mm. Then y<sub>f</sub> = 0.15 × 199 + 65 = 95 mm. Let me check the assumption: 0.43 × 199 mm is 86 mm, and the slab is 100 mm. So it really is case 2. And the limit is 0.456 × 550 mm = 251 mm, so the steel yields.`],
["v",`Each force has its own lever arm to the steel. The force of the web acts 0.42 x<sub>u</sub> below the top, and the force of the slab acts y<sub>f</sub>/2 below the top.`],
["b",`web: force = 2700 N/mm × 199.4 mm = 538 400 N, lever arm = 550 mm − 0.42 × 199.4 mm = 466 mm
moment = 538 400 N × 466 mm = 251 × 10⁶ N·mm`],
["b",`slab: force = 5575 N/mm × 94.9 mm = 529 100 N, lever arm = 550 mm − (94.9 mm)/2 = 503 mm
moment = 529 100 N × 503 mm = 266 × 10⁶ N·mm`],
["b",`Mu = 251 kN·m + 266 kN·m = 517 kN·m`],
["d",`A plain beam of 300 × 550 mm could resist at most 301 kN·m. So the slab matters a lot here.`],
["h",`What changes when the beam runs over a column?`],
["g",FIG.support82,`A beam over three supports. The side in tension changes from the bottom to the top.`],
["v",`Look at [[support82]]. Between the columns the beam bends downwards, and the bottom is in tension. Over a column it bends upwards, and the top is in tension. So the main bars must be at the top there.`],
["d",`The slab is at the top too. If the top is in tension, the slab is cracked and can't carry compression.`],
["v",`So over a column only the web is compressed, at the bottom. You calculate a rectangle with the width b<sub>w</sub>, although it's the same beam. The moment is often larger there than in the span, and the section is weaker. That's why the size of a continuous beam is usually decided at the support.`],
["v",`If the spans are nearly equal, Table 12 of IS 456 gives the moments directly. For example, the dead load causes wl²/12 near the middle of the end span and wl²/10 at the first inner support.`],
["h",`In which order do I design a beam?`],
["t",`<table><caption>The steps, and what to do if a check fails</caption><thead><tr><th>Step</th><th>Calculate</th><th>If the check fails</th></tr></thead><tbody><tr><td>1</td><td>Load per metre, times 1.5</td><td>–</td></tr><tr><td>2</td><td>Effective span and M<sub>u</sub></td><td>–</td></tr><tr><td>3</td><td>Trial size, d = span/12 to span/15</td><td>–</td></tr><tr><td>4</td><td>M<sub>u,lim</sub>, must be at least M<sub>u</sub></td><td>Deeper beam, or steel at the top</td></tr><tr><td>5</td><td>A<sub>st</sub>, between A<sub>st,min</sub> and A<sub>st,lim</sub></td><td>Change the size</td></tr><tr><td>6</td><td>Bars and the gaps between them</td><td>Two rows and a new d</td></tr><tr><td>7</td><td>Span/depth, for the sag</td><td>Deeper beam</td></tr><tr><td>8</td><td>Shear and anchorage (chapter 8.3)</td><td>More stirrups, longer bars</td></tr></tbody></table>`],
["d",`Now I can answer both questions. The drawing was correct. It gives 239 kN·m, and 236 kN·m are needed. The beam that was built has only 45 % of the steel, and half of the strength.`],
["v",`And the beam sagged because its steel had yielded. It was under-reinforced, and that's the reason why the people were warned in time.`]
]);
NAGAR.sheet(8,2,[[`Strength of a material`,`f_ck = mean − 1.65 σ`,`stresses in N/mm², lengths in mm, forces in N, moments in N·mm`],[`Design strengths`,`0.446 f_ck<br>0.87 f_y`,`f_ck and f_y in N/mm²`],[`Factored load`,`w_u = 1.5 × (dead load + imposed load)`],[`Effective span, cantilever`,`clear length + d/2`],[`Steel stress in daily use`,`fs = 0.58 fy × (steel needed)/(steel provided)`,`stresses in N/mm², lengths in mm, forces in N, moments in N·mm`],[`Neutral axis`,`x_u = 0.87 f_y A_st/(0.36 f_ck b)`,`stresses in N/mm², lengths in mm, forces in N, moments in N·mm`],[`Limit of the neutral axis`,`x_u,max/d = 0.53 (Fe250), 0.48 (Fe415), 0.46 (Fe500)<br>= 0.0035/(0.0035 + yield strain)<br>yield strain = 0.87 f_y/E_s + 0.002`,`f_y and E_s in N/mm²`],[`Moment`,`M_u = 0.87 f_y A_st(d − 0.42 x_u)`,`stresses in N/mm², lengths in mm, forces in N, moments in N·mm`],[`Moment without xu`,`Mu = 0.87 fy Ast d [1 − Ast fy/(fck b d)]`,`stresses in N/mm², lengths in mm, forces in N, moments in N·mm`],[`Push of the concrete`,`C = 0.36 f_ck b x_u, at 0.42 x_u below the top`,`stresses in N/mm², lengths in mm, forces in N, moments in N·mm`],[`Lever arm`,`z = d − 0.42 xu`],[`Largest moment`,`M_u,lim = 0.149 f_ck b d² (Fe250)<br>0.138 f_ck b d² (Fe415)<br>0.133 f_ck b d² (Fe500)`,`stresses in N/mm², lengths in mm, forces in N, moments in N·mm`],[`Steel at the limit`,`Ast,lim = 0.36 fck b xu,max/(0.87 fy)`,`stresses in N/mm², lengths in mm, forces in N, moments in N·mm`],[`Steel for a given moment`,`A_st = 0.5(f_ck/f_y)[1 − √(1 − 4.6 M_u/(f_ck b d²))]b d`,`stresses in N/mm², lengths in mm, forces in N, moments in N·mm`],[`Top steel`,`A_sc = (M_u − M_u,lim)/[(f_sc − 0.446 f_ck)(d − d′)]`,`stresses in N/mm², lengths in mm, forces in N, moments in N·mm`],[`Steel in all, with steel at the top`,`A_st = A_st,lim + A_sc (f_sc − 0.446 f_ck)/(0.87 f_y)`,`stresses in N/mm², lengths in mm, forces in N, moments in N·mm`],[`Balance with steel at the top`,`0.87 f_y A_st = 0.36 f_ck b x_u + A_sc (f_sc − 0.446 f_ck)`,`stresses in N/mm², lengths in mm, forces in N, moments in N·mm`],[`Flange width`,`b_f = l_0/6 + b_w + 6 D_f`],[`Edge beam (L)`,`bf = l0/12 + bw + 3 Df`],[`T-beam alone`,`b_f = l₀/(l₀/b + 4) + b_w`],[`L-beam alone`,`b_f = 0.5 l₀/(l₀/b + 4) + b_w`],[`T-beam, axis in the slab`,`x_u = 0.87 f_y A_st/(0.36 f_ck b_f)`,`stresses in N/mm², lengths in mm, forces in N, moments in N·mm`],[`Axis below the slab`,`y_f = 0.15 x_u + 0.65 D_f, at most D_f`],[`Balance below the slab`,`0.87 fy Ast = 0.36 fck bw xu + 0.446 fck (bf − bw) yf`,`stresses in N/mm², lengths in mm, forces in N, moments in N·mm`],[`T-beam, whole slab at 0.446 f_ck`,`C = 0.36 f_ck b_w x_u + 0.446 f_ck (b_f − b_w) D_f`,`stresses in N/mm², lengths in mm, forces in N, moments in N·mm`],[`Least steel`,`A_st = 0.85 b d/f_y`,`stresses in N/mm², lengths in mm, forces in N, moments in N·mm`],[`Most steel`,`A_st = 0.04 b D`],[`Moment at the first crack`,`M_cr = f_cr b D²/6`],[`Sag from the curvature`,`(5/48) l² × curvature`]],[`Materials and loads`,0,1,2,[0],[1],[`<table><caption>People and goods on floors (IS 875 Part 2, Table 1)</caption><thead><tr><th>Place</th><th>kN/m²</th></tr></thead><tbody><tr><td>Rooms and kitchen of a house, toilets</td><td>2.0</td></tr><tr><td>Corridors, stairs and balconies of a house</td><td>3.0</td></tr><tr><td>Office with separate store room</td><td>2.5</td></tr><tr><td>Office without store room</td><td>4.0</td></tr><tr><td>Classroom</td><td>3.0</td></tr><tr><td>Corridors and stairs of schools, hospitals, offices, shops</td><td>4.0</td></tr><tr><td>Shop</td><td>4.0</td></tr><tr><td>Hall with fixed seats</td><td>4.0</td></tr><tr><td>Hall without fixed seats</td><td>5.0</td></tr><tr><td>Reading room without separate store</td><td>4.0</td></tr><tr><td>Garage for cars up to 2.5 tonnes</td><td>2.5</td></tr><tr><td>Garage for vehicles up to 4 tonnes</td><td>5.0</td></tr><tr><td>Flat roof that people can go on</td><td>1.5</td></tr><tr><td>Flat roof, only for repairs</td><td>0.75</td></tr></tbody></table>`],`Span and depth`,3,[2],[5],4,`One layer of steel, in order`,5,6,7,8,9,10,11,12,13,[3],[6],`Steel in two layers`,14,15,16,[7],`T-beam and L-beam`,17,18,19,20,21,22,23,24,`Least and most steel`,25,26,[4],[`<table><caption>Largest clear gap between bars in a beam (IS 456, Table 15, no redistribution)</caption><thead><tr><th>Steel</th><th>Gap</th></tr></thead><tbody><tr><td>Fe250</td><td>300 mm</td></tr><tr><td>Fe415</td><td>180 mm</td></tr><tr><td>Fe500</td><td>150 mm</td></tr></tbody></table>`],`Crack and sag`,27,28,`Steps of a design`,[8]]);
NAGAR.scene(8,2,{
talk:[
["n",`The main beam of the market hall has sagged so much that you can see it from the door. There are wide cracks on its underside. The town's engineer has drilled into it and found three steel bars of 16 mm diameter.`],
["d",`Bhagavān, the drawing shows three bars of 20 mm and two of 16 mm. How much strength is missing? And was the drawing itself correct?`],
["v",`We'll answer both questions with numbers. First we'll design the beam from the beginning, as if it didn't exist yet. Then we'll calculate the strength of the beam that was built, and compare the two.`]
],
feeling:`<p>A reinforced concrete beam resists bending with two equal forces: compression in the concrete at the top and tension in the steel at the bottom. Their distance apart is the lever arm, and force times lever arm is the moment of resistance. The steel must yield before the concrete is crushed. This is true if the neutral axis isn't deeper than x<sub>u,max</sub>, which depends only on the grade of steel. If the moment is too large, make the beam deeper, use the slab as a flange, or add steel at the top.</p>`,
voice:{who:`The market beam speaks`,text:`<p>Five bars were drawn, and three were laid,<br>and thin ones, as you found today.<br>I bent, I opened up, I made<br>my trouble plain in every way.</p><p>I could have crushed and said no word,<br>but I was made to bend, not break.<br>So now that you have seen and heard,<br>put props below, for all their sake.</p>`}
});
NAGAR.lesson(8,3,[
["h",`Why is this failure worse than bending?`],
["v",`When a beam fails in bending, the steel stretches and you can see it. When it fails in shear, the slanted crack runs through in an instant. No sagging, no warning.`],
["d",`So the stirrups are there to turn a sudden failure into a slow one?`],
["v",`That's the best reason for them. They cross the crack and hold it together like stitches. Compare the two beams in [[stirrups]].`],
["g",FIG.stirrups,`Stirrups far apart and close together. A crack can slip between them if they're too far apart.`],
["v",`On the left the stirrups are 450 mm apart. The crack runs from the bottom to the top and meets none of them. On the right they're 300 mm apart, and at least one always stands in its way.`],
["h",`How much does the concrete take?`],
["v",`Take the market beam from [[8.2#How large is the bending moment?|chapter 8.2]]. It carries 52.5 kN on each metre over 6 m. That's the load with the factor 1.5. [[shear83]] shows one half of it.`],
["g",FIG.shear83,`Shear force of the market beam. The code takes the value at the distance d from the support, where the red line stands.`],
["v",`At the support the shear is half of the load. Going inward, it falls by 52.5 kN on each metre. At the distance d = 0.5 m that leaves:`],
["b",`shear at the support = (52.5 kN/m × 6 m)/2 = 157.5 kN`],
["b",`load on the first 0.5 m = 52.5 kN/m × 0.5 m = 26.25 kN`],
["b",`V_u = 157.5 kN − 26.25 kN = 131.25 kN`],
["v",`Spread this force over the section, 300 mm wide and 500 mm deep:`],
["b",`τv = Vu/(b d) = (131 250 N)/(300 mm × 500 mm) = 0.875 N/mm²`],
["d",`Why at a distance d, and not right at the support, where it's largest?`],
["v",`The crack starts at about that distance. The load that's nearer to the support goes straight down into it.`],
["v",`That's only true if the support pushes from below. If the beam hangs on another one, or if a heavy load stands within 2d of the support, take the shear right at the face.`],
["d",`And what in the concrete resists it, without stirrups?`],
["v",`Three things. The pressed part at the top, which isn't cracked. The stones along the crack, which hook into each other. And the long bars, which act like a dowel. Together they give τ_c.`],
["v",`How much the concrete can take depends on the steel at the bottom. The more there is, the tighter it holds the crack closed. Our beam has 1345 mm². Look up the table below for M25, between 0.75 and 1.00 %:`],
["b",`share of steel = 100 × (1345 mm²)/(300 mm × 500 mm) = 0.90 %`],
["v",`The table gives 0.57 N/mm² for 0.75 % and 0.64 N/mm² for 1.00 %. 0.90 % lies 0.15 of the 0.25 further, so take 0.6 of the difference:`],
["b",`τ_c = 0.57 N/mm² + 0.6 × (0.64 − 0.57) N/mm² = 0.61 N/mm²`],
["b",`left for the stirrups: V_us = (τ_v − τ_c) b d
= (0.875 − 0.611) N/mm² × 300 mm × 500 mm = 39 600 N = 39.6 kN`],
["t",`<table><caption>Shear strength τ_c of the concrete, N/mm² (from Table 19)</caption><thead><tr><th>Steel 100 A_st/(b d)</th><th>M20</th><th>M25</th><th>M30</th></tr></thead><tbody><tr><td>up to 0.15</td><td>0.28</td><td>0.29</td><td>0.29</td></tr><tr><td>0.25</td><td>0.36</td><td>0.36</td><td>0.37</td></tr><tr><td>0.50</td><td>0.48</td><td>0.49</td><td>0.50</td></tr><tr><td>0.75</td><td>0.56</td><td>0.57</td><td>0.59</td></tr><tr><td>1.00</td><td>0.62</td><td>0.64</td><td>0.66</td></tr><tr><td>1.25</td><td>0.67</td><td>0.70</td><td>0.71</td></tr><tr><td>1.50</td><td>0.72</td><td>0.74</td><td>0.76</td></tr></tbody></table>`],
["t",`<table><caption>What to do</caption><thead><tr><th>Shear stress</th><th>Stirrups</th></tr></thead><tbody><tr><td>below 0.5 τ_c</td><td>none needed in unimportant parts, slabs, footings</td></tr><tr><td>0.5 τ_c to τ_c</td><td>the least amount</td></tr><tr><td>τ_c to τ_c,max</td><td>calculate them</td></tr><tr><td>above τ_c,max</td><td>none can help, make the beam bigger</td></tr></tbody></table>`],
["b",`least amount that the code asks for: A_sv/(b s_v) = 0.4/(0.87 f_y), the 0.4 is in N/mm²`],
["h",`How far apart should the stirrups be?`],
["v",`Each crack is crossed by several stirrups. If they're closer, more of them help. Take 8 mm bars. A stirrup has two legs, and each leg has 50.3 mm², so A_sv = 100.5 mm²:`],
["b",`sv = 0.87 fy Asv d/Vus
= (0.87 × 415 N/mm² × 100.5 mm² × 500 mm)/(39 600 N) = 459 mm`],
["d",`459 mm? That's nearly what the cinema has! Was that right, then?`],
["v",`Wait. If the stirrups are more than 0.75d apart, a crack can pass between two of them without touching either. So the code sets limits: no more than 0.75d, and never more than 300 mm. And there's a least amount of steel.`],
["b",`0.75 d = 0.75 × 500 mm = 375 mm at most
least steel: s_v = 0.87 f_y A_sv/(0.4 b) = (0.87 × 415 N/mm² × 100.5 mm²)/(0.4 N/mm² × 300 mm) = 302 mm at most
the code: 300 mm at most
take the smallest: 300 mm`],
["d",`So the calculation gave 459 mm, but the limits say 300 mm. If someone stops after the calculation, they get a cinema.`],
["v",`Do a whole one, from class: 300 × 650 mm, d = 600 mm, a span of 6.5 m, 35 kN/m of imposed load, four bars of 25 mm, M20. Stirrups of 8 mm, Fe415.`],
["b",`own weight = 0.3 m × 0.65 m × 25 kN/m³ = 4.9 kN/m`],
["b",`V_u = 1.5 × (load + own weight) × span/2
= 1.5 × (35 kN/m + 4.9 kN/m) × (6.5 m)/2 = 194.4 kN`],
["b",`τ_v = V_u/(b d) = (194 400 N)/(300 mm × 600 mm) = 1.08 N/mm²`],
["b",`share of steel = 100 × (1963 mm²)/(300 mm × 600 mm) = 1.09 %, and the table for M20 gives τ_c = 0.638 N/mm²
the largest allowed τ_v is 2.8 N/mm², so 1.08 N/mm² is fine`],
["b",`the concrete carries τ_c b d = 0.638 N/mm² × 300 mm × 600 mm = 114 900 N = 114.9 kN`],
["b",`V_us = V_u − τ_c b d = 194.4 kN − 114.9 kN = 79.5 kN`],
["b",`s_v = 0.87 f_y A_sv d/V_us = (0.87 × 415 N/mm² × 100.5 mm² × 600 mm)/(79 500 N) = 274 mm
least steel: 302 mm at most
0.75 d = 0.75 × 600 mm = 450 mm at most
the code: 300 mm at most
take the smallest: 274 mm`],
["v",`So 270 mm near the supports. From about 1.3 m inward the concrete could carry it alone, and there you go to 300.`],
["d",`Must stirrups stand upright?`],
["v",`They can also lean, and long bars can be bent up near the support, where they aren't needed at the bottom:`],
["b",`leaning, one every s_v: V_us = 0.87 f_y A_sv d (sin α + cos α)/s_v
one group of bent bars: V_us = 0.87 f_y A_sv sin α`],
["v",`At 45° that's 1.41 times as much. But bent-up bars may carry only half of V_us. And in an earthquake the shear changes its direction, so upright stirrups are safer.`],
["v",`If the depth of the beam changes along its length, as in [[taper83]], the slanted pressure helps or hurts. β is the angle between the upper and the lower edge:`],
["g",FIG.taper83,`A cantilever whose depth changes. β is the angle at which its lower edge rises.`],
["b",`τ_v = (V_u ± M_u tan β/d)/(b d)`],
["v",`Take minus if the depth grows in the same direction as the moment, as in most cantilevers, and plus if it shrinks.`],
["v",`Now try it in [[stitches]], in the first part. Start with 450 mm and make the distance smaller, until the crack can't slip through any more. How that looks with a real beam, you see in [[GHMCG4fUUpM]].`],
["s",`stitches`,`Stitches and grip. First part: change the distance of the stirrups. Second part: a bar is pulled out of the concrete.`],
["y",`GHMCG4fUUpM`,`A beam without stirrups breaks in shear (2 minutes).`],
["h",`What if the shear is very high?`],
["d",`Can I just put in more and more stirrups?`],
["v",`Only up to a point. Between the cracks, the concrete is pressed like a row of slanting columns. If the shear is too high, these are crushed, and no stirrup can help. For M25 the limit is 3.1 N/mm². Above that, make the beam bigger.`],
["t",`<table><caption>Largest shear stress τ_c,max</caption><thead><tr><th>Grade</th><th>M15</th><th>M20</th><th>M25</th><th>M30</th><th>M35</th><th>M40 and above</th></tr></thead><tbody><tr><td>N/mm²</td><td>2.5</td><td>2.8</td><td>3.1</td><td>3.5</td><td>3.7</td><td>4.0</td></tr></tbody></table>`],
["h",`How long does a bar have to be?`],
["d",`At the support the bars of the cinema just end. How does a bar hold on to the concrete at all?`],
["v",`By its ribs. Each millimetre of its surface can pass on a certain force. If the bar is too short, it's pulled out like a nail. Open the second part of [[stitches]] and make the bar shorter and shorter, until it slips.`],
["v",`The length it needs is called the development length. The force in the bar is its area times the stress. The grip is its surface times the bond stress τ_bd. Set both equal, and the length follows:`],
["b",`(π φ²/4) × 0.87 f_y = π φ L_d × τ_bd
L_d = φ × 0.87 f_y/(4 τ_bd)`],
["b",`a bar of 20 mm, Fe500, in M25: L_d = (20 mm × 435 N/mm²)/(4 × 2.24 N/mm²) = 971 mm`],
["d",`Almost a metre, for one bar of 20 mm! So where two bars overlap, they have to lie side by side for a metre?`],
["v",`Yes, at least. And don't put all the overlaps in one place, and not where the moment is largest. In a short support, bend the bar up or make a hook.`],
["v",`Three things hold a bar: the cement sticks to it, its rough skin rubs, and its ribs hook into the concrete. The last one is the strongest.`],
["t",`<table><caption>Bond stress τ_bd for smooth bars in tension</caption><thead><tr><th>Grade</th><th>M20</th><th>M25</th><th>M30</th><th>M35</th><th>M40 and above</th></tr></thead><tbody><tr><td>N/mm²</td><td>1.2</td><td>1.4</td><td>1.5</td><td>1.7</td><td>1.9</td></tr></tbody></table>`],
["v",`For ribbed bars take 1.6 times as much, and for pressed bars another 1.25 times. So a pressed, ribbed bar has just twice the value. That's where the 2.24 N/mm² came from: 1.4 N/mm² × 1.6.`],
["t",`<table><caption>Development length</caption><thead><tr><th>Bar</th><th>L_d</th></tr></thead><tbody><tr><td>Smooth, pulled</td><td>φ σ_s/(4 τ_bd)</td></tr><tr><td>Smooth, pressed</td><td>φ σ_s/(5 τ_bd)</td></tr><tr><td>Ribbed, pulled</td><td>φ σ_s/(6.4 τ_bd)</td></tr><tr><td>Ribbed, pressed</td><td>φ σ_s/(8 τ_bd)</td></tr></tbody></table>`],
["d",`If there's no room for so much length, what else can I do?`],
["v",`Use more thin bars in place of a few thick ones. For the same area, thin bars have more surface. A stronger concrete helps too. And a bend of 90° counts for 8 φ, a U-hook for 16 φ.`],
["v",`Where bars overlap, use the full L_d, at least 30 φ if they're pulled and 24 φ if they're pressed. Don't overlap more than half of them in one place. Bars thicker than 36 mm are welded or joined with a sleeve. If bars lie in a bundle, L_d grows by 10 % for two, 20 % for three and 33 % for four.`],
["h",`Is the bar held at the end of the beam?`],
["v",`At the support the moment is zero, but the shear is large. So the force in the bar changes quickly there. The code asks:`],
["b",`L_d ≤ 1.3 M₁/V + L₀`],
["v",`M₁ is the moment that the bars at the support can take, and L₀ the length beyond the middle of the support. The 1.3 is allowed because the support presses the bar. Without this pressure it's 1.`],
["v",`From class: 300 mm wide, d = 500 mm, three bars of 12 mm, V = 120 kN. They can take M₁ = 58.3 kN·m. The class checked it with L_d for 20 mm bars, 940 mm.`],
["b",`1.3 M₁/V = (1.3 × 58.3 × 10⁶ N·mm)/(120 000 N) = 632 mm`],
["b",`L₀ must be at least 940 mm − 632 mm = 308 mm`],
["v",`But the bars at the support are only 12 mm thick. With the 47 φ that belong to M20 and Fe415, they need less:`],
["b",`L_d = 47 × 12 mm = 564 mm, less than 632 mm, so they're held without any extra length`],
["h",`And if a beam is twisted?`],
["d",`The cinema has a canopy that hangs only on one side of a beam. It must be twisting it.`],
["v",`It is. The code makes it simple for you. Turn the twist into some extra shear and some extra moment, and design for those. The numbers 1.6 and 1.7 in the next two formulas aren't derived. They were chosen so that the result fits tests of twisted beams.`],
["b",`V_e = V_u + 1.6 T_u/b (IS 456, cl. 41.3.1), here V_u = 60 kN, T_u = 15 kN·m, b = 0.25 m
V_e = 60 kN + 1.6 × (15 kN·m)/(0.25 m) = 156 kN`],
["v",`And the stirrups must be closed all around, because twisting makes cracks on all four sides, as in [[twist83]]. An open stirrup is useless there.`],
["g",FIG.twist83,`A twisted beam. Left its closed stirrup with the distances b₁ and d₁, right the cracks that wind around it.`],
["v",`The extra moment is this, and you add it to M_u:`],
["b",`M_t = T_u (1 + D/b)/1.7, with D = 0.5 m and D/b = 2
= (15 kN·m × (1 + 2))/1.7 = 26.5 kN·m`],
["b",`M_e = M_u + M_t
if M_t is larger than M_u, put steel for M_t − M_u on the other side as well`],
["v",`And the closed stirrups. b₁ and d₁ are the distances between the corner bars, as on the left of [[twist83]]:`],
["b",`A_sv = T_u s_v/(b₁ d₁ 0.87 f_y) + V_u s_v/(2.5 d₁ 0.87 f_y)`],
["v",`Put thin bars along the sides too, if a twisted beam is deeper than 450 mm, or any beam deeper than 750 mm. Together 0.1 % of the web, half on each side, no more than 300 mm apart.`]
]);
NAGAR.sheet(8,3,[[`Nominal shear`,`τ_v = V_u/(b d)`],[`Beam whose depth changes`,`τ_v = (V_u ± M_u tan β/d)/(b d)`],[`Left for the stirrups`,`V_us = (τ_v − τ_c) b d`],[`Stirrups`,`V_us = 0.87 f_y A_sv d/s_v`,`f_y in N/mm², lengths in mm, forces in N`],[`Distance of stirrups`,`s_v = 0.87 f_y A_sv d/V_us`,`f_y in N/mm², lengths in mm, forces in N`],[`Minimum stirrups`,`A_sv/(b s_v) ≥ 0.4/(0.87 f_y)`,`f_y in N/mm², lengths in mm, forces in N`],[`Leaning stirrups`,`V_us = 0.87 f_y A_sv d (sin α + cos α)/s_v`,`f_y in N/mm², lengths in mm, forces in N`],[`Bent-up bars`,`V_us = 0.87 f_y A_sv sin α`,`f_y in N/mm², lengths in mm, forces in N`],[`Torsion`,`V_e = V_u + 1.6 T_u/b<br>M_t = T_u (1 + D/b)/1.7`,`b and D in m: V in kN and T in kN·m`],[`Torsion, long bars`,`M_e = M_u + M_t`,`b and D in m: V in kN and T in kN·m`],[`Torsion, stirrups`,`A_sv = T_u s_v/(b₁ d₁ 0.87 f_y) + V_u s_v/(2.5 d₁ 0.87 f_y)`,`T_u in N·mm, V_u in N, f_y in N/mm², lengths in mm`],[`Development length`,`smooth, pulled: L_d = φ σ_s/(4 τ_bd)<br>smooth, pressed: φ σ_s/(5 τ_bd)<br>ribbed, pulled: φ σ_s/(6.4 τ_bd)<br>ribbed, pressed: φ σ_s/(8 τ_bd)`,`stresses in N/mm², L_d in the unit of φ`],[`Bars at a support`,`L_d ≤ 1.3 M₁/V + L₀`]],[`Shear`,0,1,[0],[2],[1],`Stirrups`,2,3,4,5,6,7,`Torsion`,8,9,10,`Bond and length of the bars`,11,12,[3],[4]]);
NAGAR.scene(8,3,{
talk:[
["n",`In the cinema, a crack runs up from each end of the long balcony beam, leaning towards the middle. Where the plaster is gone, thin stirrups can be seen, almost half a metre apart.`],
["d",`Bhagavān, I know why it leans. The pull near a support is at 45°. But I'd like to know how much the concrete can take by itself. If it could take all of it, we wouldn't need stirrups at all.`],
["v",`It can take a part, and the code tells you how much. But you always need some stirrups, even when the sum says zero.`],
["d",`Even then? That sounds like a waste.`],
["v",`You'll see why when you know how such a beam fails.`]
],
feeling:`<p>Near the supports, concrete cracks at a slant, and this failure comes without warning. Stirrups hold the crack together. The concrete takes a part of the shear, and the stirrups take the rest. They may never be further apart than 0.75d or 300 mm. A bar must be long enough to hold on to the concrete, about 48 times its diameter for Fe500 in M25.</p>`,
voice:{who:`A cinema stirrup speaks`,text:`<p>We were to stand a hand apart,<br>they set us half a metre wide.<br>The crack came running for the heart<br>and slipped between us, side by side.</p><p>I never got to hold it shut,<br>it went where none of us was near.<br>So count your stitches when you cut<br>the cost, for they are very dear.</p>`},
mistakes:[`People take the steel in the middle of the beam for τ<sub>c</sub>. If some bars end before the support, less steel holds the crack closed, and the concrete takes less. Count only the bars that really reach the support.`,`People forget the 60 % for the ribs. Then the length comes out 1.6 times too long. That's safe, but the bar often doesn't fit any more.`,`People use U-shaped stirrups that are open at the top. The cracks of a twisted beam wind around all four sides ([[twist83]]), and at the top nothing would cross them. The stirrups must be closed.`],
why:[`Table 20 of IS 456 gives 3.1 N/mm² for M25.`,`If the stirrups are further apart than this, a crack can pass between them.`,`1.2 for M20, times 1.6 for ribs, times 1.25 for compression: 2.4 N/mm².`,`60 + 1.6 × 15/0.25 = 156 kN.`,`At least half must be taken by stirrups, because bent bars cross only a few cracks.`,`Without stirrups, a beam can break in shear suddenly. The least amount makes sure there's a warning.`]
});
NAGAR.lesson(8,4,[
["h",`How do I know where the steel goes?`],
["d",`Is there a rule that even a tired mason can remember?`],
["v",`Ask where it would crack. Bend a piece of rubber the way the slab bends. The steel goes on the side that gets longer. Compare the two balconies in [[balcony]].`],
["g",FIG.balcony,`The same steel at the bottom and at the top of a balcony.`],
["v",`Both have the same steel. On the left it lies at the bottom, the top opens at the wall, and nothing crosses the crack. On the right it lies at the top and holds the crack closed. In the first part of [[slabways]], further down, you can watch both of them being loaded.`],
["v",`In a balcony, put it at the top, and run it back into the room at least as far as the balcony sticks out. And put it on proper supports, so that nobody treads it down while pouring. Many balconies had the right steel until someone stepped on it.`],
["h",`How do I design a simple slab?`],
["d",`A slab is wide and has no clear width. What do I put in for b?`],
["v",`Cut out a strip 1 m wide and treat it as a beam. Here is a verandah of 3.6 m with a slab of 160 mm.`],
["b",`own weight: 0.16 m × 25 kN/m³ = 4 kN/m²
floor finish: 1 kN/m²
people: 3 kN/m²
together: 4 + 1 + 3 = 8 kN/m²
with the factor 1.5: w_u = 1.5 × 8 kN/m² = 12 kN/m²`],
["v",`The strip is 1 m wide, so each metre of its length carries 12 kN.`],
["b",`M_u = w_u l²/8 = (12 kN/m × (3.6 m)²)/8 = 19.4 kN·m for each metre of width`],
["v",`Put this into the formula for the steel from [[8.2#How much steel does it need?|chapter 8.2]], with M20 concrete, Fe415 steel, b = 1000 mm and d = 135 mm.`],
["b",`4.6 M_u/(f_ck b d²) = (4.6 × 19.4 × 10⁶ N·mm)/(20 N/mm² × 1000 mm × (135 mm)²) = 0.245`],
["b",`A_st = 0.5 (f_ck/f_y) [1 − √(1 − 4.6 M_u/(f_ck b d²))] b d
= 0.5 × (20/415) × [1 − √(1 − 0.245)] × 1000 mm × 135 mm = 427 mm² for each metre`],
["v",`A 10 mm bar has 78.5 mm². If one lies every 170 mm, 1000/170 = 5.9 bars lie in each metre. Together they have 5.9 × 78.5 = 462 mm². [[slab84]] shows how the bars lie.`],
["g",FIG.slab84,`The verandah slab cut through. The main bars run along the span at the bottom, the thinner ones lie across them.`],
["d",`And across them there are thinner bars. What are those for, if the slab only spans one way?`],
["v",`They spread a load that stands on one spot. And they hold the concrete together when it shrinks or gets hot. At least 0.12 % of the section. Here 8 mm bars every 250 mm.`],
["h",`How thick should a slab be?`],
["d",`The steel came out quite small. Could I make the slab thinner?`],
["v",`Then it would sag. For slabs, the sag decides, nearly always. The span is 3600 mm and the depth 135 mm, so the span is 26.7 times the depth. The code allows 20, times a factor. It's large if the slab has little steel and if the stress in the steel is low, because then it cracks less. First the stress in the steel under the everyday load:`],
["b",`f_s = 0.58 f_y × (steel needed/steel provided)
= 0.58 × 415 N/mm² × (427 mm²)/(462 mm²) = 222 N/mm²`],
["b",`share of steel = 100 × (462 mm²)/(1000 mm × 135 mm) = 0.34 %`],
["v",`With these two numbers you go into [[mf84]]. Go up from 0.34 to the red curve and then to the left. There you read about 1.5.`],
["g",FIG.mf84,`Graph of the factor for the span/depth ratio. It depends on the share of steel and on the stress in it. The curves follow the formula of SP 24 for Fig. 4 of IS 456.`],
["b",`allowed l/d = 20 × factor for the steel stress (IS 456, cl. 23.2.1) = 20 × 1.5 = 30, more than 26.7, so the slab is thick enough`],
["v",`As a first guess, take the span divided by 25 to 30.`],
["t",`<table><caption>Rules for bars in a slab</caption><thead><tr><th>Rule</th><th>Main bars</th><th>Bars across</th></tr></thead><tbody><tr><td>Thickest bar</td><td>slab thickness/8</td><td>the same</td></tr><tr><td>Largest distance</td><td>3 d or 300 mm</td><td>5 d or 450 mm</td></tr><tr><td>Least steel, Fe415 and Fe500</td><td>0.12 % of b D</td><td>0.12 % of b D</td></tr><tr><td>Least steel, Fe250</td><td>0.15 %</td><td>0.15 %</td></tr></tbody></table>`],
["v",`Shear is rarely a problem in a slab, and there are no stirrups. A thin slab is even a bit better than a beam. Multiply τ_c by 1.3 if it's 150 mm or thinner, falling to 1.0 at 300 mm.`],
["d",`Let me check it for our verandah, as I did for the market beam.`],
["b",`V_u at d from the wall = w_u (l/2 − d)
= 12 kN/m × (1.8 m − 0.135 m) = 20 kN`],
["b",`τ_v = V_u/(b d) = (20 000 N)/(1000 mm × 135 mm) = 0.15 N/mm²`],
["b",`for 0.34 % of steel the table in 8.3 gives τ_c = 0.40 N/mm²
the slab is 160 mm thick, so times 1.28: 1.28 × 0.40 N/mm² = 0.51 N/mm², far more than 0.15 N/mm²`],
["v",`So no stirrups. That's how it nearly always ends in a slab.`],
["v",`If the slab runs over several beams, use the ready moments of Table 12:`],
["t",`<table><caption>Moments of a continuous slab or beam, as a share of w l²</caption><thead><tr><th>Load</th><th>Middle of the end span</th><th>Middle of an inner span</th><th>Over the first inner support</th><th>Over the others</th></tr></thead><tbody><tr><td>Dead</td><td>+1/12</td><td>+1/16</td><td>−1/10</td><td>−1/12</td></tr><tr><td>Imposed</td><td>+1/10</td><td>+1/12</td><td>−1/9</td><td>−1/9</td></tr></tbody></table>`],
["h",`What if it rests on all four sides?`],
["d",`A room of 4 m by 5 m has walls on all sides. Which way does the load go?`],
["v",`Both ways. Think of two strips that cross in the middle, as in [[twoway]]. Both sag by the same amount there, because they're one slab. The short strip is stiffer, so it takes more.`],
["g",FIG.twoway,`Two strips crossing in a room of 4 m by 5 m. The short one carries more of the load.`],
["v",`The short strip is 4 m long, the long one 5 m. For an even load w on a strip, the sag is 5 w l⁴/(384 E I). Set the two sags equal, and the loads must share like the fourth powers of the lengths:`],
["b",`share of the short way = ly⁴/(lx⁴ + ly⁴)
= (5 m)⁴/((4 m)⁴ + (5 m)⁴) = 625/(256 + 625) = 0.71, so 71 %`],
["d",`And if the room is 4 m by 10 m?`],
["b",`l_y⁴/(l_x⁴ + l_y⁴) = (10 m)⁴/((4 m)⁴ + (10 m)⁴) = 0.975, so 97.5 %`],
["d",`Then nearly everything goes the short way. So that's why a slab counts as one-way when it's more than twice as long as it's wide!`],
["v",`Open the second part of [[slabways]] and make the room longer. Watch the share of the short way grow.`],
["s",`slabways`,`Two balconies, and a slab on four walls. First part: the balconies with the steel at the bottom and at the top. Second part: a room of any length.`],
["v",`So yes, from 2 on we call it a one-way slab. For rooms that are less long, the code has a table with ready coefficients.`],
["v",`If the corners can lift, you can calculate them yourself. With r = l_y/l_x:`],
["b",`α_x = r⁴/[8 (1 + r⁴)]
α_y = r²/[8 (1 + r⁴)]
M = α w l_x²`],
["v",`From class: 4.73 m × 7.73 m, w = 17.8 kN/m² with the factor 1.5. r is 7.73/4.73 = 1.634.`],
["b",`r² = 2.67 and r⁴ = 7.13
α_x = 7.13/[8 × (1 + 7.13)] = 0.110
α_y = 2.67/[8 × (1 + 7.13)] = 0.041`],
["b",`w l_x² = 17.8 kN/m² × (4.73 m)² = 398 kN
M_x = 0.110 × 398 kN = 43.7 kN·m on each metre
M_y = 0.041 × 398 kN = 16.4 kN·m on each metre`],
["d",`So the short way gets the stronger steel. And which bars lie lower?`],
["v",`The short ones, because they need the larger depth. The others lie on top of them, so their d is one bar smaller.`],
["h",`How does a slab really break?`],
["d",`My class had a method with cracks as lines. What are yield lines?`],
["v",`Load a slab until all the steel along some lines has yielded. Along these lines it folds, like stiff cardboard. The parts between stay flat and turn about their supports. [[yield84]] shows three such patterns. K. W. Johansen worked this out, and A. Ingerslev before him.`],
["g",FIG.yield84,`Yield line patterns. Yield lines for slabs that rest on all sides, on three sides, and on two.`],
["v",`On the left, the slab rests on all four sides and folds into four parts. In the middle, one side is free, and the lines run to it. On the right it rests on two sides only and folds along one line, like a beam that breaks in the middle.`],
["v",`Take a square of side L, resting on four sides. It breaks into four triangles. Each carries a quarter of the load, wL²/4, with its centre L/6 from the wall. The steel along the slanted lines gives a moment m on each metre, and it acts on the full length L:`],
["b",`m L = (w L²/4) × (L/6), so m = w L²/24`],
["b",`4 m × 4 m with w = 1.5 × 12 kN/m² = 18 kN/m²
m = (18 kN/m² × (4 m)²)/24 = 12 kN·m on each metre`],
["b",`each wall carries a quarter of the load: (18 kN/m² × 4 m × 4 m)/4 = 72 kN, and on each metre of wall (72 kN)/(4 m) = 18 kN`],
["d",`A strip that spans only one way would need wL²/8. That's three times as much!`],
["v",`Yes, that's what four walls are worth. If the edges are also held and have the same steel at the top, it's wL²/48. For a round slab of radius R it's wR²/6.`],
["t",`<table><caption>How to draw yield lines</caption><thead><tr><th>Rule</th></tr></thead><tbody><tr><td>They're straight and end at an edge or at another line</td></tr><tr><td>They pass through the point where the axes of the two neighbouring parts meet; a supported edge is such an axis</td></tr><tr><td>A single heavy load draws lines out from itself</td></tr><tr><td>The slab must have so little steel that it yields and doesn't crush</td></tr></tbody></table>`],
["v",`And one warning. If you choose the wrong pattern, your result is on the unsafe side. So try several and take the one that needs the largest m.`],
["h",`Why is there extra steel in the corners?`],
["v",`Press on the middle of a square sheet of cardboard that lies on a frame. The corners lift up. In a building the wall on top holds them down, so they're twisted. They'd crack at a slant. So you put a small mesh there, top and bottom.`],
["h",`Can a slab stand without beams?`],
["d",`In the new hospital they want a flat ceiling, so that the pipes can run freely. Only columns and a slab.`],
["v",`That's a flat slab. It carries in strips, as you see in [[flat84]]. The strips over the columns do most of the work.`],
["g",FIG.flat84,`One panel of a flat slab from above. The yellow strips run over the columns.`],
["v",`Take a panel of 6 m × 6 m between columns 0.5 m wide, with 15 kN/m² including the factor 1.5. One direction must carry the whole load, as if the panel were a wide beam. The clear span is l_n = 6 − 0.5 = 5.5 m:`],
["b",`W = w_u × width × l_n = 15 kN/m² × 6 m × 5.5 m = 495 kN
M₀ = W l_n/8 = (495 kN × 5.5 m)/8 = 340 kN·m`],
["v",`That's w l²/8 again, only written with the whole load W. The code shares it out: 65 % over the columns, where the top is pulled, and 35 % in the middle. Of these, the column strips get 75 % and 60 %.`],
["b",`over the columns: 0.65 × 340 kN·m = 221 kN·m
of that to the column strip: 0.75 × 221 kN·m = 166 kN·m`],
["b",`in the middle: 0.35 × 340 kN·m = 119 kN·m
of that to the column strip: 0.60 × 119 kN·m = 71 kN·m`],
["d",`And the same again in the other direction?`],
["v",`Yes, with the full load again. Without beams, each direction must bring everything to the columns. It works, but the columns want to punch through it, like a pencil through paper. So you make it thicker around the columns or put in special steel. And in an earthquake such a building is soft. It needs walls to help it.`],
["v",`Such a slab is at least 125 mm thick. The thicker part around the column is called a drop, and the wide top of the column a capital. Check the punching at d/2 around the column, as in [[footpunch]] in chapter 8.6.`],
["d",`Is a staircase also a slab?`],
["v",`A slanted one. Calculate it with its length on the plan and its weight on the slope. At the corner where it meets the landing, be careful. If you bend the bottom bars round the inner corner, they want to straighten and break out the concrete. Cross them.`],
["h",`How do I design a staircase?`],
["v",`First the names. You find them in [[stair84]].`],
["g",FIG.stair84,`The parts of a stair.`],
["v",`Then the steps. They must fit a person's stride, so the usual rules are:`],
["b",`tread + 2 × riser = about 600 mm
houses: riser 150 to 180 mm, tread 250 to 300 mm
public buildings: riser 120 to 150 mm, tread 300 mm`],
["v",`Make it 1 m wide in a house and 2 m in a public building, with 3 to 12 steps in one flight. My class wrote tread + 2 × riser = 500 mm, but 300 + 2 × 150 is already 600 mm, and most books say 550 to 700 mm.`],
["t",`<table><caption>Words for stairs</caption><thead><tr><th>Word</th><th>Meaning</th></tr></thead><tbody><tr><td>Flight</td><td>steps between two landings, without a break</td></tr><tr><td>Landing</td><td>flat place to rest and turn</td></tr><tr><td>Going</td><td>length of the flight on the plan</td></tr><tr><td>Nosing</td><td>edge of a step that sticks out</td></tr><tr><td>Soffit</td><td>underside</td></tr><tr><td>Waist slab</td><td>the slanted slab below the steps</td></tr><tr><td>Stringer</td><td>slanted beam that carries the steps</td></tr><tr><td>Baluster, newel</td><td>posts of the handrail, the one at its end</td></tr><tr><td>Headroom</td><td>free height above the steps, at least 2.1 m</td></tr></tbody></table>`],
["t",`<table><caption>Shapes</caption><thead><tr><th>Stair</th><th>Where</th></tr></thead><tbody><tr><td>Straight</td><td>little width, enough length</td></tr><tr><td>Quarter turn</td><td>at a corner</td></tr><tr><td>Dog-legged</td><td>two flights side by side, houses</td></tr><tr><td>Open well</td><td>the same with a gap, public buildings and lifts</td></tr><tr><td>Bifurcated</td><td>one wide flight that splits in two, halls and footbridges</td></tr><tr><td>Spiral</td><td>around a post, emergency and factories</td></tr><tr><td>Helical</td><td>curved without a post, for its looks</td></tr></tbody></table>`],
["v",`The slab can span two ways. Across, from wall to wall or out of one wall: then every step is a little beam. Or along the flight: then it's a one-way slab. If the landings span across, count only half of each landing, but no more than 1 m.`],
["v",`From class: steps of 300 and 150 mm, waist 150 mm, going 1.25 m, landings of 0.5 and 0.4 m, 3 kN/m² of people, 0.5 kN/m² of finish. Half of each landing counts to the span. Then add up what lies on one step, 0.3 m long and 1 m wide:`],
["b",`span = 1.25 m + (0.5 m)/2 + (0.4 m)/2 = 1.70 m`],
["b",`slanted length under one step = √((0.3 m)² + (0.15 m)²) = 0.335 m
waist: 25 kN/m³ × 0.15 m × 0.335 m × 1 m = 1.26 kN`],
["b",`the step itself is a triangle: 22 kN/m³ × ½ × 0.15 m × 0.3 m × 1 m = 0.50 kN`],
["b",`finish: 0.5 kN/m² × 0.3 m × 1 m = 0.15 kN
people: 3 kN/m² × 0.3 m × 1 m = 0.90 kN`],
["b",`together: 1.26 + 0.50 + 0.15 + 0.90 = 2.81 kN on 0.3 m of the plan`],
["b",`w_u = 1.5 × (2.81 kN)/(0.3 m) = 14 kN on each metre
M_u = (14 kN/m × (1.70 m)²)/8 = 5.06 kN·m`],
["v",`With M20, Fe415 and d = 125 mm:`],
["b",`4.6 M_u/(f_ck b d²) = (4.6 × 5.06 × 10⁶ N·mm)/(20 N/mm² × 1000 mm × (125 mm)²) = 0.0745`],
["b",`A_st = 0.5 × (20/415) × [1 − √(1 − 0.0745)] × 1000 mm × 125 mm = 114 mm²`],
["b",`least steel: 0.12 % of the section = 0.0012 × 1000 mm × 150 mm = 180 mm²`],
["v",`So the least steel decides. So 10 mm bars every 300 mm. Where people crowd, count 5 kN/m².`]
]);
NAGAR.sheet(8,4,[[`One-way slab`,`M_u = w_u l²/8`],[`Shear of a slab, at d from the wall`,`V_u = w_u (l/2 − d)`],[`Steel for a given moment`,`A_st = 0.5 (f_ck/f_y)[1 − √(1 − 4.6 M_u/(f_ck b d²))] b d`,`stresses in N/mm², lengths in mm, moments in N·mm`],[`Least steel, ribbed bars`,`0.0012 b D`],[`Allowed span/depth`,`20 × (factor for the steel stress)<br>f_s = 0.58 f_y × (steel needed)/(steel provided)`,`stresses in N/mm², lengths in mm, moments in N·mm`],[`Strip load share`,`w_x/w = l_y⁴/(l_x⁴ + l_y⁴)`],[`Two-way slab, corners free`,`α_x = r⁴/[8 (1 + r⁴)]<br>α_y = r²/[8 (1 + r⁴)]<br>r = l_y/l_x`],[`Two-way moment`,`M_x = α_x w l_x²<br>M_y = α_y w l_x²`],[`Square slab at collapse`,`m = w L²/24`],[`Flat slab static moment`,`M_0 = W l_n/8`],[`Punching (flat slab)`,`k_s × 0.25 √f_ck<br>k_s = 0.5 + β_c, at most 1`,`f_ck in N/mm²`]],[`One-way slab`,0,1,2,3,4,[1],`Two-way slab`,5,6,7,8,[2],`Flat slab`,9,10,`Rules for the bars`,[0],`Stairs`,[4]]);
NAGAR.scene(8,4,{
talk:[
["n",`In a narrow lane, a balcony hangs down against the wall. In the broken edge, the bars can be seen. There are many of them.`],
["d",`Bhagavān, I counted the bars, and there's more than enough steel. I was sure that some was missing, as in the market. Why did it fall?`],
["v",`Look where the bars are.`],
["d",`All near the bottom. And a balcony is pulled at the top! So this steel was lying where it did nothing.`],
["v",`The mason had laid a hundred floors, and in a floor the steel goes at the bottom. Nobody told them that a balcony is different. And the people who walked on it trusted it.`]
],
feeling:`<p>Draw the moment first, and then place the steel on the side that's pulled. In a balcony that's the top. Design a slab as a strip 1 m wide. Its thickness is usually decided by the sag. A slab on four sides carries its load both ways, but more the short way. If it's more than twice as long as wide, it works one way only.</p>`,
voice:{who:`The fallen balcony speaks`,text:`<p>They gave me steel, enough for two,<br>and laid it where it's laid in floors.<br>But I hang out, I bend askew,<br>my upper side's the one that roars.</p><p>One evening they came out to see<br>the wedding pass along the lane.<br>Turn over what you put in me,<br>and no one needs to fall again.</p>`},
mistakes:[`People measure d to the lower face of the slab. It ends in the middle of the main bars: 160 − 20 − 5 = 135 mm. And they forget the bars across, which hold the concrete together when it shrinks.`,`People put 5² for the long way. The code uses the short side for both, and the numbers in the table are made for that. With 5² the long way would come out 1.56 times too large.`],
why:[`When one side is twice as long, 94 % of the load goes the short way.`,`With HYSD bars 0.12 % is enough against shrinkage. With plain bars it's 0.15 %.`,`A cantilever is pulled at the top over its whole length.`,`3 × 125 = 375, but the code never allows more than 300.`,`IS 456 gives 0.25√fck for the punching strength.`,`The corners want to lift. If they're held down, they get twisted and crack at a slant.`]
});
NAGAR.lesson(8,5,[
["h",`What are the ties for?`],
["v",`Three things. They keep each long bar from bending out. They hold the concrete inside together, like the hoops of a barrel. And they take the sideways forces. [[ties]] shows the first of them.`],
["g",FIG.ties,`With ties far apart, the bars bend out between them.`],
["v",`On the left the ties are far apart. Between two of them the bar is free, bends out and pushes the cover off. On the right they're close, and the bar can't go anywhere.`],
["v",`So the code limits the distance:`],
["b",`spacing: the smallest of these three
the width of the column
16 × the diameter of the thinnest long bar
300 mm`],
["b",`width of the column: 400 mm
16 × diameter: 16 × 16 mm = 256 mm (the first 16 is the code's number, the second is our bar)
limit of the code: 300 mm
the smallest is 256 mm, rounded down: 250 mm`],
["d",`All three limits are broken with 450. And which is the most important?`],
["v",`The second one. Between two ties, the bar is a little column of its own. With 16 times its diameter it's short enough not to buckle.`],
["v",`Try it in [[hoopties]]. In the first part, begin with 450 mm and bring the ties closer until the bars stay straight. The second part shows why the ends of the ties are bent by 135°. We'll need that at the end.`],
["s",`hoopties`,`Ties. First part: their distance. Second part: how their ends are bent, and what an earthquake does with them.`],
["h",`How much can a column carry?`],
["v",`Take the new hall: 400 × 400 mm, 3.2 m high, with 8 bars of 20 mm. First ask whether it's short or slender.`],
["v",`Slenderness compares the effective length l_e with the least width D. Effective length is the part that bends like a column with two ends that can turn. Here I take both ends as able to turn, so all of the 3.2 m counts: l_e = 1.00 × 3200 mm. For other ends the factor stands in the second table below.`],
["b",`slenderness = l_e/D (both in mm, short if it's less than 12, IS 456 cl. 25.1.2)`],
["b",`slenderness = (3200 mm)/(400 mm) = 8, less than 12 → short`],
["v",`A slender column bends sideways, and then the load makes an extra moment. A short one doesn't do that in any amount that matters.`],
["t",`<table><caption>Names by slenderness (effective length/least width)</caption><thead><tr><th>Up to 3</th><th>3 to 12</th><th>Above 12</th></tr></thead><tbody><tr><td>pedestal, no steel needed for strength</td><td>short column, is crushed</td><td>slender column, bends out and is crushed. Never above 60</td></tr></tbody></table>`],
["t",`<table><caption>Effective length, as a share of the free length</caption><thead><tr><th>Ends</th><th>Theory</th><th>Code</th></tr></thead><tbody><tr><td>both held and fixed</td><td>0.50</td><td>0.65</td></tr><tr><td>one fixed, one can turn</td><td>0.70</td><td>0.80</td></tr><tr><td>both can turn</td><td>1.00</td><td>1.00</td></tr><tr><td>one fixed, the other can move sideways but not turn</td><td>1.00</td><td>1.20</td></tr><tr><td>one fixed, the other free</td><td>2.00</td><td>2.00</td></tr></tbody></table>`],
["v",`For a slender column, add the moment that comes from its own bending out:`],
["b",`M_add = P_u D (l_e/D)²/2000`],
["v",`For example 1200 kN on our 400 mm column, but 6 m long, so l_e/D = 15:`],
["b",`M_add = P_u D (l_e/D)²/2000
= (1200 kN × 0.4 m × 15²)/2000 = 54 kN·m`],
["v",`This is a little too much, because a column with less load bends less. So the code lets you multiply by k. P_uz is the load that the column can take without any moment, and P_b is the load at the balanced point of its curve. You'll meet both further down, in [[interact]]:`],
["b",`k = (P_uz − P_u)/(P_uz − P_b)
= (2714 kN − 1200 kN)/(2714 kN − 383 kN) = 0.65
M_add = 0.65 × 54 kN·m = 35 kN·m`],
["v",`In the old method you reduced the load instead, by the factor 1.25 − l_e/(48 b).`],
["v",`No load is ever exactly in the middle. The code wants you to assume at least 20 mm off-centre.`],
["b",`e_min = l/500 + D/30, but at least 20 mm (IS 456 cl. 25.4)`],
["v",`l is the free length between the floors, 3200 mm. D is the width of the column, 400 mm. The 500 and the 30 are fixed numbers of the code. The first part stands for a column that isn't quite straight, the second for a load that isn't quite in the middle.`],
["b",`l/500 = (3200 mm)/500 = 6.4 mm
D/30 = (400 mm)/30 = 13.3 mm
together: 6.4 + 13.3 = 19.7 mm, less than 20 mm, so e_min = 20 mm`],
["v",`Now a second question. Is this small enough for the simple formula? It already contains an offset of 0.05 of the width, so ours may not be larger.`],
["b",`0.05 D = 0.05 × 400 mm = 20 mm
e_min = 20 mm, not more than that → the simple formula may be used (cl. 39.3)`],
["d",`And what goes into it?`],
["v",`The two areas. A_sc is the steel, eight round bars. A_c is what's left of the square for the concrete.`],
["b",`one bar of 20 mm: (π/4) × (20 mm)² = 314.2 mm²
A_sc = 8 × 314.2 mm² = 2513 mm²
A_c = 400 mm × 400 mm − 2513 mm² = 157 487 mm²`],
["b",`P_u = 0.4 f_ck A_c + 0.67 f_y A_sc
concrete: 0.4 × 25 N/mm² × 157 487 mm² = 1 574 900 N = 1575 kN
steel: 0.67 × 500 N/mm² × 2513 mm² = 841 900 N = 842 kN
P_u = 1575 kN + 842 kN = 2417 kN`],
["d",`The concrete gives 1575 kN and the steel 842 kN. So 1.6 % of the area carries a third of the load!`],
["v",`Over the years it's even more. Concrete creeps and passes its load on to the steel. That's one reason why the code wants at least 0.8 % of steel, even if the concrete alone would be enough.`],
["v",`Where do 0.4 and 0.67 come from? Under a perfectly central load the whole section is shortened by 0.002. There the concrete gives 0.45 f_ck and the steel about 0.75 f_y. For the 5 % off-centre, take away about 10 %.`],
["b",`exactly central: P_uz = 0.45 f_ck A_c + 0.75 f_y A_sc
our column: 0.45 × 25 N/mm² × 157 487 mm² + 0.75 × 500 N/mm² × 2513 mm² = 2 714 000 N = 2714 kN`],
["b",`GATE 2018: 250 × 300 mm, four bars of 16 mm, M20, Fe415
steel: 4 × 201 mm² = 804 mm², concrete: 250 mm × 300 mm − 804 mm² = 74 196 mm²
P_uz = 0.45 × 20 N/mm² × 74 196 mm² + 0.75 × 415 N/mm² × 804 mm² = 918 000 N = 918 kN`],
["v",`And if you don't know the size yet, choose 1 % of steel:`],
["v",`Put 1 % of steel into the formula from above. Then 99 % is concrete: 0.4 × 0.99 = 0.396, and 0.67 × 0.01 = 0.0067.`],
["b",`A_g = P_u/(0.396 f_ck + 0.0067 f_y)`],
["v",`Say the column carries 1000 kN. With the factor 1.5 that's 1500 kN. Take M25 and Fe415.`],
["b",`0.396 f_ck + 0.0067 f_y = 0.396 × 25 + 0.0067 × 415 = 9.9 + 2.78 = 12.68 N/mm²
A_g = (1 500 000 N)/(12.68 N/mm²) = 118 300 mm²
√118 300 = 344 mm, so 350 × 350 mm`],
["b",`steel: 1 % of 350 mm × 350 mm = 1225 mm²
four bars of 20 mm: 4 × 314.2 mm² = 1257 mm², enough`],
["b",`thickness of the ties: at least (20 mm)/4 = 5 mm and at least 6 mm, so 6 mm
spacing, the smallest of: width 350 mm, 16 × 20 mm = 320 mm, limit of the code 300 mm
the smallest is 300 mm`],
["t",`<table><caption>Rules for the steel in a column</caption><thead><tr><th>What</th><th>Rule</th></tr></thead><tbody><tr><td>Least steel</td><td>0.8 % (pedestal 0.15 %)</td></tr><tr><td>Most steel</td><td>6 %, but 4 % where bars overlap</td></tr><tr><td>Bars</td><td>at least 12 mm; 4 in a rectangle, 6 in a circle; no more than 300 mm apart</td></tr><tr><td>Ties</td><td>at least a quarter of the thickest bar, and 6 mm</td></tr><tr><td>Cover</td><td>40 mm, or the diameter of the bar. 25 mm if the column is 200 mm or less</td></tr></tbody></table>`],
["v",`My class adds one more limit for the ties, 48 times their own thickness. Here that's 48 × 6 mm = 288 mm, so it wrote 280 mm. It comes from an older version of the code. Closer is never wrong, but today 300 mm is enough.`],
["h",`And which ties does this column get?`],
["d",`Let me try. The thickness first. At least a quarter of the thickest bar, and at least 6 mm.`],
["b",`diameter of the tie ≥ thickest long bar/4 = (20 mm)/4 = 5 mm, and at least 6 mm → take 8 mm`],
["d",`Then the spacing, the smallest of three.`],
["b",`width of the column: 400 mm
16 × diameter: 16 × 20 mm = 320 mm
limit of the code: 300 mm
the smallest is 300 mm`],
["d",`Last time the 16 mm bar decided. This time the bars are thicker, so the fixed 300 mm decides.`],
["v",`Right. Now count the bars. Eight in a square: one in each corner, and one in the middle of each side. The tie bends around the corners. Who holds the ones in the middle?`],
["d",`Nobody. The tie runs straight past them.`],
["v",`If a middle bar is more than 75 mm from its neighbour, it needs a tie of its own. So how far apart are they? Take 40 mm of cover to the tie.`],
["b",`from the edge to the middle of a corner bar = cover + tie + half a bar = 40 mm + 8 mm + 10 mm = 58 mm
corner bar to corner bar = 400 mm − 2 × 58 mm = 284 mm
to the middle bar = (284 mm)/2 = 142 mm, more than 75 mm`],
["v",`So two single bars go across, each hooked around two middle bars that face each other. The code calls them open ties. That's allowed as long as the bars held by the closed tie are no more than 48 tie diameters apart.`],
["b",`48 × 8 mm = 384 mm, more than 284 mm → one closed tie and two open cross ties at each level (cl. 26.5.3.2 b)`],
["d",`And how long must I cut the steel for one closed tie?`],
["v",`The code doesn't give that. On site they add up the four sides and the two hooks, and take something away for each bend, because the steel stretches a little there. Hooks are 10 times the thickness, a 90° bend takes away 2, a 135° bend 3.`],
["b",`outer side of the tie: 400 mm − 2 × 40 mm = 320 mm
4 sides: 4 × 320 mm = 1280 mm
2 hooks of 10 × 8 mm: 2 × 80 mm = 160 mm
3 bends of 90°, each 2 × 8 mm: 3 × 16 mm = 48 mm
2 bends of 135°, each 3 × 8 mm: 2 × 24 mm = 48 mm
cut 1280 + 160 − 48 − 48 = 1344 mm`],
["v",`That's a rule of thumb from the site, and some use hooks of 9 times the thickness. The drawing of your own job decides.`],
["h",`What if there is bending as well?`],
["d",`A column at the corner of a building has beams on two sides. They both try to bend it.`],
["v",`Then you can't look at one number. For each axial load there's a moment that the column can just bear. Plot them all, and you get a curve. Its name is the P–M interaction diagram, P for the axial load and M for the moment. Ready-made ones stand in SP 16, the book of design aids.`],
["g",FIG.interact,`P–M interaction diagram (column interaction curve). 400 × 400 mm, M25, Fe500, eight bars of 20 mm in rows of 3, 2 and 3, 58 mm from the edge to the middle of the bar: the column with the ties from above. It looks the same from both sides, so the curve holds for both directions. The column is safe for every point inside the curve.`],
["v",`Read it like this. At the top end there's only load and no moment: P_uz = 2714 kN. At the bottom end there's only bending and no load: about 159 kN·m. The dot inside is the corner column of the hall. I give you its values: P_u = 1200 kN and M_u = 100 kN·m.`],
["d",`Then I go up to 1200 kN and across to the curve. There it says about 168 kN·m. Our 100 kN·m is less, so it's safe.`],
["d",`That's strange. With some load on it, the column can take more bending than with none at all!`],
["v",`Yes, up to a point. A little pressure closes the cracks. That's like the chimney: the weight helps against the wind. Above the nose of the curve, the concrete has enough to do with the load alone.`],
["v",`Below the nose lies the balanced point. The moment there is nearly as large. There the concrete reaches 0.0035 just when the outer steel yields. Above it the concrete is crushed first, below it the steel yields first.`],
["b",`nose, the largest moment: 190 kN·m at 643 kN
balanced point: 184 kN·m at 383 kN`],
["v",`To use such a curve, divide by the size of the column. Then one chart fits all: P_u/(f_ck b D) on one axis and M_u/(f_ck b D²) on the other. Each chart in SP 16 has many curves, one for each amount of steel, given as p/f_ck, where p is the steel in per cent. So you need three numbers: the load, the steel, and out comes the moment. In this class question the steel was fixed, and its curve gave 0.30: 400 × 400 mm, M20, 640 kN.`],
["b",`P_u/(f_ck b D) = (640 000 N)/(20 N/mm² × 400 mm × 400 mm) = 0.20, a pure number
for this steel the chart then gives M_u/(f_ck b D²) = 0.30`],
["b",`M_u = 0.30 f_ck b D²
= 0.30 × 20 N/mm² × 400 mm × (400 mm)² = 384 × 10⁶ N·mm = 384 kN·m
off the middle: e = M_u/P_u = (384 kN·m)/(640 kN) = 0.6 m`],
["d",`When the whole section is pressed, but not evenly, how much can the concrete bear? 0.0035 or 0.002?`],
["v",`Something between, depending on the strain at the edge that is pressed least:`],
["b",`0.0035 − 0.75 × (least strain)`],
["v",`The strain is a straight line that's 0 at the neutral axis. If that lies 1.1 D from the edge, then the other edge is 0.1 D away from it and has 0.1/1.1 = 1/11 of the largest strain.`],
["b",`GATE 2024, neutral axis at 1.1 D: least = ε/11, so ε = 0.0035/(1 + 0.75/11) = 0.00328`],
["v",`Our corner column is really bent in both directions, by 80 kN·m from one beam and 60 kN·m from the other. The 100 kN·m from before is both together:`],
["b",`M_u = √((80 kN·m)² + (60 kN·m)²) = 100 kN·m`],
["v",`The code compares each one with what the column can take in that direction alone, and joins the two. From the curve at 1200 kN, that's 168 kN·m, here for both directions:`],
["b",`(Mux/Mux1)^α + (Muy/Muy1)^α ≤ 1 → (80/168)^1.4 + (60/168)^1.4 = 0.59`],
["d",`0.59 is less than 1, so it's safe.`],
["v",`The power α depends on how full the column is. [[alpha85]] shows it.`],
["g",FIG.alpha85,`Graph of the power α for bending in two directions. It grows from 1 to 2 as the column gets fuller.`],
["v",`The fuller the column, the larger the power, and the more it helps that the two moments don't act on the same corner in full. P_u/P_uz up to 0.2 gives 1, from 0.8 on it's 2, and a straight line between. So the 1.4 comes from this:`],
["b",`P_u/P_uz = (1200 kN)/(2714 kN) = 0.44
α = 1 + (0.44 − 0.2)/0.6 = 1.4`],
["h",`Round columns with a spiral?`],
["d",`In old palaces I've seen round columns with a steel spiral inside. Is that better than single ties?`],
["v",`It holds the concrete more evenly. The code gives 5 % more strength for it. But its real value shows later. When the outer concrete falls off, the core still stands and carries. In an earthquake that's worth more than 5 %.`],
["v",`But the spiral must be strong enough for that. It has to make up for the outer concrete:`],
["b",`volume of the spiral/volume of the core ≥ 0.36 (A_g/A_core − 1) f_ck/f_y`],
["b",`pitch: no more than 75 mm and 1/6 of the core
no less than 25 mm and 3 times its bar`],
["v",`Take a 400 mm column with 40 mm of cover, so the core is 320 mm wide. The spiral is a bar of 8 mm, 50.3 mm², and its middle runs on a circle of 320 − 8 = 312 mm. M25, Fe415.`],
["b",`A_g/A_core = (400 mm)²/(320 mm)² = 1.5625
needed: 0.36 × (1.5625 − 1) × 25/415 = 0.0122`],
["b",`steel in one turn = length × area of the bar = π × 312 mm × 50.3 mm² = 49 300 mm³`],
["b",`core in one turn = area × pitch = (π/4) × (320 mm)² × pitch = 80 420 mm² × pitch`],
["b",`(49 300 mm³)/(80 420 mm² × pitch) = 0.0122, so pitch = (49 300 mm³)/(80 420 mm² × 0.0122) = 50 mm`],
["b",`limits: at most 75 mm and (320 mm)/6 = 53 mm, at least 25 mm, so 50 mm is allowed`],
["h",`What would you check first on a building site?`],
["d",`I'd look at the ties before the concrete is poured: the spacing, and whether the ends are bent inward.`],
["v",`Bent into the core by 135°. If they're bent only by 90°, they open as soon as the outer concrete falls off. Then you have no ties at all.`]
]);
NAGAR.sheet(8,5,[[`Slenderness`,`l_e/D, short if below 12`],[`Axial strength`,`P_u = 0.4 f_ck A_c + 0.67 f_y A_sc`,`stresses in N/mm², areas in mm², forces in N`],[`First size, 1 % of steel`,`A_g = P_u/(0.396 f_ck + 0.0067 f_y)`,`stresses in N/mm², areas in mm², forces in N`],[`Spiral`,`(volume of the spiral)/(volume of the core) ≥ 0.36 (A_g/A_core − 1) f_ck/f_y`,`stresses in N/mm², areas in mm², forces in N`],[`Squash load`,`P_uz = 0.45 f_ck A_c + 0.75 f_y A_sc`,`stresses in N/mm², areas in mm², forces in N`],[`Biaxial`,`(M_ux/M_ux1)^α_n + (M_uy/M_uy1)^α_n ≤ 1`],[`Power for bending both ways`,`α_n = 1 + (P_u/P_uz − 0.2)/0.6, from 1 to 2`],[`Additional moment`,`M_a = (P_u D/2000)(l_e/D)²`],[`Reduction of the extra moment`,`k = (P_uz − P_u)/(P_uz − P_b)`]],[`Is it short or long?`,0,[0],[1],`Short column`,1,2,3,`Bending both ways`,4,5,6,`Long column`,7,8,`Rules for the steel`,[2]]);
NAGAR.scene(8,5,{
talk:[
["n",`On the ground floor of the vegetable market, one column has burst in the middle. Its bars stand out like the ribs of an open basket.`],
["d",`Bhagavān, columns are pressed, and concrete is good at that. So I'd expect it to be crushed slowly. But this looks as if something had exploded from inside.`],
["v",`In a way it did. Look at the long bars. Each of them is a thin steel rod under a heavy load. What does a thin rod do?`],
["d",`It bends out. So they buckled, and pushed the concrete off!`],
["v",`Yes. Something should have held them in line. Measure how far the ties are apart.`],
["d",`45 cm. And they're as thin as a pencil.`]
],
feeling:`<p>The long bars of a column would bend out if the ties didn't hold them. The ties may be no further apart than the width of the column, 16 times the thinnest bar, or 300 mm. Concrete and steel share the load. With bending as well, use the interaction curve. Check the ties before pouring, because nobody can see them afterwards.</p>`,
voice:{who:`The market column speaks`,text:`<p>My bars were straight, my load was fair,<br>I stood as straight as any tree.<br>But nothing held them. In the air<br>of half a metre they were free</p><p>to bend, and so they did, one day,<br>and threw my coat upon the floor.<br>Tie them up close, the code will say<br>how close. They needed nothing more.</p>`},
mistakes:[`People take the whole 160 000 mm² for the concrete. Then the place of the bars is counted twice, once as concrete and once as steel.`,`People take the thickest bar for the rule of 16φ. But the thinnest bar bends out first, so the code asks for the thinnest.`,`People add the two ratios without the power: 80/168 + 60/168 = 0.83. That's on the safe side, but it wastes steel. With a fuller column the difference is larger still.`,`People design for the larger of the two moments. But the extra moment comes on top of the one from the beams.`],
why:[`Below 12 the column hardly bends sideways, so there's no extra moment.`,`With less steel, creep would put too much stress into the bars.`,`3000/500 + 300/30 = 16 mm, but the least is 20 mm.`,`The spiral holds the core together, and for that the code allows 5 % more.`,`α goes from 1 at a ratio of 0.2 to 2 at a ratio of 0.8.`,`Close ties keep the bars straight and hold the concrete together, so the column can bend without breaking apart.`]
});
NAGAR.lesson(8,6,[
["h",`Which load do I use, 1000 or 1500?`],
["v",`In chapter 8.2 you multiplied the loads by 1.5. So there are two loads for the same column. The real one is called the working load or service load, here P = 1000 kN. The other one is 1.5 times as large and is called the factored load, P_u = 1500 kN.`],
["d",`Which one is right for the footing?`],
["v",`Both, but for different questions. [[footloads]] shows them side by side.`],
["g",FIG.footloads,`Two loads for one footing. Left the working load, for the ground. Right the factored load, for the concrete and the steel.`],
["v",`On the left you ask whether the ground can carry it. The ground engineer gives you 250 kN/m², and the safety is already inside this number ([[7.2#How much can the kitchen's footing carry?|chapter 7.2]]). If you also took 1.5 times the load, you'd count the safety twice.`],
["v",`On the right you ask whether the concrete or the steel breaks. Their safety comes from two factors: 1.5 on the load, and the factors on the materials. So there you take 1500 kN.`],
["h",`How large must the footing be?`],
["v",`The new column is 0.4 m × 0.4 m. The footing and the soil on top of it also press on the ground. You don't know their weight yet, so add 10 % for them.`],
["b",`area = 1.1 × P/allowed pressure = (1.1 × 1000 kN)/(250 kN/m²) = 4.4 m²
side: B = √(4.4 m²) = 2.10 m, so 2.1 m × 2.1 m`],
["d",`And how far does it stick out beyond the column? I need that for the bending, don't I?`],
["v",`Yes. [[footplan]] shows the footing from above.`],
["g",FIG.footplan,`Size of the footing. Seen from above, with the column in the middle.`],
["v",`Take the width of the column away from the width of the footing. What's left is shared by the two sides:`],
["b",`overhang: c = (B − column)/2 = (2.1 m − 0.4 m)/2 = 0.85 m`],
["h",`How hard does the ground press back?`],
["v",`Now we go over to the concrete, so we use 1500 kN. The ground presses back evenly over the whole area:`],
["b",`q_u = P_u/B² = (1500 kN)/(2.1 m × 2.1 m) = 340 kN/m²`],
["d",`You left out the 10 % this time.`],
["v",`Because the weight of the footing doesn't bend it. It presses down at every point, and the ground presses back at the same point with the same force. The two cancel. Only the load of the column bends the footing, because it comes down in the middle and is pushed back everywhere. This q_u is called the net pressure.`],
["h",`In which ways can the footing break?`],
["v",`In three. [[footfail]] shows them next to each other.`],
["g",FIG.footfail,`Three ways in which a footing can break. Bending, shear across the width, and punching.`],
["v",`On the left the ground bends the footing up at the sides. The cracks open at the bottom, below the column. That's bending. In the middle a slanted crack runs across the whole width, as in a beam. That's shear. On the right the column pushes a cone out of the footing. That's punching, and it's what happened to the old footing.`],
["d",`Couldn't it also tip over? We checked that for walls.`],
["v",`A wall is pushed from the side. This load stands exactly in the middle, so nothing tips it. If the column also brings a moment, it's different. We'll do that at the end.`],
["h",`How much does the ground bend it?`],
["v",`Look at one side only, in [[footbend]]. The column holds the footing, and 0.85 m of it stick out. The ground presses on this piece from below. Turn the drawing upside down, and you have a balcony.`],
["g",FIG.footbend,`The overhang as a cantilever. Above, the piece that sticks out, shaded. Below, its bending moment.`],
["d",`So it's the cantilever from chapter 5.3, with w L²/2 at the wall. L is the overhang.`],
["v",`Right, and the wall is the face of the column. The load on each metre is the pressure times the width of the footing. That gives the moment at the red line:`],
["b",`load on each metre of the overhang: q_u B = 340 kN/m² × 2.1 m = 714 kN/m`],
["b",`M_u = q_u B c²/2 = (714 kN/m × (0.85 m)²)/2 = 258 kN·m`],
["v",`The bars belong at the bottom, because that side is pulled. In a balcony they'd be at the top.`],
["h",`How thick must it be for the bending?`],
["v",`That's the question from chapter 8.2. A section with steel on one side only can take at most the moment of the balanced section. For Fe500 this was 0.133 f_ck b d². Set it equal to the moment and solve for d:`],
["b",`M_u = 0.133 f_ck B d², so d = √[M_u/(0.133 f_ck B)]
d = √[(258 × 10⁶ N·mm)/(0.133 × 25 N/mm² × 2100 mm)] = 192 mm`],
["d",`So 25 cm of concrete would be enough?`],
["v",`For the bending. The old footing was about that thick. Now check the other two.`],
["h",`Will the column punch through?`],
["v",`Follow the crack in [[footpunch]]. It starts at the edge of the column and runs outward as it goes down.`],
["g",FIG.footpunch,`Punching. Left cut through, with the cone shaded. Right from above, with the ring at the distance d/2 around the column.`],
["v",`A slanted cone is hard to calculate. So the code replaces it by a straight cut halfway down the slope, at the distance d/2 from the column. From above, the cut is the red square. Let's try a footing 500 mm thick. The cover and half of the bars take about 60 mm, so d = 440 mm.`],
["b",`side of the ring = column + half of d on each side
= 400 mm + 220 mm + 220 mm = 840 mm`],
["d",`Why isn't the full load of 1500 pushing the cone out?`],
["v",`Part of it goes straight down through the shaded square, and the ground under the square carries it. Only the rest has to get across the red ring:`],
["b",`force = P_u − q_u × area inside the ring
= 1500 kN − 340 kN/m² × (0.84 m)² = 1260 kN`],
["v",`The ring is four sides long and d deep. This is the surface that has to tear:`],
["b",`τ = force/(length of the ring × d) = (1 260 000 N)/(4 × 840 mm × 440 mm) = 0.85 N/mm²
allowed: 0.25 √f_ck = 0.25 × √25 = 1.25 N/mm² (IS 456, cl. 31.6.3)`],
["d",`That's fine. And with the 192 mm that the bending needs?`],
["b",`side of the ring = 400 mm + 192 mm = 592 mm
force = 1500 kN − 340 kN/m² × (0.592 m)² = 1381 kN
τ = (1 381 000 N)/(4 × 592 mm × 192 mm) = 3.0 N/mm²`],
["d",`1.25 N/mm² are allowed, so that's nearly two and a half times too much! So that's what happened to the old footing. Someone designed it for bending and stopped.`],
["v",`Yes. A thicker footing helps twice. The surface gets deeper, and the ring gets longer.`],
["h",`Will it crack across the whole width?`],
["v",`This is the shear that you know from beams (chapter 8.3). The crack in [[footshear]] starts at the column and reaches the bars at the distance d. Only the ground beyond that point pushes the outer piece up. It's the shaded strip.`],
["g",FIG.footshear,`Shear across the width. The shaded strip lies outside the cut at the distance d from the column.`],
["v",`On the left you see the crack. The right side shows what you need for the sum: the red line runs across the full 2.1 m, and outside it 0.41 m are left.`],
["b",`length of the strip = c − d = 0.85 m − 0.44 m = 0.41 m
force = q_u × B × strip = 340 kN/m² × 2.1 m × 0.41 m = 293 kN`],
["b",`τ = force/(B d) = (293 000 N)/(2100 mm × 440 mm) = 0.317 N/mm²`],
["v",`How much the concrete can take depends on the steel, as in a beam. So first find the steel that the bending needs, with the formula from chapter 8.2:`],
["b",`A_st = 0.5 (f_ck/f_y) [1 − √(1 − 4.6 M_u/(f_ck B d²))] B d
4.6 M_u/(f_ck B d²) = (4.6 × 258 × 10⁶ N·mm)/(25 N/mm² × 2100 mm × (440 mm)²) = 0.1168
A_st = 0.5 × (25/500) × [1 − √(1 − 0.1168)] × 2100 mm × 440 mm = 1390 mm²`],
["b",`share of steel = 100 × (1390 mm²)/(2100 mm × 440 mm) = 0.15 %`],
["v",`For 0.15 % and M25, Table 19 gives 0.29 N/mm². That's less than 0.317 N/mm².`],
["d",`So it isn't enough, though the footing is already half a metre thick? Must it get even thicker?`],
["v",`You can do that. Or you add steel, because more steel holds the crack closed. The table has 0.29 N/mm² at 0.15 % and 0.36 N/mm² at 0.25 %. Between them you go along a straight line:`],
["b",`how far along the line: (0.317 − 0.29)/(0.36 − 0.29) = 0.39
steel needed = 0.15 % + 0.39 × (0.25 % − 0.15 %) = 0.19 %`],
["b",`A_st = 0.19 % of the section = 0.0019 × 2100 mm × 440 mm = 1756 mm²
12 bars of 14 mm: 12 × 154 mm² = 1847 mm², enough`],
["d",`So the bars aren't there for the bending. They're there for the shear.`],
["v",`Here, yes. Now try it yourself in [[punchfoot]]. The slider moves the depth d. Start at 180 mm and make it larger. Watch which of the three checks is met first and which one last. The limit for the shear, 0.32 N/mm², holds for the 0.19 % of steel that we've just chosen.`],
["s",`punchfoot`,`The footing with any depth d. All three checks at the same time.`],
["v",`At 180 mm all three fail. The bending is satisfied first, from d = 200 mm. The punching follows at d = 350 mm, and the shear across the width only at d = 440 mm, with a footing 500 mm thick. That's the usual order. So the thickness of a footing is nearly always decided by shear.`],
["h",`Where do the bars go, and are they long enough?`],
["v",`They lie at the bottom in both directions, because the footing bends both ways. You see them in [[footbars]].`],
["g",FIG.footbars,`The finished footing. Left the bars from above, right the footing cut through with the starter bars of the column.`],
["v",`The red bars run one way, the blue ones the other. They end 50 mm before the edge. So beside the column there are 800 mm in which a bar can be held.`],
["b",`from the middle of the first bar to the middle of the last: 2100 mm − 2 × 50 mm − 14 mm = 1986 mm
12 bars have 11 gaps: spacing = (1986 mm)/11 = 180 mm`],
["v",`A bar must be held on both sides of the place where it's pulled hardest, the face of the column. The length it needs is the development length from [[8.3#How long does a bar have to be?|chapter 8.3]]. With Fe500 the stress is 435 N/mm², and in M25 the grip is 2.24 N/mm²:`],
["b",`L_d = φ × 0.87 f_y/(4 τ_bd) = (14 mm × 435 N/mm²)/(4 × 2.24 N/mm²) = 680 mm
room: overhang − cover = 850 mm − 50 mm = 800 mm, enough`],
["h",`How does the load get from the column into the footing?`],
["d",`The column stands on a small area. Can the concrete below it take that?`],
["b",`pressure under the column = P_u/area = (1 500 000 N)/(400 mm × 400 mm) = 9.4 N/mm²`],
["v",`Normally concrete may take 0.45 f_ck there, 11.25 N/mm². And in the footing it's held by the concrete around it, which can't move away. So the code allows more: times √(A₁/A₂), but not more than 2. A₂ is the area of the column. A₁ is the area over which the load has spread inside the footing.`],
["b",`√(A₁/A₂) = √((2100 mm)²/(400 mm)²) = 5.25, but not more than 2 counts
allowed: 2 × 0.45 f_ck = 2 × 0.45 × 25 N/mm² = 22.5 N/mm², enough`],
["v",`The concrete alone could carry the load down. Still, the code wants bars across the joint, so that the column can't slide off or open on one side. These are the starter bars in [[footbars]]: at least four, and at least 0.5 % of the column's area.`],
["b",`0.5 % of the column = 0.005 × 400 mm × 400 mm = 800 mm²
four bars of 16 mm: 4 × 201 mm² = 804 mm²`],
["h",`What if the column also brings a moment?`],
["d",`You promised to come back to the tipping.`],
["v",`Suppose the wind bends the column and brings M = 100 kN·m down to the footing. Then the ground is pressed more on one side and less on the other, as in [[footmoment]]. You know this from chapter 5.9:`],
["g",FIG.footmoment,`Pressure under a footing with and without a moment. Both footings are 2.4 m wide.`],
["v",`On the left the pressure is the same everywhere. On the right the moment adds to it at one edge and takes the same amount away at the other. The larger value must stay below 250 kN/m². P is 1.1 × 1000 = 1100 kN here, with the footing and the soil.`],
["b",`p = P/A ± M/Z, with Z = B³/6 for a square`],
["b",`B = 2.1 m: A = (2.1 m)² = 4.41 m², Z = (2.1 m)³/6 = 1.54 m³
P/A = (1100 kN)/(4.41 m²) = 249 kN/m²
M/Z = (100 kN·m)/(1.54 m³) = 65 kN/m²
larger side: p = 249 + 65 = 314 kN/m², more than 250 kN/m²`],
["b",`B = 2.4 m: A = (2.4 m)² = 5.76 m², Z = (2.4 m)³/6 = 2.30 m³
P/A = (1100 kN)/(5.76 m²) = 191 kN/m²
M/Z = (100 kN·m)/(2.30 m³) = 43 kN/m²
larger side: p = 191 + 43 = 234 kN/m², allowed
other side: p = 191 − 43 = 148 kN/m²`],
["v",`So it must be 2.4 m wide. And as long as both numbers are positive, the whole footing is pressed on the ground and nothing lifts off. That's true if the load stands in the middle third:`],
["b",`distance from the middle: e = M/P = (100 kN·m)/(1100 kN) = 0.09 m
limit: B/6 = (2.4 m)/6 = 0.40 m`],
["v",`And don't stop at the size. The footing now sticks out 1.0 m instead of 0.85 m, and the pressure at one edge is higher. So bending, punching and shear must be checked again for the 2.4 m. You'll see the shear in the second worked example.`],
["d",`Then it's far from tipping over. What else have we left out?`],
["v",`Sliding, if something pushes from the side, as with a retaining wall (chapter 8.7). And the sinking. A footing can be strong enough and still go down too far. That check comes from chapter 7.2, and often it decides the size.`],
["h",`In which order do I design a footing?`],
["t",`<table><caption>The steps, and what to do if a check fails</caption><thead><tr><th>Step</th><th>Load</th><th>If it fails</th></tr></thead><tbody><tr><td>1. Area from the safe pressure of the ground</td><td>working load + 10 %</td><td>larger footing</td></tr><tr><td>2. Net pressure q_u</td><td>factored load</td><td>–</td></tr><tr><td>3. Bending at the face of the column</td><td>q_u</td><td>thicker</td></tr><tr><td>4. Punching at d/2</td><td>q_u</td><td>thicker</td></tr><tr><td>5. Shear across the width at d</td><td>q_u</td><td>thicker, or more steel</td></tr><tr><td>6. Bars and their length</td><td>–</td><td>thinner bars, more of them</td></tr><tr><td>7. Pressure under the column, starter bars</td><td>factored load</td><td>larger column or better concrete</td></tr><tr><td>8. Sinking, and tipping or sliding if there's a moment or a push</td><td>working load</td><td>larger footing</td></tr></tbody></table>`],
["h",`Which other rules are there?`],
["t",`<table><caption>More rules for footings</caption><thead><tr><th>Question</th><th>Rule</th></tr></thead><tbody><tr><td>How deep in the ground?</td><td>at least 0.5 m, and by Rankine D = (q/γ) K_a². For 300 kN/m², γ = 18, φ = 30°: 300/18/9 = 1.85 m</td></tr><tr><td>Punching strength</td><td>k 0.25 √f_ck, with k = 0.5 + short/long side of the column, not above 1</td></tr><tr><td>Thinnest edge</td><td>150 mm on soil, 300 mm on piles</td></tr><tr><td>Wall of bricks or stone on top</td><td>take the moment halfway between the middle and the face of the wall</td></tr><tr><td>Long rectangle</td><td>the short bars are closer in the middle strip: the share 2/(β + 1), with β = long/short side</td></tr></tbody></table>`],
["h",`What is special about concrete in the ground?`],
["v",`You can't repair it. So use at least 50 mm of cover, and put a layer of lean concrete under it, so that the steel doesn't lie in the mud. And never pour a footing into standing water.`],
["d",`What if there are piles under it?`],
["v",`Then it's called a pile cap. The load comes from a few points and not from everywhere. You can think of it as a small truss inside the concrete. The slanted parts are pressed and the bars at the bottom are pulled.`],
["d",`And a raft?`],
["v",`It's a whole floor turned upside down. The columns are its supports, and the ground is its load.`]
]);
NAGAR.sheet(8,6,[[`Area of the base`,`A = 1.1 P/q_a`],[`Pressure below`,`p = P/A ± M/Z`],[`Net pressure for the design`,`q_u = P_u/A`],[`Section modulus of a square base`,`Z = B³/6`],[`Depth in the ground (Rankine)`,`D = (q/γ) K_a²`],[`Footing moment`,`M_u = q_u B_c²/2`,`q_u in kN/m², B and c in m: M_u in kN·m`],[`Depth from the moment, Fe500`,`d = √[M_u/(0.133 f_ck B)]`,`stresses in N/mm², lengths in mm, forces in N, moments in N·mm`],[`Steel for a given moment`,`A_st = 0.5 (f_ck/f_y)[1 − √(1 − 4.6 M_u/(f_ck B d²))] B d`,`stresses in N/mm², lengths in mm, forces in N, moments in N·mm`],[`Share of the short bars in the middle strip`,`2/(β + 1), β = long/short side`],[`Side of the punching ring`,`column + d`],[`Punching force`,`P_u − q_u × (area inside the ring)`],[`Punching`,`τ_v = V_u/(b_0 d), b_0 the ring at d/2 from the column`],[`Punching strength`,`k × 0.25 √f_ck<br>k = 0.5 + (short/long side of the column), at most 1`,`stresses in N/mm², lengths in mm, forces in N, moments in N·mm`],[`Pressure under the column`,`0.45 f_ck √(A_1/A_2), the root at most 2`,`stresses in N/mm², lengths in mm, forces in N, moments in N·mm`]],[`Size of the base`,0,1,2,3,4,`Bending`,5,6,7,8,`Punching`,9,10,11,12,`Under the column`,13,`Steps and rules`,[0],[1]]);
NAGAR.scene(8,6,{
talk:[
["n",`On the site of the new hall, the old footing has been dug out. In its middle is a hole, and around it lies a ring of broken concrete.`],
["d",`Bhagavān, the ground under it was good rock-hard soil. The footing didn't sink. So it wasn't the ground that failed this time?`],
["v",`No. The column went through the footing. It pushed out a piece like a cork from a bottle.`],
["d",`So the footing was too thin. But how would anyone know how thick it must be? It's hidden in the ground, and nobody sees it bend.`],
["v",`We'll calculate it. You'll find that bending isn't what decides.`]
],
feeling:`<p>The ground gets the working load, the concrete and the steel get the factored load. Find the size from the first. Then check three things with the second: bending at the face of the column, punching at d/2 around it, and shear across the width at d. Shear nearly always decides the thickness, not bending.</p>`,
voice:{who:`The old footing speaks`,text:`<p>The ground was good, the ground held fast,<br>it pushed up evenly on me.<br>The column came down hard, and passed<br>right through my middle, easily.</p><p>I was a plate where I should be<br>a block. They never asked how thick.<br>You buried me so none would see.<br>Now see. And do not lay me quick.</p>`},
mistakes:[`People take the ring at d instead of d/2, because the other shear check uses d. Then the ring is longer, and the punching stress comes out too small. The other mistake is to read τ_c without looking at the steel. With the 0.15 % from the bending, the concrete can't take the shear.`,`People divide only the column's load by the area and forget M/Z. That gives 191 kN/m² everywhere, but the edge gets 234.`],
why:[`The crack starts at the column and runs down at a slant. Halfway down it's d/2 away, and there the code makes its straight cut ([[footpunch]]).`,`The footing lies in wet ground and can't be repaired, so it needs a thick cover.`,`0.25 × √30 = 1.37 N/mm².`,`β = 3/2 = 1.5, and 2/(1.5 + 1) = 0.8. The short bars are placed closer together under the column, because there the load comes in.`,`√9 is 3, but the code allows no more than 2. So it's 0.45 × 2 = 0.9 f_ck.`,`All of the load has to pass through a short ring close to the column. A thin footing gives this ring too little surface, long before the bending needs more depth ([[punchfoot]]).`]
});
NAGAR.lesson(8,7,[
["h",`What are the parts of this wall?`],
["g",FIG.cantwall,`The wall with its steel. The red lines are on the side that's pulled.`],
["v",`There's the stem, which stands up. The heel, which goes back under the soil. And the toe, which sticks out in front. Each of them is a cantilever, held where they all meet.`],
["d",`Then for each one I have to ask which side is pulled.`],
["v",`Try it.`],
["d",`The soil pushes the stem forward. So its back, on the side of the soil, gets longer. The heel has all that soil on it, so it's pressed down, and its top is pulled. The toe is pushed up from the ground, so its bottom is pulled.`],
["v",`Now check yourself. The first part of [[bendwall]] bends the stem, the heel and the toe one after the other. Stop each time and say where the steel goes, before the red line appears.`],
["s",`bendwall`,`Stem, heel and toe, one after the other. Then the height, which decides everything.`],
["v",`All three right, and that's where the red lines lie in [[cantwall]]. If you can do this, you'll never put steel on the wrong side.`],
["h",`How thick must the stem be?`],
["v",`It's 4.5 m high. The push grows with the depth, so the moment at the bottom grows with the third power of the height.`],
["b",`push on the stem: ½ K_a γ h², acting h/3 above its foot
M = ½ K_a γ h² × h/3 = K_a γ h³/6`],
["v",`For this soil K_a is ⅓ and γ is 18 kN/m³. The wall is held above its base, so h = 4.5 m. The load factor is 1.5.`],
["b",`M = K_a γ h³/6 = (⅓ × 18 kN/m³ × (4.5 m)³)/6 = 91.1 kN·m for each metre of wall
Mu = 1.5 × 91.1 kN·m = 136.7 kN·m`],
["b",`the section must be able to take it: M_u = 0.138 f_ck b d², where 0.138 belongs to Fe415
d = √[M_u/(0.138 f_ck b)], with M20 and b = 1000 mm
= √[(136.7 × 10⁶ N·mm)/(0.138 × 20 N/mm² × 1000 mm)] = 223 mm, so take 250 mm`],
["b",`A_st = 0.5 (f_ck/f_y) [1 − √(1 − 4.6 M_u/(f_ck b d²))] b d
4.6 M_u/(f_ck b d²) = (4.6 × 136.7 × 10⁶ N·mm)/(20 N/mm² × 1000 mm × (250 mm)²) = 0.503
A_st = 0.5 × (20/415) × [1 − √(1 − 0.503)] × 1000 mm × 250 mm = 1776 mm² for each metre`],
["b",`a 16 mm bar has 201 mm²
distance between the bars = 1000 mm × (201 mm²)/(1776 mm²) = 113 mm, so one every 110 mm`],
["v",`The second part of [[bendwall]] draws this moment. Raise the wall from 3 m to 6 m and look at the number at the foot.`],
["d",`It becomes eight times as much! So half of the height has only an eighth of the moment. So higher up most of the steel isn't needed!`],
["v",`Yes. You can stop every second bar where the moment has fallen to half.`],
["b",`M goes with h³. For half the moment, h³ must be half as large, so h is divided by the cube root of 2: height/∛2 = (4.5 m)/1.26 = 3.57 m below the top`],
["v",`From there let them go on for their development length, as you learned with the stirrups.`],
["d",`And the stem can get thinner towards the top as well.`],
["h",`Will the whole wall stay in place?`],
["v",`The same checks as for the old one: sliding, tipping over, and the pressure on the ground. The base is usually about half to two thirds of the height.`],
["v",`Let's do it with numbers. The wall is 5 m high with its base. The base is 3.2 m long and 0.45 m thick, the toe 0.8 m, the stem 0.3 m, the heel 2.1 m. Soil 18 kN/m³, φ = 30°, friction 0.5 under the base. For each metre:`],
["t",`<table><caption>Weights, and moments about the tip of the toe</caption><thead><tr><th>Part</th><th>Weight in kN</th><th>Distance in m</th><th>Moment in kN·m</th></tr></thead><tbody><tr><td>Stem 0.3 × 4.55 × 25</td><td>34.1</td><td>0.95</td><td>32.4</td></tr><tr><td>Base 3.2 × 0.45 × 25</td><td>36.0</td><td>1.60</td><td>57.6</td></tr><tr><td>Soil on the heel 2.1 × 4.55 × 18</td><td>172.0</td><td>2.15</td><td>369.8</td></tr><tr><td>Sum</td><td>242.1</td><td>–</td><td>459.8</td></tr></tbody></table>`],
["b",`push = ½ K_a γ H² = ½ × ⅓ × 18 kN/m³ × (5 m)² = 75 kN
tipping moment = push × H/3 = 75 kN × (5 m)/3 = 125 kN·m`],
["b",`tipping: 0.9 × holding moment/tipping moment = (0.9 × 459.8 kN·m)/(125 kN·m) = 3.3
sliding: 0.9 × weight × friction/push = (0.9 × 242.1 kN × 0.5)/(75 kN) = 1.45
both must be at least 1.4 (IS 456, cl. 20.1 and 20.2)`],
["v",`For tipping, the code uses 1.2 for loads that always stay the same and 1.4 for loads that can change. The push of the soil changes with the water in it and with what stands on top. So take 1.4.`],
["b",`the load acts at (459.8 kN·m − 125 kN·m)/(242.1 kN) = 1.38 m from the toe
the middle is at (3.2 m)/2 = 1.6 m, so it's 0.22 m off the middle`],
["b",`pressure on the ground: p = (W/B) × (1 ± 6e/B), for 1 m of wall`],
["b",`W/B = (242.1 kN)/(3.2 m) = 75.7 kN/m²
6e/B = (6 × 0.217 m)/(3.2 m) = 0.407`],
["b",`at the toe: p = 75.7 kN/m² × (1 + 0.407) = 106 kN/m²
at the heel: p = 75.7 kN/m² × (1 − 0.407) = 45 kN/m²`],
["g",FIG.base87,`Base pressure diagram. The pressure under the base. It's largest at the toe.`],
["v",`This is the base pressure diagram. The load acts a little towards the toe, so the ground is pressed harder there.`],
["d",`Both numbers are positive, so the heel doesn't lift.`],
["v",`It never lifts if the load stays within the middle third.`],
["v",`If you can choose, put the stem about a third of the base from the toe. And leave a joint every 30 m, so that the wall can shrink.`],
["d",`The stem has its steel. But the base bends too, doesn't it? At the heel the soil lies on it, and from below the ground pushes.`],
["v",`Right. Use the pressure from [[base87]]. Then take each side as a balcony, and count the load minus the pressure. [[heel87]] shows both.`],
["g",FIG.heel87,`Heel and toe as two balconies. The arrows from above are the soil and the concrete, the ones from below are the ground.`],
["v",`At the heel, 2.1 m long, the soil and the concrete win. So it bends down, and its steel lies at the top.`],
["b",`load from above: 4.55 m of soil × 18 kN/m³ + 0.45 m of concrete × 25 kN/m³ = 93.2 kN/m²`],
["b",`pressure from below at the end of the heel: 45 kN/m²
at the stem: 45 + (106 − 45) × 2.1/3.2 = 85 kN/m²`],
["v",`The load from above is even, so its middle lies 2.1/2 m from the stem. The pressure from below is an even part of 45 kN/m² and a triangle of 85 − 45 = 40 kN/m², and the triangle's middle lies a third of the 2.1 m from the stem.`],
["b",`load from above: M = (93.2 kN/m² × (2.1 m)²)/2 = 205.4 kN·m on each metre`],
["b",`pressure from below: M = (45 kN/m² × (2.1 m)²)/2 + (40 kN/m² × (2.1 m)²)/6 = 99.2 + 29.4 = 128.6 kN·m`],
["b",`left over: M = 205.4 − 128.6 = 76.8 kN·m
M_u = 1.5 × 76.8 kN·m = 115 kN·m`],
["b",`d = thickness − cover − half a bar = 450 mm − 50 mm − 8 mm = 392 mm
A_st = 0.5 (f_ck/f_y) [1 − √(1 − 4.6 M_u/(f_ck b d²))] b d = 852 mm², so 12 mm every 130 mm, at the top`],
["v",`At the toe the ground wins, and the steel lies at the bottom.`],
["b",`pressure from below at the end of the toe: 106 kN/m²
at the stem: 106 − (106 − 45) × 0.8/3.2 = 91 kN/m²`],
["b",`the base's own weight pushes down: 0.45 m × 25 kN/m³ = 11.25 kN/m²`],
["v",`Again there's an even part and a triangle. The even part is 91 − 11.25 = 79.75 kN/m², and its middle is 0.8/2 m from the stem. The triangle is 106 − 91 = 15 kN/m² at the end, and its middle is two thirds of the 0.8 m from the stem.`],
["b",`even part: M = (79.75 kN/m² × (0.8 m)²)/2 = 25.5 kN·m
triangle: force = ½ × 15 kN/m² × 0.8 m = 6 kN on each metre, M = 6 kN × ⅔ × 0.8 m = 3.2 kN·m
together: M = 25.5 + 3.2 = 28.7 kN·m
M_u = 1.5 × 28.7 kN·m = 43 kN·m`],
["b",`the same formula gives A_st = 309 mm²
least steel: 0.12 % of the section = 0.0012 × 1000 mm × 450 mm = 540 mm², which is more
so 12 mm bars every 200 mm`],
["d",`Sliding was the problem last time. If it's still not enough?`],
["v",`Make the heel longer, so that there's more soil on it. Or add a step below the base, a shear key. It has to push the soil in front of it away, and passive soil is strong.`],
["h",`When is this kind of wall not enough?`],
["d",`The moment grows so fast. For 9 m it would be eight times as much.`],
["v",`Above about 6 or 7 m, people put triangular walls at the back, one every 3 m or so. These are called counterforts. The stem then spans sideways from one to the next, and it can be thin again.`],
["d",`Then its main steel runs sideways and not upward!`],
["v",`Yes. Always ask between which supports it spans. In the exam you're usually asked just that, and for which height each wall is used. You needn't calculate a whole counterfort wall.`],
["t",`<table><caption>Which wall for which height</caption><thead><tr><th>Height of soil</th><th>Wall</th></tr></thead><tbody><tr><td>up to 3 m</td><td>gravity wall, holds by its weight</td></tr><tr><td>3 to 6 m</td><td>cantilever wall like this one</td></tr><tr><td>6 to 9 m</td><td>with counterforts at the back, on the side of the soil. They're pulled</td></tr><tr><td>above 9 m</td><td>with buttresses in front, on the open side. They're pressed</td></tr></tbody></table>`],
["v",`The counterfort and the stem together form a T-beam that stands upright, and its main steel follows the slanted back. They stand a third to a half of the height apart.`],
["h",`How do I deal with the water?`],
["d",`Holes in the stem, gravel behind it, and a filter between gravel and soil.`],
["v",`And a pipe with holes at the bottom of the gravel, which leads the water away to the side. Without the drain, the push would be 2.2 times as large, and all this calculation would be worthless.`],
["d",`It's strange. The most important part of this wall is a pipe that costs almost nothing.`]
]);
NAGAR.sheet(8,7,[[`Push on the stem`,`½ K_a γ h², h/3 above its foot`],[`Stem moment`,`M = K_a γ h³/6`],[`Moment from a load q behind it`,`M = K_a q h²/2`],[`With the factor`,`M_u = 1.5 K_a γ h³/6`,`γ in kN/m³, h in m: M_u in kN·m for each metre of wall`],[`Depth from the moment, Fe415`,`M_u = 0.138 f_ck b d²`,`f_ck in N/mm², b and d in mm, M_u in N·mm`],[`Height where half the moment is left`,`h′ = h/∛2`]],[`Stem of the wall`,0,1,2,3,4,5,`Which wall`,[1]]);
NAGAR.scene(8,7,{
talk:[
["n",`The old leaning wall below the temple has been taken down. A long trench is open for the new one.`],
["d",`Bhagavān, the old wall was almost two metres thick at its foot and still leaned. The new one is to be only 30 or 40 cm. How can such a thin wall do better?`],
["v",`The old one fought with its weight. This one uses its shape. It's like an L. The hill itself stands on its foot and holds it down.`],
["d",`So the soil that pushes it over also helps to keep it standing?`],
["v",`Yes. That's the trick. And this time, the water gets a way out.`]
],
feeling:`<p>A cantilever wall is shaped like an L. The soil on its heel holds it down. The stem is pulled on the side of the soil, the heel at the top, and the toe at the bottom, so the steel goes there. The moment in the stem grows with the third power of the height. And without drainage, the push more than doubles.</p>`,
voice:{who:`The new wall speaks`,text:`<p>My elder fought with weight alone<br>and leaned, and leaned, and lost the fight.<br>I'm thin. I set my foot of stone<br>beneath the hill, and hold it tight.</p><p>The very earth that wants to throw<br>me over stands upon my heel.<br>Just let the water come and go,<br>and I'll not need another meal.</p>`},
mistakes:[`People put the bars on the open side, because that's where one sees the wall. But the stem bends away from the soil, so its back is pulled.`,`People take only the soil and forget the pressure from below. Then the moment comes out more than twice as large.`],
why:[`The soil on the heel presses it down more than the ground pushes it up.`,`Above this height, the moment at the foot of a simple stem becomes very large.`,`The push grows with h², and its distance from the base with h.`,`The key has to push away the soil in front of it, so passive resistance is added.`,`The counterforts are its supports, so the slab spans from one to the next.`,`The soil on the heel presses down behind the toe and works against tipping over.`]
});
NAGAR.lesson(8,8,[
["h",`What does the water do to the wall?`],
["d",`It's round, like the water main that burst. So the wall is pulled around, as by a hoop.`],
["v",`Right. Think of a ring 1 m high at the bottom of the tank. The tank is 10 m wide and the water 4 m deep.`],
["v",`Cut the ring in two halves. The water pushes them apart with its pressure γ_w H on the width D. Two cuts hold them together, so each one gets half:`],
["b",`pressure at the bottom = γw H = 9.81 kN/m³ × 4 m = 39.2 kN/m²`],
["b",`T = γw H D/2 = (39.2 kN/m² × 10 m)/2 = 196 kN on each metre of height`],
["g",FIG.tankring,`Hoop tension diagram. The pull in the ring grows with the depth of the water.`],
["v",`This is the hoop tension diagram. The depth runs downwards and the ring pull T sideways, a triangle. In the first part of [[ringpull]] you can fill the tank and watch the pull grow.`],
["d",`And the cracks run up and down, because the pull goes around. That's just what I see.`],
["h",`Why can't we design it like a beam?`],
["d",`In a beam the concrete cracks and the steel takes the pull. Why not here?`],
["v",`Because the cracks of a beam would let water through. The width of a crack depends on how much the steel stretches, and that depends on its stress. So we keep the stress low.`],
["b",`in a normal building: up to 435 N/mm² at the limit
here: only 130 N/mm² in daily use`],
["b",`steel = T/allowed stress = (196 200 N)/(130 N/mm²) = 1509 mm² for each metre of height`],
["b",`a 12 mm bar has 113 mm². Every 140 mm on both faces gives 2 × 113 mm² × (1000 mm)/(140 mm) = 1616 mm², enough`],
["d",`About twice as much steel as I'd need for strength alone.`],
["v",`Yes. Here you pay for tightness, not for strength.`],
["h",`How thick must the wall be?`],
["v",`The concrete shouldn't crack at all if possible. So calculate as if it had no cracks, and keep the pull in it below 1.5 N/mm² for M30.`],
["b",`area needed: T/allowed pull = (196 200 N)/(1.5 N/mm²) = 130 800 mm²`],
["b",`the steel counts for (m − 1) A_st, because it does the work of m A_st of concrete but takes the place of A_st
for M30: m = 280/(3 × 10) = 9.33
(m − 1) A_st = 8.33 × 1616 mm² = 13 500 mm²`],
["b",`the concrete must give the rest: 130 800 mm² − 13 500 mm² = 117 300 mm²
the ring is 1000 mm high, so t = (117 300 mm²)/(1000 mm) = 117 mm`],
["v",`That's the least. Use 150 to 200 mm, so that the concrete can be poured well between two layers of steel.`],
["b",`we take t = 170 mm: 1000 mm × 170 mm = 170 000 mm²
stress = T/[1000 t + (m − 1) A_st] = (196 200 N)/(170 000 mm² + 13 500 mm²) = 1.07 N/mm², below 1.5 N/mm²`],
["d",`If the wall were thicker, the stress would be lower. Then why not 400 mm?`],
["v",`A thick wall gets hot inside when the cement reacts, and then it cools and shrinks. It's held by the base and cracks. So neither too thin nor too thick.`],
["h",`What happens at the bottom?`],
["d",`At the bottom the pull is largest. But the wall is also fixed to the floor there. So it can't get wider.`],
["v",`You've seen the real difficulty. Watch it in the second part of [[ringpull]]. If the base holds it, the wall can't stretch there, so the ring pull is small at the very bottom. But the wall is bent up and down. So it needs upright steel there.`],
["s",`ringpull`,`The pull in the ring for any depth of water. Then the foot of the wall, fixed and on a rubber strip.`],
["d",`Can I avoid it?`],
["v",`Put the wall on a rubber strip, so that it can slide. Then there's only the ring pull. But the joint must stay watertight for fifty years. Each way has its price.`],
["v",`If the wall is fixed at the base, the lowest part works as a cantilever. For a round tank that's about the lowest third of the height, for a rectangular one a quarter, and at least 1 m. This share isn't exact. It's a rule for a quick design, and IS 3370, Part 4, has tables for the exact values. [[tankfoot]] shows our tank.`],
["g",FIG.tankfoot,`A wall that's fixed at the floor. The lowest third bends like a cantilever, the rings above carry the rest.`],
["v",`Only the yellow triangle of the pressure bends the foot. At the floor the water presses with 39.2 kN/m², as we found above:`],
["b",`length of the cantilever: a third of 4 m = 1.33 m`],
["b",`push of the triangle = ½ × 39.2 kN/m² × 1.33 m = 26.1 kN on each metre, and it acts a third of 1.33 m above the floor
M = 26.1 kN × (1.33 m)/3 = 11.6 kN·m on each metre, so upright bars on the wet side`],
["b",`the ring pull is largest above that, 4 m − 1.33 m = 2.67 m below the water level
T = γ_w × depth × D/2 = (9.81 kN/m³ × 2.67 m × 10 m)/2 = 131 kN instead of 196 kN`],
["v",`In a rectangular tank there's no ring. Its walls bend like slabs, and pull on each other at the corners. A long wall works as a cantilever from the floor, a short one spans between the long walls. For example 3 m of water: the long wall gets M = γ_w h³/6 = 9.81 × 27/6 = 44 kN·m on each metre at its foot, as in a retaining wall. If the tank is less than twice as long as wide, all four walls bend sideways as a frame, down to the lowest quarter.`],
["h",`How do I make concrete that doesn't let water through?`],
["v",`At least M30, with a water–cement ratio of no more than 0.45 and at least 320 kg of cement in each m³. Pour without a break if you can. If you have to stop, put a water bar in the joint. Cure it for two weeks. Then fill it slowly and watch the level for seven days.`],
["t",`<table><caption>Rules of IS 3370</caption><thead><tr><th>What</th><th>Value</th></tr></thead><tbody><tr><td>Concrete</td><td>at least M30, 320 to 400 kg cement, water not above 0.45</td></tr><tr><td>Cover</td><td>45 mm on the wet side</td></tr><tr><td>Cracks</td><td>not above 0.2 mm</td></tr><tr><td>Allowed pull in the concrete, M25</td><td>1.3 straight, 1.8 N/mm² in bending</td></tr><tr><td>Allowed pull in the concrete, M30</td><td>1.5 straight, 2.0 N/mm² in bending</td></tr><tr><td>Allowed stress in the steel</td><td>Fe250: 115, ribbed bars: 130 N/mm²</td></tr><tr><td>Walls above 200 mm</td><td>two layers of steel, one on each face</td></tr><tr><td>First filling</td><td>not more than 1 m in a day</td></tr><tr><td>Curing</td><td>at least 14 days</td></tr></tbody></table>`],
["v",`Calculate it full and empty. Full, it's heavy in an earthquake. Empty, the wind can move it, and if it stands in wet ground, the ground water can lift it out.`],
["v",`The thickness must satisfy this, because the steel helps to carry the pull:`],
["b",`T/[1000 t + (m − 1) A_st] ≤ allowed pull`],
["d",`What can be done with this old one?`],
["v",`Empty it, open the cracks a little, fill them with resin, and coat the inside. Very fine cracks sometimes close by themselves, because the water leaves lime in them. But these have been running for years.`],
["h",`And the tanks that stand on columns?`],
["d",`The big ones have a strange shape, with a cone below. Is that only for looks?`],
["v",`It's clever. The round floor in the middle pushes outward like an arch. The slanting part around it pushes inward. If you choose the sizes well, the two cancel, and the ring beam between them has almost nothing to do. It's called an Intze tank.`]
]);
NAGAR.sheet(8,8,[[`Hoop tension`,`T = γ_w H D/2`],[`Steel in the ring`,`A_st = T/σ_st`],[`Concrete tension check`,`σ = T/[1000t + (m − 1) A_st]`,`T in N for each metre of wall, t in mm, A_st in mm²`]],[`Round tank`,0,1,2,`Rules`,[0]]);
NAGAR.scene(8,8,{
talk:[
["n",`Damp streaks run down the side of the round tank on the hill. White lines of salt mark the cracks.`],
["d",`Bhagavān, the tank has stood for thirty years. Nothing has broken. But it loses a little water every day. Would you call that a failure?`],
["v",`For a house, such fine cracks would be nothing. For a tank, they are. It has one job, to keep the water in.`],
["d",`And the water that comes out passes by the steel on its way.`],
["v",`Yes. So the leak of today is the rust of tomorrow. A tank has to be designed more carefully than a house.`]
],
feeling:`<p>Water pulls the wall of a round tank around like a hoop, with γwHD/2 for each metre of height. A tank must not leak, so the steel is kept at a low stress and the concrete is made thick and dense enough not to crack. Where the wall is fixed to the floor, it also bends and needs upright steel.</p>`,
voice:{who:`The tank on the hill speaks`,text:`<p>I have not fallen, I have not burst,<br>I only weep a little, so.<br>A hundred homes I keep from thirst,<br>but some of it I must let go.</p><p>You built me strong enough to stand,<br>but not so tight as water needs.<br>A finer mix, a closer hand<br>with steel, and I'd not shed these beads.</p>`},
mistakes:[`People take 0.87f<sub>y</sub>, as in a house. The rings wouldn't break, but the steel would stretch three times as much and the tank would leak.`],
why:[`It's the same as in a thin pipe: pressure times diameter, divided by two.`,`At a low stress the steel stretches little, so the cracks stay fine.`,`Dense concrete lets less water through. IS 3370 asks for at least M30.`,`The floor keeps the wall from moving outward, so the wall bends there and is also pulled around.`,`The dome pushes outward and the cone pushes inward, so the ring beam between them is relieved.`,`The more the steel is stretched, the wider the cracks are.`]
});
NAGAR.lesson(8,9,[
["h",`How much does a lintel carry?`],
["v",`Only the bricks inside the yellow triangle of [[archtri]]. Its sides rise at about 60°. The door is 1.5 m wide, and the wall 230 mm thick.`],
["g",FIG.archtri,`The wall carries itself around the door. Only the triangle rests on the lintel.`],
["b",`height = side × sin 60° = 1.5 m × 0.866 = 1.30 m`],
["b",`area of the triangle = ½ × 1.5 m × 1.30 m = 0.975 m²`],
["b",`weight = area × thickness × unit weight of bricks
= 0.975 m² × 0.23 m × 19 kN/m³ = 4.26 kN`],
["d",`That's only as much as five or six people. I'd have designed it for the whole wall.`],
["v",`Then you'd have wasted steel. The moment of a triangular load is W L/6.`],
["v",`You can see why in [[tri89]]. Cut the lintel in the middle. The left support pushes up with W/2, at the distance L/2. The left half of the triangle weighs W/2 as well, and its middle is only L/6 away from the cut, a third of its length.`],
["g",FIG.tri89,`The triangle on the lintel. Left of the cut there are only two forces, the support and half of the load.`],
["b",`M = W/2 × L/2 − W/2 × L/6 = W L (1/4 − 1/12) = W L/6`],
["b",`M = W L/6 = (4.26 kN × 1.5 m)/6 = 1.06 kN·m`],
["d",`Then I can finish it. That's the beam from the second chapter, only very small.`],
["b",`M_u = 1.5 × 1.06 kN·m = 1.59 kN·m
lintel 230 × 150 mm, d = 120 mm, M20, Fe415: A_st = 38 mm²
least steel = 0.85 b d/f_y = (0.85 N/mm² × 230 mm × 120 mm)/(415 N/mm²) = 57 mm²
two bars of 8 mm have 100 mm², enough`],
["d",`Is it always allowed to count on this arch?`],
["v",`No. Try the first part of [[brickarch]] and make the door wider. The triangle grows upward, and at some width the wall isn't high enough for it. It needs enough wall above, at least as high as the triangle and a bit more. And it needs wall on both sides, because an arch pushes outward. If the door is right at the corner of the house, there's nothing to push against. And if a floor slab rests on the wall just above the door, add its load.`],
["t",`<table><caption>How much wall a lintel carries (L = its span, h = height of the triangle)</caption><thead><tr><th>Wall above</th><th>Walls beside the door</th><th>Count</th></tr></thead><tbody><tr><td>at least 1.25 h</td><td>at least L/2 on both sides</td><td>the triangle</td></tr><tr><td>less than 1.25 h</td><td>at least L/2 on both sides</td><td>all bricks above, as an even load</td></tr><tr><td>at least 1.25 h</td><td>one side is too short</td><td>a block as high as L or as the wall, the lower one</td></tr><tr><td>any</td><td>both sides too short</td><td>all bricks above</td></tr></tbody></table>`],
["v",`The sides of the triangle rise at 45° in good brickwork and at 60° in poor. If there's a window or a slab inside the triangle, its load comes on the lintel as well.`],
["v",`From class: a door of 2 m, 1 m of wall on each side, 1.65 m of wall above. The span is 2.32 m, so 1 m is less than half of it. All bricks count.`],
["b",`the wall: 22 kN/m³ × 1.65 m × 0.23 m = 8.35 kN/m
the lintel, 0.35 m deep: 25 kN/m³ × 0.35 m × 0.23 m = 2.01 kN/m`],
["b",`w_u = 1.5 × (8.35 kN/m + 2.01 kN/m) = 15.5 kN/m`],
["b",`M_u = w_u L²/8 = (15.5 kN/m × (2.324 m)²)/8 = 10.5 kN·m`],
["h",`How thick must a brick wall be?`],
["d",`These houses have walls of one brick, 230 mm. Is that enough?`],
["v",`A wall can buckle like a column. So compare its height with its thickness. If it's held by concrete slabs at the top and bottom, three quarters of the height count.`],
["b",`effective height = 0.75 × height = 0.75 × 3.2 m = 2.4 m
effective height/thickness = (2.4 m)/(0.23 m) = 10.4, and the code allows 27`],
["d",`Far below. And a wall of half a brick, 115 mm?`],
["b",`effective height/thickness = (2.4 m)/(0.115 m) = 20.9`],
["d",`Also below 27. So could it carry a floor?`],
["v",`The higher this number, the less stress you may use. At 10 it's about 0.89 of the full value, and at 20 about 0.6. And a thin wall is easily loaded off-centre. So use it only inside, to divide rooms.`],
["t",`<table><caption>Effective height of a wall</caption><thead><tr><th>Held how?</th><th>Share of H</th></tr></thead><tbody><tr><td>concrete floor at top and bottom</td><td>0.75</td></tr><tr><td>concrete at one end, timber at the other</td><td>0.85</td></tr><tr><td>timber at both ends, tied to the wall</td><td>1.00</td></tr><tr><td>held only at the bottom, like a garden wall</td><td>1.50</td></tr></tbody></table>`],
["t",`<table><caption>Effective length of a wall</caption><thead><tr><th>Held how?</th><th>Share of L</th></tr></thead><tbody><tr><td>goes on beyond cross walls on both sides</td><td>0.8</td></tr><tr><td>goes on at one side, ends at a cross wall at the other</td><td>0.9</td></tr><tr><td>ends at cross walls</td><td>1.0</td></tr><tr><td>one end free, the other goes on</td><td>1.5</td></tr><tr><td>one end free, the other ends at a cross wall</td><td>2.0</td></tr></tbody></table>`],
["v",`Take the smaller of height/thickness and length/thickness. It may be 27 with cement mortar. With lime mortar it's 20 up to two floors, and 13 above that. For a brick column it's 12, and there you take the larger of the two.`],
["h",`What gives a wall its strength?`],
["d",`If I use better bricks, does the wall become stronger in the same measure?`],
["v",`Not quite. The wall is weaker than its bricks, because the mortar between them is squeezed out sideways and pulls the bricks apart. Good thin joints are as important as good bricks. Fat joints make a weak wall.`],
["v",`The allowed stress comes from a table for the brick and the mortar, times three factors: one for slenderness, one for small areas, one for the shape of the brick. For bricks of 10 N/mm² in good mortar it begins at about 1 N/mm², 0.96 in mortar M1.`],
["v",`Now you can finish the wall of the row houses. For 10.4 the first factor is about 0.88, between 0.89 for 10 and 0.84 for 12. The wall is large enough that the second factor is 1. The third one is 1 as well if you want to be safe:`],
["b",`allowed stress = 0.96 N/mm² × 0.88 × 1 × 1 = 0.84 N/mm²`],
["b",`allowed load on 1 m of wall = stress × area = 0.84 N/mm² × 1000 mm × 230 mm = 193 000 N = 193 kN`],
["d",`And how much does really stand on it?`],
["v",`In such a house perhaps 60 kN on each metre at the ground floor. So the bricks are far from their limit. What endangers this wall is a push from the side.`],
["b",`sideways, along the wall: 0.1 + f_d/6, but not above 0.5 N/mm²`],
["v",`f_d is the pressure from the dead load. So a wall that's pressed from above also holds better against a push from the side.`],
["t",`<table><caption>Words for walls</caption><thead><tr><th>Word</th><th>Meaning</th></tr></thead><tbody><tr><td>Load-bearing wall</td><td>carries floors</td></tr><tr><td>Partition</td><td>only divides a room</td></tr><tr><td>Panel wall</td><td>fills a frame, held at every floor</td></tr><tr><td>Curtain wall</td><td>hangs outside, carries only wind</td></tr><tr><td>Shear wall</td><td>takes sideways forces along its length</td></tr><tr><td>Cavity wall</td><td>two leaves with a gap, tied together. Keeps rain and heat out</td></tr><tr><td>Faced wall</td><td>two materials bonded so that both carry</td></tr><tr><td>Veneered wall</td><td>the facing is only for looks</td></tr><tr><td>Pier</td><td>thicker part of a wall</td></tr><tr><td>Buttress</td><td>pier that gets thinner upward, against a push</td></tr><tr><td>Column</td><td>no wider than 4 times its thickness</td></tr><tr><td>Bed block</td><td>hard block that spreads a heavy load. The load spreads at 30° from the upright</td></tr></tbody></table>`],
["h",`What happens in an earthquake?`],
["v",`A wall is strong along its length and weak across it. Push a standing playing card from the front and it falls. Push it at its edge and it stands.`],
["d",`So in a house, the walls that the ground pushes from the front fall out. Unless they're tied to the others at the corners!`],
["v",`That's what the bands are for. A thin ring of concrete with two bars runs around all walls without a break, at the plinth, above the doors, and below the roof. Then the house holds together like a box with a string around it. Compare the two houses in [[bands]].`],
["g",FIG.bands,`A house without bands and one with them.`],
["d",`Two bars and 75 mm of concrete. It costs almost nothing, and it decides whether a family survives.`],
["v",`In the second part of [[brickarch]] you can watch both houses being shaken. Look at the corners first. That's where the left one opens.`],
["v",`The band above the doors is the most important. It also replaces all the lintels. And use upright bars at the corners and beside the doors.`],
["s",`brickarch`,`The triangle above a door of any width. Then two houses in an earthquake.`]
]);
NAGAR.sheet(8,9,[[`Wall on a lintel`,`W = ½ L (L sin 60°) t γ`],[`Moment`,`M = WL/6`],[`Slenderness`,`SR = h_ef/t_ef, at most 27`]],[`Lintel`,0,1,[0],`Slenderness of a wall`,2,[1],[2]]);
NAGAR.scene(8,9,{
talk:[
["n",`Above a door in the row houses, cracks climb from both corners and meet in a point. The wooden lintel below them has rotted.`],
["d",`Bhagavān, the cracks have drawn a triangle, as neatly as with a ruler. The lintel has almost no strength left. Why has only this triangle come down a little, and not the whole wall above it?`],
["v",`Because the rest of the wall doesn't need the lintel. The bricks lean on each other and carry themselves over the door.`],
["d",`Like an arch? But nobody built an arch here.`],
["v",`The wall made one by itself. Every good brick wall can do that. And it tells you how strong a lintel really has to be.`]
],
feeling:`<p>Above an opening, a brick wall carries itself like an arch. Only the bricks in a triangle with sides of about 60° rest on the lintel. A wall can buckle, so its effective height divided by its thickness is limited to 27. Concrete bands around the house hold the walls together in an earthquake.</p>`,
voice:{who:`The bricks above the door speak`,text:`<p>When your old lintel turned to dust,<br>we leaned our heads and held our own.<br>Just those few bricks that had to trust<br>the wood came down, and they alone.</p><p>We drew the shape for you to learn<br>how much a doorway has to bear.<br>Now tie us round at every turn,<br>for when earth shakes, it doesn't spare.</p>`},
mistakes:[`People use WL/8. That belongs to an even load. Here most of the bricks lie in the middle, so the moment is a third larger.`,`People divide the whole height by the thickness. That's on the safe side, but in the exam it's the wrong answer.`],
why:[`The rest of the wall forms an arch and carries itself to both sides.`,`The load is largest in the middle, so the moment is larger than for an even load, WL/8.`,`With slabs at the top and bottom, the wall can't turn there, so it acts as if it were shorter.`,`Above 27 the wall could buckle.`,`Its top is free, so it bends more easily and counts as longer.`,`The band holds the four walls together, so none of them can fall out alone.`]
});
NAGAR.lesson(8,10,[
["h",`How can pressing make something stronger?`],
["v",`Take a row of ten books. Press them together between your hands and lift them. They hold like a beam. Let go a little, and they fall.`],
["d",`And if I press harder at the bottom than at the top?`],
["v",`Then they can carry even more, because the bottom is where they'd open. So the wires are placed low. Try it in the first part of [[pressbooks]]. Press less and less, until the row falls.`],
["s",`pressbooks`,`The row of books, and our girder with the stresses at its middle.`],
["g",FIG.prestress,`Stress distribution at mid-span. Pressing, own weight and traffic, added up at the middle of the girder.`],
["v",`These are stress distributions. In [[prestress]] the height of the girder runs upwards and the stress sideways. You add them one by one.`],
["h",`How does it work in numbers?`],
["v",`The girder is 300 × 600 mm. The wires pull with 1000 kN, 150 mm below the middle.`],
["b",`area: A = 300 mm × 600 mm = 180 000 mm²
Z = b D²/6 = (300 mm × (600 mm)²)/6 = 18 × 10⁶ mm³`],
["b",`pressing: P/A = (1 000 000 N)/(180 000 mm²) = 5.56 N/mm²`],
["b",`because the wires lie e = 150 mm off the middle, they also bend the girder: P e/Z = (1 000 000 N × 150 mm)/(18 × 10⁶ mm³) = 8.33 N/mm²`],
["d",`At the bottom that makes 5.56 + 8.33 = 13.9 N/mm², pressed. At the top it's 5.56 − 8.33 = −2.8 N/mm². That's a pull!`],
["v",`But the girder has its own weight. As soon as it's pressed, it lifts itself in the middle, and its weight bends it down again. The girder is 10 m long.`],
["b",`own weight = 0.3 m × 0.6 m × 25 kN/m³ = 4.5 kN/m
M = (4.5 kN/m × (10 m)²)/8 = 56.25 kN·m
M/Z = (56.25 × 10⁶ N·mm)/(18 × 10⁶ mm³) = 3.125 N/mm²`],
["b",`stress = P/A ± P e/Z ± M/Z
top: 5.556 − 8.333 + 3.125 = 0.35 N/mm²
bottom: 5.556 + 8.333 − 3.125 = 10.76 N/mm²`],
["b",`traffic of 10 kN/m: M = (10 kN/m × (10 m)²)/8 = 125 kN·m
M/Z = (125 × 10⁶ N·mm)/(18 × 10⁶ mm³) = 6.94 N/mm²`],
["b",`with traffic, top: 0.35 + 6.94 = 7.29 N/mm²
bottom: 10.76 − 6.94 = 3.82 N/mm²`],
["v",`These are the numbers in [[prestress]], from left to right. In the second part of [[pressbooks]] you see them change while the lorry drives on.`],
["d",`All four numbers are positive. So there's never any pull, with or without traffic.`],
["v",`And that's why there are two moments to check. When it's just been pressed and is still empty, and when it's full. A girder can fail because it isn't loaded.`],
["t",`<table><caption>How much pull do you allow?</caption><thead><tr><th>Name</th><th>Meaning</th></tr></thead><tbody><tr><td>Full</td><td>no pull at all in daily use</td></tr><tr><td>Limited</td><td>a little pull, but no cracks</td></tr><tr><td>Partial</td><td>fine cracks, and ordinary bars take the pull</td></tr></tbody></table>`],
["v",`When does it crack? When the pull at the bottom reaches 0.7 √f_ck. The moment must first use up the pressure P/A + P e/Z there and then this pull. Multiply all three by Z:`],
["b",`M_cr = f_cr Z + P Z/A + P e`],
["b",`our girder in M40: f_cr = 0.7 √40 = 4.43 N/mm² = 4430 kN/m²
Z = 0.018 m³, A = 0.18 m², P = 1000 kN, e = 0.15 m`],
["b",`f_cr Z = 4430 kN/m² × 0.018 m³ = 80 kN·m
P Z/A = (1000 kN × 0.018 m³)/(0.18 m²) = 100 kN·m
P e = 1000 kN × 0.15 m = 150 kN·m`],
["b",`M_cr = 80 + 100 + 150 = 330 kN·m`],
["b",`weight and traffic together: 56 kN·m + 125 kN·m = 181 kN·m
load factor against cracks = (330 kN·m)/(181 kN·m) = 1.8`],
["v",`There's another picture. In the middle of the girder the pull P in the wire and the push in the concrete form a pair. When a load comes, the wire's force hardly changes, but the push moves up by M/P. The line of the push is called the pressure line or C-line.`],
["b",`how far it moves: M/P = (181 kN·m)/(1000 kN) = 0.181 m above the wire
the wire lies 0.15 m below the middle, so the push acts 0.181 m − 0.15 m = 0.031 m above the middle
the middle third reaches up to D/6 = (0.6 m)/6 = 0.1 m, so nothing is pulled`],
["h",`Can I look at it in another way?`],
["v",`If the wire hangs in a curve, it wants to become straight. So it pushes the concrete up along its whole length, like a bow.`],
["b",`w = 8 P e/L² = (8 × 1000 kN × 0.15 m)/(10 m)² = 12 kN/m`],
["d",`The girder weighs 4.5 kN/m and the traffic 10 kN/m. So the wire carries 12 of the 14.5 kN/m! The concrete only has to deal with the rest.`],
["v",`This is called load balancing. The formula comes from the simple beam: the even load w makes the moment w L²/8 in the middle, and the wire makes P e there. Set them equal. For many engineers it's the clearest way to think about it.`],
["t",`<table><caption>Which shape balances which load</caption><thead><tr><th>Wire</th><th>Pushes up with</th><th>Balances</th></tr></thead><tbody><tr><td>Straight, at the middle</td><td>nothing</td><td>no load, only presses</td></tr><tr><td>Straight, below the middle</td><td>a constant moment P e</td><td>no load exactly</td></tr><tr><td>Bent once in the middle, dip e</td><td>2 P sin θ = 4 P e/L at the bend</td><td>one load in the middle</td></tr><tr><td>Parabola, dip e</td><td>8 P e/L² on each metre</td><td>an even load</td></tr></tbody></table>`],
["v",`[[tendon810]] shows how such wires push.`],
["g",FIG.tendon810,`Tendon profiles. Three wires and what they do to the girder.`],
["v",`Turn it round, and you get the e for a given load. From GATE 2017: a span of 8 m, 30 kN/m and P = 1600 kN.`],
["b",`e = w L²/(8 P) = (30 kN/m × (8 m)²)/(8 × 1600 kN) = 0.15 m`],
["d",`So the wire should have the shape of the moment diagram, upside down.`],
["v",`Exactly. Such a wire is called concordant, and in a continuous girder it causes no extra reactions.`],
["h",`Why was this invented so late?`],
["d",`The idea is simple. Why didn't people do it a hundred and fifty years ago?`],
["v",`They tried, with ordinary steel, and after a few months the pressure was gone. Concrete shrinks and creeps, so it gets shorter. The steel gets shorter with it, and its pull disappears.`],
["v",`Say each metre of concrete gets 0.8 mm shorter over the years. That's a strain of 0.0008.`],
["b",`loss = E × lost strain = 200 000 N/mm² × 0.0008 = 160 N/mm²`],
["v",`Ordinary steel can be stretched to about 200 N/mm², very strong steel to 1200 N/mm².`],
["b",`ordinary steel: 200 − 160 = 40 N/mm² are left
very strong steel: 1200 − 160 = 1040 N/mm² are left`],
["d",`So the loss is the same, but the strong steel can afford it.`],
["v",`Eugène Freyssinet understood this around 1930. Only then did it work.`],
["h",`What is lost along the way?`],
["v",`When the concrete is pressed, it gets shorter at once. It creeps and shrinks later. The steel itself relaxes a little. If the wires are pulled through a curved tube, there's friction. And at the ends, the wedges slip by a few millimetres. In all about 15 to 25 %.`],
["t",`<table><caption>Losses, one by one</caption><thead><tr><th>Loss</th><th>Formula</th><th>Stretched first</th><th>Stretched later</th></tr></thead><tbody><tr><td>Friction in the tube</td><td>P (μ α + k x)</td><td>no</td><td>yes</td></tr><tr><td>Slip of the wedges</td><td>E_s × slip/L</td><td>no</td><td>yes</td></tr><tr><td>Concrete shortens at once</td><td>m f_c</td><td>yes</td><td>only if the wires are pulled one after the other</td></tr><tr><td>Creep</td><td>θ m f_c</td><td>yes</td><td>yes</td></tr><tr><td>Shrinkage</td><td>ε E_s</td><td>0.0003</td><td>0.0002/log(t + 2), t in days</td></tr><tr><td>Steel relaxes</td><td>2 to 5 %</td><td>yes</td><td>yes</td></tr></tbody></table>`],
["v",`f_c is the stress in the concrete beside the wire. GATE 2010: 120 × 200 mm, 150 kN at 20 mm below the middle, m = 7, 800 N/mm² in the steel:`],
["b",`A = 120 mm × 200 mm = 24 000 mm²
I = (120 mm × (200 mm)³)/12 = 80 × 10⁶ mm⁴`],
["b",`f_c = P/A + P e²/I
P/A = (150 000 N)/(24 000 mm²) = 6.25 N/mm²
P e²/I = (150 000 N × (20 mm)²)/(80 × 10⁶ mm⁴) = 0.75 N/mm²
f_c = 6.25 + 0.75 = 7 N/mm²`],
["b",`loss = m f_c = 7 × 7 N/mm² = 49 N/mm²
share = (49 N/mm²)/(800 N/mm²) = 0.061 = 6.1 %`],
["v",`GATE 2020, friction: 15 m long, a dip of 120 mm, μ = 0.35, k = 0.0015, pulled from one end. The k is for each metre. The direction changes by α = 8 × (dip)/(length) = 8 × 0.12/15 = 0.064 radians:`],
["b",`loss = μ α + k x = 0.35 × 0.064 + 0.0015 per metre × 15 m = 0.045 = 4.5 %`],
["v",`If three wires are pulled one after the other, the last one loses nothing, and the first is shortened twice. So on average they lose as much as one wire causes.`],
["b",`shrinkage of wires stretched later: strain = 0.0002/log₁₀(t + 2), t is the age of the concrete in days (IS 1343)
t = 28 days: strain = 0.0002/log 30 = 0.000135
loss = 200 000 N/mm² × 0.000135 = 27 N/mm²`],
["d",`In my class notes there's ln in that formula. Then it would be 12 N/mm².`],
["v",`The code means the logarithm to the base 10. With ln the loss comes out much too small.`],
["d",`So I have to start with more than I need.`],
["h",`What's the difference between the two methods?`],
["v",`You can see the jack that pulls the wires in [[Mxk0t6E-46I]], and both methods with models in [[D4LjkuyE-yg]].`],
["y",`Mxk0t6E-46I`,`The wires of a real girder are pulled with a jack (36 seconds).`],
["y",`D4LjkuyE-yg`,`How prestressing works, explained with models (11 minutes).`],
["v",`In a factory, the wires are stretched first and the concrete is poured around them. When it's hard, the wires are cut. This is pre-tensioning. On a site, you leave tubes in the concrete and pull the wires through them afterwards. This is post-tensioning. [[g-tubes]] shows such tubes before the concrete comes. In [[g-tendons]] the wires come out at the end, and in [[g-stressjack]] a jack pulls them. Then the tubes are filled with mortar.`],
["p",`g-tubes`,`A floor slab before the concrete is poured. The green tubes hold the wires that are stretched later.`],
["p",`g-tendons`,`The end of a concrete part. The twisted steel wires come out of their holes.`],
["p",`g-stressjack`,`A jack pulls the wires at the end of a bridge, Ashdod 1958.`],
["d",`And here a tube wasn't filled properly, so water got in.`],
["v",`Yes. A wire that's stretched so hard rusts faster, and it breaks without warning. In ordinary concrete a rusty bar is a nuisance. Here it's a danger. This girder has to be checked before the next lorry crosses.`],
["t",`<table><caption>The two ways</caption><thead><tr><th>Question</th><th>Stretched first (pre-tensioned)</th><th>Stretched later (post-tensioned)</th></tr></thead><tbody><tr><td>Where</td><td>factory, long rows of poles, sleepers, small beams (Hoyer)</td><td>on the site, long and heavy girders</td></tr><tr><td>Lowest grade</td><td>M40</td><td>M30</td></tr><tr><td>How the force enters</td><td>through bond, over the transmission length at each end</td><td>through a steel plate at each end</td></tr><tr><td>Danger</td><td>slip near the ends</td><td>the end block splits, so it needs extra stirrups there</td></tr><tr><td>Total loss</td><td>larger, about 18 to 22 %</td><td>smaller, about 14 to 16 %</td></tr></tbody></table>`],
["t",`<table><caption>Systems for pulling</caption><thead><tr><th>System</th><th>Wires</th><th>Held by</th></tr></thead><tbody><tr><td>Freyssinet (France)</td><td>bundle of wires</td><td>a cone pressed into a ring</td></tr><tr><td>Gifford–Udall (Britain)</td><td>single wires</td><td>small split cones</td></tr><tr><td>Lee–McCall</td><td>thick bars</td><td>a nut on a thread</td></tr><tr><td>Magnel–Blaton (Belgium)</td><td>wires in rows</td><td>flat wedges between plates</td></tr></tbody></table>`],
["h",`How large must the girder be?`],
["v",`The change of the load, and not the whole load, decides. Four new letters: η is the share of the force that's left after the losses. M_d is the moment of the own weight and M_L that of the traffic. f_cc is the push and f_ct the pull that the concrete may get.`],
["v",`Look at the bottom of the girder. When the wires are released, it's pressed the most, and it may reach f_cc. Later a share of the force is lost, and the traffic takes away M_L/Z. Then it may be pulled by f_ct at most. So:`],
["b",`at the start: P/A + P e/Z − M_d/Z = f_cc
at the end: η (P/A + P e/Z) − (M_d + M_L)/Z = −f_ct`],
["b",`put the first into the second: η (f_cc + M_d/Z) − (M_d + M_L)/Z = −f_ct
so η f_cc + f_ct = [M_d (1 − η) + M_L]/Z`],
["v",`So this is what Z needs. The own weight counts only with the small share 1 − η, because you can balance it by placing the wire lower:`],
["b",`Z ≥ [M_d (1 − η) + M_L]/(η f_cc + f_ct)`],
["v",`From class: a span of 12 m, 250 mm wide, traffic of 25 kN/m, η = 0.8, f_cc = 17 N/mm² and f_ct = 1.4 N/mm². The own weight needs a depth, so guess D = 0.87 m first.`],
["b",`M_L = (25 kN/m × (12 m)²)/8 = 450 kN·m`],
["b",`own weight = 0.25 m × 0.87 m × 25 kN/m³ = 5.44 kN/m
M_d = (5.44 kN/m × (12 m)²)/8 = 98 kN·m`],
["b",`M_d (1 − η) + M_L = 98 kN·m × 0.2 + 450 kN·m = 470 kN·m = 470 × 10⁶ N·mm`],
["b",`η f_cc + f_ct = 0.8 × 17 N/mm² + 1.4 N/mm² = 15 N/mm²`],
["b",`Z = (470 × 10⁶ N·mm)/(15 N/mm²) = 31.3 × 10⁶ mm³`],
["b",`Z = b D²/6, so D = √(6 Z/b) = √((6 × 31.3 × 10⁶ mm³)/(250 mm)) = 867 mm. The guess was right, and we take 900 mm.`],
["v",`Now the force. With 900 mm: A = 0.225 m², Z = 0.03375 m³ and M_d = 101 kN·m. At the bottom, the stress from the wires must lie between two limits:`],
["b",`stress from all loads = (101 + 450) kN·m/(0.03375 m³) = 16 330 kN/m² = 16.3 N/mm²`],
["b",`at the end: 0.8 (P/A + P e/Z) ≥ 16.3 N/mm² − 1.4 N/mm² = 14.9 N/mm², so P/A + P e/Z ≥ (14.9 N/mm²)/0.8 = 18.7 N/mm²`],
["b",`stress from the own weight = (101 kN·m)/(0.03375 m³) = 2990 kN/m² = 3.0 N/mm²
at the start: P/A + P e/Z ≤ 17 N/mm² + 3.0 N/mm² = 20.0 N/mm²`],
["b",`choose P = 2000 kN: P/A = (2000 kN)/(0.225 m²) = 8890 kN/m² = 8.89 N/mm²`],
["b",`so P e/Z lies between 18.7 − 8.89 = 9.8 N/mm² and 20.0 − 8.89 = 11.1 N/mm²`],
["b",`1 mm of e gives P/Z = (2 000 000 N)/(33.75 × 10⁶ mm³) = 0.0593 N/mm²
so e lies between 9.8/0.0593 = 165 mm and 11.1/0.0593 = 187 mm, take 175 mm`]
]);
NAGAR.sheet(8,10,[[`Fibre stress`,`f = P/A ± P e/Z ∓ M/Z`],[`Moment at the first crack`,`M_cr = f_cr Z + P Z/A + P e`],[`Smallest section`,`Z ≥ [M_d (1 − η) + M_L]/(η f_cc + f_ct)`],[`At the start`,`P/A + P e/Z − M_d/Z = f_cc`],[`At the end`,`η (P/A + P e/Z) − (M_d + M_L)/Z = −f_ct`],[`Load balancing`,`w = 8Pe/L²`],[`Wire bent once in the middle`,`2 P sin θ = 4 P e/L`],[`Shape of a parabolic wire`,`y = 4 e x (L − x)/L²`],[`Concrete beside the wires`,`f_c = P/A + P e²/I`],[`Elastic shortening`,`Δf = m f_c`],[`Friction`,`P_x = P_0 e^(−(μα + kx))`],[`Change of direction`,`α = 8 × dip/length`],[`Slip of the wedges`,`loss = E_s × slip/L`],[`Creep`,`loss = θ m f_c`],[`Shrinkage`,`loss = ε E_s<br>stretched first: ε = 0.0003`],[`Shrinkage, stretched later`,`strain = 0.0002/log₁₀(t + 2), t in days`]],[`Stress and moment`,0,1,2,3,4,`Shape of the wire`,5,6,7,[1],`Losses`,8,9,10,11,12,13,14,15,[2],`Kinds`,[0],[3],[4]]);
NAGAR.scene(8,10,{
talk:[
["n",`They stand in the cool shade under the canal bridge. A line of rust runs along the bottom of one girder.`],
["d",`Bhagavān, this girder is longer than the beam in the market and much thinner. It carries lorries, and the market beam couldn't even carry its own roof. What's different about it?`],
["v",`It was pressed together before the first lorry came. Inside are strong steel wires that were stretched and then let go. They pull the two ends together the whole time.`],
["d",`So when a lorry comes and tries to stretch the bottom, the concrete there is only pressed a little less?`],
["v",`That's the whole idea. The concrete never gets pulled, so it never cracks.`]
],
feeling:`<p>In prestressed concrete, strong stretched wires press the concrete together before it's loaded. Traffic only takes away part of this pressure, so the concrete is never pulled and doesn't crack. Only very strong steel works, because creep and shrinkage take away about the same amount from any steel. Check the girder both when it's empty and when it's full.</p>`,
voice:{who:`The girder speaks`,text:`<p>Before I ever felt a wheel<br>they squeezed me hard from end to end.<br>That's why I'm slim, and why I feel<br>no pull, though forty tonnes may bend.</p><p>But water found my wire one night<br>where someone left a hollow space.<br>A wire gives way, then I'm not right.<br>Go fill the gaps, and close the place.</p>`},
mistakes:[`People leave out the own weight when the wires are released. Then the top seems to be pulled with 2.8 N/mm². But the girder lifts itself as soon as it's pressed, so its weight acts from the first moment.`,`People forget to square the span. Then 120 kN/m comes out, ten times too much.`,`People also subtract (a) for a single wire that's pulled later. But while the jack pulls, the concrete is already getting shorter, so nothing is lost afterwards.`],
why:[`In pre-tensioning there are no wedges at the ends that could slip.`,`A curved wire under tension pushes evenly towards the inside of the curve.`,`The concrete gets shorter by about 0.0008. In ordinary steel that's nearly all of its stretch.`,`When the wires are cut, the concrete gets shorter and the steel with it. The same strain in steel is m times the stress.`,`The wire rubs on the tube where it's curved, and also where the tube isn't quite straight.`,`If the resultant stays in the middle third, the whole section is pressed.`]
});
NAGAR.lesson(8,11,[
["h",`Where does the force come from?`],
["d",`In an earthquake nobody pushes the building. It's the ground that moves. So where is the force?`],
["v",`Stand in a bus. When it starts suddenly, you're thrown back. Nobody pushed you. Your feet went with the bus, and your body wanted to stay. The building feels the same. The ground pulls its feet away, and the columns have to drag the floors along.`],
["v",`You can watch it in the first part of [[quakes]]. Look at the feet of the building first and then at its roof.`],
["d",`So a heavier building feels more force. Then light roofs are better!`],
["v",`Much better. The force is a share of the weight.`],
["b",`VB = Ah × W`],
["b",`Ah = (Z/2) × (I/R) × (Sa/g)`],
["v",`Z tells you how strongly the ground may shake in your region: 0.10 in zone II up to 0.36 in zone V. I is for importance, 1.5 for schools and hospitals. Sa/g tells how strongly the building answers, which depends on its own rhythm and on the soil. And R we'll come to.`],
["t",`<table><caption>Zones of IS 1893 (2016)</caption><thead><tr><th>Zone</th><th>II</th><th>III</th><th>IV</th><th>V</th></tr></thead><tbody><tr><td>Z</td><td>0.10</td><td>0.16</td><td>0.24</td><td>0.36</td></tr></tbody></table>`],
["v",`The old zone I was joined to zone II. An earthquake begins when two plates of the earth's crust that have been stuck for years slip suddenly. India's plate still pushes north by about 5 cm a year.`],
["h",`What does the building's rhythm do?`],
["g",FIG.spectrum,`Design response spectrum (acceleration spectrum). How strongly a building answers, depending on its period and on the soil.`],
["v",`This is the design response spectrum, [[spectrum]]. The period T of the building runs sideways, and S_a/g upwards. There's a level part at 2.5 for short periods, then it falls with 1/T.`],
["d",`A low building is in the flat part at the top. A very tall one is far to the right, where it's less. And on soft soil the flat part is much longer.`],
["v",`For an ordinary frame, there's a simple formula. It isn't derived. People measured how real buildings swing and drew a line through the values. The new school has four floors and is 13.2 m high.`],
["b",`T = 0.075 h^0.75, with h in metres and T in seconds
= 0.075 × 13.2^0.75 = 0.52 s`],
["v",`At 0.52 s we're still on the level part of the spectrum, so Sa/g is 2.5.`],
["v",`The school stands in zone III, so Z = 0.16. A school has I = 1.5, and R is 5. I'll explain R in a moment. All floors together weigh 11 500 kN.`],
["b",`Ah = (Z/2) × (I/R) × (Sa/g)
= (0.16/2) × (1.5/5) × 2.5 = 0.06, so 6 % of the weight`],
["b",`VB = Ah × W = 0.06 × 11 500 kN = 690 kN`],
["h",`What is R?`],
["d",`R is 5. So we divide the real force by 5? That sounds dangerous!`],
["v",`It is, if you don't know what you promise in return. A building that stayed completely undamaged would have to be five times as strong. Nobody could pay for that. So we let it be damaged in a strong earthquake, but in such a way that it doesn't fall. The steel stretches back and forth and uses up the energy.`],
["d",`So R = 5 means, "I promise that this building can bend without breaking."`],
["v",`Yes. If you use 5 and then save on the ties, you've broken that promise.`],
["h",`How is the force shared among the floors?`],
["v",`The higher a floor is, the more it swings. So the force grows with the square of the height.`],
["b",`Q_i = V_B × W_i h_i²/Σ(W h²), W_i is the weight of the floor and h_i its height above the ground`],
["v",`The three floors weigh 3000 kN each and lie at 3.3 m, 6.6 m and 9.9 m. The roof weighs 2500 kN and lies at 13.2 m. First W h² for each:`],
["b",`first floor: 3000 kN × (3.3 m)² = 32 670 kN·m²
second: 3000 kN × (6.6 m)² = 130 680 kN·m²
third: 3000 kN × (9.9 m)² = 294 030 kN·m²
roof: 2500 kN × (13.2 m)² = 435 600 kN·m²
Σ(W h²) = 892 980 kN·m²`],
["v",`Each floor gets its share of the 690 kN:`],
["b",`first floor: 690 kN × 32 670/892 980 = 25 kN
second: 690 kN × 130 680/892 980 = 101 kN
third: 690 kN × 294 030/892 980 = 227 kN
roof: 690 kN × 435 600/892 980 = 337 kN`],
["g",FIG.storey811,`The school with the force on each floor. Added up from the top, they give the shear in each storey.`],
["v",`[[storey811]] shows them. The columns of a floor must carry all the forces above them. So add them up from the roof downwards. At the ground all 690 kN arrive.`],
["d",`The roof gets almost half of it. So a water tank on the roof is the worst thing I can do.`],
["h",`What kills a building?`],
["v",`Think of it as a chain. The weakest place takes all the movement. In this block, that was the open ground floor. This is called a soft storey. Compare the two buildings in [[softst]].`],
["g",FIG.softst,`The same movement, spread over all floors or all in one.`],
["v",`The second part of [[quakes]] shows it moving. How it looks with a real house, you see in [[25hCATGKSbI]]. Watch only the ground floor there.`],
["s",`quakes`,`Where the force comes from, an open ground floor, and the choice between strong and weak columns.`],
["y",`25hCATGKSbI`,`A full-size wooden building with a soft ground floor collapses on a shaking table (1 minute).`],
["d",`If the ground moves by 10 cm and five floors share it, each gets 2 cm. Here one floor had to take all 10 cm.`],
["v",`And no column can do that. So if you need parking below, put in concrete walls from the foundation to the roof.`],
["v",`The second danger is twisting. If the stiff walls are all on one side, the building turns around them. The third is a short column, for example beside a half-height wall. It's stiffer than its neighbours, so it attracts more force and breaks first.`],
["h",`Where should it be damaged?`],
["d",`You said that we choose where it gets damaged. What's the best place?`],
["v",`In the beams, near their ends. If a beam is damaged, it sags, but the floor still hangs there. If a column is damaged, everything above it comes down. So make the columns stronger than the beams that meet them. The third part of [[quakes]] compares both. The red points are the places where the steel yields. IS 13920 asks for 1.4 times.`],
["d",`And near the joints, the ties must be close together, so that the concrete stays inside when it's shaken.`],
["v",`At about a quarter of the beam's depth, or 100 mm. Bend their ends inward by 135°. These are small things. They can't be seen when the house is finished, and they decide who comes out of it.`],
["h",`Is there no way to keep the force out of the building?`],
["v",`There are two paths. One makes the building strong: concrete walls around the lift and the stairs, slanting steel members in the frame, or stiff corners. The other keeps the shaking away.`],
["t",`<table><caption>Two paths</caption><thead><tr><th>Path</th><th>Means</th><th>How it works</th></tr></thead><tbody><tr><td>Hold on</td><td>shear walls</td><td>a wall is very stiff along its length, so it takes most of the force</td></tr><tr><td>Hold on</td><td>bracing</td><td>triangles in the frame</td></tr><tr><td>Hold on</td><td>frame with stiff joints</td><td>beams bend and use up the energy</td></tr><tr><td>Let go</td><td>base isolation</td><td>rubber pads or sliding plates under the columns. The house swings slowly while the ground shakes quickly</td></tr><tr><td>Let go</td><td>dampers</td><td>like in a car, they turn movement into heat</td></tr></tbody></table>`],
["v",`[[g-isolator]] shows such rubber pads below a large old building.`],
["p",`g-isolator`,`Base isolation. The black rubber pads carry the State Capitol of Utah.`],
["v",`Put the walls on both sides alike. If the centre of the masses and the centre of the stiffness aren't in the same place, the building twists. If it has the shape of an L or a T, cut it into simple boxes with a gap between them, wide enough that they don't hit each other.`],
["t",`<table><caption>Codes for this act</caption><thead><tr><th>Code</th><th>For</th></tr></thead><tbody><tr><td>IS 456</td><td>reinforced concrete</td></tr><tr><td>IS 1893</td><td>how large the earthquake force is</td></tr><tr><td>IS 13920</td><td>how to detail bars so that they stretch</td></tr><tr><td>IS 4326</td><td>brick houses in earthquakes</td></tr><tr><td>IS 875, parts 1 to 5</td><td>dead, imposed, wind and snow loads, combinations</td></tr><tr><td>IS 1343</td><td>prestressed concrete</td></tr><tr><td>IS 3370</td><td>water tanks</td></tr><tr><td>IS 1905</td><td>brick walls</td></tr></tbody></table>`],
["d",`So an honest building isn't one that never cracks. It's one that cracks in the right place.`],
["v",`Remember that when you sign a drawing.`]
]);
NAGAR.sheet(8,11,[[`Period`,`T_a = 0.075 h^0.75`,`T_a in s, h in m`],[`Design coefficient`,`A_h = (Z/2)(I/R)(S_a/g)`],[`Base shear`,`V_B = A_h W`],[`Storey force`,`Q_i = V_BW_i h_i²/Σ W_j h_j²`]],[`Earthquake force, in order`,0,1,2,3,[0],[`<table><caption>S_a/g for 5 % damping (IS 1893 Part 1)</caption><thead><tr><th>Ground</th><th>T from 0.10 s</th><th>then, up to T = 4 s</th></tr></thead><tbody><tr><td>Rock, hard soil</td><td>2.5 up to 0.40 s</td><td>1.00/T</td></tr><tr><td>Medium soil</td><td>2.5 up to 0.55 s</td><td>1.36/T</td></tr><tr><td>Soft soil</td><td>2.5 up to 0.67 s</td><td>1.67/T</td></tr></tbody></table>`],[`<table><caption>R, how well the building bends (IS 1893 Part 1)</caption><thead><tr><th>Building</th><th>R</th></tr></thead><tbody><tr><td>Ordinary concrete frame</td><td>3</td></tr><tr><td>Concrete frame detailed to bend (IS 13920)</td><td>5</td></tr><tr><td>Ordinary concrete walls</td><td>3</td></tr><tr><td>Concrete walls detailed to bend</td><td>4</td></tr><tr><td>Such walls and such a frame together</td><td>5</td></tr><tr><td>Brick walls without steel</td><td>1.5</td></tr></tbody></table>`],[`<table><caption>I, how important it is, and people on the floors</caption><thead><tr><th>What</th><th>Value</th></tr></thead><tbody><tr><td>Hospital, school, fire station, power station, large hall</td><td>I = 1.5</td></tr><tr><td>Other buildings</td><td>I = 1.0</td></tr><tr><td>Floor load up to 3 kN/m²</td><td>count 25 % of it in the weight</td></tr><tr><td>Floor load above 3 kN/m²</td><td>count 50 % of it</td></tr><tr><td>Roof</td><td>count nothing</td></tr></tbody></table>`],`Codes`,[2]]);
NAGAR.scene(8,11,{
talk:[
["n",`By the bypass, a block of flats leans over its own ground floor. The four upper floors are almost unharmed. The columns below, where the cars stood, are crushed.`],
["d",`Bhagavān, the earthquake was not a strong one. And it shook the whole building. Why was only the lowest floor destroyed? The upper ones don't even have broken windows.`],
["v",`Because the lowest floor was different. The upper ones have brick walls between the columns. Below, the walls were left out, to make room for cars.`],
["d",`So the top was stiff, like a box, and it stood on thin legs.`],
["v",`And all of the movement went into the legs. Let's first see where the force comes from. Then you'll understand what a building needs.`]
],
feeling:`<p>In an earthquake the ground moves and the building's own weight resists, so the force is a share of the weight. How large it is depends on the region, the importance, the building's rhythm and the soil. We design for a smaller force and promise in return that the building can bend without falling. Avoid soft storeys, and let the beams give way before the columns.</p>`,
voice:{who:`The open ground floor speaks`,text:`<p>They built the four above like stone,<br>with walls in every single bay.<br>But me they left all legs and bone,<br>a place to park the cars all day.</p><p>The earth moved once, not even much.<br>The ones on top rode it as one.<br>And every inch of it, by such<br>a plan, was mine. And I was done.</p>`},
mistakes:[`People share the force with h instead of h². Then the roof gets only 254 kN instead of 337, and the top storey is too weak. And they forget the 1.5 for a school.`],
why:[`IS 1893 gives 0.10, 0.16, 0.24 and 0.36 for zones II to V.`,`If a floor is less stiff than the one above, the movement collects there.`,`(0.24/2) × (1/5) × 2.5 = 0.06.`,`0.075 × 20^0.75 = 0.71 s.`,`The columns must be stronger than the beams, so that the beams are damaged first.`,`A building that can bend without breaking uses up the energy of the shaking, so it needn't be strong enough to stay undamaged.`]
});
