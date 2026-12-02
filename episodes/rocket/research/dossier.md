# Research dossier: rockets work better with no air to push on (candidate episode `rocket`)

Candidate for Designed Otherwise, no episode number yet (Michael orders the lineup). Researched 2026-12-02 in dossier mode; **no fact check done here**. Claims: 26, readable companion to `claims.json`. Every URL was opened with WebFetch in this session, which returns short extracted fragments, so quotes are `webfetch_fragment` and were not machine-checked against raw page text. NYT archive pages (nytimes.com) are blocked in this workspace: the 1920 and 1969 wording comes from secondary reproductions and MUST be checked against the NYT archive by the fact checker.

## Read this first

1. **The twist holds, with one precision.** Per engine, ambient pressure subtracts from thrust (F = mdot Ve + (pe - p0) Ae), so thrust and Isp are highest in vacuum, which is why vacuum engines carry huge bells. The precision: the air does not "hold the rocket back" or fail to "push against". It pushes back on the open mouth of the bell. And a rocket still has to get through the air (drag) and needs thrust at liftoff; this episode is about the engine, not the whole flight.
2. **The strongest numbers are the RS-25 pair.** Same engine, same nozzle: about 418,000 lbf at sea level, about 512,300 lbf in vacuum (+23 percent). The 94,300 lbf gap matches sea-level air pressure times the 90.7 inch nozzle exit within 1 percent (claim 5.3, my arithmetic, must be recomputed and approved).
3. **Merlin is NOT a clean same-engine comparison.** Merlin 1D and Merlin Vacuum are different engine versions with different nozzles (area ratio 16 vs 165). Use them for "the bell tells you where an engine lives", not as sea level vs vacuum of one engine.
4. **The NYT facts.** Editorial: 13 Jan 1920 ("A Severe Strain on Credulity", Topics of the Times). Correction: 17 July 1969, headed "A Correction", day after the Apollo 11 launch. 49 years. Dates are 5-source solid; the full verbatim text of both is NOT verified from the archive (blocked).
5. **Goddard's own data are modest and honest.** His 1919 vacuum tests used powder rockets in steel chambers; vacuum velocities were generally as large or larger than in air, but he notes ignition differences. Say 'he tested it in a vacuum and it worked', not 'he measured a 20 percent gain' (that figure is an unsourced Wikipedia claim).
6. **Not found:** NYT primary text; an official SpaceX page for engine numbers (only the Falcon User's Guide, which has a 854/845 kN typo); an independent RS-25 sea-level Isp; a second source for the standard atmosphere; any measured figure for how much extra thrust a nozzle extension gives.

## Three most surprising true facts (hook and title)

- **In 1920 the NYT said a rocket would have "something better than a vacuum" to react against, and was wrong: the same rocket works better in a vacuum.** It took until 17 July 1969, the day after Apollo 11 left, for the paper to say so (1.2, 1.3, 1.4).
- **The Space Shuttle's engine loses about 94,000 pounds of thrust at sea level, and that is almost exactly the air pressing on the mouth of its nozzle.** Same engine, 418,000 lbf at sea level vs 512,300 lbf in vacuum (5.1, 5.3).
- **Goddard went from about 2 percent to over 64 percent efficiency by shaping the nozzle like a steam turbine's, and the nozzle is the very part that makes a rocket care about air pressure.** (4.5, 4.1)

Bonus: Merlin Vacuum's nozzle has an area ratio of 165, the first-stage Merlin's is 16: the bell is a pressure gauge you can see (5.4).


## Beat 1: The editorial and the correction (hook)

- **1.1** [supported] The New York Times ran an unsigned editorial about Robert Goddard on 13 January 1920, in its "Topics of the Times" column, headed "A Severe Strain on Credulity".
  - Smithsonian Magazine (Air & Space), The misunderstood professor (https://www.smithsonianmag.com/air-space-magazine/the-misunderstood-professor-26066829/) -- body: The Times ran a critical editorial titled "A Severe Strain on Credulity" on January 13, 1920.
  - Astronomy magazine, Jan. 13, 1920: The New York Times doubts spaceflight (https://www.astronomy.com/today-in-the-history-of-astronomy/jan-13-1920-the-new-york-times-doubts-spaceflight/) -- body: called Goddard's work "a severe strain on credulity" on Jan. 13
  - Gizmodo, The greatest newspaper correction ever written (https://gizmodo.com/the-greatest-newspaper-correction-ever-written-49-year-1491590487) -- body: Topics of the Times, January 13, 1920
  - note: Headline vs column name: Wikipedia, Smithsonian and Astronomy give the headline; Gizmodo and RF Cafe give the column. Both can be true. NYT archive pages (nytimes.com/1920/01/13/...) are blocked in this workspace, so the exact page and byline were NOT seen. The fact checker must open the NYT archive entry. Do not name an author.
- **1.2** [supported] The 1920 editorial said Goddard "does not know the relation of action to reaction, and of the need to have something better than a vacuum against which to react", and that he "only seems to lack the knowledge ladled out daily in high schools".
  - scifiwright.com (quotes the editorial), Something Better than a Vacuum Against Which to React (https://www.scifiwright.com/?p=686) -- body: "the need to have something better than a vacuum against which to react"; "does not know the relation of action to reaction"; "the knowledge ladled out daily in high schools"
  - RF Cafe, NY Times admits moon flight possible (https://www.rfcafe.com/miscellany/factoids/ny-times-admits-moon-flight-possible.htm) -- body: "does not know the relation of action to reaction"; "something better than a vacuum against which to react"; "only seems to lack the knowledge ladled out daily in high schools"
  - McDonald Observatory, UT Austin, Stardate (https://stardate.org/?p=16560) -- body: "something better than a vacuum against which to react"
  - NASA, Father of modern rocketry (image article) (https://www.nasa.gov/image-article/father-of-modern-rocketry-notion-of-liquid-fueled-rocket/) -- body: "he only seems to lack the ... knowledge ladled out daily in high schools"
  - note: All fragment-level, secondary reproductions. The two clauses are widely quoted as one sentence, but the verbatim joining (and whether 'of the need' is exact) is unverified. Use the exact fragments only, or verify against the NYT archive.
- **1.3** [supported] On 17 July 1969 the Times printed a short item headed "A Correction". It said further investigation and experimentation had confirmed the findings of Isaac Newton in the 17th century, that "it is now definitely established that a rocket can function in a vacuum as well as in an atmosphere", and closed "The Times regrets the error."
  - Gizmodo, The greatest newspaper correction ever written, 49 years late (https://gizmodo.com/the-greatest-newspaper-correction-ever-written-49-year-1491590487) -- body: printed July 17, 1969; title "A Correction"; "The Times regrets the error."
  - scifiwright.com, Something Better than a Vacuum Against Which to React (https://www.scifiwright.com/?p=686) -- body: "Further investigation and experimentation have confirmed the findings of Isaac Newton in the 17th century"; "it is now definitely established that a rocket can function in a vacuum as well as in an atmosphere."; "The Times regrets the error."
  - RF Cafe, NY Times admits moon flight possible (https://www.rfcafe.com/miscellany/factoids/ny-times-admits-moon-flight-possible.htm) -- body: issued 17 July 1969, the day after the Apollo 11 launch
  - NASA, Father of modern rocketry (image article) (https://www.nasa.gov/image-article/father-of-modern-rocketry-notion-of-liquid-fueled-rocket/) -- body: the Times issued a correction on July 17, 1969
  - Wikipedia (lead only), Robert H. Goddard (https://en.wikipedia.org/wiki/Robert_H._Goddard) -- Legacy: On July 17, 1969 ... headed "A Correction"
  - note: Date is solid (5 sources). The full wording is assembled from fragments; the opening 'Further investigation and experimentation have confirmed the findings of Isaac Newton in the 17th century' is shown by one blog, summarised by Gizmodo. Verify against the NYT archive page (nytimes.com/1969/07/17/archives/a-correction.html, blocked here). Also check whether it says '17th Century' capitalised and whether 'that' follows 'established'.
- **1.4** [supported] Apollo 11 launched on 16 July 1969 and landed on the Moon on 20 July 1969, so the correction ran while the crew (Armstrong, Aldrin, Collins) was on its way to the Moon.
  - NASA, Apollo 11 (https://www.nasa.gov/mission/apollo-11/) -- body: Launch July 16, 1969; landing July 20, 1969
  - RF Cafe, NY Times admits moon flight possible (https://www.rfcafe.com/miscellany/factoids/ny-times-admits-moon-flight-possible.htm) -- body: the day after the Apollo 11 launch
  - note: 'On its way' is inference from the dates (17 July is between 16 and 20 July). NASA page gave landing date only via captions.
- **1.5** [supported] Robert Goddard (1882 to 1945) was an American physics professor at Clark University in Worcester, Massachusetts, who published "A Method of Reaching Extreme Altitudes" in 1919 and on 16 March 1926 flew the world's first liquid-propellant rocket, from a farm in Auburn, Massachusetts.
  - Encyclopaedia Britannica, Robert Goddard (https://www.britannica.com/biography/Robert-Goddard) -- body: 1882 to 1945; published "A Method of Reaching Extreme Altitudes" in 1919; March 16, 1926, Auburn, Massachusetts
  - Smithsonian Magazine, The misunderstood professor (https://www.smithsonianmag.com/air-space-magazine/the-misunderstood-professor-26066829/) -- body: physics professor at Clark University in Worcester, Massachusetts; 1920 treatise
  - Wikipedia (lead only), Robert H. Goddard (https://en.wikipedia.org/wiki/Robert_H._Goddard) -- Early life, 1926: Born October 5, 1882, Worcester; died August 10, 1945; first liquid-fuelled rocket launched 16 March 1926 in Auburn
  - note: Smithsonian Magazine says he 'began rocketry work in 1899'; skip. Publication of the paper: Smithsonian Miscellaneous Collections, 1919 (issued Jan 1920).
- **1.6** [supported] Isaac Newton (1642 to 1727) was the English physicist whose laws of motion, including action and reaction, the Times editorial said Goddard did not understand.
  - Encyclopaedia Britannica, Isaac Newton (https://www.britannica.com/biography/Isaac-Newton) -- body: born 1642, died March 1727; laws of motion are 'the basic principles of modern physics'
  - scifiwright.com, Something Better than a Vacuum Against Which to React (https://www.scifiwright.com/?p=686) -- body: 1969: 'confirmed the findings of Isaac Newton in the 17th century'
  - note: Britannica says English physicist; fetch returned birth and death only plus 'basic principles'. Fact checker should confirm 'English'.

## Beat 2: Goddard's own vacuum experiment

- **2.1** [supported] Goddard ran experiments in a vacuum, and his 1919 paper reports a general tendency for gas velocities in vacuo to be larger than in air, and concludes the effect is "not merely an effect of reaction against the air".
  - Smithsonian Miscellaneous Collections vol. 71 no. 2 (primary; public domain, 1919), A Method of Reaching Extreme Altitudes (1919) (https://epizodyspace.ru/bibl/inostr-yazyki/book/goddard-metod-1919.pdf) -- Experiments in vacuo; Conclusions: "There is a general tendency for the velocities in vacuo to be larger than those in air, for the same length of chamber." (Discussion of results); "not merely an effect of reaction against the air" (Conclusions)
  - Smithsonian Libraries Transcription Center, A Method of Reaching Extreme Altitudes, page 25 (transcription) (https://transcription.si.edu/pdf/8542/SIL-methodreachinge00Godd_0079) -- p. 25: section headed "THEORY OF THE EXPERIMENTS IN VACUO"
  - Smithsonian Magazine, The misunderstood professor (https://www.smithsonianmag.com/air-space-magazine/the-misunderstood-professor-26066829/) -- body: In 1916 Goddard "proved that a rocket could work in a vacuum"
  - Wikipedia (lead only), Robert H. Goddard (https://en.wikipedia.org/wiki/Robert_H._Goddard) -- Early research: showed a rocket would perform in a vacuum; performance 'actually decreases under atmospheric pressure'
  - note: CAVEAT, important: the 1919 vacuum tests used powder-charge steel chambers and a spring/pendulum method; Goddard himself notes ignition differed in vacuo and the pressure had no appreciable effect between 7.5 mm and 0.5 mm of mercury, and for one powder the vacuum velocity was much larger. The primary source supports 'vacuum was as good or better', not a clean 'air costs X percent'. The '20 percent' figure on Wikipedia is not sourced here; do not use. The copy of the paper is a Russian-hosted PDF; the fact checker should confirm against the Smithsonian/Archive.org copy.
- **2.2** [supported] Goddard wrote to the Smithsonian on 27 September 1916 asking for support, saying he could not continue unassisted. In January 1917 the Smithsonian granted him $5,000.
  - Smithsonian Institution Archives, Goddard's September 27, 1916 letter (https://siarchives.si.edu/node/34195) -- letter: "it is to the Smithsonian Institution alone that I must look, now that I cannot continue the work unassisted"
  - NASA GSFC (D. Stern), Goddard (Stargaze) (https://pwg.gsfc.nasa.gov/stargaze/Sgoddard.htm) -- body: January 1917 Smithsonian grant of $5000
  - note: Letter date and quote: one source (archive). Grant: single secondary source. Optional beat colour; drop if not needed.

## Beat 3: What actually pushes a rocket, and the pressure term

- **3.1** [supported] A rocket makes thrust by Newton's third law and carries its own oxidiser, so it needs no outside air. No external air is brought on board, so the rocket thrust equation has no air-intake term.
  - NASA Glenn Research Center, Rocket Thrust (Beginner's Guide to Rockets) (https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/rocket-thrust/) -- body: "Thrust is produced according to Newton's third law of motion."; "rockets can generate thrust in a vacuum where there is no other source of oxygen"
  - MIT OpenCourseWare, Session 2: Fundamentals and Definitions (16.522 Space Propulsion) (https://ocw.mit.edu/courses/16-522-space-propulsion-spring-2015/d560a31b4f2a44ebac17fa3f32143602_MIT16_522S15_Lecture2.pdf) -- Eq. 17 text: "When operating in vacuum (pa = 0), we have direct jet thrust and pressure thrust"
  - NASA Glenn Research Center, Rocket Thrust Equations (https://www.grc.nasa.gov/www/BGH/rockth.html) -- body: rockets "can generate thrust in a vacuum" unlike gas turbines and propellers
  - note: NASA Glenn pages count as one publisher family. MIT is the independent source.
- **3.2** [supported] The rocket thrust equation is F = mdot x Ve + (pe - p0) x Ae: the mass flow times exhaust speed, plus exit area times the difference between exhaust pressure at the nozzle exit (pe) and ambient pressure (p0).
  - NASA Glenn Research Center, Rocket Thrust Equations (Beginner's Guide) (https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/rocket-thrust-equation/) -- body: F = mdot*Ve + Ae*(pe - p0); "The exit pressure is only equal to free stream pressure at some design condition."
  - MIT OpenCourseWare, Lecture 7: Modeling of rocket nozzles; effects of nozzle area ratio (16.50) (https://mitocw.ups.edu.ec/courses/aeronautics-and-astronautics/16-50-introduction-to-propulsion-systems-spring-2012/lecture-notes/MIT16_50S12_lec7.pdf) -- Lecture 7: "the thrust of the rocket can be written" F = mdot ue + Ae(pe - po)
  - MIT OpenCourseWare, Session 2 (16.522) (https://ocw.mit.edu/courses/16-522-space-propulsion-spring-2015/d560a31b4f2a44ebac17fa3f32143602_MIT16_522S15_Lecture2.pdf) -- Eq. 17: F = mdot ue + (pe - pa)Ae (Eq. 17)
  - note: MIT 16.50 (2012) and 16.522 (2015) are two courses but one institution; treat as one family. A third independent source (Sutton, Rocket Propulsion Elements; NASA SP-125) is cited by Wikipedia but not opened. Fact checker: find one more.
- **3.3** [supported] Ambient pressure p0 subtracts from thrust. In vacuum p0 is zero and the pressure term is at its largest for a given engine; at sea level the surrounding air pushes back on the exit plane and cuts net thrust.
  - Wikipedia (leads to Sutton, NASA SP-125), Rocket engine nozzle (https://en.wikipedia.org/wiki/Rocket_engine_nozzle) -- Thrust section: "if ambient pressure is higher than the exit pressure, it decreases the net thrust produced by the rocket"; "the ambient pressure acting on the engine cancels except over the exit plane"
  - NASA Lewis Research Center, 1959, Experimental Altitude Performance of JP-4 Fuel and Liquid-Oxygen Rocket Engine with an Area Ratio of 48 (NASA Memo 5-14-59E) (https://ntrs.nasa.gov/api/citations/19980228034/downloads/19980228034.pdf) -- Discussion: "corrected for the force resulting from the difference between nozzle exit pressure and ambient pressure"; "For vacuum conditions the ambient pressure was set equal to zero."
  - MIT OpenCourseWare, Session 2 (16.522) (https://ocw.mit.edu/courses/16-522-space-propulsion-spring-2015/d560a31b4f2a44ebac17fa3f32143602_MIT16_522S15_Lecture2.pdf) -- text: "When operating in vacuum (pa = 0) ..."
  - note: Keep the line precise: the air does not 'hold the rocket back' by drag here. It presses on the open end of the bell (the exit plane), which is the term in the equation. Neither NASA Glenn page states 'thrust grows as you climb' in words; it follows from the equation.
- **3.4** [supported] Specific impulse is thrust per unit weight flow of propellant, Isp = F / (mdot g0), and is measured in seconds. A higher Isp means a more efficient engine.
  - NASA Glenn Research Center, Specific Impulse (Beginner's Guide) (https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/specific-impulse/) -- body: "Isp = F / (mdot x g0)"; thrust per unit weight flow of propellant; higher means more efficient
  - MIT OpenCourseWare, Session 2 (16.522) (https://ocw.mit.edu/courses/16-522-space-propulsion-spring-2015/d560a31b4f2a44ebac17fa3f32143602_MIT16_522S15_Lecture2.pdf) -- text: "the specific impulse, or impulse per unit weight of propellant"
- **3.5** [needs_second_source] Air pressure at sea level is about 101 kilopascals, and it falls steadily as you climb. About 11 km up, in the lower stratosphere, it is about 22 to 23 kilopascals.
  - NASA Glenn Research Center, Earth Atmosphere Model (metric) (https://www.grc.nasa.gov/www/k-12/airplane/atmosmet.html) -- body: "air pressure decreases as we increase altitude"; p = 101.29 [...] kPa curve fit; p = 22.65 exp(1.73 - .000157 h) above 11,000 m
  - note: Single source family. Needs NOAA, US Standard Atmosphere 1976 or a textbook. The 22 to 23 kPa value at 11 km is my read of the NASA formula (22.65 x exp(0.003) = 22.7), not a printed number.

## Beat 4: The nozzle, over- and underexpansion

- **4.1** [supported] A nozzle gives most thrust when its exit pressure equals ambient pressure. Because ambient pressure changes with altitude, a simple fixed nozzle is perfectly matched at only one altitude.
  - MIT OpenCourseWare, Lecture 7 (16.50) (https://mitocw.ups.edu.ec/courses/aeronautics-and-astronautics/16-50-introduction-to-propulsion-systems-spring-2012/lecture-notes/MIT16_50S12_lec7.pdf) -- ideal expansion: "it is the condition at which thrust is maximum for a given external pressure p0"
  - Wikipedia (leads to NASA SP-125), Rocket engine nozzle (https://en.wikipedia.org/wiki/Rocket_engine_nozzle) -- Expansion: "The optimal size of a rocket engine nozzle is achieved when the exit pressure equals ambient (atmospheric) pressure."; "a simple nozzle design is only optimal at one altitude"
- **4.2** [supported] Overexpansion: if the exhaust leaves the nozzle at lower pressure than the surrounding air, the nozzle is overexpanded. If the surrounding pressure is far above the exit pressure, the flow can separate from the nozzle wall, which makes the jet unstable and can damage the engine.
  - MIT OpenCourseWare, Lecture 7 (16.50) (https://mitocw.ups.edu.ec/courses/aeronautics-and-astronautics/16-50-introduction-to-propulsion-systems-spring-2012/lecture-notes/MIT16_50S12_lec7.pdf) -- flow separation: separation can occur for "p0/pe above about 2 to 2.5"; separation point moves into the nozzle, reducing effective area
  - Wikipedia, Rocket engine nozzle (https://en.wikipedia.org/wiki/Rocket_engine_nozzle) -- Overexpansion: "if the exhaust is below ambient pressure, then it is overexpanded"; separation when exit pressure is "less than approximately 40% that of ambient"
  - NASA Lewis Research Center, 1959, NASA Memo 5-14-59E, area ratio 48 engine (https://ntrs.nasa.gov/api/citations/19980228034/downloads/19980228034.pdf) -- Performance Comparison: "The flow separation effectively varied the nozzle area ratio from 48 to 16"
  - number: p0/pe about 2 to 2.5 (MIT); exit below about 40% of ambient (Wikipedia, consistent: 1/2.5 = 40%)
  - note: The MIT ratio is a rule of thumb ('about'). Do not state 'damage' as certain; Wikipedia says 'risking exhaust instability and engine damage'. The NASA memo is a real test of an area-ratio-48 engine fired at altitude conditions; useful as evidence that separation shrinks the working bell.
- **4.3** [supported] In vacuum, virtually all nozzles are underexpanded, so a bigger bell always helps; the limit is that a long nozzle has significant mass.
  - Wikipedia (leads to NASA SP-125), Rocket engine nozzle (https://en.wikipedia.org/wiki/Rocket_engine_nozzle) -- Expansion: "In the vacuum of space virtually all nozzles are underexpanded."; "nozzles with larger area ratio are usually more efficient"; "a very long nozzle has significant mass"
  - MIT OpenCourseWare, Lecture 7 (16.50) (https://mitocw.ups.edu.ec/courses/aeronautics-and-astronautics/16-50-introduction-to-propulsion-systems-spring-2012/lecture-notes/MIT16_50S12_lec7.pdf) -- underexpansion: if p0 drops below the ideal matching pressure, "the nozzle becomes underexpanded" and "the flow fills the nozzle"
  - note: MIT does not say 'bigger always helps'; it is implied by the optimum condition (p0 -> 0 means ideal exit pressure -> 0, i.e. unbounded area). Wikipedia is the only explicit source. Treat as supported-by-derivation.
- **4.4** [needs_second_source] Some first-stage engines keep a nozzle extension retracted during the first minutes of flight to avoid flow separation at sea level and deploy it at altitude; RL-10 and RD-58 use extensions.
  - Wikipedia (cites Russian patents and Russian press), Nozzle extension (https://en.wikipedia.org/wiki/Nozzle_extension) -- body: keeping the extension retracted "excludes problems with flow separation at sea level"; "nozzle extensions are used for rocket engines RL-10 and RD-58"
  - note: Single weak source. Optional. NOTE the page does not say what NK-33's gain is beyond '15-20 seconds for near-space conditions'; do not use.
- **4.5** [supported] Goddard's rockets reached over 64 percent efficiency using a nozzle shaped, in his words, "much as is done in the De Laval steam turbine", compared with about 2 percent for an ordinary rocket.
  - Smithsonian Miscellaneous Collections vol. 71 no. 2, A Method of Reaching Extreme Altitudes (1919) (https://epizodyspace.ru/bibl/inostr-yazyki/book/goddard-metod-1919.pdf) -- Introduction: "the efficiency is only 2 per cent"; "the highest efficiency, or rather 'duty', being over 64 per cent"; "much as is done in the De Laval steam turbine"
  - Wikipedia (lead only), Robert H. Goddard (https://en.wikipedia.org/wiki/Robert_H._Goddard) -- Rocket research: de Laval nozzle 'greatly improved efficiency'; two percent to 64 percent (a nearby passage says 'more than 63%')
  - number: 2 percent
  - number: over 64 percent
  - number: slightly under 8,000 ft/s average velocity of ejection (Goddard)
  - note: Wikipedia is internally inconsistent (63% vs 64%); the primary says 'over 64 per cent'. 'Efficiency' here is Goddard's own term ('duty'), not Isp. Second independent source still wanted (Smithsonian, NASA GSFC Goddard biography).
- **4.6** [needs_second_source] Carl Gustaf de Laval (1845 to 1913) was a Swedish engineer and inventor best known for high-speed steam turbines; he developed the divergent nozzle that delivers steam to the turbine blades.
  - Encyclopaedia Britannica, Carl Gustaf Patrik de Laval (https://www.britannica.com/biography/Carl-Gustaf-Patrik-de-Laval) -- body: born May 9, 1845; died February 2, 1913; "divergent nozzle"
  - Smithsonian Miscellaneous Collections, A Method of Reaching Extreme Altitudes (1919) (https://epizodyspace.ru/bibl/inostr-yazyki/book/goddard-metod-1919.pdf) -- Introduction: "much as is done in the De Laval steam turbine"
  - note: Britannica does not use the term convergent-divergent; do not claim he 'invented the rocket nozzle'. Say what the sources say: steam turbine nozzle that Goddard borrowed.

## Beat 5: Same engine, two altitudes (and two Merlins)

- **5.1** [supported] The RS-25 (Space Shuttle Main Engine) at 109 percent power produces about 418,000 lbf at sea level and about 512,300 lbf in vacuum, using the same engine and nozzle.
  - L3Harris Aerojet Rocketdyne (manufacturer), RS-25 Engine Spec Sheet (https://l3harris.com/sites/default/files/2024-07/l3harris-ar-rs-25-spec-sheet.pdf) -- spec table: Maximum thrust (109%): sea level 418,000 lb; vacuum 512,300 lb
  - Historic American Engineering Record, US National Park Service; hosted by NASA, Space Shuttle Main Engine (HAER No. TX-116) (https://www.nasa.gov/wp-content/uploads/2015/12/3.pdf) -- SSME description: About 420,000 lb (sea level) and 512,000 lb (vacuum) at full power level
  - Purdue University AAE Propulsion, Space Shuttle Main Engine (https://engineering.purdue.edu/~propulsi/propulsion/rockets/liquids/ssme.html) -- table: Sea level 408,750 lb (1989), 418,130 lb (1998); vacuum 512,300 lb (1989), 512,410 lb (1998)
  - number: 418,000 lbf sea level
  - number: 512,300 lbf vacuum
  - number: about 94,000 lbf difference (my subtraction)
  - note: Aerojet/L3Harris/rocket.com is one family. HAER and Purdue are independent of it. The 'same nozzle' point: the SSME has a fixed nozzle; the sea-level to vacuum figures are for one engine at one power level. The differing years in Purdue (1989 vs 1998) show the thrust rating moved, so state the power level when quoting. Never mix 100% and 109% numbers. Metric conversion: 418,000 lbf = 1,859 kN; 512,300 lbf = 2,279 kN (my conversion; Wikipedia gives 1,860 and 2,279).
- **5.2** [needs_second_source] RS-25 specific impulse is about 366 seconds at sea level and about 452 seconds in vacuum.
  - Aerojet Rocketdyne (rocket.com), RS-25 Engine (https://www.rocket.com/space/liquid-engines/rs-25-engine) -- spec: Specific impulse: vacuum 452 sec; sea level 366 sec
  - L3Harris, RS-25 Engine Spec Sheet (https://l3harris.com/sites/default/files/2024-07/l3harris-ar-rs-25-spec-sheet.pdf) -- spec table: Specific impulse (vacuum) 452.3 sec
  - Purdue University, Space Shuttle Main Engine (https://engineering.purdue.edu/~propulsi/propulsion/rockets/liquids/ssme.html) -- table: Isp vacuum 453.5 (1989) and 454.4 (1998); sea level blank
  - note: The sea-level 366 figure is only in the Aerojet page (and Wikipedia citing it). Vacuum Isp is confirmed to within 2 seconds by two families. Ratio check (mine): 452/366 = 1.235 and thrust 512.3/418 = 1.226; consistent with constant mass flow.
- **5.3** [derived] The sea-level thrust loss of the SSME is about equal to ambient air pressure times the area of the nozzle exit. The nozzle exit measures 90.7 inches across (2.30 m, area about 4.17 m2); sea-level air pressure (101.3 kPa) times that area is about 422 kN, or about 95,000 lbf, against a measured sea-level to vacuum gap of about 94,300 lbf.
  - HAER / NASA, Space Shuttle Main Engine (HAER No. TX-116) (https://www.nasa.gov/wp-content/uploads/2015/12/3.pdf) -- SSME description: "The SSME nozzle measured 10.3" in diameter at the throat, and 90.7" at the nozzle exit."
  - L3Harris, RS-25 Engine Spec Sheet (https://l3harris.com/sites/default/files/2024-07/l3harris-ar-rs-25-spec-sheet.pdf) -- spec table: 418,000 lb sea level; 512,300 lb vacuum
  - NASA Glenn, Earth Atmosphere Model (https://www.grc.nasa.gov/www/k-12/airplane/atmosmet.html) -- troposphere: p = 101.29 kPa curve base
  - number: 90.7 in = 2.304 m; area = pi/4 x 2.304^2 = 4.168 m2
  - number: 101,325 Pa x 4.168 m2 = 422,300 N = 94,950 lbf
  - number: 512,300 - 418,000 = 94,300 lbf (0.7% apart)
  - note: MY ARITHMETIC, not a published statement. It follows from the thrust equation when mass flow and exhaust speed do not change between sea level and vacuum, which is why it agrees so closely. It is the cleanest on-screen demonstration that the loss is the air pressing on the bell mouth. The fact checker must recompute and decide whether to allow it, ideally with a source for the exit diameter of the modern RS-25 (HAER describes the original SSME). Present as 'about'; nozzle exit diameter source is one document.
- **5.4** [supported] The Falcon 9 first-stage Merlin 1D has a nozzle with an area (expansion) ratio of 16, while the second-stage Merlin Vacuum has a ratio of 165.
  - AIAA Vehicle Guide, Falcon vehicle design (https://aiaa.org/vehicle-guide/vehicles/falcon/vehicle-design) -- table: Merlin 1D expansion ratio 16; Merlin Vacuum expansion ratio 165
  - Wevolver, Merlin Engine (Merlin-1D) - Falcon 9 and Falcon Heavy (https://wevolver.com/specs/merlin-engine-merlin-1d-falcon-9-falcon-heavy) -- spec: Expansion ratio 16:1 (M1D) and 165:1 (MVac)
  - Wikipedia (cites SpaceX), SpaceX Merlin (https://en.wikipedia.org/wiki/SpaceX_Merlin) -- table: MVac 165:1; M1D 'the 2011 design goal was 16'
  - number: 16
  - number: 165
  - note: No SpaceX primary page opened: spacex.com Falcon 9 page returned metadata only. AIAA and Wevolver are secondary. Fact checker: find the SpaceX Falcon User's Guide or an official SpaceX page for the ratio (the Users Guide did not carry it).
- **5.5** [supported] Merlin 1D produces about 190,000 lbf (about 845 kN) at sea level; the Merlin Vacuum produces about 220,500 lbf (981 kN) in vacuum. Merlin Vacuum's specific impulse is in the mid-340s seconds and Merlin 1D's sea-level specific impulse is in the mid-280s seconds.
  - SpaceX, Falcon User's Guide (Sept 2021) (https://www.spacex.com/media/falcon-users-guide-2021-09.pdf) -- vehicle overview: M1D "190,000 lbf thrust per engine at sea level"; MVac "981 kN (Vacuum) (220,500 lbf)"
  - AIAA Vehicle Guide, Falcon vehicle design (https://aiaa.org/vehicle-guide/vehicles/falcon/vehicle-design) -- table: M1D Isp 285 s (sea level); MVac Isp 346 s; MVac 220,500 lbf
  - Wevolver, Merlin Engine (Merlin-1D) (https://wevolver.com/specs/merlin-engine-merlin-1d-falcon-9-falcon-heavy) -- spec: M1D 283 s; MVac 348 s
  - number: 190,000 lbf (845 kN)
  - number: 220,500 lbf (981 kN)
  - number: Isp: M1D 282 to 285 s; MVac 346 to 348 s (sources conflict)
  - note: CONFLICTS: SpaceX's own guide text reads '854 kN (190,000 lbf)' for M1D, but 190,000 lbf is 845 kN, and Wikipedia and Spaceflight101 say 845. Likely a typo (transposition) in the guide; the lbf figure is consistent. Isp: 282/283/285 and 346/348 across sources, so say 'about 280' and 'about 350' or no number. IMPORTANT FRAMING: these are two different engine versions (different nozzle, tuned for different jobs), NOT one engine at two altitudes. Do not present the 845 and 981 as 'sea level vs vacuum of the same engine'. The Merlin 1D vacuum-thrust number (about 914 kN per Wikipedia's Falcon 9 page) was not sourced; do not use.
- **5.6** [needs_second_source] The Merlin Vacuum is built for the second stage: a vacuum-optimised engine with an extended nozzle that is not intended to run at sea level.
  - Spaceflight101, SpaceX Suffers Failure During Merlin 1D++ Engine Testing (https://spaceflight101.com/?p=43774) -- body: second stage uses "a vacuum-optimized engine with extended nozzle"
  - SpaceX, Falcon User's Guide (Sept 2021) (https://www.spacex.com/media/falcon-users-guide-2021-09.pdf) -- vehicle overview: MVac rated at "981 kN (Vacuum)"; no sea-level rating given
  - note: 'Not intended to run at sea level' is inference (the guide only gives a vacuum rating). A statement on why (separation at sea level) from SpaceX was not found. Safe wording: 'rated for vacuum'.
- **5.7** [supported] The Saturn V's F-1 engine produced about 1.5 million pounds of thrust (6.67 million newtons) at sea level.
  - NASA History (SP-4206), Stages to Saturn, ch. 4 (https://www.nasa.gov/wp-content/uploads/static/history/SP-4206/ch4.htm) -- ch. 4: "a normal thrust of 6 670 000 newtons (1 500 000 pounds)"
  - Purdue University AAE, Apollo F-1 (Rocketdyne) (https://engineering.purdue.edu/~propulsi/propulsion/rockets/liquids/f1.html) -- table: Thrust sea level 1,522,000 lb; Isp sea level 265 sec
  - note: Optional first-stage example of a modest-ratio sea-level nozzle. NASA does not say whether 'normal thrust' is sea level; Purdue does. Do not use vacuum numbers for the F-1 (not sourced). Drop if Beat 5 runs long.
