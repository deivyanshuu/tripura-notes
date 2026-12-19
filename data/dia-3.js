/* Walk diagrams, Acts 11–16. */
(()=>{const {L,P,R,C,T,A,AP,D,G,W,WL}=DG,X=window.DIA;
const box=(x,y,w,h,s,c="f")=>R(x,y,w,h,c)+T(x+w/2,y+h/2+3.5,s,/rf/.test(c)?"r":"","middle");

/* 11.2 Losses before runoff */
X["11.2"]={cap:"Before rain becomes runoff, some is caught on leaves (interception), held in hollows and ponds (depression storage), soaked into the soil (infiltration) or evaporated. Paving removes almost all of these losses, so most of the rain runs straight into the lanes.",
svg:[20,50,80,110,140,190,220,250,280].map(x=>L(x,10,x-6,34,"wl")).join("")+L(160,10,160,190,"k dash")+T(80,52,"ponds and gardens","","middle")+T(240,52,"paved","r","middle")+
G(150,0,160)+P("M20 150 v-30 M14 124 q6-14 12 0","k")+W("M70 150 q20 14 40 0Z")+[40,90,130].map(x=>A(x,152,x,178,"wl")).join("")+T(6,184,"infiltration, storage,")+T(6,196,"interception")+
R(160,150,160,50,"f")+L(160,150,320,150)+AP("M180 146 Q240 140 300 146","r")+T(240,134,"most rain runs off","r","middle")+T(240,180,"little soaks in","","middle")};

/* 11.3 Flood hydrograph */
X["11.3"]={cap:"A storm on a small, paved catchment gives a hydrograph with a steep rising limb, an early high peak and a recession that ends by the next morning. The unit hydrograph, the runoff from one unit of effective rain, lets the peak from any storm be predicted.",
svg:L(30,176,310,176)+L(30,176,30,30)+T(310,190,"time (h)","","end")+T(34,26,"Q")+[0,1,2,3].map(i=>R(50+i*16,30,14,22+((i*7)%9),"w")).join("")+T(80,66,"2 h storm","","middle")+
L(30,160,310,160,"k dash")+T(306,154,"base flow","","end")+P("M30 160 C80 160 96 60 120 56 C150 52 170 120 230 150 Q270 160 310 160","r thick")+T(126,48,"peak","r")+
P("M30 160 C100 160 140 110 170 104 C200 100 240 140 310 158","k dash")+T(196,96,"same storm, unpaved")};

/* 11.5 Interfering wells */
X["11.5"]={cap:"Each pumping well draws the water table down in a cone of depression. Wells a few metres apart overlap their cones, and the drawdowns add. Together they lowered the water table below every pump intake. Thiem's equation gives each well's drawdown; spacing and total pumping must be planned.",
svg:R(0,40,320,160,"sand")+L(0,60,320,60,"wl")+T(8,54,"original water table")+[110,160,210].map(x=>L(x,30,x,150,"k thick")+R(x-5,138,10,12,"f")).join("")+
P("M0 62 Q80 70 100 120 Q110 140 120 120 Q135 96 150 122 Q160 140 170 122 Q185 96 200 122 Q210 140 220 120 Q240 70 320 62","wl")+
L(80,128,240,128,"r dash")+T(244,132,"pump intakes","r")+T(160,180,"cones overlap: drawdowns add","r","middle")+T(160,20,"tube wells, a few metres apart","","middle")};

/* 11.9 Uplift on a weir floor */
X["11.9"]={cap:"Seepage under a weir floor pushes up on it. If the uplift exceeds the floor's weight, the floor lifts and cracks; if the exit gradient at the downstream end is too high, sand boils and pipes. Khosla's theory sizes the floor thickness and the depth of the downstream cut-off.",
svg:W("M0 50 H110 V90 H0Z")+WL(0,110,50,"")+W("M220 80 H320 V90 H220Z")+R(110,90,140,12,"f")+R(100,60,14,42,"f")+R(240,102,10,24,"rf")+T(245,140,"cut-off too shallow","r","middle")+
R(0,102,320,98,"sand")+L(0,102,110,102)+L(250,102,320,102)+P("M150 90 l20-10 h30 l14 10","r thick")+T(190,70,"panel lifted","r","middle")+
[130,160,190,220].map((x,i)=>A(x,150-i*0,x,106,"r")).join("")+T(176,168,"uplift > weight of floor","r","middle")+P("M270 100 l4-8 4 8M290 100 l4-8 4 8","r")};

/* 12.1 Design population */
X["12.1"]={cap:"A water scheme is designed for the population expected at the end of its design period, forecast by arithmetic, geometric or incremental-increase methods. This one was sized for the town of thirty years ago; the town doubled, and demand overtook the supply.",
svg:L(30,176,310,176)+L(30,176,30,20)+T(310,190,"years","","end")+T(34,18,"demand")+
L(30,120,310,120,"k thick")+T(306,114,"supply as built","","end")+P("M30 140 Q170 120 310 40","r thick")+T(250,40,"actual demand","r","end")+
P("M150 120 Q230 92 310 40 L310 120Z","rf")+T(260,104,"shortfall","r","middle")+L(30,180,30,172)+T(30,196,"design","","middle")};

/* 12.2 Well near a soak pit */
X["12.2"]={cap:"Wastewater from a soak pit seeps down and spreads with the groundwater flow. A well a few metres away, and downslope, draws that water in. Wells must be sited well away from, and up-gradient of, soak pits and latrines; water must be tested and disinfected.",
svg:G(80)+R(0,80,320,120,"sand")+L(0,80,320,80)+L(0,140,320,152,"wl")+T(316,168,"water table","","end")+
R(60,60,40,40,"f")+T(80,54,"soak pit","","middle")+R(170,40,20,130,"f")+R(174,80,12,90,"w")+T(180,32,"well","","middle")+D(100,26,170,26,"4 m","r thin",0,-4)+
P("M80 100 Q110 120 130 128 Q150 136 172 140","r thick")+P("M80 100 Q120 110 172 120","r dash")+A(40,170,100,170,"k")+T(36,186,"groundwater flow")};

/* 12.3 Treatment train */
X["12.3"]={cap:"A conventional plant screens raw water, adds coagulant and flocculates it, settles the flocs in a clarifier, filters through rapid sand filters (cleaned by backwashing) and disinfects with chlorine. Overloading raises the surface overflow rate Q/A past design, and every stage downstream fails in turn.",
svg:box(6,80,40,30,"screen")+box(56,80,50,30,"coagulate")+box(116,70,64,50,"clarifier","rf")+box(190,80,52,30,"filter","rf")+box(252,80,60,30,"chlorine","rf")+
[46,106,180,242].map(x=>A(x,95,x+10,95,"k")).join("")+T(148,62,"overflow rate Q/A too high","r","middle")+T(216,128,"no backwash","r","middle")+T(282,128,"empty","r","middle")+T(160,170,"raw water → … → supply","","middle")};

/* 12.4 Distribution layouts */
X["12.4"]={cap:"A dead-end (tree) layout is cheap but leaves stagnant water at the tips and starves them of pressure. A grid-iron or ring layout feeds each point from two directions. Intermittent supply lets empty pipes suck dirty water in through leaks.",
svg:L(20,100,140,100,"k thick")+[40,70,100,130].map((x,i)=>L(x,100,x,i%2?60:140)).join("")+[[40,140],[70,60],[100,140],[130,60]].map(([x,y])=>C(x,y,4,"rf")).join("")+T(80,30,"dead-end (tree)","","middle")+T(80,170,"dead ends: stale, low pressure","r","middle")+
[180,220,260,300].map(x=>L(x,50,x,150)).join("")+[50,100,150].map(y=>L(180,y,300,y)).join("")+T(240,30,"grid-iron","","middle")+T(240,170,"fed from two directions","","middle")};

/* 12.6 BOD curve */
X["12.6"]={cap:"Biochemical oxygen demand is the oxygen microbes use to oxidise organic matter: BOD_t = L₀(1 − e^(−kt)). Raw sewage with a high BOD, discharged untreated, uses up the drain's oxygen; it turns anaerobic, black and smelling of hydrogen sulphide.",
svg:(()=>{let d="";for(let i=0;i<=60;i++){const t=i*0.5,y=176-130*(1-Math.exp(-0.23*t));d+=(i?"L":"M")+(30+t*9.3).toFixed(1)+" "+y.toFixed(1)}return L(30,176,310,176)+L(30,176,30,30)+P(d,"k thick")})()+
L(30,46,310,46,"k dash")+T(306,40,"L₀ (ultimate BOD)","","end")+L(30+5*9.3,176,30+5*9.3,176-130*(1-Math.exp(-1.15)),"r dash")+T(30+5*9.3,190,"BOD₅","r","middle")+T(310,190,"days","","end")+T(150,130,"BOD_t = L₀(1 − e^(−kt))","b")};

/* 12.8 Textile effluent */
X["12.8"]={cap:"Textile dyeing waste is coloured, hot, strongly alkaline and high in COD and dissolved solids. An effluent treatment plant equalises, neutralises, coagulates and treats it biologically before discharge. Left idle, it passed everything straight to the town drain.",
svg:R(20,30,120,110,"f")+T(80,24,"dyeing unit","","middle")+P("M140 100 H190","k thick")+P("M190 100 Q200 130 196 170","r thick")+R(150,170,170,30,"w")+T(316,190,"town drain","","end")+
R(36,60,88,50,"rf")+T(80,80,"ETP","r","middle")+T(80,96,"idle","r","middle")+P("M40 64 L120 106M120 64 L40 106","r")+
T(210,40,"colour")+T(210,56,"pH high (alkaline)")+T(210,72,"hot")+T(210,88,"high COD, TDS")};

/* 13.3 Bleeding of bitumen */
X["13.3"]={cap:"A bituminous mix needs enough air voids between its coated stones. Too much soft binder fills them; in summer heat the binder expands and traffic squeezes it up to the surface, where it bleeds black and sticky and loses skid resistance.",
svg:R(20,60,130,90,"f")+[[40,80],[80,84],[120,78],[56,112],[100,116],[140,110],[44,138],[84,140],[124,136]].map(([x,y])=>C(x,y,13,"k")).join("")+T(85,50,"good: stone skeleton, voids","","middle")+
R(170,60,130,90,"rf")+[[190,84],[230,88],[270,82],[206,116],[250,120],[288,114],[194,140],[234,142],[274,138]].map(([x,y])=>C(x,y,11,"k")).join("")+R(170,52,130,8,"redfill")+T(235,44,"excess binder rises","r","middle")+
T(160,176,"hot sun + heavy traffic → bleeding","r","middle")};

/* 13.10 Silted berth */
X["13.10"]={cap:"A berth must keep water deeper than the vessels' draft plus a clearance. Silt from the eroding hills settled in the still water beside the jetty and built a mudbank, so boats can come alongside only at high water. It needs dredging, river training or catchment protection.",
svg:W("M0 70 H320 V200 H0Z")+WL(0,320,70,"HWL")+L(0,110,320,110,"wl")+T(316,104,"LWL","","end")+R(200,40,20,160,"f")+R(200,40,120,10,"f")+T(260,34,"jetty","","middle")+
P("M0 200 L0 150 Q120 140 196 110 L200 200Z","sand")+P("M0 150 Q120 140 196 110","k")+T(120,170,"mudbank","r","middle")+
P("M120 104 H190 L182 126 H128Z","f")+T(150,96,"at low water the boat grounds","r","middle")};

/* 14.1 Site layout */
X["14.1"]={cap:"A site layout plan places stores, stacks, mixer and water so materials move short distances and the access road stays clear: cement under cover near the gate, sand and aggregate beside the mixer, water at the mixer, and spoil away from the next work.",
svg:R(10,10,300,180,"k")+R(10,90,10,30,"f")+T(24,108,"gate")+R(20,94,280,22,"f")+T(250,108,"access road")+
C(120,105,16,"rf")+T(120,84,"sand heap blocks road","r","middle")+R(30,130,40,20,"rf")+T(50,164,"cement in rain","r","middle")+
R(220,30,30,22,"f")+T(235,24,"mixer","","middle")+C(70,40,12,"w")+T(70,66,"water tank","","middle")+L(82,40,218,40,"r dash")+T(150,34,"far apart","r","middle")+
R(200,140,40,30,"k dash")+P("M196 150 Q220 128 244 150","rf")+T(290,184,"spoil on the next footing","r","end")};

/* 14.2 Critical path */
X["14.2"]={cap:"In a network, the critical path is the longest chain of dependent activities; its activities have zero float, and any delay on them delays the finish. Steel ordering lay on the critical path but was never scheduled, so columns, roof and everything after waited for it.",
svg:box(10,40,60,28,"order steel","rf")+box(10,110,60,28,"footings")+box(100,75,60,28,"columns","rf")+box(180,75,56,28,"roof","rf")+box(258,75,56,28,"finish","rf")+box(180,140,56,28,"painting")+
AP("M70 54 Q90 60 100 84","r")+AP("M70 124 Q90 116 100 96","k")+A(160,89,178,89,"r")+A(236,89,256,89,"r")+AP("M208 103 V138","k")+AP("M236 154 Q260 150 280 105","k")+
T(160,24,"critical path: zero float","r","middle")};

/* 14.3 Time–cost trade-off */
X["14.3"]={cap:"Shortening a project (crashing) raises direct costs but saves indirect costs such as overheads and hire. Total cost is lowest at an optimum duration. Crash the critical activity with the lowest cost slope first, and stop where total cost starts to rise.",
svg:L(30,176,310,176)+L(30,176,30,20)+T(310,190,"duration","","end")+T(34,18,"cost")+
(()=>{const xs=t=>50+t*250,y=v=>186-v*1.4;let d1="",d2="",d3="";for(let i=0;i<=50;i++){const t=i/50,a=10+90*(1-t)**2,b=10+80*t;d1+=(i?"L":"M")+xs(t).toFixed(1)+" "+y(a).toFixed(1);d2+=(i?"L":"M")+xs(t).toFixed(1)+" "+y(b).toFixed(1);d3+=(i?"L":"M")+xs(t).toFixed(1)+" "+y(a+b).toFixed(1)}
const to=5/9;return P(d1,"k")+T(296,166,"direct","","end")+P(d2,"k")+T(296,54,"indirect","","end")+P(d3,"r thick")+T(56,26,"total","r")+L(xs(to),y(20+90*(1-to)**2+80*to),xs(to),176,"r dash")+T(xs(to),190,"optimum","r","middle")})()};

/* 14.4 Matching trucks to an excavator */
X["14.4"]={cap:"Earthmoving output is set by the slowest link. The number of trucks needed to keep an excavator busy is about the truck's cycle time (load, haul, dump, return) divided by its loading time. With one truck, the excavators stood idle most of the hour.",
svg:G(150)+R(30,110,50,30,"f")+L(80,116,110,90)+L(110,90,124,110)+C(40,144,6)+C(70,144,6)+T(55,100,"excavator","","middle")+T(55,170,"idle","r","middle")+
R(170,116,70,24,"f")+R(240,108,24,32,"f")+C(184,144,6)+C(250,144,6)+T(216,104,"one truck","","middle")+
AP("M260 70 Q300 40 220 30 Q120 26 90 70","k dash")+T(200,22,"haul, dump, return","","middle")+T(160,190,"trucks ≈ cycle time / loading time","b","middle")};

/* 14.5 Measurement */
X["14.5"]={cap:"Quantities are measured from the drawings and checked on site: brickwork as length × height × thickness, less openings; steel from a bar bending schedule. Openings left undeducted and steel with no schedule inflated the measurement book.",
svg:R(20,40,180,110,"f")+R(50,90,30,60,"rf")+R(120,70,50,40,"rf")+T(110,30,"wall: L × H × t","","middle")+T(110,170,"openings not deducted","r","middle")+D(20,158,200,158,"L","k thin",0,-3)+
R(220,40,90,110,"k")+L(220,60,310,60)+[80,100,120].map(y=>L(220,y,310,y,"k thin")).join("")+T(265,54,"bar bending","","middle")+T(265,72,"schedule","","middle")+T(265,170,"missing","r","middle")+P("M226 88 L304 144M304 88 L226 144","r")};

/* 14.6 Bid versus final cost */
X["14.6"]={cap:"An item-rate contract won at the lowest rates can grow through variation orders and claims. Here 'extra' items were already in the drawings, and the final bill came to nearly double the bid. Clear drawings, complete bills of quantities and strict variation control prevent it.",
svg:L(30,176,310,176)+R(70,96,60,80,"f")+T(100,190,"bid","","middle")+R(190,96,60,80,"f")+R(190,26,60,70,"rf")+T(220,190,"final","","middle")+
T(220,60,"variations","r","middle")+T(220,74,"and claims","r","middle")+L(60,96,270,96,"k dash")+T(36,92,"100 %")};

/* 14.7 Control chart */
X["14.7"]={cap:"A control chart plots each batch's test results about the centre line with upper and lower control limits. Points outside the limits or runs on one side signal that the process has changed. Without sampling, nobody saw the weak concrete until the columns honeycombed.",
svg:L(30,176,310,176)+L(30,176,30,20)+L(30,100,310,100,"k")+L(30,50,310,50,"k dash")+L(30,150,310,150,"k dash")+T(306,44,"UCL","","end")+T(306,94,"CL","","end")+T(306,164,"LCL","","end")+
(()=>{const v=[96,110,88,104,120,92,130,148,160,166];let d="";v.forEach((y,i)=>{d+=(i?"L":"M")+(50+i*26)+" "+y});return P(d,"k")+v.map((y,i)=>C(50+i*26,y,3.5,y>150?"rf":"f")).join("")})()+T(240,190,"out of control","r","middle")};

/* 14.8 Cash-flow comparison */
X["14.8"]={cap:"Options with different lives are compared by present worth (or annual worth) over the same period. The sheet roof is cheap at first but replaced every 15 years; the concrete roof costs more at first and lasts 60. Discounting each cash flow gives the fair comparison.",
svg:L(20,60,300,60)+[0,15,30,45].map(y=>A(20+y*4.6,60,20+y*4.6,90,"r")).join("")+T(20,40,"sheet roof: replaced every 15 years","r")+
L(20,150,300,150)+A(20,150,20,196,"k")+T(20,130,"concrete roof: one cost, 60 years","")+
T(300,74,"years","","end")+T(300,164,"PW = Σ C / (1 + i)ⁿ","b","end")};

/* 14.9 Land for the road */
X["14.9"]={cap:"Land for a public road is acquired through a legal process: a social impact assessment, consultation with those affected, fair compensation, and rehabilitation and resettlement where people lose homes or livelihoods. Skipping consultation once left a lasting grievance.",
svg:R(20,20,90,160,"f")+R(115,20,90,160,"f")+R(210,20,90,160,"f")+T(65,196,"family A","","middle")+T(160,196,"family B","","middle")+T(255,196,"family C","","middle")+
P("M0 120 L320 70","k thick")+P("M0 136 L320 86","k thick")+[40,110,180,250].map(x=>C(x,120-x*0.156+8,3,"rf")).join("")+T(160,40,"alignment and survey pegs","","middle")+T(160,150,"SIA → consult → compensate → R&R","b","middle")};

/* 14.10 Scaffold */
X["14.10"]={cap:"A safe scaffold stands on firm sole plates, is braced diagonally, has guardrails and toe boards on every working platform, is tied to the building and is inspected regularly. The collapsed one stood on loose fill with rotten lashings, no bracing and no guardrail.",
svg:G(176)+P("M30 176 L70 60 M70 176 L96 70","r")+P("M20 140 L90 120 M30 100 L96 90","r")+T(60,40,"collapsed","r","middle")+P("M20 176 q20-10 40 0","r thick")+T(60,194,"loose fill","r","middle")+
L(180,50,180,170)+L(260,50,260,170)+[80,120,160].map(y=>L(180,y,260,y)).join("")+L(180,170,260,80,"k")+R(170,170,20,6,"f")+R(250,170,20,6,"f")+L(180,64,260,64,"k thick")+T(220,40,"guardrail","","middle")+T(290,100,"braced","","end")+T(220,194,"sole plates","","middle")};

/* 14.11 Orthographic drawing set */
X["14.11"]={cap:"A buildable drawing set shows the same building in aligned orthographic views (plan, elevations, sections), fully dimensioned, with reinforcement details and one title block. Two contradictory elevations and no sections left every mason guessing.",
svg:R(20,110,120,70,"k")+R(70,110,20,8,"f")+T(80,196,"plan","","middle")+R(20,30,120,60,"f")+R(70,60,20,30,"k")+T(80,24,"front elevation","","middle")+L(20,92,20,108,"k dash")+L(140,92,140,108,"k dash")+
R(170,30,70,60,"f")+T(205,24,"side elevation","","middle")+R(250,30,60,60,"rf")+T(280,24,"conflicting","r","middle")+R(170,110,140,70,"k dash")+T(240,148,"section: missing","r","middle")};

/* 14.12 Earned value */
X["14.12"]={cap:"Earned value compares the planned value (PV), the value of work actually done (EV) and its actual cost (AC). The schedule index SPI = EV/PV and the cost index CPI = EV/AC show at a glance whether the project is late or over budget.",
svg:L(30,176,310,176)+L(30,176,30,20)+T(310,190,"time","","end")+T(34,18,"cost")+
P("M30 172 C100 168 160 80 300 40","k thick")+T(300,34,"PV","","end")+P("M30 172 C100 170 150 110 220 92","k dash")+T(226,92,"EV")+P("M30 172 C100 168 150 96 220 72","r")+T(226,70,"AC","r")+L(220,176,220,40,"k thin")+T(220,190,"now","","middle")+
T(40,40,"SPI = EV / PV","b")+T(40,56,"CPI = EV / AC","b")};

/* 15.1 Ethics: the failed batch */
X["15.1"]={cap:"When steel fails its test, the engineer's duty runs to public safety first: reject the batch, record it, report it, and refuse any inducement to pass it. A professional code makes that duty explicit and protects the engineer who keeps it.",
svg:box(20,80,80,32,"test: fail","rf")+A(100,96,140,60,"k")+A(100,96,140,132,"k")+box(140,40,90,36,"reject, record")+box(140,116,90,36,"pass it quietly","rf")+P("M146 120 L224 148M224 120 L146 148","r")+
A(230,58,256,58,"k")+box(256,40,58,36,"report")+P("M24 30 h50 v30 h-50z M24 30 l25 16 25-16","r")+T(50,20,"the envelope","r","middle")};

/* 15.2 Online permits */
X["15.2"]={cap:"An online permit system replaces file towers with a tracked workflow: apply once, documents checked automatically, each scrutiny step timed and visible, and approval issued digitally. Transparency removes the opening for 'speed money'.",
svg:[0,1,2,3,4].map(i=>R(20,150-i*22,60,20,"f")).join("")+[0,1,2,3].map(i=>R(90,150-i*22,60,20,"f")).join("")+T(85,40,"files in towers","r","middle")+
box(180,40,120,24,"apply online")+box(180,82,120,24,"auto-check")+box(180,124,120,24,"timed scrutiny")+box(180,166,120,24,"approval + tracking")+[64,106,148].map(y=>A(240,y,240,y+16,"k")).join("")};

/* 15.3 Information from outside */
X["15.3"]={cap:"Public works depend on what happens beyond the town: national schemes and funding windows, infrastructure programmes, environment and climate reports. Reading them regularly is part of an engineer's job; missing one cost the town a drainage grant.",
svg:(()=>{const n=[[60,40,"national schemes"],[260,40,"funding windows"],[60,160,"climate reports"],[260,160,"infrastructure"]];return n.map(([x,y])=>L(160,100,x,y,"k dash")).join("")+n.map(([x,y,s])=>R(x-56,y-12,112,24,"f")+T(x,y+3.5,s,"","middle")).join("")+C(160,100,30,"f")+T(160,104,"Tripura","","middle")})()+T(160,196,"a missed notice cost a grant","r","middle")};

/* 15.4 Mathematics under the acts */
X["15.4"]={cap:"The same mathematics runs through the acts: equilibrium and stiffness as linear algebra, deflection as integration, vibration as differential equations, flood frequency as probability and backwater as numerical stepping.",
svg:box(10,20,145,34,"[K]{d} = {F}")+box(165,20,145,34,"EI y″ = M")+box(10,80,145,34,"m ẍ + c ẋ + k x = F")+box(165,80,145,34,"x_T = x̄ + K σ")+box(10,140,145,34,"Δx = ΔE / (S₀ − S_f)")+box(165,140,145,34,"P(≥1 in n) = 1 − (1 − 1/T)ⁿ")};

/* 15.5 Exam strategy */
X["15.5"]={cap:"Timed papers reward a plan: a first pass for questions that are quick and certain, a second for longer ones, and a fixed time per question. Venn diagrams and tables turn wordy reasoning problems into pictures that can be solved quickly.",
svg:C(70,100,50,"f")+L(70,100,70,60,"k thick")+L(70,100,100,112,"k thick")+[0,1,2,3,4,5,6,7,8,9,10,11].map(i=>{const a=i*Math.PI/6;return L(70+Math.sin(a)*44,100-Math.cos(a)*44,70+Math.sin(a)*50,100-Math.cos(a)*50)}).join("")+
C(205,100,42,"k")+C(255,100,42,"k")+T(185,104,"A","","middle")+T(275,104,"B","","middle")+T(230,104,"A∩B","r","middle")+T(160,186,"first pass: sure and quick","","middle")};
})();
