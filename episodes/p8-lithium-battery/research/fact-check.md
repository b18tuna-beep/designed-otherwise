# P8 fact check (2026-12-02, research commit 123a16b)

Checked cold from the claims file only (dossier not relied on). Pages were opened with curl or fetch where reachable. Verdict key: PASS keep as written, FIX use the safe wording, CUT drop.

Counts: PASS 9, FIX 23, CUT 1 (total 33).

## Verdict on the core twist
Survives, with the refinement the researcher already proposed. Safe frame: inside the cell lithium ions move between the electrodes through the electrolyte, while the electrons go round the outside through the circuit (1.1). The separator keeps the electrodes from touching and passes ions only once its pores are filled with liquid electrolyte (1.2, 1.4). Never say the pores are too small for electrons. Pores are far larger than an ion.

## Flagged weak spots, resolved
- **Separator role (1.4).** Wording above. Not found in any opened source: an explicit sentence that PE/PP film is an electronic insulator, and a separator-literature figure for ion size. So say 'keeps the electrodes apart' and 'pores far wider than an ion' (qualitative only, no ratio).
- **130 C / 25 um / 40 percent (4.2, 3.2, 3.3).** Six independent sources agree PE shutdown is about 130 to 135 C (Lingappan, Zhou 2022, US 5,691,077, Interface 2012, Tonen/ExxonMobil, Polymer Journal). 25 um: Interface Table I (25 um), Lingappan (below 25), Lee (20 to 25). Porosity: Interface (36 to 41), Lingappan (about 40), Lee (40 to 60).
- **Asahi Kasei credit (3.5).** Still one journal, with unreadable author affiliations and an Asahi-centred text. No second source. Drop 'first'.
- **Plating, dendrites, whiskers (5.5, 6.1).** Second sources found: KVA background, Yoshino Nobel lecture, FAA, Sandia/Preger, Kinoshita, INL. Terms used interchangeably by the sources.
- **SEI (6.4).** Defined from OSTI-hosted npj Computational Materials 2018 (Wang et al.) and Sandia/Preger.
- **Battery University table (6.6).** No equivalent found; NREL's 25 C data contradict a simple 'full is worse' rule. CUT.
- **Goodenough 1979 vs 1980 (5.7).** Use 1980: the paper (Mater. Res. Bull. 1980) and both Nobel pages. 1979 is Britannica/KVA 'work done'.
- **Armand (5.4).** Only 'researcher who proposed it in the 1970s' is sourced.
- **30 percent shipping rule (7.1, 7.3).** The dossier is out of date for 2026: IATA 2026 extends the 30 percent requirement to batteries packed with equipment (PI 966) from 1 January 2026, and recommends it for batteries contained in equipment (PI 967). Still no claim that phones ship at 30 percent.
- **Pages that failed earlier.** Nobel pages (popular information, press release, Goodenough, Whittingham, Yoshino): opened. US 5,691,077: opened via fetch (Hoechst Celanese, inventor Wei-Ching Yu, priority 1994-12-20, granted 1997-11-25, status expired; PE shutdown layer 130 to 135 C, PP strength layer). energy.gov: no energy.gov URL appears in claims.json, dossier or assets.md, so there was nothing to retry. Argonne pages: opened via fetch.

## Cross-cutting findings
- **Dossier surprising fact 3 is wrong as written.** 'For the same reason it ages less sitting half full' is unsupported (7.4, 6.5, 6.6).
- **'Nothing is used up' (dossier fact 2) is too strong.** Side reactions consume lithium (SEI, plating); say the electrodes are not chemically consumed in normal cycling (5.1).
- **Safety tone.** No hazardous how-to anywhere. The steel-weight story (5.6) is a historical anecdote from Yoshino's lecture; temperatures for separator failure and FAA peak temperatures are not to be quoted.
- **Not opened / limits.** 49 CFR 172.102 and 173.185 special-provision text (permission denied for the former; 173.185 does not state the percentage). Federal Register page read only for its first 100,000 of about 195,000 characters. Journal and year not shown on the Lingappan and Lee pages (Lingappan, Lee, Passerini, Pecht, 'A comprehensive review of separator membranes in lithium-ion batteries'; Lee et al., Energy Environ. Sci., accepted manuscript). NREL 79499 is Smith et al., J. Electrochem. Soc. 168, 100530 (2021); NREL 79993 is a 2021 DOE Annual Merit Review slide deck, not a paper. Quotes are from fetch extracts and local text; Nobel, KVA, Yoshino lecture, Interface 2012, IATA, Preger, Wang, patent 6,180,280 were checked against full local text.
- **Assets.** Not in scope here. Note US 5,691,077 is expired (anticipated 2014-12-20), so its drawings are usable as US patent figures; confirm in Actions.

