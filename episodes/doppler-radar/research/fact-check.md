# Doppler radar fact check (2026-12-02, research commit 77d4080)

Checked cold from claims.json only (dossier not read). Sources opened via fetch except where noted: AMS journal pages (Brown, Lemon, Burgess 1978 body text; Maddox 2002) were blocked or unreachable; Doviak and Zrnic not opened; Wikipedia not used as a source. Verdict key: PASS keep as written, FIX use the safe wording, CUT drop.

Counts: PASS 22, FIX 17, CUT 1 (total 40).

## Cross-cutting findings
- Core twist survives: radar does not measure wind. It measures the phase change of echoes from whatever the air carries (rain, insects, birds, sometimes refractivity gradients), and only the toward/away component (1.1-1.3, 2.1-2.3, 3.1, 3.3 all PASS). Say 'infers' and 'mostly', never 'cannot see air at all'.
- Source independence: 3.2, 3.5 and 6.3 now have non-NOAA support (RF Cafe radar handbook formula, Embry-Riddle course notes, National Academies, McLaughlin et al. BAMS 2009). 4.5 numbers and 6.5 percentages found no second source and are cut. Doviak and Zrnic and the AMS pages for Brown 1978 (body text) could not be opened; the 1978 abstract was read on scilit.
- Beam height: do not state heights by range. Penn State 'over 1 km at 120 km' is true; the 4/3-earth model gives about 1.9 km at 120 km, and UW says 1.5 km at 150 km. 'More than a kilometre' only.
- Dual-pol completion: started 2011, finished 2013 (NWS 25 Apr 2013, last FAA site June 2013). 2012 is not supported anywhere.
- Beamwidth: 0.925 deg (ROC, McLaughlin), the NWS 0.96 is a rounding; say 'about one degree'.
- Union City: documented through its life cycle (Burgess quote); rotation aloft before touchdown (Brown 1978, Lemon, NSSL 2023); not seen in real time, tapes processed months later (three sources). Vortex size and height numbers cut.
- Jargon trap: 'first Doppler radar at NSSL in 1971' (ROC) conflicts with NSSL's own account (3 cm Doppler in 1964, 10 cm in 1971).

## Per claim
### 1.1 PASS
- Safe wording: Unchanged.
- Notes: Opened Penn State EMS ('any airborne particle'), NSSL bird report (sensitive enough for insects, birds, bats), JetStream dual-pol.

### 1.2 PASS
- Safe wording: Unchanged, but say the wind is inferred: the radar reports the mean radial velocity of what it detects (rain, snow, insects, birds).
- Notes: Bachmann dissertation ('mean radial velocity of the detected scatterers'; wrong estimate 'represents neither bird nor wind velocity') and NSSL Doppler guide ch.1 opened. Penn State says the D gives 'horizontal wind speed and direction relative to the radar', so never say radar 'cannot' give wind; say it infers it.

### 1.3 PASS
- Safe wording: Unchanged.
- Notes: NSSL bird report ('bias wind measurements'), NWS Binghamton ('contaminate ... WSR-88D VAD winds'), Bachmann all opened. The 'neither bird nor wind' quote is Bachmann, not the bird report.

### 1.4 FIX
- Safe wording: Clear-air echoes with no rain are common. Insects, birds and even gradients in the air itself can return a signal, and depending on season and time of day these echoes can reach about 50 to 100 km out and 1 to 3 km up.
- Notes: NSSL guide ch.2 gives the 50-100 km and 1-3 km figures but does NOT mention insects or 'warm seasons' (ties them to season and time of day). Scatterer list (precipitation, insects, refractivity gradients) is in ch.1. Drop 'mostly insects in warm seasons'. Say 'mostly sees what the air carries', never 'cannot see air'.

### 1.5 PASS
- Safe wording: The WSR-88D is an S-band radar (2700 to 3000 MHz, about 10 cm wavelength) with an 8.5 m dish and a pencil beam just under one degree wide.
- Notes: ROC spec sheet opened: 2700-3000 MHz, 8.53 m, 0.925 deg at 2850 MHz. McLaughlin et al. BAMS 2009 (independent, opened) gives 0.925 deg, 8.5 m, 'just under 1 deg'. 2850 MHz is 10.5 cm. Allowed: 'about one degree' or 'just under one degree'.

### 1.6 FIX
- Safe wording: Each pulse lasts about 1.6 millionths of a second, and the radar sends up to roughly 1,300 pulses a second. The rest of the time it listens.
- Notes: JetStream opened: '1.57 millionths of a second ... around 1300 times per second ... 59 minutes and 53 seconds listening'. Second source ROC spec sheet: short pulse 1.52 to 1.62 microseconds; PRF 318 to 1304 Hz short pulse, 318 to 452 Hz long pulse. So 1,300 is the top of the range, not a constant. Say 'up to'.

