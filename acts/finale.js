/* Finale: The river rises again. Numbers: _build/curriculum/qa/finale_checks.py; QA: _build/curriculum/qa/finale.md */
NAGAR.add(16,{
prologue:`<p>Ten monsoons after Deivyanshuu first sat on the ghat of an empty town, the river rises higher than either of the painted flood marks. This time Tripura is full of people, and everything that was rebuilt is tested at once.</p>
<p>The Finale walks the flood hour by hour. Each hour draws on the acts before it; every number is one already checked in its chapter. One thing fails, and Deivyanshuu owns it.</p>`
});

NAGAR.q(16,{
t:"Will Tripura hold?",short:"The river rises again",
sub:"A storm larger than the design flood, walked hour by hour through rain, runoff, the dam, the river, the levee, the soil, the walls, the drains, the roads and the people; the one failure; the audit",
builds:`All acts`,leads:`Revision`,
walk:{photo:"a16-flood",place:"The ghat, at the first rain",sk:"flood",why:["climate change"],sees:"Black clouds over the hills; the river already brown and fast at the ghat steps. The radio warns of the heaviest rain in the town's records."},
talk:[
["n","Hour 0. Rain begins on the hills. The gauges on the ridge (2.1, 11.1) start to report, every hour, to the municipal office."],
["d","The forecast is beyond anything we designed for."],
["v","Then we watch everything we built and learn which parts were built well. Read the gauges. Route the flood. Warn early."],
["n","Hour 3. The unit hydrographs (11.3) turn the rain into a forecast: the river will peak near 2800 m³/s by evening, well above the 100-year design flood of about 2455 m³/s (11.4). By the Gumbel analysis, this is roughly a 300-year flood."],
["n","Hour 6. Upstream, the old masonry dam (11.10), its drains reopened and its spillway enlarged, passes the flood. Its reservoir and the river's floodplain store water: routed through the reach (11.4), the peak reaching Tripura falls from 2800 to about 1940 m³/s and arrives twelve hours later than the rain's peak."],
["n","Hour 9. At the new bridge, the river scours around the piers. Lacey's estimate (11.11), taking the unrouted 2800 m³/s to be safe, is about 13.3 m below high flood level at the pier noses; the well foundations reach well below that, with their grip length (7.3). The old jetty's piles would have stood in air."],
["n","Hour 12. The canal and river levees run full. Their sand facing, once safe only when dry (7.4: F = 1.35 dry, 0.60 with seepage), now has a toe filter and drains that keep the seepage line low. They hold. Below the weir, the deepened cut-off (11.9) keeps the exit gradient under the safe limit; no sand boils appear."],
["n","Hour 15. In the low colony, the water table rises to the base of the footings. The bearing capacity of the sand falls to about 82 % of its dry value (7.2); the footings were sized for this, with the allowable pressure governed by settlement anyway (7.5)."],
["n","Hour 18. The rebuilt temple wall (7.1, 8.7) faces a soaked hill. Undrained, the thrust would have been 2.2 times its design; its weep holes run like taps, and it stands."],
["n","Hour 21. Storm drains surcharge in the bazaar, but the restored pond (11.2) takes the first hour of the rain. At the treatment plant the river is thick with silt; the operators add coagulant and slow the flow to keep the overflow rate within design (12.3). Chlorinated water keeps flowing; no cholera follows."],
["n","Hour 24. On the link road, the raised bank holds, but one small culvert under the school lane is overtopped and its approach washes out. Deivyanshuu had chosen a 25-year return period for it to save cost. Over a ten-year life, that choice carried a one-in-three risk of exactly this (11.4)."],
["d","That culvert was my decision. I chose the cheaper return period. It was wrong for a lane the children use."],
["v","Say it at the meeting, in those words, and propose the fix. An engineer who owns a failure makes the next design safer."],
["n","Hour 36. The river falls. The evacuation routes (13.6) stayed open; the hospital ran on its raised generator; the hall (14) sheltered families. The town's warning messages went out on the permit portal's system (15.2). No lives were lost."],
["n","After. The audit: what held, what failed, what to change. The culvert is redesigned for a 100-year flood (ten-year risk under ten per cent) with a larger opening for the higher design intensity. The flood marks are painted again on the ghat steps, higher, with the date."]],
feeling:`<p>A town is not safe because nothing goes wrong. It is safe because each part was designed for the loads it will meet, with honest margins, and because people act early and own their mistakes. The flood tests every act of these notes at once.</p>`,
voice:{who:"The river speaks",text:`<p>I came higher than ever, as I said I might. This time you had measured me, stored me, given me room, and drained your walls. You lost a culvert, and you said so. Next time I will find even less to take.</p>`},
theory:`<h4>The flood, hour by hour, and where each step was learned</h4>
<div class="tblw"><table class="t"><thead><tr><th>Hour</th><th>What happened</th><th>Where it was learned</th></tr></thead><tbody>
<tr><td>0</td><td>Rain measured by the gauge network</td><td><a href="#act11-q1">11.1</a>, <a href="#act2-q1">2.1</a></td></tr>
<tr><td>3</td><td>Unit hydrograph forecast; flood beyond the 100-year design</td><td><a href="#act11-q3">11.3</a>, <a href="#act11-q4">11.4</a></td></tr>
<tr><td>6</td><td>Dam passes the flood; storage attenuates and delays the peak</td><td><a href="#act11-q10">11.10</a>, <a href="#act11-q4">11.4</a>, <a href="#act10-q10">10.10</a></td></tr>
<tr><td>9</td><td>Scour at bridge piers; deep foundations</td><td><a href="#act11-q11">11.11</a>, <a href="#act7-q3">7.3</a></td></tr>
<tr><td>12</td><td>Levees and weir under seepage</td><td><a href="#act7-q4">7.4</a>, <a href="#act3-q5">3.5</a>, <a href="#act11-q9">11.9</a></td></tr>
<tr><td>15</td><td>High water table under footings</td><td><a href="#act7-q2">7.2</a>, <a href="#act7-q5">7.5</a>, <a href="#act3-q4">3.4</a></td></tr>
<tr><td>18</td><td>Retaining walls against soaked ground</td><td><a href="#act7-q1">7.1</a>, <a href="#act8-q7">8.7</a></td></tr>
<tr><td>21</td><td>Drains, ponds and the treatment plant</td><td><a href="#act11-q2">11.2</a>, <a href="#act12-q3">12.3</a>, <a href="#act12-q5">12.5</a></td></tr>
<tr><td>24</td><td>Roads and culverts; the one failure</td><td><a href="#act13-q1">13.1</a>, <a href="#act11-q3">11.3</a>, <a href="#act11-q4">11.4</a></td></tr>
<tr><td>36</td><td>Emergency management, communication, ethics</td><td><a href="#act14-q12">14.12</a>, <a href="#act15-q1">15.1</a>, <a href="#act15-q2">15.2</a></td></tr>
</tbody></table></div>
<p>Use this table as a revision map: each row is a chain of concepts that examiners also like to link (rainfall → runoff → routing → stage → scour → foundations; seepage → exit gradient → piping; water table → effective stress → bearing).</p>`,
solved:[
{t:"The flood's numbers, gathered",level:"main",given:"Results from the chapters named, applied to a 2800 m³/s flood (annual peaks mean 1200, σ 400 m³/s).",req:"Return period; routed peak; scour; levee, bearing and wall factors; culvert risk.",assume:"As in each chapter.",eq:"See the chapters",rows:[["Frequency factor","(2800 − 1200)/400","4.0 → T ≈ 300 years (Gumbel)"],["Routed peak (K 12 h, x 0.2, Δt 6 h)","Muskingum","1936 m³/s, 12 h later"],["Scour at pier nose","2 × 0.473 × 2800<sup>1/3</sup>","13.3 m below HFL"],["Levee facing F, dry vs seepage","7.4","1.35 vs 0.60 (drains keep it dry)"],["Bearing, water table at base","819/1003","82 %"],["Wall thrust, undrained/drained","165/75","2.2"],["Culvert risk, 25-year design over 10 years","1 − 0.96¹⁰","33.5 %"],["Same for 100-year design","1 − 0.99¹⁰","9.6 %"]],answer:"Every structure designed with these numbers held; the one designed to a lower standard failed, as its risk predicted.",meaning:"Risk is chosen at the design stage. Choose it knowingly and say it aloud.",mistakes:"Treating a return period as a guarantee."}],
apply:`<div class="apply">
<p><span class="tag rec">Good practice</span>Flood emergency plans; early warning from rain and river gauges; design return periods chosen for the consequence of failure (higher for routes children and the sick depend on); post-event audits published.</p></div>`,
code:[],
stops:`The river does not "find less to take" by mercy; the town reduced its exposure and vulnerability, and the same hazard caused less harm.`,
practice:[
{level:"pre",q:"A flood with frequency factor K = 4 under Gumbel (infinite sample) has a return period of about:",o:["50 years","100 years","300 years","1000 years"],a:2,w:"Finale."},
{level:"pre",q:"Routing a flood through storage generally:",o:["Raises and advances the peak","Lowers and delays the peak","Has no effect","Removes the flood"],a:1,w:"11.4."},
{level:"pre",q:"The risk that a 25-year culvert is exceeded at least once in 10 years:",o:["4 %","10 %","33.5 %","100 %"],a:2,w:"1 − 0.96¹⁰."},
{level:"main",ar:true,q:"Assertion (A): Drainage behind retaining walls and levees is as important as their strength. Reason (R): Water pressure and seepage can more than double the loads and halve the factor of safety.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"7.1, 7.4."},
{level:"main",ar:true,q:"Assertion (A): Engineers should state the risk implied by a chosen design return period. Reason (R): The public and decision-makers can then judge whether the risk is acceptable for the use.",o:["Both A and R are true, and R explains A","Both A and R are true, but R does not explain A","A is true, R is false","A is false, R is true"],a:0,w:"15.1."}],
remember:["Rain → runoff → routing → stage → scour → foundations.","Seepage → exit gradient → piping; drainage.","Water table → effective stress → bearing.","Risk = 1 − (1 − 1/T)^n, chosen at design.","Own failures; audit; improve."],
formulas:[["Risk","R = 1 − (1 − 1/T)^n"],["Gumbel","x_T = x̄ + K σ"],["Muskingum","O_2 = C_0 I_2 + C_1 I_1 + C_2 O_1"]],
relief:"The flood recedes. Mud is swept from the bazaar; the school opens on the third day; the culvert under the school lane is rebuilt wider and higher; new flood marks are painted on the ghat steps with the date. In the evening, without a word, people of every lane come down to the ghat with lamps, and set them on the water.",
blessing:"Bhagavān Viśvakarmā, maker of all, who sees on every side: may what we build shelter those who come after.",
sources:["All acts; numbers in qa/finale_checks.py reuse each chapter's verified results"]
});
