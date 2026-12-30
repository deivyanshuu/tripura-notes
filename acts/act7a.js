/* Act 7: What holds the city up: Foundations, chapters 7.1–7.5
   Numbers: _build/curriculum/qa/act7_checks.py; QA: _build/curriculum/qa/act7.md */
NAGAR.add(7,{
prologue:`<p>Act 3 taught Deivyanshuu to listen to the ground. Act 7 asks the question that follows: given this ground, what should each structure stand on, and what pushes against the walls that hold the ground back?</p>
<p>Bhagavān Viśvakarmā takes Deivyanshuu up to the temple on the hill. Below it, the town's retaining wall leans outward. "When it was built," He says, "they held a pūjā here, and they never designed the drainage. Blessing does not drain a wall. Engineering does. Let us find out what pushed it."</p>
<p class="small" style="margin-top:24px">This act is ESE Paper II "Geo-technical Engineering" (earth pressure, foundation types and design criteria, bearing capacity, settlement, piles, slopes and embankments) and links to the RCC retaining walls and footings of Act 8.</p>`
});

NAGAR.q(7,{
t:"What pushed the temple wall outward?",short:"Earth pressure and retaining walls",
sub:"At-rest, active and passive pressure; Rankine theory; cohesive backfill and tension cracks; surcharge and water; Coulomb's wedge; wall types; sliding, overturning and bearing",
builds:`<a href="#act3-q8">3.8 Shear strength</a>, <a href="#act5-q9">5.9 Middle third</a>`,leads:`8.7 RCC retaining walls, 11.10 Dam stability, 13.9 Tunnels`,
walk:{photo:"a7-wall",place:"Below the temple",sk:"retwall",why:["poor engineering","climate change"],sees:"The masonry retaining wall below the temple leans outward at its top. It has no weep holes; behind it the soil is soaked, and the heavier rains of recent years have kept it soaked."},
talk:[
["n","The retaining wall below the temple. Deivyanshuu presses an ear to the stone, then looks along its face: no holes, no drains, a dark wet band near its base."],
["d","Bhaiya, the soil was always behind it. What changed?"],
["v","The water. Dry soil pushes on a wall with about a third of its weight, leaning on its friction. Water has no friction; it pushes with all of its weight, sideways, on every square metre."],
["d","And with no weep holes, the rain had nowhere to go."],
["v","So the wall carried the soil and a lake. Let's calculate both, and see by how much the water outweighed its design."]],
feeling:`<p>Soil behind a wall wants to slump. If the wall gives way a little, the soil's own friction catches it and it pushes less: that is the active state, the least push a wall must resist. If the wall is pushed into the soil, the soil resists with far more: the passive state. If nothing moves, the soil sits in between, at rest.</p>
<p>Water changes everything: below the water table the soil grains weigh less (buoyancy), but the water itself pushes sideways with its full hydrostatic pressure: about one and a half times the push of the same depth of drained sand, and nearly three times that of the submerged soil it surrounds.</p>`,
voice:{who:"The retaining wall speaks",text:`<p>I held back the hill for twenty-five years. They blessed me and gave the rain no way out. The water behind me pushed harder than the soil ever did, and still I only leaned. Give me weep holes and a filter, and I will stand straight for another hundred.</p>`},
theory:`<p>This part is for looking things up. The lesson above shows where each formula comes from.</p>
<h4>How much of the weight pushes sideways? (Rankine)</h4>
<p>For a smooth, upright wall and level ground:</p>
<div class="eq">K<sub>a</sub> = (1 − sin φ)/(1 + sin φ) = tan²(45° − φ/2)<br>K<sub>p</sub> = 1/K<sub>a</sub><br>K₀ = 1 − sin φ′</div>
<ul class="plain"><li>The pressure at the depth z is p<sub>a</sub> = K<sub>a</sub>γz − 2c√K<sub>a</sub>. For sand the push on one metre of wall is P<sub>a</sub> = ½K<sub>a</sub>γH², a third of the height above the base.</li>
<li>A load q on the surface adds K<sub>a</sub>q at every depth, together K<sub>a</sub>qH, at half the height.</li>
<li>Under water, use γ′ for the soil and add the water's own pressure γ<sub>w</sub>h in full.</li>
<li>If the soil has several layers, use the K<sub>a</sub> of each. The diagram has a step at the border ([[layers71]]).</li>
<li>Clay cracks open down to z₀ = 2c/(γ√K<sub>a</sub>). It can stand upright without a wall to twice this depth, H<sub>c</sub> = 4c tan(45° + φ/2)/γ.</li>
<li>The active state needs hardly any movement, less than 1 % of the height. The passive one needs several per cent.</li></ul>
<h4>Coulomb</h4>
<p>He looks at a whole wedge that slides on a flat plane, and he lets the wall be rough, with the angle δ. The plane with the largest push counts ([[wedge71]]). For a smooth, upright wall and level ground he gets the same as Rankine.</p>
<h4>What must be checked in a retaining wall?</h4>
<p>Does it slide? Does it tip over? Is the pressure under the toe small enough? Does the load stay in the middle third, so that the heel doesn't lift? Could the whole hillside slide with the wall? And can the water get out?</p>
<h4>Walls of thin sheets, and trenches</h4>
<ul class="plain"><li>A free sheet pile wall is held only by the soil in front of its foot. Take moments about its lower end to find the depth, and then add 20 to 40 % ([[sheet71]]).</li>
<li>A wall with an anchor near its top needs less depth.</li>
<li>In a trench with struts, the pressure isn't a triangle. Peck gives even pressures from measurements: 0.65K<sub>a</sub>γH for sand, γH − 4c<sub>u</sub> but at least 0.3γH for soft clay, 0.2 to 0.4γH for stiff clay.</li>
<li>In reinforced earth, strips in the soil hold the wall by friction (chapter 3.10).</li></ul>
<p class="trap"><b>Where people slip in the exam.</b> Water pushes with its full weight, never times K<sub>a</sub>. The passive push only comes after a large movement, so it's often left out or reduced. And below the water, the soil counts with γ′.</p>`,
deriv:[{t:"Rankine active pressure",open:true,steps:["At depth z, the vertical stress is σ<sub>v</sub> = γz (a principal stress); the wall lets the horizontal stress fall until the soil fails.","At failure σ<sub>v</sub> = σ<sub>h</sub> tan²(45° + φ/2) + 2c tan(45° + φ/2) (3.8), with σ<sub>v</sub> as the major principal stress.","Solve for σ<sub>h</sub>: σ<sub>h</sub> = σ<sub>v</sub> tan²(45° − φ/2) − 2c tan(45° − φ/2)."],res:"p_a = K_a γ z − 2c√K_a"}],
sim:{name:"rankine",title:"let the rain in",cap:"Rankine active pressure on a 5 m wall with sand backfill (φ = 30°). Raise the water table behind the wall: the soil pressure falls (buoyancy) but the water pressure is added in full."},
solved:[
{t:"The temple wall, dry and full of water",level:"main",given:"5 m high, sand with 18 kN/m³ when dry and 20 when full of water, φ = 30°. All values for 1 m of wall.",req:"The push when the sand is dry, and when water stands up to the surface.",assume:"A smooth, upright back.",eq:"P<sub>a</sub> = ½K<sub>a</sub>γH²<br>P = ½K<sub>a</sub>γ′H² + ½γ<sub>w</sub>H²",
rows:[["<b>Share that pushes</b>","(1 − 0.5)/(1 + 0.5)","K<sub>a</sub> = 1/3"],["<b>Dry</b>","½ × ⅓ × 18 × 5²","75 kN"],["<b>Weight of the soil under water</b>","20 − 9.81","10.19 kN/m³"],["<b>Push of the soil</b> under water","½ × ⅓ × 10.19 × 5²","42.5 kN"],["<b>Push of the water</b>","½ × 9.81 × 5²","122.6 kN"],["<b>Together</b> ([[wallpress]])","42.5 + 122.6","165.1 kN"]],
answer:"75 kN dry, 165 kN full of water.",meaning:"The rain more than doubled the push. A few holes in the wall would have kept it at 75.",mistakes:"People multiply the water's pressure by K<sub>a</sub> too. Water has no friction, so all of it pushes."},
{t:"Does the wall stand?",level:"main",given:"The wall weighs 180 kN on each metre, 1.4 m behind its toe. The base is 2.5 m wide, the friction below it 0.55. The push comes from the last example, H/3 = 1.67 m above the base.",req:"The safety against sliding and tipping, dry and wet, and the place of the load when dry.",assume:"IS 456: the weight counts 0.9 times, and the safety must be at least 1.4. The soil in front of the toe is left out.",eq:"sliding = 0.9Wμ/P<br>tipping = 0.9W × 1.4/(P × H/3)",
rows:[["<b>Sliding, dry</b>","0.9 × 180 × 0.55/75","1.19, less than 1.4 ✗"],["<b>Tipping, dry</b>","0.9 × 180 × 1.4/(75 × 1.667)","1.81 ✓"],["<b>Sliding, wet</b>","0.9 × 180 × 0.55/165.1","0.54 ✗"],["<b>Tipping, wet</b>","0.9 × 180 × 1.4/(165.1 × 1.667)","0.82 ✗"],["<b>Where does the load meet the base,</b> dry?","(180 × 1.4 − 75 × 1.667)/180","0.71 m behind the toe"],["<b>How far from the middle?</b>","2.5/2 − 0.71","0.54 m"],["<b>Allowed</b> for the middle third","2.5/6","0.42 m ✗"]],
answer:"Dry it slides too easily, and its heel lifts. Wet it can't stand by the numbers.",meaning:"It only leaned because the soil in front of its toe and some clay in the sand held it. First let the water out, then make the base wider.",mistakes:"People use the full weight. It helps the wall, so the code lets you count only nine tenths of it."},
{t:"How deep can a trench in clay stand?",level:"pre",given:"Clay with a density of 1970 kg/m³, c = 40 kN/m², φ = 29°.",req:"The largest depth without any support.",assume:"The sides are upright.",eq:"H<sub>c</sub> = 4c tan(45° + φ/2)/γ",
rows:[["<b>Unit weight</b>","1970 × 9.81/1000","19.33 kN/m³"],["<b>Depth</b>","4 × 40 × tan 59.5°/19.33","14.05 m"]],
answer:"14 m by the formula.",meaning:"Don't trust it with your life. After a rain the crack at the top fills with water, and the trench falls in. On a site, trenches are held by struts long before that.",mistakes:"People leave out the tangent, which is only right for φ = 0. Then they get 8.3 m."}],
apply:`<div class="apply">
<p><span class="tag mand">Code requires</span>IS 456, cl. 20.1, against tipping: what holds must be at least 1.2 times the moment from loads that never change and 1.4 times the moment from loads that can change. If a weight helps, count only 0.9 of it. Against sliding it's 1.4, again with 0.9 of the weight (cl. 20.2). IS 1904, cl. 17.1, uses plain factors instead: 1.75 against sliding and 2 against tipping, or 1.5 for both if wind or an earthquake is included.</p>
<p><span class="tag rec">Good practice</span>Give every retaining wall holes of 75 to 100 mm, one every 1.5 to 2 m, with a filter behind them and a drain at its foot.</p>
<p><span class="tag acad">Academic simplification</span>Rankine leaves out the friction at the wall. Coulomb assumes that the soil slides on a flat plane. For the passive side of a rough wall that's on the unsafe side.</p></div>`,
code:[{cite:"IS 456:2000, cl. 20.1 Overturning (text on disk)",kind:"mandatory",text:`<p>"The stability of a structure as a whole against overturning shall be ensured so that the restoring moment shall be not less than the sum of 1.2 times the maximum overturning moment due to the characteristic dead load and 1.4 times the maximum overturning moment due to the characteristic imposed loads. In cases where dead load provides the restoring moment, only 0.9 times the characteristic dead load shall be considered. Restoring moment due to imposed loads shall be ignored."</p>`},{cite:"IS 1904:2021, cl. 17.1.1 Sliding (page image, p. 8)",kind:"mandatory",text:`<p>"The factor of safety against sliding of structures which resist lateral forces (such as retaining walls) shall be not less than 1.5 when dead load, imposed load and earth pressures are considered together with wind load or seismic forces. When dead load, imposed load and earth pressure only are considered, the factor of safety shall be not less than 1.75."</p>`}],
stops:`A wall cannot ask for weep holes; but every word of its complaint is mechanics: water without drainage adds γ<sub>w</sub>h of pressure, more than the soil itself. Blessing the wall changed none of that, which is the act's point.`,
practice:[
{level:"basic",q:"For φ = 30°, the ratio K<sub>p</sub>/K<sub>a</sub> is:",o:["3","6","9","1/9"],a:2,w:"K<sub>p</sub> = 3, K<sub>a</sub> = 1/3."},
{level:"basic",q:"The active thrust on a smooth vertical wall of height H with dry cohesionless backfill acts at:",o:["H/2","H/3 above the base","2H/3 above the base","the base"],a:1,w:"Triangular pressure."},
{level:"pre",q:"A rise of the water table to the top of a drained-designed wall's backfill (φ = 30°) roughly:",o:["Halves the thrust","Leaves it unchanged","Doubles it or more","Reduces it by buoyancy"],a:2,w:"Example 1: 75 → 165 kN/m."},
{level:"pre",q:"The depth of tension cracks in a cohesive backfill is:",o:["c/γ","2c/(γ√K<sub>a</sub>)","4c/γ","2c√K<sub>a</sub>/γ"],a:1,w:"Where K<sub>a</sub>γz = 2c√K<sub>a</sub>."},
{level:"pre",q:"Coulomb's theory, compared with Rankine's, accounts for:",o:["Cohesion only","Wall friction and sloping wall back","Water pressure","Tension cracks"],a:1,w:"The wedge with δ."},
{level:"main",ar:true,q:"Assertion (A): Passive pressure is often ignored in the design of retaining walls. Reason (R): Passive resistance needs a large wall movement to develop and the soil in front may be removed.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"Conservative and realistic."}],
remember:["K_a = (1 − sin φ)/(1 + sin φ), K_p = 1/K_a, K_0 = 1 − sin φ′.", "p_a = K_a γ z − 2c√K_a. Push P_a = ½ K_a γ H² at H/3. A load q on the surface adds K_a q H at H/2.", "Under water: γ′ for the soil, and the full pressure of the water on top.", "Clay cracks to z_0 = 2c/(γ√K_a) and stands upright to H_c = 4c tan(45° + φ/2)/γ.", "IS 456: 0.9 of the weight, 1.4 against sliding. IS 1904: 1.75 against sliding, 2 against tipping."],
formulas:[["Active coefficient","K_a = (1 − sin φ)/(1 + sin φ)"],["Active thrust","P_a = ½ K_a γ H²"],["Tension crack","z_0 = 2c/(γ√K_a)"],["Critical cut","H_c = 4c tan(45 + φ/2)/γ"],["At rest","K_0 = 1 − sin φ′"]],
sources:["PW; Geotechnical Engineering; Earth Pressure 01–03 (class notes); DPP Q16 with typed key","IS 456:2000 cl. 20.1, 20.2 (text on disk); IS 1904:2021 cl. 17.1 (page image)","Numbers in qa/act7_checks.py"]
});

NAGAR.q(7,{
t:"How much can the ground under the kitchen carry?",short:"Shallow foundations",
sub:"Types and depth; failure modes; Terzaghi, Meyerhof, IS 6403; water table; eccentric loads; net and gross; safe bearing capacity and allowable pressure; plate load test",
builds:`<a href="#act3-q6">3.6 Stress distribution</a>, <a href="#act3-q8">3.8 Shear strength</a>`,leads:`<a href="#act7-q5">7.5 Choosing a foundation</a>, 8.6 Footing design`,
walk:{photo:"a7-pisa",place:"The bus-stand water tower",sk:"tilttank",why:["corruption"],sees:"The newer water tower at the bus stand leans a few degrees; its raft has sunk on one side. It was built smaller than its drawing to save concrete, so it pressed harder on the ground than the ground could take."},
talk:[
["n","The bus stand. A plumb line from the tank's edge falls well clear of its base."],
["d","How much can soil carry before it gives way under a footing?"],
["v","Two questions, not one. First, will the soil shear and heave out from under the footing? That is bearing capacity. Second, even if it doesn't, will it settle too much? A footing must pass both."],
["d","And the tower's raft?"],
["v","Made smaller than designed, it pressed harder on the soil than the soil's strength and stiffness allowed. Now let's size the community kitchen's footings properly."]],
feeling:`<p>A footing pressing on soil is like a heel pressing into sand: press too hard and a wedge of soil under it is pushed down and sideways, heaving up the ground beside it. Wider footings spread the load; deeper ones are held down by the weight of soil around them. A water table near the base weakens the soil (buoyancy reduces the friction it can mobilise).</p>`,
voice:{who:"The raft under the tower speaks",text:`<p>They made me smaller than the drawing to save concrete. I spread the tower's weight as far as I could. It was not far enough: the soil under one edge yielded, and I tilted with it.</p>`},
theory:`<p>This part is for looking things up. The lesson above explains where the parts of the formula come from.</p>
<h4>How the ground gives way</h4>
<p>In dense sand and stiff clay the soil rises at the sides, suddenly. In loose sand and soft clay the footing just sinks in. In between, a little rises. IS 6403, Table 3, decides by the relative density: above 70 % general shear, below 20 % local shear or punching.</p>
<h4>The pressure at which it gives way (IS 6403)</h4>
<div class="eq">q<sub>d</sub> = cN<sub>c</sub>s<sub>c</sub>d<sub>c</sub>i<sub>c</sub> + q(N<sub>q</sub> − 1)s<sub>q</sub>d<sub>q</sub>i<sub>q</sub> + ½BγN<sub>γ</sub>s<sub>γ</sub>d<sub>γ</sub>i<sub>γ</sub>W′</div>
<ul class="plain"><li>The three parts come from the cohesion, from the soil beside the footing and from friction. This is the net value: the weight q = γD<sub>f</sub> that was there before is already taken away.</li>
<li>For local shear use ⅔c, and look up the numbers N for the angle whose tangent is 0.67 tan φ.</li>
<li>Shape factors s<sub>c</sub>, s<sub>q</sub> and s<sub>γ</sub>: square 1.3, 1.2 and 0.8. Round 1.3, 1.2 and 0.6. Rectangle 1 + 0.2B/L twice, and 1 − 0.4B/L. Long strip 1.</li>
<li>Depth factors: d<sub>c</sub> = 1 + 0.2(D<sub>f</sub>/B) tan(45° + φ/2), and for φ above 10° d<sub>q</sub> = d<sub>γ</sub> = 1 + 0.1(D<sub>f</sub>/B) tan(45° + φ/2). Use them only if the pit is filled and rolled well.</li>
<li>If the load leans by α degrees: i<sub>c</sub> = i<sub>q</sub> = (1 − α/90)² and i<sub>γ</sub> = (1 − α/φ)².</li>
<li>Ground water: W′ = 1 if it stands at D<sub>f</sub> + B or deeper, 0.5 if it stands at the base or higher, and in between a straight line.</li>
<li>Terzaghi's formula q<sub>u</sub> = cN<sub>c</sub> + qN<sub>q</sub> + ½BγN<sub>γ</sub> gives the gross value, with q included. Many questions use it with his own numbers.</li></ul>
<p>Divide the net value by a safety of 2.5 to 3. What you may use in the end is the smaller of this and the pressure at which the footing sinks as much as allowed (chapter 7.5).</p>
<h4>More rules</h4>
<ul class="plain"><li>If the load is e off the middle, count only the width B − 2e ([[ecc72]]).</li>
<li>Rankine's least depth of a footing: D<sub>f</sub> = (q/γ)[(1 − sin φ)/(1 + sin φ)]².</li>
<li>Load test with a plate: on sand S<sub>f</sub> = S<sub>p</sub>[B<sub>f</sub>(B<sub>p</sub> + 0.3)/(B<sub>p</sub>(B<sub>f</sub> + 0.3))]², on clay S<sub>f</sub> = S<sub>p</sub>B<sub>f</sub>/B<sub>p</sub>.</li></ul>
<h4>How far it sinks</h4>
<ul class="plain"><li>At once: S = qB(1 − μ²)I/E. The number I depends on the shape. A stiff footing sinks about 0.8 times as much as the middle of a soft one.</li>
<li>In clay it goes on sinking for years while the water is pressed out (chapter 3.7).</li>
<li>In sand people use the blow count N. In fine sand under water a value above 15 is corrected: N′ = 15 + ½(N − 15).</li></ul>
<p class="trap"><b>Where people slip in the exam.</b> IS 6403 has N<sub>q</sub> − 1, Terzaghi N<sub>q</sub>. W′ belongs only to the last part. And on sand you can't use the strength of a small plate for a large footing.</p>`,
deriv:[{t:"Rankine's minimum depth",open:true,steps:["Under the footing the soil is in the active state with major stress q; beside it, passive with minor stress γD<sub>f</sub>.","Active: σ₃ = qK<sub>a</sub> at the footing edge; this pushes on the passive zone: γD<sub>f</sub> K<sub>p</sub> = qK<sub>a</sub>.","D<sub>f</sub> = (q/γ)K<sub>a</sub>² since K<sub>a</sub>/K<sub>p</sub> = K<sub>a</sub>²."],res:"D_f,min = (q/γ)[(1 − sin φ)/(1 + sin φ)]²"}],
sim:{name:"bearing",title:"size the kitchen footing",cap:"Net ultimate bearing capacity of a square footing on sand by IS 6403 (general shear), with the water-table factor W′. Change the width, depth, friction angle and water table."},
solved:[
{t:"The kitchen's footing, by IS 6403",level:"main",given:"2 m square, 1.5 m deep in sand with 18 kN/m³ and φ = 30°. The code gives N<sub>q</sub> = 18.4 and N<sub>γ</sub> = 22.4.",req:"The net pressure at which it gives way, the safe one with F = 3, and the first one with water at the base.",assume:"Dense sand, the pit filled and rolled, an upright load.",eq:"q<sub>d</sub> = q(N<sub>q</sub> − 1)s<sub>q</sub>d<sub>q</sub> + ½BγN<sub>γ</sub>s<sub>γ</sub>d<sub>γ</sub>W′",
rows:[["<b>Weight beside the footing</b>","18 × 1.5","q = 27 kN/m²"],["<b>Depth factor</b>","1 + 0.1 × (1.5/2) × tan 60°","1.13"],["<b>Part from the soil beside it</b>","27 × 17.4 × 1.2 × 1.13","637 kN/m²"],["<b>Part from friction</b>","½ × 2 × 18 × 22.4 × 0.8 × 1.13","365 kN/m²"],["<b>It gives way at</b>","637 + 365","1002 kN/m²"],["<b>Safe</b>","1002/3","334 kN/m²"],["<b>With water at the base</b> the friction part is halved","637 + 0.5 × 365","819 kN/m²"]],
answer:"It gives way at about 1000 and is safe up to 334 kN/m². With water at the base it gives way at 819.",meaning:"That's only the first question. On sand the sinking usually decides, so check it as well.",mistakes:"People use N<sub>q</sub> instead of N<sub>q</sub> − 1. Or they halve the first part too, but the water at the base doesn't touch the soil beside the footing."},
{t:"Local or general shear?",level:"pre",given:"A square of 2 m on the surface. c = 24 kN/m², φ = 25°, 18 kN/m³. Terzaghi's numbers for general shear are 25.1 and 9.7 (N<sub>c</sub> and N<sub>γ</sub>), for local shear 14.8 and 3.2.",req:"The pressure at which it gives way, for both kinds.",assume:"On the surface there's no soil beside it, so q = 0.",eq:"q<sub>u</sub> = 1.3cN<sub>c</sub> + 0.4BγN<sub>γ</sub>",
rows:[["<b>Local shear,</b> with two thirds of c","1.3 × 16 × 14.8 + 0.4 × 2 × 18 × 3.2","354 kN/m²"],["<b>General shear</b>","1.3 × 24 × 25.1 + 0.4 × 2 × 18 × 9.7","923 kN/m²"],["<b>How much larger?</b>","923/354","2.6 times"]],
answer:"354 kN/m² for local shear. φ is below 29°, so this one counts.",meaning:"Before you calculate, decide how the soil will give way. This choice matters more than anything else in the sum.",mistakes:"People use the smaller numbers N but keep the full c. For local shear both change."},
{t:"The same footing, deeper",level:"pre",given:"A square of 4 m, 1 m deep in sand with 15 kN/m³, gives way at 600 kN/m². N<sub>γ</sub> = 18.75. Now it's put 2 m deep.",req:"The safe pressure with F = 3.",assume:"Terzaghi's formula, without depth factors.",eq:"q<sub>u</sub> = γD<sub>f</sub>N<sub>q</sub> + 0.4BγN<sub>γ</sub>",
rows:[["<b>Part from friction.</b> It doesn't change with the depth","0.4 × 4 × 15 × 18.75","450 kN/m²"],["<b>N<sub>q</sub></b> from the first depth","(600 − 450)/(15 × 1)","10"],["<b>At 2 m it gives way at</b>","15 × 2 × 10 + 450","750 kN/m²"],["<b>Safe:</b> divide only the net part","(750 − 30)/3 + 30","270 kN/m²"]],
answer:"270 kN/m².",meaning:"In sand one metre more of depth gives a quarter more strength.",mistakes:"People divide the whole 750 by 3. The weight of the soil that was there before needs no safety."}],
apply:`<div class="apply">
<p><span class="tag rec">Code permits / recommends</span>IS 6403, cl. 5.1.2, gives the formula with its factors, and Table 3 tells you which kind of shear to use. You find the wording under "The code says".</p>
<p><span class="tag rec">Good practice</span>Measure every pit before the concrete comes. The tower leaned because its raft was poured smaller than it was drawn.</p>
<p><span class="tag acad">Academic simplification</span>The numbers N are for soil that's the same everywhere. If there are layers, you need more than this formula.</p></div>`,
code:[{cite:"IS 6403:1981, cl. 5.1.2 and Tables 1–2 (read from the page images, pp. 8–9)",kind:"advisory",text:`<p>"The ultimate net bearing capacity obtained in 5.1.1 for strip footing shall be modified to take into account, the shape of the footing, inclination of loading, depth of embedment and effect of water table." General shear: cN<sub>c</sub>s<sub>c</sub>d<sub>c</sub>i<sub>c</sub> + q(N<sub>q</sub> − 1)s<sub>q</sub>d<sub>q</sub>i<sub>q</sub> + ½BγN<sub>γ</sub>s<sub>γ</sub>d<sub>γ</sub>i<sub>γ</sub>W′. Table 1 (φ = 30°): N<sub>c</sub> 30.14, N<sub>q</sub> 18.40, N<sub>γ</sub> 22.40. Table 2: square s<sub>c</sub> 1.3, s<sub>q</sub> 1.2, s<sub>γ</sub> 0.8. cl. 5.1.2.4: W′ = 1 if the water table is at or below D<sub>f</sub> + B; 0.5 at or above the base.</p>`}],
stops:`A raft cannot spread a load "as far as it could"; it spreads exactly over its area. That is the point: the area was reduced, so the pressure rose. The tower's tilt is the arithmetic of a smaller denominator.`,
practice:[
{level:"basic",q:"Punching shear failure is typical of:",o:["Dense sand","Stiff clay","Loose sand or soft clay","Rock"],a:2,w:"Large compression, no clear shear surface."},
{level:"basic",q:"As per IS 6403, the water-table factor W′ when the water table is at the base of the footing is:",o:["1","0.75","0.5","0"],a:2,w:"cl. 5.1.2.4(b).",src:"IS 6403:1981 cl. 5.1.2.4"},
{level:"pre",q:"Rankine's minimum depth for a footing pressure of 120 kPa in soil with γ = 18 kN/m³ and φ = 30° is about:",o:["0.25 m","0.74 m","1.5 m","2.2 m"],a:1,w:"(120/18)(1/3)² = 0.74 m."},
{level:"pre",q:"A plate load test on sand gives 10 mm settlement under a 0.3 m plate. For a 2 m footing at the same pressure, Terzaghi–Peck predicts about:",o:["10 mm","30 mm","67 mm","100 mm"],a:1,w:"10 × [2 × 0.6/(0.3 × 2.3)]² = 30 mm."},
{level:"pre",q:"In IS 6403, the shape factor s<sub>γ</sub> for a square footing is:",o:["1.3","1.2","0.8","0.6"],a:2,w:"Table 2.",src:"IS 6403:1981 Table 2"},
{level:"main",ar:true,q:"Assertion (A): The allowable bearing pressure of a footing on sand is often governed by settlement, not shear. Reason (R): For wide footings on sand, the safe bearing capacity rises with width while settlement also rises.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"The γ term grows with B; settlement then limits."}],
remember:["Three parts: cohesion c N_c, soil beside the footing q (N_q − 1), friction ½ B γ N_γ. Each has factors for shape, depth and a leaning load.", "Square: 1.3, 1.2, 0.8. Round: 1.3, 1.2, 0.6.", "Water at the base halves the last part.", "Local shear: ⅔ c and ⅔ tan φ.", "The allowed pressure is the smaller one of two: safe against giving way, and small enough for the sinking.", "Load off the middle: count B − 2e."],
formulas:[["IS 6403 general shear","q_d = c N_c s_c d_c i_c + q(N_q − 1) s_q d_q i_q + ½ B γ N_γ s_γ d_γ i_γ W′"],["Terzaghi strip","q_u = c N_c + q N_q + ½ B γ N_γ"],["Rankine minimum depth","D_f = (q/γ) K_a²"],["Plate load (sand)","s_f = s_p[B_f(B_p + 0.3)/(B_p(B_f + 0.3))]²"]],
sources:["IS 6403:1981 cl. 5.1.2, Tables 1–3 (page images)","PW; Geotechnical Engineering; Shallow Foundation 01–03 (class notes); DPP Q10, Q12 with typed key","Numbers in qa/act7_checks.py"]
});