### 2.1 PASS
- Safe wording: Unchanged.
- Notes: JetStream velocity page, COMET velocity module, NSSL guide ch.1 (zero reading when wind is perpendicular) opened.

### 2.2 PASS
- Safe wording: Unchanged.
- Notes: NSSL ch.1 example (west wind, beam north or south reads zero) and ch.2 (zero line where wind is perpendicular to the radial) opened.

### 2.3 PASS
- Safe wording: A circular flow centred on the radar would read zero everywhere, NSSL's example being a tropical cyclone centred on the radar.
- Notes: One page states it (NSSL ch.3 Fig 3.3 caption: 'all Doppler velocity values would be zero'), but it is a direct consequence of 2.1 and 2.2 (radial-only, opened above), so treated as supported. Attribute as an NSSL example.

### 2.4 FIX
- Safe wording: On the standard NWS velocity display, green means moving toward the radar and red means moving away. Some displays use blue instead of green.
- Notes: JetStream velocity page: 'By convention, green colors indicate winds blowing toward the radar'; 'greens/blues are winds blowing toward'. SPC FAQ opened: greens toward, reds away. NSSL ch.2 uses blues for toward, so the palette varies by display. Do not say 'always'. BMX page has no colours. Do not mix in phase-shift sign (positive phase shift = toward, but velocity sign is negative toward).

### 3.1 PASS
- Safe wording: Unchanged.
- Notes: JetStream (phase shift, pulse to pulse), JetStream Doppler Dilemma page, COMET Doppler module ('pulse pair difference'), NWS BMX, Bachmann all say phase, not direct frequency.

### 3.2 FIX
- Safe wording: The Doppler shift is tiny: well under one part in a million of the transmitted frequency, far too small to measure directly, so the radar tracks how the phase changes from pulse to pulse.
- Notes: COMET module opened: 'less than 70 m/s ... 10 cm ... amounts to only 10-5%' and 'too small to be noted by electronic instruments'. Independent check: two-way Doppler shift fD = 2 v f / c (RF Cafe EW radar handbook, opened; textbook formula). Fraction = 2v/c: 20 m/s gives 1.3e-7 (1.3e-5 %), 70 m/s gives 4.7e-7 (4.7e-5 %). So '10^-5 %' is right as an order of magnitude only (it is not exact at 70 m/s). Allowed: 'well under one part in a million' / 'under 0.0001 percent'. Do not quote '0.00001 percent' as exact. Doviak and Zrnic textbook itself NOT opened.

### 3.3 PASS
- Safe wording: Between two pulses a moving target is a slightly different distance away, so the returned wave comes back with a different phase. The phase change is 4 pi v T / lambda; one full cycle of phase is what limits the speeds the radar can read unambiguously.
- Notes: COMET velocity module (formula). Independently derived: round trip path change 2vT gives phase 2pi*2vT/lambda = 4 pi v T / lambda. COMET aliasing page: ambiguity in multiples of lambda/2T, consistent with phase limit of pi (v = lambda/4T). Formula on screen is fine.

### 3.4 PASS
- Safe wording: Unchanged.
- Notes: Bachmann opened: 'time-domain computations are simple and fast. Only a sequential operation on consecutive pairs of pulses'; frequency-domain 'operations on a large sequence of pulses (64 or more)'. COMET: 'pulse pair difference'. Bachmann never uses the words 'pulse-pair'.

### 3.5 PASS
- Safe wording: The Doppler dilemma: no single pulse repetition frequency maximizes both the range and the velocity the radar can measure unambiguously. A phase shift beyond half a turn (plus or minus 180 degrees) wraps around and reads as the wrong velocity.
- Notes: Now two independent sources beyond JetStream. COMET aliasing page opened: radar 'assumes that the real phase shift is the one between -pi and +pi'; velocity ambiguous to multiples of lambda/2T. Brad Muller (Embry-Riddle course notes, opened): unambiguous velocity rises with PRF, unambiguous range falls, 'there is no single PRF that can maximize both'. Textbook (Doviak and Zrnic) still not opened. Do not give WSR-88D Nyquist or range-fold numbers.

### 4.1 PASS
- Safe wording: Unchanged.
- Notes: JetStream, NSSL ch.4 (peak velocities toward and away about one beamwidth apart), SPC (greens and reds side by side reveal rotation). NSSL does not use the word 'couplet'; JetStream and SPC do.

