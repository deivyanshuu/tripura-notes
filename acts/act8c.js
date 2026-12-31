/* Act 8: chapters 8.9–8.11. Numbers: _build/curriculum/qa/act8_checks.py */
NAGAR.q(8,{
t:"Why do cracks climb above the doors?",short:"Lintels and load-bearing masonry",
sub:"Lintel loads: arching and the load triangle; lintel design; load-bearing masonry: slenderness, effective height, permissible stress and its reductions; cross walls and piers; earthquake bands",
builds:`4 Bricks and mortar, <a href="#act5-q11">5.11 Buckling</a>`,leads:`<a href="#act8-q11">8.11 Earthquakes</a>`,
walk:{place:"The row houses",sk:"lintelcrack",why:["poor engineering","bad materials"],sees:"In the old row houses, stepped cracks rise from the corners of doors and windows in a rough triangle. One timber lintel has rotted and sagged; above it the bricks have arched themselves, a few have fallen."},
talk:[
["n","The row houses, brick walls with their plaster gone. Above a doorway, the cracks form a little pointed roof."],
["d","The cracks make a triangle, Prabhu. As if the wall decided what weight to give the lintel."],
["v","That is arching. Bricks above an opening lean on each other and carry most of the wall's weight sideways to the jambs. Only the bricks inside a roughly 60° triangle press on the lintel. When the timber rotted, that triangle sagged, and you can see its outline."],
["d","Then the rest of the wall stands on itself."],
["v","Masonry is strong in compression and weak in everything else. It stands if it is thick enough for its height, well bonded, tied by cross walls, and banded against earthquakes."]],
feeling:`<p>A load-bearing brick wall is a wide, thin column. Its compressive strength depends on the bricks and the mortar together; its stability on its slenderness (height and length relative to thickness) and on the floors and cross walls that hold it laterally. Loads that arrive off-centre reduce its capacity further.</p>`,
voice:{who:"The doorway's brickwork speaks",text:`<p>When the timber beneath me rotted, my bricks leaned on each other and held most of the wall up by themselves. Only the little triangle above the door sank. Give me a concrete lintel, and I will not need to arch alone.</p>`},
theory:`<p>This part is for looking things up. The lesson above shows where each formula comes from.</p>
<h4>Lintels</h4>
<ul class="plain"><li>If there's enough wall above and on both sides, the lintel carries only the bricks in the triangle of [[archtri]], and M = WL/6. The table in the lesson says when that's so. Otherwise it carries all the bricks above it.</li>
<li>A floor that rests inside the triangle is added.</li>
<li>The lintel lies on the wall for at least 90 mm or a tenth of its span on each side, whichever is more (IS 1905, cl. 5.3.3). On site 150 mm is usual.</li></ul>
<h4>How slender may a wall be? (IS 1905:1987)</h4>
<ul class="plain"><li>The slenderness ratio SR is the effective height or the effective length, divided by the thickness. Take the smaller of the two.</li>
<li>SR may be at most 27 with cement mortar. With lime mortar it's 20 up to two floors and 13 above (Table 7).</li>
<li>The effective height is 0.75H between two concrete floors, 0.85H with concrete at one end and timber at the other, 1.0H between timber floors, and 1.5H if the top is free, as in a garden wall (Table 4).</li></ul>
<h4>How much may it carry?</h4>
<p>The allowed stress is the basic stress of Table 8 times three factors. The first is for slenderness and for loads that aren't in the middle. The second is for walls with a small area. The third is for the shape of the bricks.</p>
<h4>Earthquakes (IS 4326)</h4>
<p>Concrete bands run around the house at the plinth, above the doors and below the roof. Upright bars stand at the corners and beside the doors. The openings must not be too large. [[bands]] shows why.</p>
<p class="trap"><b>Where people slip in the exam.</b> They use the triangle although the door is at the corner of the house. They take H from floor to ceiling, but it's measured between the middles of the slabs. And a garden wall counts 1.5H, not 1.0H.</p>`,
solved:[
{t:"A new lintel for the doorway",level:"main",given:"The door is 1.5 m wide, the wall 230 mm thick, the bricks weigh 19 kN/m³. There's enough wall above and on both sides.",req:"The load on the lintel and its moment.",assume:"Only the triangle rests on the lintel, with sides at 60°.",eq:"W = ½L(L sin 60°)tγ<br>M = WL/6",
rows:[["<b>Height of the triangle</b> ([[archtri]])","1.5 × sin 60°","1.30 m"],["<b>Weight:</b> area times thickness times weight of the bricks","½ × 1.5 × 1.30 × 0.23 × 19","4.26 kN"],["<b>Moment</b> in the middle ([[tri89]])","4.26 × 1.5/6","1.06 kN·m"]],
answer:"4.26 kN and 1.06 kN·m, and the lintel's own weight in addition.",meaning:"A wall of 3 m above the door would weigh 20 kN. The arch in the bricks takes most of it to the sides.",mistakes:"People use WL/8. That belongs to an even load. Here most of the bricks lie in the middle, so the moment is a third larger."},
{t:"Is the row-house wall too slender?",level:"pre",given:"The wall is 230 mm thick and stands between two concrete floors, 3.2 m apart. Cement mortar.",req:"The slenderness ratio, and whether it's allowed.",assume:"Both floors hold the wall well, so 0.75H counts.",eq:"SR = h<sub>ef</sub>/t",
rows:[["<b>Effective height</b>","0.75 × 3.2 m","2.4 m"],["<b>Slenderness ratio</b>","(2.4 m)/(0.23 m)","10.4, less than 27 ✓"]],
answer:"SR = 10.4. That's allowed.",meaning:"With timber floors the whole 3.2 m would count, and SR would be 13.9. That's still allowed, but the wall could carry less.",mistakes:"People divide the whole height by the thickness. That's on the safe side, but in the exam it's the wrong answer."}],
apply:`<div class="apply">
<p><span class="tag mand">Code requires</span>IS 1905 gives the effective height in cl. 4.3, the slenderness in cl. 4.6 and the lintels in cl. 5.3.3. Where there are earthquakes, IS 4326, cl. 8.4, asks for a band above the doors and one at the roof, and one at the plinth if the soil is soft or uneven.</p>
<p><span class="tag rec">Good practice</span>Replace the rotten timber by a concrete lintel or, better, by a band around the whole house. While you work, put short beams through the wall above the door and prop them on both sides.</p>
<p><span class="tag acad">Academic simplification</span>The 60° are an agreement. How the arch really forms depends on how the bricks are laid, on the mortar and on the wall beside the door.</p></div>`,
code:[],
stops:`Bricks do not "decide" to arch. Arching is the compressive load path that a bonded, confined wall offers when the support below gives way; it needs thrust resistance at the sides, which is why openings near corners crack worst.`,
practice:[
{level:"basic",q:"For a lintel with adequate masonry above, the load is commonly taken as the masonry within:",o:["A rectangle of height L","An equilateral triangle on the span","A semicircle","The full wall height"],a:1,w:"Arching."},
{level:"basic",q:"Bending moment for a triangular load W on a simply supported span L:",o:["WL/4","WL/6","WL/8","WL/12"],a:1,w:"Peak at mid-span."},
{level:"pre",q:"Effective height of a wall fully restrained at both ends by RC slabs (IS 1905):",o:["0.75H","0.85H","1.0H","1.5H"],a:0,w:"Table 4."},
{level:"pre",q:"Maximum slenderness ratio of a load-bearing wall in cement mortar (IS 1905):",o:["13","20","24","27"],a:3,w:"Table 7."},
{level:"pre",q:"Effective height of a parapet wall fully restrained at the bottom only:",o:["0.75H","1.0H","1.5H","2.0H"],a:2,w:"Table 4.",src:"PW Miscellaneous DPP Q12"},
{level:"main",ar:true,q:"Assertion (A): RC bands at lintel level improve the earthquake resistance of masonry buildings. Reason (R): Bands tie the walls together so that they act as a box.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"IS 4326."}],
remember:["If there's enough wall above and beside the door, the lintel carries only a triangle of bricks, and M = W L/6.", "The slenderness ratio SR = h_ef/t is at most 27 in cement mortar. In lime mortar it's 20 up to two floors and 13 above.", "Effective height: 0.75 H between concrete floors, 0.85 H, 1.0 H between timber floors, 1.5 H with a free top.", "Allowed stress = basic stress times the factors for slenderness, area and shape.", "Bands at the plinth, above the doors and at the roof hold a brick house together in an earthquake."],
formulas:[["Lintel triangle","W = ½L·(L sin 60°)·t·γ"],["Moment","M = WL/6"],["Slenderness","SR = h_ef/t_ef"]],
sources:["Companion guide: IS 1905:1987 Tables 3, 7, 8 (summary)","PW; RCC; Miscellaneous 05–06 (lintels, masonry) (class notes); Miscellaneous DPP Q12","Numbers in qa/act8_checks.py"]
});

NAGAR.q(8,{
t:"How can a bridge girder be pre-squeezed?",short:"Prestressed concrete",
sub:"Principle; pre- and post-tensioning; high-tensile steel; stresses at transfer and service; cable profile and load balancing; kern; losses of prestress",
builds:`<a href="#act5-q9">5.9 Combined stresses, kern</a>, <a href="#act8-q2">8.2 Flexure</a>`,leads:`13 Bridges and roads`,
walk:{place:"The canal road bridge",sk:"footbridge",why:["climate change","poor engineering"],sees:"Under the canal-road bridge, rust stains bleed along the soffit of one precast girder. A strand has broken where water got into its duct; the girder has lost some of its camber."},
talk:[
["n","Under the canal bridge, in the cool shade. Deivyanshuu follows a rust line along the girder's belly."],
["d","This beam is thinner than the market beam, and longer. How?"],
["v","It was squeezed before it was loaded. Steel tendons stretched hard and anchored at the ends push the concrete together, more at the bottom than the top. When the traffic bends it, the bending only undoes the squeeze; the bottom never goes into tension, so it never cracks."],
["d","And if a tendon rusts?"],
["v","The squeeze goes with it. Prestressed concrete needs very strong steel, carefully protected. Mild steel would not do; its stretch is lost to the concrete's creep and shrinkage. Let's see why."]],
feeling:`<p>Concrete is strong in compression. Prestressing puts the whole section into compression in advance, eccentrically, so that service bending only reduces the compression. The member stays uncracked, stiff and durable, and can be shallower. The price: high-strength steel, anchors, and the losses that slowly steal part of the prestress.</p>`,
voice:{who:"The girder speaks",text:`<p>I was born squeezed, and I carried every lorry by letting it unsqueeze me a little. When water reached one of my strands, I lost part of my squeeze, and now I sag a little where I used to arch. Keep my tendons dry.</p>`},
theory:`<p>This part is for looking things up. The lesson above shows where each formula comes from.</p>
<h4>Two ways to press a girder</h4>
<ul class="plain"><li>Pre-tensioning: the wires are stretched first, then the concrete is poured around them. The force enters through the grip between wire and concrete, over a certain length at each end. This is done in factories.</li>
<li>Post-tensioning: tubes are left in the concrete, and the wires are pulled through them later. Plates at the ends hold them. Then the tubes are filled with mortar.</li></ul>
<h4>Stresses</h4>
<div class="eq">f = P/A ± Pe/Z ∓ M/Z</div>
<ul class="plain"><li>The upper signs are for the bottom and the lower ones for the top, if pressure counts as plus. [[prestress]] shows the parts one by one.</li>
<li>Check twice. Once when the wires are released: the force is largest, the concrete is young, and only the own weight acts. And once in daily use: a part of the force is lost, and the whole load acts.</li>
<li>A wire in the shape of a parabola with the dip e pushes up with w = 8Pe/L² on each metre.</li>
<li>The push in the concrete moves up by M/P when a load comes. If its line stays within the middle third of a rectangle, nothing is pulled (chapter 5.9).</li></ul>
<h4>What is lost</h4>
<ul class="plain"><li>The concrete gets shorter at once: mf<sub>c</sub>, with f<sub>c</sub> beside the wire. In post-tensioning only if the wires are pulled one after the other.</li>
<li>Creep and shrinkage come later, in both methods. They're larger in pre-tensioning, because the concrete is younger.</li>
<li>The steel itself gives way a little, in both.</li>
<li>Friction in the tube, only in post-tensioning: P<sub>x</sub> = P<sub>0</sub>e<sup>−(μα + kx)</sup>. Here e is the number 2.718, α the change of direction and k the share for a tube that isn't quite straight.</li>
<li>The wedges slip by Δ, only in post-tensioning: ΔE<sub>s</sub>/L.</li></ul>
<p>In all, 15 to 25 % are lost. That's why only very strong steel can be used.</p>
<p class="trap"><b>Where people slip in the exam.</b> They count friction and slip in pre-tensioning, or the first shortening for a single wire that's pulled later. And w = 8Pe/L² is only true for a parabola, not for a straight wire ([[tendon810]]).</p>`,
deriv:[{t:"Load balancing by a parabolic cable",open:true,steps:["A parabolic cable with mid-span sag e: y = 4ex(L − x)/L².","Its curvature d²y/dx² = −8e/L² is constant.","A cable under tension P presses on the concrete with w = P × curvature = 8Pe/L², uniformly upward."],res:"w = 8Pe/L²"}],
sim:{name:"prestress",title:"squeeze, then load",cap:"Stresses across a 300 × 600 mm girder (span 10 m): prestress P with eccentricity e, self-weight, and imposed load. Watch the bottom fibre approach zero."},
solved:[
{t:"Stresses in the girder of the canal bridge",level:"main",given:"A rectangle of 300 × 600 mm, 10 m long. The wires pull with P = 1000 kN, e = 150 mm below the middle. Own weight 4.5 kN/m, traffic 10 kN/m.",req:"The stresses at the top and the bottom in the middle of the girder, when it's empty and when it's full.",assume:"No losses yet. Pressure counts as plus.",eq:"f = P/A ± Pe/Z ∓ M/Z",
rows:[["<b>Area and section modulus</b>","300 mm × 600 mm; (300 mm × (600 mm)²)/6","180 000 mm²; 18 × 10<sup>6</sup> mm³"],["<b>Pressing</b> in the middle","(10<sup>6</sup> N)/(180 000 mm²)","5.56 N/mm²"],["<b>Pressing off the middle:</b> more at the bottom, less at the top","(10<sup>6</sup> N × 150 mm)/(18 × 10<sup>6</sup> mm³)","8.33 N/mm²"],["<b>Own weight:</b> its moment and its stress","(4.5 kN/m × (10 m)²)/8 = 56.25 kN·m; (56.25 × 10<sup>6</sup> N·mm)/(18 × 10<sup>6</sup> mm³)","3.13 N/mm²"],["<b>Empty,</b> top and bottom","(5.556 − 8.333 + 3.125) N/mm²; (5.556 + 8.333 − 3.125) N/mm²","0.35 N/mm² and 10.76 N/mm²"],["<b>Traffic:</b> its moment and its stress","(10 kN/m × (10 m)²)/8 = 125 kN·m; (125 × 10<sup>6</sup> N·mm)/(18 × 10<sup>6</sup> mm³)","6.94 N/mm²"],["<b>Full,</b> top and bottom ([[prestress]])","0.35 + 6.94; 10.76 − 6.94","7.29 and 3.82 N/mm²"]],
answer:"Nothing is pulled, neither empty nor full.",meaning:"Later about 20 % of the force is lost. Then the bottom still has 0.8 × 13.89 − 3.13 − 6.94 = 1.04 N/mm² of pressure.",mistakes:"People leave out the own weight when the wires are released. Then the top seems to be pulled with 2.8 N/mm². But the girder lifts itself as soon as it's pressed, so its weight acts from the first moment."},
{t:"How much load does the wire carry?",level:"pre",given:"The same girder. The wire is a parabola with a dip of 150 mm.",req:"The load that it balances.",assume:"The wire pushes evenly along its whole length.",eq:"w = 8Pe/L²",
rows:[["<b>Push upward</b> on each metre ([[tendon810]])","8 × 1000 × 0.15/10²","12 kN/m"]],
answer:"12 kN/m. That's the own weight and three quarters of the traffic.",meaning:"If exactly 12 kN/m lie on the girder, it isn't bent at all. It's only pressed.",mistakes:"People forget to square the span. Then 120 kN/m comes out, ten times too much."},
{t:"What is lost, and why ordinary steel fails",level:"pre",given:"(a) The same girder, pre-tensioned, with E<sub>s</sub> = 200 and E<sub>c</sub> = 35 kN/mm². (b) A bar of ordinary steel stretched to 200 N/mm². Shrinkage and creep shorten the concrete by 0.0008.",req:"(a) The loss when the concrete shortens at once. (b) The stress that stays in the bar.",assume:"(a) f<sub>c</sub> is the stress beside the wire, with the own weight acting.",eq:"Δf = mf<sub>c</sub><br>Δf = E<sub>s</sub>ε",
rows:[["<b>(a) Second moment</b> of the area","(300 mm × (600 mm)³)/12","5.4 × 10<sup>9</sup> mm⁴"],["<b>(a) Stress beside the wire</b> from the pressing and the own weight","pressing: 5.56 N/mm² + (10<sup>6</sup> N × (150 mm)²)/(5.4 × 10<sup>9</sup> mm⁴) = 5.56 + 4.17 = 9.73 N/mm²; own weight: (56.25 × 10<sup>6</sup> N·mm × 150 mm)/(5.4 × 10<sup>9</sup> mm⁴) = 1.56 N/mm²; 9.73 N/mm² − 1.56 N/mm²","8.16 N/mm²"],["<b>(a) Loss:</b> the steel gets as much shorter as the concrete, and it's m times as stiff","m = (200 kN/mm²)/(35 kN/mm²) = 5.71; 5.71 × 8.16 N/mm²","46.6 N/mm²"],["<b>(b) Loss</b> in the bar","200 000 N/mm² × 0.0008","160 N/mm²"],["<b>(b) What stays</b>","200 N/mm² − 160 N/mm²","40 N/mm²"]],
answer:"(a) About 47 N/mm². (b) Only 40 of the 200 N/mm² stay.",meaning:"Very strong steel is stretched to 1000 N/mm² and more. It loses the same 160 and keeps the rest.",mistakes:"People also subtract (a) for a single wire that's pulled later. But while the jack pulls, the concrete is already getting shorter, so nothing is lost afterwards."}],
apply:`<div class="apply">
<p><span class="tag rec">Code</span>Prestressed concrete has its own code, IS 1343. The methods here are the usual ones from class. Look into the code itself for its limits before you design a real girder.</p>
<p><span class="tag rec">Good practice</span>Fill the tubes completely and seal the plates at the ends. Later look for rust stains, and measure whether the girder still bends up as much as before. If it doesn't, force has been lost.</p>
<p><span class="tag acad">Academic simplification</span>You calculate each loss on its own. In reality they act together: when the concrete creeps, the steel relaxes less.</p></div>`,
code:[],
stops:`The girder does not "let the lorry unsqueeze" it; superposition of P/A ± Pe/Z and M/Z is exact for an uncracked linear section, which is why prestressed members can be checked fibre by fibre.`,
practice:[
{level:"basic",q:"Anchorage slip loss occurs in:",o:["Pre-tensioning only","Post-tensioning only","Both","Neither"],a:1,w:"Wedges seat at the anchor."},
{level:"basic",q:"The upward load from a parabolic cable of sag e and force P over span L is:",o:["4Pe/L²","8Pe/L²","Pe/L","8Pe/L"],a:1,w:"Load balancing."},
{level:"pre",q:"High-tensile steel is essential for prestressing because:",o:["It bonds better","Its prestrain is large compared with the strain lost to creep and shrinkage","It is cheaper","It does not relax"],a:1,w:"Example 3(b)."},
{level:"pre",q:"In a pre-tensioned member, the loss due to elastic shortening equals:",o:["m × stress in concrete at the steel level","E<sub>s</sub> × shrinkage strain","μα P","Zero"],a:0,w:"Concrete shortens as the tendon is released."},
{level:"pre",q:"Friction loss in post-tensioning depends on:",o:["Curvature and wobble","Shrinkage","Relaxation","Elastic modulus of concrete"],a:0,w:"P<sub>x</sub> = P<sub>0</sub>e<sup>−(μα + kx)</sup>."},
{level:"main",ar:true,q:"Assertion (A): For no tension under any load, the pressure line in a prestressed beam must remain within the kern. Reason (R): A compressive force within the kern produces stresses of one sign over the whole section.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"Middle third (5.9)."}],
remember:["Stress: f = P/A ± P e/Z ∓ M/Z. Check it when the wires are released and again in daily use.", "A parabolic wire carries w = 8 P e/L² on each metre.", "Lost in both methods: creep, shrinkage and relaxation of the steel. Friction and slip only if the wires are pulled later.", "Friction: P_x = P_0 e^(−(μ α + k x)).", "Only very strong steel keeps its force, because the loss is the same for every steel."],
formulas:[["Fibre stress","f = P/A ± Pe/Z ∓ M/Z"],["Load balancing","w = 8Pe/L²"],["Elastic shortening","Δf = m f_c"],["Friction","P_x = P_0 e^(−(μα + kx))"]],
sources:["PW; RCC; Prestressed Concrete 01–05 (class notes); Prestressed Concrete DPP Q10 (key 40 MPa)","Numbers in qa/act8_checks.py"]
});

NAGAR.q(8,{
t:"Why did the building with the parking floor collapse?",short:"Earthquake-resistant design",
sub:"Ground shaking and response spectrum; zone factor, importance, response reduction; approximate period; base shear and its distribution; irregularities: soft storey, torsion, short column; ductile detailing; masonry bands",
builds:`<a href="#act1-q9">1.9 Vibration</a>, <a href="#act6-q9">6.9 Structural dynamics</a>, <a href="#act8-q5">8.5 Columns</a>`,leads:`14.10 Safety`,
walk:{photo:"a8-softstorey",place:"The bypass road",sk:"softstorey",why:["poor engineering","poor planning"],sees:"A four-storey apartment block on the bypass leans forward over its ground floor, which was left open for parking. In a moderate tremor some years ago, the slender ground-floor columns cracked and kinked; the brick-filled floors above barely cracked at all."},
talk:[
["n","The bypass. The upper floors of an apartment block sit almost intact, tilted, on a crushed ground storey."],
["d","The floors above are fine. Only the bottom gave way."],
["v","Because the bottom was different. The upper floors had brick walls inside the frames: stiff. The ground floor was open for cars: soft. In the shaking, the stiff block above swayed as one piece and all the movement concentrated in the soft storey, in those few slender columns."],
["d","A soft storey. Like a table on thin legs."],
["v","Earthquake forces come from the building's own mass, its stiffness, the soil and the zone. We cannot stop the ground shaking; we can decide where the building yields and make sure it is not the columns. Let's work out the forces, then the detailing."]],
feeling:`<p>An earthquake does not push a building; it moves the ground under it, and the building's inertia resists. The force depends on the building's mass and on how its natural period compares with the ground motion (the response spectrum, 1.9 and 6.9). Designing to remain elastic in a great earthquake is uneconomic; instead the code reduces the force by R and demands ductile detailing so that the building can yield safely, in beams, not in columns.</p>`,
voice:{who:"The open ground floor speaks",text:`<p>They gave the floors above me walls, and gave me only thin columns and cars. When the ground moved, the whole building leaned on me alone. Give me walls or stronger columns, and let the beams bend before I do.</p>`},
theory:`<p>This part is for looking things up. The lesson above shows where each formula comes from.</p>
<h4>Force on the whole building (IS 1893, Part 1, 2016)</h4>
<div class="eq">A<sub>h</sub> = (Z/2)(I/R)(S<sub>a</sub>/g)<br>V<sub>B</sub> = A<sub>h</sub>W<br>Q<sub>i</sub> = V<sub>B</sub>W<sub>i</sub>h<sub>i</sub>²/ΣW<sub>j</sub>h<sub>j</sub>²</div>
<ul class="plain"><li>Z is 0.10, 0.16, 0.24 and 0.36 for the zones II, III, IV and V. It belongs to the strongest earthquake that's expected. The 2 below it brings it down to the one you design for.</li>
<li>I is 1.5 for schools, hospitals and other buildings that are needed afterwards, 1.2 for houses with more than 200 people, and 1.0 for the rest.</li>
<li>R is 3 for an ordinary frame, 5 for a frame with the bars of IS 13920, and 4 for concrete walls with such bars.</li>
<li>V<sub>B</sub> is at least 0.7, 1.1, 1.6 and 2.4 % of the weight in the zones II to V.</li></ul>
<h4>The period and the answer of the building</h4>
<ul class="plain"><li>T<sub>a</sub> = 0.075h<sup>0.75</sup> for a concrete frame without brick walls, 0.085h<sup>0.75</sup> for steel, and 0.09h/√d with brick walls between the columns. Here h is the height and d the length of the building in the direction of the shaking, in metres.</li>
<li>S<sub>a</sub>/g is 2.5 up to T = 0.40 s on rock, 0.55 s on medium soil and 0.67 s on soft soil. After that it's 1.00/T, 1.36/T and 1.67/T. These are the three curves in [[spectrum]].</li></ul>
<h4>The weight and the sway</h4>
<ul class="plain"><li>W is the dead load and a part of the load of people and goods: 25 % if it's up to 3 kN/m², 50 % above. The load of people on the roof doesn't count.</li>
<li>One storey may move sideways by at most 0.004 of its height.</li></ul>
<h4>Shape and bars</h4>
<ul class="plain"><li>Avoid a soft storey ([[softst]]), stiff walls on one side only, short columns, columns that stand on beams, and plans like an L or a T.</li>
<li>Where beams meet a column, the columns together must be at least 1.4 times as strong as the beams.</li>
<li>A column is at least 300 mm wide. The ends of its ties are bent by 135° and go 6φ, at least 65 mm, into the core. Near the joints the ties are close together. The bars overlap only in the middle half of the column.</li></ul>
<p class="trap"><b>Where people slip in the exam.</b> R divides the force and I multiplies it. And Q<sub>i</sub> uses the square of the height, so the roof gets the largest share.</p>`,
sim:{name:"storey",title:"shake the school",cap:"Base shear and its distribution over the floors of a regular RC frame building (IS 1893:2016 equivalent static method, values from the companion guide). Change the zone, importance, R, soil and number of storeys."},
solved:[
{t:"Earthquake forces on the new school",level:"main",given:"Four floors of 3.3 m each, so h = 13.2 m. A concrete frame with the bars of IS 13920, without brick walls. Zone III, medium soil. The three floors weigh 3000 kN each, the roof 2500 kN.",req:"The period, the force on the whole building and on each floor, and how far a storey may move.",assume:"I = 1.5, because it's a school. R = 5 for this kind of frame.",eq:"A<sub>h</sub> = (Z/2)(I/R)(S<sub>a</sub>/g)<br>Q<sub>i</sub> = V<sub>B</sub>W<sub>i</sub>h<sub>i</sub>²/ΣW<sub>j</sub>h<sub>j</sub>²",
rows:[["<b>Period</b>","0.075 × 13.2<sup>0.75</sup>","0.52 s"],["<b>Answer of the building.</b> 0.52 s is less than 0.55 s, so it's on the level part of [[spectrum]]","S<sub>a</sub>/g for medium soil","2.5"],["<b>Share of the weight</b>","(0.16/2) × (1.5/5) × 2.5","0.06"],["<b>Weight</b>","3 × 3000 + 2500","11 500 kN"],["<b>Force on the whole building.</b> At least 1.1 % of the weight, that's 126.5 kN","0.06 × 11 500","690 kN ✓"],["<b>Sum of weight times height squared</b>","3000 × (3.3² + 6.6² + 9.9²) + 2500 × 13.2²","892 980 kN·m²"],["<b>First and second floor</b>","690 × 3000 × 3.3²/892 980; 690 × 3000 × 6.6²/892 980","25.2 and 101.0 kN"],["<b>Third floor and roof</b> ([[storey811]])","690 × 3000 × 9.9²/892 980; 690 × 2500 × 13.2²/892 980","227.2 and 336.6 kN"],["<b>Sway</b> allowed in one storey","0.004 × 3300","13.2 mm"]],
answer:"V<sub>B</sub> = 690 kN. The roof gets 337 kN, nearly half.",meaning:"The school is designed for a sideways force of 6 % of its weight. A strong earthquake brings more. Then the beams yield near their ends, and the building stays standing.",mistakes:"People share the force with h instead of h². Then the roof gets only 254 kN instead of 337, and the top storey is too weak. And they forget the 1.5 for a school."}],
apply:`<div class="apply">
<p><span class="tag mand">Code requires</span>IS 1893 (Part 1) of 2016 gives the forces and IS 13920 of 2016 the bars. A new edition, IS 1893 (Part 1):2025, with a Zone VI along the Himalaya, came out in November 2025. It was withdrawn on 3 March 2026 and the 2016 edition applies again. Check the BIS website before an exam or a real design.</p>
<p><span class="tag rec">Good practice</span>If a ground floor is open, add concrete walls or much stiffer columns there. Don't build half-height walls between columns, because they make the columns short. Leave a gap between two buildings, so that they don't hit each other.</p>
<p><span class="tag acad">Academic simplification</span>This method is for regular buildings that swing to one side as a whole. Tall or irregular buildings also swing in other shapes. For them you need the response spectrum method, which adds up these shapes.</p></div>`,
code:[],
stops:`The ground floor did not "carry the building alone" by choice: storey shear is the same through a storey whatever its stiffness, but drift concentrates where stiffness is least, and the columns there reached their limits first.`,
practice:[
{level:"basic",q:"Zone factor Z for zone IV:",o:["0.10","0.16","0.24","0.36"],a:2,w:"IS 1893:2016."},
{level:"basic",q:"A soft storey is one whose lateral stiffness is:",o:["More than the storey above","Less than the storey above","Equal to the storey below","Zero"],a:1,w:"IS 1893 Table 6."},
{level:"pre",q:"Design horizontal acceleration coefficient for Z = 0.24, I = 1, R = 5, S<sub>a</sub>/g = 2.5:",o:["0.03","0.06","0.12","0.24"],a:1,w:"A<sub>h</sub> = (Z/2) × (I/R) × (S<sub>a</sub>/g) = (0.24/2) × (1/5) × 2.5 = 0.06."},
{level:"pre",q:"The approximate period of a 20 m tall RC moment frame without infill:",o:["0.5 s","0.71 s","1.0 s","1.8 s"],a:1,w:"T = 0.075 h<sup>0.75</sup>, with h in metres: 0.075 × 20<sup>0.75</sup> = 0.709 s."},
{level:"pre",q:"Strong column–weak beam in IS 13920:2016 requires ΣM<sub>c</sub> ≥:",o:["1.0 ΣM<sub>b</sub>","1.2 ΣM<sub>b</sub>","1.4 ΣM<sub>b</sub>","2.0 ΣM<sub>b</sub>"],a:2,w:"Companion guide."},
{level:"main",ar:true,q:"Assertion (A): Buildings are designed for earthquake forces much smaller than the elastic forces of the design earthquake. Reason (R): Ductile structures can dissipate energy through inelastic deformation without collapse.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"The basis of R."}],
remember:["Force on the building: V_B = A_h W with A_h = (Z/2)(I/R)(S_a/g).", "Z is 0.10, 0.16, 0.24 and 0.36 in the zones II to V. I is 1.5 for schools and hospitals. R is 3 for an ordinary frame and 5 for one that can bend without breaking.", "Period of a concrete frame: T_a = 0.075 h^0.75. With brick walls: 0.09 h/√d.", "The force on a floor grows with its weight and with the square of its height.", "A storey may move by 0.004 of its height.", "Avoid soft storeys, short columns and stiff walls on one side only.", "The columns are at least 1.4 times as strong as the beams, and the ties end in hooks of 135°."],
formulas:[["Design coefficient","A_h = (Z/2)(I/R)(S_a/g)"],["Base shear","V_B = A_h W"],["Storey force","Q_i = V_BW_i h_i²/Σ W_j h_j²"],["Period","T_a = 0.075h^0.75"]],
relief:"The market hall's beam is plated and its columns jacketed with close ties; the cinema beam is stitched; the verandahs and the balcony are recast with steel where the tension is; the temple wall stands drained; the tank on the hill holds its water. On the first market morning, without a word, a woman sets out tomatoes under the mended roof, and the stalls fill around her.",
blessing:"Bhagavān Viśvakarmā, maker of all: what is built in right order stands.",
sources:["Companion guide: IS 1893 (Part 1):2016 summary (Tables 3, 5–10), IS 13920:2016 summary","PW; RCC; Miscellaneous 07 (earthquake design) (class notes)","Numbers in qa/act8_checks.py"]
});
