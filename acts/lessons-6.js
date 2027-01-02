/* Act 6: the story and the lesson of each chapter. Generated from _build/nagar/text/act6.txt by tools/build_text.py */
NAGAR.lesson(6,1,[
["h",`How do I count?`],
["v",`Compare what you don't know with what you can write down. In a truss, you don't know the force in each member and the reactions. What you can write are two equations at each joint, one sideways and one up and down.`],
["b",`Ds = m + r − 2j`],
["v",`m is the number of members, r the number of reactions, j the number of joints. This bridge had 11 members and 7 joints, with a hinge at one end and a roller at the other.`],
["b",`11 members + 3 reactions − 2 × 7 joints: Ds = 11 + 3 − 14 = 0`],
["d",`Zero. So the equations are just enough to find everything, and nothing is left over.`],
["v",`Such a structure is called statically determinate. Now take one member away.`],
["b",`m + r − 2j = 10 + 3 − 14 = −1`],
["d",`Minus one means there are more conditions than forces to satisfy them. So at some joint, the forces can't balance.`],
["v",`And what can't balance, moves. It has become a mechanism, like a pair of scissors. Watch it in the first part of [[spare]].`],
["s",`spare`,`First part: two bridges lose the same member. Second part: a beam on three rollers. Third part: the movements of a frame.`],
["h",`What if it has more than enough?`],
["d",`If the answer is plus one, I can't find all the forces by balance alone. Isn't that a disadvantage?`],
["v",`For your calculation, yes. You'll need the stiffness as well, and that's what this act is about. But for the people on the bridge it's good news. If one member fails, there may be another way for the load.`],
["d",`"May be"? Isn't it sure?`],
["v",`No. Compare the two bridges in [[redund]]. The upper one has nothing to spare, and it folds. The lower one has one member more, and there the load finds another way. But the other members must also be strong enough to take it. An extra member gives you a chance, not a guarantee. And it must be in the right place. A spare member at one end doesn't help if the middle breaks.`],
["g",FIG.redund,`The same bridge with and without one extra member, after one member is lost.`],
["h",`And for a frame?`],
["v",`In a frame, the joints are stiff and can also pass on moments. So each member has three unknown forces, and each joint gives three equations.`],
["b",`Ds = 3m + r − 3j`],
["v",`There's a quicker way. Count the closed loops, with the ground as one side. Each loop gives 3, and each hinge takes away one.`],
["b",`frame with both feet fixed: 1 loop → 3
both feet hinged: 3 − 2 = 1
two bays and two storeys: 4 loops → 12`],
["d",`So an ordinary building frame has dozens of spares. That's why a house often stays up when a lorry knocks away one column.`],
["h",`How do I count a complicated frame?`],
["d",`In class the frames had hinges inside, rollers and guided ends all mixed. I lost count every time.`],
["v",`Do it as in [[cut61]]. Cut the frame until only trees are left, standing on the ground, with no closed loop. Each cut frees three forces. Then make every foot fixed and every joint stiff, and count how many restraints you had to add for that.`],
["b",`D_s = 3 × cuts − restraints added`],
["g",FIG.cut61,`Two cuts turn this frame into two trees. The hinged foot must be made fixed, which adds one restraint.`],
["b",`this frame: 3 × 2 − 1 = 5`],
["v",`You can also split it. From outside there are 5 reactions and 3 equations, so 2. The rest, 5 − 2 = 3, comes from the closed loop inside.`],
["t",`<table><caption>Restraints to add in a flat frame</caption><thead><tr><th>Where</th><th>Add</th></tr></thead><tbody><tr><td>Foot on a hinge</td><td>1</td></tr><tr><td>Foot on a roller</td><td>2</td></tr><tr><td>Guided foot</td><td>1</td></tr><tr><td>Free end</td><td>none, a tree may have it</td></tr><tr><td>Hinge where 2 members meet</td><td>1</td></tr><tr><td>Hinge where n members meet</td><td>n − 1</td></tr><tr><td>Roller or slide inside a member</td><td>1</td></tr></tbody></table>`],
["t",`<table><caption>What a support gives and leaves</caption><thead><tr><th>Support, flat</th><th>Reactions</th><th>Can still move</th><th>In space: reactions</th></tr></thead><tbody><tr><td>Fixed</td><td>3</td><td>nothing</td><td>6</td></tr><tr><td>Hinge</td><td>2</td><td>turn</td><td>3</td></tr><tr><td>Roller</td><td>1</td><td>turn, slide</td><td>1</td></tr><tr><td>Guided roller</td><td>2</td><td>slide</td><td>5</td></tr><tr><td>Free</td><td>0</td><td>turn, 2 movements</td><td>0</td></tr></tbody></table>`],
["v",`In space each cut frees 6 forces, and a hinge where n members meet takes away 3(n − 1):`],
["b",`space frame: D_s = 6 × cuts − restraints added
space truss: D_s = m + r − 3j`],
["v",`And if a beam carries only upright loads, no force acts along it. Then a cut frees only 2. A beam fixed at both ends is 3 times indeterminate in general, but only 2 times for upright loads.`],
["h",`Is the count enough?`],
["d",`Suppose the count is zero. Is the structure safe from moving?`],
["v",`Not always. Put a beam on three rollers. There are three reactions, and the count is fine. But push it sideways.`],
["d",`It rolls away! All three reactions point upward, and nothing stops it from moving sideways.`],
["v",`Push it in the second part of [[spare]]. So count first, and then look. Ask whether it can still move in some way.`],
["v",`[[loose61]] shows three structures whose count is right and that still move.`],
["g",FIG.loose61,`Three mechanisms with enough members and reactions. Left the reactions are parallel, in the middle they meet in one point, right one panel has no diagonal.`],
["v",`For a flat structure you need at least three reactions. They mustn't all be parallel, or it slides. And they mustn't all point through one point, or it turns about that point. In space you need six, not all parallel, not all through one line or point, and not all in one plane.`],
["v",`Then look inside. A flat truss needs m ≥ 2j − 3, a space truss m ≥ 3j − 6, and the members must be spread well. Two squares side by side, one with two diagonals and the other with none, have the right number, and still the empty one folds.`],
["d",`Can a structure be loose inside and still stand, because the ground holds it?`],
["v",`Yes. A three-hinged arch is like that. Lift it off the ground and it folds. On its two hinged feet it stands.`],
["h",`What is kinematic indeterminacy?`],
["d",`My book has a second count, the kinematic one. What is that for?`],
["v",`The first counts unknown forces. The second counts unknown movements. Each free joint can move sideways, up and down, and turn. The third part of [[spare]] shows these movements one by one. A simple frame with fixed feet has two free joints, so 6. If the members don't get longer or shorter, only 3 are left: two joints turning, and the whole frame swaying.`],
["b",`D_k = 3j − r − (members that keep their length) + Σ(n − 1) for hinges + 1 for each roller inside`],
["t",`<table><caption>Movements of a joint</caption><thead><tr><th>Joint</th><th>Movements</th><th>D_k</th></tr></thead><tbody><tr><td>Stiff, flat</td><td>3</td><td>3j − r</td></tr><tr><td>Stiff, in space</td><td>6</td><td>6j − r</td></tr><tr><td>Truss, flat</td><td>2</td><td>2j − r</td></tr><tr><td>Truss, in space</td><td>3</td><td>3j − r</td></tr></tbody></table>`],
["v",`A frame with one foot fixed and one hinged: 3 × 4 − 5 = 7. If the three members keep their length: 7 − 3 = 4. These are the turning of two corners, the turning of the hinged foot, and the sway.`],
["d",`When would I use which?`],
["v",`You can start from the forces or from the movements. If there are few extra forces, take the forces. If there are few movements, take those. Computers always use the movements.`]
]);
NAGAR.sheet(6,1,[[`Truss indeterminacy`,`D_s = m + r − 2j`],[`Space truss`,`D_s = m + r − 3j`],[`Stable truss needs`,`flat: m ≥ 2j − 3<br>in space: m ≥ 3j − 6`],[`Frame indeterminacy`,`D_s = 3m + r − 3j − r_r`],[`Space frame`,`D_s = 6 × cuts − restraints added`],[`Closed loops`,`D_s = 3C − r_r`],[`Plane frame, by cutting`,`D_s = 3 × cuts − restraints added`],[`Movements, D_k`,`stiff, flat: 3j − r<br>stiff, in space: 6j − r<br>truss, flat: 2j − r<br>truss, in space: 3j − r`],[`Kinematic, plane frame`,`D_k = 3j − r − (members that keep their length) + Σ(n − 1) for hinges`]],[`Supports`,[1],`Truss`,0,1,2,`Frame`,3,4,5,6,[0],`Movements of the joints`,7,8,[2]]);
NAGAR.scene(6,1,{
talk:[
["n",`The little footbridge lies in the canal, folded in the middle. Deivyanshuu finds one pin, eaten thin by rust and sheared through.`],
["d",`Bhagavān, the bridge had eleven members and dozens of bolts. How can one small pin bring all of it down? When a brick falls out of a wall, the wall stays.`],
["v",`The wall has many ways to carry its load. If one brick is lost, the others take over. This bridge had exactly one way. When that was broken, there was nothing else.`],
["d",`Can I know this beforehand? If I look at a bridge, can I tell whether it has something to spare?`],
["v",`You can count it, in two minutes. Let's do it.`]
],
feeling:`<p>Count the unknown forces and compare them with the equations you can write. If they're equal, the structure is determinate, and the loss of one member makes it collapse. If there are more unknowns, there may be other ways for the load. The count alone isn't enough. Also look whether something can still slide or turn.</p>`,
voice:{who:`The last pin speaks`,text:`<p>Eleven bars were leaning on<br>each other, and on me, the last.<br>When rust had eaten me, and I was gone,<br>they all went down, and it was fast.</p><p>There was no friend to take my place,<br>no second way for load to go.<br>So build in something, just in case.<br>One more would not have cost you so.</p>`},
mistakes:[`People don't count the loop that's closed by the ground. In (a) the two posts, the beam and the ground form one loop, so 3.`,`People think that 1 means safe. The spare force must also be in the right place.`,`People also count the turning of the feet. A fixed foot can't turn.`]
});
NAGAR.lesson(6,2,[
["h",`How do I solve a beam with a hinge?`],
["v",`Look at [[hingebeam]]. At a hinge the moment is zero. That gives you one more equation. Then ask which part rests on the other. Here AB is fixed in the wall and holds up BC. BC rests on it at B, and on a post at C.`],
["g",FIG.hingebeam,`Take the beam apart at the hinge. The right part sits on the tip of the left part.`],
["v",`So start with the part that only rests, BC. It's 4 m long with 10 kN on every metre.`],
["b",`at B and C: w L/2 = (10 kN/m × 4 m)/2 = 20 kN
largest moment: w L²/8 = (10 kN/m × (4 m)²)/8 = 20 kN·m`],
["d",`Then AB is a cantilever of 3 m, with the 20 kN from BC hanging at its tip.`],
["b",`MA = −20 kN × 3 m = −60 kN·m`],
["d",`AB carries no load of its own, and still it has the largest moment, three times as much as the part that's loaded.`],
["v",`That's what hinges do. They let you decide where the load goes.`],
["d",`Could I have begun with AB?`],
["v",`No. You wouldn't know what hangs on its tip. Always start with the part that the other one carries.`],
["h",`How do I draw the diagrams of a frame?`],
["v",`Find the reactions. Then take each member out, with the forces at its ends, and treat it as a beam. What leaves one member enters the next.`],
["v",`Do it with a frame from class, [[corner62]]. It has a hinged foot A, a post of 4 m, a beam BC of 3 m with 4 kN/m and a roller at C. In the middle of the post, 20 kN push sideways.`],
["g",FIG.corner62,`Frame with its loads, and its bending moment diagram on the side that's pulled.`],
["b",`load on the beam = 4 kN/m × 3 m = 12 kN, its middle is 1.5 m from A`],
["b",`moments about A: 20 kN × 2 m + 12 kN × 1.5 m = V_C × 3 m
V_C = (58 kN·m)/(3 m) = 19.33 kN
V_A = 12 kN − 19.33 kN = −7.33 kN`],
["b",`H_A = 20 kN
corner, from the post: 20 kN × 4 m − 20 kN × 2 m = 40 kN·m
from the beam: 19.33 kN × 3 m − 12 kN × 1.5 m = 40 kN·m`],
["d",`The two sides of the corner agree. In [[corner62]] the curve goes around the corner without a jump. So that's my check!`],
["v",`Always do it. And A is pulled down with 7.33 kN, so the foot must be anchored.`],
["t",`<table><caption>Signs we use</caption><thead><tr><th>Force</th><th>Plus</th><th>Minus</th></tr></thead><tbody><tr><td>Along the member</td><td>pull</td><td>push</td></tr><tr><td>Shear</td><td>the left part goes up, the right part down</td><td>the other way</td></tr><tr><td>Moment</td><td>sagging, the lower side is pulled</td><td>hogging</td></tr></tbody></table>`],
["v",`Draw the moments on the side that's pulled. Then you see at once where the steel has to go.`],
["h",`Why are hinges used at all?`],
["d",`I still don't see why the builder didn't make one continuous beam.`],
["v",`Think about what happens if the post sinks by 1 cm. A continuous beam is bent by force, and that causes stress. With the hinge, the right part just tilts a little. You see both in the first part of [[hinges]]. The same is true on a hot day. In long bridges, hinges made the calculation simple as well, before there were computers.`],
["s",`hinges`,`First part: the post sinks, once with a hinge and once without. Second part: how hard the market shed further down pushes on the ground.`],
["v",`But they have to be kept clean and greased. A hinge that nobody looks after is worse than none.`],
["h",`What is a three-hinged frame?`],
["d",`The new market shed has hinges at both feet and one at the top of the roof. Why three?`],
["v",`Two hinged feet give four reactions. Three equations aren't enough. The hinge at the top gives a fourth, because the moment is zero there.`],
["v",`The shed is 6 m wide and 4 m high, with 10 kN on every metre of the roof.`],
["v",`Each foot carries half of the load. For the push H, cut the shed at the top hinge and take the left half. Its moments about the hinge must be zero: V × L/2 turns one way, the load w L/2 with its lever L/4 and H with its lever h turn the other way.`],
["b",`H h = V L/2 − (w L/2)(L/4) = w L²/4 − w L²/8 = w L²/8`],
["b",`V = w L/2 = (10 kN/m × 6 m)/2 = 30 kN
H = w L²/(8h) = (10 kN/m × (6 m)²)/(8 × 4 m) = 11.25 kN`],
["d",`There's a sideways force, though the load only presses down. Where does it come from?`],
["v",`Stand with your legs apart on a smooth floor. Your feet want to slide outward. The frame does the same. In the second part of [[hinges]] you can see its feet push, and what a tie does. The ground has to hold its feet together, or a tie between them.`],
["b",`at the corner: H h = 11.25 kN × 4 m = 45 kN·m
at the top: w L²/8 − H h = 45 kN·m − 45 kN·m = 0 kN·m`],
["g",FIG.frame3,`Bending moments in the market shed, drawn on the side that is pulled.`],
["d",`A plain beam of 6 m would have 45 kN·m in the middle. Here it's zero in the middle and 45 kN·m at the corners. So the bending has only moved.`],
["v",`Right, as [[frame3]] shows. It moved to where the columns can help. That's why the corners of such sheds are so thick.`],
["d",`If the shed is made higher, H gets smaller. So tall frames push outward less.`],
["v",`Yes, because H has h below the line. A low, wide frame pushes hard, and its foundations must be made for it.`],
["v",`One from class, where the legs aren't equal: the left one 8 m with 40 kN from the side in its middle, the right one 5 m, a beam of 8 m with 10 kN/m. The feet are hinged, and the third hinge is at the left corner B. You see it in [[frame62]].`],
["g",FIG.frame62,`Bending moment diagram of the frame. Moments in this frame, on the side that's pulled.`],
["b",`about B, left leg: H_A × 8 m = 40 kN × 4 m, so H_A = 20 kN
H_D = 40 kN − 20 kN = 20 kN`],
["b",`right corner: H_D × 5 m = 20 kN × 5 m = 100 kN·m, top pulled`],
["b",`load on the beam = 10 kN/m × 8 m = 80 kN
moments about the right corner: V_B = (80 kN × 4 m − 100 kN·m)/(8 m) = 27.5 kN
V_D = 80 kN − 27.5 kN = 52.5 kN`],
["b",`the shear is zero at V_B/w = (27.5 kN)/(10 kN/m) = 2.75 m from B, and there the moment in the beam is largest
M = V_B²/(2 w) = (27.5 kN)²/(2 × 10 kN/m) = 37.8 kN·m`]
]);
NAGAR.sheet(6,2,[[`Three hinges, upright reactions`,`V = w L/2`],[`Three-hinged thrust (UDL)`,`H = wL²/8h`],[`Moment with thrust`,`M = M₀ − Hy`]],[`Three-hinged arch`,0,1,2]);
NAGAR.scene(6,2,{
talk:[
["n",`The long canopy over the bazaar has a joint in the middle. Its pin has rusted solid. Right beside it, the beam has cracked.`],
["d",`Bhagavān, two things puzzle me here. Why would anyone put a hinge into the middle of a beam? It seems to make it weaker. And why did it crack when the hinge got stuck? A stuck hinge should be stronger than a loose one.`],
["v",`The hinge was there on purpose. It lets the two halves turn freely, so there's no bending at that point. The beam beside it was made thin, because it was never meant to bend there.`],
["d",`And when the rust locked it, the bending came to a place that wasn't prepared for it.`],
["v",`Yes. A hinge is a decision about where the bending goes. Let's follow it.`]
],
feeling:`<p>At a hinge there's no bending moment, and that gives one more equation. Solve the part that rests on the other first, and then put its reaction on the part that carries it. A three-hinged frame pushes outward at its feet, and its corners take the largest moment. A hinge that has rusted solid sends bending where nobody planned for it.</p>`,
voice:{who:`The hinge speaks`,text:`<p>I had one duty: let them turn,<br>the left side and the right side, free.<br>But no one greased me. Now I learn<br>what stiffness does to them through me.</p><p>The beam beside me split its skin,<br>it never was prepared to bend.<br>A drop of oil, once, rubbed in,<br>was all I needed from a friend.</p>`},
mistakes:[`People begin with AB. But they don't know yet what hangs on its tip.`,`People take the lever of H only up to half the height. H acts at the foot, so at the corner its lever is the full 4 m.`]
});
NAGAR.lesson(6,3,[
["h",`Where does the energy go?`],
["v",`When a load sinks, it does work. The work can't be lost, so it's stored in the members, as in a stretched rubber band. This is called strain energy.`],
["b",`in a bar: U = N² L/(2 A E)
in a beam: U = ∫ M² dx/(2 E I)`],
["h",`What is the trick?`],
["v",`You want to know how far one joint moves. Before the real load comes, put a tiny imaginary load of 1 N on that joint, in the direction that interests you. Now let the real load come. The joint moves by δ, and the 1 N rides along.`],
["d",`So it does work of 1 × δ. The work is the same number as the distance!`],
["v",`Yes. And inside, the small forces n that belong to the 1 N also ride along, while each member gets longer or shorter. Both must be equal.`],
["b",`δ = Σ N n L/(A E)`],
["v",`N is the force in a member from the real load, and n is the force from the 1 N. The fraction NL/AE is how much the member changes its length.`],
["d",`So n tells me how much the change of that member matters for my joint. If n is zero, that member can stretch as it likes, and my joint won't move.`],
["v",`You've understood it better than many who have used it for years.`],
["h",`How does it look in numbers?`],
["g",FIG.kingpost,`Deflected shape. Two bars with 100 kN at the top. Each bar gets shorter by 1.5 mm.`],
["v",`Two bars of 3 m rise at 30° and meet at the top. There are 100 kN on it. A is 1000 mm² and E is 200 000 N/mm².`],
["v",`[[kingpost]] shows them, with the sinking drawn much too large. Because both bars lean the same way, each carries half. The upright parts of both pushes hold the 100 kN, so 2 N sin 30° = 100 kN:`],
["b",`N = (100 kN)/(2 sin 30°) = 100 kN
from the load of 1: n = 1/(2 sin 30°) = 1`],
["b",`two bars: δ = 2 N n L/(A E) = (2 × 100 000 N × 1 × 3000 mm)/(1000 mm² × 200 000 N/mm²) = 3.0 mm`],
["d",`Each bar is only 1.5 mm shorter, but the top goes down by 3 mm.`],
["v",`Because the bars are so flat. Change their slope in the first part of [[rides]] and watch the top. The flatter they are, the more the top sinks. For a footbridge, you do this for each member and add everything up. A table with five columns is enough.`],
["s",`rides`,`First part: the two bars at any slope. Second part: a load and the place where you measure change their places.`],
["v",`Here's such a table, from class. It belongs to the triangle in [[tri63]].`],
["g",FIG.tri63,`Truss with the forces from the real load in each member. Pull is plus, push is minus.`],
["v",`A triangle: the tie AB is 6 m long, and AC and BC are 5 m, with the top C 4 m up. 80 kN push C sideways. AE = 60 000 kN. How far does C move sideways and down?`],
["t",`<table><caption>The table</caption><thead><tr><th>Member</th><th>L</th><th>N</th><th>n for 1 sideways</th><th>N n L</th><th>n for 1 down</th><th>N n L</th></tr></thead><tbody><tr><td>AB</td><td>6</td><td>40</td><td>0.5</td><td>120</td><td>0.375</td><td>90</td></tr><tr><td>AC</td><td>5</td><td>66.7</td><td>0.833</td><td>278</td><td>−0.625</td><td>−208</td></tr><tr><td>BC</td><td>5</td><td>−66.7</td><td>−0.833</td><td>278</td><td>−0.625</td><td>208</td></tr><tr><td>Sum</td><td>–</td><td>–</td><td>–</td><td>676</td><td>–</td><td>90</td></tr></tbody></table>`],
["b",`δ = Σ(N n L)/(A E), with the sums from the table
sideways: (676 kN·m)/(60 000 kN) = 0.0113 m = 11.3 mm
down: (90 kN·m)/(60 000 kN) = 0.0015 m = 1.5 mm`],
["d",`And what if a member is hot, or was cut too short?`],
["v",`Then you don't need N at all. The member changes its length by itself, and n tells you how much of that arrives:`],
["b",`δ = Σ n × (change of length); from heat the change is α L ΔT`],
["b",`AB 6 mm too short: n of AB = 0.375, so δ = 0.375 × (−6 mm) = −2.25 mm, and C is 2.25 mm higher`],
["v",`If you want to know how much a member turns, put a pair of forces 1/L on its two ends, one each way. The same sum then gives the angle.`],
["h",`Does it work for beams and frames?`],
["v",`Yes. There you use the moments, and you integrate where you added before.`],
["b",`δ = ∫ M m dx/(E I)`],
["v",`The sign board in [[bracket]] hangs on an arm of 2 m, at the top of a post of 3 m. The load is 10 kN at the tip.`],
["g",FIG.bracket,`The post bends, so the tip moves down and to the side.`],
["b",`a = 2 m, h = 3 m, E I = 20 000 kN·m²
down: (P a³/3 + P a² h)/(E I), first the arm bends, then the post
P a³/3 = (10 kN × (2 m)³)/3 = 26.7 kN·m³
P a² h = 10 kN × (2 m)² × 3 m = 120 kN·m³
δ = (26.7 + 120) kN·m³/(20 000 kN·m²) = 0.00733 m = 7.33 mm`],
["b",`sideways: P a h²/(2 E I) = (10 kN × 2 m × (3 m)²)/(2 × 20 000 kN·m²) = 0.0045 m = 4.5 mm`],
["d",`Most of it comes from the post, 120 out of 147! If I only looked at the arm, I'd think that it's very stiff.`],
["v",`And it moves sideways though nobody pushed it sideways. In frames, always ask for both directions.`],
["h",`What is Castigliano's theorem?`],
["d",`In class we differentiated the energy instead of using a small load. Is it the same thing?`],
["v",`The same. Carlo Alberto Castigliano said: differentiate the energy with respect to a force, and you get the movement at that force, in its direction. With respect to a moment, you get the angle.`],
["b",`δ = ∂U/∂P = ∫ M (∂M/∂P) dx/(E I)
θ = ∂U/∂M₀ = ∫ M (∂M/∂M₀) dx/(E I)`],
["v",`Where there's no load, put one there, call it P′, differentiate, and then set it to zero. ∂M/∂P is exactly the small m from before.`],
["t",`<table><caption>Energy in a bar</caption><thead><tr><th>From</th><th>Energy</th></tr></thead><tbody><tr><td>Pull or push N</td><td>∫ N² dx/(2 A E)</td></tr><tr><td>Bending M</td><td>∫ M² dx/(2 E I)</td></tr><tr><td>Shear V</td><td>∫ k V² dx/(2 A G)</td></tr><tr><td>Twist T</td><td>∫ T² dx/(2 G J)</td></tr></tbody></table>`],
["v",`It works for curved pieces too. A quarter circle of radius R stands on the ground, and P presses down on its free top end, as in [[curve63]]. At the angle θ from the top, the load is R sin θ away, so M = P R sin θ.`],
["g",FIG.curve63,`A quarter circle under a load at its free end. The lever arm at the angle θ is R sin θ.`],
["b",`down: ∫ P R² sin²θ R dθ/(E I) = π P R³/(4 E I)`],
["b",`sideways: P R³/(2 E I)`],
["h",`Is there a way to check?`],
["d",`With so many terms, it's easy to make a mistake.`],
["v",`There is a law you can use. Put 10 kN on a beam at point 1 and measure at point 2. Then put it at 2 and measure at 1. You see both in the second part of [[rides]].`],
["b",`beam of L = 6 m on two supports, E I = 20 000 kN·m²: δ at x = P b x (L² − b² − x²)/(6 L E I), b is the distance of the load from the far end
10 kN at 4 m, measured at 2 m, so b = 2 m and x = 2 m: δ = (10 kN × 2 m × 2 m × (36 − 4 − 4) m²)/(6 × 6 m × 20 000 kN·m²) = 0.001556 m = 1.556 mm
10 kN at 2 m, measured at 4 m, counted from the other end: the same numbers, 1.556 mm`],
["d",`The same! Even though the two situations look completely different.`],
["v",`James Clerk Maxwell found this. It's true for every structure that behaves elastically. And it's useful. If you can't get under the middle of a bridge, put the load there and measure at a place you can reach. Or the other way round.`],
["v",`Enrico Betti made it wider. Take two different loadings, P and Q. The work of P along the movements that Q causes is equal to the work of Q along the movements that P causes.`],
["b",`P δ_PQ = Q δ_QP`],
["v",`From class: 80 kN at the tip of a cantilever move a point D by 5 mm. Now take it away and put 100 kN on D. How far does the tip move?`],
["b",`80 kN × δ = 100 kN × 5 mm, so δ = (500 kN·mm)/(80 kN) = 6.25 mm`],
["d",`And one of them can be a moment?`],
["v",`Yes, then you multiply it by an angle. 60 kN at C turn D by 0.0025. And 40 kN·m act at D. How far does C move?`],
["b",`60 kN × δ = 40 kN·m × 0.0025, so δ = (0.1 kN·m)/(60 kN) = 0.00167 m = 1.67 mm`],
["d",`How far should a footbridge be allowed to move?`],
["v",`For people, about the span divided by 300 to 500. But people also feel how it swings. So for a light bridge, check its natural frequency too. We'll come to that.`]
]);
NAGAR.sheet(6,3,[[`Energy in bars and beams`,`U = N² L/(2 A E)<br>U = ∫ M² dx/(2 E I)`],[`Energy in shear and torsion`,`U = ∫ k V² dx/(2 A G)<br>U = ∫ T² dx/(2 G J)`],[`Castigliano`,`δ = ∂U/∂P`],[`Castigliano for a turn`,`θ = ∂U/∂M₀`],[`Truss deflection`,`δ = ΣNnL/AE`],[`Truss, heat or wrong length`,`δ = Σ n × (change of length)`],[`Beam/frame deflection`,`δ = ∫Mm dx/EI`],[`Quarter ring`,`δ = π P R³/(4 E I)`],[`Maxwell`,`δ_ij = δ_ji`],[`Betti`,`P δ_PQ = Q δ_QP`],[`Castigliano, the other way`,`P = ∂U/∂δ`]],[`Energy`,0,1,[1],`How far it moves`,2,3,4,5,6,7,`Turned round`,8,9,10]);
NAGAR.scene(6,3,{
talk:[
["n",`On the bank of the canal, Deivyanshuu draws the new footbridge in a notebook. On the other side the children of the school are waiting to see it.`],
["d",`Bhagavān, the whole school will walk across this at once. I know how to find the forces in the members. But people are frightened when a bridge moves under them. How far will the middle go down?`],
["v",`You can't use the curve of a beam here, because a truss isn't one piece. But there's something that works for every structure, and that's energy.`],
["d",`How can energy tell me a distance?`],
["v",`I'll show you with one small trick. It's one of the most beautiful in engineering.`]
],
feeling:`<p>Put an imaginary load of 1 N where you want to know the movement. Its work is equal to the distance moved. For a truss, add up NnL/AE for all members. For beams and frames, integrate Mm/EI. A load at one point moves a second point exactly as much as the same load at the second point moves the first.</p>`,
voice:{who:`The diagonal speaks`,text:`<p>I shorten by a hair, no more,<br>my neighbour stretches by the same.<br>But add us up from shore to shore<br>and that's how far the middle came.</p><p>Send one small newton on ahead<br>and ask it how far it was borne.<br>It knows, by every bar it tread,<br>how deep you'll sink tomorrow morn.</p>`},
mistakes:[`People give the 1.5 mm of the bar as the answer. The top sinks by the shortening divided by sin 30°.`,`People calculate only the arm, 1.3 mm, and forget the post.`,`People expect the same movement under the load as at the gauge. That's not what the law says. It compares the two gauges.`]
});
NAGAR.lesson(6,4,[
["h",`Where does the missing equation come from?`],
["v",`Follow [[compat]] from top to bottom. Take away the middle column in your mind. The beam is now 8 m long and sags. By how much? You know the formula. Now push it up from below until it touches the column again. The force you need for that is the reaction.`],
["d",`So the sag from the load and the push from the column must be exactly equal. The beam has to stay on its support!`],
["g",FIG.compat,`Take away the middle support, and then push the beam back up.`],
["v",`In the first part of [[pushup]] you do the pushing. Raise the force until the beam touches the column again, and read it.`],
["s",`pushup`,`First part: our beam loses its middle column and gets it back. Second part: the end column sinks.`],
["v",`This is called compatibility. It means that the pieces must fit together. For every extra support you get one such condition, so there are always enough.`],
["t",`<table><caption>Two families of methods</caption><thead><tr><th>Question</th><th>Force methods</th><th>Displacement methods</th></tr></thead><tbody><tr><td>Unknown</td><td>the extra forces, D_s of them</td><td>the movements of the joints, D_k of them</td></tr><tr><td>You write</td><td>the pieces must fit</td><td>the joints must balance</td></tr><tr><td>Good when</td><td>D_s is smaller</td><td>D_k is smaller</td></tr><tr><td>Members of the family</td><td>consistent deformation, least work, three moments, flexibility matrix</td><td>slope–deflection, moment distribution, stiffness matrix</td></tr></tbody></table>`],
["v",`The simplest case is a beam that's fixed at one end and propped at the other, with w on every metre. You know it from [[5.10#What if there's a prop, or a spring?|chapter 5.10]]. Take the prop away: the end sags wL⁴/8EI. Push it back:`],
["b",`R L³/(3 E I) = w L⁴/(8 E I), so R = 3 w L/8`],
["b",`at the wall: M = 3wL²/8 − wL²/2 = −w L²/8
largest sagging moment 9 w L²/128, at 3L/8 from the prop`],
["v",`You could also have taken away the fixing at the wall. Then the condition is that the end doesn't turn: wL³/24EI = ML/3EI, and again M = wL²/8. You may take away anything, as long as what's left can still stand.`],
["d",`What if the prop itself gives way, like a spring?`],
["v",`Then the gap isn't closed completely. Add the spring's own movement:`],
["b",`R = δ₀/[L³/(3 E I) + 1/k]`],
["b",`W at the tip, k = 6EI/L³: R = (W L³/3 E I)/(L³/3 E I + L³/6 E I) = 2W/3`],
["v",`Or if the prop sinks by a known amount. From class: a prop at 4 m, 8 kN at the tip 3 m further, EI = 1000 kN·m², and the prop sinks by 80 mm.`],
["b",`without the prop, W = 8 kN at the tip, L = 7 m, sag at a = 4 m: W a² (3L − a)/(6 E I) = (8 kN × (4 m)² × (21 m − 4 m))/(6 × 1000 kN·m²) = 0.363 m
each kN of the prop pushes back a³/(3 E I) = (4 m)³/(3 × 1000 kN·m²) = 0.0213 m
0.363 m − 0.0213 m × R = 0.080 m, so R = 13.25 kN`],
["v",`When two beams cross or are joined by a hinge, the same idea holds: both move by the same amount at that point. Two beams with the spans L and 2L that cross in the middle share a load as 8 to 1, because stiffness goes with 1/L³.`],
["h",`Is there another way to say the same?`],
["v",`Yes, with energy. The right value of the extra force is the one for which the energy is the smallest. This is called least work.`],
["b",`∂U/∂R = 0`],
["v",`For a truss with one member too many, take that member out, find the forces N. Then put 1 along its line and find the forces k. The force in the extra member is:`],
["b",`X = −Σ(N k L/AE)/Σ(k² L/AE), and every other member has N + k X`],
["v",`Here's the truss from class, [[truss64]].`],
["g",FIG.truss64,`Truss with one diagonal too many. One of the two crossing diagonals is cut, and the force 1 is put in its place.`],
["v",`It's a truss of three panels, each a wide and a high, with 70 and 25 kN on the two top joints and two crossing diagonals in the middle. All members alike:`],
["v",`The reactions are 55 and 40 kN. Without the extra diagonal, the middle panel has a shear of 70 − 55 = 15 kN, and the remaining diagonal, at 45°, must carry 15 kN × √2 = 21.2 kN.`],
["b",`added over all members: Σ N k L = 51.2 kN × a and Σ k² L = 4.83 a, A E cancels
X = −(51.2 kN × a)/(4.83 a) = −10.6 kN
the other diagonal: 21.2 kN − 10.6 kN = +10.6 kN`],
["d",`So they share the shear equally, one pushed and one pulled.`],
["v",`And even without any load there can be force inside. If the diagonal of a square was cut 0.1 % too short and is forced in, with A = 10 cm² for all members:`],
["b",`missing length = X Σ(k² L)/(A E), and the diagonal is 1.414 a long
A E = 1000 mm² × 200 000 N/mm² = 200 000 kN
X = 0.001 × 1.414 a × A E/(4.83 a) = (0.001 × 1.414 × 200 000 kN)/4.83 = 58.6 kN, a pull in both diagonals
the sides are pressed with 58.6 kN/√2 = 41.4 kN`],
["h",`Is there a formula for such beams?`],
["v",`B. P. É. Clapeyron wrote one for any two neighbouring spans. For two equal spans with the same load w on every metre, it gives M_B = −w L²/8. Our beam carries 15 kN on every metre, and each span is 4 m long:`],
["b",`MB = −w L²/8 = −(15 kN/m × (4 m)²)/8 = −30 kN·m`],
["d",`It's negative, so the top is pulled above the column. And that's exactly where the crack is!`],
["v",`The builder put in steel only at the bottom, as if there were two separate beams. Now the reactions.`],
["b",`w L = 15 kN/m × 4 m = 60 kN
RA = RC = 3 w L/8 = (3 × 60 kN)/8 = 22.5 kN
RB = 10 w L/8 = (10 × 60 kN)/8 = 75 kN`],
["d",`With two separate beams, I'd have said 30 kN, 60 kN and 30 kN. The middle column really carries 75 kN, a quarter more.`],
["v",`And many middle columns have been made too thin because of that. Keep it in mind when you estimate loads.`],
["v",`The full equation of three moments, for any two spans and any loads:`],
["b",`M_A L₁ + 2 M_B (L₁ + L₂) + M_C L₂ = −6 A₁ x̄₁/L₁ − 6 A₂ x̄₂/L₂`],
["b",`for w on both: the right side is −w₁ L₁³/4 − w₂ L₂³/4`],
["b",`our beam, both ends free to turn, so M_A = M_C = 0
left side: 2 M_B × (4 m + 4 m) = 16 m × M_B
right side: −2 × (15 kN/m × (4 m)³)/4 = −480 kN·m²
M_B = −(480 kN·m²)/(16 m) = −30 kN·m`],
["v",`If the outer end is fixed, imagine another span beyond it with no length.`],
["h",`What happens when a support sinks?`],
["d",`The end column here has sunk. If the beam were two separate ones, they would just tilt.`],
["v",`Yes. But a continuous beam has to bend to follow it, as in the second part of [[pushup]]. And bending means stress. For a beam held at both ends, when one end sinks by Δ:`],
["b",`M = 6 E I Δ/L²`],
["b",`steel, I = 300 × 10⁶ mm⁴, L = 6 m, one end sinks by 5 mm
M = (6 × 200 000 N/mm² × 300 × 10⁶ mm⁴ × 5 mm)/(6000 mm)² = 50 × 10⁶ N·mm = 50 kN·m`],
["d",`Only 5 mm, and that's as much as from a real load! So a stiff beam is punished more than a soft one.`],
["v",`You've noticed something important. The stiffer the beam, the more it suffers when the ground moves. So on soft clay, either make sure that all columns sink equally, or use simple beams that don't mind.`],
["h",`What are fixed-end moments?`],
["d",`In my book there's a whole table of them. What are they for?`],
["v",`They're the moments at the ends of a beam that is held so firmly that its ends can't turn, as in [[fem64]].`],
["g",FIG.fem64,`Beam with both ends held firmly. The ends can't turn, so the walls pull the top.`],
["v",`They're the starting point for the next chapter. Learn these three.`],
["b",`load on every metre: w L²/12
load in the middle: W L/8`],
["b",`load at a from the left and b from the right: at the left W a b²/L², at the right W a² b/L²`],
["v",`For 60 kN on a 6 m beam, 2 m from the left:`],
["b",`a = 2 m, b = 4 m
left: W a b²/L² = (60 kN × 2 m × (4 m)²)/(6 m)² = 53.3 kN·m
right: W a² b/L² = (60 kN × (2 m)² × 4 m)/(6 m)² = 26.7 kN·m`],
["d",`The end that's nearer to the load gets more. That's a good way to check that I haven't mixed up a and b.`],
["v",`And if one end can turn, that end has zero, and the fixed end gets half of it on top. The same beam with a hinge at the right:`],
["b",`at the wall = left moment + half of the right one = 53.3 kN·m + 13.3 kN·m = 66.7 kN·m`],
["t",`<table><caption>Fixed-end moments</caption><thead><tr><th>Load on a span L</th><th>Both ends fixed: left</th><th>right</th><th>Right end hinged: left</th></tr></thead><tbody><tr><td>w all along</td><td>w L²/12</td><td>w L²/12</td><td>w L²/8</td></tr><tr><td>W in the middle</td><td>W L/8</td><td>W L/8</td><td>3 W L/16</td></tr><tr><td>W at a from the left</td><td>W a b²/L²</td><td>W a² b/L²</td><td>W a b (L + b)/(2 L²)</td></tr><tr><td>W at each third</td><td>2 W L/9</td><td>2 W L/9</td><td>W L/3</td></tr><tr><td>w on the left half</td><td>11 w L²/192</td><td>5 w L²/192</td><td>9 w L²/128</td></tr><tr><td>Triangle, w at the left, 0 at the right</td><td>w L²/20</td><td>w L²/30</td><td>w L²/15</td></tr><tr><td>Triangle with its peak w in the middle</td><td>5 w L²/96</td><td>5 w L²/96</td><td>5 w L²/64</td></tr><tr><td>Moment M₀ in the middle</td><td>M₀/4</td><td>M₀/4, same direction</td><td>M₀/8</td></tr><tr><td>Right end sinks by Δ</td><td>6 E I Δ/L²</td><td>6 E I Δ/L²</td><td>3 E I Δ/L²</td></tr></tbody></table>`],
["d",`Do I have to learn all of these?`],
["v",`Learn the one for a load W at a. The others come from it. For a spread load, take a small piece w dx as W and add up along the beam.`],
["d",`And for a load on every metre, the middle has only wL²/24. A simple beam has wL²/8, three times as much!`],
["v",`That's why continuous beams are used. They share the bending between the middle and the supports, and so they can be thinner. The price is that they feel it when the ground moves.`]
]);
NAGAR.sheet(6,4,[[`Fixed ends, W in the middle`,`W L/8<br>one end hinged: 3 W L/16`],[`Fixed ends, w all along`,`w L²/12 at both ends<br>one end hinged: w L²/8`],[`Fixed ends, W at a and b`,`W a b²/L² and W a² b/L²<br>right end hinged: W a b (L + b)/(2L²)`],[`Fixed ends, W at each third`,`2 W L/9<br>one end hinged: W L/3`],[`Fixed ends, w on the left half`,`11 w L²/192 and 5 w L²/192<br>right end hinged: 9 w L²/128`],[`Fixed ends, triangle from w to 0`,`w L²/20 at the high end, w L²/30 at the low end<br>low end hinged: w L²/15`],[`Fixed ends, triangle with w in the middle`,`5 w L²/96<br>one end hinged: 5 w L²/64`],[`Fixed ends, moment M₀ in the middle`,`M₀/4, in the same direction<br>one end hinged: M₀/8`],[`One end sinks by Δ`,`M = 6EIΔ/L²<br>with a prop: M = 3EIΔ/L², R = 3EIΔ/L³`],[`Three-moment equation`,`M_A L_1 + 2 M_B(L_1 + L_2) + M_C L_2 = −6 A_1 x̄_1/L_1 − 6 A_2 x̄_2/L_2`],[`Three moments, w on both spans`,`2 M_B (L_1 + L_2) = −w_1 L_1³/4 − w_2 L_2³/4`],[`Least work`,`∂U/∂R = 0`],[`Truss with one bar too many`,`X = −Σ(N k L/AE)/Σ(k² L/AE)<br>other bars: N + k X`],[`Prop under the tip, w all along`,`R = 3 w L/8<br>wall moment = −w L²/8`],[`Prop on a spring`,`R = δ₀/[L³/(3 E I) + 1/k]`]],[`Fixed-end moments`,0,1,2,3,4,5,6,7,8,[1],`Three moments`,9,10,`One force too many`,11,12,13,14,`Two families of methods`,[0]]);
NAGAR.scene(6,4,{
talk:[
["n",`On the verandah of the school, a long beam lies on three columns. On top, above the middle one, there's a fine crack. The end column has sunk by a few millimetres.`],
["d",`Bhagavān, I tried to calculate this beam and I got stuck. There are three reactions, but for vertical loads I have only two equations. However I turn it, one is missing.`],
["v",`Nothing is wrong with your calculation. Balance alone can't solve this beam. It has one support more than it needs.`],
["d",`Then where do I find the third equation?`],
["v",`From something that you know about the beam and haven't used yet. It's still lying on all three columns.`]
],
feeling:`<p>If a beam has more supports than it needs, balance alone isn't enough. The missing equation is that the beam must still touch all its supports. Over a middle support the top is pulled, and that support carries more than you'd expect. If a support sinks, a continuous beam is bent and stressed. Simple beams just tilt.</p>`,
voice:{who:`The beam over three columns speaks`,text:`<p>On three good feet I used to lie,<br>and shared my burden, part to part.<br>Then one sank down. I could not fly,<br>I had to follow it, and smart.</p><p>I opened up above the one<br>that stayed and took more than its due.<br>Put steel on top, where pull is done,<br>for I'm one beam, and not just two.</p>`},
mistakes:[`People take two separate beams and get 30, 60 and 30 kN. The middle column would then be designed for 15 kN too little.`,`People change a and b. If the end far from the load gets more, that's what happened.`,`People mix the units. With Δ in mm, all other lengths must be in mm too.`]
});
NAGAR.lesson(6,5,[
["h",`What happens at the joint?`],
["v",`The first span, AB, is 6 m long and carries 20 kN on every metre. The second, BC, is 4 m long, and the water tank presses with 40 kN on its middle. Imagine that you hold the joint at B with a giant clamp, so that it can't turn. Now each span is held at both ends, and you know the moments from the table. [[mdist]] shows the joint, first held and then let go.`],
["b",`AB, load on every metre: w L²/12 = (20 kN/m × (6 m)²)/12 = 60 kN·m
BC, load in the middle, with C free to turn: 3 W L/16 = (3 × 40 kN × 4 m)/16 = 30 kN·m`],
["g",FIG.mdist,`The joint over the column, first held, then let go.`],
["d",`From one side 60 kN·m come to the joint and from the other side 30 kN·m. So the clamp has to hold the difference, 30 kN·m.`],
["v",`Now open the clamp. What does the joint do?`],
["d",`It turns, until both sides are equal. So the 30 kN·m are shared between the two spans. But how? Half each?`],
["v",`No. The stiffer one takes more. How stiff a beam is at its end depends on its length and on how the far end is held.`],
["b",`far end fixed: 4 E I/L
far end hinged: 3 E I/L`],
["b",`E I is the same in both, so leave it out, with L in metres
AB, far end fixed: 4/6 = 0.667
BC, far end hinged: 3/4 = 0.750
sum: 0.667 + 0.750 = 1.417`],
["b",`share = own stiffness/sum of all at the joint
share of AB: 0.667/1.417 = 0.47
share of BC: 0.750/1.417 = 0.53`],
["d",`BC is shorter, so it takes more, even though its far end can turn.`],
["v",`[[clamp]] shows the whole calculation as a movement. Watch the bars beside the joint. When the clamp opens, they become equal.`],
["s",`clamp`,`The whole calculation as a movement. The bars show the moments.`],
["b",`AB takes 0.47 × 30 kN·m = 14.1 kN·m
BC takes 0.53 × 30 kN·m = 15.9 kN·m`],
["v",`And one last thing. If you turn one end of a beam and the other end is fixed, the fixed end feels half of it. This is called the carry-over.`],
["b",`half goes on to A: (14.1 kN·m)/2 = 7.1 kN·m`],
["b",`MB = 60 kN·m − 14.1 kN·m = 45.9 kN·m
MA = 60 kN·m + 7.1 kN·m = 67.1 kN·m`],
["d",`So over the column there are 45.9 kN·m with the top pulled, and the builder put no steel there. Now I understand the crack.`],
["h",`What if there are many joints?`],
["d",`Here it was finished after one round. But if a joint passes something on, the next one is out of balance again.`],
["v",`Then you go round again. Each round leaves less, because only half is passed on. After three or four rounds the rest is so small that you can forget it. This is called moment distribution.`],
["d",`It's like calming a room full of people. You settle one, and that disturbs the neighbour a little. You go round a few times and then it's quiet.`],
["v",`Here's how you write it down. From class: A fixed, 8 m with 12 kN/m to B, then 8 m with 40 kN in the middle, and C hinged.`],
["t",`<table><caption>Moment distribution (+ is clockwise on the end of the member)</caption><thead><tr><th>Line</th><th>AB</th><th>BA</th><th>BC</th><th>CB</th></tr></thead><tbody><tr><td>Stiffness at B</td><td>–</td><td>4EI/8</td><td>3EI/8</td><td>–</td></tr><tr><td>Share</td><td>–</td><td>0.571</td><td>0.429</td><td>–</td></tr><tr><td>Fixed-end moment</td><td>−64</td><td>+64</td><td>−60</td><td>0</td></tr><tr><td>Let B go: −4 is shared</td><td>–</td><td>−2.29</td><td>−1.71</td><td>–</td></tr><tr><td>Carry over half</td><td>−1.14</td><td>–</td><td>–</td><td>–</td></tr><tr><td>Sum</td><td>−65.1</td><td>+61.7</td><td>−61.7</td><td>0</td></tr></tbody></table>`],
["v",`The last line must balance at every joint. If it doesn't, look for your mistake.`],
["v",`A cantilever beyond the last support has stiffness zero, because it's free to turn along. Its moment simply stands at the joint. If a moment from outside acts on a joint, share that as well. And if a support sinks, add its 6EIΔ/L² to the fixed-end moments at the start.`],
["h",`Are there shortcuts?`],
["v",`If the structure and the load are the same on both sides, the joint in the middle doesn't turn at all. For two equal spans of 5 m with 12 kN on every metre, both outer ends fixed:`],
["b",`w L²/12 = (12 kN/m × (5 m)²)/12 = 25 kN·m at all three supports`],
["d",`From the left and the right comes the same, so there's nothing to share. I'd be finished in one line.`],
["v",`And when the middle of the structure cuts through a span, calculate only half, with a new stiffness for the span that you've cut:`],
["t",`<table><caption>Stiffness of a span L at the joint</caption><thead><tr><th>The far end</th><th>Stiffness</th><th>Carry over</th></tr></thead><tbody><tr><td>is fixed</td><td>4 E I/L</td><td>half</td></tr><tr><td>is hinged</td><td>3 E I/L</td><td>nothing</td></tr><tr><td>turns the same amount the other way (symmetric)</td><td>2 E I/L</td><td>nothing</td></tr><tr><td>turns the same amount the same way (antisymmetric)</td><td>6 E I/L</td><td>nothing</td></tr></tbody></table>`],
["v",`From class: three spans of 8, 4 and 8 m, the outer ends fixed, 12 kN/m on the two outer spans. At B, 4/8 meets 2/4. The shares are equal.`],
["b",`fixed-end moment = w L²/12 = (12 kN/m × (8 m)²)/12 = 64 kN·m
half of it goes to the other span: 32 kN·m
M_B = 64 − 32 = 32 kN·m
half of the 32 kN·m goes on to A: M_A = 64 + 16 = 80 kN·m`],
["d",`Three spans, and only one line of work!`],
["v",`A box, like a culvert, can be cut the same way. A square box of 4 m, pressed by 10 kN from above and below in the middle:`],
["b",`fixed-end moment = W L/8 = (10 kN × 4 m)/8 = 5 kN·m
half stays in each corner: 2.5 kN·m
under the load: W L/4 − 2.5 kN·m = 10 − 2.5 = 7.5 kN·m`],
["h",`What if the frame leans?`],
["d",`A frame with a load on one side moves sideways too. The joints don't only turn, they also shift.`],
["v",`Then you have one more unknown, the sway. You do it in two steps. First hold the frame so that it can't shift. Then let it shift and find how much force that needs. Put both together so that nothing is left to hold it.`],
["d",`How do I know to which side it leans?`],
["v",`With a push from the side, it's clear. Under upright loads, a frame that's the same on both sides doesn't lean. If the load stands nearer to the left leg, it leans to the right. If the left leg is the stiffer one, it leans to the right as well.`],
["g",FIG.lean65,`The leaning frame. Left with its loads, in the middle held by a prop, right shifted by hand.`],
["v",`Take the frame from class in [[lean65]]. The left leg is 8 m long, fixed, with 40 kN from the side in its middle. The beam is 8 m, with a load from 30 kN/m at the left to 0 at the right. The right leg is 6 m, hinged.`],
["v",`Step one, held, as in the middle drawing. All fixed-end moments come from the table in [[6.4#What are fixed-end moments?|chapter 6.4]]:`],
["b",`left leg: W L/8 = (40 kN × 8 m)/8 = 40 kN·m at each end
beam, triangle, left end: w L²/20 = (30 kN/m × (8 m)²)/20 = 96 kN·m
right end: w L²/30 = (30 kN/m × (8 m)²)/30 = 64 kN·m
right leg: 0 kN·m`],
["v",`At each corner both members are equally stiff, 4/8 against 4/8 at the left and 4/8 against 3/6 at the right. So every share is a half.`],
["t",`<table><caption>Held frame, moment distribution (+ is clockwise)</caption><thead><tr><th>Line</th><th>Left foot</th><th>Left corner, leg</th><th>Left corner, beam</th><th>Right corner, beam</th><th>Right corner, leg</th></tr></thead><tbody><tr><td>Fixed-end</td><td>−40</td><td>+40</td><td>−96</td><td>+64</td><td>0</td></tr><tr><td>Share</td><td>–</td><td>+28</td><td>+28</td><td>−32</td><td>−32</td></tr><tr><td>Carry over</td><td>+14</td><td>–</td><td>−16</td><td>+14</td><td>–</td></tr><tr><td>Share</td><td>–</td><td>+8</td><td>+8</td><td>−7</td><td>−7</td></tr><tr><td>Carry over</td><td>+4</td><td>–</td><td>−3.5</td><td>+4</td><td>–</td></tr><tr><td>The rest, added up</td><td>+1.2</td><td>+2.4</td><td>+1.1</td><td>−1.4</td><td>−2.6</td></tr><tr><td>Sum</td><td>−20.8</td><td>+78.4</td><td>−78.4</td><td>+41.6</td><td>−41.6</td></tr></tbody></table>`],
["v",`Now how much does each leg hold back at its foot? Turn each leg about its top:`],
["b",`left leg: half of the 40 kN, less what the two end moments take off: 20 kN − (78.4 kN·m − 20.8 kN·m)/(8 m) = 20 − 7.2 = 12.8 kN
right leg: (41.6 kN·m)/(6 m) = 6.9 kN
the prop must hold the rest: 40 − 12.8 − 6.9 = 20.3 kN`],
["v",`Step two, shifted, as on the right. There's no load now. Each leg gets moments from the shift alone, 6EIΔ/8² at both ends of the left one and 3EIΔ/6² at the top of the right one. That's 9 to 8. So start with 90 kN·m and 80 kN·m and distribute them. That leaves 71.3 kN·m at the left foot, 52.7 kN·m at the left corner and 49.3 kN·m at the right corner. To keep it there you need:`],
["b",`left leg: (71.3 kN·m + 52.7 kN·m)/(8 m) = 15.5 kN
right leg: (49.3 kN·m)/(6 m) = 8.2 kN
together 15.5 + 8.2 = 23.7 kN`],
["b",`factor = force to undo/force from the trial shift = (20.3 kN)/(23.7 kN) = 0.86`],
["b",`held + factor × shifted
left foot: 20.8 + 0.86 × 71.3 = 82 kN·m
left corner: 78.4 − 0.86 × 52.7 = 33 kN·m
right corner: 41.6 + 0.86 × 49.3 = 84 kN·m`],
["d",`The left corner loses more than half, and the foot gets four times as much. So I can't just ignore the sway.`],
["v",`You can also write all of this as equations, one for each end of a member. This is the slope–deflection method:`],
["b",`MAB = FEM + (2 E I/L)(2θA + θB − 3Δ/L)`],
["d",`I can see the 4EI/L and the half in it. 2 × 2 is 4, for its own end, and 2 for the far end.`],
["v",`Do one with me, from class. A and C are fixed, both spans are 10 m. There's 80 kN in the middle of AB and 6 kN/m on BC. Only θB is unknown.`],
["b",`fixed-end moment of AB = W L/8 = (80 kN × 10 m)/8 = 100 kN·m
of BC = w L²/12 = (6 kN/m × (10 m)²)/12 = 50 kN·m
2 E I/L = 2 E I/10 = 0.2 E I`],
["b",`M_AB = −100 + 0.2 E I θB
M_BA = 100 + 0.4 E I θB`],
["b",`M_BC = −50 + 0.4 E I θB
M_CB = 50 + 0.2 E I θB`],
["b",`at B: M_BA + M_BC = 0, so 50 + 0.8 E I θB = 0 and θB = −62.5/(E I)`],
["b",`M_AB = −100 − 0.2 × 62.5 = −112.5 kN·m
M_BA = 100 − 0.4 × 62.5 = 75 kN·m
M_BC = −50 − 25 = −75 kN·m
M_CB = 50 − 12.5 = 37.5 kN·m`],
["v",`For the diagram, draw a straight line between the end moments, and hang the simple beam's moments on it:`],
["b",`middle = moment of the simple beam − average of the two end moments
AB: W L/4 = (80 kN × 10 m)/4 = 200 kN·m
middle of AB = 200 − (112.5 + 75)/2 = 106 kN·m
BC: w L²/8 = (6 kN/m × (10 m)²)/8 = 75 kN·m
middle of BC = 75 − (75 + 37.5)/2 = 18.8 kN·m`],
["v",`If the far end is hinged, use the shorter form, and forget that end. FEM′ is from the last column of the table:`],
["b",`M_AB = FEM′ + (3 E I/L)(θA − Δ/L)`],
["v",`And with sway you need one more equation: the legs together must hold the push from the side. A frame with fixed feet, all members of length L, with P at the top:`],
["b",`corner B: 4 θB + θC = 3Δ/L
corner C: θB + 4 θC = 3Δ/L, so both are 3Δ/(5L)`],
["b",`legs: M_AB + M_BA + M_CD + M_DC = −P L`],
["b",`Δ = 5 P L³/(84 E I)
feet: 2 P L/7
corners: 3 P L/14`],
["g",FIG.sway65,`Bending moment diagram of a sway frame. A frame pushed at the top. In each leg the moment changes its side.`],
["v",`You see these moments in [[sway65]].`],
["d",`4/14 at the feet and 3/14 at the corners. In between it must be zero somewhere.`],
["v",`Yes, a little above the middle of the leg.`],
["v",`It's the same idea in a different dress. And it's the one that computers use, as you'll see next.`],
["h",`Will I ever need this, if there are computers?`],
["v",`You'll need it every week. When a computer gives you 12 kN·m and this gives you 60 kN·m, you know that one of them is wrong. Without it, you'd believe the 12 kN·m.`]
]);
NAGAR.sheet(6,5,[[`Slope deflection`,`M_AB = FEM_AB + (2EI/L)(2 θ_A + θ_B − 3Δ/L)`],[`Slope deflection, far end free to turn`,`M_AB = FEM′ + (3 E I/L)(θA − Δ/L)`],[`Balance at a joint`,`sum of the end moments = 0`],[`Stiffness`,`far end fixed: 4EI/L<br>far end hinged: 3EI/L<br>symmetric: 2EI/L<br>antisymmetric: 6EI/L`],[`Carry-over`,`far end fixed: ½<br>far end hinged: 0`],[`Distribution factor`,`DF = k/Σk`],[`Middle of a span`,`moment of the simple beam − average of the two end moments`],[`Sway of a frame with fixed feet`,`M_AB + M_BA + M_CD + M_DC = −P L`]],[`Slope deflection`,0,1,2,`Moment distribution`,3,4,5,6,[1],`Sway`,7]);
NAGAR.scene(6,5,{
talk:[
["n",`In the panchayat hall, the long roof beam is built into the wall at one end and runs over two columns. It too is cracked on top, above the middle column.`],
["d",`Bhagavān, this one is harder than the verandah. One end is fixed, the spans are different, and there's a water tank on one of them. I could write down the equations, but there are more and more of them. Is there another way to look at it?`],
["v",`Yes. Until now you've asked about forces. Ask about the joint over the column. How far does it turn? If you know that, you know everything around it.`],
["d",`So one single unknown, and not three or four?`],
["v",`Exactly. And there's a way to find it that feels more like thinking than like calculating. Hardy Cross invented it in 1930, and for forty years the world's buildings were designed with it.`]
],
feeling:`<p>Hold the joint, find the moments from both sides, and then let it go. It turns, and the difference is shared between the members according to their stiffness: 4EI/L if the far end is fixed, 3EI/L if it's hinged. Half of each share is carried to a fixed far end. After a few rounds, everything is in balance.</p>`,
voice:{who:`The joint over the column speaks`,text:`<p>From left comes sixty, thirty from the right,<br>I cannot rest, I have to turn<br>until I've given each its might,<br>by how stiff each is. So I learn</p><p>that fairness isn't half and half.<br>The short, the stiff, they bear the more.<br>I pass a half on, with a laugh,<br>to where the beam goes in the wall or door.</p>`},
mistakes:[`People use 4EI/L for BC and carry something over to C. But C can turn, so it takes no moment.`,`People give OB a third. Ask yourself: who holds its other end? Nobody.`,`People begin to share anyway. There's nothing to share if both sides pull equally.`]
});
NAGAR.lesson(6,6,[
["h",`What does the computer calculate?`],
["v",`The same as you did in the last chapter. It asks how far each joint turns and shifts. Only it doesn't go round and round. It writes all the equations at once and solves them.`],
["d",`What do these equations look like?`],
["v",`Turn one joint by one unit and hold all the others. Write down the moments you need for that. Then do the same with the next joint. All these numbers together form a table, called the stiffness matrix.`],
["b",`for one beam: 4EI/L and 2EI/L in the first row, 2EI/L and 4EI/L in the second`],
["d",`I know these numbers! 4EI/L is the stiffness of a beam, and 2EI/L is the carry-over.`],
["v",`So it isn't a new theory. For the panchayat beam, B and C can turn. The table has two rows.`],
["b",`at B: (4/6 + 4/4) θB + (2/4) θC = −40/EI`],
["b",`at C: (2/4) θB + (4/4) θC = −20/EI`],
["b",`θB = −21.18/EI
θC = −9.41/EI`],
["v",`−40 and −20 are the fixed-end moments that are left over at B and C, with the sign turned: 60 − 20 = 40 at B and 20 at C. You can look for the two angles yourself in [[becomputer]]. Turn B and C until no moment is left over at either joint.`],
["s",`becomputer`,`The panchayat beam. Turn the two joints yourself until nothing is left over. The computer does the same.`],
["b",`MA = fixed-end moment + (2 E I/6) θB = −60 + (2/6) × (−21.18) = −67.06 kN·m`],
["d",`The same 67.06 kN·m as by hand. And where C was free to turn, I had to think about 3EI/L. The computer just took it as one more unknown.`],
["v",`Yes. It's less clever, but it works for ten thousand joints. [[stiffmat]] shows how it fills its table. Each beam writes its numbers into the rows of the joints it touches. Both beams touch B, so there the numbers are added.`],
["g",FIG.stiffmat,`How the table is put together: each beam adds its numbers at the joints it touches.`],
["h",`Is there also a table for the force method?`],
["d",`In class there was a second matrix, for flexibility. How do the two go together?`],
["v",`One asks: what movement does a force of 1 cause? The other: what force does a movement of 1 need? So one is the inverse of the other.`],
["t",`<table><caption>Two matrices</caption><thead><tr><th>Question</th><th>Flexibility f</th><th>Stiffness k</th></tr></thead><tbody><tr><td>Method</td><td>force method</td><td>displacement method</td></tr><tr><td>One number f_ij or k_ij</td><td>movement at i from a force 1 at j</td><td>force at i for a movement 1 at j, all others held</td></tr><tr><td>Size</td><td>as many as extra forces, D_s</td><td>as many as unknown movements, D_k</td></tr><tr><td>Both</td><td>symmetric (Maxwell), the diagonal always positive, f × k = 1</td><td>exists only if the structure can't move freely</td></tr></tbody></table>`],
["v",`Take the cantilever in [[tip66]]. At its tip, 1 is a pull along it, 2 a force up, 3 a moment clockwise.`],
["g",FIG.tip66,`A cantilever with its three directions at the tip. Below: the tip is lifted by 1, once free to turn and once held level.`],
["b",`f₁₁ = L/(AE)
f₂₂ = L³/(3EI)
f₃₃ = L/(EI)
f₂₃ = f₃₂ = −L²/(2EI)
the others 0`],
["b",`k₁₁ = AE/L
k₂₂ = 12EI/L³
k₃₃ = 4EI/L
k₂₃ = k₃₂ = 6EI/L²
the others 0`],
["b",`check, second row times second column: (L³/3EI)(12EI/L³) − (L²/2EI)(6EI/L²) = 4 − 3 = 1`],
["d",`Why is k₂₂ equal to 12 and not to 3?`],
["v",`Look at the two lower beams in [[tip66]].`],
["v",`Because for k you hold everything else. The tip goes up but may not turn. For 3EI/L³ it turns freely.`],
["g",FIG.flex66,`The beam of the next sum. Supports B and C are taken away and put back as forces.`],
["v",`The force method with a matrix, from class, for the beam in [[flex66]]: A is fixed, 80 kN at 3 m, B at 6 m sinks by 60 mm, C at 12 m. EI = 1000 kN·m². Take away B and C. What's left is a cantilever. The load of 80 kN stands at a = 3 m. At a distance x beyond it, the sag is W a² (3x − a)/(6EI). It's a very soft beam:`],
["b",`at B, x = 6 m: (80 kN × (3 m)² × (18 m − 3 m))/(6 × 1000 kN·m²) = 1.8 m
at C, x = 12 m: (80 kN × (3 m)² × (36 m − 3 m))/(6 × 1000 kN·m²) = 3.96 m`],
["v",`And how far does a force of 1 kN lift the beam? For the point under the force it's x³/(3EI):`],
["b",`1 kN at B lifts B by f_BB = (1 kN × (6 m)³)/(3 × 1000 kN·m²) = 0.072 m
1 kN at C lifts C by (1 kN × (12 m)³)/(3 × 1000 kN·m²) = 0.576 m
1 kN at C lifts B by (1 kN × (6 m)² × (3 × 12 m − 6 m))/(6 × 1000 kN·m²) = 0.18 m`],
["b",`at B, which sinks by 0.06 m: −1.8 + 0.072 R_B + 0.18 R_C = −0.06
at C, which stays: −3.96 + 0.18 R_B + 0.576 R_C = 0`],
["b",`R_B = 31.9 kN
R_C = −3.1 kN`],
["d",`C is pulled down. The beam would lift off there.`],
["v",`Yes, so it has to be tied. The matrix can't know whether the support can hold it down.`],
["h",`Where do mistakes happen?`],
["d",`If the arithmetic is always right, the mistakes must be in what we tell it.`],
["v",`In three places, nearly always. The supports: fixed or free to turn. The loads: forgotten, or counted twice. And the units: millimetres in one place and metres in another.`],
["d",`How would I find them in a model with a thousand beams?`],
["v",`You don't check everything. You ask a few simple questions. Add up all the reactions. Are they equal to the total load of the building?`],
["d",`If not, a load is missing or doubled.`],
["v",`Then look at the deformed shape, drawn large. Does it move the way you'd expect? If a beam hangs in the air, a joint isn't connected. Then take one typical beam and calculate it by hand. If you get within 10 %, good.`],
["h",`What if the program stops with an error?`],
["d",`Sometimes it says that the matrix is singular. What does that mean?`],
["v",`That some part can move without needing any force. Someone has forgotten a support, or put in one hinge too many. It's the mechanism from the first chapter. In your hand calculation you'd have got minus one.`],
["d",`So even the error message is something we already know.`],
["h",`And for trusses?`],
["v",`It's the same. Each bar has a stiffness of AE/L in its own direction. The computer turns it into the sideways and upward directions and adds it to the table. For the two bars with 100 kN, it gives 3.0 mm, just as before.`],
["d",`Then what is left for the engineer to do?`],
["v",`What the machine can't. To decide what to build, to know what matters, and to doubt. The machine never asks whether the answer is sensible. You must.`]
]);
NAGAR.sheet(6,6,[[`Equilibrium`,`stiffness × movements = loads − fixed-end forces`],[`Stiffness–flexibility`,`[k] = [f]⁻¹`],[`Truss element`,`k = (AE/L)[c², c s; c s, s²], c = cos θ and s = sin θ`],[`Beam element`,`k = (EI/L³)[12, 6L; 6L, 4L²], the part of one end`],[`Stiffness of a beam end`,`k₁₁ = AE/L<br>k₂₂ = 12EI/L³<br>k₃₃ = 4EI/L<br>k₂₃ = 6EI/L²`],[`Flexibility of a cantilever`,`f₁₁ = L/(AE)<br>f₂₂ = L³/(3EI)<br>f₃₃ = L/(EI)<br>f₂₃ = −L²/(2EI)`]],[`Rules`,0,1,[0],`Ready elements`,2,3,4,5]);
NAGAR.scene(6,6,{
talk:[
["n",`In the site office of the hospital, a thick printout lies on the table, and beside it Deivyanshuu's notebook.`],
["d",`Bhagavān, the computer says this beam has 12 kN·m. I did it by hand, twice, and got 60 kN·m. A computer doesn't make mistakes in arithmetic. So I must be wrong, but I can't find where.`],
["v",`You're right that it doesn't make mistakes in arithmetic. But are you sure that it calculated the same beam as you?`],
["d",`I never thought about that. I assumed that the model was right.`],
["v",`Look at the first page, where the supports are listed. Compare it with the drawing.`],
["d",`Here! It says that this end is fixed. In the drawing the beam only rests on a wall. It calculated the wrong building, and it did so perfectly.`],
["v",`That happens more often than you'd think. Let's see what the machine does, so that you know where to look.`]
],
feeling:`<p>A computer finds the turning and shifting of all joints at once, from a table of stiffnesses. The numbers in it are the same 4EI/L and 2EI/L that you use by hand. It never makes mistakes in arithmetic, but it believes everything you tell it. Check the supports, the sum of the reactions, the deformed shape, and one beam by hand.</p>`,
voice:{who:`The printout speaks`,text:`<p>Four hundred pages, all exact,<br>not one wrong digit, I am sure.<br>You told me it was fixed. A fact<br>I took from you, and asked no more.</p><p>I'd solve a castle in the air<br>as gladly as I'd solve a shed.<br>So read page one. If truth is there,<br>then you may trust what I have said.</p>`},
mistakes:[`People forget to turn the sign of the fixed-end moments. The joint must turn back against them.`,`People change sin and cos. Measure the angle from the direction you call the first one, here sideways.`],
why:[`If everything is half as stiff, the same load moves it twice as far.`,`For a stable structure all three are true. The stiffness matrix is the inverse of the flexibility matrix.`,`If you push the tip by one unit and don't let it turn, you need 12EI/L³.`,`Something can move without any force, so there's no single answer.`,`The work is the same whichever load comes first. So the number in row i, column j equals the one in row j, column i.`]
});
NAGAR.lesson(6,7,[
["h",`What is an influence line?`],
["v",`Choose one point of the bridge, say C. Now let a load of 1 kN walk across, from one end to the other. For each place where it stands, write down the moment at C.`],
["g",FIG.infl,`Influence line for the moment at C. The moment at C, while a load of 1 kN walks from A to B.`],
["v",`The curve in [[infl]] is an influence line. Sideways is the place of the load, not of the cut. The height is the moment at C from a load of 1 kN, so its unit is the metre.`],
["d",`When it's over a support, C feels nothing. When it stands right on C, C feels the most. In between it's a straight line.`],
["b",`height at C = a(L − a)/L = (4 m × 6 m)/(10 m) = 2.4 m, so 2.4 kN·m for each kN`],
["d",`How is this different from a bending moment diagram? It looks the same.`],
["v",`They only look alike. A bending moment diagram shows all points of the beam, for one place of the load. This one shows one point of the beam, for all places of the load.`],
["t",`<table><caption>Lines for a beam on two supports, C at a from A</caption><thead><tr><th>For</th><th>Load at A</th><th>At C</th><th>Load at B</th></tr></thead><tbody><tr><td>Reaction A</td><td>1</td><td>1 − a/L</td><td>0</td></tr><tr><td>Reaction B</td><td>0</td><td>a/L</td><td>1</td></tr><tr><td>Shear at C</td><td>0</td><td>−a/L just left, 1 − a/L just right</td><td>0</td></tr><tr><td>Moment at C</td><td>0</td><td>a(L − a)/L</td><td>0</td></tr></tbody></table>`],
["v",`If the beam goes on beyond a support, just draw the straight lines on. Beyond the support they go to the other side. The numbers for reaction and shear have no unit, the ones for a moment are in metres.`],
["v",`Take the beam from class in [[over67]]. It has 10 m between the supports, C at 4 m, and an overhang of 2 m at the right.`],
["g",FIG.over67,`Influence line for the moment at C of a beam with an overhang, with three loads on it.`],
["v",`The line for the moment at C is 2.4 m high at C and −0.8 m at the free end. 3 m beyond C it has fallen to 1.2 m. Take loads of 30 kN at C, 20 kN 3 m further on, and 10 kN at the free end:`],
["b",`M = Σ(load × height of the line under it)
= 30 kN × 2.4 m + 20 kN × 1.2 m − 10 kN × 0.8 m = 88 kN·m`],
["h",`What can I do with it?`],
["v",`Put the wheels of the lorry on it. Multiply each wheel load by the height of the line below it, and add. And if a load is spread out, take the area under the line.`],
["b",`M = w × area under the line
area = ½ × 10 m × 2.4 m = 12 m²
whole bridge covered with 20 kN/m: M = 20 kN/m × 12 m² = 240 kN·m`],
["v",`Drive the lorry across in the first part of [[crossing]]. It drives to the right, with its heavy axle in front. Stop it where the moment at C is largest, and look where the heavy axle stands.`],
["s",`crossing`,`First part: a lorry crosses the bridge, and you see what C feels. Second part: the trick of Müller-Breslau on a bridge with three spans.`],
["d",`On C! So if I want the largest moment at C, I put the heaviest wheel on the top of the triangle.`],
["v",`Yes. Usually that's right. The light axle then follows on the shorter side, where the line is lower. If the lorry came backwards, with the light axle on the longer side, C would feel even more: 100 × 2.4 + 60 × 1.6 = 336 instead of 100 × 2.4 + 60 × 1.2 = 312 kN·m. So try both directions.`],
["h",`Is it always worst when the whole bridge is full?`],
["d",`For the moment the whole line is positive, so every load makes it worse. Is it the same for shear?`],
["v",`Let's see. While the load is to the left of C, the shear there is negative. When it passes C, it jumps to positive.`],
["g",FIG.inflv,`Influence line for the shear at C. The shear at C. Loads on the two sides work against each other.`],
["v",`This is the influence line for shear, [[inflv]]. It jumps by 1 at C, and its height has no unit.`],
["d",`Then a load on the left would reduce the shear from the right. So the worst case is when only the right side is full!`],
["b",`shear at C = w × area of the positive part of the line
it's a triangle, 6 m long and 1 − a/L = 1 − 4/10 = 0.6 high
area = ½ × 6 m × 0.6 = 1.8 m
shear = 20 kN/m × 1.8 m = 36 kN`],
["v",`Yes. A half-full bridge can be more dangerous than a full one. Nobody would guess that without this line.`],
["h",`What if the load is shorter than the bridge?`],
["d",`A long trailer covers 4 m of a bridge of 10 m. Where do I put it for the largest moment at C?`],
["v",`So that C divides the trailer in the same ratio as it divides the bridge. C is at 4 m of 10. So 1.6 m of the trailer are on the left of C and 2.4 m on the right. Then the line has the same height at both ends, 1.44 m here.`],
["b",`M = w × loaded length × average height
average height = (2.4 m + 1.44 m)/2 = 1.92 m
10 kN/m on 4 m: M = 10 kN/m × 4 m × 1.92 m = 76.8 kN·m`],
["t",`<table><caption>Where to put the load</caption><thead><tr><th>Load</th><th>Largest moment at C</th><th>Largest shear at C</th><th>Worst of the whole bridge</th></tr></thead><tbody><tr><td>One wheel</td><td>on C</td><td>just right of C (+), just left (−)</td><td>moment: in the middle. Shear: at a support</td></tr><tr><td>Spread, longer than the bridge</td><td>full</td><td>from C to B (+), from A to C (−)</td><td>moment: in the middle, full. Shear: at a support, full</td></tr><tr><td>Spread, shorter</td><td>C divides it like the span</td><td>its end just at C</td><td>moment: centred on the middle</td></tr><tr><td>Several wheels</td><td>the wheel at which the average load on the left changes from smaller to larger than on the right</td><td>usually the first or last wheel at C</td><td>the rule below</td></tr></tbody></table>`],
["h",`Where is the worst place on the whole bridge?`],
["d",`I've found the worst position for C. But which C is the worst?`],
["v",`For a lorry with several axles, there's a nice rule. The largest moment is always under one of the axles. Put that axle and the centre of the whole lorry at equal distances on both sides of the middle of the bridge.`],
["d",`Why just there?`],
["v",`Let the axle stand at x from A, and the centre of the load W at the distance e behind it. Take moments about B, and you have R_A. Multiply it by x:`],
["b",`R_A = W (L − x − e)/L
moment under the axle = R_A x − (what the axles before it take off) = W x (L − e − x)/L − a fixed number`],
["v",`x times (L − e − x) is largest when both are equal, so x = (L − e)/2. That's half of e before the middle.`],
["g",FIG.lorry,`Two axles on a bridge of 10 m in the worst position.`],
["v",`[[lorry]] shows the place. The axles have 100 and 60 kN and are 2 m apart. The centre of the load is 0.75 m from the heavy one.`],
["b",`half of 0.75 m is 0.375 m: heavy axle at 5 m − 0.375 m = 4.625 m from A
the centre of both loads is then 4.625 m from B
RA = both loads × distance to B/span = (160 kN × 4.625 m)/(10 m) = 74 kN`],
["b",`M = RA × distance to the heavy axle = 74 kN × 4.625 m = 342.25 kN·m`],
["d",`If I'd simply put the heavy axle in the middle, I'd have got 100 × 2.5 + 60 × 1.5 = 340 kN·m. That's nearly the same.`],
["v",`Yes. For a quick check the middle is good enough. And this lorry carried three times what it was allowed to. So here there would have been about 1000 kN·m.`],
["v",`With three axles you may have to try two of them, the ones on either side of the centre of the load. From class: 40, 25 and 20 kN, 4 m and 1.5 m apart, on 12 m. The centre is 2.47 m behind the 40 kN axle.`],
["b",`the 25 kN axle is 4 m − 2.47 m = 1.53 m from the centre, half of that is 0.765 m
put it at 6 m + 0.765 m = 6.765 m from A`],
["b",`the centre of the load is then at 6 m − 0.765 m = 5.235 m
all three = 40 + 25 + 20 = 85 kN
R_A = (85 kN × (12 m − 5.235 m))/(12 m) = 47.9 kN`],
["b",`M = 47.9 kN × 6.765 m − 40 kN × 4 m = 164 kN·m
under the 40 kN axle it would be 161 kN·m`],
["h",`And in a truss?`],
["v",`The load travels on the deck and reaches the truss only at its joints. So calculate the member for a load of 1 at each joint, and join the points by straight lines.`],
["g",FIG.ildt67,`Influence lines for truss members. Three members of a truss with square panels, while 1 kN walks along the bottom.`],
["d",`In [[ildt67]] the diagonal changes from +0.35 to −0.71. So the same bar is pulled when the lorry is at C, and pushed when it's at D!`],
["v",`That's why diagonals must be checked for both. The top chord is always pushed, the bottom chord always pulled.`],
["h",`What about bridges with many supports?`],
["d",`In a continuous bridge, I can't calculate it with straight lines.`],
["v",`There is a wonderful trick, found by Heinrich Müller-Breslau. If you want the influence line of a reaction, take away that support and lift the beam there by one unit. The shape it bends into is the influence line.`],
["d",`So I can see which spans to load just by imagining the shape!`],
["v",`Exactly. The second part of [[crossing]] shows the shape. For the moment in the middle of one span, load that span and every second one. For the moment over a support, load the two spans beside it. You'll use this for every continuous floor.`],
["v",`For a moment, put in a hinge and turn its two sides by 1 against each other. For a shear, cut and shift the two sides by 1, without turning.`],
["v",`If the beam is determinate, taking something away makes it a mechanism, so the line is straight. If it's indeterminate, it still has to bend, and the line is curved. For the prop of a beam that's fixed at A:`],
["b",`R_B = x² (3L − x)/(2 L³); load in the middle: (1/4 × 2.5)/2 = 5/16`]
]);
NAGAR.sheet(6,7,[[`Line of a reaction`,`1 at that support, 0 at the other, straight between`],[`Line of the shear at a`,`−a/L just left<br>1 − a/L just right`],[`Line of the moment at a, peak`,`a (L − a)/L`],[`Propped cantilever, line of the prop`,`R_B = x² (3L − x)/(2 L³)`],[`Point load max M`,`Wa(L − a)/L`],[`Load w on every metre`,`w × area under the line`],[`Several loads`,`M = Σ(load × height of the line under it)`],[`Axle under which the moment is largest`,`x = L/2 − e/2`]],[`Lines of influence`,0,1,2,3,[0],`Moving loads`,4,5,6,7,[1]]);
NAGAR.scene(6,7,{
talk:[
["n",`On the village culvert, two tracks are pressed into the slab, and between them runs a crack.`],
["d",`Bhagavān, buses have crossed this culvert for years. On the night of the flood, one lorry with sand stopped on it, and it broke. The lorry was too heavy, I know. But would it have broken if the lorry had stopped two metres further on?`],
["v",`That's a very good question. Maybe not. With a moving load, it matters where it stands. At every point of the bridge there's one worst place for the lorry.`],
["d",`Then to check a bridge, I'd have to draw a bending moment diagram for every position. That could be hundreds.`],
["v",`You could. Or you turn the question round and draw just one.`]
],
feeling:`<p>An influence line shows what one point of a bridge feels while a load of 1 kN walks across it. Multiply each wheel by the height of the line under it. For the moment, the whole span counts. For shear, load only the part with one sign. A lorry is worst when its heavy axle and its centre are equally far from the middle.</p>`,
voice:{who:`The culvert speaks`,text:`<p>The buses came, the buses went,<br>I knew their weight, I knew their place.<br>Each wheel of theirs was quickly spent,<br>and I had time to ease my face.</p><p>That night one stopped, and there it stood,<br>three loads in one, right on my spine.<br>A little on, and I still could<br>have held. You should have drawn that line.</p>`},
mistakes:[`People load the whole span for the shear too. The part left of C works against it.`,`People put the centre of the loads in the middle. It's the axle and the centre together that stand evenly on both sides of it.`]
});
NAGAR.lesson(6,8,[
["h",`Why is there no bending in an arch?`],
["v",`Hang a chain between two nails. It can only be pulled. It has no stiffness at all. So it takes the one shape in which it never has to bend.`],
["d",`And if the load changes, the chain changes its shape.`],
["v",`Now imagine that the chain freezes in that shape, and you turn it upside down. You can do it in the first part of [[chains]]. [[chain]] shows both side by side, and [[kTl8dbpInmc]] shows them in real life.`],
["s",`chains`,`First part: a chain becomes an arch. Second part: a cart on an arch. Third part: a cable and its sag.`],
["g",FIG.chain,`Funicular shape of a cable and an arch. A hanging chain is only pulled. The same shape turned over is only pressed.`],
["d",`Then every pull becomes a push. And that's an arch! So that's how the old builders found the shape?`],
["v",`Some of them did exactly that, with chains and small bags of sand. For a load that's the same on every metre, the shape is a parabola.`],
["y",`kTl8dbpInmc`,`Hanging chains and arches in real life (2 minutes).`],
["v",`How hard does it push? Cut the arch at its top. There's no bending there, so the push H with its lever h must hold the moment that a plain beam would have:`],
["b",`H h = w L²/8, so H = w L²/(8 h)`],
["v",`H is the sideways push at the feet, and h is the height of the arch. In a flat arch h is small, and it pushes very hard.`],
["h",`What if the load isn't even?`],
["d",`A lorry is one heavy load in one place. The arch can't change its shape like a chain. What happens then?`],
["v",`Then it has to bend. Take an arch with three hinges, 8 m wide and 4 m high, with 10 kN at 2 m from the left.`],
["b",`V_A = (10 kN × 6 m)/(8 m) = 7.5 kN
V_B = (10 kN × 2 m)/(8 m) = 2.5 kN
right half, moments about the top hinge: H = V_B × half the span/height = (2.5 kN × 4 m)/(4 m) = 2.5 kN`],
["b",`the arch is 3 m high under the load
moment there = V_A × 2 m − H × 3 m = 7.5 kN × 2 m − 2.5 kN × 3 m = 7.5 kN·m`],
["d",`In a plain beam it would be 7.5 × 2 = 15 kN·m. So the push H takes away half.`],
["v",`Drive a cart across the arch in the second part of [[chains]]. The half with the cart goes down, and the empty half goes up.`],
["v",`Yes. And a heavy stone arch has another advantage. Its own weight is so large that a cart hardly changes the line of the push. As long as that line stays inside the stones, nothing opens.`],
["h",`How do I calculate any point of an arch?`],
["v",`Take the moment of a plain beam and subtract what the push does. For a parabola you know the height y at every x:`],
["b",`M = M₀ − H y, with y = 4 h x (L − x)/L²`],
["v",`Here's the arch from class, [[half68]]: span 25 m, rise 5 m, three hinges, 12 kN/m only on the left half.`],
["g",FIG.half68,`An arch that's loaded on its left half. The reaction of the empty half passes through the top hinge.`],
["b",`load = 12 kN/m × 12.5 m = 150 kN, its middle is a quarter of the span from A
V_B = (150 kN)/4 = 37.5 kN
V_A = 150 kN − 37.5 kN = 112.5 kN
H = V_B × half the span/rise = (37.5 kN × 12.5 m)/(5 m) = 93.75 kN`],
["b",`6 m from B: y = 4 h x (L − x)/L² = (4 × 5 m × 6 m × 19 m)/(25 m)² = 3.65 m
M = V_B × 6 m − H y = 37.5 kN × 6 m − 93.75 kN × 3.65 m = −117 kN·m`],
["d",`Negative, so the empty side bends upward.`],
["v",`Yes, the loaded half goes down and pushes the other half up. With the load on the whole span, M is zero everywhere in a parabola.`],
["v",`Along the arch there's a push N, and across it a shear S, as in [[slope68]].`],
["g",FIG.slope68,`Upright force and push at a cut, split along the arch (N) and across it (S).`],
["v",`The arch slopes at θ there, and V is the shear a plain beam would have:`],
["b",`N = V sin θ + H cos θ
S = V cos θ − H sin θ, with tan θ = 4 h (L − 2x)/L²`],
["b",`20 m span, 5 m rise, 10 kN at 5 m: V_A = 7.5 kN, H = 5 kN, θ = 26.6°
S just left of the load = 7.5 kN × cos 26.6° − 5 kN × sin 26.6° = 7.5 × 0.894 − 5 × 0.447 = 4.47 kN`],
["v",`If the arch is part of a circle, find the radius first:`],
["b",`R = (L²/4 + h²)/(2h)
for the arch with L = 25 m and h = 5 m: R = ((25 m)²/4 + (5 m)²)/(2 × 5 m) = 18.1 m`],
["h",`And an arch with only two hinges?`],
["v",`Now one equation is missing. Let one foot slide, and then push it back with H. The bending of the whole arch gives:`],
["b",`H = ∫ M₀ y ds/∫ y² ds`],
["t",`<table><caption>Push H of a parabolic arch</caption><thead><tr><th>Load</th><th>Three hinges</th><th>Two hinges</th></tr></thead><tbody><tr><td>w on the whole span</td><td>w L²/(8 h)</td><td>w L²/(8 h)</td></tr><tr><td>W at the top</td><td>W L/(4 h)</td><td>25 W L/(128 h)</td></tr></tbody></table>`],
["b",`W at the top, two hinges: moment there = W L/4 − 25 W L/128 = 0.055 W L`],
["v",`The formulas for two hinges are for an arch that gets thicker toward its feet, as most do.`],
["d",`What does the sun do to it?`],
["v",`With three hinges, the top just rises a little. With two, the arch wants to get longer and can't, so H grows, by 15 E I α T/(8 h²).`],
["h",`What can make an arch fall?`],
["d",`If the feet move apart?`],
["v",`That's the only thing it's really afraid of. If the ground at the sides gives way, the arch gets flatter, pushes harder, and opens. So an arch needs rock, or very heavy supports. And never take away the filling at its sides.`],
["h",`How do I design the cable of a bridge?`],
["d",`The school needs a bridge over the wide part of the river, 60 m. An arch isn't possible there. Could I use a cable?`],
["v",`Yes. A cable is an arch turned over. The deck, the people and the cables weigh 8 kN on each metre. Let the cable sag by 6 m, as in [[cable]]. The formula is the same as for the arch. [[g-suspension]] is such a bridge.`],
["p",`g-suspension`,`A suspension bridge in Sikkim. The cables hang from the towers and carry the deck.`],
["b",`H = w L²/(8 × sag) = (8 kN/m × (60 m)²)/(8 × 6 m) = 600 kN
V = w L/2 = (8 kN/m × 60 m)/2 = 240 kN`],
["b",`largest pull = √(H² + V²) = √((600 kN)² + (240 kN)²) = 646 kN, shared by two cables`],
["g",FIG.cable,`Cable profile with its pull. The pull is smallest at the lowest point and largest at the towers.`],
["v",`At the lowest point the cable is level, so there's only H. Towards the towers V comes on top.`],
["d",`If I let it sag only 3 m, H would be 1200 kN. And with 12 m, it's 300 kN. So why not let it sag a lot?`],
["v",`Change the sag in the third part of [[chains]]. The pull gets smaller, but the towers get higher and the cable longer, and the bridge swings more. About a tenth of the span is a good choice. And the same rule as with your clothes line: a cable can never be pulled completely straight.`],
["v",`We assume that the cable carries only pull, doesn't stretch, bends freely, and weighs little compared with its load. So at any point the moment is zero. That's the equation you use.`],
["v",`For one load on a cable: 100 kN, 7 m from A and 3 m from B, and the cable sags 4 m there.`],
["b",`V_B = (100 kN × 7 m)/(10 m) = 70 kN
V_A = (100 kN × 3 m)/(10 m) = 30 kN
H = V_B × distance to the load/sag there = (70 kN × 3 m)/(4 m) = 52.5 kN`],
["b",`pull on the short side: √((70 kN)² + (52.5 kN)²) = 87.5 kN
on the long side: √((30 kN)² + (52.5 kN)²) = 60.5 kN`],
["d",`So the shorter, steeper side is pulled more. H is the same in both.`],
["v",`H is the same everywhere in a cable, as long as the loads are upright.`],
["v",`And if one tower is higher, as in [[uneven68]]? From class: 20 m apart, 10 kN/m, the lowest point 4 m below the left tower and 2 m below the right one.`],
["g",FIG.uneven68,`The lowest point lies nearer to the lower tower.`],
["v",`The cable is a parabola, so its height above the lowest point grows with the square of the distance:`],
["b",`x/(20 − x) = √(4/2) = 1.414, so x = 11.7 m from the higher one`],
["b",`H = w x²/(2 × sag) = (10 kN/m × (11.7 m)²)/(2 × 4 m) = 171.6 kN
V = w x = 10 kN/m × 11.7 m = 117 kN`],
["b",`largest pull = √((171.6 kN)² + (117.2 kN)²) = 208 kN, at the higher tower`],
["v",`What you're planning is a suspension bridge: the main cable hangs from tower to tower, and thin ones carry the deck from it. In a cable-stayed bridge, straight cables go directly from the tower to the deck. There's no main cable and no big anchor in the ground, but the cables press the deck together.`],
["d",`How long must the cable be?`],
["b",`length of the cable = L × [1 + 8 d²/(3 L²)], with the sag d = 6 m
= 60 m × [1 + (8 × (6 m)²)/(3 × (60 m)²)] = 61.6 m`],
["d",`Only 1.6 m longer than the span! So if the cable stretches by a few centimetres in the sun, the middle must come down quite a lot.`],
["v",`About twice as much as the cable gets longer, here. You have to allow for that.`],
["h",`What would you change on the concrete bridge?`],
["d",`Tie the deck to the piers, so that water can't lift it or push it. And build it higher, so that trees can pass below.`],
["v",`Both. The deck needs very little steel for that. It's always the same story. They calculated the load from above and forgot the load from the side.`]
]);
NAGAR.sheet(6,8,[[`Arch moment`,`M = M₀ − Hy`],[`Shape of a parabolic arch`,`y = 4 h x (L − x)/L²`],[`Parabolic arch thrust`,`H = wL²/8h`],[`Parabolic arch, W at the top`,`three hinges: H = W L/(4h)<br>two hinges: H = 25 W L/(128h)`],[`Half circle, three hinges, W at the top`,`H = W/2`],[`Arch with two hinges`,`H = ∫ M₀ y ds/∫ y² ds`],[`Thrust along the arch`,`N = V sin θ + H cos θ`],[`Shear across the arch`,`S = V cos θ − H sin θ`],[`Cable`,`H = w L²/(8d)<br>T_max = √[H² + (w L/2)²]`],[`Cable length`,`L(1 + 8d²/3L²)`]],[`Arch`,0,1,2,3,4,5,6,7,[0],`Cable`,8,9]);
NAGAR.scene(6,8,{
talk:[
["n",`There are two bridges above the town. An old stone arch, a hundred years old, stands without a crack. Next to it, a new concrete bridge has lost its middle part.`],
["d",`Bhagavān, stone can't be pulled, and there's no steel in this arch. The new one is full of steel. How did the old one survive the flood and the new one not?`],
["v",`The arch doesn't need steel, because nothing in it is pulled. Its shape turns every load into a push, from stone to stone, down to the ground. And that push also keeps it in place.`],
["d",`And the new one?`],
["v",`Its deck only lay on its piers. Nobody had tied it down. The water rose, trees got caught on it, and the river pushed it off. It was strong, but it wasn't held.`]
],
feeling:`<p>A cable is only pulled, and an arch of the same shape is only pressed, so it needs no steel. Both pull or push sideways at their ends with wL²/8h. The flatter they are, the harder. A single heavy load also bends an arch. An arch needs ground that doesn't give way, and a bridge deck must be tied to its piers.</p>`,
voice:{who:`The old arch speaks`,text:`<p>I hold no steel, I have no tie,<br>each stone is leaning on the next.<br>A hundred floods have gone me by<br>and left me standing, unperplexed.</p><p>I turn each weight into a push<br>and send it sideways to the land.<br>So leave the rock, the bank, the bush<br>that hold my feet. Then I shall stand.</p>`},
mistakes:[`People use the full 4 m for y. At the load the arch is only 3 m high.`,`People turn the loaded half to find H. That works too, but then the load itself must be in the sum.`,`People take H for the largest pull. At the towers the cable also carries the weight.`,`People put 1000 kN in for H and get 8.8 m. Then the pull at the towers would be 1104 kN.`]
});
NAGAR.lesson(6,9,[
["h",`How close are the two rhythms?`],
["v",`The huller turns 1200 times a minute. That's 20 pushes a second. The floor, if you jump on it once, swings 22 times a second.`],
["b",`1200 turns in a minute = 1200/60 = 20 in a second
r = rhythm of the machine/own rhythm of the floor = (20 Hz)/(22 Hz) = 0.909. 1 Hz is one swing in a second.`],
["v",`How much larger is the movement than if the machine pushed slowly? For this there is the dynamic magnification factor.`],
["b",`DMF = 1/√[(1 − r²)² + (2ζr)²], where ζ is the damping. For concrete, ζ = 0.05
r² = 0.826, 2ζr = 2 × 0.05 × 0.909 = 0.091
DMF = 1/√[(1 − 0.826)² + 0.091²] = 5.1`],
["v",`This ζ is the damping ratio that we called ξ in [[1.9#Why does it stop?|chapter 1.9]]. Books use both letters.`],
["d",`Five times as much! And at half speed?`],
["b",`with the machine at half the speed: r = (10 Hz)/(22 Hz) = 0.4545
DMF = 1/√[(1 − 0.2066)² + 0.045²] = 1.26`],
["d",`So it's only a quarter more. That's why I hardly felt it.`],
["v",`Turn up the speed yourself in the first part of [[shake]]. Watch what happens between 1200 and 1400 turns.`],
["s",`shake`,`First part: the huller on the bare floor. Second part: the same on springs. Third part: a house with two floors.`],
["h",`How do I calculate such a rhythm?`],
["d",`You said that the floor swings 22 times a second. If I can't jump on it, can I work it out?`],
["v",`The same way as for the water tank in [[1.9#What sets the time of one swing?|chapter 1.9]]. You need two things: how stiff it is, k, and how heavy, m.`],
["b",`ω = √(k/m)
f = ω/(2π)
T = 1/f`],
["v",`k is the force that moves it by 1. For a cantilever it's 3EI/L³, for a beam on two supports, in the middle, 48EI/L³. From class: a cantilever of 3 m, EI = 1150 kN·m², with 250 kg at its tip.`],
["b",`k = 3EI/L³ = (3 × 1150 kN·m²)/(3 m)³ = 127.8 kN/m = 127 800 N/m
ω = √(k/m) = √((127 800 N/m)/(250 kg)) = 22.6 per second
f = ω/(2π) = (22.6 per second)/(2π) = 3.6 Hz`],
["v",`Two springs side by side add up. Two springs one after the other are softer than either:`],
["b",`side by side: k = k₁ + k₂
one after the other: k = k₁ k₂/(k₁ + k₂)`],
["v",`From class: the same two springs swing a block in 5 s one after the other, and in 2 s side by side. T² goes with 1/k, so:`],
["b",`k₁ k₂/(k₁ + k₂)² = (2/5)² = 0.16, so k₁/k₂ = 4`],
["v",`If you hit it once, it goes out and back like this, x_m being the largest movement:`],
["b",`x = x_m sin(ωt)
largest speed = ω x_m
largest acceleration = ω² x_m`],
["b",`32 kg on a spring of 12 kN/m, struck to 250 mm/s
ω = √((12 000 N/m)/(32 kg)) = 19.4 per second
x_m = largest speed/ω = (250 mm/s)/(19.4 per second) = 12.9 mm
largest acceleration = ω² x_m = (19.4 per second)² × 0.0129 m = 4.84 m/s²`],
["h",`How can it be cured?`],
["d",`The owner wants to make the slab thicker. Would that help?`],
["v",`A thicker slab is stiffer, so its rhythm gets faster. But it also gets heavier, and that slows it down again. You might move it a little away from 20. Or you might hit it exactly.`],
["d",`So strengthening could even make it worse!`],
["v",`Yes. It's better to put something soft under the machine. Think of what happens if you shake the top end of a soft spring very quickly. The lower end hardly moves.`],
["d",`Because it has no time to follow. So I want the machine on its springs to have a much slower rhythm than 20.`],
["v",`At least √2 times slower, or you gain nothing. Three times is a good aim. So the rhythm of the machine on its springs should be a third of 20, which is 6.67 swings a second.`],
["h",`How soft must the springs be?`],
["d",`How do I order a spring with a rhythm of 6.67?`],
["v",`There's a very handy fact. The rhythm depends only on how far the spring sinks under the weight of the machine.`],
["b",`f = √(k/m)/(2π), and k = m g/sinking, so the weight cancels
sinking = g/(2π f)² = (9810 mm/s²)/(2π × 6.67 Hz)² = 5.6 mm`],
["d",`So I just buy springs or rubber pads that sink by 5.6 mm when the huller stands on them?`],
["v",`Yes. Put it on springs in the second part of [[shake]]. Then only about 13 % of the shaking reaches the floor.`],
["b",`TR = √[1 + (2ζr)²]/√[(1 − r²)² + (2ζr)²] = 0.13 at r = 3`],
["v",`You can read it in [[iso]].`],
["g",FIG.iso,`Transmissibility curve (vibration isolation). How much of the machine's shaking reaches the floor, depending on the ratio of the two rhythms.`],
["v",`This is the transmissibility curve. The frequency ratio r runs sideways, and upwards the transmissibility TR, the part of the force that gets through. At r = 3 the curve is down at 0.13. All curves meet at r = √2, and only to the right of it does the spring help.`],
["d",`When the machine starts, it must pass through 6.67 on its way to 20. Won't it shake badly for a moment?`],
["v",`It will, and you've thought of what many forget. That's why we want some damping in the springs, but not too much. At full speed, a lot of damping lets more of the shaking through. So let it start quickly.`],
["h",`And a whole building?`],
["d",`A building has several floors. Does it have several rhythms?`],
["v",`As many as it has floors. With two equal floors there are two.`],
["b",`ω₁ = 0.618 √(k/m)
ω₂ = 1.618 √(k/m)`],
["g",FIG.modes,`Mode shapes. The two ways in which a building with two floors can swing.`],
["v",`The two pictures in [[modes]] are the mode shapes. In the slow one, both floors move to the same side. In the fast one, they move against each other. Every movement of the building is a mixture of these two. The third part of [[shake]] shows them moving.`],
["b",`k = 8000 kN/m = 8 000 000 N/m, m = 20 t = 20 000 kg
√(k/m) = √((8 000 000 N/m)/(20 000 kg)) = 20 per second
T₁ = 2π/ω₁ = 2π/(0.618 × 20 per second) = 0.51 s
T₂ = 2π/ω₂ = 2π/(1.618 × 20 per second) = 0.19 s`],
["v",`In [[uFlIbujTuIY]] three buildings stand on the same shaking table. At each speed only one of them swings, the one whose own rhythm is hit.`],
["y",`uFlIbujTuIY`,`Three model buildings of different height, each with its own rhythm (2 minutes).`],
["d",`Then in an earthquake, I have to ask which of these rhythms the ground is shaking in.`],
["v",`The ground shakes in many rhythms at once. So engineers have drawn curves that show how strongly each rhythm answers. They're called response spectra. You read off one value for each of your rhythms and put them together. We'll do that in [[8.11#What does the building's rhythm do?|chapter 8.11]].`]
]);
NAGAR.sheet(6,9,[[`Rhythm`,`ω = √(k/m)<br>f = ω/(2π)<br>T = 1/f`],[`Springs`,`side by side: k = k₁ + k₂<br>one after the other: k = k₁ k₂/(k₁ + k₂)`],[`Rhythm ratio`,`r = (rhythm of the machine)/(own rhythm)`],[`Dynamic magnification factor`,`1/√[(1 − r²)² + (2ζr)²]<br>1/(2ζ) at r = 1`],[`Swing`,`largest speed = ω x_m<br>largest acceleration = ω² x_m`],[`Delay of the swing`,`tan φ = 2ζr/(1 − r²)`],[`Transmissibility`,`√[1 + (2ζr)²]/√[(1 − r²)² + (2ζr)²]`],[`Half-power damping`,`ζ = (f_2 − f_1)/2 f_n`],[`Two masses`,`det([K] − ω²[M]) = 0`],[`Two equal storeys`,`ω₁ = 0.618 √(k/m)<br>ω₂ = 1.618 √(k/m)`]],[`One mass`,0,1,2,3,4,5,6,`Damping from a test`,7,`Two masses`,8,9]);
NAGAR.scene(6,9,{
talk:[
["n",`In the rice mill, Deivyanshuu switches on the old huller for a moment. As it reaches full speed, the floor begins to hum and the windows rattle. When it slows down, everything is quiet.`],
["d",`Bhagavān, at half speed I can hardly feel it, and at full speed the floor shakes so much that the plaster has fallen. If the machine pushed twice as hard, I'd understand. But this is much more than twice.`],
["v",`It isn't because it pushes harder. It's because it pushes at the right moment. You remember the water tank on its four legs?`],
["d",`It had its own rhythm. So this floor has one too, and the machine happens to have the same?`],
["v",`Almost the same. Let's find out how close they are, and then how to separate them. Nobody has to break the floor for that.`]
],
feeling:`<p>If a machine pushes in nearly the same rhythm as the floor's own, the floor shakes many times more. A stronger slab doesn't necessarily help. Put the machine on soft springs, so that its own rhythm is about three times slower than its speed. A building has as many rhythms as floors.</p>`,
voice:{who:`The mill floor speaks`,text:`<p>I'm not a weak floor, I am sound,<br>but he sings almost in my key.<br>Each turn of his goes round and round<br>and finds me swinging, and feeds me.</p><p>You need not pour me thick and tall.<br>Just give him something soft for feet.<br>Then he can sing, and not at all<br>will I be dancing to his beat.</p>`},
mistakes:[`People make the springs stiff, because that feels safe. Then r is below √2, and the floor shakes even more.`,`People take √(k/m) = 20 as the rhythm of the building. The lower storey carries both floors, so the slow rhythm is slower than that.`]
});
