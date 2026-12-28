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
theory:`<h4>Laplace equation</h4>
<p>Steady flow through an incompressible, saturated, isotropic soil obeying Darcy's law: ∂²h/∂x² + ∂²h/∂z² = 0. Its solution is the flow net: two families of curves crossing at right angles, forming curvilinear squares.</p>
<h4>Seepage from a flow net</h4>
<div class="eq">q = kH N<sub>f</sub>/N<sub>d</sub> <span>per unit width</span></div>
<p>N<sub>f</sub>: number of flow channels; N<sub>d</sub>: number of equipotential drops; H: total head loss. Head at any point: from the number of drops crossed. Uplift on a structure's base = γ<sub>w</sub> × pressure head there.</p>
<h4>Exit gradient and piping</h4>
<p>Exit gradient i<sub>e</sub> = Δh/l of the last square at the downstream surface. Factor of safety against piping = i<sub>c</sub>/i<sub>e</sub> (typically 4–5 is sought). Remedies: longer seepage path (aprons, cut-offs, sheet piles), inverted filters, relief wells.</p>
<h4>Anisotropic soils</h4>
<p>Transform the horizontal scale by √(k<sub>z</sub>/k<sub>x</sub>), draw an ordinary flow net, and use k′ = √(k<sub>x</sub>k<sub>z</sub>).</p>
<h4>Earth dams</h4>
<p>The top flow line (phreatic line) is approximately a Kozeny parabola; seepage through a homogeneous dam with a filter at the toe q = k√(H² + d²) − kd (Casagrande's form, details in Act 7.4).</p>
<p class="trap"><b>Exam traps.</b> N<sub>f</sub>/N<sub>d</sub> is a shape factor: it does not depend on k. Use k′ = √(k<sub>x</sub>k<sub>z</sub>) in the transformed net. The exit gradient is checked at the downstream toe, where the net is densest.</p>`,
deriv:[{t:"Laplace equation",open:true,steps:["Continuity for a soil element (no volume change): ∂v<sub>x</sub>/∂x + ∂v<sub>z</sub>/∂z = 0.","Darcy: v<sub>x</sub> = −k ∂h/∂x, v<sub>z</sub> = −k ∂h/∂z (isotropic, constant k).","Substitute."],res:"∂²h/∂x² + ∂²h/∂z² = 0"},
{t:"Seepage from a flow net",steps:["In each curvilinear square of side b, the head drop is Δh = H/N<sub>d</sub> and i = Δh/b.","Flow through one channel: Δq = k(Δh/b) × b = kH/N<sub>d</sub>.","N<sub>f</sub> channels: q = kH N<sub>f</sub>/N<sub>d</sub>."],res:"q = kH N_f/N_d"}],
sim:{name:"flownet",title:"lengthen the cut-off",cap:"Seepage under a weir floor with a sheet-pile cut-off at its downstream end, by Khosla-type reasoning simplified to a single equivalent path: as the creep length grows, the exit gradient and the seepage both fall."},
solved:[
{t:"Seepage under the weir",level:"main",given:"Flow net under the weir: N<sub>f</sub> = 4, N<sub>d</sub> = 12; head difference 6 m; k = 5 × 10⁻⁶ m/s; the last square at the toe is 1 m long; sand i<sub>c</sub> = 1.0.",req:"Seepage per metre width, exit gradient, factor of safety against piping.",assume:"Isotropic sand; steady flow.",eq:"q = kH N<sub>f</sub>/N<sub>d</sub><br>i<sub>e</sub> = Δh/l",rows:[["q","5 × 10⁻⁶ × 6 × 4/12","1.0 × 10⁻⁵ m³/s per m"],["Per day","× 86 400","0.86 m³/day per m"],["Δh per drop","6/12","0.5 m"],["i<sub>e</sub>","0.5/1.0","0.5"],["FS piping","1.0/0.5","2.0"]],answer:"0.86 m³/day per metre; exit gradient 0.5; FS = 2, below the 4–5 usually required.",meaning:"Lengthening the floor or driving a cut-off adds equipotential drops and spreads out the last squares.",mistakes:"Counting flow lines instead of flow channels."},
{t:"Anisotropic foundation",level:"pre",given:"k<sub>x</sub> = 9 × 10⁻⁶ m/s, k<sub>z</sub> = 1 × 10⁻⁶ m/s.",req:"Scale factor for the horizontal dimension and the equivalent k.",assume:"—",eq:"x′ = x√(k<sub>z</sub>/k<sub>x</sub>)<br>k′ = √(k<sub>x</sub>k<sub>z</sub>)",rows:[["Scale","√(1/9)","1/3"],["k′","√(9 × 10⁻¹²)","3 × 10⁻⁶ m/s"]],answer:"Shrink horizontal distances to one-third; use k′ = 3 × 10⁻⁶ m/s.",meaning:"Water prefers to travel sideways in layered soils; the transformed section makes the flow net square again.",mistakes:"Stretching instead of shrinking the x-scale."},
{t:"Upward flow in a sand sample (PW practice sheet)",level:"pre",given:"Upward flow 0.06 mL/s through fine sand, k = 0.002 cm/s, thickness 12 cm, area 50 cm²; γ<sub>sat</sub> = 19.13 kN/m³.",req:"Effective stress at the bottom of the sample.",assume:"Darcy flow.",eq:"i = q/(kA)<br>σ′ = L(γ′ − iγ<sub>w</sub>)",rows:[["i","0.06/(0.002 × 50)","0.6"],["γ′","19.13 − 9.81","9.32 kN/m³"],["σ′","0.12 × (9.32 − 0.6 × 9.81)","0.412 kPa"]],answer:"0.412 kPa (PW key).",meaning:"Upward flow has removed 63 % of the sample's effective weight.",mistakes:"Adding iγ<sub>w</sub> (that is for downward flow)."}],
apply:`<div class="apply">
<p><span class="tag rec">Good practice</span>Weirs and barrages on permeable foundations are designed against exit gradient and uplift (Bligh's creep theory and Khosla's method of independent variables; Act 11.9), with cut-offs at both ends and inverted filters downstream.</p>
<p><span class="tag acad">Academic simplification</span>Flow nets assume homogeneous soil and steady flow; real foundations have layers and lenses that concentrate flow.</p></div>`,
code:[],codeNote:`Design criteria for weirs are in IS 6966 (not on disk) and are discussed with the canal headworks in Act 11.`,
stops:`Water has no intention; it simply moves down the head gradient through every available path. Piping is the result of geometry and gradient, which is why it can be prevented by design.`,
practice:[
{level:"basic",q:"In a flow net, flow lines and equipotential lines:",o:["Are parallel","Intersect at right angles","Intersect at 45°","Never meet"],a:1,w:"Orthogonal families (isotropic soil)."},
{level:"basic",q:"The seepage per unit width from a flow net is:",o:["kH N<sub>d</sub>/N<sub>f</sub>","kH N<sub>f</sub>/N<sub>d</sub>","kH N<sub>f</sub>N<sub>d</sub>","k N<sub>f</sub>/(H N<sub>d</sub>)"],a:1,w:"Derived above."},
{level:"pre",q:"Steady flow in a 10 m soil strip with heads 5 m and 1 m at its ends obeys d²H/dx² = 0. The head at mid-length is:",o:["2 m","3 m","4 m","2.5 m"],a:1,w:"Linear variation.",src:"PW DPP, Seepage Q11 (key 3)"},
{level:"pre",q:"For an anisotropic soil (k<sub>x</sub> horizontal, k<sub>z</sub> vertical), the horizontal dimension is multiplied by:",o:["√(k<sub>x</sub>/k<sub>z</sub>)","√(k<sub>z</sub>/k<sub>x</sub>)","k<sub>z</sub>/k<sub>x</sub>","√(k<sub>x</sub>k<sub>z</sub>)"],a:1,w:"Shrink by √(k<sub>z</sub>/k<sub>x</sub>).",src:"PW DPP, Permeability Q12 (key B)"},
{level:"main",ar:true,q:"Assertion (A): A sheet-pile cut-off at the downstream end of a weir floor reduces the exit gradient. Reason (R): It lengthens the shortest seepage path at the exit.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"More head is lost before the water reaches the surface."}],
remember:["Laplace ∇²h = 0; flow net of curvilinear squares.","q = kH N_f/N_d; head at a point from drops crossed; uplift = γ_w × pressure head.","Exit gradient from the last square; FS piping = i_c/i_e (aim 4–5).","Anisotropic: x′ = x√(k_z/k_x), k′ = √(k_x k_z)."],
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
theory:`<h4>Boussinesq (point load Q on an elastic, homogeneous, isotropic half-space)</h4>
<div class="eq">σ<sub>z</sub> = (3Q/2πz²)[1/(1 + (r/z)²)]<sup>5/2</sup> = I<sub>B</sub>Q/z²<br>I<sub>B</sub> = 0.4775 at r = 0</div>
<p>Westergaard (layered soil with rigid thin layers, μ = 0): σ<sub>z</sub> = (Q/πz²)[1/(1 + 2(r/z)²)]<sup>3/2</sup>; at r = 0 it is 2/3 of Boussinesq.</p>
<h4>Distributed loads</h4>
<ul class="plain"><li>Line load q per metre: σ<sub>z</sub> = (2q/πz)[1/(1 + (x/z)²)]².</li>
<li>Uniform circular load q, radius R, below the centre: σ<sub>z</sub> = q[1 − (1/(1 + (R/z)²))<sup>3/2</sup>].</li>
<li>Rectangle: corner influence factor (Fadum) and superposition; Newmark's influence chart for any shape.</li>
<li>2:1 method (approximate): σ<sub>z</sub> = qBL/((B + z)(L + z)).</li></ul>
<h4>Pressure bulb and contact pressure</h4>
<p>The 0.1q bulb extends to about 2B below a square footing and about 4B below a strip. Contact pressure under rigid footings: higher at the edges on clay, higher at the centre on sand; uniform under flexible footings (but the settlement is then non-uniform).</p>
<p class="trap"><b>Exam traps.</b> σ<sub>z</sub> under a point load falls as 1/z²: doubling the depth divides it by four. Boussinesq ignores the soil's own weight; add the geostatic stress separately.</p>`,
deriv:[{t:"Uniform circular load, below the centre",open:true,steps:["Ring of radius r, width dr, load dQ = q × 2πr dr, acting as a point load at radial distance r.","dσ<sub>z</sub> = [3 dQ/(2πz²)] × (1 + r²/z²)<sup>−5/2</sup>.","Integrate r from 0 to R (substitute u = 1 + r²/z²)."],res:"σ_z = q[1 − (1 + R²/z²)^(−3/2)]"}],
solved:[
{t:"Point load at depth (PW practice sheet)",level:"basic",given:"Q = 500 kN on the surface.",req:"σ<sub>z</sub> below the load at 2 m and 4 m; and at 2 m depth, 1 m to the side.",assume:"Boussinesq.",eq:"σ<sub>z</sub> = (3Q/2πz²)(1 + r²/z²)<sup>−5/2</sup>",rows:[["z = 2 m, r = 0","3 × 500/(2π × 4)","59.7 kPa"],["z = 4 m, r = 0","3 × 500/(2π × 16)","14.9 kPa"],["Ratio","59.7/14.9 = (4/2)²","4"],["z = 2 m, r = 1 m","59.7 × (1.25)<sup>−2.5</sup>","34.2 kPa"]],answer:"59.7 and 14.9 kPa (ratio 4, PW key); 34.2 kPa at 1 m off-axis.",meaning:"Stress falls with the square of depth below a point load.",mistakes:"Using the 3/2 exponent of the circular load."},
{t:"The tower's ring foundation (PW practice sheet)",level:"pre",given:"Ring foundation: outer diameter 8 m, width 1 m; uniform 200 kPa.",req:"σ<sub>z</sub> at 4 m below the centre.",assume:"Circle of R = 4 m minus circle of R = 3 m.",eq:"σ<sub>z</sub> = q[1 − (1 + R²/z²)<sup>−3/2</sup>]",rows:[["R = 4, z = 4","1 − 2<sup>−1.5</sup>","0.6464"],["R = 3, z = 4","1 − 1.5625<sup>−1.5</sup>","0.4880"],["σ<sub>z</sub>","200 × (0.6464 − 0.4880)","31.7 kPa"]],answer:"31.7 kPa (PW key 31.68).",meaning:"Superposition of simple shapes handles complex footprints.",mistakes:"Using the ring's mean radius as one circle."},
{t:"The house footing beside the tower",level:"pre",given:"Square footing 2 m × 2 m, 150 kPa; depth 2 m below it.",req:"σ<sub>z</sub> by the 2:1 method and by an equivalent circle (Boussinesq).",assume:"Equivalent circle of equal area (R = 1.128 m).",eq:"2 : 1 rule: σ<sub>z</sub> = q B²/(B + z)²<br>equal circle: R = B/√π, σ<sub>z</sub> = q [1 − 1/(1 + (R/z)²)<sup>(3/2)</sup>]",rows:[["2:1","150 × 4/16","37.5 kPa"],["Circle","R = 2/√π = 1.128 m, (R/z)² = 0.318: 150[1 − (1 + 0.318)<sup>−1.5</sup>]","50.9 kPa"]],answer:"37.5 kPa (2:1) against 50.9 kPa (elastic) below the centre.",meaning:"The 2:1 method averages the stress over the spread area; the elastic solution gives the higher value on the axis.",mistakes:"Treating the 2:1 value as the centreline stress."}],
apply:`<div class="apply">
<p><span class="tag rec">Good practice</span>New heavy foundations next to existing buildings are checked for the added stress under the neighbour's footings, and their settlement monitored during construction.</p>
<p><span class="tag rec">Code permits / recommends</span>IS 1892:2021 cl. 5.6.3.1 ties the depth of investigation to the depth at which the stress increase falls below 10 % of the in-situ stress (quoted in 3.9): the pressure bulb decides how deep to explore.</p>
<p><span class="tag acad">Academic simplification</span>Elastic half-space solutions assume homogeneous, isotropic, linear soil; layered soils change the distribution.</p></div>`,
code:[],codeNote:`See 3.9 for the IS 1892 clause.`,
stops:`Soil cannot "tell whose load is whose"; it superposes stresses linearly (in the elastic idealisation), which is exactly what the image says.`,
practice:[
{level:"basic",q:"Below a point load, doubling the depth changes the vertical stress by a factor of:",o:["½","¼","⅛","2"],a:1,w:"σ<sub>z</sub> ∝ 1/z².",src:"PW DPP, Vertical Stresses Q8 (key 4, as the ratio)"},
{level:"basic",q:"At r = 0, Westergaard's vertical stress compared with Boussinesq's is:",o:["Equal","2/3","3/2","1/2"],a:1,w:"(1/π)/(3/2π) = 2/3."},
{level:"pre",q:"By the 2:1 method, the stress at depth z below a B × L footing carrying q is:",o:["qBL/(B + z)(L + z)","qBL/(B + 2z)(L + 2z)","q/(1 + z)","qB/(B + z)"],a:0,w:"Spread at 1 horizontal to 2 vertical on each side."},
{level:"pre",q:"The pressure bulb of 0.1q extends deepest under a:",o:["Square footing","Strip footing of the same width","Circular footing","Point load"],a:1,w:"Strips spread in one direction only: about 4B against about 2B."},
{level:"main",ar:true,q:"Assertion (A): Under a rigid footing on clay, contact pressure is highest at the edges. Reason (R): A rigid footing settles uniformly, which on cohesive soil needs higher pressure at the edges.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"Uniform settlement of an elastic medium needs edge concentration."}],
remember:["Boussinesq σ_z = (3Q/2πz²)(1 + r²/z²)^(−5/2); I_B(0) = 0.4775.","Westergaard at r = 0: 2/3 of Boussinesq.","Circle (centre): q[1 − (1 + R²/z²)^(−3/2)].","2:1: qBL/((B + z)(L + z)).","0.1q bulb ≈ 2B (square), 4B (strip)."],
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
theory:`<h4>Compressibility</h4>
<ul class="plain"><li>Coefficient of compressibility a<sub>v</sub> = −Δe/Δσ′; volume compressibility m<sub>v</sub> = a<sub>v</sub>/(1 + e₀).</li>
<li>Compression index C<sub>c</sub> = −Δe/Δlog σ′ (virgin line); recompression or swelling index C<sub>r</sub> (C<sub>s</sub>) for unloading/reloading. Skempton: C<sub>c</sub> ≈ 0.009(w<sub>L</sub> − 10) for undisturbed clays.</li>
<li><b>Normally consolidated</b> (NC): never carried more than today's stress; <b>overconsolidated</b> (OC): σ′<sub>p</sub> &gt; σ′₀; OCR = σ′<sub>p</sub>/σ′₀. σ′<sub>p</sub> from Casagrande's construction.</li></ul>
<div class="eq">NC: S = H C<sub>c</sub>/(1 + e₀) log(σ′₁/σ′₀)<br>OC, σ′₁ &gt; σ′<sub>p</sub>: S = H/(1 + e₀)[C<sub>r</sub> log(σ′<sub>p</sub>/σ′₀) + C<sub>c</sub> log(σ′₁/σ′<sub>p</sub>)]<br>S = m<sub>v</sub>Δσ′H</div>
<h4>Terzaghi's one-dimensional consolidation</h4>
<div class="eq">∂u/∂t = c<sub>v</sub> ∂²u/∂z²<br>c<sub>v</sub> = k/(m<sub>v</sub>γ<sub>w</sub>)<br>T<sub>v</sub> = c<sub>v</sub>t/d²</div>
<p>d: drainage path (half the thickness if drained at both faces, the full thickness if at one). Average degree of consolidation: T<sub>v</sub> = (π/4)U² for U ≤ 60 %; T<sub>v</sub> = −0.933 log(1 − U) − 0.085 for U &gt; 60 %. T<sub>50</sub> = 0.197, T<sub>90</sub> = 0.848.</p>
<p>c<sub>v</sub> from the oedometer: Taylor's √t method (t<sub>90</sub>) or Casagrande's log t method (t<sub>50</sub>).</p>
<p>Total settlement = immediate (elastic) + primary consolidation + secondary compression (creep, C<sub>α</sub> per log cycle of time).</p>
<p class="trap"><b>Exam traps.</b> Use the drainage path, not the layer thickness, in T<sub>v</sub>. Time for a given U ∝ d²: double drainage is four times faster. For an OC clay loaded beyond σ′<sub>p</sub>, split the settlement into the recompression and virgin parts.</p>`,
deriv:[
{t:"Settlement of an NC clay layer",open:true,
 steps:["Vertical strain = Δe/(1 + e₀) (solids volume constant); S = HΔe/(1 + e₀).","On the virgin line Δe = C<sub>c</sub> log(σ′₁/σ′₀)."],res:"S = H C_c/(1 + e_0) log(σ′_1/σ′_0)"},
{t:"Terzaghi's equation",
 steps:["A soil slice dz: the outflow of water equals the rate of volume decrease.","Darcy: flow = −(k/γ<sub>w</sub>)∂u/∂z, so the net outflow per unit volume = −(k/γ<sub>w</sub>)∂²u/∂z².","Volume change rate = m<sub>v</sub> ∂σ′/∂t = −m<sub>v</sub> ∂u/∂t (total stress constant).","Equate."],res:"∂u/∂t = c_v ∂²u/∂z², c_v = k/(m_v γ_w)"}],
sim:{name:"consol",title:"watch the clay consolidate",cap:"Settlement of the school's clay layer against time. Change the drainage (one face or two) and c<sub>v</sub>; the curve follows Terzaghi's U(T<sub>v</sub>)."},
solved:[
{t:"How far, and how long: the school's clay",level:"main",given:"NC clay layer 4 m thick, e₀ = 1.1, C<sub>c</sub> = 0.45 (Skempton, w<sub>L</sub> = 60 %); σ′₀ = 60 kPa at mid-depth; the school adds 40 kPa there; c<sub>v</sub> = 1.5 m²/year; drained at the top only.",req:"Final settlement; time for 50 % and 90 %; times if drained both ways.",assume:"1-D consolidation; NC.",eq:"S = HC<sub>c</sub>/(1 + e₀) log(σ′₁/σ′₀)<br>t = T<sub>v</sub>d²/c<sub>v</sub>",rows:[["S","4000 × 0.45/2.1 × log(100/60)","190 mm"],["d (single)","water leaves only at the top: the whole layer","4 m"],["t<sub>50</sub>","0.197 × 16/1.5","2.1 years"],["t<sub>90</sub>","0.848 × 16/1.5","9.0 years"],["t<sub>90</sub>, double drainage (d = 2 m)","0.848 × 4/1.5","2.3 years"]],answer:"About 190 mm, taking 9 years to reach 90 % (2.3 years if it could drain both ways).",meaning:"The east wing sank about 19 cm over a decade: that is the measured differential settlement. A soil test would have predicted it before the first brick.",mistakes:"Using the full thickness as d with double drainage."},
{t:"Overconsolidated clay (PW practice sheet)",level:"pre",given:"Clay 2 m thick; σ′₀ = 50 kPa at mid-depth; σ′<sub>p</sub> = 75 kPa; C<sub>r</sub> = 0.05, C<sub>c</sub> = 0.25; e₀ = 1.40; Δσ = 40 kPa.",req:"Final settlement.",assume:"Loading crosses σ′<sub>p</sub>.",eq:"S = H/(1 + e₀)[C<sub>r</sub> log(σ′<sub>p</sub>/σ′₀) + C<sub>c</sub> log(σ′₁/σ′<sub>p</sub>)]",rows:[["Recompression","0.05 log(75/50)","0.0088"],["Virgin","0.25 log(90/75)","0.0198"],["S","2000/2.4 × 0.0286","23.8 mm"]],answer:"23.8 mm (PW key 23.8).",meaning:"Overconsolidation makes the first part of the load nearly free of settlement.",mistakes:"Using C<sub>c</sub> for the whole range."},
{t:"Void ratio at a higher pressure (PW practice sheet)",level:"basic",given:"NC clay: e = 1.00 at 85 kPa, e = 0.80 at 465 kPa.",req:"e at 600 kPa.",assume:"Straight virgin line on e–log σ′.",eq:"C<sub>c</sub> = Δe/Δlog σ′",rows:[["C<sub>c</sub>","0.2/log(465/85)","0.271"],["e at 600","0.80 − 0.271 log(600/465)","0.77"]],answer:"0.77 (PW key).",meaning:"The e–log σ′ line extrapolates the test to the field pressure.",mistakes:"Interpolating linearly in σ′."},
{t:"Settlement after one year (PW practice sheet)",level:"main",given:"Clay layer 2 m thick, double drainage; load 0.5 kg/cm²; U = 50 % after one year; k = 3 mm/year.",req:"Settlement after one year.",assume:"γ<sub>w</sub> = 10 kN/m³ and 0.5 kg/cm² ≈ 50 kPa (as PW does).",eq:"T<sub>50</sub> = 0.196<br>c<sub>v</sub> = T<sub>v</sub>d²/t<br>m<sub>v</sub> = k/(c<sub>v</sub>γ<sub>w</sub>)<br>S = m<sub>v</sub>Δσ H",rows:[["c<sub>v</sub>","0.196 × 1²/1","0.196 m²/year"],["m<sub>v</sub>","0.003/(0.196 × 10)","1.53 × 10⁻³ m²/kN"],["Final S","1.53 × 10⁻³ × 50 × 2","0.153 m"],["After one year (U = 50 %)","0.5 × 153","76 mm"]],answer:"76 mm after one year. (PW's key 152.83 mm is the final settlement; after one year only half of it has occurred. Logged as an erratum.)",meaning:"Always multiply the final settlement by U for the settlement at a given time.",mistakes:"Reporting the final settlement as the settlement at time t."}],
apply:`<div class="apply">
<p><span class="tag rec">Good practice</span>Buildings on soft clay are designed for total and differential settlement (permissible values are in IS 1904, quoted in Act 7 where they are used); where settlement would be too large or too slow, the ground is preloaded with vertical drains (3.10) or piles carry the load past the clay (7.3).</p>
<p><span class="tag rec">Good practice</span>For the school: underpinning the east wing onto a firm stratum, or jacking and grouting, after monitoring confirms the settlement rate has slowed.</p>
<p><span class="tag acad">Academic simplification</span>Terzaghi's theory assumes 1-D compression, constant c<sub>v</sub> and k, and small strain; real clays also creep.</p></div>`,
code:[],codeNote:`IS 1904 (on disk) gives permissible settlements; it is quoted in Act 7 with the foundation design. IS 2720 Part 15 (oedometer test) is not on disk.`,
stops:`Clay does not grieve or wait; its slowness is permeability. But "the load handed from water to grains" is the exact content of effective-stress consolidation, and the time it takes is the exact content of c<sub>v</sub>.`,
practice:[
{level:"basic",q:"The time to reach a given degree of consolidation is proportional to:",o:["d","d²","1/d","√d"],a:1,w:"t = T<sub>v</sub>d²/c<sub>v</sub>."},
{level:"basic",q:"For a clay layer drained at both faces, the drainage path d is:",o:["The full thickness","Half the thickness","Twice the thickness","A quarter of the thickness"],a:1,w:"Water leaves through the nearer face."},
{level:"pre",q:"Clays M (e 0.575 → 0.510) and N (0.600 → 0.550) under the same pressure increment; k<sub>M</sub>/k<sub>N</sub> = 0.125. c<sub>v,M</sub>/c<sub>v,N</sub> is about:",o:["0.095","0.125","0.165","1.32"],a:0,w:"c<sub>v</sub> = k/(m<sub>v</sub>γ<sub>w</sub>), m<sub>v</sub> = Δe/(Δσ(1 + e₀)): 0.125 × 0.7572.",src:"PW DPP, Consolidation Q17 (key 0.095)"},
{level:"pre",q:"A 19 mm oedometer specimen compresses 2.1 mm to a void ratio of 0.62. Its initial void ratio is:",o:["0.72","0.82","0.92","0.62"],a:1,w:"H<sub>s</sub> = 16.9/1.62 = 10.43 mm; e₀ = 19/10.43 − 1 = 0.82.",src:"PW DPP, Consolidation Q19 (key 0.82)"},
{level:"pre",q:"T<sub>v</sub> for 50 % average consolidation is about:",o:["0.05","0.197","0.5","0.848"],a:1,w:"(π/4)(0.5)² = 0.196."},
{level:"main",ar:true,q:"Assertion (A): An overconsolidated clay settles much less than a normally consolidated clay under the same load increment below its preconsolidation pressure. Reason (R): Below σ′<sub>p</sub> it follows the recompression line, with C<sub>r</sub> much smaller than C<sub>c</sub>.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"C<sub>r</sub> is typically 1/5 to 1/10 of C<sub>c</sub>."}],
remember:["m_v = a_v/(1 + e_0); C_c ≈ 0.009(w_L − 10).","NC: S = H C_c/(1 + e_0) log(σ′_1/σ′_0); OC beyond σ′_p: C_r then C_c parts.","c_v = k/(m_v γ_w); T_v = c_v t/d²; d = H/2 for double drainage.","T_v = (π/4)U² (U ≤ 60 %); T_50 = 0.197, T_90 = 0.848.","Settlement at time t = U × final settlement."],
formulas:[["NC settlement","S = H C_c/(1 + e_0) log(σ′_1/σ′_0)"],["m_v settlement","S = m_v Δσ′ H"],["Coefficient of consolidation","c_v = k/(m_v γ_w)"],["Time factor","T_v = c_v t/d²"],["U ≤ 60 %","T_v = (π/4)U²"],["U > 60 %","T_v = −0.933 log(1 − U) − 0.085"]],
sources:["PW; Geotechnical Engineering; Compressibility and Consolidation 01–03 (class notes); DPP 01 Q8, Q14, Q17–Q20 with typed key (Q20 key gives the final settlement; see QA)","Numbers in qa/act3_checks.py"]
});
