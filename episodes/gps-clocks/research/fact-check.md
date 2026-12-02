# gps-clocks fact check (2026-12-02, research commit 4bf5cec)

Checked cold by a separate agent that did not write the dossier. Every cited URL re-opened (curl for PDFs and pages; fetch tool for pages that block bots). Verdict key: PASS keep as written, FIX use the safe wording, CUT drop.

Counts: PASS 27, FIX 12, CUT 0 (total 39).

## Cross-cutting findings
- Twist survives: the clocks are set slow on the ground before launch (standard practice, 10.22999999543 MHz), the first satellite had a switch because engineers doubted relativity, and the receiver does the leftover eccentricity correction itself. All sourced. Only the 'a minute uses up the whole error budget' line is cut as a fact.
- Dead or moved URLs: gps.gov/systems/gps/performance/accuracy/ (now /gps-accuracy), gps.gov/systems/gps/space/ (404), gps.gov IS-GPS-200N (404; navcen.uscg.gov mirror opened), PSU node/1714 (404 by curl, loads by fetch tool). Springer Ashby LRR blocked bots; the PMC copy (PMC5253894) opened. The APS page for Cocke's PRL could not be opened.
- Kaiser says NTS-2 measurements covered 'the first two hundred days'; Ashby (3 papers) says 20 days / three weeks for the pre-synthesizer interval. Script uses three weeks.
- Receiver clock is not asserted to be quartz; banking and networks are not asserted.
- Re-run arithmetic: 4.4647e-10 x c = 0.1338 m/s (13 cm per second), 8.03 m per minute, 11.6 km per day; 2 m is reached in about 15 s, 7.8 m in about 58 s. Frame as an example.
- Eccentricity: 23 ns per 0.01 of eccentricity (F x sqrt(A) x e). NASA, Ashby LRR and PSU agree; Ashby Physics Today's 28 ns is the outlier.
- 10 vs 11 km a day: 11 km is better supported (Ashby PT, Pascual, NASA slide, arithmetic 11.6); 'more than 10' is safe.
- Frequency offset digits: all sources agree to 10.22999999543 MHz and 4.46 parts in ten billion.

## Per claim
### 1.1 PASS
- Safe wording: The clocks would run about 38 microseconds a day fast. (Say 'about'.)
- Notes: NIST 2026 and NIST 2025 (one publisher), NASA GSFC slide, Pogge (45-7=38), Pascual-Sanchez (38.58 us/d, Eq. 23) all opened. Four independent families. PSU page 404s from curl but loaded through the fetch tool.

### 1.2 PASS
- Safe wording: Speed slows them by about 7 microseconds a day; weaker gravity speeds them up by about 45; net about 38 (gravity wins roughly six to one).
- Notes: NIST 2026 and Pogge opened; Pascual-Sanchez gives 45.7 and 7.1 (net 38.58), so say 'about'. 45/7 = 6.4.

### 1.3 PASS
- Safe wording: Before launch the clock is set slow by about 4.46 parts in ten billion, so 10.23 MHz becomes 10.22999999543 MHz.
- Notes: Opened: IS-GPS-200N 3.3.1.1 (-4.4647E-10, '10.2299999954326 MHz', navcen mirror), PTTI Francis et al ('prior to launch ... -4.465e-10 ... 10.229 999 995 43 MHz'), Ashby Physics Today (4.4645), NASA slide (-4.46475e-10), PSU (10.22999999543). Last digits differ only past the third decimal: use 4.46 and the 10.22999999543 figure. Arithmetic: 10.23 MHz x (1 - 4.4647e-10) = 10,229,999.99543 Hz, 4.567 mHz lower. 'Set slow on purpose', not 'built wrong'.

### 1.4 PASS
- Safe wording: Set slow on the ground so that, once in orbit and seen from the ground, it ticks at the nominal 10.23 MHz.
- Notes: PTTI ('so that on average it appears to run at the same rate as a clock on the ground'), NASA slide, PSU opened. Keep 'as seen from the ground'.

### 1.5 PASS
- Safe wording: Unchanged.
- Notes: NIST 2026, NASA slide (rubidium or cesium), NASA SCaN (redundant atomic clocks), USNO/DVIDS (cesium and rubidium) opened.

