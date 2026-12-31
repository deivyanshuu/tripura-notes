/* Act 3: chapters 3.8–3.10. Numbers: _build/curriculum/qa/act3_checks.py; QA: _build/curriculum/qa/act3.md */
NAGAR.q(3,{
t:"Why did the drain trench cave in when it was dug just a metre deeper?",short:"Shear strength",
sub:"Mohr–Coulomb; direct shear; triaxial UU, CU, CD; pore pressure parameters; unconfined compression; vane shear; sensitivity; dense and loose sands; liquefaction",
builds:`<a href="#act1-q4">1.4 Friction</a>, <a href="#act5-q6">5.6 Mohr's circle</a>, <a href="#act3-q4">3.4 Effective stress</a>`,leads:`7.1 Earth pressure, 7.2 Bearing capacity, 7.4 Slopes`,
walk:{photo:"a3-trench",place:"The new drain trench",sk:"slip",why:["poor engineering"],sees:"A vertical trench cut for the new drain stood open at 4 m. The contractor dug on to 5 m without shoring, and one side slid in overnight. Nobody was in it, by chance."},
talk:[
["n","The drain trench. One wall has slumped into the bottom in a curved slice."],
["d","It stood at four metres for a week. One more metre, and it fell."],
["v","The clay's strength is its cohesion, the grip between its particles. Its own weight tries to shear it. Up to a certain depth the grip wins; past it, the weight wins, along a curved surface."],
["d","So every soil has a depth it can stand to, unsupported?"],
["v","Every cohesive soil, yes, and you can calculate it from its strength. That is what shear strength is for: it decides how steep a slope can be, how hard a wall is pushed, and how much a footing can carry."]],
feeling:`<p>Soil fails by sliding, not by crushing. Along any plane, the soil resists with friction (which grows with the effective normal stress pressing the grains together) and, in clays, cohesion (a grip that does not depend on pressure). Mohr–Coulomb puts both in one line: τ = c′ + σ′ tan φ′. A soil fails when any plane in it reaches that line.</p>`,
voice:{who:"The trench wall speaks",text:`<p>My grip held my own weight to four metres. They kept digging. At five I could not hold myself any longer, and I slid along a curve, the way all soil gives way: not crushed, but sheared.</p>`},
theory:`<p>This part is for looking things up. The lesson above explains the tests.</p>
<h4>Strength of soil (Mohr and Coulomb)</h4>
<div class="eq">τ = c′ + σ′ tan φ′<br>σ′₁ = σ′₃ tan²(45° + φ′/2) + 2c′ tan(45° + φ′/2)</div>
<p>It breaks on a plane at 45° + φ′/2 to the plane on which σ₁ presses. [[mohr]] shows why.</p>
<h4>Tests</h4>
<ul class="plain"><li><b>Shear box:</b> quick, for sand. The plane is given, and you can't control the water.</li>
<li><b>Triaxial test:</b> UU gives c<sub>u</sub> with φ<sub>u</sub> = 0. CU with the water pressure measured gives c′ and φ′. CD gives them directly but takes days.</li>
<li><b>Unconfined compression:</b> q<sub>u</sub> = 2c<sub>u</sub>.</li>
<li><b>Vane:</b> c<sub>u</sub> of soft clay in the ground. Undisturbed strength/kneaded strength is the sensitivity.</li>
<li>Rise of the water pressure (Skempton): Δu = B[Δσ₃ + A(Δσ₁ − Δσ₃)]. B is 1 if the soil is full of water. A is about 1 in normally consolidated clay and can be below 0 in strongly overconsolidated clay.</li></ul>
<h4>Sand</h4>
<p>Dense sand gets larger while it's sheared, has a peak and then loses some strength. Loose sand gets smaller ([[shear38]]). If it's full of water and shaken, the water pressure rises until σ′ is zero: liquefaction.</p>
<h4>A trench in clay without support</h4>
<p>It cracks at the top down to 2c<sub>u</sub>/γ and stands to 4c<sub>u</sub>/γ in theory. Culmann gets 3.85c<sub>u</sub>/γ.</p>
<p class="trap"><b>Where people slip in the exam.</b> The plane of failure is measured from the plane of σ₁, not from its direction. In UU tests all circles have the same size. And q<sub>u</sub> is twice c<sub>u</sub>.</p>`,
deriv:[{t:"Principal stress relation at failure",open:true,steps:["Mohr circle centre p = (σ₁ + σ₃)/2, radius q = (σ₁ − σ₃)/2, tangent to τ = c + σ tan φ.","Geometry: q = p sin φ + c cos φ.","Rearrange: σ₁(1 − sin φ) = σ₃(1 + sin φ) + 2c cos φ, and (1 + sin φ)/(1 − sin φ) = tan²(45° + φ/2)."],res:"σ_1 = σ_3 tan²(45 + φ/2) + 2c tan(45 + φ/2)"}],
sim:{name:"mcoul",title:"load the sample to failure",cap:"A triaxial test: set the cell pressure and the soil's c and φ; the Mohr circle grows with the deviator stress until it touches the failure line. The readouts give the failure deviator stress and the angle of the failure plane."},
solved:[
{t:"The friction angle of our sand",level:"basic",given:"Triaxial test: 380 kN/m² around the sample, 570 more on top at failure, 100 in the water.",req:"φ′.",assume:"Sand, so c′ = 0.",eq:"sin φ′ = (σ′₁ − σ′₃)/(σ′₁ + σ′₃)",
rows:[["<b>Around it,</b> without the water","380 kN/m² − 100 kN/m²","280 kN/m²"],["<b>From the top,</b> without the water","(380 + 570 − 100) kN/m²","850 kN/m²"],["<b>From the circle</b> ([[mohr]])","(850 − 280)/(850 + 280)","0.504"],["<b>Angle</b>","sin⁻¹ 0.504","30.3°"]],
answer:"φ′ = 30.3°.",meaning:"Radius divided by the distance of the centre: that's the sine you see in the drawing.",mistakes:"People leave the 100 in. With total stresses the angle would come out as 25.4°."},
{t:"The same sand, pressed harder",level:"pre",given:"Dry sand breaks at σ₃ = 200 with 438 kN/m² more on top.",req:"The extra push at σ₃ = 300 kN/m².",assume:"c = 0, so σ₁/σ₃ stays the same.",eq:"σ₁/σ₃ = tan²(45° + φ/2)",
rows:[["<b>Ratio at failure</b>","(200 kN/m² + 438 kN/m²)/(200 kN/m²)","3.19"],["<b>σ₁</b> at 300","3.19 × 300 kN/m²","957 kN/m²"],["<b>Extra push</b>","957 kN/m² − 300 kN/m²","657 kN/m²"]],
answer:"657 kN/m².",meaning:"Sand is as strong as you press it together. One and a half times the pressure gives one and a half times the strength.",mistakes:"People keep the 438. That's only true for clay in a UU test."},
{t:"Strength at a point where water is trapped",level:"main",given:"From above 300, from the side 170 kN/m². The water has 30 at rest and 94.5 more at failure. c′ = 0, φ′ = 36°.",req:"The shear stress on the plane where it breaks.",assume:"Both stresses are principal stresses.",eq:"τ = ½(σ′₁ − σ′₃) cos φ′",
rows:[["<b>Pressure of the water</b>","30 kN/m² + 94.5 kN/m²","124.5 kN/m²"],["<b>For the grains</b>","(300 − 124.5) kN/m²; (170 − 124.5) kN/m²","175.5 kN/m² and 45.5 kN/m²"],["<b>Shear stress</b> on the plane of failure","½ × (175.5 − 45.5) kN/m² × cos 36°","52.6 kN/m²"]],
answer:"52.6 kN/m².",meaning:"The largest shear stress is 65, at the top of the circle. But it breaks where the line touches the circle, a little lower.",mistakes:"People give the 65. On that plane the pressure is larger too, so it holds."},
{t:"How deep can the trench be?",level:"basic",given:"Clay full of water, c<sub>u</sub> = 20 kN/m², 18 kN/m³.",req:"The depth of the cracks and the depth at which it falls.",assume:"Dug quickly, φ<sub>u</sub> = 0.",eq:"z = 2c<sub>u</sub>/γ<br>H<sub>c</sub> = 4c<sub>u</sub>/γ",
rows:[["<b>Cracks</b>","(2 × 20 kN/m²)/(18 kN/m³)","2.2 m"],["<b>It falls at</b>","(4 × 20 kN/m²)/(18 kN/m³)","4.4 m"]],
answer:"2.2 m and 4.4 m.",meaning:"The trench stood at 4 m and fell at 5. At 4.4 m there's no safety at all. Whoever works in a trench deeper than about 1.5 m needs supports.",mistakes:"People put q<sub>u</sub> in for c<sub>u</sub>. Then the depth comes out twice as large, and somebody may die."}],
apply:`<div class="apply">
<p><span class="tag rec">Good practice</span>Hold the sides of a trench with struts, or cut them back to steps or a slope. Nobody goes into a deep trench without supports (Act 14).</p>
<p><span class="tag rec">Good practice</span>For the first weeks of a building on clay calculate with c<sub>u</sub>, for the long run with c′ and φ′.</p>
<p><span class="tag acad">Academic simplification</span>We draw the limit as a straight line. At high pressure it bends a little. And after the peak the soil has less strength than before.</p></div>`,
code:[],codeNote:`IS 2720 shear test procedures are not on disk.`,
stops:`The wall did not "hold its weight" by effort; its cohesion is a material constant. "Sheared, not crushed" is exact: soil failure is a shear failure along a surface.`,
practice:[
{level:"basic",q:"For a saturated clay in an unconfined compression test, the undrained cohesion is:",o:["q<sub>u</sub>","q<sub>u</sub>/2","2q<sub>u</sub>","q<sub>u</sub>/4"],a:1,w:"φ<sub>u</sub> = 0: c<sub>u</sub> = q<sub>u</sub>/2."},
{level:"basic",q:"The failure plane in a triaxial test is inclined to the major principal plane at:",o:["45°","45° + φ/2","45° − φ/2","φ"],a:1,w:"From Mohr's circle tangency."},
{level:"pre",q:"A saturated sand (φ = 30°), γ<sub>sat</sub> = 18 kN/m³, water table at the surface. Shear strength at 6 m depth on a horizontal plane:",o:["28.37 kPa","62.35 kPa","49.14 kPa","36.0 kPa"],a:0,w:"σ′ = 6 m × (18 kN/m³ − 9.81 kN/m³) = 49.1 kN/m². τ = σ′ tan φ = 49.1 kN/m² × tan 30° = 28.4 kN/m².",src:"PW DPP, Shear Strength Q8 (key 28.37)"},
{level:"pre",q:"In a UU test on a saturated clay, Mohr circles at different cell pressures:",o:["Grow with cell pressure","Have equal diameters","Shrink with cell pressure","Coincide"],a:1,w:"Undrained: added cell pressure goes into pore pressure."},
{level:"pre",q:"Liquefaction is most likely in:",o:["Dense dry gravel","Loose saturated fine sand","Stiff clay","Dense sand above the water table"],a:1,w:"Contractive, saturated, low permeability for rapid drainage."},
{level:"main",ar:true,q:"Assertion (A): Dense sands show a peak strength followed by a drop. Reason (R): Dense sands dilate during shear, and the interlocking is lost at large strain.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"Peak then critical-state strength."}],
remember:["τ = c′ + σ′ tan φ′, and σ_1 = σ_3 tan²(45° + φ/2) + 2c tan(45° + φ/2).", "It breaks at 45° + φ/2 to the plane of σ_1.", "UU: φ_u = 0. CU: measure the water pressure. CD: slowly, with the water let out. q_u = 2 c_u.", "Δu = B[Δσ_3 + A(Δσ_1 − Δσ_3)].", "A trench in clay cracks to 2 c_u/γ and falls at 4 c_u/γ.", "Loose, wet sand that's shaken turns liquid."],
formulas:[["Mohr–Coulomb","τ = c′ + σ′ tan φ′"],["Principal stresses at failure","σ_1 = σ_3 tan²(45 + φ/2) + 2c tan(45 + φ/2)"],["Unconfined","q_u = 2 c_u"],["Skempton","Δu = B[Δ σ_3 + A(Δ σ_1 − Δ σ_3)]"],["Critical cut","H_c = 4c/γ"]],
sources:["PW; Geotechnical Engineering; Shear Strength 01–04 (class notes); DPP 01 Q7, Q8, Q17–Q19 with typed key","Numbers in qa/act3_checks.py"]
});

NAGAR.q(3,{
t:"Why was there no bore log in the hospital's file?",short:"Soil exploration",
sub:"Planning: number, spacing and depth of boreholes; boring methods; samplers, area ratio, clearances; SPT and corrections; cone tests; plate load test; geophysical methods; the bore log",
builds:`<a href="#act3-q6">3.6 Pressure bulb</a>`,leads:`7.2 Bearing capacity, 7.3 Piles`,
walk:{place:"The hospital's file",sk:"register",why:["corruption"],sees:"In the hospital's design file, the soil investigation section has one page: a contractor's letter saying 'soil is good, SBC assumed 150 kN/m²'. No borehole was drilled. The building stands on the same pond clay as the school."},
talk:[
["n","The record room. Deivyanshuu turns the hospital file to the soil report: one sheet, one sentence, one assumed number."],
["d","'SBC assumed.' Assumed from what?"],
["v","From nothing. A foundation designed on an assumed soil is a guess with a signature. A borehole costs less than one column."],
["d","How many boreholes, and how deep?"],
["v","The code tells you. Deep enough that the building's stress has faded to a tenth of what the soil already carries. And at each borehole, samples, tests, and a log that anyone can read after you."]],
feeling:`<p>Soil exploration is listening before speaking: finding out what lies below, layer by layer, before deciding what to put on top. A borehole is a small window; enough of them, deep enough, in the right places, give a picture of the ground. Every number in a foundation design should trace back to a test in that picture.</p>`,
voice:{who:"The hospital's file speaks",text:`<p>I hold the drawings, the bills and the signatures. I do not hold a single measurement of the ground. Whoever opens me next will find a guess where knowledge should be.</p>`},
theory:`<p>This part is for looking things up. The lesson above explains the methods.</p>
<h4>How many holes, and how deep? (IS 1892:2021)</h4>
<ul class="plain"><li>Small house: one hole or pit in the middle. Site of about 0.4 hectares: one at each corner and one in the middle. Larger: a grid of at most 50 m. Buildings higher than 50 m: at least three each. Roads: every 50 to 500 m.</li>
<li>Go down until the building adds less than 10 % of the stress that's already there. For footings that's 2 to 3 widths below the base, for a raft 1 to 2 widths, for piles at least 5 m or 5 diameters below the tip.</li></ul>
<h4>Making the hole</h4>
<p>Pits, screws (augers), drilling with a turning bit, or a falling chisel. The edition of 2021 doesn't list wash boring any more. In rock you take cores.</p>
<h4>Samples ([[samp39]])</h4>
<div class="eq">A<sub>r</sub> = (D₂² − D₁²)/D₁²<br>C<sub>i</sub> = (D₃ − D₁)/D₁<br>C<sub>o</sub> = (D₂ − D₄)/D₄</div>
<p>D₁ and D₂ are the inner and outer diameters of the cutting edge, D₃ and D₄ those of the tube. IS 1892 wants an area ratio of at most about 20 % in stiff soil and at most 10 % in soft, sensitive clay.</p>
<h4>Tests in the ground</h4>
<ul class="plain"><li>SPT: hammer of 63.5 kg, fall of 750 mm, the blows for the last 300 of 450 mm ([[spt]]). Correct it for the depth. In fine sand under water with N above 15 also N′ = 15 + (N − 15)/2.</li>
<li>Cones that are pushed or hammered in, the vane, the plate (chapter 7.2).</li>
<li>Shock waves and electric current are quick and cover large areas ([[seis39]], [[rods39]]). A few holes must tell you what they mean.</li></ul>
<p class="trap"><b>Where people slip in the exam.</b> The area ratio is divided by the inner diameter. The correction with 15 is only for fine, wet sand above 15 blows. Correct for the depth first, then for the water.</p>`,
deriv:[],
solved:[
{t:"Is this a good sampler?",level:"basic",given:"First tube: 48 mm inside, 52 outside. Second: cutting edge 100 mm outside, tube 90.",req:"The area ratio of the first and the outside clearance of the second.",assume:"The cutting edge decides.",eq:"A<sub>r</sub> = (D₂² − D₁²)/D₁²<br>C<sub>o</sub> = (D₂ − D₄)/D₄",
rows:[["<b>Area ratio</b>","((52 mm)² − (48 mm)²)/(48 mm)²","17.4 %"],["<b>Outside clearance</b>","(100 mm − 90 mm)/(90 mm)","11.1 %"]],
answer:"17.4 % and 11.1 %.",meaning:"The first is good enough for stiff soil and too thick for soft clay. The second cuts a hole that's much too wide, 0 to 2 % would be right.",mistakes:"People divide by the outer diameter. You compare the steel with the soil that comes in."},
{t:"Where to drill for the hospital",level:"pre",given:"A building of 45 × 18 m with four floors on 0.3 hectares. Footings up to 2.5 m wide, 1.5 m deep.",req:"Number, places and depth of the holes.",assume:"IS 1892, Table 2 and cl. 5.6.3.",eq:"depth = depth of the footing + 2B to 3B",
rows:[["<b>Number</b>","site up to 0.4 hectares","4 corners and the middle: 5"],["<b>Depth below the footing</b>","2 × 2.5 m to 3 × 2.5 m","5 to 7.5 m"],["<b>Depth below the ground</b>","1.5 m + 7.5 m","9 m"]],
answer:"Five holes, 9 m deep, and deeper if the soft clay goes on.",meaning:"The first hole would have shown the old pond.",mistakes:"People stop at 9 m although the bit is still in soft clay. The 9 m are the least. Never end in a bad layer."},
{t:"Correcting the number of blows",level:"basic",given:"Fine sand under the water, N = 25, already corrected for the depth.",req:"The value to use.",assume:"N is above 15.",eq:"N′ = 15 + (N − 15)/2",
rows:[["<b>Corrected</b>","15 + (25 − 15)/2","20 blows"]],
answer:"20.",meaning:"During the blow the water is sucked in and holds the grains. So the sand seems stronger than it is.",mistakes:"People also correct a value of 12. Below 15 nothing is changed."}],
apply:`<div class="apply">
<p><span class="tag mand">Code requires</span>IS 1892, cl. 5.6.3.1: go at least so deep that the building adds less than 10 % of the stress that's already there.</p>
<p><span class="tag rec">Code permits / recommends</span>Table 2 says where the holes should be, and cl. 5.6.3.2 how deep. Holes are better than pits, because they go deeper.</p>
<p><span class="tag rec">Good practice</span>Write a log for each hole: depth and kind of every layer, the water with its date, the samples and the blows. Keep it with the calculations of the building.</p></div>`,
code:[{cite:"IS 1892:2021, cl. 5.6.3.1 and 5.6.3.2 Depth of investigation (text on disk)",kind:"mandatory",text:`<p>"The depth of investigation shall be adequate enough to provide necessary data for estimating safe bearing capacity and settlement. In general, the investigation shall be carried out to a minimum depth to which the increase in stress level due to the foundation load is lesser than 10 percent of the in-situ stress level." "a) Shallow foundation (other than raft foundations) in soil — The depth of investigation shall be up to 2 to 3 times the estimated width of the largest foundation below the expected founding level."</p>`},
{cite:"IS 1892:2021, Table 2 Disposition of borehole/trial pit (text on disk)",kind:"advisory",text:`<p>"i) For lightly loaded residential building (such as single/double storeyed building): At least one borehole/trial pit in the centre of the building. ii) For building(s) in a site covering an area of about 0.4 hectares: At least one borehole in each corner and one in the centre. … NOTE — Boreholes are preferred over trial pits."</p>`},
{cite:"IS 1892:2021, Area ratio of samplers (text on disk)",kind:"advisory",text:`<p>"Its value should not be greater than about 20 percent for stiff formations; for soft sensitive clays an area ratio of 10 percent or less should be preferred."</p>`}],
stops:`A file does not speak; but the absence of a bore log is a fact anyone can check, and that is the point: an investigation leaves a record.`,
practice:[
{level:"basic",q:"The area ratio of a sampler with inner diameter 48 mm and outer diameter 52 mm is:",o:["8.3 %","17.36 %","16.0 %","20.5 %"],a:1,w:"(52² − 48²)/48².",src:"PW DPP, Stabilisation and Exploration Q17 (key 17.36)"},
{level:"basic",q:"As per IS 1892:2021, for a lightly loaded two-storey residential building the minimum investigation is:",o:["No investigation","One borehole or trial pit at the centre","Four boreholes at the corners","A geophysical survey only"],a:1,w:"Table 2 (i).",src:"IS 1892:2021 Table 2"},
{level:"pre",q:"The SPT dilatancy correction applies to:",o:["Dry sands","Saturated fine or silty sands with N > 15","Clays","All soils"],a:1,w:"N′ = 15 + (N − 15)/2."},
{level:"pre",q:"As per IS 1892:2021, the depth of investigation for shallow (non-raft) footings is:",o:["Equal to the footing width","2 to 3 times the largest footing width below founding level","5 m always","Up to rock"],a:1,w:"cl. 5.6.3.2(a).",src:"IS 1892:2021 cl. 5.6.3.2"},
{level:"main",ar:true,q:"Assertion (A): Geophysical methods cannot replace boreholes. Reason (R): They give only approximate stratification, which must be confirmed by direct investigation.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"IS 1892 cl. 5.1 says the same."}],
remember:["IS 1892: go down until the building adds less than 10 %. Footings 2 to 3 widths, rafts 1 to 2, piles 5 m or 5 diameters below the tip.", "Small house: one hole. About 0.4 hectares: four corners and the middle.", "Area ratio (D_2² − D_1²)/D_1²: at most 20 % in stiff soil, 10 % in soft clay.", "SPT: 63.5 kg, 750 mm, the last 300 mm count. Correct for the depth, then in fine wet sand N′ = 15 + (N − 15)/2."],
formulas:[["Area ratio","A_r = (D_2² − D_1²)/D_1²"],["Outside clearance","C_o = (D_2 − D_4)/D_4"],["Correction for depth","N_1 = 0.77 N log(2000/σ′)"],["Correction for fine wet sand","N′ = 15 + (N − 15)/2"]],
sources:["IS 1892:2021 (text on disk): cl. 5.1, 5.4, 5.6.2 (Table 2), 5.6.3, sampler clauses","PW; Geotechnical Engineering; Soil Exploration (in Soil Stabilisation notes); DPP Q16, Q17 with typed key","Numbers in qa/act3_checks.py"]
});

NAGAR.q(3,{
t:"How can the ground under the clinic push its floor up?",short:"Ground improvement, geosynthetics, expansive soils",
sub:"Stabilisation (mechanical, lime, cement, bitumen); preloading and vertical drains; stone columns; vibroflotation and dynamic compaction; grouting; geosynthetics; expansive soils and their foundations",
builds:`<a href="#act3-q2">3.2 Clay minerals</a>, <a href="#act3-q7">3.7 Consolidation</a>`,leads:`7.3 Under-reamed piles, 13.3 Subgrade stabilisation`,
walk:{place:"The clinic",sk:"heave",why:["poor engineering"],sees:"The clinic floor has humped up in the middle of the room and cracked. It was laid on black cotton soil in the dry season; the monsoon came, the soil drank, and swelled."},
talk:[
["n","The clinic. The floor tiles rise in a low dome, split along its crest."],
["d","The school went down. This floor went up."],
["v","Different soil, different sorrow. This is black cotton soil, rich in montmorillonite. Dry, it shrinks and cracks; wet, it swells with great force. They laid the floor on it in May."],
["d","So we can't build on it at all?"],
["v","We can, if we respect it: replace it near the surface, keep its moisture steady, or carry the building past it on piles. And where soil is too weak or too slow, we can improve it before we build. Let's see the tools."]],
feeling:`<p>Not every ground has to be accepted as it is. Loose sands can be vibrated dense; soft clays can be preloaded so they finish settling before the building arrives; drains shorten the path for their water; lime and cement can turn a weak, plastic clay into a stiff layer. And expansive soils, which breathe with the seasons, can be lived with by keeping their moisture steady or reaching past them.</p>`,
voice:{who:"The black soil under the clinic speaks",text:`<p>When I drink I grow, and nothing can stop me pushing. They poured a floor on me in the dry season and promised I would stay still. I did not break the floor out of spite. I only took back my water, and my size with it.</p>`},
theory:`<p>This part is for looking things up. The lesson above explains why each method works.</p>
<h4>Changing the soil</h4>
<ul class="plain"><li>Mix soils until the sizes fit, and roll them.</li>
<li>Lime, 2 to 8 % for clay: the clay swells less at once and gets harder over months.</li>
<li>Cement for sand and gravel. Bitumen keeps water out. Fly ash and other chemicals.</li></ul>
<h4>Soft clay</h4>
<ul class="plain"><li>Press it first with a heap of earth. Vertical drains make the way of the water short, so it takes months and not years. Each drain works for a circle of the diameter d<sub>e</sub> = 1.05s if the drains stand in triangles and 1.128s if in squares, with s for their distance.</li>
<li>Stone columns carry a part of the load and work as drains.</li></ul>
<h4>Loose sand</h4>
<p>Shake it with a vibrating rod, drop heavy weights on it, or drive piles into it (chapter 3.3).</p>
<h4>Filling holes</h4>
<p>Press cement, bentonite or a chemical into the ground. It fills the spaces, stops water and makes the soil firmer.</p>
<h4>Plastics in the soil</h4>
<ul class="plain"><li>Geotextile, a cloth: keeps layers apart, filters and drains.</li><li>Geogrid, a net: holds soil together.</li><li>Geomembrane, a closed sheet: stops water.</li><li>Geocells, like a honeycomb: hold sand in place.</li></ul>
<h4>Soil that swells</h4>
<ul class="plain"><li>You recognise it by a high liquid limit, a high plasticity index, and a free swell index (V<sub>d</sub> − V<sub>k</sub>)/V<sub>k</sub> above 50 %. V<sub>d</sub> is the volume in water and V<sub>k</sub> the one in kerosene.</li>
<li>Take it out, cover it with a clay that doesn't swell (CNS), keep its moisture even with a wide apron, mix in lime, or go below the active zone with under-reamed piles ([[underream]]).</li></ul>
<p class="trap"><b>Where people slip in the exam.</b> Drains make the sinking faster, not smaller. A geotextile lets water through, a geomembrane doesn't. And lime raises the plastic limit, so the plasticity index falls.</p>`,
deriv:[],
solved:[
{t:"Does the soil of the clinic swell?",level:"basic",given:"10 g of dry soil fill 18 cm³ in water and 10 cm³ in kerosene after a day.",req:"The free swell index.",assume:"The usual test.",eq:"FSI = (V<sub>d</sub> − V<sub>k</sub>)/V<sub>k</sub>",
rows:[["<b>Index</b>","(18 cm³ − 10 cm³)/(10 cm³)","80 %"]],
answer:"80 %. That's very high.",meaning:"Above 50 % you must expect that floors and light walls are lifted.",mistakes:"People divide by the volume in water. Kerosene shows the soil as it is, so it stands below the line."},
{t:"Pressing the clay before the new wing is built",level:"pre",given:"The clay of chapter 3.7, 4 m thick, would sink 190 mm, with 90 % after 9 years. A heap of earth as heavy as the wing is put on it. Drains of 0.3 m stand 1.5 m apart in triangles.",req:"How far it must sink before the heap is taken away, and about how long that takes.",assume:"Water moves as easily sideways as upward.",eq:"S = U × final sinking<br>d<sub>e</sub> = 1.05s<br>t = T<sub>v</sub>d²/c<sub>v</sub>",
rows:[["<b>Wait until it has sunk</b> by 90 %","0.9 × 190 mm","171 mm"],["<b>Each drain works for a circle of</b>","1.05 × 1.5 m","1.58 m"],["<b>Longest way of the water</b> now","(1.58 m)/2","0.79 m instead of 4 m"],["<b>Time,</b> roughly","9 years × ((0.79 m)/(4 m))²","0.35 years, about 4 months"]],
answer:"171 mm, after about 4 months instead of 9 years.",meaning:"You see the difference in the second part of [[improve]]. The exact time comes from Barron's theory for water that moves in circles.",mistakes:"People think that the clay sinks less with drains. It sinks just as far, only sooner."}],
apply:`<div class="apply">
<p><span class="tag rec">Good practice</span>On black cotton soil: take out the top 0.5 to 1 m below the floors and fill in sand or a clay that doesn't swell. Make a wide apron around the house, plant no trees beside it, and use piles with a bulb that reach below the active zone.</p>
<p><span class="tag acad">Academic simplification</span>How far a soil really swells depends also on how wet and how dense it is and on what stands on it. One test alone can't tell you.</p></div>`,
code:[],codeNote:`IS 2911 (Part 3, under-reamed piles) and IS 9451 (CNS layer) are not on disk; IS 2720 Part 40 (free swell) is not on disk.`,
relief:"The school's east wing is underpinned and its doors close again; children walk back through the gate. The clinic's floor is relaid on a non-swelling cushion, and the first patients are seen.",
blessing:"Bhūmi Devī, the earth: the ground accepts the load.",
stops:`Soil has no spite; montmorillonite swells because water enters between its sheets. The respect Bhagavān Viśvakarmā asks for is engineering respect: measure the swell, and design for it.`,
practice:[
{level:"basic",q:"Vertical sand drains in a soft clay:",o:["Reduce the final settlement","Speed up consolidation","Increase the void ratio","Prevent swelling"],a:1,w:"They shorten the drainage path."},
{level:"basic",q:"The free swell index of a soil whose 10 g sample occupies 18 cm³ in water and 10 cm³ in kerosene is:",o:["8 %","44 %","80 %","180 %"],a:2,w:"(18 cm³ − 10 cm³)/(10 cm³) = 0.80 = 80 %."},
{level:"pre",q:"Adding lime to an expansive clay generally:",o:["Increases plasticity","Reduces plasticity and swell","Increases swell","Has no effect"],a:1,w:"Cation exchange and flocculation."},
{level:"pre",q:"The geosynthetic used mainly as an impermeable barrier is a:",o:["Geotextile","Geogrid","Geomembrane","Geocell"],a:2,w:"Containment function."},
{level:"pre",q:"A suitable foundation for a light building on deep black cotton soil is:",o:["Raft on the surface","Under-reamed piles","Isolated footings at 0.5 m","Strip footing on the surface"],a:1,w:"They anchor below the active zone."},
{level:"main",ar:true,q:"Assertion (A): Vibroflotation is effective in loose sands but not in clays. Reason (R): Vibration rearranges cohesionless grains but cannot quickly expel water from low-permeability clays.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"Densification needs fast drainage."}],
remember:["Lime for clay: it swells less, and the plasticity index falls. Cement and bitumen for sand.", "Press soft clay first. Drains make it faster, not less.", "Clay: stone columns. Sand: shaking and falling weights.", "Geotextile keeps apart, filters and drains. Geogrid holds together. Geomembrane stops water.", "Free swell index above 50 %: danger. Use piles with a bulb below the active zone and a gap under the beams."],
formulas:[["Free swell index","FSI = (V_d − V_k)/V_k × 100"],["Drain influence diameter","d_e = 1.05s (triangular), 1.128s (square)"]],
sources:["PW; Geotechnical Engineering; Soil Stabilisation and Foundation in Expansive Soil (class notes; DPP with typed key)","Numbers in qa/act3_checks.py"]
});
