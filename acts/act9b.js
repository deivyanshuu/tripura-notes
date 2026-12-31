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
theory:`<p>This part is for looking things up. The lesson above goes through each step with numbers.</p>
<h4>The pressed flange is held (IS 800, cl. 8.2.1)</h4>
<p>M<sub>d</sub> = β<sub>b</sub>Z<sub>p</sub>f<sub>y</sub>/γ<sub>m0</sub>, as in chapter 9.1, if the shear is at most 0.6V<sub>d</sub>. With more shear, M<sub>d</sub> gets smaller (cl. 9.2).</p>
<h4>The pressed flange is free (cl. 8.2.2)</h4>
<div class="eq">M<sub>cr</sub> = √{(π²EI<sub>y</sub>/L²)[GI<sub>t</sub> + π²EI<sub>w</sub>/L²]}<br>λ<sub>LT</sub> = √(β<sub>b</sub>Z<sub>p</sub>f<sub>y</sub>/M<sub>cr</sub>)<br>φ<sub>LT</sub> = 0.5[1 + α<sub>LT</sub>(λ<sub>LT</sub> − 0.2) + λ<sub>LT</sub>²]<br>χ<sub>LT</sub> = 1/[φ<sub>LT</sub> + √(φ<sub>LT</sub>² − λ<sub>LT</sub>²)]<br>M<sub>d</sub> = χ<sub>LT</sub>β<sub>b</sub>Z<sub>p</sub>f<sub>y</sub>/γ<sub>m0</sub></div>
<ul class="plain"><li>L is the distance between two places where the pressed flange is held, not the span.</li>
<li>α<sub>LT</sub> is 0.21 for rolled and 0.49 for welded beams. χ<sub>LT</sub> is the share of the strength that's left ([[ltbcurve]]).</li>
<li>I<sub>w</sub> = I<sub>y</sub>h<sub>f</sub>²/4 for an I-beam, with h<sub>f</sub> between the middles of the flanges.</li></ul>
<h4>The web</h4>
<ul class="plain"><li>If d/t<sub>w</sub> is more than 67ε, a thin web can buckle from shear.</li>
<li>Under a heavy load and over a support it can be crushed or buckle ([[web95]]). An upright plate, a bearing stiffener, helps.</li></ul>
<h4>Sag, and load along the beam</h4>
<ul class="plain"><li>Table 6 gives the allowed sag, for floors usually span/300.</li>
<li>If a member is pressed and bent, add the shares of its strength: P/P<sub>d</sub> + K<sub>y</sub>C<sub>my</sub>M<sub>y</sub>/M<sub>dy</sub> + K<sub>LT</sub>M<sub>z</sub>/M<sub>dz</sub> must not be more than 1 (cl. 9.3.2.2). The factors K and C stand for the extra bending that the load P causes in the bent member.</li></ul>
<p class="trap"><b>Where people slip in the exam.</b> They take the span for L, although the flange is held in between. They forget that near the support of a balcony the bottom flange is the pressed one. And they think that planks that only lie on the beam hold it.</p>`,
solved:[
{t:"The beam of the store, held and free",level:"main",given:"The I-section of chapter 9.1 on two supports, 6 m apart. Z<sub>p</sub> = 641 300 mm³, M<sub>d</sub> = 145.7 kN·m if it's held.",req:"What it carries (a) held all along, (b) free over 6 m, (c) held every 2 m.",assume:"The moment is the same along the beam. G = 76 900 N/mm², α<sub>LT</sub> = 0.21.",eq:"M<sub>cr</sub> = √{(π²EI<sub>y</sub>/L²)[GI<sub>t</sub> + π²EI<sub>w</sub>/L²]}<br>λ<sub>LT</sub> = √(Z<sub>p</sub>f<sub>y</sub>/M<sub>cr</sub>)<br>M<sub>d</sub> = χ<sub>LT</sub>Z<sub>p</sub>f<sub>y</sub>/1.10",
rows:[["<b>(a) Held.</b> Allowed load with the factor","M<sub>d</sub> = 145.7 kN·m; w = 8 M<sub>d</sub>/L² = (8 × 145.7 kN·m)/(6 m)²","32.4 kN/m"],["<b>(b) First bracket:</b> bending to the side","(π² × 200 000 N/mm² × 5.68 × 10<sup>6</sup> mm⁴)/(6000 mm)²","311 400 N"],["<b>(b) Second bracket:</b> twisting","76 900 N/mm² × 216 600 mm⁴ = 1.67 × 10<sup>10</sup> N·mm²; (π² × 200 000 N/mm² × 1.17 × 10<sup>11</sup> mm⁶)/(6000 mm)² = 0.64 × 10<sup>10</sup> N·mm²; together","2.31 × 10<sup>10</sup> N·mm²"],["<b>(b) A perfect beam rolls over at</b>","√(311 400 N × 2.31 × 10<sup>10</sup> N·mm²) = 84.8 × 10<sup>6</sup> N·mm","84.8 kN·m"],["<b>(b) λ<sub>LT</sub></b>","√[(641 300 mm³ × 250 N/mm²)/(84.8 × 10<sup>6</sup> N·mm)]","1.375"],["<b>(b) φ<sub>LT</sub></b>","0.5 × [1 + 0.21 × 1.175 + 1.375²]","1.569"],["<b>(b) Share that's left</b>","1/[1.569 + √(1.569² − 1.375²)]","0.43"],["<b>(b) Moment</b>","0.43 × 145.7 kN·m","62.7 kN·m"],["<b>(c) The same with L = 2 m</b>","M<sub>cr</sub> = 457 kN·m; λ<sub>LT</sub> = 0.592; share 0.893","130 kN·m"]],
answer:"145.7 kN·m held, 62.7 free, 130 with a clip every 2 m.",meaning:"The same steel carries more than twice as much if somebody screws the planks down.",mistakes:"People forget to ask whether the flange is held. The beam in the store was strong enough, but only on paper."}],
apply:`<div class="apply">
<p><span class="tag mand">Code requires</span>IS 800: cl. 8.2.1 for beams that are held, cl. 8.2.2 and Annex E for free ones, cl. 8.4 for shear and Table 6 for the sag.</p>
<p><span class="tag rec">Good practice</span>Screw or weld the floor to the pressed flange. Hold the beam at its supports so that it can't twist there.</p>
<p><span class="tag acad">Academic simplification</span>This M<sub>cr</sub> is for a moment that's the same along the beam. If it's large only in the middle, the beam can take more. Annex E has factors for that.</p></div>`,
code:[],
stops:`A beam does not "lean" from weakness of will: lateral–torsional buckling is a bifurcation of equilibrium at M<sub>cr</sub>, set by EI<sub>y</sub>, GI<sub>t</sub> and EI<sub>w</sub> over the unbraced length.`,
practice:[
{level:"basic",q:"Lateral–torsional buckling of a simply supported beam under gravity load is prevented by restraining:",o:["The tension flange","The compression flange","The web","The supports only"],a:1,w:"The flange that would buckle."},
{level:"basic",q:"Imperfection factor α<sub>LT</sub> for rolled sections:",o:["0.21","0.34","0.49","0.76"],a:0,w:"cl. 8.2.2."},
{level:"pre",q:"Shear area of a rolled I-section bending about its major axis:",o:["b<sub>f</sub>t<sub>f</sub>","ht<sub>w</sub>","dt<sub>w</sub>","2b<sub>f</sub>t<sub>f</sub>"],a:1,w:"cl. 8.4.1.1."},
{level:"pre",q:"Web shear buckling must be checked (unstiffened web) when d/t<sub>w</sub> exceeds:",o:["42ε","67ε","84ε","200ε"],a:1,w:"cl. 8.4.2.1."},
{level:"pre",q:"High shear in a beam is defined as V exceeding:",o:["0.4V<sub>d</sub>","0.5V<sub>d</sub>","0.6V<sub>d</sub>","0.8V<sub>d</sub>"],a:2,w:"cl. 8.2.1.3."},
{level:"main",ar:true,q:"Assertion (A): A deep, narrow I-section is more prone to lateral–torsional buckling than a broad-flanged one of equal Z<sub>p</sub>. Reason (R): Its minor-axis stiffness EI<sub>y</sub> is smaller.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"M<sub>cr</sub> grows with I<sub>y</sub>."}],
remember:["Held: M_d = β_b Z_p f_y/γ_m0, if V is at most 0.6 V_d.", "Free: M_cr = √[(π² E I_y/L²)(G I_t + π² E I_w/L²)], λ_LT = √(β_b Z_p f_y/M_cr), and M_d gets the factor χ_LT.", "L is the distance between the places where the pressed flange is held.", "The pressed flange is at the top in a span and at the bottom beside the support of a cantilever.", "Web: crushed under a load, buckled if it's thin. A stiffener helps."],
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
theory:`<p>This part is for looking things up. The lesson above shows where the formulas come from.</p>
<h4>Loads of a crane (IS 875, Part 2, cl. 6.3)</h4>
<ul class="plain"><li>Blow: 25 % more on the wheel loads of an electric crane, 10 % for a hand crane.</li>
<li>Sideways: 5 % of trolley and load, on one rail. For a crane whose trolley has a stiff mast 10 %.</li>
<li>Along the rail: 5 % of the wheel loads without the blow.</li>
<li>Take the downward load together with either the sideways or the lengthwise force, not with both.</li></ul>
<p>Two equal wheels W at the distance a on the span L are worst when one wheel and the centre of both stand equally far from the middle: M<sub>max</sub> = W(L − a/2)²/(2L), as long as a is less than 0.586L.</p>
<h4>Plate girders</h4>
<div class="eq">d = (Mk/f<sub>y</sub>)<sup>1/3</sup><br>A<sub>f</sub> = M/(f<sub>y</sub>d)</div>
<ul class="plain"><li>k = d/t<sub>w</sub> is the slenderness you choose for the web, about 100 to 200. A<sub>f</sub> is the area of one flange.</li>
<li>A thin web needs upright stiffeners against shear, one lengthwise against bending, and strong ones over the supports and under heavy loads ([[girder96]]).</li>
<li>Strength in shear: the simple way counts only until the web buckles, the tension field also what comes after (cl. 8.4.2).</li></ul>
<h4>Loads that come again and again</h4>
<p>The more often a load comes, the less stress a weld can bear ([[fatigue]]). Half the stress gives about eight times the life.</p>
<p class="trap"><b>Where people slip in the exam.</b> Many class notes take 10 % for the sideways push of every electric crane. Use what the question says, or write down what you assume. The blow counts only for the downward load. And the largest moment of two wheels isn't exactly in the middle.</p>`,
deriv:[{t:"Absolute maximum moment, two equal loads",open:true,steps:["Loads W at x and x + a; resultant 2W at x + a/2.","Moment under the first load: M = R<sub>A</sub>x with R<sub>A</sub> = 2W(L − x − a/2)/L.","dM/dx = 0 gives x = L/2 − a/4: the span centre bisects the first load and the resultant.","Substituting: M<sub>max</sub> = 2W(L/2 − a/4)²/L = W(L − a/2)²/(2L)."],res:"M_max = W(L − a/2)²/(2L)"}],
solved:[
{t:"The crane girder of the workshop",level:"main",given:"An electric crane for 100 kN. Trolley 30, bridge 150 kN, span of the crane 12 m. The trolley comes as close as 1 m to the girder. Two wheels on each side, 3 m apart. The girder spans 6 m.",req:"The wheel load, the largest moment downward and sideways, and the force along the rail.",assume:"The shares of IS 875. The girder's own weight is left out.",eq:"M<sub>max</sub> = W(L − a/2)²/(2L)",
rows:[["<b>Load on this side:</b> trolley and load at 1 m, and half of the bridge","130 kN × (11 m)/(12 m) + (150 kN)/2","194.2 kN"],["<b>One wheel</b>","(194.2 kN)/2","97.1 kN"],["<b>With the blow</b>","1.25 × 97.1 kN","121.4 kN"],["<b>Largest moment,</b> with the wheels at the worst place","(121.4 kN × (6 m − 1.5 m)²)/(2 × 6 m)","205 kN·m"],["<b>Compare:</b> one wheel in the middle","(121.4 kN × 6 m)/4","182 kN·m"],["<b>Sideways,</b> for each wheel ([[crane]])","0.05 × 130/2","3.25 kN"],["<b>Moment sideways:</b> same places, smaller force","204.8 × 3.25/121.4","5.5 kN·m"],["<b>Along the rail</b>","0.05 × 2 × 97.1","9.7 kN"]],
answer:"121 kN for each wheel. 205 kN·m downward, 5.5 kN·m sideways, 9.7 kN along the rail.",meaning:"The 5.5 kN·m look small. But they act on the top flange alone, and sideways that's weak.",mistakes:"People leave out the blow, or they put it on the sideways push as well. It belongs to the downward load only."},
{t:"How deep should the girder be?",level:"pre",given:"M = 3000 kN·m, E250. The web shall have d/t<sub>w</sub> = 150.",req:"Depth and web.",assume:"The rule for the least steel.",eq:"d = (Mk/f<sub>y</sub>)<sup>1/3</sup>",
rows:[["<b>Depth,</b> with M in N·mm","((3000 × 10<sup>6</sup> N·mm × 150)/(250 N/mm²))<sup>1/3</sup>","1216 mm"],["<b>Web</b>","(1216 mm)/150","8.1 mm, take 10 mm"]],
answer:"1.2 m deep with a web of 10 mm.",meaning:"A little more or less depth hardly changes the amount of steel. So take a round number.",mistakes:"People leave M in kN·m. Then the girder comes out 12 mm deep."}],
apply:`<div class="apply">
<p><span class="tag mand">Code requires</span>IS 800 gives the shear of thin webs in cl. 8.4.2 and the stiffeners in cl. 8.7. The shares for cranes are in IS 875, Part 2, cl. 6.3.</p>
<p><span class="tag rec">Good practice</span>Check crane girders for loads that come millions of times (IS 800, section 13). Put stops at the ends of the rail, and look at the welds of the top flange for cracks.</p>
<p><span class="tag acad">Academic simplification</span>We take the wheel loads as resting and add a share for the blow. How large it really is depends on the speed and on the joints of the rail.</p></div>`,
code:[],
stops:`A girder does not "feel each blow"; but stress cycles do accumulate as fatigue damage, which is why crane girders crack at welded top-flange details after many cycles.`,
practice:[
{level:"basic",q:"Vertical impact allowance for EOT crane gantry girders (IS 875 Part 2):",o:["10 %","25 %","50 %","5 %"],a:1,w:"Of the maximum static wheel load."},
{level:"basic",q:"By IS 875 (Part 2):1987, the lateral surge of an ordinary electric overhead crane is:",o:["5 % of wheel loads","5 % of crab + lifted load, on one rail","25 % of crane weight","None"],a:1,w:"cl. 6.3(c). 10 % is for trolleys with a rigid mast."},
{level:"pre",q:"For two equal moving loads, the absolute maximum moment occurs under a load when the span centre bisects:",o:["The two loads","That load and the resultant","The resultant and the support","The support and the load"],a:1,w:"Derived above."},
{level:"pre",q:"Bearing stiffeners in a plate girder are provided:",o:["At mid-span","At supports and under concentrated loads","Along the flange","Only in compression flanges"],a:1,w:"To carry local loads into the web."},
{level:"pre",q:"Gantry girders often carry a channel on the top flange to resist:",o:["Vertical load","Lateral surge","Torsion only","Longitudinal force"],a:1,w:"Horizontal bending at rail level."},
{level:"main",ar:true,q:"Assertion (A): Tension field action allows a thin stiffened web to carry shear beyond its elastic buckling load. Reason (R): After buckling, diagonal tension develops in the web panels, anchored by the flanges and stiffeners.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"Post-buckling reserve."}],
remember:["Crane: blow 25 % for an electric one and 10 % for a hand crane. Sideways 5 % of trolley and load, along the rail 5 % of the wheel loads.", "Two wheels: M_max = W(L − a/2)²/(2L).", "Plate girder with the least steel: d = (M k/f_y)^(1/3), flange A_f = M/(f_y d).", "Stiffeners: over supports, upright in between, lengthwise near the pressed flange.", "A web that has buckled still carries as a tension field, if it was designed for that."],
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
theory:`<p>This part is for looking things up. The lesson above explains the factors.</p>
<h4>Wind (IS 875, Part 3, 2015)</h4>
<div class="eq">V<sub>z</sub> = V<sub>b</sub> × k<sub>1</sub> × k<sub>2</sub> × k<sub>3</sub> × k<sub>4</sub><br>p<sub>z</sub> = 0.6V<sub>z</sub>²<br>p<sub>d</sub> = K<sub>d</sub>K<sub>a</sub>K<sub>c</sub>p<sub>z</sub> ≥ 0.7p<sub>z</sub></div>
<ul class="plain"><li>V<sub>b</sub> is the basic speed of the place. k₁ stands for the life of the building, k₂ for height and surroundings, k₃ for hills and k₄ for cyclones. The tables are in the lesson.</li>
<li>K<sub>d</sub> is 0.90 for buildings, K<sub>a</sub> between 1.0 for 10 m² and 0.8 for 100 m² and more, K<sub>c</sub> 0.90.</li>
<li>Force on a surface: F = (C<sub>pe</sub> − C<sub>pi</sub>)Ap<sub>d</sub>. C<sub>pe</sub> is for the outside and C<sub>pi</sub> for the inside: ±0.2 with few openings, ±0.5 with more, up to ±0.7 with large ones. Minus means that it pulls ([[wind]]).</li></ul>
<h4>Roof trusses</h4>
<ul class="plain"><li>The rise is a quarter to a sixth of the span. [[trusses97]] shows the usual shapes.</li>
<li>Loads: sheets, purlins and the truss itself, people for repair (less on steep roofs), snow and wind.</li>
<li>Calculate each member for the worst mixture. For lifting take 0.9 of the dead load and 1.5 times the wind. Then the bottom chord is pressed, so it must be held sideways.</li></ul>
<h4>Purlins</h4>
<p>They run from truss to truss and are bent in two directions ([[purlin97]]). Check them for the load from above and for the wind from below.</p>
<p class="trap"><b>Where people slip in the exam.</b> p<sub>d</sub> may not be less than 0.7p<sub>z</sub>. In a light roof the wind from below decides over the bottom chord. And where the weight helps, count only 0.9 of it.</p>`,
solved:[
{t:"Wind on the new market shed",level:"main",given:"Basic speed 47 m/s, all factors k are 1. Each frame carries 6 × 24 m of roof. The roof weighs 0.30 kN/m². For this example, outside and inside together give the coefficient −1.0, so the wind pulls.",req:"The wind pressure, and what's left to lift the roof.",assume:"K<sub>d</sub> = 0.9, K<sub>a</sub> = 0.8 because 144 m² are more than 100, K<sub>c</sub> = 0.9.",eq:"p<sub>z</sub> = 0.6V<sub>z</sub>²<br>p<sub>d</sub> = K<sub>d</sub>K<sub>a</sub>K<sub>c</sub>p<sub>z</sub>, at least 0.7p<sub>z</sub>",
rows:[["<b>Speed</b>","47 m/s × 1 × 1 × 1 × 1","47 m/s"],["<b>Pressure</b>","0.6 × 47², with the speed in m/s","1325 N/m²"],["<b>With the three factors</b>","0.9 × 0.8 × 0.9 × 1325 N/m²","859 N/m²"],["<b>But at least</b>","0.7 × 1325 N/m²","928 N/m²"],["<b>Lift</b> less the weight, in daily use ([[wind]])","928 × 1.0 − 300","628 N/m² upward"],["<b>For the design:</b> 1.5 times the wind, 0.9 of the weight","1.5 × 928 − 0.9 × 300","1122 N/m² upward"],["<b>On one frame</b>","1.122 × 6 × 24","162 kN"]],
answer:"The wind lifts with 928 N/m² and the roof weighs 300. One frame must be held down with 162 kN.",meaning:"The old shed had nothing that held it down. Every link from the sheet to the foundation must carry this force.",mistakes:"People stop at 859. The code doesn't allow you to go below 0.7p<sub>z</sub>. And they add the weight of the roof to the wind, although it works against it."}],
apply:`<div class="apply">
<p><span class="tag mand">Code requires</span>IS 875, Part 3, cl. 7.2, gives the pressure. The coefficients for each kind of roof stand in its tables. The −1.0 here is only an example.</p>
<p><span class="tag rec">Good practice</span>Make the bottom chord of angles and tie it sideways. Give the purlins sag rods, put braces in the end bays, and use bolts in the foundation that can hold the pull.</p>
<p><span class="tag acad">Academic simplification</span>We take the wind as an even pressure. Tall and slender buildings swing in the gusts, and for them you need a longer calculation.</p></div>`,
code:[{cite:"IS 875 (Part 3):2015, cl. 7.2, 7.2.1, 7.2.2, 7.3.3.13 (text on disk)",kind:"mandatory",text:`<p>7.2: "p<sub>z</sub> = 0.6 V<sub>z</sub>² … The design wind pressure p<sub>d</sub> can be obtained as, p<sub>d</sub> = K<sub>d</sub> K<sub>a</sub> K<sub>c</sub> p<sub>z</sub> … The value of p<sub>d</sub>, however shall not be taken as less than 0.70 p<sub>z</sub>." 7.2.1: for buildings "a factor of 0.90 may be used on the design wind pressure … For the cyclone affected regions also the factor K<sub>d</sub> shall be taken as 1.0." Table 4: K<sub>a</sub> 1.0 (≤ 10 m²), 0.9 (25 m²), 0.8 (≥ 100 m²). 7.3.3.13: "a reduction factor of K<sub>c</sub> = 0.90 may be used over the building envelope when roof is subjected to pressure and internal pressure is suction, or vice-versa."</p>`}],
stops:`A flat strip does not "fold like paper" by fate: its slenderness as a strut is enormous (thickness a few mm), so its buckling load in compression is close to zero.`,
practice:[
{level:"basic",q:"As per IS 875 Part 3:2015, p<sub>z</sub> =",o:["0.6V<sub>z</sub>","0.6V<sub>z</sub>²","0.5ρV<sub>z</sub>","0.06V<sub>z</sub>²"],a:1,w:"cl. 7.2.",src:"IS 875 (Part 3):2015 cl. 7.2"},
{level:"basic",q:"The design wind pressure p<sub>d</sub> shall not be less than:",o:["0.5p<sub>z</sub>","0.7p<sub>z</sub>","0.9p<sub>z</sub>","p<sub>z</sub>"],a:1,w:"cl. 7.2."},
{level:"pre",q:"K<sub>d</sub> for buildings outside cyclone regions:",o:["0.8","0.9","1.0","1.1"],a:1,w:"cl. 7.2.1."},
{level:"pre",q:"In a light steel roof under wind uplift, the bottom chord of a truss:",o:["Stays in tension","May go into compression","Carries no force","Is in bending only"],a:1,w:"Reversal."},
{level:"pre",q:"K<sub>a</sub> for a tributary area of 100 m² or more:",o:["1.0","0.9","0.8","0.7"],a:2,w:"Table 4."},
{level:"main",ar:true,q:"Assertion (A): Light steel roofs must be checked for the load combination 0.9 DL + 1.5 WL. Reason (R): Dead load resists uplift and must not be overestimated.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"Favourable dead load factor 0.9."}],
remember:["V_z = V_b k_1 k_2 k_3 k_4 and p_z = 0.6 V_z².", "p_d = K_d K_a K_c p_z, but at least 0.7 p_z.", "F = (C_pe − C_pi) A p_d. Check pressure and suction inside.", "Light roofs must be held down: 1.5 times the wind against 0.9 of the weight. The bottom chord is then pressed.", "A purlin is bent across and along the slope."],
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
theory:`<p>This part is for looking things up. The lesson above shows where the results come from.</p>
<h4>When a whole section yields</h4>
<p>M<sub>p</sub> = f<sub>y</sub>Z<sub>p</sub>. The shape factor S = Z<sub>p</sub>/Z<sub>e</sub> says how much more this is than at the first yield: 1.5 for a rectangle, 1.7 for a circle, 2.0 for a square on its corner and 1.10 to 1.15 for I-beams ([[shape98]]).</p>
<h4>Two ways to the right load</h4>
<ul class="plain"><li>From above: imagine a way to fall and set the work of the loads equal to the work of the hinges. The load you get is right or too high.</li>
<li>From below: draw moments that are in balance and nowhere above M<sub>p</sub>. The load is right or too low.</li>
<li>If both give the same load, it's the right one.</li></ul>
<p>For the whole structure to fall you need one hinge more than there are extra forces. For one part to fall, fewer can be enough.</p>
<h4>Results to know</h4>
<ul class="plain"><li>Fixed at both ends: W = 8M<sub>p</sub>/L in the middle, w = 16M<sub>p</sub>/L² for an even load.</li>
<li>Fixed at one end, resting at the other: W = 6M<sub>p</sub>/L, w = (6 + 4√2)M<sub>p</sub>/L² = 11.66M<sub>p</sub>/L², with the hinge 0.414L from the support.</li>
<li>Frame with fixed feet, height h and span L, with V in the middle of the beam and H at its top, everywhere the same M<sub>p</sub>: beam VL/2 = 4M<sub>p</sub>, leaning Hh = 4M<sub>p</sub>, both together Hh + VL/2 = 6M<sub>p</sub>. The one that needs the smallest load counts.</li></ul>
<p class="trap"><b>Where people slip in the exam.</b> When two ways are mixed, a hinge may drop out. That makes the mixture easier, so always try it. And in the beam that rests at one end, the hinge isn't in the middle.</p>`,
deriv:[{t:"Shape factor of a rectangle",open:true,steps:["Elastic: M<sub>y</sub> = f<sub>y</sub>bd²/6.","Plastic: two rectangular stress blocks, each f<sub>y</sub>bd/2 at lever arm d/2: M<sub>p</sub> = f<sub>y</sub>bd²/4.","S = (bd²/4)/(bd²/6)."],res:"S = 1.5"}],
sim:{name:"portal",title:"find the collapse mechanism",cap:"Fixed-base portal frame (span 6 m, height 4 m, M<sub>p</sub> = 150 kN·m everywhere) with a vertical load at mid-beam and a horizontal load at the top. The lowest of the three mechanism load factors is the collapse load."},
solved:[
{t:"The frame of the workshop",level:"main",given:"6 m wide, 4 m high, fixed feet. Every section can take M<sub>p</sub> = 150 kN·m. In daily use 100 kN in the middle of the beam and 50 kN from the side at the top.",req:"By how much can the loads grow before it falls?",assume:"Three ways to fall, as in [[mechs]]. The angle θ is tiny.",eq:"work of the loads = work of the hinges",
rows:[["<b>Only the beam.</b> Its middle goes down by 3θ, the hinges turn by θ, 2θ and θ","λ × 100 kN × 3 m × θ = 150 kN·m × 4θ","λ = 2.0"],["<b>Only leaning.</b> The top moves by 4θ, four hinges turn by θ","λ × 50 kN × 4 m × θ = 150 kN·m × 4θ","λ = 3.0"],["<b>Both.</b> The left corner stays closed. The others turn by θ, 2θ, 2θ and θ","λ × (100 kN × 3 m + 50 kN × 4 m) × θ = 150 kN·m × 6θ","λ = 1.8"],["<b>Check from below</b> ([[lower98]]): is any moment above 150?","90, 150, 150, 150, 150","no ✓"]],
answer:"λ = 1.8. It falls at 180 kN from above and 90 kN from the side.",meaning:"The two loads help each other. Each one alone could grow more.",mistakes:"People stop at the beam and answer 2.0. That's on the dangerous side. The mixture is easier."},
{t:"Two beams to know",level:"pre",given:"M<sub>p</sub> = 150 kN·m, L = 6 m.",req:"The load at which it falls: (a) both ends fixed, load in the middle, (b) one end fixed, one resting, even load.",assume:"The same section everywhere.",eq:"W = 8M<sub>p</sub>/L<br>w = 11.66M<sub>p</sub>/L²",
rows:[["<b>(a)</b>","W = 8 M<sub>p</sub>/L = (8 × 150 kN·m)/(6 m)","200 kN"],["<b>(b)</b>","w = 11.66 M<sub>p</sub>/L² = (11.66 × 150 kN·m)/(6 m)²","48.6 kN/m"],["<b>(b) Where is the hinge</b> in the span?","0.414 × 6 m","2.49 m from the support"]],
answer:"200 kN and 48.6 kN/m.",meaning:"In (b) the wall holds one end, so the largest moment in the span moves towards the other end.",mistakes:"People put the hinge of (b) in the middle and get 12M<sub>p</sub>/L² = 50 kN/m. That's a little too much."}],
apply:`<div class="apply">
<p><span class="tag mand">Code requires</span>IS 800, cl. 4.5, allows this method only for plastic sections. They must be held sideways near the hinges, and you must also check the load along the member and the shear.</p>
<p><span class="tag rec">Good practice</span>Never use this reserve as an excuse for too much load. Whoever uses it once has a bent frame.</p>
<p><span class="tag acad">Academic simplification</span>We act as if a hinge were a single point and the steel never got stronger again. We also leave out the extra moments from the bent shape.</p></div>`,
code:[],
stops:`The frame did not "hold" by courage at each joint: a plastic hinge simply cannot carry more than M<sub>p</sub>, so additional load moved to sections still below it, until a mechanism formed.`,
practice:[
{level:"basic",q:"Shape factor of a solid circular section:",o:["1.5","16/3π","2.0","1.14"],a:1,w:"≈ 1.70."},
{level:"basic",q:"Collapse load of a fixed beam with a central point load:",o:["4M<sub>p</sub>/L","6M<sub>p</sub>/L","8M<sub>p</sub>/L","16M<sub>p</sub>/L"],a:2,w:"Three hinges."},
{level:"pre",q:"A structure with degree of indeterminacy 2 collapses (complete mechanism) after forming:",o:["1 hinge","2 hinges","3 hinges","4 hinges"],a:2,w:"r + 1."},
{level:"pre",q:"The upper-bound theorem states that a load computed from an assumed mechanism is:",o:["Less than or equal to the true collapse load","Greater than or equal to the true collapse load","Exact","Unrelated"],a:1,w:"Kinematic theorem."},
{level:"pre",q:"Collapse UDL of a propped cantilever of span L:",o:["8M<sub>p</sub>/L²","11.66M<sub>p</sub>/L²","12M<sub>p</sub>/L²","16M<sub>p</sub>/L²"],a:1,w:"(6 + 4√2)M<sub>p</sub>/L²."},
{level:"main",ar:true,q:"Assertion (A): An I-section has a lower shape factor than a rectangle. Reason (R): Most of an I-section's material is in the flanges, already near yield when the extreme fibre yields.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"Little reserve beyond first yield."}],
remember:["M_p = f_y Z_p, S = Z_p/Z_e: rectangle 1.5, circle 1.7, square on its corner 2, I-beam 1.10 to 1.15.", "To fall it needs one hinge more than there are extra forces.", "A way to fall gives a load that's right or too high. Moments below M_p everywhere give one that's right or too low.", "Fixed beam: 8 M_p/L and 16 M_p/L². One end resting: 6 M_p/L and 11.66 M_p/L².", "Frame: beam 4 M_p, leaning 4 M_p, both together 6 M_p. The smallest load counts."],
formulas:[["Plastic moment","M_p = f_y Z_p"],["Shape factor","S = Z_p/Z_e"],["Propped cantilever","w_c = (6 + 4√2) M_p/L²"],["Virtual work","Σ W δ = Σ M_p θ"]],
relief:"The market shed stands again under a braced steel roof; the canopy at the bus stand is rebolted, every hole filled; the water tower's legs are braced; the workshop crane runs on a new girder. At dawn, without a word, a welder lowers her mask and lays a bead along the last gusset.",
blessing:"Tvaṣṭṛ, who shaped the first forms: what is joined truly holds.",
sources:["PW; Steel; Plastic Analysis 01–05 (class notes, DPP)","IS 800:2007 cl. 4.5","Numbers in qa/act9_checks.py"]
});