### 2.1 PASS
- Safe wording: One nanosecond of timing error is about 30 centimetres of range error.
- Notes: Pascual-Sanchez opened; Ashby LRR (PMC copy) opened ('Timing errors of one ns will lead to positioning errors of the order of 30 cm'). c x 1 ns = 29.98 cm.

### 2.2 PASS
- Safe wording: Left uncorrected, the error would pile up to more than 10 kilometres in a day.
- Notes: Ashby Physics Today ('more than 11 km'), Pascual-Sanchez ('more than 11 km in the horizontal positioning'), NASA slide (~11 km), Pogge (about 10 km a day). Re-run: 38.58 us x c = 11.6 km, 38 us x c = 11.4 km. 11 km is the better-supported figure; 'more than 10' is true under every source.

### 2.3 PASS
- Safe wording: As an example: the drift is about 4.5 parts in ten billion, which is about 13 centimetres of range error every second and about 8 metres after a minute.
- Notes: Recomputed: 4.4647e-10 x 299,792,458 m/s = 0.1338 m/s; x 60 s = 8.03 m. Cross-check from 38.58 us/day: rate 4.465e-10, same result. Frame as an arithmetic example derived from the sourced rate and c, not as a measured quantity.

### 2.4 FIX
- Safe wording: As an example: that drift grows about 13 centimetres every second. GPS.gov's commitment for signal-in-space range error is about 2 metres (95 percent). At 13 cm a second, the drift would pass 2 metres in about 15 seconds. Do not say 'a minute uses up the whole error budget'.
- Notes: GPS.gov accuracy page opened at https://www.gps.gov/gps-accuracy (the cited /systems/gps/performance/accuracy/ URL now 404s): commitment is a daily global-average URE of 2.0 m or better at 95 percent, and the page says URE is not user accuracy. The quoted 7.8 m 'worst case pseudorange accuracy' is NOT on the current page, and the 2020 SPS Performance Standard (opened via fetch) does not contain 7.8 either (it lists 3.8, 7.0, 9.7 m). So the 7.8 m framing is cut. 'Budget' is loosely defined: Kaiser and AIP say 'within a few seconds', Pascual says 'a few minutes', Pogge says 'false after only 2 minutes'. Arithmetic: 2 m / 0.1338 = 14.9 s; 7.8 m / 0.1338 = 58 s; 2 min = 16 m. Give the arithmetic as an example, name no single budget as fact.

### 3.1 FIX
- Safe wording: Physicist Carroll Alley ran the numbers on Cocke's 1966 analysis for GPS and got about 445 trillionths: orbiting clocks would tick that much faster. He found some Air Force and contractor people doubted the effects were real.
- Notes: Kaiser (445 trillionths; 'considerable uncertainty among the Air Force and contractor personnel'; 'some project engineers remained skeptical'), AIP (same family), and independently Ashby 1997 ('there were some who doubted that relativistic effects were real') and Ashby Physics Today ('uncertainty as to its magnitude, and even its sign'). Skepticism now has two families. 'Late 1960s' is NOT stated in any opened source: drop the date. Ashby's full calculation is 446.47 (446.5), Kaiser/Alley 445; say 'about 445'.

### 3.2 FIX
- Safe wording: The first GPS test satellite, NTS-2, launched in June 1977 with the first cesium clock in orbit. Engineers built in a way to switch the correction on, ran the clock uncorrected for about three weeks to measure its rate, then switched it on.
- Notes: Ashby 1997 (arXiv gr-qc/9702010): 'about 20 days'; Ashby LRR via PMC: 'about 20 days'; Ashby Physics Today: 'three weeks'. Kaiser says the measured drift covered 'the first two hundred days after launch' (conflict, probably a different window). Use 'about three weeks', attribute to Ashby, never '200 days'. June 1977 confirmed by Ashby, Kaiser and AIP. 'First' = AIP ('Its first satellite, NTS-2') and Ashby PT ('the first GPS satellite was launched in 1977'). Mechanism differs: Ashby says a frequency synthesizer in the clock system, Kaiser says a command to the onboard computer to change its reported rate; say only 'a switch'.

