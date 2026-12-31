/* Act 2: Reading the land: chapters 2.1–2.5
   Numbers: _build/curriculum/qa/act2_checks.py; QA: _build/curriculum/qa/act2.md */
NAGAR.add(2,{
prologue:`<p>Before anything in Tripura can be rebuilt, someone must know where things are and how high they stand. The town's old maps disagree; boundary walls were built on guesses; plinths were set below the flood line because nobody carried levels from a bench mark; a road curve was pegged by eye and the bus left it.</p>
<p>Bhagavān Viśvakarmā hands Deivyanshuu a tape, a compass and a level. "Every structure begins as a line on the ground," He says. "Measure it truly, check it twice, and know how wrong you might be."</p>
<p class="small" style="margin-top:24px">ESE Paper II "Surveying and Geology": distance, direction, traversing, levelling, contours, areas and volumes, tacheometry, plane tabling, photogrammetry and remote sensing, curves, setting out, and engineering geology. PW practice questions are used with their keys, each recomputed.</p>`
});

NAGAR.q(2,{
t:"Why do the two boundary walls disagree by a metre?",short:"Survey principles, distance and errors",
sub:"Plane and geodetic surveying; principles: whole to part, two control points; chains and tapes; tape corrections: standard, temperature, pull, sag, slope, sea level; mistakes and errors; theory of errors, most probable value, weights",
builds:`<a href="#act1-q3">1.3 Equilibrium</a>, 6.8 Cables`,leads:`<a href="#act2-q3">2.3 Traversing</a>, 15.4 Statistics`,
walk:{place:"Two walls by the ghat",sk:"boundary",why:["poor engineering","corruption"],sees:"By the ghat, two neighbours' boundary walls run side by side a metre apart, each built where its owner's chain said the line was. One chain had stretched; the other was used on a slope and never corrected."},
talk:[
["n","Two parallel walls with a metre of rubble between them."],
["d","Both measured the same line. Both are wrong?"],
["v","Every measurement is wrong a little. A tape stretches in heat and under pull, sags between supports, measures a slope as if it were flat. Corrections remove the systematic part; what remains is random, and we can estimate how big it is."],
["d","So surveying begins by admitting error."],
["v","And by controlling it: work from the whole to the part, so that errors do not grow."]],
feeling:`<p>A survey fixes positions relative to control points. Principles: work from the whole to the part (a strong control framework first, then details), and fix each new point from at least two known ones. Measurements carry mistakes (blunders, to be caught by checks), systematic errors (corrected by formulas) and random errors (treated statistically).</p>`,
voice:{who:"The steel tape speaks",text:`<p>In the noon sun I grew longer; pulled hard I stretched; hung between two pegs I sagged. Each time I told you a slightly different length. Correct me for all of it, and I will be true.</p>`},
theory:`<p>This part is for looking things up. The lesson above shows where the corrections come from.</p>
<h4>Two kinds of surveying</h4>
<p>Plane: the earth counts as flat, up to about 200 or 250 km². Geodetic: the round earth counts.</p>
<h4>Correcting a tape ([[tapesag]])</h4>
<div class="eq">wrong length: true = measured × actual/marked length<br>heat: C<sub>t</sub> = αL(T − T₀)<br>pull: C<sub>p</sub> = (P − P₀)L/(AE)<br>sag: C<sub>s</sub> = −w²L³/(24P²)<br>slope: C<sub>h</sub> = −h²/(2L)<br>height above the sea: −hL/R</div>
<p>w is the weight of 1 m of tape. At the normal tension, pull and sag cancel.</p>
<h4>Errors</h4>
<ul class="plain"><li>Mistakes: measure again. Errors that always go the same way grow with L. Accidental ones grow with √L.</li>
<li>Probable error 0.6745σ. The weight of a reading is 1/σ².</li>
<li>Best value for readings l of ax: x = Σwal/Σwa² (least squares, shown in the lesson with P, 3P and 4P).</li>
<li>Error of a product xy: √[(yσ<sub>x</sub>)² + (xσ<sub>y</sub>)²].</li></ul>
<p class="trap"><b>Where people slip in the exam.</b> A tape that's too long gives lengths that are too short. And the corrections for sag and slope are always minus.</p>`,
deriv:[{t:"Sag correction",open:true,steps:["A tape hanging between supports takes a near-parabolic shape with mid-span sag d = wL²/(8P) (1.3).","Arc length exceeds the chord by about 8d²/(3L).","Substituting: 8(wL²/8P)²/(3L) = w²L³/(24P²)."],res:"C_s = −w²L³/(24P²)"}],
solved:[
{t:"Correcting the tape at the boundary",level:"main",given:"A steel tape of 30 m, right at 20 °C and 100 N. Used at 35 °C with 150 N, hanging freely. α = 11.5 × 10⁻⁶, A = 6 mm², E = 200 000 N/mm², 0.25 N/m.",req:"The corrections for one tape length, and the one for a slope of 1.5 m.",assume:"One free span.",eq:"C<sub>t</sub> = αL(T − T₀)<br>C<sub>p</sub> = (P − P₀)L/(AE)<br>C<sub>s</sub> = −w²L³/(24P²)<br>C<sub>h</sub> = −h²/(2L)",
rows:[["<b>Heat</b>","11.5 × 10<sup>−6</sup> per °C × 30 000 mm × (35 °C − 20 °C)","+5.2 mm"],["<b>Pull</b>","((150 N − 100 N) × 30 000 mm)/(6 mm² × 200 000 N/mm²)","+1.25 mm"],["<b>Sag</b> ([[tapesag]])","−0.25² × 30³/(24 × 150²) × 1000","−3.1 mm"],["<b>Together</b>","5.2 + 1.25 − 3.1","+3.3 mm"],["<b>Slope</b>","−1.5²/(2 × 30) × 1000","−37.5 mm"]],
answer:"+3.3 mm on level ground. The slope takes away 37.5 mm.",meaning:"The slope is more than ten times as large as all the rest. Look for the largest error first.",mistakes:"People think of the heat and forget the slope."},
{t:"Three short ones about lengths",level:"pre",given:"(a) A chain of 30 m is 0.1 m too short and shows 300 m. (b) A chain of 20 m is 5 cm too long and shows 634.4 m. (c) A plot of 120 ± 0.05 by 180 ± 0.06 m.",req:"(a), (b) The true lengths. (c) The error of the area.",assume:"The errors in (c) are accidental.",eq:"L = L<sub>m</sub> × l′/l<br>e<sub>A</sub> = √[(be<sub>a</sub>)² + (ae<sub>b</sub>)²]",
rows:[["<b>(a)</b> The chain is really 29.9 m","300 m × (29.9 m)/(30 m)","299.0 m"],["<b>(b)</b> It's really 20.05 m","634.4 m × (20.05 m)/(20 m)","636.0 m"],["<b>(c)</b>","√[(180 m × 0.05 m)² + (120 m × 0.06 m)²]","11.5 m²"]],
answer:"299.0 m, 636.0 m, ±11.5 m² of 21 600.",meaning:"A short chain makes land larger on paper, a long one smaller.",mistakes:"In (a) people divide. Ask first: did I need more lengths than I should, or fewer?"},
{t:"The best value from P, 3P and 4P",level:"main",given:"Measured: P = 30°28′40″, 3P = 91°25′55″, 4P = 121°54′30″, all equally well.",req:"The best value for P.",assume:"Least squares: multiply each reading by its own number and add.",eq:"x = Σ(a × l)/Σa²",
rows:[["<b>To keep the numbers small,</b> take only what's above 30°28′","40; 91°25′55″ − 3 × 30°28′ = 115; 121°54′30″ − 4 × 30°28′ = 150","40″, 115″, 150″"],["<b>Each times its number</b>","1 × 40″ + 3 × 115″ + 4 × 150″","985″"],["<b>Numbers squared</b>","1² + 3² + 4²","26"],["<b>Best value</b>","(985″)/26","37.9″"]],
answer:"P = 30°28′37.9″.",meaning:"The reading of 4P counts most, because its error is divided by four.",mistakes:"People divide each reading by its number and take the plain average."}],
apply:`<div class="apply">
<p><span class="tag rec">Good practice</span>Compare your tape with a standard one, note heat and pull, and measure the slope. Tie the boundary to official marks.</p>
<p><span class="tag acad">Academic simplification</span>We take the errors as pure chance. In reality a tired surveyor makes more of them in the evening.</p></div>`,
code:[],
stops:`The tape does not "tell" different lengths by whim; its length is a function of temperature, tension and support, each with a formula.`,
practice:[
{level:"basic",q:"The fundamental principle of surveying is to work:",o:["From part to whole","From whole to part","Randomly","Along boundaries first"],a:1,w:"Control first."},
{level:"basic",q:"Sag correction is always:",o:["Positive","Negative","Zero","Depends on pull"],a:1,w:"Chord < arc."},
{level:"pre",q:"A 20 m tape reports 200.80 m for a true 200 m line. The tape's actual length:",o:["19.92 m","19.98 m","20.04 m","20.08 m"],a:0,w:"Real length = 20 m × true/measured = 20 m × (200 m)/(200.80 m) = 19.92 m.",src:"PW Linear Measurements DPP Q10"},
{level:"pre",q:"Standard error of the area of a circle r = 7 m with σ<sub>r</sub> = 0.02 m:",o:["0.04","0.14","0.28","0.88 m²"],a:3,w:"2πrσ.",src:"PW Theory of Error DPP Q12"},
{level:"pre",q:"Accidental errors accumulate in proportion to:",o:["L","√L","L²","1/L"],a:1,w:"Compensating."},
{level:"main",ar:true,q:"Assertion (A): At normal tension, pull and sag corrections cancel. Reason (R): Pull lengthens the tape while sag shortens its horizontal span.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"Definition."}],
remember:["From the whole to the part. Each point by two measurements.", "Heat αL(T − T₀), pull (P − P₀)L/(AE), sag −w²L³/(24P²), slope −h²/(2L), height −hL/R.", "True = measured × actual/marked length. A long tape reads too little.", "Accidental errors grow with √L, the others with L.", "Probable error 0.6745σ. Least squares: x = Σwal/Σwa²."],
formulas:[["Temperature","C_t = αL(T − T_0)"],["Pull","C_p = (P − P_0)L/(AE)"],["Sag","C_s = −w²L³/(24P²)"],["Slope","C = −h²/(2L)"]],
sources:["PW; Surveying; Fundamentals, Linear Measurements DPP Q8, Q9, Q10, Q13; Theory of Error DPP Q11–Q16 (typed keys)","Numbers in qa/act2_checks.py"]
});

NAGAR.q(2,{
t:"Why does the compass lie near the transformer?",short:"Compass surveying",
sub:"Meridians and bearings: whole circle and quadrantal; fore and back bearings; included angles; magnetic declination and dip; local attraction and its correction; prismatic and surveyor's compass",
builds:`<a href="#act2-q1">2.1</a>`,leads:`<a href="#act2-q3">2.3 Traversing</a>`,
walk:{place:"The transformer yard",sk:"pole",why:["poor engineering"],sees:"An old compass survey of the market blocks has one corner wrongly placed: the station was set up beside the steel transformer yard, and the needle swung towards the iron. Every bearing from that station was off."},
talk:[
["n","Deivyanshuu sets the compass near the transformer yard; the needle wanders."],
["d","The needle should point north."],
["v","Magnetic north, and only where no iron pulls it aside. Near steel, rails and transformers, the needle is attracted: local attraction. We find it by comparing fore and back bearings, which should differ by exactly 180°."],
["d","Then a bad station reveals itself."],
["v","And we correct from a station that is free of attraction."]],
feeling:`<p>A compass measures the direction of a line from magnetic north. Bearings are measured as whole circle (0–360° clockwise from north) or quadrantal (N or S, so many degrees E or W). Magnetic north differs from true north by the declination, which changes with place and time. Iron nearby deflects the needle locally.</p>`,
voice:{who:"The compass needle speaks",text:`<p>I point to the earth's magnet. Put me beside iron and I turn to it like a flower to the sun. Check my fore against my back bearing; if they quarrel, I was near something that pulled me.</p>`},
theory:`<p>This part is for looking things up. The lesson above explains each word.</p>
<h4>Bearings ([[bearings]])</h4>
<ul class="plain"><li>Measured from true north, magnetic north or the north of the map grid.</li>
<li>Whole circle bearing 0° to 360°, or quadrantal, for example N 25° W = 335°.</li>
<li>Back bearing = fore bearing ± 180°.</li>
<li>True bearing = magnetic bearing + declination, east plus, west minus ([[declin]]).</li></ul>
<h4>Local attraction</h4>
<p>If fore and back bearing don't differ by 180°, iron is pulling at one of the two ends. Find a line that fits, begin at its ends and correct from there. All bearings at one station have the same error, so the angles between them are right.</p>
<h4>The instruments</h4>
<p>Prismatic compass: whole circle, read through a prism, 0 at the south end. Surveyor's compass: quadrantal, read from above.</p>
<p class="trap"><b>Where people slip in the exam.</b> An eastern declination is added, a western one taken away. For old maps go through the true bearing. Draw it each time.</p>`,
solved:[
{t:"Which station is bad?",level:"main",given:"Line AB: 45°15′ from A, 223°30′ back from B.",req:"Is there local attraction, and how much?",assume:"Without iron the back bearing BB and the fore bearing FB differ by 180°.",eq:"BB − FB = 180°",
rows:[["<b>The difference</b>","223°30′ − 45°15′","178°15′"],["<b>What's missing</b>","180° − 178°15′","1°45′"]],
answer:"Yes, 1°45′, at A or at B.",meaning:"Look at the other lines at A and B. The station whose other lines fit is the good one.",mistakes:"People take the average of both. Then a good reading is spoiled by a bad one."},
{t:"Turning the needle right",level:"pre",given:"(a) Magnetic bearing 48°24′, declination 5°38′ E. (b) N 25° W. (c) On an old map 6°32′, with a declination of 1° E at that time. Now it's 9°42′ E.",req:"(a) The true bearing. (b) The whole circle bearing. (c) What the needle shows today.",assume:"T is the true bearing, M the magnetic one, D the declination, east is plus.",eq:"T = M + D",
rows:[["<b>(a)</b> ([[declin]])","48°24′ + 5°38′","54°02′"],["<b>(b)</b> ([[bearings]])","360° − 25°","335°"],["<b>(c) True bearing,</b> it never changes","6°32′ + 1°","7°32′"],["<b>(c) Today</b>","7°32′ − 9°42′ + 360°","357°50′"]],
answer:"54°02′, 335°, 357°50′.",meaning:"The line stays, the needle moves.",mistakes:"In (c) people add the difference of the declinations. Go through the true bearing, then it can't go wrong."}],
apply:`<div class="apply">
<p><span class="tag rec">Good practice</span>Keep the compass away from iron, also from your own keys. Read each line from both ends. For important points use a theodolite.</p>
<p><span class="tag acad">Academic simplification</span>We take the declination as the same over a small area.</p></div>`,
code:[],
stops:`The needle does not "turn like a flower"; nearby ferromagnetic material distorts the local magnetic field the needle aligns with.`,
practice:[
{level:"basic",q:"FB of a line is 120°. Its BB:",o:["60°","120°","300°","240°"],a:2,w:"± 180°."},
{level:"basic",q:"The prismatic compass reads:",o:["QB","WCB","Only true bearings","Grid bearings"],a:1,w:"0–360°."},
{level:"pre",q:"True bearing 92°45′, declination 2°15′ W. Magnetic bearing:",o:["95°","90°30′","94°45′","90°20′"],a:0,w:"92°45′ + 2°15′.",src:"PW Compass DPP Q20"},
{level:"pre",q:"Local attraction is detected when:",o:["FB = BB","FB − BB ≠ 180°","Declination is east","The needle dips"],a:1,w:"Check."},
{level:"pre",q:"S34°W with declination 5° E gives true bearing:",o:["S29°W","S39°W","N39°E","S34°E"],a:1,w:"WCB 214° + 5° = 219° = S39°W."},
{level:"main",ar:true,q:"Assertion (A): Included angles computed from bearings at a station are free from local attraction. Reason (R): Local attraction shifts all bearings at that station by the same amount.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"Differences cancel it."}],
remember:["Whole circle: from north, clockwise. N 25° W = 335°.", "Back bearing = fore bearing ± 180°.", "True = magnetic + declination (east plus, west minus).", "If they don't differ by 180°: iron nearby. Begin at a good station.", "Angles between lines at one station stay right."],
formulas:[["Back bearing","BB = FB ± 180°"],["True bearing","TB = MB + δ (E positive)"]],
sources:["PW; Surveying; Compass DPP Q9, Q11, Q19, Q20 (typed keys)","Numbers in qa/act2_checks.py"]
});

NAGAR.q(2,{
t:"Why won't the market's boundary loop close?",short:"Theodolite and traversing",
sub:"Theodolite: parts and adjustments; measuring angles: repetition and reiteration; traverses: open and closed; latitudes and departures; closing error; Bowditch and transit rules; coordinates; omitted measurements",
builds:`<a href="#act2-q2">2.2 Bearings</a>`,leads:`<a href="#act2-q9">2.9 Setting out</a>`,
walk:{place:"The market block",sk:"map",why:["poor engineering"],sees:"The market block's old survey sheet shows a boundary that does not close: walking the bearings and lengths round the block, the last line ends 0.5 m from the starting peg. Someone simply drew the gap shut."},
talk:[
["n","The market block's survey sheet, with a pencilled 'adjusted' scribbled over a gap."],
["d","They walked all round and missed the start by half a metre."],
["v","Every traverse misses a little: that misclosure tells you how good the work was. Half a metre in a kilometre is 1 in 2000: acceptable for a rough survey, poor for boundaries. Then you spread the error rationally, not with a pencil."],
["d","Bowditch."],
["v","In proportion to each line's length. Let's do it."]],
feeling:`<p>A traverse is a chain of survey lines whose lengths and angles are measured; each line's projections north–south (latitude) and east–west (departure) are computed from its bearing. In a closed traverse they should sum to zero; the misclosure measures precision and is distributed among the lines.</p>`,
voice:{who:"The misclosure speaks",text:`<p>I am the half-metre gap between where you started and where you ended. I am every small error you made, added up. Don't hide me with a pencil; share me out by the lengths of the lines.</p>`},
theory:`<p>This part is for looking things up. The lesson above goes round one block of houses.</p>
<h4>The theodolite ([[theod23]])</h4>
<p>Three axes at right angles: the upright one, the level one and the line of sight. Set it over the peg, level it, make hairs and picture sharp. Read on both faces and take the average, then most of its faults cancel. Repetition: one angle many times. Reiteration: many angles once around.</p>
<h4>The traverse ([[traverse]])</h4>
<div class="eq">latitude: L = l cos θ<br>departure: D = l sin θ<br>gap: e = √[(ΣL)² + (ΣD)²]<br>Bowditch: correction = −ΣL × l/Σl</div>
<ul class="plain"><li>Compare the gap with the whole way: e/Σl.</li>
<li>Bowditch if lengths and angles are equally good. The transit rule if the angles are better: share by the size of L and D.</li>
<li>Inside angles: (2n − 4) × 90°.</li>
<li>If something is missing, up to one length and one direction, find it from ΣL = 0 and ΣD = 0 ([[missing23]]).</li></ul>
<p class="trap"><b>Where people slip in the exam.</b> The correction has the opposite sign of the gap. And a line to the north-west has L plus and D minus.</p>`,
sim:{name:"traverse",title:"close the loop",cap:"A four-sided traverse with a deliberate misclosure. The Bowditch rule shares the error in proportion to line lengths; see the corrected figure close."},
solved:[
{t:"The gap after going round the block",level:"main",given:"1000 m in all. The latitudes add up to +0.4 m, the departures to −0.3 m. One side is 250 m long.",req:"The gap, how good it is, and the corrections for this side.",assume:"Bowditch.",eq:"e = √[(ΣL)² + (ΣD)²]<br>c = −ΣL × l/Σl",
rows:[["<b>Gap</b> ([[traverse]])","√(0.4² + 0.3²)","0.5 m"],["<b>Compared with the way</b>","0.5/1000","1 in 2000"],["<b>Latitude of this side</b>","−0.4 × 250/1000","−0.10 m"],["<b>Its departure</b>","+0.3 × 250/1000","+0.075 m"]],
answer:"0.5 m, 1 in 2000. This side gets −0.10 and +0.075 m.",meaning:"For a boundary in a town that's too coarse. Measure again.",mistakes:"People correct with the same sign. Then the gap gets twice as large."},
{t:"Three short ones on a traverse",level:"pre",given:"(a) Lengths are good to 0.01 m in 50 m. (b) A line has the latitude +78 and the departure −45.1. (c) P lies at (+40, −20), Q at (+20, +30), north first.",req:"(a) How good must the angles be? (b) The bearing. (c) The length PQ.",assume:"North and east are plus.",eq:"tan θ = D/L<br>l = √(ΔL² + ΔD²)",
rows:[["<b>(a)</b> 1 radian = 206 265″","(0.01 m)/(50 m) × 206 265″","41″"],["<b>(b)</b> North and west","tan⁻¹((45.1 m)/(78 m))","30°, so N 30° W = 330°"],["<b>(c)</b>","√[(40 m − 20 m)² + (−20 m − 30 m)²]","53.85 m"]],
answer:"41″, 330°, 53.85 m.",meaning:"Lengths and angles should be equally good, otherwise the better one is wasted.",mistakes:"In (b) people write 30°. Look at the signs first: north and west."},
{t:"The side behind the locked gate",level:"main",given:"PQ: 200 m, due north. QR: 1000 m at 45°. RS: 907 m, due south. SP can't be measured.",req:"Length and bearing of SP.",assume:"The figure closes.",eq:"ΣL = 0<br>ΣD = 0",
rows:[["<b>To the north so far</b>","200 m + 1000 m × cos 45° − 907 m","0.1 m"],["<b>To the east so far</b>","0 m + 1000 m × sin 45° + 0 m","707.1 m"],["<b>What's missing to come home</b>","√((0.1 m)² + (707.1 m)²)","707 m"],["<b>Direction:</b> back to the west","90° + 180°","270°"]],
answer:"707 m at 270°.",meaning:"The same sum as in the lesson, [[missing23]].",mistakes:"People give SP the bearing of 90°. You have to go back, so it's the opposite direction."}],
apply:`<div class="apply">
<p><span class="tag rec">Good practice</span>Read each angle on both faces. For boundaries in a town ask for 1 in 5000 or better. A total station writes everything down by itself.</p>
<p><span class="tag acad">Academic simplification</span>Bowditch shares out the gap simply. The exact way is least squares, from chapter 2.1.</p></div>`,
code:[],
stops:`The misclosure is not anyone's "confession"; it is the vector sum of independent small measurement errors, which the adjustment distributes.`,
practice:[
{level:"basic",q:"Latitude of a line of length l and bearing θ:",o:["l sin θ","l cos θ","l tan θ","l/cos θ"],a:1,w:"North–south projection."},
{level:"basic",q:"Sum of interior angles of a closed traverse of n sides:",o:["(n − 2) × 90°","(2n − 4) × 90°","n × 180°","360°"],a:1,w:"(n − 2) × 180°."},
{level:"pre",q:"Bowditch's rule is used when:",o:["Angles are more precise","Lengths and angles are equally precise","Only lengths are measured","No closure is possible"],a:1,w:"Compass rule."},
{level:"pre",q:"AB 100 m at 45° and BC 200 m at 135°; length CA:",o:["158.11 m","223.61 m","22.36 m","300 m"],a:1,w:"Right angle at B.",src:"PW Traversing DPP Q16"},
{level:"pre",q:"Face left and face right readings eliminate:",o:["Centring error","Errors of collimation and trunnion axis","Reading error","Natural errors"],a:1,w:"Instrumental errors."},
{level:"main",ar:true,q:"Assertion (A): The transit rule is preferred when angles are measured more accurately than distances. Reason (R): It applies corrections in proportion to latitudes and departures, changing bearings little.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"Theodolite with tape."}],
remember:["Latitude l cos θ, departure l sin θ.", "Gap e = √[(ΣL)² + (ΣD)²], compare it with the whole way.", "Bowditch: share by length, with the opposite sign. Transit: by the size of L and D.", "Inside angles add up to (2n − 4) × 90°.", "Read on both faces, then the faults cancel."],
formulas:[["Latitude","L = l cos θ"],["Departure","D = l sin θ"],["Closing error","e = √(ΣL² + ΣD²)"],["Bowditch","cL = −ΣL × l/Σl"]],
sources:["PW; Surveying; Traversing DPP Q1, Q2, Q3, Q7, Q12, Q16 (typed keys)","Numbers in qa/act2_checks.py"]
});

NAGAR.q(2,{
t:"Why were the new plinths below the flood line?",short:"Levelling, contours, areas and volumes",
sub:"Datum, bench marks, reduced levels; levels and staff; height of instrument and rise–fall methods; reciprocal levelling; curvature and refraction; sensitivity of the bubble; trigonometric levelling; contours; areas and volumes",
builds:`<a href="#act2-q1">2.1</a>`,leads:`11.6 Reservoir capacity, 13.7 Earthwork`,
walk:{place:"The ghat steps and the new colony",sk:"ghat",why:["poor engineering","poor planning"],sees:"On the ghat steps, an old bench mark is cut into the stone. The new colony's plinths were set by guessing heights from the road, not by carrying levels from it; they sit half a metre below the old flood marks."},
talk:[
["n","A broad arrow cut into the ghat's stone: a bench mark, its level known for a century."],
["d","Everyone walked past this."],
["v","And set their plinths by eye. A level is how you carry this height to every site: back sight to the known, fore sight to the unknown, step by step, with checks at every turn. With it, the colony would have stood above the floods."],
["d","Then levelling is how a city knows how high it stands."],
["v","And contours from levels tell how water will move across it."]],
feeling:`<p>Levelling finds the heights of points relative to a datum (mean sea level, through bench marks). A level gives a horizontal line of sight; staff readings below it give differences of height. Over long sights the earth's curvature and atmospheric refraction matter. Contours join points of equal height and show the shape of the land; areas and volumes follow by numerical rules.</p>`,
voice:{who:"The ghat bench mark speaks",text:`<p>I have known my height for a hundred years, and nobody asked me. Carry my number to your plinths, and they will stand above the river.</p>`},
theory:`<p>This part is for looking things up. The lesson above shows each step.</p>
<h4>Levelling ([[levelling]])</h4>
<ul class="plain"><li>Line of sight HI = known height + back sight. Height = HI − reading. A staff held upside down counts as minus.</li>
<li>Check: ΣBS − ΣFS = last − first height.</li>
<li>Round earth 0.0785d², bending of light 0.0112d², together 0.0673d², d in km and the answer in m. Take it off the reading.</li>
<li>Across a river: average of the two differences ([[recip24]]).</li>
<li>Bubble: angle for one mark = S/(nD).</li>
<li>How far you can see: d = 3.855√h, d in km.</li></ul>
<h4>Contours ([[contours]])</h4>
<p>They never cross, except at an overhang. Close together means steep. A V that points uphill is a valley, downhill a ridge.</p>
<h4>Areas and volumes ([[offsets24]])</h4>
<div class="eq">straight: A = d[(O₁ + O<sub>n</sub>)/2 + the others]<br>Simpson: A = (d/3)[O₁ + O<sub>n</sub> + 4Σeven + 2Σodd]<br>volume: V = (L/6)(A₁ + 4A<sub>m</sub> + A₂)</div>
<p>For many sections put areas in place of the offsets. The mass-haul diagram ([[masshaul24]]) shows where the dug earth goes.</p>
<p class="trap"><b>Where people slip in the exam.</b> Simpson needs an odd number of offsets. A<sub>m</sub> is measured in the middle, it isn't the average of A₁ and A₂. And 0.0673d² wants kilometres.</p>`,
sim:{name:"fieldbook",title:"carry the bench mark",cap:"A level field book from the ghat bench mark (RL 100.000 m) to the colony: change the readings and watch the HI method's arithmetic check."},
solved:[
{t:"Heights across a river",level:"main",given:"(a) Level near A: 2.165 on A and 3.810 on B. Level near B: 0.910 on A and 2.355 on B. (b) Near P: 1.824 on P, 2.748 on Q. Near Q: 0.928 and 1.606. P lies at 140.815 m.",req:"(a) The difference. (b) The height of Q.",assume:"The level has the same fault from both banks. a is read on the first staff, b on the second.",eq:"Δh = [(b₁ − a₁) + (b₂ − a₂)]/2",
rows:[["<b>(a) From the first bank</b> ([[recip24]])","3.810 − 2.165","1.645 m"],["<b>(a) From the second</b>","2.355 − 0.910","1.445 m"],["<b>(a) Average</b>","(1.645 + 1.445)/2","B lies 1.545 m lower"],["<b>(b) Average</b>","[(2.748 − 1.824) + (1.606 − 0.928)]/2","0.801 m"],["<b>(b) Height of Q</b>","140.815 − 0.801","140.014 m"]],
answer:"(a) 1.545 m. (b) 140.014 m.",meaning:"One bank alone would have been wrong by 10 cm.",mistakes:"People forget that the larger reading is the lower point."},
{t:"Four short ones on heights and earth",level:"pre",given:"(a) Staffs 100 m and 200 m away read 0.5 and 2.0 m. (b) P lies at 49.600, Q at 51.870 m, 20 m apart. (c) Offsets 0, 3.2, 3.8, 4.1, 2.6 m, every 10 m. (d) End areas 40 and 72 m², middle 55 m², 20 m long.",req:"(a) The true difference. (b) Where the contour of 51 m crosses. (c) The area after Simpson. (d) The volume.",assume:"The ground between two points is straight.",eq:"c = 0.0673d²<br>A = (d/3)[O₁ + O<sub>n</sub> + 4Σeven + 2Σodd]<br>V = (L/6)(A₁ + 4A<sub>m</sub> + A₂)",
rows:[["<b>(a)</b> Take the round earth off each reading","(2.0 − 0.0673 × 0.2²) − (0.5 − 0.0673 × 0.1²)","1.498 m"],["<b>(b)</b> Share of the way = share of the height","(51 m − 49.6 m)/(51.87 m − 49.6 m) × 20 m","12.3 m from P"],["<b>(c)</b> ([[offsets24]])","(10/3) × [0 + 2.6 + 4 × (3.2 + 4.1) + 2 × 3.8]","131.3 m²"],["<b>(d)</b>","(20/6) × (40 + 4 × 55 + 72)","1107 m³"]],
answer:"1.498 m, 12.3 m, 131.3 m², 1107 m³.",meaning:"In (a) it's only 2 mm. Over a kilometre it would be 7 cm.",mistakes:"In (c) people count the first offset as odd and as an end. The ends count only once."}],
apply:`<div class="apply">
<p><span class="tag rec">Good practice</span>Begin at an official bench mark and come back to it. Put every plinth above the highest flood that's known (chapter 11.4).</p>
<p><span class="tag acad">Academic simplification</span>The bending of light changes with the heat near the ground. 0.0112d² is an average.</p></div>`,
code:[],
stops:`The bench mark does not "know"; it is a monument whose height was fixed by a levelling network, and that number is useless unless carried forward.`,
practice:[
{level:"basic",q:"HI = ",o:["RL − BS","RL + BS","RL + FS","BS − FS"],a:1,w:"Height of instrument."},
{level:"basic",q:"Combined curvature and refraction correction for 1 km:",o:["0.0112 m","0.0673 m","0.0785 m","0.673 m"],a:1,w:"0.0673d²."},
{level:"pre",q:"Two 6.75 m signals can just see each other over level ground up to about:",o:["10 km","20 km","30 km","40 km"],a:1,w:"Each one sees d = √(h/0.0673) = √(6.75/0.0673) = 10.0 km, with h in m. Two of them: 2 × 10.0 km = 20 km.",src:"PW Levelling DPP Q13"},
{level:"pre",q:"Reciprocal levelling eliminates:",o:["Only staff errors","Collimation, curvature and refraction","Parallax only","Bubble errors only"],a:1,w:"Mean of two setups."},
{level:"pre",q:"Contours crossing each other indicate:",o:["A ridge","A valley","An overhanging cliff","A plain"],a:2,w:"Only exception."},
{level:"main",ar:true,q:"Assertion (A): Equal back-sight and fore-sight distances reduce errors in levelling. Reason (R): Collimation, curvature and refraction errors then cancel in the difference.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"Balanced sights."}],
remember:["HI = height + back sight, new height = HI − fore sight. ΣBS − ΣFS = last − first.", "Stand in the middle, then tilt and round earth cancel.", "Round earth and light: 0.0673 d² (km, answer in m).", "Simpson (d/3)[ends + 4 even + 2 odd]. Volume (L/6)(A₁ + 4A_m + A₂).", "Contours: close = steep, V uphill = valley.", "Mass-haul: rising = digging, falling = filling, top = change."],
formulas:[["Curvature + refraction","0.0673d²"],["Visible horizon","d = 3.855√h km"],["Simpson","A = (d/3)[O_1 + O_n + 4ΣO_even + 2ΣO_odd]"],["Prismoidal","V = (L/6)(A_1 + 4 A_m + A_2)"]],
sources:["PW; Surveying; Levelling DPP Q13, Q16, Q17, Q19, Q20 (typed keys); Area & Volume (class notes)","Numbers in qa/act2_checks.py"]
});

NAGAR.q(2,{
t:"How far is the far side of the gully?",short:"Tacheometry and trigonometric levelling",
sub:"Stadia method: fixed hair, anallactic lens; constants; inclined sights; tangential method; subtense bar; trigonometric levelling",
builds:`<a href="#act2-q4">2.4</a>`,leads:`<a href="#act2-q6">2.6 Mapping</a>`,
walk:{place:"The gully below the temple",sk:"cut",why:["poor planning"],sees:"Below the temple, a steep gully cuts across the planned path of the new drain. Nobody can carry a tape across it; the old plan simply guessed its width."},
talk:[
["n","The gully's edge. Thorns and loose stones below."],
["d","I can't walk a tape across this."],
["v","You don't need to. A theodolite with stadia hairs reads a staff across the gully: the intercept between the hairs grows with distance. With the vertical angle, you get both the horizontal distance and the height difference."],
["d","Distance by looking."],
["v","Optical distance. Fast and good enough for contouring and rough country."]],
feeling:`<p>Tacheometry measures distances optically. In the stadia method, two horizontal hairs in the telescope subtend a fixed angle; the length of staff between them grows in proportion to distance. On inclined sights, geometry gives the horizontal distance and the vertical component. Trigonometric levelling finds heights of distant or inaccessible points from vertical angles.</p>`,
voice:{who:"The staff across the gully speaks",text:`<p>I stand where your feet cannot go. Read the space between your two hairs on me, and I will tell you how far I am, and how much higher.</p>`},
theory:`<p>This part is for looking things up. The lesson above explains where the cos θ comes from.</p>
<h4>Distance through the telescope ([[stadia]])</h4>
<div class="eq">level: D = ks + C<br>sloping: D = ks cos²θ + C cos θ<br>height: V = ½ks sin 2θ + C sin θ</div>
<ul class="plain"><li>s is the part of the staff between the hairs, k = f/i, mostly 100. With an anallactic lens C = 0.</li>
<li>Without hairs: two marks on the staff, D = s/(tan θ₂ − tan θ₁).</li>
<li>A level bar of 2 m, seen under the angle β: D = 1/tan(β/2).</li></ul>
<h4>Heights from angles ([[trig25]])</h4>
<p>Height = D tan α + 0.0673D², in the last part D in km. If the foot can't be reached, look from two places in one line.</p>
<p class="trap"><b>Where people slip in the exam.</b> On a slope the distance has cos² and not cos. And for the height of the ground take off the reading of the middle hair.</p>`,
solved:[
{t:"Over the gully, and to a far hill",level:"main",given:"(a) s = 1.104 m, k = 100, C = 0, 5° upward. (b) The axis of the theodolite lies at 150.45 m. A mark 3 m above the ground, 3000 m away, is seen 8°30′ upward.",req:"(a) The level distance and the height. (b) The height of the ground there.",assume:"In (b) the round earth counts.",eq:"D = ks cos²θ<br>V = ½ks sin 2θ<br>V = D tan α + 0.0673D²",
rows:[["<b>(a) Distance</b> ([[stadia]])","100 × 1.104 × cos² 5°","109.6 m"],["<b>(a) Height</b>","½ × 110.4 × sin 10°","9.59 m"],["<b>(b) From the angle</b>","3000 × tan 8°30′","448.4 m"],["<b>(b) Round earth and light,</b> 3 km","0.0673 × 3²","0.61 m"],["<b>(b) The ground,</b> 3 m below the mark","150.45 + 448.4 + 0.61 − 3","596.4 m"]],
answer:"(a) 109.6 m and 9.59 m. (b) 596.4 m.",meaning:"Nobody had to climb into the gully.",mistakes:"People forget to take off the 3 m of the mark."}],
apply:`<div class="apply">
<p><span class="tag rec">Good practice</span>Today a total station measures the distance with light. But the hairs are still in every telescope, and they are a quick check.</p>
<p><span class="tag acad">Academic simplification</span>The staff must stand upright. One degree of tilt is much more wrong than the reading.</p></div>`,
code:[],
stops:`The staff does not "tell"; similar triangles in the telescope's optics relate the intercept to the distance.`,
practice:[
{level:"basic",q:"The multiplying constant of a tacheometer is usually:",o:["10","50","100","1000"],a:2,w:"f/i."},
{level:"basic",q:"An anallactic lens makes the additive constant:",o:["100","Zero","f","d"],a:1,w:"C = 0."},
{level:"pre",q:"For an inclined sight with staff vertical, D =",o:["ks cos θ","ks cos²θ + C cos θ","ks sin θ","ks/cos θ"],a:1,w:"Standard formula."},
{level:"pre",q:"Subtense bar distance with a 2 m bar subtending α:",o:["cot(α/2)","2 tan α","α/2","S tan α"],a:0,w:"(S/2)cot(α/2) with S = 2."},
{level:"pre",q:"Tacheometry is most suited to:",o:["Precise baselines","Rough or broken country and contouring","Underwater survey","Astronomy"],a:1,w:"Fast."},
{level:"main",ar:true,q:"Assertion (A): Tacheometric distances are less precise than taped distances on flat ground. Reason (R): Reading the staff intercept introduces errors multiplied by k.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"Error × 100."}],
remember:["Level: D = k s + C, mostly 100 s.", "Sloping: D = k s cos²θ + C cos θ, V = ½ k s sin 2θ + C sin θ.", "Anallactic lens: C = 0.", "Heights from angles: D tan α + 0.0673 D² (last part in km).", "2 mm wrong on the staff are 20 cm in the distance."],
formulas:[["Stadia","D = ks cos²θ + C cos θ"],["Vertical","V = ks sin 2θ/2 + C sin θ"],["Subtense","D = (S/2)cot(α/2)"]],
sources:["PW; Surveying; Tacheometry, Trigonometric Levelling DPP Q1 (typed key)","Numbers in qa/act2_checks.py"]
});
