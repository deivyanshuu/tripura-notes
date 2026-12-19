/* Guided lesson, Finale. Every number is one already verified in its own chapter (qa/finale_checks.py). */
NAGAR.lesson(16,1,[
["v",`The forecast says 2800 m³/s. Our design flood is 2455. How rare is this one?`],
["b",`K = (2800 − 1200)/400 = 4.0 → T ≈ 300 years (Gumbel)`],
["d",`Bigger than anything we designed for.`],
["v",`Then let us watch how the design handles it. What happens to the flood before it reaches the town?`],
["d",`The dam's reservoir and the floodplain store some of it. Routing lowers the peak and delays it.`],
["b",`Muskingum (K 12 h, x 0.2, Δt 6 h): 2800 → about 1936 m³/s, 12 h later`],
["v",`At the bridge?`],
["d",`Scour. Lacey's normal depth doubled at the pier nose.`],
["b",`2 × 0.473 × 2800^(1/3) = 13.3 m below HFL · the wells go deeper, plus grip`],
["v",`The levees, the walls, the footings. Which single idea protects all three?`],
["d",`Drainage. The levee's sand facing is safe at 1.35 when dry, only 0.60 with seepage. The wall's thrust is 2.2 times larger when soaked. The bearing falls to 82 % with the water table at the base.`],
["v",`And the one failure?`],
["d",`The culvert under the school lane, designed for 25 years to save cost.`],
["b",`risk over 10 years: 1 − 0.96¹⁰ = 33.5 % · for 100 years: 1 − 0.99¹⁰ = 9.6 %`],
["d",`A one-in-three chance, chosen at the design stage. I chose it. It was wrong for a lane children use.`],
["v",`Then say it, in those words, and redesign it. Risk is chosen when you draw the line on paper. Choose it knowingly, say it aloud, and match it to who depends on the work.`],
["d",`Every act of these notes was in this one night.`],
["v",`That is why each was learned.`]
]);