### 3.3 FIX
- Safe wording: The clock measured about 442.5 parts in a trillion fast against the prediction: a match to about one percent. Give no prediction number.
- Notes: 442.5 confirmed in three sources (Ashby 1997, Ashby LRR, Kaiser). Prediction differs: Kaiser 445 (0.56 percent off), Ashby 446.5 (3.97 off = 0.89 percent; Ashby says 'about a 1% validation'). 'Within half a percent' is only true against the 445 figure, so use 'about one percent', which holds for both.

### 3.4 PASS
- Safe wording: The correction was built in as a switch because some people doubted the effect; if it had not shown up, controllers could have left it off.
- Notes: Kaiser (switch; 'If the relativistic corrections failed to show up, the engineers could simply send a second command ... resetting its software to default mode'), AIP, Ashby 1997 (synthesizer 'so that after launch, if in fact the rate ... was that predicted by GR, then the synthesizer could be turned on'). Say 'a switch'.

### 3.5 PASS
- Safe wording: Optional aside: in 1971 Hafele and Keating flew four cesium clocks around the world twice on scheduled airliners. East: lost about 59 ns (predicted 40). West: gained about 273 ns (predicted 275).
- Notes: USNO/DVIDS and HyperPhysics opened, numbers match. Error bars are large (+/-10, +/-7 measured; +/-23, +/-21 predicted); say 'about'. Not GPS design history.

### 3.6 FIX
- Safe wording: The offset is applied on the ground before launch (the factory offset). Some newer clocks are fine-tuned after reaching orbit.
- Notes: Now directly sourced, all opened: Ashby LRR via PMC ('This adjustment is accomplished on the ground before the clock is placed in orbit'), Ashby Physics Today ('Nowadays the rate of every orbiting GPS clock is adjusted by this factory offset before launch'), PTTI ('the clock is given a fractional rate offset prior to launch'), Kaiser ('began preparing the onboard satellite computers with a factory offset prior to launch'). Caveat in Ashby's AAPT paper: for newer rubidium clocks 'frequencies may be bumped during launch so they are measured after orbit insertion' and corrections are sent in the nav message. So do not say every satellite, always, was pre-set; say 'as a rule' / 'from the start'. Also: Kaiser describes the offset as applied to the computer's reported rate, PTTI/Ashby to the clock rate; say 'the satellite is set up'.

### 4.1 PASS
- Safe wording: Speed makes the clock tick slower: about 7 microseconds a day at about 4 km/s.
- Notes: NIST, Ashby PT (about 4 km/s), PSU (3.874 km/s), Pascual (7,100 ns/d) opened.

### 4.2 PASS
- Safe wording: Weaker gravity makes it tick faster: about 45 microseconds a day, roughly six times the speed effect.
- Notes: NIST, Pogge, Pascual (45.7) opened. 45/7 = 6.4.

### 4.3 PASS
- Safe wording: GPS satellites orbit at about 20,200 km and circle the Earth about twice a day.
- Notes: The gps.gov/systems/gps/space URL now 404s. Replaced by opened NASA SCaN (20,200 km, every 12 hours), NASA GSFC slide (~20,200 km), USNO/DVIDS ('orbits the Earth twice per day at an altitude of 20,200 km'), Pogge (about 12 hours).

### 4.4 PASS
- Safe wording: The two effects cancel at an orbit radius of about 9,500 km from Earth's centre, about 3,000 km above the ground. Lower orbits run slow, higher ones fast.
- Notes: Two Ashby papers, both opened: LRR via PMC ('The effects cancel at a = 9545 km') and Physics Today ('At a radius of 9550 km, about 3000 km above the ground, the gravitational and Doppler effects cancel'). Independent re-derivation: gravity term (W0 - GM/r)/c^2 equals speed term GM/(2r c^2) when r = 3GM/(2 W0) with GM = 3.986004e14 and geoid potential W0 = 6.26369e7 m2/s2, giving 9,545.5 km, altitude 3,167 km above a 6,378 km radius. Same author twice, but the physics reproduces. Use rounded numbers.

