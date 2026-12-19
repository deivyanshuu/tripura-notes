/* Walk diagrams, Acts 6–10. */
(()=>{const {L,P,R,C,T,A,AP,D,G,W,WL}=DG,X=window.DIA;
const pin=(x,y)=>P(`M${x} ${y} l-7 12 h14z`,"f");
const roll=(x,y)=>P(`M${x} ${y} l-7 10 h14z`,"f")+C(x-4,y+13,2.5)+C(x+4,y+13,2.5);
const fix=(x,y1,y2)=>R(x-14,y1,14,y2-y1,"hatch")+L(x,y1,x,y2);

/* 6.2 Compound beam with an internal hinge */
X["6.2"]={cap:"The canopy is a compound beam: fixed in the wall, a hinge in between, a post at the end. The hinge is meant to carry shear but no moment (M = 0 there). Rusted solid, it began to carry moment, and the beam cracked beside it, where it was never reinforced for bending.",
svg:fix(26,40,100)+R(26,60,264,10,"f")+C(170,65,6,"rf")+T(170,48,"hinge: rusted solid","r","middle")+P("M160 60 l2 5 -1 5","r thick")+
R(284,70,12,100,"f")+G(170,240,320)+T(300,190,"post","","end")+
L(26,145,290,145,"k thin")+P("M26 145 L26 116 Q110 136 170 145","k")+P("M170 145 Q230 178 290 145","k")+T(60,132,"−")+T(230,168,"+")+C(170,145,2.5,"ink")+T(176,140,"M = 0 by design")+T(26,196,"BMD as designed")};

/* 6.3 Truss with a redundant member: unit-load method */
X["6.3"]={cap:"The new footbridge truss has one spare (redundant) member, so it is statically indeterminate to one degree. Its mid-joint deflection comes from the unit-load (virtual work) method: δ = Σ P k L / A E, where P are member forces under the crowd and k those under a unit load at the joint.",
svg:(()=>{let o=L(40,130,280,130)+L(100,70,220,70)+L(40,130,100,70)+L(280,130,220,70)+[100,160,220].map(x=>L(x,70,x,130)).join("")+L(100,70,160,130)+L(220,70,160,130)+L(160,70,100,130,"r dash")+
[40,100,160,220,280].map(x=>C(x,130,3,"f")).join("")+[100,160,220].map(x=>C(x,70,3,"f")).join("")+pin(40,133)+roll(280,133)+
[100,160,220].map(x=>A(x,140,x,162,"k")).join("")+T(100,176,"crowd load","","middle")+T(126,58,"spare member","r","middle")+
P("M40 130 Q160 150 280 130","k dash")+T(170,152,"δ","r")+T(20,24,"δ = Σ P k L / A E","b");return o})()};

/* 6.4 Two-span beam, end support settles */
X["6.4"]={cap:"With three supports the beam is indeterminate, and any settlement bends it. Here the end column sank, leaving the middle column relatively high: the beam humps over it, adding hogging (top tension) there. A sinking middle support would do the opposite and add sagging over it.",
svg:G(170)+P("M30 92 Q95 86 160 82 Q225 86 290 100","k thick")+L(30,92,290,100,"k dash")+T(210,112,"line of the ends","","middle")+
R(26,96,8,74,"f")+R(156,86,8,84,"f")+R(286,104,8,66,"rf")+A(306,96,306,116,"r")+T(316,86,"end column sank","r","end")+
P("M158 82 l1-6 2-4","r thick")+T(160,62,"top cracks over the middle column","r","middle")+T(160,190,"B relatively high → hogging over B","","middle")};

/* 6.5 Continuous beam fixed at one end: top steel over supports */
X["6.5"]={cap:"A beam fixed into a wall and continuous over columns hogs over the wall and over the inner column, with tension at the top there. Its steel was placed only at the bottom, as if each span were simply supported, so it cracked on top over the middle column.",
svg:fix(26,50,100)+R(26,70,264,12,"f")+L(30,79,286,79,"k")+L(30,73,90,73,"r dash")+L(120,73,190,73,"r dash")+T(150,56,"top steel needed (missing)","r","middle")+
P("M148 70 l1-6 2-3","r thick")+P("M150 82 l-7 12 h14z","f")+P("M290 82 l-7 12 h14z","f")+T(150,110,"B","","middle")+T(290,110,"C","","middle")+
L(26,150,290,150,"k thin")+P("M26 126 C60 186 120 186 150 126 C190 186 250 186 290 150","k")+T(36,124,"hog")+T(160,124,"hog")+T(96,186,"sag","","middle")+T(220,186,"sag","","middle")};

/* 6.6 Model support condition */
X["6.6"]={cap:"A stiffness-matrix program solves K d = F exactly for the model it is given. A support entered as fixed when the real bearing is simple makes the span stiffer and its span moment much smaller than in the real beam. Check the model against the drawing, and check one member by hand.",
svg:fix(30,30,70)+fix(150,30,70)+L(30,50,150,50,"k thick")+[50,70,90,110,130].map(x=>A(x,24,x,44,"k thin")).join("")+T(90,90,"model: ends fixed","","middle")+
P("M30 104 Q90 152 150 104","k")+L(30,120,150,120,"k thin")+T(90,170,"small span moment","","middle")+
L(180,50,300,50,"k thick")+pin(180,50)+roll(300,50)+[200,220,240,260,280].map(x=>A(x,24,x,44,"k thin")).join("")+T(240,90,"drawing: simple bearings","r","middle")+
P("M180 120 Q240 168 300 120","r")+L(180,120,300,120,"k thin")+T(240,190,"larger span moment","r","middle")+T(160,14,"K d = F : right answer to the model","","middle")};

/* 6.7 Influence line for mid-span moment */
X["6.7"]={cap:"The influence line for bending moment at mid-span of a simple span is a triangle with its peak, L/4, at mid-span. The moment from an axle is its load times the ordinate beneath it, so the worst place for the heavy axle is right at the peak. The overloaded lorry stopped there.",
svg:R(10,96,50,74,"hatch")+R(260,96,50,74,"hatch")+R(60,96,200,10,"f")+T(160,120,"culvert slab, span L","","middle")+
R(90,46,150,30,"f")+R(200,30,40,46,"f")+C(120,86,10,"f")+C(160,86,11,"rf")+C(222,86,10,"f")+T(160,24,"heavy axle at mid-span","r","middle")+
L(60,150,260,150,"k thin")+P("M60 150 L160 188 L260 150","k")+L(160,150,160,188,"k dash")+T(168,182,"L/4")+T(30,196,"IL for M at mid-span")};

/* 6.9 Resonance */
X["6.9"]={cap:"A machine running near the slab's natural frequency drives it at resonance. The dynamic magnification factor 1/√((1 − r²)² + (2ζr)²) peaks near r = ω/ωₙ = 1, limited only by damping. The cure is to move r well away from 1 or to isolate the machine.",
svg:R(20,110,110,10,"f")+L(30,120,30,170)+L(120,120,120,170)+G(170,0,140)+R(52,82,46,28,"f")+C(75,96,8)+P("M75 88 l0 8 6 0","k")+P("M60 128 q5 6 0 12 M90 128 q5 6 0 12","r")+T(75,76,"huller","","middle")+
(()=>{let d="";for(let i=0;i<=100;i++){const r=i*0.025,z=0.1,m=1/Math.sqrt((1-r*r)**2+(2*z*r)**2);d+=(i?"L":"M")+(160+r*60).toFixed(1)+" "+(176-Math.min(m,5.2)*28).toFixed(1)}return L(160,176,312,176)+L(160,176,160,20)+P(d,"k thick")})()+
C(160+0.95*60,176-1/Math.sqrt((1-0.9025)**2+(0.19)**2)*28,4,"rf")+T(222,40,"machine speed","r")+L(220,176,220,30,"k dash")+T(220,190,"r = 1","","middle")+T(312,190,"r = ω/ωₙ","","end")+T(164,20,"DMF")};

/* 7.5 Choosing foundations */
X["7.5"]={cap:"The foundation follows the ground and the load. The light kitchen on dense sand sits on simple isolated footings. The heavy tower on clay needs piles, or a raft whose differential settlement stays within limits. The hall on soft pond clay needs piles to firm ground, or the clay must be preloaded first.",
svg:P("M0 90 Q50 80 100 92 L320 92 L320 200 L0 200Z","sand")+R(100,92,220,70,"clay")+L(0,162,320,162,"k")+R(0,162,320,38,"hatch")+P("M0 90 Q50 80 100 92 L320 92","k")+T(30,110,"sand")+T(250,130,"soft clay")+T(316,196,"firm layer","","end")+
R(20,50,70,36,"f")+R(26,86,12,10,"f")+R(72,86,12,10,"f")+T(55,44,"kitchen","","middle")+T(55,130,"isolated footings","","middle")+
R(140,20,40,64,"f")+R(130,84,60,8,"f")+[138,152,168,182].map(x=>L(x,92,x,162,"k")).join("")+T(160,14,"tower","","middle")+T(160,176,"piles or raft","","middle")+
R(220,50,90,34,"f")+R(216,84,98,8,"f")+[226,250,276,300].map(x=>L(x,92,x,162,"r")).join("")+T(265,44,"hall","","middle")+T(265,176,"piles to firm layer","r","middle")};

/* 8.2 Under-reinforced beam: missing steel */
X["8.2"]={cap:"The moment a reinforced beam can carry depends on its tension steel: in the limit-state stress block, the steel force 0.87 f_y A_st balances the concrete force 0.36 f_ck b x_u. The beam had less than half the steel on the drawing, so it sags and cracks under the design load.",
svg:R(40,30,80,140,"f")+[60,80,100].map(x=>C(x,156,4,"rf")).join("")+[56,80,104].map(x=>C(x,156,6,"k dash")).join("")+[66,94].map(x=>C(x,142,5,"k dash")).join("")+
T(80,22,"section","","middle")+T(130,184,"found: 3 × 16 mm = 603 mm²","r","middle")+T(130,198,"drawn: 3 × 20 + 2 × 16 = 1345 mm²","","middle")+
P("M180 30 H220 L212 80 H180Z","f")+T(226,52,"0.36 f_ck b x_u")+D(172,30,172,80,"x_u","k thin",-4,4,"end")+L(180,30,180,160)+A(196,150,226,150,"r")+T(230,154,"0.87 f_y A_st","r")+D(308,48,308,150,"lever arm","k thin",-4,-20,"end")};

/* 8.4 Cantilever balcony with bars at the bottom */
X["8.4"]={cap:"A cantilever hogs: its tension is at the top, largest at the wall. The main bars must be near the top face and anchored into the support. With bars only near the bottom, the top cracked at the wall and the balcony rotated down, held only by its railing.",
svg:R(10,20,26,170,"hatch")+L(36,20,36,190)+P("M36 70 L196 118 L192 130 L36 82Z","f")+L(40,80,190,125,"r")+T(120,148,"bars near the bottom (wrong)","r","middle")+
P("M38 70 l4-1 2 4 3-2","r thick")+T(44,62,"top cracks at the wall","r")+L(190,118,190,60,"k")+L(150,105,150,60,"k")+L(150,60,190,60,"k")+T(170,52,"railing","","middle")+
R(230,40,80,40,"f")+L(234,72,306,72,"r")+L(234,48,306,48,"k dash")+T(266,34,"section at wall","","middle")+T(270,96,"tension at the top","","middle")+T(270,110,"bars belong here","","middle")+A(270,100,270,52,"k thin")};

/* 8.6 Punching shear in a footing */
X["8.6"]={cap:"A column punches down through a footing on a cone of concrete. Two-way (punching) shear is checked on a critical perimeter at d/2 from the column face, one-way shear at d from the face. The old footing was too thin for its column load and failed in punching.",
svg:G(170)+R(40,120,180,40,"f")+R(110,40,40,80,"f")+A(130,14,130,36,"k")+T(136,24,"column load")+
L(110,120,80,160,"r thick")+L(150,120,180,160,"r thick")+T(130,148,"cone","r","middle")+D(30,120,30,160,"d","k thin",-4,4,"end")+
R(240,40,70,70,"k")+R(263,63,24,24,"f")+R(253,53,44,44,"k dash")+T(266,124,"plan","","middle")+T(262,138,"critical perimeter","","middle")+T(262,152,"d/2 from the face","","middle")};

/* 8.7 Cantilever retaining wall */
X["8.7"]={cap:"The replacement is a reinforced concrete cantilever wall: a stem fixed into a base slab, with a toe in front and a heel under the retained soil. A filter, weep holes and a drain keep water from building up behind it. It is checked for sliding, overturning and bearing.",
svg:R(166,40,154,110,"sand")+L(166,40,320,40)+R(150,40,16,110,"f")+R(90,150,180,16,"f")+R(166,40,12,110,"rf")+T(240,30,"retained soil","","middle")+
[60,90,120].map(y=>C(158,y,3,"k")).join("")+T(146,74,"weep holes","","end")+T(184,64,"filter","r")+C(260,146,5,"f")+T(258,190,"drain","","end")+L(258,183,260,152,"k thin")+
T(110,180,"toe","","middle")+T(230,180,"heel","","middle")+T(146,30,"stem","","end")+G(166,0,90)+
P("M300 40 L300 166 L270 166Z","k")+[80,110,140].map(y=>A(300,y,300-(y-40)*30/126,y,"k thin")).join("")+T(316,110,"Pa","","end")};

/* 8.9 Lintel load triangle */
X["8.9"]={cap:"Brickwork over an opening arches: a lintel need only carry the masonry within an equilateral (60°) triangle above it, provided there is enough wall above and beside. When the rotten timber lintel sagged, that triangle settled and stepped cracks opened along its sides.",
svg:R(10,10,300,160,"f")+[...Array(9)].map((_,r)=>L(10,10+r*18,310,10+r*18,"k thin")).join("")+G(170)+
R(120,108,80,62,"k")+P("M110 100 Q160 112 210 100 L210 108 Q160 120 110 108Z","rf")+T(306,160,"rotted lintel, sagging","r","end")+
P("M110 100 L160 13 L210 100","k dash")+T(160,28,"60°","","middle")+P("M110 100 h-6 v-10 h-6 v-10 h-6 v-10M210 100 h6 v-10 h6 v-10 h6 v-10","r thick")+T(300,30,"stepped cracks","r","end")};

/* 8.10 Post-tensioned girder */
X["8.10"]={cap:"A prestressed girder is pre-squeezed by a tendon whose eccentricity below the centroid creates an upward camber and keeps the concrete in compression under load. Water in an ungrouted duct corroded a strand until it broke; the girder lost prestress and camber, and rust bled from the soffit.",
svg:P("M20 70 Q160 62 300 70 L300 110 Q160 102 20 110Z","f")+L(20,90,300,90,"k thin")+T(24,86,"centroid")+P("M20 90 Q160 130 300 90","r dash")+T(160,134,"tendon (parabolic)","r","middle")+
D(240,90,240,105,"e","k thin",6,4,"start")+A(10,90,20,90,"k")+A(310,90,300,90,"k")+T(8,80,"P")+T(312,80,"P","","end")+
P("M196 110 l4 10 M204 110 l2 14 M212 110 l3 9","r")+P("M200 104 l6 -6","r thick")+T(208,168,"strand broken: water in the duct","r","middle")+P("M20 64 Q160 44 300 64","k dash")+T(160,40,"original camber (lost)","","middle")+R(20,110,10,30,"hatch")+R(290,110,10,30,"hatch")};

/* 9.2 Bolted gusset */
X["9.2"]={cap:"A bolted joint carries its force through each bolt in shear and in bearing on the plate. With two of four bolts missing, the remaining two were overloaded: they bent, and the plate around them crushed and stretched the holes into ovals (bearing failure).",
svg:P("M60 40 L260 40 L260 150 L60 150Z","f")+L(20,95,60,95,"k thick")+L(260,95,300,95,"k thick")+L(160,40,160,10,"k thick")+
C(120,75,7,"k")+C(120,115,7,"k")+T(120,62,"empty","r","middle")+T(120,134,"empty","r","middle")+
`<ellipse cx="200" cy="75" rx="11" ry="7" class="rf"/><ellipse cx="200" cy="115" rx="11" ry="7" class="rf"/>`+C(204,75,5,"ink")+C(204,115,5,"ink")+
T(260,192,"holes stretched: bearing","r","end")+T(60,176,"2 of 4 bolts missing","r")+A(40,95,12,95,"k")+A(280,95,308,95,"k")+T(14,88,"P")};

/* 9.3 Block shear at the end of an angle */
X["9.3"]={cap:"A bolted tension member can tear out a whole block at its end: shear along the line of bolts and tension across to the edge (block shear). Its design strength is the smaller of the net-section rupture, the gross-section yield and the block-shear values.",
svg:R(30,60,250,80,"f")+[200,230,260].map(x=>C(x,100,5,"k")).join("")+A(30,100,8,100,"k")+T(12,92,"T")+
P("M280 100 L200 100 L200 140","r thick")+T(240,92,"shear plane","r","middle")+T(204,160,"tension plane","r")+L(200,60,200,140,"k dash")+T(200,50,"net section","","middle")+
T(110,180,"block tears out along the red line","r","middle")};

/* 9.5 Lateral-torsional buckling */
X["9.5"]={cap:"A beam bending about its strong axis has a compression flange that behaves like a strut. Unrestrained sideways, it buckles laterally and the section twists (lateral-torsional buckling). Planks fixed to the top flange would have restrained it; loose planks did not.",
svg:P("M40 40 H100 M70 40 V120 M40 120 H100","k thick")+T(70,20,"as loaded","","middle")+R(36,28,68,8,"f")+T(70,150,"planks resting, not fixed","","middle")+
`<g transform="rotate(-22 210 80)">`+P("M180 40 H240 M210 40 V120 M180 120 H240","r thick")+`</g>`+A(210,34,250,34,"r")+T(212,20,"compression flange moves sideways","r","middle")+AP("M262 120 A30 30 0 0 0 262 60","r")+T(270,94,"twist","r")+
T(160,184,"M_cr falls as the unbraced length grows","","middle")};

/* 9.6 Gantry girder */
X["9.6"]={cap:"A crane girder carries moving wheel loads increased for impact, a sideways surge from the crab, and a longitudinal braking force along the rail. Repeated loading near the supports also causes fatigue. Designing for the crane's static weight alone left the top flange overstressed.",
svg:R(20,90,280,8,"f")+R(20,140,280,8,"f")+L(160,98,160,140,"k thick")+L(20,98,20,140)+L(300,98,300,140)+R(10,148,20,30,"f")+R(290,148,20,30,"f")+L(20,86,300,86,"k thick")+T(306,84,"rail","","end")+
C(130,76,9,"f")+C(180,76,9,"f")+R(110,50,90,18,"f")+A(130,24,130,62,"r")+A(180,24,180,62,"r")+T(156,18,"wheel load × (1 + impact)","r","middle")+
A(230,80,280,80,"k")+T(236,74,"braking")+P("M36 90 l4 6 -3 4","r thick")+T(40,120,"crack in top flange","r")+T(160,190,"also: lateral surge across the rail","","middle")};

/* 9.8 Plastic hinges in a portal */
X["9.8"]={cap:"Steel beyond yield forms plastic hinges. Under the central load, the beam formed hinges at both ends and at mid-span, a beam mechanism with collapse load W = 8 M_p / L (fixed-ended beam). Ductile steel deformed visibly long before collapse, giving warning.",
svg:G(176)+L(50,176,58,60,"k thick")+L(270,176,262,60,"k thick")+P("M58 60 L160 82 L262 60","r thick")+L(58,60,262,60,"k dash")+
C(58,60,5,"redfill")+C(160,82,5,"redfill")+C(262,60,5,"redfill")+A(160,24,160,72,"k")+T(166,30,"stored rails, W")+T(160,104,"plastic hinges","r","middle")+T(160,196,"W_c = 8 M_p / L","","middle")};

/* 10.2 Hydrostatic force on the sluice gate */
X["10.2"]={cap:"Water pressure grows linearly with depth, so the force on a gate is F = ρ g A h̄ (h̄: depth of the gate's centroid) and acts at the centre of pressure, below the centroid. Raising the bund by 2 m deepened the water on the old gate, increasing both the force and its moment.",
svg:W("M20 60 H150 V170 H20Z")+WL(20,150,60,"")+L(20,110,150,110,"k dash")+T(26,104,"old level")+T(26,54,"raised 2 m")+
P("M150 60 L150 170 L80 170Z","k")+P("M150 110 L150 170 L115 170Z","k dash")+R(150,60,8,110,"f")+P("M150 120 Q142 150 150 170","r thick")+
A(110,140,146,140,"r")+T(200,90,"F = ρ g A h̄","b")+T(200,108,"centre of pressure","")+T(200,122,"below the centroid","")+T(190,150,"gate bent at the bottom","r")+G(170,150,320)};

/* 10.4 Hydraulic grade line */
X["10.4"]={cap:"Water reaches a tap only if the hydraulic grade line (the level water would rise to in a standpipe) lies above it. The HGL falls along the main as friction uses up head. The upper-lane houses stand above the HGL, so their taps run dry while those below still flow.",
svg:P("M0 80 L40 80 Q120 200 180 170 Q240 140 280 70 L320 70 L320 200 L0 200Z","hatch")+P("M0 80 L40 80 Q120 200 180 170 Q240 140 280 70 L320 70","k")+
R(14,40,30,40,"f")+W("M16 48 H42 V78 H16Z")+WL(14,44,48,"")+L(44,48,316,118,"wl")+L(44,44,316,112,"k dash")+T(200,84,"HGL","","middle")+T(240,84,"EGL")+
R(120,150,16,16,"f")+T(128,144,"flows","","middle")+R(266,54,16,16,"rf")+R(290,54,16,16,"rf")+T(316,48,"above the HGL: dry","r","end")+
P("M44 76 Q120 190 180 162 Q240 136 286 70","k dash")+T(20,196,"main extended uphill without a check")};

/* 10.5 Froude model */
X["10.5"]={cap:"A river model works when it keeps the Froude number of the prototype (gravity governs open-channel flow). With a length scale L_r, velocities scale as √L_r, times as √L_r, and discharges as L_r^(5/2). River models often use a distorted vertical scale.",
svg:R(20,30,130,140,"w")+P("M40 30 Q120 80 60 120 Q20 150 80 170","k thick")+P("M70 30 Q150 80 90 120 Q50 150 110 170","k thick")+T(85,24,"river (prototype)","","middle")+
R(180,100,120,60,"sand")+R(180,100,120,60,"k")+P("M190 100 Q230 120 205 135 Q190 148 215 160","wl")+P("M204 100 Q244 120 219 135 Q204 148 229 160","wl")+T(240,94,"sand-tray model","","middle")+
T(180,30,"Fr model = Fr prototype","b")+T(180,46,"V_r = √L_r")+T(180,60,"Q_r = L_r^(5/2)")+T(180,74,"T_r = √L_r")};

/* 10.7 Drag on the boat */
X["10.7"]={cap:"Water dragging along the hull forms a boundary layer that thickens from bow to stern and turns turbulent. Skin friction and form drag grow roughly with the square of the speed relative to the water, so against a 4 m/s flood the boat needs far more power than in still water.",
svg:W("M0 100 H320 V200 H0Z")+WL(0,320,100,"")+P("M60 100 L260 100 L240 130 L80 130Z","f")+P("M100 70 H200 V100 H100Z","f")+A(60,80,20,80,"k")+T(24,72,"boat")+
P("M60 130 Q160 150 260 146","k dash")+T(200,164,"boundary layer","","middle")+[70,130,190,250].map(x=>A(x,182,x+40,182,"r")).join("")+T(160,196,"flood current 4 m/s","r","middle")+T(316,70,"F_D = ½ C_D ρ A V²","","end")};

/* 10.9 Backwater profile */
X["10.9"]={cap:"On a mild slope, raising the weir lifts the water into an M1 backwater curve: depth grows towards the weir while the surface flattens towards horizontal, approaching normal depth only far upstream. Its length is found by the direct-step or standard-step method, which nobody did before raising the crest.",
svg:L(10,150,300,182,"k thick")+R(270,128,16,52,"f")+R(270,148,16,32,"k dash")+T(278,122,"weir raised","r","middle")+
L(10,120,300,152,"k dash")+T(14,116,"NDL")+L(10,136,300,168,"k dash")+T(14,133,"CDL")+
W("M10 118 C60 123 160 124 270 124 L270 179 L10 150Z")+P("M10 118 C60 123 160 124 270 124","wl")+T(180,116,"M1 backwater","","middle")+
T(70,40,"fields upstream flooded","r","middle")+A(70,46,70,112,"r")+T(160,196,"yn > yc (mild slope)","","middle")};

/* 10.13 Small hydro scheme */
X["10.13"]={cap:"A run-of-river scheme turns flow and head into power, P = η ρ g Q H. Its firm output is set by the dry-season flow read from the flow duration curve, not the monsoon flow. Without storage, and with the intake choked and the pond silted, it ran empty for months.",
svg:P("M0 50 Q60 46 80 60 L80 70 Q40 62 0 62Z","w")+R(80,46,26,24,"rf")+T(70,38,"intake choked","r","middle")+L(106,60,240,150,"k thick")+L(106,66,236,154,"k thick")+T(160,90,"penstock")+
R(230,140,50,30,"f")+T(255,186,"powerhouse","","middle")+P("M280 162 H320","wl")+D(300,52,300,150,"H","k thin",4,4,"start")+T(20,186,"P = η ρ g Q H","b")+
L(160,20,300,20,"k thin")+L(160,20,160,70,"k thin")+P("M160 24 Q190 30 210 54 Q240 66 300 68","k")+P("M250 64 L300 68","r thick")+T(296,16,"flow duration","","end")+T(296,80,"dry months","r","end")};
})();
