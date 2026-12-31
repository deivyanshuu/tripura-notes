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
theory:`<p>This part is for looking things up. The lesson above goes through one broken weir.</p>
<h4>The path of the water ([[weirseep]])</h4>
<ul class="plain"><li>Bligh: path L = CH, along the floor and both sides of each cut-off. C is 12 for coarse and 15 to 18 for fine sand.</li>
<li>Lane: a third of the level path + the whole upright path.</li>
<li>Khosla: G<sub>E</sub> = (H/d)/(π√λ), λ = [1 + √(1 + α²)]/2, α = b/d. Safe are about 1/4 to 1/5 for shingle, 1/5 to 1/6 for coarse and 1/6 to 1/7 for fine sand.</li>
<li>Khosla's push at the points E, D and C ([[khosla119]]) is then corrected for the thickness of the floor, for a second cut-off and for a slope.</li>
<li>Floor: t = h/(G − 1), a third more in practice.</li></ul>
<h4>The parts of the headworks ([[head119]])</h4>
<p>Weir or barrage, undersluices, divide wall, fish ladder, gates of the canal, silt excluder and ejector, guide banks. A barrage holds the water with gates, a weir with its wall.</p>
<h4>Further down the canal</h4>
<ul class="plain"><li>The energy is killed by a hydraulic jump, or by a bucket that throws the water into the air.</li>
<li>Falls, outlets and crossings stand in chapter 11.8. Flexibility F = (dq/q)/(dQ/Q), q being the flow of the outlet and Q that of the canal.</li></ul>
<p class="trap"><b>Where people slip in the exam.</b> Bligh counts each cut-off twice. Khosla's d is the last cut-off, and without it the gradient is endless. And in t = h/(G − 1) the h is measured above the top of the floor.</p>`,
sim:{name:"flownet",title:"lengthen the floor, deepen the cut-off",cap:"Khosla's exit gradient for a floor of length b with a downstream cut-off of depth d under head H (the drawing from 3.5)."},
solved:[
{t:"Is the floor of the weir long enough?",level:"main",given:"H = 4 m, floor 30 m, cut-off at the end 3 m deep. Coarse sand: C = 12, safe gradient 1/6.",req:"Bligh's path, Khosla's gradient, and what helps.",assume:"One cut-off, at the end.",eq:"L = CH<br>G<sub>E</sub> = (H/d)/(π√λ)<br>λ = [1 + √(1 + α²)]/2",
rows:[["<b>Path that's needed</b> (Bligh)","12 × 4 m","48 m"],["<b>Path that's there</b> ([[weirseep]])","30 + 2 × 3","36 m, too short ✗"],["<b>α and λ</b>","30/3 = 10; [1 + √(1 + 10²)]/2","5.525"],["<b>Gradient at the exit</b> (Khosla)","(4/3)/(π × √5.525)","0.181"],["<b>Is it safe?</b>","0.181 > 1/6 = 0.167","✗"],["<b>With a cut-off of 3.6 m:</b> α = 8.33, λ = 4.70","(4/3.6)/(π × √4.70)","0.163 ✓"]],
answer:"Too short after both. With a cut-off of 3.6 m the gradient is safe.",meaning:"Only 0.6 m more of wall do as much as 7 m more of floor.",mistakes:"People make the floor longer and longer. Without a cut-off at the end the sand still boils."}],
apply:`<div class="apply">
<p><span class="tag rec">Good practice</span>Calculate with Khosla, and try a large barrage in a model first. Behind the floor put layers of sand and gravel that hold the grains but let water out, and loose stones after them.</p>
<p><span class="tag acad">Academic simplification</span>All this is for the same sand everywhere. A layer of clay changes the way of the water.</p></div>`,
code:[],
stops:`The water "came up" because the residual head at the toe exceeded what the soil's submerged weight could resist (i<sub>c</sub> ≈ 1, 3.5).`,
practice:[
{level:"basic",q:"In Bligh's theory, the hydraulic gradient along the creep length is:",o:["Zero","Uniform","Highest at the toe","Highest at the heel"],a:1,w:"Simplification."},
{level:"basic",q:"A barrage differs from a weir mainly in having:",o:["No floor","Gates controlling the pond level","No undersluices","A higher crest only"],a:1,w:"Gated."},
{level:"pre",q:"Khosla's exit gradient decreases most effectively by:",o:["Raising the crest","Deepening the downstream cut-off","Shortening the floor","Removing the upstream cut-off"],a:1,w:"G<sub>E</sub> ∝ 1/d."},
{level:"pre",q:"Lane's weighted creep counts horizontal creep as:",o:["Full","One-third","Double","Zero"],a:1,w:"Vertical paths resist more."},
{level:"pre",q:"A cross-drainage work in which the drain passes over the canal is a:",o:["Aqueduct","Siphon aqueduct","Super-passage","Level crossing"],a:2,w:"Canal below."},
{level:"main",ar:true,q:"Assertion (A): A downstream cut-off is essential under a weir on sand. Reason (R): It lengthens the seepage path near the exit and reduces the exit gradient.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"Piping prevention."}],
remember:["Bligh: path L = C H, each cut-off counts twice.", "Lane: a third of the level path + all of the upright path.", "Khosla: G_E = (H/d)/(π √λ), λ = [1 + √(1 + α²)]/2, α = b/d. Safe about 1/5 to 1/7.", "Floor: t = h/(G − 1).", "There must always be a cut-off at the downstream end."],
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
theory:`<p>This part is for looking things up. The lesson above goes through the forces of one whole dam.</p>
<h4>Forces ([[damforces]])</h4>
<ul class="plain"><li>Water: ½γ<sub>w</sub>H², at H/3 above the base. On a slanted face also its weight.</li>
<li>Uplift: γ<sub>w</sub>H at the heel, down to the water at the toe. At the drains only a third of the difference is left.</li>
<li>Silt ½K<sub>a</sub>γ′h², waves (Molitor), ice, earthquake on the dam and on the water.</li></ul>
<h4>How it can fail ([[damfails]])</h4>
<ul class="plain"><li>Tipping: holding/tipping moments at least 1.5.</li>
<li>Sliding: μΣV/ΣH at least 1. With the grip q of the rock: (μΣV + qB)/ΣH at least 3 to 5.</li>
<li>Crushing at the toe, and cracks at the heel. No pull at the heel means that the forces meet the base in the middle third.</li></ul>
<h4>The simple triangle</h4>
<div class="eq">no pull: B = H/√(S<sub>c</sub> − c)<br>no sliding: B = H/[μ(S<sub>c</sub> − c)]<br>greatest height: H = f/[γ<sub>w</sub>(S<sub>c</sub> + 1)]</div>
<p>S<sub>c</sub> is how many times heavier the stone is than water, c the share of the uplift. Below the greatest height it's a low dam. A real dam also has a road on top, about 0.14H wide, freeboard, and tunnels inside for drains, looking and grouting.</p>
<p class="trap"><b>Where people slip in the exam.</b> c = 1 is full uplift, c = 0 none. Sliding by friction alone usually needs the widest base. And the greatest height is calculated without uplift.</p>`,
deriv:[{t:"Elementary profile base width",open:true,steps:["Triangle height H, base B, vertical upstream face: W = ½γ<sub>w</sub>S<sub>c</sub>BH at B/3 from the heel; water P = ½γ<sub>w</sub>H² at H/3; uplift U = ½cγ<sub>w</sub>HB at B/3 from the heel.","No tension at the heel: the resultant passes through the downstream middle-third point (B/3 from the toe).","Moments about that point: P·H/3 = (W − U)·B/3 → H² = B²(S<sub>c</sub> − c)."],res:"B = H/√(S_c − c)"}],
sim:{name:"dam",title:"keep the resultant in the middle third",cap:"Triangular gravity dam 60 m high with full reservoir. Change the base width, the specific gravity and the uplift factor; see where the resultant cuts the base."},
solved:[
{t:"The shape that the old dam needs",level:"main",given:"60 m high, S<sub>c</sub> = 2.4, μ = 0.7, the stone may have 3000 kN/m².",req:"The width without and with uplift, for sliding, and the greatest height. Then check where the forces meet the base.",assume:"A triangle, full lake, no water behind the dam.",eq:"B = H/√(S<sub>c</sub> − c)<br>B = H/[μ(S<sub>c</sub> − c)]<br>H = f/[γ<sub>w</sub>(S<sub>c</sub> + 1)]",
rows:[["<b>No uplift</b>","(60 m)/√2.4","38.7 m"],["<b>Full uplift</b>","(60 m)/√(2.4 − 1)","50.7 m"],["<b>Against sliding</b>","(60 m)/(0.7 × 1.4)","61.2 m"],["<b>Greatest height</b>","(3000 kN/m²)/(9.81 kN/m³ × 3.4)","89.9 m, more than 60 m: a low dam"],["<b>Weight,</b> with B = 50.7 m","½ × 50.7 m × 60 m × 2.4 × 9.81 kN/m³, for 1 m of the dam","35 810 kN"],["<b>Uplift</b>","½ × 9.81 kN/m³ × 60 m × 50.7 m, for 1 m of the dam","14 921 kN"],["<b>Push of the lake</b> ([[damforces]])","½ × 9.81 × 60²","17 658 kN"],["<b>Where they meet the base,</b> from the toe","(2/3) × 50.7 − 17 658 × 20/(35 810 − 14 921)","16.9 m"],["<b>Middle third</b>","50.7/3","16.9 m ✓ just at its edge"]],
answer:"50.7 m so that no crack opens, 61.2 m if only friction holds it.",meaning:"If the drains work perfectly, 38.7 m are enough. If they're blocked, it needs 12 m more.",mistakes:"People leave out the uplift, because you can't see it. It takes 40 % of the weight away."}],
apply:`<div class="apply">
<p><span class="tag rec">Good practice</span>Measure the water under the dam and what comes out of the drains, and walk through its tunnels regularly. Check the flood again when more years are measured. In India the Dam Safety Act of 2021 asks for all this.</p>
<p><span class="tag acad">Academic simplification</span>We took the dam as one stiff block. A high dam is calculated in small pieces with a computer.</p></div>`,
code:[],
stops:`The dam holds by statics, not endurance: uplift reduces its effective weight, which is why the choked drains are as dangerous as a crack.`,
practice:[
{level:"basic",q:"Base width of an elementary profile with no uplift:",o:["H/S<sub>c</sub>","H/√S<sub>c</sub>","H√S<sub>c</sub>","H/(S<sub>c</sub> − 1)"],a:1,w:"c = 0."},
{level:"basic",q:"No tension at the heel requires the resultant to lie:",o:["At the heel","Within the middle third","At the toe","Outside the base"],a:1,w:"5.9."},
{level:"pre",q:"Limiting height of a low gravity dam with f = 3000 kPa, S<sub>c</sub> = 2.4:",o:["60 m","90 m","120 m","150 m"],a:1,w:"H = f/[γ<sub>w</sub>(S<sub>c</sub> + 1)] = (3000 kN/m²)/(9.81 kN/m³ × 3.4) = 89.9 m."},
{level:"pre",q:"Drainage galleries reduce:",o:["Water pressure","Uplift","Self-weight","Silt pressure"],a:1,w:"Relief drains."},
{level:"pre",q:"Westergaard's method gives:",o:["Wave height","Hydrodynamic pressure during earthquakes","Silt pressure","Uplift"],a:1,w:"Seismic."},
{level:"main",ar:true,q:"Assertion (A): A high gravity dam has flared faces near the base. Reason (R): Above the limiting height, the elementary profile would exceed the allowable compressive stress.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"Low vs high dams."}],
remember:["Water: ½ γ_w H² at H/3. Uplift: from γ_w H at the heel to the toe, less with drains.", "No pull at the heel: forces in the middle third, e ≤ B/6.", "B = H/√(S_c − c), against sliding B = H/[μ (S_c − c)].", "Greatest height H = f/[γ_w (S_c + 1)].", "Tipping at least 1.5, sliding by friction at least 1."],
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
theory:`<p>This part is for looking things up. The lesson above explains why the river does it.</p>
<h4>What rivers do</h4>
<p>Young rivers in the hills are steep and dig down. In the plain they wind (meander), and at the sea they split up in a delta. A braided river has many channels between sand banks. If the way along the river is more than 1.5 times the straight way, it's called meandering.</p>
<h4>Guiding it</h4>
<ul class="plain"><li>Guide banks lead it through a bridge or a barrage.</li>
<li>Groynes: upstream they push the river away, downstream they pull it to their side.</li>
<li>Levees hold back floods, best far from the river.</li>
<li>Stones on the bank, with loose stones at the foot that sink into the hole.</li>
<li>Cut-offs make a loop shorter.</li></ul>
<h4>How wide and how deep? ([[scour1111]])</h4>
<ul class="plain"><li>Width P = 4.75√Q. Depth R = 0.473(Q/f)<sup>1/3</sup> below the highest flood level.</li>
<li>In a narrower opening R = 1.35(q²/f)<sup>1/3</sup>, q being the flow on each metre.</li>
<li>It digs deeper: 1.25R in a straight stretch, 1.5R in a bend, 1.75R in a sharp bend, 2R at a pier or the head of a bank.</li></ul>
<p class="trap"><b>Where people slip in the exam.</b> The depth is measured from the highest flood level, not from the bed. And a groyne that pushes the river away points upstream.</p>`,
solved:[
{t:"The bridge and its foundation",level:"main",given:"A flood of 3000 m³/s, silt factor f = 1.0.",req:"The width, the depth and how deep the foundation must go at a pier.",assume:"Lacey. Twice the depth at a pier, and a third more to hold on to.",eq:"P = 4.75√Q<br>R = 0.473(Q/f)<sup>1/3</sup>",
rows:[["<b>Width</b>","4.75 × √3000","260 m"],["<b>Depth in a straight stretch</b>","0.473 × (3000/1.0)<sup>1/3</sup>","6.82 m"],["<b>Depth at the pier</b> ([[scour1111]])","2 × 6.82","13.6 m"],["<b>Foundation</b>","13.6 + 13.6/3","18.2 m, all below the highest flood level"]],
answer:"260 m wide. The foundation goes to 18.2 m below the highest flood level.",meaning:"The jetty of chapter 7.3 stood on piles that were too short for just this hole.",mistakes:"People measure from the bed. In a flood the bed isn't there any more."}],
apply:`<div class="apply">
<p><span class="tag rec">Good practice</span>Try the groynes in a model first (chapter 10.5). Protect the bank with stones on a cloth that holds the sand, and lay loose stones at its foot. Build houses away from the river. And look after the hills above.</p>
<p><span class="tag acad">Academic simplification</span>Lacey's rules are for rivers in their own soft soil. In gravel or rock they don't fit.</p></div>`,
code:[],
stops:`The river has no hatred and no peace: it adjusts its shape to carry its water and sediment. Training works change the forces at the bank, not the river's nature.`,
practice:[
{level:"basic",q:"Groynes that point upstream are:",o:["Attracting","Deflecting","Repelling","Sloping"],a:2,w:"Push the current away."},
{level:"basic",q:"Lacey's normal scour depth R =",o:["0.473(Q/f)<sup>1/3</sup>","4.75√Q","1.76√d","1.35(q²/f)<sup>1/3</sup>"],a:0,w:"For a wide channel, R = 1.35(q²/f)<sup>1/3</sup>."},
{level:"pre",q:"Braiding is favoured by:",o:["Fine sediment, gentle slope","Coarse sediment, steep slope, variable flow","Lined channels","Deep narrow rivers"],a:1,w:"Excess sediment load."},
{level:"pre",q:"Maximum scour at a right-angled bend is about:",o:["1.25R","1.5R","1.75R","2R"],a:3,w:"Severe."},
{level:"pre",q:"Guide banks at a bridge are used to:",o:["Raise HFL","Confine the river to the bridge waterway","Store water","Reduce velocity to zero"],a:1,w:"Bell's bunds."},
{level:"main",ar:true,q:"Assertion (A): Confining a river entirely between high levees can increase flood risk downstream. Reason (R): Loss of floodplain storage raises downstream peaks and levels.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"Routing (11.4)."}],
remember:["Meandering: one winding channel. Braided: many channels between sand banks.", "Width P = 4.75 √Q, depth R = 0.473 (Q/f)^(1/3).", "It digs 1.25 R in a straight stretch and 2 R at a pier, below the highest flood level.", "A groyne that points upstream pushes the river away.", "The foundation goes below the hole, by a third of its depth."],
formulas:[["Regime width","P = 4.75√Q"],["Normal scour","R = 0.473(Q/f)^1/3"],["Wide-river scour","R = 1.35(q²/f)^1/3"]],
relief:"The rain gauges on the hills are read again each morning; the bazaar has a pond once more; the canal is lined and drained; the weir has a deep cut-off and a thicker floor; the old dam's drains run clear; stone spurs turn the river from the bend. In the first green season, without a word, a farmer opens a field gate and lets measured water in.",
blessing:"Indra, who brings the rain, and Gaṅgā, who carries it: what is measured is shared.",
sources:["PW; Irrigation (river training, thin coverage); NHT (guide banks)","Numbers in qa/act11_checks.py"]
});