### 4.2 FIX
- Safe wording: In a tornado vortex signature, the peak velocities toward and away from the radar are about one beamwidth apart. All but the largest and closest tornadoes are smaller than the beam, so the radar sees a smoothed version, not the tornado itself.
- Notes: NSSL ch.4 opened: 'approximately one beamwidth apart'; 'all but the largest and closest tornadoes are smaller than the radar's beamwidth', tangential velocities 'greatly smoothed'. This sources the second sentence, but the dossier's wording 'cannot be resolved as a pair' is stronger than NSSL: use smoothing wording.

### 4.3 FIX
- Safe wording: Nearly all significant tornadoes form inside a parent mesocyclone, a larger rotation, and radar can show that rotation high in the storm before the tornado reaches the ground.
- Notes: NSSL ch.4: 'Nearly all significant tornadoes form within a pre-existing parent mesocyclone.' Brown, Lemon and Burgess 1978 (MWR 106, abstract via scilit, opened): TVS 'originates at storm mid-levels within a parent mesocyclone, descends to the ground with the tornado' and appears aloft tens of minutes before touchdown. NSSL 2023 news: 15, 20, 25 minutes. Drop 'what radar usually sees first' (not sourced).

### 4.4 PASS
- Safe wording: On 24 May 1973 the new, experimental Norman Doppler radar recorded the Union City, Oklahoma tornado from start to finish. The data showed rotation high in the storm before the tornado reached the ground.
- Notes: Union City story resolved. UC40 (opened): Brown 'worked that day in the newly built and experimental Norman Doppler Radar'; Burgess: 'entire life cycle of a tornado documented for the first time ever'. NSSL News 2023 (opened): rotation signature 'appeared aloft in the storm 15, 20, 25 minutes before the tornado touched down'. Independent: Brown, Lemon, Burgess 1978 MWR abstract; Lemon AMS paper (opened): 'The TVS developed aloft within the mesocyclone at 1517 and descended reaching the surface at 1536'. Attribute 'first ever' to Burgess/NSSL (Wikipedia says 'first tornado observed with Doppler' but is not used).

### 4.5 FIX
- Safe wording: The tornado vortex signature was not seen as it happened. The radar had no real-time displays and recorded to magnetic tape, and researchers only saw the pattern months later when the tapes were processed on a computer.
- Notes: Not-in-real-time is now confirmed by three pages: UC40 ('they had no real-time displays'; 'a few months later before the tapes were processed on a computer'), NSSL News 2023 (tapes processed, printouts months later, hand-contoured), Weather Network ('only see the results a few months later ... magnetic tape'). The numbers 'about 5 km in diameter at heights of 5 to 8 km' appear ONLY in NSSL News p=1939 (opened); no second source found (Brown 1978 body text blocked at AMS, Lemon paper gives no altitudes, NSSL 2023 gives timing only). CUT the numbers; keep the story.

### 4.6 FIX
- Safe wording: NSSL's 10 cm Doppler weather radar was operating by 1971, and the Joint Doppler Operational Project later concluded that Doppler radar had the potential to help forecasters issue more accurate warnings.
- Notes: Conflict found. ROC history (opened): 1971 'First Doppler radar installed (at NSSL)'. NSSL radar story (opened): a 3 cm Doppler was added in 1964; in 1971 the 10 cm Doppler became operational. So 'first Doppler at NSSL in 1971' is wrong; say 1971 only for the 10 cm weather Doppler. JDOP quote confirmed ('conclusively showed ...'); the page gives no year, so do not say 'late 1970s' from this source.

### 4.7 FIX
- Safe wording: Mobile Doppler on Wheels radar measured winds over 300 mph in the 3 May 1999 Bridge Creek-Moore tornado, among the highest wind speeds ever measured. It was a mobile research radar, not a WSR-88D.
- Notes: NWS Norman: 318 mph, 'may be less than 318 (although it likely will remain above 300)'. Guinness (opened): 302 mph (486 km/h) with margin of plus or minus 20 mph, measured about 100 to 200 ft above ground. The two sources disagree, so say 'over 300 mph', no exact number. 'Highest ever' is the Guinness record framing; say 'among the highest'. Aside only.

### 5.1 PASS
- Safe wording: Unchanged.
- Notes: NWS Melbourne, NSSL, NWS 2013 news ('sends and receives both horizontal and vertical pulses'), JetStream (round vs flat targets by ZDR) all opened.

