# Research dossier: GPS satellite clocks (candidate episode `gps-clocks`, no episode number yet)

Readable companion to `claims.json` (39 claims, beats 1 to 8). Researched 2026-12-02, dossier mode. NOT fact-checked. Every URL was opened with the WebFetch tool, which returns short extracted fragments; quotes are `webfetch_fragment`, not raw text. Two sources failed to open (Britannica, link.springer.com main URL; the springer `%2F` variant worked but was truncated at 100,000 chars, so Ashby LRR figures not found in the fetch may still be in the paper). The fact checker must re-open everything.

## Read this first

1. **The twist holds, with one wording fix.** Satellite clocks are set before launch to a deliberately off-nominal frequency, 10.22999999543 MHz instead of 10.23 MHz, a fractional offset of about -4.46e-10 (1.3, 1.4). Four sources agree. But "built wrong" is too strong: the clock is set wrong *on the ground* so it is right *in orbit*. Better: "set to tick slow on purpose".
2. **The figures check out.** About 38 microseconds a day net, from about +45 (gravity) and about -7 (speed) (1.1, 1.2). NIST, NASA Goddard, Pogge and Penn State agree; Pascual-Sanchez gives 45.7 and 7.1 and a net of 38.58.
3. **Error growth: "10 km a day" is a rounded figure.** Ashby (Physics Today) and Pascual-Sanchez say more than 11 km a day; Pogge says about 10 km. My arithmetic: 38.6 us x c = 11.6 km. Script: "more than ten kilometres a day" (2.2). The per-second and per-minute rates (13 cm per second, 8 m per minute) are derived by me, not sourced (2.3).
4. **Half-truths to avoid.** The offset is NOT the only correction. The eccentricity term (6.3) is computed in the receiver; the broadcast clock coefficients exclude it (IS-GPS-200). The constant offset is in the satellite hardware (a frequency synthesizer, per Ashby), not in the clock "mechanism". GPS has since had many other corrections (Sagnac, controllers steering clocks); none are in this dossier except Sagnac (not claimed).
5. **Conflicting numbers (say without the number or with 'about'):** eccentricity amplitude (23 ns Ashby LRR; 28 ns Ashby Physics Today; 45.8 ns Penn State, 6.2); pre-launch fractional offset digits (4.4647 LRR, 4.4645 PT, 4.46475 NASA, 4.465 PTTI, 1.3); NTS-2 prediction (445 Kaiser, 446.5 Ashby, 3.3); 10 km vs 11 km (2.2).
6. **Surprising historical fact:** the first satellite, NTS-2 (June 1977), shipped with the relativity correction as a *switch* because some engineers did not believe it. It was left off for about 20 days; the clock gained 442.5 parts in 10^12, within about half a percent of prediction, and then it was switched on (3.2 to 3.4). This is the best story in the dossier.

## Three most surprising true facts (hook and title)

1. **The clocks are set to tick slow before launch**, to 10.22999999543 MHz, so that they come out right once in orbit (1.3, 1.4). Title territory: "GPS Clocks Are Set Wrong On Purpose".
2. **Without the fix the error would be more than 10 km after one day, and about 8 metres after one minute**, which alone is the whole error budget GPS.gov quotes (7.8 m) (2.2 to 2.4). The second half is derived, so confirm.
3. **The first satellite had a switch, because the engineers did not trust Einstein.** They left it off for 20 days, measured 442.5 parts in a trillion, and then turned it on (3.1 to 3.4).

Bonus: **the two effects fight 6 to 1** (+45 vs -7 us/day) (1.2). And **your phone corrects the leftover orbit-shape error itself, every second** (6.3).

## Beat 1: The setting (about 1:30)
- **1.1 [supported]** Uncorrected, GPS clocks run about 38 us/day fast relative to ground. NIST 2026, NASA Goddard (Moreau, Winternitz 2012, "Without this offset ... ~38 us per day"), Pogge (Ohio State), Penn State.
- **1.2 [supported]** 38 = +45 (weaker gravity, general relativity) - 7 (orbital speed, special relativity). NIST 2026, Pogge, Pascual-Sanchez (45.7, 7.1).
- **1.3 [supported]** Set before launch to 10.22999999543 MHz, fractional offset about -4.46e-10. Ashby LRR (Eq. 35), IS-GPS-200 3.3.1.1 (10.2299999954326 MHz), PTTI paper ("prior to launch ... -4.465e-10"), Penn State. Conflict in last digits.
- **1.4 [supported]** The clock then appears at the nominal 10.23 MHz in orbit. Penn State, NASA, PTTI.
- **1.5 [supported]** Satellites carry rubidium or cesium atomic clocks. NASA GSFC, NASA GPS page, NIST.

## Beat 2: How big the error gets (about 1:30)
- **2.1 [supported]** 1 ns = about 30 cm of ranging. Ashby LRR, Pascual-Sanchez.
- **2.2 [supported]** More than 10 km a day if uncorrected (Ashby and Pascual-Sanchez: more than 11 km; Pogge: about 10 km).
- **2.3 [derived]** 4.4647e-10 x c = 13 cm per second; about 8 m a minute.
- **2.4 [derived]** GPS.gov worst-case user pseudorange accuracy 7.8 m (95%); so about a minute of drift uses the whole budget. Alley's view per Kaiser/AIP: "within seconds".

