/* Act 15 · The engineer as a citizen · chapters 15.1–15.5
   Numbers: _build/curriculum/qa/act15_checks.py; QA: _build/curriculum/qa/act15.md */
NAGAR.add(15,{
prologue:`<p>Tripura is rising again. Its walls are drained, its water clean, its roads safe, its hall finished honestly. What remains is the engineer: the judgement that refuses a bribe, the knowledge that keeps up with new tools and new facts, the mathematics under every calculation, and the clear reasoning the public service examination asks for.</p>
<p>Bhagavān Viśvakarmā and Deivyanshuu sit on the ghat where they first met. "Everything we built rested on two things," He says. "Knowing how, and choosing rightly. This act is about both."</p>
<p class="small" style="margin-top:24px">ESE Paper I general studies: engineering ethics, ICT, current issues, engineering mathematics and numerical analysis, and general aptitude. Current affairs change every year; this chapter gives the framework and asks you to verify dated facts against official sources before the exam.</p>`
});

NAGAR.q(15,{
t:"What does an engineer owe the town?",short:"Ethics and values",
sub:"Ethics, morals and values · ethical theories: consequentialist, duty-based, virtue, rights · professional codes · responsibilities: safety, honesty, conflicts of interest, whistle-blowing · case studies · thinkers · contemporary issues",
builds:`<a href="#act14-q6">14.6 Contracts</a> · <a href="#act14-q9">14.9 Land</a>`,leads:`Finale`,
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
sources:["PW · Engineering Ethics (class notes, practice sheet)"]
});

NAGAR.q(15,{
t:"How can a building permit take a day instead of a year?",short:"Information and communication technology",
sub:"Networks and the internet · wireless and cellular · computing: cloud, big data, IoT, AI · cyber security · e-governance and Digital India · ICT in education · ICT in construction: BIM, GIS, sensors",
builds:`<a href="#act2-q7">2.7 GIS, GNSS</a> · <a href="#act14-q11">14.11 BIM</a>`,leads:`Finale`,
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
sources:["PW · ICT (practice sheet, class notes); scheme details dated"]
});

NAGAR.q(15,{
t:"What is happening beyond Tripura?",short:"Current issues of national and international importance",
sub:"Social, economic and industrial development · infrastructure programmes · environment, energy and climate reports · science and technology · how to study and verify current affairs",
builds:`<a href="#act12-q11">12.11 Climate</a> · <a href="#act13-q1">13.1 Road programmes</a>`,leads:`Finale`,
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
sources:["PW · Current Affairs practice sheets (dated; verify)"]
});

NAGAR.q(15,{
t:"What mathematics was under every calculation?",short:"Engineering mathematics and numerical methods",
sub:"Linear algebra · calculus · vector calculus · differential equations · complex analysis · Laplace transforms and Fourier series · probability and statistics · numerical methods: roots, linear systems, integration, ODEs",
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
{t:"Six tools, one example each",level:"main",given:"(a) Eigenvalues of [[2, 1], [1, 2]]. (b) Root of x³ − 2x − 5 = 0 from x<sub>0</sub> = 2 (Newton–Raphson). (c) ∫<sub>0</sub>¹ eˣ dx by Simpson with two intervals. (d) y′ = y, y(0) = 1: one step h = 0.1 by Euler and RK4. (e) 4x + y = 9, x + 3y = 7 by Gauss–Seidel from (0, 0), two iterations. (f) Probability of exactly 2 defectives in 10 when p = 0.1; Poisson P(0) for λ = 2; Φ(1.65).",req:"As stated.",assume:"Standard methods.",eq:"See theory",rows:[["(a)","λ² − 4λ + 3 = 0","3 and 1"],["(b)","x<sub>1</sub> = 2.1; x<sub>2</sub> = 2.0946","root ≈ 2.0946"],["(c)","(0.5/3)(1 + 4e<sup>0.5</sup> + e)","1.71886 (exact 1.71828)"],["(d)","Euler 1.1; RK4 1.105171","exact 1.105171"],["(e)","(2.25, 1.583) → (1.854, 1.715)","exact (1.818, 1.727)"],["(f)","45 × 0.01 × 0.9⁸; e<sup>−2</sup>; Φ(1.65)","0.194; 0.135; 0.950"]],answer:"As tabulated.",meaning:"RK4 matches the exact answer to six figures in one step; Euler is off in the third.",mistakes:"(c) using an odd number of intervals with Simpson."}],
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
formulas:[["Newton–Raphson","xn+1 = xn − f(xn)/f′(xn)"],["Simpson 1/3","(h/3)[y0 + 4Σodd + 2Σeven + yn]"],["RK4","y + (h/6)(k1 + 2k2 + 2k3 + k4)"],["Binomial","nCr p^r q^(n−r)"]],
sources:["PW · Engineering Mathematics (class notes, DPP)","Numbers in qa/act15_checks.py"]
});

NAGAR.q(15,{
t:"How clearly can you think under the clock?",short:"Reasoning and aptitude",
sub:"Analytical reasoning: arrangements, relations, coding, directions, Venn diagrams · quantitative aptitude: percentages, ratios, time and work, speed and distance, number systems, counting, data interpretation · spatial aptitude · verbal ability",
builds:`<a href="#act15-q4">15.4</a>`,leads:`Finale`,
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
{t:"Five quick problems",level:"main",given:"(a) A finishes a job in 10 days, B in 15. (b) A 150 m train at 54 km/h passes a pole. (c) A price rises 20 % then falls 20 %. (d) Equal distances at 40 and 60 km/h. (e) Arrangements of 5 people in a row; committees of 3 from 7.",req:"(a) Days together; (b) time; (c) net change; (d) average speed; (e) counts.",assume:"Standard.",eq:"Rates add; 2xy/(x + y); n!, ⁿCᵣ",rows:[["(a)","1/(1/10 + 1/15)","6 days"],["(b)","150/15 m/s","10 s"],["(c)","1.2 × 0.8 − 1","−4 %"],["(d)","2 × 40 × 60/100","48 km/h"],["(e)","5!; ⁷C₃","120; 35"]],answer:"6 days; 10 s; −4 %; 48 km/h; 120 and 35.",meaning:"Each has a one-line method; the trap is a careless average.",mistakes:"(d) answering 50 km/h."}],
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
relief:"The envelope goes back unopened, with a note in the register; permits move online; the reading room is busy in the evenings; the school's exam hall fills with candidates. At dawn, without a word, a young woman with a borrowed textbook sits on the ghat steps beside Deivyanshuu, opens it to Act 1, and begins.",
blessing:"Sarasvatī, giver of knowledge: what is learned with a clear mind serves well.",
sources:["PW · General Aptitude, Verbal Aptitude (class notes, DPP)","Numbers in qa/act15_checks.py"]
});
