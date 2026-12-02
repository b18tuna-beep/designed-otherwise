# Rocket fact check (2026-12-02, research commit 8899fd8)

Checked cold in a fresh clone: sources reopened where reachable (NYT archive and NYT-hosted PDF: 403 blocked, so NYT text is secondary; archive.org 503; spacex.com guide, NASA, MIT, Smithsonian, Purdue, Britannica, Wikipedia opened). Verdict key: PASS keep as written, FIX use the safe wording, CUT drop.

Counts: PASS 14, FIX 11, CUT 1 (total 26).

## Core twist
Survives with the precision the dossier already flags: ambient pressure subtracts from one engine's thrust through the exit-plane term (pe - p0) x Ae, so the same engine does better in vacuum (RS-25: about 418,000 vs about 512,300 lbf, a 94,300 lbf gap that matches p0 x exit area to 0.7 percent). The script must not say a rocket 'pushes against' air or that air 'holds it back'; and Merlin 1D vs Merlin Vacuum are two engines, not one at two altitudes.

## Cross-cutting findings
- NYT 1920: the 'does not know the relation of action to reaction' clause is the subject of 'to say that would be absurd'; the Times then wrote 'Of course he only seems to lack the knowledge ladled out daily in high schools'. Never present it as a flat statement (claim 1.2).
- NYT 1969: closing text identical in three reproductions (crossingwallstreet, Kottke, Wikipedia p. 43); page 12 for 1920 (Wikipedia). Archive page and PDF unreachable: keep quotes under about 15 words.
- RS-25 area ratio: 77.5:1 (HAER, Purdue; equals (90.7/10.3)^2) vs 69:1 (Aerojet, Boeing/NTRS, Wikipedia body). Unreconciled: say it without the number. Claim 5.3 uses the exit diameter, not the ratio, and the thrust gap itself back-solves to a 90.4 in exit.
- Merlin: SpaceX's 854 kN is a typo for 845 kN (190,000 lbf = 845.2 kN). MVac 165:1 is in SpaceX's own guide; M1D 16:1 is secondary only. Isp figures conflict (282/283/285 and 311/346/348): use none.
- RS-25 sea-level Isp 366 s now has the Boeing Rocketdyne NTRS paper plus a thrust-ratio check (366/452 = 0.81 vs 1,770/2,190 = 0.81).
- Goddard 2 to 64 percent: primary says 'over 64'; NASA GSFC says 'up to 63'; say 'over 60'. It is energy efficiency of powder rockets and credits chamber plus nozzle, not Isp.
- Hook line 3 in the dossier ('nozzle is the very part...') must say chamber and nozzle.

## Per claim
### 1.1 FIX
- Safe wording: The New York Times ran an editorial about Robert Goddard on 13 January 1920, in its "Topics of the Times" column, headed "A Severe Strain on Credulity".
- Notes: Date and headline: Smithsonian, Astronomy and Wikipedia (cites NYT 13 Jan 1920 p. 12). Column name: Gizmodo/RF Cafe and Wikipedia. nytimes.com returns 403 here (SITE_BLOCKED), so the archive page itself was not opened. 'Unsigned' rests on Wikipedia alone: dropped. Do not name an author.

### 1.2 FIX
- Safe wording: The Times wrote that a rocket needs "something better than a vacuum against which to react", and that Goddard "only seems to lack the knowledge ladled out daily in high schools." Do not say the Times flatly stated he 'does not know' action and reaction.
- Notes: Verbatim 1920 sentence (as quoted inside the 1969 correction, crossingwallstreet.com, and in the Rice/spy-hill reproduction): 'That Professor Goddard, with his "chair" in Clark College and the countenancing of the Smithsonian Institution, does not know the relation of action to reaction, and of the need to have something better than a vacuum against which to react -- to say that would be absurd. Of course he only seems to lack the knowledge ladled out daily in high schools.' So the 'does not know' clause is the subject of 'to say that would be absurd'; it is mock-deference, not a flat statement. The drafted claim 1.2 misrepresented that. Keep each quote under 15 words. NASA's image article also has the 'ladled out' line (with a duplicated 'the').  All reproductions are secondary; wording is consistent across four (Rice via spy-hill, scifiwright, crossingwallstreet, NASA).