### 5.1 PASS
- Safe wording: Unchanged.
- Notes: NASA slide, NASA SCaN, Pascual, Ashby PT opened.

### 5.2 PASS
- Safe wording: Four satellites for four unknowns: x, y, z and the receiver's clock error.
- Notes: NASA slide ('four unknowns: three components of position, receiver clock bias'), Pascual, Ashby PT opened.

### 5.3 PASS
- Safe wording: A position good to about a metre needs the receiver clock known to about 3 nanoseconds. Do not claim receivers use quartz.
- Notes: NASA slide ('~1 m implies knowledge of the receiver clock to within ~3 ns'). 1 m / c = 3.34 ns; 3 ns = 0.9 m.

### 5.4 PASS
- Safe wording: As an example: the signal from a satellite straight overhead takes about 0.07 seconds; one near the horizon takes up to about 0.086 seconds.
- Notes: Derived: 20,200 km / c = 67 ms; slant at the horizon sqrt(26,560^2 - 6,378^2) km = 25,780 km = 86.0 ms. PTTI quotes 86 ms as the propagation time in its Sagnac example. 'Tens of milliseconds' is right.

### 5.5 PASS
- Safe wording: From nearly anywhere on Earth at least four satellites are above the horizon, up to about twelve.
- Notes: gps.gov/systems/gps/space 404s now. Opened instead: Pogge ('at least 4 ... up to 12 visible'), Ashby Physics Today ('at least four are above the horizon at any time').

