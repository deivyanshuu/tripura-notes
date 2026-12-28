/* Act 15: The engineer as a citizen: chapters 15.1–15.5
   Numbers: _build/curriculum/qa/act15_checks.py; QA: _build/curriculum/qa/act15.md */
NAGAR.add(15,{
prologue:`<p>Tripura is rising again. Its walls are drained, its water clean, its roads safe, its hall finished honestly. What remains is the engineer: the judgement that refuses a bribe, the knowledge that keeps up with new tools and new facts, the mathematics under every calculation, and the clear reasoning the public service examination asks for.</p>
<p>Bhagavān Viśvakarmā and Deivyanshuu sit on the ghat where they first met. "Everything we built rested on two things," He says. "Knowing how, and choosing rightly. This act is about both."</p>
<p class="small" style="margin-top:24px">ESE Paper I general studies: engineering ethics, ICT, current issues, engineering mathematics and numerical analysis, and general aptitude. Current affairs change every year; this chapter gives the framework and asks you to verify dated facts against official sources before the exam.</p>`
});

NAGAR.q(15,{
t:"What does an engineer owe the town?",short:"Ethics and values",
sub:"Ethics, morals and values; ethical theories: consequentialist, duty-based, virtue, rights; professional codes; responsibilities: safety, honesty, conflicts of interest, whistle-blowing; case studies; thinkers; contemporary issues",
builds:`<a href="#act14-q6">14.6 Contracts</a>, <a href="#act14-q9">14.9 Land</a>`,leads:`Finale`,
walk:{place:"The site office at dusk",sk:"register",why:["corruption"],sees:"On the site office table, an unaddressed envelope sits on top of a delivery challan for a batch of steel that failed its test. Everyone in the town knows what it is for."},
talk:[
["n","An envelope on a desk, a failed test certificate beneath it."],
["d","If I sign, the steel goes in and no one will know for twenty years."],
["v","Twenty years is when the balcony falls (8.4), or the market column bursts (8.5). Every failure we walked past in this town began with a signature like this one. An engineer's first duty is to the safety of the public, above the employer, above the contractor, above oneself."],
["d","Then I return the envelope and the steel."],
["v","And write down why. That record protects you, and the next engineer."]],
feeling:`<p>Ethics asks what we ought to do. Engineering ethics applies that question to the power engineers hold over public safety, money and the environment. Theories give different lenses: consequences (utilitarianism), duties and rights (Kant, rights theory), character (virtue). Professional codes condense them: hold paramount the safety, health and welfare of the public; be honest; avoid conflicts of interest; act within competence; report wrongdoing through proper channels.</p>`,
voice:{who:"The envelope speaks",text:`<p>I am small and quiet and I promise that no one will know. I have built half the failures in this town. Return me.</p>`},
theory:`<h4>Concepts</h4>
<p>Ethics (reasoned principles), morals (personal and social beliefs), values (what we hold important: integrity, honesty, courage, compassion). Socialisation by family, school and society shapes values.</p>
<h4>Theories</h4>
<ul class="plain"><li>Utilitarianism (Bentham, Mill): greatest good for the greatest number; act and rule forms; cost–benefit analysis.</li>
<li>Deontology (Kant): duty, universalisability, persons as ends.</li>
<li>Rights ethics (Locke): respect basic rights.</li>
<li>Virtue ethics (Aristotle): good character, the mean between extremes.</li>
<li>Indian thought: dharma, niṣkāma karma (Bhagavad Gītā), Gandhian ethics (means as important as ends; trusteeship).</li></ul>
<h4>Professional responsibility</h4>
<p>Codes of ethics (engineering institutions); paramountcy of public safety; honesty in reports and testing; conflicts of interest and gifts; confidentiality and its limits; whistle-blowing (internal first, then external when necessary, with documented evidence); informed consent and risk communication; environmental responsibility; case studies (bridge, dam, building and industrial disasters: failure investigations as teachers).</p>
<h4>Contemporary issues</h4>
<p>Corruption and transparency (RTI, e-procurement), sustainability, technology and privacy, AI and automation, gender and inclusion at work, globalisation.</p>
<p class="trap"><b>Exam traps.</b> Professional codes put public safety first, above employer loyalty. Whistle-blowing is justified after internal channels fail and when harm is serious and evidence is documented.</p>`,
solved:[],
apply:`<div class="apply">
<p><span class="tag rec">Good practice</span>Document test results and decisions; refuse gifts linked to approvals; disclose conflicts; escalate safety concerns in writing.</p>
<p><span class="tag acad">Academic simplification</span>Real dilemmas mix theories; the codes are a practical synthesis.</p></div>`,
code:[],
stops:`The envelope cannot "promise"; the person who leaves it relies on the engineer's silence. Ethics is the decision not to give it.`,
practice:[
{level:"basic",q:"An engineer's paramount obligation under professional codes is to:",o:["The employer","The client","Public safety, health and welfare","Personal profit"],a:2,w:"First canon."},
{level:"basic",q:"'Act only according to that maxim which you can will as a universal law' is associated with:",o:["Mill","Kant","Aristotle","Bentham"],a:1,w:"Categorical imperative."},
{level:"pre",q:"Utilitarianism judges actions by:",o:["Intentions","Consequences for overall welfare","Duties","Character"],a:1,w:"Greatest good."},
{level:"pre",q:"Whistle-blowing is most justified when:",o:["There is a personal grudge","Serious harm is likely, internal channels have failed and evidence is documented","Any minor rule is broken","Publicity is desired"],a:1,w:"Conditions."},
{level:"pre",q:"Virtue ethics focuses on:",o:["Rules","Consequences","Character and practical wisdom","Contracts"],a:2,w:"Aristotle."},
{level:"main",ar:true,q:"Assertion (A): Accepting a gift from a contractor whose work one certifies is unethical even if no favour follows. Reason (R): It creates a conflict of interest that undermines trust in the engineer's judgement.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"Appearance matters."}],
remember:["Public safety paramount.","Utilitarian, deontological, rights, virtue; Indian: dharma, niṣkāma karma, Gandhi.","Honesty, competence, conflicts, confidentiality.","Whistle-blowing: internal first, documented, serious harm.","Failures as case studies."],
formulas:[],
sources:["PW; Engineering Ethics (class notes, practice sheet)"]
});

NAGAR.q(15,{
t:"How can a building permit take a day instead of a year?",short:"Information and communication technology",
sub:"Networks and the internet; wireless and cellular; computing: cloud, big data, IoT, AI; cyber security; e-governance and Digital India; ICT in education; ICT in construction: BIM, GIS, sensors",
builds:`<a href="#act2-q7">2.7 GIS, GNSS</a>, <a href="#act14-q11">14.11 BIM</a>`,leads:`Finale`,
walk:{place:"The municipal permit office",sk:"register",why:["corruption","poor planning"],sees:"In the municipal office, building-permit files stand in towers; applicants wait for months and pay 'speed money'. A new online portal on the wall poster promises approvals with fixed timelines and tracking."},
talk:[
["n","Files to the ceiling; a poster of a phone with a tick on it."],
["d","Can a computer stop corruption?"],
["v","It removes the dark corners where corruption lives: every application time-stamped, every step visible, every fee paid online, every drawing checked against rules automatically. People still decide; but they decide in the light."],
["d","And in construction itself?"],
["v","Models that know their quantities, sensors that report a bridge's strain, maps of every pipe."]],
feeling:`<p>ICT connects people and machines: networks carry data, computing stores and processes it, and applications turn it into services. In government it brings transparency (e-governance); in engineering it brings coordinated models (BIM), spatial data (GIS), monitoring (sensors and IoT) and analysis (data and AI).</p>`,
voice:{who:"The file tower speaks",text:`<p>I grew taller every year, and each layer hid a waiting family. Put me online, and let each step see daylight.</p>`},
theory:`<h4>Networks</h4>
<p>OSI model (physical, data link, network, transport, session, presentation, application) and TCP/IP; LAN, MAN, WAN; topologies; devices (hub, switch, router, gateway); IP addressing; wireless (Wi-Fi), cellular generations (2G to 5G), satellite communication.</p>
<h4>Computing</h4>
<p>Cloud (IaaS, PaaS, SaaS; public, private, hybrid), big data (volume, velocity, variety), IoT, artificial intelligence and machine learning (concepts), blockchain (concept). Cyber security: confidentiality, integrity, availability; malware, phishing, firewalls, encryption.</p>
<h4>E-governance and education</h4>
<p>E-governance models (G2C, G2B, G2G); India's programmes such as Digital India, the National e-Governance Plan, online building permission systems, e-procurement (14.6); ICT-based education (MOOCs, SWAYAM). Programme names and figures change: check official sources.</p>
<h4>ICT in civil engineering</h4>
<p>BIM (14.11), GIS and remote sensing (2.7), structural health monitoring with sensors, smart water meters and SCADA (12.4), intelligent transport systems (13.6), drones for survey and inspection.</p>
<p class="trap"><b>Exam traps.</b> Routers work at the network layer, switches at the data link layer. SaaS delivers applications; IaaS delivers infrastructure.</p>`,
solved:[],
apply:`<div class="apply">
<p><span class="tag rec">Good practice</span>Online permits with published timelines; open data on public works; cyber-secure control systems for utilities.</p>
<p><span class="tag acad">Academic simplification</span>Programme details are dated; verify current schemes.</p></div>`,
code:[],
stops:`Software does not end corruption by itself; it reduces discretion and makes delays visible, which changes incentives.`,
practice:[
{level:"basic",q:"The OSI layer responsible for routing:",o:["Data link","Network","Transport","Session"],a:1,w:"Layer 3."},
{level:"basic",q:"Gmail-type services are examples of:",o:["IaaS","PaaS","SaaS","On-premise"],a:2,w:"Software as a service."},
{level:"pre",q:"IoT refers to:",o:["Internet of Things: networked sensors and devices","Internal office technology","Input–output terminals","Integrated optical transmission"],a:0,w:"Devices online."},
{level:"pre",q:"The CIA triad in security stands for:",o:["Control, inspection, audit","Confidentiality, integrity, availability","Cloud, internet, access","Code, identity, authentication"],a:1,w:"Security goals."},
{level:"pre",q:"G2C in e-governance means:",o:["Government to citizen services","Government to company","Group to cloud","Gateway to cloud"],a:0,w:"Citizen services."},
{level:"main",ar:true,q:"Assertion (A): Online building permission systems reduce opportunities for corruption. Reason (R): They time-stamp applications and make processing steps visible.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"Transparency."}],
remember:["OSI 7 layers; TCP/IP.","Cloud: IaaS, PaaS, SaaS.","IoT, big data, AI (concepts).","Security: CIA triad.","E-governance G2C/G2B/G2G; BIM, GIS, sensors."],
formulas:[],
sources:["PW; ICT (practice sheet, class notes); scheme details dated"]
});

NAGAR.q(15,{
t:"What is happening beyond Tripura?",short:"Current issues of national and international importance",
sub:"Social, economic and industrial development; infrastructure programmes; environment, energy and climate reports; science and technology; how to study and verify current affairs",
builds:`<a href="#act12-q11">12.11 Climate</a>, <a href="#act13-q1">13.1 Road programmes</a>`,leads:`<a href="#act15-q10">15.10 Current affairs, cards</a>`,
walk:{place:"The reading room at the ghat",sk:"ghat",why:["poor planning"],sees:"In the little reading room at the ghat, newspapers lie unread in a pile. The town once lost a grant because nobody knew a national scheme had opened for exactly its kind of drainage project."},
talk:[
["n","A pile of newspapers, yellowing."],
["d","The world moves fast. How do I keep up without drowning?"],
["v","Read for structure, not for headlines: what problem a programme addresses, which ministry runs it, what it funds, what it has achieved, and when the figure was true. And always check the date and the official source."],
["d","Facts expire."],
["v","So note when each one was true."]],
feeling:`<p>Current issues for the engineering services cover development programmes (infrastructure, housing, water, sanitation, energy, transport), the economy, the environment and climate, and science and technology. Facts change every year; what lasts is the structure of each issue and the habit of verifying from official sources.</p>`,
voice:{who:"The unread newspaper speaks",text:`<p>I told the town about the scheme it needed, and nobody read me. Read me with a pencil, write the date beside each number, and check it before you rely on it.</p>`},
theory:`<h4>How to study</h4>
<ul class="plain"><li>For each programme: objective, ministry, coverage, funding pattern, targets and achievements (with the date of the figure), and its engineering content.</li>
<li>Sources: government press releases, ministry annual reports, Economic Survey, Union Budget documents, official portals; international reports (IPCC, UNEP) for environment.</li>
<li>Typical themes: infrastructure corridors and highways (13.1), railways and freight corridors (13.8), urban missions (water supply, sewerage, housing, smart cities), rural water and sanitation, renewable energy targets, disaster risk reduction, climate commitments (12.11), space and digital initiatives (15.2).</li></ul>
<p class="trap"><b>Exam traps.</b> Programme names, targets and dates change; questions often test the latest version. Never rely on an undated figure.</p>`,
solved:[],
apply:`<div class="apply">
<p><span class="tag rec">Good practice</span>Maintain a dated notebook of schemes and figures; refresh before each exam cycle from official sources.</p>
<p><span class="tag acad">Academic simplification</span>No specific current facts are stated in this chapter, deliberately: they would date. The PW current-affairs sheets are the practice source; verify each item.</p></div>`,
code:[],
stops:`Facts do not "expire" on their own; programmes are revised, and an old figure becomes wrong without warning. Dating each fact is the defence.`,
practice:[
{level:"basic",q:"The most reliable source for a government scheme's current target is:",o:["A social media post","The ministry's official release or portal","An old textbook","A rumour"],a:1,w:"Primary source."},
{level:"basic",q:"The IPCC publishes:",o:["Building codes","Assessment reports on climate change","Railway timetables","Tax rules"],a:1,w:"Science assessments."},
{level:"pre",q:"The Economic Survey of India is presented:",o:["Every five years","Annually, before the Union Budget","Monthly","Only in election years"],a:1,w:"By the Finance Ministry."},
{level:"pre",q:"When studying a programme, the most important habit is to:",o:["Memorise slogans","Record figures with their dates and sources","Ignore numbers","Read headlines only"],a:1,w:"Verification."},
{level:"pre",q:"Which is an engineering-relevant current theme?",o:["Fashion trends","Infrastructure and urban missions","Celebrity news","Sports scores"],a:1,w:"ESE syllabus."},
{level:"main",ar:true,q:"Assertion (A): Current-affairs notes should record the date of each figure. Reason (R): Targets and achievements of programmes are revised frequently.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"Facts age."}],
remember:["Structure each issue: objective, ministry, funding, targets, date.","Official sources: PIB, ministries, Economic Survey, Budget.","International: IPCC, UNEP.","Themes: infrastructure, water, sanitation, energy, climate, digital.","Verify every dated fact before the exam."],
formulas:[],
sources:["PW; Current Affairs practice sheets (dated; verify)"]
});

NAGAR.q(15,{
t:"What mathematics was under every calculation?",short:"Engineering mathematics and numerical methods",
sub:"Linear algebra; calculus; vector calculus; differential equations; complex analysis; Laplace transforms and Fourier series; probability and statistics; numerical methods: roots, linear systems, integration, ODEs",
builds:`Every act`,leads:`Finale`,
walk:{place:"The ghat steps, a slate in hand",sk:"ghat",why:["poor engineering"],sees:"On the ghat steps, Deivyanshuu reviews the act notes and finds the same mathematics everywhere: equilibrium as linear equations (Act 1), deflection as integration (5.10), stiffness as matrices (6.6), vibration as differential equations (1.9), flood frequency as probability (11.4), and backwater as numerical steps (10.9)."},
talk:[
["n","A slate covered in symbols borrowed from every act."],
["d","It is all the same mathematics."],
["v","Engineering is applied mathematics with consequences. Matrices for structures, integrals for areas and deflections, differential equations for vibration and flow, probability for floods and strength, and numerical methods when the equations will not solve by hand."],
["d","Then mathematics is the town's foundation, under the foundations."],
["v","Let's sharpen the tools."]],
feeling:`<p>The mathematics of the engineering services exam is the toolkit beneath every chapter. Where a closed-form answer exists, calculus and algebra give it; where it does not, numerical methods approach it step by step with known error.</p>`,
voice:{who:"The slate speaks",text:`<p>I have held the sums of fifteen acts. The same few ideas carried them all: balance, change, accumulation and chance. Learn those well.</p>`},
theory:`<h4>Linear algebra</h4>
<p>Matrix operations, determinants, rank, consistency of linear systems (rank of A and [A|b]), eigenvalues and eigenvectors (det(A − λI) = 0; trace = Σλ, det = Πλ), Cayley–Hamilton theorem, symmetric and orthogonal matrices.</p>
<h4>Calculus and vectors</h4>
<p>Limits, continuity, differentiability; mean value theorems; maxima and minima (f′ = 0, f″ sign; Lagrange multipliers); definite integrals, areas and volumes; multiple integrals; gradient, divergence, curl; Green's, Stokes' and Gauss' theorems.</p>
<h4>Differential equations, transforms, complex analysis</h4>
<p>First-order (separable, linear, exact), higher-order linear with constant coefficients, Cauchy–Euler; PDEs (heat, wave, Laplace) basics. Laplace transforms (L{e<sup>at</sup>} = 1/(s − a); derivatives become algebra), Fourier series. Analytic functions, Cauchy–Riemann equations, Cauchy's integral theorem, residues.</p>
<h4>Probability and statistics</h4>
<p>Probability rules, Bayes' theorem; distributions: binomial, Poisson, normal, exponential; mean, variance; correlation and regression.</p>
<h4>Numerical methods</h4>
<p>Roots: bisection, regula falsi, Newton–Raphson (x<sub>n+1</sub> = x<sub>n</sub> − f/f′; quadratic convergence); linear systems: Gauss elimination, Jacobi, Gauss–Seidel; integration: trapezoidal (error O(h²)), Simpson's 1/3 (O(h⁴)); ODEs: Euler, modified Euler, Runge–Kutta (4th order).</p>
<p class="trap"><b>Exam traps.</b> Simpson's 1/3 rule needs an even number of intervals. Newton–Raphson can fail where f′ ≈ 0. Gauss–Seidel converges for diagonally dominant systems.</p>`,
solved:[
{t:"Six tools, one example each",level:"main",given:"(a) Eigenvalues of [[2, 1], [1, 2]]. (b) Root of x³ − 2x − 5 = 0 from x<sub>0</sub> = 2 (Newton–Raphson). (c) ∫<sub>0</sub>¹ eˣ dx by Simpson with two intervals. (d) y′ = y, y(0) = 1: one step h = 0.1 by Euler and RK4. (e) 4x + y = 9, x + 3y = 7 by Gauss–Seidel from (0, 0), two iterations. (f) Probability of exactly 2 defectives in 10 when p = 0.1; Poisson P(0) for λ = 2; Φ(1.65).",req:"As stated.",assume:"Standard methods.",eq:"(a) det(A − λI) = 0<br>(b) x<sub>n+1</sub> = x<sub>n</sub> − f(x<sub>n</sub>)/f′(x<sub>n</sub>)<br>(c) Simpson: (h/3)(y<sub>0</sub> + 4y<sub>1</sub> + y<sub>2</sub>), h = 0.5<br>(d) Euler: y + h f(x, y); RK4: y + (k<sub>1</sub> + 2k<sub>2</sub> + 2k<sub>3</sub> + k<sub>4</sub>)/6<br>(e) x = (9 − y)/4, y = (7 − x)/3, always with the newest values<br>(f) binomial <sup>n</sup>C<sub>r</sub> p<sup>r</sup>(1 − p)<sup>n − r</sup>, Poisson e<sup>−λ</sup>λ<sup>r</sup>/r!",rows:[["(a)","λ² − 4λ + 3 = 0","3 and 1"],["(b)","x<sub>1</sub> = 2 − (−1)/10 = 2.1; x<sub>2</sub> = 2.1 − 0.061/11.23","root ≈ 2.0946"],["(c)","(0.5/3)(1 + 4e<sup>0.5</sup> + e)","1.71886 (exact 1.71828)"],["(d)","Euler 1 + 0.1 × 1 = 1.1; RK4: 1 + (0.1 + 2 × 0.105 + 2 × 0.10525 + 0.110525)/6 = 1.105171","exact 1.105171"],["(e)","x = 9/4 = 2.25, y = (7 − 2.25)/3 = 1.583; x = (9 − 1.583)/4 = 1.854, y = (7 − 1.854)/3 = 1.715","exact (1.818, 1.727)"],["(f)","45 × 0.1² × 0.9⁸; e<sup>−2</sup>; Φ(1.65) from the table","0.194; 0.135; 0.950"]],answer:"As tabulated.",meaning:"RK4 matches the exact answer to six figures in one step; Euler is off in the third.",mistakes:"(c) using an odd number of intervals with Simpson."}],
apply:`<div class="apply">
<p><span class="tag rec">Good practice</span>Check numerical results by a second method or by refining the step; know each method's error order.</p>
<p><span class="tag acad">Academic simplification</span>Examples are small enough to do by hand.</p></div>`,
code:[],
stops:`The slate does not "hold" anything; the mathematics is ours, and its reliability depends on using each method within its conditions.`,
practice:[
{level:"basic",q:"The sum of eigenvalues of a matrix equals its:",o:["Determinant","Trace","Rank","Inverse"],a:1,w:"Σλ = trace."},
{level:"basic",q:"Laplace transform of e<sup>at</sup>:",o:["1/(s + a)","1/(s − a)","a/s","s/(s − a)"],a:1,w:"For s > a."},
{level:"pre",q:"Newton–Raphson converges:",o:["Linearly","Quadratically near a simple root","Never","Only for polynomials"],a:1,w:"Order 2."},
{level:"pre",q:"Simpson's 1/3 rule requires the number of intervals to be:",o:["Odd","Even","Prime","Any"],a:1,w:"Pairs of intervals."},
{level:"pre",q:"For a Poisson distribution, mean and variance are:",o:["Equal","Mean > variance","Mean < variance","Unrelated"],a:0,w:"Both λ."},
{level:"main",ar:true,q:"Assertion (A): Gauss–Seidel iteration converges for the system 4x + y = 9, x + 3y = 7. Reason (R): The coefficient matrix is diagonally dominant.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"Sufficient condition."}],
remember:["Σλ = trace, Πλ = det; Cayley–Hamilton.","Green, Stokes, Gauss.","L{e^at} = 1/(s − a).","Binomial, Poisson (mean = variance = λ), normal.","NR quadratic; Simpson needs even n; RK4."],
formulas:[["Newton–Raphson","x_{n+1} = x_n − f(x_n)/f′(x_n)"],["Simpson 1/3","(h/3)[y_0 + 4Σ odd + 2Σ even + y_n]"],["RK4","y + (h/6)(k_1 + 2 k_2 + 2 k_3 + k_4)"],["Binomial","nCr p^r q^(n−r)"]],
sources:["PW; Engineering Mathematics (class notes, DPP)","Numbers in qa/act15_checks.py"]
});

NAGAR.q(15,{
t:"How clearly can you think under the clock?",short:"Reasoning and aptitude",
sub:"Analytical reasoning: arrangements, relations, coding, directions, Venn diagrams; quantitative aptitude: percentages, ratios, time and work, speed and distance, number systems, counting, data interpretation; spatial aptitude; verbal ability",
builds:`<a href="#act15-q4">15.4</a>`,leads:`<a href="#act15-q6">15.6 Everyday numbers</a>`,
walk:{place:"The examination hall",sk:"school",why:["poor planning"],sees:"In the school's examination hall, desks stand in rows for the coming public service examination. Deivyanshuu sits at one, a watch beside the paper."},
talk:[
["n","An empty exam hall; a watch ticks on a desk."],
["d","The engineering I know. The puzzles under time frighten me."],
["v","They test the same habits as engineering: read carefully, define what is asked, choose the shortest correct method, check the answer against common sense. Practice makes the patterns familiar."],
["d","Then I practise until the clock is a friend."],
["v","And sleep well the night before."]],
feeling:`<p>General aptitude tests clear, fast reasoning: logical relations, arithmetic in context, spatial visualisation and language. Most questions reward recognising a standard pattern and avoiding traps of careless reading.</p>`,
voice:{who:"The watch speaks",text:`<p>I tick the same for everyone. Spend me first on the questions you know, return to the hard ones, and never let one question take three of my minutes.</p>`},
theory:`<h4>Quantitative</h4>
<ul class="plain"><li>Percentages: successive change a % then b %: (a + b + ab/100) %.</li>
<li>Time and work: rates add (1/A + 1/B); pipes and cisterns.</li>
<li>Speed: average speed over equal distances 2xy/(x + y); trains passing poles (own length) and platforms (sum of lengths); relative speed.</li>
<li>Ratios, averages, mixtures (alligation); simple and compound interest (14.8); number system (divisibility, HCF, LCM, remainders); permutations and combinations; probability (15.4); data interpretation (tables, charts).</li></ul>
<h4>Analytical and spatial</h4>
<p>Seating and ordering arrangements, blood relations, coding–decoding, directions, syllogisms, Venn diagrams, series; mirror and water images, paper folding, cube faces.</p>
<h4>Verbal</h4>
<p>Grammar (agreement, tenses, articles, prepositions), vocabulary (synonyms, antonyms, idioms), sentence completion, reading comprehension.</p>
<p class="trap"><b>Exam traps.</b> Average speed is not the arithmetic mean of speeds. +20 % then −20 % is a 4 % loss, not zero.</p>`,
solved:[
{t:"Five quick problems",level:"main",given:"(a) A finishes a job in 10 days, B in 15. (b) A 150 m train at 54 km/h passes a pole. (c) A price rises 20 % then falls 20 %. (d) Equal distances at 40 and 60 km/h. (e) Arrangements of 5 people in a row; committees of 3 from 7.",req:"(a) Days together; (b) time; (c) net change; (d) average speed; (e) counts.",assume:"Standard.",eq:"(a) work of one day adds: 1/a + 1/b<br>(b) time = distance/speed<br>(c) factors multiply<br>(d) same distance: average speed = 2xy/(x + y)<br>(e) order: n!, choice: nCr = n!/[r!(n − r)!]",rows:[["(a)","1/(1/10 + 1/15)","6 days"],["(b)","150/15 m/s","10 s"],["(c)","1.2 × 0.8 − 1","−4 %"],["(d)","2 × 40 × 60/100","48 km/h"],["(e)","5 × 4 × 3 × 2 × 1; 7 × 6 × 5/(3 × 2 × 1)","120; 35"]],answer:"6 days; 10 s; −4 %; 48 km/h; 120 and 35.",meaning:"Each has a one-line method; the trap is a careless average.",mistakes:"(d) answering 50 km/h."}],
apply:`<div class="apply">
<p><span class="tag rec">Good practice</span>Timed practice sets; an error log of traps you fall into; reading habit for verbal ability.</p>
<p><span class="tag acad">Academic simplification</span>Exam-level problems; the reasoning habits are those of engineering.</p></div>`,
code:[],
stops:`The watch does not "spend" itself; time allocation is a strategy you set before the paper.`,
practice:[
{level:"basic",q:"Successive changes of +10 % and +10 % give:",o:["20 %","21 %","19 %","22 %"],a:1,w:"10 + 10 + 1."},
{level:"basic",q:"A train 200 m long at 72 km/h passes a 300 m platform in:",o:["10 s","15 s","25 s","30 s"],a:2,w:"500/20."},
{level:"pre",q:"Pipes fill a tank in 6 h and 3 h; together:",o:["2 h","4.5 h","9 h","1.5 h"],a:0,w:"1/6 + 1/3 = 1/2."},
{level:"pre",q:"Number of ways to choose 2 from 6:",o:["12","15","30","36"],a:1,w:"⁶C₂."},
{level:"pre",q:"Facing north, turn right, then right again, then left: now facing:",o:["North","South","East","West"],a:2,w:"N → E → S → E."},
{level:"main",ar:true,q:"Assertion (A): The average speed for a round trip at 30 and 60 km/h is 40 km/h. Reason (R): Average speed over equal distances is the harmonic mean of the speeds.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"2 × 30 × 60/90."}],
remember:["Successive %: a + b + ab/100.","Work rates add.","Equal-distance average: 2xy/(x + y).","Trains: own length (pole), sum of lengths (platform).","n!, nCr; read carefully."],
formulas:[["Successive change","a + b + ab/100"],["Average speed","2xy/(x + y)"],["Combinations","nCr = n!/[r!(n − r)!]"]],
relief:"The hall is empty again. On the last desk lies the sheet with the trial exam, and beside the wrong answers stands, in small writing, what was read over.",
sources:["PW; General Aptitude, Verbal Aptitude (class notes, DPP)","Numbers in qa/act15_checks.py"]
});

NAGAR.q(15,{
t:"How much, how many, what day?",short:"Everyday numbers",
sub:"Calendars and clocks; averages; percentages; profit and loss; mixtures; number system and remainders",
builds:`<a href="#act15-q5">15.5 Reasoning and aptitude</a>`,leads:`<a href="#act15-q7">15.7 Work, travel, charts</a>`,
walk:{place:"The market",plain:true,why:["corruption"],sees:"Between the stalls hangs a clock that's always wrong. The cloth dealer's metre is a little short, and the milk is a little thin. The buyers feel it, but nobody can say by how much."},
theory:`<p>This part is for looking things up.</p>
<h4>Odd days</h4>
<ul class="plain"><li>Normal year 1, leap year 2. 100 years 5, 200 years 3, 300 years 1, 400 years 0.</li>
<li>Months, days over whole weeks: January 3, February 0 or 1, March 3, April 2, May 3, June 2, July 3, August 3, September 2, October 3, November 2, December 3.</li>
<li>The last day of a century is never a Tuesday, a Thursday or a Saturday.</li></ul>
<h4>Clock</h4>
<ul class="plain"><li>Angle: 30H − 5.5M. After 180° take it away from 360°.</li>
<li>Together or opposite: 22 times a day each. Right angle: 44 times.</li></ul>
<h4>Numbers</h4>
<ul class="plain"><li>5 as a factor of n!: n/5 + n/25 + n/125 and so on, whole parts only.</li>
<li>Last digits repeat after at most four powers. Divide the power by 4. If nothing is left, take the fourth of the circle.</li>
<li>Greatest common divisor × least common multiple = product of the two numbers.</li></ul>
<p class="trap"><b>Exam traps.</b> 1900 wasn't a leap year. Profit is per cent of the cost, discount of the label. "20 % dearer" and "20 % cheaper" don't cancel. The average of two averages is only right if both groups have the same size.</p>`,
solved:[
{t:"The milkman",level:"main",given:"He pays Rs 72 for a litre of milk and sells at only Rs 60. But he pours 200 ml of water into each litre of milk, and his litre jug holds only 800 ml.",req:"Profit in per cent",assume:"All of it is sold.",eq:"profit = (what he gets − what he paid)/what he paid",rows:[["Out of 1 litre of milk","1000 + 200","1200 ml"],["Jugs sold","1200/800","1.5"],["He gets","1.5 × 60","Rs 90"],["Profit","(90 − 72)/72","25 %"]],answer:"25 % profit.",meaning:"He seems to lose 12 rupees on each litre and still earns.",mistakes:"Comparing 60 with 72."}],
apply:`<div class="apply">
<p><span class="tag rec">Good practice</span>On the site, too, turn every "per cent extra" of the contract into a factor and write down of what it's taken.</p>
<p><span class="tag acad">Academic simplification</span>Real dealers have rent, waste and taxes. In the exam only buying and selling count.</p></div>`,
code:[],
stops:`Scales don't "know" anything. They compare two weights, and only as well as they're looked after.`,
practice:[
{level:"basic",q:"What's the angle between the hands at 4:40?",o:["80°","90°","100°","120°"],a:2,w:"120 − 5.5 × 40 = −100."},
{level:"basic",q:"A price rises by 20 % and then falls by 20 %. In the end it is",o:["as before","4 % lower","4 % higher","2 % lower"],a:1,w:"1.2 × 0.8 = 0.96."},
{level:"pre",q:"Rice at 48 and at 60 rupees is mixed to sell at 52. In which ratio?",o:["1 : 2","2 : 1","3 : 2","4 : 3"],a:1,w:"(60 − 52) : (52 − 48) = 8 : 4."},
{level:"pre",q:"How many zeros stand at the end of 50!?",o:["10","11","12","14"],a:2,w:"50/5 + 50/25 = 10 + 2."},
{level:"pre",q:"By how much must a dealer raise the label above the cost, so that he still gains 20 % after 25 % discount?",o:["45 %","50 %","60 %","75 %"],a:2,w:"1.2/0.75 = 1.6."},
{level:"main",ar:true,q:"Assertion (A): When a 56-year-old teacher joins 20 children with an average age of 14, the average becomes 16. Reason (R): An average is the sum divided by the number.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"(280 + 56)/21 = 16."}],
remember:["Odd days: year 1, leap year 2; centuries 5, 3, 1, 0.","Angle = 30H − 5.5M.","Average → sum. Per cent → factor.","Label × (1 − discount) = cost × (1 + profit).","Mix crosswise.","Last digits: circle of four. Zeros of n!: count the fives.","\"To be sure\": the worst luck, plus one."],
formulas:[["Two changes in a row","a + b + ab/100"],["Clock","30H − 5.5M"],["Mixture","cheap : dear = (dear − mean) : (mean − cheap)"],["Label and cost","label = cost × (1 + profit)/(1 − discount)"]],
relief:"A tested metre and a set of stamped weights hang at the entrance of the market. Anybody may check. The clock is still wrong.",
sources:["PW; General Aptitude (class notes, DPP 1 to 5)","All results recalculated in tools/build_cls.py"]
});

NAGAR.q(15,{
t:"When will they meet?",short:"Work, travel, charts",
sub:"Time and work; pipes; speed and distance; trains, boats, races; counting; areas and volumes; data interpretation",
builds:`<a href="#act15-q6">15.6 Everyday numbers</a>`,leads:`<a href="#act15-q8">15.8 Order, cubes, pictures</a>`,
walk:{place:"The ferry landing",plain:true,why:["poor planning"],sees:"Two boats wait for each other because nobody worked out the timetable. The crew with the bricks has too many people in the morning and too few in the afternoon."},
theory:`<p>This part is for looking things up.</p>
<h4>Work</h4>
<ul class="plain"><li>Size of the work = least common multiple of the days. Share of each = work/days. Pay in the ratio of the work done.</li>
<li>Same work: men × days × hours stays the same.</li></ul>
<h4>Travel</h4>
<ul class="plain"><li>Same distance: 2xy/(x + y). Same time: (x + y)/2.</li>
<li>Late and early: d(1/slow − 1/fast) = the whole difference in time.</li>
<li>Boat: down = b + r, up = b − r.</li>
<li>Round track of length L: meet after L/(u + v), or L/(u − v) in the same direction.</li></ul>
<h4>Counting</h4>
<ul class="plain"><li>In order: n!/(n − r)!. Without order: n!/(r!(n − r)!).</li>
<li>Squares on a board with n × n fields: n(n + 1)(2n + 1)/6.</li></ul>
<p class="trap"><b>Exam traps.</b> A train on a platform covers both lengths. In races don't add the leads. A first digit can't be zero. Minutes and hours in one sum give nonsense.</p>`,
solved:[
{t:"Late once, early once",level:"main",given:"At 60 km/h a driver comes 10 min late, at 80 km/h 5 min early.",req:"Distance, and the speed that's just right",assume:"Constant speeds, same start",eq:"d/60 − d/80 = 15/60",rows:[["Difference","1/60 − 1/80","1/240 h per km"],["Distance","15/60 × 240","60 km"],["Time at 60","60/60 = 60 min, 10 too many","50 min"],["Right speed","60/(50/60)","72 km/h"]],answer:"60 km; 72 km/h.",meaning:"The right speed isn't the middle of the two, 70.",mistakes:"Taking 5 minutes as the difference instead of 15."}],
apply:`<div class="apply">
<p><span class="tag rec">Good practice</span>Counting worker-hours is just what you do in 14.4 when you plan crews and machines.</p>
<p><span class="tag acad">Academic simplification</span>Twice as many people aren't really twice as fast. They stand in each other's way.</p></div>`,
code:[],
stops:`A river doesn't "help". Its water moves, and the boat moves with the water.`,
practice:[
{level:"basic",q:"One needs 10 days, the other 20. They take turns by the day, the faster one begins. How long does it take?",o:["6.67 days","13 days","13.5 days","15 days"],a:1,w:"After 12 days 18 of 20 parts are done, the faster one does 2 on day 13."},
{level:"basic",q:"A thief drives 80 km/h, the police 170 km/h, 800 m behind. When do they catch the thief?",o:["16 s","32 s","36 s","45 s"],a:1,w:"800 m at 25 m/s."},
{level:"pre",q:"A boat makes 18 km/h down the river and 10 up. In still water it makes",o:["8 km/h","12.9 km/h","14 km/h","28 km/h"],a:2,w:"(18 + 10)/2."},
{level:"pre",q:"How many three-digit numbers have three different digits?",o:["504","648","720","900"],a:1,w:"9 × 9 × 8."},
{level:"pre",q:"Over 1000 m, A beats B by 100 m and B beats C by 50 m. By how much does A beat C?",o:["140 m","145 m","150 m","155 m"],a:1,w:"0.9 × 0.95 = 0.855."},
{level:"main",ar:true,q:"Assertion (A): In a pie chart of 24 000 people, a slice of 150° stands for 10 000 people. Reason (R): A slice's angle is to 360° as its number is to the whole.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"24 000 × 150/360 = 10 000."}],
remember:["Work = LCM. A leak counts as minus.","km/h × 5/18 = m/s.","Towards each other: add. Behind each other: subtract.","Still water = half of (down + up).","Races: ask where the loser stands.","Pick the picky box first."],
formulas:[["Together","ab/(a + b)"],["There and back","2xy/(x + y)"],["Meeting on a round track","L/(u ± v)"],["Parcel","(n − k + 1)! × k!"]],
relief:"A timetable is nailed to the landing. The two boats now meet in the middle of the river and greet each other with their horns.",
sources:["PW; General Aptitude (class notes, DPP 6 to 10)","All results recalculated in tools/build_cls.py"]
});

NAGAR.q(15,{
t:"Who sits beside whom?",short:"Order, cubes, pictures",
sub:"Blood relations; coding; directions; ranking and seating; puzzles; painted cubes and dice; Venn diagrams, conclusions; mirror images, folding and cutting, odd one out",
builds:`<a href="#act15-q7">15.7 Work, travel, charts</a>`,leads:`<a href="#act15-q9">15.9 English</a>`,
walk:{place:"The wedding behind the school",plain:true,why:["poor planning"],sees:"Sixty chairs stand in rows and nobody sits. Three aunts explain at the same time who's related to whom, and children play with a big die between the chairs."},
theory:`<p>This part is for looking things up.</p>
<h4>Relations</h4>
<ul class="plain"><li>The only daughter of my father: I myself (woman) or my sister (man).</li>
<li>Children of uncle and aunt: cousins. Children of brother and sister: nephew, niece. By marriage: -in-law.</li></ul>
<h4>Letters</h4>
<p>A1 B2 C3 D4 E5 F6 G7 H8 I9 J10 K11 L12 M13 N14 O15 P16 Q17 R18 S19 T20 U21 V22 W23 X24 Y25 Z26. Counterpart: 27 − number.</p>
<h4>Painted cube, n pieces along an edge (n − 1 cuts)</h4>
<ul class="plain"><li>Three sides 8, two 12(n − 2), one 6(n − 2)², none (n − 2)³.</li></ul>
<h4>Groups</h4>
<ul class="plain"><li>Exactly two = AB + BC + CA − 3ABC. Exactly one = all − none − exactly two − all three.</li></ul>
<p class="trap"><b>Exam traps.</b> A name doesn't say man or woman. "Four between them" allows two cases if they may overlap. A paper that's only folded shows both halves.</p>`,
solved:[
{t:"Three games",level:"main",given:"160 children. 65 play cricket, 70 hockey, 90 football. Cricket and hockey 30, cricket and football 40, hockey and football 35. 15 play nothing.",req:"All three; exactly one",assume:"The pairs include those who play all three.",eq:"A + B + C − (AB + BC + CA) + ABC = all − none",rows:[["Playing something","160 − 15","145"],["Sum of the three","65 + 70 + 90","225"],["Sum of the pairs","30 + 40 + 35","105"],["All three","145 − 225 + 105","25"],["Exactly two","105 − 3 × 25","30"],["Exactly one","145 − 30 − 25","90"]],answer:"25 play all three, 90 exactly one.",meaning:"Whoever plays all three is counted three times in the sum of the three and three times in the pairs.",mistakes:"Taking 105 as exactly two."}],
apply:`<div class="apply">
<p><span class="tag rec">Good practice</span>Seeing a body from its unfolded sheet is what a bar bender and a shuttering carpenter do every day.</p>
<p><span class="tag acad">Academic simplification</span>The painted cube loses nothing to the saw.</p></div>`,
code:[],
stops:`A mirror doesn't swap left and right. It swaps front and back, and we turn ourselves around in our thoughts.`,
practice:[
{level:"basic",q:"Vishal says of a girl: \"Her mother is the only daughter of my mother-in-law.\" He is the girl's",o:["uncle","brother","father","cousin"],a:2,w:"The only daughter of his mother-in-law is his wife."},
{level:"basic",q:"10 m south, 20 m west, 10 m south, 20 m north. How far from the start?",o:["10 m","20 m","40 m","60 m"],a:1,w:"North and south cancel, 20 m west are left."},
{level:"pre",q:"P is 14th from the left, Q 7th from the right, and four sit between them, P to the left of Q. How many in the row?",o:["21","23","25","27"],a:2,w:"14 + 4 + 7."},
{level:"pre",q:"A painted cube is cut into 64 equal ones. How many have just one painted side?",o:["8","16","24","32"],a:2,w:"Four in the middle of each side."},
{level:"pre",q:"Of 160 students 65 speak English, 75 Hindi, 30 neither. How many speak both?",o:["5","10","15","20"],a:1,w:"65 + 75 − 130."},
{level:"main",ar:true,q:"Assertion (A): A paper folded twice and cut through once away from the folds has four holes when it's opened. Reason (R): Each fold is a mirror and doubles what was cut.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"1 → 2 → 4."}],
remember:["Draw. Always.","Who's speaking?","Left + right − 1.","Cube: 8, 12(n − 2), 6(n − 2)², (n − 2)³.","Dice: go round from the common number.","\"Only\" decides in circles.","Unfold backwards, each fold is a mirror."],
formulas:[["Row","all = left + right − 1"],["Two groups","A + B − both + neither"],["Three groups","A + B + C − (AB + BC + CA) + ABC + none"]],
relief:"All sit. The two families have found out that they're a little related anyway, and the die has turned up under the cake.",
sources:["PW; General Aptitude, analytical and spatial (class notes, DPP)","Pictures drawn anew by tools/figs_cls15.py, all answers worked out again"]
});

NAGAR.q(15,{
t:"Which word belongs here?",short:"English",
sub:"Parts of speech; one or many; pronouns, comparisons, adverbs, prepositions; conditionals; word list; reading comprehension, sentence order, gaps",
builds:`<a href="#act15-q8">15.8 Order, cubes, pictures</a>`,leads:`<a href="#act15-q10">15.10 What changed in the world</a>`,
walk:{place:"The office of the town newspaper",plain:true,why:["poor planning"],sees:"The front page about the new bridge hangs on the wall to dry. Five mistakes are in it. Tomorrow three thousand people will read it."},
theory:`<p>This part is for looking things up. Some school rules are stricter than today's usage. In the exam follow the rule.</p>
<h4>Agreement</h4>
<ul class="plain"><li>One: each, every, either, neither, everyone, news, physics, a sum, a dish, two names for one person.</li>
<li>Many: two joined by "and", police, cattle, people, the rich, a good many.</li>
<li>Nearer one decides: either ... or, neither ... nor.</li></ul>
<h4>With "to" instead of "than"</h4>
<p>senior, junior, superior, inferior, prior, anterior, posterior, prefer, preferable.</p>
<h4>No more and most</h4>
<p>empty, perfect, complete, unique, universal, round, square, final, eternal, chief, extreme.</p>
<h4>Reading questions</h4>
<ul class="plain"><li>Only what follows from the text. Mistrust all, always, only, never.</li>
<li>First sentence: introduces a name or a subject, no "this", "they", "therefore".</li></ul>
<p class="trap"><b>Exam traps.</b> its and it's. Advice and advise. Few and a few. Hardly isn't hard. Beside isn't besides. No sooner goes with than, hardly with when.</p>`,
solved:[
{t:"One line from the front page",level:"main",given:"\"Neither the engineer nor the workers was senior than the mason, who only had slept two hours.\"",req:"Correct it",assume:"Exam rules",eq:"Look for the verb, the comparison, and where \"only\" stands",rows:[["Verb","the nearer one: the workers","were"],["Comparison","senior goes with to","senior to"],["Only","belongs to two hours","had slept only two hours"]],answer:"Neither the engineer nor the workers were senior to the mason, who had slept only two hours.",meaning:"Three mistakes, three different rules.",mistakes:"Stopping after the first one."}],
apply:`<div class="apply">
<p><span class="tag rec">Good practice</span>In a tender or a site instruction one misplaced "only" can cost money. Read the sentence as somebody who wants to misunderstand it.</p>
<p><span class="tag acad">Academic simplification</span>Language changes. Exams are a few decades behind.</p></div>`,
code:[],
stops:`A pen doesn't find mistakes. Whoever holds it has to read slowly.`,
practice:[
{level:"basic",q:"The news about the bridge ____ good.",o:["are","is","were","have been"],a:1,w:"News is one."},
{level:"basic",q:"If I ____ a bird, I would fly to Australia.",o:["am","was","were","will be"],a:2,w:"Pure wish: were."},
{level:"pre",q:"She is senior ____ me.",o:["than","to","from","over"],a:1,w:"Senior, junior, superior, inferior: to."},
{level:"pre",q:"After his operation Raja ____.",o:["hardly could walk","could hardly walk","could walk hardly","hardly walked could"],a:1,w:"After the helping verb."},
{level:"pre",q:"Somebody who speaks little is",o:["garrulous","gregarious","reticent","grandiloquent"],a:2,w:"Garrulous is the opposite."},
{level:"main",ar:true,q:"Assertion (A): In a reading question, a statement that's true in the world can still be the wrong answer. Reason (R): Only what follows from the given text is asked for.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"That's what \"can be inferred from the passage\" means."}],
remember:["Cover what stands between subject and verb.","Only: right before its word.","No will or would after if.","Senior to, prefer to.","No sooner ... than, hardly ... when.","Ten words a day, each in a sentence of your own."],
formulas:[],
relief:"The front page has five red hooks and no mistakes. In the morning it hangs at every corner, and an old man reads it aloud to the others.",
sources:["PW; Verbal Aptitude (class notes, DPP)"]
});

NAGAR.q(15,{
t:"What's in the eight boxes?",short:"Current affairs, cards",
sub:"Nature and climate reports; government programmes by ministry; constitution and law; clubs of countries, treaties, places; space; science and prizes; protected names",
builds:`<a href="#act15-q3">15.3 Current issues</a>, <a href="#act12-q12">12.12 Living things, conventions, clean energy</a>`,leads:`Finale`,
walk:{place:"The reading room at the ghat",sk:"school",plain:true,why:["poor planning"],sees:"Eight shoeboxes stand on the table, full of cards. Two years ago money for the drains was lost here because nobody read the newspaper. Now every programme has its card, and on each stands a date."},
theory:`<p>This part is for looking things up. Checked in December 2026. The class notes are from April and May 2025.</p>
<h4>What has changed since the class</h4>
<ul class="plain"><li>Rural work: since 1 July 2026 VB-G RAM G with 125 days instead of MGNREGA with 100.</li>
<li>Ramsar sites: 89 → 103. Climate performance: rank 10 → 28. Air: 5th → 6th worst, worst city Byrnihat → Loni.</li>
<li>OPEC: 12 → 11 members (UAE left on 1 May 2026). BRICS: Indonesia joined in January 2025.</li>
<li>Smart Cities Mission: closed on 31 March 2025. Angel tax: abolished from the financial year 2025-26.</li>
<li>Chandrayaan-4: 2027 → 2028. NISAR: in space since 30 July 2025.</li>
<li>Uniform civil code: Uttarakhand in January 2025, Gujarat's law in 2026.</li>
<li>Chief Justice: the 53rd, Surya Kant, since November 2025.</li>
<li>Delhi's electric vehicle policy: notified on 1 July 2026, with later dates than the draft.</li></ul>
<h4>Money words</h4>
<ul class="plain"><li>Central sector scheme: the centre pays everything. Centrally sponsored: shared, mostly 60 : 40, in the north-east and the hill states 90 : 10.</li>
<li>1 lakh = 100 000. 1 crore = 10 million = 100 lakh.</li></ul>
<p class="trap"><b>Exam traps.</b> Squad isn't Quad. The Maitree power station is at Rampal, in the district of Bagerhat. The report years and the years they describe differ by one. NITI Aayog isn't in the Constitution, the Election Commission is.</p>`,
solved:[
{t:"Forest and trees in per cent",level:"main",given:"Forest 715 343 km², trees outside the forest 112 014 km². Area of India 3 287 263 km².",req:"Each share, and what's missing to a third",assume:"Forest report 2023",eq:"share = area/3 287 263",rows:[["Forest","715 343/3 287 263","21.76 %"],["Trees outside","112 014/3 287 263","3.41 %"],["Together","827 357/3 287 263","25.17 %"],["Missing to 33 %","(0.33 − 0.2517) × 3 287 263","257 000 km²"]],answer:"25.17 %. About 257 000 km² are missing, more than the whole of Uttar Pradesh.",meaning:"The report also counts tree plantations as forest, so real forest is less.",mistakes:"Calling the 25.17 % forest cover. That's 21.76 %."}],
apply:`<div class="apply">
<p><span class="tag rec">Good practice</span>Before you apply for money for a town, look up on the ministry's own page whether the programme is still running, who may apply, and until when.</p>
<p><span class="tag acad">Academic simplification</span>One line on a card is never the whole programme.</p></div>`,
code:[],
stops:`A card doesn't "know" anything. It repeats what somebody wrote on it on a certain day.`,
practice:[
{level:"basic",q:"How many days of work a year does the rural employment law guarantee since 1 July 2026?",o:["50","100","125","150"],a:2,w:"VB-G RAM G. Under MGNREGA it was 100."},
{level:"basic",q:"Which country is in the Quad but not in the Squad?",o:["Japan","India","Australia","USA"],a:1,w:"The Squad has the Philippines instead."},
{level:"pre",q:"A central sector scheme is paid",o:["by the centre alone","half by the states","by the states alone","by banks"],a:0,w:"PM-KISAN, for example."},
{level:"pre",q:"How many Ramsar sites did India have in December 2026?",o:["75","89","96","103"],a:3,w:"In February 2025 it was 89."},
{level:"pre",q:"Which rivers did the treaty of 1960 give to India?",o:["Indus, Jhelum, Chenab","Ravi, Beas, Sutlej","Ganga, Yamuna","Chenab, Ravi"],a:1,w:"The three eastern ones."},
{level:"main",ar:true,q:"Assertion (A): India's rank in the climate performance index should always be given with its year. Reason (R): The rank is worked out anew every year and fell from 10 to 28 in two editions.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"10th in 2025, 23rd in 2026, 28th in 2027."}],
remember:["What for, who, since when, for whom, who pays, date.","Central sector: the centre pays all.","Eastern rivers: Ravi, Beas, Sutlej.","Squad = Quad − India + Philippines.","Election Commission: 25 January 1950, Article 324.","Forest 21.76 %, with trees 25.17 %."],
formulas:[["Share of the country","area/3 287 263 km²"]],
relief:"The envelope goes back unopened, with a note in the register; permits move online; the reading room is busy in the evenings; the school's exam hall fills with candidates. At dawn, without a word, a young woman with a borrowed textbook sits on the ghat steps beside Deivyanshuu, opens it to Act 1, and begins.",
blessing:"Sarasvatī, giver of knowledge: what is learned with a clear mind serves well.",
sources:["PW; Annual Current Affairs, lectures 1 to 15, practice sheets 1 and 2","Checked in December 2026: PIB, News on AIR, IQAir, WMO, WHO, UNEP, nobelprize.org, abelprize.no, pmindia.gov.in, Permanent Court of Arbitration, press reports"]
});
