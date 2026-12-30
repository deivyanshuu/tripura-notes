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
theory:`<h4>Laminar and turbulent flow</h4>
<ul class="plain"><li>Hagen–Poiseuille: h<sub>f</sub> = 32μVL/(ρgD²); velocity parabolic, V<sub>max</sub> = 2V; f = 64/Re.</li>
<li>Darcy–Weisbach: h<sub>f</sub> = fLV²/(2gD) (f = 4f′ where f′ is the Fanning-type coefficient used in some texts: h<sub>f</sub> = 4f′LV²/2gD).</li>
<li>Turbulent: smooth pipes (Blasius f = 0.316/Re<sup>0.25</sup>, Re up to 10⁵), rough pipes (f depends on k/D only at high Re), Moody chart; Prandtl's mixing length and the logarithmic velocity profile.</li>
<li>Minor losses: sudden expansion (V<sub>1</sub> − V<sub>2</sub>)²/2g; contraction 0.5V²/2g (entrance), exit V²/2g; bends, valves KV²/2g.</li></ul>
<h4>Systems</h4>
<ul class="plain"><li>Series: Q same, losses add; parallel: losses equal, Q add; equivalent pipe (Dupuit): L/D⁵ = ΣL<sub>i</sub>/D<sub>i</sub>⁵.</li>
<li>Siphon: summit pressure must stay above vapour pressure (practically about 7–8 m below atmospheric at most).</li>
<li>Maximum power transmission: h<sub>f</sub> = H/3, efficiency 66.7 %.</li>
<li>Hardy Cross (loops): ΔQ = −Σr Q|Q|<sup>n−1</sup>/(nΣr|Q|<sup>n−1</sup>), n = 2 (Darcy) or 1.852 (Hazen–Williams).</li></ul>
<h4>Water hammer and surge tanks</h4>
<div class="eq">c = √[(K/ρ)/(1 + KD/(Et))]<br>Δp = ρcV for t<sub>c</sub> &lt; 2L/c (rapid closure)<br>gradual closure: Δp ≈ ρLV/t<sub>c</sub></div>
<p>Protection: slow-closing valves, air vessels, surge tanks (penstocks, 10.13), pressure-relief valves, non-return valves with dashpots.</p>
<p class="trap"><b>Exam traps.</b> Two "f" conventions differ by 4. Laminar: h<sub>f</sub> ∝ V; turbulent rough: ∝ V². Rapid closure: t<sub>c</sub> &lt; 2L/c.</p>`,
deriv:[{t:"Hagen–Poiseuille",open:true,steps:["Force balance on a cylinder of radius r: Δp πr² = τ 2πrL → τ = Δp r/2L.","Newton: τ = −μ du/dr → u = (Δp/4μL)(R² − r²).","Integrate: Q = πΔpR⁴/(8μL); V = Q/πR² = ΔpD²/(32μL)."],res:"h_f = 32μVL/(ρgD²)"},{t:"Joukowsky rise",open:false,steps:["A pressure wave moves upstream at c; behind it the water stops.","In time dt a length c dt of water, mass ρAc dt, loses velocity V.","Impulse: Δp A dt = ρAc dt V."],res:"Δp = ρcV"}],
sim:{name:"hammer",title:"close the valve",cap:"Pressure rise at the valve of a 2400 m main (V = 1.5 m/s, c = 1200 m/s) as the closure time changes. Rapid closure gives the full Joukowsky rise; slower closure, a fraction."},
solved:[
{t:"The night the valve slammed",level:"main",given:"Rising main 2400 m long, velocity 1.5 m/s, wave speed 1200 m/s.",req:"Pressure rise for an instantaneous closure; the critical closure time.",assume:"Frictionless, rigid closure.",eq:"Δp = ρcV<br>t<sub>c</sub> = 2L/c",rows:[["Δp","1000 × 1200 × 1.5","1.8 MPa"],["Head","1.8 × 10⁶/9810","183.5 m"],["2L/c","2 × 2400/1200","4 s"]],answer:"183.5 m of head: any closure faster than 4 s brings the full rise.",meaning:"A valve closed over 30–40 s, or an air vessel, would have reduced it to a small fraction.",mistakes:"Using the steady pressure as the design pressure."},
{t:"Three PW pipe numbers",level:"pre",given:"(a) CI pipe 0.3 m, 500 m between reservoirs 40 m apart, f = 0.04. (b) 0.2 m pipe at 1V:10H downhill, constant pressure, f = 0.02. (c) 150 mm horizontal pipe, 150 m, Δp 1000 kN/m², μ = 10 poise.",req:"(a) Q; (b) V; (c) Q.",assume:"Minor losses neglected.",eq:"h<sub>f</sub> = fLV²/2gD<br>laminar V = ΔpD²/32μL",rows:[["(a) V","√(40 × 2g × 0.3/(0.04 × 500))","3.43 m/s"],["(a) Q","3.43 × π × 0.15²","0.24 m³/s"],["(b) h<sub>f</sub>/L = sin θ","1/√101","0.0995"],["(b) V","√(0.0995 × 2g × 0.2/0.02)","4.42 m/s"],["(c) V","10⁶ × 0.0225/(32 × 1 × 150)","4.69 m/s"],["(c) Q","4.69 × π × 0.075²","0.0828 m³/s = 82.8 L/s"]],answer:"0.24 m³/s; 4.42 m/s; 82.8 L/s (PW keys).",meaning:"(b): constant pressure means friction exactly eats the elevation drop.",mistakes:"(a) using the Fanning convention by mistake."},
{t:"A loop of the town network (Hardy Cross)",level:"main",given:"100 L/s splits between two parallel pipes with h<sub>f</sub> = 1000Q² and 2000Q² (Q in m³/s). Trial: 50/50 L/s.",req:"First correction; exact split.",assume:"n = 2.",eq:"ΔQ = −ΣrQ|Q|/(2Σr|Q|)",rows:[["Σ rQ|Q| (clockwise +)","1000 × 0.05² − 2000 × 0.05²","−2.5"],["2Σr|Q|","2 × (1000 × 0.05 + 2000 × 0.05)","300"],["ΔQ","+2.5/300 = 0.00833 m³/s","+8.33 L/s"],["After one iteration","50 + 8.33; 50 − 8.33","58.33, 41.67 L/s"],["Exact","1000Q<sub>1</sub>² = 2000Q<sub>2</sub>², so Q<sub>1</sub> = √2 Q<sub>2</sub>; Q<sub>2</sub> = 100/(1 + √2)","58.58, 41.42 L/s"]],answer:"One correction lands within 0.3 L/s of the exact split.",meaning:"Real networks repeat this loop by loop until all ΔQ are tiny.",mistakes:"Wrong sign convention around the loop."}],
apply:`<div class="apply">
<p><span class="tag rec">Good practice</span>Rising mains: non-return valves with controlled closure, air vessels or surge tanks, air valves at summits, thrust blocks at bends; pressure rating covering surge.</p>
<p><span class="tag acad">Academic simplification</span>Rigid-column and single-pipe Joukowsky results; real networks need transient analysis.</p></div>`,
code:[],
stops:`The main did not "feel" the blow; an elastic pressure wave of amplitude ρcV raised the hoop stress pD/2t beyond the pipe's strength.`,
practice:[
{level:"basic",q:"In laminar pipe flow, f =",o:["0.316/Re<sup>0.25</sup>","64/Re","16/Re","0.02"],a:1,w:"Darcy convention."},
{level:"basic",q:"Head loss at a sudden expansion:",o:["(V<sub>1</sub>² − V<sub>2</sub>²)/2g","(V<sub>1</sub> − V<sub>2</sub>)²/2g","0.5V²/2g","V²/2g"],a:1,w:"Borda–Carnot."},
{level:"pre",q:"Maximum power is transmitted through a pipe when friction head equals:",o:["H/2","H/3","2H/3","H"],a:1,w:"η = 66.7 %."},
{level:"pre",q:"Valve closure is 'rapid' when closure time is less than:",o:["L/c","2L/c","L/2c","4L/c"],a:1,w:"Wave round trip."},
{level:"pre",q:"For pipes in parallel:",o:["Q is the same","Head loss is the same","Velocity is the same","Diameter is the same"],a:1,w:"Same end points."},
{level:"main",ar:true,q:"Assertion (A): A surge tank protects a penstock from water hammer. Reason (R): It provides a free surface close to the turbine that reflects pressure waves and absorbs the decelerating water column.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"10.13."}],
remember:["Laminar: h_f = 32μVL/ρgD², f = 64/Re.","Darcy: h_f = fLV²/2gD (= 4f′LV²/2gD).","Series: add h_f; parallel: equal h_f.","Max power: h_f = H/3.","Hardy Cross ΔQ = −ΣrQ|Q|/(2Σr|Q|).","Δp = ρcV; rapid if t_c < 2L/c."],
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
theory:`<h4>Boundary layer thicknesses</h4>
<p>δ (99 % of free stream); displacement δ* = ∫(1 − u/U)dy; momentum θ = ∫(u/U)(1 − u/U)dy; energy δ<sub>e</sub> = ∫(u/U)(1 − u²/U²)dy; shape factor H = δ*/θ (laminar Blasius ≈ 2.59). Von Kármán: τ<sub>0</sub> = ρU² dθ/dx.</p>
<h4>Flat plate results</h4>
<ul class="plain"><li>Laminar (Re<sub>x</sub> &lt; 5 × 10⁵): δ/x = 5/√Re<sub>x</sub> (Blasius; 4.64 for a cubic profile); average C<sub>D</sub> = 1.328/√Re<sub>L</sub>.</li>
<li>Turbulent: δ/x = 0.37/Re<sub>x</sub><sup>1/5</sup>; C<sub>D</sub> = 0.074/Re<sub>L</sub><sup>1/5</sup> (5 × 10⁵ – 10⁷); C<sub>D</sub> = 0.455/(log<sub>10</sub>Re<sub>L</sub>)<sup>2.58</sup> (higher Re).</li>
<li>Drag F = C<sub>D</sub>(½ρU²)A.</li></ul>
<h4>Separation, drag, lift</h4>
<p>Separation where ∂u/∂y = 0 at the wall under an adverse pressure gradient; control by streamlining, suction, vortex generators. Stokes' law (Re &lt; 1): F = 3πμDV; settling velocity V<sub>s</sub> = g(G − 1)d²/(18ν). Lift L = C<sub>L</sub>(½ρU²)A; Kutta–Joukowski L = ρUΓ per unit span; Magnus effect on spinning cylinders.</p>
<p class="trap"><b>Exam traps.</b> Laminar δ ∝ x<sup>1/2</sup>, turbulent ∝ x<sup>4/5</sup>. Streamlining cuts pressure drag; skin friction remains. Stokes' law only for Re &lt; 1.</p>`,
solved:[
{t:"The ferry against the flood (PW practice sheet)",level:"pre",given:"Hull wetted area 200 m², length 40 m; boat 6 m/s upstream against a 4 m/s current; μ = 1 cP.",req:"Skin-friction drag.",assume:"Turbulent flat plate, C<sub>D</sub> = 0.455/(log Re)<sup>2.58</sup>.",eq:"F = C<sub>D</sub> ½ρU²A",rows:[["U relative","6 + 4","10 m/s"],["Re<sub>L</sub>","10 × 40/10⁻⁶","4 × 10⁸"],["C<sub>D</sub>","0.455/8.602<sup>2.58</sup>","0.00177"],["F","0.00177 × 0.5 × 1000 × 200 × 100","17.7 kN"]],answer:"About 17.7 kN (PW key 17.5–17.8).",meaning:"Drag scales roughly with U²: in still water (6 m/s relative) it would be about 36 % of this; the flood nearly triples the load on the engine.",mistakes:"Using the boat's speed relative to the bank."},
{t:"A plate in the canal, and a silt grain",level:"basic",given:"(a) Smooth plate 1 m long in water at 0.5 m/s. (b) Silt grain 0.02 mm, G = 2.65, ν = 10⁻⁶ m²/s.",req:"(a) δ at the trailing edge, C<sub>D</sub>. (b) Settling velocity.",assume:"(a) Laminar; (b) Stokes.",eq:"δ = 5x/√Re<sub>x</sub><br>V<sub>s</sub> = g(G − 1)d²/18ν",rows:[["(a) Re","0.5 × 1/10⁻⁶","5 × 10⁵ (transition)"],["(a) δ","5 × 1/√(5 × 10⁵)","7.07 mm"],["(a) C<sub>D</sub>","1.328/√(5 × 10⁵)","0.00188"],["(b) V<sub>s</sub>","9.81 × 1.65 × (2 × 10⁻⁵)²/(18 × 10⁻⁶)","0.36 mm/s"]],answer:"7 mm; 0.0019; 0.36 mm/s.",meaning:"Fine silt falls a metre in about 46 minutes: the basis of settling-tank design (12.3).",mistakes:"Using μ for ν in Stokes' formula."}],
apply:`<div class="apply">
<p><span class="tag rec">Good practice</span>Streamlined bridge piers and intake structures reduce drag and scour; clean hulls reduce skin friction.</p>
<p><span class="tag acad">Academic simplification</span>Flat-plate formulas ignore pressure gradients; real hulls add wave and form drag.</p></div>`,
code:[],
stops:`Water does not "cling" by intent: the no-slip condition is a property of viscous fluids at solid walls, and the drag is its integrated shear.`,
practice:[
{level:"basic",q:"For a laminar boundary layer on a flat plate, δ varies as:",o:["x","x<sup>1/2</sup>","x<sup>4/5</sup>","x²"],a:1,w:"δ = 5x/√Re<sub>x</sub>."},
{level:"basic",q:"Separation occurs where:",o:["∂p/∂x < 0","∂u/∂y at the wall = 0","Velocity is maximum","Re is low"],a:1,w:"Adverse gradient."},
{level:"pre",q:"Stokes' drag on a sphere:",o:["3πμDV","6πμDV","πμDV","½ρV²A"],a:0,w:"Re < 1."},
{level:"pre",q:"Shape factor δ*/θ for the Blasius laminar profile is about:",o:["1.3","2.59","3.5","1.0"],a:1,w:"Turbulent about 1.3."},
{level:"pre",q:"Streamlining a body mainly reduces:",o:["Skin friction","Pressure (form) drag","Lift","Buoyancy"],a:1,w:"Delays separation."},
{level:"main",ar:true,q:"Assertion (A): A golf ball's dimples reduce its drag. Reason (R): They trigger a turbulent boundary layer that separates later, narrowing the wake.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"Drag crisis."}],
remember:["δ/x = 5/√Re_x (laminar), 0.37/Re_x^0.2 (turbulent).","C_D = 1.328/√Re_L (laminar), 0.074/Re_L^0.2, 0.455/(log Re_L)^2.58.","δ*, θ, H = δ*/θ.","Stokes: F = 3πμDV; V_s = g(G − 1)d²/18ν.","L = ρUΓ."],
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
theory:`<h4>Uniform flow</h4>
<div class="eq">Chézy V = C√(RS)<br>Manning V = (1/n)R<sup>2/3</sup>S<sup>1/2</sup> (C = R<sup>1/6</sup>/n)</div>
<p>n: concrete 0.013–0.015, earth 0.020–0.025, weedy 0.03+. Velocity correction factors α (kinetic energy) ≥ 1, β (momentum) ≥ 1.</p>
<h4>Most economical sections (maximum Q for given area)</h4>
<p>Rectangle: b = 2y, R = y/2. Trapezoid: half a hexagon (sides at 60°), R = y/2; for a given side slope, the top width equals twice the sloping side length. Triangle: 90° vertex.</p>
<h4>Specific energy</h4>
<div class="eq">E = y + q²/(2gy²)<br>y<sub>c</sub> = (q²/g)<sup>1/3</sup><br>E<sub>c</sub> = 1.5y<sub>c</sub> (rectangle)<br>Fr = V/√(gD)</div>
<p>General critical condition Q²T/(gA³) = 1. Alternate depths share E. Specific force M = Q²/(gA) + A z̄ (sequent depths, 10.10). Transitions: a hump of height Δz lowers the water surface in subcritical flow; if Δz exceeds E − E<sub>c</sub>, the flow chokes and backs up. Contractions similarly.</p>
<p class="trap"><b>Exam traps.</b> Critical depth depends only on q (rectangle), not on slope or roughness. In subcritical flow, the surface dips over a hump; in supercritical flow it rises.</p>`,
deriv:[{t:"Critical depth",open:true,steps:["E = y + q²/(2gy²).","dE/dy = 1 − q²/(gy³) = 0.","So y<sub>c</sub>³ = q²/g; at y<sub>c</sub>, V²/2g = y<sub>c</sub>/2, so E<sub>c</sub> = 1.5y<sub>c</sub> and Fr = 1."],res:"y_c = (q²/g)^1/3, E_c = 1.5 y_c"}],
sim:{name:"spenergy",title:"read the E–y curve",cap:"Specific energy diagram for a 4 m wide rectangular channel. Change the discharge and the depth; see the critical point and the alternate depth."},
solved:[
{t:"The canal, clean and silted",level:"main",given:"Rectangular canal b = 4 m, normal depth 1.5 m, bed slope 0.0004; n = 0.015 when clean, 0.025 when silted and weedy.",req:"Velocity and discharge when clean; velocity at the same depth when silted; critical depth.",assume:"Uniform flow.",eq:"V = (1/n)R<sup>2/3</sup>S<sup>1/2</sup>",rows:[["A, P, R","4 × 1.5; 4 + 2 × 1.5; 6/7","6 m²; 7 m; 0.857 m"],["V clean","(1/0.015) × 0.857<sup>2/3</sup> × 0.02","1.20 m/s"],["Q","1.20 × 6","7.22 m³/s"],["V silted (same depth)","(1/0.025) × 0.857<sup>2/3</sup> × 0.02","0.72 m/s: to pass 7.22 m³/s it must flow much deeper"],["q, y<sub>c</sub>","7.22/4; (1.805²/9.81)<sup>1/3</sup>","1.805 m²/s; 0.69 m"],["Fr at 1.5 m","1.20/√(9.81 × 1.5)","0.31: subcritical"]],answer:"7.22 m³/s at 1.5 m when clean; silted, the velocity drops 40 %, and the depth must rise above the bank.",meaning:"Annual desilting and weed clearing keep the design capacity.",mistakes:"Thinking roughness changes the critical depth."},
{t:"Velocity distribution factors (PW practice sheet)",level:"pre",given:"(a) V = ky<sup>0.5</sup> over depth y<sub>0</sub>. (b) V = ky².",req:"(a) α; (b) β.",assume:"Wide rectangular channel.",eq:"α = ∫V³dA/(V̄³A)<br>β = ∫V²dA/(V̄²A)",rows:[["(a) V̄","(1/y<sub>0</sub>)∫ky<sup>0.5</sup> dy from 0 to y<sub>0</sub>","(2/3)ky<sub>0</sub><sup>0.5</sup>"],["(a) α","∫(ky<sup>0.5</sup>)³ dy/y<sub>0</sub> = 0.4k³y<sub>0</sub><sup>1.5</sup>; 0.4/(2/3)³","1.35"],["(b) β","V̄ = ky<sub>0</sub>²/3, ∫V² dy/y<sub>0</sub> = k²y<sub>0</sub>⁴/5; (1/5)/(1/3)²","1.8"]],answer:"1.35; 1.8 (PW keys).",meaning:"Non-uniform velocity carries more energy and momentum than its average suggests.",mistakes:"Forgetting to cube the average."}],
apply:`<div class="apply">
<p><span class="tag rec">Good practice</span>Line canals where seepage and weeds are severe (11.8); desilt before every season; freeboard on the banks.</p>
<p><span class="tag acad">Academic simplification</span>Manning's n is treated as constant; it varies with depth and season.</p></div>`,
code:[],
stops:`The canal does not "rise" by choice: Manning's equation fixes the depth needed to pass Q at the new roughness.`,
practice:[
{level:"basic",q:"For the most economical rectangular channel:",o:["b = y","b = 2y","b = 3y","b = y/2"],a:1,w:"R = y/2."},
{level:"basic",q:"Specific energy at critical depth in a rectangular channel:",o:["y<sub>c</sub>","1.5y<sub>c</sub>","2y<sub>c</sub>","0.5y<sub>c</sub>"],a:1,w:"Derived above."},
{level:"pre",q:"Critical depth for q = 2 m²/s:",o:["0.47 m","0.74 m","1.0 m","1.36 m"],a:1,w:"(4/9.81)<sup>1/3</sup>."},
{level:"pre",q:"In subcritical flow over a small hump, the water surface:",o:["Rises","Falls","Stays level","Becomes critical"],a:1,w:"Specific energy falls."},
{level:"pre",q:"A wide canal carries 3 m³/s on each metre of its width, 1.2 m deep. The flow is:",o:["Critical, Fr = 1","Supercritical, Fr = 1.37","Subcritical, Fr = 0.73","Subcritical, Fr = 0.53"],a:2,w:"V = 3/1.2 = 2.5 m/s."},
{level:"main",ar:true,q:"Assertion (A): The most efficient trapezoidal section is half a regular hexagon. Reason (R): For a given area it has the least wetted perimeter among trapezoids.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"Max R."}],
remember:["V = (1/n)R^2/3 S^1/2; C = R^1/6/n.","Economical: rectangle b = 2y; trapezoid half-hexagon; R = y/2.","y_c = (q²/g)^1/3; E_c = 1.5 y_c; Fr = V/√(gD).","Q²T/(gA³) = 1 at critical.","Hump: subcritical surface dips; choking if Δz > E − E_c."],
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
theory:`<h4>The GVF equation</h4>
<div class="eq">dy/dx = (S<sub>0</sub> − S<sub>f</sub>)/(1 − Fr²)</div>
<p>S<sub>f</sub> from Manning at the local depth. Assumptions: gradual change, hydrostatic pressure, uniform-flow friction law applies locally.</p>
<h4>Slopes and profiles</h4>
<ul class="plain"><li>Mild (y<sub>n</sub> &gt; y<sub>c</sub>): M1 (y &gt; y<sub>n</sub>, backwater behind weirs), M2 (y<sub>c</sub> &lt; y &lt; y<sub>n</sub>, drawdown to a fall), M3 (y &lt; y<sub>c</sub>, below a sluice).</li>
<li>Steep (y<sub>c</sub> &gt; y<sub>n</sub>): S1, S2, S3. Critical: C1, C3. Horizontal: H2, H3. Adverse: A2, A3. Twelve in all.</li>
<li>Zones 1 and 3 rise in the flow direction; zone 2 falls.</li>
<li>Controls: subcritical profiles are controlled from downstream, supercritical from upstream.</li></ul>
<h4>Computation</h4>
<p>Direct step: Δx = (E<sub>2</sub> − E<sub>1</sub>)/(S<sub>0</sub> − S̄<sub>f</sub>) between chosen depths (prismatic channels). Standard step: fix stations, iterate depth (natural channels).</p>
<p class="trap"><b>Exam traps.</b> M1 approaches y<sub>n</sub> asymptotically upstream and a horizontal surface downstream. Profiles approach normal depth asymptotically and critical depth at right angles.</p>`,
solved:[
{t:"How far does the backwater reach?",level:"main",given:"Canal of 10.8 (b = 4 m, n = 0.015, S<sub>0</sub> = 0.0004, Q = 7.22 m³/s, y<sub>n</sub> = 1.5 m, y<sub>c</sub> = 0.69 m). The raised weir holds 2.5 m just upstream.",req:"Profile type; dy/dx at 2.5 m; distance over which the depth falls from 2.5 to 2.4 m.",assume:"Direct step, mean S<sub>f</sub>.",eq:"dy/dx = (S<sub>0</sub> − S<sub>f</sub>)/(1 − Fr²)",rows:[["Profile","y > y<sub>n</sub> > y<sub>c</sub> on a mild slope","M1"],["At 2.5 m: V, S<sub>f</sub>, Fr²","7.22/(4 × 2.5) = 0.722 m/s, R = 10/9 = 1.111 m; (0.015 × 0.722/1.111<sup>2/3</sup>)²; 0.722²/(9.81 × 2.5)","1.02 × 10⁻⁴; 0.0213"],["dy/dx","(4 − 1.02) × 10⁻⁴/0.979","3.05 × 10⁻⁴"],["Δx for 2.5 → 2.4 m","E<sub>1</sub> = 2.5266, E<sub>2</sub> = 2.4288, mean S<sub>f</sub> = 1.08 × 10⁻⁴: 0.0978/(4 × 10⁻⁴ − 1.08 × 10⁻⁴)","334 m upstream"]],answer:"M1; the first 10 cm of drop takes over 300 m, and the curve continues for kilometres.",meaning:"The fields were inside the backwater; a survey of the profile before raising the weir would have shown it.",mistakes:"Assuming the raised level affects only the reach near the weir."}],
apply:`<div class="apply">
<p><span class="tag rec">Good practice</span>Compute backwater profiles for every weir, barrage or bridge constriction and acquire or protect the affected land (11.9).</p>
<p><span class="tag acad">Academic simplification</span>Prismatic channel; natural rivers need the standard-step method with surveyed sections.</p></div>`,
code:[],
stops:`The backwater does not "push" by itself: each section needs depth enough that friction on the slope carries the flow; behind a control, that requirement propagates upstream in subcritical flow.`,
practice:[
{level:"basic",q:"The profile upstream of a weir on a mild slope is:",o:["M1","M2","M3","S1"],a:0,w:"Backwater."},
{level:"basic",q:"The profile approaching a free overfall on a mild slope is:",o:["M1","M2","M3","H2"],a:1,w:"Drawdown."},
{level:"pre",q:"For a steep slope:",o:["y<sub>n</sub> > y<sub>c</sub>","y<sub>n</sub> < y<sub>c</sub>","y<sub>n</sub> = y<sub>c</sub>","y<sub>n</sub> infinite"],a:1,w:"Definition."},
{level:"pre",q:"In the GVF equation, the denominator is:",o:["S<sub>0</sub> − S<sub>f</sub>","1 − Fr²","1 + Fr²","Fr² − 1"],a:1,w:"dE/dy."},
{level:"pre",q:"Total number of GVF profiles:",o:["9","10","12","15"],a:2,w:"M3, S3, C2, H2, A2 (with C counted as 2: C1, C3)."},
{level:"main",ar:true,q:"Assertion (A): Subcritical flow profiles are computed from a downstream control. Reason (R): In subcritical flow, small disturbances travel upstream.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"Fr < 1."}],
remember:["dy/dx = (S_0 − S_f)/(1 − Fr²).","Mild: M_1 backwater, M_2 drawdown, M_3 below sluice.","12 profiles: M_3, S_3, C_2, H_2, A_2.","Subcritical from downstream; supercritical from upstream.","Direct step Δx = ΔE/(S_0 − S̄_f)."],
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
theory:`<h4>Rectangular channel</h4>
<div class="eq">y<sub>2</sub>/y<sub>1</sub> = ½[√(1 + 8Fr<sub>1</sub>²) − 1]<br>E<sub>L</sub> = (y<sub>2</sub> − y<sub>1</sub>)³/(4y<sub>1</sub>y<sub>2</sub>)<br>y<sub>1</sub>y<sub>2</sub>(y<sub>1</sub> + y<sub>2</sub>) = 2q²/g</div>
<p>Length about 5–7 y<sub>2</sub> (≈ 6.1y<sub>2</sub> for steady jumps). Types by Fr<sub>1</sub>: undular 1–1.7, weak 1.7–2.5, oscillating 2.5–4.5 (avoid: waves), steady 4.5–9 (best dissipation, 45–70 %), strong &gt; 9.</p>
<h4>Controls and surges</h4>
<ul class="plain"><li>Sluice gate: Q = C<sub>d</sub>ba√(2gy<sub>1</sub>); free or submerged flow.</li>
<li>Stilling basins (USBR types, Indian standards) fix the jump with chute blocks, baffle piers and end sills; apron level set so tailwater matches y<sub>2</sub> over the range of flows.</li>
<li>Surges: positive (a moving wall of water, like a moving jump); celerity relative to the water ahead c = √[gy<sub>2</sub>(y<sub>1</sub> + y<sub>2</sub>)/(2y<sub>1</sub>)]; small waves c = √(gy); negative surges flatten as they travel.</li></ul>
<p class="trap"><b>Exam traps.</b> The jump conserves momentum, not energy. Oscillating jumps (Fr 2.5–4.5) send waves downstream and are avoided in design. Elementary wave speed upstream = √(gy) − V.</p>`,
deriv:[{t:"Sequent depth",open:true,steps:["Momentum per unit width: ½γy<sub>1</sub>² − ½γy<sub>2</sub>² = ρq(V<sub>2</sub> − V<sub>1</sub>).","With V = q/y: (y<sub>1</sub>² − y<sub>2</sub>²)/2 = (q²/g)(1/y<sub>2</sub> − 1/y<sub>1</sub>), so y<sub>1</sub>y<sub>2</sub>(y<sub>1</sub> + y<sub>2</sub>) = 2q²/g.","Solve the quadratic for y<sub>2</sub>/y<sub>1</sub> with Fr<sub>1</sub>² = q²/(gy<sub>1</sub>³)."],res:"y_2/y_1 = ½[√(1 + 8Fr_1²) − 1]"}],
sim:{name:"jump",title:"hold the jump",cap:"Hydraulic jump in a rectangular channel. Change the incoming depth and discharge; see the sequent depth, energy loss, jump type and whether the tailwater holds the jump on the apron."},
solved:[
{t:"The jump below the weir",level:"main",given:"q = 5 m²/s; depth at the toe of the glacis y<sub>1</sub> = 0.5 m.",req:"Fr<sub>1</sub>, y<sub>2</sub>, energy loss, power dissipated, length, type.",assume:"Horizontal rectangular apron.",eq:"y<sub>2</sub> = (y<sub>1</sub>/2)[√(1 + 8Fr<sub>1</sub>²) − 1]",rows:[["V<sub>1</sub>, Fr<sub>1</sub>","5/0.5 = 10 m/s; 10/√(9.81 × 0.5)","4.52"],["y<sub>2</sub>","0.25 × (√(1 + 8 × 20.4) − 1)","2.95 m"],["E<sub>L</sub>","(2.453)³/(4 × 0.5 × 2.953)","2.50 m"],["Power lost","9.81 × 5 × 2.50","123 kW per metre width"],["Length","≈ 6 × 2.95","≈ 18 m"],["Type","Fr<sub>1</sub> = 4.5","on the border of oscillating and steady"]],answer:"The tailwater must stand at about 2.95 m to hold the jump; the apron must be about 18 m long and the jump destroys 2.5 m of head.",meaning:"In big floods q rises and so does the required y<sub>2</sub>; if the river's tailwater rises less, the jump moves off the apron: what happened here. A lower apron or end sill fixes it.",mistakes:"Using energy conservation across the jump."},
{t:"Two surge speeds (PW practice sheet)",level:"pre",given:"(a) Positive surge 0.6 m high entering still water 1.8 m deep. (b) Small wave in flow 1.6 m deep at 2.4 m/s (g = 10).",req:"(a) Celerity; (b) speed of a wave moving upstream.",assume:"Rectangular channel.",eq:"wave that meets still or slow water: c = √[g y<sub>2</sub> (y<sub>1</sub> + y<sub>2</sub>)/(2y<sub>1</sub>)]<br>small wave running upstream: speed = √(g y) − V",rows:[["(a)","√(9.81 × 2.4 × 4.2/3.6)","5.24 m/s"],["(b)","√16 − 2.4","1.6 m/s"]],answer:"5.24 m/s; 1.6 m/s (PW keys).",meaning:"In supercritical flow (V > √gy) no wave can travel upstream.",mistakes:"Adding V instead of subtracting for the upstream wave."}],
apply:`<div class="apply">
<p><span class="tag rec">Good practice</span>Design stilling basins for the full range of flows by comparing the tailwater rating curve with the sequent-depth curve; protect the bed beyond the apron with launching aprons and concrete blocks (11.9).</p>
<p><span class="tag acad">Academic simplification</span>Horizontal, frictionless, rectangular jump; sloping aprons and real channels modify the ratio.</p></div>`,
code:[],
stops:`The jump has no temper: momentum balance fixes y<sub>2</sub>, and turbulence in the roller dissipates the energy difference as heat and noise.`,
practice:[
{level:"basic",q:"Across a hydraulic jump, which is conserved?",o:["Energy","Momentum (specific force)","Depth","Velocity"],a:1,w:"Energy is lost."},
{level:"basic",q:"A steady jump has Fr<sub>1</sub> in the range:",o:["1–1.7","2.5–4.5","4.5–9","> 9"],a:2,w:"Good dissipation, stable."},
{level:"pre",q:"Sequent depth ratio for Fr<sub>1</sub> = 3:",o:["2.0","3.77","4.5","6.0"],a:1,w:"½(√73 − 1) = 3.77."},
{level:"pre",q:"If tailwater depth is less than the sequent depth, the jump:",o:["Drowns","Moves downstream","Moves upstream","Disappears"],a:1,w:"Insufficient downstream force."},
{level:"pre",q:"Energy loss in a jump from 0.5 m to 2.5 m:",o:["0.8 m","1.6 m","2.0 m","3.2 m"],a:1,w:"2³/(4 × 0.5 × 2.5) = 1.6."},
{level:"main",ar:true,q:"Assertion (A): Oscillating jumps are avoided in stilling basin design. Reason (R): They generate irregular waves that travel far downstream and erode banks.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"Fr 2.5–4.5."},
{level:"pre",q:"A gate is closed a little, and a wave 0.6 m high runs up a canal where the water stood still, 1.8 m deep. How fast does it run?",o:["4.2 m/s","3.1 m/s","6.0 m/s","5.24 m/s"],a:3,w:"c = √[g y<sub>2</sub>(y<sub>1</sub> + y<sub>2</sub>)/(2 y<sub>1</sub>)].",src:"PW OCF Open Channel Properties DPP Q8"}],
remember:["y_2/y_1 = ½[√(1 + 8Fr_1²) − 1]; y_1 y_2(y_1 + y_2) = 2q²/g.","E_L = (y_2 − y_1)³/(4 y_1 y_2).","Length ≈ 6 y_2.","Types: 1–1.7–2.5–4.5–9.","Surge c = √[g y_2(y_1 + y_2)/(2 y_1)]; small wave √(gy)."],
formulas:[["Sequent depth","y_2/y_1 = ½[√(1 + 8Fr_1²) − 1]"],["Energy loss","E_L = (y_2 − y_1)³/(4 y_1 y_2)"],["Surge celerity","c = √[g y_2(y_1 + y_2)/(2 y_1)]"]],
sources:["PW; OCF; Rapidly Varied Flow and Channel Transition & Unsteady Flow (class notes, DPP); Open Channel Properties DPP Q8, Q9 (typed key)","Numbers in qa/act10_checks.py"]
});
