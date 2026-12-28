/* Act 10: Water that moves: chapters 10.1–10.5
   Numbers: _build/curriculum/qa/act10_checks.py; QA: _build/curriculum/qa/act10.md */
NAGAR.add(10,{
prologue:`<p>Tripura sits between a river and a hill. Its water once came up from the river by pump, through a main, to the tank on the hill, and down to every tap; its fields were watered by a canal from the weir; a little turbine on the stream lit the mill. Every one of those systems failed: taps on the hill ran dry, the main burst when a valve slammed, the canal overflowed, the apron below the weir was torn away, the pump screamed and pitted.</p>
<p>Bhagavān Viśvakarmā sits with Deivyanshuu at the water's edge. "Water obeys three laws only," He says. "It keeps its mass, it keeps its energy except what friction takes, and it pushes back with exactly the momentum it is given. Everything in this act is those three laws, written carefully."</p>
<p class="small" style="margin-top:24px">ESE Paper II "Fluid Mechanics, Open Channel Flow, Pipe Flow" and "Hydraulic Machines and Hydropower". No IS code governs these chapters directly; every formula is derived or taken from standard texts, and PW practice-sheet questions are used with their keys, each recomputed.</p>`
});

NAGAR.q(10,{
t:"Why is the temple wall wet a metre above the ground?",short:"Fluid properties",
sub:"Density, specific weight, specific gravity; viscosity and Newton's law; Newtonian and non-Newtonian fluids; compressibility and bulk modulus; surface tension and capillarity; vapour pressure and cavitation",
builds:`<a href="#act3-q4">3.4 Capillarity in soil</a>`,leads:`<a href="#act10-q2">10.2 Statics</a>, <a href="#act10-q12">10.12 Cavitation</a>`,
walk:{photo:"a10-damp",place:"The temple's inner wall",sk:"efflor",why:["bad materials","poor engineering"],sees:"Inside the temple, a damp band rises a metre up the brick wall from the floor, edged with white salt. The wall was built without a damp-proof course; water climbs the brick's fine pores from the wet ground."},
talk:[
["n","The temple's inner wall. Deivyanshuu runs a finger along the tide-line of salt."],
["d","Water climbing up, against its weight."],
["v","Surface tension. At a water surface, molecules pull on each other like a stretched skin. In a narrow pore that skin clings to the walls and pulls the water up until the weight of the column balances it. The finer the pore, the higher the climb."],
["d","And a damp-proof course breaks the pores."],
["v","Exactly. Every property of water we use in this act begins here: how heavy it is, how thick, how springy, how it clings."]],
feeling:`<p>A fluid is anything that deforms continuously under a shear stress, however small. Its resistance to that deformation rate is viscosity; its resistance to squeezing is the bulk modulus; its skin is surface tension; and the pressure at which it boils at a given temperature is its vapour pressure. Each property matters somewhere: viscosity in pipes (10.6), bulk modulus in water hammer (10.6), surface tension in capillarity and small models (10.5), vapour pressure in cavitation (10.12).</p>`,
voice:{who:"The damp wall speaks",text:`<p>Nobody poured water on me. It came up from below, through pores finer than a hair, held up by its own skin. Give me a damp-proof course, and I will dry.</p>`},
theory:`<h4>Basic properties</h4>
<ul class="plain"><li>Density ρ (water 1000 kg/m³), specific weight γ = ρg (9.81 kN/m³), specific gravity S = ρ/ρ<sub>water</sub>.</li>
<li>Newton's law of viscosity: τ = μ du/dy; kinematic viscosity ν = μ/ρ (water at 20 °C: μ ≈ 1 × 10⁻³ Pa·s, ν ≈ 1 × 10⁻⁶ m²/s). Viscosity of liquids falls with temperature, of gases rises.</li>
<li>Non-Newtonian: shear-thinning (pseudoplastic: blood, paints), shear-thickening (dilatant), Bingham plastic (fresh concrete, toothpaste: needs a yield stress), thixotropic and rheopectic.</li>
<li>Bulk modulus K = −dp/(dV/V) (water ≈ 2.1 GPa); compressibility 1/K. For a gas, isothermal K = p, adiabatic K = γp.</li>
<li>Surface tension σ (water–air ≈ 0.073 N/m at 20 °C): pressure excess in a droplet 4σ/d, in a jet 2σ/d, in a soap bubble 8σ/d.</li>
<li>Capillary rise h = 4σ cos θ/(ρgd) (θ ≈ 0 for water on clean glass; mercury θ ≈ 130°, so it falls).</li>
<li>Vapour pressure: when local pressure falls to it, the liquid boils locally (cavitation).</li></ul>
<p class="trap"><b>Exam traps.</b> Viscosity of water decreases with temperature. Bubble has two surfaces (8σ/d). Capillary rise is inversely proportional to diameter.</p>`,
deriv:[{t:"Capillary rise",open:true,steps:["Surface tension acts round the perimeter πd at angle θ: upward force σπd cos θ.","Weight of the raised column: ρg(πd²/4)h.","Equate."],res:"h = 4σ cos θ/(ρgd)"}],
solved:[
{t:"How high can the damp climb?",level:"main",given:"σ = 0.073 N/m, θ ≈ 0; pores of 10 μm; compare a 1 mm glass tube.",req:"Capillary rise.",assume:"Ideal cylindrical pores (real pores are tortuous and evaporation limits the rise).",eq:"h = 4σ cos θ/(ρgd)",rows:[["10 μm pore","4 × 0.073/(9810 × 10⁻⁵)","2.98 m"],["1 mm tube","4 × 0.073/(9810 × 10⁻³)","29.8 mm"]],answer:"Up to about 3 m in theory for 10 μm pores; evaporation from the wall face stops it near 1 m in practice.",meaning:"A damp-proof course (bitumen, dense concrete) breaks the pores at plinth level.",mistakes:"Using radius in the 4σ/ρgd formula (it is diameter)."},
{t:"Three PW practice-sheet numbers",level:"pre",given:"(a) Liquid: 50.05 m³ at 150 kg/cm² and 50.045 m³ at 300 kg/cm². (b) 20 cm cube, weight 80 N, slides down a 45° plane at 0.6 m/s on a 0.5 mm oil film (ρ 900). (c) Droplet 0.04 mm diameter with 800 Pa excess pressure.",req:"(a) K; (b) ν; (c) σ.",assume:"Linear velocity profile in (b).",eq:"K = Δp/(ΔV/V)<br>τ = μV/y<br>Δp = 4σ/d",rows:[["(a) K","Δp = 300 − 150 = 150, ΔV = 50.05 − 50.045 = 0.005: 150 × 50.05/0.005","1.5 × 10⁶ kg/cm²"],["(b) τ","80 sin 45°/0.2² = 56.6/0.04","1414 N/m²"],["(b) μ, ν","1414 × 0.0005/0.6; μ/900","1.18 Pa·s; 1.31 × 10⁻³ m²/s"],["(c) σ","800 × 0.04 × 10⁻³/4","8 × 10⁻³ N/m"]],answer:"1.5 × 10⁶ kg/cm²; 1.3 × 10⁻³ m²/s; 8 × 10⁻³ N/m (PW keys).",meaning:"Each is one law, applied once.",mistakes:"Using the weight, not its component along the slope, in (b)."}],
apply:`<div class="apply">
<p><span class="tag rec">Good practice</span>Damp-proof course at plinth level in every masonry building; ventilated floors; lime plasters that let walls breathe.</p>
<p><span class="tag acad">Academic simplification</span>Properties vary with temperature; tables at 20 °C are used unless stated.</p></div>`,
code:[],
stops:`Water does not climb by wish. The rise is the balance of surface-tension force round the pore and the weight of the column; nothing more.`,
practice:[
{level:"basic",q:"The kinematic viscosity of water at 20 °C is about:",o:["10⁻³ m²/s","10⁻⁶ m²/s","10⁻⁹ m²/s","1 m²/s"],a:1,w:"μ/ρ = 10⁻³/10³."},
{level:"basic",q:"Excess pressure inside a soap bubble of diameter d:",o:["2σ/d","4σ/d","8σ/d","σ/d"],a:2,w:"Two surfaces."},
{level:"pre",q:"Fresh concrete behaves most nearly as a:",o:["Newtonian fluid","Bingham plastic","Dilatant fluid","Ideal fluid"],a:1,w:"Needs a yield stress to flow."},
{level:"pre",q:"Capillary rise in a tube of half the diameter is:",o:["Half","Same","Double","Four times"],a:2,w:"h ∝ 1/d."},
{level:"pre",q:"The bulk modulus of a gas under isothermal compression equals:",o:["γp","p","p/γ","RT"],a:1,w:"pV = const."},
{level:"main",ar:true,q:"Assertion (A): The viscosity of liquids decreases with temperature. Reason (R): In liquids, viscosity arises mainly from intermolecular cohesion, which weakens as temperature rises.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"Gases are the opposite (momentum transfer)."}],
remember:["τ = μ du/dy; ν = μ/ρ.","K = −dp/(dV/V); water ≈ 2.1 GPa.","Droplet 4σ/d, jet 2σ/d, bubble 8σ/d.","h = 4σ cos θ/(ρgd).","Liquid viscosity ↓ with T; gas ↑."],
formulas:[["Newton's law","τ = μ du/dy"],["Bulk modulus","K = −dp/(dV/V)"],["Capillary rise","h = 4σ cos θ/(ρgd)"],["Droplet","Δp = 4σ/d"]],
sources:["PW; Fluid Mechanics; Fluid Properties DPP Q4, Q8, Q10 (typed key)","Numbers in qa/act10_checks.py"]
});

NAGAR.q(10,{
t:"Why did the tank's sluice gate jam?",short:"Fluid statics",
sub:"Pascal's law; hydrostatic law; gauge and absolute pressure; manometers; force and centre of pressure on plane and curved surfaces; buoyancy and stability of floating bodies; liquids in relative equilibrium",
builds:`<a href="#act1-q8">1.8 Centroids and moments of area</a>`,leads:`<a href="#act7-q1">7.1 Water on walls</a>, 11.10 Dams`,
walk:{place:"The irrigation tank's sluice",sk:"weir",why:["poor engineering"],sees:"The steel sluice gate of the irrigation tank is jammed half-open, bent inward at its lower part, its lifting spindle twisted. It was designed for the force of a shallow tank; the bund was later raised by a metre without a new gate."},
talk:[
["n","The irrigation tank's outlet tower. The gate wheel will not turn."],
["d","The gate is bent at the bottom, not the top."],
["v","Water pressure grows with depth, so the push on a gate is a triangle or a trapezium, heaviest at the bottom, and its resultant acts below the gate's centre. When they raised the bund, every pressure on the gate rose by the same amount, a metre of water from top to bottom; the total push rose by two-thirds, and the lower half, already the most heavily loaded, gave way first."],
["d","So the gate and its spindle were designed for a lake that no longer exists."],
["v","Let's compute the force and where it acts."]],
feeling:`<p>In a fluid at rest, pressure acts equally in all directions and increases linearly with depth (p = ρgh). On a submerged surface, this pressure adds up to a force equal to the pressure at the centroid times the area, acting at the centre of pressure, which is always below the centroid on an inclined or vertical surface. Floating bodies are stable if their metacentre lies above their centre of gravity.</p>`,
voice:{who:"The sluice gate speaks",text:`<p>I was made for three metres of water. They raised the bund and gave me four: every part of me was pushed harder by the same amount, and my lower half, already the most pressed, bent first. My spindle twisted trying to lift me. Make me for the water I now hold.</p>`},
theory:`<h4>Pressure</h4>
<p>Pascal: equal in all directions at a point. Hydrostatic: dp/dz = −ρg → p = ρgh below a free surface. Absolute = gauge + atmospheric (101.3 kPa, 10.33 m of water). Manometers: piezometer, U-tube, differential, inclined, micromanometer; work from one end to the other adding ρgh going down and subtracting going up.</p>
<h4>Forces on surfaces</h4>
<div class="eq">F = ρgA h̄<br>h<sub>cp</sub> = h̄ + I<sub>G</sub> sin²θ/(A h̄) (vertical: h̄ + I<sub>G</sub>/(A h̄))</div>
<p>Curved surfaces: horizontal component = force on the vertical projection; vertical component = weight of water above (real or imaginary) the surface; resultant through the centre for circular surfaces.</p>
<h4>Buoyancy and stability</h4>
<p>Buoyant force = weight of displaced fluid, acting at the centre of buoyancy B. Floating body: metacentric height GM = I/V − BG (I the waterplane's second moment about the tilt axis): stable if GM &gt; 0. Period of rolling T = 2π√(k²/(g·GM)).</p>
<h4>Relative equilibrium</h4>
<p>Linear acceleration a<sub>x</sub>: free surface slope tan θ = a<sub>x</sub>/(g + a<sub>z</sub>). Forced vortex (rotating container): paraboloid z = ω²r²/2g; the fall at the centre equals the rise at the rim.</p>
<p class="trap"><b>Exam traps.</b> The centre of pressure moves towards the centroid as depth increases. Hydrostatic force on the base of a vessel depends on depth and base area, not on the shape or the volume (hydrostatic paradox).</p>`,
deriv:[{t:"Centre of pressure on a vertical plane",open:true,steps:["Force on a strip at depth y: dF = ρgy b dy; total F = ρg∫y dA = ρgA h̄.","Moment about the free surface: F h<sub>cp</sub> = ρg∫y² dA = ρg I<sub>0</sub> = ρg(I<sub>G</sub> + A h̄²).","Divide: h<sub>cp</sub> = (I<sub>G</sub> + A h̄²)/(A h̄)."],res:"h_cp = h̄ + I_G/(A h̄)"}],
sim:{name:"gate",title:"raise the bund",cap:"Vertical rectangular gate 2 m wide and 3 m high. Change the depth of water above the gate's top edge and watch the pressure trapezium, the force and the centre of pressure."},
solved:[
{t:"The sluice gate, after the bund was raised",level:"main",given:"Vertical gate 2 m wide × 3 m high, top edge 1 m below the water surface.",req:"Force and depth of centre of pressure.",assume:"Fresh water.",eq:"F = ρgA h̄<br>h<sub>cp</sub> = h̄ + I<sub>G</sub>/(A h̄)",rows:[["h̄","1 + 1.5","2.5 m"],["F","9.81 × 6 × 2.5","147.2 kN"],["I<sub>G</sub>","2 × 3³/12","4.5 m⁴"],["h<sub>cp</sub>","2.5 + 4.5/(6 × 2.5)","2.80 m"]],answer:"147 kN, 0.3 m below the gate's centre.",meaning:"Gate, guides and lifting gear must be designed for the full raised level.",mistakes:"Putting the force at the centroid."},
{t:"PW practice sheet: three statics numbers",level:"pre",given:"(a) Container at 150 m in sea water (1050 kg/m³), gauge reading 200 kPa, p<sub>atm</sub> 100 kPa, g = 10. (b) Barometer 750 and 700 mm Hg at foot and top of a hill; air 1 kg/m³. (c) Circular plate 1.5 m diameter, deepest and shallowest points 2 m and 0.7 m below the surface.",req:"(a) Absolute pressure; (b) height; (c) force.",assume:"(b) uniform air density.",eq:"p = ρgh<br>F = ρgA h̄",rows:[["(a)","1050 × 10 × 150 + 100 kPa + 200 kPa","1875 kPa"],["(b)","0.750 − 0.700 = 0.05 m of mercury: 0.05 × 13 600/1","680 m"],["(c)","depth of the middle (2 + 0.7)/2 = 1.35 m: 9.81 × 1.35 × π × 0.75²","23.4 kN"]],answer:"1875 kPa; 680 m; 23.4 kN (PW keys).",meaning:"The gauge reads relative to the sea outside it, which is already at 1675 kPa absolute.",mistakes:"(a) adding only atmospheric pressure to the gauge reading."},
{t:"Will the ferry pontoon float upright?",level:"main",given:"Rectangular pontoon 6 m long, 3 m wide; weight 100 kN; centre of gravity 0.6 m above the base.",req:"Draft and metacentric height (rolling about the long axis).",assume:"Fresh water.",eq:"GM = I/V − BG",rows:[["Draft","100/(9.81 × 18)","0.566 m"],["BG","0.6 − 0.566/2 = 0.6 − 0.283","0.317 m"],["I/V","(6 × 3³/12)/(18 × 0.566)","1.325 m"],["GM","1.325 − 0.317","1.01 m > 0: stable"]],answer:"Draft 0.57 m; GM 1.0 m: stable.",meaning:"Wide and shallow floats are stiff in roll.",mistakes:"Using the length instead of the width in I."}],
apply:`<div class="apply">
<p><span class="tag rec">Good practice</span>When a reservoir level is raised, re-check gates, hoists, outlet conduits and the dam itself; label gates with their design head.</p>
<p><span class="tag acad">Academic simplification</span>Static water; waves and earthquake (hydrodynamic) pressures are added separately (11.10).</p></div>`,
code:[],
stops:`The gate did not twist "trying to lift" itself; the hoist torque needed to overcome friction on the guides is proportional to the water force, which had risen with the head.`,
practice:[
{level:"basic",q:"The centre of pressure on a vertical submerged plane lies:",o:["At the centroid","Above the centroid","Below the centroid","At the free surface"],a:2,w:"h̄ + I<sub>G</sub>/(A h̄)."},
{level:"basic",q:"A floating body is stable if:",o:["G is above M","M is above G","B is above G","GM = 0"],a:1,w:"Positive metacentric height."},
{level:"pre",q:"Vertical force on a curved submerged surface equals:",o:["Force on its vertical projection","Weight of the liquid above it","Zero","ρgA h̄"],a:1,w:"Real or imaginary."},
{level:"pre",q:"In a forced vortex, the fall of the free surface at the axis compared with the rise at the rim (cylinder) is:",o:["Half","Equal","Double","Unrelated"],a:1,w:"Paraboloid volume is half the cylinder."},
{level:"pre",q:"Atmospheric pressure in metres of water is about:",o:["0.76","1.03","10.33","13.6"],a:2,w:"101.3 kPa/9.81."},
{level:"main",ar:true,q:"Assertion (A): Three vessels of different shapes, same base area and same water depth, have the same force on their bases. Reason (R): Pressure on the base depends only on the depth of water above it.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"Hydrostatic paradox."}],
remember:["p = ρgh; absolute = gauge + 101.3 kPa.","F = ρgA h̄; h_cp = h̄ + I_G sin²θ/(A h̄).","Curved: horizontal on projection; vertical = weight above.","GM = I/V − BG > 0 stable.","Forced vortex: z = ω²r²/2g."],
formulas:[["Hydrostatic","p = ρgh"],["Plane force","F = ρgA h̄"],["Centre of pressure","h_cp = h̄ + I_G/(A h̄)"],["Metacentric height","GM = I/V − BG"]],
sources:["PW; Fluid Mechanics; Fluid Statics DPP Q4, Q6, Q12 (typed key)","Numbers in qa/act10_checks.py"]
});

NAGAR.q(10,{
t:"How does water move around the bridge pier?",short:"Kinematics and flow nets",
sub:"Lagrangian and Eulerian description; types of flow; streamlines, pathlines, streaklines; continuity; acceleration; rotation, vorticity, circulation; velocity potential and stream function; flow nets",
builds:`<a href="#act3-q5">3.5 Seepage flow nets</a>`,leads:`<a href="#act10-q4">10.4 Dynamics</a>`,
walk:{photo:"a10-pierscour",place:"The old bridge pier",sk:"siltline",why:["climate change","poor engineering"],sees:"Around the upstream nose of the old bridge's pier, the river curls into a whirl and has dug a deep hole in the bed. Leaves caught in it trace tight spirals. The pier's foundation was never protected against this scour."},
talk:[
["n","The old bridge. Deivyanshuu drops a leaf upstream of the pier and watches it curve round, then spin down into a hole."],
["d","The water doesn't just go past the pier. It turns and dives."],
["v","Kinematics first: describe the motion before asking what forces cause it. Where the flow meets the pier it slows and divides; part of it plunges down the pier's face and rolls into a horseshoe vortex that scours the bed."],
["d","So I should see the river as a field of velocities, not as drops."],
["v","Yes: at every point, a velocity. Continuity, streamlines, rotation and the flow net all come from that field."]],
feeling:`<p>We usually describe a flow by its velocity field (Eulerian), not by tracking each particle (Lagrangian). A streamline is everywhere tangent to the velocity; in steady flow, streamlines, pathlines and streaklines coincide. Mass must be conserved: in incompressible flow, the divergence of velocity is zero. Rotation (vorticity) and circulation tell us whether fluid elements spin, as in the horseshoe vortex.</p>`,
voice:{who:"The pier speaks",text:`<p>The river parts at my nose and some of it dives along my face into a whirl at my feet. Each flood it digs deeper. Give me a collar of stone, and the whirl will scour rock instead of me.</p>`},
theory:`<h4>Types of flow</h4>
<p>Steady/unsteady (∂/∂t), uniform/non-uniform (∂/∂s), laminar/turbulent, compressible/incompressible, rotational/irrotational, one-, two-, three-dimensional.</p>
<h4>Continuity and acceleration</h4>
<div class="eq">∂ρ/∂t + ∇·(ρV) = 0 → incompressible: ∂u/∂x + ∂v/∂y + ∂w/∂z = 0<br>a<sub>x</sub> = ∂u/∂t + u∂u/∂x + v∂u/∂y + w∂u/∂z</div>
<p>Local acceleration (∂/∂t) and convective acceleration (the rest).</p>
<h4>Rotation, potential, stream function</h4>
<ul class="plain"><li>ω<sub>z</sub> = ½(∂v/∂x − ∂u/∂y); vorticity = 2ω; circulation Γ = ∮V·ds = ∬vorticity dA.</li>
<li>Velocity potential φ (exists for irrotational flow): u = −∂φ/∂x, v = −∂φ/∂y (the convention used here), Laplace's equation for incompressible flow.</li>
<li>Stream function ψ (exists for 2-D incompressible flow): u = −∂ψ/∂y, v = ∂ψ/∂x (the convention used here; some texts reverse both signs); flow between two streamlines = ψ<sub>2</sub> − ψ<sub>1</sub>.</li>
<li>Flow net: φ and ψ lines orthogonal (3.5); used for seepage, flow under structures.</li></ul>
<p class="trap"><b>Exam traps.</b> ψ exists for any 2-D incompressible flow; φ only for irrotational flow. Convective acceleration exists even in steady flow if the flow is non-uniform.</p>`,
solved:[
{t:"A corner flow",level:"pre",given:"u = 2x, v = −2y.",req:"Continuity, rotation, ψ and φ, flow between ψ = −2 and ψ = −8, acceleration at (1, 1).",assume:"Steady 2-D flow.",eq:"continuity: ∂u/∂x + ∂v/∂y = 0<br>rotation: ω<sub>z</sub> = ½(∂v/∂x − ∂u/∂y)<br>acceleration: a<sub>x</sub> = u ∂u/∂x + v ∂u/∂y, a<sub>y</sub> = u ∂v/∂x + v ∂v/∂y",rows:[["Continuity","2 − 2","0 ✓"],["Rotation","½(0 − 0)","irrotational"],["ψ, φ","u = −∂ψ/∂y → ψ = −2xy; u = −∂φ/∂x → φ = −(x² − y²)","both satisfy Laplace"],["Flow between ψ lines","between ψ = −2 and ψ = −8: 8 − 2","6 units per unit depth"],["Acceleration at (1, 1)","a<sub>x</sub> = 2x × 2 = 4, a<sub>y</sub> = −2y × (−2) = 4; √(4² + 4²)","5.66 units"]],answer:"Valid, irrotational; ψ = −2xy; 6 units; 5.66 units.",meaning:"The flow towards a stagnation point (like the pier's nose) decelerates as it comes in along y and accelerates as it leaves along x.",mistakes:"Forgetting convective acceleration in steady flow."}],
apply:`<div class="apply">
<p><span class="tag rec">Good practice</span>Protect bridge piers with stone aprons or collars sized for the scour depth (11.11).</p>
<p><span class="tag acad">Academic simplification</span>Potential flow ignores viscosity: it describes the flow away from walls but not the boundary layer or separation (10.7).</p></div>`,
code:[],
stops:`The river does not "dig" with intent: a downflow on the pier face and the horseshoe vortex raise bed shear above the sediment's critical value, so grains are carried away.`,
practice:[
{level:"basic",q:"In steady flow, streamlines and pathlines:",o:["Are perpendicular","Coincide","Never meet","Cannot be drawn"],a:1,w:"No change with time."},
{level:"basic",q:"The stream function exists for:",o:["Any flow","2-D incompressible flow","Irrotational flow only","Compressible flow only"],a:1,w:"From continuity."},
{level:"pre",q:"The velocity potential exists only if the flow is:",o:["Steady","Irrotational","Laminar","Uniform"],a:1,w:"curl V = 0."},
{level:"pre",q:"Which field satisfies continuity: (a) u = x, v = y; (b) u = x, v = −y?",o:["(a) only","(b) only","Both","Neither"],a:1,w:"Divergence 2 vs 0."},
{level:"pre",q:"Convective acceleration is due to:",o:["Change with time at a point","Change with position","Viscosity","Gravity"],a:1,w:"Non-uniformity."},
{level:"main",ar:true,q:"Assertion (A): Streamlines and equipotential lines form an orthogonal net in 2-D potential flow. Reason (R): Velocity is tangent to streamlines and normal to equipotential lines.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"Basis of flow nets."}],
remember:["Continuity (incompressible): div V = 0.","a = local + convective.","ω_z = ½(∂v/∂x − ∂u/∂y); Γ = ∮V·ds.","ψ: 2-D incompressible; φ: irrotational.","q between streamlines = Δψ."],
formulas:[["Continuity","∂u/∂x + ∂v/∂y + ∂w/∂z = 0"],["Rotation","ω_z = ½(∂v/∂x − ∂u/∂y)"],["Discharge","q = ψ_2 − ψ_1"]],
sources:["PW; Fluid Mechanics; Fluid Kinematics (class notes, DPP)","Numbers in qa/act10_checks.py"]
});

NAGAR.q(10,{
t:"Why do the taps on the hill run dry?",short:"Dynamics and flow measurement",
sub:"Euler and Bernoulli equations; energy and hydraulic grade lines; momentum equation, forces on bends; Venturimeter, orifice meter, Pitot tube; orifices and mouthpieces; time to empty a tank; notches and weirs",
builds:`<a href="#act10-q3">10.3 Kinematics</a>`,leads:`<a href="#act10-q6">10.6 Pipe flow</a>, 12.4 Distribution`,
walk:{place:"The upper lanes",sk:"hilltaps",why:["poor planning"],sees:"On the upper lanes, every tap is dry while those below still trickle. The main from the hill tank was extended uphill to new houses without checking where the hydraulic grade line lay; those taps sit above it."},
talk:[
["n","The upper lanes. Deivyanshuu opens a tap; it sighs air."],
["d","The tank is full, Bhaiya. Why doesn't the water come?"],
["v","Water flows only if its energy at the tap exceeds zero gauge pressure. The tank gives it a height; friction in the pipe takes some away as it flows. Draw the line of the water's pressure head along the pipe: the hydraulic grade line. Any tap above that line gets nothing."],
["d","So the tank must be higher, or the pipe wider."],
["v","Or the demand lower at peak hours. Bernoulli's equation will tell us how much of each."]],
feeling:`<p>Along a streamline in steady flow of an ideal fluid, pressure head, velocity head and elevation add to a constant: water trades pressure for speed and height. Real pipes lose head to friction, so the energy line slopes down along the flow. The hydraulic grade line lies one velocity head below it; where a pipe rises above the HGL, the pressure is below atmospheric (and at the top of a siphon, near cavitation).</p>`,
voice:{who:"The hill tap speaks",text:`<p>I was fixed above the line of the water's strength. When the town below drew its water, the line sank further, and nothing reached me but air. Lift the tank or widen the main.</p>`},
theory:`<h4>Bernoulli and its uses</h4>
<div class="eq">p/ρg + V²/2g + z = constant (steady, incompressible, inviscid, along a streamline)<br>with losses: H<sub>1</sub> = H<sub>2</sub> + h<sub>L</sub></div>
<ul class="plain"><li>Energy grade line (EGL) = total head; HGL = EGL − V²/2g.</li>
<li>Momentum equation: ΣF = ρQ(V<sub>out</sub> − V<sub>in</sub>) (vector): forces on bends, nozzles, reducers.</li>
<li>Kinetic energy and momentum correction factors α, β for non-uniform velocity (laminar pipe α = 2, β = 4/3).</li></ul>
<h4>Flow measurement</h4>
<ul class="plain"><li>Venturimeter: Q = C<sub>d</sub> a<sub>1</sub> a<sub>2</sub> √(2gh)/√(a<sub>1</sub>² − a<sub>2</sub>²), with h = x(S<sub>m</sub>/S − 1) for a differential manometer; C<sub>d</sub> 0.95–0.99. Orifice meter: same form, C<sub>d</sub> about 0.6.</li>
<li>Pitot tube: V = C√(2gh).</li>
<li>Orifices: C<sub>c</sub> (about 0.64), C<sub>v</sub> (about 0.97), C<sub>d</sub> = C<sub>c</sub>C<sub>v</sub>; mouthpieces (external C<sub>d</sub> 0.855, Borda re-entrant 0.5 running free).</li>
<li>Time to empty a tank of area A from H<sub>1</sub> to H<sub>2</sub> through an orifice a: T = 2A(√H<sub>1</sub> − √H<sub>2</sub>)/(C<sub>d</sub>a√2g).</li>
<li>Rectangular weir Q = (2/3)C<sub>d</sub>L√(2g)H<sup>3/2</sup> (Francis end contractions: L − 0.1nH); V-notch Q = (8/15)C<sub>d</sub> tan(θ/2)√(2g)H<sup>5/2</sup>; Cipolletti (trapezoidal, sides 1H:4V) compensates end contractions; broad-crested weir Q = 1.705C<sub>d</sub>LH<sup>3/2</sup>.</li></ul>
<p class="trap"><b>Exam traps.</b> In a differential manometer reading x of mercury under water, h = 12.6x. A V-notch is more accurate at low flows (H<sup>5/2</sup>). Bernoulli is along a streamline (or everywhere in irrotational flow).</p>`,
deriv:[{t:"Venturimeter discharge",open:true,steps:["Bernoulli between inlet and throat (same level): p<sub>1</sub>/ρg − p<sub>2</sub>/ρg = (V<sub>2</sub>² − V<sub>1</sub>²)/2g = h.","Continuity: V<sub>1</sub> = V<sub>2</sub>a<sub>2</sub>/a<sub>1</sub>.","So V<sub>2</sub> = a<sub>1</sub>√(2gh)/√(a<sub>1</sub>² − a<sub>2</sub>²); multiply by a<sub>2</sub> and C<sub>d</sub>."],res:"Q = C_d a_1 a_2√(2gh)/√(a_1² − a_2²)"}],
sim:{name:"egl",title:"where the water stops",cap:"A main from the hill tank (water level 60 m) down and up through the town. Change the flow and the pipe diameter; taps above the hydraulic grade line run dry."},
solved:[
{t:"Metering the new main",level:"main",given:"Venturimeter 300 mm × 150 mm on the main; mercury differential manometer reads 250 mm; C<sub>d</sub> = 0.98.",req:"Discharge.",assume:"Water above the mercury.",eq:"Q = C<sub>d</sub> a<sub>1</sub> a<sub>2</sub> √(2gh)/√(a<sub>1</sub>² − a<sub>2</sub>²)",rows:[["h","0.25 × (13.6 − 1)","3.15 m of water"],["a<sub>1</sub>, a<sub>2</sub>","π/4 × 0.3², π/4 × 0.15²","0.0707, 0.0177 m²"],["Q","0.98 × 0.0707 × 0.0177 × √(2g × 3.15)/√(0.0707² − 0.0177²)","0.141 m³/s"]],answer:"About 141 L/s.",meaning:"The meter tells the water board what the town draws at peak hours, the number that sinks the HGL.",mistakes:"Using 0.25 m directly as the head."},
{t:"PW practice sheet: nozzle and notch",level:"pre",given:"(a) 100 mm nozzle, vena contracta 90 mm, C<sub>v</sub> = 0.95. (b) 90° V-notch passes 10 m³/s at H = 4 m.",req:"(a) C<sub>d</sub>; (b) Q at H = 5 m.",assume:"Constant C<sub>d</sub>.",eq:"C<sub>d</sub> = C<sub>c</sub>C<sub>v</sub><br>Q ∝ H<sup>5/2</sup>",rows:[["(a) C<sub>c</sub>","(90/100)²","0.81"],["(a) C<sub>d</sub>","0.81 × 0.95","0.77"],["(b) Q","10 × (5/4)<sup>2.5</sup>","17.47 m³/s"]],answer:"0.77; 17.47 m³/s (PW keys).",meaning:"A small rise in head gives a large rise in V-notch flow.",mistakes:"Using H<sup>3/2</sup> for a V-notch."},
{t:"Draining the old cistern",level:"pre",given:"Cistern plan area 2 m², water 2 m deep, outlet orifice 50 mm diameter, C<sub>d</sub> 0.62.",req:"Time to empty.",assume:"Free discharge.",eq:"T = 2A√H/(C<sub>d</sub>a√2g)",rows:[["a","π × 0.025²","1.963 × 10⁻³ m²"],["T","2 × 2 × √2/(0.62 × 1.963 × 10⁻³ × 4.429)","1053 s ≈ 17.5 min"]],answer:"About 17.5 minutes.",meaning:"The last half-metre takes as long as the first metre-and-a-half: flow falls with √H.",mistakes:"Using T = V/Q with the initial Q."}],
apply:`<div class="apply">
<p><span class="tag rec">Good practice</span>Draw the HGL for peak demand before extending a main uphill; keep a minimum residual pressure at the highest tap (12.4).</p>
<p><span class="tag acad">Academic simplification</span>Bernoulli assumes steady flow; transient pressures (water hammer, 10.6) are separate.</p></div>`,
code:[],
stops:`Water does not "refuse" to rise; at the tap its pressure head is negative relative to the atmosphere, so there is no driving head out of the pipe.`,
practice:[
{level:"basic",q:"The hydraulic grade line lies below the energy line by:",o:["Pressure head","Velocity head","Datum head","Friction loss"],a:1,w:"HGL = EGL − V²/2g."},
{level:"basic",q:"C<sub>d</sub> of a Venturimeter is typically:",o:["0.6","0.64","0.97","1.2"],a:2,w:"Gradual convergence."},
{level:"pre",q:"Discharge over a V-notch is proportional to:",o:["H<sup>1/2</sup>","H<sup>3/2</sup>","H<sup>5/2</sup>","H²"],a:2,w:"(8/15)C<sub>d</sub> tan(θ/2)√(2g)H<sup>5/2</sup>."},
{level:"pre",q:"A mercury–water differential manometer reads 100 mm. The head difference in water is:",o:["0.1 m","1.26 m","1.36 m","13.6 m"],a:1,w:"0.1 × 12.6."},
{level:"pre",q:"Coefficient of discharge of an orifice equals:",o:["C<sub>c</sub> + C<sub>v</sub>","C<sub>c</sub>/C<sub>v</sub>","C<sub>c</sub>C<sub>v</sub>","C<sub>v</sub>²"],a:2,w:"Area × velocity factors."},
{level:"main",ar:true,q:"Assertion (A): A pipe rising above the hydraulic grade line has sub-atmospheric pressure there. Reason (R): Pressure head is the vertical distance from the pipe to the HGL.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"Siphons and dry taps."}],
remember:["p/ρg + V²/2g + z = H; H_1 = H_2 + h_L.","HGL = EGL − V²/2g.","ΣF = ρQ(V_2 − V_1).","Venturi: Q = C_d a_1 a_2√2gh/√(a_1² − a_2²); h = x(Sm/S − 1).","Weir (2/3) C_d L√2g H^1.5; V-notch (8/15) C_d tan(θ/2)√2g H^2.5.","T = 2A(√H_1 − √H_2)/(C_d a√2g)."],
formulas:[["Bernoulli","p/ρg + V²/2g + z = const"],["Venturimeter","Q = C_d a_1 a_2√(2gh)/√(a_1² − a_2²)"],["Rectangular weir","Q = (2/3) C_d L√(2g) H^3/2"],["V-notch","Q = (8/15) C_d tan(θ/2)√(2g) H^5/2"],["Tank emptying","T = 2A(√H_1 − √H_2)/(C_d a√2g)"]],
sources:["PW; Fluid Mechanics; Fluid Dynamics (class notes); Kinematics and Dynamics DPP Q13, Q14 (typed key)","Numbers in qa/act10_checks.py"]
});

NAGAR.q(10,{
t:"Can a river fit on a table?",short:"Dimensional analysis and models",
sub:"Dimensions and homogeneity; Rayleigh's method; Buckingham π theorem; dimensionless numbers; similitude; Froude and Reynolds model laws; distorted models",
builds:`<a href="#act10-q4">10.4 Dynamics</a>`,leads:`<a href="#act10-q11">10.11 Turbine models</a>, 11.11 River models`,
walk:{place:"The ghat, with a tray of sand",sk:"map",why:["poor planning"],sees:"On the ghat, Deivyanshuu has shaped the river's bend in a long tray of wet sand to see where the new embankment should go. The town once built its flood wall from guesswork, and the river went round it."},
talk:[
["n","The ghat at dusk. A tray of sand, a jug, and a tiny river running through a model bend."],
["d","Can a tray tell me what the real river will do?"],
["v","If it is built to the right laws. A model must be geometrically similar, and the ratios of the forces that matter must be the same as in the river. For a river, gravity and inertia rule: the Froude number must match."],
["d","Then the speeds and flows in the tray scale in a fixed way."],
["v","Yes. Dimensional analysis tells us which groups to match."]],
feeling:`<p>Physical laws do not depend on the units we choose. So any valid equation can be rewritten in dimensionless groups, fewer in number than the original variables (Buckingham π). If a model and its prototype have the same values of the governing groups, their flows are similar, and results scale. Free-surface flows (rivers, spillways, ships' waves) are governed by gravity (Froude); closed pipes and immersed bodies by viscosity (Reynolds).</p>`,
voice:{who:"The sand tray speaks",text:`<p>I am a river small enough to hold. If you pour me at the right rate and wait the right time, I will show you where the real one will cut. Do not ask me about the grains' stickiness; I am too small for that.</p>`},
theory:`<h4>Methods</h4>
<ul class="plain"><li>Rayleigh: assume a power product and equate dimensions (works for up to about four variables).</li>
<li>Buckingham π: n variables, m fundamental dimensions → n − m dimensionless groups; choose m repeating variables that together contain all dimensions and are not themselves a group.</li></ul>
<h4>Dimensionless numbers</h4>
<p>Reynolds Re = ρVL/μ (inertia/viscous); Froude Fr = V/√(gL) (inertia/gravity); Euler Eu = V/√(2Δp/ρ); Weber We = V/√(σ/ρL); Mach Ma = V/c.</p>
<h4>Model laws</h4>
<ul class="plain"><li>Froude (free surface): V<sub>r</sub> = L<sub>r</sub><sup>1/2</sup>, T<sub>r</sub> = L<sub>r</sub><sup>1/2</sup>, Q<sub>r</sub> = L<sub>r</sub><sup>5/2</sup>, F<sub>r</sub> = L<sub>r</sub>³ (same fluid), P<sub>r</sub> = L<sub>r</sub><sup>3.5</sup>.</li>
<li>Reynolds (pipes, submerged bodies): V<sub>r</sub> = ν<sub>r</sub>/L<sub>r</sub>: with the same fluid, the model runs faster than the prototype.</li>
<li>Distorted models (rivers): vertical scale larger than horizontal to keep depths measurable and flow turbulent; slopes exaggerated.</li></ul>
<p class="trap"><b>Exam traps.</b> Under Froude's law Q scales as L<sup>5/2</sup>, time as L<sup>1/2</sup>. Satisfying Froude and Reynolds together with the same fluid is impossible.</p>`,
deriv:[{t:"Drag on a sphere by Buckingham π",open:true,steps:["F = f(ρ, V, D, μ): 5 variables, 3 dimensions → 2 groups.","Repeating variables ρ, V, D.","π<sub>1</sub> = F/(ρV²D²), π<sub>2</sub> = μ/(ρVD) = 1/Re."],res:"F/(ρV²D²) = φ(Re)"}],
solved:[
{t:"The river model",level:"main",given:"River flood 1000 m³/s; model scale 1:100 (undistorted); Froude law.",req:"Model discharge, velocity ratio, time ratio.",assume:"Same water.",eq:"Q<sub>r</sub> = L<sub>r</sub><sup>5/2</sup>",rows:[["Q<sub>r</sub>","(1/100)<sup>2.5</sup>","10⁻⁵"],["Q<sub>m</sub>","1000 × 10⁻⁵","0.01 m³/s (PW key)"],["V<sub>r</sub>, T<sub>r</sub>","(1/100)<sup>0.5</sup>","0.1 each"]],answer:"10 L/s in the model; velocities and times one-tenth.",meaning:"A day-long flood plays out in 2.4 hours on the model.",mistakes:"Using L<sub>r</sub>³ for discharge."}],
apply:`<div class="apply">
<p><span class="tag rec">Good practice</span>Physical models for weirs, spillways, river training and harbour layouts before construction (CWPRS, Pune, is India's national laboratory for such models).</p>
<p><span class="tag acad">Academic simplification</span>Scale effects: in small models viscosity and surface tension matter more than in the prototype.</p></div>`,
code:[],
stops:`The sand tray "shows" nothing by itself; it reproduces the prototype only for the force ratio deliberately matched, here gravity to inertia.`,
practice:[
{level:"basic",q:"Froude number is the ratio of:",o:["Inertia to viscous force","Inertia to gravity force","Pressure to inertia","Surface tension to inertia"],a:1,w:"V/√(gL)."},
{level:"basic",q:"Under the Froude law, the discharge ratio is:",o:["L<sub>r</sub>","L<sub>r</sub><sup>3/2</sup>","L<sub>r</sub><sup>5/2</sup>","L<sub>r</sub>³"],a:2,w:"V L²."},
{level:"pre",q:"With 7 variables and 3 fundamental dimensions, the number of π groups is:",o:["3","4","7","10"],a:1,w:"n − m."},
{level:"pre",q:"Flow through pipes is modelled using:",o:["Froude law","Reynolds law","Weber law","Mach law"],a:1,w:"Viscous forces dominate."},
{level:"pre",q:"A 1:25 Froude model of a spillway: prototype time for a process lasting 1 min in the model:",o:["5 min","25 min","125 min","1 min"],a:0,w:"T<sub>r</sub> = 25<sup>0.5</sup>."},
{level:"main",ar:true,q:"Assertion (A): River models are usually distorted. Reason (R): An undistorted small model would have very shallow depths, making surface tension and laminar effects unrealistic.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"Larger vertical scale."}],
remember:["π groups = n − m.","Re, Fr, Eu, We, Ma.","Froude: V_r = L_r^½, Q_r = L_r^5/2, T_r = L_r^½, Pr = L_r^3.5.","Reynolds: V_r = ν_r/L_r.","Rivers: distorted models."],
formulas:[["Reynolds","Re = ρVL/μ"],["Froude","Fr = V/√(gL)"],["Froude discharge ratio","Q_r = L_r^5/2"]],
sources:["PW; Fluid Mechanics; Dimensional and Model Analysis (class notes); DPP Q9 (typed key)","Numbers in qa/act10_checks.py"]
});
