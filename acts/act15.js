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
theory:`<p>This part is for looking things up. The lesson above puts one envelope through four questions.</p>
<h4>The words</h4>
<p>Values are what's important to somebody. Morals speak from inside. Ethics is what a group agrees on with reasons. Law is what a court can punish.</p>
<h4>The four ways ([[fourasks]])</h4>
<ul class="plain"><li>Consequences (Bentham, Mill): the greatest good for the most people.</li>
<li>Duty (Kant): act so that it could be a law for all, and never use people only as a tool.</li>
<li>Rights (Locke): what everybody may claim.</li>
<li>Virtue (Aristotle): the middle between too much and too little.</li>
<li>In India: dharma, work without looking at the fruit (niṣkāma karma), and Gandhi: the way must be as clean as the aim.</li></ul>
<h4>The engineer</h4>
<p>The order of duties is public safety, honesty, employer, own advantage. Say it at once if you have a conflict of interest. Keep secrets, but not if people are in danger. Speaking up goes step by step: write it down, your boss, the one above, and only then outside.</p>
<p class="trap"><b>Where people slip in the exam.</b> In every code the safety of the public stands above loyalty to the employer. To go outside is right only if the harm is serious, you have proof, and the way inside has failed. And amoral isn't immoral.</p>`,
solved:[
{t:"Is the weak steel cheaper?",level:"basic",given:"It saves 2 lakh. The chance that the building fails rises by 1 in 1000 each year. It should stand for 50 years, and a new one costs 300 lakh. 200 people live in it.",req:"The answer of each of the four questions.",assume:"The chance is small, so the years can simply be added up. p is the chance in a year, n the years, K the cost of a new building, D the expected damage.",eq:"D = p × n × K",
rows:[["<b>What comes of it?</b> Expected damage","0.001 per year × 50 years × 300 lakh","15 lakh against 2 lakh saved: no"],["<b>If everybody did it?</b> Of 1000 such buildings, fail in 50 years","1000 × 0.001 × 50","50: no"],["<b>Whose right?</b> People who don't know of it","200 of 200","no"],["<b>What do I become?</b> I'd sign again","the 2nd time is easier","no"]],
answer:"Four times no.",meaning:"If the first sum had come out the other way round, the other three would still say no. That's why one question isn't enough.",mistakes:"People stop after the first question, and somebody finds a sum that suits him."}],
apply:`<div class="apply">
<p><span class="tag rec">Good practice</span>Write down every test and every decision with its date. Take no gifts from anyone whose work you check. Say in writing when something isn't safe.</p>
<p><span class="tag acad">Academic simplification</span>Real cases rarely give the same answer four times. Then write down both sides and take the one that you can explain to everybody.</p></div>`,
code:[],
stops:`The envelope cannot "promise"; the person who leaves it relies on the engineer's silence. Ethics is the decision not to give it.`,
practice:[
{level:"basic",q:"An engineer's paramount obligation under professional codes is to:",o:["The employer","The client","Public safety, health and welfare","Personal profit"],a:2,w:"First canon."},
{level:"basic",q:"'Act only according to that maxim which you can will as a universal law' is associated with:",o:["Mill","Kant","Aristotle","Bentham"],a:1,w:"Categorical imperative."},
{level:"pre",q:"Utilitarianism judges actions by:",o:["Intentions","Consequences for overall welfare","Duties","Character"],a:1,w:"Greatest good."},
{level:"pre",q:"Whistle-blowing is most justified when:",o:["There is a personal grudge","Serious harm is likely, internal channels have failed and evidence is documented","Any minor rule is broken","Publicity is desired"],a:1,w:"Conditions."},
{level:"pre",q:"Virtue ethics focuses on:",o:["Rules","Consequences","Character and practical wisdom","Contracts"],a:2,w:"Aristotle."},
{level:"main",ar:true,q:"Assertion (A): Accepting a gift from a contractor whose work one certifies is unethical even if no favour follows. Reason (R): It creates a conflict of interest that undermines trust in the engineer's judgement.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"Appearance matters."}],
remember:["The safety of the people comes first, before the employer.", "Four questions: consequences, duty, rights, virtue.", "A conflict of interest: say it at once and step aside.", "Speak up inside first, with proof. Outside only if people are in danger.", "Do the work because it's yours, not for the fruit."],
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
theory:`<p>This part is for looking things up. The lesson above follows one application through the net.</p>
<h4>Nets</h4>
<ul class="plain"><li>Seven layers from below: physical, data link, network, transport, session, presentation, application. The internet itself (TCP/IP) puts them into four.</li>
<li>Bus, ring, star, mesh ([[topo152]]). A mesh of n machines needs n(n − 1)/2 cables.</li>
<li>Hub: layer 1. Switch: layer 2. Router: layer 3.</li>
<li>Address: 32 bits, the new kind 128.</li></ul>
<h4>Cloud and data</h4>
<p>You rent the bare machine (IaaS), a machine with tools (PaaS) or a finished program (SaaS). Big data: much, fast, and of all kinds. Blockchain: a list that many keep at the same time, so that nobody can change an old line unnoticed.</p>
<h4>Safety</h4>
<p>Confidentiality, integrity, availability. Encryption locks a message, a firewall guards the gate, and against a false call only your own head helps.</p>
<h4>For building</h4>
<p>The house in the computer (BIM, 14.11), maps (GIS, 2.7), sensors on bridges, water meters that report (12.4), traffic (13.6), drones, permits and tenders online (14.6).</p>
<p class="trap"><b>Where people slip in the exam.</b> The router works in layer 3, the switch in layer 2. SaaS is the finished program, IaaS the bare machine. And bits aren't bytes: divide by 8.</p>`,
solved:[
{t:"Cables, addresses and a drawing",level:"basic",given:"(a) Six computers, each joined to each. (b) Addresses of 32 bits. (c) A drawing of 100 megabytes, 40 megabits a second.",req:"(a) The cables. (b) How many addresses. (c) The time.",assume:"The line is free for you alone. n is the number of computers, M the size of the file in megabytes, v the speed in megabits a second.",eq:"N = n(n − 1)/2<br>t = 8M/v",
rows:[["<b>(a)</b> Each has 5, and each cable is counted twice","6 × 5/2","15 cables"],["<b>(b)</b> Each bit is 0 or 1","2³²","4.29 billion"],["<b>(c)</b> 1 byte = 8 bits","100 megabytes × 8 = 800 megabits; (800 megabits)/(40 megabits per second)","20 s"]],
answer:"15 cables, 4.29 billion addresses, 20 seconds.",meaning:"With 60 computers the mesh would need 1770 cables ([[topo152]]). That's why offices use a star.",mistakes:"People divide 100 by 40 and get 2.5 s. Megabits aren't megabytes."}],
apply:`<div class="apply">
<p><span class="tag rec">Good practice</span>Show online where each application lies and by when it has to be done. Leave a counter for those without a phone. Keep the computers of the waterworks off the open net.</p>
<p><span class="tag acad">Academic simplification</span>Names of programmes and laws change. The date of these is December 2026.</p></div>`,
code:[],
stops:`Software does not end corruption by itself; it reduces discretion and makes delays visible, which changes incentives.`,
practice:[
{level:"basic",q:"The OSI layer responsible for routing:",o:["Data link","Network","Transport","Session"],a:1,w:"Layer 3."},
{level:"basic",q:"Gmail-type services are examples of:",o:["IaaS","PaaS","SaaS","On-premise"],a:2,w:"Software as a service."},
{level:"pre",q:"IoT refers to:",o:["Internet of Things: networked sensors and devices","Internal office technology","Input–output terminals","Integrated optical transmission"],a:0,w:"Devices online."},
{level:"pre",q:"The CIA triad in security stands for:",o:["Control, inspection, audit","Confidentiality, integrity, availability","Cloud, internet, access","Code, identity, authentication"],a:1,w:"Security goals."},
{level:"pre",q:"G2C in e-governance means:",o:["Government to citizen services","Government to company","Group to cloud","Gateway to cloud"],a:0,w:"Citizen services."},
{level:"main",ar:true,q:"Assertion (A): Online building permission systems reduce opportunities for corruption. Reason (R): They time-stamp applications and make processing steps visible.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"Transparency."}],
remember:["Seven layers: physical, data link, network, transport, session, presentation, application.", "Switch layer 2, router layer 3.", "Mesh: n(n − 1)/2 cables.", "IaaS bare machine, PaaS with tools, SaaS finished program.", "Safe = confidentiality, integrity, availability.", "1 byte = 8 bits."],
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
theory:`<p>This part is for looking things up. The lesson above shows how to keep a number fresh.</p>
<h4>One card for each programme ([[card]])</h4>
<p>What for, which ministry, for whom, who pays, what has been reached and when that was written, and what it has to do with building.</p>
<h4>Where to look</h4>
<p>The ministry itself, the press office of the government (PIB), the budget, the Economic Survey. For the climate the IPCC, for the environment the UNEP.</p>
<h4>What comes up often</h4>
<p>Roads (13.1), railways (13.8), water, sewers and housing in towns, water in villages, solar and wind power, disasters, climate (12.11), space and computers (15.2). The cards themselves are in 15.10.</p>
<p class="trap"><b>Where people slip in the exam.</b> Exams ask for the latest number, and books have an older one. Never learn a number without its date.</p>`,
solved:[
{t:"A finished card",level:"basic",given:"PM Surya Ghar, solar roofs for homes. Ministry of renewable energy, since February 2024. Aim: 1 crore homes. December 2026: 75 lakh.",req:"What has been reached, and when it could be finished.",assume:"It goes on at the same speed. Z is the aim, N what was reached, m the months so far, T the months still to go.",eq:"T = (Z − N)/(N/m)",
rows:[["<b>The aim in lakh</b>","1 crore = 100 lakh","100 lakh homes"],["<b>Reached</b>","(75 lakh)/(100 lakh)","75 %"],["<b>Months since it began</b>","2 × 12 + 10","34 months"],["<b>In one month</b>","(75 lakh)/(34 months)","2.2 lakh homes"],["<b>Still to go</b>","(100 lakh − 75 lakh)/(2.2 lakh a month)","11 months, so about the end of 2027"]],
answer:"75 % in December 2026, finished about November 2027 (estimated).",meaning:"Write the date beside the 75, or in a year the card is wrong ([[oldcard]]).",mistakes:"People learn \"75 %\" and forget the date."}],
apply:`<div class="apply">
<p><span class="tag rec">Good practice</span>Keep the cards in one box, each with its date. Before every exam go once through all of them, with the ministry's page beside you.</p>
<p><span class="tag acad">Academic simplification</span>Programmes don't run at an even speed. An estimate only tells you roughly where they stand.</p></div>`,
code:[],
stops:`Facts do not "expire" on their own; programmes are revised, and an old figure becomes wrong without warning. Dating each fact is the defence.`,
practice:[
{level:"basic",q:"The most reliable source for a government scheme's current target is:",o:["A social media post","The ministry's official release or portal","An old textbook","A rumour"],a:1,w:"Primary source."},
{level:"basic",q:"The IPCC publishes:",o:["Building codes","Assessment reports on climate change","Railway timetables","Tax rules"],a:1,w:"Science assessments."},
{level:"pre",q:"The Economic Survey of India is presented:",o:["Every five years","Annually, before the Union Budget","Monthly","Only in election years"],a:1,w:"By the Finance Ministry."},
{level:"pre",q:"When studying a programme, the most important habit is to:",o:["Memorise slogans","Record figures with their dates and sources","Ignore numbers","Read headlines only"],a:1,w:"Verification."},
{level:"pre",q:"Which is an engineering-relevant current theme?",o:["Fashion trends","Infrastructure and urban missions","Celebrity news","Sports scores"],a:1,w:"ESE syllabus."},
{level:"main",ar:true,q:"Assertion (A): Current-affairs notes should record the date of each figure. Reason (R): Targets and achievements of programmes are revised frequently.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"Facts age."}],
remember:["What for, who, for whom, who pays, how far, date.", "A number without a date is worth nothing.", "Go to the source: ministry, PIB, budget, Economic Survey, IPCC.", "A quarter of an hour a day, and once a month look at the dates."],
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
theory:`<p>This part is for looking things up. The lesson above explains where each of these comes from.</p>
<h4>Tables of numbers</h4>
<ul class="plain"><li>Eigenvalues: det(A − λI) = 0. Their sum is the sum of the diagonal, their product the determinant ([[eigen]]).</li>
<li>Cayley and Hamilton: the table fits into its own equation.</li>
<li>Answers of Ax = b: different ranks none, the same rank n one, a smaller rank endless many.</li></ul>
<h4>Slopes, sums, equations of change</h4>
<ul class="plain"><li>Flat: f′ = 0. Bottom f″ above 0, top below 0 ([[turn154]]). With a side condition g = 0, Lagrange: the gradient of f is λ times that of g.</li>
<li>y′ + Py = Q: multiply by e<sup>∫P dx</sup>. Constant numbers in front: try e<sup>mx</sup>.</li>
<li>Laplace: e<sup>at</sup> becomes 1/(s − a), a slope becomes sF − f(0).</li></ul>
<h4>Fields and complex numbers</h4>
<ul class="plain"><li>Green: around the edge = over the area. Stokes: the same on a curved surface. Gauss: through the skin = over the volume.</li>
<li>Good functions: u<sub>x</sub> = v<sub>y</sub>, u<sub>y</sub> = −v<sub>x</sub>. Around a closed path: 2πi × residues inside.</li></ul>
<h4>Chance</h4>
<ul class="plain"><li>Binomial: r of n. Poisson: rare things, mean = variance = λ. Bell curve: many small causes.</li>
<li>Bayes: chance of a cause when you've seen the result ([[kit154]]).</li></ul>
<h4>Groping forward</h4>
<ul class="plain"><li>Halving is slow and safe, Newton fast ([[newton]]).</li>
<li>Straight tops: error with h². Simpson: with h⁴ ([[strips154]]).</li>
<li>Many equations: Gauss takes one unknown out after the other. Jacobi and Gauss–Seidel go round.</li>
<li>Step by step: Euler, twice, four times (Runge–Kutta).</li></ul>
<p class="trap"><b>Where people slip in the exam.</b> Simpson needs an even number of strips. Newton fails where the curve is flat. Gauss–Seidel is safe only if the diagonal is larger than the rest of its row. And always check the ends of an interval too.</p>`,
solved:[
{t:"Two directions that stay",level:"main",given:"The table with the rows (2, 1) and (1, 2).",req:"Its eigenvalues and their directions.",assume:"The table squashes everything flat if λ is taken off its diagonal.",eq:"det(A − λI) = 0<br>(A − λI)v = 0",
rows:[["<b>Determinant</b>","(2 − λ)² − 1 = λ² − 4λ + 3","= 0"],["<b>Solve it</b>","2 ± √(4 − 3)","λ = 3 and 1"],["<b>Direction for 3:</b> first row","(2 − 3)x + y = 0","y = x, so (1, 1)"],["<b>Direction for 1</b>","(2 − 1)x + y = 0","y = −x, so (1, −1)"],["<b>Check:</b> sum and product","3 + 1 = 2 + 2; 3 × 1 = 4 − 1","✓"]],
answer:"3 along (1, 1), and 1 along (1, −1).",meaning:"Along (1, 1) every arrow gets three times as long ([[eigen]]).",mistakes:"People take the 2 and 2 of the diagonal. That's right only if there are zeros above or below it."},
{t:"Finding zero and adding up",level:"main",given:"(a) x³ − 2x − 5 = 0, start at 2. (b) ∫ eˣ dx from 0 to 1, Simpson with two strips.",req:"The root after two steps, and the area.",assume:"Strips of the width h = 0.5.",eq:"x<sub>new</sub> = x − f(x)/f′(x)<br>A = (h/3)(y<sub>0</sub> + 4y<sub>1</sub> + y<sub>2</sub>)",
rows:[["<b>(a) First step:</b> f(2) = −1, f′(2) = 3 × 4 − 2 = 10","2 − (−1)/10","2.1"],["<b>(a) Second step:</b> f(2.1) = 0.061, f′(2.1) = 11.23","2.1 − 0.061/11.23","2.0946 ([[newton]])"],["<b>(b)</b> y at 0, 0.5 and 1: 1, 1.64872, 2.71828","(0.5/3)(1 + 4 × 1.64872 + 2.71828)","1.71886"]],
answer:"2.0946, and 1.71886.",meaning:"The exact area is e − 1 = 1.71828. Two strips are wrong only in the fourth place ([[strips154]]).",mistakes:"People take three strips for Simpson. The rule always takes two at once."},
{t:"One step forward",level:"pre",given:"y′ = y, y = 1 at x = 0. One step of 0.1.",req:"The next y by Euler and by Runge–Kutta.",assume:"Each k is a step h times the slope at some place.",eq:"y<sub>1</sub> = y<sub>0</sub> + h f<br>y<sub>1</sub> = y<sub>0</sub> + (k<sub>1</sub> + 2k<sub>2</sub> + 2k<sub>3</sub> + k<sub>4</sub>)/6",
rows:[["<b>Euler:</b> the slope at the start is 1","1 + 0.1 × 1","1.1"],["<b>k₁</b> at the start","0.1 × 1","0.1"],["<b>k₂</b> half a step on, with k₁","0.1 × (1 + 0.05)","0.105"],["<b>k₃</b> once more, with k₂","0.1 × (1 + 0.0525)","0.10525"],["<b>k₄</b> at the end, with k₃","0.1 × (1 + 0.10525)","0.110525"],["<b>Runge–Kutta</b>","1 + (0.1 + 0.21 + 0.2105 + 0.110525)/6","1.105171"]],
answer:"1.1 and 1.105171.",meaning:"The exact value is e to the power 0.1 = 1.105171. Looking four times pays.",mistakes:"People use the old y for all four k. Each one needs the k before it."},
{t:"Two equations by going round",level:"pre",given:"4x + y = 9 and x + 3y = 7. Start with x = 0, y = 0, two rounds.",req:"x and y by Gauss–Seidel.",assume:"In each row the diagonal is larger: 4 > 1 and 3 > 1, so it settles.",eq:"x = (9 − y)/4<br>y = (7 − x)/3",
rows:[["<b>Round 1, x</b>","(9 − 0)/4","2.25"],["<b>Round 1, y,</b> with the new x","(7 − 2.25)/3","1.583"],["<b>Round 2, x</b>","(9 − 1.583)/4","1.854"],["<b>Round 2, y</b>","(7 − 1.854)/3","1.715"]],
answer:"1.854 and 1.715.",meaning:"The exact answer is 1.818 and 1.727. Each round brings it nearer.",mistakes:"People put the old x into the second row. That's Jacobi, and it takes longer."},
{t:"Three kinds of chance",level:"main",given:"(a) One in ten bricks is bad. You take 10. (b) 2 cars come on average in half a minute. (c) A bell curve.",req:"(a) The chance of exactly 2 bad ones. (b) That none comes. (c) What lies below the mean + 1.65σ.",assume:"Bricks and cars don't depend on each other.",eq:"P = nCr p<sup>r</sup>(1 − p)<sup>n − r</sup><br>P = e<sup>−λ</sup>λ<sup>r</sup>/r!",
rows:[["<b>(a) In how many ways can 2 of 10 be the bad ones?</b>","10 × 9/2","45"],["<b>(a) The chance</b>","45 × 0.1² × 0.9⁸","0.194"],["<b>(b)</b> r = 0","e<sup>−2</sup>","0.135"],["<b>(c)</b> from the table of the bell curve","Φ(1.65)","0.950"]],
answer:"19.4 %, 13.5 %, 95 %.",meaning:"The third one is why concrete has to be 1.65σ stronger than its name.",mistakes:"People forget the 45. Then they've counted only one order."}],
apply:`<div class="apply">
<p><span class="tag rec">Good practice</span>Check every result in a second way: smaller steps, the sum of the diagonal, the units. And ask whether it can be as large as that.</p>
<p><span class="tag acad">Academic simplification</span>The examples are small enough for paper. A real frame has thousands of unknowns, and there the computer does the same steps.</p></div>`,
code:[],
stops:`The slate does not "hold" anything; the mathematics is ours, and its reliability depends on using each method within its conditions.`,
practice:[
{level:"basic",q:"The sum of eigenvalues of a matrix equals its:",o:["Determinant","Trace","Rank","Inverse"],a:1,w:"Σλ = trace."},
{level:"basic",q:"Laplace transform of e<sup>at</sup>:",o:["1/(s + a)","1/(s − a)","a/s","s/(s − a)"],a:1,w:"For s > a."},
{level:"pre",q:"Newton–Raphson converges:",o:["Linearly","Quadratically near a simple root","Never","Only for polynomials"],a:1,w:"Order 2."},
{level:"pre",q:"Simpson's 1/3 rule requires the number of intervals to be:",o:["Odd","Even","Prime","Any"],a:1,w:"Pairs of intervals."},
{level:"pre",q:"For a Poisson distribution, mean and variance are:",o:["Equal","Mean > variance","Mean < variance","Unrelated"],a:0,w:"Both λ."},
{level:"main",ar:true,q:"Assertion (A): Gauss–Seidel iteration converges for the system 4x + y = 9, x + 3y = 7. Reason (R): The coefficient matrix is diagonally dominant.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"Sufficient condition."}],
remember:["Sum of λ = sum of the diagonal, product = determinant.", "Flat, then look at f″, and check the ends.", "Laplace: e^(at) → 1/(s − a), y′ → sF − y(0).", "Green flat, Stokes curved, Gauss closed skin.", "Poisson: mean = variance = λ.", "Newton: x − f/f′. Simpson: even number of strips, 1 4 2 4 1."],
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
theory:`<p>This part is for looking things up. The lesson above shows how to find the word that makes the trap.</p>
<h4>With numbers</h4>
<ul class="plain"><li>Per cent twice: (a + b + ab/100) %. More in 15.6.</li>
<li>Work and pipes: add what each does in one day.</li>
<li>Same way at two speeds: 2v₁v₂/(v₁ + v₂). Trains ([[train]]): past a pole its own length, past a platform both.</li>
<li>Interest: 14.8. Chance: 15.4. Work, boats, races, charts: 15.7.</li></ul>
<h4>With pictures and words</h4>
<p>Who sits where, who's related to whom, codes, directions, circles, cubes and mirrors are all in 15.8. Grammar and reading are in 15.9.</p>
<p class="trap"><b>Where people slip in the exam.</b> The average speed isn't the middle of the two speeds. 20 % up and 20 % down is 4 % less. And ask each time: 20 % of what?</p>`,
solved:[
{t:"Together, and there and back",level:"main",given:"(a) One needs 10 days for a wall, the other 15. (b) The same way at 40 and back at 60 km/h.",req:"(a) The days together. (b) The average speed.",assume:"Nobody stands in the other's way. a and b are the days of each alone, T the days together.",eq:"1/T = 1/a + 1/b<br>v = 2v<sub>1</sub>v<sub>2</sub>/(v<sub>1</sub> + v<sub>2</sub>)",
rows:[["<b>(a) In one day</b>","1/10 + 1/15 = 3/30 + 2/30","1/6 of the wall"],["<b>(a) Days</b>","1 wall/(1/6 of the wall in a day)","6 days"],["<b>(b)</b> Less than 50, because the slow way lasts longer","(2 × 40 km/h × 60 km/h)/(40 km/h + 60 km/h)","48 km/h"]],
answer:"6 days, 48 km/h.",meaning:"Both answers were bounded before you calculated: less than 10, less than 50 ([[passby]]).",mistakes:"People take the middle: 12.5 days and 50 km/h."},
{t:"A pole, a platform, a price",level:"basic",given:"(a) A train of 150 m at 54 km/h passes a pole. (b) One of 200 m at 72 km/h passes a platform of 300 m. (c) A price goes up by 20 % and down by 20 %.",req:"The two times, and the price.",assume:"From the nose at the beginning to the tail at the end. L is the way, v the speed, q each change as a factor.",eq:"t = L/v<br>q = q<sub>1</sub> × q<sub>2</sub>",
rows:[["<b>(a) Speed</b>","54/3.6, because 1 m/s = 3.6 km/h","15 m/s"],["<b>(a) Time</b>","(150 m)/(15 m/s)","10 s"],["<b>(b) Speed</b>","72/3.6","20 m/s"],["<b>(b) Time,</b> both lengths ([[train]])","(200 + 300)/20","25 s"],["<b>(c)</b>","1.2 × 0.8","0.96, so 4 % less"]],
answer:"10 s, 25 s, 4 % less.",meaning:"A change in per cent is a factor, and factors are multiplied.",mistakes:"People leave out the train in (b) and get 15 s."},
{t:"Does it matter who changes places?",level:"basic",given:"(a) Five people in a row. (b) A committee of three from seven.",req:"In how many ways?",assume:"Everybody is a different person.",eq:"n! = n(n − 1) … 1<br>nCr = n!/[r!(n − r)!]",
rows:[["<b>(a)</b> Changing places makes a new row","5 × 4 × 3 × 2 × 1","120 rows"],["<b>(b)</b> It doesn't make a new committee, so divide by 3!","(7 × 6 × 5)/(3 × 2 × 1)","35 committees"]],
answer:"120 rows, 35 committees.",meaning:"If the three also got different posts, it would be 7 × 6 × 5 = 210.",mistakes:"People take 210 for the committee and count each one six times."}],
apply:`<div class="apply">
<p><span class="tag rec">Good practice</span>Practise with a watch. Keep a list of the traps that caught you, and read it before the exam.</p>
<p><span class="tag acad">Academic simplification</span>In life two people at one wall do get in each other's way.</p></div>`,
code:[],
stops:`The watch does not "spend" itself; time allocation is a strategy you set before the paper.`,
practice:[
{level:"basic",q:"Successive changes of +10 % and +10 % give:",o:["20 %","21 %","19 %","22 %"],a:1,w:"a + b + ab/100 = 10 + 10 + 10 × 10/100 = 21 %."},
{level:"basic",q:"A train 200 m long at 72 km/h passes a 300 m platform in:",o:["10 s","15 s","25 s","30 s"],a:2,w:"It covers its own length and the platform: 200 m + 300 m = 500 m. 72 km/h = 20 m/s. (500 m)/(20 m/s) = 25 s."},
{level:"pre",q:"Pipes fill a tank in 6 h and 3 h; together:",o:["2 h","4.5 h","9 h","1.5 h"],a:0,w:"In one hour they fill 1/6 + 1/3 = 1/2 of the tank, so 2 hours."},
{level:"pre",q:"Number of ways to choose 2 from 6:",o:["12","15","30","36"],a:1,w:"⁶C₂."},
{level:"pre",q:"Facing north, turn right, then right again, then left: now facing:",o:["North","South","East","West"],a:2,w:"N → E → S → E."},
{level:"main",ar:true,q:"Assertion (A): The average speed for a round trip at 30 and 60 km/h is 40 km/h. Reason (R): Average speed over equal distances is the harmonic mean of the speeds.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"(2 × 30 km/h × 60 km/h)/(30 km/h + 60 km/h) = 40 km/h."}],
remember:["20 % of what?", "Add the work of one day, never the days.", "Same way at two speeds: 2 v₁ v₂/(v₁ + v₂).", "Train: pole own length, platform both.", "Order matters: n!. Only choosing: divide.", "First everything that's easy, two minutes at most."],
formulas:[["Successive change","a + b + ab/100"],["Average speed","2xy/(x + y)"],["Combinations","nCr = n!/[r!(n − r)!]"]],
relief:"The hall is empty again. On the last desk lies the sheet with the trial exam, and beside the wrong answers stands, in small writing, what was read over.",
sources:["PW; General Aptitude, Verbal Aptitude (class notes, DPP)","Numbers in qa/act15_checks.py"]
});

NAGAR.q(15,{
t:"How much, how many, what day?",short:"Everyday numbers",
sub:"Calendars and clocks; averages; percentages; profit and loss; mixtures; number system and remainders",
builds:`<a href="#act15-q5">15.5 Reasoning and aptitude</a>`,leads:`<a href="#act15-q7">15.7 Work, travel, charts</a>`,
walk:{place:"The market",plain:true,why:["corruption"],sees:"Between the stalls hangs a clock that's always wrong. The cloth dealer's metre is a little short, and the milk is a little thin. The buyers feel it, but nobody can say by how much."},
theory:`<p>This part is for looking things up. The lesson above shows the reason behind each rule.</p>
<h4>Odd days</h4>
<ul class="plain"><li>Normal year 1, leap year 2. 100 years 5, 200 years 3, 300 years 1, 400 years 0.</li>
<li>Months, days over whole weeks: January 3, February 0 or 1, March 3, April 2, May 3, June 2, July 3, August 3, September 2, October 3, November 2, December 3.</li>
<li>The last day of a century is never a Tuesday, a Thursday or a Saturday, because only 5, 3, 1 and 0 can be left.</li></ul>
<h4>Clock ([[clock156]])</h4>
<ul class="plain"><li>Angle: 30H − 5.5M. If it's more than 180°, take it away from 360°.</li>
<li>Together or opposite: 22 times a day each. Right angle: 44 times.</li></ul>
<h4>Numbers</h4>
<ul class="plain"><li>5 as a factor of n!: n/5 + n/25 + n/125 and so on, whole parts only.</li>
<li>Last digits repeat after at most four powers. Divide the power by 4. If nothing is left, take the fourth of the circle.</li>
<li>Greatest common divisor × least common multiple = product of the two numbers.</li>
<li>Mixing: the one closer to the middle gives more ([[mix156]]).</li></ul>
<p class="trap"><b>Where people slip in the exam.</b> 1900 wasn't a leap year. Profit is per cent of the cost, discount of the label. "20 % dearer" and "20 % cheaper" don't cancel. The average of two averages is right only if both groups have the same size.</p>`,
solved:[
{t:"What day was it?",level:"basic",given:"3 June 1947.",req:"The day of the week.",assume:"Today's calendar. d is the days, w the whole weeks in them, r what's left over.",eq:"r = d − 7w",
rows:[["<b>Up to 1600:</b> four hundred years begin again","4 × 400","0"],["<b>1601 to 1900:</b> 300 years","3 × 5 = 15 = 2 × 7 + 1","1"],["<b>1901 to 1946:</b> 46 years, 11 of them leap years","46 + 11 = 57 = 8 × 7 + 1","1"],["<b>January to May</b>","3 + 0 + 3 + 2 + 3 = 11","4"],["<b>Three days in June</b>","3","3"],["<b>All together</b>","0 + 1 + 1 + 4 + 3 = 9 = 7 + 2","2: Tuesday"]],
answer:"A Tuesday.",meaning:"You never had to know a calendar, only what's left over from each piece.",mistakes:"People count 1947 as a full year. It had only begun."},
{t:"The bent hands",level:"basic",given:"(a) The clock shows 4:40. (b) After 2 o'clock.",req:"(a) The angle. (b) When both hands lie on each other.",assume:"The long hand goes 6° a minute, the short one 0.5°. H is the hours, M the minutes, φ the lead of the short hand.",eq:"θ = 30H − 5.5M<br>M = φ/5.5",
rows:[["<b>(a)</b> ([[clock156]])","30 × 4 − 5.5 × 40","−100°, so 100°"],["<b>(b) Lead of the short hand at 2</b>","2 × 30","60°"],["<b>(b)</b> The long one gains 5.5° a minute","60/5.5","10.9 min"]],
answer:"100°, and at about 2:11.",meaning:"They don't meet at 2:10, because the short hand has moved on.",mistakes:"People leave the short hand on the 4 and get 120° for (a)."},
{t:"The milkman",level:"main",given:"He pays Rs 72 for a litre of milk and sells at only Rs 60. But he pours 200 ml of water into each litre of milk, and his litre jug holds only 800 ml.",req:"The profit in per cent.",assume:"All of it is sold. Water costs nothing. C is what he paid, S what he gets, p the profit.",eq:"p = (S − C)/C",
rows:[["<b>Out of 1 litre of milk he makes</b>","1000 ml + 200 ml","1200 ml"],["<b>Jugs that he sells</b>","(1200 ml)/(800 ml)","1.5 jugs"],["<b>He gets</b>","1.5 × Rs 60","Rs 90"],["<b>Profit,</b> per cent of what he paid","(Rs 90 − Rs 72)/(Rs 72)","25 %"]],
answer:"25 % profit.",meaning:"He seems to lose 12 rupees on each litre and still earns.",mistakes:"People compare 60 with 72 and pity him."}],
apply:`<div class="apply">
<p><span class="tag rec">Good practice</span>On the site too, turn every "per cent extra" of the contract into a factor, and write down of what it's taken.</p>
<p><span class="tag acad">Academic simplification</span>Real dealers have rent, waste and taxes. In the exam only buying and selling count.</p></div>`,
code:[],
stops:`Scales don't "know" anything. They compare two weights, and only as well as they're looked after.`,
practice:[
{level:"basic",q:"What's the angle between the hands at 4:40?",o:["80°","90°","100°","120°"],a:2,w:"30° × 4 − 5.5° × 40 = 120° − 220° = −100°, so 100°."},
{level:"basic",q:"A price rises by 20 % and then falls by 20 %. In the end it is",o:["as before","4 % lower","4 % higher","2 % lower"],a:1,w:"1.2 × 0.8 = 0.96, so 4 % less."},
{level:"pre",q:"Rice at 48 and at 60 rupees is mixed to sell at 52. In which ratio?",o:["1 : 2","2 : 1","3 : 2","4 : 3"],a:1,w:"(60 − 52) : (52 − 48) = 8 : 4 = 2 : 1, cheap to dear."},
{level:"pre",q:"How many zeros stand at the end of 50!?",o:["10","11","12","14"],a:2,w:"Count the fives: 50/5 + 50/25 = 10 + 2 = 12."},
{level:"pre",q:"By how much must a dealer raise the label above the cost, so that he still gains 20 % after 25 % discount?",o:["45 %","50 %","60 %","75 %"],a:2,w:"Label × 0.75 = cost × 1.2, so label = 1.2/0.75 = 1.6 times the cost, 60 % more."},
{level:"main",ar:true,q:"Assertion (A): When a 56-year-old teacher joins 20 children with an average age of 14, the average becomes 16. Reason (R): An average is the sum divided by the number.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"20 children × 14 years = 280 years. (280 + 56)/21 = 16 years."}],
remember:["Only the days left over count: year 1, leap year 2, centuries 5, 3, 1, 0.", "Angle = 30H − 5.5M.", "Average: go back to the sum. Per cent: make it a factor.", "Label × (1 − discount) = cost × (1 + profit).", "Mix crosswise, the closer one gives more.", "Zeros of n!: count the fives.", "\"To be sure\" means the worst luck, plus one."],
formulas:[["Two changes in a row","a + b + ab/100"],["Clock","30H − 5.5M"],["Mixture","cheap : dear = (dear − mean) : (mean − cheap)"],["Label and cost","label = cost × (1 + profit)/(1 − discount)"]],
relief:"A tested metre and a set of stamped weights hang at the entrance of the market. Anybody may check. The clock is still wrong.",
sources:["PW; General Aptitude (class notes, DPP 1 to 5)","All results recalculated in tools/build_cls.py"]
});

NAGAR.q(15,{
t:"When will they meet?",short:"Work, travel, charts",
sub:"Time and work; pipes; speed and distance; trains, boats, races; counting; areas and volumes; data interpretation",
builds:`<a href="#act15-q6">15.6 Everyday numbers</a>`,leads:`<a href="#act15-q8">15.8 Order, cubes, pictures</a>`,
walk:{place:"The ferry landing",plain:true,why:["poor planning"],sees:"Two boats wait for each other because nobody worked out the timetable. The crew with the bricks has too many people in the morning and too few in the afternoon."},
theory:`<p>This part is for looking things up. The lesson above shows where each of them comes from.</p>
<h4>Work</h4>
<ul class="plain"><li>Take the least common multiple of the days as the size of the work. Share of each in a day = work/days. Pay goes by the work done.</li>
<li>For the same work, men × days × hours stays the same.</li></ul>
<h4>Travel</h4>
<ul class="plain"><li>Same distance: 2xy/(x + y). Same time: (x + y)/2.</li>
<li>Late and early: d(1/slow − 1/fast) = the whole difference in time.</li>
<li>Towards each other add the speeds, behind each other subtract them ([[catchup]]).</li>
<li>Boat: down = b + r, up = b − r.</li>
<li>Round track of length L: they meet after L/(u + v), or after L/(u − v) if they run the same way.</li></ul>
<h4>Counting</h4>
<ul class="plain"><li>In order: n!/(n − r)!. Without order: n!/(r!(n − r)!).</li>
<li>Squares on a board with n × n fields: n(n + 1)(2n + 1)/6.</li></ul>
<p class="trap"><b>Where people slip in the exam.</b> A train on a platform covers both lengths. In races don't add the leads ([[race157]]). A first digit can't be zero. And minutes and hours in one sum give nonsense.</p>`,
solved:[
{t:"Three at the bank wall",level:"main",given:"One needs 20 days alone, another 30, the third 60. They begin together. The first leaves after 2 days, the second 3 days before the end.",req:"How long it takes.",assume:"60 stones, because 20, 30 and 60 all divide 60. W is the size of the work, s the stones a day of those who work, T the days.",eq:"T = W/s",
rows:[["<b>Stones a day:</b> first, second, third","say the wall has 60 stones; 60/20; 60/30; 60/60","3, 2 and 1 stones"],["<b>The first lays</b>","2 × 3","6 stones"],["<b>If the second had stayed,</b> there would be more","3 × 2","6 stones"],["<b>So the second and third together have</b>","60 − 6 + 6","60 stones"],["<b>Days</b>","(60 stones)/(3 stones a day)","20 days"]],
answer:"20 days.",meaning:"Check: 2 × 3 + 17 × 2 + 20 × 1 = 60 ✓.",mistakes:"People add up twentieths, thirtieths and sixtieths and lose one on the way."},
{t:"Late once, early once",level:"main",given:"At 60 km/h a driver comes 10 min late, at 80 km/h 5 min early.",req:"The distance, and the speed that's just right.",assume:"Constant speeds, same start. d is the distance, v₁ and v₂ the two speeds, t the difference of the times.",eq:"d/v<sub>1</sub> − d/v<sub>2</sub> = t",
rows:[["<b>Between late and early lie</b>","10 min + 5 min","15 min"],["<b>Each km costs so much more time at 60</b>","1/60 − 1/80","1/240 h"],["<b>Distance</b>","(15/60) h × 240 km/h","60 km"],["<b>Time at 60:</b> 60 min, 10 too many","60 min − 10 min","50 min"],["<b>Right speed</b>","(60 km)/(50/60 h)","72 km/h"]],
answer:"60 km; 72 km/h.",meaning:"The right speed isn't the middle of the two, 70.",mistakes:"People take 5 minutes as the difference instead of 15."},
{t:"Boat and river",level:"basic",given:"A boat makes 18 km/h downstream and 10 km/h up.",req:"Its speed on a lake, and that of the river.",assume:"Both stay the same. d is the speed down, u the speed up, b the boat, r the river.",eq:"b = (d + u)/2<br>r = (d − u)/2",
rows:[["<b>Boat</b>","(18 + 10)/2","14 km/h"],["<b>River</b>","(18 − 10)/2","4 km/h"],["<b>Check</b>","14 + 4 = 18; 14 − 4 = 10","✓"]],
answer:"14 and 4 km/h.",meaning:"There and back it still takes longer than on a lake, because the slow way lasts longer.",mistakes:"People think that the river takes as much as it gives."}],
apply:`<div class="apply">
<p><span class="tag rec">Good practice</span>Counting the hours of all workers is just what you do in 14.3, when you plan the people for each week.</p>
<p><span class="tag acad">Academic simplification</span>Twice as many people aren't really twice as fast. They stand in each other's way.</p></div>`,
code:[],
stops:`A river doesn't "help". Its water moves, and the boat moves with the water.`,
practice:[
{level:"basic",q:"One needs 10 days, the other 20. They take turns by the day, the faster one begins. How long does it take?",o:["6.67 days","13 days","13.5 days","15 days"],a:1,w:"After 12 days 18 of 20 parts are done, the faster one does 2 on day 13."},
{level:"basic",q:"A thief drives 80 km/h, the police 170 km/h, 800 m behind. When do they catch the thief?",o:["16 s","32 s","36 s","45 s"],a:1,w:"800 m at 25 m/s."},
{level:"pre",q:"A boat makes 18 km/h down the river and 10 up. In still water it makes",o:["8 km/h","12.9 km/h","14 km/h","28 km/h"],a:2,w:"(18 km/h + 10 km/h)/2 = 14 km/h."},
{level:"pre",q:"How many three-digit numbers have three different digits?",o:["504","648","720","900"],a:1,w:"The first can't be 0: 9 × 9 × 8 = 648."},
{level:"pre",q:"Over 1000 m, A beats B by 100 m and B beats C by 50 m. By how much does A beat C?",o:["140 m","145 m","150 m","155 m"],a:1,w:"When A has run 1000 m, B has run 900 m and C 900 m × 0.95 = 855 m. 1000 m − 855 m = 145 m."},
{level:"main",ar:true,q:"Assertion (A): In a pie chart of 24 000 people, a slice of 150° stands for 10 000 people. Reason (R): A slice's angle is to 360° as its number is to the whole.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"24 000 × 150/360 = 10 000."}],
remember:["Give the wall as many stones as all days divide. A leak counts minus.", "km/h × 5/18 = m/s.", "Towards each other add, behind each other subtract.", "Still water = half of (down + up).", "Races: ask where the loser stands.", "Counting: fill the picky box first."],
formulas:[["Together","ab/(a + b)"],["There and back","2xy/(x + y)"],["Meeting on a round track","L/(u ± v)"],["Parcel","(n − k + 1)! × k!"]],
relief:"A timetable is nailed to the landing. The two boats now meet in the middle of the river and greet each other with their horns.",
sources:["PW; General Aptitude (class notes, DPP 6 to 10)","All results recalculated in tools/build_cls.py"]
});

NAGAR.q(15,{
t:"Who sits beside whom?",short:"Order, cubes, pictures",
sub:"Blood relations; coding; directions; ranking and seating; puzzles; painted cubes and dice; Venn diagrams, conclusions; mirror images, folding and cutting, odd one out",
builds:`<a href="#act15-q7">15.7 Work, travel, charts</a>`,leads:`<a href="#act15-q9">15.9 English</a>`,
walk:{place:"The wedding behind the school",plain:true,why:["poor planning"],sees:"Sixty chairs stand in rows and nobody sits. Three aunts explain at the same time who's related to whom, and children play with a big die between the chairs."},
theory:`<p>This part is for looking things up. The lesson above has a drawing for each kind.</p>
<h4>Relations ([[tree158]])</h4>
<ul class="plain"><li>The only daughter of my father is I myself (if I'm a woman) or my sister (if I'm a man).</li>
<li>Children of uncle and aunt are cousins. Children of brother and sister are nephew and niece. By marriage: -in-law.</li></ul>
<h4>Letters</h4>
<p>A1 B2 C3 D4 E5 F6 G7 H8 I9 J10 K11 L12 M13 N14 O15 P16 Q17 R18 S19 T20 U21 V22 W23 X24 Y25 Z26. Counterpart: 27 − number.</p>
<h4>Painted cube, n pieces along an edge, n − 1 cuts ([[cube158]])</h4>
<p>Three sides 8, two 12(n − 2), one 6(n − 2)², none (n − 2)³.</p>
<h4>Groups ([[venn158]])</h4>
<p>Exactly two = AB + BC + CA − 3ABC. Exactly one = all − none − exactly two − all three.</p>
<h4>Mirror and paper</h4>
<p>Mirror: left and right change. Water: top and bottom change ([[mirror158]]). Folded paper: open it backwards ([[fold158]]).</p>
<p class="trap"><b>Where people slip in the exam.</b> A name doesn't say man or woman. "Four between them" allows two cases if they may overlap. A paper that's only folded shows both halves. And three cuts make four pieces.</p>`,
solved:[
{t:"The painted cake",level:"basic",given:"A cube with green icing on all six sides. Three cuts along each edge.",req:"How many pieces have three, two, one and no painted side?",assume:"Equal pieces.",eq:"N<sub>3</sub> = 8<br>N<sub>2</sub> = 12(n − 2)<br>N<sub>1</sub> = 6(n − 2)²<br>N<sub>0</sub> = (n − 2)³",
rows:[["<b>Pieces along an edge</b>","3 cuts make 3 + 1","4 pieces"],["<b>Three sides:</b> the corners","8","8"],["<b>Two:</b> 12 edges without their corners","12 × (4 − 2)","24"],["<b>One:</b> the middle of 6 sides","6 × 2²","24"],["<b>None:</b> the heart","2³","8"],["<b>Check</b> ([[cube158]])","8 + 24 + 24 + 8 = 4³","64 ✓"]],
answer:"8, 24, 24, 8.",meaning:"For larger cakes most pieces have no icing at all.",mistakes:"People take n = 3, because there are three cuts."},
{t:"Three games",level:"main",given:"160 children. 65 play cricket, 70 hockey, 90 football. Cricket and hockey 30, cricket and football 40, hockey and football 35. 15 play nothing.",req:"How many play all three, and how many exactly one?",assume:"The pairs include those who play all three.",eq:"A + B + C − (AB + BC + CA) + ABC = all − none",
rows:[["<b>Playing something</b>","160 − 15","145 children"],["<b>Sum of the three</b>","65 + 70 + 90","225"],["<b>Sum of the pairs</b>","30 + 40 + 35","105"],["<b>All three</b> ([[venn158]])","145 − 225 + 105","25"],["<b>Exactly two:</b> these 25 are in each of the three pairs","105 − 3 × 25","30"],["<b>Exactly one</b>","145 − 30 − 25","90"]],
answer:"25 play all three, 90 exactly one.",meaning:"Whoever plays all three is counted three times in the sum of the three and three times in the pairs, so you have to add them once more.",mistakes:"People take 105 as exactly two."},
{t:"The way home",level:"basic",given:"30 m north, then left 40 m, then left 50 m.",req:"How far is it straight back?",assume:"Draw north to the top.",eq:"c = √(a² + b²)",
rows:[["<b>North against south</b>","50 m − 30 m","20 m south"],["<b>West</b>","40 m","40 m west"],["<b>Straight back</b>","√((40 m)² + (20 m)²)","44.7 m"]],
answer:"44.7 m, to the north-east.",meaning:"You walked 120 m for it.",mistakes:"People turn left on the paper and not from the walker's side."}],
apply:`<div class="apply">
<p><span class="tag rec">Good practice</span>Seeing a body from its unfolded sheet is what a bar bender and a carpenter for formwork do every day.</p>
<p><span class="tag acad">Academic simplification</span>The painted cake loses nothing to the knife.</p></div>`,
code:[],
stops:`A mirror doesn't swap left and right. It swaps front and back, and we turn ourselves around in our thoughts.`,
practice:[
{level:"basic",q:"Vishal says of a girl: \"Her mother is the only daughter of my mother-in-law.\" He is the girl's",o:["uncle","brother","father","cousin"],a:2,w:"The only daughter of his mother-in-law is his wife."},
{level:"basic",q:"10 m south, 20 m west, 10 m south, 20 m north. How far from the start?",o:["10 m","20 m","40 m","60 m"],a:1,w:"North and south cancel, 20 m west are left."},
{level:"pre",q:"P is 14th from the left, Q 7th from the right, and four sit between them, P to the left of Q. How many in the row?",o:["21","23","25","27"],a:2,w:"14 + 4 + 7 = 25."},
{level:"pre",q:"A painted cube is cut into 64 equal ones. How many have just one painted side?",o:["8","16","24","32"],a:2,w:"Four in the middle of each side."},
{level:"pre",q:"Of 160 students 65 speak English, 75 Hindi, 30 neither. How many speak both?",o:["5","10","15","20"],a:1,w:"160 − 30 = 130 speak at least one. 65 + 75 − 130 = 10 speak both."},
{level:"main",ar:true,q:"Assertion (A): A paper folded twice and cut through once away from the folds has four holes when it's opened. Reason (R): Each fold is a mirror and doubles what was cut.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"1 → 2 → 4."}],
remember:["Always draw it.", "First ask who's speaking.", "Row: from the left + from the right − 1.", "Cube: 8, 12(n − 2), 6(n − 2)², (n − 2)³.", "Dice: go round from the number that's in both pictures.", "\"Only\" decides in circles.", "Unfold backwards, each fold is a mirror."],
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
<p class="trap"><b>Where people slip in the exam.</b> its and it's. Advice and advise. Few and a few. Hardly isn't hard. Beside isn't besides. No sooner goes with than, hardly with when.</p>`,
solved:[
{t:"One line from the front page",level:"main",given:"\"Neither the engineer nor the workers was senior than the mason, who only had slept two hours.\"",req:"Correct it",assume:"Exam rules",eq:"Look for the verb, the comparison, and where \"only\" stands",rows:[["<b>Verb</b>","the nearer one: the workers","were"],["<b>Comparison</b>","senior goes with to","senior to"],["<b>Only</b>","belongs to two hours","had slept only two hours"]],answer:"Neither the engineer nor the workers were senior to the mason, who had slept only two hours.",meaning:"Three mistakes, three different rules.",mistakes:"People stop after the first one."}],
apply:`<div class="apply">
<p><span class="tag rec">Good practice</span>In a tender or an instruction for the site one misplaced "only" can cost money. Read each sentence as somebody who wants to misunderstand it.</p>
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
<p class="trap"><b>Where people slip in the exam.</b> Squad isn't Quad. The Maitree power station is at Rampal, in the district of Bagerhat. The report years and the years they describe differ by one. NITI Aayog isn't in the Constitution, the Election Commission is.</p>`,
solved:[
{t:"Forest and trees in per cent",level:"main",given:"Forest 715 343 km², trees outside the forest 112 014 km². Area of India 3 287 263 km².",req:"Each share, and what's missing to a third",assume:"Forest report 2023. A is the area, s its share.",eq:"s = A/3 287 263",rows:[["<b>Forest</b>","(715 343 km²)/(3 287 263 km²)","21.76 %"],["<b>Trees outside</b>","(112 014 km²)/(3 287 263 km²)","3.41 %"],["<b>Together</b>","(827 357 km²)/(3 287 263 km²)","25.17 %"],["<b>Missing to 33 %,</b> the goal of 1988","(0.33 − 0.2517) × 3 287 263 km²","257 000 km²"]],answer:"25.17 %. About 257 000 km² are missing, more than the whole of Uttar Pradesh.",meaning:"The report also counts tree plantations as forest, so real forest is less.",mistakes:"People call the 25.17 % forest. That's 21.76 %, the rest are single trees."}],
apply:`<div class="apply">
<p><span class="tag rec">Good practice</span>Before you ask for money for a town, look up on the ministry's own page whether the programme is still running, who may apply, and until when.</p>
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
formulas:[["Share of the country","share = (area)/(3 287 263 km²)"]],
relief:"The envelope goes back unopened, with a note in the register; permits move online; the reading room is busy in the evenings; the school's exam hall fills with candidates. At dawn, without a word, a young woman with a borrowed textbook sits on the ghat steps beside Deivyanshuu, opens it to Act 1, and begins.",
blessing:"Sarasvatī, giver of knowledge: what is learned with a clear mind serves well.",
sources:["PW; Annual Current Affairs, lectures 1 to 15, practice sheets 1 and 2","Checked in December 2026: PIB, News on AIR, IQAir, WMO, WHO, UNEP, nobelprize.org, abelprize.no, pmindia.gov.in, Permanent Court of Arbitration, press reports"]
});