## Per claim

### 1.1 PASS
- Safe wording: Unchanged. Inside the cell lithium ions move through the electrolyte between the electrodes; the electrons go the other way around the outside, through the circuit (your phone).
- Notes: UL factsheet ('Electrons move in the opposite direction in the external circuit') and the Nobel/KVA scientific background ('electrons moving from the electrode through the circuit') opened and confirmed. Argonne confirms the ion path but its page does not mention an external circuit (checked): do not cite Argonne for the electron half.

### 1.2 PASS
- Safe wording: Unchanged. The separator keeps the two electrodes from touching: it prevents physical and electrical contact while letting ions through.
- Notes: Lingappan et al. ('prevent physical and electrical contact between the electrodes while permitting ion transport'), Lee et al. (EES, 'physical barrier ... prevent electrical short circuits'), Celgard US 6,180,280 ('prevent direct contact between electrodes of opposite polarity and to contain electrolyte') and Argonne ('prevents contact between the anode and cathode') all opened. Independent.

### 1.3 FIX
- Safe wording: If the two electrodes do touch inside, that is an internal short circuit: a large current flows between them and turns into heat instead of powering anything. The separator exists to prevent that.
- Notes: FAA report DOT/FAA/TC-20/31 opened: 'Electrical shorts allow a huge current flow between electrodes that produces heat.' Lee et al. confirm the purpose. Neither says 'electrons crossing inside'; they describe shorts caused by contact. Keep it as our explanation (inference), phrased as contact, not as electrons passing through the film. Do not use 'huge' as a number.

### 1.4 FIX
- Safe wording: The separator is not a sieve that is too fine for electrons. It is a thin plastic film whose job is to keep the electrodes from touching, so electrons have no path through the cell. The only road inside is the liquid-filled pores, and that road is for ions. Safe to say: the pores are far wider than a lithium ion, so size is not what stops the electrons.
- Notes: Core twist, survives with refinement. Confirmed: Lee et al. 'Most separators are not ionically conductive and ion transport occurs only after they are filled with liquid electrolyte'; Lingappan sec 2.8/2.9 (electrolyte wettability is a 'fundamental requirement', 'electrolyte uptake impacts the ionic conductivity'); both say purpose = prevent physical/electrical contact. Pores: Lingappan average 30-200 nm, Lee submicron. Weak spots: (a) no opened source states in words that the PE/PP film is an electronic insulator (Lingappan/Lee only say it prevents electrical contact). Say 'keeps the electrodes apart', not 'the film conducts no electrons' as a measured fact. (b) 'Bigger than an ion' has no opened separator-literature source; the only ion size seen is a Wikipedia ionic-radius table (Li+ about 90 pm crystal radius), tertiary. Even the solvated ion is around a nanometre or less, so the comparison is safe qualitatively, but give no ratio and no ion diameter. (c) 'The only road inside is for ions' is a framing of 1.1 and is accurate for the cell as a whole (the electrolyte carries ions, not electrons). Never say pores 'too small for electrons'.

### 2.1 PASS
- Safe wording: Unchanged. A typical cell has a graphite anode (the same material found in many pencils) and a cathode that stores lithium; both electrodes hold lithium ions.
- Notes: Argonne ('commonly made out of graphite, the same material found in many pencils') and Kinoshita/LBNL (graphite intercalation) confirmed; Nobel popular information confirms TiS2/cobalt oxide cathodes hold lithium ions. 'Typical': some anodes blend in silicon; do not say 'all'.

