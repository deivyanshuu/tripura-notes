/* Act 3: chapters 3.5–3.7. Numbers: _build/curriculum/qa/act3_checks.py; QA: _build/curriculum/qa/act3.md */
NAGAR.q(3,{
t:"Which way does water travel under a dam, and how fast?",short:"Seepage and flow nets",
sub:"Laplace equation; flow nets: properties and construction; seepage quantity; uplift; exit gradient and piping; anisotropic soils; seepage through earth dams",
builds:`<a href="#act3-q4">3.4 Permeability, critical gradient</a>`,leads:`7.4 Earth dams, 10.3 Potential flow, 11.9 Weirs on permeable foundations`,
walk:{place:"The irrigation weir",sk:"weir",why:["corruption","poor engineering"],sees:"Below the little irrigation weir, water bubbles up through the sand just downstream of its floor. The floor was built shorter than the drawing; the water found the short way underneath."},
talk:[
["n","The weir. Just beyond its concrete apron, a patch of sand trembles; bubbles rise through it."],
["d","Bhaiya, the weir holds the water back. How is it coming out on this side?"],
["v","Underneath. Water seeps through the sand from the high side to the low side along curved paths, slowest where the path is longest. Where it comes up just past the apron, its gradient is steepest."],
["d","And if that gradient reaches the critical one from yesterday…"],
["v","…the sand there boils, a pipe opens backwards under the floor, and the weir is undermined from below. Draw the flow net, and you'll see where the water is in a hurry."]],
feeling:`<p>Water under a dam does not take one path; it takes infinitely many, each curving round the obstruction from the high pool to the low one. A flow net draws a few of these paths (flow lines) and the lines joining points of equal head (equipotentials). Where the squares of the net are small, the water is crowding and speeding: that is where piping starts.</p>`,
voice:{who:"The water under the weir speaks",text:`<p>I am not attacking the weir. I only go from high to low, by every path the sand allows. They made the floor short, so my path was short, and I arrived at the downstream side in a hurry, carrying sand grains with me.</p>`},
theory:`<p>This part is for looking things up. The lesson above shows how to read a flow net ([[flownet]]).</p>
<h4>The equation behind it</h4>
<p>∂²h/∂x² + ∂²h/∂z² = 0, Laplace's equation. It holds for soil that's full of water, the same in all directions, and for a flow that doesn't change with time.</p>
<h4>What you read from the net</h4>
<div class="eq">q = kHN<sub>f</sub>/N<sub>d</sub><br>i<sub>e</sub> = (H/N<sub>d</sub>)/l<br>u = γ<sub>w</sub> × (head left + depth below the tail water)</div>
<ul class="plain"><li>N<sub>f</sub> counts the channels and N<sub>d</sub> the steps. H is the whole loss of head, and q the flow for one metre of the weir.</li>
<li>i<sub>e</sub> is the slope in the last box, with the length l. The safety is i<sub>c</sub>/i<sub>e</sub>. Khosla asks for 4 to 5 in gravel, 5 to 6 in coarse sand and 6 to 7 in fine sand.</li>
<li>If it's too small: a longer floor, a sheet wall, a filter on top, or wells that take the pressure away.</li></ul>
<h4>If water moves more easily sideways</h4>
<p>Draw the ground narrower by √(k<sub>z</sub>/k<sub>x</sub>), make the net with square boxes, and use k′ = √(k<sub>x</sub>k<sub>z</sub>).</p>
<h4>Dams of earth</h4>
<p>The top line of the wet part is nearly a parabola. With a drain at the foot the flow is q = k[√(H² + d²) − d]. H is the depth of the lake, and d the level distance from the start of the drain to the point where the parabola meets the water. By Casagrande this point lies 0.3 of the wet slope's width in front of the dam.</p>
<p class="trap"><b>Where people slip in the exam.</b> N<sub>f</sub>/N<sub>d</sub> depends only on the shape, not on the soil. The danger is where the boxes are smallest, at the end of the floor. And for layered ground don't forget k′.</p>`,
deriv:[{t:"Laplace equation",open:true,steps:["Continuity for a soil element (no volume change): ∂v<sub>x</sub>/∂x + ∂v<sub>z</sub>/∂z = 0.","Darcy: v<sub>x</sub> = −k ∂h/∂x, v<sub>z</sub> = −k ∂h/∂z (isotropic, constant k).","Substitute."],res:"∂²h/∂x² + ∂²h/∂z² = 0"},
{t:"Seepage from a flow net",steps:["In each curvilinear square of side b, the head drop is Δh = H/N<sub>d</sub> and i = Δh/b.","Flow through one channel: Δq = k(Δh/b) × b = kH/N<sub>d</sub>.","N<sub>f</sub> channels: q = kH N<sub>f</sub>/N<sub>d</sub>."],res:"q = kH N_f/N_d"}],
sim:{name:"flownet",title:"lengthen the cut-off",cap:"Seepage under a weir floor with a sheet-pile cut-off at its downstream end, by Khosla-type reasoning simplified to a single equivalent path: as the creep length grows, the exit gradient and the seepage both fall."},
solved:[
{t:"The water under the weir",level:"main",given:"N<sub>f</sub> = 4, N<sub>d</sub> = 12, 6 m of head, k = 5 × 10⁻⁶ m/s. The last box is 1 m long, and the sand floats at i<sub>c</sub> = 1.0.",req:"The flow for 1 m of weir, the slope at the exit and the safety.",assume:"The sand is the same in all directions.",eq:"q = kHN<sub>f</sub>/N<sub>d</sub><br>i<sub>e</sub> = (H/N<sub>d</sub>)/l",
rows:[["<b>Flow</b> ([[flownet]])","5 × 10⁻⁶ × 6 × 4/12","1.0 × 10⁻⁵ m³/s"],["<b>In a day</b>","1.0 × 10⁻⁵ × 86 400","0.86 m³"],["<b>Loss in each step</b>","6/12","0.5 m"],["<b>Slope in the last box</b>","0.5/1.0","0.5"],["<b>Safety</b>","1.0/0.5","2"]],
answer:"0.86 m³ a day for each metre. The safety at the exit is 2.",meaning:"The water that's lost doesn't matter. But 2 is much too little, because one loose spot is enough to start a tunnel.",mistakes:"People count the lines instead of the gaps between them. Then N<sub>f</sub> and N<sub>d</sub> are one too large."},
{t:"Ground in layers",level:"pre",given:"k<sub>x</sub> = 9 × 10⁻⁶ sideways and k<sub>z</sub> = 1 × 10⁻⁶ m/s up and down.",req:"How much narrower to draw it, and the k for the formula.",assume:"Both are the same everywhere.",eq:"x′ = x√(k<sub>z</sub>/k<sub>x</sub>)<br>k′ = √(k<sub>x</sub>k<sub>z</sub>)",
rows:[["<b>Draw it narrower</b>","√(1/9)","one third as wide"],["<b>k for the formula</b>","√(9 × 10⁻⁶ × 1 × 10⁻⁶)","3 × 10⁻⁶ m/s"]],
answer:"One third as wide, k′ = 3 × 10⁻⁶ m/s.",meaning:"Sideways is easy for the water, so in the drawing the way sideways gets shorter.",mistakes:"People make it wider. Ask yourself in which direction the water moves more easily: that one gets shorter."},
{t:"Water that comes up through sand",level:"pre",given:"0.06 cm³/s flow upward through 12 cm of fine sand with an area of 50 cm². k = 0.002 cm/s, γ<sub>sat</sub> = 19.13 kN/m³.",req:"σ′ at the bottom of the sand.",assume:"The flow is slow and even.",eq:"i = q/(kA)<br>σ′ = z(γ′ − iγ<sub>w</sub>)",
rows:[["<b>Slope</b>","(0.06 cm³/s)/(0.002 cm/s × 50 cm²)","0.6"],["<b>Weight under water</b>","19.13 kN/m³ − 9.81 kN/m³","9.32 kN/m³"],["<b>What the grains carry</b>","0.12 m × (9.32 kN/m³ − 0.6 × 9.81 kN/m³)","0.41 kN/m²"]],
answer:"0.41 kN/m².",meaning:"Without the flow it would be 1.12. The water carries nearly two thirds of the sand.",mistakes:"People add iγ<sub>w</sub>. That's for water that flows down."}],
apply:`<div class="apply">
<p><span class="tag rec">Good practice</span>A weir on sand needs walls into the ground at both ends of its floor and a filter behind it. Chapter 11.9 shows how to calculate it with Bligh and Khosla.</p>
<p><span class="tag acad">Academic simplification</span>A flow net is for even ground. Real ground has layers and pockets where the water finds an easier way.</p></div>`,
code:[],codeNote:`Design criteria for weirs are in IS 6966 (not on disk) and are discussed with the canal headworks in Act 11.`,
stops:`Water has no intention; it simply moves down the head gradient through every available path. Piping is the result of geometry and gradient, which is why it can be prevented by design.`,
practice:[
{level:"basic",q:"In a flow net, flow lines and equipotential lines:",o:["Are parallel","Intersect at right angles","Intersect at 45°","Never meet"],a:1,w:"Orthogonal families (isotropic soil)."},
{level:"basic",q:"The seepage per unit width from a flow net is:",o:["kH N<sub>d</sub>/N<sub>f</sub>","kH N<sub>f</sub>/N<sub>d</sub>","kH N<sub>f</sub>N<sub>d</sub>","k N<sub>f</sub>/(H N<sub>d</sub>)"],a:1,w:"Derived above."},
{level:"pre",q:"Steady flow in a 10 m soil strip with heads 5 m and 1 m at its ends obeys d²H/dx² = 0. The head at mid-length is:",o:["2 m","3 m","4 m","2.5 m"],a:1,w:"Linear variation.",src:"PW DPP, Seepage Q11 (key 3)"},
{level:"pre",q:"For an anisotropic soil (k<sub>x</sub> horizontal, k<sub>z</sub> vertical), the horizontal dimension is multiplied by:",o:["√(k<sub>x</sub>/k<sub>z</sub>)","√(k<sub>z</sub>/k<sub>x</sub>)","k<sub>z</sub>/k<sub>x</sub>","√(k<sub>x</sub>k<sub>z</sub>)"],a:1,w:"Shrink by √(k<sub>z</sub>/k<sub>x</sub>).",src:"PW DPP, Permeability Q12 (key B)"},
{level:"main",ar:true,q:"Assertion (A): A sheet-pile cut-off at the downstream end of a weir floor reduces the exit gradient. Reason (R): It lengthens the shortest seepage path at the exit.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"More head is lost before the water reaches the surface."}],
remember:["Flow lines and equal lines cross at right angles and make square boxes.", "q = k H N_f/N_d. The net depends only on the shape.", "Slope in the last box i_e = (H/N_d)/l, safety i_c/i_e: 4 to 5 in gravel, 6 to 7 in fine sand.", "Push on the floor: γ_w times the head that's left.", "Layers: draw it narrower by √(k_z/k_x) and use k′ = √(k_x k_z)."],
formulas:[["Laplace","∂²h/∂x² + ∂²h/∂z² = 0"],["Seepage","q = kH N_f/N_d"],["Equivalent k","k′ = √(k_x k_z)"],["FS piping","i_c/i_e"]],
sources:["PW; Geotechnical Engineering; Seepage Through Soil (class notes); DPP 01 Q11, Q14, Q19 with typed key; Permeability DPP Q12","Numbers in qa/act3_checks.py"]
});

NAGAR.q(3,{
t:"Why did the neighbour's wall crack when the tank was built next door?",short:"Stress distribution in soil",
sub:"Boussinesq point load; Westergaard; line, strip, circular and rectangular loads; Newmark's chart; 2:1 method; pressure bulbs; contact pressure",
builds:`<a href="#act3-q4">3.4 Effective stress</a>`,leads:`<a href="#act3-q7">3.7 Settlement</a>, 7.2 Bearing capacity`,
walk:{place:"Beside the bus-stand water tower",sk:"tilttank",why:["poor planning"],sees:"A heavy water tower was built on a raft right beside an old house. The house's near wall cracked within a year: the stress from the tower's raft spread sideways and down into the soil under the house's footing."},
talk:[
["n","The old house beside the water tower. A diagonal crack runs down the wall nearest the tower."],
["d","The tower stands on its own foundation. It doesn't even touch this house."],
["v","It touches the soil, and the soil touches the house. A load on the ground spreads downward and outward like a lamp's light, weaker as it spreads. Under the house's footing, the tower's stress added to the house's own."],
["d","How far does it spread?"],
["v","Far enough to matter to about one and a half to twice the width of the foundation, deeper under wide ones. Let's draw the bulb of stress under it."]],
feeling:`<p>A load on the surface does not push straight down into a column of soil. It spreads, like light from a lamp: strongest straight below, weaker with depth and with distance to the side. The contour of equal stress (say, 10 % of the surface pressure) is a pressure bulb. Two foundations close together have overlapping bulbs, and the soil between them carries both.</p>`,
voice:{who:"The soil between them speaks",text:`<p>I was carrying the old house quietly for fifty years. Then they put a tower beside it, and the tower's weight spread through me sideways. I could not tell whose load was whose. Under the near wall I carried both, and the wall cracked.</p>`},
theory:`<p>This part is for looking things up. The lesson above explains the formulas with numbers.</p>
<h4>One load on a point (Boussinesq)</h4>
<div class="eq">σ<sub>z</sub> = (3Q/(2πz²))[1/(1 + (r/z)²)]<sup>5/2</sup></div>
<p>Q is the load, z the depth and r the distance to the side. Under the load it's 0.4775Q/z². The soil is taken as elastic and the same everywhere.</p>
<p>Westergaard, for soil with many thin stiff layers: σ<sub>z</sub> = (Q/(πz²))[1/(1 + 2(r/z)²)]<sup>3/2</sup>. Under the load it's two thirds of Boussinesq's value.</p>
<h4>Other loads</h4>
<ul class="plain"><li>A long line with q on each metre, x to the side: σ<sub>z</sub> = (2q/(πz))[1/(1 + (x/z)²)]².</li>
<li>A circle of the radius R, under its centre: σ<sub>z</sub> = q[1 − (1/(1 + (R/z)²))<sup>3/2</sup>].</li>
<li>A rectangle: the value for a corner from a chart. Cut and add rectangles until they meet at your point.</li>
<li>Any shape: Newmark's chart ([[newm36]]).</li>
<li>Quick: the load spreads 1 to the side for every 2 down, σ<sub>z</sub> = qBL/((B + z)(L + z)).</li></ul>
<h4>How deep is it felt?</h4>
<p>A tenth of the pressure is left at about 2B under a square and 6B under a long strip ([[bulb]]). Under a stiff footing the pressure on the soil isn't even: on clay it's largest at the edges, on sand in the middle. Chapter 7.5 shows why.</p>
<p class="trap"><b>Where people slip in the exam.</b> Twice the depth gives a quarter of the stress, but only for a load on one point. And all these formulas give only the added stress. The weight of the soil itself comes on top.</p>`,
deriv:[{t:"Uniform circular load, below the centre",open:true,steps:["Ring of radius r, width dr, load dQ = q × 2πr dr, acting as a point load at radial distance r.","dσ<sub>z</sub> = [3 dQ/(2πz²)] × (1 + r²/z²)<sup>−5/2</sup>.","Integrate r from 0 to R (substitute u = 1 + r²/z²)."],res:"σ_z = q[1 − (1 + R²/z²)^(−3/2)]"}],
solved:[
{t:"One load of 500 kN",level:"basic",given:"500 kN on a point of the surface.",req:"The added stress 2 m and 4 m below it, and at 2 m depth 1 m to the side.",assume:"Boussinesq.",eq:"σ<sub>z</sub> = (3Q/(2πz²))[1 + (r/z)²]<sup>−5/2</sup>",
rows:[["<b>2 m below</b>","(3 × 500 kN)/(2π × (2 m)²)","59.7 kN/m²"],["<b>4 m below</b>","(3 × 500 kN)/(2π × (4 m)²)","14.9 kN/m²"],["<b>2 m deep, 1 m to the side</b>","59.7 kN/m² × [1 + (1/2)²]<sup>−5/2</sup>","34.2 kN/m²"]],
answer:"59.7, 14.9 and 34.2 kN/m².",meaning:"Beside the load there's still more than half. That's why the neighbour's house cracks.",mistakes:"People take the power 3/2, which belongs to the circle."},
{t:"The ring under the tower",level:"pre",given:"A ring, 8 m wide outside and 1 m broad, presses with 200 kN/m².",req:"The added stress 4 m below its centre.",assume:"A large circle minus a small one.",eq:"σ<sub>z</sub> = q[1 − (1 + (R/z)²)<sup>−3/2</sup>]",
rows:[["<b>Circle of 4 m</b> radius","1 − (1 + 1²)<sup>−1.5</sup>","0.646"],["<b>Circle of 3 m</b> radius, the hole","1 − (1 + 0.75²)<sup>−1.5</sup>","0.488"],["<b>Ring</b>","200 kN/m² × (0.6464 − 0.4880)","31.7 kN/m²"]],
answer:"31.7 kN/m².",meaning:"You can build any shape from simple ones, by adding and taking away.",mistakes:"People take one circle with the average radius. A circle is full, a ring isn't."},
{t:"The house's footing, quick and exact",level:"pre",given:"A square of 2 m with 150 kN/m².",req:"The added stress 2 m below it, by the 2 to 1 rule and by a circle of the same area.",assume:"Under the middle.",eq:"σ<sub>z</sub> = qB²/(B + z)²<br>σ<sub>z</sub> = q[1 − (1 + (R/z)²)<sup>−3/2</sup>]",
rows:[["<b>2 to 1</b>","(150 kN/m² × (2 m)²)/(2 m + 2 m)²","37.5 kN/m²"],["<b>Radius of the circle</b> with the same area","(2 m)/√π","1.128 m"],["<b>By the circle</b>","150 kN/m² × [1 − (1 + 0.564²)<sup>−1.5</sup>]","50.9 kN/m²"]],
answer:"37.5 and 50.9 kN/m².",meaning:"The quick rule gives the average over the area, the circle the value under the middle.",mistakes:"People take the quick value for the middle. There it's a quarter too small."}],
apply:`<div class="apply">
<p><span class="tag rec">Good practice</span>Before you build something heavy beside an old house, calculate what its footings will feel. And measure the levels of the house while you build.</p>
<p><span class="tag rec">Code permits / recommends</span>IS 1892, cl. 5.6.3.1: drill at least as deep as the new building adds more than a tenth of the stress that's already there. So the pressure bulb decides how deep you drill (chapter 3.9).</p>
<p><span class="tag acad">Academic simplification</span>The formulas are for even, elastic soil. Layers change the picture.</p></div>`,
code:[],codeNote:`See 3.9 for the IS 1892 clause.`,
stops:`Soil cannot "tell whose load is whose"; it superposes stresses linearly (in the elastic idealisation), which is exactly what the image says.`,
practice:[
{level:"basic",q:"Below a point load, doubling the depth changes the vertical stress by a factor of:",o:["½","¼","⅛","2"],a:1,w:"σ<sub>z</sub> ∝ 1/z².",src:"PW DPP, Vertical Stresses Q8 (key 4, as the ratio)"},
{level:"basic",q:"At r = 0, Westergaard's vertical stress compared with Boussinesq's is:",o:["Equal","2/3","3/2","1/2"],a:1,w:"Westergaard gives 1/π = 0.318, Boussinesq 3/(2π) = 0.478. The ratio is 2/3."},
{level:"pre",q:"By the 2:1 method, the stress at depth z below a B × L footing carrying q is:",o:["qBL/(B + z)(L + z)","qBL/(B + 2z)(L + 2z)","q/(1 + z)","qB/(B + z)"],a:0,w:"Spread at 1 horizontal to 2 vertical on each side."},
{level:"pre",q:"The pressure bulb of 0.1q extends deepest under a:",o:["Square footing","Strip footing of the same width","Circular footing","Point load"],a:1,w:"Strips spread in one direction only: about 6B against about 2B."},
{level:"main",ar:true,q:"Assertion (A): Under a rigid footing on clay, contact pressure is highest at the edges. Reason (R): A rigid footing settles uniformly, which on cohesive soil needs higher pressure at the edges.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"Uniform settlement of an elastic medium needs edge concentration."}],
remember:["One load: σ_z = (3Q/(2πz²))[1 + (r/z)²]^(−5/2). Under the load 0.4775 Q/z².", "Westergaard gives two thirds of it under the load.", "Circle, under its centre: q[1 − (1 + (R/z)²)^(−3/2)].", "Quick: q B L/((B + z)(L + z)).", "A tenth of the pressure reaches about 2B under a square and 6B under a strip."],
formulas:[["Boussinesq","σ_z = (3Q/2πz²)[1 + (r/z)²]^(−5/2)"],["Circular load","σ_z = q[1 − (1 + R²/z²)^(−3/2)]"],["2:1 method","σ_z = qBL/((B + z)(L + z))"],["Line load","σ_z = (2q/πz)[1 + (x/z)²]^(−2)"]],
sources:["PW; Geotechnical Engineering; Vertical Stresses (class notes); DPP 01 Q8, Q9 with typed key","Numbers in qa/act3_checks.py"]
});

NAGAR.q(3,{
t:"Why does the school keep sinking, years after it was built?",short:"Compressibility and consolidation",
sub:"av, mv, Cc, Cs; NC and OC clays, preconsolidation; Terzaghi's one-dimensional theory; Tv and U; cv from √t and log t; primary and secondary settlement",
builds:`<a href="#act3-q1">3.1 Phase relations</a>, <a href="#act3-q4">3.4 Effective stress</a>, <a href="#act3-q6">3.6 Stress distribution</a>`,leads:`7.2 Settlement limits, 3.10 Preloading and drains`,
walk:{place:"The school's east wing",sk:"school",why:["poor planning","corruption"],sees:"The school's east wing, built on the filled pond, has sunk about 19 cm more than the west. Cracks climb diagonally from every window corner, all leaning east. The doors jam. It has been sinking for years."},
talk:[
["n","Back at the school. Deivyanshuu sets a level on the classroom floor: the bubble runs hard to the east."],
["d","Bhaiya, the school is thirty years old. Why is it still going down? Shouldn't the ground have finished by now?"],
["v","A sand would have finished in days. This is clay from an old pond: the school's weight first went into the water in its pores. The clay can only compress as that water squeezes out, and in clay water moves very slowly."],
["d","So the load is being handed from the water to the grains, a little at a time."],
["v","Exactly. That handover is consolidation. Today you'll find how much the clay will compress in all, and how many years it takes."]],
feeling:`<p>Squeeze a wet sponge sealed in a plastic bag with a pinhole: at first the water inside takes your push and the sponge barely moves. As water seeps out through the pinhole, the sponge itself takes more of the load and compresses. A saturated clay under a new building is that sponge, and its pinholes are microscopic, so the squeezing takes years or decades.</p>
<p>How much it will finally settle depends on how compressible it is and how much the load raises the effective stress. How fast depends on its permeability and on how far the water has to travel to escape.</p>`,
voice:{who:"The pond clay speaks",text:`<p>When they built on me, my water took the weight first, and I barely moved. Then, drop by drop, the water left, and my grains had to carry what the water had carried. I have been doing that for thirty years. I am nearly done; but nobody asked how long it would take before they built.</p>`},
theory:`<p>This part is for looking things up. The lesson above shows where the formulas come from.</p>
<h4>How much does it sink?</h4>
<ul class="plain"><li>a<sub>v</sub> = Δe/Δσ′ and m<sub>v</sub> = a<sub>v</sub>/(1 + e₀). They change with the pressure.</li>
<li>Compression index C<sub>c</sub> = Δe/Δlog σ′. It stays the same along the straight part of the curve. Without a test take 0.009(w<sub>L</sub> − 10).</li>
<li>If the clay never carried more than today, it's normally consolidated. If it did, it's overconsolidated, with OCR = σ′<sub>p</sub>/σ′₀. σ′<sub>p</sub> is the old pressure. Below it use the small index C<sub>r</sub>.</li></ul>
<div class="eq">S = HC<sub>c</sub>/(1 + e₀) × log(σ′₁/σ′₀)<br>beyond the old pressure: S = H/(1 + e₀) × [C<sub>r</sub> log(σ′<sub>p</sub>/σ′₀) + C<sub>c</sub> log(σ′₁/σ′<sub>p</sub>)]<br>S = m<sub>v</sub>Δσ′H</div>
<h4>How long does it take? (Terzaghi)</h4>
<div class="eq">∂u/∂t = c<sub>v</sub> ∂²u/∂z²<br>c<sub>v</sub> = k/(m<sub>v</sub>γ<sub>w</sub>)<br>T<sub>v</sub> = c<sub>v</sub>t/d²</div>
<p>d is the longest way of the water: the whole thickness if it can leave only on one side, half of it if on both. U is the share that's done. Up to 60 % T<sub>v</sub> = (π/4)U². Above that T<sub>v</sub> = −0.933 log(1 − U) − 0.085. Remember 0.197 for half and 0.848 for 90 %.</p>
<p>c<sub>v</sub> comes from the test, from t₉₀ on a √t plot (Taylor) or t₅₀ on a log t plot (Casagrande).</p>
<p>The whole sinking has three parts: what happens at once, what happens while the water leaves, and the slow creep afterwards.</p>
<p class="trap"><b>Where people slip in the exam.</b> d is the way of the water and not always the thickness. Half the way needs a quarter of the time. And if the new pressure goes beyond the old one, split the sum into two parts.</p>`,
deriv:[
{t:"Settlement of an NC clay layer",open:true,
 steps:["Vertical strain = Δe/(1 + e₀) (solids volume constant); S = HΔe/(1 + e₀).","On the virgin line Δe = C<sub>c</sub> log(σ′₁/σ′₀)."],res:"S = H C_c/(1 + e_0) log(σ′_1/σ′_0)"},
{t:"Terzaghi's equation",
 steps:["A soil slice dz: the outflow of water equals the rate of volume decrease.","Darcy: flow = −(k/γ<sub>w</sub>)∂u/∂z, so the net outflow per unit volume = −(k/γ<sub>w</sub>)∂²u/∂z².","Volume change rate = m<sub>v</sub> ∂σ′/∂t = −m<sub>v</sub> ∂u/∂t (total stress constant).","Equate."],res:"∂u/∂t = c_v ∂²u/∂z², c_v = k/(m_v γ_w)"}],
sim:{name:"consol",title:"watch the clay consolidate",cap:"Settlement of the school's clay layer against time. Change the drainage (one face or two) and c<sub>v</sub>; the curve follows Terzaghi's U(T<sub>v</sub>)."},
solved:[
{t:"The clay under the school: how far and how long?",level:"main",given:"Normally consolidated clay, 4 m thick, e₀ = 1.1, C<sub>c</sub> = 0.45. In its middle σ′₀ = 60 kN/m², and the school adds 40. c<sub>v</sub> = 1.5 m² a year. Below it is rock.",req:"The final sinking, the time for half and for 90 %, and the time if there were sand below.",assume:"The clay is squeezed only downward.",eq:"S = HC<sub>c</sub>/(1 + e₀) × log(σ′₁/σ′₀)<br>t = T<sub>v</sub>d²/c<sub>v</sub>",
rows:[["<b>Final sinking</b>","4000 mm × 0.45/2.1 × log(100/60)","190 mm"],["<b>Way of the water:</b> only upward","the whole layer","d = 4 m"],["<b>Half of it</b> ([[consol]])","0.197 × 4²/1.5","2.1 years"],["<b>90 % of it</b>","0.848 × 4²/1.5","9.0 years"],["<b>With sand below,</b> d = 2 m","0.848 × 2²/1.5","2.3 years"]],
answer:"190 mm. Half after 2.1 years, 90 % after 9. With sand below 90 % after 2.3 years.",meaning:"One laboratory test before building would have told them.",mistakes:"People take the pressure at the top of the clay. Take it in the middle of the layer, because it stands for the whole of it."},
{t:"Clay that once carried more",level:"pre",given:"2 m of clay, σ′₀ = 50, old pressure 75 kN/m². C<sub>r</sub> = 0.05, C<sub>c</sub> = 0.25, e₀ = 1.40. The building adds 40 kN/m².",req:"The final sinking.",assume:"The new pressure is 90, more than the old one.",eq:"S = H/(1 + e₀) × [C<sub>r</sub> log(σ′<sub>p</sub>/σ′₀) + C<sub>c</sub> log(σ′₁/σ′<sub>p</sub>)]",
rows:[["<b>Up to the old pressure</b>","0.05 × log(75/50)","0.0088"],["<b>Beyond it</b>","0.25 × log(90/75)","0.0198"],["<b>Together</b>","(2000 mm)/2.40 × (0.0088 + 0.0198)","23.8 mm"]],
answer:"23.8 mm.",meaning:"The clay remembers its old load. The first 25 kN/m² cost hardly anything.",mistakes:"People use C<sub>c</sub> for the whole way and get 53 mm, more than twice as much."},
{t:"The void ratio at a higher pressure",level:"basic",given:"Normally consolidated clay: e = 1.00 at 85 and 0.80 at 465 kN/m².",req:"e at 600 kN/m².",assume:"A straight line over the logarithm of the pressure.",eq:"C<sub>c</sub> = Δe/Δlog σ′",
rows:[["<b>Slope of the line</b>","(1.00 − 0.80)/log(465/85)","C<sub>c</sub> = 0.271"],["<b>Go on along it</b>","0.80 − 0.271 × log(600/465)","0.77"]],
answer:"e = 0.77.",meaning:"So you can go from the pressures of the test to the ones on the site.",mistakes:"People go on along a straight line over the pressure itself. The clay gives way less and less, so only the logarithm makes a line."},
{t:"How far after one year?",level:"main",given:"2 m of clay between two layers of sand, 50 kN/m² are added. After one year half of the sinking is done. k = 3 mm a year. Take γ<sub>w</sub> = 10 kN/m³.",req:"The sinking after one year.",assume:"The water leaves on both sides, so d = 1 m.",eq:"c<sub>v</sub> = T<sub>v</sub>d²/t<br>m<sub>v</sub> = k/(c<sub>v</sub>γ<sub>w</sub>)<br>S = m<sub>v</sub>Δσ′H",
rows:[["<b>c<sub>v</sub></b> from the time","the water goes both ways, so d = 1 m; (0.196 × (1 m)²)/(1 year)","0.196 m² a year"],["<b>m<sub>v</sub></b> from c<sub>v</sub> and k","(0.003 m/year)/(0.196 m²/year × 10 kN/m³)","1.53 × 10⁻³ m²/kN"],["<b>Final sinking</b>","1.53 × 10<sup>−3</sup> m²/kN × 50 kN/m² × 2000 mm","153 mm"],["<b>After one year:</b> half of it","0.5 × 153 mm","76 mm"]],
answer:"76 mm after one year, 153 in the end.",meaning:"The question gives the time only so that you can find c<sub>v</sub>.",mistakes:"People answer 153 mm, and so does the printed key of this question. But after one year only half is done."}],
apply:`<div class="apply">
<p><span class="tag rec">Good practice</span>On soft clay, calculate how far each column sinks, and compare it with IS 1904 (chapter 7.5). If it's too much, press the ground first with earth and drains (chapter 3.10), or go through the clay with piles (chapter 7.3).</p>
<p><span class="tag rec">Good practice</span>For the school: first measure whether it still sinks. When it has nearly stopped, the east wing can be lifted, or it can get new supports that reach firm ground.</p>
<p><span class="tag acad">Academic simplification</span>Terzaghi's clay is squeezed only downward, and its c<sub>v</sub> stays the same. Real clay also creeps for years afterwards.</p></div>`,
code:[],codeNote:`IS 1904 (on disk) gives permissible settlements; it is quoted in Act 7 with the foundation design. IS 2720 Part 15 (oedometer test) is not on disk.`,
stops:`Clay does not grieve or wait; its slowness is permeability. But "the load handed from water to grains" is the exact content of effective-stress consolidation, and the time it takes is the exact content of c<sub>v</sub>.`,
practice:[
{level:"basic",q:"The time to reach a given degree of consolidation is proportional to:",o:["d","d²","1/d","√d"],a:1,w:"t = T<sub>v</sub>d²/c<sub>v</sub>."},
{level:"basic",q:"For a clay layer drained at both faces, the drainage path d is:",o:["The full thickness","Half the thickness","Twice the thickness","A quarter of the thickness"],a:1,w:"Water leaves through the nearer face."},
{level:"pre",q:"Clays M (e 0.575 → 0.510) and N (0.600 → 0.550) under the same pressure increment; k<sub>M</sub>/k<sub>N</sub> = 0.125. c<sub>v,M</sub>/c<sub>v,N</sub> is about:",o:["0.095","0.125","0.165","1.32"],a:0,w:"c<sub>v</sub> = k/(m<sub>v</sub>γ<sub>w</sub>), m<sub>v</sub> = Δe/(Δσ(1 + e₀)): 0.125 × 0.7572.",src:"PW DPP, Consolidation Q17 (key 0.095)"},
{level:"pre",q:"A 19 mm oedometer specimen compresses 2.1 mm to a void ratio of 0.62. Its initial void ratio is:",o:["0.72","0.82","0.92","0.62"],a:1,w:"H<sub>s</sub> = H/(1 + e) = (19 mm − 2.1 mm)/(1 + 0.62) = 10.43 mm. That's the height of the grains alone, and it doesn't change. e₀ = (19 mm)/(10.43 mm) − 1 = 0.82.",src:"PW DPP, Consolidation Q19 (key 0.82)"},
{level:"pre",q:"T<sub>v</sub> for 50 % average consolidation is about:",o:["0.05","0.197","0.5","0.848"],a:1,w:"(π/4)(0.5)² = 0.196."},
{level:"main",ar:true,q:"Assertion (A): An overconsolidated clay settles much less than a normally consolidated clay under the same load increment below its preconsolidation pressure. Reason (R): Below σ′<sub>p</sub> it follows the recompression line, with C<sub>r</sub> much smaller than C<sub>c</sub>.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"C<sub>r</sub> is typically 1/5 to 1/10 of C<sub>c</sub>."}],
remember:["m_v = a_v/(1 + e_0). Without a test C_c = 0.009(w_L − 10).", "S = H C_c/(1 + e_0) × log(σ′_1/σ′_0). Beyond the old pressure split it: first C_r, then C_c.", "t = T_v d²/c_v with c_v = k/(m_v γ_w). d is the way of the water.", "T_v = 0.197 for half and 0.848 for 90 %.", "Sinking at a time = U × final sinking."],
formulas:[["NC settlement","S = H C_c/(1 + e_0) log(σ′_1/σ′_0)"],["m_v settlement","S = m_v Δσ′ H"],["Coefficient of consolidation","c_v = k/(m_v γ_w)"],["Time factor","T_v = c_v t/d²"],["U ≤ 60 %","T_v = (π/4)U²"],["U > 60 %","T_v = −0.933 log(1 − U) − 0.085"]],
sources:["PW; Geotechnical Engineering; Compressibility and Consolidation 01–03 (class notes); DPP 01 Q8, Q14, Q17–Q20 with typed key (Q20 key gives the final settlement; see QA)","Numbers in qa/act3_checks.py"]
});