### 5.6 FIX
- Safe wording: Uncorrected, the clocks would soon make GPS positions and timing useless (NIST's wording). Leave out banking and networks.
- Notes: Now three sources: NIST 2026 ('would quickly make their positioning and timing signals useless'), Pogge ('false after only 2 minutes ... utterly worthless'), Pascual ('would not be operative after a few minutes'). Banking is unsourced: cut.

### 6.1 PASS
- Safe wording: GPS orbits are slightly elliptical, which adds a small repeating clock error about every 12 hours.
- Notes: Ashby PT ('periodic shift of the clock's rate with a period of almost 12 hours'), Pascual, Ashby LRR opened.

### 6.2 FIX
- Safe wording: The orbit-shape effect is tens of nanoseconds at most. For an orbit that is 1 percent eccentric it peaks at about 23 nanoseconds, roughly 7 metres of range; 'up to about 75 ns' is the ceiling for the largest allowed eccentricity.
- Notes: Conflict resolved by arithmetic: F x sqrt(A) x e = 4.4428e-10 x 5154 x e = 22.9 ns per 0.01 of eccentricity (e = 0.02: 45.8 ns; e = 0.03: 68.7 ns, 20 m). So Ashby LRR (23 ns at e = 0.01), NASA slide ('up to 23 ns, ~7 meters') and PSU (45.8 ns at e = 0.02) AGREE; they are different eccentricities. Ashby Physics Today's 28 ns at 1 percent is the outlier (likely an error); Ashby AAPT gives 75 ns as the maximum. Rule: either say 'tens of nanoseconds' or give 23 ns with 'for a 1 percent eccentric orbit'; never quote 28.

### 6.3 PASS
- Safe wording: The satellite broadcasts its orbit and the receiver does this correction itself, with a formula proportional to the eccentricity and the sine of the orbit angle. No sign is needed.
- Notes: IS-GPS-200N (F = -4.442807633e-10; 'the user's equipment must determine the requisite relativistic correction'; clock coefficients exclude it), PSU ('eliminated by a calculation in the GPS receiver itself'), Navipedia ('applied by the user receiver software'), Ashby AAPT ('every receiver is supposed to contain relativity software') opened. Sign convention differs (Ashby +, IS-GPS-200 -): do not show a sign.

### 6.4 PASS
- Safe wording: Unchanged.
- Notes: IS-GPS-200N ('alternative but equivalent expression' -2(R.V)/c^2) and Navipedia (-2 r.v/c^2) opened; Ashby LRR states the same equivalence (not re-opened in that section).

### 6.5 PASS
- Safe wording: Optional: the broadcast format allows eccentricities from 0 to 0.03.
- Notes: IS-GPS-200N Tables 20-III and 20-VI list 'Valid Range 0.0 to 0.03'. This is a format range, not a claim about real satellites. Consistent with Ashby AAPT's 75 ns ceiling (0.03 x 22.9 = 69 ns).

### 7.1 FIX
- Safe wording: NIST calls GPS 'in a way ... the longest-running test we have of Einstein's theories', and the USNO says relativity has become a routine part of the GPS solution. Attribute it to NIST.
- Notes: NIST 2026 ('has proved to be the longest-running test'), NIST 2025 ('could be seen as the longest-running test'), USNO/DVIDS ('routine part of the solution'). It is an interpretive phrase, so name NIST as the speaker rather than state it as bare fact.

### 8.1 PASS
- Safe wording: Albert Einstein, 1879 to 1955. Special relativity 1905, general relativity 1915.
- Notes: Nobel (born 14 March 1879, died 18 April 1955), NIST 2025 (1905 special, 1915 general), Kaiser ('between 1905 and 1915').

### 8.2 FIX
- Safe wording: Joseph Hafele, a physicist at Washington University in St. Louis, and Richard Keating, an astronomer at the US Naval Observatory, flew atomic clocks around the world in October 1971.
- Notes: USNO/DVIDS: Hafele 'an assistant professor of physics', Keating 'an astronomer at USNO', experiment October 1971. 'Professor' overstated: use 'physicist' or 'assistant professor'.

### 8.3 FIX
- Safe wording: Cocke, a physicist at the Aerospace Corporation, published an early analysis of relativity and satellite clocks in 1966. Say 'Cocke' only.
- Notes: Kaiser (W. J. Cocke, civilian contractor at Aerospace; PRL 16 (1966) 662-4) and AIP (John Cocke, Cornell-trained physicist, Aerospace) agree but are one source family. The PRL page itself could not be opened (permission blocked). First name conflicts (W. J. vs John), so surname only. Kaiser's title for the paper is 'Relativistic Corrections for Terrestrial Clock Synchronization'.

### 8.4 FIX
- Safe wording: Physicist Carroll Alley, who consulted for the Air Force on GPS, ran the numbers for the clock-rate offset.
- Notes: AIP gives 'University of Maryland physicist ... consulted for the Air Force'; Kaiser says 'Physicist Carroll Alley, who consulted for the Air Force on the GPS project, ran the numbers' but does not mention Maryland. Drop the affiliation or credit it to AIP only. Ashby PT cites Alley (NATO ASI 1981) so he is real and relevant.

### 8.5 PASS
- Safe wording: Unchanged.
- Notes: Kaiser ('Harvard-trained physics professor at the University of Colorado, Boulder'), Ashby PT byline, AIP (1979 Radio Science article with Allan) opened.

### 8.6 FIX
- Safe wording: David Allan, a clock physicist at the National Bureau of Standards in Boulder, who co-wrote the 1979 article with Ashby. Drop the 'chief of the Time and Frequency Coordination Group' title.
- Notes: The title is in Kaiser and AIP only (one family). A NIST-hosted Allan paper (tf.nist.gov/general/pdf/2082.pdf) confirms 'Time and Frequency Division, National Bureau of Standards, Boulder' and the Allan variance; the Wikipedia summary agrees he worked for NBS in Colorado.

### 8.7 PASS
- Safe wording: Roger Easton, at the US Naval Research Laboratory, proposed Timation, time-based satellite navigation.
- Notes: Kaiser, AIP, and the National Inventors Hall of Fame page (Timation, proposed by NRL, developed by Easton; US patent 3,789,409) opened. NRL's own page returned 403. Do not add 'atomic clocks' for Timation unless taken from AIP's wording.

### 8.8 PASS
- Safe wording: Brad Parkinson, an Air Force colonel, led the GPS Joint Program Office from 1973.
- Notes: Kaiser ('by autumn 1973 ... under the leadership of Air Force Colonel Brad Parkinson'), GPS.gov Advisory Board bio ('first Director of the GPS Joint Program Office ... as an Air Force Colonel'), MIT Aero-Astro ('assigned to head the Joint Services Program Office in 1973'), Stanford ('chief architect ... Air Force colonel in 1973'). Three independent families.