### 1.3 FIX
- Safe wording: On 17 July 1969 the Times ran a short item headed "A Correction". It said it was "now definitely established that a rocket can function in a vacuum as well as in an atmosphere", and ended "The Times regrets the error."
- Notes: Date/headline/page: Wikipedia (NYT 17 Jul 1969 p. 43), crossingwallstreet.com reproduction, Kottke (links NYT-hosted PDF graphics8.nytimes.com/.../spacecorrection.pdf, itself 403 here), NASA ('issues a correction' 17 Jul 1969). Text of the closing paragraph is identical in crossingwallstreet, Kottke and Wikipedia: 'Further investigation and experimentation have confirmed the findings of Isaac Newton in the 17th Century and it is now definitely established that a rocket can function in a vacuum as well as in an atmosphere. The Times regrets the error.' (original capitalises 'Century'; Kottke's blog misspells Isaac). Use the three short quotes only; the 'Newton' clause is optional and should be paraphrased. The item is three paragraphs and opens by summarising the 1920 editorial. Not seen: the NYT page or PDF itself.

### 1.4 PASS
- Safe wording: Unchanged. Say the correction ran the day after launch while Apollo 11 was on its way; landing 20 July.
- Notes: NASA Apollo 11 page: launch 16 July 1969; moonwalk dated 20 July 1969 by caption; crew Armstrong, Aldrin, Collins. 'On its way' follows from the dates.

### 1.5 PASS
- Safe wording: Unchanged.
- Notes: Britannica: 1882 to 1945, 'A Method of Reaching Extreme Altitudes' 1919, 16 March 1926 Auburn, Massachusetts (aunt's farm), physics at Clark. Smithsonian and Wikipedia agree.

### 1.6 PASS
- Safe wording: Unchanged.
- Notes: Britannica Newton: 1642 to 1727, English, three laws of motion foundational.

### 2.1 FIX
- Safe wording: Goddard ran his rocket experiments in a vacuum chamber in 1919 and reported that exhaust velocities in vacuum were generally as large as, or larger than, in air. Do not give a percentage.
- Notes: Primary (Smithsonian Misc. Collections 71(2), 1919): 'There is a general tendency for the velocities in vacuo to be larger than those in air' for same chamber length. Tank pressure 7.5 to 0.5 mm Hg; no appreciable pressure dependence in that range. Goddard himself says the higher vacuum velocities seem 'explicable only by ... conditions of ignition different in vacuo', and the best result may be good ignition. Tests used powder charges in steel chambers, not liquid engines. The 'not merely an effect of reaction against the air' line is in the Conclusions but its context (the paper's discussion of the flash/jet) is ambiguous in the extracted text; do not quote it. Wikipedia '20 percent' stays dropped. Smithsonian page 'proved in 1916' is a secondary summary; do not use the year.  Smithsonian transcription page 25 only shows the theory section header and methods.

### 2.2 PASS
- Safe wording: Unchanged (optional colour). Goddard wrote to the Smithsonian on 27 September 1916 saying he could not continue the work unassisted; in January 1917 it granted $5,000.
- Notes: SI Archives: letter 27 Sep 1916 from Goddard at Clark College, quote 'now that I cannot continue the work unassisted'. NASA GSFC Stargaze: 'In January 1917 the Smithsonian responded with a grant of $5000'.

### 3.1 PASS
- Safe wording: Unchanged.
- Notes: NASA Glenn (third-law thrust; rockets can generate thrust in vacuum) and MIT 16.522 Eq. 17 ('When operating in vacuum (pa = 0), we have direct jet thrust and pressure thrust') confirmed.

### 3.2 PASS
- Safe wording: Unchanged. F = mdot*Ve + (pe - p0)*Ae.
- Notes: MIT 16.522 text opened: F = mdot ue + (pe - pa)Ae. MIT 16.50 lec 7 opened (thrust 'can be written' same form). NASA Glenn thrust-equation page loaded. Two institutions plus NASA.

### 3.3 PASS
- Safe wording: Unchanged. Keep the precise form: the air presses on the open mouth of the bell (the exit-plane term), not 'against' the rocket.
- Notes: NASA Lewis memo 5-14-59E opened: thrust corrected for exit-to-ambient pressure difference; 'for vacuum conditions the ambient pressure was set equal to zero'. MIT and Wikipedia agree.

### 3.4 PASS
- Safe wording: Unchanged.
- Notes: NASA Glenn and MIT 16.522 ('impulse per unit weight of propellant').

### 3.5 PASS
- Safe wording: Air pressure at sea level is about 101 kilopascals and falls as you climb. At 11 km, the height of airliners, it is about 23 kilopascals, roughly a fifth.
- Notes: Three sources now: NASA Glenn model (22.7 kPa at 11,000 m from both formulas), ISA table via Wikipedia (101,325 Pa; 22,632 Pa at 11,000 m), Cambridge Engineering Dept notes ('23 kPa at ... 11 km'). 22.6/101.3 = 0.223, 'roughly a fifth' ok.

### 4.1 PASS
- Safe wording: Unchanged.
- Notes: MIT 16.50 ('thrust is maximum for a given external pressure p0') and Wikipedia rocket engine nozzle (optimal when exit pressure equals ambient; simple nozzle optimal at one altitude).

### 4.2 FIX
- Safe wording: If the air outside is much higher in pressure than the exhaust leaving the bell, the nozzle is overexpanded and the flow can separate from the wall, which makes the jet unstable. Give no ratio.
- Notes: MIT 16.50: nozzle stays full for p0/pe below about 2 to 2.5; above that separation can occur. Wikipedia gives two thresholds on one page (about 40 percent, and 30 to 45 percent of ambient) and cites neither. NASA memo: engine rated at area ratio 48 separated at sea level at an effective area ratio of 16, separation pressure about 0.5 of ambient (opened). 'Damage' is Wikipedia only: say 'unstable', not 'damaged'.

### 4.3 FIX
- Safe wording: In vacuum a nozzle can keep adding thrust as it gets bigger; the limit is the weight of a very long bell.
- Notes: Wikipedia: 'In the vacuum of space virtually all nozzles are underexpanded'; larger area ratio usually more efficient; long nozzle has significant mass. MIT: underexpansion when p0 falls below the matching pressure. 'Always helps' is a derivation, not stated: dropped 'always'.

### 4.4 CUT
- Safe wording: Drop.
- Notes: Wikipedia 'Nozzle extension' (single weak source, cites Russian patents/press) says the retracted-extension example is NK-33; RL-10 and RD-58 are named only as upper-stage engines with extensions, and are not retracted-at-liftoff first-stage engines. The claim as drafted conflates them. Wikipedia 'Expanding nozzle' offers no support (one irrelevant reference). RL10 manufacturer page blocked (robots). No second source. Not needed for the story.

### 4.5 FIX
- Safe wording: Goddard wrote that an ordinary rocket wasted nearly all its energy, with an efficiency of only 2 percent, and that his improved chamber and a nozzle shaped like a steam-turbine nozzle reached over 60 percent.
- Notes: Primary (1919 paper, Introduction): 'efficiency is only 2 per cent'; 'the highest efficiency, or rather duty, being over 64 per cent'; nozzle 'much as is done in the De Laval steam turbine'. Efficiency is defined in the paper as kinetic energy of the expelled gases over the heat energy of the powder: not Isp, and it is one best result with powder charges. NASA GSFC (Stargaze) independently says 2 percent and 'up to 63%' with a De Laval nozzle, so say 'over 60'. Do not credit the nozzle alone: the paper pairs chamber and nozzle. Do not equate with modern efficiency.

### 4.6 FIX
- Safe wording: Carl Gustaf de Laval was a Swedish engineer whose steam turbine used a nozzle that narrows and then widens; Goddard borrowed that shape for rockets.
- Notes: Britannica (de Laval turbine): Swedish inventor Carl Gustaf Patrik de Laval; steam formed into a jet by a specially shaped nozzle. Wikipedia De Laval nozzle: Swedish engineer, 1888, converging-diverging nozzle for his impulse turbine; Goddard first to apply it to a rocket (Wikipedia only: do not claim 'first'). Birth/death years not re-opened by me: omit. Goddard's 'De Laval steam turbine' primary line confirms the borrow. Do not say he invented the rocket nozzle.

### 5.1 PASS
- Safe wording: The RS-25 at 109 percent power produces about 418,000 lbf at sea level and about 512,300 lbf in vacuum. Same engine and nozzle; always name the power level.
- Notes: Aerojet Rocketdyne page: 512,300 vac, 418,000 sea level, 109 percent. Purdue (1998 Phase II, 109 percent): 418,130 and 512,410; HAER: about 420,000 and 512,000. Boeing Rocketdyne NTRS paper (Jue, 2002) at nominal power: 1,770 kN sea level, 2,190 kN vacuum, a 420 kN gap. Metric: 418,000 lbf = 1,859 kN; 512,300 lbf = 2,279 kN. Purdue 1989 sea level (408,750) shows ratings moved: never mix power levels.

### 5.2 PASS
- Safe wording: The RS-25 has a specific impulse of about 366 seconds at sea level and about 452 seconds in vacuum.
- Notes: Sea-level 366 is no longer single-source: Aerojet page (366/452), Boeing Rocketdyne SSME paper on NASA NTRS (Jue, 2002: 366 sec sea level, 452 sec vacuum), Wikipedia. Same company lineage (Rocketdyne), so physics cross-check: Isp ratio 366/452 = 0.810; thrust ratio 1,770/2,190 = 0.808 (nominal) and 418/512.3 = 0.816 (109 percent), as expected for equal mass flow. Purdue gives vacuum only (453.5, 454.4). Say 'about'.

### 5.3 PASS
- Safe wording: Our own arithmetic: air pressure times the area of the nozzle exit comes to about 95,000 lbf (about 420 kN); the RS-25's sea-level-to-vacuum thrust gap is about 94,000 lbf. Say 'about' and 'by our arithmetic'; do not give an area ratio.
- Notes: Recomputed. d = 90.7 in = 2.3038 m; A = 4.168 m2; 101,325 Pa x 4.168 = 422.4 kN = 94,950 lbf. Gap (Aerojet 109 percent) 512,300 - 418,000 = 94,300 lbf = 419.5 kN: 0.7 percent apart. Purdue 1998 gap 94,280 lbf (419.4 kN); Jue nominal gap 420 kN. Back-solving the exit diameter from the 419.5 kN gap gives 90.4 in, so the data independently supports 90.7 in. If the exit were 85.6 in (69:1 on a 10.3 in throat) the prediction would be about 84,600 lbf, 10 percent off: that case is excluded. Why it works: with the same mass flow and exhaust speed, the thrust equation leaves p0*Ae as the only difference. Exit diameter sources: HAER TX-116 (90.7 in) and Wikipedia citing O'Leary and Beck 1992. AREA RATIO: 77.5:1 follows from HAER's own 90.7 in exit and 10.3 in throat ((90.7/10.3)^2 = 77.5) and is printed by HAER (as a design requirement) and Purdue; 69:1 is printed by Aerojet, the Boeing Rocketdyne NTRS paper and Wikipedia's body (citing Biggs). We cannot reconcile them from sources (69:1 on a 90.7 in exit would need a 10.9 in throat). Rule: say it without the number. The claim 5.3 does not depend on the ratio.

### 5.4 FIX
- Safe wording: The Merlin Vacuum used on the second stage has a nozzle with an expansion ratio of 165 to 1 (SpaceX). The first-stage Merlin 1D is a different engine with a much smaller bell, about a tenth of that (about 16 to 1). Never describe them as one engine at two altitudes.
- Notes: 165:1: SpaceX Falcon User's Guide 2021 ('fixed 165:1 expansion nozzle', fixed, non-deploying), AIAA, Wevolver, Wikipedia. 16: AIAA vehicle guide table and Wevolver; Wikipedia calls it a 2011 design goal; the SpaceX guide does NOT print the M1D ratio. Treat 16 as secondary-only: say 'about' or 'roughly a tenth'. Cross-check: NASA F-1 has 16:1 (NASA SP-4206, Purdue), so a first-stage ratio near 16 is plausible. Wevolver may copy SpaceX/Wikipedia, so counts as weak.

### 5.5 FIX
- Safe wording: Merlin 1D, the first-stage engine, makes about 190,000 lbf (about 845 kN) at sea level. The separate Merlin Vacuum makes about 220,500 lbf (about 981 kN) in vacuum. Give no specific impulse numbers.
- Notes: SpaceX guide prints 'up to 854 kN (190,000 lbf) thrust per engine at sea level': 190,000 lbf = 845.2 kN, so 854 is a transposition typo; Wikipedia (845 kN, May 2018 Musk tweet) agrees. MVac: 'The 981 kN (Vacuum) (220,500 lbf)' = 980.8 kN: consistent. Isp conflicts: M1D 282 (Wikipedia infobox, 'needs update'), 283 (Wevolver), 285 (AIAA); MVac 311 (Wikipedia infobox), 346 (AIAA), 348 (Wikipedia text, Wevolver). SpaceX guide prints no Isp. Do not use 914 kN (2016 target). The pair shows two different engines, never a sea-level vs vacuum comparison of one engine.

### 5.6 FIX
- Safe wording: The Merlin Vacuum is the second-stage version of the Merlin 1D, rated for vacuum thrust with a fixed 165-to-1 nozzle.
- Notes: SpaceX guide: only a vacuum rating and a fixed, non-deploying nozzle (opened). Wikipedia SpaceX Merlin: 'a vacuum version of the Merlin 1D engine'; no sea-level rating. Spaceflight101 'vacuum-optimized engine with extended nozzle' (opened by the researcher; fetch was not permitted in this session). 'Not intended to run at sea level' is inference: dropped.

### 5.7 PASS
- Safe wording: The Saturn V's F-1 engine made about 1.5 million pounds of thrust at sea level (about 6.7 million newtons).
- Notes: NASA SP-4206 ch. 4: 'normal thrust of 6 670 000 newtons (1 500 000 pounds)', area ratio 16:1 with extension (does not say sea level). Purdue: sea-level thrust 1,522,000 lb, sea-level Isp 265 s, area ratio 16:1. Optional. No vacuum numbers.