### 3.1 PASS
- Safe wording: Unchanged. Commercial separators are most commonly made of polyethylene (PE) or polypropylene (PP).
- Notes: Electrochemical Society Interface 2012 ('Most commonly, these are polyethylene (PE) or polypropylene (PP)'), Lingappan, and KVA background (separator layers of PE or PP in Yoshino's cell) opened.

### 3.2 FIX
- Safe wording: Most commercial lithium-ion separators are about 20 to 25 micrometres thick, some thinner. No hair-width comparison.
- Notes: Interface 2012 Table I lists 25 um for all four products; Lingappan 'generally set below 25 um'; Lee 'typically 20-50 um ... most commercial lithium-ion separators 20-25 um'. None says 'consumer electronics', so drop that qualifier. Hair comparison still unsourced; do not use.

### 3.3 PASS
- Safe wording: Unchanged, with the hedge: roughly 40 percent of the film's volume is open pores.
- Notes: Interface 2012 Table I: 38, 36, >40, 41 percent; Lingappan 'recommended porosity is around 40%'; Lee 'about 40-60% is desirable'. Consistent. Say 'roughly 40 percent' (or 'about 40 percent or more'), not a single exact figure.

### 3.4 FIX
- Safe wording: The pores are well under one micrometre across.
- Notes: 'Submicron' is in both Lingappan and Lee. The 30-200 nm figure is Lingappan only (an 'average pore size of commercial separators'): one source, so the script should not give nanometre numbers. If a figure is wanted, 'tens to a couple of hundred nanometres' must be attributed to one review.

### 3.5 FIX
- Safe wording: The fuse in the separator is a deliberate safety feature: pores that close when the cell gets too hot. Drop 'Asahi Kasei first' and 'the key to LIB safety'. If Asahi is named at all: 'a 2010 Polymer Journal review describes Asahi Kasei, Yoshino's employer, developing a microporous polyethylene separator with this fuse function', attributed and without 'first'.
- Notes: Polymer Journal 42, 425 (2010), Yoneda et al.: abstract opened ('The most important point for ensuring the safety of LIBs has been using a separator to prevent contact...' and 'The Asahi Kasei Corporation has developed the safety function of the separator'); full-text wording 'first demonstrated that a microporous PE film is the optimum LIB separator with a fuse function' confirmed through a second fetch of the article. No second independent source found: KVA only says Yoshino used PE or PP separators; Asahi's own history page does not mention separators; the author affiliations could not be read, and the text is written from Asahi's perspective, so it may be a self-credit. US 5,691,077 (Hoechst Celanese, priority 1994) shows others patented shutdown trilayers too. So no priority claim ('first'). 'The key' is one review's judgement; say 'one key'.

### 4.1 PASS
- Safe wording: Unchanged. The separator is also a thermal fuse: if the cell gets hot enough, the plastic softens, the pores close and ions can no longer flow, which stops the current.
- Notes: Celgard US 6,180,280 ('A shutdown battery separator is a microporous membrane which closes its pores at some temperature'), Celgard/Hoechst US 5,691,077 (opened this pass: PE is the shutdown layer, melting point 'approximately 130-135 C'), Polymer Journal ('pores of the separator close by melting and stop the flow of Li ions'), FAA report ('the pores of the separator close, which restrict flow of Li+'). 'Stops the cell' read as 'stops the current'.

### 4.2 FIX
- Safe wording: Polyethylene melts at roughly 130 to 135 degrees C, which is where the pores close. Polypropylene melts higher, around 160 to 165 C.
- Notes: PE: Lingappan 130 C; Zhou et al. (JES 2022) 'around 130 C'; US 5,691,077 'approximately 130-135 C'; Interface 2012 melt temperature 135 C; Tonen/ExxonMobil EVS-24 paper 'historically, around 130 C'; Polymer Journal 'about 130 C'. PP: Lingappan 160 C; Interface 2012 lists 166 C for the PP layer of a PP-PE-PP film. The set temperature varies by design: US 6,180,280 prefers about 110 C for its shutdown layer. So 'about 130 C' is sound for the classic PE film; do not state it as a universal.

### 4.3 PASS
- Safe wording: Unchanged. Many separators layer polypropylene around polyethylene (PP/PE/PP): the low-melting middle layer closes the pores while the outer layers keep the film's shape and strength.
- Notes: US 5,691,077 now opened: PE is the shutdown layer, PP 'provides strength to the separator so that it maintains the separator's integrity'. US 6,180,280 describes strength layers outside and a shutdown layer inside. Interface 2012 ('the lower melting component melts and fills the pores') and Zhou et al. agree. Independent.

### 4.4 FIX
- Safe wording: The fuse has limits. If a cell keeps heating after shutdown, the film can eventually melt, shrink or fail and the electrodes can touch. That is why separators are layered and sometimes coated. No temperatures. No claim that a battery management system stops the cell (not verified).
- Notes: Zhou et al. ('can melt, shrink, vaporize, and collapse at high temperatures, causing internal short circuits'; trilayer large-scale failure 142-171 C) and FAA ('can melt or fracture (around 100-150 C)'; ceramic-coated 'can still melt or fracture above 160 C') opened. Ranges conflict by type: no number. The dossier's BMS line is not supported: the FAA text only says detection gives 'a valuable time period for a battery management system (BMS) to observe the signal', not that the BMS stops the cell. Keep tone factual: this is design margin, not a prediction about phones.

### 4.5 FIX
- Safe wording: Some separators carry a ceramic coating or ceramic layer, which raises the temperature at which the film fails, but does not make it immune.
- Notes: Interface 2012 Table I lists a ceramic-PET-ceramic film with melt temperature 220 C against 135 C for PE; FAA says commercial ceramic-coated separators 'can still melt or fracture above 160 C'. Keep to one line or drop.

### 5.1 FIX
- Safe wording: The Nobel committee describes the lithium-ion battery as not based on chemical reactions that break down the electrodes, but on lithium ions flowing back and forth between the anode and the cathode. Do not say nothing is used up: small side reactions (the SEI film, plating) slowly consume some lithium, which is why cells age.
- Notes: Nobel press release (confirmed quote) and KVA scientific background. Both are the Royal Swedish Academy, one publisher family; independent support for the storing mechanism is Kinoshita/LBNL (intercalation, 5.2) and Sandia/Preger (SEI formation consumes lithium). The dossier's 'nothing is used up' hook line is too strong and contradicts 6.2 and 6.4.

### 5.2 PASS
- Safe wording: Unchanged. Intercalation means inserting a substance between the carbon sheets of the graphite lattice; in graphite, lithium ions slot between the layers.
- Notes: Kinoshita, LBNL-40721 (Oct 1997; eScholarship lists 1998): 'the process of inserting a substance between the carbon sheets of the graphite lattice' (citing Boehm et al.). NSF-PAR review and KVA confirm the LiC6 mechanism. Cite the year as 1997/1998.

### 5.3 PASS
- Safe wording: Unchanged. Graphite holds at most about one lithium per six carbon atoms (LiC6), a theoretical capacity of 372 mAh per gram.
- Notes: Kinoshita ('usual limiting composition ... is LiC6'; 372 mAh/g vs 3862 for Li metal), NSF-PAR review ('theoretically deliver a capacity of 372 mAh g-1 ... LiC6'), KVA ('one lithium ion per six carbon atoms'). The review also notes some modified carbons exceed 372, so say 'theoretical' for graphite.

### 5.4 FIX
- Safe wording: In a 'rocking-chair' cell both electrodes can host lithium ions, so the ions rock back and forth between them. Michel Armand proposed the idea in the 1970s. One line on Armand, if any: 'a battery researcher'. No nationality or biography.
- Notes: KVA ('ion transfer cell (a.k.a. rocking chair cells)', both electrodes accommodate ions; cites Armand 1980 NATO chapter and Rudorff 1938 for the principle). Reddy et al., Materials 2020: 'In the 1970s, Armand proposed the fabrication of a lithium-ion battery based on two different intercalation materials ... named the rocking-chair battery', demonstrated in 1980 by Lazzari and Scrosati. JES 2020 'Tribute to Michel Armand' (doi 10.1149/1945-7111/ab787a, read via fetch): credits him with proposing intercalation hosts as both electrodes, 'major breakthrough for the rocking chair concept'; places him at Grenoble, Montreal, Amiens, CIC energiGUNE. Nationality and 'born 1946, rocking chair in 1978' appear only on Wikipedia (flagged as needing citations): not used. Armand one-liner stays unsourced beyond 'researcher who proposed it in the 1970s'.

### 5.5 FIX
- Safe wording: The first rechargeable lithium cells used metallic lithium. On repeated charging, thin whiskers (dendrites) of lithium grew from the metal and could reach the other electrode and short the cell. Replacing the metal with a carbon anode that holds lithium ions greatly reduced the problem.
- Notes: Second source found. Nobel popular information ('thin whiskers of lithium grew from the lithium electrode. When they reached the other electrode, the battery short-circuited'), KVA background ('lithium dendrites ... large enough to penetrate the separation layer ... short circuit'; figure titled 'lithium whiskers/dendrites'), Yoshino's Nobel lecture ('lithium tends to precipitate on the negative electrode in the form of dendrites, which easily cause short-circuiting'), FAA ('dendrites ... can pierce the separator'). 'Whisker' and 'dendrite' are used interchangeably by the sources. 'Avoided' is too strong: FAA says dendrite growth from graphite is 'extremely rare under normal operation', and plating on graphite is the fast-charge problem (6.1). Use 'greatly reduced'.

### 5.6 FIX
- Safe wording: Yoshino described a test in which a weight was dropped on his carbon/cobalt-oxide cell: it showed no sign of danger an hour later, while his earlier metallic-lithium cell caught fire about 20 seconds after being hit. Historical anecdote from his Nobel lecture; no procedure.
- Notes: Yoshino Nobel lecture (opened): 'showed no sign of danger even one hour after being smashed'; the metallic lithium cell 'started to burn' 20 seconds after impact. KVA background also says he devised a remotely dropped weight test. Same publisher family; treat as Yoshino's own account of a 1980s test, not a general guarantee. Say 'steel weight', never describe how to repeat it.

### 5.7 FIX
- Safe wording: Timeline: Whittingham built a working lithium battery with a titanium disulphide cathode in the early 1970s (lithium-metal anode, so not yet lithium-ion). Goodenough published the cobalt oxide cathode in 1980, which took the voltage from about 2 to about 4 volts. Yoshino built the carbon-anode cell in 1985. Sony began selling lithium-ion cells in 1991.
- Notes: Goodenough 1979 vs 1980 settled: use 1980. Nobel popular information ('In 1980, he published the discovery'), Nobel facts page ('In 1980 John Goodenough developed ...'), KVA ('1979/1980'), and the paper itself, Mizushima, Jones, Wiseman, Goodenough, Mater. Res. Bull. 15(6), 783-789 (1980, cited in KVA). Britannica's '1979' is the year the work was done at Oxford, not the publication. Voltage: Nobel popular information 'Whittingham's battery generated more than two volts ... almost twice as powerful, at four volts'. Yoshino 1985: Nobel, Asahi Kasei page, Yoshino lecture (patent filed 1985). 1991: Yoshino lecture, Nobel popular, Asahi page ('commercialized in 1991 by Sony'; Asahi/Toshiba JV followed in 1992). 'First lithium-ion battery' for Whittingham (Britannica) is wrong; Nobel says 'first functional lithium battery' and 1976 announcement.

### 5.8 FIX
- Safe wording: Goodenough (1922-2023): University of Texas at Austin, found the cobalt oxide cathode, the oldest person to receive a Nobel Prize at the time. Whittingham (born 1941): British-born, Binghamton University, built the first functional lithium battery with a titanium disulphide cathode. Yoshino (born 1948): Japanese, Asahi Kasei, built the carbon-anode cell that became the first commercially viable lithium-ion battery. Drop the labels 'physicist' and 'chemist'.
- Notes: Nobel facts pages (dates, places, affiliations, 'first commercially viable lithium-ion battery'), Cockrell School (died aged 100, oldest at the time, 37 years on the faculty), Britannica for Goodenough dates. No opened source gives the occupational labels the claim used, so omit them. Whittingham's birth date given as 22 Dec 1941 (Nottingham): confirmed.

### 6.1 FIX
- Safe wording: When a lithium-ion cell is charged very fast, lithium can plate as metal on the graphite surface instead of slotting between its layers. Argonne says plating is thought to be the primary culprit behind fast-charge life loss.
- Notes: Argonne ('lithium plating is thought to be the primary culprit', 'ultra-fast recharging seriously degrades battery life') opened. Second source for the mechanism: Sandia/Preger et al. (accepted JES manuscript): 'Deposition of Li onto the graphite anode can occur in parallel to intercalation when the anode potential drops below 0 V vs. Li/Li+ (promoted by factors such as increasing SOC, increasing charge rate, and lower temperature)'; Kinoshita: keep carbon potential above 0 V 'to avoid deposition of metallic Li'; INL/Tanim 2022 ('Lithium plating is one of the key challenges for enabling extreme fast charging'); NREL AMR 2021. Keep Argonne's hedge 'thought to be'. Note plating is promoted by low temperature too, not only speed. 'Extreme fast charging' in these sources means 10-15 minutes at 6C and above, not ordinary phone chargers.

### 6.2 FIX
- Safe wording: Not all plated lithium can be recovered: some of it becomes disconnected 'dead' lithium or reacts with the electrolyte, so the cell permanently loses some lithium.
- Notes: INL/Tanim 2022: 'most of the plated Li becomes irreversible because of either forming dead Li or reacting with electrolyte' (specifically 3C-6C at 20-60 percent SOC; stripping efficiency about 20 percent); NREL/Colclasure 2021: 'Lithium plating is not fully reversible'. Scope is extreme fast charging in lab cells, so use 'some' or 'much', never 'all' and no percentages.

### 6.3 FIX
- Safe wording: Fast charging is harder on a cell than slow charging: University of Michigan researchers say fast chargers will degrade a lithium-ion battery more quickly than standard charging. Argonne lists a rapid temperature rise among the problems of extreme fast charging. Do not generalise the 'safety hazards' wording to ordinary phone chargers.
- Notes: Michigan Engineering ('Using fast chargers is convenient but will degrade a lithium-ion battery more quickly than standard charging'; attributed to U-M researchers, not a named person) and Argonne ('a rapid temperature rise'; 'ultra-fast recharging seriously degrades battery life and poses safety hazards', in the context of a goal of recharging within 15 minutes) opened. Keep non-alarmist.

### 6.4 FIX
- Safe wording: Heat speeds up ageing. On the graphite, the cell grows a nanometre-thin film called the solid electrolyte interphase (SEI), made from breakdown products of the electrolyte. It lets lithium ions through, blocks electrons, and uses up a little lithium as it grows. Heat makes it grow faster.
- Notes: SEI definition now from primary sources: Wang et al., npj Computational Materials 4 (2018), DOE/OSTI 1501533: 'A passivation layer called the solid electrolyte interphase (SEI) is formed on electrode surfaces from decomposition products of electrolytes. The SEI allows Li+ transport and blocks electrons ... nanometer thick'. Sandia/Preger: 'The SEI is formed from the decomposition products of electrolyte solvent and Li salt, a reaction accelerated by increasing temperature' and 'Sudden drop in capacity as Li is consumed during SEI formation'. NREL/Smith (JES 168, 100530, 2021): 'Calendar fade tracks with square-root-of-time, due to diffusion-limited SEI growth', 'typical Arrhenius behavior'. Michigan: 'Elevated temperatures can accelerate degradation of almost every battery component'. Caveat: Preger found temperature trends are chemistry specific (15-35 C: LFP fade rose with temperature, NMC fell; below 25 C plating dominates), so say 'heat generally speeds ageing', not a rule for every cell. Nice echo of the twist: the SEI is itself an ion road that blocks electrons. The NREL paper does not define SEI.

### 6.5 FIX
- Safe wording: Michigan researchers advise minimizing the time a battery spends at either 100 or 0 percent charge. NREL found that at 55 C fade is greater at 100 percent than at 90 percent, but at 25 C the trend is not monotonic, so do not say 'always worse at 100'.
- Notes: NREL/Smith JES 2021 opened: 'at 55 C, fade is greater at 100% than 90%'; 'At 25 C however, data show the fade rate is non-monotonic, increasing slightly from 50% to 90% SOC, but then decreasing from 90% to 100% SOC.' Michigan advice quote confirmed. Use Michigan's advice, attributed; the NREL 55 C result is a heat case.

### 6.6 CUT
- Safe wording: Drop the 96 versus 80 percent numbers. A qualitative line is fine and already covered by 6.5 and 7.4 (Michigan advice; Apple's 50 percent storage advice).
- Notes: Battery University Table 2 opened and the numbers are as quoted (25 C, one year: 96 percent at 40 percent charge vs 80 percent at 100 percent, Li-cobalt, 'estimated'), but it is a secondary, undated, trade source. No peer-reviewed or national-lab equivalent found. The best equivalent opened, NREL/Smith JES 2021, shows at 25 C a weak, non-monotonic dependence of fade on SOC, which conflicts with presenting 96 vs 80 as a general rule. Sandia/Preger covers cycling, not storage. Soften or cut: cut.

### 7.1 FIX
- Safe wording: For air shipping, a lithium-ion cell or battery shipped on its own (UN 3480) must be at no more than 30 percent of its rated capacity, and the rule is meant for freight, not for the phone in your pocket. As of the 2026 IATA edition (effective 1 January 2026) the same 30 percent limit also applies to lithium-ion batteries packed with equipment (UN 3481, packing instruction 966); for batteries already inside equipment (PI 967) it is recommended, not mandatory. Never say your phone or its box ships at 30 percent.
- Notes: Scope check, current as of 2 Dec 2026. IATA Lithium Battery Guidance Document 'Revised for the 2026 Regulations' (based on ICAO TI 2025-2026 and the 67th IATA DGR): PI 965 (UN 3480, by themselves) 'must be shipped at a state of charge not exceeding 30%', more only with State of Origin and Operator approval (A331), and not on passenger aircraft unless approved (A201). PI 966 (packed with equipment): 'From 1 January 2026' Section I must be at no more than 30%, and Section II for cells over 2.7 Wh. PI 967 (contained in equipment): 'It is recommended' at no more than 30% (or indicated capacity 25%), 'not mandatory'. The IATA document says it is guidance only, not a basis for compliance. US: PHMSA Federal Register 2019-03812 (opened, first 100k characters) applies the limit to 'all lithium ion cells and batteries transported as UN3480 (not packed with or contained in equipment) on cargo-only aircraft'; the HMR text (49 CFR 172.102 special provision A100, 173.185) could not be opened (permission denied; 173.185 itself does not state the percentage). So: 'IATA/ICAO' wording above is current; any 'PHMSA' claim should be limited to the 2019 cargo-aircraft UN 3480 rule. The dossier's 7.3 statement that the limit excludes batteries packed with equipment is out of date.

### 7.2 FIX
- Safe wording: The limit comes from FAA tests on 18650 lithium-cobalt-oxide cells: at 30 percent charge a cell vented without thermal runaway; at 50 and 100 percent the cells went into thermal runaway. IATA says reducing the state of charge reduces the potential for thermal runaway. Say 'less prone', and say it is a transport precaution.
- Notes: Federal Register 2019-03812 (opened): '100% cell exploded', '50% test consumed all cells', 'At 30%, venting occurred in Cell 1 with no thermal runaway' (peak 560 F against 1030-1044 F; do not quote temperatures). IATA ('reduces the potential for a lithium-ion cell to go into thermal runaway'; 'less prone'). The dossier's 'limits its spread' is not in what was opened. Test cells were one chemistry and size, so no general claim. ICAO says the limit was based on limited FAA data and 'never accepted as providing a safe level for all'. No procedure or test method to be described.

### 7.3 FIX
- Safe wording: The 30 percent limit for UN 3480 batteries shipped on their own came in with the 2015-2016 edition of the ICAO Technical Instructions (measure effective 1 April 2016). ICAO's own working paper says it was never accepted as a safe level for all. It has since been extended: see 7.1 for the 2026 rule on batteries packed with equipment.
- Notes: ICAO DGP/29 WP/6 (opened via fetch): limit 'introduced in the 2015-2016 Edition'; 'never accepted as providing a safe level for all'; described as 'a prescriptive target' adopted to reduce risk quickly. Federal Register: ICAO measures 'effective April 1, 2016'. IATA 2026 guidance extends the scope (7.1). Drop the old 'not those packed with or inside equipment' statement.

### 7.4 FIX
- Safe wording: For long storage, Apple advises keeping the battery around 50 percent charged in a cool place; Michigan advises minimizing time at 100 and 0 percent. Do not say shipping at 30 percent and storing half full share the same reason: the shipping rule is about what happens if a cell fails, the storage advice is about ageing and self-discharge.
- Notes: Apple Support 100731 opened: 'charge or drain the battery until 50% of the charge remains', 'Cool environments are best', and recharge to 50% every six months for storage over six months (the page is about Mac notebooks). Battery University: 'ideally at 40 percent' / '40-50 percent ... not that important'. The dossier's third surprising fact ('for the same reason it ages less sitting half full') is not supported: the sources give different reasons and NREL's 25 C data show a weak SOC effect.
