/* Act 10: the story and the lesson of each chapter. Generated from _build/nagar/text/act10.txt by tools/build_text.py */
NAGAR.lesson(10,1,[
["h",`What makes water climb?`],
["v",`The surface of water behaves like a thin stretched skin. A drop is round because of it, and an insect can walk on it. This is called surface tension. And water likes to cling to glass and brick. So in a narrow tube, the skin pulls itself up along the walls and takes the water with it.`],
["d",`How far does it get?`],
["v",`Compare the tubes in [[capill]]. Each stops where the weight of the water in the tube is as large as the pull of the skin around the edge. You can change the width yourself in the first part of [[capil]].`],
["s",`capil`,`First part: water in glass tubes. Second part: mercury. Third part: our wall. Fourth part: the wall with a damp-proof course.`],
["b",`weight = pull of the skin: ρ g h × π d²/4 = σ cos θ × π d, so h = 4 σ cos θ/(ρ g d)
σ: surface tension, 0.073 N/m for water
θ: the angle at the wall, d: width of the tube`],
["g",FIG.capill,`The narrower the tube, the higher the water climbs.`],
["v",`The pores in a brick are about 10 thousandths of a millimetre wide. That's 0.00001 m. Water weighs γ = 9810 N/m³.`],
["b",`water wets brick, so θ = 0 and cos θ = 1
h = 4 σ/(γ d) = (4 × 0.073 N/m)/(9810 N/m³ × 0.00001 m) = 2.98 m`],
["d",`Three metres! But here it stops at one.`],
["v",`Because the wall dries at the same time. Where as much water dries off as comes up, there's the edge. And the salt stays there. That's why plaster over the damp part makes it worse. The wall can't dry any more, and the water climbs higher.`],
["d",`So the cure is to cut the tubes at the bottom.`],
["v",`With a layer that has no pores, all through the wall, just above the ground. Bitumen, plastic, or a layer of dense concrete. It's called a damp-proof course. You see it in the last part of [[capil]]. And mercury does the opposite, by the way. It doesn't like glass, so it goes down in a tube.`],
["t",`<table><caption>Contact angle θ on glass</caption><thead><tr><th>Liquid</th><th>Angle</th><th>What it does</th></tr></thead><tbody><tr><td>Water</td><td>about 0°</td><td>wets the glass, climbs</td></tr><tr><td>Kerosene</td><td>30 to 45°</td><td>wets it, climbs less</td></tr><tr><td>Mercury</td><td>about 135°</td><td>doesn't wet it, sinks</td></tr></tbody></table>`],
["b",`between two parallel plates at the distance d: h = 2 σ cos θ/(ρ g d), half as high as in a tube`],
["v",`The same skin squeezes a drop. So the pressure inside is higher than outside:`],
["t",`<table><caption>Extra pressure inside</caption><thead><tr><th>Thing</th><th>Pressure</th></tr></thead><tbody><tr><td>Drop, or air bubble in water</td><td>4 σ/d</td></tr><tr><td>Soap bubble, with its two skins</td><td>8 σ/d</td></tr><tr><td>Round jet</td><td>2 σ/d</td></tr></tbody></table>`],
["b",`extra pressure inside a drop of 1 mm = 4 σ/d = (4 × 0.073 N/m)/(0.001 m) = 292 N/m²`],
["d",`The smaller the drop, the higher the pressure. And if I break one drop into many small ones?`],
["v",`Then you make new surface, and that costs work: σ times the new area. From class: one drop of 1 mm becomes 64 drops of 0.25 mm. The surface of a drop is π d².`],
["b",`new surface = π × (64 × (0.00025 m)² − (0.001 m)²) = 9.42 × 10⁻⁶ m²
work = 0.073 N/m × 9.42 × 10⁻⁶ m² = 6.9 × 10⁻⁷ N·m = 6.9 × 10⁻⁷ J`],
["h",`Which words do I need for the weight of a liquid?`],
["t",`<table><caption>Five words</caption><thead><tr><th>Word</th><th>Meaning</th><th>Water</th><th>Mercury</th></tr></thead><tbody><tr><td>Density ρ</td><td>mass of 1 m³</td><td>1000 kg</td><td>13 600 kg</td></tr><tr><td>Unit weight γ = ρ g</td><td>weight of 1 m³</td><td>9810 N</td><td>133 400 N</td></tr><tr><td>Specific gravity S</td><td>density compared with water</td><td>1</td><td>13.6</td></tr><tr><td>Specific volume</td><td>volume of 1 kg</td><td>0.001 m³</td><td>–</td></tr><tr><td>Air, to compare</td><td>density</td><td>1.2 kg/m³</td><td>–</td></tr></tbody></table>`],
["v",`On the moon, a litre of water still has a mass of 1 kg, but it weighs only a sixth. So ρ stays and γ changes. Water is heaviest at 4 °C.`],
["v",`And two words for the liquid itself. An ideal fluid has no friction, no surface tension, and can't be squeezed. It doesn't exist, but it makes the first calculation easy. A real one has all three.`],
["h",`What is viscosity?`],
["d",`Honey and water are both liquids. Why does one run and the other crawl?`],
["v",`Look at the arrows in [[layers]]. Change the liquid from water to oil and to honey, and read how hard you have to push the upper plate.`],
["s",`layers`,`A film 1 mm thick between two plates. Compare water, oil and honey.`],
["v",`Imagine the liquid as a pack of cards. The lowest card sticks to the table, and you push the top one. Each card drags the next. How hard that is tells you the viscosity.`],
["b",`τ = μ du/dy`],
["v",`τ is the force on each square metre, and du/dy tells you how quickly the speed changes from one card to the next. For water, μ is about 0.001 in SI units, and for honey several thousand times as much.`],
["v",`The unit is N·s/m². In older books you find poise: 1 poise = 0.1 N·s/m². So water has 1 centipoise.`],
["v",`Often you need μ divided by the density. That's the kinematic viscosity, ν = μ/ρ, in m²/s. Here 1 stoke = 0.0001 m²/s, and water has 1 centistoke = 10⁻⁶ m²/s.`],
["d",`Is air more or less viscous than water?`],
["v",`Both! μ of water is about 50 times as large as that of air. But air is so light that its ν is 15 times that of water.`],
["g",FIG.film101,`Two oil films. Left a plate that slides down a slope, right a shaft that turns in its bearing.`],
["v",`[[film101]] shows two cases from class. A plate of 0.8 m × 0.8 m weighs 300 N and slides down a slope of 30° at 0.3 m/s on a film of oil 1.5 mm thick.`],
["b",`pull along the slope = friction = μ × (V/t) × A, t is the thickness of the film
pull = 300 N × sin 30° = 150 N
V/t = (0.3 m/s)/(0.0015 m) = 200 per second
A = 0.8 m × 0.8 m = 0.64 m²
μ = (150 N)/(200 per second × 0.64 m²) = 1.17 N·s/m²`],
["v",`And a shaft of 50 mm, 100 mm long, that turns 500 times a minute in a bearing of 51 mm with oil of 0.1 N·s/m². The film is 0.5 mm thick.`],
["b",`500 turns in a minute
speed at the surface: V = π d N/60 = (π × 0.05 m × 500)/(60 s) = 1.31 m/s`],
["b",`surface A = π d × length = π × 0.05 m × 0.1 m = 0.0157 m²
friction = μ V A/t = (0.1 N·s/m² × 1.31 m/s × 0.0157 m²)/(0.0005 m) = 4.1 N
power = friction × speed = 4.1 N × 1.31 m/s = 5.4 W`],
["d",`Warm honey runs more easily. Is it the same with all liquids?`],
["v",`With liquids, yes. Their molecules hold on to each other, and heat loosens them. In gases it's the other way round. There the molecules fly from layer to layer, and when it's hot they fly faster.`],
["h",`Does everything flow like that?`],
["d",`Fresh concrete doesn't flow at all until I shake it.`],
["v",`Good example. It needs a certain push before it moves. This is called a Bingham plastic, and toothpaste is another. Paint gets thinner when you stir it. Cornflour in water gets stiffer. Only liquids like water and oil follow Newton's simple law.`],
["b",`for all of them: τ = B + A (du/dy)ⁿ`],
["g",FIG.rheo101,`Rheological diagram (flow curves of fluids). The force needed for a given speed difference, for six kinds of fluid.`],
["v",`This is the rheological diagram, [[rheo101]]. The velocity gradient du/dy runs sideways and the shear stress τ upwards. A Newtonian liquid is a straight line through zero, and its slope is μ.`],
["t",`<table><caption>Kinds of fluid</caption><thead><tr><th>Kind</th><th>B</th><th>n</th><th>Examples</th></tr></thead><tbody><tr><td>Newtonian</td><td>0</td><td>1</td><td>water, air, oil, petrol</td></tr><tr><td>Pseudoplastic, gets thinner</td><td>0</td><td>below 1</td><td>paint, blood, milk, paper pulp</td></tr><tr><td>Dilatant, gets thicker</td><td>0</td><td>above 1</td><td>cornflour in water, thick sugar solution, quicksand</td></tr><tr><td>Bingham plastic</td><td>some</td><td>1</td><td>toothpaste, sewage sludge, drilling mud</td></tr><tr><td>Thixotropic</td><td>some</td><td>below 1</td><td>printer's ink, ketchup</td></tr><tr><td>Rheopectic</td><td>some</td><td>above 1</td><td>gypsum paste</td></tr></tbody></table>`],
["v",`This is how my class sorts the last two. In other books they mean something about time: a thixotropic liquid gets thinner the longer you stir it, a rheopectic one thicker.`],
["h",`Can water be squeezed?`],
["d",`We always say that the volume of water doesn't change. Is that really true?`],
["v",`Nearly. If you press on it with 1 N/mm², it gets smaller by one part in two thousand. For most things that's nothing. But in a long pipe, when the water is suddenly stopped, it makes the difference between a pipe that holds and one that bursts. You'll see that in a few chapters.`],
["b",`K = pressure/(share by which it shrinks) = about 2 × 10⁹ N/m² for water; compressibility = 1/K`],
["v",`For a gas K isn't fixed. If you press slowly, so that the heat can leave, K = p. If you press quickly, K = 1.4 p for air, because it gets hot and pushes back.`],
["h",`When does water boil?`],
["d",`At 100 degrees. Everyone knows that.`],
["v",`At sea level. On a high mountain it boils at 80 °C, because the air presses less. If you lower the pressure enough, water boils at 20 °C. The pressure at which that happens is called vapour pressure. At 20 °C it corresponds to only 0.24 m of water.`],
["t",`<table><caption>Vapour pressure of water</caption><thead><tr><th>10 °C</th><th>20 °C</th><th>100 °C</th><th>150 °C</th></tr></thead><tbody><tr><td>1.23 kN/m²</td><td>2.34 kN/m²</td><td>101.3 kN/m²</td><td>476 kN/m²</td></tr></tbody></table>`],
["d",`Is that important for an engineer?`],
["v",`Inside a pump, the pressure can fall that low. Then the cold water boils, and the bubbles eat the metal. Keep it in mind.`],
["v",`This is called cavitation. The bubbles collapse as soon as they get to a place with more pressure, each with a tiny hammer blow. The metal gets full of pits.`]
]);
NAGAR.sheet(10,1,[[`Unit weight and specific gravity`,`γ = ρ g<br>S = ρ/(ρ of water)`],[`Newton's law`,`τ = μ du/dy`,`μ in N·s/m², u in m/s, y in m, τ in N/m²`],[`Kinematic viscosity`,`ν = μ/ρ`],[`Sliding on a film`,`force = μ (V/t) A`,`V in m/s, t in m, μ in Pa·s, A in m², force in N`],[`Other liquids`,`τ = B + A (du/dy)ⁿ`,`u in m/s, y in m`],[`Bulk modulus`,`K = −dp/(dV/V)`],[`Gas`,`pressed slowly: K = p<br>pressed quickly: K = 1.4 p for air`],[`Extra pressure inside`,`drop: 4σ/d<br>soap bubble: 8σ/d<br>round jet: 2σ/d`],[`Capillary rise`,`h = 4σ cos θ/(ρgd)`,`σ in N/m, h and d in m`],[`Water between two plates`,`h = 2 σ cos θ/(ρ g d)`,`σ in N/m, h and d in m`]],[`Weight and mass`,0,[2],`Viscosity`,1,2,3,4,[3],`Squeezing`,5,6,`Surface tension`,7,8,9,[0],[1],`Vapour pressure`,[4]]);
NAGAR.scene(10,1,{
talk:[
["n",`Inside the temple, a damp band runs along the wall, as high as a child. Its upper edge is white with salt.`],
["d",`Bhagavān, water always runs down. I've never seen it do anything else. But this wall is wet from the bottom, and a metre above the floor. What carries the water up?`],
["v",`The water itself. A brick is full of fine tubes, finer than a hair. In such a tube, water climbs.`],
["d",`Then it isn't enough to know that water is heavy and flows down. It has other properties that I know nothing about.`],
["v",`That's why this act begins with them. You have to know what water is like before you can lead it anywhere.`]
],
feeling:`<p>Water has a surface that pulls like a thin skin, so it climbs in narrow tubes: the narrower, the higher. That's how damp rises in walls, and a layer without pores stops it. Viscosity tells you how hard it is to make one layer of a liquid slide over the next. Water can hardly be squeezed, and at low pressure it boils even when it's cold.</p>`,
voice:{who:`The damp wall speaks`,text:`<p>I drink from where no eye can see,<br>through tubes as fine as any hair.<br>The ground is wet, and up in me<br>it climbs, to dry out in the air.</p><p>You plastered me, you painted me,<br>and higher still the dampness grew.<br>Just cut me once, low down, and free<br>my feet from it. No drop comes through.</p>`},
mistakes:[`People put in the radius. The 4 in the formula belongs to the diameter.`,`In (b) people use the whole weight. Only the part along the slope pulls the cube.`],
why:[`0.001/1000 = 10⁻⁶ m²/s.`,`A soap bubble has an inner and an outer surface, so it's twice as much as in a drop.`,`It only begins to flow when you push harder than a certain limit.`,`The height is proportional to 1/d.`,`At constant temperature pV stays the same, and from that the bulk modulus is p.`,`The molecules of a liquid attract each other, and heat weakens this attraction.`]
});
NAGAR.lesson(10,2,[
["h",`How hard does water press?`],
["b",`p = ρ g h`],
["v",`The pressure depends only on the depth. At 1 m it's 9.81 kN/m², at 10 m it's 98.1 kN/m². And at one point it's the same in all directions, down, sideways and up. Blaise Pascal found that.`],
["v",`A hydraulic press lives from this. The same pressure acts on a small and on a large piston. With pistons of 3 cm and 20 cm, you lift 30 kN with only:`],
["b",`small force = large force × (small/large diameter)² = 30 kN × ((3 cm)/(20 cm))² = 0.675 kN`],
["d",`So a narrow well and a wide lake press equally hard on their walls, if they're equally deep?`],
["v",`Yes. People find that hard to believe.`],
["h",`How large is the total push on a gate?`],
["d",`The pressure is different at each height. Do I have to add it up strip by strip?`],
["v",`You can make it simpler. The average pressure is the one at the middle of the area, at its centroid.`],
["b",`F = ρ g A h̄`],
["g",FIG.gatep,`Pressure diagram on the gate. The pressure on the gate before and after the bank was raised.`],
["v",`[[gatep]] is a pressure diagram. The depth runs downwards, the water pressure p sideways. Its area times the width is the push.`],
["v",`The gate is 2 m wide and 3 m high. Before, its top was at the surface.`],
["v",`Its middle was 1.5 m deep then. Now the water stands 1 m higher, so its middle is 2.5 m deep. ρ g is the weight of one m³, 9.81 kN/m³.`],
["b",`F = ρ g A h̄, with A = 2 m × 3 m = 6 m²
before: 9.81 kN/m³ × 6 m² × 1.5 m = 88.3 kN
after: 9.81 kN/m³ × 6 m² × 2.5 m = 147.2 kN`],
["d",`Two thirds more, for one metre of water!`],
["h",`Where does it act?`],
["d",`If the pressure is larger at the bottom, the total must act below the middle.`],
["b",`I_G = b d³/12 = (2 m × (3 m)³)/12 = 4.5 m⁴
h_cp = h̄ + I_G/(A h̄) = 2.5 m + (4.5 m⁴)/(6 m² × 2.5 m) = 2.80 m`],
["v",`It's 0.3 m below the middle of the gate. This point is called the centre of pressure.`],
["d",`If I lower the gate deeper and deeper, the second part gets smaller. So very deep down, it acts almost in the middle.`],
["v",`Because there the pressure is nearly the same at the top and the bottom. For a gate that turns around a hinge, this is important. If you put the hinge exactly at the centre of pressure, the gate opens with one hand.`],
["v",`If the plate lies at an angle θ to the water surface, as on the left of [[curved102]], the formula for the push stays, but the second part shrinks:`],
["b",`h_cp = h̄ + I_G sin²θ/(A h̄)`],
["b",`from class: 3 m wide, 4 m long, at 30°, upper edge 2 m deep
the middle is 2 m further along the plate: h̄ = 2 m + 2 m × sin 30° = 3 m`],
["b",`F = ρ g A h̄ = 9.81 kN/m³ × 12 m² × 3 m = 353 kN
I_G = (3 m × (4 m)³)/12 = 16 m⁴, and sin² 30° = 0.25
h_cp = 3 m + (16 m⁴ × 0.25)/(12 m² × 3 m) = 3.11 m`],
["t",`<table><caption>What you need for a shape</caption><thead><tr><th>Shape</th><th>Centre below its top</th><th>I_G</th></tr></thead><tbody><tr><td>Rectangle b × d</td><td>d/2</td><td>b d³/12</td></tr><tr><td>Triangle, tip up</td><td>2 d/3</td><td>b d³/36</td></tr><tr><td>Circle</td><td>d/2</td><td>π d⁴/64</td></tr><tr><td>Half circle, flat side up</td><td>2 d/(3π) = 0.212 d</td><td>0.0069 d⁴</td></tr></tbody></table>`],
["v",`With oil on top of the water, draw the pressure diagram. It's steeper in the water. The push is its area times the width.`],
["h",`What if the surface is curved?`],
["d",`The newer gates are round. How do I add up pushes that all point in different directions?`],
["v",`Split it. The sideways part is the same as on a flat upright gate of the same height. The upward or downward part is simply the weight of the water above the curve, up to the surface.`],
["g",FIG.curved102,`A slanted plate and a curved gate under water. The sideways push belongs to the flat red line, the upright one to the blue area up to the water surface.`],
["d",`Even if there's no water there, because it's on the other side?`],
["v",`Then imagine it. The weight of that imaginary water is the push upward.`],
["v",`The right side of [[curved102]] shows one from class: a gate at the foot of a dam, a quarter circle of 2 m radius, 3 m wide. The water stands 10 m above its lowest point.`],
["b",`sideways: γ × the area seen from the front × depth of its middle, 10 − 1 = 9 m
= 9.81 kN/m³ × (2 m × 3 m) × 9 m = 530 kN`],
["b",`up or down: γ × the volume between the gate and the level of the water surface
side area = 10 m × 2 m − (π × (2 m)²)/4 = 16.86 m²
= 9.81 kN/m³ × 3 m × 16.86 m² = 496 kN`],
["b",`together: √((530 kN)² + (496 kN)²) = 726 kN
direction: tan θ = (496 kN)/(530 kN) = 0.936, so θ = 43°`],
["v",`The push goes through the centre of the circle, because each bit of pressure does.`],
["h",`How do I measure pressure?`],
["d",`In the old pump house there's a bent glass tube with mercury. How does it work?`],
["v",`The pressure pushes the mercury down on one side and up on the other. The difference in height tells you the pressure. Mercury is 13.6 times as heavy as water, so the tube can be short. Just go along the tube. Going down, you add, and going up, you subtract. [[manos102]] shows four such tubes.`],
["g",FIG.manos102,`Manometers. Four ways to measure pressure with a tube.`],
["t",`<table><caption>Which one for what?</caption><thead><tr><th>Instrument</th><th>Good for</th></tr></thead><tbody><tr><td>Piezometer, an open tube</td><td>small pressure of a liquid, not for gas</td></tr><tr><td>U-tube with mercury</td><td>larger pressure, also suction</td></tr><tr><td>Tube with a wide bowl</td><td>you read only one side</td></tr><tr><td>Slanted tube</td><td>very small pressure. The reading is 1/sin θ times as long</td></tr><tr><td>Inverted U with oil or air</td><td>small difference between two pipes with water</td></tr><tr><td>Several U-tubes in a row</td><td>high pressure</td></tr><tr><td>Bourdon gauge</td><td>high pressure, quick to read</td></tr><tr><td>Mercury barometer</td><td>pressure of the air, 760 mm</td></tr></tbody></table>`],
["b",`U-tube between two pipes with water, 30 cm of mercury: h = 0.30 m × (13.6 − 1) = 3.78 m of water`],
["d",`And a pressure gauge, does it show the full pressure?`],
["v",`It shows how much more there is than around it. That's called gauge pressure. If you want the absolute value, add the pressure of the air, 10.3 m of water. And think about where the gauge is. If it's deep in the sea, the surroundings are not the air.`],
["b",`from class: a tank 220 m deep in the sea (1040 kg/m³, g = 10), its gauge shows 285 kN/m²`],
["b",`pressure of the air 100 kN/m², sea water weighs 1.04 × 10 = 10.4 kN/m³
around it: 100 kN/m² + 10.4 kN/m³ × 220 m = 2388 kN/m²
inside: 2388 + 285 = 2673 kN/m² absolute`],
["h",`When does a boat stay upright?`],
["d",`We need a floating platform to repair the gate. How do I know that it won't turn over when we all stand on one side?`],
["v",`It floats when it pushes away as much water as it weighs. Archimedes. Now tilt it a little. More of it goes under on the low side, so the push from below moves there.`],
["v",`With this you can also find what a thing is made of. Weigh it in air, W, and then hanging in water, W′:`],
["b",`S = W/(W − W′)`],
["g",FIG.meta,`Metacentre diagram. When the platform tilts, the push moves to the low side and turns it back.`],
["v",`Follow that push straight up in [[meta]]. Where it meets the middle line of the platform is the metacentre, M. If it's above the centre of gravity G, the platform is turned back. Try it in [[raft]]. Tilt the wide platform first and then the narrow box with its high load. [[AYBnabJXumU]] shows a model boat that turns over.`],
["s",`raft`,`First part: our wide platform tilts and comes back. Second part: a narrow box with a high load.`],
["y",`AYBnabJXumU`,`A model boat with a weight that is moved up its mast, until it turns over (3 minutes).`],
["b",`GM = I/V − BG
I: second moment of area of the waterline, V: volume under water, BG: from the centre of that volume up to G
our platform, 4 m wide, 1 m deep in the water, G 0.32 m above the centre of that volume: I/V = (4 m)²/(12 × 1 m) = 1.33 m
GM = 1.33 m − 0.32 m = 1.01 m`],
["d",`I is the second moment of area of the part at the water surface. So a wide platform is far more stable than a narrow one.`],
["v",`Yes, with the third power of the width. And that's why you never stand up in a narrow boat.`],
["t",`<table><caption>Will it stay upright?</caption><thead><tr><th>Thing</th><th>Stable if</th></tr></thead><tbody><tr><td>Swimming at the surface</td><td>M is above G</td></tr><tr><td>Completely under water, like a balloon in air</td><td>the centre of the pushed-away water is above G</td></tr></tbody></table>`],
["b",`from class: a wooden cylinder, 4 m wide, 3 m high, S = 0.6. It sinks in by 0.6 × 3 m = 1.8 m.`],
["b",`I/V = d²/(16 × depth) = (4 m)²/(16 × 1.8 m) = 0.556 m
BG = (3 m − 1.8 m)/2 = 0.6 m
GM = 0.556 m − 0.6 m = −0.044 m, less than zero, so it falls over`],
["v",`A ship rolls slowly if GM is small: T = 2π √(k²/(g GM)), k being its radius of gyration. A very stable ship swings quickly and makes people sick.`],
["h",`What does water do in a moving tank?`],
["d",`Our water lorry spills at the back when it starts. Can I calculate how full it may be?`],
["v",`Yes. For the water it feels as if gravity were slanted. So its surface tilts, as on the left of [[spin102]]:`],
["g",FIG.spin102,`The surface in a lorry that speeds up, and in a drum that turns.`],
["b",`tan θ = a/g
on the way up: a_x/(g + a_z)`],
["b",`from class: 3 m long, 1 m high, 3 m/s²: tan θ = (3 m/s²)/(9.81 m/s²) = 0.306
the back is 3 m × 0.306 = 0.92 m higher than the front`],
["b",`full to the edge at the back, 0.08 m at the front: 0.54 m on average is all that stays`],
["v",`If the tank falls freely, g + a_z is zero. Then the water presses on nothing.`],
["v",`And if you turn a drum around its axis, the surface becomes a bowl, as on the right of [[spin102]]. The outer water has to be held on its circle, and only more depth can do that:`],
["b",`z = ω² r²/(2 g)`],
["v",`A bowl of this shape holds half of the cylinder around it. So the middle sinks as much as the edge climbs. From class: 15 cm wide, 37.5 cm high, full, 320 turns a minute.`],
["b",`ω = 2π N/60 = (2π × 320)/(60 s) = 33.5 per second
z = ω² r²/(2 g) = ((33.5 per second)² × (0.075 m)²)/(2 × 9.81 m/s²) = 0.322 m
spilled: ½ × π × (0.075 m)² × 0.322 m = 0.0028 m³ = 2.8 litres`],
["t",`<table><caption>Two kinds of whirl</caption><thead><tr><th>Whirl</th><th>Speed</th><th>Example</th></tr></thead><tbody><tr><td>Forced, somebody turns it</td><td>V = ω r, faster outside</td><td>drum, stirred cup</td></tr><tr><td>Free, left alone</td><td>V = c/r, faster inside</td><td>water at the drain, outer part of a cyclone</td></tr></tbody></table>`],
["v",`In a free whirl nothing adds energy, so Bernoulli's sum is the same everywhere. In a forced one it isn't.`]
]);
NAGAR.sheet(10,2,[[`Hydrostatic`,`p = ρgh`,`h in m, p in N/m²`],[`Plane force`,`F = ρgA h̄`,`h̄ in m, A in m², F in N`],[`Centre of pressure`,`h_cp = h̄ + I_G/(A h̄)`],[`Slanted plate`,`h_cp = h̄ + I_G sin²θ/(A h̄)`],[`I_G of the shapes`,`rectangle: b d³/12<br>triangle: b d³/36<br>circle: π d⁴/64<br>half circle: 0.0069 d⁴`],[`Weighed in water`,`S = W/(W − W′)`],[`Metacentric height`,`GM = I/V − BG`],[`Swing of a floating body`,`T = 2π √(k²/(g GM))`,`T in s, k and GM in m`],[`Tank that speeds up`,`tan θ = a/g`,`a and g in m/s²`],[`Tank that speeds up and rises`,`tan θ = a_x/(g + a_z)`,`a and g in m/s²`],[`Whirl`,`forced: V = ω r<br>free: V = c/r`,`v in m/s, r in m, ω in rad/s`]],[`Pressure on a plate`,0,1,2,3,4,[0],`Things that float`,5,6,7,[2],`Tanks that move`,8,9,10,[3],`Instruments`,[1]]);
NAGAR.scene(10,2,{
talk:[
["n",`The wheel above the sluice gate doesn't turn. Deivyanshuu looks down through the clear water and sees the steel plate bent at its lower edge.`],
["d",`Bhagavān, the gate worked for years. Then they raised the bank of the tank by one metre. Only one metre. How much difference can that make?`],
["v",`More than they thought. The gate is the same, but every point of it is now a metre deeper.`],
["d",`And the deeper, the more the water presses. That's why it's bent at the bottom and not at the top.`],
["v",`Good. Now let's find out how large the push was before and after. You'll want to know where it acts too, because the spindle has to pull it up against that.`]
],
feeling:`<p>The pressure in water is ρgh, the same in all directions. The total push on a flat surface is the pressure at its middle times its area, and it acts a little lower than the middle. One more metre of water can mean two thirds more push on a gate. A floating body is stable if its metacentre lies above its centre of gravity, and width helps most.</p>`,
voice:{who:`The sluice gate speaks`,text:`<p>They raised the bank, a metre's height,<br>to store a little more for May.<br>They changed no bolt, they left me, quite<br>as I had been the other day.</p><p>But every inch of me went deep,<br>and all the lake leaned on my chest.<br>If more is what you want to keep,<br>then make me strong enough to rest.</p>`},
mistakes:[`People let the push act in the middle. The pressure is larger at the bottom, so it acts lower.`,`In (a) people add only the air to the 200. Around the gauge isn't air but the sea.`,`People take 3 × 6³/12 for I. It rolls sideways, so the width of 3 m gets the third power.`],
why:[`The lower half is pressed more, so the total acts below the centroid.`,`When it tilts, the push from below then turns it back.`,`Below a surface the water weighs on it, and from below it pushes up with the weight of the water that would fit there.`,`The shape is a paraboloid, and it has half the volume of the cylinder around it.`,`101.3/9.81 = 10.33 m.`,`The pressure at the bottom depends only on the depth, not on how much water there is.`]
});
NAGAR.lesson(10,3,[
["h",`How do I describe moving water?`],
["v",`There are two ways. You can run along the bank with one leaf. Or you can stand still and note how fast the water is at each place. For engineers, the second is better. At each point there's a speed and a direction.`],
["d",`Like a map with little arrows on it.`],
["v",`Yes. If the arrows don't change with time, the flow is steady. A line that follows the arrows is a streamline. In steady flow, the leaf follows exactly such a line.`],
["t",`<table><caption>Three lines</caption><thead><tr><th>Line</th><th>How to get it</th></tr></thead><tbody><tr><td>Streamline</td><td>follows the arrows at one moment. Two never cross</td></tr><tr><td>Path line</td><td>the way of one single leaf</td></tr><tr><td>Streak line</td><td>dye that comes out at one point all the time</td></tr></tbody></table>`],
["b",`on a streamline: dx/u = dy/v = dz/w`],
["v",`In steady flow all three are the same.`],
["t",`<table><caption>Pairs of words</caption><thead><tr><th>If it's the same</th><th>Otherwise</th></tr></thead><tbody><tr><td>at all times: steady</td><td>unsteady</td></tr><tr><td>at all places along the flow: uniform</td><td>non-uniform</td></tr><tr><td>density everywhere: incompressible</td><td>compressible</td></tr><tr><td>smooth layers: laminar</td><td>turbulent</td></tr></tbody></table>`],
["h",`What can I say without knowing any forces?`],
["v",`Water doesn't disappear. What flows into a pipe flows out again. So where it's narrow, it has to be fast.`],
["b",`A₁ V₁ = A₂ V₂`],
["b",`for a gas: ρ₁ A₁ V₁ = ρ₂ A₂ V₂`],
["b",`area 40 % smaller, so 0.6 is left, and density 15 % less, so 0.85 is left: V₂ = V₁/(0.6 × 0.85) = 1.96 V₁`],
["g",FIG.stream,`Streamlines around a pier. Where they're close together, the water is fast.`],
["v",`Look at the lines beside the pier in [[stream]].`],
["d",`So if the streamlines come closer, the water gets faster. And if they spread, it slows down. I can read the speed from the picture!`],
["v",`You can. And now you see why the river digs at the sides of a pier. There the lines are crowded.`],
["h",`How do I check this at every point?`],
["d",`In my book it's written with derivatives. ∂u/∂x + ∂v/∂y = 0. What does it say in words?`],
["v",`Take a tiny box in the water. If more flows out on the right than comes in on the left, then something must come in from above or below. u is the speed to the right and v the speed upward. The sum of the two changes must be zero.`],
["b",`u = 2x, v = −2y: 2 − 2 = 0, so water can flow like this`],
["b",`u = x, v = y: 1 + 1 = 2, so it can't. Water would have to come from nowhere`],
["v",`In space there's a third part: ∂u/∂x + ∂v/∂y + ∂w/∂z = 0. If you know two of the speeds, this gives you the third.`],
["h",`Can steady flow still speed up?`],
["d",`If the flow is steady, nothing changes. So there's no acceleration?`],
["v",`Nothing changes at any one place. But the leaf moves from one place to another. Watch it in a narrow place, in the first part of [[streamgo]]. If it floats into a narrow part, it gets faster.`],
["s",`streamgo`,`First part: a leaf in a narrow place. Second part: the pier from above. Third part: the pier from the side.`],
["d",`So the leaf feels an acceleration though each arrow stays the same. Like a road where every place has its own speed limit.`],
["v",`A perfect comparison. This is called convective acceleration.`],
["b",`a_x = u ∂u/∂x + v ∂u/∂y + ∂u/∂t, and the same for a_y with v. The last part is the local acceleration`],
["b",`at the point (1, 1) of our first flow: a_x = 2x × 2 = 4, a_y = −2y × (−2) = 4 → together √(4² + 4²) = 5.66`],
["v",`Another one from class: 0.2 m³/s through a pipe that widens from 10 to 20 cm within 1 m. In the middle:`],
["b",`d = 15 cm: u = Q/area = (0.2 m³/s)/((π/4) × (0.15 m)²) = 11.3 m/s
u goes with 1/d², and d grows by 0.1 m on 1 m: du/dx = −2 × (11.3 m/s)/(0.15 m) × 0.1 = −15.1 per second`],
["b",`a = u du/dx = 11.3 m/s × (−15.1 per second) = −171 m/s²`],
["d",`On the board we got −320 m/s².`],
["v",`There the average change over the first half was taken. But the speed falls much faster at the narrow end than in the middle.`],
["h",`When does water really turn?`],
["d",`The water goes round behind the pier. Is everything that goes in a curve also turning?`],
["v",`No, and that's a fine difference. Put a small cross of two sticks on the water. In a Ferris wheel, the seats go in a circle but always stay upright. They don't turn. If the cross turns around itself, the flow is rotational. [[cross103]] shows both.`],
["g",FIG.cross103,`A cross of two sticks on a circle, once without turning and once turning. Right the lines of equal φ and the streamlines, which cross at right angles.`],
["b",`turning = ½(∂v/∂x − ∂u/∂y)`],
["v",`Twice this is called the vorticity. Multiply it by an area, and you have the circulation Γ around it.`],
["d",`And where is the water turning here?`],
["v",`Close to the pier and behind it. Outside of that, hardly at all. Where it doesn't turn, there's a beautiful tool: lines of equal potential, which cross the streamlines at right angles, as on the right of [[cross103]].`],
["d",`A flow net! Like under the weir in [[3.5#How do I draw where the water goes?|chapter 3.5]].`],
["v",`Two functions belong to it. φ is the potential. Its slope gives the speed, and it exists only if nothing turns. ψ is the stream function. It's constant along a streamline, and the difference between two streamlines is the flow between them.`],
["b",`u = −∂φ/∂x = −∂ψ/∂y
v = −∂φ/∂y = ∂ψ/∂x`],
["b",`ψ = 2xy: u = −2x, v = 2y, at (2, 3): √(4² + 6²) = 7.2
φ = x² − y²`],
["v",`Some books turn all the signs round. If φ fits ∂²φ/∂x² + ∂²φ/∂y² = 0, water can flow like this. If ψ fits the same equation, nothing turns.`],
["v",`It's the same mathematics. You can use it for ground water and for air around a wing.`],
["h",`Why is there a hole in front of the pier?`],
["v",`In front of the pier the water has to stop. The fast water at the top pushes down along the pier. At the bottom it turns back, rolls up, and wraps around both sides like a horseshoe. This roll digs out the sand. The last part of [[streamgo]] shows it from the side, and [[a10-pierscour]] shows the hole at a real bridge.`],
["p",`a10-pierscour`,`Scour around a real bridge pier.`],
["d",`So a pointed pier would be better than a flat one, because the water doesn't have to stop so suddenly.`],
["v",`Yes. And stones around its foot. And as you know, a foundation that goes deep enough.`]
]);
NAGAR.sheet(10,3,[[`Continuity`,`∂u/∂x + ∂v/∂y + ∂w/∂z = 0`,`speeds in m/s, lengths in m`],[`Pipe`,`A₁ V₁ = A₂ V₂<br>for a gas: ρ₁ A₁ V₁ = ρ₂ A₂ V₂`,`speeds in m/s, areas in m²`],[`Streamline`,`dx/u = dy/v = dz/w`,`speeds in m/s, lengths in m`],[`Acceleration`,`a_x = u ∂u/∂x + v ∂u/∂y + ∂u/∂t`,`speeds in m/s, lengths in m`],[`Rotation`,`ω_z = ½(∂v/∂x − ∂u/∂y)`,`speeds in m/s, lengths in m`],[`Can it flow without turning?`,`∂²φ/∂x² + ∂²φ/∂y² = 0`],[`Speed from φ and ψ`,`u = −∂φ/∂x = −∂ψ/∂y<br>v = −∂φ/∂y = ∂ψ/∂x`,`speeds in m/s, lengths in m`],[`Flow between two streamlines`,`q = ψ_2 − ψ_1`]],[`Flow`,0,1,2,3,`Turning, φ and ψ`,4,5,6,7,`Words`,[0],[1]]);
NAGAR.scene(10,3,{
talk:[
["n",`From the old bridge, Deivyanshuu drops a leaf into the river. It floats towards the pier, curves around it, spins and disappears in a whirl.`],
["d",`Bhagavān, the water in front of the pier seems to go down. And behind it, it goes round in circles. How can anyone calculate something so wild?`],
["v",`Not by following each drop. First describe what you see: where the water goes and how fast. Don't ask for the forces yet.`],
["d",`But every leaf takes a different way. Where do I begin?`],
["v",`By not following the leaf. Stay where you are.`]
],
feeling:`<p>Describe flowing water by the speed at each place, not by following each drop. Water doesn't disappear, so where it's narrow it runs fast, and where streamlines are close together the speed is high. A drop can speed up even in steady flow, because it moves to a place where the water is faster. In front of a pier the water dives, rolls up and digs a hole.</p>`,
voice:{who:`The bridge pier speaks`,text:`<p>The river splits in front of me,<br>it dives along my face, and rolls.<br>You see it close above, the free<br>blue water. Underneath it bores holes.</p><p>Each flood takes out a little more<br>from where I stand. I cannot bend<br>to look. Put stones around my shore<br>before there's nothing to defend.</p>`},
mistakes:[`People say that a steady flow has no acceleration. Each drop comes to places with another speed.`],
why:[`Nothing changes with time, so a drop follows the same line that you see at any moment.`,`It's built so that the same amount flows in and out of every small box.`,`A potential can only exist where the water doesn't turn around itself.`,`For (a) the sum is 2, so water would appear from nowhere. For (b) it's 0.`,`The drop moves to a place where the speed is different.`,`The speed always points along the streamline, and there's no speed along a line of equal potential. So they cross at right angles.`]
});
NAGAR.lesson(10,4,[
["h",`What kinds of energy does water have?`],
["v",`Three. Because it's high, because it's under pressure, and because it moves. Daniel Bernoulli added them up. Divide each by the weight, and all three become a height in metres.`],
["b",`p/(ρg) + V²/(2g) + z = the same everywhere, if nothing is lost`],
["v",`Where does it come from? Take a small piece of water on a streamline. Only pressure and weight push it. Leonhard Euler wrote this down:`],
["b",`dp/ρ + V dV + g dz = 0`],
["v",`Add it up along the streamline and you have Bernoulli. So it holds if the flow is steady, the density stays the same, there's no friction, and you stay on one streamline.`],
["t",`<table><caption>Who leaves out which force?</caption><thead><tr><th>Equation</th><th>Counts</th></tr></thead><tbody><tr><td>Newton</td><td>all: weight, pressure, viscosity, whirls, surface, squeezing</td></tr><tr><td>Reynolds</td><td>weight, pressure, viscosity, whirls</td></tr><tr><td>Navier–Stokes</td><td>weight, pressure, viscosity</td></tr><tr><td>Euler</td><td>weight, pressure</td></tr></tbody></table>`],
["b",`with losses: p₁/(ρg) + V₁²/(2g) + z₁ = p₂/(ρg) + V₂²/(2g) + z₂ + h_L`],
["b",`from class: a tube stands upright, 2 m, water runs down from 5 to 2 m/s, 2.5 m of pressure at the top
loss = 0.35 (V₁ − V₂)²/(2g) = (0.35 × (3 m/s)²)/(2 × 9.81 m/s²) = 0.16 m`],
["b",`at the bottom: p₁/(ρg) + height + (V₁² − V₂²)/(2g) − loss
(V₁² − V₂²)/(2g) = ((5 m/s)² − (2 m/s)²)/(2 × 9.81 m/s²) = 1.07 m
sum = 2.5 m + 2 m + 1.07 m − 0.16 m = 5.41 m`],
["d",`So pressure, speed and height are like three pockets, and the water can move its money from one to another.`],
["v",`And friction is the thief. In a real pipe, something is gone at the end.`],
["h",`Why is this tap dry?`],
["g",FIG.hgl,`Hydraulic grade line (HGL). The pressure in the pipe, drawn as a height, at night and in the morning.`],
["v",`Look at [[hgl]]. At each point of the pipe, draw how high the water would rise in an open tube, p/(ρg) above the pipe. Join the points. This is the hydraulic grade line, HGL. It falls along the pipe, because of friction. The faster the water flows, the steeper it falls.`],
["v",`Add V²/(2g) everywhere, and you get the energy line, EGL, above it. The energy line can only fall, except at a pump. The hydraulic grade line may also rise, where the pipe gets wider and the water slower.`],
["d",`At night it's nearly flat, and the tap is below it. In the morning it's steep, and the tap is above it. So the pressure there is less than the air around it, and it sucks!`],
["v",`That's the whole secret. When they extended the pipe up here, they looked at the tank and forgot the line.`],
["d",`What can be done?`],
["v",`Think of what the loss depends on. A wider pipe, so that the water flows more slowly. Or a small tank up here that fills at night. Or a small pump.`],
["d",`The small tank is the cheapest. It uses the night, when the pressure is there anyway.`],
["h",`How do I measure the flow in a pipe?`],
["d",`To calculate all that, I need to know how much flows in the morning. I can't put a bucket under the main.`],
["v",`Make the pipe narrow for a short piece. There the water has to run faster. So it takes money from another pocket.`],
["d",`From pressure! So where it's narrow, the pressure is lower. I'd have guessed the opposite.`],
["v",`Nearly everybody does. Measure this difference, and you know the flow. The device is called a venturimeter, [[venturi]].`],
["g",FIG.venturi,`Venturimeter. In the narrow part the water is faster and its pressure is lower.`],
["v",`Turn up the flow in [[ventu]] and watch the water in the open tubes. In the middle it falls more and more. [[hLZkPFrQCDk]] shows the same in glass.`],
["s",`ventu`,`The same main with open water tubes on it. Change the flow and watch the level in the middle.`],
["y",`hLZkPFrQCDk`,`A small glass venturi tube on a table (2 minutes).`],
["v",`For the main of 300 mm, narrowed to 150, the mercury shows a difference of 250 mm.`],
["b",`h = reading × (13.6 − 1) = 0.25 m × (13.6 − 1) = 3.15 m of water`],
["v",`What's lost in pressure is gained in speed, h = (V₂² − V₁²)/(2g), and a₁ V₁ = a₂ V₂. Put the second into the first and solve for the flow:`],
["b",`Q = C_d × a₁ a₂ √(2 g h)/√(a₁² − a₂²), C_d = 0.98 for the little that is lost
a₁ = (π/4) × (0.30 m)² = 0.0707 m²
a₂ = (π/4) × (0.15 m)² = 0.0177 m²
√(2 g h) = √(2 × 9.81 m/s² × 3.15 m) = 7.86 m/s
√(a₁² − a₂²) = √((0.0707 m²)² − (0.0177 m²)²) = 0.0685 m²
Q = (0.98 × 0.0707 m² × 0.0177 m² × 7.86 m/s)/(0.0685 m²) = 0.141 m³/s`],
["d",`Why 13.6 − 1?`],
["v",`Because the tubes above the mercury are full of water, which presses on one side too. And Cd is 0.98. It's for the little that friction takes away.`],
["v",`The meter can stand upright or slanted. The formula stays the same, because the tube already counts the height. If the liquid in the tube is lighter than water, for example oil in an inverted U, use (1 − S) in place of (S − 1).`],
["t",`<table><caption>Other meters for a pipe</caption><thead><tr><th>Meter</th><th>How</th><th>C_d</th></tr></thead><tbody><tr><td>Venturi, throat ⅓ to ½ of the pipe</td><td>narrows slowly, widens at 6 to 7°</td><td>0.97 to 0.99</td></tr><tr><td>Orifice plate</td><td>a disc with a hole, cheap, loses about half of h</td><td>0.60 to 0.67</td></tr><tr><td>Nozzle</td><td>between the two</td><td>about 0.95</td></tr><tr><td>Bend</td><td>pressure is higher at the outside of a bend</td><td>found by testing</td></tr><tr><td>Pitot tube</td><td>a bent tube points into the flow and stops the water</td><td>0.98</td></tr></tbody></table>`],
["b",`Pitot: V = 0.98 √(2 g h), h = how much higher the water stands in it than in a normal tube`],
["v",`The Pitot tube gives the speed at one point only. In a pipe the average is about 0.8 to 0.85 of the middle. [[g-pitot]] shows one. The small hole at the tip faces the flow.`],
["p",`g-pitot`,`A real Pitot tube.`],
["h",`How fast does a tank run empty?`],
["v",`At a hole at a depth h, all the height turns into speed. The water comes out as fast as if it had fallen from the surface.`],
["b",`V = √(2 g h)`],
["d",`Then less water should come out as the tank gets emptier.`],
["v",`Yes. Open the hole in [[empty]] and compare how fast the level falls at the beginning and at the end.`],
["s",`empty`,`A tank of 2 m² with a small hole.`],
["v",`And the jet gets narrower just behind the hole, to about 64 % of it. So in a simple hole, only about 62 % of what you'd expect comes through.`],
["b",`C_d = C_c × C_v = 0.64 × 0.97 = 0.62`],
["v",`C_c counts the narrowing, C_v the friction. A short piece of pipe on the hole, three times as long as wide, lets 0.82 through, because the jet fills it again.`],
["b",`time to empty a tank of area A through a hole a: t = 2 A √H/(C_d a √(2g))`],
["h",`Can water run uphill by itself?`],
["d",`The watchman empties the drum with a bent hose. The water first goes up, over the edge, and then down. Without a pump!`],
["g",FIG.siph104,`A siphon. At the top, the pressure is lower than the air around it.`],
["v",`That's a siphon, [[siph104]]. It works as long as the lower end is below the water surface. The speed comes only from that difference h. But at the top the pressure is low:`],
["b",`V = √(2 g h)
at the top: p = p(air) − ρ g z − ρ V²/2`],
["b",`from class: petrol (750 kg/m³), hose of 5 cm, h = 0.75 m, z = 2 m
V = √(2 g h) = √(2 × 9.81 m/s² × 0.75 m) = 3.84 m/s
Q = V × area = 3.84 m/s × 0.00196 m² = 0.0075 m³/s = 7.5 litres per second`],
["b",`ρ g z = 750 kg/m³ × 9.81 m/s² × 2 m = 14 700 N/m² = 14.7 kN/m²
ρ V²/2 = (750 kg/m³ × (3.84 m/s)²)/2 = 5500 N/m² = 5.5 kN/m²
top: 101.3 − 14.7 − 5.5 = 81 kN/m², but petrol boils below 85 kN/m². So the thread breaks`],
["d",`So a siphon can't be as high as I like. For water it can never be 10 m.`],
["v",`In practice about 7 to 8 m.`],
["h",`And in an open stream?`],
["d",`The stream at the mill has no pipe. How do I measure there?`],
["v",`Put a board across it with a notch cut in. The higher the water stands in the notch, the more flows. [[g-notch]] shows such a board. For a notch like a V with 90°:`],
["b",`Q = (8/15) Cd √(2g) tan(θ/2) H^2.5`],
["p",`g-notch`,`A V-notch measuring a stream.`],
["d",`With the power of 2.5! If the water is twice as high, almost six times as much flows.`],
["v",`That's why the V is so good for small flows. The other shapes are in [[weir104]]. Even a little water gives a height that you can read.`],
["g",FIG.weir104,`Weirs seen from the side, and notches seen from the front.`],
["t",`<table><caption>Flow over notches and weirs</caption><thead><tr><th>Shape</th><th>Flow</th></tr></thead><tbody><tr><td>Rectangle, length L</td><td>(2/3) C_d √(2g) L H^1.5</td></tr><tr><td>V with 90° and C_d = 0.6</td><td>1.417 H^2.5</td></tr><tr><td>Trapezium</td><td>rectangle + V, added</td></tr><tr><td>Steps</td><td>rectangle by rectangle, each from its own height</td></tr><tr><td>Broad crest</td><td>1.705 C_d L H^1.5</td></tr><tr><td>Ogee, rounded like the falling water</td><td>C L H^1.5, with C about 2.2</td></tr><tr><td>Drowned, water also stands behind it</td><td>(2/3) C_d √(2g) L (H₁ − H₂)^1.5 + C_d L H₂ √(2g (H₁ − H₂))</td></tr></tbody></table>`],
["b",`rectangle of the length L: Q = (2/3) C_d √(2g) L H^1.5
L = 5 m, H = 0.4 m, C_d = 0.6
√(2g) = 4.43 and 0.4^1.5 = 0.253, with metres and seconds
Q = (2/3) × 0.6 × 4.43 × 5 × 0.253 = 2.24 m³/s`],
["v",`At the ends of a notch that's narrower than the stream, the jet pulls in. Francis takes away 0.1 H from the length for each such end.`],
["v",`And if the water already arrives with the speed V_a, add h_a = V_a²/(2g):`],
["b",`Q = (2/3) C_d √(2g) L [(H + h_a)^1.5 − h_a^1.5]`],
["v",`On a broad crest the water takes the depth at which most of it can pass. That's ⅔ of H, not ⅓ as it stands on one of my boards.`],
["d",`How exact must I read the height?`],
["v",`A small mistake grows with the power of H. With 1 % in H, you get 1.5 % in a rectangle and 2.5 % in a V. But in the V the height is larger for the same flow. So for 30 litres per second and 1.5 mm, it's 1.9 % for a notch of 40 cm and 1.8 % for the V.`],
["h",`What happens in a bend?`],
["v",`When water goes round a corner, it changes its direction. For that, the pipe has to push it. And the water pushes back.`],
["b",`F = ρ Q (V₂ − V₁)`],
["d",`So the bend wants to slide outward. That's why there are blocks of concrete at every bend of the main!`],
["v",`Yes, thrust blocks, as in [[bend104]]. Where one is missing, the pipe pulls apart at the next joint, usually at night, when the pressure is highest.`],
["g",FIG.bend104,`A bend with its thrust block, and the forces of the water on it.`],
["v",`Don't forget the pressure. It pushes on both ends of the bend, and it's usually much more. For a level bend that turns by θ and doesn't get narrower:`],
["b",`F = 2 (p A + ρ Q V) sin(θ/2)`],
["b",`a pipe of 300 mm, 20 m of water, 3.5 m/s, bend of 45°: A = (π/4) × (0.30 m)² = 0.0707 m²`],
["b",`p A = 9.81 kN/m³ × 20 m × 0.0707 m² = 13.9 kN
ρ Q V = ρ A V² = 1000 kg/m³ × 0.0707 m² × (3.5 m/s)² = 870 N = 0.87 kN`],
["b",`F = 2 × (13.9 kN + 0.87 kN) × sin 22.5° = 2 × 14.7 kN × 0.383 = 11.3 kN`],
["d",`In class we got 0.61 kN for this one.`],
["v",`That's only the part from the moving water. The block has to hold both.`],
["h",`Is the average speed good enough?`],
["v",`Not quite. In the middle the water is faster. V² of the average isn't the average of V². So there are two factors, α for the energy and β for the momentum:`],
["b",`α = ∫u³ dA/(V³ A)
β = ∫u² dA/(V² A)`],
["t",`<table><caption>The two factors</caption><thead><tr><th>Flow</th><th>α</th><th>β</th></tr></thead><tbody><tr><td>Laminar in a pipe</td><td>2</td><td>4/3</td></tr><tr><td>Laminar between two plates</td><td>1.54</td><td>1.2</td></tr><tr><td>Turbulent in a pipe</td><td>1.03 to 1.06</td><td>about 1.02</td></tr><tr><td>Same speed everywhere</td><td>1</td><td>1</td></tr></tbody></table>`]
]);
NAGAR.sheet(10,4,[[`Bernoulli`,`p/ρg + V²/2g + z = const`,`V in m/s, heads in m`],[`With a loss`,`H₁ = H₂ + h_L`],[`Correction factors`,`α = ∫u³ dA/(V³ A)<br>β = ∫u² dA/(V² A)`,`speeds in m/s`],[`Venturimeter`,`Q = C_d a_1 a_2√(2gh)/√(a_1² − a_2²)`,`Q in m³/s, areas in m², heads and lengths in m`],[`Mercury gauge`,`h = 12.6 x`,`h in m of water, x in m of mercury`],[`Pitot tube`,`V = C √(2 g h)`,`V in m/s, heads in m`],[`Orifice`,`C_d = C_c × C_v`],[`Tank emptying`,`T = 2A (√H_1 − √H_2)/(C_d a √(2g))`,`T in s, areas in m², H₁ and H₂ in m`],[`Rectangular weir`,`Q = (2/3) C_d √(2g) L H^(3/2)`,`Q in m³/s, areas in m², heads and lengths in m`],[`Drowned weir`,`Q = (2/3) C_d √(2g) L (H₁ − H₂)^1.5 + C_d L H₂ √(2g (H₁ − H₂))`,`Q in m³/s, areas in m², heads and lengths in m`],[`V-notch`,`Q = (8/15) C_d √(2g) tan(θ/2) H^(5/2)`,`Q in m³/s, areas in m², heads and lengths in m`],[`V-notch of 90°, C_d = 0.6`,`Q = 1.417 H^2.5`,`H in m, Q in m³/s (the 1.417 is for metres)`],[`Broad crest`,`Q = 1.705 C_d L H^1.5`,`L and H in m, Q in m³/s (the 1.705 is for metres)`],[`Ogee`,`Q = C L H^1.5, C about 2.2`,`L and H in m, Q in m³/s (the 2.2 is for metres)`],[`Momentum`,`F = ρ Q (V₂ − V₁)`,`ρ in kg/m³, Q in m³/s, V in m/s, F in N`],[`Bend in a pipe`,`F = 2 (p A + ρ Q V) sin(θ/2)`,`p in N/m², Q in m³/s, V in m/s, F in N`]],[`Energy`,0,1,2,[3],[0],`Meters in a pipe`,3,4,5,[1],`Orifice and tank`,6,7,`Weirs`,8,9,10,11,12,13,[2],`Force of the water`,14,15]);
NAGAR.scene(10,4,{
talk:[
["n",`On the upper lanes, Deivyanshuu opens a tap. It hisses and sucks in air.`],
["d",`Bhagavān, I've just been to the tank on the hill. It's full, and it stands higher than this tap. So the water should come by itself. Why does it come in the morning at five and not at eight?`],
["v",`At five, everyone is asleep. At eight, the whole town is drawing water. What changes in the pipe?`],
["d",`It flows faster. But the tank is still as high as before.`],
["v",`Then something must be lost on the way. Let's follow one litre from the tank to the tap and keep an account of its energy.`]
],
feeling:`<p>Water has energy from its height, its pressure and its speed, and it can change one into another. Friction takes some away. The hydraulic grade line shows how high the water would rise at each point. A tap above this line stays dry. In a narrow part of a pipe the water is faster and its pressure is lower, and from that we can measure the flow.</p>`,
voice:{who:`The tap on the hill speaks`,text:`<p>At five I sing, at eight I sigh,<br>I breathe in air and give you none.<br>The tank is full, the tank is high,<br>but on the way to me it's gone.</p><p>The lower lanes have had their share,<br>the pipe has had its toll to take.<br>Build me a small tank standing there<br>that fills while no one is awake.</p>`},
mistakes:[`People put in 0.25 m. The mercury is 13.6 times as heavy, but water stands on the other side, so 12.6 are left.`,`People use 3/2 for the V. In a V the width grows with the height too, so it's 5/2.`,`People divide the volume by the flow at the start and get half the time.`],
why:[`The energy line includes the speed. Take V²/2g away, and you have the line of height and pressure.`,`Its walls are smooth and widen slowly, so very little is lost.`,`The width of the notch grows with the height too, so there's one H more than in a rectangle.`,`0.1 × (13.6 − 1) = 1.26 m.`,`The jet gets narrower, which is Cc, and a little slower, which is Cv.`,`The pressure is the distance between the pipe and the line. If the pipe lies above it, the pressure is below that of the air.`]
});
NAGAR.lesson(10,5,[
["h",`What must be the same in the model?`],
["v",`First the shape. Every length is smaller by the same factor. Then the forces. In the river, gravity pulls the water along, and its own mass keeps it going. The ratio of the two must be the same in the tray and in the river.`],
["b",`Fr = V/√(g L)`],
["v",`This ratio is called the Froude number. If it's equal, the waves and the currents look the same.`],
["d",`g is the same in both. So if L is 100 times smaller, V must be 10 times smaller.`],
["v",`Yes. And everything else follows from that.`],
["b",`speed: √L → 1/10
time: √L → 1/10
flow: L^2.5 → 1/100 000`],
["b",`force: L³
power: L^3.5, with the same liquid`],
["v",`From class: a spillway at 1 to 25. In the model 1.5 m/s, 50 litres per second on a width of 1 m, and 0.35 kW lost in the jump.`],
["b",`real speed = 1.5 m/s × √25 = 7.5 m/s
real flow = 0.05 m³/s × 25^2.5 = 156 m³/s, on a width of 25 m: (156 m³/s)/(25 m) = 6.25 m³/s for each metre
real power = 0.35 kW × 25^3.5 = 27 300 kW`],
["g",FIG.model,`One flood in the river and in the tray.`],
["v",`[[model]] compares one flood in the river and in the tray, 1 to 100. A flood of 1000 m³/s becomes:`],
["b",`flow in the model = flow/(length scale)^2.5
100^2.5 = 100 000
(1000 m³/s)/100 000 = 0.01 m³/s = 10 litres per second`],
["v",`In [[CK2orOC3Zs0]] you can watch such a river in a tray.`],
["y",`CK2orOC3Zs0`,`A river finds a new way in a tray of sand (2 minutes).`],
["d",`That's a garden hose or two. And a flood that lasts ten hours takes one hour in the tray!`],
["h",`When is gravity not the important force?`],
["d",`If I want to test a pipe or a submarine, there's no surface with waves. Is it still the Froude number?`],
["v",`No. There friction between the layers matters. The ratio of mass to friction is the Reynolds number.`],
["b",`Re = ρ V L/μ`],
["v",`It also tells you what kind of flow you have. In a pipe below about 2000, the water moves in smooth layers. Above 4000 it's turbulent. Raise the speed in [[reyn]] and read Re when the thread breaks up. [[ZcXUO3qKWWg]] shows it in a real tube.`],
["s",`reyn`,`Water in a glass tube of 20 mm. Raise the speed until the thread of dye breaks up.`],
["y",`ZcXUO3qKWWg`,`The same with glowing dye in a real tube (half a minute).`],
["d",`For the Reynolds number, V × L must stay the same. So in a small model the water has to be faster, not slower!`],
["v",`Yes. That's just the opposite. So with the same water, you can't have both. You have to decide which force rules.`],
["t",`<table><caption>Which force rules?</caption><thead><tr><th>Number</th><th>Formula</th><th>Compares inertia with</th><th>Use it for</th></tr></thead><tbody><tr><td>Reynolds</td><td>ρ V L/μ</td><td>viscosity</td><td>pipes, submarines, slow flow</td></tr><tr><td>Froude</td><td>V/√(g L)</td><td>weight</td><td>rivers, spillways, waves, ships</td></tr><tr><td>Euler</td><td>V/√(p/ρ)</td><td>pressure</td><td>high pressure, cavitation</td></tr><tr><td>Weber</td><td>V/√(σ/(ρ L))</td><td>surface tension</td><td>drops, thin sheets</td></tr><tr><td>Mach</td><td>V/(speed of sound)</td><td>squeezing</td><td>fast air, above 0.3</td></tr></tbody></table>`],
["b",`from class: a parachute of 7 m falls at 5.5 m/s. Model 1 to 12 in the same air, equal Reynolds number: speed of the model = 5.5 m/s × 12 = 66 m/s, and the force is the same, 1020 N`],
["v",`A ship needs both, because it makes waves and rubs on the water. So you tow the model at the Froude speed and measure the whole force. Then you calculate the rubbing of the model with a formula and take it away. What's left comes from waves, and it grows with L³. At the end you add the rubbing of the real ship. William Froude found this way.`],
["h",`How do I find such numbers for something new?`],
["d",`For a river people have already found the Froude number. What if nobody has studied my problem yet?`],
["v",`Then count. Write down everything that could play a part. For the drag on a ball: the force, the density, the speed, the diameter and the viscosity. That's five. They're all made of three things: mass, length and time.`],
["b",`number of groups = quantities − dimensions (Buckingham) = 5 − 3 = 2 → two numbers describe everything: F/(ρ V² D²) and ρ V D/μ`],
["d",`So I don't have to test each of the five separately. If I plot the first number against the second, I get one curve for all balls in all liquids!`],
["v",`That's the power of it. It saves thousands of tests. Edgar Buckingham put it into a rule: the number of groups is the number of quantities minus the number of basic dimensions.`],
["t",`<table><caption>Dimensions (M mass, L length, T time)</caption><thead><tr><th>Quantity</th><th>Dimension</th><th>Quantity</th><th>Dimension</th></tr></thead><tbody><tr><td>Speed</td><td>L T⁻¹</td><td>Pressure, stress, E</td><td>M L⁻¹ T⁻²</td></tr><tr><td>Acceleration</td><td>L T⁻²</td><td>Viscosity μ</td><td>M L⁻¹ T⁻¹</td></tr><tr><td>Flow Q</td><td>L³ T⁻¹</td><td>Viscosity ν</td><td>L² T⁻¹</td></tr><tr><td>Density</td><td>M L⁻³</td><td>Surface tension</td><td>M T⁻²</td></tr><tr><td>Unit weight</td><td>M L⁻² T⁻²</td><td>Work, energy</td><td>M L² T⁻²</td></tr><tr><td>Force</td><td>M L T⁻²</td><td>Power</td><td>M L² T⁻³</td></tr></tbody></table>`],
["v",`To find the groups, choose three quantities that together contain M, L and T, one for the size, one for the movement, one for the mass: here D, V and ρ. They may not form a group by themselves. Then join each of the others with them, with unknown powers:`],
["b",`ρᵃ Vᵇ Dᶜ F has no dimension: M: a + 1 = 0
T: −b − 2 = 0
L: −3a + b + c + 1 = 0`],
["b",`a = −1, b = −2, c = −2, so F/(ρ V² D²)`],
["v",`If there are only three or four quantities, you can do it in one step, after Lord Rayleigh: y = C × x₁ᵃ × x₂ᵇ × x₃ᶜ. But the number C comes only from a test.`],
["d",`And it's also a check. If the two sides of an equation have different units, it must be wrong.`],
["v",`That check alone has saved many examinations.`],
["h",`Are there limits?`],
["d",`The river is 200 m wide and 2 m deep. At 1 to 100, the water in my tray is only 2 cm deep. Doesn't it stick to the bottom?`],
["v",`It does. The flow gets too smooth, and surface tension becomes important, which the river doesn't even notice. So river models are often made deeper than they should be, for example 1 to 100 in length and 1 to 20 in depth. This is called a distorted model.`],
["b",`speed: √(depth scale)
flow: length scale × (depth scale)^1.5
time: length scale/√(depth scale)`],
["b",`harbour, 1 to 400 in length and 1 to 40 in depth: a tide of 16 hours = 57 600 s takes (57 600 s × √40)/400 = 911 s in the model`],
["b",`roughness n: (depth scale)^(2/3)/√(length scale)
1 to 800 and 1 to 40: 40^(2/3)/√800 = 11.7/28.3 = 0.41, so n in the river is 0.41 of the model's
the model is 1/0.41 = 2.42 times rougher`],
["d",`Doesn't that make it wrong?`],
["v",`A little. So you first play back a flood that you know, and change the roughness of the bed until the tray shows what really happened. Only then do you trust it with a flood that hasn't come yet.`],
["d",`I'd like to do that with the flood that went around the wall.`]
]);
NAGAR.sheet(10,5,[[`Buckingham`,`groups = quantities − dimensions`],[`Reynolds`,`Re = ρVL/μ`,`V in m/s, L in m, ρ in kg/m³, μ in N·s/m²`],[`Froude`,`Fr = V/√(gL)`,`V in m/s, L in m`],[`Euler, Weber, Mach`,`Eu = V/√(p/ρ)<br>We = V/√(σ/(ρ L))<br>Ma = V/c`,`speeds V and c in m/s, p in N/m², σ in N/m, L in m`],[`Reynolds model, speed`,`V_r = ν_r/L_r`,`V in m/s, L in m, ρ in kg/m³, μ in N·s/m²`],[`Froude model`,`speed and time: √L_r<br>force: L_r³<br>power: L_r^3.5`,`V in m/s, L in m`],[`Froude discharge ratio`,`Q_r = L_r^(5/2)`,`V in m/s, L in m`],[`Distorted model, roughness`,`(n in the river)/(n in the model) = (depth scale)^(2/3)/√(length scale)`]],[`Finding groups`,0,[1],`Numbers`,1,2,3,[0],`Models`,4,5,6,7]);
NAGAR.scene(10,5,{
talk:[
["n",`On the ghat stands a long tray of sand. Deivyanshuu has shaped the bend of the river in it and pours water from a jug.`],
["d",`Bhagavān, the town built its flood wall without trying it first, and the river went around it. I'd like to try the new one here, in the tray. But can I trust it? The river is a hundred times larger. Maybe water in a tray behaves quite differently.`],
["v",`That's the right doubt. In some ways it does. But if you know which forces are important, you can choose the speed in the tray so that it tells you the truth.`],
["d",`So it isn't enough to make everything smaller by the same factor.`],
["v",`No. That's only the beginning.`]
],
feeling:`<p>A model tells the truth if the important forces have the same ratio as in reality. For rivers and waves it's the Froude number, and for pipes and submerged bodies the Reynolds number. From that follow the speed, time and flow in the model. First test it with something that you already know.</p>`,
voice:{who:`The tray of sand speaks`,text:`<p>I am a river, very small,<br>my floods come pouring from a jug.<br>But ask me right, and I'll tell all<br>that your great river ever dug.</p><p>They never asked. They built their wall<br>from what they hoped the stream would do.<br>An hour with me, and it would fall<br>in sand, and not on top of you.</p>`},
mistakes:[`People take 100³ for the flow. The flow is an area times a speed: L² × L<sup>1/2</sup>.`],
why:[`It compares the mass that keeps the water moving with the pull of gravity.`,`Speed goes with the square root of L and area with L², and together that makes L^2.5.`,`7 − 3 = 4.`,`In a full pipe there's no surface, so gravity makes no waves. Friction decides.`,`Time goes with √25 = 5.`,`In a small model, the water would be so shallow that surface tension and smooth flow would falsify everything.`]
});
NAGAR.lesson(10,6,[
["h",`What happens when the water is stopped?`],
["v",`The water right at the valve stops first. The water behind it is still coming and presses it together. Then the next bit stops, and the next. So a wave of high pressure runs back through the pipe, at about 1200 m/s. [[hammer]] shows it on its way. In the first part of [[wave]] you can close the valve yourself, and [[epkbpCwp_bU]] shows a real test.`],
["s",`wave`,`The wave in our pipe, 2400 m long, slowed down and without friction. First part: closed at once. Second part: closed in 40 seconds.`],
["y",`epkbpCwp_bU`,`Water hammer and a surge tank on a test bench (2 minutes).`],
["v",`The speed of the wave comes from the squeezing of the water, and the pipe gives way a little too:`],
["b",`c = √(K/ρ)/√[1 + D K/(t E)]`],
["b",`K: stiffness of water 2 × 10⁹, E: of steel 200 × 10⁹ N/m², so K/E = 0.01
600 mm wide, wall 15 mm: D/t = (600 mm)/(15 mm) = 40
√(K/ρ) = √((2 × 10⁹ N/m²)/(1000 kg/m³)) = 1414 m/s
√[1 + 40 × 0.01] = 1.18
c = (1414 m/s)/1.18 = 1195 m/s`],
["g",FIG.hammer,`The wave of pressure runs from the valve back to the tank.`],
["b",`Δp = ρ c V, with c rounded to 1200 m/s and V = 1.5 m/s
Δp = 1000 kg/m³ × 1200 m/s × 1.5 m/s = 1 800 000 N/m² = 1.8 N/mm²`],
["b",`as a height: (1 800 000 N/m²)/(9810 N/m³) = 183 m of water`],
["d",`183 m on top of the 40 m! And the pipe was made for 60 m.`],
["v",`Nikolai Joukowsky found this formula in Moscow, where the pipes kept bursting. In [[12.1#What happens when the pump suddenly stops?|chapter 12.1]] you'll use it for the main of the town, and for a valve that closes slowly.`],
["h",`How slowly must a valve be closed?`],
["d",`If they'd closed it slowly, would the wave not come at all?`],
["v",`The wave runs to the tank and comes back, and then it takes pressure away. If the valve isn't closed yet when it returns, the full pressure never builds up.`],
["b",`time there and back: 2 L/c = (2 × 2400 m)/(1200 m/s) = 4 s`],
["v",`So anything faster than 4 seconds is as bad as at once. Take ten times as long, and it's harmless.`],
["b",`closed slowly in the time T = 40 s: Δp = ρ L V/T = (1000 kg/m³ × 2400 m × 1.5 m/s)/(40 s) = 90 000 N/m²
as a height: (90 000 N/m²)/(9810 N/m³) = 9 m of water`],
["v",`This is the average while the valve closes. The wave swings to both sides of it, so the peak can be twice as high, about 18 m. Beside 183 m that's still harmless. Compare both in the second part of [[wave]].`],
["v",`Between the two, up to about 1.5 times the 4 seconds, my class takes ρ c V × 4/T. And the wall of the pipe must bear the normal pressure and the blow together: t = p D/(2 × allowed stress).`],
["d",`A note on the valve, "turn slowly, 40 seconds", would have been enough.`],
["v",`Or something that doesn't need a person. An air chamber next to the pump, which works like a cushion. In a power station it's a tall open shaft, a surge tank. [[g-surgetank]] shows two of them.`],
["p",`g-surgetank`,`Two surge tanks on the hill above a power station in Indonesia.`],
["h",`How much does a pipe lose by friction?`],
["d",`Now to ordinary days. How much is lost on the way from the river to the hill?`],
["b",`hf = f L V²/(2 g D)`],
["v",`This is the formula of Darcy and Weisbach. f is the friction factor, about 0.02 for smooth pipes and 0.04 for old rusty ones.`],
["b",`with Q instead of V: V = 4Q/(π D²), and 2 g π²/16 = 12.1, so h_f = f L Q²/(12.1 D⁵) in metres and seconds`],
["v",`Watch out. Some books use the friction coefficient f′ = f/4, and write 4 f′. If a question says "coefficient of friction 0.005", it's this small one. Antoine Chézy's formula says the same with C = √(8g/f):`],
["b",`V = C √(R S), for a pipe R = D/4 and S = h_f/L`],
["d",`The speed is squared. And if I want the same flow through a pipe of half the diameter, the speed is four times as high.`],
["v",`So the loss is 16 times as large from the speed, and twice as large from the D below the line: 32 times.`],
["d",`Then a pipe that's a bit too small is a mistake you pay for every day, in electricity.`],
["g",FIG.pipeD,`Head loss–diameter curve. The loss for the same flow through pipes of different size, compared with a pipe of 300 mm.`],
["v",`This is the head loss–diameter curve, [[pipeD]]. The diameter D runs sideways, the loss h_f upwards. It falls with 1/D⁵, so a little more width saves a lot.`],
["h",`Where does f come from?`],
["v",`If the water moves slowly in smooth layers, f is 64/Re, and the wall doesn't matter. In nearly all water pipes the flow is turbulent. Then the roughness of the wall decides too. Lewis Moody drew a chart for that.`],
["h",`What does the flow look like inside the pipe?`],
["g",FIG.prof106,`Velocity profiles (laminar and turbulent). The speed across a pipe, for the same flow.`],
["v",`These are velocity profiles, [[prof106]]. The laminar one is a parabola. The turbulent one is flat in the middle and steep at the wall.`],
["v",`If it's laminar, the speed is a parabola, and in the middle it's twice the average. The force between the layers grows evenly from zero in the middle to its largest value at the wall:`],
["b",`u = (Δp/L)(R² − r²)/(4 μ)
V = u_max/2, found at r = 0.707 R`],
["b",`Δp = 32 μ V L/D² = 128 μ Q L/(π D⁴)
τ₀ = Δp D/(4 L)`],
["b",`from class: oil of 0.1 N·s/m² and 900 kg/m³, 3.5 litres per second, 50 mm, 300 m
area = (π/4) × (0.05 m)² = 0.00196 m²
V = (0.0035 m³/s)/(0.00196 m²) = 1.78 m/s
Re = ρ V D/μ = (900 kg/m³ × 1.78 m/s × 0.05 m)/(0.1 N·s/m²) = 802, a pure number, so laminar`],
["b",`Δp = 32 μ V L/D² = (32 × 0.1 N·s/m² × 1.78 m/s × 300 m)/(0.05 m)² = 684 000 N/m²
τ₀ = Δp D/(4 L) = (684 000 N/m² × 0.05 m)/(4 × 300 m) = 28.5 N/m²`],
["v",`That's the law of Hagen and Poiseuille. Half the diameter means 16 times the pressure. Between two flat plates with the gap B, it's similar:`],
["b",`V = (Δp/L) B²/(12 μ) = ⅔ u_max
if one plate moves with U, add U y/B to the speed`],
["v",`When it's turbulent, whirls carry fast water outward and slow water inward. That works like an extra viscosity, and Prandtl described it with a mixing length of 0.4 y, y being the distance from the wall. Then the speed follows a logarithm:`],
["v",`The two numbers in it come from the 0.4: 2.303/0.4 = 5.75, and 1.5/0.4 = 3.75.`],
["b",`u* = √(τ₀/ρ)
(u_max − u)/u* = 5.75 log(R/y)
u_max = V + 3.75 u*`],
["v",`You find the average speed at 0.223 R from the wall. From class: a pipe of 300 mm, 2 m/s in the middle, 1.6 m/s at 100 mm from it.`],
["b",`R = 150 mm, and the second place is y = 150 − 100 = 50 mm from the wall
u_max − u = 2 m/s − 1.6 m/s = 0.4 m/s = u* × 5.75 × log(150/50)
u* = (0.4 m/s)/(5.75 × 0.477) = 0.146 m/s`],
["b",`V = u_max − 3.75 u* = 2 m/s − 3.75 × 0.146 m/s = 1.45 m/s
Q = V × area = 1.45 m/s × 0.0707 m² = 0.103 m³/s`],
["v",`Right at the wall there's still a thin calm layer, δ′ = 11.6 ν/u*. If the bumps k of the wall are hidden in it, the pipe counts as smooth. If they stick out, it's rough:`],
["t",`<table><caption>Smooth or rough? (J. Nikuradse)</caption><thead><tr><th>k/δ′</th><th>Wall</th><th>f</th></tr></thead><tbody><tr><td>below 0.25</td><td>smooth</td><td>0.316/Re^0.25, up to Re = 100 000</td></tr><tr><td>0.25 to 6</td><td>in between</td><td>from Moody's chart</td></tr><tr><td>above 6</td><td>rough</td><td>1/√f = 2 log(R/k) + 1.74, Re doesn't matter</td></tr></tbody></table>`],
["v",`And pipes get rougher with the years. The bumps grow evenly: k = k₀ + α t. From class: 300 mm, f was 0.020 when new and 0.025 after 10 years. After 25 years?`],
["b",`1/√f = 2 log(R/k) + 1.74, R = 150 mm
new: 1/√0.020 = 7.07, so R/k = 463, k = 0.324 mm
after 10 years: 1/√0.025 = 6.32, so R/k = 196, k = 0.765 mm
α = (0.765 mm − 0.324 mm)/(10 years) = 0.044 mm a year
after 25 years: k = 0.324 mm + 0.044 mm × 25 = 1.43 mm
R/k = (150 mm)/(1.43 mm) = 105, so f = 0.030`],
["v",`On the board R/k itself was taken as a straight line, which gives 0.035. But it's k that grows evenly.`],
["d",`So an old pipe with rust on the inside loses more, though it has the same diameter on paper.`],
["h",`And bends and valves?`],
["v",`Each one takes something, K V²/2g. For a sharp entry K is 0.5, for a bend about 0.3 to 1, and at the end of the pipe 1. In a long main you can forget them. In the pipes of a house they're most of the loss.`],
["t",`<table><caption>Small losses</caption><thead><tr><th>Where</th><th>Loss</th></tr></thead><tbody><tr><td>Sharp entry</td><td>0.5 V²/2g</td></tr><tr><td>Sudden widening</td><td>(V₁ − V₂)²/2g</td></tr><tr><td>Sudden narrowing</td><td>about 0.5 V₂²/2g, exactly (1/C_c − 1)²</td></tr><tr><td>Bend, elbow, valve</td><td>K V²/2g</td></tr><tr><td>End of the pipe</td><td>V²/2g</td></tr></tbody></table>`],
["b",`from class: 0.25 m³/s, from 200 to 400 mm: V = Q/A, V₁ = (0.25 m³/s)/(0.0314 m²) = 7.96 m/s
V₂ = (0.25 m³/s)/(0.1257 m²) = 1.99 m/s
loss = (V₁ − V₂)²/(2g) = (5.97 m/s)²/(2 × 9.81 m/s²) = 1.8 m`],
["b",`power that's lost = γ Q × loss = 9.81 kN/m³ × 0.25 m³/s × 1.8 m = 4.4 kN·m/s = 4.4 kW`],
["v",`Why the square of the difference? The fast jet shoots into slow water and whirls. You get it from the momentum and Bernoulli together. So widen a pipe slowly.`],
["h",`How much power can a pipe bring?`],
["b",`P = γ Q (H − h_f)`],
["d",`If more water flows, more is lost. So somewhere there's a best Q.`],
["v",`Yes: when the loss is a third of the whole height, h_f = H/3. Then two thirds arrive, 67 %.`],
["b",`time to empty a tank A through a pipe a: t = (A/a) √(2 H K/g), with K = f L/D + 1.5`],
["h",`What if the water can choose between two ways?`],
["d",`In the town there are loops. Water can reach a street from two sides. How do I know how much comes from each?`],
["v",`Look at [[ways106]]. It shares itself so that the loss is the same on both ways. If one were easier, more water would go there, until it isn't easier any more.`],
["g",FIG.ways106,`Pipes in a row, pipes side by side, and three tanks whose pipes meet at J.`],
["d",`Like people choosing between two roads.`],
["v",`You start with a guess. Then go round the loop and add up the losses, plus for one direction and minus for the other. If it isn't zero, correct all the flows in the loop by a little.`],
["b",`ΔQ = −Σ(r Q²)/Σ(2 r Q)`],
["v",`Hardy Cross invented this too. After two or three rounds it fits.`],
["d",`The same man, and the same idea as with the beams. Guess, see what's left over, and share it out.`],
["t",`<table><caption>Pipes together</caption><thead><tr><th>In a row</th><th>Side by side</th></tr></thead><tbody><tr><td>Q is the same</td><td>h_f is the same</td></tr><tr><td>losses add up</td><td>flows add up</td></tr><tr><td>one pipe instead: L/D⁵ = L₁/D₁⁵ + L₂/D₂⁵ + ...</td><td>same length and f: D^2.5 = D₁^2.5 + D₂^2.5 + ...</td></tr></tbody></table>`],
["v",`From class: a pipe of 20 cm, 2000 m, 20 m of height, f = 0.015. Then a second one is laid beside the last 1200 m.`],
["b",`before: h_f = f L Q²/(12.1 D⁵), in metres and seconds: 20 = (0.015 × 2000 × Q²)/(12.1 × 0.2⁵)
Q = 0.0508 m³/s = 50.8 litres per second`],
["b",`after: beside the last 1200 m each pipe carries Q/2, so the loss there is a quarter
length that counts = 800 m + (1200 m)/4 = 1100 m
Q = 50.8 litres per second × √((2000 m)/(1100 m)) = 68.5 litres per second, 35 % more`],
["h",`And if three tanks meet at one point?`],
["v",`That's the last part of [[ways106]]. Guess the height of the energy line at the meeting point J. That gives the loss and so the flow in each pipe. What comes in must go out. If it doesn't fit, change the guess.`],
["b",`from class: tank 1 at 135 m, 1.5 m³/s through 1000 mm, 3000 m, f = 0.015
in metres and seconds: h_f = (0.015 × 3000 × 1.5²)/(12.1 × 1⁵) = 8.4 m
H_J = 135 m − 8.4 m = 126.6 m`],
["b",`tank 2 at 120 m, lower than J, so water runs into it, through 500 mm, 600 m, f = 0.024
h_f = 126.6 m − 120 m = 6.6 m
in metres and seconds: 6.6 = (0.024 × 600 × Q²)/(12.1 × 0.5⁵), so Q = 0.42 m³/s
for tank 3: 1.5 m³/s − 0.42 m³/s = 1.08 m³/s`]
]);
NAGAR.sheet(10,6,[[`Laminar, speed`,`u = (Δp/L)(R² − r²)/(4 μ)<br>V = u_max/2`,`speeds in m/s, lengths in m`],[`Hagen–Poiseuille`,`h_f = 32μVL/(ρgD²)`,`V in m/s, L, D and h_f in m, μ in N·s/m²`],[`Laminar, loss of pressure`,`Δp = 32 μ V L/D² = 128 μ Q L/(π D⁴)`,`V in m/s, Q in m³/s, Δp in N/m²`],[`Between two plates`,`V = (Δp/L) B²/(12 μ) = ⅔ u_max`,`speeds in m/s, lengths in m`],[`Shear at the wall`,`τ₀ = Δp D/(4 L)`],[`Darcy–Weisbach`,`h_f = fLV²/(2gD)`],[`Loss from the flow`,`h_f = f L Q²/(12.1 D⁵)`,`Q in m³/s, L, D and h_f in m (the 12.1 is for metres)`],[`Friction factor`,`laminar: f = 64/Re<br>smooth: f = 0.316/Re^0.25<br>rough: 1/√f = 2 log(R/k) + 1.74`],[`Small friction coefficient`,`f′ = f/4, so h_f = 4 f′ L V²/(2 g D)`,`speeds in m/s, lengths in m`],[`Chézy`,`V = C √(R S)`,`V in m/s, R in m`],[`Shear speed`,`u* = √(τ₀/ρ)`,`u* in m/s, τ₀ in N/m², ρ in kg/m³`],[`Turbulent`,`(u_max − u)/u* = 5.75 log(R/y)<br>u_max = V + 3.75 u*`,`speeds in m/s, lengths in m`],[`Calm layer at the wall`,`δ′ = 11.6 ν/u*`,`ν in m²/s, u* in m/s, δ′ in m`],[`Roughness of an old pipe`,`k = k₀ + α t`],[`Pipes in a row, one pipe instead`,`L/D⁵ = L₁/D₁⁵ + L₂/D₂⁵ + ...`],[`Pipes side by side, one pipe instead`,`D^2.5 = D₁^2.5 + D₂^2.5 + ...`],[`Hardy Cross`,`ΔQ = −Σ(r Q|Q|)/(2 Σ r|Q|)`],[`Power at the end of a pipe`,`P = γ Q (H − h_f), largest at h_f = H/3`],[`Emptying a tank through a pipe`,`t = (A/a) √(2 H K/g), K = f L/D + 1.5`,`t in s, H, L and D in m`],[`Speed of the wave`,`c = √(K/ρ)/√[1 + D K/(t E)]`,`c in m/s, K and E in N/m², D and t in m`],[`Water hammer, valve shut quickly`,`Δp = ρ c V`,`ρ in kg/m³, c and V in m/s, Δp in N/m²`],[`Water hammer, valve shut slowly`,`Δp = ρ L V/T`,`L in m, V in m/s, T in s, Δp in N/m²`],[`Wall of a pipe`,`t = p D/(2 × allowed stress)`]],[`Laminar flow`,0,1,2,3,4,`Loss in a pipe`,5,6,7,8,9,[0],[1],`Turbulent flow`,10,11,12,13,`Several pipes`,14,15,16,[2],`Power and emptying`,17,18,`Water hammer`,19,20,21,22]);
NAGAR.scene(10,6,{
talk:[
["n",`The rising main lies open along a metre of its length. Brown water drips from the split.`],
["d",`Bhagavān, the gauge in the pump house never showed more than 40 m. This pipe was tested for 60 m. The night watchman says that there was a power cut, and they closed the valve as quickly as they could. They did it to protect the pump. How could that burst the pipe?`],
["v",`Think about what was in the pipe. 2400 m of water, all of it moving.`],
["d",`That's hundreds of tonnes! And they stopped it in one or two seconds.`],
["v",`Like a goods train that hits a wall. It had nowhere to go but outward.`]
],
feeling:`<p>When flowing water is stopped suddenly, a wave of pressure runs through the pipe, ρcV, which can be many times the normal pressure. Close valves more slowly than the wave needs to run there and back. In daily use, a pipe loses pressure by friction. With half the diameter, the loss is 32 times as large for the same flow.</p>`,
voice:{who:`The rising main speaks`,text:`<p>Two thousand metres, moving on,<br>all night I climbed up to the hill.<br>One turn, one hand, the flow was gone,<br>and I was told to stand there, still.</p><p>You cannot stop a train with doors.<br>I burst, for I had nowhere else.<br>Next time, turn slow, and count the fours<br>and tens. I'll carry all your wells.</p>`},
mistakes:[`People choose the pipe for the usual pressure. The worst moment decides.`,`In (c) people use f = 0.02. First look whether it's laminar: with 1000 kg/m³ Re is only 700.`,`People mix up the signs. Walk around the loop in one direction: flow with you is plus, against you minus.`],
why:[`In smooth flow the wall has no influence, and the factor depends only on the Reynolds number.`,`The water loses as much as if the difference in speed had been stopped completely.`,`If a third of the height is lost by friction, the product of flow and remaining height is largest.`,`The wave hasn't come back yet, so the full pressure builds up.`,`Both begin and end at the same points, so the loss between those points must be the same.`,`The water can rise in the tank, and so it doesn't have to stop all at once.`]
});
NAGAR.lesson(10,7,[
["h",`What happens right at the wall?`],
["v",`The very first layer of water sticks to the surface. The next one is slowed down by it, the next a little less. A few millimetres or centimetres further out, the water doesn't notice anything any more. This thin zone is called the boundary layer, [[blayer]]. Ludwig Prandtl discovered it in 1904.`],
["g",FIG.blayer,`Boundary layer on a flat plate. The slow layer along a flat plate. It gets thicker towards the back.`],
["d",`And it gets thicker the further back I go along the boat.`],
["v",`Yes. At first the layers slide smoothly over each other. Then it becomes turbulent and grows faster. For a boat of 40 m, nearly all of it is turbulent.`],
["v",`By agreement, it ends where the water has reached 99 % of its full speed U. x is the distance from the front edge, and Re_x = U x/ν.`],
["t",`<table><caption>The layer on a flat plate</caption><thead><tr><th>Re_x</th><th>Thickness δ</th><th>Friction at x</th><th>Average friction C_D over the length</th></tr></thead><tbody><tr><td>up to 500 000, laminar</td><td>4.64 to 5 x/√Re_x</td><td>0.664/√Re_x</td><td>1.328/√Re</td></tr><tr><td>to 10⁷, turbulent</td><td>0.376 x/Re_x^0.2</td><td>0.059/Re_x^0.2</td><td>0.074/Re^0.2</td></tr><tr><td>to 10⁹</td><td>0.22 x/Re_x^(1/6)</td><td>0.37/(log Re_x)^2.58</td><td>0.455/(log Re)^2.58</td></tr></tbody></table>`],
["v",`If the front part is laminar and the rest turbulent, take 1700/Re away from the average.`],
["b",`from class: air at 6 m/s along a plate of 1 m: Re = U x/ν = (6 m/s × 1 m)/(0.000015 m²/s) = 400 000, a pure number, so laminar`],
["b",`δ at the end = 4.64 x/√Re_x = (4.64 × 1 m)/√400 000 = 0.0073 m = 7.3 mm`],
["b",`pull = C_D × ½ ρ U² × area, C_D = 1.328/√Re, air has 1.226 kg/m³
C_D = 1.328/√400 000 = 0.0021
½ ρ U² = ½ × 1.226 kg/m³ × (6 m/s)² = 22.1 N/m²
both sides, 1 m wide: 0.0021 × 22.1 N/m² × 2 m² = 0.093 N`],
["d",`Along the plate δ grows with √x. So the friction gets weaker toward the back?`],
["v",`Yes, as long as it stays laminar. That's why the same plate feels more pull if you turn its short side along the flow.`],
["h",`What does the layer take away from the flow?`],
["v",`Three things: water, momentum and energy. You describe each by how far you'd have to move the wall to lose the same.`],
["b",`δ* = ∫(1 − u/U) dy
θ = ∫(u/U)(1 − u/U) dy
δ_E = ∫(u/U)(1 − u²/U²) dy`],
["t",`<table><caption>Loss in the layer, as a share of δ</caption><thead><tr><th>Shape of the speed, η = y/δ</th><th>δ*</th><th>θ</th><th>δ_E</th><th>H = δ*/θ</th></tr></thead><tbody><tr><td>straight line, η</td><td>1/2</td><td>1/6</td><td>1/4</td><td>3.0</td></tr><tr><td>parabola, 2η − η²</td><td>1/3</td><td>2/15</td><td>22/105</td><td>2.5</td></tr><tr><td>cubic, 1.5η − 0.5η³</td><td>3/8</td><td>39/280</td><td>0.216</td><td>2.7</td></tr><tr><td>turbulent, η^(1/7)</td><td>1/8</td><td>7/72</td><td>7/40</td><td>1.3</td></tr></tbody></table>`],
["v",`In my class the laminar one was taken as η², which gives 2/3, 2/15 and 4/21. But that would mean no friction at the wall. Theodore von Kármán connected the friction with the lost momentum:`],
["b",`τ₀ = ρ U² dθ/dx`],
["h",`How large is the pull on the boat?`],
["v",`The hull is 40 m long, and 200 m² of it are under water. The boat moves at 6 m/s over the ground, and the river comes towards it at 4 m/s. How fast does the water pass the hull?`],
["d",`At 10 m/s. So it isn't my speed that counts but how fast the water goes by.`],
["b",`Re = speed × length/ν = (10 m/s × 40 m)/(0.000001 m²/s) = 4 × 10⁸
turbulent: log Re = 8.602, so C_D = 0.455/(log Re)^2.58 = 0.455/8.602^2.58 = 0.00177`],
["b",`F = CD × ½ ρ V² × A
= 0.00177 × ½ × 1000 kg/m³ × (10 m/s)² × 200 m² = 17 700 N = 17.7 kN`],
["v",`On the lake it would be only 6 m/s.`],
["b",`Re = (6 m/s × 40 m)/(0.000001 m²/s) = 2.4 × 10⁸, so C_D = 0.0019
F = 0.0019 × ½ × 1000 kg/m³ × (6 m/s)² × 200 m² = 6800 N = 6.8 kN`],
["d",`So here it's 2.6 times as much, just because of the current. And the engine has to do that at a water speed of 10 m/s.`],
["v",`And power is force times speed. So the engine needs about 4.3 times as much power. That's why it smokes.`],
["h",`Is there another kind of drag?`],
["d",`If I turn the boat sideways, it would be even worse. But the surface is the same.`],
["v",`Then the water can't follow the shape any more. It comes away from the surface, and behind the boat there's a zone full of whirls. The pressure there is low, so it sucks the boat back. This is pressure drag, or form drag.`],
["v",`Where exactly? Behind the widest place the flow gets slower and the pressure rises. The layer has to run against that pressure. Near the wall it has little energy, so it stops there and turns back. That's the point of separation, and there the slope du/dy at the wall is zero.`],
["g",FIG.sep107,`Velocity profiles at flow separation. The speed near a curved wall. At the third place the lowest layer has stopped, after that it flows back.`],
["v",`Go through [[sep107]] from left to right. At the first two places all the water moves forward. The third place is called the separation point. After it the lowest water runs backward.`],
["t",`<table><caption>How to keep the flow on the wall</caption><thead><tr><th>Way</th><th>Example</th></tr></thead><tbody><tr><td>Get narrow slowly</td><td>fish, aeroplane wing, venturi 6°</td></tr><tr><td>Suck the slow layer away</td><td>slots in a wing</td></tr><tr><td>Blow fast air into it</td><td>flaps</td></tr><tr><td>Move the wall along</td><td>turning cylinder</td></tr><tr><td>Make it turbulent</td><td>dents of a golf ball</td></tr></tbody></table>`],
["g",FIG.wake,`A round body and a streamlined one. The streamlined one leaves hardly any whirls.`],
["v",`Compare the two bodies in [[wake]], and put both into the current in [[drag]]. In [[XF4KzAWSyMk]] you see how the whirls break off behind a round rod.`],
["s",`drag`,`First part: a round pier. Second part: a streamlined one. Third part: a golf ball.`],
["y",`XF4KzAWSyMk`,`Red and green dye show how whirls break off behind a round rod, first on one side and then on the other (1 minute).`],
["d",`So a fish is shaped for the back, not for the front!`],
["v",`Exactly. A round front is quite good. What matters is that the back gets narrow slowly. Trucks, towers and bridge piers are all judged by that.`],
["d",`And a golf ball? It has little dents all over. Doesn't that make it rougher?`],
["v",`It does, and that's on purpose. The dents make the layer turbulent. A turbulent layer has more energy near the surface and stays on longer, so the zone of whirls gets smaller. The ball flies twice as far. Look at the third part of [[drag]].`],
["b",`drag = C_D × ½ ρ V² × A, with A as seen from the front`],
["t",`<table><caption>C_D, about</caption><thead><tr><th>Body</th><th>C_D</th></tr></thead><tbody><tr><td>Ball, slow, Re below 0.2</td><td>24/Re</td></tr><tr><td>Ball, up to Re = 10 000</td><td>24/Re + 3/√Re + 0.34</td></tr><tr><td>Car</td><td>0.3 to 0.6</td></tr><tr><td>Bus</td><td>0.6 to 0.8</td></tr><tr><td>Falling person</td><td>1.0 to 1.3</td></tr><tr><td>Round chimney</td><td>1.2, or 0.33 when the layer is turbulent</td></tr><tr><td>Building</td><td>0.8 to 1.6</td></tr></tbody></table>`],
["b",`from class: chimney 2.5 m wide, 50 m high, wind 80 km/h = 22.2 m/s: the layer is turbulent, so C_D = 0.33`],
["b",`½ ρ = 0.6 for air of 1.2 kg/m³, A = 2.5 × 50 = 125 m²
drag = 0.33 × 0.6 kg/m³ × (22.2 m/s)² × 125 m² = 12 200 N = 12.2 kN
it acts at half the height: moment at the foot = 12.2 kN × 25 m = 306 kN·m`],
["h",`How does a grain of sand fall?`],
["d",`In still water, a small grain sinks very slowly. Is that the same drag?`],
["v",`The same, but the grain is so small that only the stickiness counts. George Stokes found the force, and from it the speed at which the grain sinks.`],
["b",`F = 3 π μ d V`],
["v",`It's right for round grains between about 0.0002 and 0.2 mm, in calm water without walls nearby. For two grains of the same stuff, the speed goes with d². A small air bubble follows the same law, only upward.`],
["b",`V = g (G − 1) d²/(18 ν)`],
["b",`a grain of sand of 0.02 mm, G − 1 = 1.65: V = (9.81 m/s² × 1.65 × (0.00002 m)²)/(18 × 0.000001 m²/s) = 0.00036 m/s`],
["d",`A third of a millimetre in a second. To sink 3 m, it needs more than two hours!`],
["v",`Remember that number. It will tell us how large the tank of the water works has to be.`],
["h",`And what lifts an aeroplane?`],
["v",`The wing pushes air downward, and the air pushes the wing up. Seen in another way, the air above is faster, so the pressure there is lower. It's the same for the roof of the market shed.`],
["b",`lift = C_L × ½ ρ V² × A
for a thin wing C_L = 2π sin α, α being the angle to the wind`],
["v",`A ball that spins drags the air around. On one side it adds to the wind, on the other it works against it. So it's pushed to the side. H. G. Magnus described this, and every spin bowler uses it.`],
["b",`kite from class: 1 m², weight 10 N, string 30 N at 45°, wind 30 km/h = 8.33 m/s: ½ ρ V² A = ½ × 1.226 kg/m³ × (8.33 m/s)² × 1 m² = 42.6 N
sideways: 30 N × cos 45° = 21.2 N, so C_D = (21.2 N)/(42.6 N) = 0.50
up: 10 N + 21.2 N = 31.2 N, so C_L = (31.2 N)/(42.6 N) = 0.73`],
["d",`So the wind that took the roof off and the wing of an aeroplane are one and the same thing.`]
]);
NAGAR.sheet(10,7,[[`Laminar thickness`,`δ = 5 x/√Re_x<br>Re_x = U x/ν`,`U in m/s, x and δ in m, ν in m²/s`],[`Turbulent thickness`,`δ = 0.376 x/Re_x^0.2`],[`Shear at the plate`,`τ₀ = ρ U² dθ/dx`,`ρ in kg/m³, U in m/s, τ₀ in N/m²`],[`Friction at x`,`laminar: 0.664/√Re_x<br>turbulent: 0.059/Re_x^0.2`],[`Drag of a plate, laminar`,`C_D = 1.328/√Re`],[`Drag of a plate, turbulent`,`C_D = 0.455/(log Re)^2.58`],[`Drag of a plate, up to Re = 10⁷`,`C_D = 0.074/Re^0.2`],[`Displacement thickness`,`δ* = ∫(1 − u/U) dy`,`speeds u and U in m/s`],[`Momentum thickness`,`θ = ∫(u/U)(1 − u/U) dy`,`speeds u and U in m/s`],[`Energy thickness`,`δ_E = ∫(u/U)(1 − u²/U²) dy`,`speeds u and U in m/s`],[`Shape factor`,`H = δ*/θ`],[`Drag`,`F = C_D ½ ρ V² A`,`ρ in kg/m³, V in m/s, A in m², F in N`],[`Lift`,`C_L × ½ ρ V² × A<br>thin wing: C_L = 2π sin α`,`ρ in kg/m³, V in m/s, A in m², force in N`],[`Lift of 1 m of a wing`,`ρ U Γ`,`U in m/s, Γ in m²/s, force in N`],[`Stokes`,`F = 3 π μ d V`,`μ in N·s/m², d in m, V in m/s, F in N`],[`Settling`,`V_s = g(G − 1)d²/(18ν)`,`V_s in m/s, d in m, ν in m²/s`]],[`Layer on a flat plate`,0,1,2,3,4,5,6,[0],`How much is lost in the layer`,7,8,9,10,[1],`Drag and lift`,11,12,13,14,15,[3]]);
NAGAR.scene(10,7,{
talk:[
["n",`At the ferry point, the motorboat creeps upstream. The engine roars, and black smoke hangs above the water.`],
["d",`Bhagavān, on the lake this boat is fast. The engine turns just as quickly here. And the water in front of it isn't a wall. It lets the boat through. So what is holding it back?`],
["v",`The water beside it. Put your hand flat into the stream, along the flow. Nothing stands in front of it, and still you feel a pull.`],
["d",`Yes, along the whole of my hand. As if the water were sticking to it.`],
["v",`It is. The layer that touches your hand doesn't move at all. Let's start from there.`]
],
feeling:`<p>Water sticks to every surface, and the layers near it are slowed down. This boundary layer pulls on a boat, roughly with the square of the speed at which the water passes it. If the shape gets narrow too quickly, the water comes away and leaves whirls that hold it back. Very small grains sink slowly, and the speed goes with the square of their size.</p>`,
voice:{who:`The ferry boat speaks`,text:`<p>Upon the lake I'm quick and proud,<br>I leave a feather on the blue.<br>But here the river, brown and loud,<br>takes hold of me, and won't let through.</p><p>It isn't at my bow it stands,<br>it's all along my sides it clings,<br>ten thousand little pulling hands.<br>Give me an engine fit for these things.</p>`},
mistakes:[`People take 6 m/s, the speed over the ground. The hull only feels the water.`,`In (b) people put in μ for ν. Then the density must stand in the formula too.`],
why:[`In smooth flow the layer grows with the square root of the distance.`,`There the water at the wall is just about to flow backward.`,`For a very slow small ball, the force depends only on viscosity, size and speed.`,`In a smooth layer it's 2.59. In a turbulent one it's about 1.3, because the speed is more even.`,`It stays close to the surface longer, so the zone of whirls behind it is smaller.`,`A turbulent layer stays on the ball longer, so the zone behind it that sucks is smaller.`]
});
NAGAR.lesson(10,8,[
["h",`How fast does water run in a canal?`],
["v",`Gravity pulls it down the slope, and the bed and the sides hold it back. Robert Manning put it into a formula that everyone uses:`],
["b",`V = (1/n) R^(2/3) S^(1/2), in metres and seconds
n: how rough the canal is, S: its slope
R = A/P: area of the water divided by the wet edge`],
["v",`S is the slope. n is the roughness. And R is the hydraulic radius, the area of the water divided by the length of bed and sides that it touches.`],
["d",`Why does R help? More water with less contact, so less that holds it back?`],
["v",`Exactly. Now the canal: 4 m wide, 1.5 m deep, falling 0.4 m in a kilometre. When it's clean, n is 0.015.`],
["b",`A = 4 m × 1.5 m = 6 m²
wet edge P = 1.5 m + 4 m + 1.5 m = 7 m
R = A/P = (6 m²)/(7 m) = 0.857 m
S = (0.4 m)/(1000 m) = 0.0004`],
["b",`V = (1/n) R^(2/3) √S
= (1/0.015) × 0.857^(2/3) × √0.0004 = 1.20 m/s`],
["b",`Q = V × A = 1.20 m/s × 6 m² = 7.22 m³/s`],
["v",`With weeds, n becomes 0.025.`],
["b",`V = old speed × old n/new n = (1.20 m/s × 0.015)/0.025 = 0.72 m/s`],
["g",FIG.manning,`Cross-section with normal depths. How deep the same 7.2 m³/s stands in the clean and in the weedy canal.`],
["v",`The depth stands in A and in R, so you find it by trying. Take 2.19 m:`],
["b",`A = 4 m × 2.19 m = 8.76 m²
P = 4 m + 2 × 2.19 m = 8.38 m
R = (8.76 m²)/(8.38 m) = 1.045 m`],
["b",`V = (1/0.025) × 1.045^(2/3) × √0.0004 = 0.82 m/s
Q = 0.82 m/s × 8.76 m² = 7.2 m³/s, so it fits: 2.19 m deep`],
["v",`[[manning]] shows both levels.`],
["d",`69 cm higher! So cleaning a canal isn't housekeeping. It's a part of its strength.`],
["t",`<table><caption>Measures of a channel (side slope m to 1, depth y)</caption><thead><tr><th>Shape</th><th>Area A</th><th>Wet edge P</th><th>Width at the top T</th></tr></thead><tbody><tr><td>Rectangle</td><td>B y</td><td>B + 2y</td><td>B</td></tr><tr><td>Triangle</td><td>m y²</td><td>2y √(1 + m²)</td><td>2 m y</td></tr><tr><td>Trapezium</td><td>(B + m y) y</td><td>B + 2y √(1 + m²)</td><td>B + 2 m y</td></tr></tbody></table>`],
["b",`hydraulic radius R = A/P
hydraulic depth D = A/T`],
["b",`from class: B = 10 m, m = 1.5, y = 3 m, S = 0.0003, n = 0.012: A = (B + m y) y = (10 m + 1.5 × 3 m) × 3 m = 43.5 m²
P = B + 2y √(1 + m²) = 10 m + 2 × 3 m × 1.803 = 20.8 m
R = A/P = (43.5 m²)/(20.8 m) = 2.09 m`],
["b",`V = (1/0.012) × 2.09^(2/3) × √0.0003 = 2.36 m/s
Q = A V = 43.5 m² × 2.36 m/s = 102.6 m³/s`],
["t",`<table><caption>Roughness n</caption><thead><tr><th>Channel</th><th>n</th></tr></thead><tbody><tr><td>Smooth concrete</td><td>0.012 to 0.014</td></tr><tr><td>Brick</td><td>0.015 to 0.017</td></tr><tr><td>Clean earth</td><td>0.020 to 0.025</td></tr><tr><td>River with weeds and stones</td><td>0.030 to 0.050</td></tr></tbody></table>`],
["v",`Antoine Chézy's older formula is V = C √(R S). The two belong together: C = R^(1/6)/n. And for a bed of loose stones with the size d in metres, A. Strickler found n = d^(1/6)/21. In my class it's 24, for a slightly different size of stone.`],
["v",`If a river is much wider than deep, R is simply the depth. Then:`],
["b",`q = y^(5/3) √S/n
20 % more depth gives 1.2^(5/3) = 1.36 times the flow`],
["d",`Why does the water run steadily and not faster and faster, like a ball on a slope?`],
["v",`Because friction grows with the speed, until it holds the weight. That's called uniform flow. The pull along the bed is then:`],
["b",`τ₀ = γ R S
3 m wide, 1.5 m deep, S = 0.0002: R = (4.5 m²)/(6 m) = 0.75 m
τ₀ = 9810 N/m³ × 0.75 m × 0.0002 = 1.5 N/m²`],
["h",`Which kinds of flow are there?`],
["t",`<table><caption>Kinds of flow</caption><thead><tr><th>Name</th><th>Depth</th><th>Example</th></tr></thead><tbody><tr><td>Uniform</td><td>same everywhere</td><td>long straight canal</td></tr><tr><td>Gradually varied</td><td>changes slowly over kilometres</td><td>behind a weir</td></tr><tr><td>Rapidly varied</td><td>changes within metres</td><td>hydraulic jump</td></tr><tr><td>Spatially varied</td><td>water comes in or goes out along the way</td><td>roof gutter, side weir</td></tr><tr><td>Unsteady</td><td>changes with time</td><td>flood wave, gate that's closed</td></tr></tbody></table>`],
["h",`How do I measure the speed?`],
["g",FIG.vel108,`Isovels and velocity profile. Lines of equal speed in a canal, and the speed over the depth.`],
["v",`In [[vel108]] the lines of equal speed are called isovels. The curve beside them is the velocity profile. Its fastest point lies a little below the surface.`],
["v",`That's because the sides slow the water and small cross currents carry slow water to the top. For the average, hang a current meter in the water, like the one in [[g-currentmeter]]. The water turns its propeller, and the faster it flows, the faster it turns:`],
["b",`shallow: V at 0.6 of the depth
deeper: (V at 0.2 + V at 0.8)/2`],
["b",`2.0 m/s at 0.2 and 0.5 m/s at 0.8 of the depth: V = (2.0 m/s + 0.5 m/s)/2 = 1.25 m/s`],
["p",`g-currentmeter`,`A current meter. The water turns the propeller, and the wires carry the count to the bank.`],
["v",`Or let a float drift. The average is 0.8 to 0.95 of the speed at the surface.`],
["h",`Which shape carries the most?`],
["d",`If I dig a new canal with 6 m² of area, should it be wide and shallow or narrow and deep?`],
["v",`Neither. You want the least contact. A half circle would be best, but it's hard to dig. For a rectangle, the width should be twice the depth. For sloping sides, the best is half of a hexagon.`],
["b",`in all these shapes: R = y/2`],
["t",`<table><caption>Best shapes</caption><thead><tr><th>Shape</th><th>Rule</th><th>R</th></tr></thead><tbody><tr><td>Rectangle</td><td>B = 2y</td><td>y/2</td></tr><tr><td>Triangle</td><td>right angle at the bottom</td><td>y/(2√2)</td></tr><tr><td>Trapezium</td><td>half a hexagon, sides at 60°</td><td>y/2</td></tr><tr><td>Trapezium with given sides</td><td>B = 2y (√(1 + m²) − m)</td><td>y/2</td></tr><tr><td>Round pipe, most water</td><td>y = 0.94 of the diameter</td><td>0.29 of the diameter</td></tr><tr><td>Round pipe, highest speed</td><td>y = 0.81 of the diameter</td><td>0.304 of the diameter</td></tr></tbody></table>`],
["d",`A pipe carries the most when it's not quite full?`],
["v",`Yes. The last bit adds a lot of wall and hardly any area.`],
["d",`This canal is 4 wide and 1.5 deep. With 3.46 by 1.73 it would have been a little better.`],
["h",`Why does a stone in a stream sometimes make a wave and sometimes a dip?`],
["d",`In the mountain stream, the water jumps up over a stone. In the canal, it dips down. What's the difference?`],
["v",`Throw a pebble into each. In the canal, the rings also run upstream. In the mountain stream, they're all washed down.`],
["d",`So in one the water is slower than a wave, and in the other it's faster.`],
["v",`The ratio is the Froude number.`],
["v",`How fast is such a small wave? c = √(g y) in still water. For other shapes than a rectangle, put D = A/T in place of y.`],
["b",`Fr = V/√(g D), or Fr² = Q² T/(g A³)`],
["b",`rings that run down at V + c = 4.2 m/s and up at c − V = 1.4 m/s
V = (4.2 m/s − 1.4 m/s)/2 = 1.4 m/s
c = (4.2 m/s + 1.4 m/s)/2 = 2.8 m/s
y = c²/g = (2.8 m/s)²/(9.81 m/s²) = 0.8 m`],
["v",`On my board 0.2 m stands there, because c was taken as 1.4 m/s. But c is the average of the two, 2.8 m/s.`],
["s",`hump`,`Press "Throw in a pebble" now. We'll come to the stone in a minute, and then the other two will make sense.`],
["b",`our canal: Fr = V/√(g y) = (1.20 m/s)/√(9.81 m/s² × 1.5 m) = 0.31, a pure number`],
["v",`Below 1, the flow is calm, or subcritical. Above 1, it's shooting, or supercritical. At exactly 1 it's critical.`],
["h",`What is special about the critical depth?`],
["v",`Measure the energy from the bed of the canal: the depth and the part from the speed.`],
["b",`E = y + V²/(2g)`],
["g",FIG.energy,`Specific energy curve. For the same flow, the same energy can belong to two depths: one calm and one shooting.`],
["v",`This is the specific energy curve, [[energy]]. The energy E runs sideways and the depth y upwards. Its nose is the critical point, y_c and E_c. The upper branch is calm, subcritical flow, the lower one supercritical.`],
["d",`The curve has a lowest point. So with less energy than that, this flow can't pass at all?`],
["v",`No. That lowest point is the critical depth. For a rectangle:`],
["b",`q is the flow on each metre of width: q = Q/B = (7.22 m³/s)/(4 m) = 1.805 m²/s`],
["b",`yc = (q²/g)^(1/3) = ((1.805 m²/s)²/(9.81 m/s²))^(1/3) = 0.69 m
Ec = 1.5 yc = 1.5 × 0.69 m = 1.04 m`],
["b",`any shape: Q² T = g A³, E_c = y_c + A/(2T)
triangle: y_c = (2 Q²/(g m²))^(1/5), E_c = 1.25 y_c`],
["v",`The two depths with the same energy are called alternate depths:`],
["b",`q²/(2g) = y₁² y₂²/(y₁ + y₂)`],
["b",`from class: 2.5 m wide, 6.48 m³/s, E = 1.5 m: q = (6.48 m³/s)/(2.5 m) = 2.592 m²/s
in metres: y + 2.592²/(19.62 y²) = 1.5 is true for y = 1.30 m (Fr = 0.56) and 0.63 m (Fr = 1.67)`],
["v",`You can also turn it round: for a given energy, the flow is largest at the critical depth.`],
["v",`Now you can explain your stone. In the calm flow, you're on the upper branch. If the bed rises, the energy above it gets smaller, and you move to the left. What happens to the depth?`],
["d",`It gets smaller. So the surface dips! I see it in the first part of [[hump]]. And on the lower branch, going to the left makes the water deeper. So it rises.`],
["v",`I couldn't have said it better. Now play the second part, "Mountain stream", as well. And what if the stone is too high?`],
["d",`Then there isn't enough energy to pass. The water has to pile up in front of it until there is.`],
["v",`That's called choking. You see it at bridges that are too narrow. In a flood, the river stands higher above them than below.`],
["v",`Now with numbers. A canal of 5 m carries 15 m³/s, 2 m deep. How high may a step in the bed be, before the water piles up?`],
["b",`q = (15 m³/s)/(5 m) = 3 m²/s
E = y + q²/(2 g y²) = 2 m + (3 m²/s)²/(2 × 9.81 m/s² × (2 m)²) = 2.115 m
least energy that this flow needs: 1.5 y_c = 1.5 × ((3 m²/s)²/(9.81 m/s²))^(1/3) = 1.457 m`],
["b",`highest step: 2.115 m − 1.457 m = 0.66 m`],
["v",`Or how narrow may a bridge make it?`],
["b",`q_max = √(g (E/1.5)³) = √(9.81 m/s² × ((2.115 m)/1.5)³) = 5.24 m²/s, that's m³/s for each metre
least width = (15 m³/s)/(5.24 m²/s) = 2.86 m`],
["t",`<table><caption>What the surface does</caption><thead><tr><th>Change</th><th>Calm flow</th><th>Shooting flow</th></tr></thead><tbody><tr><td>Bed rises</td><td>water falls</td><td>water rises</td></tr><tr><td>Channel gets narrower</td><td>water falls</td><td>water rises</td></tr><tr><td>Channel gets wider</td><td>water rises</td><td>water falls</td></tr></tbody></table>`],
["v",`If it's narrower than that, it chokes. From class: 3.5 m wide, 15 m³/s, 2 m deep, narrowed to 2.2 m, though 2.63 is the least. In the narrow part it flows critically, 1.68 m deep. So above it the energy must be 1.5 × 1.68 = 2.52 m, and the water rises from 2.00 to 2.35 m.`],
["h",`How hard does water press on a gate in the canal?`],
["v",`Take pressure and momentum together. Divided by the unit weight, that's the specific force. It's smallest at the critical depth, like the energy.`],
["b",`F = A ȳ + Q²/(g A)`],
["b",`gate: 2.5 m in front, 0.2 m behind, the same energy on both sides: q = √[2g y₁² y₂²/(y₁ + y₂)] = √((2 × 9.81 m/s² × (2.5 m)² × (0.2 m)²)/(2.7 m)) = 1.35 m²/s`],
["b",`speeds: V₁ = (1.35 m²/s)/(2.5 m) = 0.54 m/s
V₂ = (1.35 m²/s)/(0.2 m) = 6.74 m/s`],
["b",`push = ½ γ (y₁² − y₂²) − ρ q (V₂ − V₁)
water pressure: ½ × 9.81 kN/m³ × ((2.5 m)² − (0.2 m)²) = 30.5 kN/m
momentum: 1000 kg/m³ × 1.35 m²/s × (6.74 m/s − 0.54 m/s) = 8400 N/m = 8.4 kN/m
push = 30.5 − 8.4 = 22 kN on each metre`],
["h",`What happens when somebody closes a gate quickly?`],
["g",FIG.surge108,`Positive and negative surges. A gate is closed or opened, and four waves run away from it.`],
["v",`A step of water runs along the canal, a surge. [[surge108]] shows all four kinds. Walk beside it at its own speed. Then it stands still for you, and it's just a jump:`],
["b",`speed of the wave in the water that it meets: c = √[g y₂ (y₁ + y₂)/(2 y₁)]`],
["b",`(V₁ + V_w) y₁ = (V₂ + V_w) y₂, for a wave that runs upstream with V_w`],
["b",`from class: 0.9 m deep, 1.5 m/s, the gate closes: y₂ = 1.40 m, V_w = 2.7 m/s`],
["t",`<table><caption>Four surges</caption><thead><tr><th>Gate</th><th>Upstream</th><th>Downstream</th></tr></thead><tbody><tr><td>is closed</td><td>water rises</td><td>water falls</td></tr><tr><td>is opened</td><td>water falls</td><td>water rises</td></tr></tbody></table>`],
["v",`A rising wave stays steep, because its deeper back runs faster than its front. A falling one gets flatter and longer. For that one use V + 2√(g y) = constant.`],
["v",`Here too you try a depth until the flow is right.`],
["b",`before: V + 2√(g y) = 0.5 m/s + 2√(9.81 m/s² × 3 m) = 11.35 m/s
with 2.66 m: V = 11.35 m/s − 2√(9.81 m/s² × 2.66 m) = 1.13 m/s
q = 1.13 m/s × 2.66 m = 3.0 m²/s, right`],
["b",`gate opened, 3 m deep, 0.5 m/s, so that q goes from 1.5 to 3: y₂ = 2.66 m, V₂ = 1.13 m/s`],
["v",`In my class this came out as 0.2 m and 15 m/s. That's the other solution of the equation, and it makes no sense here.`]
]);
NAGAR.sheet(10,8,[[`Hydraulic radius and depth`,`R = A/P<br>D = A/T`],[`Rectangle`,`A = B y<br>P = B + 2y`],[`Triangle, sides m to 1`,`A = m y²<br>P = 2y √(1 + m²)<br>T = 2 m y`],[`Trapezium, sides m to 1`,`A = (B + m y) y<br>P = B + 2y √(1 + m²)<br>T = B + 2 m y`],[`Round pipe`,`most water: y = 0.94 × diameter<br>highest speed: y = 0.81 × diameter`],[`Chézy`,`V = C √(R S)<br>C = R^(1/6)/n`,`V in m/s, R in m`],[`Manning`,`V = (1/n) R^(2/3) S^(1/2)`,`V in m/s, R in m`],[`Strickler`,`n = d^(1/6)/21`],[`Wide channel`,`q = y^(5/3) √S/n`],[`Shear at the bed`,`τ₀ = γ R S`],[`Best shape`,`rectangle: B = 2y, R = y/2<br>triangle: right angle, R = y/(2√2)<br>trapezium: half a hexagon, R = y/2`],[`Best trapezium with given sides`,`B = 2y (√(1 + m²) − m)`],[`Specific energy`,`E = y + q²/(2gy²)`,`q in m³/s for each metre of width, y and E in m`],[`Froude`,`Fr = V/√(gD)`,`V in m/s, lengths in m`],[`Froude, any shape`,`Fr² = Q² T/(g A³)`,`Q in m³/s, A in m², T and y in m`],[`Critical depth`,`y_c = (q²/g)^(1/3)<br>E_c = 1.5 y_c`,`q in m³/s for each metre of width, y_c and E_c in m`],[`Critical flow, any shape`,`Q² T = g A³<br>E_c = y_c + A/(2T)`,`Q in m³/s, A in m², T and y in m`],[`Critical flow, triangle`,`y_c = (2 Q²/(g m²))^(1/5)<br>E_c = 1.25 y_c`,`Q in m³/s, A in m², T and y in m`],[`Specific force`,`F = A ȳ + Q²/(g A)`,`Q in m³/s, A in m², ȳ in m`],[`Correction factors`,`α = ∫V³ dA/(V̄³ A)<br>β = ∫V² dA/(V̄² A)`,`V in m/s, lengths in m`],[`Small wave`,`c = √(g y)`,`c in m/s, y in m`],[`Speed of a wave`,`c = √[g y₂ (y₁ + y₂)/(2 y₁)]`,`c in m/s, depths in m`],[`Current meter`,`shallow: V at 0.6 of the depth<br>deeper: (V at 0.2 + V at 0.8)/2`,`V in m/s`]],[`Shapes`,0,1,2,3,4,[0],`Uniform flow`,5,6,7,8,9,[1],`Best shape`,10,11,[3],`Energy and critical flow`,12,13,14,15,16,17,18,19,[2],[4],`Waves and measuring`,20,21,22,[5]]);
NAGAR.scene(10,8,{
talk:[
["n",`The canal is full to the brim. At one place the water runs over the bank into a field.`],
["d",`Bhagavān, the gate at the head is open as far as always. They measure the same 7 m³/s as ten years ago. And ten years ago there was a metre of dry bank. Where does the extra water come from?`],
["v",`There's no extra water. It's the same amount. But look at the bottom.`],
["d",`There's mud and long weeds. So the water can't run as fast any more?`],
["v",`And if it's slower, but the same amount has to pass, what must it do?`],
["d",`It has to stand higher!`]
],
feeling:`<p>The speed in a canal depends on its slope, its roughness and how much of the bed it touches. If weeds make it rough, the water gets slower and has to stand higher to carry the same flow. Below a Froude number of 1 the flow is calm, above it, it's shooting. At the critical depth, a given flow passes with the least energy.</p>`,
voice:{who:`The canal speaks`,text:`<p>I carry what I always did,<br>not one drop more, not one drop less.<br>But in my bed the weeds have hid,<br>and mud, and so I rise, and press</p><p>against the bank, and over it.<br>It's not the water that has grown.<br>Come clean my bed, a little bit<br>each year, and I will keep my own.</p>`},
mistakes:[`People take the depth for R. That's only right if the river is much wider than deep.`,`People take the average first and then the third power. The average of the cubes is larger than the cube of the average.`],
why:[`Then the water touches the least wall for its area.`,`At this depth V²/2g is half of the depth, so together it's 1.5 yc.`,`(2²/9.81)^(1/3) = 0.74 m.`,`Over the hump there's less energy, and on the calm branch less energy means less depth.`,`V = q/y = 3/1.2 = 2.5 m/s, and a small wave runs at √(9.81 × 1.2) = 3.43 m/s. So Fr = 2.5/3.43 = 0.73. The water is slower than the wave.`,`For the same area, it touches the least wall of all shapes with sloping sides.`]
});
NAGAR.lesson(10,9,[
["h",`Why does it reach so far?`],
["v",`Imagine the river as a very long gentle ramp. It falls 0.4 m in a kilometre. If the water at the weir is 1 m higher, and the surface were completely level, how far back would it reach?`],
["d",`1 m divided by 0.4 m per kilometre is 2.5 km!`],
["v",`And it isn't even level. The water must still flow, so the surface falls a little towards the weir. So it reaches still further.`],
["g",FIG.backwater,`Backwater curve (M1 profile). The water surface above the raised weir. The height is drawn 200 times too large.`],
["v",`[[backwater]] shows a backwater curve, type M1. The distance from the weir runs sideways, the height of the water upwards. Upstream it creeps towards the normal depth y_n.`],
["h",`How do I calculate the shape?`],
["v",`Look at a short piece. The bed falls by S₀, and friction takes away Sf. The difference goes into a change of depth.`],
["b",`dy/dx = (S₀ − Sf)/(1 − Fr²)`],
["d",`If friction takes away just what the slope gives, the top is zero. Then the depth doesn't change. That must be the normal depth.`],
["v",`Yes. Near the weir the water is deep and slow, so there's hardly any friction, and the depth changes nearly as fast as the bed falls. Further up it gets shallower and faster, and the two come closer.`],
["v",`This formula assumes that the depth changes slowly, that the pressure grows straight with the depth, and that friction is the same as in uniform flow at that depth, with Sf in place of the slope. Written with the energy it's even simpler:`],
["b",`dE/dx = S₀ − Sf
Sf = n² V²/R^(4/3)`],
["h",`Can you show me the numbers?`],
["v",`The canal from [[10.8#How fast does water run in a canal?|chapter 10.8]]: normal depth 1.5 m, and 2.5 m at the weir. Go in steps. From 2.5 to 2.4 m:`],
["b",`q = 1.805 m²/s
at 2.5 m: V = (1.805 m²/s)/(2.5 m) = 0.722 m/s
E₁ = y + V²/(2g) = 2.5 m + (0.722 m/s)²/(2 × 9.81 m/s²) = 2.527 m`],
["b",`at 2.4 m: V = (1.805 m²/s)/(2.4 m) = 0.752 m/s
E₂ = 2.4 m + (0.752 m/s)²/(2 × 9.81 m/s²) = 2.429 m`],
["b",`S_f = n² V²/R^(4/3): 0.000102 and 0.000113, average 0.000108
step = (E₁ − E₂)/(S₀ − S_f) = (0.0978 m)/(0.0004 − 0.000108) = 334 m`],
["d",`A third of a kilometre for only 10 cm!`],
["b",`the same steps, added up
2.5 → 2.0 m: 1.9 km
2.5 → 1.6 m: 4.6 km`],
["v",`And it never gets quite back to 1.5 m. It just comes closer and closer.`],
["v",`One more from class, in shooting flow: a wide channel, S₀ = 0.004, n = 0.015, q = 8 m²/s, and the depth is 1 m. How far to the normal depth?`],
["b",`y_n = (q n/√S₀)^0.6 = (8 × 0.015/√0.004)^0.6 = 1.47 m
y_c = (q²/g)^(1/3) = ((8 m²/s)²/(9.81 m/s²))^(1/3) = 1.87 m, so it's steep, and we're below both`],
["b",`E = y + q²/(2 g y²): 4.262, 3.376 and 2.981 m
S_f = n² q²/y^(10/3): 0.0144, 0.0071 and 0.0040
from 1.00 m to 1.234 m: average S_f = 0.0108, step = (4.262 m − 3.376 m)/(0.0108 − 0.004) = 131 m
from 1.234 m to 1.469 m: average S_f = 0.00557, step = (3.376 m − 2.981 m)/(0.00557 − 0.004) = 251 m
together: 131 m + 251 m = 382 m`],
["v",`You choose the depths and get the lengths. That's the direct step method. In the standard step method you choose the lengths, for example 100 m, and try depths until the energy fits. You need it for rivers, where every cross-section is different.`],
["v",`Raise the weir in [[backw]] and read how deep the fields 1 km upstream stand under water.`],
["s",`backw`,`The canal with its weir. Choose how much the weir is raised.`],
["d",`So the fields at 1 km stand under 70 cm more than before. They had no chance.`],
["h",`From which end do I start?`],
["d",`Why did you begin at the weir and not at the top?`],
["v",`In calm flow, news travels upstream. The weir tells the water above it what to do. So begin there. In shooting flow, nothing can travel upstream. There you begin at the top and go down.`],
["d",`So before I calculate anything, I have to ask who is in charge.`],
["v",`Who is in charge is called the control. It's a weir, a gate, a fall, or a place where the slope changes.`],
["h",`Why are there twelve kinds of curves?`],
["d",`My book lists M1, M2, M3, S1 and so on. Do I have to learn them all by heart?`],
["v",`No, if you know how they're made. The letter tells you about the slope. M is mild, where the normal flow is calm. S is steep, where it's shooting. Then draw two lines: the normal depth and the critical depth. The number tells you where the water is: 1 above both, 2 between them, 3 below both. [[profiles]] shows the three on a mild slope, and [[gvf109]] shows all twelve.`],
["b",`critical slope of a wide channel: S_c = g n²/y_c^(1/3)
mild: S₀ below it
steep: S₀ above it`],
["g",FIG.profiles,`Flow profiles on a mild slope (M1, M2, M3). The three curves on a mild slope, and where you meet them.`],
["b",`M1: behind a weir
M2: before a fall
M3: after a gate with a small opening`],
["g",FIG.gvf109,`Gradually varied flow profiles. All twelve curves. Red is the critical depth, dashed blue the normal depth.`],
["t",`<table><caption>The twelve curves</caption><thead><tr><th>Slope</th><th>Above both lines (1)</th><th>Between (2)</th><th>Below both (3)</th></tr></thead><tbody><tr><td>Mild, y_n above y_c</td><td>M1: dam</td><td>M2: fall</td><td>M3: gate</td></tr><tr><td>Steep, y_n below y_c</td><td>S1: dam, after a jump</td><td>S2: from mild to steep</td><td>S3: gate</td></tr><tr><td>Critical, y_n = y_c</td><td>C1: dam</td><td>–</td><td>C3: gate</td></tr><tr><td>Level bed</td><td>–</td><td>H2: fall</td><td>H3: gate</td></tr><tr><td>Rising bed</td><td>–</td><td>A2: fall</td><td>A3: gate</td></tr></tbody></table>`],
["v",`Three rules are enough to draw them. In zones 1 and 3 the depth grows along the flow, in zone 2 it shrinks. A curve comes to the normal depth slowly, like a road that joins another. And it would cross the critical depth at a right angle, but there the formula isn't right any more, because the change is too quick.`],
["h",`What happens where the slope changes?`],
["t",`<table><caption>From one slope to another</caption><thead><tr><th>From</th><th>To</th><th>What you see</th></tr></thead><tbody><tr><td>mild</td><td>steep</td><td>M2, critical depth at the edge, then S2</td></tr><tr><td>steep</td><td>mild</td><td>a jump, either before the edge with S1 or after it with M3</td></tr><tr><td>mild</td><td>milder</td><td>M1 before the edge</td></tr><tr><td>milder</td><td>mild</td><td>M2 before the edge</td></tr><tr><td>steep</td><td>steeper</td><td>S2 after the edge</td></tr><tr><td>steeper</td><td>steep</td><td>S3 after the edge</td></tr></tbody></table>`],
["v",`In calm flow the change is always before the edge, in shooting flow behind it. Because news travels upstream only in calm water.`],
["b",`from class: 4 m, 1.5 m³/s, S₀ = 0.0008, n = 0.016, somewhere it's 0.30 m deep: q = (1.5 m³/s)/(4 m) = 0.375 m²/s
y_c = ((0.375 m²/s)²/(9.81 m/s²))^(1/3) = 0.24 m
y_n = 0.39 m from Manning, so it's between them on a mild slope: M2`],
["d",`Ours is above both lines on a mild slope. So it's M1. And with the formula I can see whether the depth grows or falls in each zone.`],
["v",`That's all there is to it. Whenever someone wants to build or raise a weir, ask first how far M1 reaches and whose land it is.`]
]);
NAGAR.sheet(10,9,[[`GVF`,`dy/dx = (S_0 − S_f)/(1 − Fr²)`],[`Friction slope`,`S_f = n² V²/R^(4/3)<br>wide: S_f = n² q²/y^(10/3)`,`V in m/s, R and y in m, q in m³/s for each metre of width`],[`Critical slope, wide channel`,`S_c = g n²/y_c^(1/3)`,`y_c in m`],[`Change of energy`,`dE/dx = S₀ − S_f`],[`Direct step`,`Δx = (E_2 − E_1)/(S_0 − S_f), S_f the average of both ends`]],[`Slope of the surface`,0,1,2,[0],[1],`Length, step by step`,3,4]);
NAGAR.scene(10,9,{
talk:[
["n",`A kilometre above the weir, the fields are under water. Seedlings stand in a shallow lake.`],
["d",`Bhagavān, the weir was raised by one metre last year, to store more water. But it's a whole kilometre away! I thought that raised water would be high at the weir and back to normal after a hundred metres or so.`],
["v",`Everyone thought so. Nobody calculated it, and nobody told the farmers here.`],
["d",`How far does it really reach?`],
["v",`Much farther than you'd believe. The river is nearly flat, and the water surface even more so.`]
],
feeling:`<p>When a weir raises the water, the effect reaches for kilometres upstream, because rivers are nearly flat. The depth changes by (S₀ − Sf)/(1 − Fr²) for each metre. In calm flow you begin at the weir and calculate upstream. Before you raise a weir, find out whose fields it will flood.</p>`,
voice:{who:`The quiet water speaks`,text:`<p>You raised a wall, a metre tall,<br>and thought that I would stay near by.<br>But I lie flat. I hardly fall.<br>I reach as far as level I</p><p>can go, through fields and past the mill,<br>to farmers who have never heard.<br>I do no more than keep me still.<br>You should have asked, and sent them word.</p>`},
mistakes:[`People draw a level line from the weir. The water still has to flow, so its surface falls a little, and it reaches further.`],
why:[`The weir holds the water above the normal depth, on a mild slope.`,`The water gets faster towards the edge, and its depth falls from normal to critical.`,`On a steep slope the normal flow is shooting, so its depth is less than the critical one.`,`It comes from how the energy changes with depth: dE/dy = 1 − Fr².`,`Three each on mild and steep slopes, and two each on critical, level and rising ones.`,`In calm flow a disturbance can run upstream, so what happens further down decides.`]
});
NAGAR.lesson(10,10,[
["h",`How high does the water jump?`],
["v",`Energy is lost, so you can't use it here. But the push of the water and its momentum on both sides must fit together. This gives:`],
["b",`y₂ = (y₁/2) × [√(1 + 8 Fr₁²) − 1]`],
["v",`y₁ is the depth before the jump and y₂ after it, as in [[jump]]. The derivation comes from the balance of push and momentum: ½ γ y₁² + ρ q V₁ = ½ γ y₂² + ρ q V₂. Each metre of the weir carries 5 m³/s, and at the bottom the water is 0.5 m deep.`],
["b",`V₁ = q/y₁ = (5 m²/s)/(0.5 m) = 10 m/s
Fr₁ = V₁/√(g y₁) = (10 m/s)/√(9.81 m/s² × 0.5 m) = 4.52`],
["b",`Fr₁² = 4.52² = 20.4
y₂ = (0.5 m)/2 × [√(1 + 8 × 20.4) − 1] = 2.95 m`],
["b",`or: y₁ y₂ (y₁ + y₂) = 2 q²/g = 2 y_c³
the same formula works backward with y₂ and Fr₂`],
["g",FIG.jump,`Hydraulic jump with its energy line. The jump below the weir. The energy line drops by 2.5 m in the foam.`],
["h",`How much energy is destroyed?`],
["b",`EL = (y₂ − y₁)³/(4 y₁ y₂) = (2.95 m − 0.5 m)³/(4 × 0.5 m × 2.95 m) = 2.50 m`],
["b",`power = γ q E_L = 9.81 kN/m³ × 5 m²/s × 2.50 m = 123 kW for each metre of width`],
["d",`For a weir of 50 m, that's more than 6000 kW! And if it isn't destroyed here, it digs up the river bed.`],
["v",`Yes. So the jump is a friend. All of engineering here is about giving it the right place.`],
["h",`Why did it move away?`],
["d",`The concrete ends before the hole. But the jump must have been on the concrete once.`],
["v",`The jump needs exactly 2.95 m of water below. If the river stands that high, it stays. If the river is lower, what happens?`],
["d",`The slow water can't hold the fast water back. So it shoots on further, until it has lost enough speed.`],
["v",`And that's beyond the concrete, on bare sand. Lower the river in [[tailw]] and watch the jump run away. [[v5gXfyViGIE]] shows how a jump forms when the water below is raised. Now think of a big flood. q is larger, so y₂ gets larger. The river rises as well, but not necessarily by the same amount.`],
["s",`tailw`,`The jump below our weir. Change the depth of the river below.`],
["y",`v5gXfyViGIE`,`A jump forms in a glass channel when a small weir is put in at the end (2 minutes).`],
["g",FIG.tail,`Jump height curve and tailwater rating curve. The depth that the jump needs, and the depth that the river has, at different flows. This is an example.`],
["v",`In [[tail]] the first is called the jump height curve, JHC, and the second the tailwater rating curve, TWRC. The flow q runs sideways and the depth upwards. Which one lies higher decides what you have to build.`],
["d",`So it fits at one flow only, where the curves cross, at 5 m³/s on each metre. In smaller floods the river is too low, in larger ones it's too high. And nobody noticed, because they only checked one flood.`],
["v",`That's the lesson. Check the whole range.`],
["h",`How can I hold the jump?`],
["v",`There are several ways. Make the basin deeper, so that there's more water above it. Put a sill at its end. Or place rows of concrete blocks in it that stop the water. A basin like this is called a stilling basin. It should be about 6 times y₂ long.`],
["b",`6 y₂ = 6 × 2.95 m = 18 m`],
["d",`And if the river below is too high?`],
["v",`Then the jump is pressed back against the weir and drowned. The fast water dives under the slow water and runs along the bottom for a long way. That isn't good either.`],
["t",`<table><caption>Where the jump stands</caption><thead><tr><th>Water below, y_t</th><th>Name</th></tr></thead><tbody><tr><td>equal to y₂</td><td>free jump, right at the gate</td></tr><tr><td>less than y₂</td><td>repelled, it runs away</td></tr><tr><td>more than y₂</td><td>drowned</td></tr></tbody></table>`],
["b",`from class: 3 m wide, 18 m³/s, gate open 0.67 m, the jet gets narrower to 0.6 of it: y₁ = 0.6 × 0.67 m = 0.40 m
q = (18 m³/s)/(3 m) = 6 m²/s
V₁ = (6 m²/s)/(0.40 m) = 15 m/s
Fr₁ = (15 m/s)/√(9.81 m/s² × 0.40 m) = 7.57
y₂ = (0.40 m)/2 × [√(1 + 8 × 7.57²) − 1] = 4.08 m`],
["b",`river 3.6 m: repelled
4.08 m: free
5.0 m: drowned`],
["v",`And if the channel isn't a rectangle, start from the specific force: A₁ ȳ₁ + Q²/(g A₁) = A₂ ȳ₂ + Q²/(g A₂). For a triangle with sides 1 to 1 and depths of 0.25 and 1.5 m that gives 0.84 m³/s and a loss of 8 m.`],
["h",`Are all jumps alike?`],
["v",`No. It depends on Fr₁. Up to 1.7 you see only small waves. From 2.5 to 4.5 the jump swings back and forth and sends waves far down the river, which eat the banks. From 4.5 to 9 it's steady, the best kind. Above that it's very rough.`],
["t",`<table><caption>Five kinds of jump</caption><thead><tr><th>Fr₁</th><th>Name</th><th>y₂/y₁</th><th>Energy lost</th></tr></thead><tbody><tr><td>1 to 1.7</td><td>waves only (undular)</td><td>up to 2</td><td>below 5 %</td></tr><tr><td>1.7 to 2.5</td><td>weak</td><td>2 to 3</td><td>5 to 18 %</td></tr><tr><td>2.5 to 4.5</td><td>swinging</td><td>3 to 6</td><td>18 to 45 %</td></tr><tr><td>4.5 to 9</td><td>steady</td><td>6 to 12</td><td>45 to 70 %</td></tr><tr><td>above 9</td><td>strong, rough</td><td>above 12</td><td>above 70 %</td></tr></tbody></table>`],
["b",`share lost: E_L/E₁ = (r − 1)³/[4 r (1 + Fr₁²/2)], with r = y₂/y₁`],
["v",`The length can't be calculated, only measured.`],
["b",`length of the jump: about 6.9 × (y₂ − y₁), or 5 to 6 times y₂`],
["d",`Ours is 4.52, right at the edge. With a bit less, it would swing.`],
["v",`Yes. So I'd change the basin so that Fr₁ gets a little larger. Lower the floor, and the water comes down faster.`]
]);
NAGAR.sheet(10,10,[[`Sequent depth`,`y_2/y_1 = ½[√(1 + 8Fr_1²) − 1]`],[`Both depths`,`y₁ y₂ (y₁ + y₂) = 2 q²/g = 2 y_c³`,`q in m³/s for each metre of width, depths in m`],[`Any shape`,`A₁ ȳ₁ + Q²/(g A₁) = A₂ ȳ₂ + Q²/(g A₂)`,`Q in m³/s, A in m², ȳ in m`],[`Energy loss`,`E_L = (y_2 − y_1)³/(4 y_1 y_2)`],[`Share lost`,`E_L/E₁ = (r − 1)³/[4 r (1 + Fr₁²/2)]<br>r = y₂/y₁`],[`Under a gate`,`Q = C_d b a √(2 g y₁)`,`b, a and y₁ in m, Q in m³/s`],[`Surge celerity`,`c = √[g y_2(y_1 + y_2)/(2 y_1)]`,`c in m/s, depths in m`]],[`Jump`,0,1,2,3,4,[1],[0],`Gate and surge`,5,6]);
NAGAR.scene(10,10,{
talk:[
["n",`Below the weir, the water shoots down and suddenly rises in a wall of foam. Behind it, where the concrete used to end, there is a deep hole.`],
["d",`Bhagavān, the water comes down fast and smooth, and then it jumps up all by itself. I can see no stone and no step there. What makes it jump?`],
["v",`It comes down shallow and very fast. Below, the river is deep and slow. Somewhere the two have to meet, and there's no gentle way from one to the other.`],
["d",`Because shooting water doesn't hear anything from below. So it runs on until it hits the slow water.`],
["v",`Very well put. And in that foam, a great deal of energy is destroyed. We want that. But we want it on the concrete, and not behind it.`]
],
feeling:`<p>When shooting water meets deep slow water, it jumps up and destroys a lot of energy in the foam. The depth after the jump follows from momentum, not from energy. The river below must be just that deep, or the jump moves off the concrete and digs a hole. So check it for small and large floods.</p>`,
voice:{who:`The jump speaks`,text:`<p>I am the place where haste must end,<br>where shallow fast meets deep and slow.<br>I roar, I foam, I am your friend:<br>I take the strength before they go.</p><p>But give me floor on which to stand<br>and water deep enough to hold,<br>or I'll go roaming on the sand<br>and dig a pit, and be less bold.</p>`},
mistakes:[`People use Bernoulli from one side to the other. In the foam energy is lost, so it doesn't hold.`,`In (b) people add the 2.4. Upstream the wave runs against the water.`],
why:[`The forces on both sides balance the change of momentum. Energy goes into the foam.`,`In this range it stays in place and destroys 45 to 70 % of the energy.`,`½ × (√(1 + 8 × 9) − 1) = 3.77.`,`There isn't enough water to hold the fast flow back.`,`(2.5 − 0.5)³/(4 × 0.5 × 2.5) = 1.6 m.`,`They swing back and forth and send waves that travel far and damage the banks.`,`y₁ = 1.8 m and y₂ = 1.8 + 0.6 = 2.4 m: c = √[9.81 × 2.4 × (1.8 + 2.4)/(2 × 1.8)] = 5.24 m/s.`]
});
NAGAR.lesson(10,11,[
["h",`How hard does a jet push?`],
["v",`Go through the plates in [[jets1011]]. When a jet hits a flat plate that stands still, it loses all its speed in that direction.`],
["b",`F = ρ a V²`],
["g",FIG.jets1011,`A jet on five kinds of plates. The red arrow is the force.`],
["t",`<table><caption>Force of a jet</caption><thead><tr><th>Plate</th><th>Force</th><th>Best efficiency</th></tr></thead><tbody><tr><td>Stands still, upright</td><td>ρ a V²</td><td>0, it does no work</td></tr><tr><td>Stands still, at an angle θ to the jet</td><td>ρ a V² sin θ, at a right angle to the plate</td><td>0</td></tr><tr><td>Curved, turns the water back to β from the jet's line</td><td>ρ a V² (1 + cos β)</td><td>0</td></tr><tr><td>One plate that moves away</td><td>ρ a (V − u)²</td><td>30 % at u = V/3</td></tr><tr><td>One curved cup that moves away</td><td>ρ a (V − u)² (1 + cos β)</td><td>59 % at u = V/3</td></tr><tr><td>Many plates on a wheel</td><td>ρ a V (V − u)</td><td>50 % at u = V/2</td></tr><tr><td>Many cups on a wheel</td><td>ρ a V (V − u)(1 + k cos β)</td><td>nearly 100 % at u = V/2</td></tr></tbody></table>`],
["v",`[[cup1011]] shows the angle β of a curved plate. You measure it from the line of the jet to the water that leaves. The smaller β is, the more the water is turned back, and the larger the force.`],
["g",FIG.cup1011,`A jet on a curved plate. β lies between the line of the jet and the water that flows back.`],
["b",`a jet of 100 mm at 30 m/s: a = (π/4) × (0.1 m)² = 0.00785 m²
upright plate: F = 1000 kg/m³ × 0.00785 m² × (30 m/s)² = 7070 N = 7.07 kN
turned back to 60°: 7.07 kN × (1 + cos 60°) = 10.6 kN`],
["v",`On a slanted plate the water shares itself unevenly: Q (1 + cos θ)/2 to the easy side, Q (1 − cos θ)/2 to the other. And a plate that hangs on a hinge swings out until its weight holds it: sin θ = ρ a V²/W.`],
["b",`from class: 50 mm, a = 0.00196 m², 20 m/s, 60°: ρ a V² = 1000 kg/m³ × 0.00196 m² × (20 m/s)² = 785 N
at a right angle to the plate: 785 N × sin 60° = 680 N
along the jet: 680 N × sin 60° = 589 N`],
["v",`Now the plate moves away with speed u. The water catches up only with V − u. In a wheel there's always a next plate, so no water is lost.`],
["b",`F = ρ a V (V − u)
power = F × u`],
["g",FIG.wheel,`Efficiency–speed curve of a Pelton wheel. The power of a wheel at different speeds.`],
["v",`This is the efficiency–speed curve, [[wheel]]. The speed ratio u/V runs sideways and the efficiency η upwards. The top lies at one half.`],
["d",`At u = 0 it's zero and at u = V it's zero. The top is right in the middle, at half the speed of the jet!`],
["v",`With flat plates you get at most half of the energy. Can you see why?`],
["d",`At half the speed, the water leaves the plates still moving. So it takes energy with it.`],
["v",`Lester Pelton saw a better way. He made cups that turn the water back. It comes in, goes round, and leaves in the opposite direction. If the cup moves at half the speed, the water falls out almost standing still.`],
["b",`ηmax = (1 + k cos β)/2 = (1 + cos 15°)/2 = 98 %`],
["v",`Now the design of such a wheel. These numbers have proved themselves:`],
["t",`<table><caption>Pelton wheel</caption><thead><tr><th>What</th><th>Value</th></tr></thead><tbody><tr><td>Speed of the jet</td><td>0.98 √(2 g H)</td></tr><tr><td>Speed of the cups</td><td>0.43 to 0.47 √(2 g H)</td></tr><tr><td>Wheel/jet, m = D/d</td><td>11 to 14</td></tr><tr><td>Number of cups</td><td>15 + m/2</td></tr><tr><td>Angle through which the water is turned</td><td>160 to 170°</td></tr><tr><td>Loss on the cup, k</td><td>0.85 to 0.98</td></tr><tr><td>Jets</td><td>up to 2 on a lying shaft, up to 6 on an upright one</td></tr></tbody></table>`],
["v",`A needle in the nozzle regulates the flow. A deflector turns the jet aside, if the load goes away suddenly, so that you don't have to close the pipe quickly.`],
["b",`from class: two jets, 7500 kW, H = 400 m, η₀ = 0.8, k = 0.85, 15°, u = 0.47 √(2gH)`],
["b",`each jet brings (7500 kW)/2 = 3750 kW: Q = P/(η₀ γ H) = (3750 kW)/(0.8 × 9.81 kN/m³ × 400 m) = 1.19 m³/s`],
["b",`√(2gH) = √(2 × 9.81 m/s² × 400 m) = 88.6 m/s
V = 0.98 × 88.6 m/s = 86.8 m/s
u = 0.47 × 88.6 m/s = 41.6 m/s
d = √[(4 × 1.19 m³/s)/(π × 86.8 m/s)] = 0.132 m = 132 mm`],
["b",`force of both: F = ρ Q (V − u)(1 + k cos β)
= 1000 kg/m³ × 2.39 m³/s × (86.8 m/s − 41.6 m/s) × (1 + 0.85 × cos 15°) = 197 000 N = 197 kN`],
["t",`<table><caption>Efficiencies</caption><thead><tr><th>Name</th><th>From</th><th>To</th></tr></thead><tbody><tr><td>Nozzle</td><td>γ Q H</td><td>energy of the jet</td></tr><tr><td>Wheel</td><td>energy of the jet</td><td>runner</td></tr><tr><td>Hydraulic</td><td>γ Q H</td><td>runner</td></tr><tr><td>Mechanical</td><td>runner</td><td>shaft</td></tr><tr><td>Overall η₀</td><td>γ Q H</td><td>shaft. All of them multiplied</td></tr></tbody></table>`],
["v",`H is the net height, what's left after the friction in the penstock.`],
["h",`What went wrong in the mill?`],
["v",`With the bigger nozzle, more water came, but at the same speed, because the height is the same. The wheel couldn't take that power, because the millstone didn't need it. So it ran too fast, nearly as fast as the jet. And the larger stream brought more sand.`],
["d",`So it ran where the curve falls again, and the sand ground the cups away.`],
["v",`If you want more power from the same height, you need a second nozzle or a second wheel. Or you find more height.`],
["v",`If nobody brakes a turbine, it runs away. A Pelton wheel reaches about 1.8 to 1.9 times its normal speed, a Kaplan up to 2.5 or 3 times. It must survive that.`],
["h",`Which turbine fits which place?`],
["d",`At the canal there's a lot of water but only a few metres of height. Could I put such a wheel there?`],
["v",`It would have to be enormous and would turn very slowly. There's one number that tells you what fits.`],
["b",`Ns = N √P/H^(5/4)`],
["v",`N is the speed, P the power in kW and H the height. For 5000 kW, 500 turns a minute and 300 m:`],
["b",`Ns = (500 × √5000)/300^1.25 = 28, with turns a minute, kW and metres`],
["g",FIG.turbines,`Turbine selection chart. Which turbine suits which height.`],
["v",`This is a turbine selection chart, [[turbines]]. The head H runs sideways on a log scale, and each field shows where one kind of turbine is at home.`],
["b",`up to about 50: Pelton
about 60 to 300: Francis
above 300: Kaplan`],
["d",`So little water from a great height: Pelton. A lot of water from a small height: Kaplan, which looks like a ship's propeller.`],
["v",`And Francis in between. In these two, the wheel is completely under water. The water pushes with its pressure, not only with its speed. They're called reaction turbines. See all three at work in [[turb]] and, with photos, in [[AT7B7IWmOtU]].`],
["v",`These are two real wheels, a Francis in [[g-francis]] and a Kaplan in [[g-kaplan]].`],
["p",`g-francis`,`The wheel of a Francis turbine. The water flows in from all sides and leaves at the open end.`],
["p",`g-kaplan`,`The wheel of a Kaplan turbine, on show by the Danube. Its blades can turn.`],
["s",`turb`,`The three wheels at work. First part: Pelton. Second part: Francis. Third part: Kaplan.`],
["y",`AT7B7IWmOtU`,`The three kinds with 3D models and photos (13 minutes).`],
["t",`<table><caption>Sorted by the way of the water</caption><thead><tr><th>Way</th><th>Turbine</th></tr></thead><tbody><tr><td>Along the rim</td><td>Pelton</td></tr><tr><td>Inward</td><td>old Francis</td></tr><tr><td>Outward</td><td>Fourneyron</td></tr><tr><td>Along the shaft</td><td>propeller, and Kaplan with blades that can be turned</td></tr><tr><td>Inward, then along the shaft</td><td>modern Francis</td></tr></tbody></table>`],
["h",`How do I calculate a wheel that's under water?`],
["g",FIG.tri1011,`Velocity triangle at the inlet. The velocity triangle where the water enters a Francis wheel.`],
["v",`Draw three arrows, as in [[tri1011]]. V is the water as you see it from the bank. u is the edge of the wheel. V_r is the water as an ant on the blade would see it. V is always u and V_r together. Split V into two parts: along the rim, V_w, which does the work, and across, V_f, which carries the flow.`],
["b",`P = ρ Q (V_w1 u₁ − V_w2 u₂)
efficiency = (V_w1 u₁ − V_w2 u₂)/(g H)`],
["b",`u = π D N/60
Q = π D B V_f, less 5 to 10 % for the thickness of the blades`],
["v",`Leonhard Euler found the first line. The best wheel lets the water out without any whirl, V_w2 = 0.`],
["v",`From class: 1.2 m, 450 turns, H = 120 m, 0.4 m², V at 20° and V_r at 60° to the rim, no whirl at the exit.`],
["b",`u₁ = π D N/60 = (π × 1.2 m × 450)/(60 s) = 28.3 m/s
the two triangles share V_f1: V_w1 = V_f1/tan 20° and V_w1 − u₁ = V_f1/tan 60°
V_f1 × (2.747 − 0.577) = 28.3 m/s, so V_f1 = 13.0 m/s
V_w1 = 13.0 m/s × 2.747 = 35.8 m/s
V₁ = √(13.0² + 35.8²) = 38.1 m/s`],
["b",`Q = area × V_f1 = 0.4 m² × 13.0 m/s = 5.2 m³/s
P = ρ Q V_w1 u₁ = 1000 kg/m³ × 5.2 m³/s × 35.8 m/s × 28.3 m/s = 5 270 000 W = 5270 kW
efficiency = V_w1 u₁/(g H) = (35.8 m/s × 28.3 m/s)/(9.81 m/s² × 120 m) = 0.86 = 86 %`],
["v",`And a Kaplan: Q = (π/4)(D² − d²) V_f, with a hub of d = 0.35 to 0.6 D. The tips run at 1.3 to 2.3 √(2gH), and the water at about 0.6 to 0.7 of it.`],
["b",`from class: 15 MW, H = 30 m, η₀ = 0.9, hub 0.35 D, flow at 0.65 and rim at 2.0 times √(2gH) = 24.3 m/s
Q = P/(η₀ γ H) = (15 000 kW)/(0.9 × 9.81 kN/m³ × 30 m) = 56.6 m³/s
V_f = 0.65 × 24.3 m/s = 15.8 m/s
u = 2.0 × 24.3 m/s = 48.5 m/s
Q = (π/4) D² (1 − 0.35²) V_f gives D = 2.28 m
N = 60 u/(π D) = (60 s × 48.5 m/s)/(π × 2.28 m) = 406 turns a minute
N_s = (406 × √15 000)/30^1.25 = 708`],
["h",`What is the wide pipe below a turbine for?`],
["d",`Under the Francis turbine in the old power house, there's a pipe that gets wider towards the bottom. The water has already done its work there. Why isn't it simply let out?`],
["v",`It still has speed when it leaves the wheel. In the widening pipe it slows down, and the speed turns back into pressure. So the pressure just below the wheel is lower than outside, and the wheel is pulled as well as pushed. This is the draft tube, [[draft1011]].`],
["g",FIG.draft1011,`A draft tube below a turbine. V₂ is the speed just below the wheel, V₃ the one at the end of the tube.`],
["d",`And if the pressure there gets too low, the water boils!`],
["v",`You've put two chapters together. So the turbine must not stand too high above the water below. Dieter Thoma made a number for that.`],
["b",`pressure below the wheel: p/γ = H_a − H_s − (1 − k)(V₂² − V₃²)/(2g)`],
["b",`efficiency of the tube: (1 − k)(V₂² − V₃²)/V₂²`],
["b",`Thoma: σ = (H_a − H_v − H_s)/H, and it must be larger than the critical value of the turbine`],
["v",`H_a is the air, 10.3 m, H_v the vapour, H_s the height of the wheel above the water below. A cone that opens by no more than 8° is best. If there's no room below, use a bent tube with a wide flat end. And polish the blades, or make them of stainless steel.`],
["h",`How do I test a large turbine?`],
["v",`You build a small one of the same shape. If both have the same specific speed, they behave alike. From the small one you calculate the large one, as with your tray of sand.`],
["b",`these three are the same for both
N D/√H
Q/(D³ N)
P/(D⁵ N³)`],
["v",`And for the same turbine under another height, D stays:`],
["b",`unit speed N/√H
unit flow Q/√H
unit power P/H^1.5`],
["b",`from class: 200 turns, 25 m, 9 m³/s, 1987 kW. Under 20 m: speed = 200 × √(20/25) = 179 turns a minute
flow = 9 m³/s × √(20/25) = 8.05 m³/s
power = 1987 kW × (20/25)^1.5 = 1421 kW`],
["v",`Another: 5 MW at 100 m and 500 turns, efficiency 0.9. The laboratory has only 5 m of height and 0.5 m³/s.`],
["b",`Q = P/(η γ H) = (5000 kW)/(0.9 × 9.81 kN/m³ × 100 m) = 5.66 m³/s
power of the model: P_m = 0.9 × 9.81 kN/m³ × 0.5 m³/s × 5 m = 22 kW
equal Ns gives N_m = 178 turns a minute
D_m/D = √((5 m)/(100 m)) × 500/178 = 0.63`],
["d",`On the board the scale was 1 to 20.`],
["v",`That's the ratio of the heights. The size follows from N D/√H.`],
["v",`Large machines lose less at the walls. L. F. Moody's rule for that: (1 − η)/(1 − η_m) = (D_m/D)^0.2.`]
]);
NAGAR.sheet(10,11,[[`Jet on a plate that stands`,`F = ρ a V²`,`ρ in kg/m³, a in m², V and u in m/s, F in N`],[`Slanted plate that stands`,`F = ρ a V² sin θ`,`ρ in kg/m³, a in m², V and u in m/s, F in N`],[`One plate that moves away`,`F = ρ a (V − u)²`,`ρ in kg/m³, a in m², V and u in m/s, F in N`],[`Jet on a curved plate`,`F = ρ a V² (1 + cos β)`,`ρ in kg/m³, a in m², V and u in m/s, F in N`],[`Curved cup that moves away`,`F = ρ a (V − u)² (1 + cos β)`,`ρ in kg/m³, a in m², V and u in m/s, F in N`],[`Jet force (series)`,`F = ρaV(V − u)`,`ρ in kg/m³, a in m², V and u in m/s, F in N`],[`Hanging plate`,`sin θ = ρ a V²/W`,`ρ in kg/m³, a in m², V and u in m/s, F in N`],[`Euler`,`P = ρ Q (V_w1 u₁ − V_w2 u₂)`,`ρ in kg/m³, Q in m³/s, speeds in m/s: P in W (÷ 1000 for kW)`],[`Efficiency of the wheel`,`(V_w1 u₁ − V_w2 u₂)/(g H)`,`speeds in m/s, H in m`],[`Jet power`,`P = ½ρaV³`,`ρ in kg/m³, a in m², V in m/s: P in W (÷ 1000 for kW)`],[`Speed of the rim`,`u = π D N/60`,`N in turns per minute, D in m, u in m/s`],[`Speed of the jet`,`V = 0.98 √(2 g H)`,`V in m/s, H in m`],[`Pelton wheel`,`F = ρ Q (V − u)(1 + k cos β)<br>best: u = V/2, η = (1 + k cos β)/2`,`ρ in kg/m³, Q in m³/s, V and u in m/s, F in N`],[`Efficiency of a Pelton wheel`,`η = 2u (V − u)(1 + k cos β)/V²`,`V and u in m/s`],[`Number of cups`,`15 + m/2, m = D/d`],[`Flow into the wheel`,`Q = π D B V_f`,`D and B in m, V_f in m/s, Q in m³/s`],[`Flow into a Kaplan turbine`,`Q = (π/4)(D² − d²) V_f`,`D and d in m, V_f in m/s, Q in m³/s`],[`Thoma`,`σ = (H_a − H_v − H_s)/H`],[`Turbine specific speed`,`N_s = N √P/H^(5/4)`,`N in turns per minute, P in kW, H in m`],[`Unit values`,`N_u = N/√H<br>Q_u = Q/√H<br>P_u = P/H^(3/2)`,`N in turns per minute, Q in m³/s, P in kW, H in m`],[`The same shape in another size`,`Q like N D³<br>H like N² D²<br>P like N³ D⁵`],[`Model and real turbine`,`(1 − η)/(1 − η_m) = (D_m/D)^0.2`]],[`Jet on a plate`,0,1,2,3,4,5,6,[0],`Turbines`,7,8,9,10,[2],[3],`Pelton`,11,12,13,14,[1],`Francis and Kaplan`,15,16,17,`Same shape, other size`,18,19,20,21]);
NAGAR.scene(10,11,{
talk:[
["n",`The little water wheel of the mill stands still. Some of its cups are worn thin, and two are missing.`],
["d",`Bhagavān, the miller wanted more flour in a dry year. So they put in a larger nozzle. More water, more power, it seemed obvious. But the wheel gave less, and then it broke. What was wrong with the idea?`],
["v",`The power is in the water, but the wheel has to catch it. Let me ask you something. If the cups stood still, how much power would you get?`],
["d",`None. Nothing moves.`],
["v",`And if they ran as fast as the water?`],
["d",`Then the water could never hit them. Also none. So the best must be somewhere in between.`]
],
feeling:`<p>A water wheel gives the most power when its cups move at half the speed of the jet. Curved cups that send the water back take almost all of its energy. More height or more wheels give more power, not just a bigger jet. The specific speed tells you which turbine fits: Pelton for great heights, Francis for medium ones, Kaplan for low ones.</p>`,
voice:{who:`The old wheel speaks`,text:`<p>I like to turn at half the pace<br>at which the water comes to me.<br>I take its strength, I turn its face,<br>and let it fall, all spent and free.</p><p>They gave me more than I could hold,<br>I ran too fast, I lost my grip,<br>my cups grew thin, my cups grew old.<br>Give me a brother, not a bigger lip.</p>`},
mistakes:[`People make the wheel as fast as the jet. Then the water doesn't press on the cups at all.`,`In (b) people use V(V − u). That's for a wheel. One single plate runs away from a part of the water.`],
why:[`All of the momentum in this direction is lost: mass per second × speed.`,`The jets hit it in open air, so only the speed of the water works.`,`For turbines we know the power, so P is in the formula. For pumps it's Q.`,`It turns the speed that's left into pressure. A Pelton wheel hangs in the air, so a tube would be useless.`,`It can let through a lot of water at a small height.`,`The water leaves flat plates still moving, and half of its energy goes with it.`]
});
NAGAR.lesson(10,12,[
["h",`How does a pump lift water?`],
["v",`The wheel throws the water outward, like mud from a turning tyre. At the rim it's fast and under pressure. In the middle there's less, so new water comes in from below.`],
["d",`So the pump sucks it up?`],
["v",`That's what people say. But nothing can pull water. The air outside presses on the river and pushes it up the pipe. And the air can push it up by only 10.3 m, even if the pump were perfect.`],
["t",`<table><caption>Two families</caption><thead><tr><th>Turn (rotodynamic)</th><th>Push (positive displacement)</th></tr></thead><tbody><tr><td>centrifugal, propeller, submersible</td><td>piston, gear, screw</td></tr><tr><td>much water, small to medium height</td><td>little water, great height</td></tr><tr><td>flow depends on the height</td><td>flow stays nearly the same</td></tr><tr><td>may start with the valve closed</td><td>never close the valve, or it bursts</td></tr></tbody></table>`],
["h",`How high can the wheel throw the water?`],
["g",FIG.vanes1012,`Three shapes of blades. Nearly all pumps have the first.`],
["v",`[[vanes1012]] shows three shapes of blades. Look at the first, which leans back. The water goes in without whirl and leaves with the whirl V_w2. Euler again: [[g-impeller]] is a real wheel of the first kind, cut open. [[g-centrifugal]] shows a whole pump.`],
["p",`g-impeller`,`The wheel of a small centrifugal pump, cut open.`],
["p",`g-centrifugal`,`A centrifugal pump in green. The electric motor beside it turns the wheel inside.`],
["g",FIG.out1012,`Velocity triangle at the outlet of a pump with blades that lean back. V_w2 is shorter than u₂ by the piece V_f2/tan φ.`],
["v",`You see in [[out1012]] why the whirl is smaller than the speed of the rim. Along the blade the water slides back a little.`],
["b",`height given to the water: V_w2 u₂/g
V_w2 = u₂ − V_f2/tan φ`],
["b",`from class: 450 mm outside, 200 inside, 1440 turns, V_f = 2.5 m/s, blades back at 25°`],
["b",`u₂ = (π × 0.45 m × 1440)/(60 s) = 33.9 m/s
V_w2 = 33.9 m/s − (2.5 m/s)/tan 25° = 33.9 − 5.4 = 28.6 m/s
height = V_w2 u₂/g = (28.6 m/s × 33.9 m/s)/(9.81 m/s²) = 99 m`],
["v",`On the board the 5.4 m/s was added, which gives about 136 m. That would be right for blades that lean forward. When they lean back, you subtract.`],
["d",`If forward blades give more, why does nobody use them?`],
["v",`Their power grows without end when more water flows, and the motor burns. And the water leaves so fast that much is lost. With blades that lean back, the power has a limit.`],
["b",`u₁ = (π × 0.20 m × 1440)/(60 s) = 15.1 m/s
angle at the inlet: tan θ = V_f1/u₁ = (2.5 m/s)/(15.1 m/s) = 0.166, so θ = 9.4°`],
["t",`<table><caption>Heights and powers of a pump</caption><thead><tr><th>Word</th><th>Meaning</th></tr></thead><tbody><tr><td>Static head</td><td>suction height + delivery height</td></tr><tr><td>Manometric head H_m</td><td>static head + all losses in the pipes. What the two gauges show</td></tr><tr><td>Water power</td><td>ρ g Q H_m</td></tr><tr><td>Impeller power</td><td>ρ Q V_w2 u₂</td></tr><tr><td>Shaft power</td><td>impeller power + friction in the bearings</td></tr><tr><td>Manometric efficiency</td><td>g H_m/(V_w2 u₂)</td></tr><tr><td>Overall efficiency</td><td>manometric × mechanical</td></tr></tbody></table>`],
["h",`How high may the pump stand?`],
["v",`Follow [[npsh]] from the top. Start with the 10.3 m that the air gives you. Take away what you use up on the way.`],
["g",FIG.npsh,`Net positive suction head (NPSH) diagram. What's left of the pressure of the air at the entrance of the pump.`],
["b",`NPSH = air pressure − vapour pressure − height of the pump − friction, all as metres of water
= 10.33 m − 0.24 m − 4.0 m − 0.5 m = 5.59 m`],
["v",`10.33 m is the air at sea level. 0.24 m is the vapour pressure of water at 20 °C. The pump stands 4 m above the water, and the pipe up to it uses 0.5 m. What's left is called the net positive suction head available. The maker of the pump tells you how much it needs. If you have less, the water boils.`],
["d",`This pump stands 6 m above the river in summer.`],
["b",`NPSH = 10.33 m − 0.24 m − 6.0 m − 0.5 m = 3.59 m`],
["v",`Move the pump higher in the first part of [[suck]] until it fails. In [[GEoYwmEK6sE]] you can hear how a real one sounds then.`],
["s",`suck`,`First part: the pump on the bank, filled with water. Second part: the same pump with air in it.`],
["y",`GEoYwmEK6sE`,`Bubbles in a real pump whose suction valve has been closed too far. Listen to the noise, like gravel (18 seconds).`],
["v",`And in May the water is warm, so the vapour pressure is higher. And when the river is full of weeds, the friction is too.`],
["d",`So they put it up high to keep it safe from floods, and in the dry months it destroyed itself. How can I have both?`],
["v",`Put only the motor up high, with a long shaft, and the wheel down in the water. Or put the pump on a float that rises and falls with the river.`],
["h",`How much will a pump deliver?`],
["d",`On the plate it says 50 litres per second. Is that what I get?`],
["v",`Only if your pipe fits. A pump has a curve: the higher it has to push, the less it gives. And your pipe has a curve: the more flows, the more height is lost. It works where the two cross.`],
["g",FIG.pumpcurve,`Pump characteristic curve and system curve; they cross at the operating point. The pump and the pipe together decide how much flows.`],
["v",`In [[pumpcurve]] the falling line is the pump characteristic curve, the rising one the system curve. The flow Q runs sideways and the head H upwards. They cross at the operating point.`],
["b",`pump: H = 40 − 2000 Q², from its test
pipe: H = 15 + 8000 Q², 15 m to lift and the rest friction
both at once: 40 − 2000 Q² = 15 + 8000 Q², Q² = 25/10 000
Q = 0.05 m³/s, H = 35 m`],
["d",`And what does it cost me in power?`],
["b",`P = γ Q H/η = (9.81 kN/m³ × 0.05 m³/s × 35 m)/0.75 = 22.9 kW, if the pump and its motor together turn 75 % into lifting`],
["d",`If I put in a wider pipe, its curve gets flatter. Then the same pump gives more!`],
["v",`Yes. People often buy a bigger pump when they should have bought a wider pipe.`],
["h",`When do I use two pumps?`],
["d",`Is it twice as much with two pumps?`],
["v",`Side by side they give twice the flow at the same height. One after the other, twice the height for the same flow. But the pipe is still the same, so in the end you get less than twice.`],
["b",`specific speed of a pump: Ns = N √Q/H_m^0.75 (for a turbine it has √P and H^1.25)`],
["b",`from class: 180 m to lift, pumps with Ns = 30, 1450 turns, 0.2 m³/s: each gives ((1450 × √0.2)/30)^(4/3) = 60 m
number = (180 m)/(60 m) = 3 pumps in a row`],
["h",`What if I run it faster?`],
["b",`flow: with N
height: with N²
power: with N³`],
["d",`If I let it run 20 % faster, it needs 73 % more power!`],
["v",`And the other way round. If you need a little less water, don't close a valve. Let the pump run slower. With 80 % of the speed, it needs only half of the power.`],
["h",`Why must it be filled with water first?`],
["d",`The watchman pours a bucket of water in before switching it on. Why?`],
["v",`If there's air in the wheel, it throws out air. And air is 800 times lighter, so there's hardly any pressure. It turns and turns and lifts nothing. Filling it is called priming. Try it without in the second part of [[suck]].`],
["d",`And the old hand pump in the village?`],
["v",`That one works with a piston, [[recip1012]]. With each stroke it lifts a fixed amount, however high it has to go. So it's good for small flows and great heights. But the water stops and starts with each stroke. In a long pipe, you put an air chamber near it, so that the flow becomes even.`],
["v",`There are others too. A jet pump has no moving part, a fast thin jet drags the water along. A gear pump pushes thick oil. And a hydraulic ram uses its own water hammer: a lot of water falls a little and throws some of it up high, without any motor.`],
["g",FIG.recip1012,`A piston pump. The upper valve is open when the piston pushes, the lower one when it pulls.`],
["b",`one side: Q = A L N/60
both sides: about twice that
slip = 1 − real flow/calculated flow, about 2 %`],
["b",`from class: piston 200 mm, stroke 300 mm, 50 strokes a minute
A = (π/4) × (0.2 m)² = 0.0314 m²
Q = (0.0314 m² × 0.3 m × 50)/(60 s) = 0.00785 m³/s = 7.85 litres per second
real flow 7.36 litres per second: slip = 1 − 7.36/7.85 = 0.063 = 6.3 %`],
["b",`power = γ Q (suction height + delivery height) = 9.81 kN/m³ × 0.00736 m³/s × (3.5 m + 11.5 m) = 1.08 kW`],
["v",`Sometimes more comes than calculated. Then the slip is negative. It happens with a long suction pipe and quick strokes: the water is still moving and both valves are open.`]
]);
NAGAR.sheet(10,12,[[`Euler head`,`H_e = V_w2 u_2/g`,`V_w2 and u₂ in m/s, H_e in m`],[`Whirl at the outlet`,`V_w2 = u₂ − V_f2/tan φ`,`speeds in m/s`],[`Water power and impeller power`,`ρ g Q H_m<br>ρ Q V_w2 u_2`,`ρ in kg/m³, Q in m³/s, H_m in m, speeds in m/s: power in W (÷ 1000 for kW)`],[`Efficiency`,`manometric: g H_m/(V_w2 u_2)<br>overall: manometric × mechanical`,`speeds in m/s, H_m in m`],[`Pump specific speed`,`N_s = N √Q/H_m^(3/4)`,`N in turns per minute, Q in m³/s, H_m in m`],[`Another speed or size`,`Q₂/Q₁ = (N₂/N₁)(D₂/D₁)³`,`N in turns per minute, the same unit before and after`],[`NPSH available`,`(p_atm − p_v)/ρg − h_s − h_fs`,`pressures in N/m², heads in m`],[`Piston pump`,`Q = A L N/60<br>pushing on both sides: twice that`,`A in m², L in m, N in turns per minute, Q in m³/s`],[`Slip of a piston pump`,`1 − (real flow)/(calculated flow)`],[`Push that speeds up the water in the pipe`,`h_a = (l/g)(A/a) ω² r cos θ`,`ω in rad/s, lengths in m`]],[`Centrifugal pump`,0,1,2,3,[1],`Same shape, other size`,4,5,`Suction`,6,`Piston pump`,7,8,9,`Kinds`,[0]]);
NAGAR.scene(10,12,{
talk:[
["n",`In the pump house, the wheel of the pump lies on the floor. Near its centre, the metal is full of holes, like a sponge.`],
["d",`Bhagavān, this looks as if acid had eaten it. But it has only ever touched river water. And the holes are only near the middle, not at the rim. What did this?`],
["v",`Bubbles. Tiny ones, millions of them. Do you remember what happens to water when the pressure gets very low?`],
["d",`It boils, even when it's cold. So at the middle of this wheel, the pressure was that low?`],
["v",`Yes. And when the bubbles were carried further out, where the pressure is high, they collapsed. Each one hits the metal like a tiny hammer.`]
],
feeling:`<p>A pump doesn't pull water up. The air pushes it, and at most by 10.3 m. If the pump stands too high, the water boils at the middle of the wheel, and the collapsing bubbles destroy the metal. A pump works where its curve crosses the curve of the pipe. Running it more slowly saves a lot of power.</p>`,
voice:{who:`The pump wheel speaks`,text:`<p>You set me high, where floods can't go,<br>and I was grateful for the place.<br>But in the summer, with the river low,<br>a thousand hammers struck my face.</p><p>The water boiled, as cold as night,<br>and every bubble took a bite.<br>Let me go down, and I'll be right.<br>Leave just my motor in the light.</p>`},
mistakes:[`People read only the plate of the pump. How much really flows is decided by pump and pipe together.`,`In (a) people calculate the power for 24 m only. The pump must also push against the friction.`],
why:[`There the water enters, and the pressure is lowest.`,`Each pump adds its own flow, while the height stays the same.`,`For pumps we know the flow, so Q is in the formula.`,`The pressure it makes depends on how heavy the liquid is, and air is far too light.`,`In a long suction pipe the water keeps moving and pushes through the valves by itself.`,`Friction grows with the square of the speed, so an even flow loses less than one that stops and starts.`]
});
NAGAR.lesson(10,13,[
["h",`How much can I count on?`],
["v",`Write down the flow of every day in a year. Then sort the 365 numbers from the largest to the smallest. Now you can read off how often you have at least a certain flow.`],
["g",FIG.fdc,`Flow duration curve. The stream over a year.`],
["v",`This is the flow duration curve, [[fdc]]. The share of the time runs sideways, and upwards the flow Q that's reached or exceeded for so long.`],
["d",`So here, on 95 of 100 days there are at least 20 m³/s.`],
["v",`That's the flow you can promise. The power from it is called firm power.`],
["v",`The water falls 50 m, and the machines turn 85 % of its power into electricity.`],
["b",`P = η ρ g Q H = 0.85 × 9.81 kN/m³ × 20 m³/s × 50 m = 8340 kW = 8.34 MW`],
["d",`And what's more than that?`],
["v",`It can be used when it's there, but nobody should depend on it. It's good for pumping water or for a cold store.`],
["h",`What does the town need?`],
["v",`In the evening, for 6 hours, 10 MW. The rest of the day, 4 MW.`],
["b",`average = energy of the day/24 hours = (10 MW × 6 h + 4 MW × 18 h)/(24 h) = 5.5 MW`],
["d",`The stream gives 8.34 MW all the time, so there's more than enough for the whole day. But in the evening it's too little!`],
["v",`And at night it's too much. What would you do?`],
["d",`Keep the water of the night and use it in the evening. That's what the pond was for!`],
["g",FIG.pondage,`Load curve and pondage. What the town needs over a day, and what the stream can give.`],
["v",`In [[pondage]] the line of the town's need is called the load curve. The hours run sideways and the power P upwards. The areas between it and the firm power show what must be stored.`],
["b",`energy = power × hours
missing in the evening: (10 MW − 8.34 MW) × 6 h = 10 MWh`],
["b",`left over in the other hours: (8.34 MW − 4 MW) × 18 h = 78 MWh`],
["v",`Watch a whole day in the first part of [[dayplant]]. The pond fills at night and gets empty in the evening.`],
["s",`dayplant`,`First part: one day with our small pond. Second part: one day with two ponds and the sun, with sizes taken as an example.`],
["d",`So a small pond is enough. It only has to hold the water for 10 MWh.`],
["v",`Turn it into water. Look at one m³ that falls 50 m:`],
["b",`energy of one m³ = 0.85 × 9.81 kN/m³ × 50 m = 417 kJ/m³
1 kWh = 3600 kJ, so that's 417/3600 = 0.116 kWh/m³
water needed = (10 000 kWh)/(0.116 kWh/m³) = 86 000 m³`],
["v",`So the town needs about 86 000 m³. A pond of 200 by 200 m, and 2 m deep. And now it's full of mud.`],
["d",`So the plant didn't die because of the dry months alone. It died because nobody cleaned the pond.`],
["v",`It was both. Without the pond, it couldn't follow the evening. And without enough water in May, the town got tired of waiting.`],
["h",`How do I describe how well a plant is used?`],
["v",`There are three numbers.`],
["b",`load factor: average/highest need = (5.5 MW)/(10 MW) = 0.55`],
["b",`capacity factor: average/what's installed = (5.5 MW)/(12 MW) = 0.46`],
["b",`utilisation factor: highest need/installed = (10 MW)/(12 MW) = 0.83`],
["d",`A low load factor means that the machines are waiting most of the day for the evening.`],
["v",`And people pay for waiting machines. If the mill and the pumps work at night, everyone's light gets cheaper.`],
["b",`from class: need between 10 and 35 MW, two machines of 22 MW: average = (10 MW + 35 MW)/2 = 22.5 MW
load factor = (22.5 MW)/(35 MW) = 0.64
utilisation = (35 MW)/(44 MW) = 0.80`],
["h",`What parts does such a plant have?`],
["v",`Follow the water in [[plant1013]]. A small dam. A grating that holds back branches. A channel or a tunnel to the edge of the slope. There a small tank, so that the water can swing when the turbine closes. Then the steep steel pipe, the penstock, down to the power house. [[g-penstock]] shows such pipes. And at the end, a channel back to the stream.`],
["g",FIG.plant1013,`The way of the water through a plant with a great height.`],
["t",`<table><caption>Plants by height</caption><thead><tr><th>Height</th><th>Name</th><th>Usual turbine</th></tr></thead><tbody><tr><td>up to about 60 m</td><td>low head, often in the river</td><td>Kaplan, propeller</td></tr><tr><td>60 to 300 m</td><td>medium head</td><td>Francis</td></tr><tr><td>above 300 m</td><td>high head</td><td>Pelton</td></tr></tbody></table>`],
["v",`The borders aren't sharp. Between 200 and 400 m, for example, you find both Francis and Pelton turbines.`],
["t",`<table><caption>Plants by water</caption><thead><tr><th>Kind</th><th>Meaning</th></tr></thead><tbody><tr><td>Run-of-river</td><td>takes what comes</td></tr><tr><td>With pondage</td><td>a small pond for the day or the week</td></tr><tr><td>Storage</td><td>a large lake for the dry season</td></tr><tr><td>Pumped storage</td><td>two ponds</td></tr></tbody></table>`],
["t",`<table><caption>Good and bad</caption><thead><tr><th>For</th><th>Against</th></tr></thead><tbody><tr><td>no fuel, no smoke</td><td>costly to build</td></tr><tr><td>starts in minutes, follows the need</td><td>depends on the rain</td></tr><tr><td>also helps with floods and irrigation</td><td>land and villages go under water</td></tr><tr><td>cheap to run, lasts long</td><td>a broken dam is a catastrophe</td></tr></tbody></table>`],
["p",`g-penstock`,`Penstocks above a power station.`],
["d",`The tank at the edge is for water hammer.`],
["v",`Yes. If it were only at the bottom, the whole tunnel would feel every change.`],
["h",`Can water also store power from somewhere else?`],
["d",`At noon there's a lot of sun and nobody needs the power. Could we use it to pump water up?`],
["v",`You can. Two ponds, one above and one below, as in the second part of [[dayplant]]. You pump when there's too much power and let it run down when there's too little. You lose about a quarter on the way, but nothing else can store so much. With all the new solar plants, this is more important now than ever.`],
["d",`Then this stream could work together with the sun. The sun at noon, the water in the evening.`],
["v",`Then the town would have light again, and this time also in May.`]
]);
NAGAR.sheet(10,13,[[`Hydropower`,`P = ηρgQH`,`ρ in kg/m³, Q in m³/s, H in m: P in W (÷ 1000 for kW)`],[`Energy`,`power × hours`,`kW × hours = kWh`],[`Load factor`,`(average need)/(highest need)`],[`Capacity factor`,`(average output)/(installed power)`],[`Utilisation factor`,`(highest need)/(installed power)`]],[`Power and energy`,0,1,`Factors`,2,3,4,`Plants`,[0]]);
NAGAR.scene(10,13,{
talk:[
["n",`Above the mill lies a small pond, full of mud. From it a rusty pipe runs down the slope to a power house that has been dark for years.`],
["d",`Bhagavān, an old sign says that this plant made light for the whole town. I've seen the stream in August, and I can believe it. But I've also seen it in May. How did they think it would work all year?`],
["v",`They didn't think about May. They measured the stream in the monsoon and built the turbines for that.`],
["d",`Then what should I measure? The flow is different every day. If I take the average, it's too much for half of the year.`],
["v",`Don't look for one number. Look at all the days together.`]
],
feeling:`<p>A stream has a different flow every day, so sort the days and find the flow that's there nearly always. The power from it is the firm power. Compare it with what the town needs at each hour. A small pond can keep the water of the night for the evening. And a pond full of mud is no pond.</p>`,
voice:{who:`The stream speaks`,text:`<p>In August I could light a town,<br>in May I'd hardly light a room.<br>They measured me when I came down<br>in flood, and planned their brightest bloom.</p><p>Ask what I bring on every day,<br>not only on my greatest one.<br>And clean the pond, the old men's way,<br>and share the hours with the sun.</p>`},
mistakes:[`People compare 10 MW with 8.34 and say that the stream is too small. The pond moves the water from the night to the evening.`],
why:[`It shows how evenly the power is used: the average need divided by the highest.`,`It must be there nearly always, so take the flow that's reached on 90 to 95 % of the days.`,`0.9 × 9.81 × 10 × 100 = 8829 kW.`,`There it's close to the turbine, so the long tunnel above doesn't feel the sudden stop.`,`They store power when there's too much and give it back when it's needed most.`,`Without a pond, the plant can only use the water that's arriving at this moment.`]
});
