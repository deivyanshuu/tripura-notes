/* Act 10: chapters 10.6–10.10. Numbers: _build/curriculum/qa/act10_checks.py */
NAGAR.q(10,{
t:"Why did the main burst when the valve shut?",short:"Pipe flow, networks and water hammer",
sub:"Laminar flow (Hagen–Poiseuille); turbulent flow, Darcy–Weisbach, friction factor; minor losses; series, parallel, equivalent pipes; siphons, branching pipes; maximum power transmission; Hardy Cross networks; water hammer and surge tanks",
builds:`<a href="#act10-q4">10.4 Bernoulli</a>, <a href="#act5-q12">5.12 Pipe walls</a>`,leads:`12.4 Distribution, <a href="#act10-q13">10.13 Penstocks</a>`,
walk:{photo:"a10-burst",place:"The rising main by the river",sk:"hammer",why:["poor engineering","poor planning"],sees:"The rising main from the river pumphouse has split along its length near the delivery valve. The night operator slammed the valve shut in a power cut; the pipe had no surge protection."},
talk:[
["n","The rising main by the river. A long split in the pipe, rusty water still seeping."],
["d","The pressure in this pipe was never high. How did it burst?"],
["v","Water moving at a metre and a half carries momentum. Stop it in an instant and that momentum turns into a pressure wave, running up and down the pipe at more than a kilometre a second. The rise is ρcV: nearly two megapascals here, almost two hundred metres of head, on a pipe built for forty."],
["d","Water hammer. A heavy column of water, stopped like a train."],
["v","Exactly. And in ordinary running the same pipe loses head to friction. Let's take both."]],
feeling:`<p>In a pipe, viscosity creates friction losses: in laminar flow (Re below about 2000) losses are proportional to velocity; in turbulent flow, roughly to its square, through the friction factor. Networks share the flow so that every loop's head losses balance. When flow is stopped suddenly, the water's compressibility and the pipe's elasticity let a pressure wave travel at speed c; if the valve closes faster than the wave's round trip 2L/c, the full Joukowsky rise ρcV arrives.</p>`,
voice:{who:"The rising main speaks",text:`<p>I carried the river up the bank for twenty years. One night the valve slammed, and the whole column of water stopped against it at once. A wave struck me at two hundred metres of head. Give me a slow valve and an air vessel, and I will never feel it.</p>`},
theory:`<p>This part is for looking things up. The lesson above shows where the formulas come from.</p>
<h4>Loss by friction</h4>
<div class="eq">h<sub>f</sub> = fLV²/(2gD) = fLQ²/(12.1D⁵)<br>laminar: h<sub>f</sub> = 32μVL/(ρgD²)</div>
<ul class="plain"><li>Laminar, Re below 2000: f = 64/Re, the speed is a parabola, and in the middle it's twice the average.</li>
<li>Turbulent in a smooth pipe: f = 0.316/Re<sup>0.25</sup> up to Re = 100 000. In a rough pipe at high Re only the roughness counts. In between use Moody's chart.</li>
<li>Some books use f′ = f/4 and write 4f′.</li>
<li>Small losses: entry 0.5V²/(2g), end V²/(2g), sudden widening (V₁ − V₂)²/(2g), bends and valves KV²/(2g).</li></ul>
<h4>Several pipes ([[ways106]])</h4>
<ul class="plain"><li>In a row: the same flow, the losses add up. One pipe instead: L/D⁵ = ΣL<sub>i</sub>/D<sub>i</sub>⁵.</li>
<li>Side by side: the same loss, the flows add up.</li>
<li>Loops, after Hardy Cross: ΔQ = −ΣrQ|Q|/(2Σr|Q|), with h<sub>f</sub> = rQ². If the formula has Q<sup>1.852</sup> (Hazen and Williams), put 1.852 for the 2.</li>
<li>Most power arrives if a third of the height is lost.</li></ul>
<h4>Water hammer</h4>
<div class="eq">c = √[(K/ρ)/(1 + KD/(Et))]<br>closed quicker than 2L/c: Δp = ρcV<br>closed slowly in the time T: Δp = ρLV/T</div>
<p>What helps: valves that close slowly, a cushion of air, a surge tank (chapter 10.13), valves that open when the pressure is too high.</p>
<p class="trap"><b>Where people slip in the exam.</b> Look which f the question means, the two differ by 4. In laminar flow the loss goes with V, in turbulent flow with V². And a valve that closes just a little quicker than 2L/c is as bad as one that closes at once.</p>`,
deriv:[{t:"Hagen–Poiseuille",open:true,steps:["Force balance on a cylinder of radius r: Δp πr² = τ 2πrL → τ = Δp r/2L.","Newton: τ = −μ du/dr → u = (Δp/4μL)(R² − r²).","Integrate: Q = πΔpR⁴/(8μL); V = Q/πR² = ΔpD²/(32μL)."],res:"h_f = 32μVL/(ρgD²)"},{t:"Joukowsky rise",open:false,steps:["A pressure wave moves upstream at c; behind it the water stops.","In time dt a length c dt of water, mass ρAc dt, loses velocity V.","Impulse: Δp A dt = ρAc dt V."],res:"Δp = ρcV"}],
sim:{name:"hammer",title:"close the valve",cap:"Pressure rise at the valve of a 2400 m main (V = 1.5 m/s, c = 1200 m/s) as the closure time changes. Rapid closure gives the full Joukowsky rise; slower closure, a fraction."},
solved:[
{t:"The night when the valve was shut",level:"main",given:"A pipe of 2400 m, 1.5 m/s, wave speed 1200 m/s.",req:"The rise of the pressure, and how slowly the valve must close.",assume:"No friction, closed at once.",eq:"Δp = ρcV<br>time there and back = 2L/c",
rows:[["<b>Rise of the pressure</b>","1000 kg/m³ × 1200 m/s × 1.5 m/s","1.8 × 10⁶ N/m²"],["<b>As a height of water</b>","(1.8 × 10<sup>6</sup> N/m²)/(9810 N/m³)","183 m"],["<b>There and back</b> ([[hammer]])","2 × 2400/1200","4 s"]],
answer:"183 m of water on top of the usual pressure. Anything quicker than 4 s is as bad as at once.",meaning:"A note \"close in 40 seconds\" would have saved the pipe.",mistakes:"People choose the pipe for the usual pressure. The worst moment decides."},
{t:"Three pipes",level:"pre",given:"(a) 0.3 m wide, 500 m long, between two tanks with 40 m difference, f = 0.04. (b) 0.2 m wide, downhill 1 in 10, the pressure stays the same, f = 0.02. (c) 150 mm, 150 m long, level, 1000 kN/m² of difference, oil with μ = 1 N·s/m².",req:"(a) The flow. (b) The speed. (c) The flow.",assume:"Small losses are left out.",eq:"h<sub>f</sub> = fLV²/(2gD)<br>laminar: V = ΔpD²/(32μL)",
rows:[["<b>(a) Speed</b>","√((40 m × 2 × 9.81 m/s² × 0.3 m)/(0.04 × 500 m))","3.43 m/s"],["<b>(a) Flow</b>","3.43 m/s × (π/4) × (0.3 m)²","0.24 m³/s"],["<b>(b) Loss on each metre</b> = the fall, 1 in √(10² + 1²)","1/√101","0.0995"],["<b>(b) Speed</b>","√((0.0995 × 2 × 9.81 m/s² × 0.2 m)/0.02)","4.42 m/s"],["<b>(c) Speed</b>","(1 000 000 N/m² × (0.15 m)²)/(32 × 1 N·s/m² × 150 m)","4.69 m/s"],["<b>(c) Flow</b>","4.69 m/s × (π/4) × (0.15 m)²","0.083 m³/s"]],
answer:"0.24 m³/s, 4.42 m/s, 83 litres a second.",meaning:"In (b) the friction eats just what the slope gives. That's why the pressure stays the same.",mistakes:"In (c) people use f = 0.02. First look whether it's laminar: with 1000 kg/m³ Re is only 700."},
{t:"A loop in the town, by Hardy Cross",level:"main",given:"100 litres a second share themselves between two pipes with h<sub>f</sub> = 1000Q² and 2000Q², Q in m³/s. The first guess is 50 and 50.",req:"The first correction, and the exact answer.",assume:"The loss goes with Q².",eq:"ΔQ = −ΣrQ|Q|/(2Σr|Q|)",
rows:[["<b>Loss around the loop,</b> plus one way, minus the other","1000 × 0.05² − 2000 × 0.05²","−2.5 m"],["<b>Below the line</b>","2 × (1000 × 0.05 + 2000 × 0.05)","300"],["<b>Correction</b>","2.5/300","0.0083 m³/s = 8.3 litres a second"],["<b>New flows</b>","50 + 8.3; 50 − 8.3, in litres a second","58.3 and 41.7 litres a second"],["<b>Exact:</b> both losses equal, so Q₁ = √2 Q₂","(100 × √2)/(1 + √2); 100/(1 + √2)","58.6 and 41.4 litres a second ✓"]],
answer:"58.3 and 41.7 after one step, exactly 58.6 and 41.4.",meaning:"One step already comes within a third of a litre.",mistakes:"People mix up the signs. Walk around the loop in one direction: flow with you is plus, against you minus."}],
apply:`<div class="apply">
<p><span class="tag rec">Good practice</span>A long main needs valves that close slowly, a cushion of air or a surge tank, valves that let air out at the highest points, and thrust blocks at the bends. And the pipe must bear the blow.</p>
<p><span class="tag acad">Academic simplification</span>These formulas are for one pipe. In a network the waves run into each other, and you need a computer.</p></div>`,
code:[],
stops:`The main did not "feel" the blow; an elastic pressure wave of amplitude ρcV raised the hoop stress pD/2t beyond the pipe's strength.`,
practice:[
{level:"basic",q:"In laminar pipe flow, f =",o:["0.316/Re<sup>0.25</sup>","64/Re","16/Re","0.02"],a:1,w:"Darcy convention."},
{level:"basic",q:"Head loss at a sudden expansion:",o:["(V<sub>1</sub>² − V<sub>2</sub>²)/2g","(V<sub>1</sub> − V<sub>2</sub>)²/2g","0.5V²/2g","V²/2g"],a:1,w:"Borda–Carnot."},
{level:"pre",q:"Maximum power is transmitted through a pipe when friction head equals:",o:["H/2","H/3","2H/3","H"],a:1,w:"η = 66.7 %."},
{level:"pre",q:"Valve closure is 'rapid' when closure time is less than:",o:["L/c","2L/c","L/2c","4L/c"],a:1,w:"Wave round trip."},
{level:"pre",q:"For pipes in parallel:",o:["Q is the same","Head loss is the same","Velocity is the same","Diameter is the same"],a:1,w:"Same end points."},
{level:"main",ar:true,q:"Assertion (A): A surge tank protects a penstock from water hammer. Reason (R): It provides a free surface close to the turbine that reflects pressure waves and absorbs the decelerating water column.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"10.13."}],
remember:["h_f = f L V²/(2 g D). Half the diameter, 32 times the loss.", "Laminar: f = 64/Re and h_f = 32 μ V L/(ρ g D²).", "In a row the losses add up, side by side they're equal.", "Most power: h_f = H/3.", "Hardy Cross: ΔQ = −ΣrQ|Q|/(2Σr|Q|).", "Water hammer: Δp = ρ c V if the valve closes quicker than 2 L/c."],
formulas:[["Hagen–Poiseuille","h_f = 32μVL/(ρgD²)"],["Darcy–Weisbach","h_f = fLV²/(2gD)"],["Joukowsky","Δp = ρcV"],["Hardy Cross","ΔQ = −ΣrQ|Q|/(nΣr|Q|^(n−1))"]],
sources:["PW; Fluid Mechanics; Laminar/Turbulent Flow, Pipe Flow (class notes); BL & Pipe Flow DPP Q8, Q9; Laminar DPP Q12 (typed key)","Numbers in qa/act10_checks.py"]
});

NAGAR.q(10,{
t:"Why does the speedboat struggle upstream?",short:"Boundary layer, drag and lift",
sub:"Boundary layer concept; displacement, momentum and energy thicknesses; laminar and turbulent layers on a flat plate; separation; drag (friction and pressure), Stokes' law; lift and circulation",
builds:`<a href="#act10-q6">10.6 Viscous flow</a>`,leads:`12.3 Sedimentation (Stokes' law)`,
walk:{place:"The river ferry point",sk:"pole",why:["poor planning"],sees:"The ferry's motorboat labours upstream against the flood current, its engine smoking. The boat was bought for still water; against a 4 m/s flood it needs more power than it has."},
talk:[
["n","The ferry point. The motorboat creeps upstream, engine roaring."],
["d","The water is smooth. What is it fighting?"],
["v","A thin layer next to its hull where the water is dragged along: the boundary layer. Its shear on the hull is skin friction. The faster the water passes the hull, the more it drags. Against a flood current, the relative speed is the boat's plus the river's."],
["d","And the dirt settling in the treatment tank?"],
["v","The same viscosity, the other way round: a slow grain feels drag, and falls at the speed where drag balances its weight. Stokes' law, for 12.3."]],
feeling:`<p>Near any surface the fluid sticks (no-slip), so velocity grows from zero at the wall to the free stream across a thin boundary layer. Inside it, viscosity matters; outside, the flow is nearly ideal. The layer begins laminar, thickens, and becomes turbulent. If the pressure rises along the surface (adverse gradient), the layer can separate, leaving a wake that causes pressure drag. Lift arises when circulation makes the flow faster on one side.</p>`,
voice:{who:"The ferry boat speaks",text:`<p>The water clings to my hull and drags at every square metre of me. Against the flood, it slides past me nearly twice as fast as I move over the ground. Give me a stronger engine, or wait for the river to calm.</p>`},
theory:`<p>This part is for looking things up. The lesson above explains the ideas.</p>
<h4>How thick is the slow layer?</h4>
<p>δ goes to where the water has 99 % of its full speed U. What the layer takes away is given as three thicknesses: δ* = ∫(1 − u/U)dy for the water, θ = ∫(u/U)(1 − u/U)dy for the momentum, δ<sub>E</sub> = ∫(u/U)(1 − u²/U²)dy for the energy. H = δ*/θ is about 2.6 if it's laminar. The friction at the wall is τ₀ = ρU² dθ/dx.</p>
<h4>Along a flat plate</h4>
<ul class="plain"><li>Laminar, Re<sub>x</sub> below 500 000: δ = 5x/√Re<sub>x</sub>, C<sub>D</sub> = 1.328/√Re<sub>L</sub>.</li>
<li>Turbulent: δ = 0.37x/Re<sub>x</sub><sup>1/5</sup>, C<sub>D</sub> = 0.074/Re<sub>L</sub><sup>1/5</sup> up to 10⁷ and 0.455/(log Re<sub>L</sub>)<sup>2.58</sup> above.</li>
<li>Pull F = C<sub>D</sub> × ½ρU² × A. For a plate A is the area that's wet, for a body the area seen from the front.</li></ul>
<h4>Whirls, falling grains, lift</h4>
<ul class="plain"><li>The flow leaves the wall where du/dy = 0 at the wall, behind the widest place ([[sep107]]). It helps to get narrow slowly.</li>
<li>Stokes, for Re below 1: F = 3πμdV, and a grain sinks with V = g(G − 1)d²/(18ν).</li>
<li>Lift = C<sub>L</sub> × ½ρU² × A. For 1 m of a wing it's ρUΓ, with the circulation Γ. A ball that spins gets lift too (Magnus).</li></ul>
<p class="trap"><b>Where people slip in the exam.</b> Use the speed of the water past the body, not the speed over the ground. A laminar layer grows with √x, a turbulent one with x<sup>4/5</sup>. And a smooth shape makes the whirls smaller, but not the friction.</p>`,
solved:[
{t:"The ferry against the flood",level:"pre",given:"200 m² of the hull are under water, 40 m long. The boat makes 6 m/s against a current of 4 m/s. ν = 10⁻⁶ m²/s.",req:"The pull by friction.",assume:"Like a flat plate, turbulent.",eq:"C<sub>D</sub> = 0.455/(log Re<sub>L</sub>)<sup>2.58</sup><br>F = C<sub>D</sub> × ½ρU²A",
rows:[["<b>Speed of the water past the hull</b>","6 m/s + 4 m/s","10 m/s"],["<b>Reynolds number</b>","(10 m/s × 40 m)/(10<sup>−6</sup> m²/s)","4 × 10⁸"],["<b>C<sub>D</sub></b>","0.455/8.602<sup>2.58</sup>","0.00177"],["<b>Pull</b>","0.00177 × ½ × 1000 kg/m³ × (10 m/s)² × 200 m² = 17 700 N","17.7 kN"]],
answer:"17.7 kN.",meaning:"In still water it would be 6.8 kN. The flood makes it 2.6 times as much.",mistakes:"People take 6 m/s, the speed over the ground. The hull only feels the water."},
{t:"A plate and a grain of silt",level:"basic",given:"(a) A smooth plate of 1 m in water at 0.5 m/s. (b) A grain of 0.02 mm, G = 2.65. ν = 10⁻⁶ m²/s.",req:"(a) δ at the end of the plate and C<sub>D</sub>. (b) How fast the grain sinks.",assume:"(a) laminar, (b) Stokes.",eq:"δ = 5x/√Re<sub>x</sub><br>V = g(G − 1)d²/(18ν)",
rows:[["<b>(a) Reynolds number</b>","(0.5 m/s × 1 m)/(10<sup>−6</sup> m²/s)","500 000, just laminar"],["<b>(a) Thickness</b>","(5 × 1 m)/√500 000 = 0.0071 m","7.1 mm"],["<b>(a) C<sub>D</sub></b>","1.328/√500 000","0.0019"],["<b>(b) Speed</b>","(9.81 m/s² × 1.65 × (0.00002 m)²)/(18 × 10<sup>−6</sup> m²/s) = 0.00036 m/s","0.36 mm/s"]],
answer:"7.1 mm, 0.0019, 0.36 mm/s.",meaning:"The grain needs 46 minutes for one metre. So the tank of the water works must be large and calm (chapter 12.3).",mistakes:"In (b) people put in μ for ν. Then the density must stand in the formula too."}],
apply:`<div class="apply">
<p><span class="tag rec">Good practice</span>Give bridge piers a shape that gets narrow slowly. The river pushes them less and digs less. And a clean hull saves fuel.</p>
<p><span class="tag acad">Academic simplification</span>A hull isn't a flat plate. It also makes waves and whirls, and they pull in addition.</p></div>`,
code:[],
stops:`Water does not "cling" by intent: the no-slip condition is a property of viscous fluids at solid walls, and the drag is its integrated shear.`,
practice:[
{level:"basic",q:"For a laminar boundary layer on a flat plate, δ varies as:",o:["x","x<sup>1/2</sup>","x<sup>4/5</sup>","x²"],a:1,w:"δ = 5x/√Re<sub>x</sub>."},
{level:"basic",q:"Separation occurs where:",o:["∂p/∂x < 0","∂u/∂y at the wall = 0","Velocity is maximum","Re is low"],a:1,w:"Adverse gradient."},
{level:"pre",q:"Stokes' drag on a sphere:",o:["3πμDV","6πμDV","πμDV","½ρV²A"],a:0,w:"Re < 1."},
{level:"pre",q:"Shape factor δ*/θ for the Blasius laminar profile is about:",o:["1.3","2.59","3.5","1.0"],a:1,w:"Turbulent about 1.3."},
{level:"pre",q:"Streamlining a body mainly reduces:",o:["Skin friction","Pressure (form) drag","Lift","Buoyancy"],a:1,w:"Delays separation."},
{level:"main",ar:true,q:"Assertion (A): A golf ball's dimples reduce its drag. Reason (R): They trigger a turbulent boundary layer that separates later, narrowing the wake.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"Drag crisis."}],
remember:["Laminar: δ = 5x/√Re_x and C_D = 1.328/√Re_L. Turbulent: δ = 0.37x/Re_x^0.2.", "C_D turbulent: 0.074/Re_L^0.2 up to 10⁷, above 0.455/(log Re_L)^2.58.", "Pull F = C_D × ½ρU²A, with the speed of the water past the body.", "The flow leaves the wall where du/dy = 0 there.", "Stokes: F = 3πμdV and V = g(G − 1)d²/(18ν)."],
formulas:[["Laminar thickness","δ = 5x/√Re_x"],["Drag","F = CD ½ρU²A"],["Settling","V_s = g(G − 1)d²/(18ν)"],["Kutta–Joukowski","L = ρUΓ"]],
sources:["PW; Fluid Mechanics; Boundary Layer Theory (class notes); BL DPP Q5 (typed key)","Numbers in qa/act10_checks.py"]
});

NAGAR.q(10,{
t:"Why did the canal overflow?",short:"Open channels: uniform flow and specific energy",
sub:"Channel geometry; velocity distribution, α and β; Chézy and Manning; most economical sections; specific energy, critical depth, alternate depths; Froude number; specific force; transitions",
builds:`<a href="#act10-q4">10.4 Energy</a>`,leads:`<a href="#act10-q9">10.9 GVF</a>, 11.8 Canals`,
walk:{photo:"a10-weed",place:"The irrigation canal",sk:"siltline",why:["poor engineering","climate change"],sees:"The irrigation canal is brimming over its banks at a flow it once carried with a metre to spare. Its bed is choked with silt and weed; nobody has cleaned it for years."},
talk:[
["n","The canal, brown and brimming, water lapping over the bank into a field."],
["d","The same flow as always, and now it overflows?"],
["v","The weeds and silt made it rough. Manning's n rose, the water slowed, and to pass the same discharge it had to flow deeper. Depth is how a canal pays for roughness."],
["d","So cleaning is not housekeeping; it is capacity."],
["v","Exactly. Let's compute the depth before and after."]],
feeling:`<p>In uniform flow the water slides down the slope with gravity balanced by friction, at a 'normal depth' set by discharge, slope, shape and roughness. Specific energy (depth plus velocity head) has a minimum at the critical depth: deeper, slower flow is subcritical (Fr &lt; 1, disturbances travel upstream), shallower, faster flow supercritical (Fr &gt; 1).</p>`,
voice:{who:"The canal speaks",text:`<p>My bed was clean and my water ran quick and shallow. Then silt and weeds slowed me, and to carry the same water I had to rise. Clean me, and I will stay inside my banks.</p>`},
theory:`<p>This part is for looking things up. The lesson above shows where the formulas come from.</p>
<h4>Uniform flow</h4>
<div class="eq">V = (1/n)R<sup>2/3</sup>S<sup>1/2</sup><br>V = C√(RS), with C = R<sup>1/6</sup>/n<br>R = A/P</div>
<p>The first is Manning's formula, the second Chézy's. n is about 0.013 for concrete, 0.020 to 0.025 for clean earth and more than 0.030 with weeds.</p>
<h4>The best shape</h4>
<p>Least contact for the same area: a rectangle twice as wide as deep, half a hexagon, or a triangle with a right angle. For the first two R = y/2. For given sloping sides, the width at the top is twice the length of one side.</p>
<h4>Energy above the bed</h4>
<div class="eq">E = y + q²/(2gy²)<br>y<sub>c</sub> = (q²/g)<sup>1/3</sup><br>E<sub>c</sub> = 1.5y<sub>c</sub><br>Fr = V/√(gD)</div>
<ul class="plain"><li>q is the flow on one metre of width, D = A/T. These formulas for y<sub>c</sub> and E<sub>c</sub> are for a rectangle. For any shape Q²T/(gA³) = 1 at the critical depth.</li>
<li>Two depths with the same E are alternate depths ([[energy]]). Two depths with the same specific force Q²/(gA) + Aȳ belong to a jump (chapter 10.10).</li>
<li>A step in the bed of the height Δz takes Δz away from E. If less than E<sub>c</sub> is left, the water piles up in front of it. A narrow place works in the same way.</li></ul>
<p class="trap"><b>Where people slip in the exam.</b> The critical depth depends only on the flow and the shape, not on slope or roughness. Over a stone calm water dips and shooting water rises.</p>`,
deriv:[{t:"Critical depth",open:true,steps:["E = y + q²/(2gy²).","dE/dy = 1 − q²/(gy³) = 0.","So y<sub>c</sub>³ = q²/g; at y<sub>c</sub>, V²/2g = y<sub>c</sub>/2, so E<sub>c</sub> = 1.5y<sub>c</sub> and Fr = 1."],res:"y_c = (q²/g)^1/3, E_c = 1.5 y_c"}],
sim:{name:"spenergy",title:"read the E–y curve",cap:"Specific energy diagram for a 4 m wide rectangular channel. Change the discharge and the depth; see the critical point and the alternate depth."},
solved:[
{t:"The canal, clean and full of weeds",level:"main",given:"A rectangle, 4 m wide, 1.5 m deep, slope 0.0004. n = 0.015 when clean, 0.025 with weeds.",req:"Speed and flow when clean, speed with weeds at the same depth, the critical depth and Fr.",assume:"Uniform flow.",eq:"V = (1/n)R<sup>2/3</sup>S<sup>1/2</sup>",
rows:[["<b>Area, wet edge and R</b>","4 m × 1.5 m = 6 m²; 4 m + 2 × 1.5 m = 7 m; (6 m²)/(7 m)","0.857 m"],["<b>Speed, clean</b>","(1/0.015) × 0.857<sup>2/3</sup> × √0.0004","1.20 m/s"],["<b>Flow</b>","1.203 m/s × 6 m²","7.22 m³/s"],["<b>Speed with weeds</b>","(1/0.025) × 0.857<sup>2/3</sup> × √0.0004","0.72 m/s"],["<b>Critical depth</b>","q = (7.22 m³/s)/(4 m) = 1.805 m²/s; ((1.805 m²/s)²/(9.81 m/s²))<sup>1/3</sup>","0.69 m"],["<b>Froude number</b>","(1.20 m/s)/√(9.81 m/s² × 1.5 m)","0.31: calm"]],
answer:"1.20 m/s and 7.22 m³/s. With weeds 0.72 m/s.",meaning:"For the same flow the weedy canal must be 2.19 m deep, and that's higher than its banks ([[manning]]).",mistakes:"People take the depth for R. That's only right if the river is much wider than deep."},
{t:"When the speed isn't the same everywhere",level:"pre",given:"Over the depth y₀ the speed is (a) V = k√y, (b) V = ky².",req:"(a) α. (b) β.",assume:"A wide channel.",eq:"α = ∫V³dA/(V̄³A)<br>β = ∫V²dA/(V̄²A)",
rows:[["<b>(a) Average speed</b>","(1/y₀)∫k√y dy","⅔k√y₀"],["<b>(a) Average of V³</b>","(1/y₀)∫k³y<sup>1.5</sup> dy","0.4k³y₀<sup>1.5</sup>"],["<b>(a) α</b>","0.4/(2/3)³","1.35"],["<b>(b) Average speed</b>","(1/y₀)∫ky² dy","ky₀²/3"],["<b>(b) Average of V²</b>","(1/y₀)∫k²y⁴ dy","k²y₀⁴/5"],["<b>(b) β</b>","(1/5)/(1/3)²","1.8"]],
answer:"α = 1.35, β = 1.8.",meaning:"The more uneven the speed, the more energy the water has compared with its average.",mistakes:"People take the average first and then the third power. The average of the cubes is larger than the cube of the average."}],
apply:`<div class="apply">
<p><span class="tag rec">Good practice</span>Clean a canal before every season. Line it with concrete where weeds and leaks are bad (chapter 11.8). And build the banks higher than the water.</p>
<p><span class="tag acad">Academic simplification</span>We take n as fixed. In reality it changes with the depth and the season.</p></div>`,
code:[],
stops:`The canal does not "rise" by choice: Manning's equation fixes the depth needed to pass Q at the new roughness.`,
practice:[
{level:"basic",q:"For the most economical rectangular channel:",o:["b = y","b = 2y","b = 3y","b = y/2"],a:1,w:"R = y/2."},
{level:"basic",q:"Specific energy at critical depth in a rectangular channel:",o:["y<sub>c</sub>","1.5y<sub>c</sub>","2y<sub>c</sub>","0.5y<sub>c</sub>"],a:1,w:"Derived above."},
{level:"pre",q:"Critical depth for q = 2 m²/s:",o:["0.47 m","0.74 m","1.0 m","1.36 m"],a:1,w:"y<sub>c</sub> = (q²/g)<sup>1/3</sup> = ((2 m²/s)²/(9.81 m/s²))<sup>1/3</sup> = 0.74 m."},
{level:"pre",q:"In subcritical flow over a small hump, the water surface:",o:["Rises","Falls","Stays level","Becomes critical"],a:1,w:"Specific energy falls."},
{level:"pre",q:"A wide canal carries 3 m³/s on each metre of its width, 1.2 m deep. The flow is:",o:["Critical, Fr = 1","Supercritical, Fr = 1.37","Subcritical, Fr = 0.73","Subcritical, Fr = 0.53"],a:2,w:"V = q/y = (3 m²/s)/(1.2 m) = 2.5 m/s."},
{level:"main",ar:true,q:"Assertion (A): The most efficient trapezoidal section is half a regular hexagon. Reason (R): For a given area it has the least wetted perimeter among trapezoids.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"Max R."}],
remember:["V = (1/n) R^(2/3) S^(1/2), with R = A/P.", "Best shapes: rectangle B = 2y, half a hexagon, triangle with a right angle. R = y/2 for the first two.", "E = y + q²/(2 g y²). Rectangle: y_c = (q²/g)^(1/3) and E_c = 1.5 y_c. Any shape: Q² T = g A³.", "Fr = V/√(g D). Below 1 calm, above 1 shooting.", "Stone in the bed: calm water dips, shooting water rises. If the stone is too high, the water piles up."],
formulas:[["Manning","V = (1/n)R^2/3 S^1/2"],["Specific energy","E = y + q²/(2gy²)"],["Critical depth","y_c = (q²/g)^1/3"],["Froude","Fr = V/√(gD)"]],
sources:["PW; OCF; Open Channel Properties DPP Q7, Q8, Q13; Uniform Flow and Energy Depth DPP (typed keys)","Numbers in qa/act10_checks.py"]
});

NAGAR.q(10,{
t:"Why did the fields above the weir flood?",short:"Gradually varied flow",
sub:"Assumptions; the GVF equation; channel slope classes (mild, steep, critical, horizontal, adverse); the twelve profiles; controls; computation by direct step and standard step",
builds:`<a href="#act10-q8">10.8 Uniform flow</a>`,leads:`<a href="#act10-q10">10.10 Hydraulic jump</a>, 11.11 River training`,
walk:{place:"Upstream of the weir",sk:"flood",why:["poor planning","climate change"],sees:"Upstream of the town's weir, fields a kilometre away are waterlogged. The weir was raised to store more water; nobody computed how far upstream the raised water level would reach."},
talk:[
["n","Fields upstream of the weir, standing water between the crop rows."],
["d","The weir is a kilometre away. How can it flood these fields?"],
["v","On a mild slope, a raised weir backs the water up in a long, gently curving surface: the backwater curve, an M1 profile. Its depth fades towards normal depth only very far upstream."],
["d","So raising the weir raised the water for kilometres."],
["v","Exactly. The GVF equation tells us how fast the depth changes with distance; the step method adds it up."]],
feeling:`<p>Where something disturbs uniform flow (a weir, a fall, a change of slope), the depth changes gradually over long distances. The rate depends on how far the depth is from normal (friction vs slope) and from critical (Froude number). The twelve classic profiles follow from the signs of these two differences.</p>`,
voice:{who:"The backwater speaks",text:`<p>They raised the weir a metre, and I rose a metre at its crest. I could not stop there: the water behind me had to be higher still to push through, all the way back to the fields. Ask me how far I reach before you raise the weir.</p>`},
theory:`<p>This part is for looking things up. The lesson above explains how the curves are made.</p>
<h4>The equation</h4>
<div class="eq">dy/dx = (S<sub>0</sub> − S<sub>f</sub>)/(1 − Fr²)</div>
<p>S₀ is the slope of the bed and S<sub>f</sub> the loss by friction, from Manning's formula at the depth that's there. It holds if the depth changes slowly.</p>
<h4>The curves ([[gvf109]])</h4>
<ul class="plain"><li>Mild slope (y<sub>n</sub> above y<sub>c</sub>): M1 behind a weir, M2 before a fall, M3 behind a gate.</li>
<li>Steep slope (y<sub>n</sub> below y<sub>c</sub>): S1, S2, S3. Critical slope: C1, C3. Level bed: H2, H3. Rising bed: A2, A3. Twelve in all.</li>
<li>In the zones 1 and 3 the depth grows along the flow, in zone 2 it shrinks.</li>
<li>Calm flow is ruled from downstream, shooting flow from upstream. Begin the calculation there.</li></ul>
<h4>How to calculate them</h4>
<p>Direct step: choose the depths and find the length between them, Δx = (E₂ − E₁)/(S₀ − S<sub>f</sub>), with the average S<sub>f</sub>. Standard step: choose the places and try depths until the energy fits. You need that for real rivers.</p>
<p class="trap"><b>Where people slip in the exam.</b> A curve comes to the normal depth slowly and never quite reaches it. The critical depth it would cross at a right angle. And first decide whether the slope is mild or steep: compare y<sub>n</sub> with y<sub>c</sub>.</p>`,
solved:[
{t:"How far does the raised weir reach?",level:"main",given:"The canal of chapter 10.8: 4 m wide, n = 0.015, S₀ = 0.0004, 7.22 m³/s, y<sub>n</sub> = 1.5 m, y<sub>c</sub> = 0.69 m. At the weir the water is 2.5 m deep.",req:"The kind of curve, how fast the depth changes at the weir, and the way from 2.5 to 2.4 m.",assume:"Direct step.",eq:"dy/dx = (S₀ − S<sub>f</sub>)/(1 − Fr²)<br>Δx = (E₁ − E₂)/(S₀ − S<sub>f</sub>)",
rows:[["<b>Which curve?</b> 2.5 m is above y<sub>n</sub> and y<sub>c</sub>, on a mild slope","2.5 > 1.5 > 0.69","M1 ([[backwater]])"],["<b>Speed and R</b> at the weir","7.22/(4 × 2.5); 10/9","0.722 m/s; 1.11 m"],["<b>Friction</b> there","(0.015 × 0.722)²/1.111<sup>4/3</sup>","S<sub>f</sub> = 0.000102"],["<b>Fr²</b>","0.722²/(9.81 × 2.5)","0.021"],["<b>Change of the depth</b>","(0.0004 − 0.000102)/(1 − 0.021)","0.000304: 30 cm in a kilometre"],["<b>Energy</b> at 2.5 and 2.4 m","2.5 + 0.722²/19.62; 2.4 + 0.752²/19.62","2.527 and 2.429 m"],["<b>Way</b> with the average S<sub>f</sub> = 0.000108","(2.5266 − 2.4288)/(0.0004 − 0.000108)","335 m"]],
answer:"M1. The water is 10 cm lower only after 335 m.",meaning:"Until it's back to nearly 1.6 m it takes 4.6 km. All fields on this way lie lower than the water.",mistakes:"People draw a level line from the weir. The water still has to flow, so its surface falls a little, and it reaches further."}],
apply:`<div class="apply">
<p><span class="tag rec">Good practice</span>Before you build a weir or a narrow bridge, calculate how far the water rises, and talk to the people whose land lies there (chapter 11.9).</p>
<p><span class="tag acad">Academic simplification</span>This is for a canal with the same shape everywhere. In a river you need measured cross-sections and the standard step.</p></div>`,
code:[],
stops:`The backwater does not "push" by itself: each section needs depth enough that friction on the slope carries the flow; behind a control, that requirement propagates upstream in subcritical flow.`,
practice:[
{level:"basic",q:"The profile upstream of a weir on a mild slope is:",o:["M1","M2","M3","S1"],a:0,w:"Backwater."},
{level:"basic",q:"The profile approaching a free overfall on a mild slope is:",o:["M1","M2","M3","H2"],a:1,w:"Drawdown."},
{level:"pre",q:"For a steep slope:",o:["y<sub>n</sub> > y<sub>c</sub>","y<sub>n</sub> < y<sub>c</sub>","y<sub>n</sub> = y<sub>c</sub>","y<sub>n</sub> infinite"],a:1,w:"Definition."},
{level:"pre",q:"In the GVF equation, the denominator is:",o:["S<sub>0</sub> − S<sub>f</sub>","1 − Fr²","1 + Fr²","Fr² − 1"],a:1,w:"dE/dy."},
{level:"pre",q:"Total number of GVF profiles:",o:["9","10","12","15"],a:2,w:"M3, S3, C2, H2, A2 (with C counted as 2: C1, C3)."},
{level:"main",ar:true,q:"Assertion (A): Subcritical flow profiles are computed from a downstream control. Reason (R): In subcritical flow, small disturbances travel upstream.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"Fr < 1."}],
remember:["dy/dx = (S_0 − S_f)/(1 − Fr²).", "Letter: M mild, S steep, C critical, H level, A rising. Number: 1 above both lines, 2 between, 3 below.", "M1 behind a weir, M2 before a fall, M3 behind a gate.", "Calm flow: begin downstream. Shooting flow: begin upstream.", "Direct step: Δx = (E_2 − E_1)/(S_0 − S_f) with the average S_f."],
formulas:[["GVF","dy/dx = (S_0 − S_f)/(1 − Fr²)"],["Direct step","Δx = (E_2 − E_1)/(S_0 − S̄_f)"],["Friction slope","S_f = n²V²/R^4/3"]],
sources:["PW; OCF; Gradually Varied Flow (class notes, DPP)","Numbers in qa/act10_checks.py"]
});

NAGAR.q(10,{
t:"Why was the weir's apron torn away?",short:"Hydraulic jump, flow controls and surges",
sub:"Rapidly varied flow; the hydraulic jump: sequent depths, energy loss, length, types; location of a jump; stilling basins; sluice gates and weirs as controls; positive and negative surges",
builds:`<a href="#act10-q8">10.8 Specific force</a>, <a href="#act10-q9">10.9 Controls</a>`,leads:`11.9 Energy dissipators`,
walk:{photo:"a10-jump",place:"Below the weir",sk:"jump",why:["poor engineering","climate change"],sees:"Below the weir, the water roars over the crest, races down the glacis and suddenly leaps up in a churning wall of foam. The jump has moved off the concrete apron in recent big floods; the river bed below it is scoured into a deep hole and the apron's end has collapsed into it."},
talk:[
["n","Below the weir. A white, roaring wall of water stands across the river."],
["d","Fast and shallow, then suddenly slow and deep. Why does it leap?"],
["v","Supercritical flow cannot stay that way when the river below is deep and slow. It jumps to the deeper sequent depth, and in the turmoil it destroys a great deal of energy. That is good, if it happens on concrete built for it."],
["d","And in bigger floods the jump moved."],
["v","The tailwater did not rise as much as the jump needed, so it swept downstream off the apron, onto the bare bed. Let's compute the sequent depth and the energy it must destroy."]],
feeling:`<p>A hydraulic jump is the abrupt change from supercritical to subcritical flow. Momentum is conserved across it (specific force equal), energy is not: the turbulent roller converts it to heat. The jump forms where the tailwater depth equals the sequent depth of the incoming flow; if the tailwater is lower, the jump moves downstream; if higher, it drowns.</p>`,
voice:{who:"The jump speaks",text:`<p>I am the river losing its temper so that it can be calm. I belong on stone. In the great floods the tailwater was too low to hold me, and I ran off the apron and tore the bed.</p>`},
theory:`<p>This part is for looking things up. The lesson above shows where the formulas come from.</p>
<h4>The jump in a rectangular channel</h4>
<div class="eq">y<sub>2</sub>/y<sub>1</sub> = ½[√(1 + 8Fr<sub>1</sub>²) − 1]<br>E<sub>L</sub> = (y<sub>2</sub> − y<sub>1</sub>)³/(4y<sub>1</sub>y<sub>2</sub>)<br>y<sub>1</sub>y<sub>2</sub>(y<sub>1</sub> + y<sub>2</sub>) = 2q²/g</div>
<p>y₁ and Fr₁ belong to the shooting water before it, y₂ to the calm water behind it. E<sub>L</sub> is the energy that's destroyed. The jump is about 6 times y₂ long. Its five kinds stand in the table of the lesson. Between Fr₁ = 2.5 and 4.5 it swings, so avoid that.</p>
<h4>Gates and basins</h4>
<ul class="plain"><li>Gate with the opening a: Q = C<sub>d</sub>ba√(2gy₁), y₁ being the depth in front of it.</li>
<li>A stilling basin holds the jump with blocks and a sill. Its floor must lie so deep that the river fits to y₂ at all flows ([[tail]]).</li></ul>
<h4>Waves</h4>
<ul class="plain"><li>A small wave runs with √(gy) against the water, so upstream with √(gy) − V.</li>
<li>A step of water: c = √[gy₂(y₁ + y₂)/(2y₁)]. A rising one stays steep, a falling one gets flat.</li></ul>
<p class="trap"><b>Where people slip in the exam.</b> In a jump the energy isn't kept, only push and momentum together. Check the basin for small and large floods. And in shooting water no wave runs upstream.</p>`,
deriv:[{t:"Sequent depth",open:true,steps:["Momentum per unit width: ½γy<sub>1</sub>² − ½γy<sub>2</sub>² = ρq(V<sub>2</sub> − V<sub>1</sub>).","With V = q/y: (y<sub>1</sub>² − y<sub>2</sub>²)/2 = (q²/g)(1/y<sub>2</sub> − 1/y<sub>1</sub>), so y<sub>1</sub>y<sub>2</sub>(y<sub>1</sub> + y<sub>2</sub>) = 2q²/g.","Solve the quadratic for y<sub>2</sub>/y<sub>1</sub> with Fr<sub>1</sub>² = q²/(gy<sub>1</sub>³)."],res:"y_2/y_1 = ½[√(1 + 8Fr_1²) − 1]"}],
sim:{name:"jump",title:"hold the jump",cap:"Hydraulic jump in a rectangular channel. Change the incoming depth and discharge; see the sequent depth, energy loss, jump type and whether the tailwater holds the jump on the apron."},
solved:[
{t:"The jump below the weir",level:"main",given:"5 m³/s on each metre, 0.5 m deep at the foot of the weir.",req:"Fr₁, y₂, the energy that's destroyed, the length and the kind.",assume:"A level floor.",eq:"y₂ = (y₁/2)[√(1 + 8Fr₁²) − 1]<br>E<sub>L</sub> = (y₂ − y₁)³/(4y₁y₂)",
rows:[["<b>Speed</b>","(5 m²/s)/(0.5 m)","10 m/s"],["<b>Froude number</b>","(10 m/s)/√(9.81 m/s² × 0.5 m)","4.52"],["<b>Depth behind it</b> ([[jump]])","0.25 × [√(1 + 8 × 4.52²) − 1]","2.95 m"],["<b>Energy destroyed</b>","2.45³/(4 × 0.5 × 2.95)","2.5 m"],["<b>Power</b> on each metre","9.81 × 5 × 2.5","123 kW"],["<b>Length</b>","6 × 2.95","18 m"],["<b>Kind</b>","4.5 is the border","between swinging and steady"]],
answer:"Fr₁ = 4.52, y₂ = 2.95 m, 2.5 m or 123 kW destroyed, 18 m long.",meaning:"If the river stands lower than 2.95 m, the jump leaves the concrete and digs the hole.",mistakes:"People use Bernoulli from one side to the other. In the foam energy is lost, so it doesn't hold."},
{t:"Two waves",level:"pre",given:"(a) A step of 0.6 m runs into still water 1.8 m deep. (b) Water 1.6 m deep flows at 2.4 m/s, take g = 10.",req:"(a) How fast it runs. (b) How fast a small wave gets upstream.",assume:"Rectangular channel.",eq:"c = √[gy₂(y₁ + y₂)/(2y₁)]<br>upstream: √(gy) − V",
rows:[["<b>(a)</b> y₂ = 1.8 + 0.6 = 2.4 m","√[(9.81 m/s² × 2.4 m × (1.8 m + 2.4 m))/(2 × 1.8 m)]","5.24 m/s"],["<b>(b)</b>","√(10 m/s² × 1.6 m) − 2.4 m/s","1.6 m/s"]],
answer:"5.24 and 1.6 m/s.",meaning:"If the water in (b) were faster than 4 m/s, no wave could get upstream at all.",mistakes:"In (b) people add the 2.4. Upstream the wave runs against the water."}],
apply:`<div class="apply">
<p><span class="tag rec">Good practice</span>Design the basin for every flow, not only for one flood. Draw both curves as in the lesson. And lay blocks and loose stones on the bed behind the concrete (chapter 11.9).</p>
<p><span class="tag acad">Academic simplification</span>The formula is for a level floor and a rectangle. On a slope or in a river it's a little different.</p></div>`,
code:[],
stops:`The jump has no temper: momentum balance fixes y<sub>2</sub>, and turbulence in the roller dissipates the energy difference as heat and noise.`,
practice:[
{level:"basic",q:"Across a hydraulic jump, which is conserved?",o:["Energy","Momentum (specific force)","Depth","Velocity"],a:1,w:"Energy is lost."},
{level:"basic",q:"A steady jump has Fr<sub>1</sub> in the range:",o:["1–1.7","2.5–4.5","4.5–9","> 9"],a:2,w:"Good dissipation, stable."},
{level:"pre",q:"Sequent depth ratio for Fr<sub>1</sub> = 3:",o:["2.0","3.77","4.5","6.0"],a:1,w:"y<sub>2</sub>/y<sub>1</sub> = ½(√(1 + 8 Fr<sub>1</sub>²) − 1) = ½(√(1 + 8 × 9) − 1) = ½(√73 − 1) = 3.77."},
{level:"pre",q:"If tailwater depth is less than the sequent depth, the jump:",o:["Drowns","Moves downstream","Moves upstream","Disappears"],a:1,w:"Insufficient downstream force."},
{level:"pre",q:"Energy loss in a jump from 0.5 m to 2.5 m:",o:["0.8 m","1.6 m","2.0 m","3.2 m"],a:1,w:"E<sub>L</sub> = (y<sub>2</sub> − y<sub>1</sub>)³/(4 y<sub>1</sub> y<sub>2</sub>) = (2.5 m − 0.5 m)³/(4 × 0.5 m × 2.5 m) = 1.6 m."},
{level:"main",ar:true,q:"Assertion (A): Oscillating jumps are avoided in stilling basin design. Reason (R): They generate irregular waves that travel far downstream and erode banks.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"Fr 2.5–4.5."},
{level:"pre",q:"A gate is closed a little, and a wave 0.6 m high runs up a canal where the water stood still, 1.8 m deep. How fast does it run?",o:["4.2 m/s","3.1 m/s","6.0 m/s","5.24 m/s"],a:3,w:"c = √[g y<sub>2</sub>(y<sub>1</sub> + y<sub>2</sub>)/(2 y<sub>1</sub>)].",src:"PW OCF Open Channel Properties DPP Q8"}],
remember:["y_2 = (y_1/2)[√(1 + 8 Fr_1²) − 1], and y_1 y_2 (y_1 + y_2) = 2q²/g.", "Energy lost: (y_2 − y_1)³/(4 y_1 y_2). Length about 6 y_2.", "Kinds: up to 1.7 waves, to 2.5 weak, to 4.5 swinging, to 9 steady, above that rough.", "River lower than y_2: the jump runs away. Higher: it's drowned. Check all flows.", "Step of water: c = √[g y_2 (y_1 + y_2)/(2 y_1)]. Small wave: √(g y)."],
formulas:[["Sequent depth","y_2/y_1 = ½[√(1 + 8Fr_1²) − 1]"],["Energy loss","E_L = (y_2 − y_1)³/(4 y_1 y_2)"],["Surge celerity","c = √[g y_2(y_1 + y_2)/(2 y_1)]"]],
sources:["PW; OCF; Rapidly Varied Flow and Channel Transition & Unsteady Flow (class notes, DPP); Open Channel Properties DPP Q8, Q9 (typed key)","Numbers in qa/act10_checks.py"]
});