### 5.2 FIX
- Safe wording: The WSR-88D network was upgraded to dual polarization starting in 2011 and finished in 2013.
- Notes: Resolved with official sources. ROC history (opened): first dual-pol site installed Feb 2011 (Vance AFB); King Salmon AK last, June 2013. NWS news 25 Apr 2013 (opened): upgrade 'completed in late April at every NWS-operated Doppler radar'; 151 radars; final FAA-operated Alaska radar scheduled June. NWS Heritage: 'all systems were updated by 2013'. No source says 2012. Drop 'around 2012'. Allowed: began 2011, finished 2013.

### 5.3 FIX
- Safe wording: Correlation coefficient measures how similar the targets in the beam are, on a scale of 0 to 1. Rain is uniform and reads high; a mix of different shapes and sizes, like hail, debris, birds or bugs, reads low.
- Notes: JetStream (opened): 'ranges from 0 to 1'; low CC is below 0.80, moderate above 0.80 to 0.97, high above 0.97; non-meteorological targets include birds, buildings, bugs, smoke. The dossier's 'meteorological echoes typically above 0.8' is not what JetStream says (hail and mixed precip are low). Use no threshold.

### 5.4 PASS
- Safe wording: Unchanged.
- Notes: JetStream: significant CC drop co-located with strong rotational couplet. NWS Louisville: very low values around 0.7 at the mesocyclone ('debris ball'). Schultz et al. 2012 EJSSM (peer reviewed, opened): rho_hv below 0.70 collocated with rotation.

### 5.5 FIX
- Safe wording: A tornadic debris signature is a sharp drop in correlation coefficient exactly where the velocity data show rotation, with a strong radar echo in the same spot.
- Notes: Schultz et al. 2012 (opened): rho_hv at or below 0.70, collocated with a differential velocity couplet and ZHH of roughly 30 dBZ or more. It says Ryzhkov et al. 2005 used rho_hv below 0.80 and ZHH above 45 dBZ. Thresholds vary by paper, so use no numbers (playbook: conflicting numbers, say it without the number). Ryzhkov et al. 2005 itself not opened, only as described by Schultz.

### 5.6 FIX
- Safe wording: Debris returns a strong echo. In the 3 May 1999 Moore storm, NOAA's Storm Prediction Center says debris caused the brightest blocks of reflectivity within the hook echo.
- Notes: SPC FAQ opened: debris 'caused the brightest white blocks of reflectivity within the hook echo'. Schultz supports strong reflectivity (about 30 dBZ or more), not the hook echo. Keep the hook-echo line attributed to SPC.

### 5.7 PASS
- Safe wording: Unchanged.
- Notes: JetStream opened: CC 'does not predict tornadoes before they occur'. NSSL: 'confirming if a damaging tornado is occurring'. NWS Louisville treats it as showing debris in an ongoing tornado.

### 5.8 PASS
- Safe wording: Unchanged.
- Notes: Now two sources. NWS Louisville: 'less evident for weaker tornadoes and for storms distant from the radar'. Schultz 2012 (opened): not every tornado in range produces a signature; detection depends on distance and scan strategy.

### 5.9 FIX
- Safe wording: Differential reflectivity near 0 dB means round or tumbling targets like hail, and above 0 dB means flattened raindrops. Debris also reads near zero at S band, so correlation coefficient, not differential reflectivity, is what separates debris from hail.
- Notes: JetStream (opened): round targets near 0 dB, flattened drops above 0 dB, near-0 with very high reflectivity can mean large hail. Schultz 2012 (opened): Ryzhkov et al. found near-zero ZDR in debris at S band; ZDR is only supporting evidence, and Ryzhkov argued rho_hv is more reliable than ZDR. 'Debris separated from hail by ZDR' would be wrong. Optional detail.

### 5.10 FIX
- Safe wording: NOAA's National Severe Storms Laboratory spent nearly 30 years researching and developing dual-polarization radar, including the 2002-2003 Joint Polarization Experiment, JPOLE.
- Notes: NSSL dual-pol page (opened): 'spent nearly 30 years researching and developing the technology'; 'In 2002-2003, NSSL conducted the Joint Polarization Experiment (JPOLE)'; NWS and NSSL developed the specifications. The dossier's 'grew from research at NSSL, NCAR and universities' is not in anything opened: CUT that clause. '~30 years' is an NSSL self-statement (one publisher); attribute it to NSSL.

