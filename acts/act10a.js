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
theory:`<p>This part is for looking things up. The lesson above explains each word.</p>
<h4>Weight</h4>
<p>Density ρ, for water 1000 kg/m³. Unit weight γ = ρg, for water 9.81 kN/m³. Specific gravity S, the density compared with water.</p>
<h4>Viscosity</h4>
<ul class="plain"><li>Newton: τ = μ du/dy. For water at 20 °C μ = 0.001 N·s/m².</li>
<li>Kinematic viscosity ν = μ/ρ, for water 10⁻⁶ m²/s.</li>
<li>Warm liquids run more easily, warm gases less easily.</li>
<li>Paint and blood get thinner when they're stirred, cornflour in water gets thicker. Fresh concrete and toothpaste need a push before they move at all ([[rheo101]]).</li></ul>
<h4>Squeezing</h4>
<p>K = −dp/(dV/V), for water about 2.1 × 10⁹ N/m². For a gas K = p if it's pressed slowly, and K = 1.4p for air if it's pressed quickly.</p>
<h4>The skin of the water</h4>
<ul class="plain"><li>Surface tension σ is 0.073 N/m for water. Extra pressure: 4σ/d in a drop, 2σ/d in a jet, 8σ/d in a soap bubble.</li>
<li>In a tube water climbs to h = 4σ cos θ/(ρgd). Mercury sinks, because its angle θ is about 135° ([[capill]]).</li></ul>
<h4>Boiling</h4>
<p>A liquid boils where its pressure falls to the vapour pressure, even when it's cold. In pumps and pipes that's called cavitation.</p>
<p class="trap"><b>Where people slip in the exam.</b> A soap bubble has two skins, a drop only one. The d in all these formulas is the diameter and not the radius. And with more heat μ falls in liquids but rises in gases.</p>`,
deriv:[{t:"Capillary rise",open:true,steps:["Surface tension acts round the perimeter πd at angle θ: upward force σπd cos θ.","Weight of the raised column: ρg(πd²/4)h.","Equate."],res:"h = 4σ cos θ/(ρgd)"}],
solved:[
{t:"How high can the damp climb?",level:"main",given:"Water with σ = 0.073 N/m. Pores of 0.01 mm in a brick, and a glass tube of 1 mm.",req:"How high the water climbs in both.",assume:"Water wets brick and glass, so θ = 0.",eq:"h = 4σ cos θ/(ρgd)",
rows:[["<b>In the brick,</b> d = 0.00001 m","(4 × 0.073 N/m)/(9810 N/m³ × 0.00001 m)","2.98 m"],["<b>In the glass tube,</b> d = 0.001 m","(4 × 0.073 N/m)/(9810 N/m³ × 0.001 m)","0.030 m"]],
answer:"3 m in the brick, 3 cm in the tube.",meaning:"In the wall it stops at about 1 m, because the water dries off on the way. A damp-proof course cuts all these tubes.",mistakes:"People put in the radius. The 4 in the formula belongs to the diameter."},
{t:"Three short ones",level:"pre",given:"(a) A liquid shrinks from 50.05 to 50.045 m³ when the pressure rises from 150 to 300 kg/cm². (b) A cube of 20 cm, 80 N, slides down a slope of 45° at 0.6 m/s on 0.5 mm of oil with 900 kg/m³. (c) A drop of 0.04 mm has 800 N/m² more pressure inside.",req:"(a) K. (b) ν of the oil. (c) σ.",assume:"In (b) the speed changes evenly through the film.",eq:"K = Δp/(ΔV/V)<br>τ = μV/t<br>Δp = 4σ/d",
rows:[["<b>(a)</b> Rise of the pressure divided by the share it shrinks","share: (50.05 m³ − 50.045 m³)/(50.05 m³) = 0.0001; (300 kg/cm² − 150 kg/cm²)/0.0001","1.5 × 10⁶ kg/cm²"],["<b>(b) Pull on each m²</b> along the slope ([[film101]])","80 × sin 45°/0.2²","1414 N/m²"],["<b>(b) μ</b>","1414 × 0.0005/0.6","1.18 N·s/m²"],["<b>(b) ν</b>","1.18/900","1.31 × 10⁻³ m²/s"],["<b>(c)</b>","800 × 0.00004/4","0.008 N/m"]],
answer:"1.5 × 10⁶ kg/cm², 1.31 × 10⁻³ m²/s, 0.008 N/m.",meaning:"In each of them you need only one law. First ask which one.",mistakes:"In (b) people use the whole weight. Only the part along the slope pulls the cube."}],
apply:`<div class="apply">
<p><span class="tag rec">Good practice</span>Put a damp-proof course into every brick wall, just above the ground. Let air pass below the floor, and use a plaster that lets the wall dry.</p>
<p><span class="tag acad">Academic simplification</span>All these values change with the temperature. If a question says nothing, take the ones for 20 °C.</p></div>`,
code:[],
stops:`Water does not climb by wish. The rise is the balance of surface-tension force round the pore and the weight of the column; nothing more.`,
practice:[
{level:"basic",q:"The kinematic viscosity of water at 20 °C is about:",o:["10⁻³ m²/s","10⁻⁶ m²/s","10⁻⁹ m²/s","1 m²/s"],a:1,w:"μ/ρ = 10⁻³/10³."},
{level:"basic",q:"Excess pressure inside a soap bubble of diameter d:",o:["2σ/d","4σ/d","8σ/d","σ/d"],a:2,w:"Two surfaces."},
{level:"pre",q:"Fresh concrete behaves most nearly as a:",o:["Newtonian fluid","Bingham plastic","Dilatant fluid","Ideal fluid"],a:1,w:"Needs a yield stress to flow."},
{level:"pre",q:"Capillary rise in a tube of half the diameter is:",o:["Half","Same","Double","Four times"],a:2,w:"h ∝ 1/d."},
{level:"pre",q:"The bulk modulus of a gas under isothermal compression equals:",o:["γp","p","p/γ","RT"],a:1,w:"pV = const."},
{level:"main",ar:true,q:"Assertion (A): The viscosity of liquids decreases with temperature. Reason (R): In liquids, viscosity arises mainly from intermolecular cohesion, which weakens as temperature rises.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"Gases are the opposite (momentum transfer)."}],
remember:["τ = μ du/dy and ν = μ/ρ. Water: 0.001 N·s/m² and 10⁻⁶ m²/s.", "K = −dp/(dV/V), for water about 2.1 × 10⁹ N/m².", "Extra pressure: drop 4σ/d, jet 2σ/d, soap bubble 8σ/d.", "In a tube h = 4σ cos θ/(ρ g d).", "Heat makes liquids thinner and gases thicker.", "A liquid boils where the pressure falls to its vapour pressure."],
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
theory:`<p>This part is for looking things up. The lesson above shows where the formulas come from.</p>
<h4>Pressure</h4>
<p>p = ρgh at the depth h, the same in all directions. A gauge shows how much more it is than around it. The absolute pressure is that plus the air, 101.3 kN/m² or 10.33 m of water. In a tube with several liquids go from one end to the other: add ρgh going down, subtract it going up ([[manos102]]).</p>
<h4>Push on a surface</h4>
<div class="eq">F = ρgA h̄<br>h<sub>cp</sub> = h̄ + I<sub>G</sub> sin²θ/(A h̄)</div>
<ul class="plain"><li>h̄ is the depth of the middle of the area A, h<sub>cp</sub> the depth at which the push acts, and I<sub>G</sub> the second moment of the area about its own middle. For an upright plate sin θ = 1.</li>
<li>Curved surface: the sideways part is the push on its upright shadow. The upright part is the weight of the water above it up to the surface, also if there's no water there ([[curved102]]). For a part of a circle the push goes through its centre.</li></ul>
<h4>Floating</h4>
<ul class="plain"><li>The lift is the weight of the water that's pushed away. It acts at the centre B of that water.</li>
<li>GM = I/V − BG. I is the second moment of area of the shape at the waterline, V the volume under water. It stays upright if GM is positive ([[meta]]).</li>
<li>Time of one roll: T = 2π√(k²/(g GM)), with the radius of gyration k.</li></ul>
<h4>Water in a moving tank</h4>
<p>Speeding up with a<sub>x</sub> and rising with a<sub>z</sub>: tan θ = a<sub>x</sub>/(g + a<sub>z</sub>). In a turning drum the surface is a bowl, z = ω²r²/(2g). If nothing spills, it falls in the middle as much as it rises at the edge.</p>
<p class="trap"><b>Where people slip in the exam.</b> The push acts below the middle, but the deeper the plate, the closer it comes to the middle. The push on the floor of a vessel depends only on the depth and the floor, not on how much water is in it. And for the roll of a boat take I with its width to the third power.</p>`,
deriv:[{t:"Centre of pressure on a vertical plane",open:true,steps:["Force on a strip at depth y: dF = ρgy b dy; total F = ρg∫y dA = ρgA h̄.","Moment about the free surface: F h<sub>cp</sub> = ρg∫y² dA = ρg I<sub>0</sub> = ρg(I<sub>G</sub> + A h̄²).","Divide: h<sub>cp</sub> = (I<sub>G</sub> + A h̄²)/(A h̄)."],res:"h_cp = h̄ + I_G/(A h̄)"}],
sim:{name:"gate",title:"raise the bund",cap:"Vertical rectangular gate 2 m wide and 3 m high. Change the depth of water above the gate's top edge and watch the pressure trapezium, the force and the centre of pressure."},
solved:[
{t:"The gate after the bank was raised",level:"main",given:"A gate 2 m wide and 3 m high. Its upper edge is now 1 m below the water.",req:"The push and the depth at which it acts.",assume:"Fresh water, upright gate.",eq:"F = ρgA h̄<br>h<sub>cp</sub> = h̄ + I<sub>G</sub>/(A h̄)",
rows:[["<b>Depth of its middle</b>","1 m + (3 m)/2","2.5 m"],["<b>Push</b> ([[gatep]])","9.81 × 2 × 3 × 2.5","147 kN"],["<b>Second moment of area</b>","2 × 3³/12","4.5 m⁴"],["<b>It acts at</b>","2.5 + 4.5/(6 × 2.5)","2.80 m"]],
answer:"147 kN, 0.3 m below the middle of the gate.",meaning:"Before, it was 88 kN. The gate, its guides and the lifting gear were never made for this.",mistakes:"People let the push act in the middle. The pressure is larger at the bottom, so it acts lower."},
{t:"Three short ones",level:"pre",given:"(a) A tank 150 m deep in the sea (1050 kg/m³), its gauge shows 200 kN/m². Air 100 kN/m², g = 10. (b) A barometer shows 750 mm at the foot and 700 mm at the top of a hill. Air 1 kg/m³. (c) A round plate, 1.5 m wide, its deepest point 2 m and its highest 0.7 m below the water.",req:"(a) The absolute pressure in the tank. (b) The height of the hill. (c) The push on the plate.",assume:"In (b) the air is equally dense everywhere.",eq:"p = ρgh<br>F = ρgA h̄",
rows:[["<b>(a)</b> Air, sea and gauge","100 kN/m² + 10.5 kN/m³ × 150 m + 200 kN/m²","1875 kN/m²"],["<b>(b)</b> 0.05 m of mercury weigh as much as the air of the hill","(0.05 m × 13 600 kg/m³)/(1 kg/m³)","680 m"],["<b>(c)</b> Depth of the middle","(2 m + 0.7 m)/2","1.35 m"],["<b>(c)</b> Push","9.81 kN/m³ × 1.35 m × (π/4) × (1.5 m)²","23.4 kN"]],
answer:"1875 kN/m², 680 m, 23.4 kN.",meaning:"The gauge in (a) sits in the sea. So it shows how much more there is than in the sea.",mistakes:"In (a) people add only the air to the 200. Around the gauge isn't air but the sea."},
{t:"Does the ferry float upright?",level:"main",given:"A box, 6 m long and 3 m wide, 100 kN. Its centre of gravity is 0.6 m above its floor.",req:"How deep it sinks in, and GM.",assume:"Fresh water. It rolls about its long axis.",eq:"GM = I/V − BG",
rows:[["<b>How deep?</b> It pushes away as much water as it weighs","(100 kN)/(9.81 kN/m³ × 6 m × 3 m)","0.566 m"],["<b>From B up to G.</b> B is at half that depth","0.6 m − (0.566 m)/2","0.317 m"],["<b>I/V</b>","I = (6 m × (3 m)³)/12 = 13.5 m⁴; V = 6 m × 3 m × 0.566 m = 10.19 m³; (13.5 m⁴)/(10.19 m³)","1.325 m"],["<b>GM</b> ([[meta]])","1.325 − 0.317","1.01 m, positive ✓"]],
answer:"It sinks in 0.57 m. GM = 1.0 m, so it's stable.",meaning:"Wide and flat things float safely.",mistakes:"People take 3 × 6³/12 for I. It rolls sideways, so the width of 3 m gets the third power."}],
apply:`<div class="apply">
<p><span class="tag rec">Good practice</span>If somebody wants to raise the water, first check the gates, their lifting gear, the pipes and the dam. Write on each gate for which depth it was made.</p>
<p><span class="tag acad">Academic simplification</span>All this is for still water. Waves and earthquakes push in addition (chapter 11.10).</p></div>`,
code:[],
stops:`The gate did not twist "trying to lift" itself; the hoist torque needed to overcome friction on the guides is proportional to the water force, which had risen with the head.`,
practice:[
{level:"basic",q:"The centre of pressure on a vertical submerged plane lies:",o:["At the centroid","Above the centroid","Below the centroid","At the free surface"],a:2,w:"h̄ + I<sub>G</sub>/(A h̄)."},
{level:"basic",q:"A floating body is stable if:",o:["G is above M","M is above G","B is above G","GM = 0"],a:1,w:"Positive metacentric height."},
{level:"pre",q:"Vertical force on a curved submerged surface equals:",o:["Force on its vertical projection","Weight of the liquid above it","Zero","ρgA h̄"],a:1,w:"Real or imaginary."},
{level:"pre",q:"In a forced vortex, the fall of the free surface at the axis compared with the rise at the rim (cylinder) is:",o:["Half","Equal","Double","Unrelated"],a:1,w:"Paraboloid volume is half the cylinder."},
{level:"pre",q:"Atmospheric pressure in metres of water is about:",o:["0.76","1.03","10.33","13.6"],a:2,w:"101.3 kPa/9.81."},
{level:"main",ar:true,q:"Assertion (A): Three vessels of different shapes, same base area and same water depth, have the same force on their bases. Reason (R): Pressure on the base depends only on the depth of water above it.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"Hydrostatic paradox."}],
remember:["p = ρ g h. Absolute = gauge + 101.3 kN/m².", "F = ρ g A h̄, acting at h_cp = h̄ + I_G sin²θ/(A h̄).", "Curved: sideways like the flat shadow, upright like the weight of the water above.", "GM = I/V − BG. Positive means stable.", "Moving tank: tan θ = a_x/(g + a_z). Turning drum: z = ω²r²/(2g)."],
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
theory:`<p>This part is for looking things up. The lesson above explains the words with pictures.</p>
<h4>Two laws without any force</h4>
<div class="eq">∂u/∂x + ∂v/∂y + ∂w/∂z = 0<br>a<sub>x</sub> = u ∂u/∂x + v ∂u/∂y + w ∂u/∂z + ∂u/∂t</div>
<p>The first says that no water gets lost (for a density that stays the same). u, v and w are the speeds in the three directions. The second is the acceleration of a drop. The last part is the local one, for a flow that changes with time. The others are the convective ones, for a drop that comes to a place with another speed.</p>
<h4>Turning</h4>
<p>ω<sub>z</sub> = ½(∂v/∂x − ∂u/∂y). Twice this is the vorticity, and vorticity times area is the circulation Γ.</p>
<h4>φ and ψ</h4>
<ul class="plain"><li>Potential φ: u = −∂φ/∂x, v = −∂φ/∂y. It exists only if nothing turns.</li>
<li>Stream function ψ: u = −∂ψ/∂y, v = ∂ψ/∂x. It exists for every flat flow of constant density. The difference between two streamlines is the flow between them.</li>
<li>Some books turn all signs round. Their lines cross at right angles and make a flow net ([[cross103]], chapter 3.5).</li></ul>
<p class="trap"><b>Where people slip in the exam.</b> A steady flow can still have an acceleration, if the speed changes along the way. Water that goes in a circle doesn't have to turn about itself. And ψ always exists for flat flow, φ only without turning.</p>`,
solved:[
{t:"Water that turns a corner",level:"pre",given:"u = 2x and v = −2y.",req:"Can water flow like this? Does it turn? ψ and φ, the flow between ψ = −2 and ψ = −8, and the acceleration at (1, 1).",assume:"Steady and flat.",eq:"∂u/∂x + ∂v/∂y = 0<br>ω<sub>z</sub> = ½(∂v/∂x − ∂u/∂y)<br>a<sub>x</sub> = u ∂u/∂x + v ∂u/∂y",
rows:[["<b>Does any water get lost?</b>","2 − 2","0, so it can flow ✓"],["<b>Does it turn?</b>","½ × (0 − 0)","0, no"],["<b>ψ</b> from u = −∂ψ/∂y","2x = −∂ψ/∂y","ψ = −2xy"],["<b>φ</b> from u = −∂φ/∂x","2x = −∂φ/∂x","φ = −(x² − y²)"],["<b>Flow between the two lines</b>","−2 − (−8)","6 for each metre of depth"],["<b>Acceleration at (1, 1)</b>","a<sub>x</sub> = 2 × 2 = 4; a<sub>y</sub> = −2 × (−2) = 4","√(4² + 4²) = 5.66"]],
answer:"It can flow like this and doesn't turn. ψ = −2xy, φ = −(x² − y²), flow 6, acceleration 5.66.",meaning:"It's the water that comes down onto a floor and runs away to the side.",mistakes:"People say that a steady flow has no acceleration. Each drop comes to places with another speed."}],
apply:`<div class="apply">
<p><span class="tag rec">Good practice</span>Put heavy stones around a pier, as far out as the river can dig (chapter 11.11).</p>
<p><span class="tag acad">Academic simplification</span>φ is for water without friction. That's nearly true far from the walls. Close to them you need chapter 10.7.</p></div>`,
code:[],
stops:`The river does not "dig" with intent: a downflow on the pier face and the horseshoe vortex raise bed shear above the sediment's critical value, so grains are carried away.`,
practice:[
{level:"basic",q:"In steady flow, streamlines and pathlines:",o:["Are perpendicular","Coincide","Never meet","Cannot be drawn"],a:1,w:"No change with time."},
{level:"basic",q:"The stream function exists for:",o:["Any flow","2-D incompressible flow","Irrotational flow only","Compressible flow only"],a:1,w:"From continuity."},
{level:"pre",q:"The velocity potential exists only if the flow is:",o:["Steady","Irrotational","Laminar","Uniform"],a:1,w:"curl V = 0."},
{level:"pre",q:"Which field satisfies continuity: (a) u = x, v = y; (b) u = x, v = −y?",o:["(a) only","(b) only","Both","Neither"],a:1,w:"Divergence 2 vs 0."},
{level:"pre",q:"Convective acceleration is due to:",o:["Change with time at a point","Change with position","Viscosity","Gravity"],a:1,w:"Non-uniformity."},
{level:"main",ar:true,q:"Assertion (A): Streamlines and equipotential lines form an orthogonal net in 2-D potential flow. Reason (R): Velocity is tangent to streamlines and normal to equipotential lines.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"Basis of flow nets."}],
remember:["No water gets lost: A_1 V_1 = A_2 V_2, at a point ∂u/∂x + ∂v/∂y + ∂w/∂z = 0.", "Acceleration = local (it changes with time) + convective (it changes along the way).", "Turning: ω_z = ½(∂v/∂x − ∂u/∂y).", "ψ exists for every flat flow, φ only without turning. Their lines cross at right angles.", "Flow between two streamlines = difference of ψ."],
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
theory:`<p>This part is for looking things up. The lesson above shows where the formulas come from.</p>
<h4>Energy</h4>
<div class="eq">p/(ρg) + V²/(2g) + z = H<br>H₁ = H₂ + h<sub>L</sub></div>
<p>H is the total head, h<sub>L</sub> the loss on the way. It holds for steady flow of constant density along a streamline. The energy line shows H, the hydraulic grade line lies V²/(2g) below it ([[hgl]]).</p>
<h4>Force</h4>
<p>ΣF = ρQ(V₂ − V₁), as arrows. The pressure at both ends belongs to the forces ([[bend104]]). If the speed isn't the same over the pipe, energy gets the factor α and momentum β. In laminar pipe flow they're 2 and 4/3.</p>
<h4>Measuring in a pipe</h4>
<ul class="plain"><li>Venturimeter: Q = C<sub>d</sub> a₁ a₂ √(2gh)/√(a₁² − a₂²), C<sub>d</sub> about 0.98. With mercury h = x(13.6 − 1), x being the reading. An orifice plate has the same formula with C<sub>d</sub> about 0.6.</li>
<li>Pitot tube: V = C√(2gh).</li></ul>
<h4>Holes and tanks</h4>
<ul class="plain"><li>V = √(2gh). C<sub>d</sub> = C<sub>c</sub>C<sub>v</sub> = 0.64 × 0.97 = 0.62. With a short piece of pipe outside 0.82 to 0.855, with one that points inward 0.5.</li>
<li>Time to empty from H₁ to H₂: T = 2A(√H₁ − √H₂)/(C<sub>d</sub>a√(2g)).</li></ul>
<h4>Notches and weirs ([[weir104]])</h4>
<ul class="plain"><li>Rectangle: Q = (2/3)C<sub>d</sub>L√(2g)H<sup>3/2</sup>. For each end where the jet pulls in, take 0.1H off the length.</li>
<li>V: Q = (8/15)C<sub>d</sub> tan(θ/2)√(2g)H<sup>5/2</sup>.</li>
<li>Trapezium with sides 1 to 4 (Cipolletti): calculate like a rectangle, the sides make up for the ends.</li>
<li>Broad crest: Q = 1.705C<sub>d</sub>LH<sup>3/2</sup>.</li></ul>
<p class="trap"><b>Where people slip in the exam.</b> x mm of mercury below water count 12.6x and not 13.6x. A V-notch goes with H<sup>5/2</sup>, a rectangle with H<sup>3/2</sup>. And in a narrow place the pressure falls, it doesn't rise.</p>`,
deriv:[{t:"Venturimeter discharge",open:true,steps:["Bernoulli between inlet and throat (same level): p<sub>1</sub>/ρg − p<sub>2</sub>/ρg = (V<sub>2</sub>² − V<sub>1</sub>²)/2g = h.","Continuity: V<sub>1</sub> = V<sub>2</sub>a<sub>2</sub>/a<sub>1</sub>.","So V<sub>2</sub> = a<sub>1</sub>√(2gh)/√(a<sub>1</sub>² − a<sub>2</sub>²); multiply by a<sub>2</sub> and C<sub>d</sub>."],res:"Q = C_d a_1 a_2√(2gh)/√(a_1² − a_2²)"}],
sim:{name:"egl",title:"where the water stops",cap:"A main from the hill tank (water level 60 m) down and up through the town. Change the flow and the pipe diameter; taps above the hydraulic grade line run dry."},
solved:[
{t:"The meter in the new main",level:"main",given:"A venturimeter, 300 mm narrowed to 150. The mercury shows a difference of 250 mm. C<sub>d</sub> = 0.98.",req:"The flow.",assume:"Water stands above the mercury.",eq:"Q = C<sub>d</sub> a₁ a₂ √(2gh)/√(a₁² − a₂²)",
rows:[["<b>Difference in metres of water</b>","0.25 m × (13.6 − 1)","3.15 m"],["<b>Areas</b>","(π/4) × (0.3 m)²; (π/4) × (0.15 m)²","0.0707 m² and 0.0177 m²"],["<b>Flow</b> ([[venturi]])","0.98 × 0.0707 × 0.0177 × √(2 × 9.81 × 3.15)/√(0.0707² − 0.0177²)","0.141 m³/s"]],
answer:"141 litres a second.",meaning:"Now you know how much the town uses in the morning. This number tells you how steep the line in the pipe is.",mistakes:"People put in 0.25 m. The mercury is 13.6 times as heavy, but water stands on the other side, so 12.6 are left."},
{t:"A nozzle and a notch",level:"pre",given:"(a) A nozzle of 100 mm, its jet narrows to 90 mm, C<sub>v</sub> = 0.95. (b) A V-notch of 90° lets 10 m³/s through at H = 4 m.",req:"(a) C<sub>d</sub>. (b) The flow at H = 5 m.",assume:"C<sub>d</sub> stays the same.",eq:"C<sub>d</sub> = C<sub>c</sub>C<sub>v</sub><br>Q = (8/15)C<sub>d</sub>√(2g) tan(θ/2)H<sup>5/2</sup>",
rows:[["<b>(a) How much does the jet narrow?</b>","((90 mm)/(100 mm))²","C<sub>c</sub> = 0.81"],["<b>(a)</b>","0.81 × 0.95","C<sub>d</sub> = 0.77"],["<b>(b)</b>","10 m³/s × (5/4)<sup>2.5</sup>","17.5 m³/s"]],
answer:"0.77 and 17.5 m³/s.",meaning:"A quarter more height gives three quarters more flow.",mistakes:"People use 3/2 for the V. In a V the width grows with the height too, so it's 5/2."},
{t:"Emptying the old tank",level:"pre",given:"A tank with 2 m² of floor and 2 m of water. A hole of 50 mm, C<sub>d</sub> = 0.62.",req:"How long it takes.",assume:"The water runs out into the air.",eq:"T = 2A√H/(C<sub>d</sub>a√(2g))",
rows:[["<b>Area of the hole</b>","(π/4) × (0.05 m)²","0.00196 m²"],["<b>Time</b>","(2 × 2 m² × √(2 m))/(0.62 × 0.001963 m² × √(2 × 9.81 m/s²))","1050 s, 17.5 minutes"]],
answer:"17.5 minutes.",meaning:"The last half metre takes as long as the first one and a half, because the push gets less. Look at it in [[empty]].",mistakes:"People divide the volume by the flow at the start and get half the time."}],
apply:`<div class="apply">
<p><span class="tag rec">Good practice</span>Before you extend a pipe uphill, draw the line for the busiest hour. At the highest tap some pressure must be left (chapter 12.4).</p>
<p><span class="tag acad">Academic simplification</span>Bernoulli is for flow that doesn't change with time. If a valve closes suddenly, you need chapter 10.6.</p></div>`,
code:[],
stops:`Water does not "refuse" to rise; at the tap its pressure head is negative relative to the atmosphere, so there is no driving head out of the pipe.`,
practice:[
{level:"basic",q:"The hydraulic grade line lies below the energy line by:",o:["Pressure head","Velocity head","Datum head","Friction loss"],a:1,w:"HGL = EGL − V²/2g."},
{level:"basic",q:"C<sub>d</sub> of a Venturimeter is typically:",o:["0.6","0.64","0.97","1.2"],a:2,w:"Gradual convergence."},
{level:"pre",q:"Discharge over a V-notch is proportional to:",o:["H<sup>1/2</sup>","H<sup>3/2</sup>","H<sup>5/2</sup>","H²"],a:2,w:"(8/15)C<sub>d</sub> tan(θ/2)√(2g)H<sup>5/2</sup>."},
{level:"pre",q:"A mercury–water differential manometer reads 100 mm. The head difference in water is:",o:["0.1 m","1.26 m","1.36 m","13.6 m"],a:1,w:"h = reading × (13.6 − 1) = 0.1 m × 12.6 = 1.26 m of water."},
{level:"pre",q:"Coefficient of discharge of an orifice equals:",o:["C<sub>c</sub> + C<sub>v</sub>","C<sub>c</sub>/C<sub>v</sub>","C<sub>c</sub>C<sub>v</sub>","C<sub>v</sub>²"],a:2,w:"Area × velocity factors."},
{level:"main",ar:true,q:"Assertion (A): A pipe rising above the hydraulic grade line has sub-atmospheric pressure there. Reason (R): Pressure head is the vertical distance from the pipe to the HGL.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"Siphons and dry taps."}],
remember:["p/(ρg) + V²/(2g) + z = H, and H_1 = H_2 + h_L.", "The hydraulic grade line lies V²/(2g) below the energy line. Where it's below the pipe, the pipe sucks.", "Force: ΣF = ρQ(V_2 − V_1), together with the pressure at both ends.", "Venturi: Q = C_d a_1 a_2 √(2gh)/√(a_1² − a_2²), h = 12.6 x with mercury.", "Rectangle (2/3) C_d L √(2g) H^1.5. V-notch (8/15) C_d tan(θ/2) √(2g) H^2.5.", "Emptying: T = 2A(√H_1 − √H_2)/(C_d a √(2g))."],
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
theory:`<p>This part is for looking things up. The lesson above explains the ideas.</p>
<h4>How many numbers do I need?</h4>
<ul class="plain"><li>Buckingham: n quantities with m basic dimensions give n − m numbers without dimension. Choose m quantities that together contain mass, length and time and don't make a number by themselves. Then join each of the others with them.</li>
<li>Rayleigh: write the unknown as a product of powers and compare the dimensions. That's quick for up to four quantities.</li></ul>
<h4>The numbers with a name</h4>
<p>They compare the inertia of the flow with another force: Re = ρVL/μ with viscosity, Fr = V/√(gL) with weight, We = V/√(σ/(ρL)) with surface tension, Ma = V/c with squeezing. For the pressure my class writes Eu = V/√(p/ρ), other books V/√(2Δp/ρ).</p>
<h4>From the model to the real thing</h4>
<ul class="plain"><li>Froude, for water with a free surface. The small r means model divided by real thing: V<sub>r</sub> = T<sub>r</sub> = L<sub>r</sub><sup>1/2</sup>, Q<sub>r</sub> = L<sub>r</sub><sup>5/2</sup>, F<sub>r</sub> = L<sub>r</sub>³, P<sub>r</sub> = L<sub>r</sub><sup>3.5</sup>.</li>
<li>Reynolds, for pipes and bodies under water: V<sub>r</sub> = ν<sub>r</sub>/L<sub>r</sub>. With the same liquid the model must be faster.</li>
<li>River models are made deeper than they should be, so that the flow stays turbulent.</li></ul>
<p class="trap"><b>Where people slip in the exam.</b> The flow goes with L<sup>5/2</sup> and the time with L<sup>1/2</sup>. And with the same water you can never have both Froude and Reynolds right.</p>`,
deriv:[{t:"Drag on a sphere by Buckingham π",open:true,steps:["F = f(ρ, V, D, μ): 5 variables, 3 dimensions → 2 groups.","Repeating variables ρ, V, D.","π<sub>1</sub> = F/(ρV²D²), π<sub>2</sub> = μ/(ρVD) = 1/Re."],res:"F/(ρV²D²) = φ(Re)"}],
solved:[
{t:"The river in the tray",level:"main",given:"A flood of 1000 m³/s, model 1 to 100.",req:"The flow in the model, and how speeds and times change.",assume:"Gravity rules, so Froude. The same water.",eq:"Q<sub>r</sub> = L<sub>r</sub><sup>5/2</sup><br>V<sub>r</sub> = T<sub>r</sub> = L<sub>r</sub><sup>1/2</sup>",
rows:[["<b>Share of the flow</b>","(1/100)<sup>2.5</sup>","1/100 000"],["<b>Flow in the model</b>","(1000 m³/s)/100 000","0.01 m³/s = 10 litres a second"],["<b>Speeds and times</b>","(1/100)<sup>0.5</sup>","1/10"],["<b>A flood of one day</b> takes","(24 hours)/10","2.4 hours"]],
answer:"10 litres a second. Speeds and times are a tenth.",meaning:"In one afternoon you can try several floods and several walls.",mistakes:"People take 100³ for the flow. The flow is an area times a speed: L² × L<sup>1/2</sup>."}],
apply:`<div class="apply">
<p><span class="tag rec">Good practice</span>Before a weir, a harbour or a spillway is built, it's tried in a model. In India the CWPRS in Pune does this.</p>
<p><span class="tag acad">Academic simplification</span>In a very small model the stickiness and the skin of the water matter more than in the river. Then the model is wrong.</p></div>`,
code:[],
stops:`The sand tray "shows" nothing by itself; it reproduces the prototype only for the force ratio deliberately matched, here gravity to inertia.`,
practice:[
{level:"basic",q:"Froude number is the ratio of:",o:["Inertia to viscous force","Inertia to gravity force","Pressure to inertia","Surface tension to inertia"],a:1,w:"V/√(gL)."},
{level:"basic",q:"Under the Froude law, the discharge ratio is:",o:["L<sub>r</sub>","L<sub>r</sub><sup>3/2</sup>","L<sub>r</sub><sup>5/2</sup>","L<sub>r</sub>³"],a:2,w:"V L²."},
{level:"pre",q:"With 7 variables and 3 fundamental dimensions, the number of π groups is:",o:["3","4","7","10"],a:1,w:"n − m."},
{level:"pre",q:"Flow through pipes is modelled using:",o:["Froude law","Reynolds law","Weber law","Mach law"],a:1,w:"Viscous forces dominate."},
{level:"pre",q:"A 1:25 Froude model of a spillway: prototype time for a process lasting 1 min in the model:",o:["5 min","25 min","125 min","1 min"],a:0,w:"T<sub>r</sub> = 25<sup>0.5</sup>."},
{level:"main",ar:true,q:"Assertion (A): River models are usually distorted. Reason (R): An undistorted small model would have very shallow depths, making surface tension and laminar effects unrealistic.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"Larger vertical scale."}],
remember:["Numbers without dimension = quantities − basic dimensions.", "Re compares with viscosity, Fr with weight, We with surface tension, Ma with squeezing.", "Froude: V and T with L^½, Q with L^5/2, force with L³, power with L^3.5.", "Reynolds with the same liquid: the smaller model must be faster.", "River models are made too deep on purpose."],
formulas:[["Reynolds","Re = ρVL/μ"],["Froude","Fr = V/√(gL)"],["Froude discharge ratio","Q_r = L_r^5/2"]],
sources:["PW; Fluid Mechanics; Dimensional and Model Analysis (class notes); DPP Q9 (typed key)","Numbers in qa/act10_checks.py"]
});
