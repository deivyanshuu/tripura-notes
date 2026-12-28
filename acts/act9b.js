/* Act 9: chapters 9.5–9.8. Numbers: _build/curriculum/qa/act9_checks.py */
NAGAR.q(9,{
t:"Why did the godown beam twist sideways?",short:"Beams and beam–columns",
sub:"Laterally supported beams: plastic moment, shear, high shear; web buckling and crippling; laterally unsupported beams: lateral–torsional buckling; deflection; beam–columns: interaction",
builds:`<a href="#act9-q1">9.1 Section strength</a>, <a href="#act5-q10">5.10 Deflection</a>`,leads:`<a href="#act9-q6">9.6 Plate girders</a>`,
walk:{place:"The grain godown",sk:"bend",why:["poor engineering"],sees:"A steel beam carrying the godown's mezzanine has not just sagged: its top flange has swung sideways and the whole section has rolled over. The timber planks it carried were never fixed to it, so nothing held its compression flange."},
talk:[
["n","The godown, dim and dusty. A long steel beam above the grain sacks has rolled onto its side like a fainting man."],
["d","It didn't bend down. It bent sideways and twisted."],
["v","Lateral–torsional buckling. The top flange of a beam is in compression: it is a column lying on its side, and like any column it wants to buckle, sideways. If nothing holds it, the whole section twists as it goes. A beam that is strong enough on paper fails at a fraction of its strength."],
["d","And the planks would have held it if they had been fixed."],
["v","Exactly. Restraint is everything in steel beams."]],
feeling:`<p>A steel I-beam is very stiff in its plane and very flexible sideways. If its compression flange is held laterally (by a slab or properly fixed decking), it can reach its full plastic moment. If not, it buckles laterally and twists at a moment set by its span, its lateral stiffness and its torsional stiffness. The longer the unbraced length, the lower the moment.</p>`,
voice:{who:"The godown beam speaks",text:`<p>I was strong enough to carry the grain if I could stand upright. Nothing held my top flange, so I leaned and turned, and my strength ran out at less than half. Fix the planks to me.</p>`},
theory:`<h4>Laterally supported beams (cl. 8.2.1)</h4>
<p>M<sub>d</sub> = β<sub>b</sub>Z<sub>p</sub>f<sub>y</sub>/γ<sub>m0</sub> (V ≤ 0.6V<sub>d</sub>); under high shear the moment capacity is reduced (cl. 9.2). Web checks: shear buckling when d/t<sub>w</sub> &gt; 67ε; web buckling and crippling under concentrated loads and at supports (bearing stiffeners where needed).</p>
<h4>Laterally unsupported beams (cl. 8.2.2)</h4>
<div class="eq">M<sub>d</sub> = β<sub>b</sub>Z<sub>p</sub>f<sub>bd</sub>, f<sub>bd</sub> = χ<sub>LT</sub>f<sub>y</sub>/γ<sub>m0</sub><br>λ<sub>LT</sub> = √(β<sub>b</sub>Z<sub>p</sub>f<sub>y</sub>/M<sub>cr</sub>)<br>φ<sub>LT</sub> = 0.5[1 + α<sub>LT</sub>(λ<sub>LT</sub> − 0.2) + λ<sub>LT</sub>²]</div>
<p>α<sub>LT</sub> = 0.21 rolled, 0.49 welded. Elastic critical moment (simply supported, uniform moment, Annex E): M<sub>cr</sub> = √{(π²EI<sub>y</sub>/L<sub>LT</sub>²)[GI<sub>t</sub> + π²EI<sub>w</sub>/L<sub>LT</sub>²]}, with warping constant I<sub>w</sub> ≈ I<sub>y</sub>h<sub>f</sub>²/4.</p>
<h4>Deflection and beam–columns</h4>
<p>Deflection limits are in IS 800 Table 6 (typically span/300 for floor beams under imposed load, depending on the element). Beam–columns: section check by reduced plastic moment; member check (cl. 9.3.2.2) by P/P<sub>d</sub> + K<sub>y</sub>C<sub>my</sub>M<sub>y</sub>/M<sub>dy</sub> + K<sub>LT</sub>M<sub>z</sub>/M<sub>dz</sub> ≤ 1 (and the companion inequality).</p>
<p class="trap"><b>Exam traps.</b> LTB depends on the unbraced length of the compression flange, not the span. Fixing decking to the compression flange (top, in sagging) prevents it. In cantilevers and continuous beams the bottom flange is in compression near supports.</p>`,
solved:[
{t:"The godown beam, restrained and unrestrained",level:"main",given:"The I-section of 9.1 (h 300, b<sub>f</sub> 140, t<sub>f</sub> 12.4, t<sub>w</sub> 7.5; Z<sub>p</sub> = 641.3 × 10³ mm³), simply supported over 6 m, E250; G = 76.9 kN/mm².",req:"M<sub>d</sub> when fully restrained; when unrestrained over 6 m; when braced at 2 m.",assume:"Uniform moment, plate properties without fillets, α<sub>LT</sub> = 0.21.",eq:"λ<sub>LT</sub> = √(Z<sub>p</sub> f<sub>y</sub>/M<sub>cr</sub>)<br>φ<sub>LT</sub> = 0.5[1 + 0.21(λ<sub>LT</sub> − 0.2) + λ<sub>LT</sub>²]<br>χ<sub>LT</sub> = 1/[φ<sub>LT</sub> + √(φ<sub>LT</sub>² − λ<sub>LT</sub>²)]<br>M<sub>d</sub> = χ<sub>LT</sub> Z<sub>p</sub> f<sub>y</sub>/1.10",rows:[["Restrained M<sub>d</sub>","641 300 × 250/1.10; w<sub>u</sub> = 8 × 145.7/6²","145.7 kN·m (w<sub>u</sub> up to 32.4 kN/m)"],["I<sub>y</sub>, I<sub>t</sub>, I<sub>w</sub>","(2 × 12.4 × 140³ + 275.2 × 7.5³)/12; (2 × 140 × 12.4³ + 275.2 × 7.5³)/3; I<sub>y</sub> × 287.6²/4","5.68 × 10⁶ mm⁴; 2.17 × 10⁵ mm⁴; 1.17 × 10¹¹ mm⁶"],["M<sub>cr</sub> (6 m)","√[(π²EI<sub>y</sub>/L²)(GI<sub>t</sub> + π²EI<sub>w</sub>/L²)] = √[311 400 × (1.67 × 10¹⁰ + 0.64 × 10¹⁰)]","84.8 kN·m"],["λ<sub>LT</sub>","√(641.3 × 10³ × 250/84.8 × 10⁶)","1.375"],["χ<sub>LT</sub>","φ<sub>LT</sub> = 0.5(1 + 0.21 × 1.175 + 1.375²) = 1.569; 1/[1.569 + √(1.569² − 1.375²)]","0.430"],["M<sub>d</sub> unrestrained","0.430 × 145.7","62.7 kN·m (43 %)"],["Braced at 2 m","L = 2 m: M<sub>cr</sub> = 457 kN·m, λ<sub>LT</sub> = √(160.3/457) = 0.592, φ<sub>LT</sub> = 0.716, χ<sub>LT</sub> = 0.893; 0.893 × 145.7","130.1 kN·m (89 %)"]],answer:"Unrestrained over 6 m the beam has 43 % of its restrained strength; bracing at 2 m recovers 89 %.",meaning:"The godown beam carried a load safe for a restrained beam, but it was not restrained.",mistakes:"Using the span instead of the distance between lateral restraints."}],
apply:`<div class="apply">
<p><span class="tag mand">Code requires</span>IS 800 cl. 8.2.1 (supported), 8.2.2 and Annex E (unsupported), 8.4 shear, Table 6 deflection.</p>
<p><span class="tag rec">Good practice</span>Fix decking positively to the compression flange; provide lateral restraint at supports (torsional restraint) and at intervals.</p>
<p><span class="tag acad">Academic simplification</span>M<sub>cr</sub> here is for uniform moment; other moment shapes raise it (C<sub>1</sub> factors).</p></div>`,
code:[],
stops:`A beam does not "lean" from weakness of will: lateral–torsional buckling is a bifurcation of equilibrium at M<sub>cr</sub>, set by EI<sub>y</sub>, GI<sub>t</sub> and EI<sub>w</sub> over the unbraced length.`,
practice:[
{level:"basic",q:"Lateral–torsional buckling of a simply supported beam under gravity load is prevented by restraining:",o:["The tension flange","The compression flange","The web","The supports only"],a:1,w:"The flange that would buckle."},
{level:"basic",q:"Imperfection factor α<sub>LT</sub> for rolled sections:",o:["0.21","0.34","0.49","0.76"],a:0,w:"cl. 8.2.2."},
{level:"pre",q:"Shear area of a rolled I-section bending about its major axis:",o:["b<sub>f</sub>t<sub>f</sub>","ht<sub>w</sub>","dt<sub>w</sub>","2b<sub>f</sub>t<sub>f</sub>"],a:1,w:"cl. 8.4.1.1."},
{level:"pre",q:"Web shear buckling must be checked (unstiffened web) when d/t<sub>w</sub> exceeds:",o:["42ε","67ε","84ε","200ε"],a:1,w:"cl. 8.4.2.1."},
{level:"pre",q:"High shear in a beam is defined as V exceeding:",o:["0.4V<sub>d</sub>","0.5V<sub>d</sub>","0.6V<sub>d</sub>","0.8V<sub>d</sub>"],a:2,w:"cl. 8.2.1.3."},
{level:"main",ar:true,q:"Assertion (A): A deep, narrow I-section is more prone to lateral–torsional buckling than a broad-flanged one of equal Z<sub>p</sub>. Reason (R): Its minor-axis stiffness EI<sub>y</sub> is smaller.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"M<sub>cr</sub> grows with I<sub>y</sub>."}],
remember:["Supported: M_d = β_b Z_p f_y/γ_m0 (V ≤ 0.6 V_d).","Unsupported: M_d = β_b Z_p χ_LT f_y/γ_m0; λ_LT = √(β_b Z_p f_y/M_cr); α_LT 0.21 rolled, 0.49 welded.","M_cr = √[(π² E I_y/L²)(G I_t + π² E I_w/L²)].","Restrain the compression flange.","Web shear buckling if d/t_w > 67ε."],
formulas:[["Elastic critical moment","M_cr = √[(π² E I_y/L²)(G I_t + π² E I_w/L²)]"],["LTB slenderness","λ_LT = √(β_b Z_p f_y/M_cr)"],["Reduction","χ_LT = 1/[φ_LT + √(φ_LT² − λ_LT²)]"]],
sources:["IS 800:2007 cl. 8.2, 8.4, Annex E","PW; Steel; Beams (class notes, DPP)","Numbers in qa/act9_checks.py"]
});

NAGAR.q(9,{
t:"What does the workshop crane do to its girder?",short:"Plate girders and gantry girders",
sub:"Plate girders: economical depth, flanges, web, stiffeners, tension field; gantry girders: wheel loads, impact, lateral surge and longitudinal forces, maximum moment under moving loads, section checks",
builds:`<a href="#act9-q5">9.5 Beams</a>, <a href="#act6-q7">6.7 Influence lines</a>`,leads:`<a href="#act9-q7">9.7 Industrial roofs</a>`,
walk:{place:"The railway workshop",sk:"crane",why:["poor engineering"],sees:"In the abandoned railway workshop, the overhead crane's runway girder is cracked at its top flange near a support, and the crane rail beside it is worn into a step. The girder was designed for the crane's static weight only."},
talk:[
["n","The workshop, high and quiet, with a crane parked over an empty pit."],
["d","The crane weighs what it weighs. Why would its girder crack?"],
["v","Because the crane does not stand still. It moves, starts, stops and swings its load. Its wheels hammer the rail (impact), the trolley's braking pushes the girder sideways (surge), and the crane's own braking pushes along it. And the loads move, so the worst moment comes at a particular wheel position."],
["d","A girder that carries a moving, restless burden."],
["v","Let's find that worst position, and add what the moving adds."]],
feeling:`<p>A plate girder is a beam built up from plates when no rolled section is deep enough: flanges carry the moment, the web carries the shear, and stiffeners keep the thin web from buckling. A gantry girder carries crane wheels; it is designed for the vertical wheel loads with impact, a horizontal surge at rail level, and longitudinal braking forces, with the wheels placed for maximum effect (influence lines, 6.7).</p>`,
voice:{who:"The crane girder speaks",text:`<p>They designed me for a crane at rest. Every day it rolled, braked and swung its load, and I felt each blow in my top flange. Design me for a crane at work.</p>`},
theory:`<h4>Plate girders</h4>
<ul class="plain"><li>Economical depth (textbook rule): d ≈ (Mk/f<sub>y</sub>)<sup>1/3</sup> with k = d/t<sub>w</sub> (about 100–200); flange area A<sub>f</sub> ≈ M/(f<sub>y</sub>d).</li>
<li>Web: thin webs rely on stiffeners: transverse (intermediate) stiffeners raise the shear buckling strength; bearing stiffeners at supports and under heavy concentrated loads; longitudinal stiffeners for very deep webs. Shear buckling by the simple post-critical method or tension field action (cl. 8.4.2).</li></ul>
<h4>Gantry girder loads (IS 875 Part 2:1987, cl. 6.3)</h4>
<ul class="plain"><li>Vertical impact: 25 % of the maximum static wheel load (EOT cranes), 10 % (hand cranes).</li>
<li>Lateral surge (across the rails): 5 % of crab plus lifted weight for ordinary electric and hand cranes, 10 % for cranes whose trolley has a rigid mast (steel-mill cranes). It acts on one rail, shared by the wheels on that rail.</li>
<li>Design the girder for the vertical load with either the surge or the longitudinal force.</li>
<li>Longitudinal (along the rails): 5 % of the static wheel loads.</li></ul>
<p>Maximum moment for two equal wheel loads W at spacing a on span L (a &lt; 0.586L): place them so that the span centre bisects the distance between their resultant and the nearer load; M<sub>max</sub> = W(L − a/2)²/(2L). Sections: an I-section with a channel on the top flange to resist surge; checked for biaxial bending, LTB, web crippling under wheels and deflection (tight limits for crane girders).</p>
<p class="trap"><b>Exam traps.</b> Many class notes and older exam keys (PW too) use 10 % surge for every electric crane, sometimes shared between both rails. Use the figure the question gives; if it gives none, state your assumption. Impact is on the vertical wheel loads only. Surge acts at rail level on the top flange (the channel). For two loads, the maximum moment is under the load nearer the centre.</p>`,
deriv:[{t:"Absolute maximum moment, two equal loads",open:true,steps:["Loads W at x and x + a; resultant 2W at x + a/2.","Moment under the first load: M = R<sub>A</sub>x with R<sub>A</sub> = 2W(L − x − a/2)/L.","dM/dx = 0 gives x = L/2 − a/4: the span centre bisects the first load and the resultant.","Substituting: M<sub>max</sub> = 2W(L/2 − a/4)²/L = W(L − a/2)²/(2L)."],res:"M_max = W(L − a/2)²/(2L)"}],
solved:[
{t:"Loads on the workshop gantry",level:"main",given:"EOT crane: capacity 100 kN, crab 30 kN, bridge 150 kN, crane span 12 m, minimum hook approach 1 m; two wheels per end at 3 m centres; gantry span 6 m (simply supported).",req:"Wheel loads, maximum vertical moment with impact, surge moment, longitudinal force.",assume:"Allowances of IS 875 Part 2 for an ordinary electric crane, surge on one rail; self-weight of gantry ignored here.",eq:"M<sub>max</sub> = W(L − a/2)²/(2L)",rows:[["End reaction (crab at 1 m)","130 × 11/12 + 150/2","194.2 kN"],["Static wheel load","194.2/2","97.1 kN"],["With 25 % impact","1.25 × 97.1","121.4 kN"],["M<sub>max</sub>","W(L − a/2)²/(2L), a = 3 m: 121.4 × (6 − 1.5)²/12","204.8 kN·m (> single-wheel 182.0)"],["Surge per wheel","0.05 × 130/2","3.25 kN"],["Horizontal moment","204.8 × 3.25/121.4","5.49 kN·m"],["Longitudinal","0.05 × 2 × 97.1","9.71 kN per rail"]],answer:"Design for 205 kN·m vertical (before load factors), 5.5 kN·m horizontal at the top flange, and 9.7 kN along the rail.",meaning:"Static design alone would have missed a quarter of the vertical load and all of the horizontal ones.",mistakes:"Putting both wheels symmetric about mid-span."},
{t:"Depth of a plate girder",level:"pre",given:"M = 3000 kN·m, E250, chosen d/t<sub>w</sub> = 150.",req:"Economical depth.",assume:"Textbook rule.",eq:"d = (Mk/f<sub>y</sub>)<sup>1/3</sup>",rows:[["d","(3000 × 10⁶ × 150/250)<sup>1/3</sup>","1216 mm"],["t<sub>w</sub>","1216/150","8.1 → 10 mm"]],answer:"About 1.2 m deep, 10 mm web.",meaning:"Deeper girders need less flange; the web is then thin and needs stiffeners.",mistakes:"Using a rolled section where none is deep enough."}],
apply:`<div class="apply">
<p><span class="tag mand">Code requires</span>IS 800 cl. 8.4.2 (shear buckling), 8.7 (stiffeners). Crane allowances: IS 875 (Part 2):1987 cl. 6.3.</p>
<p><span class="tag rec">Good practice</span>Fatigue checks for crane girders (IS 800 Section 13); rail clamps and end stops; inspect welds at the top flange.</p>
<p><span class="tag acad">Academic simplification</span>Wheel loads are treated as static with an impact factor; real dynamic effects depend on speed and rail joints.</p></div>`,
code:[],
stops:`A girder does not "feel each blow"; but stress cycles do accumulate as fatigue damage, which is why crane girders crack at welded top-flange details after many cycles.`,
practice:[
{level:"basic",q:"Vertical impact allowance for EOT crane gantry girders (IS 875 Part 2):",o:["10 %","25 %","50 %","5 %"],a:1,w:"Of the maximum static wheel load."},
{level:"basic",q:"By IS 875 (Part 2):1987, the lateral surge of an ordinary electric overhead crane is:",o:["5 % of wheel loads","5 % of crab + lifted load, on one rail","25 % of crane weight","None"],a:1,w:"cl. 6.3(c). 10 % is for trolleys with a rigid mast."},
{level:"pre",q:"For two equal moving loads, the absolute maximum moment occurs under a load when the span centre bisects:",o:["The two loads","That load and the resultant","The resultant and the support","The support and the load"],a:1,w:"Derived above."},
{level:"pre",q:"Bearing stiffeners in a plate girder are provided:",o:["At mid-span","At supports and under concentrated loads","Along the flange","Only in compression flanges"],a:1,w:"To carry local loads into the web."},
{level:"pre",q:"Gantry girders often carry a channel on the top flange to resist:",o:["Vertical load","Lateral surge","Torsion only","Longitudinal force"],a:1,w:"Horizontal bending at rail level."},
{level:"main",ar:true,q:"Assertion (A): Tension field action allows a thin stiffened web to carry shear beyond its elastic buckling load. Reason (R): After buckling, diagonal tension develops in the web panels, anchored by the flanges and stiffeners.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"Post-buckling reserve."}],
remember:["Economical depth d ≈ (Mk/f_y)^1/3.","Crane: impact 25 % (EOT) / 10 % (hand); surge 5 % of crab + load on one rail (10 % with a rigid mast); longitudinal 5 %.","Two loads: M_max = W(L − a/2)²/2L.","Stiffeners: bearing, intermediate, longitudinal.","Tension field: post-buckling shear."],
formulas:[["Economical depth","d = (Mk/f_y)^1/3"],["Two moving loads","M_max = W(L − a/2)²/(2L)"],["Flange area","A_f ≈ M/(f_y d)"]],
sources:["PW; Steel; Plate Girders, Gantry Girder (class notes, DPP)","IS 800:2007 cl. 8.4.2, 8.7","Numbers in qa/act9_checks.py"]
});

NAGAR.q(9,{
t:"Why did the storm lift the market shed's roof?",short:"Industrial roofs and wind",
sub:"Roof truss types and pitch; loads: dead, imposed, wind (IS 875 Part 3:2015: V<sub>z</sub>, p<sub>z</sub>, p<sub>d</sub>, pressure coefficients); load reversal; purlins; truss member design; bracing",
builds:`<a href="#act1-q6">1.6 Trusses</a>, <a href="#act9-q3">9.3 Tension</a>, <a href="#act9-q4">9.4 Compression</a>`,leads:`<a href="#act9-q8">9.8 Plastic analysis</a>`,
walk:{photo:"a9-roof",place:"The old market shed",sk:"roof",why:["climate change","poor engineering"],sees:"The old market shed's roof lies upside down in the next field. Its trusses had been designed for their own weight and sheeting only; the bottom chords were light flats that buckled when the wind lifted the roof, and the holding-down bolts pulled out."},
talk:[
["n","An empty frame of columns; the roof is a crumpled heap a hundred metres away."],
["d","The wind blew down on it and broke it?"],
["v","The wind sucked it up. Air flowing over a roof lowers the pressure above it; air entering through open sides raises the pressure below. The roof became a wing. Its trusses had been designed only for gravity, so their bottom chords were thin flats, good in tension. When the load reversed, those flats were in compression, and they buckled at once."],
["d","And the storms are stronger than when it was built."],
["v","Climate change sharpens the case for designing every light roof for uplift. Let's compute the wind pressure the code asks for."]],
feeling:`<p>For a heavy roof, gravity governs; for a light steel-sheeted roof, wind suction often exceeds the dead load, so the net load reverses. Members designed as ties become struts and must be checked for buckling; purlins and holding-down bolts must hold the roof down; bracing carries the longitudinal wind to the foundations.</p>`,
voice:{who:"The bottom chord speaks",text:`<p>I was a thin flat, made to be pulled. The storm pushed me instead, and I folded like paper. Make me an angle, brace me, and I will hold either way.</p>`},
theory:`<h4>Trusses and loads</h4>
<p>Types: Pratt, Howe, Fink, fan, north-light, quadrangular; pitch about 1/4 to 1/6 of span for sheeted roofs. Loads: dead (sheeting, purlins, self-weight), imposed (IS 875 Part 2, reduced on sloping roofs), wind (IS 875 Part 3).</p>
<h4>Wind (IS 875 Part 3:2015)</h4>
<div class="eq">V<sub>z</sub> = V<sub>b</sub> × k<sub>1</sub> × k<sub>2</sub> × k<sub>3</sub> × k<sub>4</sub><br>p<sub>z</sub> = 0.6V<sub>z</sub>²<br>p<sub>d</sub> = K<sub>d</sub>K<sub>a</sub>K<sub>c</sub>p<sub>z</sub> ≥ 0.7p<sub>z</sub></div>
<ul class="plain"><li>k<sub>1</sub> risk (life), k<sub>2</sub> terrain and height, k<sub>3</sub> topography, k<sub>4</sub> importance for cyclonic regions.</li>
<li>K<sub>d</sub> = 0.90 for buildings (1.0 in cyclone regions and for local pressures); K<sub>a</sub> 1.0 (≤ 10 m²), 0.9 (25 m²), 0.8 (≥ 100 m²); K<sub>c</sub> = 0.90 for frames of clad buildings when roof and internal pressures act in opposite senses.</li>
<li>Wind load F = (C<sub>pe</sub> − C<sub>pi</sub>)Ap<sub>d</sub>; C<sub>pi</sub> ±0.2 (few openings), ±0.5 (medium), up to ±0.7 for large openings.</li></ul>
<h4>Purlins and members</h4>
<p>Purlins (angle, channel, cold-formed Z) span between trusses as continuous beams under gravity and uplift. Truss members: tension (9.3) and compression (9.4) for the worst of gravity and wind combinations (0.9 DL + 1.5 WL for uplift); bottom chords checked for reversal and laterally braced.</p>
<p class="trap"><b>Exam traps.</b> p<sub>d</sub> may not be taken below 0.7p<sub>z</sub>. With light roofs, the governing case for the bottom chord is often uplift (compression). Use 0.9 × dead load when it resists.</p>`,
solved:[
{t:"Design wind pressure on the new market shed",level:"main",given:"V<sub>b</sub> = 47 m/s; k<sub>1</sub> = k<sub>3</sub> = k<sub>4</sub> = 1.0; k<sub>2</sub> = 1.0 (terrain category 2, about 10 m); frame tributary area 6 m × 24 m; roofing dead load 0.30 kN/m²; net pressure coefficient on the windward roof slope taken as −1.0 (suction) for illustration.",req:"p<sub>z</sub>, p<sub>d</sub>, net uplift.",assume:"K<sub>d</sub> 0.9, K<sub>a</sub> 0.8 (144 m²), K<sub>c</sub> 0.9.",eq:"p<sub>z</sub> = 0.6V<sub>z</sub>²<br>p<sub>d</sub> = K<sub>d</sub>K<sub>a</sub>K<sub>c</sub>p<sub>z</sub> ≥ 0.7p<sub>z</sub>",rows:[["V<sub>z</sub>","47 × 1 × 1 × 1","47 m/s"],["p<sub>z</sub>","0.6 × 47²","1325 N/m²"],["K<sub>d</sub>K<sub>a</sub>K<sub>c</sub>p<sub>z</sub>","0.9 × 0.8 × 0.9 × 1325","859 N/m²"],["Floor 0.7p<sub>z</sub>","0.7 × 1325","928 N/m² (governs)"],["Net uplift","0.928 × 1.0 − 0.30","0.63 kN/m² upward"]],answer:"p<sub>d</sub> = 0.93 kN/m²; the roof is lifted with 0.63 kN/m² net (before load factors).",meaning:"The bottom chord must be designed as a strut for this case, and the holding-down bolts as ties.",mistakes:"Applying all three K factors without the 0.7p<sub>z</sub> floor."}],
apply:`<div class="apply">
<p><span class="tag mand">Code requires</span>IS 875 (Part 3):2015 cl. 7.2 (quoted below); pressure coefficients from its Tables (not transcribed here; the −1.0 above is illustrative).</p>
<p><span class="tag rec">Good practice</span>Angle bottom chords with lateral ties; sag rods for purlins; adequate holding-down bolts; bracing in end bays.</p>
<p><span class="tag acad">Academic simplification</span>Quasi-static wind; flexible and tall structures need dynamic (gust factor) analysis.</p></div>`,
code:[{cite:"IS 875 (Part 3):2015, cl. 7.2, 7.2.1, 7.2.2, 7.3.3.13 (text on disk)",kind:"mandatory",text:`<p>7.2: "p<sub>z</sub> = 0.6 V<sub>z</sub>² … The design wind pressure p<sub>d</sub> can be obtained as, p<sub>d</sub> = K<sub>d</sub> K<sub>a</sub> K<sub>c</sub> p<sub>z</sub> … The value of p<sub>d</sub>, however shall not be taken as less than 0.70 p<sub>z</sub>." 7.2.1: for buildings "a factor of 0.90 may be used on the design wind pressure … For the cyclone affected regions also the factor K<sub>d</sub> shall be taken as 1.0." Table 4: K<sub>a</sub> 1.0 (≤ 10 m²), 0.9 (25 m²), 0.8 (≥ 100 m²). 7.3.3.13: "a reduction factor of K<sub>c</sub> = 0.90 may be used over the building envelope when roof is subjected to pressure and internal pressure is suction, or vice-versa."</p>`}],
stops:`A flat strip does not "fold like paper" by fate: its slenderness as a strut is enormous (thickness a few mm), so its buckling load in compression is close to zero.`,
practice:[
{level:"basic",q:"As per IS 875 Part 3:2015, p<sub>z</sub> =",o:["0.6V<sub>z</sub>","0.6V<sub>z</sub>²","0.5ρV<sub>z</sub>","0.06V<sub>z</sub>²"],a:1,w:"cl. 7.2.",src:"IS 875 (Part 3):2015 cl. 7.2"},
{level:"basic",q:"The design wind pressure p<sub>d</sub> shall not be less than:",o:["0.5p<sub>z</sub>","0.7p<sub>z</sub>","0.9p<sub>z</sub>","p<sub>z</sub>"],a:1,w:"cl. 7.2."},
{level:"pre",q:"K<sub>d</sub> for buildings outside cyclone regions:",o:["0.8","0.9","1.0","1.1"],a:1,w:"cl. 7.2.1."},
{level:"pre",q:"In a light steel roof under wind uplift, the bottom chord of a truss:",o:["Stays in tension","May go into compression","Carries no force","Is in bending only"],a:1,w:"Reversal."},
{level:"pre",q:"K<sub>a</sub> for a tributary area of 100 m² or more:",o:["1.0","0.9","0.8","0.7"],a:2,w:"Table 4."},
{level:"main",ar:true,q:"Assertion (A): Light steel roofs must be checked for the load combination 0.9 DL + 1.5 WL. Reason (R): Dead load resists uplift and must not be overestimated.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"Favourable dead load factor 0.9."}],
remember:["V_z = V_b k_1 k_2 k_3 k_4; p_z = 0.6 V_z²; p_d = K_d K_a K_c p_z ≥ 0.7 p_z.","K_d 0.9 (buildings), K_a 1.0/0.9/0.8, K_c 0.9.","F = (C_pe − C_pi)A p_d; C_pi ±0.2/±0.5.","Light roofs: uplift reverses chords.","0.9 DL + 1.5 WL."],
formulas:[["Wind pressure","p_z = 0.6 V_z²"],["Design pressure","p_d = K_d K_a K_c p_z ≥ 0.7 p_z"],["Wind force","F = (C_pe − C_pi) A p_d"]],
sources:["IS 875 (Part 3):2015 cl. 7.2, Table 4, 7.3.3.13 (text on disk)","PW; Steel; Industrial Roof Truss (class notes, DPP)","Numbers in qa/act9_checks.py"]
});

NAGAR.q(9,{
t:"How much can the workshop frame really carry?",short:"Plastic analysis",
sub:"Plastic hinge; shape factor; load factor; upper- and lower-bound theorems; mechanism method for beams and portal frames (beam, sway, combined); static method",
builds:`<a href="#act9-q1">9.1 Section classes</a>, <a href="#act6-q5">6.5 Indeterminate frames</a>`,leads:`14 Safety`,
walk:{place:"The railway workshop yard",sk:"scaffold",why:["poor planning"],sees:"A steel portal frame from the workshop's annexe stands bent but not collapsed: its beam has kinked at mid-span and at both ends, and the columns lean. It had been overloaded with stored rails; it deformed enormously and gave everyone warning before it would have fallen."},
talk:[
["n","The workshop yard. A portal frame stands with its beam kinked in three places, like a folded ruler."],
["d","It bent in three places and still stands."],
["v","Steel's gift. When a section reaches its full plastic moment, it rotates like a rusty hinge while holding that moment. The frame then sheds load to the other sections. Only when enough hinges have formed to make a mechanism does it collapse."],
["d","So elastic analysis underestimates it."],
["v","Elastic design stops at first yield. Plastic analysis finds the true collapse load, which is how much the frame can really carry. Let's find this one's."]],
feeling:`<p>In an indeterminate steel frame, the first section to yield does not end its life. With plastic (class 1) sections, it becomes a hinge that holds M<sub>p</sub> while rotating, and the loads redistribute. Collapse needs enough hinges to turn the structure (or a part of it) into a mechanism. The upper-bound theorem says any assumed mechanism gives a load at or above the true collapse load; the lowest among all mechanisms is the answer.</p>`,
voice:{who:"The workshop frame speaks",text:`<p>They piled rails on me far beyond my drawings. I yielded at one joint and held, then at another and held, and bent so far that they saw. I did not fall. Do not ask me to do it again.</p>`},
theory:`<h4>Plastic moment and shape factor</h4>
<p>M<sub>p</sub> = f<sub>y</sub>Z<sub>p</sub>; M<sub>y</sub> = f<sub>y</sub>Z<sub>e</sub>; shape factor S = Z<sub>p</sub>/Z<sub>e</sub>: rectangle 1.5, circle 16/3π ≈ 1.70, diamond 2.0, I-sections about 1.10–1.15. Load factor = collapse load/working load.</p>
<h4>Theorems</h4>
<ul class="plain"><li>Upper bound (kinematic): any mechanism gives λ ≥ λ<sub>c</sub>.</li>
<li>Lower bound (static): any statically admissible moment field with M ≤ M<sub>p</sub> everywhere gives λ ≤ λ<sub>c</sub>.</li>
<li>Uniqueness: the load that satisfies both is the collapse load.</li></ul>
<p>Number of hinges for complete collapse = degree of indeterminacy + 1 (for a full mechanism).</p>
<h4>Standard results</h4>
<ul class="plain"><li>Fixed beam, central load: W<sub>c</sub> = 8M<sub>p</sub>/L; fixed beam, UDL: w<sub>c</sub> = 16M<sub>p</sub>/L².</li>
<li>Propped cantilever, UDL: w<sub>c</sub> = (6 + 4√2)M<sub>p</sub>/L² = 11.66M<sub>p</sub>/L², sagging hinge 0.414L from the prop (0.586L from the fixed end).</li>
<li>Fixed-base portal (height h, span L, uniform M<sub>p</sub>), vertical V at mid-beam and horizontal H at the top: beam mechanism V(L/2)θ = 4M<sub>p</sub>θ → V = 8M<sub>p</sub>/L; sway Hhθ = 4M<sub>p</sub>θ; combined (Hh + VL/2)θ = 6M<sub>p</sub>θ.</li></ul>
<p class="trap"><b>Exam traps.</b> Combined mechanisms eliminate hinges at joints that rotate rigidly, so they are often critical. The lowest mechanism load governs. Check that the moment never exceeds M<sub>p</sub> (lower bound) to confirm.</p>`,
deriv:[{t:"Shape factor of a rectangle",open:true,steps:["Elastic: M<sub>y</sub> = f<sub>y</sub>bd²/6.","Plastic: two rectangular stress blocks, each f<sub>y</sub>bd/2 at lever arm d/2: M<sub>p</sub> = f<sub>y</sub>bd²/4.","S = (bd²/4)/(bd²/6)."],res:"S = 1.5"}],
sim:{name:"portal",title:"find the collapse mechanism",cap:"Fixed-base portal frame (span 6 m, height 4 m, M<sub>p</sub> = 150 kN·m everywhere) with a vertical load at mid-beam and a horizontal load at the top. The lowest of the three mechanism load factors is the collapse load."},
solved:[
{t:"The workshop portal",level:"main",given:"Fixed-base portal: span 6 m, height 4 m, uniform M<sub>p</sub> = 150 kN·m; working loads V = 100 kN at mid-beam, H = 50 kN at the beam level.",req:"Collapse load factor.",assume:"Mechanism method; three independent mechanisms.",eq:"External work = internal work (ΣM<sub>p</sub>θ)",rows:[["Beam (hinges at ends and centre)","λ × 100 × 3θ = 4 × 150θ","λ = 2.0"],["Sway (hinges at column tops and bases)","λ × 50 × 4θ = 4 × 150θ","λ = 3.0"],["Combined (eliminates the windward knee hinge)","λ(100 × 3 + 50 × 4)θ = 6 × 150θ","λ = 1.8"],["Collapse load factor","lowest","1.8 (combined)"]],answer:"λ<sub>c</sub> = 1.8: the frame collapses at 180 kN vertical with 90 kN horizontal.",meaning:"Elastic first-yield would predict a much smaller load; the plastic reserve is real but is used up in large deformation.",mistakes:"Stopping at the beam mechanism (2.0) and missing the combined one."},
{t:"Two classic beams",level:"pre",given:"M<sub>p</sub> = 150 kN·m, L = 6 m.",req:"Collapse loads: fixed beam with central load; propped cantilever with UDL.",assume:"Uniform section.",eq:"W<sub>c</sub> = 8M<sub>p</sub>/L<br>w<sub>c</sub> = 11.66M<sub>p</sub>/L²",rows:[["Fixed beam","8 × 150/6","200 kN"],["Propped cantilever","11.657 × 150/36","48.6 kN/m"]],answer:"200 kN; 48.6 kN/m.",meaning:"The propped cantilever's second hinge forms 0.414L from the prop.",mistakes:"Placing the propped cantilever's span hinge at mid-span (gives 12M<sub>p</sub>/L², slightly unsafe)."}],
apply:`<div class="apply">
<p><span class="tag mand">Code requires</span>IS 800 cl. 4.5: plastic analysis only with plastic (class 1) sections at hinge locations, adequate lateral restraint near hinges, and checks on axial load and shear.</p>
<p><span class="tag rec">Good practice</span>Never rely on plastic reserve to excuse overloading; it is consumed in permanent deformation.</p>
<p><span class="tag acad">Academic simplification</span>Rigid-plastic theory ignores strain hardening, second-order effects and the spread of plasticity.</p></div>`,
code:[],
stops:`The frame did not "hold" by courage at each joint: a plastic hinge simply cannot carry more than M<sub>p</sub>, so additional load moved to sections still below it, until a mechanism formed.`,
practice:[
{level:"basic",q:"Shape factor of a solid circular section:",o:["1.5","16/3π","2.0","1.14"],a:1,w:"≈ 1.70."},
{level:"basic",q:"Collapse load of a fixed beam with a central point load:",o:["4M<sub>p</sub>/L","6M<sub>p</sub>/L","8M<sub>p</sub>/L","16M<sub>p</sub>/L"],a:2,w:"Three hinges."},
{level:"pre",q:"A structure with degree of indeterminacy 2 collapses (complete mechanism) after forming:",o:["1 hinge","2 hinges","3 hinges","4 hinges"],a:2,w:"r + 1."},
{level:"pre",q:"The upper-bound theorem states that a load computed from an assumed mechanism is:",o:["Less than or equal to the true collapse load","Greater than or equal to the true collapse load","Exact","Unrelated"],a:1,w:"Kinematic theorem."},
{level:"pre",q:"Collapse UDL of a propped cantilever of span L:",o:["8M<sub>p</sub>/L²","11.66M<sub>p</sub>/L²","12M<sub>p</sub>/L²","16M<sub>p</sub>/L²"],a:1,w:"(6 + 4√2)M<sub>p</sub>/L²."},
{level:"main",ar:true,q:"Assertion (A): An I-section has a lower shape factor than a rectangle. Reason (R): Most of an I-section's material is in the flanges, already near yield when the extreme fibre yields.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"Little reserve beyond first yield."}],
remember:["S = Z_p/Z_e: rectangle 1.5, circle 1.70, diamond 2, I ≈ 1.12–1.15.","Hinges for collapse = r + 1.","Upper bound ≥ λc ≥ lower bound.","Fixed beam: 8 M_p/L (point), 16 M_p/L² (UDL); propped cantilever UDL 11.66 M_p/L².","Portal: beam 4 M_p, sway 4 M_p, combined 6 M_p (internal work)."],
formulas:[["Plastic moment","M_p = f_y Z_p"],["Shape factor","S = Z_p/Z_e"],["Propped cantilever","w_c = (6 + 4√2) M_p/L²"],["Virtual work","Σ W δ = Σ M_p θ"]],
relief:"The market shed stands again under a braced steel roof; the canopy at the bus stand is rebolted, every hole filled; the water tower's legs are braced; the workshop crane runs on a new girder. At dawn, without a word, a welder lowers her mask and lays a bead along the last gusset.",
blessing:"Tvaṣṭṛ, who shaped the first forms: what is joined truly holds.",
sources:["PW; Steel; Plastic Analysis 01–05 (class notes, DPP)","IS 800:2007 cl. 4.5","Numbers in qa/act9_checks.py"]
});