### 6.1 FIX
- Safe wording: The beam rises above the ground with distance because the Earth curves away beneath it. At the lowest scan, 0.5 degrees, the beam centre is already more than a kilometre above the ground by about 100 km out.
- Notes: Numbers conflict, so use only 'more than a kilometre'. Penn State (opened): 'over 1 km' at 120 km. UW (Mass): about 1500 m at 150 km. NWS BMX: beam nearly 12,000 ft wide at 120 mi. Own check, standard 4/3 effective-earth model, 0.5 deg beam centre: about 0.6 km at 50 km, 1.5 km at 100 km, 1.9 km at 120 km, 2.6 km at 150 km. So 'over 1 km at 120 km' is true but loose, and UW's 1500 m at 150 km is lower than the model. McLaughlin et al. BAMS 2009 (opened): 'Coverage is poor at 1-km altitude throughout the entire conterminous United States' except very near radars; 3 km coverage 'comprehensive east of the Rocky Mountains'. Do not put a height-by-range chart with exact figures in the script.

### 6.2 PASS
- Safe wording: The lowest standard scan is 0.5 degrees; a few sites can scan a little lower.
- Notes: ROC spec sheet: elevations 0.5 to 19.5 deg; footnote 'Lowest elevation can be below 0.5 at certain sites' (0.2 deg at one coastal site). McLaughlin: 0.5 deg is the lowest tilt NEXRAD allows. Penn State uses 0.5.

### 6.3 PASS
- Safe wording: Unchanged.
- Notes: NWS Louisville, UW (Mass), McLaughlin ('Earth curvature blockage'), and National Academies Weather Radar Technology Beyond NEXRAD ch.4 (opened): 'at distant ranges, the beam overshoots the lower altitudes because of the earth's curvature'; TDWR gives low-level coverage near airports. Independent of NOAA.

### 6.4 PASS
- Safe wording: The beam is about one degree wide, so it spreads with distance: roughly 2 nautical miles across at 124 nautical miles.
- Notes: Arithmetic: 0.925 deg at 124 nmi is 2.0 nmi, 1.0 deg is 2.16 nmi (re-done). ROC and McLaughlin give 0.925 deg. NWS Louisville 12,600 ft at 124 nmi and BMX 12,000 ft at 120 mi are consistent with that. Say 'about one degree'. McLaughlin: cross-range resolution 2.8 km at 160 km for 1 deg.

### 6.5 CUT
- Safe wording: Cut the percentages. If a coverage line is wanted: 'Radar coverage is poor in the lowest kilometre almost everywhere in the contiguous US, and comprehensive at 3 km east of the Rockies.' (McLaughlin et al. 2009).
- Notes: The 70 percent within 100 km and 20 percent outside or above 5 km figures come only from one NSSL WDSS-II blog post by 'Lak' (opened), which does not cite Maddox 2002. Maddox 2002 could not be reached; NWS 2019 NEXRAD gaps study and a NOAA MDL memo (opened) do not give population percentages. Also the blog says 'covered by a radar less than 100 km away', not what the claim said. No second source: cut.

### P.1 PASS
- Safe wording: Unchanged.
- Notes: MacTutor opened: born 29 Nov 1803, Salzburg; paper presented 25 May 1842 to the Royal Bohemian Society of Sciences; Prague Polytechnic. Britannica (researcher, not re-opened). Do not quote the paper title: MacTutor and Britannica phrase it differently.

### P.2 PASS
- Safe wording: Rodger Brown was the NSSL research meteorologist who collected the Doppler data on the Union City tornado with the new Norman radar.
- Notes: UC40 (opened) states it. Independent: Brown is first author of the 1978 MWR paper on the Union City data. No other biography is sourced; do not add one.

### P.3 FIX
- Safe wording: Don Burgess, a former NSSL researcher, said the team documented the whole life cycle of a tornado for the first time. Les Lemon, also a former NSSL researcher, watched the surveillance radar and told Brown which part of the storm to scan.
- Notes: One-liners resolved. Burgess: UC40 describes him as a former NSSL researcher and division chief and quotes the 'first time ever' line; NSSL News 2023 repeats it ('retired NSSL researcher'). He is co-author of Brown, Lemon, Burgess 1978. 'Now a research meteorologist at CIMMS' is NOT in anything opened: cut. Lemon: UC40 is the only source for 'monitoring the surveillance radar ... to indicate the sector' (single source, attribute to NSSL's account); co-author of the 1978 MWR paper; his own AMS paper (University of Oklahoma CIMMS and NWS Warning Decision Training Branch, opened). Ryzhkov: NSSL 'Gab at the Lab' profile and OU CIWRO page (opened): senior research scientist, CIMMS/CIWRO, University of Oklahoma, working with NSSL, polarimetric radar; Schultz 2012 credits Ryzhkov et al. 2005 with early S-band debris signature work. Safe one-liner: 'Alexander Ryzhkov, a polarimetric radar scientist at the University of Oklahoma and NSSL'. Do not call him an inventor.
