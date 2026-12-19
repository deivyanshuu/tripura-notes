/* Walk diagrams, Acts 1–5. */
(()=>{const {L,P,R,C,T,A,AP,D,G,W,WL}=DG,X=window.DIA;

/* 1.3 Bell on two ropes */
X["1.3"]={cap:"The bell hangs from two ropes meeting at one point. The free-body diagram of that point has three forces in equilibrium: the weight W and the two rope tensions. Closing the force triangle shows the steeper rope carries the larger share (Lami's theorem).",
svg:R(0,0,320,22,"hatch")+L(0,22,320,22)+R(30,22,22,10,"f")+R(240,22,22,10,"f")+
L(41,32,110,110,"k thick")+L(251,32,110,110,"k thick")+
P("M98 110 q12-6 24 0 l6 26 h-36z","f")+C(110,140,4,"f")+A(110,148,110,186,"r")+T(116,182,"W","r")+
T(48,74,"steep rope: larger T₁","r")+T(170,58,"shallow rope: smaller T₂")+
/* force triangle */
P("M240 90 L240 170","k")+A(240,90,240,168,"r")+A(240,170,193,117,"k")+A(193,117,238,91,"k")+T(246,132,"W","r")+T(210,152,"T₁","","end")+T(210,98,"T₂","","end")+T(316,192,"force triangle","","end")+
P("M20 186 q20-8 40 0","r dash")+T(20,178,"old rope, rotted","r")};

/* 1.4 Ladder */
X["1.4"]={cap:"Forces on the ladder: its weight W, the wall's push N_w (smooth wall), the ground's push N_g and the friction F at the foot. The flatter the ladder, the larger the friction needed (F = N_w); on wet clay the friction available, μN_g, is small, so the foot slid.",
svg:G(170)+R(250,10,30,160,"f")+L(250,10,250,170)+
L(60,166,248,40,"k thick")+L(72,170,250,50,"k thick")+
[1,2,3,4,5,6,7].map(i=>{const t=i/8;return L(60+188*t,166-126*t,72+178*t,170-120*t)}).join("")+
A(150,103,150,140,"k")+T(154,136,"W")+
A(248,46,212,46,"k")+T(206,42,"N_w","","end")+
A(66,170,66,128,"k")+T(60,134,"N_g","","end")+
A(66,176,104,176,"r")+T(108,180,"F needed (toward wall)","r")+
P("M40 170 q18-8 30 0","r thick")+T(14,192,"wet clay: small μ, foot slips outward","r")+
P("M96 170 A30 30 0 0 0 93 158","k thin")+T(100,164,"θ")};

/* 1.7 T-beam neutral axis */
X["1.7"]={cap:"For a T-section the centroid, and so the neutral axis in elastic bending, lies nearer the wide flange, not at mid-depth. The beam's flexural cracks rise from the tension face and stop near the true neutral axis, well above mid-depth.",
svg:/* section */P("M30 40h120v20h-48v110h-24v-110h-48z","f")+L(20,105,160,105,"k dash")+T(22,100,"assumed NA: mid-depth","")+P("M140 98l12 14M152 98l-12 14","r")+
L(20,84,160,84,"r thick")+T(22,80,"centroid: nearer the flange","r")+T(90,190,"cross-section","","middle")+
/* elevation */R(185,40,125,20,"f")+R(185,60,125,110,"f")+L(185,84,310,84,"r dash")+
[205,225,245,265,285].map((x,i)=>P(`M${x} 170 l${i%2?2:-2} -${36+((i*13)%14)} l${i%2?-2:2} -${20+((i*7)%12)}`,"r")).join("")+
T(248,190,"cracks stop near true NA","","middle")+T(312,80,"true NA","r","end")};

/* 1.8 Purlin flat vs on edge */
X["1.8"]={cap:"The same steel section has very different second moments of area about its two axes. For a b × d rectangle, I = bd³/12 on edge but db³/12 lying flat. Deflection varies as 1/I, so the flat purlin sags many times more.",
svg:L(20,60,300,60,"k thin")+T(20,52,"truss","")+
R(40,86,22,62,"f")+T(51,164,"on edge","","middle")+T(51,178,"I = bd³/12","","middle")+L(30,86,30,148,"k thin")+T(26,120,"d","","end")+L(40,152,62,152,"k thin")+T(51,148,"b","","middle")+
R(100,108,62,22,"rf")+T(131,164,"lying flat","r","middle")+T(131,178,"I = db³/12","r","middle")+
L(190,40,310,40,"k")+C(190,40,3)+C(310,40,3)+T(250,32,"on edge: straight","","middle")+
P("M190 100 Q250 150 310 100","r thick")+C(190,100,3)+C(310,100,3)+L(190,100,310,100,"k dash")+D(250,100,250,125,"sag","r thin",30,4)+T(250,170,"flat: sags, δ ∝ 1/I","r","middle")};

/* 2.1 Boundary walls */
X["2.1"]={cap:"Two errors moved the walls apart. A stretched chain is longer than its marked length, so every measured distance comes out too short. A distance measured along a slope and not reduced to horizontal comes out too long. Each needs its own correction.",
svg:R(0,0,320,30,"w")+T(8,20,"river / ghat")+
R(40,80,220,6,"f")+T(40,74,"wall by chain A (stretched)")+R(40,110,220,6,"rf")+T(40,134,"wall by chain B (on slope)","r")+D(274,83,274,113,"≈1 m","r thin",6,4,"start")+
L(40,40,40,190,"k thin")+T(44,186,"starting peg")+
P("M150 182 L260 150","k")+L(150,182,260,182,"k dash")+T(230,146,"slope length l","")+T(205,196,"horizontal = l cos θ","","middle")+
T(160,46,"stretched chain: longer than marked,","r","middle")+T(160,58,"so measured lengths read short","r","middle")};

/* 2.2 Compass local attraction */
X["2.2"]={cap:"At a station near iron or steel, the needle is pulled off magnetic north (local attraction). Fore and back bearings of the lines from that station then fail to differ by exactly 180°, which is how the error is found and corrected.",
svg:R(220,110,80,70,"rf")+T(318,194,"transformer yard (steel)","r","end")+
L(40,160,120,60)+L(120,60,200,150)+L(200,150,40,160)+C(40,160,4,"f")+C(120,60,4,"f")+C(200,150,4,"f")+T(30,176,"A")+T(116,50,"B")+T(204,170,"C")+
A(200,150,200,100,"k")+T(196,98,"mag. N","","end")+A(200,150,232,108,"r")+T(238,104,"needle at C","r")+
P("M200 120 A30 30 0 0 1 216 124","r thin")+T(196,120,"δ","r","end")+
T(20,24,"FB − BB = 180° on lines away from C","")+T(20,38,"≠ 180° on the two lines at C","r")};

/* 2.3 Traverse misclosure */
X["2.3"]={cap:"In a closed traverse the computed latitudes and departures should sum to zero. Here they leave a closing error of about 0.5 m. The honest fix is to find any blunder, then distribute the error (by Bowditch's rule, in proportion to line lengths), not to draw the gap shut.",
svg:P("M60 150 L90 50 L200 34 L270 110 L210 170 L72 152","k")+[[60,150],[90,50],[200,34],[270,110],[210,170]].map(([x,y])=>C(x,y,3.5,"f")).join("")+C(72,152,3.5,"rf")+
A(72,152,61,150,"r")+T(20,176,"closing error ≈ 0.5 m","r")+P("M72 152 L60 150","r dash")+
T(160,100,"ΣL ≠ 0, ΣD ≠ 0","","middle")+T(316,194,"Bowditch: correction ∝ line length","","end")};

/* 2.4 Levelling from the bench mark */
X["2.4"]={cap:"Levels should be carried from the bench mark: height of instrument = RL of BM + back sight, and RL of plinth = HI − fore sight. Guessing from the road put the plinths about half a metre below the old flood marks.",
svg:G(170)+P("M10 170v-22h26v-18h26v-18h26v58z","f")+P("M68 102l6 8 6-8M74 110v-12","r")+T(64,94,"BM","r","end")+
R(72,62,6,50,"f")+L(140,170,146,80)+L(160,170,154,80)+L(150,170,150,80)+R(140,70,22,10,"f")+L(78,75,140,75,"k dash")+L(162,75,226,75,"k dash")+R(226,70,6,48,"f")+
T(100,68,"BS")+T(190,68,"FS")+
WL(170,312,96,"")+T(312,90,"old flood mark","","end")+R(200,118,110,52,"f")+T(255,150,"new plinth","","middle")+D(300,96,300,118,"≈0.5 m","r thin",-4,12,"end")+
T(150,194,"RL = RL(BM) + BS − FS","","middle")};

/* 2.5 Stadia across the gully */
X["2.5"]={cap:"Stadia tacheometry needs no tape across the gully. The two stadia hairs cut a staff intercept s; for a horizontal sight with an anallactic lens, D = k s (k usually 100). Inclined sights add a cos² correction.",
svg:P("M0 120 H110 L140 190 H180 L210 120 H320","k")+R(0,120,110,80,"hatch")+R(210,120,110,80,"hatch")+T(160,150,"gully","","middle")+
L(50,120,46,90)+L(50,120,54,90)+R(42,80,20,10,"f")+
L(62,82,272,62,"k dash")+L(62,88,272,108,"k dash")+R(272,50,8,70,"f")+D(290,62,290,108,"s","r thin",4,4,"start")+
D(52,140,276,140,"D = k s","r",0,-4)+T(60,74,"stadia hairs")};

/* 2.6 Plane table by radiation */
X["2.6"]={cap:"Plane tabling by radiation: the table is set up and oriented at a station, and rays are drawn with the alidade to each lane corner and plotted to scale on the spot. Errors show up in the field, where they can be fixed.",
svg:P("M110 110 L210 110 L230 126 L90 126Z","f")+L(160,126,140,186)+L(160,126,180,186)+L(160,126,160,186)+
C(160,118,2.5,"r")+L(160,118,110,114,"r")+L(160,118,200,113,"r")+L(160,118,124,124,"r")+
L(160,118,30,40,"k dash")+L(160,118,290,30,"k dash")+L(160,118,20,150,"k dash")+L(160,118,300,150,"k dash")+
[[30,40,"middle"],[290,30,"middle"],[20,150,"start"],[300,150,"end"]].map(([x,y,an],i)=>C(x,y,4,"f")+T(an=="start"?x-8:an=="end"?x+8:x,y-8,"corner "+(i+1),"",an)).join("")+T(160,194,"rays drawn with the alidade from one station","","middle")};

/* 2.7 Vertical photograph */
X["2.7"]={cap:"For a vertical air photograph, scale = f / (H − h), where H is the flying height above datum and h the ground height. A tall object is displaced radially outward on the photo by d = r h / H, measured from the principal point.",
svg:P("M150 18h20l-10 8z","f")+L(130,38,190,38,"k thick")+T(194,42,"photo plane")+L(160,38,160,62)+C(160,62,3,"f")+T(166,62,"lens")+D(144,38,144,62,"f","k thin",-4,2,"end")+
G(176)+L(160,62,160,176,"k dash")+D(300,62,300,176,"H","k thin",4,2,"start")+
R(236,126,10,50,"f")+L(160,62,246,126,"r")+L(160,62,241,176,"k dash")+T(232,150,"tower, height h","r","end")+
T(20,100,"scale = f / (H − h)","b")+T(20,116,"d = r h / H (relief)","")};

/* 2.8 Simple circular curve */
X["2.8"]={cap:"A simple circular curve joins two straights with radius R. Tangent length T = R tan(Δ/2). Pegs are set out from the tangent point by deflection angles (Rankine's method): δ (minutes) = 1718.9 c / R for a chord c. Pegging by eye gave a radius that tightened near the rock.",
svg:L(20,160,130,60)+L(130,60,300,150)+C(130,60,3,"f")+T(130,50,"PI","","middle")+
P("M70 114 Q130 70 210 102","k thick")+[[70,114],[100,96],[130,87],[160,88],[190,95],[210,102]].map(([x,y])=>C(x,y,2.6,"f")).join("")+
P("M70 114 Q118 94 150 100 Q180 104 196 120","r dash")+T(200,132,"pegged by eye","r")+
L(70,114,190,95,"k thin")+T(56,128,"PC")+
T(20,180,"T = R tan(Δ/2)","b")+T(20,194,"δ (min) = 1718.9 c / R","")};

/* 2.9 Building layout */
X["2.9"]={cap:"Layout from fixed reference pegs: centre lines are carried on profiles (batter boards) clear of the digging, and squareness is checked by measuring both diagonals, which must be equal. Measuring off a crooked compound wall moved the clinic about a metre and out of square.",
svg:R(70,50,150,100,"k dash")+L(70,50,220,150,"k thin")+L(220,50,70,150,"k thin")+T(145,44,"approved plan","","middle")+T(145,100,"diagonals equal","","middle")+
P("M88 64 L243 72 L236 170 L84 162Z","r")+T(316,20,"as built: off and out of square","r","end")+
[[60,40],[230,40],[60,160],[230,160]].map(([x,y])=>R(x-8,y-3,16,6,"f")).join("")+T(20,26,"profiles")+
P("M10 190 L60 172 L120 190","r thick")+T(130,192,"crooked compound wall","r")};

/* 2.10 Joints dipping out of the slope */
X["2.10"]={cap:"In the road cutting the rock layers and open joints dip towards the valley, out of the slope face. A block resting on such a joint can slide along it (planar failure), as one did under the old tank. Joints dipping into the hill are far safer.",
svg:(()=>{const fx=y0=>(140+0.857*(y0-50))/0.743;let o=P("M0 50 H140 L260 190 H0Z","f");
[60,84,108,132].forEach(y0=>{const x=fx(y0);o+=L(0,y0,x,y0+0.3*x)});
o+=P("M66.7 50 L140 50 L165.4 79.6Z","rf")+L(66.7,50,165.4,79.6,"r thick")+A(160,62,196,74,"r")+T(316,40,"block slid along the joint","r","end");
o+=R(20,26,44,24,"f")+T(42,20,"old tank","","middle")+P("M50 26 l4 10 -4 6","r")+A(200,120,236,131,"k")+T(240,128,"dip")+T(300,192,"valley","","end");return o})()};

/* 3.1 Three-phase diagram */
X["3.1"]={cap:"Soil is solids, water and air. The phase diagram separates them by volume (left) and weight (right). Void ratio e = Vv/Vs, porosity n = Vv/V, water content w = Ww/Ws, degree of saturation S = Vw/Vv, and Se = wG links them.",
svg:R(120,20,80,30,"f")+R(120,50,80,50,"w")+L(120,50,200,50)+R(120,100,80,80,"sand")+R(120,20,80,160,"k")+L(120,100,200,100)+
T(160,40,"air","","middle")+T(160,80,"water","","middle")+T(160,145,"solids","","middle")+
D(104,20,104,100,"Vv","k thin",-4,4,"end")+D(104,100,104,180,"Vs","k thin",-4,4,"end")+D(70,20,70,180,"V","k thin",-4,4,"end")+
D(216,50,216,100,"Ww","k thin",4,4,"start")+D(216,100,216,180,"Ws","k thin",4,4,"start")+
T(250,40,"e = Vv / Vs")+T(250,58,"w = Ww / Ws")+T(250,76,"S = Vw / Vv")+T(250,94,"Se = wG","b")};

/* 3.2 Plasticity chart */
X["3.2"]={cap:"On the plasticity chart, the A-line is PI = 0.73 (LL − 20). The black soil plots above it at high liquid limit, a CH (high-plasticity clay) that swells when wet and shrinks when dry: unsuitable embankment fill, chosen because it was free.",
svg:(()=>{const x=v=>40+v*2.6,y=v=>170-v*2.4;return L(x(0),y(0),x(100),y(0))+L(x(0),y(0),x(0),y(60))+
T(x(100),y(0)+14,"LL (%)","","end")+T(x(0)-4,y(60)+4,"PI","","end")+
L(x(20),y(0),x(100),y(58.4),"k")+T(x(92),y(50)-6,"A-line","","end")+
L(x(35),y(0),x(35),y(60),"k dash")+L(x(50),y(0),x(50),y(60),"k dash")+T(x(25),y(0)-4,"L","","middle")+T(x(42.5),y(0)-4,"I","","middle")+T(x(75),y(0)-4,"H","","middle")+
C(x(70),y(40),5,"rf")+T(x(70)-8,y(40)-10,"black soil: CH","r","end")+T(x(80),y(20),"MH / OH","","middle")+T(x(62),y(52),"CH","","middle")})()};

/* 3.3 Proctor curve */
X["3.3"]={cap:"Compaction raises dry density to a peak, the maximum dry density, at the optimum moisture content. The curve never crosses the zero-air-voids line. Backfill dumped from a truck and left loose sits far below MDD, and later traffic compacts it into a dip.",
svg:(()=>{const x=w=>40+w*12,y=d=>175-(d-1.5)*300;return L(40,175,300,175)+L(40,175,40,20)+T(300,190,"w (%)","","end")+T(44,20,"dry density γd")+
P(`M${x(8)} ${y(1.7)} Q${x(14)} ${y(1.98)} ${x(20)} ${y(1.76)}`,"k thick")+P(`M${x(12)} ${y(2.02)} Q${x(16)} ${y(1.9)} ${x(21)} ${y(1.8)}`,"k dash")+T(316,104,"zero air voids","","end")+
L(x(14),y(1.86),x(14),175,"k thin")+L(40,y(1.86),x(14),y(1.86),"k thin")+T(x(14),188,"OMC","","middle")+T(44,y(1.86)-4,"MDD")+
C(x(9),y(1.58),5,"rf")+T(x(9)+8,y(1.58)+4,"dumped fill: loose","r")})()};

/* 3.5 Flow net under the weir floor */
X["3.5"]={cap:"Water under the weir follows flow lines from the upstream bed to the downstream end; equipotentials cross them at right angles. The shorter the floor, the closer the last equipotentials crowd at the exit, the higher the exit gradient, and the sooner sand is carried away (piping).",
svg:W("M0 40 H120 V80 H0Z")+WL(0,120,40,"")+W("M210 72 H320 V80 H210Z")+R(120,40,20,30,"f")+R(120,70,90,10,"f")+T(150,64,"floor (built short)","","middle")+
R(0,80,320,120,"sand")+L(0,80,320,80)+L(0,190,320,190,"k thick")+T(316,186,"impervious","","end")+
[16,32,52].map(d=>P(`M${110-d*1.6} 80 Q${165} ${80+d*2.2} ${220+d*1.6} 80`,"wl")).join("")+
[[60,80,90,120],[100,80,118,140],[165,80,165,150],[232,80,214,140],[270,80,240,120]].map(([a,b,c,d])=>L(a,b,c,d,"k thin")).join("")+
P("M214 78 l4-8 4 8M226 78 l4-8 4 8","r")+T(316,30,"sand boils: high exit gradient","r","end")+L(250,34,228,64,"r thin")};

/* 3.6 Stress spreading from the raft */
X["3.6"]={cap:"The tower's raft load spreads sideways and downward through the soil (Boussinesq). The bulb of added stress reaches under the old house's shallow footing, adds load the house never carried, and its near wall settles and cracks.",
svg:R(0,80,320,120,"sand")+L(0,80,320,80)+R(40,22,70,58,"f")+R(30,76,90,8,"f")+T(75,16,"water tower","","middle")+
P("M30 84 Q75 210 120 84","r dash")+P("M38 84 Q75 160 112 84","r dash")+P("M46 84 Q75 120 104 84","r dash")+T(124,140,"added-stress bulbs","r")+
R(150,40,110,40,"f")+R(146,78,24,8,"f")+P("M156 46 l6 12 -4 8 6 12","r")+T(205,34,"old house","","middle")+
A(158,96,158,116,"r")+T(176,116,"footing settles","r")};

/* 3.7 Consolidation settlement */
X["3.7"]={cap:"The east wing stands on soft clay in the filled pond. Under load, water drains out of the clay slowly, so settlement grows for years (Terzaghi consolidation). The east has sunk about 19 cm more than the west; that difference tears diagonal cracks from the window corners.",
svg:G(150,0,160)+R(160,150,160,50,"clay")+L(160,150,320,150)+T(240,192,"filled pond: soft clay","","middle")+T(60,192,"firm ground","","middle")+
P("M30 150 L30 70 L290 86 L290 166 Z","f")+P("M30 150 L290 166","k")+
[70,130,190,250].map((x,i)=>R(x-10,94+i*1.5,22,26,"k")+P(`M${x+12} ${94+i*1.5} l12 -14`,"r")+P(`M${x-10} ${120+i*1.5} l-8 10`,"r")).join("")+
D(304,150,304,166,"","r thin")+T(316,140,"≈19 cm","r","end")+T(150,60,"west","","middle")+T(270,60,"east","","middle")};

/* 3.9 What a soil investigation should give */
X["3.9"]={cap:"A proper investigation drills boreholes across the footprint, deep enough to pass the zone the building stresses, logs each layer, and tests it (for example the SPT). The file held a single letter assuming the bearing capacity, with no borehole at all.",
svg:R(20,30,110,120,"f")+T(75,24,"what the file had","","middle")+T(75,80,"'soil is good,","r","middle")+T(75,94,"SBC assumed","r","middle")+T(75,108,"150 kN/m²'","r","middle")+T(75,170,"no borehole","r","middle")+
T(240,18,"what was needed","","middle")+R(180,30,30,30,"f")+R(180,60,30,60,"clay")+R(180,60,30,60,"k")+R(180,120,30,50,"sand")+R(180,120,30,50,"k")+R(180,30,30,140,"k")+
T(174,48,"fill","","end")+T(174,92,"soft clay","","end")+T(174,148,"firm","","end")+
[50,80,110,140,160].map(y=>L(210,y,210+(y<120?10:40),y,"k thick")).join("")+T(270,182,"SPT N with depth","","middle")};

/* 3.10 Swelling soil heave */
X["3.10"]={cap:"Black cotton soil shrinks in the dry season and swells when it wets. The floor was laid on dry, shrunk soil; the monsoon soaked the active zone and it swelled, lifting the middle of the floor. Common remedies replace or stabilise the top layer, for example with lime.",
svg:R(0,110,320,90,"clay")+P("M0 110 H320","k")+R(0,110,320,40,"rf")+T(316,144,"active zone (wets and dries)","r","end")+
R(40,70,10,40,"f")+R(270,70,10,40,"f")+P("M50 104 Q160 78 270 104","k thick")+P("M50 104 H270","k dash")+T(160,70,"floor humped and cracked","r","middle")+P("M156 86 l4 6 -2 6","r")+
[90,130,190,230].map(x=>A(x,140,x,114,"r")).join("")+T(20,190,"monsoon: soil swells and pushes up","r")};

/* 4.2 Cement storage */
X["4.2"]={cap:"Cement sets wherever it meets moisture, from a damp wall, a bare floor or humid air. Bags should be stacked off the floor on a platform, clear of walls, in a dry shed, and used first in, first out so none outlive their age.",
svg:G(170)+R(0,20,20,150,"f")+T(24,30,"damp wall")+
[0,1,2,3].map(r=>[0,1,2].map(c=>R(24+c*34,150-r*20,32,18,r<2?"rf":"f")).join("")).join("")+
A(20,120,30,120,"r")+A(20,150,30,150,"r")+A(60,176,60,168,"r")+T(24,194,"lumps where moisture reached","r")+
R(180,148,120,8,"f")+L(186,156,186,170)+L(294,156,294,170)+[0,1,2,3].map(r=>[0,1,2].map(c=>R(186+c*36,128-r*20,34,18,"f")).join("")).join("")+
T(240,54,"raised, clear of walls,","","middle")+T(240,66,"first in, first out","","middle")};

/* 4.4 Plastic shrinkage */
X["4.4"]={cap:"In hot sun and wind, water evaporates from the fresh slab's surface faster than bleed water rises to replace it. The surface shrinks while still plastic and cracks in a map-like network. Extra water also weakened the concrete (Abrams' law), and no curing followed.",
svg:C(40,30,14,"f")+[0,1,2,3,4,5,6,7].map(i=>{const a=i*Math.PI/4;return L(40+Math.cos(a)*18,30+Math.sin(a)*18,40+Math.cos(a)*24,30+Math.sin(a)*24)}).join("")+
R(20,120,280,30,"f")+[60,120,180,240].map(x=>A(x,116,x+8,84,"r")).join("")+T(190,80,"evaporation","r")+
[90,150,210].map(x=>A(x,150,x,126,"wl")).join("")+T(316,170,"bleed water rising (slower)","","end")+
P("M30 135 l20 -4 18 6 20-8 24 4 30-6 26 8 30-6 30 4 26-4","r")+T(20,194,"map cracking: evaporation > bleeding","r")};

/* 4.5 Target mean strength */
X["4.5"]={cap:"Cube strengths scatter about their mean. To keep only about 5 % below the characteristic strength f_ck, the mix is designed for a target mean f_ck + 1.65 s. The copied recipe had a mean near 25 N/mm², so about half the results fell below 25.",
svg:(()=>{const g=(m,s,c)=>{let d="";for(let i=0;i<=60;i++){const v=m-3*s+i*s/10,x=20+(v-10)*8,y=165-130*Math.exp(-((v-m)**2)/(2*s*s));d+=(i?"L":"M")+x.toFixed(1)+" "+y.toFixed(1)}return P(d,c)};
return L(20,165,310,165)+g(25,4,"r thick")+g(31.6,4,"k thick")+L(20+15*8,30,20+15*8,165,"k dash")+T(20+15*8,24,"f_ck = 25","","middle")+
L(20+21.6*8,36,20+21.6*8,165,"k thin")+T(20+21.6*8+4,48,"f_ck + 1.65 s","")+T(110,70,"copied recipe:","r","end")+T(110,82,"half below 25","r","end")+T(300,180,"N/mm²","","end")+T(20,190,"s = 4.0 N/mm² (IS 456 Table 8, M25)","")})()};

/* 4.6 Masonry bond */
X["4.6"]={cap:"In a proper bond each brick laps the joints below it, so a crack must zig-zag. With vertical joints in line, the wall is a stack of separate columns and a crack runs straight up. Lean, dirty mortar also loses its binder and rakes out.",
svg:[0,1,2,3,4,5,6].map(r=>[0,1,2].map(c=>R(20+c*40,40+r*18,38,16,"f")).join("")).join("")+L(98,40,98,166,"r thick")+T(80,30,"joints in line","r","middle")+T(80,186,"crack runs straight up","r","middle")+
[0,1,2,3,4,5,6].map(r=>{const y=40+r*18;return r%2?R(180,y,18,16,"f")+R(200,y,38,16,"f")+R(240,y,38,16,"f")+R(280,y,18,16,"f"):R(180,y,38,16,"f")+R(220,y,38,16,"f")+R(260,y,38,16,"f")}).join("")+T(240,30,"bonded: joints lapped","","middle")+P("M238 166 l10 -18 -20 -18 20 -18 -20-18 20-18 -10-18","k dash")+T(240,186,"a crack must zig-zag","","middle")};

/* 4.9 Ductile vs brittle */
X["4.9"]={cap:"A ductile steel yields and stretches a long way before breaking, so it bends and gives warning; its fracture surface is fibrous. A brittle steel breaks at small strain with a bright, granular face. The area under the curve is the energy each can absorb.",
svg:P("M30 170 L60 70 L70 66 Q160 50 250 64 L268 90 L268 170Z","f")+L(30,170,300,170)+L(30,170,30,20)+T(300,186,"strain","","end")+T(34,20,"stress")+
P("M30 170 L60 70 L70 66 Q160 50 250 64 L268 90","k thick")+T(190,46,"ductile: bends, warns","")+
P("M30 170 L66 80","r thick")+P("M66 80 l4 6 -6 4","r")+T(72,108,"brittle: snaps","r")};

/* 5.3 Two beams, two sagging/hogging */
X["5.3"]={cap:"Where the moment is largest, the beam hurts most. A cantilever balcony hogs: its largest moment is at the wall, with tension at the top, so it cracks on top there. A simply supported lintel sags: its largest moment is at mid-span, with tension at the bottom.",
svg:R(10,20,20,70,"hatch")+L(30,20,30,90)+R(30,40,120,8,"f")+P("M36 40 l2 5 -1 3","r thick")+T(34,30,"crack on top at wall","r")+
P("M30 56 L30 86 Q90 70 150 56","r faint")+T(80,100,"M: largest at the wall","","middle")+
R(180,40,120,14,"f")+P("M180 54 l-6 10 h12z","k")+P("M300 54 l-6 10 h12z","k")+C(300,68,2)+P("M240 54 l-2 -8 2-4","r thick")+T(240,30,"crack at mid-span bottom","r","middle")+
P("M180 76 Q240 116 300 76","r faint")+T(240,130,"M: largest at mid-span","","middle")+T(160,190,"tension face = where it cracks","","middle")};

/* 5.5 Shear centre of a channel */
X["5.5"]={cap:"A channel's shear centre lies outside its web, on the side away from the flanges, not at the centroid. A load through the centroid therefore also twists it. To bend without twisting, the load must pass through the shear centre (or the section must be restrained).",
svg:P("M110 40 H180 V54 H124 V146 H180 V160 H110Z","f")+C(140,100,3,"ink")+T(146,96,"centroid")+C(84,100,3.5,"rf")+T(80,90,"shear centre","r","end")+
A(140,20,140,90,"r")+T(146,26,"load through centroid","r")+D(84,176,117,176,"e","r thin",0,-4)+
AP("M220 70 A40 40 0 0 1 220 130","r")+T(232,100,"twists","r")+T(20,196,"load through the shear centre → no twist","")};

/* 5.8 Shaft twist */
X["5.8"]={cap:"A torque T twists a shaft through θ = TL / GJ, so a long, thin shaft winds up a lot even when its running stress τ = Tr / J is safe. Under a jammed impeller's torque it twisted past yield, and the painted straight line was left as a permanent helix. Shafts must be checked for stiffness (θ) and for the jam torque, not only for running stress (τ).",
svg:R(30,80,250,40,"f")+L(30,80,30,120,"k thick")+R(14,70,16,60,"hatch")+L(30,100,280,100,"k dash")+P("M30 82 C100 84 150 118 280 118","r thick")+T(150,72,"painted line became a spiral","r","middle")+
AP("M292 76 A24 24 0 0 1 292 124","k")+T(300,104,"T")+T(30,160,"θ = T L / G J  (stiffness)","b")+T(30,176,"τ = T r / J  (strength)","")+D(30,140,280,140,"L","k thin",0,-4)};

/* 5.10 Deflection and brittle partition */
X["5.10"]={cap:"The beam is strong enough but too flexible: it sags more than the brittle brick partition standing on it can follow. The wall loses support over the beam's middle and arches over the gap, so it cracks in an arch shape and its door frames distort. IS 456 limits the deflection after partitions are built to span/350 or 20 mm, and a shallower beam (smaller I) deflects far more.",
svg:R(10,24,16,158,"hatch")+R(294,24,16,158,"hatch")+T(160,20,"partition wall standing on the floor beam","","middle")+
R(40,34,240,98,"f")+P("M58 132 Q160 56 262 132","r thick")+T(160,118,"arch-shaped crack","r","middle")+R(78,84,22,48,"k")+R(220,84,22,48,"k")+
P("M26 132 Q160 156 294 132 V146 Q160 170 26 146Z","f")+L(26,132,294,132,"k dash")+D(150,132,150,144,"δ","r thin",12,4)+
G(182,0,320)+T(160,196,"δ ∝ 1 / I : shallower than drawn","r","middle")};

/* 5.11 Euler buckling */
X["5.11"]={cap:"A slender column fails by bowing sideways at a load far below its crushing strength. Euler's load is P_cr = π²EI / L_e²: it falls with the square of effective length, so a column much more slender than drawn buckles under ordinary loads.",
svg:G(176)+L(60,24,240,24,"k thick")+R(48,14,204,10,"f")+T(150,10,"roof, sitting crooked","","middle")+
P("M100 24 Q130 100 100 176","r thick")+L(100,24,100,176,"k dash")+L(200,24,200,176,"k thick")+A(100,4,100,20,"k")+A(200,4,200,20,"k")+
T(126,100,"bowed","r")+T(210,100,"as drawn")+T(20,194,"P_cr = π² E I / L_e²","b")};
})();
