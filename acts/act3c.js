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
theory:`<h4>Mohr–Coulomb</h4>
<div class="eq">τ<sub>f</sub> = c′ + σ′ tan φ′<br>σ′₁ = σ′₃ tan²(45° + φ′/2) + 2c′ tan(45° + φ′/2)<br>failure plane at 45° + φ′/2 to the major principal plane</div>
<h4>Tests</h4>
<ul class="plain"><li><b>Direct shear</b>: forced failure plane; easy for sands; drainage not controlled.</li>
<li><b>Triaxial</b>: UU (undrained throughout; φ<sub>u</sub> = 0 for saturated clay, gives c<sub>u</sub>), CU (consolidated, then sheared undrained; pore pressure measured gives c′, φ′), CD (drained; slow; gives c′, φ′ directly).</li>
<li><b>Unconfined compression</b> (σ₃ = 0): q<sub>u</sub> = 2c<sub>u</sub> for saturated clays.</li>
<li><b>Vane shear</b>: in-situ c<sub>u</sub> of soft clays. Sensitivity = undisturbed/remoulded strength.</li>
<li>Skempton's pore pressure parameters: Δu = B[Δσ₃ + A(Δσ₁ − Δσ₃)]; B ≈ 1 for saturated soil; A<sub>f</sub> positive for NC clays, can be negative for heavily OC clays.</li></ul>
<h4>Sands</h4>
<p>Dense sands dilate when sheared (peak strength, then fall to critical state); loose sands contract. Under undrained cyclic loading (earthquakes) loose saturated sands build up pore pressure until σ′ → 0: <b>liquefaction</b>.</p>
<h4>Unsupported vertical cut in clay (φ = 0)</h4>
<p>Depth of tension cracks z<sub>c</sub> = 2c/γ; critical height of a vertical cut H<sub>c</sub> = 4c/γ (Rankine-based; 3.85c/γ by Culmann's planar analysis).</p>
<p class="trap"><b>Exam traps.</b> The failure plane makes 45° + φ/2 with the major principal plane (not with σ₁'s direction). In UU tests on saturated clay all Mohr circles have the same diameter. q<sub>u</sub> = 2c<sub>u</sub>, not c<sub>u</sub>.</p>`,
deriv:[{t:"Principal stress relation at failure",open:true,steps:["Mohr circle centre p = (σ₁ + σ₃)/2, radius q = (σ₁ − σ₃)/2, tangent to τ = c + σ tan φ.","Geometry: q = p sin φ + c cos φ.","Rearrange: σ₁(1 − sin φ) = σ₃(1 + sin φ) + 2c cos φ, and (1 + sin φ)/(1 − sin φ) = tan²(45° + φ/2)."],res:"σ_1 = σ_3 tan²(45 + φ/2) + 2c tan(45 + φ/2)"}],
sim:{name:"mcoul",title:"load the sample to failure",cap:"A triaxial test: set the cell pressure and the soil's c and φ; the Mohr circle grows with the deviator stress until it touches the failure line. The readouts give the failure deviator stress and the angle of the failure plane."},
solved:[
{t:"Friction angle from a triaxial test (PW practice sheet)",level:"basic",given:"Sand: cell pressure 380 kPa, deviator at failure 570 kPa, pore pressure 100 kPa.",req:"φ′.",assume:"c′ = 0.",eq:"sin φ′ = (σ′₁ − σ′₃)/(σ′₁ + σ′₃)",rows:[["σ′₃","380 − 100","280 kPa"],["σ′₁","380 + 570 − 100 = 950 − 100","850 kPa"],["sin φ′","(850 − 280)/(850 + 280) = 570/1130","0.504"],["φ′","sin⁻¹ 0.504","30.3°"]],answer:"30.29° (PW key).",meaning:"Effective stresses, not total, decide the friction.",mistakes:"Forgetting to subtract the pore pressure."},
{t:"Strength at a new cell pressure (PW practice sheet)",level:"pre",given:"Dry sand, drained: at σ₃ = 2 kg/cm², failure at a deviator of 4.38 kg/cm².",req:"Deviator at failure for σ₃ = 3 kg/cm² (in kPa).",assume:"c = 0; 1 kg/cm² = 98.1 kPa.",eq:"σ₁/σ₃ = tan²(45 + φ/2) constant",rows:[["Ratio","(2 + 4.38)/2 = 6.38/2","3.19"],["σ₁ at σ₃ = 3","3.19 × 3","9.57 kg/cm²"],["Deviator","(9.57 − 3) × 98.1 = 6.57 × 98.1, 1 kg/cm² = 98.1 kPa","644.5 kPa"]],answer:"644.5 kPa (PW key 644.52).",meaning:"For a cohesionless soil, strength is proportional to confinement.",mistakes:"Adding the same deviator."},
{t:"Strength at a point after excess pore pressure (PW practice sheet)",level:"main",given:"σ<sub>v</sub> = 300 kPa, σ<sub>h</sub> = 170 kPa (principal); static u = 30 kPa, excess at failure 94.5 kPa; c′ = 0, φ′ = 36°.",req:"Shear strength on the failure plane.",assume:"Failure at these stresses.",eq:"τ<sub>f</sub> = ½(σ′₁ − σ′₃) cos φ′",rows:[["u","30 + 94.5","124.5 kPa"],["σ′₁, σ′₃","300 − 124.5; 170 − 124.5","175.5; 45.5 kPa"],["τ<sub>f</sub>","½(175.5 − 45.5) cos 36° = 65 cos 36°","52.59 kPa"]],answer:"52.59 kPa (PW key).",meaning:"The shear stress on the failure plane is less than the maximum shear stress (65 kPa).",mistakes:"Reporting (σ′₁ − σ′₃)/2."},
{t:"How deep can the trench stand?",level:"basic",given:"Saturated clay, c<sub>u</sub> = 20 kPa, γ = 18 kN/m³.",req:"Tension crack depth and the critical height of an unsupported vertical cut.",assume:"φ<sub>u</sub> = 0; Rankine.",eq:"z<sub>c</sub> = 2c/γ<br>H<sub>c</sub> = 4c/γ",rows:[["z<sub>c</sub>","2 × 20/18","2.2 m"],["H<sub>c</sub>","4 × 20/18","4.4 m"]],answer:"About 4.4 m: it stood at 4 m and failed at 5 m.",meaning:"No factor of safety at all near 4.4 m; any trench deeper than about 1.5 m with people in it should be shored or battered back.",mistakes:"Using q<sub>u</sub> in place of c<sub>u</sub>."}],
apply:`<div class="apply">
<p><span class="tag rec">Good practice</span>Excavations are shored, benched or battered; workers never enter an unsupported trench deeper than the safety rules allow (labour safety, Act 14).</p>
<p><span class="tag rec">Good practice</span>Use undrained (c<sub>u</sub>) strength for short-term stability of saturated clays and drained (c′, φ′) strength for the long term.</p>
<p><span class="tag acad">Academic simplification</span>Mohr–Coulomb is a straight-line envelope; real envelopes curve at high stress, and peak and residual strengths differ.</p></div>`,
code:[],codeNote:`IS 2720 shear test procedures are not on disk.`,
stops:`The wall did not "hold its weight" by effort; its cohesion is a material constant. "Sheared, not crushed" is exact: soil failure is a shear failure along a surface.`,
practice:[
{level:"basic",q:"For a saturated clay in an unconfined compression test, the undrained cohesion is:",o:["q<sub>u</sub>","q<sub>u</sub>/2","2q<sub>u</sub>","q<sub>u</sub>/4"],a:1,w:"φ<sub>u</sub> = 0: c<sub>u</sub> = q<sub>u</sub>/2."},
{level:"basic",q:"The failure plane in a triaxial test is inclined to the major principal plane at:",o:["45°","45° + φ/2","45° − φ/2","φ"],a:1,w:"From Mohr's circle tangency."},
{level:"pre",q:"A saturated sand (φ = 30°), γ<sub>sat</sub> = 18 kN/m³, water table at the surface. Shear strength at 6 m depth on a horizontal plane:",o:["28.37 kPa","62.35 kPa","49.14 kPa","36.0 kPa"],a:0,w:"σ′ = 6(18 − 9.81) = 49.14; τ = 49.14 tan 30°.",src:"PW DPP, Shear Strength Q8 (key 28.37)"},
{level:"pre",q:"In a UU test on a saturated clay, Mohr circles at different cell pressures:",o:["Grow with cell pressure","Have equal diameters","Shrink with cell pressure","Coincide"],a:1,w:"Undrained: added cell pressure goes into pore pressure."},
{level:"pre",q:"Liquefaction is most likely in:",o:["Dense dry gravel","Loose saturated fine sand","Stiff clay","Dense sand above the water table"],a:1,w:"Contractive, saturated, low permeability for rapid drainage."},
{level:"main",ar:true,q:"Assertion (A): Dense sands show a peak strength followed by a drop. Reason (R): Dense sands dilate during shear, and the interlocking is lost at large strain.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"Peak then critical-state strength."}],
remember:["τ_f = c′ + σ′ tan φ′; σ_1 = σ_3 tan²(45 + φ/2) + 2c tan(45 + φ/2).","Failure plane at 45° + φ/2 to the major principal plane.","UU (φ_u = 0), CU (with u), CD (drained); q_u = 2 c_u.","Δu = B[Δ σ_3 + A(Δ σ_1 − Δ σ_3)].","Vertical cut: z_c = 2c/γ, H_c = 4c/γ."],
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
theory:`<h4>Planning (IS 1892:2021)</h4>
<ul class="plain"><li><b>Location</b> (Table 2): at least one borehole or trial pit at the centre for a lightly loaded one- or two-storey building; for about 0.4 hectare, one at each corner and one at the centre; for larger sites or buildings over 50 m, a grid at not more than 50 m (minimum two); taller than 50 m, at least three per building; linear works, 50 m to 500 m spacing.</li>
<li><b>Depth</b> (cl. 5.6.3): to where the stress increase from the foundation is less than 10 % of the in-situ stress; for shallow footings 2 to 3 times the width of the largest footing below founding level; rafts 1 to 2 times the raft width; piles at least 5 m or 5 pile diameters below the pile tip.</li></ul>
<h4>Methods</h4>
<p>Trial pits (shallow, visual); auger boring; shell and auger; rotary boring; percussion drilling (IS 1892:2021 deleted wash boring and mud-rotary boring from its list). Core drilling in rock (core recovery, RQD).</p>
<h4>Sampling</h4>
<div class="eq">Area ratio A<sub>r</sub> = (D<sub>w</sub>² − D<sub>c</sub>²)/D<sub>c</sub>² × 100<br>inside clearance (D<sub>s</sub> − D<sub>c</sub>)/D<sub>c</sub><br>outside clearance (D<sub>w</sub> − D<sub>t</sub>)/D<sub>t</sub></div>
<p>IS 1892 advises an area ratio "not greater than about 20 percent for stiff formations; for soft sensitive clays an area ratio of 10 percent or less should be preferred". Thin-walled (Shelby) tubes for undisturbed samples; split spoon (SPT) for disturbed samples.</p>
<h4>In-situ tests</h4>
<ul class="plain"><li><b>SPT</b>: blows for the last 300 mm of 450 mm penetration with a 63.5 kg hammer falling 750 mm. Corrections (as in PW): overburden (for sands), and dilatancy for saturated fine sands with N &gt; 15: N′ = 15 + (N − 15)/2.</li>
<li>Static cone (CPT, CPTu with pore pressure), dynamic cone, vane shear, pressuremeter, dilatometer, plate load test (Act 7.2).</li>
<li>Geophysical: seismic refraction, electrical resistivity, MASW and others: quick, approximate, to be confirmed by boreholes.</li></ul>
<p class="trap"><b>Exam traps.</b> Area ratio uses the cutting shoe's outer and inner diameters. Dilatancy correction applies only to saturated fine/silty sands with N &gt; 15. Geophysics does not replace boreholes.</p>`,
deriv:[],
solved:[
{t:"A good sampler? (PW practice sheet)",level:"basic",given:"Shelby tube: inner diameter 48 mm, outer 52 mm. A second sampler: cutting edge OD 100 mm, tube OD 90 mm.",req:"Area ratio of the first; outside clearance of the second.",assume:"—",eq:"A<sub>r</sub> = (D<sub>w</sub>² − D<sub>c</sub>²)/D<sub>c</sub>²<br>C<sub>o</sub> = (D<sub>w</sub> − D<sub>t</sub>)/D<sub>t</sub>",rows:[["A<sub>r</sub>","(52² − 48²)/48²","17.36 %"],["C<sub>o</sub>","(100 − 90)/90","11.11 %"]],answer:"17.36 % (acceptable for stiff soils, too high for soft sensitive clays by IS 1892); 11.11 % (PW keys).",meaning:"A thick-walled tube disturbs the sample it takes.",mistakes:"Dividing by the outer diameter."},
{t:"Planning the investigation for the hospital",level:"pre",given:"Hospital block 45 m × 18 m, four storeys, on a site of about 0.3 ha; isolated footings expected up to 2.5 m wide at 1.5 m depth.",req:"Number, location and depth of boreholes.",assume:"IS 1892:2021 Table 2 and cl. 5.6.3.",eq:"depth of the holes = depth of the footing + 2B to 3B",rows:[["Building plan < 50 m, height < 50 m, site < 0.4 ha","Table 2 (ii): corners and centre","5 boreholes"],["Depth below founding","2 to 3 × 2.5 m","5 to 7.5 m"],["Below ground","1.5 + 7.5","about 9 m, deeper if the soft clay continues"]],answer:"Five boreholes (four corners and centre), each to about 9 m, extended until stiff strata or the 10 % stress criterion is met.",meaning:"Here the pond clay would have been found at the first borehole.",mistakes:"Stopping at the founding level."},
{t:"Correcting an SPT value",level:"basic",given:"Saturated fine sand below the water table, observed N = 25.",req:"N after dilatancy correction.",assume:"PW's rule.",eq:"N′ = 15 + (N − 15)/2",rows:[["N′","15 + 10/2","20"]],answer:"20.",meaning:"Dense fine sands below water resist the hammer briefly through negative pore pressure: the raw count overstates their strength.",mistakes:"Applying the correction when N ≤ 15."}],
apply:`<div class="apply">
<p><span class="tag mand">Code requires</span>IS 1892:2021 cl. 5.6.3.1: "the investigation shall be carried out to a minimum depth to which the increase in stress level due to the foundation load is lesser than 10 percent of the in-situ stress level."</p>
<p><span class="tag rec">Code permits / recommends</span>IS 1892:2021 Table 2 (disposition of boreholes) and cl. 5.6.3.2 (depth guidelines); "Boreholes are preferred over trial pits."</p>
<p><span class="tag rec">Good practice</span>The bore log records depth, strata description, groundwater level, sample types and depths, SPT N values and test results; it goes into the design file with the design calculations.</p></div>`,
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
remember:["IS 1892: depth to where Δσ < 10 % of in-situ σ; footings 2–3B, rafts 1–2B, piles ≥ 5 m or 5D below tip.","Boreholes: one at centre (small building); corners + centre (~0.4 ha); grid ≤ 50 m.","A_r = (D_w² − D_c²)/D_c²; ≤ 20 % stiff, ≤ 10 % soft sensitive clays.","SPT: 63.5 kg, 750 mm; dilatancy N′ = 15 + (N − 15)/2."],
formulas:[["Area ratio","A_r = (D_w² − D_c²)/D_c²"],["Outside clearance","(D_w − D_t)/D_t"],["Dilatancy correction","N′ = 15 + (N − 15)/2"]],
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
theory:`<h4>Stabilisation</h4>
<ul class="plain"><li>Mechanical: blend soils for a good grading, then compact.</li><li>Lime: cation exchange and flocculation reduce plasticity and swell immediately; pozzolanic reactions add strength over time (typically 2–8 % lime for clays).</li><li>Cement: binds granular and low-plasticity soils. Bitumen: waterproofs and binds sands. Chemical and fly-ash stabilisation.</li></ul>
<h4>Soft clays</h4>
<ul class="plain"><li><b>Preloading</b> (surcharge) to consolidate the clay before construction; <b>vertical drains</b> (sand drains, prefabricated vertical drains) shorten the drainage path to the drain spacing, so radial consolidation finishes in months instead of years.</li><li>Stone columns: reinforce and drain soft clays; vibro-replacement.</li></ul>
<h4>Loose sands</h4>
<p>Vibroflotation, dynamic compaction (heavy weights dropped repeatedly), blasting; compaction piles.</p>
<h4>Grouting</h4>
<p>Cement, chemical or bentonite grouts injected to fill voids, reduce permeability or strengthen.</p>
<h4>Geosynthetics</h4>
<p>Geotextiles (separation, filtration, drainage), geogrids (reinforcement of slopes, walls, bases), geomembranes (containment: canal and landfill liners), geocells (confinement), geocomposites. The function, not the product, is chosen first.</p>
<h4>Expansive soils</h4>
<ul class="plain"><li>Identification: high w<sub>L</sub> and PI, high activity, free swell index FSI = (V<sub>d</sub> − V<sub>k</sub>)/V<sub>k</sub> × 100 (volume of 10 g dry soil in water vs in kerosene); swelling pressure test.</li>
<li>Remedies: replace the top soil; cohesive non-swelling (CNS) layer; moisture barriers and wide aprons to keep moisture steady; lime stabilisation; <b>under-reamed piles</b> taking the load below the active zone (Act 7.3); grade beams kept clear of the ground.</li></ul>
<p class="trap"><b>Exam traps.</b> Lime reduces plasticity (raises w<sub>P</sub>, lowers PI) and swell. Vertical drains speed consolidation; they do not reduce its amount. Geotextiles filter; geomembranes do not let water through.</p>`,
deriv:[],
solved:[
{t:"Is the clinic soil expansive?",level:"basic",given:"10 g of oven-dried soil settles to 18 cm³ in water and 10 cm³ in kerosene.",req:"Free swell index.",assume:"Standard procedure.",eq:"FSI = (V<sub>d</sub> − V<sub>k</sub>)/V<sub>k</sub> × 100",rows:[["FSI","(18 − 10)/10 × 100","80 %"]],answer:"80 %: a highly expansive soil.",meaning:"Expect large swelling pressures under floors and shallow footings.",mistakes:"Swapping the two volumes."},
{t:"Preloading the school's neighbour plot",level:"pre",given:"The school's clay (3.7) would settle 190 mm under a new two-storey block, 9 years to 90 %. A surcharge is placed to consolidate it first.",req:"Settlement to achieve before removing the surcharge; effect of drains at 1.5 m triangular spacing with 0.3 m diameter.",assume:"Surcharge equal to the final building load; triangular pattern d<sub>e</sub> = 1.05s.",eq:"S<sub>needed</sub> = U × S<sub>final</sub><br>n = d<sub>e</sub>/d<sub>w</sub>",rows:[["Settlement at U = 90 %","0.9 × 190","171 mm"],["Drain influence diameter","1.05 × 1.5","1.58 m"],["n","1.58/0.3","5.25"]],answer:"Monitor until about 171 mm has occurred; with drains the drainage path is about 0.8 m sideways instead of 4 m down, so the time falls from years to months (radial consolidation, Barron's theory).",meaning:"Drains change how fast, not how much.",mistakes:"Expecting drains to reduce the final settlement."}],
apply:`<div class="apply">
<p><span class="tag rec">Good practice</span>On black cotton soil: replace the top 0.5–1 m below floors with granular or CNS material, provide wide plinth aprons, avoid trees near walls, and found on under-reamed piles below the zone of seasonal moisture change.</p>
<p><span class="tag acad">Academic simplification</span>Swelling depends on initial water content, density and confinement; one index does not predict heave.</p></div>`,
code:[],codeNote:`IS 2911 (Part 3, under-reamed piles) and IS 9451 (CNS layer) are not on disk; IS 2720 Part 40 (free swell) is not on disk.`,
relief:"The school's east wing is underpinned and its doors close again; children walk back through the gate. The clinic's floor is relaid on a non-swelling cushion, and the first patients are seen.",
blessing:"Bhūmi Devī, the earth: the ground accepts the load.",
stops:`Soil has no spite; montmorillonite swells because water enters between its sheets. The respect Bhagavān Viśvakarmā asks for is engineering respect: measure the swell, and design for it.`,
practice:[
{level:"basic",q:"Vertical sand drains in a soft clay:",o:["Reduce the final settlement","Speed up consolidation","Increase the void ratio","Prevent swelling"],a:1,w:"They shorten the drainage path."},
{level:"basic",q:"The free swell index of a soil whose 10 g sample occupies 18 cm³ in water and 10 cm³ in kerosene is:",o:["8 %","44 %","80 %","180 %"],a:2,w:"(18 − 10)/10."},
{level:"pre",q:"Adding lime to an expansive clay generally:",o:["Increases plasticity","Reduces plasticity and swell","Increases swell","Has no effect"],a:1,w:"Cation exchange and flocculation."},
{level:"pre",q:"The geosynthetic used mainly as an impermeable barrier is a:",o:["Geotextile","Geogrid","Geomembrane","Geocell"],a:2,w:"Containment function."},
{level:"pre",q:"A suitable foundation for a light building on deep black cotton soil is:",o:["Raft on the surface","Under-reamed piles","Isolated footings at 0.5 m","Strip footing on the surface"],a:1,w:"They anchor below the active zone."},
{level:"main",ar:true,q:"Assertion (A): Vibroflotation is effective in loose sands but not in clays. Reason (R): Vibration rearranges cohesionless grains but cannot quickly expel water from low-permeability clays.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"Densification needs fast drainage."}],
remember:["Lime: lowers PI and swell; cement and bitumen for granular soils.","Preload + vertical drains: faster consolidation, same amount.","Stone columns (clays), vibroflotation and dynamic compaction (sands).","Geotextile: separate/filter/drain; geogrid: reinforce; geomembrane: contain.","Expansive soils: FSI, CNS layer, moisture control, under-reamed piles."],
formulas:[["Free swell index","FSI = (V_d − V_k)/V_k × 100"],["Drain influence diameter","d_e = 1.05s (triangular), 1.128s (square)"]],
sources:["PW; Geotechnical Engineering; Soil Stabilisation and Foundation in Expansive Soil (class notes; DPP with typed key)","Numbers in qa/act3_checks.py"]
});
