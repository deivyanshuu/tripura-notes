/* Act 5: the story and the lesson of each chapter. Generated from _build/nagar/text/act5.txt by tools/build_text.py */
NAGAR.lesson(5,1,[
["h",`What is stress, and what is strain?`],
["v",`Stress is the load divided by the area that carries it. One newton on one square millimetre is 1 N/mm², which is also called 1 MPa. Strain is how much the bar gets longer, divided by its length.`],
["b",`σ = P/A
ε = change in length/length`],
["d",`Why divide by the length? A bar that gets 1 mm longer is 1 mm longer.`],
["v",`A 10 m rod that stretches by 1 mm has hardly felt anything. A 10 cm rod that stretches by 1 mm is close to damage. Dividing by the length lets you compare them.`],
["h",`How are the two connected?`],
["v",`At first they grow together, in a straight line. Robert Hooke noticed it in 1660. The slope of that line is called the modulus of elasticity, E. For every structural steel it's about 200 000 N/mm².`],
["b",`σ = E ε`],
["d",`Every steel? Even the strong ones?`],
["v",`Every one. A stronger steel can carry more before it yields, but it stretches just as much under the same load. People often expect a strong steel beam to bend less. It doesn't.`],
["v",`A copper rod is 305 mm long and carries 276 N/mm². For copper, E is 110 000 N/mm².`],
["b",`δ = strain × length = σ L/E = (276 N/mm² × 305 mm)/(110 000 N/mm²) = 0.765 mm`],
["h",`What happens in the test, step by step?`],
["g",FIG.tensile,`Stress–strain curve of mild steel (tensile test). The test in the polytechnic. The red line uses the area at the start, and the blue one the real area of the waist.`],
["v",`This is the stress–strain curve. The strain ε runs sideways and the stress σ upwards. With the first area you get the engineering stress, with the real one the true stress.`],
["v",`At first, if you take the load off, the bar goes back to its old length. This is the elastic part. Then it begins to stretch for good. This is yielding. Then it gets stronger again as it stretches, up to the highest load. After that the waist forms.`],
["g",FIG.mild51,`Stress–strain curve of mild steel with its points. Mild steel, pulled slowly. The first part is drawn much too wide, so that you can see it.`],
["v",`This is the stress–strain curve again, now with its points from A to G. The strain runs sideways, the stress upwards.`],
["t",`<table><caption>The points on the curve</caption><thead><tr><th>Point</th><th>What happens there</th></tr></thead><tbody><tr><td>A, limit of the straight line</td><td>up to here stress and strain grow in step</td></tr><tr><td>B, elastic limit</td><td>up to here it goes back completely</td></tr><tr><td>C and D, upper and lower yield point</td><td>it stretches without more load</td></tr><tr><td>E</td><td>it begins to get stronger again</td></tr><tr><td>F, highest stress</td><td>the waist begins, at 12 to 20 % strain</td></tr><tr><td>G</td><td>it breaks</td></tr></tbody></table>`],
["v",`If you unload it after yielding, it comes back along a line as steep as the first one. A part of the stretch stays.`],
["b",`strain that comes back = stress/E
at 891 N/mm²: (891 N/mm²)/(200 000 N/mm²) = 0.0045 = 0.45 %
the bar was stretched by 9 % in all, so 9 % − 0.45 % = 8.55 % stay`],
["d",`And if I load it again?`],
["v",`Then it's elastic up to the point where you stopped. The yield point has gone up, but there's less stretch left. That's how cold-worked bars are made.`],
["h",`How much energy can a bar take?`],
["v",`The area under the curve is the energy for each volume. Up to the yield point it's given back, and that's called resilience. The whole area up to the break is the toughness.`],
["b",`modulus of resilience = fy²/(2E)
mild steel: (250 N/mm²)²/(2 × 200 000 N/mm²) = 0.156 N/mm² = 0.156 MJ/m³
the unit fits, because N/mm² is the same as N·mm/mm³, energy for each volume`],
["b",`energy in a whole bar: U = P² L/(2 A E)
steel, 80 kN, 1000 mm², 1 m long: U = ((80 000 N)² × 1000 mm)/(2 × 1000 mm² × 200 000 N/mm²) = 16 000 N·mm = 16 J`],
["d",`This bar shows no clear point where it begins to yield. How do I know which number to use in design?`],
["v",`Agree on a small permanent stretch, 0.2 %. Draw a line from there, parallel to the first part. Where it meets the curve is the 0.2 % proof stress. For this bar it was 55 kN.`],
["b",`the bar of 10 mm has an area of (π/4) × (10 mm)² = 78.54 mm²
proof stress = load/area = (55 000 N)/(78.54 mm²) = 700 N/mm²`],
["v",`The testing machine showed 70 kN at the most, and 60 kN when the bar broke. By then it had become thinner in one place, only 8 mm, and there it has an area of (π/4) × 8² = 50.27 mm².`],
["b",`highest stress = (70 000 N)/(78.54 mm²) = 891 N/mm²`],
["b",`at the break, with the old area: (60 000 N)/(78.54 mm²) = 764 N/mm²`],
["b",`at the break, with the real area: (60 000 N)/(50.27 mm²) = 1194 N/mm²`],
["d",`So the steel was at its strongest just when it broke. The curve only falls because we keep dividing by an area that isn't there any more.`],
["v",`You can run this test yourself in the first part of [[stretch]]. Watch the waist and the two numbers. As soon as the waist forms, the stress with the old area falls, and the real one goes on rising. A real bar is pulled apart in [[W4A_fHOtwBk]].`],
["v",`Exactly. Engineers use the old area, because it's simple and on the safe side.`],
["s",`stretch`,`Our bar. First part: the test, with both ways to calculate the stress. Second part: a load that comes slowly, suddenly or from a height.`],
["y",`W4A_fHOtwBk`,`A mild steel bar pulled until it breaks (31 seconds).`],
["h",`Why does it matter how far a bar stretches?`],
["d",`The bracket of the awning was cast iron. It was thick, and still it failed. Was it weaker?`],
["v",`Not weaker. But it gave no warning. This steel bar became 30 % longer before it broke. Doors would have jammed and ceilings would have cracked, and people would have had time to leave. Cast iron stretches less than 1 %. It's there, and then it isn't.`],
["d",`Then for a place full of people I'd choose the one that stretches, even if it isn't the strongest.`],
["v",`That's a decision that has saved many lives. A material that stretches is called ductile, and one that doesn't is brittle.`],
["h",`What happens to the width?`],
["v",`When you pull a rubber band, it gets thinner. So does steel, only much less. The thinning divided by the stretching is Poisson's ratio, μ. For steel it's 0.3, and for concrete about 0.2.`],
["v",`With E and μ you can find the other two constants: G, which tells you how much it resists being pushed out of shape, and K, which tells you how much it resists being squeezed from all sides.`],
["b",`E = 2G(1 + μ) = 3K(1 − 2μ)`],
["b",`from these two: E = 9 K G/(3K + G)
μ = (3K − 2G)/(6K + 2G)`],
["b",`with G = 50 kN/mm² and K = 80 kN/mm²: E = (9 × 80 × 50)/(3 × 80 + 50) = 36 000/290 = 124 kN/mm²
μ = (3 × 80 − 2 × 50)/(6 × 80 + 2 × 50) = 140/580 = 0.24, a pure number`],
["t",`<table><caption>Poisson's ratio</caption><thead><tr><th>Material</th><th>μ</th></tr></thead><tbody><tr><td>Cork</td><td>0</td></tr><tr><td>Concrete</td><td>0.15 to 0.2</td></tr><tr><td>Cast iron</td><td>0.2 to 0.3</td></tr><tr><td>Steel</td><td>about 0.3</td></tr><tr><td>Aluminium, copper, brass</td><td>0.33 to 0.34</td></tr><tr><td>Rubber</td><td>nearly 0.5</td></tr></tbody></table>`],
["g",FIG.cube51,`A small cube pulled in the x-direction, and the same cube with stresses on all its sides.`],
["v",`What if it's pulled in all three directions? Look at the small cube in [[cube51]]. On the left only σ_x pulls, and the cube gets longer in x and thinner in y and z. On the right there are three stresses. Each pull stretches its own direction and thins the two others.`],
["b",`ε_x = [σ_x − μ (σ_y + σ_z)]/E, and the same for y and z`],
["b",`change of volume/volume = ε_x + ε_y + ε_z = (σ_x + σ_y + σ_z)(1 − 2μ)/E`],
["b",`with 40, −60 and 100 N/mm², E = 80 000 N/mm² and μ = 0.2: sum = 40 − 60 + 100 = 80 N/mm²
change of volume/volume = (80 N/mm² × (1 − 2 × 0.2))/(80 000 N/mm²) = 0.0006, a pure number`],
["b",`pressure p from all sides: change of volume/volume = p/K`],
["v",`Thin sheets have no stress across the sheet. That's plane stress. Long dams and tunnels can't stretch along their length. That's plane strain, and there the stress along the length isn't zero:`],
["b",`plane strain: σ_z = μ (σ_x + σ_y)`],
["d",`If μ were 0.5, the last bracket would be zero. What does that mean?`],
["v",`That K would have to be endless. The material couldn't be made smaller at all, only changed in shape. Rubber is close to that, and so is wet clay when it's loaded quickly.`],
["h",`Does it matter how fast the load comes?`],
["d",`The awning fell when someone jumped onto it. They weren't heavy.`],
["v",`Try it in the second part of [[stretch]]. Begin with the height 0 and then let it fall from higher and higher.`],
["v",`If you place a load slowly, the stress rises to P/A. If you put on the whole load at once, without dropping it, the bar first stretches twice as far and then swings back. For a moment the stress is double. If it falls from a height, it's far more.`],
["v",`The reason is the energy. The load P moves down by the stretch δ and does the work P δ. The bar can only store ½ σ A δ. Set both equal:`],
["b",`P δ = ½ σ A δ, so σ = 2P/A for a sudden load`],
["b",`falling from the height h: σ = (P/A)[1 + √(1 + 2 A E h/(P L))]
with h = 0 that's 2P/A again`],
["d",`So when a crane sets down a beam, how gently it's done matters as much as how heavy it is.`]
]);
NAGAR.sheet(5,1,[[`Stress and strain`,`σ = P/A<br>ε = (change in length)/length`],[`Hooke's law`,`σ = Eε, τ = Gγ`],[`Shear stress`,`τ = V/A`],[`Bulk modulus`,`K = E/[3 (1 − 2μ)]`],[`True stress and strain`,`σ_t = σ (1 + ε)<br>ε_t = ln(1 + ε)`],[`Elastic constants`,`E = 2G(1 + μ) = 3K(1 − 2μ) = 9KG/(3K + G)`],[`Poisson's ratio from K and G`,`μ = (3K − 2G)/(6K + 2G)`],[`Strain with three stresses`,`ε_x = [σ_x − μ (σ_y + σ_z)]/E`],[`Volumetric strain`,`ε_v = (σ_x + σ_y + σ_z)(1 − 2μ)/E`],[`Pressure from all sides`,`(change of volume)/volume = p/K`],[`Plane strain`,`σ_z = μ (σ_x + σ_y)`],[`Strain energy`,`pulled: U = σ² V/(2E)<br>sheared: U = τ² V/(2G)`],[`Modulus of resilience`,`fy²/(2E)`],[`Energy in a pulled bar`,`U = P² L/(2 A E)`],[`Sudden load`,`σ = 2P/A`],[`Impact`,`σ = (P/A)[1 + √(1 + 2AEh/PL)]`]],[`Stress and strain`,0,1,2,3,4,[0],`Elastic constants`,5,6,[1],`In three directions`,7,8,9,10,`Energy`,11,12,13,`Sudden loads`,14,15]);
NAGAR.scene(5,1,{
talk:[
["n",`An old testing machine still stands in the abandoned polytechnic. Deivyanshuu fixes a 10 mm steel bar in its jaws, cut from the same batch as the rod that held the fallen awning. The load climbs to 70 kN. A narrow waist forms in the bar. The load drops to 60 kN, and the bar breaks with a bang.`],
["d",`Bhagavān, something here doesn't make sense to me. At 70 kN the bar was still holding. It broke at 60 kN. How can it break under a smaller load than the one it had just carried?`],
["v",`Because the waist was much thinner than the bar you started with. Less steel was carrying the load. If you measure the waist, you'll find that each square millimetre was working harder at 60 kN than at 70 kN.`],
["d",`Then the load alone tells me nothing. I have to know how much steel is sharing it.`],
["v",`Yes. That is the idea of stress, and this whole act is built on it.`]
],
feeling:`<p>Stress is load divided by area, and strain is stretch divided by length. In the elastic part, stress is E times strain. A ductile bar stretches a lot and forms a waist before it breaks, and so it gives a warning. A brittle one gives none. A load put on suddenly causes twice the stress of one put on slowly.</p>`,
voice:{who:`The broken rod speaks`,text:`<p>I did not leave you without word,<br>I stretched a hand's width, slow and plain.<br>The iron bracket, no one heard,<br>it never told you of its pain.</p><p>So if you hang a roof on me,<br>then measure me as I was drawn.<br>And choose a steel that lets you see<br>before the night, and not at dawn.</p>`},
mistakes:[`People put in E as 110 instead of 110 000. One GPa is 1000 N/mm². Then the rod would become longer by three quarters of a metre, more than twice its own length.`,`People divide the load at the break by the old area and call it the true stress. The true stress always needs the area that's really there: 50.27 mm².`,`People start with E = 3K(1 − 2μ). But μ isn't known yet. First use the formula with K and G only.`,`People lose a minus. σ<sub>z</sub> is −100, so −μ × (−100) is plus 25. A pressure in z makes the block longer in x and y.`,`People take only the energy P × h of the fall. But the load goes down a little further while the rod stretches. That's where the 1 before the root and the 1 under it come from.`]
});
NAGAR.lesson(5,2,[
["h",`How much does a bar grow?`],
["b",`free growth = α L ΔT`],
["v",`α is the coefficient of expansion. For steel it's 12 × 10⁻⁶ for each degree, which means 12 mm for a kilometre of rail and one degree. This railing is 3 m long, and it got 40 °C hotter than on the winter day when it was welded.`],
["b",`growth = α L ΔT = 12 × 10⁻⁶ per °C × 3000 mm × 40 °C = 1.44 mm`],
["d",`A millimetre and a half. That hardly seems worth worrying about.`],
["v",`See what happens when you don't allow it. In [[thermal]] the upper bar is free and the lower one is held. The posts have to press the bar back by 1.44 mm. The strain is 1.44 mm divided by 3000 mm. Multiply by E, 200 000 N/mm².`],
["b",`σ = E α ΔT = 200 000 N/mm² × 12 × 10⁻⁶ per °C × 40 °C = 96 N/mm²`],
["g",FIG.thermal,`The same bar, free and held.`],
["v",`Change the temperature yourself in the first part of [[hotbar]]. The free bar grows and has no stress. The held one doesn't grow, and its stress rises with every degree.`],
["s",`hotbar`,`Heat and bars. First part: free or held. Second part: a rail with a gap of 8 mm. Third part: a steel and a brass tube under 1000 kN.`],
["d",`That's more than a third of what mild steel can take, from sunshine alone! And the length doesn't appear in it. So a short bar between two posts suffers just as much as a long one?`],
["v",`The stress is the same, yes. But a long thin bar bends out sideways under it, and a short thick one doesn't.`],
["h",`How large must a gap be?`],
["d",`Railway lines had gaps between the rails. How did they know how wide to make them?`],
["v",`If the gap is as large as the growth, there's no stress. If it's smaller, only the rest turns into stress. In the second part of [[hotbar]] you can see the moment when the gap closes.`],
["v",`Take a question from class. A rail of 32 m gets 56 °C hotter and has a gap of 8 mm. The question gives α = 11 × 10⁻⁶ per °C and E = 205 000 N/mm² for its steel.`],
["b",`growth = α ΔT L = 11 × 10⁻⁶ per °C × 56 °C × 32 000 mm = 19.7 mm`],
["b",`the part that finds no room = growth − gap = 19.7 mm − 8 mm = 11.7 mm
σ = E × (growth − gap)/L = 205 000 N/mm² × (11.7 mm)/(32 000 mm) = 75 N/mm²`],
["v",`If the bar has pieces of different thickness or metal, the force is the same in all of them. Only the stresses differ.`],
["b",`ΔT Σ(α L) − P Σ[L/(A E)] = gap`],
["v",`An example: 500 mm of a bar have 400 mm², and the next 800 mm have 600 mm². It's steel, held at both ends without a gap, and gets 15 °C hotter.`],
["b",`growth = 12 × 10⁻⁶ per °C × 1300 mm × 15 °C = 0.234 mm`],
["b",`Σ(L/A) = (500 mm)/(400 mm²) + (800 mm)/(600 mm²) = 2.583 per mm`],
["b",`P = growth × E/Σ(L/A) = (0.234 mm × 200 000 N/mm²)/(2.583 per mm) = 18 100 N = 18.1 kN`],
["b",`σ = P/A
thin part: (18 100 N)/(400 mm²) = 45 N/mm²
thick part: (18 100 N)/(600 mm²) = 30 N/mm²`],
["v",`When it gets colder, everything turns round, and the bar is pulled.`],
["d",`But the new lines have no gaps. They're welded for kilometres. Why don't they buckle?`],
["v",`They're stretched or heated when they're fixed, so that they're free of stress at a fairly high temperature. Then in summer they're pressed only a little. And heavy sleepers and stones hold them in line. When that fails, they do buckle. [[a5-rail-buckle]] shows such rails, and [[GxtX6y34BPM]] shows how it looks along a whole line.`],
["y",`GxtX6y34BPM`,`Railway track bent by the heat in Colorado (2 minutes).`],
["p",`a5-rail-buckle`,`Rails that were stopped from getting longer and bent out sideways.`],
["h",`What if two materials share a load?`],
["d",`Sometimes a steel tube is filled with concrete. If I press on it, how much goes into each of them?`],
["v",`You have two unknown forces, and balance gives you only one equation. The second comes from looking at how they move. They're between the same two plates, so they get shorter by the same amount.`],
["b",`P₁/(A₁E₁) = P₂/(A₂E₂) for equal lengths`],
["v",`So each one takes load in proportion to A × E. Take a steel tube of 170 mm outside and 150 mm inside. It stands in a brass tube of 190 and 170 mm, and 1000 kN press on both. Brass has E = 100 000 N/mm².`],
["b",`steel: A = (π/4) × ((170 mm)² − (150 mm)²) = 5027 mm²
A E = 5027 mm² × 200 000 N/mm² = 1.005 × 10⁹ N`],
["b",`brass: A = (π/4) × ((190 mm)² − (170 mm)²) = 5655 mm²
A E = 5655 mm² × 100 000 N/mm² = 0.565 × 10⁹ N`],
["b",`share of a part = its A E/sum of all A E
steel: 1.005/(1.005 + 0.565) = 0.64, so 0.64 × 1000 kN = 640 kN
brass: 1000 kN − 640 kN = 360 kN`],
["b",`for any number of parts: P_i = P A_i E_i/Σ(A E)
σ_i = P E_i/Σ(A E)
δ = P L/Σ(A E)`],
["v",`The third part of [[hotbar]] shows both tubes getting shorter together.`],
["d",`The brass has more area, but the steel takes more. So load doesn't go to the bigger part. It goes to the stiffer one.`],
["v",`Write that down somewhere. It's true for every structure with more supports than it needs, from this tube to a whole building.`],
["d",`And if a brass rod and a steel tube are joined at both ends and get hot?`],
["v",`Look at [[twobars52]]. Brass wants to grow more, and steel holds it back. So the brass is pressed and the steel is pulled, with the same force. No wall is needed for that.`],
["g",FIG.twobars52,`Two metals joined at the ends. The dashed lines show how long each would be alone.`],
["b",`P = (α₁ − α₂) ΔT/[1/(A₁E₁) + 1/(A₂E₂)]`],
["b",`from class: brass rod 25 mm in a steel tube 50/25 mm, 1.5 m, 70 °C hotter, α = 18.7 and 11.6 × 10⁻⁶, E = 100 and 200 kN/mm²`],
["b",`areas: brass (π/4) × (25 mm)² = 491 mm²
steel (π/4) × ((50 mm)² − (25 mm)²) = 1473 mm²`],
["b",`difference of the strains if both were free: (18.7 − 11.6) × 10⁻⁶ per °C × 70 °C = 0.000497`],
["b",`1/(A₁E₁) = 1/(491 mm² × 100 000 N/mm²) = 20.4 × 10⁻⁹ per N
1/(A₂E₂) = 1/(1473 mm² × 200 000 N/mm²) = 3.4 × 10⁻⁹ per N`],
["b",`P = 0.000497/((20.4 + 3.4) × 10⁻⁹ per N) = 20 900 N`],
["b",`brass: (20 900 N)/(491 mm²) = 42.6 N/mm², pressed
steel: (20 900 N)/(1473 mm²) = 14.2 N/mm², pulled`],
["b",`the steel grows by the heat: 11.6 × 10⁻⁶ per °C × 70 °C × 1500 mm = 1.218 mm
and by the pull: (14.2 N/mm² × 1500 mm)/(200 000 N/mm²) = 0.107 mm
together 1.218 + 0.107 = 1.32 mm, and the brass the same`],
["h",`What if the bar isn't equally thick?`],
["v",`If it changes in steps, find the stretch of each piece and add them. If it narrows evenly from one diameter to another:`],
["b",`δ = 4 P L/(π E d₁ d₂)`],
["b",`flat bar, thickness t, width from b₁ to b₂: δ = P L ln(b₂/b₁)/[E t (b₂ − b₁)]
steel, 60 kN, 600 mm long, 10 mm thick, from 60 mm to 40 mm wide: ln(60/40) = ln 1.5 = 0.405
δ = (60 000 N × 600 mm × 0.405)/(200 000 N/mm² × 10 mm × 20 mm) = 0.365 mm`],
["v",`If you take the average diameter instead, the answer comes out too small. If one end is twice as thick as the other, by a ninth.`],
["b",`error = [(d₂ − d₁)/(d₂ + d₁)]²`],
["v",`If there are loads along the bar, as in [[steps52]], cut it in every piece and see what it carries. Then add the stretches, with their signs.`],
["g",FIG.steps52,`A bar in three pieces. Below it the force in each piece, which you find by cutting it there.`],
["b",`δ = Σ P L/(A E), with E = 200 000 N/mm²
90 kN on 900 mm², 300 mm long: (90 000 N × 300 mm)/(900 mm² × 200 000 N/mm²) = 0.15 mm
20 kN on 500 mm², 150 mm long: (20 000 N × 150 mm)/(500 mm² × 200 000 N/mm²) = 0.03 mm
−30 kN on 600 mm², 200 mm long: (−30 000 N × 200 mm)/(600 mm² × 200 000 N/mm²) = −0.05 mm
together: 0.15 + 0.03 − 0.05 = 0.13 mm`],
["h",`And if both ends are held?`],
["v",`Then the whole length can't change. That's your second equation. For a load P at a from one end and b from the other:`],
["b",`R_A = P b/L
R_B = P a/L, for the same A and E all along`],
["v",`If there's a small gap at one end, the bar first closes the gap. So the sum isn't zero, but the gap.`],
["b",`from class: 1.8 m of 800 mm², 1.2 m of 400 mm², 150 kN where they meet, gap 2 mm:`],
["b",`stretch of the first part + stretch of the second = gap, E = 200 000 N/mm²
in N and mm: R × 1800/(800 E) + (R − 150 000) × 1200/(400 E) = 2
multiply by E: 2.25 R + 3 (R − 150 000) = 400 000
5.25 R = 850 000, so R = 161 900 N = 161.9 kN
at the other end: 161.9 kN − 150 kN = 11.9 kN`],
["d",`And a long rope hanging from the top of a well? It carries only itself.`],
["v",`Then the top carries everything and the bottom nothing. On average it's half. So it stretches half as much as it would if its whole weight hung at its end.`],
["b",`own weight: δ = γ L²/(2E) = W L/(2 A E)
a cone hanging from its wide end: γ L²/(6E)`],
["b",`copper wire, 30 m long, γ = 89.2 kN/m³ = 89.2 × 10⁻⁶ N/mm³, E = 90 000 N/mm²
δ = (89.2 × 10⁻⁶ N/mm³ × (30 000 mm)²)/(2 × 90 000 N/mm²) = 0.45 mm`],
["v",`The thickness isn't in it. A thick rope and a thin one stretch by the same amount.`]
]);
NAGAR.sheet(5,2,[[`Axial deformation`,`δ = PL/AE`],[`Pieces in a row`,`δ = Σ[P L/(A E)]`],[`Circular taper`,`δ = 4PL/(πE d₁d₂)`],[`Flat bar that gets wider`,`δ = P L ln(b₂/b₁)/[E t (b₂ − b₁)]`],[`Taper taken as average, error`,`[(d₂ − d₁)/(d₂ + d₁)]²`],[`Self weight`,`bar: δ = γ L²/(2E)<br>cone: δ = γ L²/(6E)`],[`Uniform strength`,`A = A₀ e^(γx/σ)`],[`Composite bar`,`P_i = P A_i E_i/Σ(A E)<br>σ_i = P E_i/Σ(A E)<br>δ = P L/Σ(A E)`],[`Two materials side by side`,`σ₁/σ₂ = E₁/E₂`],[`Bar held at both ends`,`R_A = P b/L<br>R_B = P a/L`],[`Free growth`,`α L ΔT`],[`Thermal stress`,`held tight: σ = E α ΔT<br>with a gap Δ: σ = E (α ΔT L − Δ)/L`],[`Gap`,`ΔT Σ(α L) − P Σ[L/(A E)] = gap`],[`Heat, held in more directions`,`two: σ = E α ΔT/(1 − μ)<br>three: σ = E α ΔT/(1 − 2μ)`],[`Two metals joined, heat`,`P = (α₁ − α₂) ΔT/[1/(A₁E₁) + 1/(A₂E₂)]`]],[`How much a bar stretches`,0,1,2,3,4,5,6,`Two materials together`,7,8,9,`Heat`,10,11,12,13,14]);
NAGAR.scene(5,2,{
talk:[
["n",`It's May. The steel railing of a verandah has bowed out like a drawn bow. Its paint has cracked where it's welded to the posts.`],
["d",`Bhagavān, nobody has touched this railing, and it carries nothing. Yet it's bent as if someone had pressed it from both ends. Where did the force come from?`],
["v",`From the heat. The bar wanted to get longer, and the two posts didn't let it. So the posts pressed on the bar, just as if you had pushed it with your hands.`],
["d",`So if one end had been left loose, nothing would have happened?`],
["v",`Nothing at all. It would be a little longer in May and a little shorter in January.`]
],
feeling:`<p>A bar that is free to grow in the heat feels no stress. If it's held, the stress is EαΔT, whatever its length. A gap takes away as much stress as the growth that it allows. When two materials share a load, the stiffer one takes more, in proportion to A × E.</p>`,
voice:{who:`The railing speaks`,text:`<p>They welded me one winter day<br>as tight as any bow is strung.<br>Then May came by and had its say<br>and I bent out, for I was young</p><p>and wished to grow a finger's breadth.<br>They would not give me even that.<br>One open end, one slotted depth,<br>and I'd have stayed as straight as slat.</p>`},
mistakes:[`People leave the load in kN. Then the stretch comes out a thousand times too small.`,`People put in the average diameter twice, 30 × 30 = 900. The formula needs 40 × 20 = 800.`,`People share the load like the areas. Then the brass would get 529 kN, but its stiffness gives it only 360.`,`People forget the gap, or they divide by it. The strain is the missing growth divided by the length of the rail.`,`People use EαΔT = 96 N/mm². That's right only if nothing gives way.`,`People raise the stress by 20 % instead of the stretch. Read carefully what the question wants.`]
});
NAGAR.lesson(5,3,[
["h",`How do I draw the diagrams quickly?`],
["v",`Walk along the beam from the left and remember two rules. The shear force changes by the load you pass. The bending moment changes by the area of the shear diagram that you pass.`],
["b",`dV/dx = −w
dM/dx = V`],
["v",`You find these shapes in [[shapes]]. Read each column from the top: first the beam with its load, then its shear force, then its bending moment.`],
["g",FIG.shapes,`Shear force and bending moment diagrams for the usual loads. What each kind of load does to the two diagrams.`],
["d",`So where there's no load, the shear stays the same and the moment is a straight line. With an even load, the shear is a slope and the moment is a curve.`],
["v",`Yes. And a load at one point makes the shear jump. With these few shapes you can draw almost every diagram by eye, and calculate only the values at the corners.`],
["t",`<table><caption>Results to know</caption><thead><tr><th>Beam and load</th><th>Largest V</th><th>Largest M</th></tr></thead><tbody><tr><td>Two supports, W at a from one end, b from the other</td><td>W b/L or W a/L</td><td>W a b/L, under the load</td></tr><tr><td>Two supports, w on every metre</td><td>w L/2</td><td>w L²/8</td></tr><tr><td>Two supports, from 0 to w</td><td>w L/3</td><td>w L²/(9√3), at 0.577 L from the thin end</td></tr><tr><td>Cantilever, W at the tip</td><td>W</td><td>W L</td></tr><tr><td>Cantilever, w on every metre</td><td>w L</td><td>w L²/2</td></tr><tr><td>Cantilever, w at the wall, 0 at the tip</td><td>w L/2</td><td>w L²/6</td></tr><tr><td>Cantilever, 0 at the wall, w at the tip</td><td>w L/2</td><td>w L²/3</td></tr></tbody></table>`],
["v",`You can also go backwards. If you only have the moment diagram, its slope is V, and the slope of V is the load. A jump in V is a load at a point, and a jump in M is a turning load.`],
["h",`Where does a balcony suffer most?`],
["v",`Here's a beam of 6 m on two supports that are 3 m apart. It sticks out 2 m on the left and 1 m on the right, and carries 100 kN on every metre.`],
["b",`whole load = 100 kN/m × 6 m = 600 kN, and its middle lies 1 m to the right of B`],
["b",`moments about B: RC × 3 m = 600 kN × 1 m, so RC = 200 kN
RB = 600 kN − 200 kN = 400 kN`],
["b",`at B, 2 m stick out: MB = −(100 kN/m × (2 m)²)/2 = −200 kN·m
at C, 1 m sticks out: MC = −(100 kN/m × (1 m)²)/2 = −50 kN·m`],
["g",FIG.overhang,`Bending moment diagram of an overhanging beam. The moment never becomes positive. The whole beam is bent the balcony way.`],
["v",`Now look at [[overhang]]. In these notes the moment is always drawn on the side that's pulled. Over the supports the top is pulled, so the curve lies above the line.`],
["v",`You can walk along this beam in the first part of [[walkbeam]]. Watch the shear jump at each support and the moment turn there.`],
["s",`walkbeam`,`First part: a walk along our beam with both diagrams. Second part: a beam of 6 m whose supports you can move.`],
["d",`The largest moment is over a support, not in the span! If I had only looked at the middle, I'd have found nothing.`],
["v",`That's the trap. Always compare the peak in the span with the values over the supports.`],
["d",`The minus sign means that the top is pulled?`],
["v",`Yes. This is hogging. The steel has to be at the top there.`],
["h",`Can I choose where to put the supports?`],
["d",`If overhangs reduce the moment in the middle, then a little overhang must be good for a beam.`],
["v",`It is. Try it in the second part of [[walkbeam]]. Move the supports until the moments over them and in the middle are equal. If the overhang is too short, the middle suffers. If it's too long, the supports suffer. In between they're equal, and that's the best place.`],
["v",`Call the overhang a and the part between the supports b. Set the two moments equal:`],
["b",`middle: w (b² − 4a²)/8
support: w a²/2
equal if b² − 4a² = 4a², so b = 2.83 a
overhang as a share of the whole length: a/(b + 2a) = 1/4.83 = 0.207
the middle is zero if b = 2a`],
["d",`So for a bench 2 m long, the legs should be 41 cm from each end. That's about where carpenters put them!`],
["h",`What if the load isn't even?`],
["v",`A ridge beam of 6 m carries a sloping roof. The load is zero at A and grows to 30 kN/m at B. The whole load is a triangle of 90 kN, and it acts at two thirds of the way.`],
["b",`whole load = ½ × 30 kN/m × 6 m = 90 kN
RA = (90 kN)/3 = 30 kN, a third at the thin end
RB = 90 kN × 2/3 = 60 kN`],
["g",FIG.tri53,`Shear force and bending moment diagram of the ridge beam. The peak lies where the shear is zero.`],
["v",`At the distance x the load has grown to w x/L. So the load to the left of x is a small triangle, w x²/(2L). The shear is zero where this has used up R_A:`],
["b",`w x²/(2L) = w L/6, so x = L/√3 = (6 m)/√3 = 3.464 m`],
["b",`small triangle = w x²/(2L) = (30 kN/m × (3.464 m)²)/(2 × 6 m) = 30 kN, just as much as R_A`],
["b",`M = R_A x − (small triangle) × x/3
= 30 kN × 3.464 m − 30 kN × (3.464 m)/3 = 103.9 − 34.6 = 69.28 kN·m
in short: M = w L²/(9√3)`],
["d",`The load is all on the right side, but the largest moment is only 46 cm from the middle.`],
["v",`Yes. Moments are much less one-sided than loads. If you have to guess, guess near the middle.`],
["h",`What does a twist do to a beam?`],
["d",`A machine sits on a beam and only turns it, without pressing down. What do the diagrams look like then?`],
["v",`The two supports have to form a couple against it, one up and one down. For 30 kN·m on a 6 m beam, each is 30 kN·m divided by 6 m, which is 5 kN. So the shear is 5 kN everywhere. The moment jumps by 30 kN·m at the place where the machine stands.`],
["d",`What is the point called where the moment changes from plus to minus?`],
["v",`The point of contraflexure. There the beam has no bending at all. It's a good place for a joint. And in concrete, it tells you where the steel may go from the bottom to the top.`]
]);
NAGAR.sheet(5,3,[[`Load–shear–moment`,`dV/dx = −w, dM/dx = V`],[`Two supports, W in the middle`,`M = W L/4`],[`Two supports, w on every metre`,`V = w L/2<br>M = w L²/8`],[`Two supports, W at a and b`,`R_A = W b/L<br>M = W a b/L`],[`Two supports, load from 0 to w`,`R = w L/6 and w L/3<br>M = w L²/(9√3) at L/√3 from the thin end`],[`Two supports, turning load M₀`,`V = M₀/L`],[`Equal overhangs`,`a = s/(2√2), s between the supports`],[`Cantilever`,`W at the tip: V = W, M = W L<br>w on every metre: V = w L, M = w L²/2`],[`Cantilever, w at the wall, 0 at the tip`,`V = w L/2<br>M = w L²/6`],[`Cantilever, 0 at the wall, w at the tip`,`V = w L/2<br>M = w L²/3`]],[`Rules`,0,`On two supports`,1,2,3,4,5,6,`Cantilever`,7,8,9,`All together`,[0]]);
NAGAR.scene(5,3,{
talk:[
["n",`In the school, a thin crack climbs from the underside of the lintel above the classroom door. Across the lane, a balcony has cracked too, but on its top side.`],
["d",`Bhagavān, both of them carry their load from above, spread over their whole length. Why has one cracked below and the other above?`],
["v",`Because they're held differently. The lintel rests on a wall at each end, so it sags. The balcony is held at one end only, so it droops over the wall.`],
["d",`So if a builder just copies the steel from a lintel into a balcony...`],
["v",`Then the steel is on the wrong side, and that's what they did here. We cut beams open in [[1.5#What is inside a beam?|chapter 1.5]]. Now we'll learn to see quickly, for any beam, where it's pulled and how much.`]
],
feeling:`<p>Going along a beam, the shear changes by the load and the moment changes by the area under the shear diagram. The largest moment is where the shear is zero, or over a support. Beams on two supports sag and are pulled at the bottom. Balconies hog and are pulled at the top, so their steel belongs there.</p>`,
voice:{who:`The lintel speaks`,text:`<p>I rest on walls at left and right,<br>the bricks come down, my middle gives.<br>Below I'm pulled, above I'm tight,<br>and by that rule each lintel lives.</p><p>My cousin on the other wall<br>hangs out in air, held by one hand.<br>For her the top is pulled, not all<br>alike. I hope you understand.</p>`},
mistakes:[`People calculate the moment where V = 0, find 0 and stop. That's only the peak in the span. Compare it with the moments over the supports.`,`People put the peak in the middle (3 m) or at the centre of the load (4 m). It's where the shear is zero, and you have to calculate that.`,`People draw a jump in the shear diagram. But no force presses there, so the shear can't change.`,`People see that 71 is larger than 40, design for it and leave the top without steel. Over B the beam then cracks from above, like the balcony at the start.`]
});
NAGAR.lesson(5,4,[
["h",`How is the stress spread over the height?`],
["v",`When a beam bends, the top gets shorter and the bottom gets longer. In between there is one layer that keeps its length. It's called the neutral axis. The farther a fibre is from it, the more it's stretched or squeezed.`],
["g",FIG.bendstress,`Bending stress distribution. A beam that sags, and the stress over its height in the middle.`],
["v",`This is the bending stress distribution. The stress σ runs sideways and the height y upwards. It's a straight line, zero at the neutral axis.`],
["d",`And since stress is E times strain, the stress also grows evenly from zero at the neutral axis.`],
["v",`Yes. In the first part of [[fibres]] you can load the timber beam that comes next. Watch the two triangles of stress grow with the load.`],
["s",`fibres`,`First part: our timber beam under a growing load. Second part: the same plank lying flat and standing up.`],
["v",`If you add up all these small pulls and pushes, each with its distance, they must be equal to the bending moment. That gives the bending formula:`],
["b",`σ/y = M/I = E/R`],
["v",`y is the distance from the neutral axis, I is the moment of inertia from [[1.8#How do I measure the way a shape resists bending?|chapter 1.8]], and R is the radius of the curve that the beam bends into.`],
["h",`How do I use it?`],
["v",`A timber beam is 300 mm wide and 400 mm deep. It spans 6 m and carries 8 kN on every metre. What's the stress 100 mm above the neutral axis?`],
["b",`M = w L²/8 = (8 kN/m × (6 m)²)/8 = 36 kN·m = 36 × 10⁶ N·mm
I = b d³/12 = (300 mm × (400 mm)³)/12 = 1.6 × 10⁹ mm⁴`],
["b",`σ = M y/I = (36 × 10⁶ N·mm × 100 mm)/(1.6 × 10⁹ mm⁴) = 2.25 N/mm²`],
["d",`And at the bottom it's twice as far, so 4.5 N/mm². Most of the time I only need that largest value, don't I?`],
["v",`Right. So we put I and the largest y together in one number, the section modulus Z.`],
["b",`σmax = M/Z
Z = b d²/6 for a rectangle`],
["b",`circle: π d³/32
triangle: b d²/24
I or box: (B D³ − b d³)/(6 D)`],
["v",`The greatest moment that a section may carry is the allowed stress times Z. That's its moment of resistance.`],
["v",`And how hard is a part of the section pressed? Take the average stress on that part times its area.`],
["b",`beam of 200 × 400 mm with 80 kN·m: Z = (200 mm × (400 mm)²)/6 = 5.33 × 10⁶ mm³
at the top: σ = M/Z = (80 × 10⁶ N·mm)/(5.33 × 10⁶ mm³) = 15 N/mm²
halfway to the axis: 7.5 N/mm²`],
["b",`the top quarter is 200 mm wide and 100 mm high
average stress = (15 + 7.5)/2 = 11.25 N/mm²
force = 11.25 N/mm² × 200 mm × 100 mm = 225 000 N = 225 kN`],
["h",`Wider or deeper?`],
["d",`In Z, the width counts once and the depth counts twice. So if I double the width, the stress is halved. If I double the depth, it becomes a quarter.`],
["v",`And the beam bends only an eighth as much, because I grows with d³. But then the beam also has twice as much material. Compare two beams with the same material in [[widerdeeper]].`],
["g",FIG.widerdeeper,`The same amount of material, used in two ways.`],
["v",`The left beam is 2b wide and d deep, the right one b wide and 2d deep. The right one is 2 times as strong and 4 times as stiff, and it costs the same. This is why beams stand upright. The second part of [[fibres]] shows it with a plank under your feet.`],
["h",`Which beam do I cut out of a log?`],
["v",`The largest square isn't the strongest. Wide costs you depth. You see it on the left of [[log54]]. The corners touch the bark, so b² + d² = D². Put this into Z and look for the largest value:`],
["b",`Z = b d²/6 = b (D² − b²)/6
dZ/db = (D² − 3b²)/6 = 0`],
["v",`So the best beam from a log of the diameter D is:`],
["b",`b = D/√3 = 0.577 D
d = √(2/3) D = 0.816 D`],
["g",FIG.log54,`The strongest beam from a round log, and a square lying on its side and on its corner.`],
["v",`On the right of [[log54]] there's a square bar. It's 1.18 times as strong as a round one with the same area. But if you stand it on its corner, it loses 29 %, because the outermost fibre is further away.`],
["h",`Must a beam be equally deep everywhere?`],
["v",`No. Where the moment is small, it can be thinner. Then every place is stressed equally.`],
["b",`allowed stress f = 6M/(b d²) → d = √[6M/(b f)] at every place`],
["t",`<table><caption>The depth, if the width stays the same</caption><thead><tr><th>Beam</th><th>Depth grows with</th></tr></thead><tbody><tr><td>Load at the tip of a cantilever</td><td>√x from the tip</td></tr><tr><td>Load on every metre of a cantilever</td><td>x</td></tr><tr><td>Load in the middle, two supports</td><td>√x from the support</td></tr></tbody></table>`],
["b",`8 m span, 200 kN in the middle, so each support carries 100 kN
at 2 m: M = 100 kN × 2 m = 200 kN·m
300 mm wide, allowed 25 N/mm²: d = √[(6 × 200 × 10⁶ N·mm)/(300 mm × 25 N/mm²)] = 400 mm`],
["h",`How round does it bend?`],
["b",`R = E I/M
steel, 40 kN·m, I = 10⁸ mm⁴: R = (200 000 N/mm² × 10⁸ mm⁴)/(40 × 10⁶ N·mm) = 500 000 mm = 500 m`],
["b",`steel ruler, 0.625 mm thick, bent to R = 239 mm: y = half of the thickness = 0.3125 mm
σ = E y/R = (200 000 N/mm² × 0.3125 mm)/(239 mm) = 262 N/mm²`],
["d",`Then who decides how deep a beam can be?`],
["v",`The architect, usually, who wants more headroom. You'll have that argument many times.`],
["h",`How much can a beam carry?`],
["v",`A beam 200 mm wide and 300 mm deep may be stressed up to 4 N/mm². It's 4 m long.`],
["b",`Z = b d²/6 = (200 mm × (300 mm)²)/6 = 3 × 10⁶ mm³
M = σ Z = 4 N/mm² × 3 × 10⁶ mm³ = 12 × 10⁶ N·mm = 12 kN·m`],
["b",`on two supports M = w L²/8, so w = 8 M/L² = (8 × 12 kN·m)/(4 m)² = 6 kN/m
as a cantilever M = w L²/2, so w = 2 M/L² = (2 × 12 kN·m)/(4 m)² = 1.5 kN/m`],
["v",`If the section isn't the same above and below, or the material isn't equally strong both ways, check both edges. [[tee54]] shows such a beam from class, a T with the sizes 100 × 25 and 12 × 125 mm.`],
["g",FIG.tee54,`Bending stress distribution in a T-section. The bottom edge is much further from the neutral axis than the top.`],
["v",`First its neutral axis. Take the moments of the two areas about the top:`],
["b",`flange: 100 mm × 25 mm = 2500 mm², its middle 12.5 mm from the top
web: 12 mm × 125 mm = 1500 mm², its middle 25 + 62.5 = 87.5 mm from the top`],
["b",`neutral axis = (2500 mm² × 12.5 mm + 1500 mm² × 87.5 mm)/(2500 mm² + 1500 mm²) = 40.6 mm from the top`],
["v",`From the axis, the flange's middle is 40.6 − 12.5 = 28.1 mm away and the web's 87.5 − 40.6 = 46.9 mm. Each part brings its own I and its area times the square of this distance:`],
["b",`flange: (100 mm × (25 mm)³)/12 + 2500 mm² × (28.1 mm)² = 2.10 × 10⁶ mm⁴
web: (12 mm × (125 mm)³)/12 + 1500 mm² × (46.9 mm)² = 5.25 × 10⁶ mm⁴
I = 7.36 × 10⁶ mm⁴`],
["v",`The beam spans 5 m. It may be pressed with 80 N/mm² and pulled with 160 N/mm².`],
["b",`M = σ I/y at each edge, y = 40.6 mm to the top and 150 − 40.6 = 109.4 mm to the bottom
top: M = (80 N/mm² × 7.36 × 10⁶ mm⁴)/(40.6 mm) = 14.5 × 10⁶ N·mm = 14.5 kN·m
bottom: M = (160 N/mm² × 7.36 × 10⁶ mm⁴)/(109.4 mm) = 10.8 × 10⁶ N·mm = 10.8 kN·m
the smaller one counts: w = 8 M/L² = (8 × 10.8 kN·m)/(5 m)² = 3.44 kN/m`],
["t",`<table><caption>Weight for the same strength</caption><thead><tr><th>Section</th><th>Compared with a square</th></tr></thead><tbody><tr><td>Round</td><td>1.12</td></tr><tr><td>Twice as deep as wide</td><td>0.79</td></tr></tbody></table>`],
["h",`Where should the material be?`],
["d",`Near the neutral axis the stress is almost zero. So the material there hardly works. Could I leave it out?`],
["v",`You've just designed a steel I-beam. Two thick flanges far apart, and a thin web to keep them apart. For the same weight it's several times as strong as a rectangle.`],
["h",`Can this classroom beam be saved?`],
["d",`It has to carry twice what it was made for. We can't make it deeper without breaking the wall.`],
["v",`You could bolt a steel plate on each side, as in [[flitch54]]. Steel is stiffer, so it takes more of the load. If steel is 20 times as stiff as timber, then 1 mm of steel works like 20 mm of timber.`],
["g",FIG.flitch54,`Timber beam with two steel plates. Right the same beam as if it were timber only, and the stress in both materials at the edge.`],
["b",`2 plates of 10 mm = 20 mm of steel, which work like 20 × 20 mm = 400 mm of timber
width in timber = 150 mm + 400 mm = 550 mm`],
["b",`Z = b d²/6 = (550 mm × (300 mm)²)/6 = 8.25 × 10⁶ mm³
the timber may have 7.5 N/mm²: M = σ Z = 7.5 N/mm² × 8.25 × 10⁶ mm³ = 61.9 × 10⁶ N·mm = 61.9 kN·m`],
["d",`Why 7.5 N/mm²? You said that timber can take 8 N/mm².`],
["v",`Check the steel next to it. It has 20 times the stress of the timber. At 8 N/mm² that would be 160 N/mm², and the steel may have only 150 N/mm². So the steel decides, and the timber only reaches 7.5 N/mm². With two materials, always check both.`]
]);
NAGAR.sheet(5,4,[[`Flexure formula`,`M/I = σ/y = E/R`],[`Section modulus`,`Z = I/y_max<br>rectangle: b d²/6<br>circle: π d³/32<br>hollow circle: π (D⁴ − d⁴)/(32D)`],[`Moment of resistance`,`M = σ Z`],[`Curvature stress`,`σ = Ey/R`],[`Radius of the bend`,`R = E I/M`],[`Bending about both axes`,`σ = M_u v/I_u + M_v u/I_v`],[`Strongest beam from a log`,`b = D/√3<br>d = √(2/3) D`],[`Beam of even strength`,`d = √[6M/(b f)]`],[`Flitched beam`,`m = E_s/E_t, σ_s = m σ_t`],[`Plastic moment`,`M_p = f_y Z_p<br>S = Z_p/Z`],[`Concrete cracks in bending (IS 456)`,`f_cr = 0.7 √f_ck`,`f_ck and f_cr in N/mm²`]],[`Bending`,0,1,2,3,4,5,`Shapes`,6,7,[0],[1],`Two materials, and beyond the elastic limit`,8,9,`By the code`,10]);
NAGAR.scene(5,4,{
talk:[
["n",`In the classroom, one beam has an upright crack in the middle, on its underside. Above it there's another storey that was never in the drawing.`],
["d",`Bhagavān, I know now that the bottom is pulled and that the middle suffers most. But how much is it pulled? Without a number I can't say whether this beam is close to failing or far from it.`],
["v",`That's the right next step. You know the moment. Now we turn it into a stress at each height of the beam.`],
["d",`And then I could tell what would help more, making it wider or making it deeper?`],
["v",`Yes. And the answer will surprise the people who built this one.`]
],
feeling:`<p>In a bent beam, the stress is zero at the neutral axis and grows evenly towards the top and bottom. The largest stress is M/Z, and for a rectangle Z is bd²/6. Depth counts twice, so a deep beam is far better than a wide one. Material near the middle does little, and that is why steel beams are I-shaped.</p>`,
voice:{who:`The bottom fibre speaks`,text:`<p>The ones on top are squeezed and sore,<br>the ones between us sleep all day.<br>But I am stretched, and stretched the more<br>with every floor you put my way.</p><p>You cannot see me from the hall,<br>I'm on the side that no one knows.<br>So make me deep, if that is all<br>you'll ever do for me, and close.</p>`},
mistakes:[`People take y from the top: 150 mm in (b). But y is the distance from the neutral axis, 200 − 150 = 50 mm. Look at [[bendstress]].`,`People use I instead of Z. I has mm⁴, Z has mm³. If you write down the units, you notice it at once.`,`People take M = WL/4 for one load in the middle. Here two loads stand 2 m from the ends, and between them the moment is constant.`,`People forget to change cm⁴ into mm⁴. 1 cm = 10 mm, so 1 cm⁴ = 10⁴ mm⁴, and 300 cm⁴ = 3 × 10⁶ mm⁴.`,`People stop at 8 N/mm² in the timber and get 66 kN·m. Then the steel is overloaded. With two materials, check both.`,`People take the whole 20 mm for y. The neutral axis lies in the middle of the bar, so y is 10 mm.`]
});
NAGAR.lesson(5,5,[
["h",`What slides inside a beam?`],
["v",`Put ten thin planks on top of each other and bend the pile. Look at the ends, on the left of [[planks]]. Each plank has slid a little over the one below it. Now glue them together and bend them again.`],
["g",FIG.planks,`A loose pile and a glued beam under the same load.`],
["d",`The glued one is much stiffer. And the glue has to stop all that sliding. So in a solid beam, the wood itself is the glue!`],
["v",`That's a very good way to say it. The stress in this glue is the shear stress.`],
["v",`Load both piles in the first part of [[plies]] and look at their ends. In the loose pile you see the steps. In the glued one there are none, but the glue is stressed.`],
["s",`plies`,`First part: the planks, loose and glued. Second part: a channel with a load that you can move sideways.`],
["h",`Where is it largest?`],
["v",`Ask how much has to be held back. At the top surface there's nothing above that could slide, so it's zero. The closer you come to the middle, the more is above, all being pushed the same way. At the neutral axis it's the most.`],
["b",`τ = V Q/(I b)`],
["g",FIG.q55,`How to find Q. The area above the cut is shaded, ȳ is the distance of its centre from the neutral axis.`],
["v",`V is the shear force. I is the second moment of the whole section. Q is the area beyond the layer you're looking at, times the distance of its centroid from the neutral axis. b is the width at that layer. [[q55]] shows how you find it: cut the section at the layer, shade everything above the cut, and multiply this area by ȳ.`],
["d",`So it's just the opposite of bending. Where one is zero, the other is largest.`],
["v",`Yes. Compare five sections in [[shear55]]. For a rectangle, the largest value is one and a half times the average, and for a circle it's 4/3.`],
["g",FIG.shear55,`Shear stress over the height of five sections.`],
["t",`<table><caption>Shear stress at the distance y from the neutral axis</caption><thead><tr><th>Section</th><th>Formula</th><th>Largest</th></tr></thead><tbody><tr><td>Rectangle</td><td>6V (d²/4 − y²)/(b d³)</td><td>1.5 times the average, in the middle</td></tr><tr><td>Circle</td><td>V (R² − y²)/(3I)</td><td>4/3, in the middle</td></tr><tr><td>Triangle</td><td>12 V x (h − x)/(b h³), x from the top</td><td>1.5 at half the height, and 4/3 at the neutral axis</td></tr></tbody></table>`],
["v",`In a rectangle, the stress is just the average at 0.289 d from the middle.`],
["b",`with V = 50 kN on a beam of 100 × 250 mm: τ_max = 1.5 V/(b d) = (1.5 × 50 000 N)/(100 mm × 250 mm) = 3 N/mm²`],
["h",`Who carries the shear in an I-beam?`],
["d",`In an I-beam the width suddenly changes from the flange to the web. Does the stress jump there?`],
["v",`It does. Q is the same just above and just below, but b drops from 150 to 10 mm. So the stress becomes 15 times larger.`],
["g",FIG.ishear,`Shear stress over the height of the I-beam of the stair landing, with a shear force of 100 kN.`],
["v",`This is the shear stress distribution. τ runs sideways, the height upwards. It jumps where the wide flange meets the thin web.`],
["d",`The flanges have almost nothing. So the web carries nearly all of it.`],
["v",`93.5 % here. So each part has its own job. The flanges take the bending, and the web takes the shear. That's why the steel code calculates shear with the web alone.`],
["v",`Now the T from [[q55]], with 100 × 30 mm on a web of 30 × 120 mm and a shear force of 50 kN. First the neutral axis, with moments about the top:`],
["b",`flange: 100 mm × 30 mm = 3000 mm², its middle 15 mm from the top
web: 30 mm × 120 mm = 3600 mm², its middle 90 mm from the top`],
["b",`neutral axis = (3000 mm² × 15 mm + 3600 mm² × 90 mm)/(6600 mm²) = 55.9 mm from the top`],
["b",`flange: (100 mm × (30 mm)³)/12 + 3000 mm² × (40.9 mm)² = 5.24 × 10⁶ mm⁴
web: (30 mm × (120 mm)³)/12 + 3600 mm² × (34.1 mm)² = 8.51 × 10⁶ mm⁴
I = 13.75 × 10⁶ mm⁴`],
["b",`τ = V Q/(I b), Q = area above the cut × distance of its centre from the axis
lower edge of the flange, b = 100 mm: Q = 3000 mm² × 40.9 mm = 122 700 mm³
τ = (50 000 N × 122 700 mm³)/(13.75 × 10⁶ mm⁴ × 100 mm) = 4.46 N/mm²`],
["b",`upper edge of the web, only the width changes to 30 mm: τ = 4.46 N/mm² × (100 mm)/(30 mm) = 14.9 N/mm²`],
["b",`neutral axis, with 25.9 mm of the web above it: Q = 122 700 mm³ + (30 mm × (25.9 mm)²)/2 = 132 800 mm³
τ = (50 000 N × 132 800 mm³)/(13.75 × 10⁶ mm⁴ × 30 mm) = 16.1 N/mm²`],
["d",`Then when is shear really a danger? Most beams are designed for bending.`],
["v",`In short beams with heavy loads. And in timber, because wood splits easily along its grain. And in concrete near the supports, as in the school.`],
["h",`Why did the channel twist?`],
["d",`The tank presses exactly above the centroid of the channel. That should be the fairest place.`],
["v",`It would be if the section were the same on both sides. Follow the shear in [[shearcentre]]. It flows down the web, and along the two flanges, in opposite directions. These two flows in the flanges form a couple, and it turns the channel.`],
["g",FIG.shearcentre,`Shear flow and shear centre. The shear flows in along the top flange, down the web and out along the bottom flange.`],
["v",`You can cancel this couple by moving the load to the other side of the web. There is one point where they balance. It's called the shear centre. For this channel it's 30.5 mm outside the web.`],
["v",`The channel is 180 mm deep, its flanges are 80 mm wide, and all plates are 8 mm thick. So the middle lines of the flanges are h = 172 mm apart, and I is 12.41 × 10⁶ mm⁴.`],
["v",`Along a flange, the flow τ t grows evenly from zero at the tip. At the web Q is t b × h/2. The force F in the flange is the average flow times its width:`],
["b",`flow at the web = V Q/I = V t b h/(2I)
F = ½ × V t b h/(2I) × b = V t b² h/(4I)`],
["v",`The two forces F are h apart, so they turn the channel with F h. The load V, at the distance e behind the web, must turn it back with V e:`],
["b",`V e = F h, so e = t b² h²/(4I)
e = (8 mm × (80 mm)² × (172 mm)²)/(4 × 12.41 × 10⁶ mm⁴) = 30.5 mm`],
["d",`But there's no steel there. How can I put a load on a place where there's nothing?`],
["v",`You fix a small bracket to the back of the web. Or you do what most people do and put two channels back to back. Then the two twists cancel.`],
["v",`Try it in the second part of [[plies]]. Move the load to the left until the channel stops twisting. In [[WsExjA4LnMg]] somebody does the same with a real channel.`],
["y",`WsExjA4LnMg`,`The shear centre of a channel, found in a laboratory (4 minutes).`],
["t",`<table><caption>Where the shear centre lies</caption><thead><tr><th>Section</th><th>Place</th></tr></thead><tbody><tr><td>Two lines of symmetry: rectangle, circle, I</td><td>at the centroid</td></tr><tr><td>T, or angle</td><td>where the middle lines of the two legs meet</td></tr><tr><td>Half ring of radius R</td><td>4R/π = 1.27 R from the centre</td></tr><tr><td>Ring, cut open at one place</td><td>2R from the centre, on the side away from the cut</td></tr></tbody></table>`]
]);
NAGAR.sheet(5,5,[[`Shear stress`,`τ = VQ/(Ib)`],[`Rectangle`,`τ = 1.5 τ_avg(1 − 4y²/d²)`],[`Circle`,`τ = V (R² − y²)/(3I)<br>largest: (4/3) V/A`],[`Triangle, x from the top`,`τ = 12 V x (h − x)/(b h³)<br>largest 1.5 V/A at half the height, 4/3 V/A at the neutral axis`],[`Shear flow`,`q = VQ/I`],[`Channel shear centre`,`e = tb²h²/(4I) ≈ 3b²/(h + 6b)`],[`Shear centre, other shapes`,`half ring: 4R/π from the centre<br>ring cut open: 2R from the centre`],[`IS 456 nominal shear`,`τ_v = V_u/(bd)`]],[`Shear stress`,0,1,2,3,[0],`Shear flow and shear centre`,4,5,6,[1],`By the code`,7]);
NAGAR.scene(5,5,{
talk:[
["n",`On the terrace, a single steel channel carries the old tank stand. It hasn't only bent. It has twisted.`],
["d",`Bhagavān, two things trouble me. In the school there is also a crack near the support, where the bending moment is almost zero. And this channel has turned, though nobody turned it. Bending alone can't explain either of them.`],
["v",`No. There's a second force inside a beam, the shear force, and it's largest near the supports. It doesn't pull. It makes one layer slide over the next.`],
["d",`And the twisting?`],
["v",`That comes from the same force, when the load is in the wrong place. Let's take them one after the other.`]
],
feeling:`<p>The shear force makes the layers of a beam slide over each other. The stress is zero at the top and bottom and largest at the neutral axis, just the opposite of bending. In an I-beam the web carries nearly all of it. A channel twists unless the load passes through its shear centre, which lies outside the web.</p>`,
voice:{who:`The web of the I-beam speaks`,text:`<p>The flanges have the glory, true,<br>they pull and press and bear the bend.<br>But I'm what makes one beam of two,<br>I hold them both from end to end.</p><p>Near the supports I work the most,<br>where no one ever looks for me.<br>So give me thickness at the post,<br>and I will hold them faithfully.</p>`},
mistakes:[`People stop at V/A = 2 N/mm². That's only the average.`,`People use 1.5, which belongs to the rectangle. For a circle it's 4/3.`,`People take the value at the neutral axis for the largest. In a triangle it isn't.`,`People divide by 150 also on the side of the web. Use the width that you'd really cut through: 10 mm.`,`People put the shear centre on the side of the flanges. It's on the other side, as [[shearcentre]] shows.`,`People multiply τ<sub>v</sub> by 1.5 for the parabola. In the first line, 1.5 is the load factor. It only happens to be the same number.`],
why:[`In a rectangle the stress follows a parabola, and its peak is one and a half times the average.`,`For a circle the peak is 4/3 of the average, at the neutral axis.`,`Add up the parabola from the top down to one third of the depth, and you get 7/27 of the total shear.`,`The average is 10 000/(π × 50²), and the largest value is 4/3 of it: 1.70 N/mm².`,`The width gets smaller towards the top faster than Q does, so the peak moves up to half the height.`,`The same Q is divided by a much smaller width below the joint.`,`The load has to pass behind the web to cancel the turning effect of the flanges.`,`The shear in both legs passes through the corner where they meet, so this is the shear centre. A load at the centroid misses it and twists the angle.`,`IS 456 uses the width of the web and the effective depth.`]
});
NAGAR.lesson(5,6,[
["h",`How can shear turn into a pull?`],
["v",`Cut out a tiny square of concrete near the support, at the neutral axis. There's no bending stress there, only shear. Shear pushes the square into a diamond, as in [[diamond]]. The first part of [[turnsq]] shows how the crack comes.`],
["g",FIG.diamond,`Shear on a small square. One diagonal gets longer and the other gets shorter.`],
["d",`So one diagonal is being pulled, and the other is being pressed. Shear is really a pull and a push at 45°!`],
["v",`Yes. And the concrete is weak in tension. So it cracks across the long diagonal.`],
["s",`turnsq`,`First part: the square that cracks. Second part: a point with 60, −20 and 30 N/mm², which you can turn to any angle.`],
["h",`What is the stress on any other slant?`],
["v",`If you know the stresses on two faces of the square, you can find them for every angle θ.`],
["b",`σθ = (σx + σy)/2 + (σx − σy)/2 × cos 2θ + τ sin 2θ`],
["b",`shear on that slant: τθ = (σx − σy)/2 × sin 2θ − τ cos 2θ
both together: √(σθ² + τθ²)`],
["b",`a bar with only one pull: σθ = σ cos² θ
τθ = ½ σ sin 2θ, largest at 45°: σ/2`],
["b",`from class: σx = 80 N/mm², σy = 60 N/mm² and τ = 50 N/mm², at θ = 30°, so 2θ = 60°`],
["b",`average = (80 + 60)/2 = 70 N/mm²
half of the difference = (80 − 60)/2 = 10 N/mm²`],
["b",`σθ = 70 + 10 × cos 60° + 50 × sin 60° = 70 + 5 + 43.3 = 118.3 N/mm²`],
["b",`τθ = 10 × sin 60° − 50 × cos 60° = 8.7 − 25 = −16.3 N/mm²`],
["b",`both together: √(118.3² + 16.3²) = 119.4 N/mm²`],
["d",`At which angle is it largest?`],
["v",`There are always two directions, at a right angle to each other, where the pull is the largest and the smallest. On those two planes there's no shear at all. They are called the principal planes, and their stresses are the principal stresses.`],
["b",`σ₁, σ₂ = (σx + σy)/2 ± √[((σx − σy)/2)² + τ²]`],
["h",`Is there a way to see all this at once?`],
["v",`Otto Mohr found one in 1882. Draw a circle. Its centre is at the average of the two stresses, and its radius is the square root in the formula.`],
["v",`Take a point with σx = 60 N/mm², σy = −20 N/mm² and τ = 30 N/mm².`],
["b",`centre = (σx + σy)/2 = (60 − 20)/2 = 20 N/mm²
half of the difference = (60 + 20)/2 = 40 N/mm²
radius = √([(σx − σy)/2]² + τ²) = √(40² + 30²) = 50 N/mm²
σ₁ = 20 + 50 = 70 N/mm²
σ₂ = 20 − 50 = −30 N/mm²`],
["g",FIG.mohr5,`Mohr's circle for this point. Each point of the circle is one plane through the material.`],
["v",`This is Mohr's circle for stress. The normal stress σ runs sideways and the shear stress τ upwards. Where it cuts the σ axis lie the principal stresses, and the top is the largest shear stress.`],
["d",`The largest shear is the top of the circle, so it's equal to the radius, 50 N/mm².`],
["v",`Yes. And one thing to remember: if you turn by θ in the material, you turn by 2θ on the circle. Check it in the second part of [[turnsq]]. Turn the square slowly until the shear is zero. Then read the angle.`],
["b",`tan 2θ = 2τ/(σx − σy) = (2 × 30 N/mm²)/(60 N/mm² + 20 N/mm²) = 0.75
so 2θ = 36.87° and θ = 18.43°`],
["v",`The planes with the most shear lie at 45° to the principal ones. On them the pull isn't zero. It's the average.`],
["t",`<table><caption>What the circle looks like</caption><thead><tr><th>Stresses</th><th>Circle</th></tr></thead><tbody><tr><td>One pull</td><td>touches the upright axis</td></tr><tr><td>Equal pull from all sides</td><td>only a point, no shear</td></tr><tr><td>Only shear</td><td>its centre at zero, σ₁ = τ, σ₂ = −τ</td></tr><tr><td>τ² = σx σy</td><td>touches the axis, σ₂ = 0</td></tr></tbody></table>`],
["b",`however you turn: σx + σy = σ₁ + σ₂
an example: σx = −60, σy = 40 and σ₁ = 80 N/mm²
σ₂ = −60 + 40 − 80 = −100 N/mm²`],
["v",`Mind the third direction. If σ₁ and σ₂ are both pulls, the largest shear isn't in the sheet, but σ₁/2, across it.`],
["d",`That's at 18.43°, and there the pull is 70 N/mm². So in the beam, the concrete would crack at a right angle to a line that rises at 18.43°.`],
["v",`Right. If there were only shear, the angle would be 45°, as it is close to this support.`],
["h",`What do I do with this in a real beam?`],
["d",`If I know the direction of the cracks, I could put the steel right across them.`],
["v",`That's what stirrups are for. They stand upright and cross the slanted cracks. You could also place bars at 45°, right across, but upright ones are easier to fix. When you design shear steel in [[8.3#Why is this failure worse than bending?|chapter 8.3]], remember this little square.`],
["h",`Can I measure it in a real structure?`],
["d",`In an old bridge I don't know the loads. Could I find the stresses from outside?`],
["v",`Glue three small strain gauges on it, at 0°, 45° and 90°, as on the left of [[rosette56]]. This is called a rosette.`],
["g",FIG.rosette56,`Strain rosette and Mohr's circle for strain. Left the three gauges, right the circle that belongs to them.`],
["v",`Each one tells you how much the surface stretches in its own direction. From the three you can find the two principal strains, and then the stresses. Suppose they read 600, 500 and 200 millionths.`],
["b",`γ = 2 × strain at 45° − (strain at 0° + strain at 90°)
= 2 × 500 − (600 + 200) = 200 millionths`],
["b",`average strain = (600 + 200)/2 = 400 millionths
half of the difference = (600 − 200)/2 = 200 millionths
half of γ = 100 millionths
principal strains = 400 ± √(200² + 100²) = 623.6 and 176.4 millionths`],
["v",`Strain has its own circle, on the right of [[rosette56]]. Put ε in place of σ, and γ/2 in place of τ.`],
["b",`centre (ε_x + ε_y)/2
radius √[((ε_x − ε_y)/2)² + (γ/2)²]
largest γ = 2 × radius`],
["b",`a gauge at the angle θ: ε = (ε_x + ε_y)/2 + (ε_x − ε_y)/2 × cos 2θ + (γ/2) sin 2θ`],
["v",`Other rosettes have their gauges at 0°, 60° and 120°. Then you put the three angles into the last formula and solve for ε_y and γ.`],
["b",`gauges at 0°, 60° and 120° show −100, 700 and −600 millionths
solved: ε_y = 100 millionths, γ = 1501 millionths
the average of −100 and 100 is 0, so the principal strains are ±√(100² + 750.5²) = ±757 millionths`],
["d",`Why three? There are only two principal stresses.`],
["v",`Because you also don't know their direction. Three unknowns need three measurements.`],
["d",`And to get the stress, do I just multiply the strain by E?`],
["v",`No, that's a common mistake. Each stress also makes the other direction thinner. You need both strains together.`],
["b",`σ₁ = E(ε₁ + μ ε₂)/(1 − μ²)
steel, E = 200 000 N/mm² and μ = 0.3: 1 − μ² = 0.91
ε₁ + μ ε₂ = (623.6 + 0.3 × 176.4) × 10⁻⁶ = 0.0006765
σ₁ = (200 000 N/mm² × 0.0006765)/0.91 = 148.7 N/mm²`]
]);
NAGAR.sheet(5,6,[[`Inclined plane`,`σ_θ = (σ_x + σ_y)/2 + (σ_x − σ_y)/2 × cos 2θ + τ sin 2θ`],[`Shear on the slanted plane`,`τθ = (σx − σy)/2 × sin 2θ − τ cos 2θ`],[`Bar with one pull`,`σ_θ = σ cos² θ<br>τ_θ = ½ σ sin 2θ, largest σ/2 at 45°`],[`Only shear`,`σ_1 = τ<br>σ_2 = −τ`],[`Principal stresses`,`σ_{1,2} = (σ_x + σ_y)/2 ± √[((σ_x − σ_y)/2)² + τ²]`],[`Principal angle`,`tan 2 θ_p = 2 τ_xy/(σ_x − σ_y)`],[`Max shear`,`τ_max = (σ_1 − σ_2)/2`],[`Sum stays the same`,`σx + σy = σ₁ + σ₂`],[`One principal stress is zero`,`τ² = σ_x σ_y`],[`Gauge at the angle θ`,`ε = (ε_x + ε_y)/2 + (ε_x − ε_y)/2 × cos 2θ + (γ/2) sin 2θ`],[`Principal strains`,`(ε_x + ε_y)/2 ± √[((ε_x − ε_y)/2)² + (γ/2)²]`],[`Largest shear strain`,`γ_max = 2 × √[((ε_x − ε_y)/2)² + (γ/2)²]`],[`Strain square to the plane`,`ε_z = −μ (σ_x + σ_y)/E`],[`Rosette 0–45–90`,`γ = 2 ε_45 − ε_0 − ε_90`],[`Stress from strain`,`σ_1 = E (ε_1 + μ ε_2)/(1 − μ²)<br>σ_2 = E (ε_2 + μ ε_1)/(1 − μ²)`]],[`Stress on a slanted plane`,0,1,2,3,`Principal stresses`,4,5,6,7,8,[0],`Strains and gauges`,9,10,11,12,13,14]);
NAGAR.scene(5,6,{
talk:[
["n",`Back in the classroom, Deivyanshuu follows a second crack with a finger. It starts low near the support and rises at a slant towards the middle of the beam.`],
["d",`Bhagavān, in the middle of the beam the crack goes straight up. Here it leans at about 45°. The beam is the same, and the load is the same. What turns the crack?`],
["v",`The direction of the pull. Concrete always cracks across the direction in which it's pulled most. In the middle of the beam, the pull is along the beam, so the crack is upright. Here the pull itself is slanted.`],
["d",`But I've only ever calculated stresses along the beam and across it. How do I find the stress on a slant?`],
["v",`That's what we'll learn now. The material doesn't know which way you drew your axes.`]
],
feeling:`<p>The stress at a point depends on which way you cut. In two directions, at a right angle to each other, the pull is largest and smallest and there's no shear. These are the principal stresses. Shear alone is the same as a pull and a push at 45°, so concrete cracks at a slant near the supports.</p>`,
voice:{who:`The slanting crack speaks`,text:`<p>You looked for me where bending's high,<br>you drew your lines both straight and true.<br>But I run slanting to the sky,<br>for I don't care what lines you drew.</p><p>I go across the strongest pull,<br>whatever way the pull may lie.<br>So place your steel where it is full<br>in my own path, and I'll pass by.</p>`},
mistakes:[`People put 120 into the triangle. But its short side is half the difference of the two stresses, 105.`,`People put θ = 30° into cos and sin. The formulas need 2θ = 60°.`,`People think that ε<sub>z</sub> is zero because σ<sub>z</sub> is zero. But the pulls in the other two directions make the plate thinner.`,`People multiply each strain by E and get 125 and 35 N/mm². Each pull also makes the other direction shorter, so you need both strains together.`]
});
NAGAR.lesson(5,7,[
["h",`What could steel be unable to bear?`],
["d",`My first guess would be the largest pull.`],
["v",`That was William Rankine's guess too. It's called the maximum principal stress theory. It works well for brittle materials, such as cast iron and concrete, which tear apart.`],
["d",`And for steel it doesn't?`],
["v",`No. Remember how metal bends. Layers of atoms slide over each other. And what makes layers slide?`],
["d",`Shear! So for steel it should be the largest shear stress that counts.`],
["v",`This is Henri Tresca's rule. In a simple tension test, the largest shear is half the pull. So steel yields when the shear reaches half of fy.`],
["b",`σ₁ − σ₃ = fy`],
["h",`Can it be made more exact?`],
["v",`Richard von Mises went one step further. Push a steel ball from all sides equally, as deep in the sea. It gets a little smaller, but it never yields. You see it in the second part of [[yieldpath]]. So what counts is only the part of the energy that changes the shape, and not the part that changes the size.`],
["b",`½[(σ₁ − σ₂)² + (σ₂ − σ₃)² + (σ₃ − σ₁)²] = fy²`],
["v",`When you have only one pull σ and one shear τ, it becomes short:`],
["b",`√(σ² + 3τ²) = fy`],
["d",`With no pull at all, √3 τ is fy, so steel yields in shear at 0.577 fy.`],
["v",`Yes. You'll find that 1/√3 all over the steel code. Now you know where it comes from.`],
["g",FIG.theories,`Failure envelopes (yield loci). The limits for steel with two principal stresses, according to three of the theories. Inside the line it's safe.`],
["v",`The lines in [[theories]] are called failure envelopes. σ₁ runs sideways and σ₂ upwards. Tresca gives a hexagon, von Mises an ellipse, Rankine a square.`],
["d",`Tresca's hexagon fits exactly inside von Mises' ellipse. So Tresca is always a little on the safe side.`],
["v",`By 15 % at most. And look at Rankine's square. In two of its corners it goes far beyond the others. There, one direction is pulled and the other is pressed. For steel, that's dangerous. Try it in the first part of [[yieldpath]]. Let σ₂ be −100 % of σ₁ and see how late Rankine warns you. Then let both be equal, and all three lines meet.`],
["s",`yieldpath`,`First part: choose how the two stresses are related, and see which line is reached first. Second part: a steel ball in the sea.`],
["h",`What does it mean for this bolt?`],
["v",`Its area is π d²/4, so the pull P makes the stress 4 P/(π d²). For the shear it's the same with S.`],
["v",`The new bolt has a pull of 10 kN and a sideways force of 5 kN. Steel with fy = 270 and a factor of safety of 3 gives 90 N/mm².`],
["b",`each theory turns pull P and shear S into one pull, and the bolt must carry it: d = √[4 × pull/(π × 90 N/mm²)]`],
["b",`von Mises: pull = √(P² + 3 S²) = √(10² + 3 × 5²) = 13.23 kN
d = √[(4 × 13 230 N)/(π × 90 N/mm²)] = 13.7 mm`],
["b",`Rankine: pull = P/2 + √(P²/4 + S²) = 5 + 7.07 = 12.07 kN, so d = 13.1 mm`],
["b",`Tresca: pull = √(P² + 4 S²) = √(100 + 4 × 25) = 14.14 kN, so d = 14.2 mm`],
["b",`total energy: pull = √(P² + 2(1 + μ) S²) = √(100 + 2.6 × 25) = 12.85 kN, so d = 13.5 mm`],
["d",`They're all between 13 and 14.2 mm. In the shop I can only get 12 or 16 mm anyway. So I take 16 mm.`],
["v",`And that settles it. The theories matter most when you're near the limit, or when one direction is pulled and the other pressed.`],
["d",`What are the other two theories?`],
["t",`<table><caption>Five theories. Factor of safety =</caption><thead><tr><th>Who</th><th>What counts</th><th>Formula, with σ₁ the largest and σ₃ the smallest</th></tr></thead><tbody><tr><td>Rankine</td><td>largest pull</td><td>fy/σ₁</td></tr><tr><td>Tresca</td><td>largest shear</td><td>fy/(σ₁ − σ₃)</td></tr><tr><td>St Venant</td><td>largest strain</td><td>fy/[σ₁ − μ (σ₂ + σ₃)]</td></tr><tr><td>Haigh</td><td>whole energy</td><td>fy/√[σ₁² + σ₂² + σ₃² − 2μ (σ₁σ₂ + σ₂σ₃ + σ₃σ₁)]</td></tr><tr><td>Von Mises</td><td>energy that changes the shape</td><td>fy/√{½[(σ₁ − σ₂)² + (σ₂ − σ₃)² + (σ₃ − σ₁)²]}</td></tr></tbody></table>`],
["v",`Now the safety for one point by all five. The principal stresses are 100, 80 and −30 N/mm², the steel has fy = 225 N/mm² and μ = 0.3. The safety is fy divided by the one stress that each theory looks at.`],
["b",`Rankine, largest stress: (225 N/mm²)/(100 N/mm²) = 2.25`],
["b",`Tresca, σ₁ − σ₃ = 100 + 30 = 130 N/mm²: (225 N/mm²)/(130 N/mm²) = 1.73`],
["b",`St Venant, σ₁ − μ (σ₂ + σ₃) = 100 − 0.3 × 50 = 85 N/mm²: (225 N/mm²)/(85 N/mm²) = 2.65`],
["b",`Haigh, √(17 300 − 0.6 × 2600) = 125.5 N/mm²: (225 N/mm²)/(125.5 N/mm²) = 1.79`],
["b",`von Mises, √[½ (20² + 110² + 130²)] = 121.2 N/mm²: (225 N/mm²)/(121.2 N/mm²) = 1.86`],
["v",`Mind Tresca in a thin sheet. The third stress is zero. With 120 and 20 N/mm², the largest shear isn't half of 120 − 20, which is 50 N/mm². It's half of 120 − 0, which is 60 N/mm².`],
["b",`whole energy: [σ₁² + σ₂² + σ₃² − 2μ (σ₁σ₂ + σ₂σ₃ + σ₃σ₁)]/(2E)
part that changes the volume: (1 − 2μ)(σ₁ + σ₂ + σ₃)²/(6E)`],
["b",`the rest changes the shape: (1 + μ)[(σ₁ − σ₂)² + (σ₂ − σ₃)² + (σ₃ − σ₁)²]/(6E)`],
["v",`St Venant looked at the largest strain, and Haigh at the total energy. They're in the syllabus and you should know their formulas, but they aren't used much now. Haigh's would say that a steel ball yields deep in the sea, and it doesn't.`],
["h",`Which one should I use?`],
["v",`For steel, von Mises, or Tresca if you want to be on the safe side. For cast iron, concrete and stone, Rankine. For soil, Mohr and Coulomb, which you know from [[3.8#Where does the strength of soil come from?|chapter 3.8]].`]
]);
NAGAR.sheet(5,7,[[`Rankine`,`σ_1 ≤ f_y/FoS`],[`St Venant`,`σ_1 − μ (σ_2 + σ_3) ≤ f_y/FoS`],[`Tresca`,`σ_1 − σ_3 ≤ f_y/FoS`],[`Tresca (σ, τ)`,`√(σ² + 4τ²) ≤ f_y/FoS`],[`Von Mises, two stresses`,`σ_1² − σ_1 σ_2 + σ_2² ≤ (f_y/FoS)²`],[`von Mises (σ, τ)`,`√(σ² + 3τ²) ≤ f_y/FoS`],[`von Mises, three stresses`,`½[(σ₁ − σ₂)² + (σ₂ − σ₃)² + (σ₃ − σ₁)²] = fy²`],[`Haigh`,`σ_1² + σ_2² + σ_3² − 2μ (σ_1 σ_2 + σ_2 σ_3 + σ_3 σ_1) ≤ (f_y/FoS)²`],[`Whole energy in 1 mm³`,`U = [σ_1² + σ_2² + σ_3² − 2μ (σ_1 σ_2 + σ_2 σ_3 + σ_3 σ_1)]/(2E)`],[`Energy that changes the volume`,`U_v = (1 − 2μ)(σ_1 + σ_2 + σ_3)²/(6E)`],[`Energy that changes the shape`,`U_d = (1 + μ)[(σ_1 − σ_2)² + (σ_2 − σ_3)² + (σ_3 − σ_1)²]/(6E)`],[`Yielding in pure shear`,`Tresca: 0.5 f_y<br>von Mises: f_y/√3<br>St Venant: f_y/(1 + μ)<br>Haigh: f_y/√[2 (1 + μ)]`],[`IS 800 shear`,`V_p = A_v f_yw/√3`]],[`Theories of failure`,0,1,2,3,4,5,6,7,[0],`Energy`,8,9,10,`Pure shear`,11,12]);
NAGAR.scene(5,7,{
talk:[
["n",`On the terrace, one leg of the tank stand has lifted in a storm. Its bolt is stretched and bent.`],
["d",`Bhagavān, from the testing machine I know when steel yields if I pull it. But this bolt was pulled up and pushed sideways at the same moment. I have two stresses now and only one number to compare them with. What do I do?`],
["v",`You need a rule that turns the two into one. There are five famous ones, and for the same bolt they give five different answers.`],
["d",`How can there be five answers? Surely the steel itself knows when it yields.`],
["v",`It does. The rules are five guesses about what the steel can't bear. Tests show which guess is good for which material.`]
],
feeling:`<p>When steel is stressed in several directions at once, you need a rule that gives one number to compare with fy. Steel yields by sliding, so the largest shear (Tresca) or the energy that changes its shape (von Mises) decides. Brittle materials tear, so the largest pull (Rankine) decides. In pure shear steel yields at 0.577 fy.</p>`,
voice:{who:`The anchor bolt speaks`,text:`<p>The wind pulled up, the wind pushed by,<br>I felt them both in the same breath.<br>You'd asked me only, "Can you lie<br>in line with one?" and not the rest.</p><p>Don't count them singly, one, then two,<br>they do not come to me that way.<br>Add them as my own layers do,<br>and I'll hold fast on any day.</p>`},
mistakes:[`People take σ₃ as +0.5σ. It presses, so it's −0.5σ. In Tresca this makes the difference larger: 1.5 + 0.5 = 2.`,`People add the two stresses, 10 + 5 = 15 kN. A pull and a shear act in different directions, so you can't simply add them.`,`People use 170 − 90 for Tresca. It always needs the largest and the smallest, 170 − (−60) = 230.`,`People use f<sub>y</sub>/2. That's Tresca, and IS 800 doesn't use it.`]
});
NAGAR.lesson(5,8,[
["h",`Where is a twisted shaft stressed most?`],
["v",`Wring a cloth and feel it. The outside is pulled hard, and the middle hardly moves. In a shaft the shear stress is zero at the centre and grows evenly to the surface, as on the left of [[torsion]].`],
["g",FIG.torsion,`Shear stress across a solid shaft and a hollow one.`],
["b",`T/J = τ/r = G θ/L`],
["v",`T is the torque, r the distance from the centre, and θ the angle of twist. J is the polar moment of inertia. It plays the part that I plays in bending. For a solid shaft:`],
["b",`J = π d⁴/32
τmax = 16 T/(π d³)`],
["h",`Why are so many shafts hollow?`],
["d",`If the middle hardly works, I could take it out, as with the I-beam.`],
["v",`Try it in the first part of [[twist]]. Drill a larger and larger hole and watch the stress. Up to half the diameter it hardly changes. Then it goes up quickly.`],
["s",`twist`,`First part: a shaft with a hole of any size. Second part: two bars twisted until they break. Third part: a spring.`],
["v",`Now with numbers. A shaft of 120 mm carries 15 kN·m. Then a hole of 60 mm is drilled through it.`],
["b",`solid: τ = 16 T/(π d³) = (16 × 15 × 10⁶ N·mm)/(π × (120 mm)³) = 44.2 N/mm²`],
["b",`with the hole: J falls by ((60 mm)/(120 mm))⁴ = 1/16, so 15/16 is left
τ = 44.2 N/mm² × 16/15 = 47.2 N/mm², 6.7 % more`],
["b",`hollow: τmax = 16 T/[π D³ (1 − β⁴)], β = inner/outer diameter`],
["t",`<table><caption>Hollow compared with solid</caption><thead><tr><th>The same</th><th>Then</th></tr></thead><tbody><tr><td>Outer diameter</td><td>torque 1 − β⁴</td></tr><tr><td>Weight</td><td>torque (1 + β²)/√(1 − β²). β = 0.6: 1.7 times</td></tr><tr><td>Torque</td><td>weight (1 − β²)/(1 − β⁴)^(2/3). β = 0.5: 0.78</td></tr></tbody></table>`],
["d",`A quarter of the steel is gone and the stress is only 6.7 % higher!`],
["v",`That's why the shafts of lorries and aeroplanes are tubes.`],
["h",`How do I find the torque of a motor?`],
["d",`The plate on the motor says 7.5 kW and 2900 turns per minute. It says nothing about torque.`],
["v",`Power is torque times the speed of turning. So:`],
["v",`Power is torque times the angle turned in each second. One turn is 2π, and 2900 turns in a minute are 2900 divided by 60 in a second. Put P in watts, N in turns per minute, and T comes out in N·m.`],
["b",`T = 60 P/(2π N) = (60 × 7500)/(2π × 2900) = 24.7 N·m`],
["d",`If the same motor turned at half the speed, the torque would be double. So slow machines need thicker shafts!`],
["v",`Yes. In a gearbox, the fast shaft is thin and the slow one is thick, though both carry the same power.`],
["h",`How thick should this shaft have been?`],
["v",`First for strength. With 40 N/mm² allowed:`],
["b",`from τ = 16 T/(π d³): d = [16 T/(π τ)]^(1/3)
T = 24.7 N·m = 24 700 N·mm
d = [(16 × 24 700 N·mm)/(π × 40 N/mm²)]^(1/3) = 14.7 mm`],
["d",`And that's about what they used.`],
["v",`Yes. They stopped there. But this shaft is very long, so you also have to ask how far it may twist. A usual limit is a quarter of a degree for each metre.`],
["b",`from θ = T L/(G J) with J = π d⁴/32: d = [32 T L/(π G θ)]^(1/4)
L = 1000 mm, θ = 0.25° = 0.00436 radian, G = 80 000 N/mm²
d = [(32 × 24 700 N·mm × 1000 mm)/(π × 80 000 N/mm² × 0.00436)]^(1/4) = 29.1 mm`],
["d",`Twice as thick! So it was strong enough, but not stiff enough.`],
["v",`Because of the fourth power and the third power, a shaft of 30 mm would also be eight times as strong. When the wheel got stuck, the torque went up many times. The thin shaft yielded, and that's why the spiral stayed. The thick one would have survived.`],
["v",`Look at the second part of [[twist]], and at the real test in [[qPIug2sewFA]]. Steel breaks flat, straight across. Cast iron breaks along a spiral, because it can't bear the pull at 45°. You know it from the little square in [[5.6#How can shear turn into a pull?|chapter 5.6]].`],
["y",`qPIug2sewFA`,`A torsion test on cast iron and on carbon steel (7 minutes).`],
["d",`Then the check that nobody made would have saved it from an accident that nobody thought of.`],
["h",`What if two shafts share a torque?`],
["g",FIG.shafts58,`Three ways to join two shafts: one after the other, one inside the other, and both ends fixed.`],
["v",`It depends on how they're joined. [[shafts58]] shows the three cases. One after the other, each carries the full torque, and the twists add up. If both ends are fixed and the torque comes in between, they share it, and the stiffer one takes more.`],
["b",`one inside the other: T_i = T G_i J_i/Σ(G J)
θ = T L/Σ(G J)`],
["b",`from class: steel rod 60 mm in a brass tube, half as stiff (G), sharing equally: so G J is the same in both, and J of the tube is twice as large
D⁴ − 60⁴ = 2 × 60⁴, with D in mm
D⁴ = 3 × 60⁴, so D = 60 mm × 3^(1/4) = 79 mm`],
["b",`both ends fixed, T at a from A and b from C, one thickness: T_A = T b/L, T_C = T a/L`],
["b",`2.8 m of 50 mm, 1.2 m of 25 mm, 700 N·m between: both parts turn by the same angle, T_A L_A/J_A = T_C L_C/J_C
J goes with d⁴: ((50 mm)/(25 mm))⁴ = 16
T_A/T_C = (1.2 m)/(2.8 m) × 16 = 6.86
T_C = (700 N·m)/7.86 = 89 N·m, and T_A = 700 − 89 = 611 N·m`],
["b",`τ = 16 T/(π d³)
thick part: (16 × 611 000 N·mm)/(π × (50 mm)³) = 24.9 N/mm²
thin part: (16 × 89 000 N·mm)/(π × (25 mm)³) = 29.0 N/mm²`],
["b",`energy in a twisted shaft: U = T² L/(2 G J)
for each volume τ²/(4G), if it's solid`],
["d",`Just as with the steel and the brass tube.`],
["h",`Is a spring also twisted?`],
["d",`A spring gets longer when you pull it. Isn't that tension?`],
["v",`Look at one turn of the wire, in the third part of [[twist]]. The load acts at the middle of the coil, and the wire is at the side. So the wire is twisted. A close-coiled spring is a long thin shaft, wound up.`],
["v",`The load W acts at D/2 from the wire, so the torque is W D/2. The wire is π D n long. Put both into θ = T L/(G J). The end of the spring moves by θ × D/2:`],
["b",`θ = (W D/2)(π D n)/(G π d⁴/32) = 16 W D² n/(G d⁴)
stretch δ = θ × D/2 = 8 W D³ n/(G d⁴)
stiffness k = W/δ`],
["b",`k = G d⁴/(8 D³ n), d: thickness of the wire, D: width of the coil, n: number of turns
with d = 10 mm, D = 120 mm, n = 10 and G = 80 000 N/mm²: k = (80 000 N/mm² × (10 mm)⁴)/(8 × (120 mm)³ × 10) = 5.79 N/mm`],
["b",`stress in the wire: τ = 16 T/(π d³) = 8 W D/(π d³)`],
["b",`W = 100 N, wire 5 mm, coil 50 mm, 12 turns
stretch = 8 W D³ n/(G d⁴) = (8 × 100 N × (50 mm)³ × 12)/(80 000 N/mm² × (5 mm)⁴) = 24 mm`],
["d",`If I cut the spring in half, n is halved, so each half is twice as stiff.`],
["v",`Right. Many examination questions are made from just that.`]
]);
NAGAR.sheet(5,8,[[`Torsion equation`,`T/J = τ/r = Gθ/L`],[`Solid shaft`,`J = π d⁴/32<br>τ = 16T/(π d³)`],[`Hollow shaft`,`J = π (D⁴ − d⁴)/32<br>τ_max = 16 T/[π D³ (1 − β⁴)], β = inner/outer diameter`],[`Power`,`P = 2πNT/60`,`P in W, T in N·m, N in turns per minute`],[`Diameter from the stress`,`d = [16 T/(π τ)]^(1/3)`],[`Diameter from the twist`,`d = [32 T L/(π G θ)]^(1/4)`],[`Energy in a twisted shaft`,`U = T² L/(2 G J)`],[`Hollow against solid, same outer diameter`,`torque: 1 − β⁴ times`],[`Hollow against solid, same weight`,`torque: (1 + β²)/√(1 − β²) times`],[`Hollow against solid, same torque`,`weight: (1 − β²)/(1 − β⁴)^(2/3) times`],[`Shafts one inside the other`,`T_i = T G_i J_i/Σ(G J)<br>θ = T L/Σ(G J)`],[`Shaft held at both ends`,`T_A = T b/L<br>T_C = T a/L`],[`Bredt`,`T = 2A_m t τ`],[`Spring`,`δ = 8 W D³ n/(G d⁴)<br>k = G d⁴/(8 D³ n)<br>τ = 8 W D/(π d³)`],[`Two springs`,`one after the other: 1/k = 1/k₁ + 1/k₂<br>side by side: k = k₁ + k₂`],[`Torsion in a concrete beam (IS 456)`,`V_e = V_u + 1.6 T_u/b<br>M_t = T_u (1 + D/b)/1.7`,`b and D in m: V in kN and T in kN·m`]],[`Shafts`,0,1,2,3,4,5,6,`Hollow against solid`,7,8,9,[0],`Shafts together`,10,11,`Thin tube`,12,`Springs`,13,14,`By the code`,15]);
NAGAR.scene(5,8,{
talk:[
["n",`The pump of the borewell has stopped. Deivyanshuu hauls it up. A straight line of paint along the shaft has turned into a spiral.`],
["d",`Bhagavān, the shaft didn't break and it didn't bend. It's still straight. But the line shows that one end has turned further than the other. What kind of force does that?`],
["v",`The motor at the top kept turning while the wheel at the bottom was stuck. Everything between them was wrung, like a wet cloth.`],
["d",`Then it's a new kind of load. I know pulling, pressing, bending and shear. How do I find the stress in a twisted shaft, and how thick should it have been?`],
["v",`This is torsion. You'll see that it's much like bending, only that it goes round.`]
],
feeling:`<p>A twisted shaft is stressed by shear, zero at the centre and largest at the surface. That's why a hollow shaft is almost as strong as a solid one. Torque is power divided by the speed of turning, so slow shafts must be thicker. Check both the stress and the angle of twist. For long shafts, the twist decides.</p>`,
voice:{who:`The pump shaft speaks`,text:`<p>Above, the motor pulled me round,<br>below, the wheel refused to go.<br>And I, between, deep underground,<br>was wrung like cloth from head to toe.</p><p>They asked me only, "Are you strong?"<br>and no one asked, "How far you'd turn?"<br>A shaft like me is thin and long:<br>it is the twist you have to learn.</p>`},
mistakes:[`People think that a quarter less area means a third more stress. The fourth power counts, not the area.`,`People put 250 into the formula. The power must be in watts, 250 000, so that the torque comes out in N·m.`,`People put in the diameter for r. The formula wants the distance from the middle to the surface.`,`People stop after 14.7 mm. A long shaft must also be checked for its twist.`,`People take the outer sizes, 105 × 205 mm. The formula uses the middle line of the wall.`,`People measure D on the outside of the coil. It goes from the middle of the wire to the middle of the wire.`,`People share the load like the area of the wire. Then the coil doesn't count at all, but its third power is in the formula.`]
});
NAGAR.lesson(5,9,[
["h",`How do I put the two together?`],
["v",`Add them, as in [[kernstress]]. The weight gives an even stress, P/A. The bending adds M/Z on one side and takes it away on the other.`],
["b",`σ = P/A ± M/Z`],
["g",FIG.kernstress,`Stress diagrams under direct load and bending. Weight, wind, and both together.`],
["d",`On the windward side it's P/A − M/Z. When that's less than zero, the joints open.`],
["v",`Yes. A mortar joint can hold almost no pull. So for brick and stone, we don't allow any.`],
["h",`What about a load that isn't in the middle?`],
["d",`The pier at the temple gate carries the gate on one side. There's no wind, but the load is off-centre.`],
["v",`It's the same thing. A load P at a distance e from the middle is like P in the middle and a moment P × e. For a rectangle:`],
["b",`σ = (P/A)(1 ± 6e/b)`],
["v",`The pier is 600 mm square, and it carries 200 kN at 80 mm from the middle.`],
["b",`P/A = (200 000 N)/(600 mm × 600 mm) = 0.556 N/mm²`],
["b",`6e/b = (6 × 80 mm)/(600 mm) = 0.8
near side: σ = 0.556 N/mm² × (1 + 0.8) = 1.00 N/mm²
far side: σ = 0.556 N/mm² × (1 − 0.8) = 0.11 N/mm²
both are pressed`],
["d",`And if the load moves further out, the second number gets to zero when 6e/b is 1. So e must not be more than b/6.`],
["v",`That's the famous middle third rule. Try it in the first part of [[lean]]. Move the load outward and watch the far side. At 100 mm its stress is zero. The load may be b/6 to either side of the middle. Beyond that, one side is pulled.`],
["s",`lean`,`First part: the pier at the temple gate, with the load at any distance from the middle. Second part: the chimney in a storm.`],
["d",`So if the hinge were at 120 mm, the far side of the pier would open.`],
["h",`What if it's off in both directions?`],
["d",`Suppose a load is a little off in one direction and a little off in the other. Each of them is inside its own middle third. Is it safe?`],
["v",`Let's see. A section of 300 × 400 mm carries 100 kN, 20 mm off one way and 50 mm off the other.`],
["b",`one way: 6 e/width = (6 × 20 mm)/(300 mm) = 0.40
other way: 6 e/depth = (6 × 50 mm)/(400 mm) = 0.75
sum = 0.40 + 0.75 = 1.15`],
["b",`P/A = (100 000 N)/(300 mm × 400 mm) = 0.833 N/mm²
the far corner: σ = 0.833 N/mm² × (1 − 1.15) = −0.12 N/mm², a pull`],
["b",`at any place: σ = P/A ± M_x y/I_x ± M_y x/I_y`],
["v",`Here's one from class, drawn in [[corners59]]. Go to each corner and ask for both directions: does the load lean towards me or away from me?`],
["g",FIG.corners59,`The four corners of a section under a load that's off in both directions. Pressure counts as plus.`],
["b",`from class: 300 kN on 200 × 300 mm, 60 mm off one way and 90 mm the other
P/A = (300 000 N)/(200 mm × 300 mm) = 5 N/mm²`],
["b",`one way: Z = (300 mm × (200 mm)²)/6 = 2 × 10⁶ mm³
P e/Z = (300 000 N × 60 mm)/(2 × 10⁶ mm³) = 9 N/mm²`],
["b",`other way: Z = (200 mm × (300 mm)²)/6 = 3 × 10⁶ mm³
P e/Z = (300 000 N × 90 mm)/(3 × 10⁶ mm³) = 9 N/mm²`],
["b",`corners: 5 + 9 + 9 = 23 N/mm²
5 + 9 − 9 = 5 N/mm², at two corners
5 − 9 − 9 = −13 N/mm², a pull`],
["d",`It's pulled! Though each one alone was fine.`],
["v",`Yes. The two effects add up at the corner. So the safe area isn't a rectangle. It's a diamond, called the kern. You see it in [[kern]].`],
["g",FIG.kern,`Kern (core) of the section. The load must stay inside the shaded area, so that no part of the section is pulled.`],
["d",`For a round column, I suppose it's a circle.`],
["v",`With a diameter of only d/4. That's smaller than most people expect.`],
["b",`hollow column: the load may be up to (D² + d²)/(8D) off
for any section: Z/A`],
["h",`What can be done for the chimney?`],
["d",`The storms have become stronger, so M has grown, and the weight is still the same. So I could add weight, or make it wider at the bottom.`],
["v",`Look at the second part of [[lean]]. The storm pulls one side open, and more weight closes it again.`],
["v",`Or tie it with steel bands and upright bars that can take the pull. Many old chimneys have been saved in this way. If it's no longer used, the simplest thing is to take down the upper third. The wind's moment then falls by more than half.`],
["h",`And a shaft that is bent and twisted at once?`],
["v",`In a shaft, bending gives a pull and twisting gives a shear, both largest at the surface. You already know how to combine them. For shafts, the results have been put into two handy numbers.`],
["v",`At the surface the bending gives σ = 32 M/(π d³) and the twist τ = 16 T/(π d³). Put both into Mohr's circle. Its radius is √[(σ/2)² + τ²] = 16 √(M² + T²)/(π d³). That looks like a twisted shaft with the torque √(M² + T²).`],
["b",`equivalent torque: Te = √(M² + T²)
equivalent moment: Me = ½[M + √(M² + T²)]`],
["d",`And then I use Te in the shaft formula as if it were only twisted?`],
["v",`Yes. Te goes with Tresca, for steel. Me goes with Rankine, for brittle material.`],
["b",`the two principal stresses: 16 [M ± √(M² + T²)]/(π d³)
an example: d = 75 mm, M = 2.5 kN·m, T = 4.2 kN·m
√(M² + T²) = √(2.5² + 4.2²) = 4.89 kN·m
σ₁ = (16 × (2.5 + 4.89) × 10⁶ N·mm)/(π × (75 mm)³) = 89.2 N/mm²
σ₂ = (16 × (2.5 − 4.89) × 10⁶ N·mm)/(π × (75 mm)³) = −28.8 N/mm²
largest shear = (89.2 + 28.8)/2 = 59 N/mm²`],
["v",`In a beam, bending and shear come together too. But where one is largest, the other is zero. So take a point in between, for example where web and flange meet, and use Mohr's circle.`],
["v",`One shaft from class: M = 0.7 and T = 0.4 kN·m, fy = 550 N/mm², safety 1.5. With Tresca, the shear may be half of fy, divided by the safety.`],
["b",`allowed τ = (550 N/mm²)/(2 × 1.5) = 183.3 N/mm²
Te = √(M² + T²) = √(0.7² + 0.4²) = 0.806 kN·m = 0.806 × 10⁶ N·mm
d = [16 Te/(π τ)]^(1/3) = [(16 × 0.806 × 10⁶ N·mm)/(π × 183.3 N/mm²)]^(1/3) = 28.2 mm`]
]);
NAGAR.sheet(5,9,[[`Eccentric load`,`σ = (P/A)(1 ± 6e/b)`],[`Biaxial`,`σ = P/A ± M_x/Z_x ± M_y/Z_y`],[`Stress at any place`,`σ = P/A ± M_x y/I_x ± M_y x/I_y`],[`Off the middle both ways`,`σ = (P/A)(1 ± 6e_x/b ± 6e_y/d)`],[`Kern`,`rectangle: e ≤ b/6 and d/6<br>circle: e ≤ d/8<br>any shape: e = Z/A`],[`Shaft that is bent and twisted`,`σ = 32M/(π d³)<br>τ = 16T/(π d³)`],[`Equivalent moment`,`M_e = ½[M + √(M² + T²)]`],[`Equivalent torque`,`T_e = √(M² + T²)`]],[`Load off the middle`,0,1,2,3,4,`Bending with twisting`,5,6,7]);
NAGAR.scene(5,9,{
talk:[
["n",`At the old brick kiln, the tall chimney has open cracks, one above the other. They are all on the side from which the storms come.`],
["d",`Bhagavān, bricks are very strong when they're pressed, and a chimney carries nothing but itself. It should be able to stand for ever. How can it crack, and only on one side?`],
["v",`The wind leans on it and bends it. On the far side, the wind presses the bricks together even more. On this side it tries to pull them apart.`],
["d",`And the weight presses everywhere. So here the weight and the wind are fighting each other. As long as the weight wins, the joints stay closed?`],
["v",`You've said the whole chapter in one sentence. Now let's find the point where the wind begins to win.`]
],
feeling:`<p>A load in the middle presses evenly. If it's off-centre, or if the wind pushes, one side is pressed more and the other less. Brick and stone can't be pulled, so the load must stay within the middle third, b/6 on either side. If it's off in two directions, it must stay inside a diamond called the kern.</p>`,
voice:{who:`The chimney speaks`,text:`<p>My weight comes down the whole day long<br>and keeps each joint of mine shut tight.<br>The wind was weak, and I was strong,<br>and so I stood through many a night.</p><p>But storms are not what storms have been,<br>they lean on me until I part.<br>So keep the load well in between,<br>within the third around my heart.</p>`},
mistakes:[`People check each direction alone and say that nothing is pulled. The sum of the two shares must be less than 1: here it's 1.15.`,`People take the hole away from the area but not from I. It counts in both.`,`People take the wrong side for b. The 6e/b needs the side along which the load is off. Here both sides are 600, so it doesn't show.`,`People add M and T, 1100 N·m. A pull and a shear act in different directions, so they go under a root.`]
});
NAGAR.lesson(5,10,[
["h",`How does a moment bend a beam?`],
["v",`At every point, the beam is curved a little. The larger the moment, the sharper the curve. The stiffer the beam, the gentler.`],
["b",`curvature = M/(E I)`],
["b",`E I d²y/dx² = M
once: slope
twice: sag`],
["b",`W in the middle: M = W x/2 → E I y′ = W x²/4 + C₁, level in the middle: C₁ = −W L²/16`],
["b",`E I y = W x³/12 − W L² x/16 → x = L/2: −W L³/48`],
["d",`So if I know the curve at each point, I can put all the pieces together and find the whole shape.`],
["v",`Yes, that's what integrating does. Once gives you the slope, and twice gives you how far it has sunk. The supports tell you where to start. For a load W in the middle of a beam on two supports:`],
["b",`δ = W L³/(48 E I)`],
["v",`With numbers: W = 50 kN, L = 6 m, E = 210 000 N/mm² and I = 78 × 10⁶ mm⁴.`],
["b",`δ = (50 000 N × (6000 mm)³)/(48 × 210 000 N/mm² × 78 × 10⁶ mm⁴) = 13.74 mm`],
["h",`What helps the most?`],
["d",`The span has the power of 3. If a room is twice as wide, its beam sags eight times as much!`],
["v",`Change the span in the first part of [[sagging]] and see how quickly it grows.`],
["s",`sagging`,`First part: a beam whose span you can change. Second part: our load of 40 kN walks across the 6 m beam.`],
["v",`With the same load in the middle, yes. With a load on every metre it's even the power of 4, so sixteen times.`],
["g",FIG.spandefl,`Deflection–span curve. How much the same beam sags under the same load on each metre, as the span grows.`],
["v",`This is the deflection–span curve, [[spandefl]]. The span L runs sideways and the sag δ upwards. It rises with L⁴.`],
["d",`And I has the cube of the depth. So if someone makes a beam 20 % shallower than in the drawing...`],
["v",`Then it has only half its stiffness, because 0.8 × 0.8 × 0.8 is 0.51. And that's what they did here. They needed more headroom for a duct.`],
["h",`Which formulas should I know?`],
["b",`two supports, load on every metre: δ = 5 w L⁴/(384 E I)`],
["b",`cantilever, load at its tip: δ = W L³/(3 E I)`],
["b",`cantilever, load on every metre: δ = w L⁴/(8 E I)`],
["d",`Compare a cantilever with a beam of the same length, both with a load on every metre. 1/8 against 5/384. That's 9.6 times as much.`],
["v",`That's why a balcony that is strong enough often feels like a springboard.`],
["h",`What if the load isn't in the middle?`],
["d",`A water tank stands 2 m from one end of a 6 m beam. Is the sag largest under the tank?`],
["v",`Most people would say so. Let's calculate. W is 40 kN and EI is 20 000 kN·m².`],
["b",`under a load at a and b from the supports: δ = W a² b²/(3 E I L)
under the tank, a = 2 m and b = 4 m: δ = (40 kN × (2 m)² × (4 m)²)/(3 × 20 000 kN·m² × 6 m) = 0.00711 m = 7.11 mm`],
["b",`the largest, b being the shorter part: δ = W b (L² − b²)^1.5/(9√3 E I L)
here b = 2 m, and L² − b² = 36 − 4 = 32 m²
δ = (40 kN × 2 m × (32 m²)^1.5)/(9√3 × 20 000 kN·m² × 6 m) = 0.00774 m = 7.74 mm
it lies at √[(L² − b²)/3] = √((32 m²)/3) = 3.27 m from the far end, so 6 m − 3.27 m = 2.73 m from the near end`],
["g",FIG.offcentre,`Elastic curve (deflected shape). The sag is largest near the middle, not under the load.`],
["v",`The bent line of the beam is called the elastic curve. You see it in [[offcentre]].`],
["d",`Only 27 cm from the middle! Even though the load is far to the side.`],
["v",`The lowest point is always close to the middle. It can never be more than about 8 % of the span away from it. So if you're in a hurry, calculate the sag in the middle. You'll be very close. In the second part of [[sagging]] the load walks across the beam. Watch the lowest point. It hardly moves away from the middle.`],
["h",`How did they find such formulas?`],
["v",`There are several ways. W. H. Macaulay wrote one equation for the whole beam, with brackets that only begin to count after you've passed the load. Another way is to treat the M/EI diagram as if it were a load on an imaginary beam. Its shear is then the slope, and its moment is the sag.`],
["d",`A beam loaded with its own bending moments! Who thinks of such things?`],
["v",`People who had to calculate by hand and wanted to get home. It's called the conjugate beam, and it's very quick.`],
["h",`Moment areas: can I find slope and sag from the moment diagram alone?`],
["d",`In class we did nearly all of these with areas, without integrating anything. How does that work?`],
["v",`Christian Otto Mohr found two rules. Draw the moment diagram and divide it by EI.`],
["v",`First rule: the slope changes between two points by the area of the M/EI diagram between them.`],
["v",`Second rule: take the tangent at a point X. How far a point Y lies away from this tangent is the area between them times its distance from Y.`],
["g",FIG.area510,`Moment area method on a cantilever. The area of the M/(EI) diagram is the slope at the tip. Times the distance of its centre from the tip it's the sag.`],
["v",`Try a cantilever with W at the tip, as in [[area510]]. The diagram is a triangle, WL high at the wall. At the wall the beam is level, so slope and sag count from there.`],
["b",`slope at the tip: θ = ½ × L × W L/(E I) = W L²/(2 E I)`],
["b",`sag at the tip: δ = W L²/(2 E I) × 2L/3 = W L³/(3 E I)`],
["d",`The 2L/3 is the distance from the tip to the centre of the triangle. That's really all?`],
["v",`That's all. It's best where you know a point with a level tangent: a wall, or the middle of an evenly loaded beam.`],
["v",`It's also good when the beam changes its thickness. Suppose that the half at the wall has 2EI. There the diagram is half as high:`],
["b",`slope in the middle = 3 W L²/(16 E I), at the tip = 5 W L²/(16 E I), sag at the tip = 3 W L³/(16 E I)`],
["h",`Conjugate beam: how do I draw the imaginary beam?`],
["v",`The conjugate beam is as long as the real one, and its load is the M/EI diagram. Its shear is the real slope, and its moment is the real sag. So choose its supports to fit, as in [[conj510]]:`],
["g",FIG.conj510,`Real beam and conjugate beam. A cantilever and its conjugate beam. The wall changes to the other end.`],
["t",`<table><caption>Supports of the conjugate beam</caption><thead><tr><th>Real beam</th><th>What is zero there</th><th>Conjugate beam</th></tr></thead><tbody><tr><td>Fixed end</td><td>slope and sag</td><td>free end</td></tr><tr><td>Free end</td><td>nothing</td><td>fixed end</td></tr><tr><td>Support at the end</td><td>sag</td><td>support at the end</td></tr><tr><td>Support in between</td><td>sag</td><td>hinge</td></tr><tr><td>Hinge in the beam</td><td>nothing (the slope jumps)</td><td>support in between</td></tr><tr><td>Guided end (can slide, can't turn)</td><td>slope</td><td>guided end</td></tr></tbody></table>`],
["v",`Example: a beam on two supports with W in the middle. The conjugate load is a triangle of height WL/4EI, so each support carries half its area:`],
["b",`θ at the end = ½ × ½ × L × W L/(4 E I) = W L²/(16 E I)`],
["b",`δ in the middle = W L²/(16 E I) × (L/2 − L/6) = W L³/(48 E I)`],
["t",`<table><caption>Slopes and sags to know</caption><thead><tr><th>Beam</th><th>Slope</th><th>Sag</th></tr></thead><tbody><tr><td>Cantilever, moment M at the tip</td><td>M L/(E I)</td><td>M L²/(2 E I)</td></tr><tr><td>Cantilever, W at the tip</td><td>W L²/(2 E I)</td><td>W L³/(3 E I)</td></tr><tr><td>Cantilever, w all along</td><td>w L³/(6 E I)</td><td>w L⁴/(8 E I)</td></tr><tr><td>Cantilever, w on the half at the wall</td><td>w L³/(48 E I)</td><td>7 w L⁴/(384 E I) at the tip</td></tr><tr><td>Cantilever, w on the outer half</td><td>7 w L³/(48 E I)</td><td>41 w L⁴/(384 E I) at the tip</td></tr><tr><td>Two supports, W in the middle</td><td>W L²/(16 E I)</td><td>W L³/(48 E I)</td></tr><tr><td>Two supports, w all along</td><td>w L³/(24 E I)</td><td>5 w L⁴/(384 E I)</td></tr><tr><td>Two supports, W at each third</td><td>W L²/(9 E I)</td><td>23 W L³/(648 E I)</td></tr><tr><td>Two supports, M at one end</td><td>M L/(3 E I) there, M L/(6 E I) at the other end</td><td>M L²/(9√3 E I), at L/√3 from the free-turning end</td></tr><tr><td>Two supports, M at both ends, same bend</td><td>M L/(2 E I)</td><td>M L²/(8 E I)</td></tr></tbody></table>`],
["d",`What if the end of a beam can slide up and down, but can't turn?`],
["v",`Then it's half of a beam twice as long. Mirror it. A span L with w and a guided end is half of a span 2L, so it sags by 5w(2L)⁴/(384EI) = 5wL⁴/(24EI).`],
["v",`For an overhang, add two parts: the slope at the support times the overhang, and the overhang's own sag. With W at the end of an overhang a beyond a span L:`],
["b",`δ = W a² (L + a)/(3 E I)`],
["v",`On a cantilever, the part beyond the load stays straight. So take sag and slope at the load, and go on along the slope:`],
["b",`W at a from the wall: δ at the tip = W a³/(3EI) + W a² (L − a)/(2EI) = W a² (3L − a)/(6EI)`],
["b",`w only on the first a metres: δ at the tip = w a³ (4L − a)/(24EI)`],
["b",`load from w at the wall to 0 at the tip: slope w L³/(24EI), sag w L⁴/(30EI)`],
["v",`James Clerk Maxwell noticed something: a load at A lets B sink as much as the same load at B lets A sink. If you know one, you have both.`],
["h",`What if there's a prop, or a spring?`],
["v",`Look at [[prop510]]. First let the beam sag without the prop. Then push it back up. The two must fit together.`],
["g",FIG.prop510,`A cantilever that touches its prop only after it has sunk a little.`],
["b",`prop at the tip: w on all of it: R = 3 w L/8
W in the middle: R = 5W/16`],
["b",`a gap first: w L⁴/(8EI) − R L³/(3EI) = gap
an example: 120 kN/m, L = 6 m, EI = 900 000 kN·m², gap 6 mm`],
["b",`sag without the prop: w L⁴/(8EI) = (120 kN/m × (6 m)⁴)/(8 × 900 000 kN·m²) = 0.0216 m = 21.6 mm
each kN of R pushes back L³/(3EI) = (6 m)³/(3 × 900 000 kN·m²) = 0.00008 m = 0.08 mm
21.6 mm − 0.08 mm × R = 6 mm, so R = 15.6/0.08 = 195 kN`],
["b",`a spring under the tip, W at the tip: R = W/[1 + 3EI/(k L³)]`],
["h",`Energy: can it tell me the sag?`],
["v",`The beam stores the work of the load, as the bar did in [[5.1#How much energy can a bar take?|chapter 5.1]]. If you know this energy U, take its derivative by the load, and you have the sag under the load:`],
["b",`U = ∫ M² dx/(2EI)
sag under the load W: δ = dU/dW`],
["b",`W at a and b from the supports: U = W² a² b²/(6EI L) → δ = W a² b²/(3EI L)`],
["v",`Carlo Alberto Castigliano found this. You'll use it for frames in [[6.3#What is Castigliano's theorem?|chapter 6.3]].`],
["h",`How much is allowed?`],
["v",`IS 456 says that the final sag should be no more than the span divided by 250. And the part that comes after walls and plaster are in place should be no more than the span divided by 350, or 20 mm, whichever is less.`],
["d",`Why is the second one stricter?`],
["v",`Because it's the part that the wall has to follow. What happened before the wall was built, the wall never knew. For 8 m, that is 20 mm. This beam went down twice as much.`],
["d",`What would you do here?`],
["v",`Put a steel prop or a beam under the middle. If the beam is fixed at one wall and gets a prop at the other end, the prop takes 3/8 of the load. And next time, don't build a brick wall on a long beam. Use a light partition that can move.`]
]);
NAGAR.sheet(5,10,[[`Elastic curve`,`EI d²y/dx² = M`],[`Curvature`,`M/(E I)`],[`Energy in bending`,`U = ∫ M² dx/(2 E I)<br>δ = dU/dW`],[`Two supports, W in the middle`,`δ = W L³/(48EI)<br>θ = W L²/(16EI)`],[`Two supports, w all along`,`δ = 5 w L⁴/(384EI)<br>θ = w L³/(24EI)`],[`Two supports, W at each third`,`δ = 23 W L³/(648EI)<br>θ = W L²/(9EI)`],[`Load at a and b, under the load`,`δ = W a² b²/(3 E I L)`],[`Load off the middle, largest`,`δ = W b (L² − b²)^1.5/(9√3 E I L), b is the shorter part`],[`Two supports, M at one end`,`δ = M L²/(9√3 EI)<br>θ = M L/(3EI) there, M L/(6EI) at the other end`],[`Two supports, M at both ends`,`δ = M L²/(8EI)<br>θ = M L/(2EI)`],[`Overhang a, load at its tip`,`δ = W a² (L + a)/(3 E I)`],[`Cantilever, W at the tip`,`δ = W L³/(3EI)<br>θ = W L²/(2EI)`],[`Cantilever, w all along`,`δ = w L⁴/(8EI)<br>θ = w L³/(6EI)`],[`Cantilever, load at a from the wall`,`δ at the tip = W a² (3L − a)/(6 E I)`],[`Cantilever, w on the first part a`,`δ at the tip = w a³ (4L − a)/(24 E I)`],[`Cantilever, w on the half at the wall`,`δ at the tip = 7 w L⁴/(384EI)<br>θ = w L³/(48EI)`],[`Cantilever, w on the outer half`,`δ at the tip = 41 w L⁴/(384EI)<br>θ = 7 w L³/(48EI)`],[`Cantilever, moment M at the tip`,`δ = M L²/(2EI)<br>θ = M L/(EI)`],[`Prop under the tip, w all along`,`R = 3 w L/8`],[`Prop with a gap`,`w L⁴/(8 E I) − R L³/(3 E I) = gap`],[`Spring under the tip`,`R = W/[1 + 3 E I/(k L³)]`]],[`Rules`,0,1,2,`On two supports`,3,4,5,6,7,8,9,10,`Cantilever`,11,12,13,14,15,16,17,`Propped cantilever`,18,19,20,`All together`,[1],[0]]);
NAGAR.scene(5,10,{
talk:[
["n",`In the panchayat hall, a brick wall stands on a long floor beam. The wall has cracked in the shape of an arch, and its door scrapes the floor.`],
["d",`Bhagavān, I've looked at the beam from all sides and found no crack. It's strong enough. Yet the wall on top of it is ruined. How can a beam that hasn't failed do so much damage?`],
["v",`It bent by three or four centimetres. For the beam that's nothing. But the wall stands on it, and bricks can't bend. The middle of the beam went down, and the wall was left hanging between its ends, like an arch.`],
["d",`So being strong isn't enough. A beam also has to be stiff. How much may it bend?`],
["v",`The code gives a limit. First let's find out how to calculate it.`]
],
feeling:`<p>A beam can be strong enough and still bend too much for what stands on it. The sag grows with the third or fourth power of the span and falls with the cube of the depth. It's always largest near the middle. IS 456 allows span/250 in all, and span/350 or 20 mm after the walls are built.</p>`,
voice:{who:`The wall on the beam speaks`,text:`<p>The beam beneath me never broke,<br>and everyone was well content.<br>But when it sagged, it was I who spoke<br>in one long crack, for I'm not bent</p><p>by any load, I have no give,<br>I am of brick, I'm straight or torn.<br>So ask, before you let me live<br>on such a beam, how it was drawn.</p>`},
mistakes:[`People leave the span in metres and E in N/mm². Then the result is a thousand million times too small.`,`People keep the bracket for x smaller than 2, where it's negative. Before the load it counts as zero.`,`People use L³ for the sag and L⁴ for the slope. The sag always has one L more, because it's a slope times a length.`,`People give half of the load to the prop. But the wall holds the beam more firmly, so it takes more: 75 against 45.`,`People compare the first sag with the limit for the end and stop. The limit is meant for the sag after years.`],
why:[`Integrate the moment wx²/2 twice, with zero slope and zero sag at the wall.`,`I grows with the cube of the depth, so it becomes 8 times as large.`,`50 000 × 6000³/(48 × 2.1 × 10⁵ × 78 × 10⁶) = 13.74 mm.`,`At a fixed end the real slope and sag are zero. So the imaginary shear and moment must be zero, and that is a free end.`,`(1/48) divided by (5/384) is 1.6.`,`Without the prop the end would sag by wL⁴/8EI. The prop has to push it back by R L³/3EI. So R is 3wL/8.`,`IS 456 gives 7 for a cantilever, 20 for two supports and 26 for a continuous beam.`,`The slope is zero somewhere between the load and the middle. So the reason is right, but the statement isn't.`]
});
NAGAR.lesson(5,11,[
["h",`Why does a long column bend out?`],
["v",`Take a thin ruler and press it down on the table with your hand. With a little force it stays straight. If someone touches it from the side, it springs back. Press harder, and at a certain force it doesn't spring back any more. It bends out and stays there. You can do it in the first part of [[columns]]. Raise the load, and give the ruler a push each time.`],
["s",`columns`,`First part: a ruler that's pushed from the side. Second part: four columns with different ends. Third part: what one brace can do.`],
["d",`Why does it happen so suddenly?`],
["v",`Because a small bend makes the load off-centre. That bends it more, and then the load is even more off-centre. Against this works the stiffness of the ruler. As long as the stiffness is stronger, it stays straight. At one exact load, it loses.`],
["v",`Leonhard Euler found this load in 1744:`],
["b",`PE = π² E I/Le²`],
["v",`E I is the stiffness of the column, and L_e the length that bends like a free column with two hinges. The π comes from the shape. The bent column is half a sine wave. The derivation below shows it.`],
["d",`The strength of the material isn't in there at all! Only its stiffness E.`],
["v",`Right. So a column of high-strength steel buckles at the same load as one of ordinary steel. If a thin column worries you, better steel won't help. A better shape will.`],
["h",`Which way does it bend?`],
["d",`A steel section has two moments of inertia. Which one do I use?`],
["v",`The smaller one. The column always takes the easiest way out. For a section with 720 cm⁴ one way and 80 cm⁴ the other, held at both ends and 4 m long:`],
["v",`Both ends are held, so only half of the length counts: Le = 0.5 × 4000 = 2000 mm. And 80 cm⁴ are 800 000 mm⁴.`],
["b",`PE = π² E I/Le² = (π² × 200 000 N/mm² × 800 000 mm⁴)/(2000 mm)² = 394 800 N = 394.8 kN`],
["d",`With 720 cm⁴ I'd have got nine times as much, and I'd have felt very safe. So for a column I'd want a section that is equally stiff in both directions. A tube!`],
["v",`That's why scaffolding and bus shelters should be made of tubes.`],
["h",`Why did you use 2000 and not 4000?`],
["v",`Because of the ends. If both ends are held so that they can't turn, the column bends in a different shape, and only half of its length acts like a free column. This is called the effective length. It's the red part in [[euler]], between two points where the column isn't bent.`],
["t",`<table><caption>Effective length in theory</caption><thead><tr><th>Ends</th><th>Le</th><th>Load compared with two hinges</th></tr></thead><tbody><tr><td>Both fixed</td><td>0.5 L</td><td>4 times</td></tr><tr><td>One fixed, one hinged</td><td>0.7 L</td><td>2 times</td></tr><tr><td>Both hinged</td><td>L</td><td>1</td></tr><tr><td>One fixed, one free</td><td>2 L</td><td>a quarter</td></tr></tbody></table>`],
["v",`Euler assumed that the column is perfectly straight, the load exactly in the middle, the material always elastic, and the column so long that it only buckles.`],
["g",FIG.euler,`Buckled shapes and effective lengths. How the ends change the shape. The red part is the effective length.`],
["d",`From hinged at both ends to free at the top, the effective length doubles, so the load falls to a quarter. A flagpole is the worst case.`],
["v",`Yes. In the second part of [[columns]] all four get the same load. Look which one gives way first.`],
["v",`Codes use slightly larger values than theory, for example 0.65 and not 0.5, because in a real building no end is perfectly fixed.`],
["h",`When is a column long?`],
["d",`How do I know whether my column will crush or buckle?`],
["v",`Compare its effective length with its radius of gyration, k. This is the slenderness ratio.`],
["b",`λ = Le/k
stress at buckling = π² E/λ²`],
["g",FIG.slender,`Column strength curve: crushing, Euler and Rankine. Short columns crush and long ones buckle. Real columns in between fail at less than either.`],
["v",`This is the column strength curve. The slenderness λ runs sideways, the stress at failure upwards. The level line is crushing, and Euler's curve falls with 1/λ².`],
["v",`For mild steel, the two lines meet where Euler's stress is just the yield stress of 250 N/mm².`],
["b",`π² E/λ² = 250 N/mm², so λ = π √((200 000 N/mm²)/(250 N/mm²)) = 89`],
["v",`So the limit is 89. Below that the steel yields first. Above, it buckles first.`],
["d",`And near the place where they meet?`],
["v",`There both happen at the same time, and real columns fail earlier than either formula says. Rankine joined the two into one.`],
["b",`1/P = 1/Pcrush + 1/PE`],
["b",`that's the same as P = σc A/(1 + α λ²), with α = σc/(π² E)
smallest λ for Euler = π √(E/σc)`],
["b",`from class: cast iron tube 200/160 mm, 4.5 m, both ends fixed, E = 100 000 N/mm², α = 1/1600
A = (π/4) × ((200 mm)² − (160 mm)²) = 11 310 mm²
k = √((200 mm)² + (160 mm)²)/4 = 64.0 mm
λ = (0.5 × 4500 mm)/(64.0 mm) = 35.1
σc = α π² E = (π² × 100 000 N/mm²)/1600 = 617 N/mm²`],
["b",`Rankine: P = (617 N/mm² × 11 310 mm²)/(1 + 35.1²/1600) = 3 940 000 N = 3940 kN
Euler: P = (π² × 100 000 N/mm² × 11 310 mm²)/35.14² = 9 040 000 N = 9040 kN, far too much, because it would crush first`],
["h",`What else makes a column weaker?`],
["v",`A real column is never quite straight, and its load is never quite in the middle. So it bends a little from the first day. The codes take care of this. IS 456 asks you to design for a small eccentricity:`],
["b",`e = L/500 + D/30, but at least 20 mm (IS 456, cl. 25.4)`],
["v",`L is the free height of the column and D its width on that side. L/500 stands for a column that isn't quite upright or straight, D/30 for a load that isn't quite in the middle.`],
["d",`For a 3 m column of 300 mm that's 6 + 10 = 16 mm, so I use 20 mm.`],
["h",`What should be done with this shelter?`],
["d",`I don't want to replace the column. If I hold it at the middle, the effective length is halved, and it carries four times as much!`],
["v",`Very good. The third part of [[columns]] shows it. One thin brace at the middle does more than a lot of new steel. Buckling needs very little force to stop it, if you catch it in the right place.`]
]);
NAGAR.sheet(5,11,[[`Euler`,`P_E = π²EI_min/L_e²`],[`Slenderness`,`λ = L_e/k<br>k = √(I/A)`],[`Stress at buckling`,`π² E/λ²`],[`Euler limit`,`λ = π√(E/σ_c)`],[`Effective length`,`both hinged: L<br>both fixed: L/2<br>one fixed, one hinged: L/√2<br>one fixed, one free: 2L`],[`Rankine, the idea`,`1/P_R = 1/P_c + 1/P_E`],[`Rankine`,`P_R = σ_c A/(1 + α λ²)<br>α = σ_c/(π² E)`],[`Least eccentricity (IS 456)`,`l/500 + D/30, at least 20 mm`,`l, D and e in mm`]],[`Long column (Euler)`,0,1,2,3,4,[0],`Every length (Rankine)`,5,6,`By the code`,7]);
NAGAR.scene(5,11,{
talk:[
["n",`One thin steel column of the bus shelter has bent out sideways. Deivyanshuu pushes a long bamboo under the roof to hold it up. A gentle touch in the middle of the bamboo, and it suddenly springs out to the side.`],
["d",`Bhagavān, a short piece of the same bamboo would carry a whole person. This long one gave way when it was barely touched. It's the same material and the same thickness. So strength can't be the reason.`],
["v",`It isn't. The bamboo wasn't crushed. It stopped being straight. That is a different way of failing, and it's called buckling.`],
["d",`And it came without any warning. One moment it stood, and the next it was gone.`],
["v",`That's what makes it dangerous. Let's see at which load it happens.`]
],
feeling:`<p>A long thin column doesn't get crushed. At a certain load it suddenly bends out sideways. That load, π²EI/Le², depends on its stiffness and length and not on its strength. It bends about its weakest axis. How its ends are held decides the effective length. Holding it at the middle makes it four times as strong.</p>`,
voice:{who:`The bent column speaks`,text:`<p>I was not crushed, I did not break,<br>I had more strength than you had need.<br>But I was thin, for thrift's own sake,<br>and tall, as is a river reed.</p><p>One breath of wind, one gentle shove,<br>and all my straightness went away.<br>Just hold my middle from above,<br>and I'd be standing here today.</p>`},
mistakes:[`People take the larger I because it stands first in the table. The weaker direction always wins.`,`People take L<sub>e</sub> = L or L/2. A strut that's free at the top bends like half of a column twice as long, so L<sub>e</sub> = 3000 mm.`,`People take 2.6³ for the last column. It's 2.6b deep, but it bends out over its width b, so I is 2.6b × b³/12.`,`People use 0.5L from theory. In a design by the code it's 0.65L.`]
});
NAGAR.lesson(5,12,[
["h",`What tries to open the pipe?`],
["v",`Cut the pipe in half along its length, in your mind. The water pushes the two halves apart. The push is the pressure times the width times the length, p × d × L. Two walls hold it, each of thickness t. You see this cut in [[pipe]].`],
["g",FIG.pipe,`Two ways to cut a pipe. The wall has to hold back the water in both.`],
["b",`p d L = σh × 2 t L → σh = p d/(2t)`],
["v",`This stress goes round the pipe like the hoop of a barrel, so it's called the hoop stress. Now cut the pipe across. The water pushes the end off, and a whole ring of wall holds it.`],
["b",`p × π d²/4 = σl × π d t → σl = p d/(4t)`],
["d",`Half as much! So the hoop direction always reaches its limit first, and the split runs along the pipe.`],
["v",`Yes, as long as the wall is equally strong everywhere. The second part of [[hoops]] shows both cuts. In the first part you can watch our old pipe rust for fifty years, until it splits.`],
["s",`hoops`,`First part: a pipe that rusts for fifty years. Second part: the two cuts.`],
["v",`Both pulls make the pipe grow. Use the rule for two directions:`],
["b",`diameter: Δd/d = p d (2 − μ)/(4tE)
length: ΔL/L = p d (1 − 2μ)/(4tE)
volume: p d (5 − 4μ)/(4tE)`],
["b",`from class: steel, 1 m wide, 3 m long, 10 mm, 1.5 N/mm², μ = 0.3
around: σh = p d/(2t) = (1.5 N/mm² × 1000 mm)/(2 × 10 mm) = 75 N/mm²
along: half of that, 37.5 N/mm²`],
["b",`p d/(4tE) = (1.5 N/mm² × 1000 mm)/(4 × 10 mm × 200 000 N/mm²) = 0.0001875
wider by 0.0001875 × (2 − 0.3) × 1000 mm = 0.32 mm
longer by 0.0001875 × (1 − 0.6) × 3000 mm = 0.225 mm`],
["b",`volume of the tank = (π/4) × (1 m)² × 3 m = 2.356 m³ = 2356 litres
more by 0.0001875 × (5 − 1.2) × 2356 litres = 1.68 litres`],
["b",`largest shear in the wall = p d/(8t) = (75 − 37.5)/2 = 18.75 N/mm²
across the wall = p d/(4t) = 75/2 = 37.5 N/mm²`],
["v",`A seam is weaker than the plate. Divide by its efficiency. The seam along the pipe holds the hoop stress, and the one around it holds the other. So with a weak seam around it, the pipe can also come apart the other way. That's the case in this question from class:`],
["b",`with the strength η of the seam: d = 2 t σ η/p from the hoop stress, d = 4 t σ η/p from the other
15 mm plate, 120 N/mm², 2 N/mm², seams 70 % along and 30 % around
hoop stress: d = (2 × 15 mm × 120 N/mm² × 0.7)/(2 N/mm²) = 1260 mm
along: d = (4 × 15 mm × 120 N/mm² × 0.3)/(2 N/mm²) = 1080 mm
the smaller one counts: 1080 mm`],
["h",`What about a ball?`],
["v",`However you cut a ball, it looks like the second cut. So it has only pd/4t everywhere, and its wall can be half as thick. That's why gas under high pressure is stored in spheres.`],
["b",`ball: Δd/d = p d (1 − μ)/(4tE)
volume: three times that`],
["d",`Then why aren't all tanks spheres?`],
["v",`They're hard to make and they don't stand well. A cylinder with round ends is the usual compromise.`],
["h",`How thick must our new pipe be?`],
["v",`The new main has a diameter of 300 mm, and the water in the hill tank stands 60 m above it.`],
["b",`p = unit weight × height = 9.81 kN/m³ × 60 m = 589 kN/m² = 0.589 N/mm²`],
["b",`with an allowed stress of 40 N/mm²: t = p d/(2 × allowed stress) = (0.589 N/mm² × 300 mm)/(2 × 40 N/mm²) = 2.2 mm`],
["d",`2.2 mm? That's a tin can. Real pipes are much thicker.`],
["v",`And for good reason. If someone closes a valve quickly, the pressure can double for a moment. Then you need 4.5 mm. The pipe also has to carry the earth and the lorries above it, it must survive being dropped from a truck, and it rusts for fifty years. You add something for each of these.`],
["d",`So the old one had been eaten by rust until the wall was too thin for the next valve that someone closed in a hurry.`],
["v",`Yes. Nothing special happened that night. It had been getting weaker for years.`],
["h",`Can I see the pressure from outside?`],
["d",`There's an old steel tank at the works. Its gauge is broken. Can I find out the pressure without opening it?`],
["v",`Yes. Glue one strain gauge around it and one along it.`],
["v",`Around it the gauge shows 255, along it 60 millionths. The tank is 600 mm wide with a wall of 18 mm. For its steel, μ = 0.3 and E = 200 200 N/mm². The example below shows how you get these two from the gauges.`],
["b",`along the tank: εl = σl(1 − 2μ)/E, and 1 − 2μ = 0.4
σl = εl E/(1 − 2μ) = (60 × 10⁻⁶ × 200 200 N/mm²)/0.4 = 30.0 N/mm²`],
["b",`from σl = p d/(4t): p = 4 t σl/d = (4 × 18 mm × 30.0 N/mm²)/(600 mm) = 3.6 N/mm²`],
["h",`When is a wall no longer thin?`],
["d",`We said that the stress is the same through the whole wall. Is that true if the wall is very thick?`],
["v",`No. In a thick wall, the inner layers are stretched much more than the outer ones. Gabriel Lamé found how it's spread.`],
["b",`σθ = A + B/r²
σr = A − B/r²`],
["v",`You find A and B from the two edges. Inside, σr is minus the pressure, and outside it's zero.`],
["b",`from class: 160 mm wide inside, so r = 80 mm and r² = 6400 mm²
the pressure is 8 N/mm², and 35 N/mm² are allowed in the wall
at the inside: A + B/6400 = 35 and B/6400 − A = 8
add both: 2B/6400 = 43, so B = 137 600 N
A = 35 − 21.5 = 13.5 N/mm²`],
["b",`outside the pressure is zero: B/r² = A
r = √(B/A) = √((137 600 N)/(13.5 N/mm²)) = 101 mm
thickness = 101 mm − 80 mm = 21 mm`],
["b",`thick ball: σθ = A + B/r³
σr = A − 2B/r³`],
["v",`For a pipe of 100 mm inner and 150 mm outer radius with 20 N/mm² inside, the hoop stress is 52 N/mm² at the inside and 32 N/mm² at the outside.`],
["g",FIG.lame,`Hoop stress distribution (Lamé's equations). A thick wall. The thin-wall formula gives only one value for the whole wall.`],
["v",`This is the hoop stress distribution, [[lame]]. The radius r runs sideways and the hoop stress σ_θ upwards. It's largest at the inner edge.`],
["d",`So making the wall thicker and thicker helps less and less, because the outer part hardly works.`],
["v",`That's why gun barrels and very strong pipes are made of two tubes. The outer one is heated and slipped over the inner one. When it cools, it squeezes it. The inner tube starts out pressed, and the pressure has to take that away first.`],
["d",`When do I have to use Lamé?`],
["v",`When t is more than about d/20. And check this first, not last. For a gas bottle of 250 mm at 15 N/mm², the thin formula gives 27.6 mm. But with that wall, the inside would be 12 % over the limit. It needs 31.4 mm.`]
]);
NAGAR.sheet(5,12,[[`Hoop`,`σ_h = pd/2t`],[`Longitudinal`,`σ_l = pd/4t`],[`Wall needed`,`t = p d/(2σ)`],[`Largest shear in the wall`,`σ_h/2`],[`Strains of a pipe`,`round: ε_h = (σ_h − μ σ_l)/E<br>along: ε_l = (σ_l − μ σ_h)/E`],[`Volumetric strain (cyl.)`,`(pd/4tE)(5 − 4μ)`],[`Tank gets wider`,`Δd/d = p d (2 − μ)/(4 t E)`],[`Tank gets longer`,`ΔL/L = p d (1 − 2μ)/(4 t E)`],[`Sphere`,`σ = pd/4t`],[`Ball gets wider`,`Δd/d = p d (1 − μ)/(4 t E)`],[`Lamé`,`σ_r = A − B/r², σ_θ = A + B/r²`],[`Thick pipe, pull at the inner edge`,`σ_θ = p (r₂² + r₁²)/(r₂² − r₁²)`],[`Thick ball`,`σθ = A + B/r³<br>σr = A − 2B/r³`]],[`Thin pipe`,0,1,2,3,4,5,6,7,`Thin ball`,8,9,`Thick wall (Lamé)`,10,11,12]);
NAGAR.scene(5,12,{
talk:[
["n",`The main road has caved in. In the pit lies the old water main, split open in a long straight line.`],
["d",`Bhagavān, the water presses equally in all directions. A crack around the pipe would be much shorter than this one along it. Why did the pipe choose the long way?`],
["v",`Because the wall isn't stressed equally in all directions. One direction has to work twice as hard.`],
["d",`Twice exactly? So it isn't by chance. Then every burst pipe should look like this.`],
["v",`Nearly every one, if it was the pressure that burst it. You can see it on a sausage in a frying pan. It also splits along its length.`]
],
feeling:`<p>Water under pressure pulls a pipe's wall twice as hard around it as along it, so a pipe splits along its length. The hoop stress is pd/2t. A sphere has only half of that. If the wall is thicker than about d/20, the inside is stressed more than the outside, and you have to use Lamé's formulas.</p>`,
voice:{who:`The old water main speaks`,text:`<p>For eighty years I carried you<br>your morning bath, your evening tea.<br>The rust was all I ever knew<br>of thanks for it. It thinned out me.</p><p>Someone shut off a tap too fast,<br>I opened like a book, that night.<br>So lay a pipe that's built to last<br>and watch its wall, and keep it tight.</p>`},
mistakes:[`People take the strain around the tank times E for the stress. The pull along the tank makes it smaller around, so you need both.`,`People stop at 19.5 N/mm². It's usually one of the answers offered. Don't forget the third direction.`,`People check t/d at the end or not at all. Check it first.`,`People forget the closing valve. The old pipe held the quiet pressure until its last day.`,`People write σ<sub>r</sub> = +20 at the inner edge. The water presses on the wall, so it's −20.`]
});