## Beat 3: How we know, and the switch (about 2:30)
- **3.1 [supported]** Cocke (1966) and Alley (late 1960s) predicted 445 trillionths faster; engineers were skeptical. One family (Kaiser, AIP).
- **3.2 [supported]** NTS-2 launched June 1977 with the first cesium clock in orbit; ran about 20 days uncorrected; then the synthesizer was turned on. Ashby 1997, Ashby LRR, Kaiser.
- **3.3 [supported]** Measured +442.5 ppt (parts per trillion) vs about 445 to 446.5 predicted; within 0.56% (Kaiser).
- **3.4 [supported]** The switch: Kaiser says the engineers commanded the onboard computer to change the reported clock rate; Ashby says a frequency synthesizer. Say "a switch".
- **3.5 [supported, optional]** Hafele-Keating 1971 (airliner clocks). USNO, HyperPhysics.
- **3.6 [needs_check]** That operational satellites were launched pre-set: no direct source yet. PTTI says "prior to launch" for the clock design; fact checker to confirm or drop.

## Beat 4: Why the clocks run fast (about 1:30)
- **4.1 [supported]** Speed: about 4 km/s costs about 7 us/day.
- **4.2 [supported]** Gravity: weaker at altitude, gains about 45 us/day.
- **4.3 [supported]** Orbit about 20,200 km, twice a day.
- **4.4 [needs_check]** The effects cancel at a radius of about 9,545 km (about 3,170 km above the surface, my subtraction); single source (Ashby LRR). Good visual if confirmed: a slider on orbit height, the clock rate crossing zero.

## Beat 5: Turning timing into position (about 2:00)
- **5.1 [supported]** Receiver measures the signal's transit time; range = c x time. NASA GSFC, NASA GPS page, Pascual-Sanchez, Ashby PT.
- **5.2 [supported]** Four satellites because four unknowns (x, y, z, time). Pascual-Sanchez, NASA GSFC, Ashby PT, Ashby LRR.
- **5.3 [supported]** 1 m accuracy needs the receiver clock to about 3 ns (NASA). Claim of "cheap quartz receiver clock" is NOT sourced; do not say it.
- **5.4 [derived]** Overhead path 20,200 km / c = about 0.07 s. NASA Space Math uses 0.088 s for 26,560 km (the orbit radius, not a ground path).
- **5.5 [supported]** At least four satellites visible nearly anywhere.
- **5.6 [needs_check]** NIST: the discrepancy "would quickly make their positioning and timing signals useless".

## Beat 6: The correction your receiver does (about 1:30)
- **6.1 [supported]** Orbits are slightly elliptical; periodic clock-rate shift, period almost 12 h. Ashby PT, Pascual-Sanchez, Ashby LRR.
- **6.2 [supported]** Magnitude "tens of nanoseconds", "several metres". Conflicts: 23 ns, 28 ns, 45.8 ns.
- **6.3 [supported]** Receiver applies delta t_r = F e sqrt(A) sin E, F = -4.442807633e-10 (IS-GPS-200 20.3.3.3.3.1; Ashby LRR Eq. 39; Penn State). The broadcast coefficients exclude it ("the user's equipment must determine the requisite relativistic correction").
- **6.4 [supported]** Exact equivalent 2 r.v / c^2 (Ashby LRR Eq. 40, IS-GPS-200).
- **6.5 [needs_check]** Allowed e from 0 to 0.03 (single source).

## Beat 7: Close (about 0:30)
- **7.1 [supported]** GPS is "the longest-running test we have of Einstein's theories" (NIST); routine part of the solution (USNO).

## Beat 8 People: one line each (claims 8.1 to 8.8)
- **Albert Einstein** (1879 to 1955): theoretical physicist whose relativity theories predict both effects. Single source for dates (Nobel). Years of special/general relativity not sourced here.
- **Joseph Hafele**: physics professor at Washington University in St. Louis; **Richard Keating**: astronomer at the US Naval Observatory. Flew clocks in 1971.
- **John (W. J.) Cocke**: civilian astrophysicist at the Aerospace Corporation; 1966 Physical Review Letters paper on relativity and clock synchronization.
- **Carroll Alley**: University of Maryland physicist, Air Force consultant; calculated the 445 ppt offset.
- **Neil Ashby**: physics professor, University of Colorado Boulder; wrote the 1979 paper with Allan and the Living Reviews paper.
- **David Allan**: chief of time and frequency coordination, National Bureau of Standards, Boulder.
- **Roger Easton**: Naval Research Laboratory; proposed Timation, a navigation system built on atomic clocks.
- **Brad Parkinson**: Air Force colonel who led the GPS Joint Program Office from autumn 1973.
Only Hafele/Keating, Cocke, Alley and Ashby have two sources (and Kaiser/AIP count once). Use as few names as the script needs.

## Not found / not researched
- A source that satellites were launched pre-set as a matter of routine (3.6).
- Quartz oscillator in receivers; Sagnac effect beyond a single mention (Ashby PT: about 200 ns around the equator) not claimed.
- Hardware detail of the synthesizer and any picture of the payload.
- Whether controllers adjust the GPS clocks further (they do; PSU says control segment corrects via broadcast; not claimed).
- Competition: only a search listing (MinutePhysics "GPS, relativity, and nuclear detection", Britannica video, Flixxy). Not watched, not verified.
