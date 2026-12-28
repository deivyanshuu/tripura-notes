/* Act 11: chapters 11.9–11.11. Numbers: _build/curriculum/qa/act11_checks.py */
NAGAR.q(11,{
t:"Why did the weir's floor blow up from below?",short:"Headworks: weirs, barrages, falls, regulators, cross-drainage works",
sub:"Diversion headworks; weir vs barrage; failure by piping and uplift; Bligh, Lane and Khosla; energy dissipators; canal falls; regulators, outlets and modules; cross-drainage works",
builds:`<a href="#act3-q5">3.5 Seepage, Khosla</a>, <a href="#act10-q10">10.10 Hydraulic jump</a>`,leads:`<a href="#act11-q10">11.10 Gravity dams</a>`,
walk:{place:"The diversion weir",sk:"sandboil",why:["poor engineering"],sees:"Downstream of the old diversion weir, sand boils bubble up through cracks in the floor, and one floor panel has lifted and broken. The floor was too short and thin for the head it held, and its downstream cut-off was too shallow."},
talk:[
["n","Below the weir, little fountains of sand pulse up through the cracked floor."],
["d","The water is coming up through the floor, from below?"],
["v","Water seeps under the weir from the high side to the low side. Along its path it loses head; where it emerges at the toe, if the exit gradient is too steep, it lifts the sand grains (piping, 3.5), and under the floor its pressure pushes up (uplift). A floor too thin to weigh it down cracks."],
["d","So the floor must be long enough and heavy enough."],
["v","And cut-offs deep enough. Bligh first, then Khosla, who did it properly."]],
feeling:`<p>A weir or barrage on a sand foundation holds back a head of water; seepage beneath it follows a path whose length controls the hydraulic gradient. Bligh assumed uniform loss along the creep length; Lane weighted vertical paths more; Khosla solved the flow mathematically and gave exit gradients and uplift pressures at key points. Below the weir, the falling water's energy must be destroyed in a stilling basin (10.10).</p>`,
voice:{who:"The weir floor speaks",text:`<p>The river pushed water under me from the high side, and it came up beneath my thin downstream half with nothing heavy enough to hold me down. My sand ran out through my cracks. Lengthen me, deepen my cut-off, thicken my tail.</p>`},
theory:`<h4>Headworks</h4>
<p>Components: weir or barrage (gated), undersluices, divide wall, fish ladder, canal head regulator, silt excluder or ejector, guide banks. A barrage controls pond level with gates and suits rivers with large floods; a weir raises the level by its crest.</p>
<h4>Seepage theories</h4>
<ul class="plain"><li>Bligh: creep length L = CH (C from 18 for fine sand to 4–6 for boulders/gravel, 12 for coarse sand); hydraulic gradient H/L uniform; floor thickness t = h/(G − 1) at a point with residual head h.</li>
<li>Lane: weighted creep L<sub>w</sub> = (1/3)L<sub>horizontal</sub> + L<sub>vertical</sub>.</li>
<li>Khosla: exit gradient G<sub>E</sub> = (H/d)(1/π√λ), λ = [1 + √(1 + α²)]/2, α = b/d; uplift pressures at key points from curves (φ<sub>E</sub>, φ<sub>C</sub>, φ<sub>D</sub>) with corrections for floor thickness, interference and slope. Safe exit gradients: about 1/4–1/5 (shingle), 1/5–1/6 (coarse sand), 1/6–1/7 (fine sand).</li></ul>
<h4>Dissipators, falls, regulators, CD works</h4>
<p>Energy dissipators: hydraulic jump basins, ski-jump and roller buckets (with sound rock and high tailwater). Canal falls: vertical drop (Sarda), glacis, notch, trapezoidal; meter falls. Regulators control canal flows; outlets and modules: non-modular, semi-modular (flexibility F = (dq/q)/(dQ/Q), the outlet's relative change of discharge over the distributary's; F = 1 is proportional), rigid modules; sensitivity. Cross-drainage works: aqueduct (canal over drain, drain flows freely), siphon aqueduct (drain under pressure), super-passage (drain over canal), canal siphon, level crossing; selection by relative bed levels and flows (thin PW coverage for falls and CD works: standard concepts).</p>
<p class="trap"><b>Exam traps.</b> Bligh ignores the different effect of vertical cut-offs; Khosla shows that a downstream cut-off is essential to reduce the exit gradient. Exit gradient increases with H and decreases with d.</p>`,
sim:{name:"flownet",title:"lengthen the floor, deepen the cut-off",cap:"Khosla's exit gradient for a floor of length b with a downstream cut-off of depth d under head H (the drawing from 3.5)."},
solved:[
{t:"Checking the weir floor",level:"main",given:"Head 4 m; floor length 30 m; downstream cut-off 3 m deep; coarse sand (safe exit gradient 1/6; Bligh C = 12).",req:"Bligh creep length needed; Khosla exit gradient; the λ needed for safety.",assume:"Khosla's single-cutoff solution.",eq:"G<sub>E</sub> = (H/d)/(π√λ)",rows:[["Bligh L required","12 × 4","48 m (floor 30 + 2 × 3 = 36 m: too short)"],["α, λ","30/3; [1 + √101]/2","10; 5.525"],["G<sub>E</sub>","(4/3)/(π × 2.351)","0.181 > 1/6 = 0.167 ✗"],["λ needed","[(4/3)/(π/6)]²","6.49 → lengthen b or deepen d"]],answer:"Both methods say the floor is inadequate: exit gradient 0.18 against a safe 0.17.",meaning:"Deepening the downstream cut-off is the most effective fix (G<sub>E</sub> ∝ 1/d), with a thicker floor where uplift is high.",mistakes:"Relying on a long floor without a downstream cut-off."}],
apply:`<div class="apply">
<p><span class="tag rec">Good practice</span>Design permeable-foundation weirs by Khosla's method with model studies for large barrages; inverted filters and launching aprons downstream.</p>
<p><span class="tag acad">Academic simplification</span>Homogeneous isotropic foundation; layered soils change the seepage pattern.</p></div>`,
code:[],
stops:`The water "came up" because the residual head at the toe exceeded what the soil's submerged weight could resist (i<sub>c</sub> ≈ 1, 3.5).`,
practice:[
{level:"basic",q:"In Bligh's theory, the hydraulic gradient along the creep length is:",o:["Zero","Uniform","Highest at the toe","Highest at the heel"],a:1,w:"Simplification."},
{level:"basic",q:"A barrage differs from a weir mainly in having:",o:["No floor","Gates controlling the pond level","No undersluices","A higher crest only"],a:1,w:"Gated."},
{level:"pre",q:"Khosla's exit gradient decreases most effectively by:",o:["Raising the crest","Deepening the downstream cut-off","Shortening the floor","Removing the upstream cut-off"],a:1,w:"G<sub>E</sub> ∝ 1/d."},
{level:"pre",q:"Lane's weighted creep counts horizontal creep as:",o:["Full","One-third","Double","Zero"],a:1,w:"Vertical paths resist more."},
{level:"pre",q:"A cross-drainage work in which the drain passes over the canal is a:",o:["Aqueduct","Siphon aqueduct","Super-passage","Level crossing"],a:2,w:"Canal below."},
{level:"main",ar:true,q:"Assertion (A): A downstream cut-off is essential under a weir on sand. Reason (R): It lengthens the seepage path near the exit and reduces the exit gradient.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"Piping prevention."}],
remember:["Bligh L = CH; t = h/(G − 1).","Lane: L_w = L_h/3 + L_v.","Khosla G_E = (H/d)/(π√λ), λ = [1 + √(1 + α²)]/2.","Safe G_E ≈ 1/5–1/7 by soil.","CD works: aqueduct, siphon aqueduct, super-passage, canal siphon, level crossing."],
formulas:[["Bligh","L = CH"],["Floor thickness","t = h/(G − 1)"],["Khosla exit gradient","G_E = (H/d)/(π√λ)"]],
sources:["PW; Irrigation; Theory of Seepage (class notes, DPP); falls and CD works: thin PW coverage","Numbers in qa/act11_checks.py"]
});

NAGAR.q(11,{
t:"Is the old dam up the valley safe?",short:"Gravity dams",
sub:"Dam types; forces: water, uplift, silt, waves, earthquake, self-weight; load combinations; modes of failure; elementary profile; low and high dams, limiting height; galleries and joints; spillways and energy dissipation",
builds:`<a href="#act5-q9">5.9 Middle third</a>, <a href="#act1-q4">1.4 Friction</a>`,leads:`14 Safety`,
walk:{photo:"a11-damseep",place:"The old masonry dam up the valley",sk:"tankleak",why:["poor engineering","climate change"],sees:"The old masonry dam up the valley weeps along a horizontal joint near its base; its drainage gallery is choked; the bigger floods of recent years have overtopped its spillway twice. The town below sleeps in its shadow."},
talk:[
["n","The dam's downstream face, dark with seepage along one joint. Below, the town's roofs."],
["d","If this goes, the town goes."],
["v","A gravity dam holds back the water by its own weight. Water pushes it sideways and, seeping under it, lifts it. If the resultant of all forces leaves the middle third of the base, the heel cracks in tension, water enters the crack, uplift grows, and it can slide or tip. Drains under the dam cut the uplift; that is why the choked gallery matters."],
["d","So its safety is in its weight, its shape and its drains."],
["v","Let's find the shape it needs."]],
feeling:`<p>A gravity dam's weight resists overturning and sliding; its triangular profile follows the triangular water pressure. Uplift from seepage under the base reduces its effective weight and must be relieved by drains. The elementary profile is the triangle that keeps the resultant at the middle-third edge when full, with no tension at the heel.</p>`,
voice:{who:"The old dam speaks",text:`<p>I have held this valley's water for sixty years by my weight alone. Water creeps beneath me and pushes up, and my drains are choked. The floods have come over my crest twice. Open my drains, raise my spillway, and I will hold.</p>`},
theory:`<h4>Forces</h4>
<ul class="plain"><li>Water pressure ½γ<sub>w</sub>H² at H/3; vertical water on an inclined upstream face; tailwater.</li>
<li>Uplift: triangular from γ<sub>w</sub>H at the heel to tailwater at the toe, reduced to about a third of the difference beyond the drainage line where drains work.</li>
<li>Silt pressure (K<sub>a</sub>γ′h²/2), wave pressure (Molitor–Stevenson wave height), ice, earthquake (horizontal and vertical inertia, Westergaard's hydrodynamic pressure).</li></ul>
<h4>Failure modes</h4>
<p>Overturning (FS about 1.5), sliding (factor μΣV/ΣH at least about 1, i.e. ΣH/ΣV kept below μ ≈ 0.65–0.75; or shear–friction factor (μΣV + qBc)/ΣH ≥ about 3–5), compression (crushing at the toe), tension (no tension at the heel: resultant in the middle third).</p>
<h4>Elementary profile</h4>
<div class="eq">No tension (with uplift c): B = H/√(S<sub>c</sub> − c)<br>sliding: B = H/[μ(S<sub>c</sub> − c)]<br>limiting height H = f/[γ<sub>w</sub>(S<sub>c</sub> + 1)]</div>
<p>Low dam: H below the limiting height (elementary profile governs); high dam: above it (the faces flare to keep stresses within the allowable). Practical profile adds a top width (≈ 14 % of H) and freeboard. Galleries for drainage, inspection and grouting; transverse contraction joints; ogee spillways shaped to the nappe, with stilling basins or buckets below (10.10).</p>
<p class="trap"><b>Exam traps.</b> c = 1 for full uplift (B = H/√(S<sub>c</sub> − 1)); c = 0 without uplift. The sliding criterion usually needs a wider base than the no-tension one.</p>`,
deriv:[{t:"Elementary profile base width",open:true,steps:["Triangle height H, base B, vertical upstream face: W = ½γ<sub>w</sub>S<sub>c</sub>BH at B/3 from the heel; water P = ½γ<sub>w</sub>H² at H/3; uplift U = ½cγ<sub>w</sub>HB at B/3 from the heel.","No tension at the heel: the resultant passes through the downstream middle-third point (B/3 from the toe).","Moments about that point: P·H/3 = (W − U)·B/3 → H² = B²(S<sub>c</sub> − c)."],res:"B = H/√(S_c − c)"}],
sim:{name:"dam",title:"keep the resultant in the middle third",cap:"Triangular gravity dam 60 m high with full reservoir. Change the base width, the specific gravity and the uplift factor; see where the resultant cuts the base."},
solved:[
{t:"The profile the old dam needs",level:"main",given:"Height 60 m; masonry S<sub>c</sub> = 2.4; μ = 0.7; allowable compressive stress 3000 kPa.",req:"Base width without and with full uplift; for sliding; limiting height; check the resultant.",assume:"Elementary triangle, vertical upstream face, reservoir full to the top, no tailwater.",eq:"B = H/√(S<sub>c</sub> − c)",rows:[["No uplift","60/√2.4","38.7 m"],["Full uplift (c = 1)","60/√1.4","50.7 m"],["Sliding (c = 1)","60/(0.7 × 1.4)","61.2 m (governs)"],["Limiting height","3000/(9.81 × 3.4)","89.9 m: a low dam"],["Check (B = 50.7 m): W, P, U","½ × 50.7 × 60 × 2.4 × 9.81; ½ × 9.81 × 60²; ½ × 9.81 × 60 × 50.7","35 817; 17 658; 14 924 kN/m"],["Resultant from the toe","[(W − U)(2B/3) − P(H/3)]/(W − U) = 33.8 − 17 658 × 20/20 893","16.9 m = B/3 ✓ exactly at the middle-third edge"]],answer:"With uplift, the base must be about 51 m for no tension and 61 m for sliding by friction alone; drains that cut uplift allow a slimmer, safer dam.",meaning:"The old dam's choked drains are effectively raising c: they must be reopened, and its spillway capacity raised for today's floods.",mistakes:"Taking moments about the heel with toe distances."}],
apply:`<div class="apply">
<p><span class="tag rec">Good practice</span>Dam safety surveillance: piezometers, drains, seepage measurements, regular inspection; reassessment of the design flood (PMF) as records lengthen; India's Dam Safety Act 2021 sets the framework (named; its text is not on disk).</p>
<p><span class="tag acad">Academic simplification</span>Rigid-body stability with linear base pressure; high dams need stress analysis (finite elements).</p></div>`,
code:[],
stops:`The dam holds by statics, not endurance: uplift reduces its effective weight, which is why the choked drains are as dangerous as a crack.`,
practice:[
{level:"basic",q:"Base width of an elementary profile with no uplift:",o:["H/S<sub>c</sub>","H/√S<sub>c</sub>","H√S<sub>c</sub>","H/(S<sub>c</sub> − 1)"],a:1,w:"c = 0."},
{level:"basic",q:"No tension at the heel requires the resultant to lie:",o:["At the heel","Within the middle third","At the toe","Outside the base"],a:1,w:"5.9."},
{level:"pre",q:"Limiting height of a low gravity dam with f = 3000 kPa, S<sub>c</sub> = 2.4:",o:["60 m","90 m","120 m","150 m"],a:1,w:"3000/(9.81 × 3.4)."},
{level:"pre",q:"Drainage galleries reduce:",o:["Water pressure","Uplift","Self-weight","Silt pressure"],a:1,w:"Relief drains."},
{level:"pre",q:"Westergaard's method gives:",o:["Wave height","Hydrodynamic pressure during earthquakes","Silt pressure","Uplift"],a:1,w:"Seismic."},
{level:"main",ar:true,q:"Assertion (A): A high gravity dam has flared faces near the base. Reason (R): Above the limiting height, the elementary profile would exceed the allowable compressive stress.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"Low vs high dams."}],
remember:["B = H/√(S_c − c) (no tension); B = H/[μ(S_c − c)] (sliding).","H_lim = f/[γ_w(S_c + 1)].","Uplift triangular; drains cut it.","Middle third: no tension.","Top width ≈ 0.14H in practical profiles."],
formulas:[["No tension","B = H/√(S_c − c)"],["Sliding","B = H/[μ(S_c − c)]"],["Limiting height","H = f/[γ_w(S_c + 1)]"],["Water force","P = ½ γ_w H²"]],
sources:["PW; Irrigation; Design of Gravity Dam 01–05 (class notes); Gravity Dam and Seepage DPP","Numbers in qa/act11_checks.py"]
});

NAGAR.q(11,{
t:"How do we make peace with the river?",short:"River morphology and training",
sub:"River stages and forms: meandering, braiding; Lacey's regime of rivers; rivers at bridges and weirs; training works: guide banks, groynes, levees, pitching, cut-offs; scour depth",
builds:`<a href="#act11-q8">11.8 Regime theory</a>, <a href="#act10-q3">10.3 Pier scour</a>`,leads:`13 Bridges, Finale`,
walk:{photo:"a11-bank",place:"The outer bend above the town",sk:"bend",why:["climate change","poor planning"],sees:"At the river's outer bend above the town, the bank is a raw cliff of earth; trees lean over the water, and the old road along the bank has fallen in. Each flood the bend moves a few metres closer to the first houses."},
talk:[
["n","The outer bend. A tree topples slowly into the brown water as they watch."],
["d","The river is eating the bank, Prabhu. Can we stop it?"],
["v","Not stop it; guide it. A river in alluvium meanders: the outer bank erodes, the inner builds a bar. Walls built against it fail; works that steer the current away from the bank succeed. The river must keep room to flood."],
["d","Then the training is a conversation, not a fight."],
["v","That is the whole of this act. Let's work out how deep it will scour at the bridge."]],
feeling:`<p>Alluvial rivers adjust their width, depth, slope and planform to carry their water and sediment: meandering in fine sediment and gentle slopes, braiding in coarse sediment and steep slopes. Training works (guide banks, groynes, revetments, levees) steer the flow and protect banks. Scour at bends and at piers must be estimated for foundations (7.3).</p>`,
voice:{who:"The river speaks",text:`<p>I took the old road, and the house of the family who lived by the bend. I do not hate you. I am carrying the hills to the sea, and I must swing to do it. Guide me gently, leave me my floodplain, and I will pass you by.</p>`},
theory:`<h4>River behaviour</h4>
<p>Stages: youthful (incised, steep), mature (meandering, floodplain), old (sluggish, wide meanders), deltaic (distributaries). Meandering (sinuosity &gt; 1.5), braided (multiple channels around bars), straight (rare). Lacey's regime for rivers: P = 4.75√Q (regime width), normal scour depth R = 0.473(Q/f)<sup>1/3</sup>.</p>
<h4>Training works</h4>
<ul class="plain"><li>Guide banks (Bell's bunds) confine a river to a waterway at a bridge or barrage.</li>
<li>Groynes (spurs): attracting, deflecting, repelling (pointing upstream); permeable groynes encourage silting.</li>
<li>Levees (embankments) with adequate freeboard and setback; marginal bunds.</li>
<li>Bank revetment and pitching with launching aprons (stone that falls into the scour hole and armours it).</li>
<li>Cut-offs (artificial) to shorten loops; pitched islands; dredging.</li></ul>
<h4>Scour</h4>
<p>Normal scour R (Lacey); maximum scour at a straight reach about 1.25R, at moderate bends 1.5R, severe bends 1.75R, right-angle bends and noses of guide banks or piers about 2R. Foundations (wells, piles, 7.3) go below the maximum scour level plus a grip length.</p>
<p class="trap"><b>Exam traps.</b> Repelling groynes point upstream. Normal scour depth is measured below the high flood level. Levees alone raise flood levels downstream and can fail catastrophically.</p>`,
solved:[
{t:"Scour at the new bridge",level:"main",given:"Design flood 3000 m³/s; silt factor f = 1.0.",req:"Lacey regime width, normal scour depth, and depth to plan the pier foundations at a bend.",assume:"Lacey regime; bend factor 2.",eq:"P = 4.75√Q<br>R = 0.473(Q/f)<sup>1/3</sup>",rows:[["Regime width","4.75√3000","260 m"],["R","0.473 × 3000<sup>1/3</sup>","6.82 m below HFL"],["Maximum scour (×2 at a bend or pier nose)","2 × 6.82","13.6 m below HFL"]],answer:"Waterway about 260 m; plan the well foundations below about 13.6 m under HFL, plus a grip length.",meaning:"The jetty piles of 7.3 failed for want of exactly this calculation.",mistakes:"Measuring scour depth from the bed instead of HFL."}],
apply:`<div class="apply">
<p><span class="tag rec">Good practice</span>River training by model study (10.5); protect banks with stone and geotextile revetments with launching aprons; keep setback distances and floodplain zoning; upstream catchment treatment.</p>
<p><span class="tag acad">Academic simplification</span>Lacey's relations are for alluvial rivers in regime; gravel and rock rivers behave differently.</p></div>`,
code:[],
stops:`The river has no hatred and no peace: it adjusts its shape to carry its water and sediment. Training works change the forces at the bank, not the river's nature.`,
practice:[
{level:"basic",q:"Groynes that point upstream are:",o:["Attracting","Deflecting","Repelling","Sloping"],a:2,w:"Push the current away."},
{level:"basic",q:"Lacey's normal scour depth R =",o:["0.473(Q/f)<sup>1/3</sup>","4.75√Q","1.76√d","1.35(q²/f)<sup>1/3</sup>"],a:0,w:"For a wide channel, R = 1.35(q²/f)<sup>1/3</sup>."},
{level:"pre",q:"Braiding is favoured by:",o:["Fine sediment, gentle slope","Coarse sediment, steep slope, variable flow","Lined channels","Deep narrow rivers"],a:1,w:"Excess sediment load."},
{level:"pre",q:"Maximum scour at a right-angled bend is about:",o:["1.25R","1.5R","1.75R","2R"],a:3,w:"Severe."},
{level:"pre",q:"Guide banks at a bridge are used to:",o:["Raise HFL","Confine the river to the bridge waterway","Store water","Reduce velocity to zero"],a:1,w:"Bell's bunds."},
{level:"main",ar:true,q:"Assertion (A): Confining a river entirely between high levees can increase flood risk downstream. Reason (R): Loss of floodplain storage raises downstream peaks and levels.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"Routing (11.4)."}],
remember:["Meandering vs braiding.","Lacey regime width P = 4.75√Q; R = 0.473(Q/f)^1/3.","Scour 1.25R–2R by location.","Guide banks, groynes (repelling point upstream), levees, revetments, cut-offs.","Foundations below max scour + grip."],
formulas:[["Regime width","P = 4.75√Q"],["Normal scour","R = 0.473(Q/f)^1/3"],["Wide-river scour","R = 1.35(q²/f)^1/3"]],
relief:"The rain gauges on the hills are read again each morning; the bazaar has a pond once more; the canal is lined and drained; the weir has a deep cut-off and a thicker floor; the old dam's drains run clear; stone spurs turn the river from the bend. In the first green season, without a word, a farmer opens a field gate and lets measured water in.",
blessing:"Indra, who brings the rain, and Gaṅgā, who carries it: what is measured is shared.",
sources:["PW; Irrigation (river training, thin coverage); NHT (guide banks)","Numbers in qa/act11_checks.py"]
});
