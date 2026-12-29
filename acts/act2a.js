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
theory:`<h4>Classification</h4>
<p>Plane (earth's curvature ignored; areas up to about 250 km²) and geodetic. By purpose (cadastral, topographic, engineering), by instrument (chain, compass, theodolite, level, plane table, total station, GNSS).</p>
<h4>Tape corrections</h4>
<ul class="plain"><li>Standardisation: true length = measured × (actual tape length/nominal).</li>
<li>Temperature C<sub>t</sub> = αL(T − T<sub>0</sub>); pull C<sub>p</sub> = (P − P<sub>0</sub>)L/(AE); sag C<sub>s</sub> = −W²L/(24P²) = −w²L³/(24P²) (always negative); normal tension: pull at which pull and sag corrections cancel.</li>
<li>Slope C = −h²/(2L) (or −L(1 − cos θ)); mean sea level C = −LH/R.</li></ul>
<h4>Errors</h4>
<p>Mistakes, systematic (cumulative, ∝ L) and accidental (compensating, ∝ √L). Probable error = 0.6745σ; most probable value by least squares (normal equations Σwa² x = Σwal); weights inversely proportional to variance; propagation: for A = xy, σ<sub>A</sub>² = (yσ<sub>x</sub>)² + (xσ<sub>y</sub>)².</p>
<p class="trap"><b>Exam traps.</b> A tape that is too long gives measured lengths that are too short (correction positive). Sag correction is always negative.</p>`,
deriv:[{t:"Sag correction",open:true,steps:["A tape hanging between supports takes a near-parabolic shape with mid-span sag d = wL²/(8P) (1.3).","Arc length exceeds the chord by about 8d²/(3L).","Substituting: 8(wL²/8P)²/(3L) = w²L³/(24P²)."],res:"C_s = −w²L³/(24P²)"}],
solved:[
{t:"Correcting the boundary tape",level:"main",given:"30 m steel tape standardised at 20 °C and 100 N; used at 35 °C with 150 N pull, suspended in one span; α = 11.5 × 10⁻⁶/°C; A = 6 mm²; E = 200 GPa; w = 0.25 N/m.",req:"Corrections per tape length.",assume:"Single span; level ground.",eq:"C<sub>t</sub> = α L (T − T<sub>0</sub>)<br>C<sub>p</sub> = (P − P<sub>0</sub>) L/(A E)<br>C<sub>s</sub> = −W² L/(24 P²), W = w L: weight of the whole tape<br>C<sub>h</sub> = −h²/(2L)",rows:[["C<sub>t</sub>","11.5 × 10⁻⁶ × 30 × 15","+5.2 mm"],["C<sub>p</sub>","50 × 30/(6 × 200 000)","+1.25 mm"],["C<sub>s</sub>","−(0.25 × 30)² × 30/(24 × 150²)","−3.1 mm"],["Net","5.2 + 1.25 − 3.1","+3.3 mm per 30 m"],["Slope 1.5 m over 30 m","−1.5²/(2 × 30)","−37.5 mm"]],answer:"+3.3 mm per tape length on level ground; on the slope, −37.5 mm dominates.",meaning:"Over 300 m, the uncorrected slope alone gave the metre-scale disagreement when combined with a stretched chain.",mistakes:"Ignoring slope; adding sag with the wrong sign."},
{t:"Four PW numbers on chains and errors",level:"pre",given:"(a) 30 m chain 0.1 m short; recorded 300 m. (b) 20 m chain 5 cm long; 634.4 m measured. (c) Rectangle (120 ± 0.05) × (180 ± 0.06) m. (d) Observations P = 30°28′40″, 3P = 91°25′55″, 4P = 121°54′30″ (equal weights).",req:"(a), (b) true lengths; (c) probable error of area; (d) most probable P.",assume:"Least squares in (d).",eq:"L<sub>true</sub> = L<sub>m</sub> × l′/l<br>σ<sub>A</sub> = √[(b e<sub>a</sub>)² + (a e<sub>b</sub>)²]<br>most probable value: x = Σ(k × reading)/Σk², for readings of k x",rows:[["(a)","300 × 29.9/30","299.0 m"],["(b)","634.4 × 20.05/20","635.986 m"],["(c)","√[(180 × 0.05)² + (120 × 0.06)²]","±11.53 m²"],["(d) x = P − 30°28′","(40 + 3 × 115 + 4 × 150)/(1 + 9 + 16)","37.9″ → 30°28′37.9″"]],answer:"299.0 m; 635.986 m; ±11.53 m²; 30°28′37.9″ (PW keys).",meaning:"A short chain over-reports; a long chain under-reports.",mistakes:"(a) multiplying the wrong way."}],
apply:`<div class="apply">
<p><span class="tag rec">Good practice</span>Standardise tapes regularly; record temperature and pull; measure along slopes with clinometer readings; boundaries from control networks tied to official survey marks.</p>
<p><span class="tag acad">Academic simplification</span>Random errors assumed normal and independent.</p></div>`,
code:[],
stops:`The tape does not "tell" different lengths by whim; its length is a function of temperature, tension and support, each with a formula.`,
practice:[
{level:"basic",q:"The fundamental principle of surveying is to work:",o:["From part to whole","From whole to part","Randomly","Along boundaries first"],a:1,w:"Control first."},
{level:"basic",q:"Sag correction is always:",o:["Positive","Negative","Zero","Depends on pull"],a:1,w:"Chord < arc."},
{level:"pre",q:"A 20 m tape reports 200.80 m for a true 200 m line. The tape's actual length:",o:["19.92 m","19.98 m","20.04 m","20.08 m"],a:0,w:"20 × 200/200.8.",src:"PW Linear Measurements DPP Q10"},
{level:"pre",q:"Standard error of the area of a circle r = 7 m with σ<sub>r</sub> = 0.02 m:",o:["0.04","0.14","0.28","0.88 m²"],a:3,w:"2πrσ.",src:"PW Theory of Error DPP Q12"},
{level:"pre",q:"Accidental errors accumulate in proportion to:",o:["L","√L","L²","1/L"],a:1,w:"Compensating."},
{level:"main",ar:true,q:"Assertion (A): At normal tension, pull and sag corrections cancel. Reason (R): Pull lengthens the tape while sag shortens its horizontal span.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"Definition."}],
remember:["Whole to part; two controls per point.","C_t = αL(T − T_0); C_p = (P − P_0)L/AE; C_s = −w²L³/24P².","Slope −h²/2L; MSL −LH/R.","True = measured × l′/l.","PE = 0.6745σ; least squares Σwa²x = Σwal."],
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
theory:`<h4>Bearings</h4>
<ul class="plain"><li>True, magnetic, grid and arbitrary meridians.</li>
<li>WCB 0–360°; QB N θ E etc.; conversion by quadrant (e.g. N25°W = 335°).</li>
<li>Back bearing = fore bearing ± 180°. Included angle = difference of bearings of the two lines (with care for direction).</li>
<li>True bearing = magnetic bearing + declination (E positive, W negative). Declination varies (secular, annual, daily, irregular); dip of the needle (balanced by a rider).</li></ul>
<h4>Local attraction</h4>
<p>Detected when FB − BB ≠ 180°. Correct by starting at a station whose FB and BB agree (free of attraction) and carrying corrections round the traverse, or by adjusting included angles.</p>
<h4>Instruments</h4>
<p>Prismatic compass (WCB, read through prism, graduations inverted, 0 at south end) and surveyor's compass (QB, read directly).</p>
<p class="trap"><b>Exam traps.</b> East declination is added to magnetic bearing to get true. Local attraction affects all bearings at a station equally.</p>`,
solved:[
{t:"Detecting the bad station",level:"main",given:"Line AB: FB 45°15′, BB 223°30′.",req:"Is there local attraction? How much?",assume:"One end free.",eq:"without attraction: back bearing − fore bearing = 180°",rows:[["BB − FB","223°30′ − 45°15′","178°15′"],["Discrepancy","180° − 178°15′","1°45′: attraction at A or B"]],answer:"Yes: 1°45′ of local attraction at one end; correct from whichever station agrees with its other lines.",meaning:"The station by the transformer was the one.",mistakes:"Averaging FB and BB blindly."},
{t:"Declination puzzles (PW sheet)",level:"pre",given:"(a) Magnetic bearing 48°24′, declination 5°38′ E. (b) QB N25°W. (c) An old map line at magnetic 6°32′ with declination then 1° E; now 9°42′ E.",req:"(a) True bearing; (b) WCB; (c) present magnetic bearing.",assume:"East declination added.",eq:"True = magnetic + declination",rows:[["(a)","48°24′ + 5°38′","54°02′"],["(b)","360° − 25°","335°"],["(c) true","6°32′ + 1°","7°32′"],["(c) now","7°32′ − 9°42′","−2°10′ = 357°50′"]],answer:"54°02′; 335°; 357°50′ (PW keys).",meaning:"Old boundary maps must be re-plotted for today's declination.",mistakes:"Subtracting east declination."}],
apply:`<div class="apply">
<p><span class="tag rec">Good practice</span>Keep compass stations away from iron; check FB and BB on every line; prefer theodolites or total stations for control.</p>
<p><span class="tag acad">Academic simplification</span>Declination taken constant over a small survey.</p></div>`,
code:[],
stops:`The needle does not "turn like a flower"; nearby ferromagnetic material distorts the local magnetic field the needle aligns with.`,
practice:[
{level:"basic",q:"FB of a line is 120°. Its BB:",o:["60°","120°","300°","240°"],a:2,w:"± 180°."},
{level:"basic",q:"The prismatic compass reads:",o:["QB","WCB","Only true bearings","Grid bearings"],a:1,w:"0–360°."},
{level:"pre",q:"True bearing 92°45′, declination 2°15′ W. Magnetic bearing:",o:["95°","90°30′","94°45′","90°20′"],a:0,w:"92°45′ + 2°15′.",src:"PW Compass DPP Q20"},
{level:"pre",q:"Local attraction is detected when:",o:["FB = BB","FB − BB ≠ 180°","Declination is east","The needle dips"],a:1,w:"Check."},
{level:"pre",q:"S34°W with declination 5° E gives true bearing:",o:["S29°W","S39°W","N39°E","S34°E"],a:1,w:"WCB 214° + 5° = 219° = S39°W."},
{level:"main",ar:true,q:"Assertion (A): Included angles computed from bearings at a station are free from local attraction. Reason (R): Local attraction shifts all bearings at that station by the same amount.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"Differences cancel it."}],
remember:["WCB 0–360°; QB N/S θ E/W.","BB = FB ± 180°.","True = magnetic ± declination (E +, W −).","Local attraction: FB − BB ≠ 180°; correct from a free station.","Included angles unaffected by local attraction."],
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
theory:`<h4>Theodolite</h4>
<p>Parts: vertical axis, horizontal (trunnion) axis, line of collimation, plate and altitude bubbles. Temporary adjustments: setting up, centring, levelling, eliminating parallax. Permanent adjustments: plate level, line of collimation perpendicular to the trunnion axis, trunnion axis perpendicular to the vertical axis, altitude level. Face left/face right observations cancel most instrumental errors. Repetition (accumulate an angle n times) and reiteration (several angles from one station).</p>
<h4>Traverse computation</h4>
<div class="eq">Latitude L = l cos θ<br>departure D = l sin θ<br>e = √[(ΣL)² + (ΣD)²]<br>precision = e/Σl<br>Bowditch: correction to a line's latitude = −ΣL × l/Σl (same for departure)</div>
<p>Transit rule: corrections proportional to |L| and |D| (when angles are more accurate than lengths). Angular check: sum of interior angles = (2n − 4) × 90°. Coordinates: consecutive and independent. Omitted measurements: one length and one bearing, or two lengths, etc., from closure conditions.</p>
<p class="trap"><b>Exam traps.</b> Bowditch when lengths and angles are equally precise; transit when angles are more precise. A line in the NW quadrant has + latitude, − departure.</p>`,
sim:{name:"traverse",title:"close the loop",cap:"A four-sided traverse with a deliberate misclosure. The Bowditch rule shares the error in proportion to line lengths; see the corrected figure close."},
solved:[
{t:"Closing the market traverse",level:"main",given:"Closed traverse of total length 1000 m; ΣL = +0.4 m, ΣD = −0.3 m. One line is 250 m long.",req:"Closing error, precision, Bowditch correction to that line's latitude.",assume:"Bowditch rule.",eq:"e = √(ΣL² + ΣD²)<br>c<sub>L</sub> = −ΣL × l/Σl",rows:[["e","√(0.4² + 0.3²)","0.5 m"],["Precision","0.5/1000","1 in 2000 (PW Traversing DPP Q7)"],["Latitude correction (250 m line)","−0.4 × 250/1000","−0.10 m"],["Departure correction","+0.3 × 250/1000","+0.075 m"]],answer:"Closing error 0.5 m, precision 1 in 2000; correct each line in proportion to its length.",meaning:"For a boundary, re-measure: 1 in 2000 is too coarse.",mistakes:"Correcting with the same sign as the error."},
{t:"Four PW traverse numbers",level:"pre",given:"(a) Linear error 0.01 m in 50 m: equivalent angular error. (b) Latitude +78, departure −45.1. (c) Points (lat, dep) P (+40, −20), Q (+20, +30). (d) PQ 200 m at 0°, QR 1000 m at 45°, RS 907 m at 180°: missing SP.",req:"As stated.",assume:"Closure in (d).",eq:"L = l cos θ, D = l sin θ<br>closing error e = √[(ΣL)² + (ΣD)²]",rows:[["(a)","0.01/50 rad","41″"],["(b)","tan⁻¹(45.1/78) = 30°, north and west","N30°W = WCB 330°"],["(c)","√(20² + 50²)","53.85 m"],["(d) ΣL, ΣD before SP","200 + 707.1 − 907 = 0.1; 707.1","SP ≈ 707 m at 270°"]],answer:"41″; 330°; 53.85 m; 707 m at 270° (PW keys).",meaning:"Angles and distances must be equally precise.",mistakes:"(b) reading the quadrant wrongly."}],
apply:`<div class="apply">
<p><span class="tag rec">Good practice</span>Face left and face right readings; specified precision by survey class (e.g. 1 in 5000 or better for boundaries in towns); total stations with data recorders.</p>
<p><span class="tag acad">Academic simplification</span>Bowditch distributes error simply; least-squares adjustment is rigorous.</p></div>`,
code:[],
stops:`The misclosure is not anyone's "confession"; it is the vector sum of independent small measurement errors, which the adjustment distributes.`,
practice:[
{level:"basic",q:"Latitude of a line of length l and bearing θ:",o:["l sin θ","l cos θ","l tan θ","l/cos θ"],a:1,w:"North–south projection."},
{level:"basic",q:"Sum of interior angles of a closed traverse of n sides:",o:["(n − 2) × 90°","(2n − 4) × 90°","n × 180°","360°"],a:1,w:"(n − 2) × 180°."},
{level:"pre",q:"Bowditch's rule is used when:",o:["Angles are more precise","Lengths and angles are equally precise","Only lengths are measured","No closure is possible"],a:1,w:"Compass rule."},
{level:"pre",q:"AB 100 m at 45° and BC 200 m at 135°; length CA:",o:["158.11 m","223.61 m","22.36 m","300 m"],a:1,w:"Right angle at B.",src:"PW Traversing DPP Q16"},
{level:"pre",q:"Face left and face right readings eliminate:",o:["Centring error","Errors of collimation and trunnion axis","Reading error","Natural errors"],a:1,w:"Instrumental errors."},
{level:"main",ar:true,q:"Assertion (A): The transit rule is preferred when angles are measured more accurately than distances. Reason (R): It applies corrections in proportion to latitudes and departures, changing bearings little.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"Theodolite with tape."}],
remember:["L = l cos θ; D = l sin θ.","e = √(ΣL² + ΣD²); precision e/Σl.","Bowditch ∝ l; transit ∝ |L|, |D|.","Interior angles (2n − 4) × 90°.","Face L/R cancels instrumental errors."],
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
theory:`<h4>Levelling</h4>
<ul class="plain"><li>BS (back sight, to a known point), FS (fore sight), IS (intermediate); change points.</li>
<li>HI method: HI = RL + BS; RL = HI − reading; check ΣBS − ΣFS = last RL − first RL. Rise–fall: arithmetic check also on rises and falls.</li>
<li>Curvature C<sub>c</sub> = 0.0785d², refraction C<sub>r</sub> = 0.0112d², combined 0.0673d² (m, d in km), subtracted from readings.</li>
<li>Reciprocal levelling: true difference = mean of the two apparent differences (eliminates collimation, curvature and refraction).</li>
<li>Sensitivity of bubble α = s/(nD) rad (s staff difference for n divisions at distance D).</li>
<li>Trigonometric levelling: heights from vertical angles; distance of visible horizon d = 3.855√h km.</li></ul>
<h4>Contours</h4>
<p>Characteristics: never cross (except overhangs), closed loops are hills or depressions, V-shapes point upstream in valleys and downhill on ridges, close spacing means steep. Interpolation by proportion.</p>
<h4>Areas and volumes</h4>
<p>Trapezoidal: A = d[(O<sub>1</sub> + O<sub>n</sub>)/2 + ΣO<sub>others</sub>]; Simpson (odd ordinates): A = (d/3)[(O<sub>1</sub> + O<sub>n</sub>) + 4Σeven + 2Σodd]; planimeter. Volumes: prismoidal V = (L/6)(A<sub>1</sub> + 4A<sub>m</sub> + A<sub>2</sub>), trapezoidal (end-area), from contours (capacity of reservoirs) and spot levels; mass-haul diagram.</p>
<p class="trap"><b>Exam traps.</b> Inverted staff readings are negative in the HI computation. Combined correction 0.0673d² is subtractive. Simpson needs an odd number of ordinates.</p>`,
sim:{name:"fieldbook",title:"carry the bench mark",cap:"A level field book from the ghat bench mark (RL 100.000 m) to the colony: change the readings and watch the HI method's arithmetic check."},
solved:[
{t:"Levels across the river (PW sheet)",level:"main",given:"(a) Reciprocal levelling A–B across the river: from near A, readings A 2.165, B 3.810; from near B, A 0.910, B 2.355. (b) Reciprocal levelling P–Q: near P: P 1.824, Q 2.748; near Q: P 0.928, Q 1.606; RL P 140.815 m.",req:"True differences; RL of Q.",assume:"Reciprocal method.",eq:"Δh = mean of apparent differences",rows:[["(a)","[(3.810 − 2.165) + (2.355 − 0.910)]/2","1.545 m"],["(b) difference","[(2.748 − 1.824) + (1.606 − 0.928)]/2","0.801 m (Q lower)"],["(b) RL Q","140.815 − 0.801","140.014 m"]],answer:"1.545 m; RL Q = 140.014 m (PW keys).",meaning:"Crossing a river, sights cannot be balanced; reciprocal observations cancel the errors instead.",mistakes:"Using a single set of readings."},
{t:"Curvature, contours and earthwork",level:"pre",given:"(a) Staff 100 m and 200 m from the level read 0.5 m and 2.0 m. (b) RLs 49.600 and 51.870 m at P and Q, 20 m apart; where does the 51.000 m contour cross? (c) Ordinates 0, 3.2, 3.8, 4.1, 2.6 m at 10 m spacing. (d) End areas 40 and 72 m², middle 55 m², length 20 m.",req:"(a) True difference; (b) position; (c) area (Simpson); (d) volume (prismoidal).",assume:"Combined correction 0.0673d².",eq:"correction = 0.0673 d² (d in km, answer in m)<br>contour between two points: distance × (rise wanted/whole rise)<br>Simpson: A = (d/3)[O<sub>1</sub> + O<sub>n</sub> + 4 Σ even + 2 Σ odd]<br>prismoidal: V = (L/6)(A<sub>1</sub> + 4A<sub>m</sub> + A<sub>2</sub>)",rows:[["(a)","(2.0 − 0.0027) − (0.5 − 0.0007)","1.498 m"],["(b)","(51 − 49.6)/(51.87 − 49.6) × 20","12.33 m from P"],["(c)","(10/3)[0 + 2.6 + 4(3.2 + 4.1) + 2(3.8)]","131.3 m²"],["(d)","(20/6)(40 + 4 × 55 + 72)","1106.7 m³"]],answer:"1.498 m; 12.33 m; 131.3 m²; 1107 m³ ((a), (b) PW keys).",meaning:"Small corrections, but on long sights and big sites they add up.",mistakes:"(d) using the mean of end areas for the middle area."}],
apply:`<div class="apply">
<p><span class="tag rec">Good practice</span>Carry levels from Survey of India bench marks; close every levelling line back to a known point; set plinth levels above the recorded high flood level with freeboard (11.4).</p>
<p><span class="tag acad">Academic simplification</span>Refraction coefficient varies with temperature gradients near the ground.</p></div>`,
code:[],
stops:`The bench mark does not "know"; it is a monument whose height was fixed by a levelling network, and that number is useless unless carried forward.`,
practice:[
{level:"basic",q:"HI = ",o:["RL − BS","RL + BS","RL + FS","BS − FS"],a:1,w:"Height of instrument."},
{level:"basic",q:"Combined curvature and refraction correction for 1 km:",o:["0.0112 m","0.0673 m","0.0785 m","0.673 m"],a:1,w:"0.0673d²."},
{level:"pre",q:"Two 6.75 m signals can just see each other over level ground up to about:",o:["10 km","20 km","30 km","40 km"],a:1,w:"2 × √(6.75/0.0673).",src:"PW Levelling DPP Q13"},
{level:"pre",q:"Reciprocal levelling eliminates:",o:["Only staff errors","Collimation, curvature and refraction","Parallax only","Bubble errors only"],a:1,w:"Mean of two setups."},
{level:"pre",q:"Contours crossing each other indicate:",o:["A ridge","A valley","An overhanging cliff","A plain"],a:2,w:"Only exception."},
{level:"main",ar:true,q:"Assertion (A): Equal back-sight and fore-sight distances reduce errors in levelling. Reason (R): Collimation, curvature and refraction errors then cancel in the difference.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"Balanced sights."}],
remember:["HI = RL + BS; ΣBS − ΣFS = ΔRL.","0.0673d² (km → m).","Reciprocal: mean of two differences.","Contour characteristics.","Simpson (d/3)[ends + 4 even + 2 odd]; prismoidal (L/6)(A_1 + 4 A_m + A_2)."],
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
theory:`<h4>Stadia</h4>
<div class="eq">Horizontal sight: D = ks + C (k = f/i, usually 100; C = f + d, zero with an anallactic lens)<br>inclined: D = ks cos²θ + C cos θ<br>V = ks sin 2θ/2 + C sin θ</div>
<p>Tangential method (two vertical angles to targets a fixed distance apart on a staff); subtense bar (horizontal angle to a 2 m bar: D = (S/2) cot(α/2)).</p>
<h4>Trigonometric levelling</h4>
<p>Height = D tan α (+ curvature and refraction for long distances) + instrument height − target height; base accessible or inaccessible (from two stations).</p>
<p class="trap"><b>Exam traps.</b> The anallactic lens makes C = 0. Inclined staff readings use cos²θ for distance.</p>`,
solved:[
{t:"Across the gully, and to a distant hill (PW sheet)",level:"main",given:"(a) Stadia intercept 1.104 m, k = 100, C = 0, angle of elevation 5°. (b) A theodolite (axis RL 150.45 m) sights a vane 3 m above the foot of a staff 3000 m away at 8°30′.",req:"(a) Horizontal distance and height difference; (b) RL of the staff station.",assume:"(b) include curvature and refraction for 3 km.",eq:"D = ks cos²θ<br>V = ks sin 2θ/2",rows:[["(a) D","110.4 × cos² 5°","109.6 m"],["(a) V","110.4 × sin 10°/2","9.59 m"],["(b) V","3000 tan 8°30′","448.4 m"],["(b) correction","0.0673 × 3²","+0.61 m"],["(b) RL","150.45 + 448.4 + 0.61 − 3","596.4 m (PW key 590–599)"]],answer:"(a) 109.6 m across, 9.6 m higher; (b) 596.4 m.",meaning:"The gully was measured without a step into it.",mistakes:"(b) forgetting to subtract the vane height."}],
apply:`<div class="apply">
<p><span class="tag rec">Good practice</span>Total stations (electronic distance measurement) now replace stadia for most work; stadia remains a useful check and exam topic.</p>
<p><span class="tag acad">Academic simplification</span>Staff held vertical; refraction constant.</p></div>`,
code:[],
stops:`The staff does not "tell"; similar triangles in the telescope's optics relate the intercept to the distance.`,
practice:[
{level:"basic",q:"The multiplying constant of a tacheometer is usually:",o:["10","50","100","1000"],a:2,w:"f/i."},
{level:"basic",q:"An anallactic lens makes the additive constant:",o:["100","Zero","f","d"],a:1,w:"C = 0."},
{level:"pre",q:"For an inclined sight with staff vertical, D =",o:["ks cos θ","ks cos²θ + C cos θ","ks sin θ","ks/cos θ"],a:1,w:"Standard formula."},
{level:"pre",q:"Subtense bar distance with a 2 m bar subtending α:",o:["cot(α/2)","2 tan α","α/2","S tan α"],a:0,w:"(S/2)cot(α/2) with S = 2."},
{level:"pre",q:"Tacheometry is most suited to:",o:["Precise baselines","Rough or broken country and contouring","Underwater survey","Astronomy"],a:1,w:"Fast."},
{level:"main",ar:true,q:"Assertion (A): Tacheometric distances are less precise than taped distances on flat ground. Reason (R): Reading the staff intercept introduces errors multiplied by k.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"Error × 100."}],
remember:["D = ks + C (horizontal).","Inclined: D = ks cos²θ + C cos θ; V = ks sin 2θ/2 + C sin θ.","Anallactic lens: C = 0.","Subtense: D = cot(α/2) for a 2 m bar.","Trig levelling adds 0.0673d² for long sights."],
formulas:[["Stadia","D = ks cos²θ + C cos θ"],["Vertical","V = ks sin 2θ/2 + C sin θ"],["Subtense","D = (S/2)cot(α/2)"]],
sources:["PW; Surveying; Tacheometry, Trigonometric Levelling DPP Q1 (typed key)","Numbers in qa/act2_checks.py"]
});
