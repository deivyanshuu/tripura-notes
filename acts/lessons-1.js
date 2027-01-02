/* Act 1: the story and the lesson of each chapter. Generated from _build/nagar/text/act1.txt by tools/build_text.py */
NAGAR.lesson(1,1,[
["h",`What do we need to know about a force?`],
["d",`If I say "a pull of 400 N", is that enough to describe it?`],
["v",`No. 400 N towards the river and 400 N towards the hills will make the pole lean in different ways. You need to know how big the pull is, its direction, and the point where it acts. A quantity that has a size and a direction is called a vector.`],
["d",`And how big is one newton? I have no feeling for it.`],
["v",`Hold a small apple in your hand. It presses down with about 1 N. A 1 kg bag of rice presses with 9.81 N. So 400 N is what a bag of about 40 kg would pull.`],
["h",`How do two pulls become one?`],
["v",`Draw the first pull as an arrow, with its length showing its size. Draw the second from the same point. Now complete the parallelogram, which is the four-sided figure with these two arrows as sides. The diagonal from the pole is the one pull that does the same work as both. It is called the resultant.`],
["g",FIG.para,`Parallelogram of forces. Both arrows are drawn to scale. The red arrow is what the pole really feels.`],
["v",`[[para]] is called the parallelogram of forces. The two pulls are two of its sides, and the resultant R is its diagonal.`],
["v",`You don't have to measure it. There is a formula for its size:`],
["b",`R² = P² + Q² + 2PQ cos θ`],
["v",`θ is the angle between the two wires. Here it is 60°, and cos 60° is 0.5.`],
["b",`R² = (400 N)² + (300 N)² + 2 × 400 N × 300 N × 0.5 = 370 000 N²
R = √(370 000 N²) = 608.3 N`],
["d",`So 92 N out of the 700 N has simply disappeared. Where did it go?`],
["v",`Nothing has disappeared. Each wire also pulls a little sideways, away from the other one, and those sideways parts act against each other. What is left is 608 N.`],
["d",`Then the angle decides everything. What happens if I keep the same two wires and only change the angle?`],
["v",`At 0° they pull together and you get the full 700 N. At 90° you get √(400² + 300²) = 500 N. At 180° they pull against each other and only 100 N is left.`],
["g",FIG.rvstheta,`Resultant–angle curve. The same two wires, 400 N and 300 N, with the angle between them growing from 0° to 180°.`],
["v",`[[rvstheta]] is the resultant–angle curve. The angle θ runs sideways, the resultant R upwards. At 0° it's the sum, 700 N, and at 180° only the difference, 100 N.`],
["h",`Which way does it point?`],
["v",`Measure the angle from the first wire towards the second. Split the 300 N pull into a part along the first wire and a part across it. The part across, divided by everything along, is the tangent of the angle.`],
["b",`part across: Q sin θ = 300 N × sin 60° = 259.8 N
everything along: P + Q cos θ = 400 N + 300 N × cos 60° = 550 N`],
["b",`tan α = Q sin θ/(P + Q cos θ) = (259.8 N)/(550 N) = 0.4724, so α = 25.3°`],
["d",`It is closer to the 400 N wire. That makes sense, because the stronger one pulls it to its own side.`],
["v",`And the missing wire should stand exactly opposite, at 180° to this direction, and pull with 608 N. Then nothing is left to make the pole lean.`],
["h",`What if there are many forces?`],
["d",`At a junction I can count five wires on one pole. Do I draw parallelograms again and again?`],
["v",`You could, but there's an easier way. Choose two directions at right angles, say east and north. Split each force into an east part and a north part. Add all the east parts, then all the north parts. The first part of [[pulls]] does it with five wires. Now you have just two forces at a right angle.`],
["b",`Fx = F cos θ
Fy = F sin θ`],
["b",`R = √((ΣFx)² + (ΣFy)²)
tan θR = ΣFy/ΣFx`],
["g",FIG.five11,`Five forces on a peg, and in red what they do together.`],
["v",`[[five11]] shows five pulls and the one that does the same.`],
["d",`Suppose ΣFx comes out negative. My calculator gives the same tangent for two opposite directions. How do I know which one is right?`],
["v",`Look at the signs, not at the calculator. If the east part is negative and the north part is positive, the force points north-west. Draw a small sketch each time, and you'll never get this wrong.`],
["v",`With the two parts, you can write a force in one line. i means one step to the east and j one step to the north:`],
["b",`A = 3i + 4j: size √(3² + 4²) = 5, angle tan⁻¹(4/3) = 53.1°
B = −4i + 3j
A + B = −i + 7j: size 7.07`],
["v",`Two equal forces P with the angle θ between them give 2P cos(θ/2), in the middle. For their difference, turn one of them round:`],
["b",`P = 5 N, θ = 60°
sum = 2 P cos(θ/2) = 2 × 5 N × cos 30° = 8.66 N
difference = 2 P sin(θ/2) = 2 × 5 N × sin 30° = 5 N`],
["d",`In class there were six forces along the sides of a hexagon, 1 to 6 N, one after the other. Do I have to add all six?`],
["v",`Opposite sides are parallel. 4 against 1, 5 against 2, 6 against 3: three forces of 3 N remain, 60° apart. They make 6 N.`],
["h",`What can I multiply two arrows for?`],
["v",`There are two ways. The first asks how much of one arrow lies along the other. That's how you get the part of a force in any direction, or the work it does:`],
["b",`A·B = A B cos θ = a_x b_x + a_y b_y + a_z b_z`],
["b",`part of A along B = A·B/(size of B)
A = 3i + 4j, B = −i + 4j: (−3 + 16)/√(1² + 4²) = 13/√17 = 3.15`],
["b",`work = force × movement along it
12 N up, but the body moves 2 m down: 12 N × (−2 m) = −24 N·m`],
["v",`The second asks how much one arrow turns around the other. It's the area between them, and it's the moment of a force:`],
["b",`size of A × B = A B sin θ
an arrow of size 5, one of size 6, and their product has the size 15: sin θ = 15/(5 × 6) = 0.5, so θ = 30°`],
["b",`A × B = (a_y b_z − a_z b_y) i + (a_z b_x − a_x b_z) j + (a_x b_y − a_y b_x) k`],
["v",`The answer is an arrow too, at a right angle to both. If it's zero, the two are parallel.`],
["h",`Does it matter where along the wire I measure?`],
["d",`The wire is tied to a peg in the ground 6 m away. Is the force at the peg or at the pole?`],
["v",`For the pole as a whole it makes no difference. You can slide a force along its own line and the effect on the body stays the same. This is called the principle of transmissibility.`],
["d",`"As a whole"? So there's a case where it does matter?`],
["v",`Yes, inside the body. Push a rod from one end and it is squeezed. Pull it from the other end with the same force along the same line, and it is stretched. The rod moves the same way in both cases, but inside it's the opposite. Try both in the second part of [[pulls]]. So use the principle for whole bodies, and not when you want to know what happens inside.`],
["s",`pulls`,`First part: five wires, added up one after the other. Second part: a rod that is pushed, and one that is pulled.`],
["v",`In this act we'll take every body as rigid: it doesn't change its shape. In [[5.1#What is stress, and what is strain?|chapter 5.1]] we'll ask how much it does. Bodies at rest are called statics. If they move, and you only describe how, it's kinematics. If you ask for the forces behind it, it's kinetics.`],
["t",`<table><caption>How forces can lie</caption><thead><tr><th>Name</th><th>Meaning</th><th>Example</th></tr></thead><tbody><tr><td>In one line</td><td>all on the same line</td><td>a rod that is pulled</td></tr><tr><td>Meeting in a point</td><td>all lines cross in one point</td><td>the joint of a truss</td></tr><tr><td>Parallel</td><td>same direction, or opposite</td><td>loads on a beam and its supports</td></tr><tr><td>General</td><td>anything else</td><td>wind and weight on a frame</td></tr><tr><td>In space</td><td>not all in one flat drawing</td><td>a tripod</td></tr></tbody></table>`]
]);
NAGAR.sheet(1,1,[[`Resultant of two forces`,`R² = P² + Q² + 2PQ cos θ`],[`Direction from P`,`tan α = (Q sin θ)/(P + Q cos θ)`],[`Equal forces`,`R = 2P cos(θ/2), α = θ/2`],[`Two forces at a right angle`,`R = √(P² + Q²)`],[`Two opposite forces`,`R = |P − Q|`],[`Components`,`Fx = F cos θ, Fy = F sin θ`],[`Many forces`,`R = √(ΣFx² + ΣFy²)<br>tan θ_R = ΣFy/ΣFx`],[`Dot product`,`A·B = A B cos θ = a_x b_x + a_y b_y + a_z b_z`],[`Part of A along B`,`(A·B)/(size of B)`],[`Work`,`force × movement along the force`],[`Cross product`,`size of A × B = A B sin θ`],[`Cross product, in parts`,`A × B = (a_y b_z − a_z b_y) i + (a_z b_x − a_x b_z) j + (a_x b_y − a_y b_x) k`],[`Weight of concrete`,`plain 24 kN/m³<br>with steel 25 kN/m³`]],[`Adding forces`,0,1,2,3,4,5,6,`Multiplying two arrows (vectors)`,7,8,9,10,11,`Weight`,12,`How forces can lie`,[0]]);
NAGAR.scene(1,1,{
talk:[
["n",`Morning, the first walk. An electricity pole leans over the empty plot. Two stay wires hold its head, and both are pulled tight.`],
["d",`Bhagavān, one wire pulls with about 400 N and the other with 300 N. Together that is 700 N holding the pole. Then why is it leaning, and why in a direction where there is no wire at all?`],
["v",`Because the two wires don't pull the same way. When two pulls have different directions, you can't just add their numbers. Together they act like one single pull, and its direction lies between the two wires. The pole leans that way.`],
["d",`Then if I can find that one pull, I'll know where to put a third wire to hold the pole straight.`],
["v",`Yes. The drawing had a third wire exactly there. The contractor was paid for three and put in two. Let's work out what the third one had to do.`]
],
feeling:`<p>A force has a size and a direction, so two forces can't be added like numbers. They act together as one force, the resultant, which lies between them and nearer to the stronger one. For many forces, split each one into two directions at right angles, add the parts, and combine them at the end.</p>`,
voice:{who:`The pole speaks`,text:`<p>They drew three wires to hold me straight,<br>they paid for three, and fitted two.<br>I lean a little with the weight<br>of what those two together do.</p><p>So find the way that I am drawn,<br>and set a wire the other way.<br>I'll stand up straight before the dawn<br>and light your lane another day.</p>`},
mistakes:[`People add them to 200 N. That's only right if both pull the same way.`,`People measure α from the wrong wire. It's counted from P, the one that stands alone in the sum below the line.`,`People put in 40 for the angle and for the force and mix them up. Write the letters first.`,`People turn the wrong way. "60° from west to south" is 180 + 60 = 240° from the east, not 210°.`,`People forget that cos 150° is negative. Then R<sub>x</sub> comes out as 142 N.`]
});
NAGAR.lesson(1,2,[
["h",`How do we measure a turning effect?`],
["v",`Multiply the force by its distance from the turning point. This product is called the moment of the force. Its unit is the newton metre, N·m.`],
["b",`M = F × d`],
["d",`Distance measured how? From the hinge to my hand?`],
["v",`Not quite. Suppose you push the edge of the gate straight towards the hinge. Your hand is far away, but the gate doesn't turn at all. So what counts is the shortest distance from the hinge to the line along which the force acts. That is always measured at a right angle to the line.`],
["g",FIG.gatearm,`Moment arm diagram. The same push of 100 N in three places. Only d changes.`],
["v",`Compare the three hands in [[gatearm]]. The drawing shows the moment arm d. It's always measured at a right angle to the line of the force.`],
["d",`What if I push at a slant?`],
["v",`Then only part of your push turns the gate. If you push a 2 m spanner with 50 N at 30° to its length, the part across it is 50 N × sin 30° = 25 N.`],
["b",`M = F sin θ × d = 50 N × sin 30° × 2 m = 50 N·m`],
["v",`You may split any slanted force into two parts like this, find the moment of each, and add them. The answer is the same as the moment of the whole force. This is Varignon's theorem.`],
["h",`Who carries more?`],
["d",`Two labourers carry a bag on a pole between them. The bag slides towards one of them, who complains. Can I calculate how much each one carries?`],
["v",`Yes. Say the pole is 3 m long and the bag weighs 600 N and hangs 1 m from the person in front. Look at the turning effect about the front person's shoulder. The bag tries to turn the pole down, and the person behind holds it up.`],
["b",`RB × 3 m = 600 N × 1 m
RB = (600 N·m)/(3 m) = 200 N`],
["b",`RA = 600 N − 200 N = 400 N`],
["g",FIG.pole,`Free body diagram (FBD) of the pole. The bag is twice as close to A as to B, so A carries twice as much.`],
["v",`[[pole]] shows the pole alone, with every force on it: that's a free body diagram. You'll draw one before every calculation.`],
["d",`Why did you take the turning effect about A's shoulder and not about the bag?`],
["v",`Because A's own force passes through that point. Its distance is zero, so it drops out, and only one unknown is left. Always choose the point that removes the most unknowns.`],
["d",`And how do I check it?`],
["v",`Take the turning effect about B instead. The person in front gives 400 N × 3 m = 1200 N·m, and the bag gives 600 N × 2 m = 1200 N·m. They match. A beam on two walls works in exactly the same way, so you have just found the reactions of a beam.`],
["h",`Can a body turn without being pushed along?`],
["d",`When I turn a tap, I push one side and pull the other. What is the total force?`],
["v",`Zero, and still the tap turns. Two equal forces in opposite directions along different lines are called a couple. Their moment is one force multiplied by the distance between them.`],
["b",`M = F × a`],
["d",`About which point?`],
["v",`Any point. This is special about a couple. For a single force you must always say about which point. A couple has the same moment about every point.`],
["s",`turns`,`First part: a gate. Second part: a bag on a pole. Third part: one push against a couple.`],
["d",`Then if something is being turned by a couple, can I stop it with one well-placed push?`],
["v",`No. Try it in the third part of [[turns]]. Your push would stop the turning at one moment, but then the body would start to move along. Only another couple can balance a couple.`],
["d",`And if many forces push a body all around?`],
["g",FIG.square12,`Four forces along the sides of a square. The red line shows where the resultant acts.`],
["v",`Then ask two questions, as in [[square12]]. How large is the resultant? You add the parts, as in 1.1. And where does it lie? There its moment must be as large as all the moments together. The last example below does the sum.`],
["h",`What does a load do when it is off-centre?`],
["d",`In the market I saw a shelf bracket fixed to the side of a column. The load isn't on the column. It's beside it. What does the column feel?`],
["g",FIG.bracket12,`A load beside a column. Two forces are added in the middle, and what's left is a push and a couple.`],
["v",`Follow [[bracket12]] from left to right. The load is 10 kN, at 100 mm from the middle of the column. Imagine adding two forces at the middle, 10 kN down and 10 kN up. They cancel, so nothing has changed. But now the upward one together with the bracket load forms a couple, and the downward one is left over.`],
["b",`10 kN at the centre, and a couple = force × distance = 10 kN × 0.100 m = 1 kN·m`],
["d",`So the column is pressed and bent at the same time, though there's only one load.`],
["v",`Yes. No load in a real building is perfectly central. So the code tells you to design every column for at least a small bending, even when the drawing shows none.`]
]);
NAGAR.sheet(1,2,[[`Moment`,`M = F d, d at a right angle to the force`],[`Moment from coordinates`,`M_O = x·Fy − y·Fx`],[`Couple`,`M = F a, the same about every point`],[`Move a force sideways by d`,`the same force + a couple F d`],[`Place of the resultant`,`d = ΣM/R<br>x = ΣM/ΣFy`],[`Load at b from the far support`,`R_A = W b/L`],[`Safety against tipping (IS 456)`,`holding moment ≥ 1.2 M_DL + 1.4 M_IL<br>a dead load that holds counts only 0.9`]],[`Turning effect of a force`,0,1,2,3,`Where the resultant acts, and reactions`,4,5,`Safety by the code`,6]);
NAGAR.scene(1,2,{
talk:[
["n",`The gate of the old cinema hangs on one rusted hinge. Deivyanshuu pushes near the hinge with both hands, and it hardly moves. Then a child runs up, pushes the far edge with one hand, and it swings open.`],
["d",`Bhagavān, I pushed much harder than that child did. How can a smaller push do more?`],
["v",`The child pushed farther from the hinge. A push on a gate doesn't move it along. It turns it. And the turning effect depends on two things, how hard you push and how far from the hinge.`],
["d",`So the two can be exchanged for each other? A small force far away can equal a big force close by?`],
["v",`Exactly. This is how a spanner works, and a lever, and a door handle. And every beam in this town is checked with the same idea.`]
],
feeling:`<p>The turning effect of a force is the force multiplied by its shortest distance from the turning point. A small push far away can do as much as a big push close by. Two equal and opposite forces on different lines make a couple, which turns a body without moving it along. An off-centre load is the same as a central load plus a couple.</p>`,
voice:{who:`The gate speaks`,text:`<p>You pushed me where my hinges are<br>and wondered why I would not go.<br>The child stood off and pushed me far<br>out at the edge, and barely so.</p><p>It is not strength that turns me round,<br>but strength and distance, hand in hand.<br>Stand well away, and you'll have found<br>how little effort I demand.</p>`},
mistakes:[`People take the distance from the wrong end. Always say first about which point you turn.`,`People add the weight of the rule. It has no arm here.`,`People design only for the 10 kN and forget the bending.`,`People give CD a minus. It pulls to the left above A, and that turns against the clock.`]
});
NAGAR.lesson(1,3,[
["h",`What does it mean to be in balance?`],
["v",`Two things. The body doesn't start moving, so all the forces must add up to zero. And it doesn't start turning, so all the moments must add up to zero too. In a flat drawing, that gives three equations.`],
["b",`ΣFx = 0
ΣFy = 0
ΣM = 0`],
["d",`If I have only three equations, can I find only three unknowns?`],
["v",`With these alone, yes. If a structure has more unknown reactions than that, you also have to look at how it bends and stretches. We'll come to that in [[6.4#Where does the missing equation come from?|chapter 6.4]].`],
["h",`How do I start a problem like this?`],
["v",`Draw the one body you're interested in, and nothing else. Then draw every force that something outside puts on it. This is called a free-body diagram. Here the body is the knot.`],
["g",FIG.knot,`Free body diagram of the knot. Everything that touches the knot: two ropes and the bell.`],
["v",`[[knot]] is a free body diagram too, this time of a single point.`],
["d",`Should I also draw the force of the knot on the ropes?`],
["v",`No. That acts on the ropes, not on the knot. This is the most common mistake. Ask about each arrow, "what is pushing or pulling my body?" If you can't name it, the arrow doesn't belong there.`],
["h",`How much does each rope carry?`],
["v",`Rope 1 makes 30° with the ceiling and rope 2 makes 60°. Start with the sideways direction. One rope pulls left and the other pulls right, and they must be equal.`],
["b",`T₁ cos 30° = T₂ cos 60°`],
["v",`Then up and down. Both ropes together have to hold the bell.`],
["b",`T₁ sin 30° + T₂ sin 60° = 200 N`],
["b",`from the first line: T₁ = T₂ × cos 60°/cos 30° = T₂ × 0.5/0.866 = 0.577 T₂`],
["b",`put into the second: 0.577 T₂ × 0.5 + 0.866 T₂ = 200 N, so 1.155 T₂ = 200 N
T₂ = (200 N)/1.155 = 173.2 N
T₁ = 0.577 × 173.2 N = 100 N`],
["d",`The steep rope carries more. I'd have guessed that the flat one works harder, because it looks more stretched.`],
["v",`Many people think so. The steep rope points almost straight up, so most of the bell hangs on it. But you are right about one thing. If you make both ropes flat, both get into trouble.`],
["g",FIG.ropeflat,`Tension–angle curve. The pull in each of two equal ropes holding a 200 N bell, as they get flatter.`],
["v",`[[ropeflat]] is the tension–angle curve. Sideways is the angle θ of the ropes, upwards the pull T. It shoots up when the ropes get flat, because sin θ goes to zero.`],
["d",`At 10° each rope pulls with 576 N, almost three times the weight of the bell!`],
["v",`Pull the ropes flat yourself in the first part of [[balance]]. Only a small part of a flat rope's pull is upward. That is why a clothes line pulled perfectly straight snaps when you hang one wet cloth on it. It's also why crane slings must not be spread too wide.`],
["h",`Is there a quicker way for three forces?`],
["v",`When exactly three forces meet at a point and balance, there is a short rule called Lami's theorem. Divide each force by the sine of the angle between the other two. All three answers are equal. Why? Draw the three arrows one after the other, tip to tail. If nothing moves, they close to a triangle, and in a triangle each side divided by the sine of the angle opposite gives the same number.`],
["b",`P/sin α = Q/sin β = R/sin γ`],
["v",`[[lami13]] shows which angle belongs to which force, with the bell from before. α is opposite P, so it lies between Q and R. The angle β is opposite Q, and γ is opposite R.`],
["g",FIG.lami13,`Lami's theorem. Three forces at one point, and the three angles between them.`],
["b",`T₁ = 200 N × sin 150°/sin 90° = 100 N
T₂ = 200 N × sin 120°/sin 90° = 173.2 N`],
["g",FIG.geom13,`A ring on a string, and a ball on a string against a wall. In both the drawing gives the angles.`],
["d",`Do three forces always have to meet at a point?`],
["v",`If they balance and aren't parallel, yes. Suppose two of them cross at a point and the third misses it. Then the third has a turning effect about that point and nothing to stop it. So it has to pass through. The ball in [[geom13]] shows it: string, wall and weight all point to its centre.`],
["v",`Try it with the two rollers of [[rollers13]]. Each weighs 445 N, they lie on a slope of 30°, and the lower one leans against a wall. All surfaces are smooth. Start with the upper one, because only two unknown forces act on it.`],
["g",FIG.rollers13,`Free body diagrams of the rollers. Two rollers on a slope, and the upper one drawn alone.`],
["b",`upper roller, W = 445 N: push of the slope = W cos 30° = 445 N × 0.866 = 385.4 N
push of the other roller = W sin 30° = 445 N × 0.5 = 222.5 N`],
["b",`lower roller, up and down: push of the slope × cos 30° = W + 222.5 N × sin 30°
push of the slope = (445 N + 222.5 N × 0.5)/0.866 = 642.3 N
sideways: push of the wall = 222.5 N × 0.866 + 642.3 N × 0.5 = 513.8 N`],
["d",`Can I check that?`],
["v",`Take both together. They weigh 890 N. The wall must push with 890 N × tan 30° = 513.8 N. If you've guessed an arrow the wrong way round, the answer comes out negative. Then just turn it.`],
["h",`What do supports do?`],
["d",`How do I know which forces a support can give?`],
["g",FIG.slant13,`A beam with a slanted load. The hinge gives two forces, the roller only one.`],
["v",`Look at the beam in [[slant13]]. For each support ask what movement it prevents, and compare with [[supports]]. A roller stops only up-and-down movement, so it gives one force. A hinge stops movement in both directions, so it gives two. A fixed end also stops turning, so it gives two forces and a moment.`],
["g",FIG.supports,`Support reactions. What each support can push back with.`],
["d",`Why would anyone use a roller? It seems weaker than a hinge.`],
["v",`I'll answer that in a moment. First count: what a support gives, and what it leaves free, always make three together.`],
["t",`<table><caption>Supports in a flat drawing</caption><thead><tr><th>Support</th><th>It gives</th><th>Still free</th></tr></thead><tbody><tr><td>Roller</td><td>1: up</td><td>sliding, turning</td></tr><tr><td>Hinge</td><td>2: up, sideways</td><td>turning</td></tr><tr><td>Guided roller</td><td>2: up, moment</td><td>sliding</td></tr><tr><td>Fixed</td><td>3: up, sideways, moment</td><td>nothing</td></tr><tr><td>Free end</td><td>0</td><td>everything</td></tr></tbody></table>`],
["v",`Because a bridge gets longer on a hot day. If both ends were hinged, it would push against its supports with a huge force. One end is fixed and the other is free to slide. You'll see this under every bridge, and in the third part of [[balance]].`],
["s",`balance`,`First part: our bell on two equal ropes. Second part: in a lift. Third part: a bridge on a hot day.`],
["h",`What if the body is moving?`],
["d",`In a lift going up, I feel heavier. Am I still in equilibrium?`],
["v",`You aren't, because you're speeding up. Ride along in the second part of [[balance]]. But there is a trick. If you add one more force, equal to mass times acceleration and opposite to the motion, you may use the same equations as before. This is D'Alembert's principle. For a person of 60 kg in a lift that speeds up at 2 m/s²:`],
["b",`R = m (g + a) = 60 kg × (9.81 m/s² + 2 m/s²) = 708.6 N`],
["d",`My weight is 588.6 N, and the floor pushes with 708.6 N. So that is why I feel heavier.`],
["d",`And two buckets on one rope over a pulley, 12 kg and 10 kg?`],
["v",`The rope pulls both with the same force. The difference of the weights moves both masses together:`],
["b",`a = (m₂ − m₁) g/(m₂ + m₁) = ((12 kg − 10 kg) × 9.81 m/s²)/(12 kg + 10 kg) = 0.89 m/s²
after 3 s: speed = a t = 0.89 m/s² × 3 s = 2.67 m/s
way = a t²/2 = (0.89 m/s² × (3 s)²)/2 = 4.0 m`],
["v",`For a row of carts on a string, find a for the whole row first. Then each string pulls everything behind it.`],
["b",`a = pull/all masses
string = mass behind it × a
7 kg and 2 kg, pulled with 27 N: a = (27 N)/(9 kg) = 3 m/s²
string to the 2 kg: 2 kg × 3 m/s² = 6 N`]
]);
NAGAR.sheet(1,3,[[`Equilibrium`,`ΣFx = 0, ΣFy = 0, ΣM = 0`],[`Lami`,`P/sin α = Q/sin β = R/sin γ`],[`Weight on two equal ropes`,`T = W/(2 sin θ), θ from the level`],[`Bodies on one string`,`a = pull/(all masses)<br>pull in the string = mass behind it × a`,`masses in kg, pull in N, a in m/s²`],[`Atwood`,`a = (m₁−m₂)g/(m₁+m₂), T = 2m₁m₂g/(m₁+m₂)`,`masses in kg, T in N, a in m/s²`],[`Lift`,`R = m(g ± a)`,`m in kg, R in N, a and g in m/s²`]],[`Bodies at rest`,0,1,2,[0],`Bodies that move`,3,4,5]);
NAGAR.scene(1,3,{
talk:[
["n",`In the temple, the bell lies on the floor. One of its ropes has rotted through. Deivyanshuu ties two new ropes to the beams above, one steep and one much flatter.`],
["d",`Bhagavān, the bell weighs 200 N. I have two ropes, so I would expect 100 N in each. But one is steep and the other is flat. Surely they can't be carrying the same?`],
["v",`They aren't. Look at the knot where the ropes meet the hook. Two ropes pull it up and sideways, and the bell pulls it down. It stays where it is.`],
["d",`So the three pulls must cancel each other exactly. Can I find both ropes from that fact alone?`],
["v",`Yes, that one fact is enough. When everything that acts on a body adds up to zero, we say that it is in equilibrium. Almost every structure you will ever design is a question of equilibrium.`]
],
feeling:`<p>A body is in equilibrium when all the forces on it add up to zero and all their turning effects add up to zero. Draw the body alone, with every outside force on it, and write these equations. A flat rope has to pull much harder than a steep one to hold the same weight.</p>`,
voice:{who:`The knot speaks`,text:`<p>One rope goes left, one rope goes right,<br>the bell hangs down below the two.<br>I stay here, still, by day and night,<br>and that is all I have to do.</p><p>But make the ropes lie flat and low,<br>and each must pull three times its share.<br>So tie them steep, and I'll not go,<br>and you may ring the bell for prayer.</p>`},
mistakes:[`People put 30° and 60° into the rule. Those are the angles to the ceiling.`,`People give the two sides different pulls. Then there are three unknowns and only two equations.`,`People take r for the way from the hook to the centre. It's the string and the radius, 2r.`,`People give the roller a part of the 10 kN. It would just roll away.`,`People take the heavy weight for the pull. But it's falling, so the rope holds less than that.`]
});
NAGAR.lesson(1,4,[
["h",`How strong is friction?`],
["d",`If I push this crate and it doesn't move, how large is the friction?`],
["v",`Exactly as large as your push. Push with 50 N and it answers with 50 N. Push with 100 N and it answers with 100 N. It grows with your push, up to a limit. Push yourself in the first part of [[rubs]].`],
["b",`F ≤ μ N`],
["v",`N is the normal reaction, the force that presses the two surfaces together. μ is the coefficient of friction, a number that depends on the two surfaces. For wood on dry concrete it may be 0.5, and for a shoe on wet clay only 0.2.`],
["g",FIG.friction,`Friction curve. What happens as you push harder and harder on a crate.`],
["v",`[[friction]] shows the friction curve. Your push P runs sideways and the friction F upwards. Up to the peak it's static friction and rises with your push. After that it's kinetic friction, a bit lower and level.`],
["d",`The line drops after it starts to move. So it's harder to start something than to keep it moving?`],
["v",`Yes. This is why, when your foot starts sliding, it keeps sliding. It is also why drivers are told not to lock the wheels when they brake.`],
["d",`A wide crate touches more of the floor than a narrow one. Doesn't it have more friction?`],
["v",`It seems so, but no. If the same weight stands on a larger area, it presses less on each part. The two effects cancel, so the area doesn't appear in the formula.`],
["h",`At what slope does something start to slide?`],
["d",`The ramp here is steep. Can I tell whether a crate will stay on it without trying it?`],
["v",`The weight does two things on a slope. A part of it, W sin α, pulls the crate down along the ramp. Another part, W cos α, presses it onto the ramp. It slides when the first is more than μ times the second.`],
["b",`W sin α = μ W cos α → tan α = μ`],
["d",`The weight has cancelled out! So a heavy crate and a light one start to slide at the same angle?`],
["v",`Yes. Only the two surfaces matter. This angle is called the angle of repose. It also tells you how steep a heap of dry sand can be.`],
["v",`Our crate weighs 1000 N, the ramp is at 30° and μ is 0.3. The limit is tan⁻¹ 0.3 = 16.7°, so it slides. How much force do you need to hold it, and how much to push it up?`],
["b",`hold it: P = W (sin α − μ cos α) = 1000 N × (0.5 − 0.3 × 0.866) = 240 N`],
["b",`push it up: P = W (sin α + μ cos α) = 1000 N × (0.5 + 0.3 × 0.866) = 760 N`],
["d",`Why are they so different? It's the same crate on the same ramp.`],
["v",`Because friction always acts against the movement. Compare the two crates in [[ramp]]. When the crate wants to slide down, friction helps you hold it. When you push it up, friction acts downward, against you.`],
["g",FIG.ramp,`Free body diagram on an inclined plane. Friction changes direction, depending on which way the crate is about to move.`],
["v",`From two such pushes, you can find both the slope and μ. In class: a block of 500 N, 200 N just hold it, 300 N just push it up.`],
["b",`hold: sin α − μ cos α = P/W = (200 N)/(500 N) = 0.4
push up: sin α + μ cos α = (300 N)/(500 N) = 0.6
added: 2 sin α = 1.0, so α = 30°
subtracted: 2 μ cos α = 0.2, so μ = 0.1/0.866 = 0.115`],
["v",`Put N and the greatest friction together into one force. It leans by the angle φ from the normal, with tan φ = μ. That's the angle of friction, and it's as large as the angle of repose.`],
["h",`What if two blocks lie on each other?`],
["v",`Draw each one alone. A of 1000 N lies on B of 2000 N and is tied to the wall. μ is 0.25 between them and 1/3 below. How hard must you pull B?`],
["v",`Above, only A presses, 1000 N. Below, both press together, 3000 N.`],
["b",`P = friction above + friction below = 0.25 × 1000 N + (1/3) × 3000 N = 1250 N`],
["v",`If you pull upward at 30°, you also lift B a little, and there's less friction below:`],
["b",`P cos 30° = 250 N + (1/3) × (3000 N − P sin 30°)
P × (cos 30° + sin 30°/3) = 1250 N
P = (1250 N)/(0.866 + 0.167) = 1210 N`],
["v",`And if it moves, use the friction of sliding, μk. What's left of the force makes it faster:`],
["b",`down a slope: a = g (sin α − μk cos α)
30°, a = g/4: μk = 0.25/0.866 = 0.289`],
["b",`two blocks on smooth ice, pulled below: they stay together up to F = μ (M + m) g`],
["h",`What can a wedge do?`],
["g",FIG.wedge14,`Wedge with its friction angles. A wedge pushed under a load. The two forces of the slope lean by φ.`],
["v",`Look at the triangle on the right in [[wedge14]]. Q presses straight down. The slope pushes back, and that push leans by α because of the slope and by φ more because of the friction. P closes the triangle, so it's Q times the tangent of the whole angle.`],
["b",`P = Q tan(α + φ)
30°, μ = 0.2: φ = tan⁻¹ 0.2 = 11.3°, so P = Q tan 41.3° = 0.88 Q`],
["v",`That's for friction on the slope only. The flatter the wedge, the smaller P gets. And if α is smaller than φ, it doesn't slide back out by itself.`],
["v",`A screw is a wedge that goes round. Unroll one turn, as in [[screw14]], and you see the slope. It's as long as the way round, π d, and as high as the step from one thread to the next, the pitch p.`],
["g",FIG.screw14,`One turn of a screw jack, unrolled. Turning the screw pushes the load up a slope.`],
["b",`tan α = p/(π d)
push at the thread: P = W tan(α + φ)
what arrives: η = tan α/tan(α + φ)`],
["b",`with p = 10 mm, d = 50 mm, μ = 0.1 and W = 20 kN: tan α = (10 mm)/(π × 50 mm) = 0.064, so α = 3.6°
φ = tan⁻¹ 0.1 = 5.7°
P = 20 kN × tan(3.6° + 5.7°) = 20 kN × 0.164 = 3.3 kN
η = tan α/tan(α + φ) = 0.064/0.164 = 0.39 = 39 %`],
["d",`Only 39 %! And if I let go, does the load turn it back?`],
["v",`No, because φ is larger than α. It holds itself. Any screw that does that loses more than half of your work.`],
["h",`How steep must a ladder stand?`],
["d",`The painters leaned that ladder quite flat, because it felt safer. Were they wrong?`],
["g",FIG.ladder14,`The ladder with all its forces. The wall is smooth, so it only pushes sideways.`],
["v",`Yes, flat is more dangerous. Look at [[ladder14]]. Take a uniform ladder of weight W against a smooth wall. The wall pushes it away with a force R. At the foot, the ground pushes up with N, and friction F holds the foot in place. Balance gives F = R and N = W.`],
["v",`Now take the turning effect about the foot. The weight acts at the middle of the ladder, and the wall's push acts at the top.`],
["b",`R × L sin θ = W × (L/2) cos θ → R = W/(2 tan θ)`],
["d",`So the flatter the ladder, the smaller tan θ is, and the harder the wall pushes it out.`],
["v",`And friction can give at most μW. So set the two equal, with μ = 0.4:`],
["b",`tan θ = 1/(2μ) = 1/(2 × 0.4) = 1.25 → θ = 51.3°`],
["d",`That is for the ladder alone. What happens when a person climbs up?`],
["v",`Climb it in the second part of [[rubs]]. It gets worse as they go higher, because their weight acts farther from the foot. A person near the top needs a steeper ladder. That's why the usual rule is to set the foot out by one quarter of the height, which makes about 75°.`],
["h",`Why does a rope round a post hold so much?`],
["d",`I've seen one boatman hold a heavy boat with a rope wound round a post. How can one person do that?`],
["v",`Each small bit of rope that touches the post adds a little friction, and the pull grows along the rope. It grows by the same percentage for each bit of turning, so it grows very fast.`],
["b",`T₁/T₂ = e^(μθ)`],
["v",`θ is how far the rope goes round, in radians. One and a half turns is 1.5 × 2π = 9.42. With μ = 0.25 and 50 N in the hand:`],
["b",`T₁ = T₂ × e^(μθ) = 50 N × e^(0.25 × 9.42) = 527 N`],
["d",`And with one more turn?`],
["v",`Try it in the third part of [[rubs]]. The ratio goes from about 10 to about 50. So 50 N would hold 2500 N.`],
["s",`rubs`,`First part: push a crate. Second part: climb a ladder (it weighs 150 N, the person 700 N). Third part: a rope round a post.`]
]);
NAGAR.sheet(1,4,[[`Limiting friction`,`F = μN, μ = tan φ`],[`Angle at which it starts to slide`,`tan α = μ`],[`Pull at the angle β on a level floor`,`P = μ W/(cos β + μ sin β)`],[`Least force on a level floor`,`P = W sin φ, pulled upward at the angle φ`],[`Incline, push up (along)`,`P = W(sin α + μ cos α)`],[`Incline, hold (along)`,`P = W(sin α − μ cos α)`],[`Horizontal push up incline`,`P = W tan(α + φ)`],[`Least force up a slope`,`P = W sin(α + φ), at the angle φ to the slope`],[`Sliding down a slope`,`a = g (sin α − μk cos α)`],[`Two blocks that move together`,`F = μ (M + m) g at most`],[`Ladder, smooth wall`,`tan θ = 1/(2μ)`],[`Ladder, push of the wall`,`R = W/(2 tan θ)`],[`Belt friction`,`T₁/T₂ = e^(μθ)`],[`Screw, angle of the thread`,`tan α = p/(π d)`],[`Screw jack`,`P = W tan(α + φ), η = tan α/tan(α + φ)`],[`Safety against sliding (IS 456)`,`0.9 μ W/H ≥ 1.4`]],[`On a level floor`,0,1,2,3,`On a slope`,4,5,6,7,8,9,`Ladder`,10,11,`Belt and screw`,12,13,14,`Safety by the code`,15]);
NAGAR.scene(1,4,{
talk:[
["n",`The first rain has turned the lane behind the cinema to mud. Deivyanshuu comes down the ramp with a crate of tiles, slips, and only just stays standing.`],
["d",`Bhagavān, a moment ago I was walking normally. Then one step was a little longer, and my foot went all at once. Why doesn't it slip a little first, to warn me?`],
["v",`Because friction works in an unusual way. As long as you don't ask for more than it can give, it holds you completely. The moment you ask for a little more, it lets go.`],
["d",`So there is a limit. And on mud the limit is lower. That ladder by the wall slipped too, didn't it?`],
["v",`Yes. Nothing on it is broken. Its feet slid out. We'll find out how steep it should have been.`]
],
feeling:`<p>Friction gives just as much as is needed to stop the movement, up to the limit μN. Beyond that the surfaces slide, and then friction is a little smaller. A body slides by itself when the slope is steeper than tan⁻¹ μ, whatever its weight. A ladder slips when it is too flat, not when it is too steep.</p>`,
voice:{who:`Friction speaks`,text:`<p>Push me a little, I push you back,<br>just as you push me, no more, no less.<br>But lean too far on a rain-wet track<br>and I let go, I must confess.</p><p>So stand your ladder steep and true,<br>and mind the mud, and step with care.<br>I'll hold as much as I can do,<br>and past that line I am not there.</p>`},
mistakes:[`People divide by 100, the mass. Friction needs the weight.`,`People take μ × 1000. The crate presses on the ramp only with W cos α.`,`People write F = μmg, as on the floor. That would be 4 N, and the block falls.`,`People draw friction at the smooth wall too. Then there are too many unknowns.`,`People put in 540. The angle must be in radians.`,`People count the full 120 kN and get 2.0.`]
});
NAGAR.lesson(1,5,[
["h",`What is inside a beam?`],
["v",`Imagine a cut through the plank. Keep only the left piece. The bank pushes it up at its end. Nothing holds its other end any more, so it would fall and turn. In the real plank it doesn't, so the right piece must be holding it.`],
["g",FIG.beamcut,`Free body diagram of a cut beam. The left part of a beam after the cut. V and M are what the right part did for it.`],
["v",`Look at the cut end in [[beamcut]]. The right piece gives two things. An up-or-down force, called the shear force V, and a turning effect, called the bending moment M.`],
["d",`So V and M aren't loads on the plank? They are what one half of it does to the other half?`],
["v",`Yes. And they depend on where you cut. That's why we draw them along the whole length.`],
["h",`How do I find them at any point?`],
["d",`A load can be a cart, or sand all over the plank. How do I draw that?`],
["t",`<table><caption>Loads</caption><thead><tr><th>Name</th><th>Unit</th><th>For the reactions, put it</th></tr></thead><tbody><tr><td>One point</td><td>kN</td><td>where it is</td></tr><tr><td>The same on every metre</td><td>kN/m</td><td>w L, in the middle</td></tr><tr><td>Growing evenly from zero</td><td>kN/m</td><td>w L/2, a third from the high end</td></tr><tr><td>A turning load</td><td>kN·m</td><td>anywhere, only as a moment</td></tr></tbody></table>`],
["b",`whole load of a triangle = ½ × length × height, one third from the high side
10 m beam, 12 kN/m at 4 m down to zero at 10 m: load = ½ × 6 m × 12 kN/m = 36 kN
it acts at 4 m + (6 m)/3 = 6 m from A
RB = (36 kN × 6 m)/(10 m) = 21.6 kN
RA = 36 kN − 21.6 kN = 14.4 kN`],
["t",`<table><caption>Beams</caption><thead><tr><th>Name</th><th>Held how</th></tr></thead><tbody><tr><td>Simply supported</td><td>hinge and roller</td></tr><tr><td>Overhanging</td><td>the same, but it goes on past a support</td></tr><tr><td>Cantilever</td><td>fixed at one end only</td></tr><tr><td>Propped cantilever</td><td>fixed, and a roller at the other end</td></tr><tr><td>Fixed</td><td>at both ends</td></tr><tr><td>Continuous</td><td>on more than two supports</td></tr></tbody></table>`],
["v",`The first three you can solve with the three equations. The others have too many reactions. They wait for [[6.4#Where does the missing equation come from?|chapter 6.4]].`],
["v",`For V, add up all the forces on the left of the cut, with up as positive. For M, add up their turning effects about the cut. Let's do it for a real beam: 10 m long, with 20 kN at 3 m and 10 kN at 8 m from the left end.`],
["v",`First the reactions. Take moments about the right end.`],
["b",`turning effects about the right end: RA × 10 m = 20 kN × 7 m + 10 kN × 2 m = 160 kN·m
RA = (160 kN·m)/(10 m) = 16 kN
RC = 30 kN − 16 kN = 14 kN`],
["v",`Now walk from left to right, in [[sfdbmd]] or in the first part of [[cutwalk]]. Up to 3 m, only the 16 kN is on your left, so V is +16 kN. At 3 m you pass the 20 kN load and V drops to −4 kN. At 8 m it drops again, to −14 kN. Then the right support pushes up and brings it back to zero.`],
["g",FIG.sfdbmd,`Shear force and bending moment diagrams (SFD and BMD). The same beam, with its shear force and bending moment drawn below it.`],
["v",`The middle one is the shear force diagram, SFD, with V in kN. The lower one is the bending moment diagram, BMD, with M in kN·m. Where V crosses zero, M has its peak.`],
["b",`M at 3 m = 16 kN × 3 m = 48 kN·m
M at 8 m, from the right = 14 kN × 2 m = 28 kN·m`],
["d",`The largest moment is exactly where V crosses zero. Is that a coincidence?`],
["v",`No. Each metre that you walk, M changes by the value of V. As long as V is positive, M grows. When V turns negative, M begins to fall. So the highest point of M is where V passes through zero.`],
["b",`dM/dx = V
dV/dx = −w`],
["d",`So I can find the dangerous place just by looking for zero in the first diagram.`],
["v",`Yes, and that will save you a lot of time. w is the load on each metre of the beam.`],
["h",`Why does it split at the bottom?`],
["d",`We know now that the middle has the largest moment. But why is the crack underneath?`],
["v",`Bend a ruler so that it sags. The bottom gets longer and the top gets shorter. So the bottom is being pulled apart. Wood with a knot or a crack is weak in pulling, so that's where it starts.`],
["d",`Then in a balcony, which is held at one end only, it should be the other way round.`],
["v",`Right. There the top is pulled. Compare both in the third part of [[cutwalk]]. Sagging is taken as a positive moment and the opposite, hogging, as negative. If you put the steel of a concrete balcony at the bottom, it will fall. People have died because of that one mistake.`],
["s",`cutwalk`,`First part: walk along the beam with the cut. Second part: someone walks over the beam. Third part: a beam beside a balcony.`],
["h",`Are there results I should know by heart?`],
["v",`Three of them, and they come again and again.`],
["b",`one load W in the middle: M = WL/4`],
["b",`load w on every metre: M = wL²/8`],
["b",`balcony (cantilever) with load w on every metre: M = wL²/2`],
["d",`A balcony with the same load and length has four times the moment of a beam on two supports?`],
["v",`Yes. That is why balconies are short.`],
["d",`What about a beam made of two pieces joined by a pin?`],
["g",FIG.hinge15,`A beam with a pin at H. Below it its bending moments.`],
["v",`Look at [[hinge15]]. A pin can't hold any turning, so the moment there is zero. This gives you one extra equation, and you should use it first.`],
["d",`And a beam that goes on past its supports on both sides?`],
["g",FIG.over15,`A beam with a load on both ends that stick out. It bends upward everywhere.`],
["v",`Then it can be bent upward everywhere, as in [[over15]]. The steel belongs to the top there, all along.`]
]);
NAGAR.sheet(1,5,[[`Relations`,`dV/dx = −w, dM/dx = V`],[`Whole load of a triangle`,`½ × length × height, a third of the length from its high side`],[`Place of the largest moment`,`V = 0`],[`Two supports, load in the middle`,`M = W L/4<br>V = W/2`],[`Two supports, load at a and b`,`M = W a b/L`],[`Two supports, w on every metre`,`M = w L²/8<br>V = w L/2`],[`Two supports, load growing from 0 to w`,`M = w L²/(9√3) at L/√3 from the zero end`],[`Cantilever`,`load at the end: M = W L<br>w on every metre: M = w L²/2`],[`Effective span (IS 456)`,`clear span + depth, or middle to middle of the supports, the smaller`]],[`Rules for every beam`,0,1,2,[0],[1],`Reactions of a beam on two supports`,3,4,5,6,`Cantilever`,7,`By the code`,8]);
NAGAR.scene(1,5,{
talk:[
["n",`A 3 m plank lies across the market drain. Deivyanshuu steps on it. It bends, creaks, and springs back. Underneath, near the middle, the wood has split.`],
["d",`Bhagavān, the plank is equally thick everywhere, and people walk along the whole of it. Why did it split in the middle and not near the ends? And why underneath, when the feet press from above?`],
["v",`Because the plank isn't working equally hard everywhere. What it feels inside changes from place to place. Near the ends it feels one thing, and in the middle another.`],
["d",`I can see the plank, but I can't see inside it. How can we know what it feels there?`],
["v",`We cut it, but only in our minds. Then we ask what must be acting at the cut to keep each half from falling.`]
],
feeling:`<p>If you cut a beam in your mind, each half holds the other with a force up or down, the shear force, and a turning effect, the bending moment. Both change along the beam. The bending moment is largest where the shear force passes through zero, and that is where the beam is most likely to fail.</p>`,
voice:{who:`The plank speaks`,text:`<p>From bank to bank I carry you,<br>and no one thinks of what I feel.<br>My ends push up, as ends must do,<br>my middle bends beneath your heel.</p><p>There, underneath, the fibres part,<br>for there they're stretched the most of all.<br>So look below me at the heart,<br>and change me long before I fall.</p>`},
mistakes:[`People take wL²/8. That's for a load spread over the whole beam.`,`People look for the largest moment in the middle, out of habit.`,`People put the steel at the bottom by habit. Here it belongs to the top.`,`People forget that H presses down on the long piece with the same 20 kN.`]
});
NAGAR.lesson(1,6,[
["h",`Why triangles?`],
["d",`A square frame would use fewer pieces. Why doesn't anyone build a truss with squares?`],
["v",`Press the corner in the first part of [[trussmove]]. Join four sticks with pins and press one corner. The square leans over and goes flat, though no stick has changed its length. Now add one stick across it. It can't move any more.`],
["g",FIG.squaretri,`A square of pinned sticks can fold. Two triangles can't.`],
["v",`Compare both in [[squaretri]]. The three sides of a triangle fix its shape. To change the shape you'd have to stretch or squeeze a side, and steel hardly gives. So a truss is stiff though its joints are only pins.`],
["d",`How many members does a truss need?`],
["v",`Each joint gives two equations, one sideways and one up and down. Three of all these equations are used for the supports. So for a truss with j joints:`],
["b",`m = 2j − 3`],
["v",`With 6 joints that's 9 members. With fewer it can fold. With more, some are extra, and you can't find the forces by balance alone.`],
["v",`In space, each joint has three equations, and six are for the supports. The smallest one has 4 joints and 6 members, a pyramid:`],
["b",`m = 3j − 6`],
["d",`If the count is right, is it sure to be stable?`],
["v",`No. You could put all the extra sticks in one part and leave another part as an open square. The count would be right, and it would still fold. Count first, and then look at it.`],
["h",`What does each member carry?`],
["v",`In our drawings the members are pinned at their ends, and the loads act only at the joints. Then each member is held at just two points. So it can only be pulled or pushed along its length. It doesn't bend.`],
["t",`<table><caption>What we assume</caption><thead><tr><th>Joints are pins without friction</th></tr></thead><tbody><tr><td>Loads act only at the joints</td></tr><tr><td>Members have no weight of their own</td></tr><tr><td>Every member has exactly the right length</td></tr></tbody></table>`],
["v",`Take the simplest roof: 6 m wide, 3 m high, with 20 kN at the top. Each wall carries 10 kN. Now look at the joint A on the left wall, [[roof3]], with three things acting on it: the wall, the sloping rafter and the flat tie.`],
["g",FIG.roof3,`Method of joints. The joint at A, taken alone. Both unknown forces are drawn as pulls, away from the joint.`],
["b",`up and down: 10 kN + FAC sin 45° = 0, so FAC = −(10 kN)/0.707 = −14.14 kN`],
["b",`sideways: FAB + FAC cos 45° = 0, so FAB = 14.14 kN × 0.707 = +10 kN`],
["d",`One came out negative. Did I make a mistake?`],
["v",`No. I drew both as pulls. Minus means that it's the other way: the rafter is pushed. This is a good habit. Always draw a pull, and let the sign tell you the truth.`],
["d",`The tie at the bottom is pulled with 10 kN. What would happen if someone removed it to get more headroom?`],
["v",`Take it away in the second part of [[trussmove]]. The rafters would push the walls outward, and the roof would come down. People do this, and roofs do fall.`],
["d",`And this is called the method of joints?`],
["v",`Yes. Go from joint to joint, and always choose one with no more than two unknowns.`],
["h",`What if I want just one member in a long truss?`],
["d",`A bridge truss may have fifty joints. Do I have to go through all of them?`],
["v",`No. Cut right through the truss, across the member you want, and look at one half. This is the method of sections, [[trusscut]]. You have three equations, so cut at most three members.`],
["g",FIG.trusscut,`Method of sections. A cut through three members. Only the left part is kept.`],
["v",`Take moments about the point where two of the cut members meet. Those two drop out, and only the third is left. For the top member, choose L₂:`],
["b",`33.33 kN × 6 m − 40 kN × 3 m + F × 3 m = 0
F = −(80 kN·m)/(3 m) = −26.67 kN`],
["v",`So the top member is pushed. For the bottom one choose U₁, and it comes out as +33.33 kN, a pull. For the diagonal, use up and down:`],
["b",`33.33 kN − 40 kN − F sin 45° = 0
F = −(6.67 kN)/0.707 = −9.43 kN`],
["d",`So the diagonal is pushed with 9.43 kN. That isn't much.`],
["v",`Let a cart roll over it in the third part of [[trussmove]], and the sign even changes. It isn't much for a thick member. This one was the thinnest in the yard. Someone chose it because the force was small, and didn't think about whether it was a push or a pull.`],
["s",`trussmove`,`First part: a square and two triangles. Second part: a roof that loses its tie. Third part: our truss with a cart of 60 kN on it.`],
["h",`Can some members carry nothing?`],
["v",`Yes. If only two members meet at a joint and there's no load on it, both are zero. Neither of them can balance the other. If three meet, two of them in one line, and there is no load, the third is zero.`],
["d",`Then why build them at all?`],
["v",`They hold the long members in place so that they don't bend out, and they may be needed when the load is somewhere else, for example with wind. In a problem, cross them out first, and half the work is done.`]
]);
NAGAR.sheet(1,6,[[`Perfect frame`,`m = 2j − 3`],[`Static indeterminacy (plane truss)`,`(m + r) − 2j`],[`Space frame, just enough bars`,`m = 3j − 6`],[`Joint equations`,`ΣFx = 0, ΣFy = 0`],[`Method of sections`,`cut 3 bars at most, moments about the point where the other two meet`],[`Slenderness of a pushed bar (IS 800)`,`K L/r ≤ 180`]],[`Is the frame just stiff enough?`,0,1,2,`Forces in the bars`,3,4,`By the code`,5]);
NAGAR.scene(1,6,{
talk:[
["n",`Inside the cinema, light falls through the roof. One steel truss has a diagonal that is bent like a bow. All its other members are straight.`],
["d",`Bhagavān, all these members carry the same roof. Why has only this one failed? It isn't even the longest.`],
["v",`Because they don't all do the same work. In a truss, some members are pulled and some are pushed. A thin member can take a strong pull. But if you push it, it bends out sideways. Try it with a thin stick.`],
["d",`So this one was pushed. Then I need a way to find out, for every member, whether it is pulled or pushed, and how much.`],
["v",`There are two good ways. Before that, look at why a truss is made of triangles at all.`]
],
feeling:`<p>A truss is made of triangles, because a triangle can't change its shape. Its members are only pulled or pushed along their length. Find the forces joint by joint, or cut through three members and take moments. A thin member can take a pull, but if it's pushed it bends out sideways.</p>`,
voice:{who:`The bent diagonal speaks`,text:`<p>They saw the number that I bore,<br>and it was small, so I was thin.<br>They did not ask me what it's for,<br>or that I'd feel it pressing in.</p><p>A pull I could have held for years,<br>a push has bent me like a bow.<br>Before you choose, lend me your ears:<br>ask, pull or push? You have to know.</p>`},
mistakes:[`In (b) people forget the reactions.`,`People see a minus and look for a mistake. It only says that the rafter is pushed.`,`People cut four members. Then one unknown is too many.`,`People begin with the members. You need the reactions first.`]
});
NAGAR.lesson(1,7,[
["h",`Where is the balance point?`],
["d",`How can one point stand for a whole body?`],
["v",`Every small part of the body has its own weight. All these small weights together act like one single weight at one point. That point is the centre of gravity. If you hold the body there, it doesn't tip to any side. Find it without any calculation in the first part of [[gravity]].`],
["s",`gravity`,`First part: hang it up and draw the lines. Second part: when does it tip over?`],
["d",`And what is the difference between that and the centroid?`],
["v",`The centroid belongs to a shape, not to a weight. It's the balance point of the area, as if you had cut the shape from a sheet of card. For a beam made of one material, the two are the same.`],
["h",`How do I find it for a T-shape?`],
["v",`Cut it into rectangles, as in [[tee]], because for a rectangle you know it's in the middle. Then find the average of their heights. But a big rectangle must count for more than a small one, so multiply each height by its area.`],
["b",`ȳ = Σ(Aᵢ yᵢ)/ΣAᵢ`],
["g",FIG.tee,`Composite section with its centroid. The T-beam under the porch, cut into two rectangles. Heights are measured from the bottom.`],
["b",`flange: 40 cm × 10 cm = 400 cm², its middle is 45 cm up
web: 20 cm × 40 cm = 800 cm², its middle is 20 cm up`],
["b",`ȳ = (400 cm² × 45 cm + 800 cm² × 20 cm)/(1200 cm²) = 28.33 cm from the bottom`],
["d",`The total height is 50 cm, so the middle is 25 cm. The wide part at the top has pulled it up by 3.33 cm.`],
["v",`Yes. In bending, this is the line that is neither stretched nor squeezed. If you put it in the wrong place, all your stresses are wrong. We'll need it in [[5.4#How is the stress spread over the height?|chapter 5.4]].`],
["d",`Does it matter that I measured from the bottom?`],
["v",`No. You can measure from anywhere, as long as you use the same line for all parts. Measure from the top and you get 21.67 cm, which is the same point.`],
["h",`What if there is a hole?`],
["d",`A plate has a round hole for a pipe. How do I put a hole into an average?`],
["g",FIG.holes17,`A plate with a hole and a steel angle. The red point is the centroid.`],
["v",`Treat the hole as a negative area, as on the left in [[holes17]]. Subtract its area, and subtract its area times distance. For a 200 × 100 mm plate with a 40 mm hole, 50 mm from the left edge:`],
["b",`plate: A₁ = 200 mm × 100 mm = 20 000 mm², its middle is at x₁ = 100 mm
hole: A₂ = π × (20 mm)² = 1256.6 mm², at x₂ = 50 mm`],
["b",`x̄ = (A₁ x₁ − A₂ x₂)/(A₁ − A₂)
= (20 000 mm² × 100 mm − 1256.6 mm² × 50 mm)/(20 000 mm² − 1256.6 mm²) = 103.35 mm`],
["d",`It moved away from the hole, to the heavier side. That is what I'd expect.`],
["v",`Always ask yourself that. If it had moved towards the hole, you'd know that there was a mistake in the signs.`],
["h",`Can it lie outside the material?`],
["v",`It can. Look at the angle on the right in [[holes17]], or think of a ring. Its balance point is in the middle, where there is nothing. For a steel angle, 100 × 100 × 10 mm, it's 28.68 mm from each outer face, and the legs are only 10 mm thick.`],
["d",`Then you can't put a bolt there.`],
["v",`No. The bolts have to go through the leg, beside the centroid. So the pull on the angle is off-centre, and it bends the angle a little. You'll have to allow for that in steel design.`],
["h",`Which shapes should I remember?`],
["d",`And if the edge is a curve? I can't cut that into rectangles.`],
["v",`You can, if they're thin enough. Make strips of the width dx and add them all up. That's an integral. If you haven't met one yet, just follow [[spandrel17]]; chapter 15.4 teaches the rest. On the left you see the area below the curve with one thin strip, on the right the area above it. Take the area below y = k x², up to x = b, where it's h high:`],
["b",`A = ∫ k x² dx = b h/3
x̄ = ∫ x y dx/A = 3b/4
ȳ = ∫ (y²/2) dx/A = 3h/10`],
["g",FIG.spandrel17,`The area below a curve and the area above it.`],
["b",`below y = k xⁿ: area b h/(n + 1), b/(n + 2) from the high side
n = 0: rectangle, 1: triangle, 2: b/4, 3: b/5`],
["b",`the rest above it, for n = 2: 2bh/3, and 5b/8 from the high side`],
["v",`You'll need these areas for deflections in [[5.10#Moment areas: can I find slope and sag from the moment diagram alone?|chapter 5.10]]. And for a hole in a disc: if a small disc of half the radius is cut out so that it touches the edge, the point moves away by R/6.`],
["b",`triangle: h/3 from the base
half circle (area): 4r/3π
half circle (wire): 2r/π`],
["b",`solid hemisphere: 3r/8
hollow hemisphere: r/2
solid cone: h/4
hollow cone: h/3`],
["d",`Why is it different for a wire and an area? Both are half circles.`],
["v",`In the area, much of the material is close to the straight edge, so the point lies lower. In the wire, everything is at the far rim, so it lies higher. Think about where the material is, and you won't mix them up.`],
["h",`Is there any other use for it?`],
["v",`A useful one, found by Pappus. Turn a flat shape around a line and it sweeps out a solid. The volume is its area times the distance that its centroid travels.`],
["b",`V = 2π ȳ A`],
["d",`So I could find the concrete in a ring beam without any integration.`],
["v",`Yes. Find the area of the section and the circle that its centroid goes round, and multiply.`]
]);
NAGAR.sheet(1,7,[[`Centroid`,`x̄ = Σ(A x)/ΣA<br>ȳ = Σ(A y)/ΣA`],[`Shape with a hole`,`x̄ = (A₁ x₁ − A₂ x₂)/(A₁ − A₂)`],[`Pappus`,`surface S = 2π ȳ L<br>volume V = 2π ȳ A`],[`Triangle`,`h/3 from base`],[`Half circle, from the flat side`,`area: 4r/(3π)<br>wire: 2r/π`],[`Below the curve y = k xⁿ`,`area = b h/(n + 1)<br>b/(n + 2) from the high side`],[`Area below y = k x²`,`area = b h/3<br>x̄ = 3b/4<br>ȳ = 3h/10`],[`Cone, from the base`,`solid: h/4<br>hollow: h/3`],[`Half ball, from the flat side`,`solid: 3r/8<br>hollow: r/2`],[`Flange of a T-beam (IS 456)`,`b_f = l_0/6 + b_w + 6 D_f`],[`Flange of an L-beam (IS 456)`,`b_f = l_0/12 + b_w + 3 D_f`]],[`Rules`,0,1,2,`Places to remember`,3,4,5,6,7,8,`Width that counts, IS 456`,9,10]);
NAGAR.scene(1,7,{
talk:[
["n",`Evening at the temple. An old priest carries a wide brass plate of prasād through the crowd on one flat hand. Deivyanshuu tries the same, and the halwa begins to slide.`],
["d",`Bhagavān, I held the plate exactly in the middle. Why did it tip?`],
["v",`You held the middle of the plate. But the food isn't spread evenly. There is more on one side, so the balance point is nearer to that side. The priest felt where it was and put the hand under it.`],
["d",`The panchayat office has a T-shaped beam. It's heavy at the top and thin below. Then its balance point can't be at half its height.`],
["v",`No, it isn't. And whoever designed it took it at half the height. That's where its cracks come from. Let's find the right place.`]
],
feeling:`<p>The centroid is the balance point of a shape. Cut the shape into simple parts, multiply each area by its distance, add them up, and divide by the total area. A hole counts as a negative area. The point always moves towards the side with more material, and it can even lie in empty space.</p>`,
voice:{who:`The centroid speaks`,text:`<p>I am not marked on any wall,<br>you will not find me by the eye.<br>I am the place where one and all<br>the little weights in balance lie.</p><p>Put more on top, and up I go,<br>cut out a hole, I move away.<br>So reckon where I am, and know<br>how every beam will bend one day.</p>`},
mistakes:[`People take the plain middle, 6 m.`,`People count the web as 50 cm deep and so count the corner twice.`,`People take 100 for both legs. Then the corner counts twice.`,`People add the hole. Then the point moves towards it, and that can't be right.`,`People take the inner radius. It's the way of the centroid that counts.`]
});
NAGAR.lesson(1,8,[
["h",`How do I measure the way a shape resists bending?`],
["v",`Divide the section into thin strips. For each strip, take its area and multiply it by the square of its distance from the middle line. Then add them all. This is called the second moment of area, or moment of inertia, I.`],
["b",`I = Σ(area × distance²)`],
["d",`Why the square? Why not just the distance?`],
["v",`Because distance helps twice. A strip that is twice as far is stretched twice as much, so it pulls back twice as hard. And it pulls with a lever arm that's twice as long. Two times two makes four.`],
["v",`For a rectangle of width b and depth d, the sum comes to:`],
["b",`I = b d³/12`],
["g",FIG.slat,`The same slat, 30 mm by 3 mm, in two positions.`],
["v",`Work it out for the two positions in [[slat]].`],
["b",`lying flat, b = 30 mm, d = 3 mm: I = (30 mm × (3 mm)³)/12 = 67.5 mm⁴`],
["b",`on its edge, b = 3 mm, d = 30 mm: I = (3 mm × (30 mm)³)/12 = 6750 mm⁴`],
["d",`A hundred times! And only because the depth is cubed and the width isn't.`],
["v",`Hang sand on it in the first part of [[bendy]]. Remember this when you design. If you double the width of a beam, it becomes 2 times as stiff. If you double the depth, 8 times.`],
["h",`Why is a steel beam shaped like an I?`],
["t",`<table><caption>Second moment of area to remember</caption><thead><tr><th>Shape</th><th>About its centroid</th><th>About the base</th></tr></thead><tbody><tr><td>Rectangle b × d</td><td>b d³/12</td><td>b d³/3</td></tr><tr><td>Triangle, base b, height h</td><td>b h³/36</td><td>b h³/12</td></tr><tr><td>Triangle, about a line through the top</td><td>–</td><td>b h³/4</td></tr><tr><td>Triangle, about its upright middle line</td><td>h b³/48</td><td>–</td></tr><tr><td>Circle</td><td>π d⁴/64</td><td>–</td></tr></tbody></table>`],
["v",`They come from the same strips: ∫ b y² dy, from −d/2 to d/2, is b d³/12.`],
["v",`And if the shape is twisted, it turns about a line that sticks out of the paper. For that you just add the two others, because by Pythagoras r² = x² + y².`],
["b",`J = I_x + I_y
rectangle: b d (b² + d²)/12
circle: π d⁴/32`],
["b",`from class, 8 × 4 m plate: I_x = (8 m × (4 m)³)/12 = 42.7 m⁴
I_y = (4 m × (8 m)³)/12 = 170.7 m⁴
J = 42.7 + 170.7 = 213.3 m⁴`],
["b",`a 2 × 2 m square with its corner at the centre is cut out: its own J = (2 m × 2 m × ((2 m)² + (2 m)²))/12 = 2.67 m⁴
moved to the centre: + area × distance² = 4 m² × (1 + 1) m² = 8 m⁴
together 2.67 + 8 = 10.67 m⁴`],
["b",`what's left: 213.3 − 10.67 = 202.7 m⁴`],
["d",`If depth is so good, why not make a beam very deep and very thin, like a sheet of paper on its edge?`],
["v",`Try it with paper. It bends out sideways before it carries anything. So you need a web to keep it upright, and thick plates at the top and bottom, where they do the most work. That's the I-shape. In the second part of [[bendy]] you can pull two plates apart and watch.`],
["s",`bendy`,`First part: the slat with sand hanging from it, as an example. Second part: two plates that move apart.`],
["h",`How do I find it for a T or an I?`],
["v",`You know I for each rectangle about its own middle. But you need it about the middle of the whole section. So you add a correction, the area times the square of the distance between the two lines. This is the parallel axis theorem.`],
["b",`I = IG + A h²`],
["v",`Take the T-beam from the last chapter, whose centroid is 28.33 cm from the bottom.`],
["b",`each part: b d³/12 + area × (its height − 28.33 cm)²`],
["b",`flange: (40 cm × (10 cm)³)/12 + 400 cm² × (45 cm − 28.33 cm)² = 3333 + 111 111 = 114 444 cm⁴`],
["b",`web: (20 cm × (40 cm)³)/12 + 800 cm² × (28.33 cm − 20 cm)² = 106 667 + 55 556 = 162 223 cm⁴`],
["b",`I = 114 444 + 162 223 = 276 667 cm⁴`],
["d",`For the flange, the correction is 33 times larger than its own value!`],
["v",`Yes. It's a thin plate, so alone it's weak. It is strong because it is far away.`],
["d",`Can I use this theorem between any two lines?`],
["v",`No. One of the two must pass through the centroid of that part. If you have to go from one other line to another, go through the centroid first.`],
["h",`What about hollow sections?`],
["g",FIG.cuts18,`A box and a channel. In both the hole has the same middle line, so you may subtract.`],
["v",`If the hole has the same middle line, as in [[cuts18]], just subtract.`],
["b",`I = (B D³ − b d³)/12 = (10 cm × (8 cm)³ − 5 cm × (4 cm)³)/12 = 400 cm⁴`],
["d",`The solid one would be 426.7 cm⁴. I removed a quarter of the material and lost only 6 %!`],
["v",`Because you removed it from the middle, where it did very little. This is why bamboo is hollow, and why so many columns and scaffolding tubes are hollow too.`],
["h",`What are Z and k?`],
["v",`They are two numbers made from I, for two different jobs. Divide I by the distance to the outermost fibre and you get the section modulus, Z. It tells you how large the stress will be. For a rectangle it is bd²/6.`],
["b",`Z = I/y(max) = b d²/6`],
["v",`Divide I by the area and take the square root, and you get the radius of gyration, k. It tells you how easily a column bends out sideways. For a solid circle, k is d/4.`],
["b",`k = √(I/A)`],
["d",`I've also seen "moment of inertia" in kg·m². Is that the same thing?`],
["v",`No, only the name is the same. That one is about mass, and it tells you how hard it is to make a wheel spin. Ours is about area, in mm⁴, and tells you how hard a section is to bend. Look at the unit and you'll know which one is meant.`]
]);
NAGAR.sheet(1,8,[[`Second moment`,`I = ∫y² dA`],[`Parallel axis`,`I = I_G + Ah²`],[`Perpendicular axis`,`J = I_x + I_y`],[`Radius of gyration`,`k = √(I/A)`],[`Rectangle`,`middle: b d³/12<br>base: b d³/3`],[`Hollow rectangle`,`I = (B D³ − b d³)/12`],[`Triangle`,`middle: b h³/36<br>base: b h³/12<br>line through the top: b h³/4<br>upright middle line: h b³/48`],[`Circle`,`πd⁴/64`],[`Hollow circle`,`π(D⁴−d⁴)/64`],[`Half circle`,`about the flat side: π r⁴/8<br>about its centroid: 0.110 r⁴`],[`Section modulus of a rectangle`,`Z = I/y_max = b d²/6`],[`Radius of gyration, shapes`,`rectangle: d/√12<br>circle: d/4`],[`Polar, solid shaft`,`J = πd⁴/32`],[`Hollow shaft`,`J = π (D⁴ − d⁴)/32`],[`Mass moment of inertia`,`rod, middle: m L²/12<br>disc: m r²/2<br>ball: 2 m r²/5`],[`Stiffness of the material (IS 456)`,`E_c = 5000√f_ck<br>E_s = 200 kN/mm²`]],[`Rules`,0,1,2,3,`Flat shapes`,4,5,6,7,8,9,10,11,[0],`Shafts, polar values`,12,13,`Heavy bodies`,14,`By the code`,15]);
NAGAR.scene(1,8,{
talk:[
["n",`On the cinema roof, Deivyanshuu puts a bamboo slat flat across two bricks and sets a water pot on it. The slat sags almost to the floor. Then Deivyanshuu turns the slat on its edge and puts the pot back. Now it hardly bends.`],
["d",`Bhagavān, it's the same slat and the same pot. I added nothing. How can it become so much stronger just by turning it?`],
["v",`Nothing was added, but the material is in a different place now. When a beam bends, there is a line in it that doesn't change its length. Material close to that line does almost no work. Material far from it does nearly all.`],
["d",`And on its edge, most of the bamboo is far from that line. So that purlin which sags, the one lying flat, is made of the same steel as the others.`],
["v",`The same steel, bolted the wrong way. Let's put a number on the difference.`]
],
feeling:`<p>A shape resists bending with the material that is far from its middle line. The moment of inertia, I, adds up every bit of area times its distance squared. For a rectangle it's bd³/12, so depth counts far more than width. Steel beams are I-shaped because the top and bottom plates do most of the work.</p>`,
voice:{who:`The flange speaks`,text:`<p>They put me far from where you'd think,<br>out at the edge, both low and high.<br>The web between us is the link,<br>and people often wonder why.</p><p>Near to the middle I'd be weak,<br>out here I'm worth a hundredfold.<br>So if it's stiffness that you seek,<br>it's not how much, it's where you hold.</p>`},
mistakes:[`People take the third power of the width. It's the height that counts.`,`In (b) people take (8 − 6)⁴. Take the powers first, then subtract.`,`People go through three rectangles with Ah². That's right too, only longer.`,`People measure h from the bottom. It goes from the middle of the part to the centroid of the whole.`,`People take πd⁴/64 for the shaft. That's for bending, twisting has twice as much.`]
});
NAGAR.lesson(1,9,[
["h",`What sets the time of one swing?`],
["v",`Push the tank to one side and let go. The legs are bent, and they push it back, like a spring. But when it reaches the middle it's moving fast, so it goes past, and the legs slow it down on the other side. Then it all starts again.`],
["d",`So a heavy tank swings slowly, and stiff legs make it quick?`],
["v",`Yes. Push the tank once in the first part of [[sway]]. Stiffness k means how much force you need to push it 1 m to the side. With mass m, Newton's law gives:`],
["b",`ωn = √(k/m)
T = 2π √(m/k)`],
["v",`T is the natural period, the time for one full swing. The tank with its water is 20 tonnes, which is 20 000 kg, and k is 2 000 000 N/m.`],
["b",`ωn = √(k/m) = √((2 000 000 N/m)/(20 000 kg)) = 10 rad/s
T = 2π/ωn = 2π/(10 rad/s) = 0.628 s`],
["d",`How would I find k for a real tank? I can't push it 1 m to the side.`],
["v",`Turn it round. Let it swing, count how many swings it makes in a minute, and calculate k from that. This is how engineers test old bridges and towers without harming them.`],
["d",`When the tank is empty, does it swing faster?`],
["v",`Yes, because m is smaller. So a tank has more than one period, and you have to check it both full and empty.`],
["h",`What does one swing look like?`],
["v",`The pull back grows with the distance x, so:`],
["b",`d²x/dt² + ω² x = 0 → x = A sin(ω t + φ)`],
["b",`greatest speed A ω
greatest acceleration A ω²
f = 1/T = ω/2π`],
["b",`2 d²x/dt² + 50π² x = 0: divide by 2, so ω² = 25π², ω = 5π
f = ω/2π = 2.5 Hz`],
["b",`from class: greatest speed 10 cm/s, acceleration 30 cm/s²: ω = acceleration/speed = (30 cm/s²)/(10 cm/s) = 3 rad/s
A = speed/ω = (10 cm/s)/(3 rad/s) = 3.33 cm`],
["v",`Often you don't know k, but you know how far the thing sinks under its own weight, Δ. Then:`],
["b",`ωn = √(g/Δ)
pendulum of length l: ωn = √(g/l)
2.5 m long, with g = 10 m/s²: ωn = √((10 m/s²)/(2.5 m)) = 2 rad/s`],
["h",`What if there are several springs?`],
["g",FIG.springs19,`Side by side they share the load. One after the other, each carries all of it.`],
["v",`Compare the two in [[springs19]].`],
["b",`side by side: k = k₁ + k₂
one after the other: 1/k = 1/k₁ + 1/k₂`],
["d",`And a mass between two springs, one above and one below?`],
["v",`Side by side! Both move by the same distance. Ask that, and don't look at the drawing. And a beam is a spring too. Where these three come from, you'll see in [[5.10#Which formulas should I know?|chapter 5.10]]; for now, take them as given:`],
["b",`balcony, mass at the end: k = 3EI/L³
on two supports, in the middle: 48EI/L³
column fixed at both ends, pushed sideways: 12EI/L³`],
["b",`balcony, EI = 4000 N·m², L = 1.5 m: k₁ = 3EI/L³ = (3 × 4000 N·m²)/(1.5 m)³ = 3556 N/m
below it a spring k₂ = 500 N/m, one after the other: k = k₁ k₂/(k₁ + k₂) = (3556 × 500)/(3556 + 500) = 438 N/m
with 10 kg: T = 2π √(m/k) = 2π √((10 kg)/(438 N/m)) = 0.95 s`],
["g",FIG.frame19,`A roof on four columns. When it sways, all four bend by the same distance.`],
["v",`And now the roof in [[frame19]].`],
["b",`12 tonnes on four columns, 0.3 × 0.3 m, 3 m high, E = 25 000 N/mm²
I = b d³/12 = (300 mm × (300 mm)³)/12 = 6.75 × 10⁸ mm⁴
one column: 12EI/L³ = (12 × 25 000 N/mm² × 6.75 × 10⁸ mm⁴)/(3000 mm)³ = 7500 N/mm
four side by side: k = 4 × 7500 N/mm = 30 000 N/mm = 30 × 10⁶ N/m
12 tonnes = 12 000 kg: T = 2π √((12 000 kg)/(30 × 10⁶ N/m)) = 0.126 s`],
["v",`Cut a spring in two, and each piece is stiffer than the whole, because it's shorter. 900 N/m cut 3 : 2 gives 1500 N/m and 2250 N/m.`],
["v",`And a stiff arm, hinged at one end, held by a spring at b from the hinge, with the mass at its end, at a? The mass moves further than the spring and pulls with a longer arm. Both count, so it sinks by (a/b)² as much:`],
["b",`Δ = (m g/k) (a/b)² → ω = (b/a) √(k/m)`],
["v",`If the spring is heavy itself, add a third of its mass:`],
["b",`ω = √[k/(m + spring/3)]
2.7 kg on a spring of 0.9 kg, k = 300 N/m: mass that counts = 2.7 kg + (0.9 kg)/3 = 3.0 kg
ω = √((300 N/m)/(3.0 kg)) = 10 rad/s
f = ω/2π = (10 rad/s)/2π = 1.59 Hz`],
["d",`Why a third?`],
["v",`One end stands still, and the other moves with the mass. Add up ½ m v² along it, and you get a third. The energy tells you the whole law, by the way: ½ m v² + ½ k x² always stays the same.`],
["h",`Why does it stop?`],
["v",`With every swing, a little energy is used up by friction, in the joints and inside the concrete. This is called damping. We compare it with the amount that would bring the tank back to the middle without a single swing. That amount is called critical damping. For concrete structures, the usual value is about 5 % of it.`],
["g",FIG.decay,`Free vibration with damping, displacement–time curve. The tank's movement after one push, with 5 % damping. After five swings about a fifth is left.`],
["v",`[[decay]] shows a displacement–time curve. The time t runs sideways and the movement upwards. Each peak is lower than the one before by the same share. That's how you see the damping.`],
["b",`δ = 2πξ/√(1 − ξ²) = 2π × 0.05/√(1 − 0.0025) = 0.315`],
["v",`δ tells you how much smaller each swing is than the one before. After 5 swings, the size is e^(−5 × 0.315), which is 0.207, so about 21 % is left.`],
["d",`Can I find the damping of a real tower from such a graph?`],
["v",`Yes. Measure two swings, one after the other. The natural logarithm of their ratio is δ. If they're 10 mm and 8 mm, δ is ln 1.25 = 0.223, and that means 3.6 % damping.`],
["h",`What if something pushes at the same rhythm?`],
["v",`Suppose gusts of wind come every 0.63 seconds. Each one arrives just when the tank is moving away from it, and adds a little more. The swings grow. This is resonance. Try gusts of 0.3, 0.63 and 1.5 seconds in the second part of [[sway]].`],
["g",FIG.reson,`Resonance curve (magnification factor). How many times larger the movement becomes, depending on how fast the pushes come.`],
["v",`[[reson]] is called the resonance curve. Sideways is r, the pushing rhythm divided by the own rhythm. Upwards is the dynamic magnification factor, DMF. The peak lies at about r = 1.`],
["b",`at resonance: 1/(2ξ) = 1/(2 × 0.05) = 10 times`],
["d",`Ten times! Then what stops it from growing for ever?`],
["v",`Only the damping. In [[j-zczJXSxnw]] you see a bridge that had too little of it. At some point, each swing loses as much energy as each push gives. Without damping it would grow until something broke.`],
["s",`sway`,`First part: one push. Second part: gusts of wind.`],
["y",`j-zczJXSxnw`,`The Tacoma bridge in 1940, in a steady wind. This was more than simple resonance: the twisting deck itself made the wind push at the right moments, which is called flutter (6 minutes).`],
["d",`Look at the right side of the graph. If the pushes come very fast, the movement is smaller than with no rhythm at all.`],
["v",`Yes. The tank has no time to follow them. This is used for machines. They are placed on soft springs, so that they run far faster than the natural frequency of the springs, and the floor hardly feels them.`],
["h",`What would the bracing have done?`],
["d",`The bracing makes the legs stiffer. So k goes up and T gets shorter. If it became four times as stiff, T would be half.`],
["v",`Right. Then the tank's own time is far from the time of the gusts, and the swings can't build up. The bracing also shares the load between the legs.`],
["d",`Is a shorter period always better?`],
["v",`Not always. In an earthquake, the ground shakes fastest in the short periods. A stiff, low building may feel it more than a tall, flexible one. So you first find out what's going to shake the structure, and then keep its period away from that.`]
]);
NAGAR.sheet(1,9,[[`Natural frequency`,`ω_n = √(k/m) = √(g/δ_st)`,`ω_n in rad/s, k in N/m, m in kg, δ_st in m`],[`Period`,`T = 2π√(m/k)`,`T in s, k in N/m, m in kg`],[`Frequency`,`f = 1/T = ω/(2π)`,`f in Hz (swings per second), ω in rad/s, T in s`],[`Free swing`,`d²x/dt² + ω² x = 0<br>x = A sin(ω t + φ)`],[`Pendulum`,`ω_n = √(g/l)<br>T = 2π√(l/g)`,`ω_n in rad/s, T in s, l in m`],[`Springs`,`one after the other: 1/k = 1/k₁ + 1/k₂<br>side by side: k = k₁ + k₂`],[`Beam stiffness`,`cantilever: 3EI/L³<br>two supports: 48EI/L³<br>both ends fixed: 192EI/L³<br>column, both ends held: 12EI/h³`],[`Spring with its own mass`,`ω = √[k/(m + spring/3)]`,`ω in rad/s, k in N/m, masses in kg`],[`Spring on a lever`,`ω = (b/a) √(k/m)`,`ω in rad/s, k in N/m, m in kg`],[`Tank on a tower`,`T = 2π√(Δ/g)`,`T in s, Δ in m`],[`Critical damping`,`cc = 2√(km) = 2mωn`],[`Damping ratio`,`ξ = c/c_c`],[`Damped frequency`,`ωd = ωn√(1 − ξ²)`],[`Damped swing`,`x = X e^(−ξ ω_n t) sin(ω_d t + φ)`],[`Log decrement`,`δ = 2πξ/√(1−ξ²) ≈ 2πξ`],[`Damping from two peaks`,`δ = ln(x₁/x₂)`],[`Dynamic magnification factor`,`1/√[(1 − r²)² + (2ξr)²]<br>1/(2ξ) at r = 1`],[`Period of a building (IS 1893)`,`T_a = 0.075 h^0.75<br>T_a = 0.09 h/√d`,`T_a in s, h and d in m`]],[`Swing without damping`,0,1,2,3,4,`Stiffness`,5,6,7,8,9,`Damping`,10,11,12,13,14,15,`Pushed again and again`,16,`By the code`,17]);
NAGAR.scene(1,9,{
talk:[
["n",`An afternoon wind is blowing. The old water tank stands on four thin legs and rocks slowly from side to side. When the wind drops, it keeps rocking for a while, and then it stops.`],
["d",`Bhagavān, when the wind pushes hard it rocks more, but it doesn't rock faster. Why does it always keep the same time?`],
["v",`Every structure has its own time for one swing. It depends on how heavy it is and how stiff it is, not on how hard you push it. A swing in a playground does the same.`],
["d",`A child on a swing goes higher and higher if you push at the right moments. Could the wind do that to this tank?`],
["v",`Yes, and that's the danger here. The drawing has cross bracing between the legs, and it was never fitted. First find the tank's own time. Then we'll see what the bracing would have changed.`]
],
feeling:`<p>Every structure has its own time for one swing, the natural period. It depends only on its mass and its stiffness. Damping makes the swings die out. If something pushes at the same rhythm, the swings grow many times larger, which is resonance. Bracing makes a tower stiffer and so moves its rhythm away from the wind's.</p>`,
voice:{who:`The water tank speaks`,text:`<p>The wind comes by and I begin<br>to rock a little, left and right.<br>I keep the time I carry in<br>my legs, my load, my height, my might.</p><p>But if the gusts should learn my beat,<br>each one would push me farther still.<br>So brace the legs beneath my feet,<br>and I will stand upon this hill.</p>`},
mistakes:[`In (c) people put the springs one after the other. But both move by the same distance.`,`People take 11/21. That's the time of one swing.`,`People take how far the legs are pressed down by the weight. The tank sways to the side.`,`People use (a) for a house with walls.`]
});
